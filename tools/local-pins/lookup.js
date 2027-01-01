/* Look up map pins in the files on this PC. Changes no places file: it writes a list to review.

     node tools/local-pins/lookup.js me                 every place in the region with an approximate pin (pa:1)
     node tools/local-pins/lookup.js me --all           every place, to double-check the exact ones too
     node tools/local-pins/lookup.js me --find "Head of Tide Park" --town Topsham [--address "12 Main Street"]
     node tools/local-pins/lookup.js me --file new.json places not on the site yet: [{"n","t","pk","s","ty"}]

   Writes research/pins/local/<region>.json and .md (git-ignored). How sure each row is:
     high    the name fits, it is in the right town, and the pin is a door, a car park, a trailhead or a small site
     medium  one of those is weaker (part of the name, address only, one of several car parks). Look at it first
     rough   the place's outline is mapped but no way in is; better than the old pin, still approximate
     low     two sources disagree, or two places fit. Never use without checking
     miss    nothing in the right town. The old pin and its note stay */
"use strict";
const fs = require("fs"), path = require("path");
const L = require("./lib.js"), REGIONS = require("./regions.js");
const { metres } = L, ORDER = { high: 3, medium: 2, rough: 1.5, low: 1 }, worst = (a, b) => ORDER[a] <= ORDER[b] ? a : b;
const DIAG = b => metres([b[0], b[1]], [b[2], b[3]]);
const isOut = p => p.s === "out" || /^(trail|beach|swim|farm|play|skate|rec|park)$/.test(p.ty || "") && p.s !== "in";

/* things near a point, without checking every one */
class Grid { constructor() { this.m = new Map(); } add(o) { const k = Math.floor(o.ll[0] * 100) + "," + Math.floor(o.ll[1] * 100); (this.m.get(k) || this.m.set(k, []).get(k)).push(o); }
  box(b, pad) { const py = pad / 110574, px = pad / (111320 * Math.cos(b[0] * Math.PI / 180)), out = []; for (let y = Math.floor((b[0] - py) * 100); y <= Math.floor((b[2] + py) * 100); y++) for (let x = Math.floor((b[1] - px) * 100); x <= Math.floor((b[3] + px) * 100); x++) { const c = this.m.get(y + "," + x); if (c) out.push(...c); } return out; } }

async function load(key) {
  const g = REGIONS[key], dir = path.join(L.dataDir(), key), f = path.join(dir, "osm.ndjson");
  if (!fs.existsSync(f)) throw new Error(`No index for ${g.name} yet. Run fetch.js ${key}, then build.js ${key}.`);
  const X = { key, g, dir, towns: [], spots: [], feats: [], ways: new Grid(), doors: new Grid(), byWord: new Map() };
  const feat = o => { const i = X.feats.push(o) - 1; for (const w of new Set(o.n.flatMap(L.tokens))) (X.byWord.get(w) || X.byWord.set(w, []).get(w)).push(i); };
  await L.eachLine(f, l => { const o = JSON.parse(l); o.src = "OpenStreetMap " + o.id;
    if (o.k === "town") { o.keys = new Set(o.n.map(L.townKey)); X.towns.push(o); } else if (o.k === "spot") { o.keys = new Set(o.n.map(L.townKey)); X.spots.push(o); } else if (o.k === "door") X.doors.add(o);
    else { if (o.k === "parking" || o.k === "trailhead") X.ways.add(o); if (o.n.length) feat(o); } });
  for (const [i, a] of g.areas.entries()) { const p = path.join(dir, `areas${i}.ndjson`); if (fs.existsSync(p)) await L.eachLine(p, l => { const o = JSON.parse(l); feat({ k: "area", id: a.label + " #" + o.id, src: a.label, n: o.n, t: {}, rings: o.rings, b: L.boxOf(o.rings.flat()), ll: L.centreOf(o.rings).map(L.r5) }); }); else console.log(`(no ${a.label} file here; carrying on without it)`); }
  X.roads = new Map(); const rf = path.join(dir, "roads.ndjson"); if (fs.existsSync(rf)) await L.eachLine(rf, l => { const o = JSON.parse(l), b = L.boxOf(o.l); for (const k of new Set(o.n.map(n => L.streetLoose(L.streetKey(n))))) (X.roads.get(k) || X.roads.set(k, []).get(k)).push({ l: o.l, b }); });
  if (g.dir != null) X.list = L.loadJs(path.join(L.ROOT, g.dir, "towns.js"), g.towns);
  return X;
}

