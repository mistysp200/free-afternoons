/* Search tests: real searches on each site with the results that must come out on top, so search can't quietly get worse.
   Run by tools/check.js (it tests the built pages), or on its own:
     node tools/search-tests.js                      run every test
     node tools/search-tests.js --show me "skate park" [town]   print the top results (me, ab or nj) to write a new test
   Each test: [search, from town, names that must all be in the top n results, n (default 3), extra]
   extra: {none:1} nothing matches · {sounds:1} answered by sound-alikes · {not:/re/} no name in the top 10 matches re ·
          {first:1} the names come first, in this order · {all:1} every result is one of the names */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const REG = { me: { dir: ".", towns: "ME_TOWNS", home: "Wiscasset" }, ab: { dir: "reddeer", towns: "AB_TOWNS", home: "Red Deer" }, nj: { dir: "nnj", towns: "NJ_TOWNS", home: "Kinnelon" } };

/* the search block and drive estimate from a built page, and that region's places and towns */
function load(k) {
  const R = REG[k], page = fs.readFileSync(path.join(ROOT, R.dir, "index.html"), "utf8").replace(/\r\n/g, "\n");
  const a = page.indexOf("const SRCH=(()=>{"), b = page.indexOf("\nfunction passes(", a);
  if (a < 0 || b < 0) throw new Error(R.dir + "/index.html: search block (const SRCH) not found");
  const SRCH = new Function(page.slice(a, b) + "\nreturn SRCH")();
  const dm = page.match(/const driveMin=(mi=>[^;]+);/);
  const driveMin = new Function("return " + dm[1])();
  const { P, TOP } = new Function(fs.readFileSync(path.join(ROOT, R.dir, "places.js"), "utf8") + ";return{P:PLACES,TOP}")();
  const T = new Function(fs.readFileSync(path.join(ROOT, R.dir, "towns.js"), "utf8") + ";return " + R.towns)();
  const L = P.filter(p => !p.same && !p.gone).map(p => Object.assign({}, p, { fl: p.f ? p.f.split(" ") : [] }));
  return { SRCH, driveMin, L, TOP, T, home: R.home };
}
const RAD = Math.PI / 180;
const miles = (a, b) => { const d = Math.sin((b[0] - a[0]) * RAD / 2) ** 2 + Math.cos(a[0] * RAD) * Math.cos(b[0] * RAD) * Math.sin((b[1] - a[1]) * RAD / 2) ** 2; return 3958.8 * 2 * Math.asin(Math.sqrt(d)); };
function from(D, town) {
  const t = D.T.find(x => x[0] === town); if (!t) throw new Error("no town " + town);
  D.L.forEach(p => p.min = D.driveMin(miles([t[2], t[3]], p.ll)));
}
/* the same order the page uses for a search: rank, then drive time (every place open) */
function search(D, q, town) {
  from(D, town || D.home);
  const r = D.SRCH.places(q, D.L, D.TOP), c = {};
  const rows = [...r].map(([p, v]) => ({ p, v, s: v * 1000 + D.SRCH.score(p.min, 0, D.SRCH.bonus(p, c), false) }));
  rows.sort((a, b) => b.s - a.s || a.p.n.localeCompare(b.p.n));
  rows.sounds = r.sounds; return rows;
}

const CASES = require("./search-cases.js");

function run(only) {
  let bad = 0, n = 0; const out = [];
  for (const k of Object.keys(CASES)) {
    if (only && k !== only) continue;
    const D = load(k);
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
    /* browsing: drive time leads, so no place sits ahead of one that is more than 10 minutes closer */
    for (const town of [D.home]) {
      from(D, town); n++; const c = {};
      const rows = D.L.map(p => ({ p, s: D.SRCH.score(p.min, D.SRCH.pen(p, "open", c), D.SRCH.bonus(p, c), false) })).sort((a, b) => b.s - a.s).slice(0, 60);
      const off = rows.filter((r, i) => rows.slice(i + 1).some(o => o.p.min < r.p.min - 10));
      if (off.length) { bad++; out.push(`  ${k} browsing from ${town}: ${off.map(r => r.p.n + " (" + r.p.min + " min)").slice(0, 3).join("; ")} ahead of places over 10 min closer`); }
    }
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
module.exports = { run };
