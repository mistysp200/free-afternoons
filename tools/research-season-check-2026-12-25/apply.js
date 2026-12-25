// node tools/research-season-check-2026-12-25/apply.js me|nj|ab : season and seasonal-hours fixes, one site at a time (fixes-me.json, fixes-nj.json, fixes-ab.json).
// A field changes only where today's value is still the one the fix was written against; anything else is printed and left alone.
// Only the named field of the row may change: the rest of the row is compared before and after. Safe to run twice.
const fs = require("fs"), path = require("path"), S = JSON.stringify;
const site = process.argv[2], FILE = { me: "places.js", nj: "nnj/places.js", ab: "reddeer/places.js" }[site];
if (!FILE) { console.log("say which site: me, nj or ab"); process.exit(1); }
const L = JSON.parse(fs.readFileSync(path.join(__dirname, `fixes-${site}.json`), "utf8")), lines = fs.readFileSync(FILE, "utf8").split("\n");
const read = s => new Function("return " + s.replace(/,\s*$/, ""))(); let done = 0, skip = 0, right = 0, later = 0;
const no = (...a) => { console.log("SKIP", ...a); skip++; };
for (const c of L) {
  const at = lines.map((s, i) => s.startsWith(`{n:${S(c.n)},`) && !/,gone:1\}/.test(s) && S(read(s).t) === S(c.t) ? i : -1).filter(i => i >= 0);
  if (!at.length && c.later) { console.log("not listed yet:", c.n); later++; continue; }
  if (at.length !== 1) { no(`(found ${at.length})`, c.n); continue; }
  for (const [f, [was, now]] of Object.entries(c.set)) {
    const s = lines[at[0]], row = read(s), cur = row[f] ?? null;
    if (S(cur) === S(now)) { right++; continue; }
    if (S(cur) !== S(was)) { no("(changed since)", c.n, f, "is now", S(cur)); continue; }
    const old = `,${f}:${S(was)}`, put = `,${f}:${S(now)}`, i = s.indexOf(old);
    const t = i >= 0 ? s.slice(0, i) + put + s.slice(i + old.length) : was === null && !(f in row) ? s.replace(/,web:/, () => put + ",web:") : s;
    let after = null; try { after = read(t); } catch (e) { }
    if (!after || S(after[f]) !== S(now) || Object.keys({ ...row, ...after }).some(k => k !== f && S(after[k]) !== S(row[k]))) { no("(row shape)", c.n, f); continue; }
    lines[at[0]] = t; done++;
  }
}
fs.writeFileSync(FILE, lines.join("\n"));
console.log(`fields changed: ${done} skipped: ${skip}${right ? " already right: " + right : ""}${later ? " not listed yet: " + later : ""}`);
