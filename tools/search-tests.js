/* Search tests: real searches on each site with the results that must come out on top, so search can't quietly get worse.
   Run by tools/check.js (it tests the built pages), or on its own:
     node tools/search-tests.js                      run every test
     node tools/search-tests.js --show me "skate park" [town]   print the top results (me, ab, nj or nh) to write a new test
   Each test: [search, from town, names that must all be in the top n results, n (default 3), extra]
   extra: {none:1} nothing matches · {sounds:1} answered by sound-alikes · {not:/re/} no name in the top 10 matches re ·
          {first:1} the names come first, in this order · {all:1} every result is one of the names */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), { hidden } = require("./build-lib");
const REG = { me: { dir: ".", towns: "ME_TOWNS", home: "Wiscasset" }, ab: { dir: "reddeer", towns: "AB_TOWNS", home: "Red Deer" }, nj: { dir: "nnj", towns: "NJ_TOWNS", home: "Kinnelon" }, nh: { dir: "nh", towns: "NH_TOWNS", home: "Concord" }, vt: { dir: "vt", towns: "VT_TOWNS", home: "Montpelier" } };

/* the search block and drive estimate from a built page, and that region's places and towns */
function load(k) {
  const R = REG[k], page = fs.readFileSync(path.join(ROOT, R.dir, "index.html"), "utf8").replace(/\r\n/g, "\n");
  const a = page.indexOf("const SRCH=(()=>{"), b = page.indexOf("\nfunction passes(", a);
  if (a < 0 || b < 0) throw new Error(R.dir + "/index.html: search block (const SRCH) not found");
  const SRCH = new Function("REGION", page.slice(a, b) + "\nreturn SRCH")(k);
  const dm = page.match(/const driveMin=(mi=>[^;]+);/);
  const driveMin = new Function("return " + dm[1])();
  const { P, TOP, BOATS } = new Function(fs.readFileSync(path.join(ROOT, R.dir, "places-list.js") /* what the page has when it searches */, "utf8") + ";return{P:PLACES,TOP,BOATS:typeof BOATS==='undefined'?{}:BOATS}")();
  const T = new Function(fs.readFileSync(path.join(ROOT, R.dir, "towns.js"), "utf8") + ";return " + R.towns)();
  const L = P.filter(p => !p.same && !p.gone).map(p => Object.assign({}, p, { fl: p.f ? p.f.split(" ") : [] }));
  const E = new Function(fs.readFileSync(path.join(ROOT, R.dir, "events.js"), "utf8").replace("window.EVENTS", "var EVENTS") + ";return EVENTS")()
    .map(e => Object.assign({}, e, { p: L.find(p => p.n === e.at) || null })).filter(e => e.p);
  return { SRCH, driveMin, BOATS, L, TOP, T, E, home: R.home };
}
const RAD = Math.PI / 180;
const miles = (a, b) => { const d = Math.sin((b[0] - a[0]) * RAD / 2) ** 2 + Math.cos(a[0] * RAD) * Math.cos(b[0] * RAD) * Math.sin((b[1] - a[1]) * RAD / 2) ** 2; return 3958.8 * 2 * Math.asin(Math.sqrt(d)); };
function from(D, town) {
  const t = D.T.find(x => x[0] === town); if (!t) throw new Error("no town " + town);
  const at = p => D.driveMin(miles([t[2], t[3]], p.ll));
  D.L.forEach(p => p.min = at(p));
  /* places only a boat reaches, as setMins does on the page: to the nearest dock, across, and 15 minutes to board */
  D.L.forEach(p => { if (D.BOATS[p.bo] && p.bo !== town) p.min = 15 + Math.min(...D.BOATS[p.bo].map(([n, w]) => w + at(n ? D.L.find(q => q.n === n) : p))); });
}
/* the same order the page uses for a search: rank, then drive time (every place open), then the variety mix (mixKinds in index.html) */
/* want: names on the Want to go list, me: signed in (as the page's sugCtx) */
function search(D, q, town, want = new Set(), me = false) {
  from(D, town || D.home);
  const r = D.SRCH.places(q, D.L, D.TOP), cx = p => ({ want: want.has(p.n), me });
  let rows = [...r].map(([p, v]) => ({ p, v, s: D.SRCH.searchRank(v, p.min, 0, D.SRCH.bonus(p, cx(p)), false, cx(p)) }));
  rows.sort((a, b) => b.s - a.s || a.p.n.localeCompare(b.p.n));
  rows = D.SRCH.mix(rows, { kind: r => r.p.ty, score: r => r.s, tier: r => me && want.has(r.p.n) ? 1 : 0, gap: 1025, skip: D.SRCH.asked(q, D.L, D.TOP) });
  rows.sounds = r.sounds; return rows;
}
/* browsing as the page's Suggested sort does it: score, then the variety mix (no trips, every place open) */
function browse(D, town, c = {}) {
  from(D, town);
  const rows = D.L.map(p => ({ p, score: D.SRCH.score(p.min, D.SRCH.pen(p, "open", c), D.SRCH.bonus(p, c), false) })).sort((a, b) => b.score - a.score);
  return D.SRCH.mix(rows, { kind: r => r.p.ty, score: r => r.score, tier: () => 0, gap: 25, skip: new Set() });
}
/* the most of one kind in any 6 places in a row, at the top, the first 6 */
function worstRun(rows, skip = new Set()) {
  let w = 0, at = "";
  for (let i = 0; i + 6 <= Math.min(rows.length, 6); i++) { const c = {}; rows.slice(i, i + 6).forEach(r => { c[r.p.ty] = (c[r.p.ty] || 0) + 1; }); for (const k in c) if (!skip.has(k) && c[k] > w) { w = c[k]; at = k; } }
  return { w, at };
}
/* searches that don't ask for one kind of place, so their top results must be mixed */
const MIXED = ["free", "indoor", "history", "kids", "rainy day", "outdoor", "animals"];