/* ---------- which town is this, on the map ---------- */
function townOf(X, p) {
  for (const raw of L.townNames(p.t)) {
    const k = L.townKey(raw), row = (X.list || []).filter(r => L.townKey(r[0]) === k), hint = [p.ll, ...row.map(r => [r[2], r[3]])].filter(Boolean), near = o => hint.length ? Math.min(...hint.map(h => o.rings ? L.distRings(h, o.rings) : metres(h, o.ll))) : 0;
    const c = X.towns.filter(t => t.keys.has(k)).map(t => ({ t, d: near(t) })).filter(x => x.d < 40000).sort((a, b) => a.d - b.d);
    if (c.length) { const same = c.filter(x => x.t.n.some(n => L.norm(n) === L.norm(raw))), main = same.length ? same : [c[0]]; return { name: raw, main: main.map(x => x.t), also: c.filter(x => !main.includes(x) && x.d < 15000).map(x => x.t) }; }
    const s = X.spots.filter(t => t.keys.has(k)).map(t => ({ t, d: near(t) })).filter(x => x.d < 40000).sort((a, b) => a.d - b.d)[0];
    if (s) return { name: raw, spot: s.t, main: X.towns.filter(t => L.inRings(s.t.ll, t.rings)).sort((a, b) => b.lv - a.lv).slice(0, 1), also: [] };
  }
  return null;
}
/* is this point in the listing's town? "yes", "close" (a same-named neighbour, or open country beside an Alberta town) or "" */
function inTown(X, T, ll) {
  if (!T) return "unknown";
  if (T.spot && metres(ll, T.spot.ll) > 6000) return "";
  if (T.main.some(t => L.distRings(ll, t.rings) <= 100)) return "yes";
  if (T.spot && !T.main.length) return "close";
  if (T.also.some(t => L.inRings(ll, t.rings))) return "close";
  const km = X.g.ruralKm; if (km && T.main.some(t => L.distRings(ll, t.rings) <= km * 1000) && !X.towns.some(t => t.lv >= 8 && !T.main.includes(t) && L.inRings(ll, t.rings))) return "close";
  return "";
}
const townAt = (X, ll) => { const t = X.towns.filter(t => L.inRings(ll, t.rings)).sort((a, b) => b.lv - a.lv)[0]; return t ? t.n[0] : "outside every mapped town"; };
const touches = (X, T, o) => inTown(X, T, o.ll) || (o.rings || o.lines || []).some(r => r.some((q, i) => i % Math.ceil(r.length / 60) === 0 && inTown(X, T, q)));

/* ---------- the roads the listing names ---------- */
/* pieces of each named road that lie in or near the listing's town */
function roadsFor(X, p, T) {
  const c = p.ll || T && (T.spot ? T.spot.ll : T.main[0] && T.main[0].ll); if (!c) return [];
  return L.roadsIn(p.pk).map(({ n, by }) => ({ n, by, l: (X.roads.get(L.streetLoose(L.streetKey(n))) || []).filter(r => metres(c, [(r.b[0] + r.b[2]) / 2, (r.b[1] + r.b[3]) / 2]) < 15000).map(r => r.l) })).filter(r => r.l.length).sort((a, b) => a.by - b.by);
}
/* the named road nearest a point, and how far off it is; null when the listing names none we know */
function byRoad(roads, ll) { let best = null; for (const [i, r] of roads.entries()) { const d = L.nearestEdge(ll, r.l).d; if (!best || (d <= 150 ? 0 : d) < (best.d <= 150 ? 0 : best.d)) best = { n: r.n, d: Math.round(d), i }; } return best; }
const NEAR = 150;

