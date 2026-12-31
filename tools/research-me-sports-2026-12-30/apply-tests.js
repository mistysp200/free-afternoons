// node tools/research-me-sports-2026-12-30/apply-tests.js : search tests that go with the new Maine programs. Safe to run twice.
// "skool": Small Point Summer School is a fair first answer, so Abbot Fletcher Sailing School may come fourth.
// The new test keeps the curling rink first near home now that it also shows on Sports & clubs (xv).
const fs = require("fs"), F = "tools/search-cases.js"; let s = fs.readFileSync(F, "utf8");
const swap = (was, now) => { if (s.includes(now)) return console.log("already right"); if (s.split(was).length !== 2) { console.error("STOP: this line has changed since: " + was); process.exitCode = 1; return; } s = s.replace(was, () => now); console.log("changed"); };
swap('["skool", 0, ["Abbot Fletcher Sailing School"], 3, { sounds: 1 }],', '["skool", 0, ["Abbot Fletcher Sailing School"], 4, { sounds: 1 }],\n    ["curling", "Belfast", ["Belfast Curling Club"], 1],');
fs.writeFileSync(F, s);
