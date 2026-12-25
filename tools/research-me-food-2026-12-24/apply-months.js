// node tools/research-me-food-2026-12-24/apply-months.js : writes the months (and two links) in months.json onto rows already in eats.js.
// Changes only m and web on a row whose name, town and old months still match; anything else is printed and left alone.
const fs = require("fs"), path = require("path");
const L = JSON.parse(fs.readFileSync(path.join(__dirname, "months.json"), "utf8"));
let lines = fs.readFileSync("eats.js", "utf8").split("\n"), done = 0;
for (const c of L) {
  const head = `{n:${JSON.stringify(c.n)},t:${JSON.stringify(c.t)},`, at = lines.map((s, i) => s.startsWith(head) ? i : -1).filter(i => i >= 0);
  if (at.length !== 1) { console.log("SKIP (found " + at.length + ")", c.n, "|", c.t); continue; }
  let s = lines[at[0]]; const cur = (s.match(/,m:"([^"]*)"/) || [])[1] || null;
  if (cur === c.m && !c.web) { console.log("already right", c.n); continue; }
  if (cur !== c.was && cur !== c.m) { console.log("SKIP (months are now " + cur + ")", c.n); continue; }
  if (cur) s = s.replace(/,m:"[^"]*"/, `,m:${JSON.stringify(c.m)}`);
  else if (c.m) s = s.replace(/,m:undefined/, "").replace(/(,w:"(?:[^"\\]|\\.)*")/, `$1,m:${JSON.stringify(c.m)}`);
  if (c.web) s = /,web:"/.test(s) ? s.replace(/,web:"[^"]*"/, `,web:${JSON.stringify(c.web)}`) : s.replace(/\}(,?)\s*$/, `,web:${JSON.stringify(c.web)}}$1`);
  if (s === lines[at[0]]) { console.log("SKIP (row shape)", c.n); continue; }
  lines[at[0]] = s; done++;
}
fs.writeFileSync("eats.js", lines.join("\n")); console.log("months updated on", done, "of", L.length);
