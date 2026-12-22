/* Shared pieces for the local map-pin lookup: where the data lives, names, streets, towns, geometry. No network. */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
const ROOT = path.join(__dirname, "..", "..");

/* ---------- where the files live: never in the repo, never in OneDrive ---------- */
function dataDir() {
  const base = process.env.FA_MAPDATA || (process.platform === "win32" ? path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local"), "FreeAfternoonsMapData") : path.join(os.homedir(), ".free-afternoons-mapdata"));
  const d = path.resolve(base), inside = (a, b) => { const r = path.relative(b, a); return r === "" || (!r.startsWith("..") && !path.isAbsolute(r)); };
  const cloud = [process.env.OneDrive, process.env.OneDriveConsumer, process.env.OneDriveCommercial].filter(Boolean);
  if (inside(d, ROOT)) throw new Error("The map data folder is inside the repo: " + d + ". Set FA_MAPDATA to a folder outside it.");
  if (d.split(/[\\/]/).some(x => /^onedrive/i.test(x)) || cloud.some(c => inside(d, path.resolve(c)))) throw new Error("The map data folder is inside OneDrive and would sync: " + d + ". Set FA_MAPDATA to a folder outside it.");
  fs.mkdirSync(d, { recursive: true });
  return d;
}
const loadJs = (file, name) => new Function(fs.readFileSync(file, "utf8") + `;return ${name}`)();

/* ---------- geometry ([lat, lng] everywhere) ---------- */
const R = Math.PI / 180, r5 = x => Math.round(x * 1e5) / 1e5;
function metres(a, b) { const dl = (b[0] - a[0]) * R, dg = (b[1] - a[1]) * R, x = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * R) * Math.cos(b[0] * R) * Math.sin(dg / 2) ** 2; return 2 * 6371000 * Math.asin(Math.min(1, Math.sqrt(x))); }
const boxOf = pts => { const b = [90, 180, -90, -180]; for (const p of pts) { if (p[0] < b[0]) b[0] = p[0]; if (p[1] < b[1]) b[1] = p[1]; if (p[0] > b[2]) b[2] = p[0]; if (p[1] > b[3]) b[3] = p[1]; } return b; };
/* even-odd over all rings, so holes and several outer rings both work */
function inRings(p, rings) {
  let c = false;
  for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[0] > p[0]) !== (b[0] > p[0]) && p[1] < (b[1] - a[1]) * (p[0] - a[0]) / (b[0] - a[0]) + a[1]) c = !c; }
  return c;
}
/* nearest point on the outline, and how far away it is */
function nearestEdge(p, rings) {
  const kx = 111320 * Math.cos(p[0] * R), ky = 110574; let best = { d: Infinity, ll: null };
  for (const r of rings) for (let i = 0; i + 1 < r.length; i++) {
    const ax = (r[i][1] - p[1]) * kx, ay = (r[i][0] - p[0]) * ky, bx = (r[i + 1][1] - p[1]) * kx, by = (r[i + 1][0] - p[0]) * ky, dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
    const t = l ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l)) : 0, x = ax + t * dx, y = ay + t * dy, d = Math.hypot(x, y);
    if (d < best.d) best = { d, ll: [p[0] + y / ky, p[1] + x / kx] };
  }
  return best;
}
const distRings = (p, rings) => inRings(p, rings) ? 0 : nearestEdge(p, rings).d;
/* centre of an outline; when that falls outside (an L or a ring shape), the nearest point of the outline */
function centreOf(rings) {
  let A = 0, X = 0, Y = 0;
  for (const r of rings) for (let i = 0; i + 1 < r.length; i++) { const o = rings[0][0], x0 = r[i][1] - o[1], y0 = r[i][0] - o[0], x1 = r[i + 1][1] - o[1], y1 = r[i + 1][0] - o[0], k = x0 * y1 - x1 * y0; A += k; X += (x0 + x1) * k; Y += (y0 + y1) * k; }
  const o = rings[0][0], b = boxOf(rings.flat()), c = Math.abs(A) > 1e-14 ? [o[0] + Y / (3 * A), o[1] + X / (3 * A)] : [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
  return inRings(c, rings) ? c : nearestEdge(c, rings).ll || c;
}
/* fewer points, same shape to within `tol` metres (Douglas-Peucker) */
function simplify(r, tol = 5) {
  if (r.length < 5) return r;
  const kx = 111320 * Math.cos(r[0][0] * R), ky = 110574, keep = new Uint8Array(r.length), st = []; keep[0] = keep[r.length - 1] = 1;
  const closed = r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1];
  if (closed) { let far = 0, fd = -1; for (let i = 1; i < r.length - 1; i++) { const d = Math.hypot((r[i][1] - r[0][1]) * kx, (r[i][0] - r[0][0]) * ky); if (d > fd) { fd = d; far = i; } } keep[far] = 1; st.push([0, far], [far, r.length - 1]); } else st.push([0, r.length - 1]);
  while (st.length) { const [a, b] = st.pop(); let m = -1, md = tol; const dx = (r[b][1] - r[a][1]) * kx, dy = (r[b][0] - r[a][0]) * ky, l = Math.hypot(dx, dy) || 1e-9;
    for (let i = a + 1; i < b; i++) { const d = Math.abs((r[i][1] - r[a][1]) * kx * dy - (r[i][0] - r[a][0]) * ky * dx) / l; if (d > md) { md = d; m = i; } }
    if (m > 0) { keep[m] = 1; st.push([a, m], [m, b]); } }
  const out = r.filter((_, i) => keep[i]); return closed && out.length < 4 ? r : out;
}
/* join way pieces end to end into closed rings; `open` counts the ones that would not close */
function joinRings(lines) {
  const rings = [], left = lines.filter(l => l.length > 1).map(l => l.slice()), k = p => p[0] + "," + p[1]; let open = 0;
  while (left.length) { const cur = left.pop(); let grew = true;
    while (k(cur[0]) !== k(cur[cur.length - 1]) && grew) { grew = false; const end = k(cur[cur.length - 1]);
      for (let i = 0; i < left.length; i++) { const l = left[i]; if (k(l[0]) === end) { cur.push(...l.slice(1)); left.splice(i, 1); grew = true; break; } if (k(l[l.length - 1]) === end) { cur.push(...l.slice(0, -1).reverse()); left.splice(i, 1); grew = true; break; } } }
    if (cur.length > 3 && k(cur[0]) === k(cur[cur.length - 1])) rings.push(cur); else open++; }
  return { rings, open };
}

