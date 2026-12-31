"use strict";
/* The listing rechecker. For each fact on a card it keeps the source page and the exact words that back it up
   (tools/recheck/evidence-<site>.json; the pages never load these). It rereads the page: words still there = the fact holds.

     node tools/recheck.js seed [site…]             finds backing words in the pages already saved on this PC (no web reading)
     node tools/recheck.js run [site…] [--mark]     rereads the pages of listings due by the end of this month; --mark writes `checked`
          --due 2027-01     due by the end of that month instead       --limit 200     at most this many listings
          --days 20         a copy saved in the last 20 days counts as read       --all     every listing with backing words (--backed: only those with every fact backed)
          --dry             only counts the pages it would read                    --no-first       skip listings with no stored words
     node tools/recheck.js add facts.json           what a session read: [{"site","n","t","f":"hs|ct|pk|hsp","u":"page","q":"exact words"}]
                                                    refused unless the words really are on that page
     node tools/recheck.js show "Name"              what is stored for a listing
     node tools/recheck.js stats
   site: me nh nj ab vt. The report for a session goes to _review/recheck-<site>.md, grouped by the organization that owns the pages.

   A listing is marked checked only when its hours, its price and its homeschool programs (if it has them) all have backing words
   that are still on the page, and no new notice (closed, moved, new hours) has appeared there. A library's "Free" needs none.
   Parking is reread when words are stored for it, but having none doesn't hold a listing back. When card text is edited, its old
   words no longer count. `checked` is the day the page was read, never later. */