/* ---------- one pass over the official and OpenStreetMap addresses for all the wanted places ---------- */
async function readAddresses(X, jobs) {
  const byNum = new Map(), byWord = new Map();
  for (const j of jobs) { for (const a of j.addr) { a.key = L.streetKey(a.street); a.loose = L.streetLoose(a.key); a.rows = []; (byNum.get(a.num) || byNum.set(a.num, []).get(a.num)).push([j, a]); }
    for (const v of j.vars) for (const w of L.tokens(v.n)) if (!L.GENERIC.has(w)) (byWord.get(w) || byWord.set(w, new Set()).get(w)).add(j); }
  const go = label => l => { const c = l.split("\t"), num = parseInt(c[0], 10), hit = byNum.get(num); let row = null; const mk = () => row || (row = { num: c[0], streets: c[1].split("|"), town: c[2], n: c[4] ? c[4].split("|") : [], type: c[5], place: c[6], ll: [+c[7], +c[8]], id: c[9], src: label });
    if (hit) for (const [j, a] of hit) { if (!c[1]) continue; const ks = c[1].split("|").map(L.streetKey), ex = ks.includes(a.key); if (ex || ks.some(k => L.streetLoose(k) === a.loose)) { const r = mk(); let t = inTown(X, j.T, r.ll);
      if (t === "unknown") { const ks2 = new Set(L.townNames(j.p.t).concat(a.town || []).map(L.townKey)); if (![c[2].split(",").pop(), ...c[3].split("|")].some(x => x && ks2.has(L.townKey(x)))) continue; } // no outline to go by: the row must at least name the town
      if (t) a.rows.push({ ...r, ex: ex && (!a.suf || c[0].toUpperCase().endsWith(a.suf)), town2: t }); else if (metres(r.ll, j.p.ll || r.ll) < 30000) a.other = r; } }
    if (c[4]) { const js = new Set(); for (const w of new Set(L.tokens(c[4].replace(/\|/g, " ")))) for (const j of byWord.get(w) || []) js.add(j); for (const j of js) for (const v of j.vars) { const lv = Math.max(...mk().n.map(n => L.nameLevel(v.n, n, {}, j.p.t))); if (lv >= 2) { j.named.push({ lv, part: v.part, o: { k: "address", id: label + " " + row.num + " " + row.streets[0], src: label + (label === "OpenStreetMap" ? " " + row.id : ""), n: row.n, t: {}, ll: row.ll.map(L.r5), grade: L.placeGrade(row.place), at: row.num + " " + row.streets[0] } }); break; } } } };
  const f1 = path.join(X.dir, "addresses.tsv"), f2 = path.join(X.dir, "osm-addresses.tsv");
  if (X.g.addr) { if (fs.existsSync(f1)) await L.eachLine(f1, go(X.g.addr.label)); else console.log(`(no ${X.g.addr.label} file here; using OpenStreetMap's own addresses only)`); }
  if (fs.existsSync(f2)) await L.eachLine(f2, go("OpenStreetMap"));
}

/* ---------- names ---------- */
const WILD = t => t.natural || t.place || t.waterway || t.landuse || t.boundary || /^(path|footway|track|bridleway|cycleway)$/.test(t.highway || "") || /^(nature_reserve|park|garden|dog_park|beach_resort)$/.test(t.leisure || "");
const STORE = t => t.shop || t.office || t.craft || t.healthcare || /^(restaurant|cafe|fast_food|bar|pub|dentist|doctors|clinic|pharmacy|veterinary|kindergarten|childcare)$/.test(t.amenity || "");
function findNamed(X, p, vars) {
  const out = [], out2 = p.s !== "in";
  for (const v of vars) {
    const all = [...new Set(L.tokens(v.n))], tw = new Set(L.tokens(p.t)), key = all.filter(w => !L.GENERIC.has(w) && !tw.has(w)), ids = new Set();
    const words = key.length ? key : all.slice().sort((a, b) => (X.byWord.get(a) || []).length - (X.byWord.get(b) || []).length).slice(0, 1);
    for (const w of words) for (const i of X.byWord.get(w) || []) ids.add(i);
    for (const i of ids) { const o = X.feats[i]; if (out.some(x => x.o === o)) continue; const lv = Math.max(...o.n.map(n => L.nameLevel(v.n, n, o.t, p.t))); if (lv < 2) continue;
      if (isOut(p) && STORE(o.t) && !o.t.leisure && !o.t.tourism && !o.t.landuse && lv < 4) continue;       // a trail is not the cafe named after it
      if (!out2 && lv < 4 && (o.k === "path" || o.k === "route" || o.k === "area" || WILD(o.t) && !o.t.building)) continue; // a museum is not the pond named after it
      out.push({ lv, part: v.part, o }); }
  }
  return out;
}
/* a trail is usually drawn in several pieces: treat same-named pieces near each other as one */
function joinPaths(list) {
  const rest = list.filter(x => x.o.k !== "path"), g = [];
  for (const x of list.filter(x => x.o.k === "path")) { const m = g.find(y => y.lv === x.lv && L.norm(y.o.n[0]) === L.norm(x.o.n[0]) && metres(y.o.ll, x.o.ll) < 4000); if (m) { m.o = { ...m.o, lines: m.o.lines.concat(x.o.lines), b: L.boxOf([[m.o.b[0], m.o.b[1]], [m.o.b[2], m.o.b[3]], [x.o.b[0], x.o.b[1]], [x.o.b[2], x.o.b[3]]]) }; } else g.push({ ...x }); }
  return joinParcels(rest).concat(g);
}
/* a preserve bought in several pieces is several outlines with one name in the state's layer: treat the ones near each other as one */
function joinParcels(list) {
  const out = [];
  for (const x of list) {
    const gap = y => Math.min(...x.o.rings.map(r => L.distRings(r[0], y.o.rings)), ...y.o.rings.map(r => L.distRings(r[0], x.o.rings)));
    const m = x.o.k === "area" && out.find(y => y.o.k === "area" && y.lv === x.lv && y.o.src === x.o.src && y.o.n.some(n => x.o.n.some(q => L.norm(n) === L.norm(q))) && gap(y) < 2000);
    if (!m) { out.push({ ...x }); continue; }
    const rings = m.o.rings.concat(x.o.rings), size = r => { const b = L.boxOf(r); return (b[2] - b[0]) * (b[3] - b[1]); }, big = rings.reduce((a, b) => size(b) > size(a) ? b : a);
    m.o = { ...m.o, rings, b: L.boxOf(rings.flat()), ll: L.centreOf([big]).map(L.r5) };
  }
  return out;
}

