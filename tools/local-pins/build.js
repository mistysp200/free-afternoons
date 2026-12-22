/* Turn each region's OpenStreetMap file into the small index the lookup reads. Run after fetch.js.

     node tools/local-pins/build.js me      (or several keys: me nh nj rd)

   Reads the file three times (places and outlines, then the ways that make up big outlines, then the points
   those ways are drawn with), so memory stays small. The reader is osm-pbf-parser-node 1.1.4 (MIT, plain
   JavaScript). It is installed in the data folder, not in the repo; regions.js has the one-line install. */
"use strict";
const fs = require("fs"), path = require("path"), { pathToFileURL } = require("url");
const L = require("./lib.js"), REGIONS = require("./regions.js");
const PKG = "osm-pbf-parser-node", VER = "1.1.4";

/* what counts as a place worth finding by name */
const KEYS = ["leisure", "tourism", "amenity", "historic", "shop", "sport", "craft", "office", "club", "man_made", "natural", "landuse", "boundary", "building", "aeroway", "place", "waterway", "healthcare", "attraction", "railway"];
const NOT = { natural: /^(tree|water|wetland|tree_row|scrub|coastline|spring|reef|strait)$/, railway: /^(?!station|museum)/, waterway: /^(?!dam|waterfall)/, boundary: /^(administrative|postal_code|census|political|statistical|religious_administration|timezone|maritime|school|user_defined|public_health|police|fire_district|place)$/, amenity: /^(fuel|atm|bank|post_box|vending_machine|charging_station|waste_basket|car_wash|bench|telephone|parking|parking_space|parking_entrance)$/, place: /^(?!island|islet|square|farm)/, man_made: /^(survey_point|utility_pole|street_cabinet|manhole|mast|pipeline)$/ };
const NAMES = ["name", "official_name", "alt_name", "short_name", "old_name", "loc_name", "name:en"];
const KEEP = [...KEYS, "access", "highway", "foot", "ferry", "operator", "ref", "boundary", "protect_class", "wikidata", "disused:leisure"];
const TOWNPLACE = /^(city|town|village|hamlet|suburb|neighbourhood|borough|locality|quarter|isolated_dwelling|island|islet)$/;
const PATHS = /^(path|footway|track|bridleway|cycleway|steps|pedestrian)$/;
const ROADS = /^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|service|living_street|road)(_link)?$/;
const isPlace = t => KEYS.some(k => t[k] && t[k] !== "no" && !(NOT[k] && NOT[k].test(t[k])));
const names = t => [...new Set(NAMES.flatMap(k => t[k] ? t[k].split(";") : []).map(s => s.trim()).filter(Boolean))];
/* a road's names and numbers: "Main Street", "route 9" */
const roadNames = t => [...new Set([t.name, t.alt_name, t.official_name, ...String(t.ref || "").split(";").map(r => { const m = /(\d+\w?)\s*$/.exec(r); return m ? "Route " + m[1] : ""; })].map(x => String(x || "").trim()).filter(Boolean))];
const slim = t => { const o = {}; for (const k of KEEP) if (t[k]) o[k] = t[k]; return o; };
const PRIVATE = /^(private|no|permit|customers_only|employees|residents|delivery|agricultural|forestry)$/;
/* what an element is for: "place", "path" (a named trail), "route" (a hiking route), "town", "parking", "trailhead", "door" */
function roleOf(e, levels) {
  const t = e.tags; if (!t) return null;
  if (t.boundary === "administrative" && t.name && levels.includes(+t.admin_level) && e.type !== "node") return "town";
  if (e.type === "node" && t.place && TOWNPLACE.test(t.place) && t.name && !/^(island|islet)$/.test(t.place)) return "spot";
  if (e.type === "relation") { if (t.type === "route" && t.name && /^(hiking|foot|walking|bicycle|mtb|ski|horse|running)$/.test(t.route || "")) return "route"; if (!/^(multipolygon|boundary|site)$/.test(t.type || "")) return null; }
  if (t.highway === "trailhead" || t.information === "trailhead" || t.tourism === "trailhead") return "trailhead";
  if (t.amenity === "parking" && !PRIVATE.test(t.access || "") && !/^(underground|street_side|lane)$/.test(t.parking || "")) return "parking";
  if (e.type === "node" && t.entrance && !/^(no|service|emergency|exit|garage|home|staircase)$/.test(t.entrance) && !PRIVATE.test(t.access || "")) return "door";
  if (e.type === "way" && (t.name || t.ref) && ROADS.test(t.highway || "")) return "road";
  if (t.name && e.type === "way" && t.highway && PATHS.test(t.highway) && !isPlace(t)) return "path";
  if (t.name && !(t.highway && !PATHS.test(t.highway)) && isPlace(t)) return "place";
  return null;
}

