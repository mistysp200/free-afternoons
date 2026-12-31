"use strict";
/* The starting-location box (fromMatches in index.html) on all four sites: every town, village and ZIP finds itself first, small typos and
   other spellings still work, and each village sits in a real town. Run by check.js. */
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, ".."), { hidden } = require("./build-lib");
const SITES = { me: ["", "ME"], nh: ["nh", "NH"], nj: ["nnj", "NJ"], ab: ["reddeer", "AB"], vt: ["vt", "VT"] };
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error("not found in the page: " + a); return s.slice(i, j); };
function load(k, html, towns) {
  const [dir, V] = SITES[k], page = (html || fs.readFileSync(path.join(ROOT, dir, "index.html"), "utf8")).replace(/\r\n/g, "\n");
  const dl = cut(page, "  function dl(a,b,m)", "  /* a rough sound key");
  return new Function(`${towns || fs.readFileSync(path.join(ROOT, dir, "towns.js"), "utf8")}
    const SRCH=(()=>{${dl};return{dl}})(),FALL=[];${cut(page, "const MT=", "const COMMON=")}
    ${cut(page, "const tnorm=", "/* a ZIP typed")}${cut(page, "function fromMatches(", "function renderFrom(")}
    return{MT,MZ,MV:typeof MV==="undefined"?[]:MV,go:fromMatches}`)();
}
const TYPED = { me: [["northeast harbor", "Northeast Harbor"], ["East Boothbay, Maine", "East Boothbay"], ["orr's island", "Orrs Island"], ["northeast harbr", "Northeast Harbor"], ["Portlnd", "Portland"], ["Saint George", "St. George"],
  ["Mt Desert", "Mount Desert"], ["Ft. Kent", "Fort Kent"], ["boothbay", "Boothbay"], ["york", "York"], ["Wiscaset", "Wiscasset"], ["Northeast Harbor (Mount Desert)", "Northeast Harbor"]],
  nh: [["Concord, NH", "Concord"], ["Concord New Hampshire", "Concord"], ["portsmouth nh", "Portsmouth"]], vt: [["Montpelier, VT", "Montpelier"], ["Saint Johnsbury", "St. Johnsbury"], ["burlingtn", "Burlington"], ["White River Junction, Vermont", "White River Junction"], ["quechee", "Quechee"]], nj: [["Kinnelon, NJ", "Kinnelon"], ["West Milford New Jersey", "West Milford"]], ab: [["Red Deer, AB", "Red Deer"], ["Edmonton alberta", "Edmonton"]] };
function run() {
  const out = []; let n = 0; const chk = (ok, m) => { n++; if (!ok) out.push("  " + m); };
  for (const k in SITES) { const D = load(k), names = new Set(D.MT.map(t => t[0]));
    for (const t of D.MT) { const r = D.go(t[0]); chk(r.slice(0, 8).some(x => x.label === t[0]) && r[0].label.toLowerCase().startsWith(t[0].replace(/\s*\(.*$/, "").slice(0, 3).toLowerCase()), `${k} "${t[0]}" gives ${r[0] ? r[0].label : "nothing"}`); }
    for (const z of D.MZ) { const r = D.go(z[0])[0]; chk(r && r.label === z[0] && r.near, `${k} ZIP ${z[0]}`); if (z[3]) chk(names.has(z[3]) && r.near === z[3], `${k} ZIP ${z[0]}: no town ${z[3]}`); }
    for (const v of D.MV) { const r = D.go(v[0])[0]; chk(names.has(v[1]), `${k} village ${v[0]}: no town ${v[1]}`); chk(r && r.label === v[0] && r.near === v[1] && r.sub === "in " + v[1], `${k} village "${v[0]}" gives ${r ? r.label : "nothing"}`); }
    if (D.MV.length && !hidden(k)) D.MV.forEach((v, i) => chk(fs.existsSync(path.join(ROOT, SITES[k][0], "drive", `v${i}.json`)), `${k} village ${v[0]}: no drive times, run node tools/build-drive.js`));
    for (const [q, want] of TYPED[k] || []) { const r = D.go(q)[0]; chk(r && r.label === want, `${k} "${q}" gives ${r ? r.label : "nothing"}, not ${want}`); } }
  return { n, bad: out.length, out };
}
if (require.main === module) { const r = run(); console.log(r.out.slice(0, 40).join("\n") + `\n${r.n - r.bad} of ${r.n} starting-location tests pass`); process.exit(r.bad ? 1 : 0); }
module.exports = { run, load };
