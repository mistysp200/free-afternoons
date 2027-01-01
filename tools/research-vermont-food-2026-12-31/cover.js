// node tools/research-vermont-food-2026-12-31/cover.js [--list] : how many Vermont places have food nearby, January and July apart.
// Reads vt/places.js and vt/eats.js as they stand. Blank months count as open all year, as on the site.
const fs = require("fs");
const P = new Function(fs.readFileSync("vt/places.js", "utf8") + ";return PLACES")().filter(p => !p.same && !p.gone && Array.isArray(p.ll));
const F = {}; new Function("window", fs.readFileSync("vt/eats.js", "utf8"))(F); const E = F.EATS.filter(e => e.ll);
const mi = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 7917.6 * Math.asin(Math.sqrt(x)); };
const one = (m, M) => { if (!m || m === "all") return true; const q = String(m).match(/^(\d+)-(\d+)$/); if (!q) return true; const a = +q[1], b = +q[2]; return a <= b ? M >= a && M <= b : M >= a || M <= b; };
const open = (e, M) => !M || (Array.isArray(e.m) ? e.m.some(m => one(m, M)) : one(e.m, M));
const blank = E.filter(e => !e.m); if (blank.length) console.log("No months given:", blank.map(e => e.n).join(", "));
for (const [name, M] of [["any month", 0], ["January", 1], ["July", 7]]) { const S = P.filter(p => open(p, M)), none = d => S.filter(p => !E.some(e => open(e, M) && mi(p.ll, e.ll) <= d)), far = none(8);
  console.log(`${name}: ${S.length} places open, ${E.filter(e => open(e, M)).length} food picks open; no pick within 6 mi ${none(6).length}, within 8 mi ${far.length}`);
  if (process.argv.includes("--list")) { console.log("  past 8 mi: " + far.map(p => `${p.n} (${p.t})`).join("; ")); console.log("  6 to 8 mi: " + none(6).filter(p => !far.includes(p)).map(p => `${p.n} (${p.t})`).join("; ")); } }
