// Applies one batch of restroom answers to Maine places.js and records them in the Dec 15 files (which the coverage audit reads).
// Usage (repo root): node tools/research-restrooms-2026-12-24/apply.js batchN-answers.js
// The answers file exports { batch:[names], yes:{name:[url,"quote","sentence for pk"]}, no:{name:[url,"quote"]},
//   skip:{name:"why the page couldn't be read"}, fix:{name:{field:value}} }. Every other name in batch = no statement.
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, "..", ".."), OLD = path.join(ROOT, "tools/research-restrooms-2026-12-15"), A = require(path.resolve(__dirname, process.argv[2]));
const load = () => new Function("window", fs.readFileSync(path.join(ROOT, "places.js"), "utf8") + ";return PLACES")({});
const find = n => { const l = load().filter(p => p.n === n && !p.same && !p.gone); if (l.length !== 1) throw new Error(n + ": " + l.length + " matches"); return l[0]; };
for (const n of [...Object.keys(A.yes), ...Object.keys(A.no), ...Object.keys(A.skip)]) if (!A.batch.includes(n)) throw new Error("not in batch: " + n);
const sets = {}, set = (p, f, v) => (sets[f] = sets[f] || []).push({ n: p.n, t: p.t, v });
const add = (file, rows) => { const f = path.join(OLD, file), a = JSON.parse(fs.readFileSync(f, "utf8")); const have = new Set(a.map(x => x.site + "|" + x.n)); fs.writeFileSync(f, JSON.stringify(a.concat(rows.filter(r => !have.has("me|" + r.n))), null, 1)); };
const tag = [], no = [], none = [];
for (const n of A.batch) {
  const p = find(n), base = { site: "me", n, town: p.t, kind: p.ty, checked: "2026-12-24" }, fix = (A.fix || {})[n] || {};
  const src = (fix.src || p.src || []).slice(); let f = (p.f || "").split(" ").filter(Boolean);
  if (A.yes[n]) { const [url, quote, pk] = A.yes[n]; tag.push({ ...base, url, quote, add_pk: pk || undefined });
    if (!f.includes("bath")) set(p, "f", [...f, "bath"].join(" "));
    if (pk) set(p, "pk", ((fix.pk || p.pk || "").replace(/ We've checked but nowhere official lists this information\./, "") + " " + pk).trim());
    if (!src.includes(url)) fix.src = [...src, url];
  } else if (A.no[n]) { const [url, quote] = A.no[n]; no.push({ ...base, url, quote }); set(p, "hu", [...(p.hu || []), "No restrooms"]); if (!src.includes(url)) fix.src = [...src, url]; }
  else if (!A.skip[n]) none.push({ ...base, note: "Own pages read Dec 24, 2026: no statement either way." });
}
for (const [n, o] of Object.entries(A.fix || {})) for (const [k, v] of Object.entries(o)) { if (k === "pk" && A.yes[n]) continue; set(find(n), k, v); }
for (const n of Object.keys(A.yes).concat(Object.keys(A.no))) if (!(A.fix || {})[n]) { const p = find(n), url = (A.yes[n] || A.no[n])[0]; if (!(p.src || []).includes(url)) set(p, "src", [...(p.src || []), url]); }
for (const [field, rows] of Object.entries(sets)) { const t = path.join(require("os").tmpdir(), "rr-" + field + ".json"); fs.writeFileSync(t, JSON.stringify(rows)); console.log(execFileSync("node", ["tools/set-field.js", ".", field, t], { cwd: ROOT }).toString().trim()); }
add("tag.json", tag); add("no-restrooms.json", no); add("not-found.json", none);
const sk = path.join(__dirname, "couldnt.json"), old = fs.existsSync(sk) ? JSON.parse(fs.readFileSync(sk, "utf8")) : {};
fs.writeFileSync(sk, JSON.stringify(Object.assign(old, A.skip), null, 1));
console.log(`yes ${tag.length}, no ${no.length}, no statement ${none.length}, couldn't read ${Object.keys(A.skip).length}`);
