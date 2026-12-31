// node tools/research-nh-live-check-2026-12-25/apply-code.js : gives New Hampshire the "playground" search order Maine got. Run Maine's apply-code.js first.
// The edit is an exact-text swap that must be found once; otherwise it prints SKIP and leaves the file alone. Safe to run twice.
const fs = require("fs"), f = "index.html", was = 'REGION==="me"&&x.ty==="play"', now = '(REGION==="me"||REGION==="nh")&&x.ty==="play"';
const s = fs.readFileSync(f, "utf8");
if (s.includes(now)) console.log("already done"); else if (s.split(was).length !== 2) console.log("SKIP: text not found once. Was Maine's apply-code.js run first?"); else { fs.writeFileSync(f, s.replace(was, () => now)); console.log("edits made: 1 skipped: 0"); }
