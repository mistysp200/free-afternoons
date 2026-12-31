// node tools/research-nh-winter-events-2026-12-30/apply-events.js : fixes to events already on the New Hampshire site (event-fixes.json).
// A field changes only where today's value is still the one the fix was written against; anything else is printed and left alone. Safe to run twice.
const fs = require("fs"), path = require("path"), S = JSON.stringify, FILE = "nh/events.js";
const L = JSON.parse(fs.readFileSync(path.join(__dirname, "event-fixes.json"), "utf8")); let src = fs.readFileSync(FILE, "utf8"); const lines = src.split("\n");
const read = s => new Function("return " + s.replace(/,\s*$/, ""))(); let done = 0, gone = 0, skip = 0;
const order = ["n","at","r","d","s","e","ad","from","until","skip","m","ag","ct","hs","lt","reg","ed","web","src","checked"];
const row = s => { try { return /^\{n:/.test(s) ? read(s) : null; } catch (x) { return null; } };
for (const c of L) {
  const at = lines.map((s, i) => { const e = row(s); return e && e.n === c.n && e.at === c.at ? i : -1; }).filter(i => i >= 0);
  if (at.length !== 1) { console.log(`SKIP (found ${at.length}, already done or changed):`, c.n); skip++; continue; }
  const i = at[0]; if (c.remove) { lines.splice(i, 1); gone++; continue; }
  const e = read(lines[i]); let ok = true;
  for (const [f, [was]] of Object.entries(c.set)) if (S(e[f] ?? null) !== S(was) && S(e[f] ?? null) !== S(c.set[f][1])) { console.log("SKIP (changed since):", c.n, f, "is now", S(e[f] ?? null)); ok = false; }
  if (!ok) { skip++; continue; }
  const extra = Object.keys(e).filter(k => !order.includes(k)); if (extra.length) { console.log("SKIP (unknown field " + extra + "):", c.n); skip++; continue; }
  for (const [f, [, now]] of Object.entries(c.set)) { if (S(e[f] ?? null) !== S(now)) done++; if (now === null) delete e[f]; else e[f] = now; }
  e.checked = "2026-12-30"; lines[i] = "{" + order.filter(k => e[k] !== undefined).map(k => k + ":" + S(e[k])).join(",") + "}" + (/,\s*$/.test(lines[i]) ? "," : "");
}
src = lines.join("\n").replace(/,\n\];/, "\n];"); const W = {}; new Function("window", src)(W); fs.writeFileSync(FILE, src);
console.log("fields changed:", done, "removed:", gone, "skipped:", skip, "events now:", W.EVENTS.length);