const CASES = require("./search-cases.js");
/* A winter day (SRCH.seasonal): places closed for the season come after every good open match, and a place searched for by name stays on top.
   by "m" alone (months open), as the page does before it looks at hours. [search, a closed place that must still be first] */
const inMonth = (p, mon) => { if (!p.m || p.m === "all") return true; const [a, b] = String(p.m).split("-").map(Number); return isNaN(b) ? mon === a : a <= b ? mon >= a && mon <= b : mon >= a || mon <= b; };
const COLDQ = ["swimming", "mini golf", "beach", "splash pad", "farm", "garden", "boat", "camping", "museum", "ice cream", "zoo"];
const COLDNAME = { me: [["Funtown", "Funtown Splashtown USA"], ["Boothbay Railway Village", "Boothbay Railway Village"], ["Coastal Maine Botanical Gardens", "Coastal Maine Botanical Gardens"], ["the maine wildlife park", "Maine Wildlife Park"], ["palace playland", "Palace Playland"]],
  ab: [["Calaway Park", "Calaway Park"], ["discovery wildlife park", "Discovery Wildlife Park"]], nj: [["land of make believe", "The Land of Make Believe"], ["Space Farms", "Space Farms Zoo & Museum"]], nh: [["Charmingfare Farm", "Charmingfare Farm"]], vt: [] };
