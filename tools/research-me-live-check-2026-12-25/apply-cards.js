// node tools/research-me-live-check-2026-12-25/apply-cards.js : launch-week fixes to Maine cards and events (card-fixes.json).
// A field changes only where today's value is still the one the fix was written against ("was"); anything else is printed and left alone. Safe to run twice.
const fs = require("fs"), path = require("path");
const L = JSON.parse(fs.readFileSync(path.join(__dirname, "card-fixes.json"), "utf8")), S = JSON.stringify;
const files = { place: "places.js", event: "events.js" }, text = {}; let done = 0, skip = 0;
for (const k in files) text[k] = fs.readFileSync(files[k], "utf8").split("\n");
for (const c of L) {
  const lines = text[c.kind], head = `{n:${S(c.n)},`, at = lines.map((s, i) => s.startsWith(head) && (c.kind === "place" ? [c.t, ...(c.set.t || [])].some(t => s.includes(`t:${S(t)}`)) : s.includes(`at:${S(c.at)}`)) ? i : -1).filter(i => i >= 0);
  if (at.length !== 1) { console.log("SKIP (found " + at.length + ")", c.n); skip++; continue; }
  for (const [f, [was, now]] of Object.entries(c.set)) {
    let s = lines[at[0]]; const row = new Function("return " + s.replace(/,\s*$/, ""))(), cur = row[f] === undefined ? null : row[f];
    if (S(cur) === S(now)) { console.log("already right:", c.n, f); continue; }
    if (S(cur) !== S(was)) { console.log("SKIP (changed since):", c.n, f, "is now", S(cur)); skip++; continue; }
    if (was === null) s = s.replace(/,web:/, () => `,${f}:${S(now)},web:`); else { const i = s.indexOf(`${f}:${S(was)}`); if (i < 0) { console.log("SKIP (row shape):", c.n, f); skip++; continue; } s = s.slice(0, i) + `${f}:${S(now)}` + s.slice(i + `${f}:${S(was)}`.length); }
    const chk = new Function("return " + s.replace(/,\s*$/, ""))(); if (S(chk[f]) !== S(now)) { console.log("SKIP (did not take):", c.n, f); skip++; continue; }
    lines[at[0]] = s; done++;
  }
}
for (const k in files) fs.writeFileSync(files[k], text[k].join("\n"));
console.log("fields changed:", done, "skipped:", skip);
