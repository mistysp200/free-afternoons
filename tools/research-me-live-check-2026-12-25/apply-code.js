// node tools/research-me-live-check-2026-12-25/apply-code.js : two small code fixes (search order, drive time on a shared link) plus the search tests they touch. Only Maine's playground order changes.
// Each edit is an exact-text swap that must be found once; otherwise it prints SKIP and leaves the file alone. Safe to run twice.
const fs = require("fs");
const EDITS = [
  ["index.html", 'const PGG=PH.get("playground");', 'const PGG=PH.get("playground"),BWL=PH.get("bowling");'],
  ["index.html", 'if(v[2].has("#pg")&&v[0].has("~"+PGG))v[0].add("#pg");', 'if(v[2].has("#pg")&&(REGION==="me"&&x.ty==="play"||v[0].has("~"+PGG)))v[0].add("#pg");if(x.ty==="rec"&&/\\b(ten-pin|tenpin|candlepin|bowling (alley|lanes|center)|lanes of)\\b/i.test(x.ed||""))v[0].add("~"+BWL);'],
  ["index.html", 'const psig=()=>JSON.stringify([PSID,MOREOK,', 'const psig=()=>JSON.stringify([PSID,!!DROW,MOREOK,'],
  ["tools/search-tests.js", 'new Function(page.slice(a, b) + "\\nreturn SRCH")()', 'new Function("REGION", page.slice(a, b) + "\\nreturn SRCH")(k)'],
  ["tools/search-cases.js", '["bowling", 0, ["Interstate Bowling Center", "Big 20 Bowling Center"], 2]', '["bowling", 0, ["Sammi\'s Family Entertainment Center", "Interstate Bowling Center"], 3]'],
  ["tools/search-cases.js", '["bowlling", 0, ["Interstate Bowling Center"], 1]', '["bowlling", 0, ["Interstate Bowling Center"], 3]']
];
let done = 0, skip = 0;
for (const [f, was, now] of EDITS) {
  const s = fs.readFileSync(f, "utf8");
  if (s.includes(now) || s.includes(now.replace('REGION==="me"&&', '(REGION==="me"||REGION==="nh")&&'))) { /* the second form is after New Hampshire's apply-code.js */ console.log("already done:", f, now.slice(0, 50)); continue; }
  if (s.split(was).length !== 2) { console.log("SKIP (text not found once):", f, was.slice(0, 60)); skip++; continue; }
  fs.writeFileSync(f, s.replace(was, () => now)); done++;
}
console.log("edits made:", done, "skipped:", skip);
