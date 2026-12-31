// node tools/research-prelaunch-fixes-2026-12-25/trees.js : once December 25 is the day picked, farms stop saying "Pick your own: christmas trees"
// and lose the lift that a ready crop gives in the Suggested list. All four sites (index.html is the source). Exact-text swaps, each found once; safe to run twice.
const fs = require("fs"), f = "index.html"; let s = fs.readFileSync(f, "utf8"), n = 0, skip = 0;
const E = [
  ["season(p,mon){if(!mon)return 0;if((p.cr||[]).some(x=>inR(x[1],mon)))return 2;", "season(p,mon,xm){if(!mon)return 0;if(ripe(p,mon,xm).length)return 2;"],
  ["/* the crops usually ready that month */\n  const ripe=(p,mon)=>(p.cr||[]).filter(x=>mon&&inR(x[1],mon)).map(x=>x[0]);", "/* the crops usually ready that month; xm = the day is December 25 to 31, when Christmas trees are done */\n  const ripe=(p,mon,xm)=>(p.cr||[]).filter(x=>mon&&inR(x[1],mon)&&!(xm&&/christmas tree/i.test(x[0]))).map(x=>x[0]);"],
  ["season(p,c.mon);", "season(p,c.mon,c.xm);"],
  ["const chosenMon=()=>(anyDay()?today():parseYmd(F.day)).getMonth()+1;", "const chosenMon=()=>(anyDay()?today():parseYmd(F.day)).getMonth()+1;\nconst afterXmas=()=>{const d=anyDay()?today():parseYmd(F.day);return d.getMonth()===11&&d.getDate()>24};"],
  ["const sugCtx=(p,wet,warm)=>({mon:chosenMon(),", "const sugCtx=(p,wet,warm)=>({mon:chosenMon(),xm:afterXmas(),"],
  ["SRCH.ripe(p,chosenMon())", "SRCH.ripe(p,chosenMon(),afterXmas())"]
];
for (const [was, now] of E) { if (s.includes(now)) continue; if (s.split(was).length !== 2) { console.log("SKIP: not found once: " + was.slice(0, 70)); skip++; continue; } s = s.replace(was, () => now); n++; }
if (n) fs.writeFileSync(f, s); console.log(`edits made: ${n} skipped: ${skip}`);