/* ---------- names ---------- */
const norm = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/['’`.]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
const LITTLE = new Set("the a an of and at in on for to by".split(" "));
const SAME = { mt: "mount", mtn: "mountain", st: "saint", ste: "saint", centre: "center", theatre: "theater", rec: "recreation", twp: "township", wma: "wma", natl: "national", ft: "fort", pt: "point", is: "island", pk: "park" };
const stem = w => { w = SAME[w] || w; return w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w; };
const tokens = s => norm(s).split(" ").filter(w => w && !LITTLE.has(w)).map(stem);
/* words that say what sort of place it is, not which one */
const GENERIC = new Set("park preserve reserve reservation nature natural trail trailhead forest conservation area land property public town city village community center memorial recreation state county municipal provincial national regional playground sanctuary wildlife refuge management wma historic site district loop path pathway walkway greenway field complex facility north south east west lot parcel addition easement access open space inc trust building department dept office".split(" ").map(stem));
/* kinds that must agree: a library never matches a museum just because the town's name matches */
const KIND = { museum: t => /museum|gallery/.test(t.tourism || ""), library: t => t.amenity === "library", school: t => t.amenity === "school", church: t => t.amenity === "place_of_worship", farm: t => /farm|orchard/.test(t.landuse || "") || t.shop === "farm",
  market: t => t.amenity === "marketplace", theater: t => t.amenity === "theatre", pool: t => /swimming_pool|water_park/.test(t.leisure || ""), rink: t => t.leisure === "ice_rink" || /skating|hockey/.test(t.sport || ""), arena: t => /ice_rink|sports_centre|stadium/.test(t.leisure || ""),
  beach: t => t.natural === "beach" || /beach/.test(t.leisure || ""), cemetery: t => /cemetery|grave_yard/.test((t.landuse || "") + (t.amenity || "")), lighthouse: t => t.man_made === "lighthouse", zoo: t => t.tourism === "zoo", golf: t => /golf/.test(t.leisure || ""), camp: t => /camp/.test(t.tourism || ""), campground: t => /camp/.test(t.tourism || ""), hospital: t => t.amenity === "hospital", police: t => t.amenity === "police" };
/* How well a mapped name fits a listing's name.
   4 = the same words, 3 = only "park / preserve / trail" kind of words differ, 2 = one name holds the other plus more, 0 = no match */
function nameLevel(listing, mapped, tags = {}, town = "") {
  const a = tokens(listing), b = tokens(mapped); if (!a.length || !b.length) return 0;
  const A = new Set(a), B = new Set(b);
  if (A.size === B.size && a.every(w => B.has(w))) return 4;
  for (const k in KIND) { if (A.has(k) && !B.has(k) && !KIND[k](tags)) return 0; if (B.has(k) && !A.has(k)) return 0; }
  const T = new Set(tokens(town)), key = s => [...s].filter(w => !GENERIC.has(w) && !T.has(w)), ka = key(A), kb = key(B);
  if (!ka.length || !kb.length) { // nothing but the town's name and kind words, like "Acton Town Forest": every kind word must be there
    const plain = s => [...s].filter(w => !T.has(w)); return !ka.length && !kb.length && plain(A).length && plain(A).every(w => B.has(w)) && plain(B).every(w => A.has(w)) ? 3 : 0;
  }
  const ha = ka.filter(w => B.has(w)).length, hb = kb.filter(w => A.has(w)).length;
  if (ha === ka.length && hb === kb.length) return 3;
  if ((ha === ka.length || hb === kb.length) && Math.min(ha, hb) >= Math.min(2, ka.length, kb.length) && Math.min(ka.length, kb.length) >= (Math.abs(ka.length - kb.length) > 2 ? 2 : 1)) return 2;
  return 0;
}
/* "Delaware Water Gap: Coventry Pond Trail", "Rock Dam (north lot)", "Gobeil Park at Little Pond": the names worth trying, best first.
   part = true means only a piece of the listing's name was used, or the bigger place around it */
function nameVariants(n) {
  const out = [], add = (s, part) => { s = s.trim(); if (s && !out.some(o => norm(o.n) === norm(s))) out.push({ n: s, part }); };
  const base = n.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim(), c = base.indexOf(":");
  if (c > 0) { add(base.slice(c + 1), false); add(base.slice(0, c), true); } else add(base, false);
  const head = c > 0 ? base.slice(c + 1).trim() : base;
  for (const re of [/ at /i, / and | & /i, /, /]) { const m = head.split(re); if (m.length > 1 && tokens(m[0]).length > 1) add(m[0], true); }
  return out;
}

/* ---------- towns ---------- */
const townKey = s => norm(String(s || "").replace(/\([^)]*\)/g, " ")).replace(/^(town|city|village|township|borough|municipality) of (?:the )?/, "").replace(/ (township|twp|borough|boro|village|plantation|plt)$/, "").replace(/^(st|ste) /, "saint ").replace(/^mt /, "mount ").trim();
/* "Tremont (Mount Desert Island)" -> Tremont, then Mount Desert Island; "Hancock (Ellsworth)"; "T1 R9 WELS (Golden Road, ...)" */
const townNames = t => [...new Set([String(t || "").replace(/\([^)]*\)/g, " ").replace(/\b(area)\b/i, "").trim(), ...[...String(t || "").matchAll(/\(([^)]*)\)/g)].map(m => m[1].replace(/^(near|via|east of|west of|north of|south of)\s+/i, "").trim())])].filter(Boolean);

