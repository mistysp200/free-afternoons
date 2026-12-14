/* Downloads OpenStreetMap features for tools/pin-audit.js in a few big tile queries instead of one query per place
   (the public Overpass server queues every query, so per-place lookups take a day). Polite: one query at a time,
   a pause between, exponential backoff when the server is busy, every tile cached in research/pins/tiles/.
   Usage: node tools/pin-tiles.js [me|rd|nj]    (rerun to resume; cached tiles are skipped)
   Then:  node tools/pin-audit.js               uses the tiles automatically when they are there. */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), DIR = path.join(ROOT, "research", "pins", "tiles");
const UA = "pin-audit/1.0 (node.js script)", URL = "https://maps.mail.ru/osm/tools/overpass/api/interpreter" /* overpass-api.de banned this machine Dec 14 2026 */;
const SITES = { me: [ROOT, 0.5], rd: [path.join(ROOT, "reddeer"), 0.5], nj: [path.join(ROOT, "nnj"), 0.25] };
const PAD = 0.05;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const load = (file, name) => new Function(fs.readFileSync(file, "utf8") + `;return ${name}`)();

function tilesFor(site) {
  const [dir, step] = SITES[site], P = load(path.join(dir, "places.js"), "PLACES").filter(p => !p.gone && !p.same && Array.isArray(p.ll));
  const keys = [...new Set(P.map(p => Math.floor(p.ll[0] / step) + "_" + Math.floor(p.ll[1] / step)))];
  return keys.map(k => { const [a, b] = k.split("_").map(Number); return { file: path.join(DIR, `${site}_${k}.json`), box: [a * step - PAD, b * step - PAD, (a + 1) * step + PAD, (b + 1) * step + PAD].map(x => +x.toFixed(4)) }; });
}
function query(box) {
  const b = `(${box.join(",")})`;
  return `[out:json][timeout:300][maxsize:536870912];(` +
    `nwr["name"]["leisure"]${b};nwr["name"]["tourism"]${b};nwr["name"]["amenity"]${b};nwr["name"]["historic"]${b};` +
    `nwr["name"]["boundary"~"protected_area|national_park"]${b};nwr["name"]["natural"~"beach|waterfall|peak|bay|wood|cape"]${b};` +
    `nwr["name"]["shop"]${b};nwr["name"]["club"]${b};nwr["name"]["sport"]${b};nwr["name"]["man_made"]${b};nwr["name"]["craft"]${b};nwr["name"]["office"]${b};` +
    `nwr["name"]["landuse"~"recreation_ground|farmyard|orchard|farmland|meadow|religious|forest|grass"]${b};nwr["name"]["building"]${b};` +
    `nwr["amenity"="parking"]${b};node["highway"="trailhead"]${b};node["entrance"]${b};` +
    `);out tags bb center qt;`;
}
async function fetchTile(t) {
  for (let i = 0; i < 10; i++) {
    try {
      const res = await fetch(URL, { method: "POST", headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" }, body: "data=" + encodeURIComponent(query(t.box)) });
      const txt = await res.text();
      if (res.ok) { const j = JSON.parse(txt); if (j.remark && /error|timed out/i.test(j.remark)) throw new Error(j.remark); return j.elements; }
      if (res.status !== 429 && res.status < 500) throw new Error(res.status + " " + txt.slice(0, 200));
    } catch (e) { if (i === 9) throw e; console.log("  retry:", String(e.message).slice(0, 120)); }
    await sleep(Math.min(20000 * 2 ** i, 300000));
  }
}
async function main() {
  fs.mkdirSync(DIR, { recursive: true });
  const want = process.argv.slice(2).filter(k => SITES[k]), run = want.length ? want : Object.keys(SITES);
  for (const site of run) {
    const tiles = tilesFor(site);
    for (const [i, t] of tiles.entries()) {
      if (fs.existsSync(t.file)) continue;
      const t0 = Date.now(), els = await fetchTile(t);
      fs.writeFileSync(t.file, JSON.stringify(els));
      console.log(`${site} tile ${i + 1}/${tiles.length} ${t.box.join(",")}: ${els.length} features, ${Math.round((Date.now() - t0) / 1000)} s`);
      await sleep(3000);
    }
    console.log(`${site}: ${tiles.length} tiles ready`);
  }
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { tilesFor, DIR };
