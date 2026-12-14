/* Map pin audit: finds where each place really is and suggests a corrected ll.
   Many pins were typed in by hand or estimated, so they can sit kilometres from the real spot.
   This looks every place up in OpenStreetMap and writes a suggestion file to review and apply.

   Usage:  node tools/pin-audit.js            all three sites
           node tools/pin-audit.js me         Maine only ("rd" Central Alberta, "nj" North Jersey)
           node tools/pin-audit.js me --only "Head of Tide Park"   one place (handy for testing)

   Output: research/pins/<site>-pins.json  one row per place (see ROW below)
           research/pins/<site>-review.md  the rows a person should look at by hand
           research/pins/cache.json        raw lookups, so a rerun after a crash resumes quickly

   How a place is found (stops at the first that works):
     1. manual   research/pins/manual.json has a checked spot for it (always wins)
     2. osm      OpenStreetMap features within 25 km of the town whose name matches the listing,
                 then the best way in: a trailhead or a public car park near or inside it for
                 outdoor places, the main entrance or the building itself for indoor ones
     3. address  a street address in the listing's parking text (pk) or st, looked up with Nominatim
     4. search   a Nominatim text search for "name, town, state"
   Confidence: high   = name matches well and the pin is at a named/inside trailhead, car park or entrance
               medium = name matches well, pin at the feature itself or the nearest public car park
               low    = address or loose text search only: check by hand before applying
               none   = nothing found: check by hand
   Uses the public Overpass and Nominatim servers politely (one request at a time, a pause between,
   a User-Agent naming the site). A full run of all three sites takes about an hour. */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "research", "pins");
const UA = "pin-audit/1.0 (node.js script)";
const OVERPASS = ["https://maps.mail.ru/osm/tools/overpass/api/interpreter"]; // overpass-api.de banned this machine (Dec 14 2026); the other mirrors were broken
const NOMINATIM = "https://nominatim.openstreetmap.org/search";
const SITES = {
  me: { dir: ROOT, towns: "ME_TOWNS", state: "Maine", cc: "us" },
  rd: { dir: path.join(ROOT, "reddeer"), towns: "AB_TOWNS", state: "Alberta", cc: "ca" },
  nj: { dir: path.join(ROOT, "nnj"), towns: "NJ_TOWNS", state: "New Jersey", cc: "us" },
};
/* ROW: {site, n, t, old:[lat,lng]|null, new:[lat,lng]|null, moved_m, conf, method, what, osm, src, note} */

const sleep = ms => new Promise(r => setTimeout(r, ms));
const R = Math.PI / 180;
function metres(a, b) { const dl = (b[0] - a[0]) * R, dg = (b[1] - a[1]) * R, x = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * R) * Math.cos(b[0] * R) * Math.sin(dg / 2) ** 2; return Math.round(2 * 6371000 * Math.asin(Math.sqrt(x))); }
const r5 = x => Math.round(x * 1e5) / 1e5;
const load = (file, name) => new Function(fs.readFileSync(file, "utf8") + `;return ${name}`)();