async function reader() {
  const p = path.join(L.dataDir(), "node_modules", PKG, "parser.js");
  if (!fs.existsSync(p)) throw new Error(`The map file reader is not installed yet. Run:\n  npm install --prefix "${L.dataDir()}" --ignore-scripts ${PKG}@${VER}`);
  return (await import(pathToFileURL(p).href)).OSMTransform;
}
async function scan(OSMTransform, file, withTags, fn) {
  const src = fs.createReadStream(file, { highWaterMark: 1 << 20 }), out = src.pipe(new OSMTransform({ withTags, withInfo: false }, { readableHighWaterMark: 2 }));
  src.on("error", e => out.destroy(e)); for await (const batch of out) for (const e of batch) if (e.type) fn(e);
}
/* a set of ids that grows, then becomes a sorted list with a place for each point */
class Ids { constructor() { this.a = new Float64Array(1 << 16); this.n = 0; } add(x) { if (this.n === this.a.length) { const b = new Float64Array(this.n * 2); b.set(this.a); this.a = b; } this.a[this.n++] = x; }
  close() { const s = this.a.subarray(0, this.n).sort(); let m = 0; for (let i = 0; i < s.length; i++) if (!i || s[i] !== s[i - 1]) s[m++] = s[i]; this.a = s.slice(0, m); this.n = m; this.y = new Float64Array(m).fill(NaN); this.x = new Float64Array(m); return this; }
  find(x) { let lo = 0, hi = this.n - 1; while (lo <= hi) { const m = (lo + hi) >> 1, v = this.a[m]; if (v === x) return m; if (v < x) lo = m + 1; else hi = m - 1; } return -1; }
  at(x) { const i = this.find(x); return i < 0 || Number.isNaN(this.y[i]) ? null : [this.y[i], this.x[i]]; } }

