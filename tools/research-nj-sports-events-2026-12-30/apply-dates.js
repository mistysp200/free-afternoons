// node tools/research-nj-sports-events-2026-12-30/apply-dates.js : adds later dates to events already in nnj/events.js (live-event-dates.json).
// Matches name, host and start time. Dates already there or already past are left alone. Safe to run twice.
const fs = require("fs"), path = require("path"), S = JSON.stringify, FILE = "nnj/events.js";
const L = JSON.parse(fs.readFileSync(path.join(__dirname, "live-event-dates.json"), "utf8")), lines = fs.readFileSync(FILE, "utf8").split("\n");
const today = new Date().toLocaleDateString("en-CA"); let done = 0, skip = 0;
for (const e of L) {
  const at = lines.map((s, i) => s.startsWith(`{n:${S(e.n)},at:${S(e.at)},`) && s.includes(`,s:${S(e.s)}`) && /,d:\[/.test(s) ? i : -1).filter(i => i >= 0);
  if (at.length > 1) { const same = at.filter(i => JSON.parse(lines[i].match(/,d:(\[[^\]]*\])/)[1]).join() === e.was.join()); if (same.length === 1) at.splice(0, at.length, same[0]); }
  if (at.length !== 1) { console.log(`SKIP (found ${at.length})`, e.n, "@", e.at); skip++; continue; }
  const s = lines[at[0]], m = s.match(/,d:(\[[^\]]*\])/), have = JSON.parse(m[1]), add = e.add.filter(d => d >= today && !have.includes(d));
  if (!add.length) { console.log("already right:", e.n); continue; }
  lines[at[0]] = s.replace(m[0], () => ",d:" + S(have.concat(add).sort())); done++;
}
fs.writeFileSync(FILE, lines.join("\n"));
console.log("events extended:", done, "skipped:", skip);
