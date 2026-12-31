/* Camp recheck wave.  node tools/camps-check.js [--all] [--year 2027]
   Fetches the official page of every summer camp listed (field cm in each region's places.js) and says which
   have posted the new season (the page names the year together with a price or a month), which still haven't,
   and which pages the script can't read (those need Claude in Chrome: JavaScript-only pages, Facebook, 403s).
   Camps already marked posted are skipped unless --all. State lives in tools/camps-state.json (last check,
   page fingerprint, first date the year was seen). A camp whose listing text already names the year counts as
   posted. Run it in a wave (Jan 5, Jan 20, then about every two weeks to mid-May) and update the listings for
   whatever it reports as newly posted: the page is the source for ages, dates and prices.  Plain fetches only;
   nothing is written to the site. */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.join(__dirname, ".."), STATE = path.join(__dirname, "camps-state.json");
const ALL = process.argv.includes("--all"), yi = process.argv.indexOf("--year"), Y = yi > 0 ? process.argv[yi + 1] : "2027";
const state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : {};
const regions = [["me", "."], ["nj", "nnj"], ["ab", "reddeer"], ["nh", "nh"], ["vt", "vt"]];
const camps = [];
for (const [rk, dir] of regions) {
  const f = path.join(ROOT, dir, "places.js"); if (!fs.existsSync(f)) continue;
  for (const p of new Function(fs.readFileSync(f, "utf8") + ";return PLACES")()) for (const c of p.cm || [])
    if (/^https?:/.test(c[4] || "")) camps.push({ rk, place: p.n, name: c[0], url: c[4], listed: [c[2], c[3]].join(" ").includes(Y) });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* placeholder wording: a page that only promises the new season is not posted yet */
const HOLD = /stay tuned|check back|coming soon|will be (posted|announced|available)|normally opens|opens in (jan|feb|mar)|to be announced|tbd|\btba\b|not yet|dates and details|later this|more information to come/i;
const MON = /(jan|feb|mar|apr|may|june?|july?|aug|sept?)[a-z]*\.?\s+\d{1,2}/i;
async function page(u) {
  try {
    const r = await fetch(u, { headers: { "User-Agent": "Mozilla/5.0 (compatible; free-afternoons-camp-check)" }, redirect: "follow", signal: AbortSignal.timeout(25000) });
    if (!r.ok) return { err: "HTTP " + r.status };
    const t = (await r.text()).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/\s+/g, " ");
    return { t };
  } catch (e) { return { err: e.name === "TimeoutError" ? "timeout" : String(e.cause && e.cause.code || e.message) } }
}
(async () => {
  const today = new Date().toISOString().slice(0, 10), rep = { newly: [], still: [], unread: [], changed: [], done: 0 };
  const seen = new Set();
  for (const c of camps) {
    if (seen.has(c.url + c.name)) continue; seen.add(c.url + c.name);
    const k = c.url, s = state[k] = state[k] || {};
    if (c.listed) s.posted = s.posted || (s.firstSeen || today);
    if (s.posted && !ALL) { rep.done++; continue }
    const r = await page(k); await sleep(1200);
    s.checked = today;
    if (r.err) { s.err = r.err; rep.unread.push(`${c.place}: ${c.name} (${r.err})  ${k}`); continue }
    delete s.err;
    const fp = crypto.createHash("sha1").update(r.t).digest("hex").slice(0, 10);
    if (s.fp && s.fp !== fp) rep.changed.push(`${c.place}: ${c.name}`);
    s.fp = fp;
    const near = (r.t.match(new RegExp(`.{0,80}${Y}.{0,80}`, "g")) || []).filter(x => !HOLD.test(x) && /camp|session|week|tuition/i.test(x) && (MON.test(x) || /\$\s?\d/.test(x)));
    if (near.length) { if (!s.posted) { s.posted = today; s.firstSeen = today; rep.newly.push(`${c.place}: ${c.name}  ${k}\n      …${near[0].trim()}…`) } }
    else rep.still.push(`${c.place}: ${c.name}`);
  }
  fs.writeFileSync(STATE, JSON.stringify(state, null, 1));
  const L = (h, a) => a.length ? `\n${h} (${a.length})\n  ` + a.join("\n  ") : "";
  console.log(`Camp wave ${today}, season ${Y}: ${camps.length} camps listed, ${rep.done} already posted (skipped).`);
  console.log(L("NEWLY POSTED: update the listing from the page", rep.newly) + L("Not posted yet", rep.still) + L("Page changed since last check (may be news)", rep.changed) + L("Could not read: check in Chrome", rep.unread));
})();
