/* Looks places up in the second source, Overture Maps (overture.js downloads it). lookup.js calls this by itself, and only
   for places that OpenStreetMap and the official address files could not place. On its own:
     node tools/local-pins/overture-match.js nh --file new.json     places with "address" (or an address in pk)
     node tools/local-pins/overture-match.js nh --test              against exact pins already live (nothing is changed)

   The rules (owner, Dec 31, 2026):
     good     name, street number, street and town all match, AND the point sits by a mapped road of that name
     street   the street address only (a neighbor in the building): look at it first, and mark it approximate if used
     off      name and address match but the point is not on that street, or two matches disagree: look at it, usually leave out
     name     the name alone: never a pin, only a lead to an address
   Only for places with a building: never a trail, preserve, beach or big park. */
"use strict";
const fs = require("fs"), path = require("path"), L = require("./lib.js"), { metres } = L;
const ON = 200; // metres from the named road
const NOBUILDING = /^(trail|hike|preserve|park|beach|water|swimhole|play|dog|garden|camp|view|island|paddle|sled)$/;
const hasBuilding = p => p.s === "in" || p.s === "both" && !NOBUILDING.test(p.ty || "") || p.building === 1;
/* "301 River Rd, Unit 4" / "#5, 4703 - 50 Ave" / "7B School St" */
function split(s) {
  s = String(s || "").replace(/^#?\s*\w{1,4}\s*,\s+(?=\d)/, "").replace(/^(\d{1,4})\s*-\s*(\d{2,6}\s+(?!\d*(?:st|nd|rd|th)?\s*(?:Ave|St)\b)[A-Za-z])/, "$2").replace(/\b(\d{3,6})\s*[-–]\s*(\d{1,3}(?:st|nd|rd|th)?\s+(?:Ave|Avenue|St|Street)\b)/i, "$1 $2");
  const m = /^(\d{1,6})(?:-\d+)?([A-Za-z])?\s+(.+)$/.exec(s.trim()); if (!m) return null;
  return { num: +m[1], street: m[3].split(/,|#|\b(?:unit|suite|ste|apt|bldg|building|floor|fl|rm|room|po box|p\.o)\b/i)[0].trim() };
}
const file = key => path.join(L.dataDir(), key, "overture.tsv");
/* route numbers are written many ways: "NH Route 123", "State Route 111", "NH-108", "Rte 16" */
const sk = s => { const k = L.streetKey(s), m = /\b(?:route|rte|rt|highway|hwy|nh|me|nj|us|ab)\s*(\d+[a-z]?)\b/.exec(L.norm(s)); return m ? "route " + m[1] : L.streetLoose(k); };
/* the listing's own addresses; "110-175 Carleton Drive" and "#4, 12 Main St" are a unit and then the number */
function addrOf(p) { const l = L.addressesIn(p.address || p.pk).map(a => ({ num: a.num, k: sk(a.street), street: a.street, town: a.town })), one = p.address && split(p.address); if (one && !l.some(a => a.num === one.num)) l.push({ num: one.num, k: sk(one.street), street: one.street, town: "" }); return l; }
async function find(key, places, X, near) {
  const f = file(key); if (!fs.existsSync(f)) return null;
  const jobs = places.map(p => ({ p, T: near.townOf(X, p), vars: L.nameVariants(p.n), addr: addrOf(p), rows: [] })), byNum = new Map(), byWord = new Map();
  for (const j of jobs) { j.towns = new Set([...L.townNames(j.p.t), ...j.addr.map(a => a.town).filter(Boolean)].map(L.townKey)); for (const a of j.addr) (byNum.get(a.num) || byNum.set(a.num, new Set()).get(a.num)).add(j);
    for (const v of j.vars) for (const w of L.tokens(v.n)) if (!L.GENERIC.has(w)) (byWord.get(w) || byWord.set(w, new Set()).get(w)).add(j); }
  let release = "";
  await L.eachLine(f, l => {
    if (l[0] === "#") { release = l.slice(10).trim(); return; } const c = l.split("\t"), A = split(c[1]), hit = new Set();
    if (A) for (const j of byNum.get(A.num) || []) hit.add(j); for (const w of new Set(L.tokens(c[0]))) for (const j of byWord.get(w) || []) hit.add(j); if (!hit.size) return;
    const ll = [+c[5], +c[6]], k = A && sk(A.street);
    for (const j of hit) { const a = A && j.addr.find(a => a.num === A.num && a.k === k), lv = Math.max(0, ...j.vars.map(v => L.nameLevel(v.n, c[0], {}, j.p.t))); if (!a && lv < 3) continue;
      const inT = near.inTown(X, j.T, ll), says = j.towns.has(L.townKey(c[2])); if (!says && inT !== "yes") continue; if (says && !inT && metres(ll, j.p.ll || j.T && (j.T.spot || j.T.main[0] || {}).ll || ll) > 25000) continue;
      j.rows.push({ n: c[0], ad: c[1], town: c[2], ll, a, lv, conf: +c[7], ds: c[10], id: c[11] }); }
  });
  return jobs.map(j => {
    const roadM = r => { const w = X.roads.get(L.streetLoose(L.streetKey(r.a.street))) || [...X.roads].filter(([k]) => sk(k) === r.a.k).flatMap(x => x[1]); const l = w.filter(q => metres(r.ll, [(q.b[0] + q.b[2]) / 2, (q.b[1] + q.b[3]) / 2]) < 20000).map(q => q.l); return l.length ? Math.round(L.nearestEdge(r.ll, l).d) : null; };
    const both = j.rows.filter(r => r.a && r.lv >= 2), st = j.rows.filter(r => r.a && r.lv < 2), nm = j.rows.filter(r => !r.a), from = (g, r, note) => ({ grade: g, ll: r.ll, as: r.n, at: r.ad + ", " + r.town, road: r.road, conf: r.conf, src: `Overture Maps ${release} (${r.ds}) ${r.id}`, note });
    for (const r of both.concat(st)) r.road = roadM(r);
    if (both.length) { both.sort((a, b) => (b.road !== null && b.road <= ON) - (a.road !== null && a.road <= ON) || b.lv - a.lv || b.conf - a.conf); const r = both[0], far = both.filter(q => q.road !== null && q.road <= ON && metres(q.ll, r.ll) > 300);
      const lone = st.filter(q => q.road !== null && q.road <= ON), off = lone.length > 1 && lone.every(q => metres(q.ll, r.ll) > 500);
      if (r.road === null) return from("off", r, "no road of that name is mapped nearby, so it can't be checked"); if (r.road > ON) return from("off", r, `${r.road} m from ${r.a.street}`); if (far.length) return from("off", r, "two matches are more than 300 m apart"); if (off) return from("off", r, `${lone.length} other businesses at this address are more than 500 m away`); return from("good", r, `${r.road} m from ${r.a.street}`); }
    if (st.length) { const ok = st.filter(r => r.road !== null && r.road <= ON); if (!ok.length) return from("off", st[0], "street address only, and not on that street"); const mid = ok.map(r => ({ r, d: ok.map(q => metres(q.ll, r.ll)).sort((a, b) => a - b)[ok.length >> 1] })).sort((a, b) => a.d - b.d)[0]; return from("street", mid.r, `street address only (${ok.length} there); ${mid.r.road} m from ${mid.r.a.street}` + (mid.d > 300 ? "; they disagree" : "")); }
    if (nm.length) { nm.sort((a, b) => b.lv - a.lv || b.conf - a.conf); return from("name", nm[0], "name only: a lead, not a pin"); }
    return null;
  });
}
async function main() {
  const a = process.argv.slice(2), key = a[0], near = require("./lookup.js"), g = require("./regions.js")[key], X = await near.load(key);
  if (a.includes("--test")) {
    const P = L.loadJs(path.join(L.ROOT, g.dir, "places.js"), "PLACES").filter(p => p.ll && !p.pa && !p.same && !p.gone && (!p.st || p.st === g.st) && L.addressesIn(p.pk).length), r = await find(key, P, X, near);
    const show = (h, f) => { const d = P.map((p, i) => r[i] && f(p, r[i]) ? { p, r: r[i], d: metres(p.ll, r[i].ll) } : null).filter(Boolean).sort((x, y) => x.d - y.d), pc = m => d.length ? Math.round(100 * d.filter(x => x.d <= m).length / d.length) + "%" : "-"; console.log(`${h}: ${d.length} | median ${d.length ? Math.round(d[d.length >> 1].d) : "-"} m | in 100 m ${pc(100)} | 250 m ${pc(250)} | 500 m ${pc(500)} | over 1 km ${d.filter(x => x.d > 1000).length}`); return d; };
    console.log(`${g.name}: ${P.length} exact pins with a street address`); const good = show("good, building", (p, x) => x.grade === "good" && hasBuilding(p)); show("good, no building", (p, x) => x.grade === "good" && !hasBuilding(p)); show("street, building", (p, x) => x.grade === "street" && hasBuilding(p)); show("off, building", (p, x) => x.grade === "off" && hasBuilding(p)); show("name only, building", (p, x) => x.grade === "name" && hasBuilding(p));
    for (const x of good.filter(x => x.d > 400).slice(-15)) console.log(`  ${Math.round(x.d)} m  ${x.p.n} | ${x.p.t} | ${x.p.ty} | live ${x.p.ll} | ${x.r.ll} ${x.r.as}, ${x.r.at} | ${x.r.note}`); return;
  }
  const f = a[a.indexOf("--file") + 1], P = JSON.parse(fs.readFileSync(f, "utf8")), r = await find(key, P, X, near); P.forEach((p, i) => console.log(`${i} [${r[i] ? r[i].grade : "-"}] ${p.n} | ${p.t} | ${p.address || ""} => ${r[i] ? `${r[i].ll} "${r[i].as}", ${r[i].at} (${r[i].note})` : "nothing"}`));
}
module.exports = { find, hasBuilding, split };
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
