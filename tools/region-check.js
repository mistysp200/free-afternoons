"use strict";
/* Would a parent say "how did you miss that?" Every region must have a place for each kind in region-check.json, and every
   big name on its list, or a written reason under "reasons". Usage: node tools/region-check.js [nh me nj ab vt] [--fail]
   check.js runs it with --fail for all four sites. A name waiting on something (a pin, a page) has the reason written under "reasons".
   A new region needs its list of big names before it launches. The full checklist of kinds: tools/place-types.md. */
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, "..");
const C = JSON.parse(fs.readFileSync(path.join(__dirname, "region-check.json"), "utf8")), DIR = { nh: "nh/", me: "", nj: "nnj/", ab: "reddeer/", vt: "vt/" };
const args = process.argv.slice(2), want = args.filter(a => a in DIR); let bad = 0;
for (const r of want.length ? want : Object.keys(DIR)) {
  const P = new Function(fs.readFileSync(path.join(ROOT, DIR[r] + "places.js"), "utf8") + ";return PLACES")()
    .filter(p => p.n && !p.same && !p.gone && !/^(library|lesson|group|thrift|market)$/.test(p.ty));
  const why = (C.reasons || {})[r] || {}, text = P.map(p => [p.n, p.ed || "", (p.wg || []).join(". ")].join(". "));
  const kinds = Object.entries(C.kinds).map(([k, re]) => [k, text.filter(t => new RegExp(re, "i").test(t)).length]).filter(([k, n]) => !n && !why[k]);
  const names = (C.names[r] || []).filter(n => !P.some(p => n.split("|").some(x => p.n.toLowerCase().includes(x.toLowerCase()))) && !why[n]);
  bad += kinds.length + names.length;
  console.log(`${r}: ${P.length} places. Kinds with none: ${kinds.map(k => k[0]).join(", ") || "none"}. Big names not listed: ${names.join(", ") || "none"}.${C.names[r] ? "" : " (no list of big names yet)"}`);
}
if (args.includes("--fail") && bad) process.exit(1);
