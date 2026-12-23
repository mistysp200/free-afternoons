"use strict";
/* The one page reader for research scripts and helpers: use this, not WebFetch loops or a new fetch().
   It keeps us welcome on other people's servers:
   - reads once: a copy is kept in %LOCALAPPDATA%\FreeAfternoonsPageCache (never in the repo or OneDrive);
     after 30 days it rechecks with If-Modified-Since / ETag
   - goes slowly: one request at a time per host, 5 seconds apart (more if robots.txt asks), shared by every
     process on this computer; different hosts run side by side
   - stops at the first refusal (403, 429 or a bot check), records it in tools/refused-hosts.json and leaves
     that host alone for 4 weeks
   - says who it is, and follows robots.txt. No proxies, pretend browsers or other ways round a refusal.

   Command line:  node tools/read-page.js <url> [--grep "hours|closed"] [--max 6000] [--links] [--days 30]
                  node tools/read-page.js --refused
   In a script:   const { read } = require("./read-page.js");
                  const r = await read(url);   // { url, final, status, text, html, links, cached, skipped, why }
   skipped is "refused", "robots" or "error" when there is nothing to read. Tests: node tools/read-page-tests.js */
const fs = require("fs"), path = require("path"), os = require("os"), crypto = require("crypto"), { execFileSync } = require("child_process");

const UA = "FreeAfternoonsReader/1.0 (+https://freeafternoons.org)";
const CACHE = process.env.FA_PAGE_CACHE || path.join(process.env.LOCALAPPDATA || os.homedir(), "FreeAfternoonsPageCache");
/* The weekly scheduled scan touches no tracked file: it sets FA_REFUSED_LOCAL and its refusals go to the git-ignored
   _scan folder. Everyone reads both lists. A session copies new ones into tools/refused-hosts.json. */
const TRACKED = path.join(__dirname, "refused-hosts.json"), LOCAL = path.join(__dirname, "..", "_scan", "refused-hosts.json");
const REFUSED = process.env.FA_REFUSED || (process.env.FA_REFUSED_LOCAL ? LOCAL : TRACKED);
const allRefused = () => (process.env.FA_REFUSED ? [REFUSED] : [TRACKED, LOCAL]).flatMap(f => readJSON(f, []));
const PAUSE = +(process.env.FA_PAUSE_MS || 5000);
const FRESH_DAYS = 30, SKIP_DAYS = 28, TIMEOUT = 25000, DAY = 864e5;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const hash = s => crypto.createHash("sha1").update(s).digest("hex");
const bare = h => h.replace(/^www\./, "").toLowerCase();
const readJSON = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return d; } };
const writeJSON = (f, v) => { fs.mkdirSync(path.dirname(f), { recursive: true }); const t = f + "." + process.pid; fs.writeFileSync(t, JSON.stringify(v)); fs.renameSync(t, f); };

/* A lock shared between processes, so helpers obey the same pace. A lock left by a dead process lapses. */
async function locked(name, fn) {
  const f = path.join(CACHE, "locks", name + ".lock"); fs.mkdirSync(path.dirname(f), { recursive: true });
  for (;;) {
    try { fs.closeSync(fs.openSync(f, "wx")); break; }
    catch (e) { try { if (Date.now() - fs.statSync(f).mtimeMs > 120000) fs.unlinkSync(f); } catch (x) { } await sleep(150 + Math.random() * 150); }
  }
  const beat = setInterval(() => { try { const n = new Date(); fs.utimesSync(f, n, n); } catch (e) { } }, 20000);
  try { return await fn(); } finally { clearInterval(beat); try { fs.unlinkSync(f); } catch (e) { } }
}

/* ---- refusals ---- */
function refusal(host) {
  const h = bare(host);
  return allRefused().find(r => (h === r.host || h.endsWith("." + r.host)) && (r.until ? Date.now() < Date.parse(r.until) : Date.now() < Date.parse(r.date) + SKIP_DAYS * DAY));
}
const recordRefusal = (host, reason) => locked("refused", () => {
  const list = readJSON(REFUSED, []).filter(r => r.host !== bare(host));
  list.push({ host: bare(host), date: new Date().toISOString().slice(0, 10), reason });
  list.sort((a, b) => a.host.localeCompare(b.host));
  fs.mkdirSync(path.dirname(REFUSED), { recursive: true });
  fs.writeFileSync(REFUSED, "[\n" + list.map(r => " " + JSON.stringify(r)).join(",\n") + "\n]\n");
});
const botCheck = (status, headers, body) => headers.get("cf-mitigated") === "challenge" ||
  (body.length < 60000 && /<title>\s*(Just a moment|Attention Required|Access Denied|Are you a robot)|cf-chl-|challenge-platform\/h\/|_Incapsula_Resource|sgcaptcha|verify (that )?you are (a )?human/i.test(body) && (status !== 200 || body.length < 8000));

