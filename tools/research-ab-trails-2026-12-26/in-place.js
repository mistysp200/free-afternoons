// node tools/research-ab-trails-2026-12-26/in-place.js <in-place.json with pins> : two places that already hold a line in reddeer/places.js.
// "Three Mile Bend Recreation Area" and "Didsbury Memorial Park" sit there as old names ({n, same}) of Bower Ponds and Didsbury Aquatic Centre.
// They are places of their own, so the full card goes into the same line: positions must never move. Safe to run twice.
const fs = require("fs"), path = require("path"), os = require("os"), { execFileSync } = require("child_process");
const file = "reddeer/places.js", cards = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
if (cards.some(c => !Array.isArray(c.ll))) { console.log("give each card its ll first"); process.exit(1); }
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "inplace-")), tmp = path.join(dir, "p.js"), list = path.join(dir, "c.json");
fs.writeFileSync(tmp, "const PLACES=[\n];\n"); fs.writeFileSync(list, JSON.stringify(cards));
execFileSync(process.execPath, [path.join(__dirname, "..", "add-places.js"), tmp, list]); // the same wording checks and field order as any new place
const made = fs.readFileSync(tmp, "utf8").split("\n").filter(l => l.startsWith("{n:")).map(l => l.replace(/,$/, ""));
let lines = fs.readFileSync(file, "utf8").split("\n");
for (const l of made) {
  const n = new Function("return " + l)().n, at = lines.findIndex(s => s.startsWith(`{n:${JSON.stringify(n)},same:`));
  if (at < 0) { console.log(lines.some(s => s.startsWith(`{n:${JSON.stringify(n)},`)) ? "already a card:" : "NOT FOUND:", n); continue; }
  lines[at] = l + (/,\s*$/.test(lines[at]) ? "," : ""); console.log("card in place:", n);
}
fs.writeFileSync(file, lines.join("\n"));
