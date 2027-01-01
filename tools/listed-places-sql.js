#!/usr/bin/env node
/* Writes the SQL that tells a region's database which places trips may meet at (every listed place,
   including old names kept under "same"). Run after adding or renaming places, then apply the file
   in that region's Supabase SQL editor. Output goes to supabase/ (private, not in the repo).
     node tools/listed-places-sql.js          all regions with a database
     node tools/listed-places-sql.js reddeer  one region (root = Maine)
     node tools/listed-places-sql.js --apply  also run each file that changed since it was last applied, in the
       Maine project, through the Supabase Management API, then check the row counts. Needs a personal access
       token (supabase.com/dashboard/account/tokens) in supabase/access-token.txt or SUPABASE_ACCESS_TOKEN.   */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const REGIONS = { root: "places.js", reddeer: "reddeer/places.js", nnj: "nnj/places.js", nh: "nh/places.js", vt: "vt/places.js" };
/* All three regions share Maine's database (supabase/025_kinnelon.sql, 026_alberta.sql): each file replaces only its own region's rows. */
const REGION = { root: "me", nnj: "nj", reddeer: "ab", nh: "nh", vt: "vt" }, LABEL = { root: "Maine", nnj: "North Jersey", reddeer: "Alberta", nh: "New Hampshire", vt: "Vermont" };
const ARGS = process.argv.slice(2), APPLY = ARGS.includes("--apply"), arg = ARGS.find(a => !a.startsWith("--"));
const want = arg ? [arg] : ["root", "nnj", "reddeer", "nh", "vt"], written = [];
fs.mkdirSync(path.join(ROOT, "supabase"), { recursive: true });
for (const r of want) {
  if (!REGIONS[r]) { console.error("Unknown region " + r); process.exit(1); }
  const P = new Function(fs.readFileSync(path.join(ROOT, REGIONS[r]), "utf8") + ";return PLACES")();
  const names = [...new Set(P.filter(p => !p.gone).map(p => p.n))].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()) || (a < b ? -1 : a > b ? 1 : 0));
  if (names.length < 50) { console.error(r + ": only " + names.length + " places, refusing"); process.exit(1); }
  const q = s => "'" + s.replace(/'/g, "''") + "'";
  const rg = REGION[r];
  const sql = `-- Places trips may meet at (${LABEL[r]}): ${names.length} names from ${REGIONS[r]}.\n` +
    (rg ? `-- Run in the MAINE project, after updates 25 and 26. Replaces region '${rg}' only; the other region's list is left alone.\n`
        : `-- Run in the Alberta project. Replaces the whole list in one go.\n`) +
    `-- Trips already posted aren't affected.\n` +
    `begin;\ndelete from private.listed_places${rg ? ` where region = '${rg}'` : ""};\n` +
    `insert into private.listed_places (${rg ? "region, " : ""}name) values\n` +
    names.map(n => "  (" + (rg ? `'${rg}', ` : "") + q(n) + ")").join(",\n") + ";\ncommit;\n";
  const out = path.join(ROOT, "supabase", "listed-places-" + (r === "root" ? "maine" : r) + ".sql");
  fs.writeFileSync(out, sql); written.push({ out, rg, n: names.length, sql });
  console.log("Wrote " + path.relative(ROOT, out) + " (" + names.length + " places)");
}
/* --apply: send changed files to the shared (Maine) project, then confirm each region's count */
if (APPLY) (async () => {
  const PROJECT = "villxtnwlhzvkhsgepbm", tf = path.join(ROOT, "supabase", "access-token.txt");
  const token = process.env.SUPABASE_ACCESS_TOKEN || (fs.existsSync(tf) ? fs.readFileSync(tf, "utf8").trim() : "");
  if (!token) { console.error("No token: put a Supabase personal access token in supabase/access-token.txt (never commit it)."); process.exit(1); }
  const run = async query => { const r = await fetch(`https://api.supabase.com/v1/projects/${PROJECT}/database/query`,
      { method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify({ query }) });
    const t = await r.text(); if (!r.ok) throw new Error(r.status + " " + t.slice(0, 300)); return JSON.parse(t || "[]"); };
  const hf = path.join(ROOT, "supabase", "listed-places-applied.json"), done = fs.existsSync(hf) ? JSON.parse(fs.readFileSync(hf, "utf8")) : {};
  const hash = s => require("crypto").createHash("sha256").update(s).digest("hex");
  let sent = 0;
  for (const w of written) {
    if (done[w.rg] === hash(w.sql)) { console.log(`  ${w.rg}: unchanged since last applied, skipped`); continue; }
    await run(w.sql); done[w.rg] = hash(w.sql); fs.writeFileSync(hf, JSON.stringify(done, null, 1)); sent++;
    console.log(`  ${w.rg}: applied ${path.basename(w.out)}`);
  }
  const rows = await run("select region, count(*)::int as n from private.listed_places group by region");
  let bad = 0;
  for (const w of written) { const got = (rows.find(x => x.region === w.rg) || {}).n;
    if (got !== w.n) { bad++; console.error(`  ${w.rg}: database has ${got} places, file has ${w.n}`); } else console.log(`  ${w.rg}: ${got} places in the database ✓`); }
  console.log(bad ? "Mismatch: check the database." : sent ? "Applied." : "Nothing to apply.");
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error("Apply failed: " + e.message); process.exit(1); });
