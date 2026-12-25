// node tools/research-prelaunch-fixes-2026-12-25/run.js launch|nj|ab : runs the four sets of December 25 fixes in order and compares each count with the one from the test copy.
//   launch = Maine and New Hampshire, plus the season check in tools/check.js      nj = North Jersey (after its own places are in)      ab = Alberta
// Safe to run twice: a second run changes nothing and says so. It writes data and code files only; it never builds, commits or publishes.
const fs = require("fs"), { spawnSync } = require("child_process"), R = "tools/research-", A = R + "me-live-check-2026-12-25/", B = R + "me-launch-week-2026-12-25/", N = R + "nh-live-check-2026-12-25/", S = R + "season-check-2026-12-25/", P = R + "prelaunch-fixes-2026-12-25/";
const STEPS = {
  launch: [
    ["Maine cards", [A + "apply-cards.js"], /^fields changed: 76 skipped: 0$/m, /^fields changed: 0 skipped: 0$/m],
    ["search order and shared-link drive time, all sites", [A + "apply-code.js"], /^edits made: 6 skipped: 0$/m, /^edits made: 0 skipped: 0$/m],
    ["Maine launch week", [B + "apply.js"], /^fields changed: 43 already right: 0 skipped: 0/m, /^fields changed: 0 already right: 43 skipped: 0/m],
    ["two New Year's Eve events", ["tools/add-events.js", "events.js", "places.js", B + "new-events.json"], /^added 2/m, /^added 0/m, null, "events.js"],
    ["New Hampshire cards", [N + "apply-cards.js"], /^fields changed: 94 skipped: 0$/m, /^fields changed: 0 skipped: 0$/m],
    ["New Hampshire playground search", [N + "apply-code.js"], /^edits made: 1 skipped: 0$/m, /^already done$/m],
    ["Maine seasons and hours", [S + "apply.js", "me"], /^fields changed: 74 skipped: 0$/m, /^fields changed: 0 skipped: 0 already right: 74$/m],
    ["doubled fields, Maine and New Hampshire", [P + "tidy.js", "me", "nh"], /^me: rows tidied: 11 [\s\S]*^nh: rows tidied: 2 .*skipped: 0$/m, /^me: rows tidied: 0 [\s\S]*^nh: rows tidied: 0 .*skipped: 0$/m],
    ["no Christmas trees after Christmas, all sites", [P + "trees.js"], /^edits made: 6 skipped: 0$/m, /^edits made: 0 skipped: 0$/m],
    ["season check added to check.js", [S + "apply-check.js"], /^added$/m, /^already there$/m]
  ],
  nj: [
    ["North Jersey seasons and hours", [S + "apply.js", "nj"], /^fields changed: 83 skipped: 0$/m, /^fields changed: 0 skipped: 0 already right: 83$/m, /^fields changed: \d+ skipped: 0.* not listed yet: \d+$/m],
    ["doubled fields", [P + "tidy.js", "nj"], /^nj: rows tidied: 15 .*skipped: 0$/m, /^nj: rows tidied: 0 .*skipped: 0$/m]
  ],
  ab: [
    ["Alberta seasons and hours", [S + "apply.js", "ab"], /^fields changed: 49 skipped: 0$/m, /^fields changed: 0 skipped: 0 already right: 49$/m],
    ["doubled fields", [P + "tidy.js", "ab"], /^ab: rows tidied: 7 .*skipped: 0$/m, /^ab: rows tidied: 0 .*skipped: 0$/m]
  ]
};
const steps = STEPS[process.argv[2]]; if (!steps) { console.log("say which part: launch, nj or ab"); process.exit(1); }
let look = 0;
for (const [name, args, first, again, partly, keep] of steps) {
  const was = keep && fs.readFileSync(keep);
  const r = spawnSync(process.execPath, args, { encoding: "utf8" }), out = ((r.stdout || "") + (r.stderr || "")).trim();
  if (r.status === 0 && first.test(out)) console.log("✓ " + name); else if (r.status === 0 && again.test(out)) { if (keep) fs.writeFileSync(keep, was); console.log("✓ " + name + " (already in)"); }
  else if (r.status === 0 && partly && partly.test(out)) console.log("✓ " + name + ": in for the places listed so far. " + out.split("\n").pop() + ". Run this part again once the remaining counties are in.");
  else { look++; console.log("? " + name + ": not the count expected. node " + args.join(" ") + "\n" + out.split("\n").filter(l => !/^already right:/.test(l)).slice(-25).map(l => "    " + l).join("\n")); }
}
console.log(look ? `${look} of ${steps.length} steps need a look: a SKIP names the card and what it holds now. The rest went in.` : `All ${steps.length} steps as expected. Next: node tools/check.js`);
process.exit(look ? 1 : 0);
