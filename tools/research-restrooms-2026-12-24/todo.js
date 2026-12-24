// Maine places never checked for restrooms (same rule as tools/coverage-audit.js). node todo.js play,beach,farm [limit]
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, "..", "..");
const P = new Function("window", fs.readFileSync(path.join(ROOT, "places.js"), "utf8") + ";return PLACES")({});
const d = path.join(ROOT, "tools/research-restrooms-2026-12-15"), s = new Set();
for (const f of ["not-found.json", "no-restrooms.json", "review.json"]) for (const x of JSON.parse(fs.readFileSync(path.join(d, f)))) s.add(x.site + "|" + x.n);
const sk = fs.existsSync(path.join(__dirname, "couldnt.json")) ? require("./couldnt.json") : {};
const RO = new Set(["lesson", "volunteer", "group", "game"]);
const L = P.filter(p => !p.same && !p.gone && !(p.f || "").split(" ").includes("bath") && !/restroom|washroom|toilet|outhouse|porta-?pott|privy|bathroom/i.test([p.tip, p.pk, p.hs, p.ed, p.ct].concat(p.hu || []).join(" ")) && !(RO.has(p.ty) || p.xc) && !s.has("me|" + p.n) && !sk[p.n]);
module.exports = L;
if (require.main === module) console.log(JSON.stringify(L.filter(p => process.argv[2].split(",").includes(p.ty)).slice(0, +process.argv[3] || 1e4).map(p => p.n)));
