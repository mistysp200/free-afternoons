/* "Explore nearby", "Make a day of it" and "Sketch the day" must measure from the place itself (check.js runs this).
     node tools/near-tests.js                    the checks
     node tools/near-tests.js --show nj "Six Flags"   what those three would say for matching places (every place open)
   1. The data: no neighbor closer in minutes than its straight-line distance allows (MPH as the crow flies, plus a little for
      rounding and for the pins' distance from the road), none past the reach, none that is gone, no row made from an old pin.
   2. The page: the real code from each built page is run for every place, and every "(about 12 min)" it prints is held to the same limit.
   3. The real mistakes that started this stay fixed (CASES). */
"use strict";
const fs = require("fs"), path = require("path"), N = require("./build-near.js"), ROOT = path.join(__dirname, "..");
const MPH = 70, KEY = { me: "me", nj: "nj", ab: "rd", rd: "rd", nh: "nh" };
/* fastest believable minutes for a distance; off = metres from the two pins to their roads */
const least = (mi, off) => Math.max(0, mi - (off || 0) / 1609) / MPH * 60 - 0.75;
const CASES = [
  ["nj", "Six Flags Great Adventure", "Giamarese Farm", 21],     // was "about 7 minutes" for 20 miles
];
function page(dir) {
  const html = fs.readFileSync(path.join(ROOT, dir, "index.html"), "utf8").replace(/\r\n/g, "\n"), js = html.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)[1];
  const cut = (a, b) => { const i = js.indexOf(a), j = js.indexOf(b, i); if (i < 0 || j < 0) throw new Error(`${dir}/index.html: can't find ${a}`); return js.slice(i, j); };
  const P = N.places(dir).map((p, i) => Object.assign({}, p, { id: "p" + i, fl: (p.f || "").split(" ") })).filter(p => !p.same && !p.gone);
  const SCH = new Set(["lesson", "arts", "volunteer", "group", "game", "market"]); P.forEach(p => { p.sched = p.h == null && (SCH.has(p.ty) || p.fl.includes("sched")); });
  /* the page's own functions, with everything else standing in: every place open all day, no visitor, no lunch */
  return new Function("PLACES", "R", `
    const esc=s=>String(s),TYPES={},HOME={unset:true},WX=null,F={s:9},status=()=>({k:"open"}),anyDay=()=>true,today=()=>new Date(2027,5,15),addDays=(d,k)=>new Date(+d+k*864e5),
      inSeason=()=>true,hoursOn=()=>({open:true,times:[9,20]}),foodNear=()=>[],foodMap=()=>"",eatUrl=()=>"",fdist=()=>"",fmtMin=m=>m+" min",fmtH=h=>h.toFixed(2),fmtDay=()=>"",ymd=()=>"",parseYmd=()=>null;
    ${cut("function miles(a,b)", "\n")}
    ${cut("const NEARF=new Map()", "/* ---------- Events: things someone")}
    ${cut("function dayOfHTML(p,row){", "/* \"Sketch the day\"")}
    ${cut("const foodSide=", "\n")}
    ${cut("const VISIT={", "function fillNear(p,el)")}
    for(const [i,r] of R){const k=Math.floor(i/${N.PER});if(!NEARF.has(k))NEARF.set(k,{});NEARF.get(k)[i]=r}
    return{PLACES,miles,side:foodSide,row:nearRow,near:nearHTML,day:dayOfHTML,sketch:sketchHTML}`)(P, N.rows(dir));
}
const said = h => [...h.matchAll(/data-place="(p\d+)">([^<]*)<\/button>[^<]*?\((?:about )?(a few|\d+) min(?: away)?\)/g)].map(m => [m[1], m[3] === "a few" ? 5 : +m[3], m[2]]);
function run() {
  const bad = [], warn = []; let pairs = 0, lines = 0; const off0 = [];
  for (const [k, dir] of Object.entries(N.DIRS)) {
    const P = N.places(dir), R = N.rows(dir), S = N.state()[dir] || {}, d = N.due(dir, P, R, S), at = (i, j) => (S[i] || [])[2] + (S[j] || [])[2] || 0;
    if (d.moved.length) bad.push(`${k}: ${d.moved.length} pins moved since their nearby minutes were made (${d.moved.slice(0, 5).map(i => P[i].n).join(", ")}): run node tools/build-near.js`);
    if (d.none.length) warn.push(`${k}: ${d.none.length} places have no nearby minutes yet, so their cards show none: run node tools/build-near.js`);
    for (const [i, r] of R) { if (!r || !N.live(P[i])) continue;
      for (let x = 0; x < r.length; x += 2) { const q = P[r[x]], m = r[x + 1]; if (!q || !N.live(q)) continue; pairs++; if (N.boat(dir, P[i]) || N.boat(dir, q) || N.isle(dir, P[i]) !== N.isle(dir, q)) bad.push(`${k}: ${P[i].n} to ${q.n} crosses water by boat`); const mi = N.miles(P[i].ll, q.ll);
        if (!(m >= 1 && m <= N.REACH) || m < least(mi, at(i, r[x]))) bad.push(`${k}: ${P[i].n} to ${q.n}: ${m} min for ${mi.toFixed(1)} miles in a straight line`); } }
    const G = page(dir), by = new Map(G.PLACES.map(p => [p.id, p]));
    for (const p of G.PLACES) { const row = G.row(p), i = +p.id.slice(1);
      if (row && row.off) off0.push(p);
      const out = [...said(G.day(p, row)), ...said(G.sketch(p, row))];
      if ((!row || row.off) && out.length) bad.push(`${k}: ${p.n} shows minutes without a road row`);
      for (const [id, m, n] of out) { lines++; const mi = G.miles(p.ll, by.get(id).ll); if (G.side(p.t) !== G.side(by.get(id).t)) bad.push(`${k}: ${p.n} suggests ${n}, over the Hudson or the harbor`); if (m < least(mi, at(i, +id.slice(1)))) bad.push(`${k}: the page says ${p.n} to ${n} is ${m} min, ${mi.toFixed(1)} miles in a straight line`); } }
    for (const [ck, a, b, min] of CASES) if (ck === k) { const p = G.PLACES.find(x => x.n === a), q = G.PLACES.find(x => x.n.startsWith(b)), m = p && q && (G.row(p) || new Map()).get(q.id);
      if (!p || !q) bad.push(`${k}: test case names a place that isn't there (${a} / ${b})`); else if (m != null && m < min) bad.push(`${k}: ${a} to ${b} says ${m} min`); }
  }
  if (lines < 3000) bad.push(`only ${lines} nearby times came out of the pages: has the wording changed? (said() in tools/near-tests.js)`);
  return { bad, warn, pairs, lines, off0 };
}
module.exports = { run, page, said, least };
if (require.main === module) {
  const a = process.argv.slice(2);
  if (a[0] === "--show") { const G = page(N.DIRS[KEY[a[1]]]), by = new Map(G.PLACES.map(p => [p.id, p])), t = h => h.replace(/<\/b><span>/g, ", ").replace(/<\/(button|li|p)>/g, "\n").replace(/<[^>]+>/g, "").trim();
    for (const p of G.PLACES.filter(p => p.n.toLowerCase().includes((a[2] || "").toLowerCase()))) { const r = G.row(p); console.log(`\n== ${p.n} (${p.t})${!r ? ": no row" : r.off ? ": off the road network" : ""}\nNEAR\n${t(G.near(p, r))}\n${t(G.day(p, r))}\n${t(G.sketch(p, r))}`); } }
  else { const r = run(); r.warn.forEach(x => console.log("! " + x)); if (r.bad.length) { console.error(`Nearby times: ${r.bad.length} problems\n  ` + r.bad.slice(0, 25).join("\n  ")); process.exit(1); }
    console.log(`Nearby times measured from the place itself (${r.pairs} neighbor times and ${r.lines} shown on the cards, none impossible for its distance)`); }
}
