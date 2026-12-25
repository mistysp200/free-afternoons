// node tools/research-season-check-2026-12-25/apply-check.js : OPTIONAL. Adds the season check to tools/check.js (one exact-text insert; safe to run twice).
const fs = require("fs"), F = "tools/check.js", s = fs.readFileSync(F, "utf8"), at = "/* the parking hint reads the same";
const add = `/* season against hours (tools/season-check.js): a reminder of new disagreements; a backwards day range ("5-0") reads as Closed every day, so that one fails */
try { const S = require("./season-check.js").run(); S.bad.length ? fail("hours with a backwards day range (write 0,5-6, not 5-0): " + S.bad.join("; ")) : S.open.length ? console.log("! season and hours disagree on " + S.open.length + " cards, to look at: node tools/season-check.js --list, then --accept once each is fixed or fine") : ok("season and hours agree"); }
catch (e) { fail("season check: " + e.message); }
`;
if (s.includes("./season-check.js")) console.log("already there"); else if (s.split(at).length !== 2) { console.log("SKIP: the place to insert has changed"); process.exit(1); } else { fs.writeFileSync(F, s.replace(at, () => add + at)); console.log("added"); }
