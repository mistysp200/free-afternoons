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
const MAX = 2000; // a bigger move is listed in tools/pin-review.md for a person to check, unless it was placed by hand (manual.json)
const NEAR = 250; // "nearest public parking" that is not named for the place or inside it: only trusted this close to the feature
/* why a row is not applied, or "" when it is */
function why(r) {
  if (!r.new) return r.method === "error" ? "lookup failed: " + r.note : "not found in OpenStreetMap";
  if (r.method === "manual") return "";
  if (r.conf === "skip") return "skip";
  if (r.conf === "low" && !LOW) return "only a loose match (" + r.method + ")";
  if (r.conf === "none") return "not found";
  if (r.moved_m != null && r.moved_m > MAX) return "would move " + (r.moved_m / 1000).toFixed(1) + " km";
  const near = /nearest public parking, (\d+) m/.exec(r.note || "");
  if (near && +near[1] > NEAR) return "nearest car park is " + near[1] + " m from the place: may not serve it";
  if (r.strict != null && r.strict < 0.6) return "name only partly matches";
  if (r.method === "osm" && /\(/.test(r.n) && !r.sub && !r.snapped && r.moved_m > 150) return "the listing names a spot inside a bigger place; the lot found may be a different one";
  if (/\(centre\)/.test(r.what || "") && r.size_m > 400) return "no car park, trailhead or entrance mapped, and the place is too big to pin at its centre";
  if (/centre of a large area/.test(r.note || "")) return "no car park or trailhead mapped: the centre of the area is not the way in";
  return "";
}
/* a small move still applies when the old pin was rough (under 4 decimals) and the new one is looked up */
const rough = r => r.old && r.old.some(x => (String(x).split(".")[1] || "").length < 4);
const ok = r => !why(r) && (r.moved_m == null || r.moved_m > 40 || (r.method === "manual" && rough(r)));

function applyRows(src, rows) {
  let changed = 0; const missed = [];
  for (const r of rows) {
    const head = "{n:" + JSON.stringify(r.n) + ",";
    const i = src.indexOf(head); if (i < 0) { missed.push(r.n); continue; }
    if (src.indexOf(head, i + 1) >= 0) { missed.push(r.n + " (listed twice)"); continue; }
    const end = src.indexOf("\n", i), line = src.slice(i, end < 0 ? src.length : end);
    const m = line.match(/,ll:\[\s*-?[\d.]+\s*,\s*-?[\d.]+\s*\]/); if (!m) { missed.push(r.n + " (no ll)"); continue; }
    const fmt = x => { const t = String(x), d = (t.split(".")[1] || "").length; return d >= 4 ? t : x.toFixed(4); };
    const fresh = line.replace(m[0], `,ll:[${fmt(r.new[0])},${fmt(r.new[1])}]`);
    if (fresh !== line) { src = src.slice(0, i) + fresh + src.slice(i + line.length); changed++; }
  }
  return { src, changed, missed };
}

const NAMES = { me: "Maine", rd: "Central Alberta", nj: "North Jersey" };
function main() {
  let review = "";
  for (const [site, dir] of Object.entries(DIRS)) {
    const f = path.join(OUT, `${site}-pins.json`); if (!fs.existsSync(f)) continue;
    const all = JSON.parse(fs.readFileSync(f, "utf8")), rows = all.filter(ok), file = path.join(dir, "places.js");
    /* held pins, leaving out those already within 150 m of what OSM suggests; biggest suspected errors first, unfound last */
    const held = all.filter(r => why(r) && why(r) !== "skip" && !(r.new && r.moved_m != null && r.moved_m <= 150))
      .sort((a, b) => (b.new ? b.moved_m || 0 : -1) - (a.new ? a.moved_m || 0 : -1));
    review += `\n## ${NAMES[site]}: ${held.length} to check\n\n| Place | Town | Pin now | Suggested | Off by | Why not moved | Found as |\n|---|---|---|---|---|---|---|\n` +
      held.map(r => `| ${r.n} | ${r.t} | ${r.old ? r.old.join(", ") : ""} | ${r.new ? r.new.join(", ") : ""} | ${r.new && r.moved_m != null ? (r.moved_m >= 1000 ? (r.moved_m / 1000).toFixed(1) + " km" : r.moved_m + " m") : ""} | ${why(r)} | ${(r.what || "").replace(/\|/g, "/")}${r.src && /^https/.test(r.src) ? " (" + r.src.replace("https://www.", "") + ")" : ""} |`).join("\n") + "\n";
    const before = fs.readFileSync(file, "utf8"), crlf = before.includes("\r\n");
    const { src, changed, missed } = applyRows(crlf ? before.replace(/\r\n/g, "\n") : before, rows);
    const after = crlf ? src.replace(/\n/g, "\r\n") : src;
    new Function(after + ";return PLACES")(); // still parses
    console.log(`${site}: ${changed} pins moved${missed.length ? ", not found: " + missed.join("; ") : ""}`);
    if (!DRY && after !== before) fs.writeFileSync(file, after);
  }
  const head = "# Map pins to check by hand\n\nFrom the OpenStreetMap pin audit (tools/pin-tiles.js, tools/pin-audit.js, tools/apply-pins.js). These pins were left as they were: no clear match in the same town, only a loose match, a move of more than 2 km, or a nearby car park that may not serve the place. For each, find the entrance or parking from the place's own site or trail map, add a row to research/pins/manual.json with its source, then rerun pin-audit.js and apply-pins.js.\n";
  if (!DRY) fs.writeFileSync(path.join(ROOT, "tools", "pin-review.md"), head + review);
}
if (require.main === module) main();
module.exports = { applyRows };