/* ---------- the best spot for one mapped place: door, car park or trailhead before the middle ---------- */
function spotFor(X, p, x, A, old, roads = []) {
  const o = x.o, outline = o.rings, span = o.b ? DIAG(o.b) : 0, near = ll => outline ? L.distRings(ll, outline) : o.lines ? L.nearestEdge(ll, o.lines).d : metres(ll, o.ll);
  if (o.k === "address") return { ll: o.ll, conf: o.grade >= 2 ? "high" : "medium", what: `${o.at}, listed there as ${o.n[0]}` };
  if (o.k === "parking") return { ll: o.ll, conf: "high", what: "car park named " + o.n[0] };
  if (o.k === "trailhead") return { ll: o.ll, conf: "high", what: "trailhead named " + o.n[0] };
  if (outline && (!isOut(p) || span < 150)) { const d = X.doors.box(o.b, 5).filter(e => L.nearestEdge(e.ll, outline).d < 4 || span < 400 && L.inRings(e.ll, outline)).sort((a, b) => b.m - a.m)[0]; if (d && !isOut(p)) return { ll: d.ll, conf: "high", what: d.m ? "main entrance" : "entrance", via: d.src }; }
  const wild = !outline && !o.lines && (o.t.natural || o.t.place), big = o.lines || span > 250 || wild;
  if (o.b && (isOut(p) || big) || wild) {
    const reach = o.lines ? 100 : 80, box = o.b || [o.ll[0], o.ll[1], o.ll[0], o.ll[1]];
    let c = X.ways.box(box, wild ? 1500 : reach).map(w => ({ w, d: near(w.ll), nm: w.n.length ? Math.max(...w.n.flatMap(n => [L.nameLevel(p.n, n, {}, p.t), ...o.n.map(m => L.nameLevel(m, n, {}, p.t))])) : 0 })).filter(c => (wild ? c.nm >= 2 : c.d <= reach) && inTown(X, x.T, c.w.ll));
    /* a lot named for something else is that place's own lot */
    c = c.filter(c => !(c.w.k === "parking" && c.w.n.length && !c.nm && c.d > 0));
    if (c.length) {
      const pick = c.filter(c => c.nm >= 2), pool = pick.length ? pick : c.some(c => c.w.k === "trailhead") ? c.filter(c => c.w.k === "trailhead" || c.w.k === "parking" && c.d === 0) : c.some(c => c.d === 0) ? c.filter(c => c.d === 0) : c;
      /* the listing says which road the lot is on: only the lots on the first such road that has one */
      let said = null; for (const r of roads.filter(r => !r.by)) { const on = c.filter(q => L.nearestEdge(q.w.ll, r.l).d <= NEAR); if (on.length) { said = r.n; pool.splice(0, pool.length, ...on); break; } }
      let goal = A && near(A.ll) <= 200 ? A.ll : null; const by = goal || old || o.ll; pool.sort((a, b) => metres(a.w.ll, by) - metres(b.w.ll, by));
      const best = pool[0], spread = Math.max(...pool.map(q => metres(q.w.ll, best.w.ll))), many = pool.length > 1 && spread > 300 && !goal;
      return { ll: best.w.ll, conf: many || best.d > 40 && !best.nm || o.lines && !best.nm && best.w.k === "parking" ? "medium" : "high", what: (best.w.k === "trailhead" ? "trailhead" : "car park") + (best.w.n.length ? " named " + best.w.n[0] : "") + (best.d > 0 ? `, ${Math.round(best.d)} m from the ${o.lines ? "trail" : "boundary"}` : " inside the place"), via: best.w.src,
        said, note: many ? `${pool.length} car parks or trailheads mapped; this one is nearest the old pin` : "", alt: many ? pool.slice(1, 4).map(q => q.w.ll) : undefined };
    }
    if (A && near(A.ll) <= 150) return { ll: A.ll, conf: A.grade >= 2 ? "high" : "medium", what: "its street address, " + A.at, via: A.src };
  }
  /* a preserve, beach or historic site with no car park mapped: its middle is close, but it is not the way in */
  if (!big && outline && isOut(p) && !o.t.building && span > 120 && !/^(play|skate|game|farm|market|rec)$/.test(p.ty || "")) return { ll: o.ll, conf: "medium", what: `centre of a site about ${Math.round(span)} m across; no car park or entrance mapped` };
  if (!big) return { ll: o.ll, conf: "high", what: outline ? "centre of a small site" : "mapped point" };
  if (span <= 400 && outline) return { ll: o.ll, conf: "medium", what: `centre of a site about ${Math.round(span)} m across; no car park or entrance mapped` };
  /* known outline, and a road the listing names runs along or into it: that is where the way in is, give or take */
  const on = old && byRoad(roads.filter(r => !r.by), old), beside = on && on.d <= 60 && near(old) <= 500;
  if (beside) return { keep: `the old pin is already on ${on.n}, which the listing names, beside the mapped ${o.lines ? "trail" : "area"}; no car park is mapped` };
  if ((outline || o.lines) && isOut(p)) for (const r of roads.filter(r => !r.by)) { let hit = null; for (const l of r.l) for (let i = 0; i + 1 < l.length; i++) { const n = Math.max(1, Math.ceil(metres(l[i], l[i + 1]) / 25)); for (let k = 0; k <= n; k++) { const q = [l[i][0] + (l[i + 1][0] - l[i][0]) * k / n, l[i][1] + (l[i + 1][1] - l[i][1]) * k / n], d = near(q); if (d <= 60) { const m = old ? metres(q, old) : d; if (!hit || m < hit.m) hit = { q, m }; } } }
    if (hit) return old && hit.m < 60 ? { keep: `the old pin is already where ${r.n} meets the mapped ${o.lines ? "trail" : "area"}` } : { ll: hit.q.map(L.r5), conf: "rough", said: r.n, what: `where ${r.n} meets the mapped ${o.lines ? "trail" : "area"}`, note: "no car park or trailhead is mapped, so it stays marked approximate" }; }
  /* known outline, no known way in: only worth moving when the old pin is outside it */
  const off = old ? near(old) : Infinity; if (off <= 100) return { keep: `the old pin is already on the mapped ${o.lines ? "trail" : "area"} and no car park or trailhead is mapped` };
  if (wild) return { keep: `only a map label (${o.n[0]}) is mapped, with no car park or trailhead` };
  const e = o.lines && old ? L.nearestEdge(old, o.lines).ll : o.ll; const far = byRoad(roads, e);
  if (far && far.d > 1500) return { ll: e.map(L.r5), conf: "low", what: o.lines ? "nearest point of the mapped trail" : "middle of the mapped area" };
  return { ll: e.map(L.r5), conf: "rough", what: o.lines ? "nearest point of the mapped trail" : "middle of the mapped area", note: "no car park, trailhead or entrance is mapped, so it stays marked approximate" };
}

