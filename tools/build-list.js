/* Splits each site's places.js into the two files the pages load, so the list is up sooner on a phone:
     places-list.js   what the list, search, filters, map, events and trips need; loaded with the page
     places-more.js   what only an open card shows (MORE below); fetched right after the list is up (loadMore in index.html)
   GENERATED: edit places.js, never these. check.js runs this before stamp-assets, and it stops the build unless the two files
   put back together equal places.js exactly. Search reads none of the MORE fields (search-tests.js runs on places-list.js).
   Before moving another field here, make sure the page reads it only in an open card (detHTML, dykHTML, RLNK).
   Run from the project folder:  node tools/build-list.js */
const fs = require("fs"), path = require("path"), zlib = require("zlib");
const ROOT = path.join(__dirname, ".."), MORE = ["dy", "src", "pk", "pkm", "res", "checked", "wg", "wt"];
const NOTE = "/* Free Afternoons: built from places.js by tools/build-list.js. Don't edit this file; edit places.js. */\n";
const obj = o => "{" + Object.entries(o).map(([k, v]) => (/^[a-z]\w*$/i.test(k) ? k : JSON.stringify(k)) + ":" + JSON.stringify(v)).join(",") + "}";
const kb = s => Math.round(zlib.gzipSync(s).length / 1024);
for (const dir of ["", "nnj", "nh", "reddeer", "vt"]) {
  const at = f => path.join(ROOT, dir, f), src = fs.readFileSync(at("places.js"), "utf8").replace(/\r\n?/g, "\n");
  const a = src.indexOf("\nconst PLACES=["), b = src.indexOf("\n];", a); if (a < 0 || b < 0) throw new Error(at("places.js") + ": can't find the PLACES list");
  const rest = src.slice(b + 3), consts = [...rest.matchAll(/^const ([A-Z]\w*)=/gm)].map(m => m[1]);
  const load = s => new Function(s + `;return{PLACES,${consts.join(",")}}`)(), P = load(src);
  const more = P.PLACES.map(p => { const m = {}; for (const k of MORE) if (k in p) m[k] = p[k]; return m; });
  const list = NOTE + "const PLACES=[\n" + P.PLACES.map(p => { const o = { ...p }; for (const k of MORE) delete o[k]; return obj(o); }).join(",\n") + "\n];" + rest;
  const extra = NOTE + "/* by position in places.js */\nwindow.PMORE=[\n" + more.map(m => Object.keys(m).length ? obj(m) : "0").join(",\n") + "\n];\n";
  /* proof: the two files together are places.js, and everything else in it is untouched */
  const L = load(list), w = {}; new Function("window", extra)(w);
  const sorted = o => JSON.stringify(Object.keys(o).sort().map(k => [k, o[k]]));
  if (L.PLACES.length !== P.PLACES.length || w.PMORE.length !== P.PLACES.length) throw new Error(dir + ": lost places in the split");
  P.PLACES.forEach((p, i) => { if (sorted(Object.assign({}, L.PLACES[i], w.PMORE[i] || {})) !== sorted(p)) throw new Error(`${dir}/places.js: ${p.n} doesn't survive the split`); });
  for (const c of consts) if (JSON.stringify(L[c]) !== JSON.stringify(P[c])) throw new Error(`${dir}/places.js: ${c} doesn't survive the split`);
  for (const [f, s] of [["places-list.js", list], ["places-more.js", extra]]) if (!fs.existsSync(at(f)) || fs.readFileSync(at(f), "utf8").replace(/\r\n?/g, "\n") !== s) fs.writeFileSync(at(f), s);
  console.log(`${dir || "maine"}: places.js ${kb(src)} KB zipped = list ${kb(list)} KB + card details ${kb(extra)} KB`);
}