const NOTNAME = ["swimming", "mini golf", "water park", "pumpkin", "strawberry", "corn maze", "zoo", "beach", "ice cream", "petting zoo"];
function winter(D, q, mon) {
  const base = search(D, q), nm = D.SRCH.named(q, D.L), off = r => !inMonth(r.p, mon);
  const g = D.SRCH.seasonal(base, { v: r => r.v * (D.SRCH.org(r.p) ? 2 : 1), off, sched: r => r.p.fl.includes("sched"), icy: r => D.SRCH.icy(q, r.p, mon), keep: r => nm.has(r.p) });
  return { base, g, rows: g ? [0, 1, 4, 2, 3].flatMap(i => g[i]) : base };
}
function cold(k, D, out) {
  let bad = 0, n = 0; const chk = (ok, msg) => { n++; if (!ok) { bad++; out.push(`  ${k} winter: ${msg}`); } };
  for (const q of COLDQ) { const { base, g, rows } = winter(D, q, 1); chk(rows.length === base.length && new Set(rows).size === rows.length, `"${q}" lost or repeated a place`);
    if (!g) continue;
    chk(!g[0].concat(g[1], g[3]).some(r => !inMonth(r.p, 1)), `"${q}": a place closed for the season isn't with the closed ones`);
    chk(g[2].every(r => !inMonth(r.p, 1)), `"${q}": an open place is listed as closed`);
    chk(!g[3].some(r => r.v >= 2), `"${q}": a good open match comes after the closed ones`);
    chk(!base.some(r => inMonth(r.p, 1)) || g[0].length + g[1].length > 0, `"${q}": open places match, but a closed one leads`); }
  { const { g } = winter(D, "swimming", 1), s = winter(D, "swimming", 7); chk(g && !g[0].concat(g[1]).some(r => r.p.s === "out"), '"swimming" in January leads with a lake or beach'); chk(g && g[0].length + g[1].length > 2, '"swimming" in January finds no pools'); chk(!s.g || !s.g[4].length, '"swimming" in July holds back a beach'); }
  for (const [q, want] of COLDNAME[k]) { const got = winter(D, q, 1).rows[0]; chk(got && got.p.n === want, `"${q}" should still lead with ${want}, got ${got && got.p.n}`); }
  for (const q of NOTNAME) chk(!D.SRCH.named(q, D.L).size, `"${q}" is read as a place's name: ${[...D.SRCH.named(q, D.L)].map(p => p.n).join("; ")}`);
  /* back up again once the season opens: nothing closed, nothing moved */
  { const { base, g } = winter(D, "mini golf", 7); chk(!g || !g[2].some(r => inMonth(r.p, 7)), '"mini golf" in July holds back an open place'); }
  return { bad, n };
}
/* searches for the Want to go tests: the two farthest matches get starred and must then lead */
const WANTQ = { me: ["playground", "library", "beach"], ab: ["playground", "library"], nj: ["playground", "library"] };

/* card labels (SRCH.hoursLabel) and tip order (SRCH.tipSort): the same on every page */
const fmt = h => { let H = Math.floor(h), M = Math.round((h - H) * 60); return (H % 12 || 12) + (M ? ":" + String(M).padStart(2, "0") : "") + (H >= 12 ? "pm" : "am"); };
const LABELS = [ // [opens, closes, window start, window end, extra, kind, label]
  [10, 16, 12, 17, {}, "open", "Closes at 4pm"], [14, 20, 12, 17, {}, "open", "Opens at 2pm"], [9, 17, 12, 17, {}, "open", "Open 9am–5pm"],
  [13, 15, 12, 17, {}, "open", "Open 1pm–3pm"], [10, 16, 15.5, 18.5, {}, "open", "Closes at 4pm"], [16.5, 20, 12, 17, {}, "closed", "Opens at 4:30pm"],
  [18, 21, 12, 17, {}, "closed", "Opens at 6pm"], [9, 11, 12, 17, {}, "closed", "Closed then · open 9am–11am"], [6, 16.1, 12, 17, { dawn: 1, dusk: 1 }, "open", "Open until dusk"],
  [6, 19, 12, 17, { dawn: 1, dusk: 1 }, "open", "Open dawn–dusk"], [10, 16, 9, 12, {}, "open", "Opens at 10am"], [9, 12, 9, 17, {}, "open", "Closes at 12pm"]];
