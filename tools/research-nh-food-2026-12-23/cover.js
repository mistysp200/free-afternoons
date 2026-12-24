// node tools/research-nh-food-2026-12-23/cover.js <pinned.json> : checks each pin against "near" and recounts New Hampshire's food coverage.
// "near" is a rough position (Census street match or town centre) for this check only: never publish it as a pin.
const fs = require("fs");
const mi = (a, b) => { const r = Math.PI / 180, dl = (b[0] - a[0]) * r, dg = (b[1] - a[1]) * r, x = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dg / 2) ** 2; return 7917.6 * Math.asin(Math.sqrt(x)); };
const open = (e, M) => { if (!M || !e.m || e.m === "all") return true; const [a, b] = e.m.split("-").map(Number); return a <= b ? M >= a && M <= b : M >= a || M <= b; };
const N = JSON.parse(fs.readFileSync(process.argv[2], "utf8")).filter(e => !e.drop);
const P = new Function(fs.readFileSync("nh/places.js", "utf8") + ";return PLACES")().filter(p => !p.same && !p.gone && Array.isArray(p.ll));
const F = {}; new Function("window", fs.readFileSync("nh/eats.js", "utf8"))(F);
const E = F.EATS.filter(e => e.ll && !N.some(n => n.n === e.n && n.t === e.t));
for (const e of N) { if (!e.ll) console.log("NO PIN  ", e.n, "|", e.t, "|", e.addr || "no address"); else { const d = mi(e.ll, e.near); if (d > (e.nearSrc === "census" ? 0.5 : 2)) console.log("LOOK " + d.toFixed(1) + " mi ", e.n, "|", e.t); } }
const none = (l, M, d) => P.filter(p => !l.some(e => open(e, M) && mi(p.ll, e.ll) <= d));
const all = E.concat(N.filter(e => e.ll));
for (const [name, M] of [["any month", 0], ["January", 1], ["July", 7]]) for (const d of [6, 8]) console.log(`${name}, no pick within ${d} mi: ${none(E, M, d).length} before, ${none(all, M, d).length} with these`);
console.log("Still past 6 miles: " + none(all, 0, 6).map(p => p.n).join("; "));
