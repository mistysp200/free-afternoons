/* Put reviewed pins into a region's places.js. Only rows with "ok": true are used.

     node tools/local-pins/apply.js me            shows what would change, changes nothing
     node tools/local-pins/apply.js me --write    makes the changes

   A row's "clear": true also takes off the approximate-pin mark (pa:1). A row is skipped when the pin in
   places.js is no longer the one that was looked up, or when the place is listed twice in one town. */
"use strict";
const fs = require("fs"), path = require("path"), L = require("./lib.js"), REGIONS = require("./regions.js");
const LL = /,ll:\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]/;
function applyRows(src, rows) {
  const nl = src.includes("\r\n") ? "\r\n" : "\n", lines = src.split(nl), done = [], skipped = [];
  for (const r of rows.filter(r => r.ok === true && r.new)) {
    const head = "{n:" + JSON.stringify(r.n) + ",", town = ",t:" + JSON.stringify(r.t) + ",", hit = lines.map((l, i) => l.startsWith(head) && l.includes(town) ? i : -1).filter(i => i >= 0), no = w => skipped.push(`${r.n} (${r.t}): ${w}`);
    if (hit.length !== 1) { no(hit.length ? "listed twice" : "not found in places.js"); continue; }
    const l = lines[hit[0]], m = l.match(LL); if (!m) { no("has no pin to replace"); continue; }
    if (!r.old || +m[1] !== r.old[0] || +m[2] !== r.old[1]) { no("its pin changed since the lookup; run lookup.js again"); continue; }
    if (!r.new.every(x => typeof x === "number" && isFinite(x)) || !r.src) { no("no looked-up pin with a source"); continue; }
    let f = l.replace(LL, `,ll:[${r.new[0].toFixed(5)},${r.new[1].toFixed(5)}]`); if (r.clear === true) f = f.replace(/,pa:1(?=[,}])/, "");
    if (f !== l) { lines[hit[0]] = f; done.push(`${r.n} (${r.t}): moved ${r.moved_m} m${r.clear === true && r.pa ? ", now exact" : ""}`); }
  }
  return { src: lines.join(nl), done, skipped };
}
function main() {
  const a = process.argv.slice(2), g = REGIONS[a[0]]; if (!g || g.dir == null) { console.log("Say which region: " + Object.keys(REGIONS).filter(k => REGIONS[k].dir != null).join(", ")); process.exit(1); }
  const i = a.indexOf("--in"), rows = JSON.parse(fs.readFileSync(i < 0 ? path.join(L.ROOT, "research", "pins", "local", a[0] + ".json") : a[i + 1], "utf8")), file = path.join(L.ROOT, g.dir, "places.js"), before = fs.readFileSync(file, "utf8"), r = applyRows(before, rows);
  const count = s => new Function(s + ";return PLACES")().length; if (count(r.src) !== count(before)) throw new Error("The number of places changed; nothing was written.");
  console.log(r.done.join("\n")); if (r.skipped.length) console.log("\nSkipped:\n" + r.skipped.join("\n"));
  if (a.includes("--write")) { fs.writeFileSync(file, r.src); console.log(`\n${r.done.length} pins written to ${path.relative(L.ROOT, file)}. Next: node tools/check.js`); } else console.log(`\nDry run: ${r.done.length} pins would change. Add --write to do it.`);
}
if (require.main === module) main();
module.exports = { applyRows };
