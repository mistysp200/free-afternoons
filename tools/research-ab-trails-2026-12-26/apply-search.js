// node tools/research-ab-trails-2026-12-26/apply-search.js : one search fix in index.html, for all four sites. Safe to run twice.
// A loop or trail named after a campground ("Tunnel Campground Loop") is a walk, not a place to camp, so "camping" no longer counts its name.
// It can still turn up lower down. The four sites' pages are built from index.html by check.js.
const fs = require("fs"); let s = fs.readFileSync("index.html", "utf8");
const a = 'if(v[2].has("#rec"))v[0].add("#rec");v.nm=fold(a[0]);', b = 'if(x.ty==="trail"&&v[0].has("~"+CMP)&&/\\b(loop|trail)( \\(|$)/i.test(x.n)){v[0].delete("~"+CMP);v[2].add("~"+CMP)}';
const c = 'BWL=PH.get("bowling");';
if (s.includes(b)) console.log("already in");
else if (s.split(a).length !== 2 || s.split(c).length !== 2) { console.log("NOT FOUND in index.html: look by hand"); process.exitCode = 1; }
else { s = s.replace(c, () => c.replace(";", ',CMP=PH.get("camping");')).replace(a, () => b + a); fs.writeFileSync("index.html", s); console.log("changed index.html"); }
