// node tools/research-nj-thin-places-2026-12-31/apply-search.js : one search fix in index.html. Safe to run twice, and safe beside the trails batch's apply-search.js.
// On North Jersey, a word that is only there because it's part of a two-word town ("Little Ferry Free Public Library") no longer counts as a kind of place ("ferry").
// Changes no test limits: those are listed in HANDOFF.md.
const fs = require("fs"), f = "index.html";
const o = "v=a.slice(0,5).map((s,i)=>toks(s,i!==1));";
const add = 'if(REGION==="nj"&&a[1]&&/ /.test(fold(a[1]))){const nr=toks(fold(a[0]).split(fold(a[1])).join(" "),true);fold(a[1]).split(" ").map(stem).forEach(t=>{if(PH.has(t)){const k="~"+PH.get(t);[v[0],v[1]].forEach(S=>{if(!nr.has(t))S.delete(t);if(!nr.has(k))S.delete(k)})}})}';
let s = fs.readFileSync(f, "utf8");
if (s.includes(add)) console.log("already in");
else if (s.split(o).length !== 2) { console.log("NOT FOUND in index.html: look at where index() builds its word lists"); process.exitCode = 1; }
else { fs.writeFileSync(f, s.replace(o, () => o + add)); console.log("changed index.html"); }
