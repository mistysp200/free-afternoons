/* Apply reviewed map pins from tools/pin-audit.js to the places files.
   Usage:  node tools/apply-pins.js            apply high and medium rows that move a pin more than 40 m
           node tools/apply-pins.js --low      also apply low-confidence rows (only after checking them by hand)
           node tools/apply-pins.js --dry      show what would change, write nothing
   Reads research/pins/<site>-pins.json (rows can be edited by hand first: set conf to "skip" to leave a pin alone,
   or fix "new" and set conf to "high"). Keeps each file's line endings (places.js is CRLF on the PC).
   Afterwards: node tools/build-drive.js --all, then node tools/check.js. */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), OUT = path.join(ROOT, "research", "pins");
const DIRS = { me: ROOT, rd: path.join(ROOT, "reddeer"), nj: path.join(ROOT, "nnj") };
const LOW = process.argv.includes("--low"), DRY = process.argv.includes("--dry");
const ok = r => r.new && (r.conf === "high" || r.conf === "medium" || (LOW && r.conf === "low")) && (r.moved_m == null || r.moved_m > 40);

function applyRows(src, rows) {
  let changed = 0; const missed = [];
  for (const r of rows) {
    const head = "{n:" + JSON.stringify(r.n) + ",";
    const i = src.indexOf(head); if (i < 0) { missed.push(r.n); continue; }
    if (src.indexOf(head, i + 1) >= 0) { missed.push(r.n + " (listed twice)"); continue; }
    const end = src.indexOf("\n", i), line = src.slice(i, end < 0 ? src.length : end);
    const m = line.match(/,ll:\[\s*-?[\d.]+\s*,\s*-?[\d.]+\s*\]/); if (!m) { missed.push(r.n + " (no ll)"); continue; }
    const fresh = line.replace(m[0], `,ll:[${r.new[0]},${r.new[1]}]`);
    if (fresh !== line) { src = src.slice(0, i) + fresh + src.slice(i + line.length); changed++; }
  }
  return { src, changed, missed };
}

function main() {
  for (const [site, dir] of Object.entries(DIRS)) {
    const f = path.join(OUT, `${site}-pins.json`); if (!fs.existsSync(f)) continue;
    const rows = JSON.parse(fs.readFileSync(f, "utf8")).filter(ok), file = path.join(dir, "places.js");
    const before = fs.readFileSync(file, "utf8"), crlf = before.includes("\r\n");
    const { src, changed, missed } = applyRows(crlf ? before.replace(/\r\n/g, "\n") : before, rows);
    const after = crlf ? src.replace(/\n/g, "\r\n") : src;
    new Function(after + ";return PLACES")(); // still parses
    console.log(`${site}: ${changed} pins moved${missed.length ? ", not found: " + missed.join("; ") : ""}`);
    if (!DRY && after !== before) fs.writeFileSync(file, after);
  }
}
if (require.main === module) main();
module.exports = { applyRows };
