// node tools/research-me-launch-week-2026-12-25/apply.js : launch-week events and New Year's Eve library hours (fixes.json).
// Run it AFTER tools/research-me-live-check-2026-12-25/apply-cards.js. A field changes only where today's value is still the one the fix
// was written against; anything else is printed and left alone. Safe to run twice. Add --dry to look without writing.
const fs = require("fs"), path = require("path"), S = JSON.stringify, dry = process.argv.includes("--dry");
const L = JSON.parse(fs.readFileSync(path.join(__dirname, "fixes.json"), "utf8"));
const files = { place: "places.js", event: "events.js" }, text = {}; let done = 0, right = 0, skip = 0;
const ORDER = { place: ["n","t","st","ll","pa","ty","tp","cs","kc","ac","ct","hs","h","cx","m","hy","s","f","cr","pk","pkm","ed","tip","wg","wt","dy","hu","ag","vt","ts","surf","web","src","checked"], event: ["n","at","r","d","s","e","ad","from","until","skip","m","ag","ct","hs","lt","reg","ed","web","src","checked"] };
const read = s => new Function("return " + s.replace(/,\s*$/, ""))();
for (const k in files) text[k] = fs.readFileSync(files[k], "utf8").split("\n");
for (const c of L) {
  const lines = text[c.kind], head = `{n:${S(c.n)},`, at = lines.map((s, i) => s.startsWith(head) && s.includes(c.kind === "place" ? `,t:${S(c.t)},` : `,at:${S(c.at)},`) ? i : -1).filter(i => i >= 0 && (!c.has || c.set.d ? !c.has || /,d:\[/.test(lines[i]) : /,r:"/.test(lines[i])));
  if (at.length !== 1) { console.log("SKIP (found " + at.length + ")", c.n); skip++; continue; }
  for (const [f, [was, now]] of Object.entries(c.set)) {
    let s = lines[at[0]]; const row = read(s), cur = row[f] === undefined ? null : row[f];
    if (S(cur) === S(now)) { right++; continue; }
    if (S(cur) !== S(was)) { console.log("SKIP (changed since):", c.n, f, "is now", S(cur)); skip++; continue; }
    if (was === null) {
      const next = ORDER[c.kind].slice(ORDER[c.kind].indexOf(f) + 1).find(k => row[k] !== undefined), i = s.indexOf(`,${next}:`);
      if (i < 0) { console.log("SKIP (row shape):", c.n, f); skip++; continue; } s = s.slice(0, i) + `,${f}:${S(now)}` + s.slice(i);
    } else { const old = `,${f}:${S(was)}`, i = s.indexOf(old); if (i < 0) { console.log("SKIP (row shape):", c.n, f); skip++; continue; } s = s.slice(0, i) + `,${f}:${S(now)}` + s.slice(i + old.length); }
    const want = { ...row, [f]: now }, got = read(s); if (S(Object.keys(want).sort().map(k => want[k])) !== S(Object.keys(got).sort().map(k => got[k]))) { console.log("SKIP (did not take):", c.n, f); skip++; continue; }
    lines[at[0]] = s; done++;
  }
}
if (!dry) for (const k in files) fs.writeFileSync(files[k], text[k].join("\n"));
console.log("fields changed:", done, "already right:", right, "skipped:", skip, dry ? "(dry run)" : "");
