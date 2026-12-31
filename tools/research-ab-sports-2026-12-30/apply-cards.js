// node tools/research-ab-sports-2026-12-30/apply-cards.js : kids' programs added to Alberta cards already live, or live once the December 24 batch is (live-card-changes.json).
// A field changes only where today's value is still the one the fix was written against ("was"); anything else is printed and left alone.
// Rows marked "waiting" belong to cards in the December 24 batch: until that is live they print "not live yet" and nothing happens. Safe to run twice.
const fs = require("fs"), path = require("path"), S = JSON.stringify, FILE = "reddeer/places.js";
const L = JSON.parse(fs.readFileSync(path.join(__dirname, "live-card-changes.json"), "utf8")), lines = fs.readFileSync(FILE, "utf8").split("\n");
const read = s => new Function("return " + s.replace(/,\s*$/, ""))(); let done = 0, skip = 0;
const no = (...a) => { console.log("SKIP", ...a); skip++; };
for (const c of L) {
  if (c.gone && lines.includes(`{n:${S(c.n)},gone:1},`)) { console.log("already right:", c.n); continue; }
  const at = lines.map((s, i) => s.startsWith(`{n:${S(c.n)},`) && s.includes(`t:${S(c.t)}`) ? i : -1).filter(i => i >= 0);
  if (!at.length && c.waiting) { console.log("not live yet, run again after the December 24 batch:", c.n); continue; }
  if (at.length !== 1) { no(`(found ${at.length})`, c.n); continue; }
  if (c.gone) { lines[at[0]] = `{n:${S(c.n)},gone:1},`; done++; continue; }
  for (const [f, [was, now]] of Object.entries(c.set)) {
    let s = lines[at[0]]; const cur = read(s)[f] ?? null;
    if (S(cur) === S(now)) { console.log("already right:", c.n, f); continue; }
    if (S(cur) !== S(was)) { no("(changed since)", c.n, f, "is now", S(cur)); continue; }
    const old = `,${f}:${S(was)}`, put = `,${f}:${S(now)}`, i = s.indexOf(old);
    if (i >= 0) s = s.slice(0, i) + put + s.slice(i + old.length); else if (was === null && !s.includes(`,${f}:`)) s = s.replace(/,web:/, () => put + ",web:"); else { no("(row shape)", c.n, f); continue; }
    if (S(read(s)[f]) !== S(now)) { no("(did not take)", c.n, f); continue; }
    lines[at[0]] = s; done++;
  }
}
fs.writeFileSync(FILE, lines.join("\n"));
console.log("fields changed:", done, "skipped:", skip);