function bestAddress(j) {
  const c = j.addr.flatMap(a => a.rows.map(r => ({ ll: r.ll.map(L.r5), grade: L.placeGrade(r.place), ex: r.ex, town: r.town2, src: r.src + (r.src === "OpenStreetMap" ? " " + r.id : ""), at: r.num + " " + r.streets[0], n: r.n, near: a.near, i: j.addr.indexOf(a) }))).filter(r => !r.near);
  if (!c.length) return null;
  c.sort((a, b) => a.i - b.i || b.ex - a.ex || (b.town === "yes") - (a.town === "yes") || (b.src[0] !== "O") - (a.src[0] !== "O") || b.grade - a.grade);
  const A = c[0], same = c.filter(r => r.i === A.i && r.ex === A.ex); A.spread = Math.max(...same.map(r => metres(r.ll, A.ll))); return A;
}

function decide(X, j) {
  const p = j.p, T = j.T, roads = roadsFor(X, p, T), old = p.ll || null, A = bestAddress(j), base = { site: X.key, n: p.n, t: p.t, old, pa: p.pa ? 1 : 0 };
  const miss = why => ({ ...base, conf: "miss", why, ok: false });
  let c = joinPaths(findNamed(X, p, j.vars).concat(j.named)), away = c.filter(x => x.lv >= 3 && !x.part && !touches(X, T, x.o)); c = c.filter(x => touches(X, T, x.o));
  const full = c.filter(x => !x.part), top = full.length ? full : c, lv = Math.max(0, ...top.map(x => x.lv)), best = top.filter(x => lv >= 3 ? x.lv >= 3 : x.lv === lv);
  /* one answer per mapped place, then keep those whose pin is in the right town */
  let r = best.map(x => { x.T = T; const s = spotFor(X, p, x, A, old, roads); return { ...s, x, town: s.ll ? inTown(X, T, s.ll) : "yes" }; }).filter(s => s.town);
  const rank = s => (s.keep ? 0 : ORDER[s.conf]) * 10 + s.x.lv + (s.x.o.k === "address" && isOut(p) ? -3 : 0) + (s.x.o.k === "place" ? 1 : 0); r.sort((a, b) => rank(b) - rank(a));
  let out = null, notes = [];
  if (r.length) {
    const inside = (a, b) => a.x.o.rings && b.x.o.ll && L.distRings(b.ll || b.x.o.ll, a.x.o.rings) < 150, spot = s => s.ll || s.x.o.ll, apart = r.filter(s => s !== r[0] && metres(spot(s), spot(r[0])) > 1000 && !inside(r[0], s) && !inside(s, r[0]));
    let s = r[0], twin = apart.length > 0;
    if (twin && A) { const hit = r.filter(q => metres(spot(q), A.ll) < 300 || q.x.o.rings && L.distRings(A.ll, q.x.o.rings) < 150); if (hit.length) { s = hit[0]; twin = false; } }
    if (twin && roads.length) { const on = r.filter(q => q.ll && (byRoad(roads, q.ll) || { d: 1e9 }).d <= NEAR), one = on.filter(q => metres(q.ll, on[0].ll) > 1000).length === 0; if (on.length && one) { s = on[0]; twin = false; notes.push(`${apart.length + 1} mapped places share this name; this one is on ${byRoad(roads, s.ll).n}, as the listing says`); } }
    if (s.keep) return miss(s.keep);
    const close = !twin && !s.x.o.lines && r.some(q => q !== s && q.x.lv >= s.x.lv && metres(spot(q), spot(s)) > 250 && !inside(s, q) && !inside(q, s));
    let conf = s.conf; if (s.note) notes.push(s.note);
    if (twin) { conf = "low"; notes.push(`${apart.length + 1} places with this name in ${p.t}, more than 1 km apart`); }
    if (close && !(A && metres(spot(s), A.ll) < 200)) { conf = worst(conf, "medium"); notes.push("another place with this name is a few streets away"); }
    if (s.x.lv === 2) { conf = worst(conf, "medium"); notes.push(`mapped as "${s.x.o.n[0]}"`); }
    if (s.x.part) { conf = worst(conf, /:/.test(p.n) ? "low" : "medium"); notes.push(`matched on part of the name: "${s.x.o.n[0]}"`); }
    if (A && !A.near) { const d = metres(s.ll, A.ll), agree = d < 300 || s.x.o.rings && L.distRings(A.ll, s.x.o.rings) < 150; if (agree) { if (!twin && !s.x.part && conf === "medium" && s.x.lv === 2) conf = "high"; notes.push("the street address agrees"); s.sure = conf === "high"; } else if (d > 1000) { conf = "low"; notes.push(`its address, ${A.at}, is ${(d / 1000).toFixed(1)} km away`); } }
    out = { new: s.ll, conf, what: s.what, src: s.x.o.src + (s.via && s.via !== s.x.o.src ? "; " + s.via : ""), as: s.x.o.n[0], town: s.town, sure: s.sure, alt: s.alt || (twin ? apart.slice(0, 3).map(spot) : undefined) };
  } else if (A) {
    let conf = "medium"; if (A.n.length && j.vars.some(v => A.n.some(n => L.nameLevel(v.n, n, {}, p.t) >= 2))) conf = "high"; if (!A.ex) { conf = "low"; notes.push("the street's direction or letter differs"); } if (A.spread > 300) { conf = "low"; notes.push("the address appears in two spots"); } if (A.grade < 2) notes.push("the address point is an estimate along the road or lot");
    notes.push(isOut(p) ? "from the street address only; check that it is the way in" : "from the street address only"); out = { new: A.ll, conf, what: "street address, " + A.at, src: A.src, town: A.town };
  } else {
    const o = away[0], b = j.addr.find(a => a.other); let why = !T ? `the town "${p.t}" was not found on the map` : "no match by name or address in " + (T.name || p.t);
    if (o) why += `; "${o.o.n[0]}" is mapped in ${townAt(X, o.o.ll)}, not here`; else if (b) why += `; ${b.num} ${b.street} exists in ${townAt(X, b.other.ll)}, not here`; return miss(why);
  }
  /* an old pin right on the road the listing names was put there on purpose: a match away from that road is no better */
  const was0 = old && isOut(p) && !out.sure ? byRoad(roads.filter(r => !r.by), old) : null, now0 = was0 && was0.d <= 60 ? byRoad(roads.filter(r => !r.by), out.new) : null;
  if (now0 && now0.d > NEAR) return miss(`the old pin is already on ${was0.n}, which the listing names; the mapped "${out.as || out.at || p.n}" is ${now0.d} m from it`);
  const B = byRoad(roads, out.new); if (B) { const was = old && L.nearestEdge(old, roads[B.i].l).d; out.road = { ...B, was: old ? Math.round(was) : null }; notes.push(B.d <= NEAR ? `${B.d} m from ${B.n}, which the listing names` : `the nearest road the listing names, ${B.n}, is ${B.d} m away${old ? ` (the old pin: ${Math.round(was)} m)` : ""}`); if (isOut(p) && B.d > 400 && out.conf === "high" && !out.sure) out.conf = "medium"; }
  if (out.town === "unknown") { out.conf = "low"; notes.push(`the town "${p.t}" was not found on the map`); }
  if (out.town === "close") { out.conf = worst(out.conf, "medium"); notes.push("just outside the town's own line, in " + townAt(X, out.new)); }
  const moved = old ? Math.round(metres(old, out.new)) : null; if (moved > 5000 && !out.sure) { out.conf = worst(out.conf, "medium"); notes.push("moves more than 5 km"); }
  delete out.town; delete out.sure; delete out.said; const good = out.conf === "high" && (moved == null || moved <= 2000);
  return { ...base, ...out, moved_m: moved, note: notes.join("; "), ok: good, clear: out.conf === "high" };
}