const SEASON = [ // [place, month, SRCH.season]
  [{ m: "8-11", cr: [["Apples", "9-10"]] }, 9, 2], [{ m: "8-11", cr: [["Apples", "9-10"]] }, 8, 1], [{ m: "8-11", cr: [["Apples", "9-10"]] }, 12, 0],
  [{ m: "6-9" }, 7, 1], [{ m: "6-9" }, 10, 0], [{ m: "4-11" }, 7, 0], [{ m: "all" }, 7, 0], [{ m: "11-3" }, 1, 1], [{ m: "11-3" }, 6, 0],
  [{ m: "all", cr: [["Pumpkins", "10"]] }, 10, 2], [{ m: "6-9" }, 0, 0]];
const TIPQ = [[[0, 3, 1, 2, 0, 5], [5, 1, 3, 0, 2, 4]], [[1, 0, 1], [0, 1, 2]], [[2, 2, 4], [2, 0, 1]]]; // yes votes per tip → expected order (indexes)
function units(k, D, out) {
  let bad = 0, n = 0;
  for (const [o, c, s, e, h, kind, label] of LABELS) { n++; const r = D.SRCH.hoursLabel(o, c, s, e, h, fmt);
    if (r.k !== kind || r.label !== label) { bad++; out.push(`  ${k} label ${o}–${c} for ${s}–${e}: got ${r.k} "${r.label}", want ${kind} "${label}"`); } }
  for (const [ys, want] of TIPQ) { n++; const got = D.SRCH.tipSort(ys.map((y, i) => ({ i, y })), x => x.y).map(x => x.i);
    if (got.join() !== want.join()) { bad++; out.push(`  ${k} tip order for votes ${ys}: got ${got}, want ${want}`); } }
  /* seasonal boost: SRCH.season (2 crop ready, 1 short-season place in season, 0 neither) and the bonus it adds */
  for (const [p, mon, want] of SEASON) { n++; const got = D.SRCH.season(p, mon);
    if (got !== want) { bad++; out.push(`  ${k} season ${JSON.stringify(p)} in month ${mon}: got ${got}, want ${want}`); } }
  { const b = c => D.SRCH.bonus({}, c), pyo = { m: "6-10", cr: [["Strawberries", "6-7"], ["Apples", "9-10"]] };
    const chk = (ok, msg) => { n++; if (!ok) { bad++; out.push(`  ${k} seasonal boost: ${msg}`); } };
    chk(b({ ev: true }) - b({}) === 4, "a dated event in the next two weeks isn't +4");
    chk(D.SRCH.bonus(pyo, { mon: 7 }) - D.SRCH.bonus(pyo, { mon: 12 }) === 6, "a ready crop isn't +6");
    chk(D.SRCH.bonus({ m: "6-9" }, { mon: 7 }) - D.SRCH.bonus({ m: "6-9" }, { mon: 12 }) === 4, "a short-season place in season isn't +4");
    chk(D.SRCH.bonus({ m: "all" }, { mon: 7 }) === D.SRCH.bonus({ m: "all" }, {}), "a year-round place gets a season boost");
    chk(D.SRCH.ripe(pyo, 9).join() === "Apples" && !D.SRCH.ripe(pyo, 12).length, "ripe crops wrong"); }
  for (const [q, want] of CASES.events[k] || []) { n++; const names = [...D.SRCH.events(q, D.E, D.TOP).keys()].map(e => e.n);
    const miss = want.filter(w => !names.includes(w)); if (want.length ? miss.length : names.length) { bad++; out.push(`  ${k} events "${q}": ${want.length ? "missing " + miss.join("; ") : "expected none"} (got ${names.slice(0, 4).join("; ") || "nothing"})`); } }
  return { bad, n };
}

