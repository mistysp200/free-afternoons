#!/usr/bin/env node
/* Writes the SQL that tells a region's database which places trips may meet at (every listed place,
   including old names kept under "same"). Run after adding or renaming places, then apply the file
   in that region's Supabase SQL editor. Output goes to supabase/ (private, not in the repo).
     node tools/listed-places-sql.js          all regions with a database
     node tools/listed-places-sql.js reddeer  one region (root = Maine)                                  */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const REGIONS = { root: "places.js", reddeer: "reddeer/places.js", nnj: "nnj/places.js" };
const want = process.argv[2] ? [process.argv[2]] : ["root", "reddeer"];
fs.mkdirSync(path.join(ROOT, "supabase"), { recursive: true });
for (const r of want) {
  if (!REGIONS[r]) { console.error("Unknown region " + r); process.exit(1); }
  const P = new Function(fs.readFileSync(path.join(ROOT, REGIONS[r]), "utf8") + ";return PLACES")();
  const names = [...new Set(P.filter(p => !p.gone).map(p => p.n))].sort();
  if (names.length < 50) { console.error(r + ": only " + names.length + " places, refusing"); process.exit(1); }
  const q = s => "'" + s.replace(/'/g, "''") + "'";
  const sql = `-- Places trips may meet at (${r === "root" ? "Maine" : r}): ${names.length} names from ${REGIONS[r]}.\n` +
    `-- Replaces the whole list in one go. Trips already posted aren't affected.\n` +
    `begin;\ndelete from private.listed_places;\ninsert into private.listed_places (name) values\n` +
    names.map(n => "  (" + q(n) + ")").join(",\n") + ";\ncommit;\n";
  const out = path.join(ROOT, "supabase", "listed-places-" + (r === "root" ? "maine" : r) + ".sql");
  fs.writeFileSync(out, sql);
  console.log("Wrote " + path.relative(ROOT, out) + " (" + names.length + " places)");
}