/* ---------- the second source (overture-match.js holds the rules): only for places with a building that nothing above could place ---------- */
async function second(key, rows, places, X) {
  const O = require("./overture-match.js"), at = rows.map((r, i) => i).filter(i => /^(miss|low|rough)$/.test(rows[i].conf) && O.hasBuilding(places[i])); if (!at.length) return rows;
  const got = await O.find(key, at.map(i => places[i]), X, module.exports); if (!got) { console.log("(no Overture Maps file here; overture.js downloads it)"); return rows; }
  at.forEach((i, k) => { const g = got[k], r = rows[i]; if (!g) return; const say = `Overture Maps: "${g.as}", ${g.at}, at ${g.ll.join(", ")} (${g.note})`;
    if (g.grade === "good") rows[i] = { site: r.site, n: r.n, t: r.t, old: r.old, pa: r.pa, new: g.ll, conf: "medium", what: "name and street address, " + g.at, src: g.src, as: g.as, second: "good", moved_m: r.old ? Math.round(metres(r.old, g.ll)) : null, note: g.note + (r.new ? `; first pass (${r.conf}): ${r.new.join(", ")} ${r.what}, ${Math.round(metres(r.new, g.ll))} m from this` : ""), ok: false, clear: true };
    else { r.second = g.grade; r.hint = g.ll; r[r.conf === "miss" ? "why" : "note"] = [r.conf === "miss" ? r.why : r.note, say].filter(Boolean).join("; "); } }); return rows;
}