async function build(key) {
  const g = REGIONS[key], dir = path.join(L.dataDir(), key), T = await reader(), t0 = Date.now(), outF = path.join(dir, "osm.ndjson"), adrF = path.join(dir, "osm-addresses.tsv"), roadF = path.join(dir, "roads.ndjson");
  const w = L.lineWriter(outF + ".new"), aw = L.lineWriter(adrF + ".new"), rw = L.lineWriter(roadF + ".new"), count = {}; let open = 0;
  const put = o => { count[o.k] = (count[o.k] || 0) + 1; if (o.k === "road") return rw.put(JSON.stringify({ n: o.n, l: o.lines[0] })); w.put(JSON.stringify(o)); };
  const addr = (t, ll, id, place) => aw.put([t["addr:housenumber"], t["addr:street"], t["addr:city"], "", t.name || "", "", place, ll[0].toFixed(6), ll[1].toFixed(6), id].map(L.cell).join("\t"));
  for (const o of g.osm) {
    const file = path.join(dir, path.basename(o) + ".osm.pbf"); if (!fs.existsSync(file)) throw new Error(`${file} is missing. Run fetch.js ${key} first.`);
    const ways = [], rels = [], aways = [], need = new Ids(); let seen = 0;
    /* pass 1: everything with tags */
    await scan(T, file, true, e => {
      seen++; const t = e.tags; if (!t) return; const k = roleOf(e, g.levels), hasAddr = t["addr:housenumber"] && t["addr:street"];
      if (e.type === "node") { const ll = [L.r5(e.lat), L.r5(e.lon)]; if (k) put({ k, id: "node/" + e.id, n: names(t), t: slim(t), ll, ...(k === "spot" ? { p: t.place } : {}), ...(k === "door" ? { m: t.entrance === "main" ? 1 : 0 } : {}) }); if (hasAddr) addr(t, ll, "node/" + e.id, k === "door" ? "entrance" : "OpenStreetMap"); }
      else if (e.type === "way") { if (k) { ways.push({ id: e.id, k, t, refs: e.refs }); for (const r of e.refs) need.add(r); } if (hasAddr && e.refs.length) { const a = e.refs[0], b = e.refs[e.refs.length >> 1]; aways.push({ id: e.id, t, a, b }); need.add(a); need.add(b); } }
      else if (k) rels.push({ id: e.id, k, t, m: e.members.filter(m => m.type === "way" && !/^(subarea|label|admin_centre|access|guidepost)$/.test(m.role)).map(m => ({ ref: m.ref, inner: m.role === "inner" })) });
    });
    console.log(`  ${path.basename(o)}: ${seen.toLocaleString("en-US")} map objects read (${Math.round((Date.now() - t0) / 1000)} s)`);
    /* pass 2: the ways that big outlines and routes are made of */
    const want = new Set(rels.flatMap(r => r.m.map(m => m.ref))), wayRefs = new Map();
    if (want.size) await scan(T, file, { node: false, way: false, relation: false }, e => { if (e.type === "way" && want.has(e.id)) { wayRefs.set(e.id, e.refs); for (const r of e.refs) need.add(r); } });
    /* pass 3: where the points are */
    need.close(); await scan(T, file, { node: false, way: false, relation: false }, e => { if (e.type === "node") { const i = need.find(e.id); if (i >= 0) { need.y[i] = e.lat; need.x[i] = e.lon; } } });
    const line = refs => { const l = []; for (const r of refs) { const p = need.at(r); if (p) l.push([L.r5(p[0]), L.r5(p[1])]); } return l; };
    const shape = (o, rings, lines) => { if (rings.length) { const s = rings.map(r => L.simplify(r, o.k === "town" ? 15 : 4)); o.rings = s; o.ll = L.centreOf(s).map(L.r5); o.b = L.boxOf(s.flat()); } else { const s = lines.filter(l => l.length > 1).map(l => L.simplify(l, 8)); if (!s.length) return null; o.lines = s; const m = s.reduce((a, b) => b.length > a.length ? b : a); o.ll = m[m.length >> 1]; o.b = L.boxOf(s.flat()); } return o; };
    for (const x of ways) { const l = line(x.refs); if (!l.length) continue; const closed = x.refs.length > 3 && x.refs[0] === x.refs[x.refs.length - 1] && l.length > 3, o = shape({ k: x.k, id: "way/" + x.id, n: x.k === "road" ? roadNames(x.t) : names(x.t), t: slim(x.t) }, closed && x.k !== "path" && x.k !== "road" ? [l] : [], [l]); if (o && !(x.k === "town" && !o.rings)) { if (x.k === "town") o.lv = +x.t.admin_level; put(o); } }
    for (const x of rels) { const ls = x.m.filter(m => wayRefs.has(m.ref)).map(m => line(wayRefs.get(m.ref))).filter(l => l.length > 1), j = x.k === "route" ? { rings: [], open: 0 } : L.joinRings(ls); if (j.open) open++;
      const o = shape({ k: x.k, id: "relation/" + x.id, n: names(x.t), t: slim(x.t), ...(j.open ? { cut: 1 } : {}) }, j.rings, ls); if (o && !(x.k === "town" && !o.rings)) { if (x.k === "town") o.lv = +x.t.admin_level; put(o); } }
    for (const x of aways) { const a = need.at(x.a), b = need.at(x.b); if (a) addr(x.t, b ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] : a, "way/" + x.id, "OpenStreetMap"); }
  }
  const adr = aw.close(); w.close(); rw.close(); fs.renameSync(roadF + ".new", roadF); fs.renameSync(outF + ".new", outF); fs.renameSync(adrF + ".new", adrF);
  console.log(`${g.name}: ${Object.entries(count).map(([k, n]) => `${n} ${k}`).join(", ")}, ${adr} addresses${open ? `, ${open} outlines cut by the edge of the file` : ""}. ${Math.round((Date.now() - t0) / 1000)} s, peak memory ${Math.round(process.resourceUsage().maxRSS / 1024)} MB`);
}
if (require.main === module) (async () => { const keys = process.argv.slice(2); if (!keys.length || keys.some(k => !REGIONS[k])) { console.log("Say which regions: " + Object.keys(REGIONS).join(", ")); process.exit(1); } for (const k of keys) await build(k); })().catch(e => { console.error(e.message); process.exit(1); });
module.exports = { build, roleOf };
