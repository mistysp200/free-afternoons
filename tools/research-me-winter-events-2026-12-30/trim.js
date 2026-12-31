// node tools/research-me-winter-events-2026-12-30/trim.js : takes out classes that have already started ("_by" is the first day), so nobody is sent to a class under way.
// add-events.js skips past dates by itself, but it can't tell a class from a drop-in.
const fs = require("fs"), path = require("path"), today = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
for (const f of ["events-stage1.json", "events-stage2.json"]) {
  const p = path.join(__dirname, f), a = JSON.parse(fs.readFileSync(p, "utf8")), out = a.filter(e => e._by && e._by <= today);
  fs.writeFileSync(p, "[\n" + a.filter(e => !out.includes(e)).map(e => JSON.stringify(e)).join(",\n") + "\n]\n");
  console.log(f, "kept", a.length - out.length, out.length ? "taken out: " + out.map(e => e.n + " @ " + e.at).join("; ") : "");
}