/* ---------- names ---------- */
const STOP = new Set("the a an of and at in on for to by & state park preserve nature trail trails center centre museum public library land trust area conservation county municipal town city recreation rec historic site memorial".split(" "));
const norm = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/['’`]/g, "").replace(/&/g, " and ").replace(/\(.*?\)/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
const words = s => norm(s).split(" ").filter(Boolean);
const keyWords = s => { const w = words(s), k = w.filter(x => !STOP.has(x)); return k.length ? k : w; };
/* 0..1: how well an OSM name matches a listing name. Key words carry the weight. */
function nameScore(listing, osm) {
  if (!osm) return 0;
  const a = norm(listing), b = norm(osm); if (!a || !b) return 0;
  if (a === b) return 1;
  const ka = keyWords(listing), wb = new Set(words(osm)), kb = keyWords(osm);
  const hit = ka.filter(x => wb.has(x)).length / ka.length;
  const back = kb.filter(x => new Set(words(listing)).has(x)).length / kb.length;
  let s = 0.75 * hit + 0.25 * back;
  if (b.includes(a) || a.includes(b)) s = Math.max(s, 0.85);
  return Math.round(s * 100) / 100;
}
/* Both ways, only little words ignored: the share of the listing's words in the OSM name, and of the OSM name's words
   in the listing, whichever is lower. "Historic Speedwell" vs "Speedwell Park" is 0.5; "Hedden County Park" vs "Hedden Park" 0.67. */
const QUAL = new Set("winter summer indoor outdoor north south east west upper lower".split(" "));
const LITTLE = new Set("the a an of and at in on for to by".split(" "));
function strictScore(listing, osm) {
  if (!osm) return 0;
  const a = words(String(listing).replace(/\(.*?\)/g, " ")).filter(w => !LITTLE.has(w)), b = words(osm).filter(w => !LITTLE.has(w));
  if (!a.length || !b.length) return 0;
  const sa = new Set(a), sb = new Set(b);
  /* a qualifier in the listing that the OSM name lacks means a different spot ("Winter" market, "North" lot) */
  if (a.some(w => QUAL.has(w) && !sb.has(w))) return 0.5;
  return Math.round(Math.min(a.filter(w => sb.has(w)).length / a.length, b.filter(w => sa.has(w)).length / b.length) * 100) / 100;
}
/* Kind words: a listing called "... Museum" must not match "... Library" just because the town name matches.
   When the listing names a kind, the OSM name must name the same kind, or the OSM tags must say it is that kind. */
const KINDS = { museum: t => t.tourism === "museum" || t.tourism === "gallery", library: t => t.amenity === "library", school: t => t.amenity === "school",
  park: t => /park|nature_reserve|garden|recreation_ground/.test(t.leisure || "") || t.boundary === "protected_area" || t.boundary === "national_park",
  preserve: t => t.leisure === "nature_reserve" || t.boundary === "protected_area", farm: t => /farm|orchard/.test(t.landuse || "") || t.place === "farm",
  zoo: t => t.tourism === "zoo", market: t => t.amenity === "marketplace", beach: t => t.natural === "beach", theatre: t => t.amenity === "theatre", theater: t => t.amenity === "theatre",
  church: t => t.amenity === "place_of_worship", lighthouse: t => t.man_made === "lighthouse", arena: t => /ice_rink|sports_centre|stadium/.test(t.leisure || ""),
  pool: t => t.leisure === "swimming_pool" || t.leisure === "water_park", golf: t => /golf|miniature_golf/.test(t.leisure || ""), garden: t => t.leisure === "garden",
  center: () => false, centre: () => false, trail: t => t.highway === "trailhead" || t.route === "hiking", camp: t => /camp/.test(t.tourism || "") };
function kindOk(listing, t) {
  const lk = words(listing).filter(w => w in KINDS); if (!lk.length) return true;
  const on = new Set([t.name, t.alt_name, t.official_name].filter(Boolean).flatMap(words));
  return lk.some(k => on.has(k) || KINDS[k](t)) || (lk.every(k => k === "center" || k === "centre" || k === "trail"));
}
/* The regex sent to Overpass: the rarest-looking key words, all required, any order is not possible
   in one regex, so use the longest two key words as separate filters. */
function nameFilters(listing) {
  const k = keyWords(listing).filter(x => x.length > 2).sort((x, y) => y.length - x.length).slice(0, 2);
  const esc = x => x.replace(/[.*+?^${}()|[\]\\"]/g, "\\$&");
  return (k.length ? k : words(listing).slice(0, 1)).map(x => `["name"~"${esc(x)}",i]`).join("");
}

/* ---------- what kind of OSM thing is it ---------- */
const BAD = t => !!(t.highway && t.highway !== "trailhead" && t.highway !== "pedestrian") || !!t.railway || !!t["addr:interpolation"] || !!t.route || t.type === "route";
function featureBonus(t) {
  if (t.leisure || t.tourism || t.boundary === "protected_area" || t.boundary === "national_park" || t.amenity || t.shop || t.club || t.historic || t.sport || t.natural === "beach" || t.man_made === "lighthouse") return 0.1;
  if (t.natural || t.waterway || t.landuse) return -0.05;
  return 0;
}
const isOutdoor = p => p.s === "out" || /^(trail|beach|swim|farm|play|skate|rec|park)$/.test(p.ty || "");
const isAccess = t => t.highway === "trailhead" || t.amenity === "parking" || !!t.entrance;
const publicParking = t => t.amenity === "parking" && !/^(private|no|permit)$/.test(t.access || "") && !/^(underground)$/.test(t.parking || "") ;

/* ---------- network ---------- */
let CACHE = {};
async function get(url, body) {
  const key = url + (body ? "\n" + body : "");
  if (CACHE[key]) return CACHE[key];
  for (let tries = 0; tries < 10; tries++) {
    try {
      const res = await fetch(url, body ? { method: "POST", headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" }, body: "data=" + encodeURIComponent(body) } : { headers: { "User-Agent": UA, "Accept-Language": "en" } });
      if (res.status === 429 || res.status === 504 || res.status >= 500) { await sleep(Math.min(15000 * 2 ** tries, 240000)); continue; }
      if (!res.ok) throw new Error(res.status + " " + url);
      const txt = await res.text(); let j;
      try { j = JSON.parse(txt); } catch (e) { await sleep(Math.min(15000 * 2 ** tries, 240000)); continue; } // a busy server sometimes answers 200 with an HTML page
      CACHE[key] = j; await sleep(1100); return j;
    } catch (e) { if (tries === 9) throw e; await sleep(5000 * (tries + 1)); }
  }
  throw new Error("server busy, gave up: " + url);
}
let opIdx = 0;
async function overpass(q) {
  const body = `[out:json][timeout:90];${q}`;
  try { return (await get(OVERPASS[opIdx], body)).elements || []; }
  catch (e) { opIdx = (opIdx + 1) % OVERPASS.length; return (await get(OVERPASS[opIdx], body)).elements || []; }
}
const at = e => e.center ? [e.center.lat, e.center.lon] : e.lat != null ? [e.lat, e.lon] : null;
const bboxOf = e => e.bounds ? [e.bounds.minlat, e.bounds.minlon, e.bounds.maxlat, e.bounds.maxlon] : null;
const inBox = (ll, b, pad = 0.002) => b && ll[0] >= b[0] - pad && ll[0] <= b[2] + pad && ll[1] >= b[1] - pad && ll[1] <= b[3] + pad;
async function nominatim(params) {
  const u = NOMINATIM + "?" + new URLSearchParams(Object.assign({ format: "jsonv2", limit: "5", addressdetails: "0" }, params));
  return (await get(u)) || [];
}

/* ---------- local tiles from tools/pin-tiles.js (used instead of per-place Overpass queries when present) ---------- */
let LOCAL = null;
function loadTiles(site) {
  const dir = path.join(OUT, "tiles"); if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter(f => f.startsWith(site + "_")); if (!files.length) return null;
  const seen = new Map();
  for (const f of files) for (const e of JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"))) seen.set(e.type + e.id, e);
  const named = [], acc = [];
  for (const e of seen.values()) { const t = e.tags || {}; if (!at(e)) continue;
    if (t.name || t.alt_name || t.official_name) named.push(e);
    if (t.amenity === "parking" || t.highway === "trailhead" || t.entrance) acc.push(e); }
  return { named, acc };
}
/* same as the Overpass name query: the two longest key words must both appear (name, alt_name or official_name) */
/* The tiles hold centres only; fetch the outline box of every way or relation that could match a listing, in a few id queries. */
async function addBounds(site, P) {
  const file = path.join(OUT, "tiles", `bounds_${site}.json`);
  let have = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  const want = new Set();
  for (const p of P) { const c = Array.isArray(p.ll) ? p.ll : null; if (!c) continue;
    for (const e of localNamed(p.n, c, 25000)) if (e.type !== "node" && !have[e.type + e.id]) want.add(e.type + "/" + e.id); }
  const ids = [...want];
  for (let i = 0; i < ids.length; i += 400) {
    const part = ids.slice(i, i + 400), w = part.filter(x => x[0] === "w").map(x => x.split("/")[1]), r = part.filter(x => x[0] === "r").map(x => x.split("/")[1]);
    const q = `(${w.length ? "way(id:" + w.join(",") + ");" : ""}${r.length ? "relation(id:" + r.join(",") + ");" : ""});out ids bb;`;
    for (const e of await overpass(q)) if (e.bounds) have[e.type + e.id] = e.bounds;
    fs.writeFileSync(file, JSON.stringify(have));
    console.log(`${site}: outlines ${Math.min(i + 400, ids.length)}/${ids.length}`);
  }
  for (const e of LOCAL.named) if (have[e.type + e.id]) e.bounds = have[e.type + e.id];
}
function localNamed(name, c, radius) {
  const k = keyWords(name).filter(x => x.length > 2).sort((x, y) => y.length - x.length).slice(0, 2), ws = k.length ? k : words(name).slice(0, 1);
  return LOCAL.named.filter(e => { const t = e.tags; return [t.name, t.alt_name, t.official_name].some(n => { const nn = norm(n); return n && ws.every(w => nn.includes(w)); }) && metres(c, at(e)) <= radius; });
}
function localAccess(box, ll, rad) {
  return LOCAL.acc.filter(e => { const t = e.tags, p = at(e);
    if (t.entrance && t.amenity !== "parking" && t.highway !== "trailhead") return metres(ll, p) <= 200;
    return box ? inBox(p, box, 0) : metres(ll, p) <= rad; });
}

/* ---------- pieces that need no network (tested in tools/pin-audit.test.js) ---------- */
/* Pick the OSM feature that is this place. cands: elements with tags and center/lat. */
const listing_ = p => p.n.replace(/\(.*?\)/g, " ");
function pickFeature(p, cands, townLL) {
  let best = null;
  for (const e of cands) {
    const t = e.tags || {}; if (BAD(t)) continue;
    const ll = at(e); if (!ll) continue;
    const ns = Math.max(nameScore(p.n, t.name), nameScore(p.n, t["official_name"]), nameScore(p.n, t["alt_name"]));
    if (ns < 0.6 || !kindOk(listing_(p), t)) continue;
    const d = townLL ? metres(townLL, ll) : 0;
    const score = ns + featureBonus(t) - Math.min(d, 30000) / 300000 + (e.type !== "node" ? 0.03 : 0);
    const strict = Math.max(strictScore(p.n, t.name), strictScore(p.n, t.official_name), strictScore(p.n, t.alt_name));
    if (!best || score > best.score) best = { e, ll, ns, score, d, strict };
  }
  return best;
}
/* Pick the way in for a found feature. acc: parking / trailhead / entrance elements near it. */
function pickAccess(p, feat, acc) {
  const fll = feat.ll, box = bboxOf(feat.e), outdoor = isOutdoor(p);
  const roads = (String(p.pk || "").match(/\b([A-Z][a-z]+(?: [A-Z][a-z]+)?) (?:Rd|Road|St|Street|Ave|Avenue|Ln|Lane|Dr|Drive|Way)\b/g) || []).map(x => norm(x.split(" ").slice(0, -1).join(" ")));
  /* "Harriman State Park (Lake Welch Beach)": the bit in brackets names the spot inside the bigger place */
  const sub = (/\(([^)]+)\)/.exec(p.n) || [])[1] || "", old = Array.isArray(p.ll) ? p.ll : null;
  let best = null;
  for (const e of acc) {
    const t = e.tags || {}, ll = at(e); if (!ll || !isAccess(t) || /\b(start|finish)\b/i.test(t.name || "")) continue;
    if (t.amenity === "parking" && !publicParking(t)) continue;
    const d = metres(fll, ll), named = strictScore(p.n, t.name) >= 0.6 || strictScore(p.n, t.operator) >= 0.6;
    const inside = inBox(ll, box);
    if (!outdoor && !t.entrance && !named) continue;           // indoor places: only a named car park or an entrance
    if (!named && !inside && d > (outdoor ? 700 : 150)) continue;
    let s = (named ? 3 : 0) + (t.highway === "trailhead" ? 1.5 : 0) + (inside ? 1 : 0) + (t.entrance === "main" ? 1 : t.entrance ? 0.5 : 0) - d / 1000;
    if (roads.length && t["addr:street"] && roads.some(r => norm(t["addr:street"]).includes(r))) s += 1;
    const subHit = !!sub && [t.name, t.description].some(x => x && (nameScore(sub, x) >= 0.6 || strictScore(sub, x) >= 0.5));
    if (subHit) s += 4;
    /* the old pin already sits at one of this place's own car parks or trailheads: keep that one (it was chosen on purpose) */
    const dOld = old ? metres(old, ll) : 1e9, snapped = dOld <= 300 && (named || inside || subHit || d <= (outdoor ? 700 : 150));
    if (snapped) s += 5 - dOld / 100;
    if (!best || s > best.s) best = { e, ll, d, named, inside, s, subHit, snapped };
  }
  return best;
}
/* A street address in the parking text, e.g. "6 Main Street" or "Lot at 472 Boonton Avenue, Montville". */
function addressIn(p) {
  if (p.st) return p.st;
  const m = String(p.pk || "").match(/\b(\d{1,6}[A-Z]?\s+(?:[NSEW]\.?\s+)?[A-Z0-9][\w'.]*(?:\s+[A-Z0-9][\w'.]*){0,3}\s+(?:St|Street|Rd|Road|Ave|Avenue|Ln|Lane|Dr|Drive|Way|Hwy|Highway|Blvd|Boulevard|Pl|Place|Ct|Court|Cir|Circle|Pkwy|Parkway|Tpke|Turnpike|Trl|Trail|Ter|Terrace|Sq|Square))\b/);
  return m ? m[1] : null;
}

/* ---------- one place ---------- */
async function locate(p, site, townLL, manual) {
  const old = Array.isArray(p.ll) ? p.ll : null, row = { site, n: p.n, t: p.t || "", old, new: null, moved_m: null, conf: "none", method: "", what: "", osm: "", src: "", note: "" };
  const done = (ll, conf, method, what, osm, src, note) => Object.assign(row, { new: [r5(ll[0]), r5(ll[1])], moved_m: old ? metres(old, ll) : null, conf, method, what, osm: osm || "", src: src || "", note: note || "" });
  const m = manual[site + "|" + p.n];
  if (m) return done(m.ll, "high", "manual", m.what || "", "", m.src || "", m.note || "");
  const c = townLL || old; if (!c) { row.note = "no town and no pin to search from"; return row; }

  /* 1. OSM by name near the town */
  const els = LOCAL ? localNamed(p.n, c, 25000) : await overpass(`(nwr${nameFilters(p.n)}(around:25000,${c[0]},${c[1]}););out tags bb center 40;`);
  const f = pickFeature(p, els, c);
  if (f) {
    const osm = `${f.e.type}/${f.e.id}`, rad = isOutdoor(p) ? 900 : 200, b = bboxOf(f.e);
    /* look along the whole area (padded about 400 m) when it has one of a sensible size, else around its centre */
    const zone = b && b[2] - b[0] < 0.15 && b[3] - b[1] < 0.2 ? `(${b[0] - 0.004},${b[1] - 0.005},${b[2] + 0.004},${b[3] + 0.005})` : `(around:${rad},${f.ll[0]},${f.ll[1]})`;
    const acc = LOCAL ? localAccess(b && b[2] - b[0] < 0.15 && b[3] - b[1] < 0.2 ? [b[0] - 0.004, b[1] - 0.005, b[2] + 0.004, b[3] + 0.005] : null, f.ll, rad)
      : await overpass(`(nwr["amenity"="parking"]${zone};node["highway"="trailhead"]${zone};node["entrance"](around:200,${f.ll[0]},${f.ll[1]}););out tags center 80;`);
    const a = pickAccess(p, f, acc);
    const fname = (f.e.tags || {}).name || "";
    row.strict = f.strict; row.size_m = b ? metres([b[0], b[1]], [b[2], b[3]]) : 0;
    if (a) { row.snapped = !!a.snapped; row.sub = /\(/.test(p.n) ? !!a.subHit : null;
      const t = a.e.tags || {}, what = t.highway === "trailhead" ? "trailhead" : t.entrance ? "entrance" : "parking";
      return done(a.ll, f.ns >= 0.8 && (a.named || a.inside || t.entrance) ? "high" : "medium", "osm", `${what}${t.name ? " '" + t.name + "'" : ""} for '${fname}'`, `${a.e.type}/${a.e.id}`, "https://www.openstreetmap.org/" + `${a.e.type}/${a.e.id}`, a.named || a.inside ? "" : `nearest public parking, ${a.d} m from the feature: check it serves this place`);
    }
    return done(f.ll, f.ns >= 0.8 ? "medium" : "low", "osm", `feature '${fname}' (centre)`, osm, "https://www.openstreetmap.org/" + osm, isOutdoor(p) ? "no car park or trailhead found near it: centre of a large area may be far from the way in" : "");
  }
  /* 2. street address from the listing */
  const addr = addressIn(p), S = SITES[site];
  if (addr) {
    const town = (String(p.pk || "").match(new RegExp(addr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ",\\s*([A-Z][a-zA-Z .]+?)(?:[.,;]|$)")) || [])[1] || p.t || "";
    const res = await nominatim({ street: addr, city: town, state: S.state, countrycodes: S.cc });
    const hit = res.find(x => metres(c, [+x.lat, +x.lon]) < 30000);
    if (hit) return done([+hit.lat, +hit.lon], "low", "address", `address '${addr}, ${town}'`, `${hit.osm_type}/${hit.osm_id}`, "https://www.openstreetmap.org/" + `${hit.osm_type}/${hit.osm_id}`, "address point: the lot may be beside or behind it");
  }
  /* 3. plain text search */
  const res = await nominatim({ q: `${p.n.replace(/\(.*?\)/g, "")}, ${p.t || ""}, ${S.state}`, countrycodes: S.cc });
  const hit = res.map(x => ({ x, ns: nameScore(p.n, x.name || x.display_name.split(",")[0]), d: metres(c, [+x.lat, +x.lon]) })).filter(h => h.ns >= 0.6 && h.d < 30000).sort((a, b) => b.ns - a.ns)[0];
  if (hit) return done([+hit.x.lat, +hit.x.lon], "low", "search", `search '${hit.x.display_name.slice(0, 80)}'`, `${hit.x.osm_type}/${hit.x.osm_id}`, "https://www.openstreetmap.org/" + `${hit.x.osm_type}/${hit.x.osm_id}`, "");
  row.note = "not found in OpenStreetMap: place by hand from the listing's own site or trail map";
  return row;
}

/* ---------- run ---------- */
async function main() {
  const args = process.argv.slice(2), only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
  const keys = Object.keys(SITES).filter(k => args.includes(k)); const run = keys.length ? keys : Object.keys(SITES);
  fs.mkdirSync(OUT, { recursive: true });
  const cacheFile = path.join(OUT, "cache.json"); if (fs.existsSync(cacheFile)) CACHE = JSON.parse(fs.readFileSync(cacheFile, "utf8"));
  const manFile = path.join(OUT, "manual.json"), manual = {};
  if (fs.existsSync(manFile)) for (const m of JSON.parse(fs.readFileSync(manFile, "utf8"))) manual[m.site + "|" + m.n] = m;
  for (const site of run) {
    LOCAL = loadTiles(site); console.log(LOCAL ? `${site}: using ${LOCAL.named.length} named features and ${LOCAL.acc.length} car parks, trailheads and entrances from tiles` : `${site}: no tiles, querying Overpass per place`);
    const S = SITES[site], P = load(path.join(S.dir, "places.js"), "PLACES");
    if (LOCAL) await addBounds(site, P.filter(p => !p.gone && !p.same));
    const T = load(path.join(S.dir, "towns.js"), S.towns);
    /* town centre for a listing; when two towns share a name (Union, NJ), take the one nearest the old pin */
    const town = (n, ll) => { const ts = T.filter(x => x[0] === n).sort((a, b) => metres([a[2], a[3]], ll) - metres([b[2], b[3]], ll)); return ts.length ? [ts[0][2], ts[0][3]] : null; };
    const rows = [], seen = new Map();
    const list = P.filter(p => !p.gone && !p.same && Array.isArray(p.ll) && (!only || p.n === only));
    for (const [i, p] of list.entries()) {
      /* listings held at the same spot as another (a class at a museum): look the spot up once */
      const k = p.ll.join(","), first = seen.get(k), townLL = town(p.t, p.ll);
      const atTownCentre = townLL && metres(townLL, p.ll) < 60;
      let row;
      if (first && !atTownCentre && first.new) row = Object.assign({}, first, { n: p.n, t: p.t || "", note: `same spot as '${first.n}'` + (first.note ? "; " + first.note : "") });
      else { try { row = await locate(p, site, townLL, manual); } catch (e) { row = { site, n: p.n, t: p.t || "", old: p.ll, new: null, moved_m: null, conf: "none", method: "error", what: "", osm: "", src: "", note: String(e.message || e) }; } }
      if (!first && !atTownCentre) seen.set(k, row);
      if (atTownCentre) row.note = (row.note ? row.note + "; " : "") + "old pin was the town centre";
      rows.push(row);
      process.stdout.write(`\r${site} ${i + 1}/${list.length}  `);
      if (i % 20 === 0) fs.writeFileSync(cacheFile, JSON.stringify(CACHE));
    }
    fs.writeFileSync(cacheFile, JSON.stringify(CACHE));
    if (only) { console.log("\n" + JSON.stringify(rows, null, 1)); continue; }
    fs.writeFileSync(path.join(OUT, `${site}-pins.json`), "[\n" + rows.map(r => JSON.stringify(r)).join(",\n") + "\n]\n");
    const count = c => rows.filter(r => r.conf === c).length, off = rows.filter(r => r.moved_m != null && r.moved_m > 150);
    const rev = rows.filter(r => r.conf === "low" || r.conf === "none" || (r.moved_m || 0) > 5000 || /check/.test(r.note));
    fs.writeFileSync(path.join(OUT, `${site}-review.md`), `# ${S.state}: pins to check by hand\n\n${rows.length} places. Confidence: ${count("high")} high, ${count("medium")} medium, ${count("low")} low, ${count("none")} not found. ${off.length} would move more than 150 m.\n\n| Place | Town | Old | Suggested | Moves | Conf | Found as | Note |\n|---|---|---|---|---|---|---|---|\n` +
      rev.map(r => `| ${r.n} | ${r.t} | ${r.old ? r.old.join(", ") : ""} | ${r.new ? r.new.join(", ") : ""} | ${r.moved_m == null ? "" : r.moved_m + " m"} | ${r.conf} | ${r.what} | ${r.note} |`).join("\n") + "\n");
    console.log(`\n${S.state}: ${rows.length} places · high ${count("high")} · medium ${count("medium")} · low ${count("low")} · none ${count("none")} · ${off.length} off by >150 m`);
  }
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
/* for other scripts (e.g. pinning researched places before they are added): load the tiles and lookup cache for a site */
async function useTiles(site, P) { LOCAL = loadTiles(site); if (LOCAL && P) await addBounds(site, P); return !!LOCAL; }
function useCache(load) { const f = path.join(OUT, "cache.json"); if (load) { if (fs.existsSync(f)) CACHE = JSON.parse(fs.readFileSync(f, "utf8")); } else fs.writeFileSync(f, JSON.stringify(CACHE)); }
module.exports = { useTiles, useCache, nominatim, locate, nameScore, nameFilters, pickFeature, pickAccess, addressIn, metres, isOutdoor };
