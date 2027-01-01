/* The second source for map pins: Overture Maps "places" (businesses, schools, clubs), for what OpenStreetMap and the
   official address files don't have. They always come first; Overture only fills gaps.

     npm install --prefix "$env:LOCALAPPDATA\FreeAfternoonsMapData" --ignore-scripts --save-exact hyparquet@1.35.4     once per computer (PowerShell)
     node tools/local-pins/overture.js me               reads the newest release into <map data>/me/overture.tsv (skips a copy under 30 days old; --force)
     node tools/local-pins/overture-match.js me ...     looks places up in it (how, and the rules: top of that file)

   Only the pieces of the big files that touch the region's box (regions.js) are read, about 20 to 130 MB a region.
   Quirks (release 2026-12-16.0): the region code is "US-NH" or "NH"; the town is addresses[0].locality; `categories` is empty.
   Terms (read Dec 31, 2026): see CREDIT below. The release number is kept in the file's first line. */
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib"), { pathToFileURL } = require("url"), L = require("./lib.js"), REGIONS = require("./regions.js");
const BUCKET = "https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com/", COLS = ["id", "names", "addresses", "geometry", "confidence", "websites", "basic_category", "operating_status", "sources"];
const list = async q => { const r = await fetch(BUCKET + "?list-type=2&" + q, { signal: AbortSignal.timeout(30000) }); if (r.status === 403 || r.status === 429) throw new Error("REFUSED: Overture's server answered " + r.status); if (!r.ok) throw new Error("listing failed: " + r.status); return r.text(); };
const clean = s => String(s == null ? "" : s).replace(/[\t\r\n|]+/g, " ").trim();
async function pool(jobs, n, f) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < jobs.length) await f(jobs[i++]); })); }
async function main() {
  const a = process.argv.slice(2), key = a[0], g = REGIONS[key]; if (!g || !g.box) { console.log("Say which region first: " + Object.keys(REGIONS).join(", ")); process.exit(1); }
  const dir = path.join(L.dataDir(), key), out = path.join(dir, "overture.tsv"); fs.mkdirSync(dir, { recursive: true });
  if (!a.includes("--force") && fs.existsSync(out) && Date.now() - fs.statSync(out).mtimeMs < 30 * 864e5) { console.log(`${g.name}: overture.tsv is under 30 days old, kept (--force to read again)`); return; }
  const H = await import(pathToFileURL(path.join(L.dataDir(), "node_modules", "hyparquet", "src", "node.js")).href).catch(() => { throw new Error("hyparquet isn't installed: see the top of this file"); });
  const rel = [...(await list("prefix=release/&delimiter=/")).matchAll(/<Prefix>release\/([\d.-]+)\/<\/Prefix>/g)].map(m => m[1]).sort().pop();
  const files = [...(await list(`prefix=release/${rel}/theme=places/type=place/`)).matchAll(/<Key>([^<]*\.parquet)<\/Key>[\s\S]*?<Size>(\d+)/g)].map(m => ({ url: BUCKET + m[1], size: +m[2] }));
  const [s, w, n, e] = g.box, jobs = []; let bytes = 0;
  await pool(files, 8, async f => { const file = await H.asyncBufferFromUrl({ url: f.url, byteLength: f.size }), metadata = await H.parquetMetadataAsync(file); let at = 0;
    for (const r of metadata.row_groups) { const rows = Number(r.num_rows), st = {}; for (const c of r.columns) { const m = c.meta_data, k = m.path_in_schema.join("."); if (k.startsWith("bbox.")) st[k.slice(5)] = m.statistics; }
      if (st.xmin.min_value <= e && st.xmax.max_value >= w && st.ymin.min_value <= n && st.ymax.max_value >= s) { jobs.push({ file, metadata, rowStart: at, rowEnd: at + rows }); for (const c of r.columns) if (COLS.includes(c.meta_data.path_in_schema[0])) bytes += Number(c.meta_data.total_compressed_size); } at += rows; } });
  const st = g.st, rows = new Map(), from = {}; let seen = 0, shut = 0;
  await pool(jobs, 6, async j => { for (const o of await H.parquetReadObjects({ ...j, columns: COLS, compressors: { ZSTD: b => zlib.zstdDecompressSync(b) } })) { seen++;
    const c = o.geometry && o.geometry.coordinates; if (!c || c[0] < w || c[0] > e || c[1] < s || c[1] > n || !o.names || !o.names.primary) continue;
    const A = (o.addresses || [])[0] || {}, reg = clean(A.region).replace(/^(US|CA)-/, "").toUpperCase(); if (reg && reg !== st) continue;
    if (/closed/i.test(o.operating_status || "")) { shut++; continue; }
    const ds = [...new Set((o.sources || []).map(x => clean(x.dataset)).filter(Boolean))]; for (const d of ds) from[d] = (from[d] || 0) + 1;
    rows.set(o.id, [clean(o.names.primary), clean(A.freeform), clean(A.locality), reg, clean(A.postcode), L.r5(c[1]), L.r5(c[0]), (o.confidence || 0).toFixed(2), clean(o.basic_category), clean((o.websites || [])[0]), ds.join(","), o.id].join("\t")); } });
  if (rows.size < 1000) throw new Error(`only ${rows.size} places came back for ${g.name}; the old file was left alone`);
  fs.writeFileSync(out + ".tmp", `#overture ${rel}\n` + [...rows.values()].sort().join("\n") + "\n"); fs.renameSync(out + ".tmp", out);
  console.log(`${g.name}: release ${rel}, ${jobs.length} pieces, ${(bytes / 1e6).toFixed(0)} MB read, ${seen} rows seen, ${rows.size} kept, ${shut} closed ones dropped. From: ${Object.entries(from).sort((a, b) => b[1] - a[1]).map(x => x.join(" ")).join(", ")}`);
}
if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