/* ---------- streets and addresses ---------- */
const ST = { st: "street", str: "street", ave: "avenue", av: "avenue", rd: "road", dr: "drive", ln: "lane", ct: "court", crt: "court", blvd: "boulevard", pl: "place", pkwy: "parkway", pky: "parkway", hwy: "highway", ter: "terrace", terr: "terrace", cir: "circle", sq: "square", trl: "trail", tr: "trail", tpke: "turnpike", tpk: "turnpike", ext: "extension", cres: "crescent", cl: "close", rte: "route", rt: "route", expy: "expressway", xing: "crossing", hts: "heights", mt: "mount", twp: "township", rge: "range", rg: "range", n: "north", s: "south", e: "east", w: "west", ne: "northeast", nw: "northwest", se: "southeast", sw: "southwest" };
const DIRS = /^(north|south|east|west|northeast|northwest|southeast|southwest)$/;
function streetKey(s) {
  let w = norm(s).split(" ").filter(Boolean).map((x, i, all) => x === "st" && i === 0 && all.length > 1 ? "saint" : ST[x] || x.replace(/^(\d+)(st|nd|rd|th)$/, "$1"));
  let t = w.join(" ").replace(/\bu south\b/g, "us").replace(/^(\d+\w?) (range road|township road|route|highway)$/, "$2 $1").replace(/\b(?:us|state|county|nj|nh|me|maine|vt|provincial|interstate)\s+(?:highway|route|road)\s+(\d+\w?)\b/, "route $1").replace(/\bhighway (\d+\w?)\b/, "route $1").replace(/\b(?:nj|nh|me|us|vt) (\d+\w?)\b/, "route $1");
  return t.trim();
}
/* the same street without a direction at either end ("north main street", "50 avenue northwest") */
const streetLoose = k => { const w = k.split(" "); while (w.length > 2 && DIRS.test(w[w.length - 1])) w.pop(); while (w.length > 2 && DIRS.test(w[0])) w.shift(); return w.join(" "); };
const TYPES = "Street|St|Avenue|Ave|Road|Rd|Drive|Dr|Lane|Ln|Way|Court|Ct|Boulevard|Blvd|Place|Pl|Parkway|Pkwy|Highway|Hwy|Terrace|Ter|Circle|Cir|Square|Sq|Trail|Trl|Turnpike|Tpke|Crescent|Cres|Close|Extension|Ext|Loop|Row|Alley|Path|Landing|Common|Commons|Crossing";
const DIRW = "(?:N|S|E|W|NE|NW|SE|SW|North|South|East|West|Northeast|Northwest|Southeast|Southwest)";
const RE_NAMED = new RegExp(`\\b(\\d{1,6})(?:-\\d{1,6})?([A-Z])?\\s+((?:${DIRW}\\.?\\s+)?(?:[A-Z0-9][\\w'’.-]*\\s+){1,4}?(?:${TYPES}))\\b\\.?(\\s+${DIRW}\\b)?`, "g");
const RE_ROUTE = new RegExp(`\\b(\\d{1,6})([A-Z])?\\s+((?:US |State |County |NJ |NH |ME )?(?:Route|Rte|Rt|Highway|Hwy|Range Road|Range Rd|Rge Rd|Township Road|Township Rd|Twp Rd)\\.?\\s+\\d+[A-Z]?(?:-\\d+)?)(\\s+${DIRW}\\b)?`, "g");
/* street addresses written in a listing's parking text, in order: {num, street, town} (town = what follows a comma, if anything) */
function addressesIn(text) {
  /* "4703 - 50th Ave" and "4810-50 Street" (Alberta) are a house number and a numbered street, not a range */
  const out = [], s = String(text || "").replace(/\b(\d{3,6})\s*[-–]\s*(\d{1,3}(?:st|nd|rd|th)?\s+(?:Ave|Avenue|St|Street)\b)/gi, "$1 $2");
  for (const re of [RE_ROUTE, RE_NAMED]) for (const m of s.matchAll(re)) {
    if (/^(?:mile|minute|foot|yard|car|space)/i.test(m[3])) continue;
    const after = /^\s*,?\s*(?:Unit\s+\S+,\s*)?,?\s*([A-Z][A-Za-z.' -]+?)(?=[.,;()]|$)/.exec(s.slice(m.index + m[0].length));
    out.push({ at: m.index, num: +m[1], suf: m[2] || "", street: (m[3] + (m[4] || "")).trim(), town: after ? after[1].trim() : "" });
  }
  return out.sort((a, b) => a.at - b.at).filter((a, i, l) => !l.slice(0, i).some(b => b.num === a.num && b.at === a.at));
}
/* roads a listing's parking text names, in order: "Murray Lane", "Route 9", "Range Road 261".
   by = true marks a road that is only a landmark ("0.6 mile from Route 1", "just past Kiln Road") */
const LANDMARK = /\b(from|past|before|until|via|with|toward|towards|between|and|to|near|of|cross|crossing|leave|or)\s+(?:the\s+)?(?:US-?|State\s+|County\s+)?$/i;
const RE_ROAD = new RegExp(`\\b((?:[A-Z][\\w'’-]*\\.?\\s+|of\\s+|the\\s+|\\d+(?:st|nd|rd|th)?\\s+){1,4}?(?:${TYPES.split("|").filter(t => !/^(Trail|Trl|Path|Loop|Common|Commons|Landing|Crossing|Way|Square|Sq|Close|Row)$/.test(t)).join("|")}|Way))\\b(?!\\s+(?:Trail|Park|Beach|Preserve|Playground|School|Bridge|Station))`, "g"), RE_NUM = /\b(?:Route|Rte|Rt|Highway|Hwy|US|NJ|NH|ME|AB|Range Road|Range Rd|Township Road|Township Rd|Twp Rd)\.?[ -](\d+[A-Z]?)\b/g;
function roadsIn(text) {
  const s = String(text || ""), out = [];
  for (const m of s.matchAll(RE_ROAD)) out.push({ at: m.index, n: m[1].replace(/^(?:(?:On|Off|At|The|From|Park|Parking|Take|Lot|Turn|Along|Near|In|See|Small|Free|Street|Roadside|Trailhead|Entrance|Enter)\s+)+/, "") });
  for (const m of s.matchAll(RE_NUM)) out.push({ at: m.index, n: /^(range|twp|township)/i.test(m[0]) ? m[0] : "Route " + m[1] });
  const seen = new Set(); return out.sort((a, b) => a.at - b.at).map(o => ({ n: o.n.trim(), by: LANDMARK.test(s.slice(Math.max(0, o.at - 24), o.at)) })).filter(o => o.n.split(" ").length > 1 && !seen.has(streetKey(o.n)) && seen.add(streetKey(o.n)));
}
/* how an official point was placed: 3 = a door or driveway, 2 = the building or site, 1 = a middle-of-the-lot or along-the-road estimate */
const placeGrade = s => /entrance|access/i.test(s || "") ? 3 : /centroid|geocod|linear|centerline|parcel|unknown|blockface/i.test(s || "") ? 1 : 2;

/* read a text file line by line without loading it all */
async function eachLine(file, fn) { const rl = require("readline").createInterface({ input: fs.createReadStream(file, { highWaterMark: 1 << 20 }), crlfDelay: Infinity }); for await (const l of rl) fn(l); }
/* write many lines without holding them all in memory */
function lineWriter(file) { const fd = fs.openSync(file, "w"); let buf = [], n = 0, rows = 0; const flush = () => { if (buf.length) fs.writeSync(fd, buf.join("")); buf = []; n = 0; }; return { put(s) { s += "\n"; buf.push(s); n += s.length; rows++; if (n > 1 << 20) flush(); }, close() { flush(); fs.closeSync(fd); return rows; } }; }
/* columns of every address file this tool writes: tab-separated, one address per line */
const ADDR = ["num", "street", "town", "postal", "name", "type", "place", "lat", "lng", "id"];
const cell = v => String(v == null ? "" : v).replace(/[\t\r\n]+/g, " ").trim();

module.exports = { eachLine, lineWriter, ADDR, cell, ROOT, dataDir, loadJs, metres, r5, boxOf, inRings, nearestEdge, distRings, centreOf, simplify, joinRings, norm, tokens, GENERIC, nameLevel, nameVariants, townKey, townNames, streetKey, streetLoose, addressesIn, roadsIn, placeGrade };