/* ---- one polite request ---- */
async function request(url, extra, gapExtra) {
  const u = new URL(url), host = bare(u.hostname), stamp = path.join(CACHE, "hosts", hash(host) + ".json");
  return locked("host-" + hash(host), async () => {
    const stop = refusal(host); if (stop) return { refused: stop };
    const gap = Math.max(PAUSE, gapExtra || 0), wait = readJSON(stamp, 0) + gap - Date.now();
    if (wait > 0) await sleep(wait);
    try {
      const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(TIMEOUT), headers: Object.assign({ "User-Agent": UA, Accept: "text/html,application/xhtml+xml,application/pdf,*/*;q=0.8", "Accept-Language": "en" }, extra) });
      const buf = Buffer.from(await res.arrayBuffer());
      const head = buf.slice(0, 60000).toString("utf8");
      let why = res.status === 403 ? "403" : res.status === 429 ? "429 too many requests" : botCheck(res.status, res.headers, head) ? "bot check (" + res.status + ")" : "";
      if (why) await recordRefusal(host, why);
      return { res, buf, why };
    } catch (e) { return { err: String((e.cause && (e.cause.code || e.cause.message)) || e.name || e) }; }
    finally { writeJSON(stamp, Date.now()); }
  });
}

/* ---- robots.txt ---- */
function parseRobots(txt) {
  const groups = []; let cur = null, open = false;
  for (const line of txt.split(/\r?\n/)) {
    const m = /^\s*([a-z-]+)\s*:\s*(.*?)\s*(#.*)?$/i.exec(line); if (!m) continue;
    const k = m[1].toLowerCase(), v = m[2];
    if (k === "user-agent") { if (!open) { cur = { agents: [], rules: [], delay: 0 }; groups.push(cur); open = true; } cur.agents.push(v.toLowerCase()); }
    else if (cur && (k === "allow" || k === "disallow")) { open = false; if (v) cur.rules.push([k === "allow", v]); }
    else if (cur && k === "crawl-delay") { open = false; cur.delay = +v || 0; }
  }
  const mine = groups.filter(g => g.agents.some(a => a !== "*" && "freeafternoonsreader".startsWith(a.replace(/\/.*$/, ""))));
  const use = mine.length ? mine : groups.filter(g => g.agents.includes("*"));
  return { rules: use.flatMap(g => g.rules), delay: Math.min(60, Math.max(0, ...use.map(g => g.delay))) };
}
function allowed(rules, p) {
  let best = -1, ok = true;
  for (const [allow, pat] of rules) {
    const re = new RegExp("^" + pat.replace(/[.+?^{}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\$(?!$)/g, "\\$"));
    if (re.test(p) && (pat.length > best || (pat.length === best && allow))) { best = pat.length; ok = allow; }
  }
  return ok;
}
async function robots(origin) {
  const f = path.join(CACHE, "robots", hash(origin) + ".json"), old = readJSON(f, null);
  if (old && Date.now() - old.at < 7 * DAY) return old;
  let url = origin + "/robots.txt";
  for (let i = 0; i < 4; i++) {
    const q = await request(url);
    if (q.refused || q.why) return { refused: true };
    if (q.err) return { down: q.err };
    const s = q.res.status, to = q.res.headers.get("location");
    if (s >= 300 && s < 400 && to) { url = new URL(to, url).href; continue; }
    if (s >= 500) return { down: "robots.txt " + s };
    const v = Object.assign({ at: Date.now() }, parseRobots(s === 200 ? q.buf.toString("utf8") : ""));
    writeJSON(f, v); return v;
  }
  return { rules: [], delay: 0 };
}

/* ---- turning a page into text ---- */
const ent = s => s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#8211;|&ndash;/g, "–").replace(/&#8212;|&mdash;/g, "—").replace(/&#8217;|&rsquo;|&#0?39;/g, "’").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d));
function toText(h) {
  h = h.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    /* amenity icons often say what they are only in alt or title */
    .replace(/<(?:img|i|span|svg|a|li|div)\b[^>]*?\b(?:alt|title|aria-label)="([^"]*(?:rest ?room|wash ?room|toilet|bath ?room|privy|outhouse|picnic|parking|wheelchair)[^"]*)"[^>]*>/gi, " [icon: $1] $&");
  return ent(h.replace(/<(br|\/p|\/div|\/li|\/tr|\/h\d|\/td|\/th)[^>]*>/gi, "\n").replace(/<[^>]+>/g, " ")).replace(/[ \t\r]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}
function linksOf(h, base) {
  const out = [], seen = new Set();
  for (const m of h.matchAll(/<a[^>]+href="([^"#]+)"[^>]*>([\s\S]{0,400}?)<\/a>/gi)) {
    const t = ent(m[2].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim(); let u; try { u = new URL(ent(m[1]), base).href; } catch (e) { continue; }
    if (!t || seen.has(u) || !/^https?:/.test(u)) continue; seen.add(u); out.push([t.slice(0, 80), u]);
  }
  return out;
}
function pdfText(buf) {
  const f = path.join(os.tmpdir(), "fa-" + process.pid + "-" + Date.now() + ".pdf"); fs.writeFileSync(f, buf);
  try { return execFileSync("C:/Program Files/Git/ucrt64/bin/pdftotext.exe", ["-layout", f, "-"]).toString(); } catch (e) { return ""; } finally { try { fs.unlinkSync(f); } catch (e) { } }
}
function shape(url, m, cached) {
  const isPdf = m.pdf, html = isPdf ? "" : m.body;
  return { url, final: m.final, status: m.status, html, text: isPdf ? m.body : toText(html), links: isPdf ? [] : linksOf(html, m.final), cached, at: m.at };
}

/* ---- read one page ---- */
async function read(url, opt = {}) {
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  const days = opt.days ?? FRESH_DAYS, file = path.join(CACHE, "pages", hash(url) + ".json"), old = readJSON(file, null);
  if (old && Date.now() - old.at < days * DAY) return shape(url, old, true);
  const none = (skipped, why, status = 0) => old ? Object.assign(shape(url, old, true), { why }) : { url, final: url, status, html: "", text: "", links: [], cached: false, skipped, why };
  let at = url;
  for (let hop = 0; hop < 6; hop++) {
    let u; try { u = new URL(at); } catch (e) { return none("error", "bad address"); }
    const stop = refusal(u.hostname); if (stop) return none("refused", stop.reason + ", " + stop.date);
    const rb = await robots(u.origin);
    if (rb.refused) return none("refused", "refused robots.txt");
    if (rb.down) return none("error", rb.down);
    if (!allowed(rb.rules, u.pathname + u.search)) return none("robots", "robots.txt asks us not to");
    const cond = {}; if (old && old.final === at) { if (old.etag) cond["If-None-Match"] = old.etag; if (old.modified) cond["If-Modified-Since"] = old.modified; }
    const q = await request(at, cond, rb.delay * 1000);
    if (q.refused) return none("refused", q.refused.reason + ", " + q.refused.date);
    if (q.err) return none("error", q.err);
    const s = q.res.status, to = q.res.headers.get("location");
    if (q.why) return none("refused", q.why, s);
    if (s === 304 && old) { old.at = Date.now(); writeJSON(file, old); return shape(url, old, true); }
    if (s >= 300 && s < 400 && to) { at = new URL(to, at).href; continue; }
    if (s >= 500) return none("error", "server error " + s, s);
    const type = q.res.headers.get("content-type") || "", pdf = /pdf/i.test(type) || q.buf.slice(0, 4).toString() === "%PDF";
    const body = s !== 200 ? "" : pdf ? pdfText(q.buf) : /html|text|xml|json|calendar/i.test(type) || !type ? q.buf.slice(0, 40e6).toString("utf8") : "";
    const m = { url, final: at, status: s, pdf, body, at: Date.now(), etag: q.res.headers.get("etag"), modified: q.res.headers.get("last-modified") };
    writeJSON(file, m); return shape(url, m, false);
  }
  return none("error", "too many redirects");
}
module.exports = { read, toText, parseRobots, allowed, refusal, recordRefusal, CACHE, REFUSED, UA };

if (require.main === module) (async () => {
  const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
  if (args[0] === "--refused") { for (const r of allRefused()) console.log(`${refusal(r.host) ? "skip " : "lapsed"}  ${r.date}  ${r.host}  ${r.reason}`); return; }
  const r = await read(args[0], opt("--days") != null ? { days: +opt("--days") } : {});
  console.log(`STATUS ${r.status} ${r.final}${r.cached ? " (saved copy)" : ""}${r.skipped ? " SKIPPED " + r.skipped + ": " + r.why : ""}`);
  let text = r.text; const grep = opt("--grep");
  if (grep) { const re = new RegExp(grep, "i"), L = text.split("\n"), keep = new Set(); L.forEach((l, i) => { if (re.test(l)) for (let j = Math.max(0, i - 1); j <= Math.min(L.length - 1, i + 2); j++) keep.add(j); }); text = [...keep].sort((a, b) => a - b).map(i => L[i]).join("\n"); }
  if (args.includes("--links")) for (const [t, u] of r.links) if (/hour|visit|contact|about|program|calendar|event|admission|price|rate|fee|schedule|season|plan|direction|park|faq|info|facilit|amenit|access/i.test(t + u)) console.log("LINK " + t.slice(0, 60) + " -> " + u);
  console.log(text.slice(0, +(opt("--max") || 6000)));
})();