function run(only) {
  let bad = 0, n = 0; const out = [];
  for (const k of Object.keys(REG)) {
    if (only && k !== only) continue;
    const D = load(k);
    if (hidden(k) && D.L.length < 200) continue; /* still being filled: not enough places yet for these tests to mean anything */
    { const w = cold(k, D, out); bad += w.bad; n += w.n; if (!CASES[k]) continue; }
    { const u = units(k, D, out); bad += u.bad; n += u.n; }
    for (const [q, town, want, top = 3, x = {}] of CASES[k]) {
      if (!want.length && !x.none && !x.free && !x.indoor && !x.flag && !x.not) throw new Error(k + ' "' + q + '": a test needs names or a check');
      n++; const rows = search(D, q, town), names = rows.map(r => r.p.n), head = names.slice(0, top), errs = [];
      if (x.none) { if (rows.length) errs.push("expected no results"); }
      else {
        for (const w of want) if (!head.includes(w)) errs.push(`"${w}" not in top ${top}` + (names.includes(w) ? ` (at ${names.indexOf(w) + 1})` : " (no match)"));
        if (x.first && want.some((w, i) => names[i] !== w)) errs.push("not first, in order");
        if (x.all && names.some(m => !want.includes(m))) errs.push("extra results: " + names.filter(m => !want.includes(m)).slice(0, 3).join("; "));
      }
      const top10 = rows.slice(0, 10).map(r => r.p);
      if (x.free && top10.some(p => !(p.kc === 0 && p.ac === 0))) errs.push("not free: " + top10.filter(p => !(p.kc === 0 && p.ac === 0)).map(p => p.n).join("; "));
      if (x.indoor && top10.some(p => p.s !== "in" && p.s !== "both")) errs.push("not indoors: " + top10.filter(p => p.s !== "in" && p.s !== "both").map(p => p.n).join("; "));
      if (x.flag && top10.some(p => !p.fl.includes(x.flag))) errs.push("no " + x.flag + ": " + top10.filter(p => !p.fl.includes(x.flag)).map(p => p.n).join("; "));
      if (x.not) { const hit = names.slice(0, 10).filter(m => x.not.test(m)); if (hit.length) errs.push("should not be in top 10: " + hit.join("; ")); }
      if (!!x.sounds !== !!rows.sounds && !x.none) errs.push(x.sounds ? "expected sound-alike results" : "fell back to sound-alikes");
      if (errs.length) { bad++; out.push(`  ${k} "${q}"${town ? " from " + town : ""}: ${errs.join(", ")}\n      got: ${head.join("; ")}`); }
    }
    /* variety: browsing and searches that don't ask for a kind never put more than 2 of one kind in any 6 in a row */
    for (const town of [D.home]) {
      n++; const v = worstRun(browse(D, town));
      if (v.w > 2) { bad++; out.push(`  ${k} browsing from ${town}: ${v.w} of one kind (${v.at}) within 6 in a row`); }
      const close = browse(D, town).slice(0, 20), plain = (from(D, town), D.L.map(p => ({ p, min: p.min })).sort((a, b) => a.min - b.min));
      n++; if (close.some((r, i) => r.p.min > plain[i].min + 30)) { bad++; out.push(`  ${k} browsing from ${town}: the mix pushes a place more than 30 minutes behind the closest`); }
    }
    for (const q of MIXED) {
      const rows = search(D, q), skip = D.SRCH.asked(q, D.L, D.TOP);
      if (rows.length < 8) continue; n++; const v = worstRun(rows, skip);
      if (v.w > 2) { bad++; out.push(`  ${k} "${q}": ${v.w} of one kind (${v.at}) within 6 in a row`); }
    }
    /* a search that asks for a kind may be all that kind (not held to 2 in 6) */
    n++; { const rows = search(D, "library"), hits = rows.slice(0, 6).filter(r => r.p.ty === "library").length;
      if (hits < 5) { bad++; out.push(`  ${k} "library": only ${hits} libraries in the top 6`); } }
    /* rain: a very wet day never changes an outdoor place's score, and lifts an indoor one by at most 4 minutes' worth */
    n++; { from(D, D.home); const sc = (p, c) => D.SRCH.score(p.min, D.SRCH.pen(p, "open", c), D.SRCH.bonus(p, c), false);
      const out1 = D.L.filter(p => p.s === "out" && sc(p, { wet: 90, warm: 40 }) !== sc(p, { wet: 10, warm: 40 }) && sc(p, { wet: 90, warm: 40 }) !== sc(p, {}));
      const in1 = D.L.filter(p => p.s === "in" && sc(p, { wet: 90, warm: 40 }) - sc(p, { wet: 10, warm: 40 }) > 4);
      if (out1.length) { bad++; out.push(`  ${k}: rain changes the score of outdoor places: ${out1.slice(0, 3).map(p => p.n).join("; ")}`); }
      if (in1.length) { bad++; out.push(`  ${k}: rain lifts indoor places by more than 4: ${in1.slice(0, 3).map(p => p.n).join("; ")}`); } }
    /* browsing: drive time leads, so no place sits ahead of one that is more than 10 minutes closer */
    for (const town of [D.home]) {
      for (const c of [{}, { mon: 7 }, { mon: 10 }]) {
      from(D, town); n++;
      const rows = D.L.map(p => ({ p, s: D.SRCH.score(p.min, D.SRCH.pen(p, "open", c), D.SRCH.bonus(p, c), false) })).sort((a, b) => b.s - a.s).slice(0, 60);
      const off = rows.filter((r, i) => rows.slice(i + 1).some(o => o.p.min < r.p.min - 10));
      if (off.length) { bad++; out.push(`  ${k} browsing from ${town}${c.mon ? " in month " + c.mon : ""}: ${off.map(r => r.p.n + " (" + r.p.min + " min)").slice(0, 3).join("; ")} ahead of places over 10 min closer`); }
      }
      /* pick-your-own data: cr only on pyo places, each crop's months a valid range inside the months open (m) */
      for (const p of D.L.filter(p => p.cr)) { n++; const errs = [];
        if (!p.fl.includes("pyo")) errs.push("cr without the pyo flag");
        for (const [crop, mo] of p.cr) { if (!/^(1[0-2]|[1-9])(-(1[0-2]|[1-9]))?$/.test(mo)) errs.push(crop + " months " + mo);
          else for (let m = 1; m <= 12; m++) if (D.SRCH.season({ cr: [[crop, mo]] }, m) === 2 && p.m !== "all" && D.SRCH.season({ m: p.m, cr: [["x", p.m]] }, m) !== 2) { errs.push(crop + " in month " + m + " but open " + p.m); break; } }
        if (errs.length) { bad++; out.push(`  ${k} ${p.n}: ${errs.join(", ")}`); } }
      /* pick-your-own farms rise when a crop is ready, and only then */
      const pyo = D.L.filter(p => p.fl.includes("pyo") && p.cr && p.cr.length);
      for (const p of pyo) { n++; const sc = mon => D.SRCH.score(p.min, 0, D.SRCH.bonus(p, { mon }), false), on = +p.cr[0][1].split("-")[0];
        const off = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].find(m => D.SRCH.season(p, m) === 0);
        if (off && !(D.SRCH.bonus(p, { mon: on }) > D.SRCH.bonus(p, { mon: off }) && sc(on) >= sc(off))) { bad++; out.push(`  ${k} ${p.n}: not lifted in month ${on}`); } }
    }
    /* Want to go, signed in. Search: starred matches come first (closest starred first), and nothing that doesn't match
       is added. Signed out, a star moves a place only by the small bonus. */
    for (const q of WANTQ[k] || []) {
      const plain = search(D, q).map(r => r.p.n), far = plain.slice(-2).reverse(), want = new Set(far);
      n++; const got = search(D, q, 0, want, true).map(r => r.p.n), errs = [];
      if (!far.every(m => got.slice(0, 2).includes(m))) errs.push("starred matches not first: " + got.slice(0, 3).join("; "));
      if (got.length !== plain.length) errs.push("star changed what matches");
      /* Signed out, each star on its own (two at once also shift the variety mix around each other). On the scores: a star adds
         at most the small bonus (10 minutes) to its own place and nothing to any other. On the list: it never passes a place of the
         same rank that was ahead of it and is more than 10 minutes closer. */
      n++; const was = search(D, q), s0 = new Map(was.map(r => [r.p.n, r.s])), at0 = new Map(was.map((r, i) => [r.p.n, i]));
      for (const m of far) { const res2 = search(D, q, 0, new Set([m]), false), i = res2.findIndex(r => r.p.n === m);
        if (res2.some(r => { const up = r.s - s0.get(r.p.n); return r.p.n === m ? up < -1e-6 || up > 10 + 1e-6 : Math.abs(up) > 1e-6; })) errs.push("signed out, a star is worth more than the small bonus: " + m);
        if (res2.slice(i + 1).some(r => r.v === res2[i].v && r.p.min < res2[i].p.min - 10 && at0.get(r.p.n) < at0.get(m))) errs.push("signed out, a star jumped the list: " + m); }
      if (errs.length) { bad++; out.push(`  ${k} want to go "${q}": ${errs.join(", ")}`); }
    }
    /* Want to go, browsing (Suggested): a starred place that fits the view (open, in range, not outdoors in the rain) is lifted
       by up to WANT_UP minutes; one that doesn't fit, or a star while signed out, changes nothing beyond the small bonus.
       Trips are not part of the score, so other people's trips can't pin a place to the top. */
    { from(D, D.home); const near = D.L.filter(p => p.min > 25 && p.min < 50 && p.s === "out")[0], farP = D.L.filter(p => p.min > 100)[0];
      const rk = (p, k, c) => D.SRCH.browseRank(p, k, c, false), base = p => rk(p, "open", {});
      const lift = (p, k, c) => rk(p, k, Object.assign({ want: true, me: true, max: 60 }, c)) - base(p);
      const chk = (ok, msg) => { n++; if (!ok) { bad++; out.push(`  ${k} want to go browsing: ${msg}`); } };
      chk(near && lift(near, "open", {}) >= 15, "a starred place in range and open isn't lifted (" + (near && near.n) + ")");
      chk(near && lift(near, "closed", {}) - (rk(near, "closed", {}) - base(near)) <= 6, "a starred place that's closed is lifted");
      chk(near && lift(near, "open", { wet: 90, warm: 50 }) <= 6, "a starred outdoor place is lifted on a wet day");
      chk(farP && lift(farP, "open", {}) <= 6, "a starred place out of range is lifted (" + (farP && farP.n) + ")");
      chk(near && rk(near, "open", { want: true }) - base(near) <= 6, "signed out, a star lifts more than the small bonus");
      chk(near && rk(near, "open", { trip: true }) - base(near) <= 6, "a planned trip lifts a place more than the small bonus");
      /* still drive-led: a starred place never passes one more than WANT_UP + 10 minutes closer */
      const c = { want: true, me: true, max: 60 }, rows = D.L.map(p => ({ p, s: rk(p, "open", p === near ? c : {}) })).sort((a, b) => b.s - a.s);
      const at = rows.findIndex(r => r.p === near);
      chk(near && !rows.slice(at + 1).some(r => r.p.min < near.min - 30), "a starred place passes one over 30 minutes closer"); }
  }
  return { bad, n, out };
}

if (require.main === module) {
  const a = process.argv.slice(2);
  if (a[0] === "--show") {
    const D = load(a[1]); const rows = search(D, a[2], a[3]);
    console.log(`${rows.length} results${rows.sounds ? " (sound-alikes)" : ""}`);
    rows.slice(0, +(process.env.N || 10)).forEach((r, i) => console.log(`${i + 1}. ${r.p.n}  [rank ${r.v}, ${r.p.min} min]`));
  } else { const r = run(a[0]); console.log(r.out.join("\n") + `\n${r.n - r.bad} of ${r.n} search tests pass`); process.exit(r.bad ? 1 : 0); }
}
module.exports = { run, load, search };