/* ---------- the run ---------- */
async function lookup(key, places, X) {
  X = X || await load(key);
  const jobs = places.map(p => ({ p, T: townOf(X, p), vars: L.nameVariants(p.n), named: [], addr: L.addressesIn(p.address || p.pk).map(a => ({ ...a, near: /(across( the street)? from|next to|near|behind|opposite|beside|past|before|(north|south|east|west) of)\s*$/i.test(String(p.address || p.pk).slice(Math.max(0, a.at - 24), a.at)) })) }));
  await readAddresses(X, jobs); return jobs.map(j => decide(X, j));
}
/* spots checked by hand always win, except the ones placed only roughly: a sure match from the files beats those */
const ROUGH = h => /approx|rough/i.test([h.what, h.note, h.src].join(" "));
function manual(key, rows, places, list) {
  const f = path.join(L.ROOT, "research", "pins", "manual.json"); if (!list && !fs.existsSync(f)) return rows; const m = (list || JSON.parse(fs.readFileSync(f, "utf8"))).filter(x => x.site === key && x.ll);
  return rows.map((r, i) => { const h = m.find(x => x.n === places[i].n && (!x.t || x.t === places[i].t)); if (!h) return r;
    if (ROUGH(h)) return r.conf === "high" || r.conf === "medium" ? { ...r, note: [r.note, "placed roughly by hand earlier"].filter(Boolean).join("; ") } : { site: key, n: r.n, t: r.t, old: r.old, pa: r.pa, conf: "miss", why: "placed roughly by hand earlier, and the files have nothing surer" + (r.why ? ": " + r.why : ""), ok: false }; const mv = r.old ? Math.round(metres(r.old, h.ll)) : null; return { site: key, n: r.n, t: r.t, old: r.old, pa: r.pa, new: h.ll, conf: "high", what: h.what || "checked by hand", src: "manual.json: " + (h.src || ""), moved_m: mv, note: "checked by hand earlier", ok: true, clear: true }; });
}
const km = m => m == null ? "" : m >= 1000 ? (m / 1000).toFixed(1) + " km" : m + " m", at = ll => ll ? `[${ll.map(x => x.toFixed(5)).join(", ")}](https://www.openstreetmap.org/?mlat=${ll[0]}&mlon=${ll[1]}#map=17/${ll[0]}/${ll[1]})` : "";
function report(name, rows) {
  const e = s => String(s || "").replace(/\|/g, "/"), n = c => rows.filter(r => r.conf === c).length; let o = `# ${name}: pins from the local map files\n\n${rows.length} places checked: ${n("high")} high, ${n("medium")} medium, ${n("rough")} rough, ${n("low")} low, ${n("miss")} not found. Rows with ok = true in the .json are the ones apply.js will use.\n`;
  for (const [c, h] of [["medium", "Medium: look at each"], ["low", "Low: do not use without checking"], ["high", "High: spot-check some, and every move over 2 km"], ["rough", "Rough: outline known, way in unknown"]]) { const l = rows.filter(r => r.conf === c).sort((a, b) => (b.moved_m || 0) - (a.moved_m || 0)); if (l.length) o += `\n## ${h} (${l.length})\n\n| Place | Town | Old pin | New pin | Moves | Found as | Source | Note |\n|---|---|---|---|---|---|---|---|\n` + l.map(r => `| ${e(r.n)} | ${e(r.t)} | ${at(r.old)} | ${at(r.new)} | ${km(r.moved_m)} | ${e(r.what)} | ${e(r.src)} | ${e(r.note)}${r.alt ? " Others: " + r.alt.map(at).join(" ") : ""} |`).join("\n") + "\n"; }
  const m = rows.filter(r => r.conf === "miss"); if (m.length) o += `\n## Not found: old pin and its note stay (${m.length})\n\n| Place | Town | Old pin | Why |\n|---|---|---|---|\n` + m.map(r => `| ${e(r.n)} | ${e(r.t)} | ${at(r.old)} | ${e(r.why)} |`).join("\n") + "\n"; return o;
}
async function main() {
  const a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i < 0 ? null : a[i + 1]; }, key = a[0], g = REGIONS[key]; if (!g) { console.log("Say which region first: " + Object.keys(REGIONS).join(", ")); process.exit(1); }
  if (a.includes("--find")) { const p = { n: opt("--find"), t: opt("--town") || "", address: opt("--address") || "", ty: opt("--type") || "", s: opt("--s") || "both" }; const X = await load(key), [r] = await second(key, await lookup(key, [p], X), [p], X); console.log(JSON.stringify(r, null, 1)); return; }
  let P, name = key; if (opt("--file")) { P = JSON.parse(fs.readFileSync(opt("--file"), "utf8")); name = key + "-" + path.basename(opt("--file"), ".json"); }
  else { if (g.dir == null) throw new Error(`${g.name} has no site folder yet; use --find or --file.`); P = L.loadJs(path.join(L.ROOT, g.dir, "places.js"), "PLACES"); if (!a.includes("--all")) P = P.filter(p => p.pa); const out = P.filter(p => p.st && p.st !== g.st); if (out.length) console.log(`${out.length} skipped, in another state's files: ${out.map(p => p.n + " (" + p.st + ")").join(", ")}`); P = P.filter(p => !p.st || p.st === g.st); }
  const t0 = Date.now(), X = await load(key), rows = manual(key, await second(key, await lookup(key, P, X), P, X), P), dir = opt("--out") || path.join(L.ROOT, "research", "pins", "local"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name + ".json"), "[\n" + rows.map(r => " " + JSON.stringify(r)).join(",\n") + "\n]\n"); fs.writeFileSync(path.join(dir, name + ".md"), report(g.name, rows));
  const n = c => rows.filter(r => r.conf === c).length; console.log(`${g.name}: ${rows.length} places in ${((Date.now() - t0) / 1000).toFixed(1)} s. ${n("high")} high, ${n("medium")} medium, ${n("rough")} rough, ${n("low")} low, ${n("miss")} not found.\nReview ${path.join(dir, name + ".md")}`);
}
if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
module.exports = { load, lookup, second, townOf, inTown, report, manual };