const fs = require("fs"), path = require("path"), crypto = require("crypto"), { execFileSync } = require("child_process");
const M = require("./recheck/match.js"), RP = require("./read-page.js");
const ROOT = path.join(__dirname, ".."), DIR = { me: ".", nh: "nh", nj: "nnj", ab: "reddeer", vt: "vt" }, LABEL = { hs: "hours", ct: "price", pk: "parking", hsp: "homeschool programs" };
const args = process.argv.slice(2), cmd = args[0], opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; }, flag = k => args.includes(k);
const sites = args.slice(1).filter(a => DIR[a]); if (!sites.length) sites.push(...Object.keys(DIR));
const short = s => crypto.createHash("sha1").update(s).digest("hex").slice(0, 10), iso = d => new Date(d).toLocaleDateString("en-CA"), YEAR = new Date().getFullYear(), TODAY = iso(Date.now());
const load = s => new Function(fs.readFileSync(path.join(ROOT, DIR[s], "places.js"), "utf8") + ";return PLACES")().filter(p => p.n && !p.same && !p.gone);
const EVD = process.env.RECHECK_EV || path.join(__dirname, "recheck"); /* another folder, for trying things out */
const evF = s => path.join(EVD, `evidence-${s}.json`), readEv = s => fs.existsSync(evF(s)) ? JSON.parse(fs.readFileSync(evF(s), "utf8")) : {};
const saveEv = (s, e) => { const f = evF(s); fs.writeFileSync(f + ".new", "{\n" + Object.keys(e).sort().map(k => JSON.stringify(k) + ":" + JSON.stringify(e[k])).join(",\n") + "\n}\n"); fs.renameSync(f + ".new", f); };
const key = p => p.n + "|" + p.t, full = u => /^https?:/i.test(u) ? u : "https://" + u, host = u => { try { return new URL(full(u)).host.replace(/^www\./, "").toLowerCase(); } catch (e) { return "?"; } };
const card = (p, f) => short(f === "hs" ? JSON.stringify([p.hs, p.h]) : String(p[f])), pageKey = u => full(u).replace(/^http:/i, "https:").replace(/\/\/www\./i, "//").replace(/[/#]+$/, "").toLowerCase();
const urls = p => { const seen = new Set(); return [p.web, ...(p.src || [])].filter(Boolean).filter(u => { const k = pageKey(u); return !seen.has(k) && seen.add(k); }).map(full); };
/* facts a listing must have words for before a script may mark it checked */
const needs = p => [p.hs ? "hs" : "", p.ct && !(p.ty === "library" && /^free\.?$/i.test(p.ct)) ? "ct" : "", p.hsp ? "hsp" : ""].filter(Boolean);
/* the owner of the page: its host, or on a shared host the first part of the path */
const owner = u => { const h = host(u); return /(sites\.google|wixsite|weebly|facebook|squarespace|teamsnap|sportsengine|leagueapps)\./.test(h) ? h + "/" + (new URL(full(u)).pathname.split("/")[1] || "") : h; };

/* ---- when a listing is due (the table in REVIEW.md) ---- */
function due(p, by) {
  if (!p.checked) return 1; const add = n => { const d = new Date(p.checked + "T12:00"); d.setMonth(d.getMonth() + n); return iso(d); }, by1 = new Date(by + "T12:00"), mo = by1.getMonth() + 1;
  if (/\b(sched|hsprog)\b/.test(p.f || "") || p.hsp || /^(lesson|arts|group)$/.test(p.ty)) { if (add(1) <= by) return 2; }
  if (/-/.test(p.m || "") && add(1) <= by) { const [a, b] = p.m.split("-").map(Number); if (a === mo % 12 + 1 || b === mo) return 3; }
  if (/^(trail|beach|play|library)$/.test(p.ty) && p.m === "all") return add(6) <= by ? 4 : 0;
  return add(3) <= by ? 5 : 0;
}
/* a saved page, straight from the reader's folder, whatever its age */
function saved(u) {
  const tries = new Set([u, u.replace(/\/$/, ""), u.replace(/\/?$/, "/")]); for (const x of [...tries]) tries.add(x.includes("//www.") ? x.replace("//www.", "//") : x.replace("//", "//www."));
  let best = null; for (const x of tries) { const f = path.join(RP.CACHE, "pages", crypto.createHash("sha1").update(x).digest("hex") + ".json"); if (!fs.existsSync(f)) continue; try { const m = JSON.parse(fs.readFileSync(f, "utf8")); if (m.status === 200 && m.body && (!best || m.at > best.at)) best = Object.assign(m, { u: x }); } catch (e) { } }
  return best && { u: best.u, at: best.at, text: best.pdf ? best.body : RP.toText(best.body) };
}
const sharedPages = () => { const n = {}; for (const s of Object.keys(DIR)) for (const p of load(s)) for (const u of urls(p)) n[pageKey(u)] = (n[pageKey(u)] || 0) + 1; return u => n[pageKey(u)] > 1; };

/* other saved pages of the same site that sound like hours, visit or price pages */
function sitePages() {
  const by = {}, D = path.join(RP.CACHE, "pages"); for (const f of fs.readdirSync(D)) { let m; try { m = JSON.parse(fs.readFileSync(path.join(D, f), "utf8")); } catch (e) { continue; }
    if (m.status === 200 && m.body && /hour|visit|contact|location|about|admission|rates?\b|fees?\b|pric|ticket|direction|tuition|info|plan-/i.test(m.url.replace(/^https?:\/\/[^/]+/, "")) && !/event|calendar|news|blog|\/20\d\d\//i.test(m.url)) (by[host(m.url)] = by[host(m.url)] || []).push(m.url); }
  return by;
}
function seed() {
  const site = sitePages(), onHost = {}; for (const s of Object.keys(DIR)) for (const p of load(s)) for (const h of new Set(urls(p).map(host))) onHost[h] = (onHost[h] || 0) + 1;
  const shared = sharedPages(), memo = new Map(), get = u => { if (!memo.has(u)) { memo.set(u, saved(u)); if (memo.size > 400) memo.delete(memo.keys().next().value); } return memo.get(u); };
  for (const s of sites) {
    const ev = readEv(s), c = { listings: 0, pages: 0, hs: 0, ct: 0, ready: 0 }, why = {};
    for (const p of load(s)) {
      c.listings++; const e = ev[key(p)] || {}, own = urls(p), mine = new Set(own.map(pageKey)), h0 = p.web && host(p.web), pages = own.map(get).filter(Boolean);
      for (const u of h0 && onHost[h0] <= 40 ? (site[h0] || []).slice(0, 30) : []) if (!mine.has(pageKey(u))) { const g = get(u); if (g) { mine.add(pageKey(u)); pages.push(Object.assign({ far: onHost[h0] > 1 }, g)); } } c.pages += pages.length;
      for (const f of ["hs", "ct"]) {
        if (!p[f] || !needs(p).includes(f)) continue; if (e[f] && e[f].c === card(p, f) && (e[f].by === "session" || !flag("--again"))) { c[f]++; continue; } delete e[f]; let last = pages.length ? "" : "no saved page";
        for (const pg of pages) { const r = M[f === "hs" ? "hours" : "price"](p, pg.text, { shared: pg.far || shared(pg.u), year: YEAR }); if (r.q && (!e[f] || r.whole && e[f].part)) { e[f] = Object.assign({ u: pg.u, q: r.q, c: card(p, f), at: iso(pg.at) }, r.whole ? {} : { part: 1 }, { al: M.alerts(pg.text).map(short) }); if (r.whole) break; } else if (!r.q) last = r.why; }
        if (e[f]) c[f]++; else { const k = LABEL[f] + ": " + last.replace(/^".*"/, "another word"); why[k] = (why[k] || 0) + 1; }
      }
      if (Object.keys(e).length) ev[key(p)] = e; else delete ev[key(p)]; if (ready(p, e)) c.ready++;
    }
    saveEv(s, ev); console.log(`${s}: ${c.listings} listings, ${c.pages} saved pages; words found for hours ${c.hs}, price ${c.ct}; every needed fact backed: ${c.ready}`);
    if (flag("--why")) for (const [k, v] of Object.entries(why).sort((a, b) => b[1] - a[1])) console.log("   " + v + "  " + k);
  }
}
const live = (p, e, f) => e && e[f] && e[f].c === card(p, f), ready = (p, e) => needs(p).length > 0 && needs(p).every(f => live(p, e, f) && !e[f].part);

/* could a script find words for this fact at all? (plain weekly hours, dawn to dusk, dollar amounts or a plain "Free") */
const tryable = (p, f) => f === "hs" ? !!M.cardWeek(p.h) || p.h === "* dawn-dusk" : f === "ct" ? /\$|^free\.?$/i.test(p.ct) : false;
async function run() {
  const m = opt("--due") || TODAY.slice(0, 7), by = iso(new Date(+m.slice(0, 4), +m.slice(5), 0, 12)), days = +(opt("--days") || 20), limit = +(opt("--limit") || 1e9); fs.mkdirSync(path.join(ROOT, "_review"), { recursive: true });
  for (const s of sites) {
    const ev = readEv(s), P = load(s), list = P.map(p => ({ p, g: due(p, by), e: ev[key(p)] || {} })).filter(x => flag("--all") ? (flag("--backed") ? ready(x.p, x.e) : Object.keys(x.e).length) : x.g).sort((a, b) => a.g - b.g || (a.p.checked || "").localeCompare(b.p.checked || "")).slice(0, limit);
    /* one read per page, however many listings lean on it; different sites side by side, one page at a time on each */
    const want = new Map(); for (const x of list) for (const f in x.e) if (live(x.p, x.e, f)) want.set(x.e[f].u, null);
    /* a first reading: a fact with no words yet gets its listing's own pages (three at most) read once and searched */
    const shared = sharedPages(), first = new Map(); if (!flag("--no-first")) for (const x of list) { const f = needs(x.p).filter(f => !live(x.p, x.e, f) && tryable(x.p, f)); if (f.length) { const u = urls(x.p).slice(0, 3); first.set(x, [f, u]); for (const y of u) if (!want.has(y)) want.set(y, null); } }
    if (flag("--dry")) { const old = Date.now() - days * 864e5; let have = 0; for (const u of want.keys()) { const g = saved(u); if (g && g.at > old) have++; } console.log(`${s}: ${list.length} due by ${by}; ${want.size} pages on ${new Set([...want.keys()].map(host)).size} sites, ${have} already saved, about ${want.size - have} to read. Listings with stored words: ${list.filter(x => Object.keys(x.e).length).length}, fully backed: ${list.filter(x => ready(x.p, x.e)).length}`); continue; }
    const byHost = {}; for (const u of want.keys()) (byHost[host(u)] = byHost[host(u)] || []).push(u); const q = Object.values(byHost).sort((a, b) => b.length - a.length), stat = { read: 0, saved: 0, failed: 0 };
    await Promise.all(Array.from({ length: 16 }, async () => { while (q.length) for (const u of q.shift()) { let r; try { r = await RP.read(u, { days }); } catch (e) { r = { skipped: "error", why: String(e) }; } want.set(u, r); stat[r.skipped || r.why ? "failed" : r.cached ? "saved" : "read"]++; } }));
    let found = 0; for (const [x, [fs2, us]] of first) for (const f of fs2) for (const u of us) { const g = want.get(u); if (!g || g.skipped || g.status !== 200) continue; const m = M[f === "hs" ? "hours" : "price"](x.p, g.text, { shared: shared(u), year: YEAR });
      if (m.q && (!live(x.p, x.e, f) || m.whole && x.e[f].part)) { if (!live(x.p, x.e, f)) found++; x.e[f] = Object.assign({ u, q: m.q, c: card(x.p, f), at: iso(g.at || Date.now()) }, m.whole ? {} : { part: 1 }, { al: M.alerts(g.text).map(short) }); ev[key(x.p)] = x.e; if (m.whole) break; } }
    const mark = [], rows = [];
    for (const { p, e, g } of list) {
      const notes = [], reads = []; let hard = false;
      for (const f in e) { if (!live(p, e, f)) { notes.push(`${LABEL[f]}: the card changed since the words were stored`); continue; } const r = want.get(e[f].u), say = t => { notes.push(`${LABEL[f]}: ${t} <${e[f].u}>`); hard = true; };
        if (!r || r.skipped || r.why) say(`page not read (${r ? r.skipped || "" : ""} ${r ? r.why || "" : ""})`.replace(/\( /, "(")); else if (r.status !== 200) say(`page is gone (${r.status})`);
        else if (!M.has(r.text, e[f].q)) say(`the words are gone or changed. Were: "${e[f].q.slice(0, 220)}"`);
        else { const fresh = M.alerts(r.text).filter(a => !(e[f].al || []).includes(short(a))); if (fresh.length) say(`new notice on the page: "${fresh[0].slice(0, 200)}"`); else { reads.push(iso(r.at || Date.now())); e[f].at = iso(r.at || Date.now()); } } }
      const miss = needs(p).filter(f => !live(p, e, f)), part = needs(p).filter(f => live(p, e, f) && e[f].part);
      if (!hard && ready(p, e)) { const d = reads.sort()[0]; if (d && d > (p.checked || "")) mark.push({ n: p.n, t: p.t, v: d }); continue; }
      if (miss.length) notes.push("no stored words for " + miss.map(f => LABEL[f]).join(", ")); if (part.length) notes.push("only partly backed: " + part.map(f => LABEL[f]).join(", "));
      const top = hard ? 0 : 1; rows.push({ top, g, own: owner((Object.values(e)[0] || {}).u || p.web || (p.src || [])[0] || "?"), line: `- **${p.n}** (${p.t}), last checked ${p.checked}: ${notes.join("; ")}` + (hard || !p.web && !p.src ? "" : ` <${full(p.web || p.src[0])}>`) });
    }
    saveEv(s, ev); const part = (t, r) => { if (!r.length) return ""; const o = {}; for (const x of r) (o[x.own] = o[x.own] || []).push(x.line); return `\n## ${t} (${r.length})\n` + Object.entries(o).sort((a, b) => b[1].length - a[1].length).map(([k, v]) => `\n### ${k} (${v.length})\n${v.join("\n")}\n`).join(""); };
    const f = `_review/recheck-${s}.md`; fs.writeFileSync(path.join(process.env.RECHECK_EV || ROOT, path.basename(process.env.RECHECK_EV ? f : "") || f), `# Rechecker, ${s}, ${TODAY}\n\nDue by ${by}: ${list.length}. Still true: ${list.length - rows.length}. For a session: ${rows.length}.\nPages: ${stat.read} read, ${stat.saved} from the saved copies, ${stat.failed} not read.\nAfter confirming a fact, store its words with \`node tools/recheck.js add\`, so next time the script can do it.\n` + part("Look first: something changed or could not be read", rows.filter(x => !x.top)) + part("Needs a first reading: no words stored yet", rows.filter(x => x.top)));
    console.log(`${s}: ${list.length} due by ${by}; ${list.length - rows.length} still true (${mark.length} with a newer date), ${rows.filter(x => !x.top).length} changed or unread, ${rows.filter(x => x.top).length} need a first reading. Pages: ${stat.read} read, ${stat.saved} saved, ${stat.failed} failed; words newly found for ${found} facts. ${f}`);
    if (mark.length) { const v = `_review/checked-${s}.json`; fs.writeFileSync(path.join(ROOT, v), JSON.stringify(mark)); if (flag("--mark")) console.log("  " + execFileSync(process.execPath, ["tools/set-field.js", DIR[s], "checked", v], { cwd: ROOT }).toString().trim()); }
  }
}
async function add() {
  const F = JSON.parse(fs.readFileSync(args[1], "utf8")), evs = {}; let ok = 0;
  for (const r of F) { const p = DIR[r.site] && load(r.site).find(p => p.n === r.n && (!r.t || p.t === r.t)); const no = w => console.log(`refused: ${r.n} ${r.f}: ${w}`);
    if (!p || !LABEL[r.f] || !p[r.f]) { no("no such listing or field"); continue; } if (M.flat(r.q).length < 6) { no("too short to mean anything"); continue; }
    const g = await RP.read(r.u, { days: 3 }); if (g.skipped || g.status !== 200) { no(`page not read (${g.skipped || g.status})`); continue; } if (!M.has(g.text, r.q)) { no("those words are not on the page"); continue; }
    const ev = evs[r.site] = evs[r.site] || readEv(r.site); (ev[key(p)] = ev[key(p)] || {})[r.f] = { u: r.u, q: M.flat(r.q), c: card(p, r.f), at: iso(g.at), by: "session", al: M.alerts(g.text).map(short) }; ok++; }
  for (const s in evs) saveEv(s, evs[s]); console.log(`${ok} of ${F.length} stored`);
}
if (require.main === module) (async () => {
  if (cmd === "seed") return seed(); if (cmd === "run") return run(); if (cmd === "add") return add();
  if (cmd === "show") { for (const s of Object.keys(DIR)) { const ev = readEv(s); for (const k in ev) if (k.toLowerCase().includes(args[1].toLowerCase())) console.log(s, k, JSON.stringify(ev[k], null, 1)); } return; }
  if (cmd === "stats") { for (const s of sites) { const ev = readEv(s), P = load(s); console.log(`${s}: ${P.length} listings, words stored for ${P.filter(p => ev[key(p)]).length}, every needed fact backed for ${P.filter(p => ready(p, ev[key(p)] || {})).length}`); } return; }
  console.log("See the top of tools/recheck.js: seed, run, add, show, stats");
})();
module.exports = { due, needs, load, readEv, key, ready };
