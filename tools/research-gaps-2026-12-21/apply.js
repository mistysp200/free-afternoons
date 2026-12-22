/* Put the researched cost, parking and hours on the listings. Matches by name and town, never by position.
   Usage: node tools/research-gaps-2026-12-21/apply.js reddeer --dry     say what would happen, change nothing
          node tools/research-gaps-2026-12-21/apply.js reddeer           do it
          node tools/research-gaps-2026-12-21/apply.js reddeer --root /some/copy    work on another copy of the site
          node tools/research-gaps-2026-12-21/apply.js . --file me-confirm.json     the confirmed listings: takes the "verify" flag off
   First argument: "." (Maine), nh, nnj or reddeer. Reads <region>.json beside this file.
   Each answer remembers what the card said when it was researched. If the card says anything else now, that answer is left out
   and listed as "changed since", so nobody's newer work is overwritten. Running it twice is safe. Then run node tools/check.js. */
const fs = require("fs"), path = require("path");
const a = process.argv.slice(2), dry = a.includes("--dry"), ri = a.indexOf("--root"), ROOT = ri < 0 ? path.join(__dirname, "../..") : path.resolve(a[ri + 1]);
const dir = a[0], KEY = { ".": "me", nh: "nh", nnj: "nj", reddeer: "ab" }[dir];
if (!KEY) { console.error("say which site: . nh nnj reddeer"); process.exit(1); }
const ORDER = ["n", "t", "st", "ll", "pa", "ty", "tp", "cs", "kc", "ac", "ct", "hs", "h", "cx", "m", "hy", "s", "f", "cr", "pk", "ed", "tip", "dy", "hu", "ag", "vt", "ts", "surf", "hsp", "sp", "gp", "xc", "xt", "res", "cm", "dl", "dg", "web", "src", "checked"];
const file = path.join(ROOT, dir, "places.js"), text = fs.readFileSync(file, "utf8"), load = s => new Function("window", s + ";return PLACES")({});
const fi = a.indexOf("--file"), data = JSON.parse(fs.readFileSync(path.join(__dirname, fi < 0 ? KEY + ".json" : path.basename(a[fi + 1])), "utf8")), before = load(text), eol = text.includes("\r\n") ? "\r\n" : "\n", lines = text.split(eol);
const same = (x, y) => JSON.stringify(x ?? null) === JSON.stringify(y ?? null);
/* a listing's line as [key, raw text] pairs, reading strings and brackets properly */
function split(l) {
  const out = []; let i = 1;
  while (l[i] !== "}") {
    const c = l.indexOf(":", i), k = l.slice(i, c).replace(/^"|"$/g, ""); let j = c + 1, d = 0;
    for (;; j++) { const ch = l[j]; if (ch === undefined) throw "unreadable line: " + l.slice(0, 80);
      if (ch === '"') { for (j++; l[j] !== '"'; j++) if (l[j] === "\\") j++; }
      else if (ch === "[" || ch === "{") d++; else if ((ch === "]" || ch === "}") && d) d--; else if (!d && (ch === "," || ch === "}")) break; }
    out.push([k, l.slice(c + 1, j)]); i = l[j] === "," ? j + 1 : j;
  }
  return { kv: out, tail: l.slice(i + 1) };
}
function put(kv, k, v) {
  const at = kv.findIndex(x => x[0] === k);
  if (v == null) { if (at >= 0) kv.splice(at, 1); return; }
  if (at >= 0) { kv[at][1] = JSON.stringify(v); return; }
  const later = new Set(ORDER.slice(ORDER.indexOf(k) + 1)); let p = kv.findIndex(x => later.has(x[0])); kv.splice(p < 0 ? kv.length : p, 0, [k, JSON.stringify(v)]);
}
const rep = { applied: 0, already: 0, changed: [], gone: [], twice: [] }, want = new Map();
for (const r of data) {
  const hit = before.map((p, i) => i).filter(i => before[i].n === r.n && before[i].t === r.t && !before[i].same && !before[i].gone);
  if (!hit.length) { rep.gone.push(r.n + " (" + r.t + ")"); continue; } if (hit.length > 1) { rep.twice.push(r.n + " (" + r.t + ")"); continue; }
  const p = before[hit[0]], q = want.get(hit[0]) || { ...p }; let any = false;
  for (const [part, u] of Object.entries(r.set)) { // cost, parking, hours: each goes in whole or not at all
    const ks = Object.keys(u.new), done = ks.every(k => k === "f+" ? (p.f || "").split(" ").includes(u.new[k]) : same(p[k], u.new[k]));
    if (done) { rep.already++; continue; }
    const moved = Object.keys(u.old).filter(k => !same(p[k], u.old[k]));
    if (moved.length) { rep.changed.push(`${r.n} (${r.t}) ${part}: now ${JSON.stringify(moved.map(k => p[k]))}, researched as ${JSON.stringify(ks.map(k => u.new[k]))}`); continue; }
    for (const k of ks) { if (k === "f+") { const f = (q.f || "").split(" ").filter(Boolean); if (!f.includes(u.new[k])) f.push(u.new[k]); q.f = f.join(" "); } else if (u.new[k] == null) delete q[k]; else q[k] = u.new[k]; }
    for (const s of u.src || []) { const N = x => x.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""); if (!(q.src || []).some(x => N(x) === N(s))) q.src = [...(q.src || []), s]; }
    rep.applied++; any = true;
  }
  if (r.confirm && (p.f || "").split(" ").includes("verify")) { rep.confirmed = (rep.confirmed || 0) + 1; const f = (q.f || "").split(" ").filter(x => x && x !== "verify").join(" "); if (f) q.f = f; else delete q.f; any = true; }
  if (any) want.set(hit[0], q);
}
const starts = []; lines.forEach((l, i) => { if (/^\{(n|same|gone):/.test(l)) starts.push(i); });
if (starts.length !== before.length) throw `${starts.length} listing lines but ${before.length} listings: stop`;
for (const [i, q] of want) {
  const L = split(lines[starts[i]]), p = before[i];
  for (const k of new Set([...Object.keys(p), ...Object.keys(q)])) if (!same(p[k], q[k])) put(L.kv, k, q[k]);
  lines[starts[i]] = "{" + L.kv.map(([k, v]) => k + ":" + v).join(",") + "}" + L.tail;
}
const out = lines.join(eol), after = load(out), norm = o => JSON.stringify(Object.keys(o).filter(k => o[k] != null).sort().map(k => [k, o[k]]));
if (after.length !== before.length) throw "listing count changed: stop";
after.forEach((p, i) => { if (norm(p) !== norm(want.get(i) || before[i])) throw "unexpected change on " + p.n + ": stop, nothing written"; });
if (!dry) fs.writeFileSync(file, out);
console.log(`${dir}: ${rep.applied} answers ${dry ? "would go" : "went"} on ${want.size} listings; ${rep.already} already there${rep.confirmed ? `; ${rep.confirmed} confirmed (verify flag off)` : ""}`);
for (const [k, say] of [["changed", "changed since the research, left alone"], ["gone", "not found (renamed, merged or removed)"], ["twice", "two listings share this name and town"]]) if (rep[k].length) console.log(`\n${say}: ${rep[k].length}\n  ` + rep[k].join("\n  "));
