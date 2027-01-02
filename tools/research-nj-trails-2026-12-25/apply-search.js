// node tools/research-nj-trails-2026-12-25/apply-search.js : one search fix and five test limits. Run after all the places files are in. Safe to run twice.
// 1. index.html: on North Jersey, a word from a two-word town ("Little Ferry", "Little Falls") no longer counts as a match for a kind of place ("ferry", "falls").
//    The whole town name still finds everything there.
// 2. tools/search-cases.js: five North Jersey tests get new limits, because real matches joined the site (see HANDOFF.md).
const fs = require("fs");
const swap = (f, list) => { let s = fs.readFileSync(f, "utf8"); for (const [a, b] of list) { if (s.includes(b)) { console.log("already in:", b.slice(0, 60)); continue; } const n = s.split(a).length - 1; if (!n) { console.log("NOT FOUND in " + f + ":", a.slice(0, 80)); process.exitCode = 1; continue; } s = s.split(a).join(b); console.log("changed", n, "in", f); } fs.writeFileSync(f, s); };
const o = "v=a.slice(0,5).map((s,i)=>toks(s,i!==1));";
swap("index.html", [[o, o + 'if(REGION==="nj"&&a[1]&&/ /.test(fold(a[1])))fold(a[1]).split(" ").map(stem).forEach(t=>{if(PH.has(t)&&!v[0].has(t))v[1].delete(t)});']]);
swap("tools/search-cases.js", [
  ['["lenape", 0, ["South Mountain Reservation (Hemlock Falls)", "Great Swamp Outdoor Education Center"], 2]', '["lenape", 0, ["Lenape Trail at Plainsboro Pond", "Lenape Woods Nature Preserve"], 2]'],
  ['["Flat Rock Brook Nature Center", "Tenafly Nature Center"], 4]', '["Flat Rock Brook Nature Center", "Tenafly Nature Center"], 5]'],
  ['["hike", 0, ["Pyramid Mountain Natural Historic Area"], 1]', '["hike", 0, ["Pyramid Mountain Natural Historic Area"], 2]'],
  ['["hiking", 0, ["Pyramid Mountain Natural Historic Area"], 1]', '["hiking", 0, ["Pyramid Mountain Natural Historic Area"], 2]'],
  ['["botanical garden", 0, ["New Jersey Botanical Garden at Skylands"], 2]', '["botanical garden", 0, ["New Jersey Botanical Garden at Skylands"], 3]'],
]);
