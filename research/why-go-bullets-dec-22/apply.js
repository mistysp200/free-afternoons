/* Puts the Why go bullets and the corrected write-ups into the four places.js files, in one go.
   wg is the list of bullets; wt is the local tip as the last bullet, only where it was reworded (with no wt the card uses tip).
   Run from the project folder:
     node research/why-go-bullets-dec-22/apply.js           dry run: says what would change, writes nothing
     node research/why-go-bullets-dec-22/apply.js --write   writes places.js for each site, and tools/why-go-checked.json
   A place is matched by name and town. It is only touched when its ed and tip are still exactly the text this was written from (or the
   corrected text, so running it twice is safe). Any place whose text has changed since is listed and left alone, and so is any place
   with no bullets yet.
   corrections.json: new ed and tip, matching bullets, and sometimes another field (hours, cost, dogs...). A field like that only goes on
   if the card still says what it said on December 22; if another job has filled it since, it is listed as LEFT ALONE.
   Three double listings get same:"the one to keep", so no place changes position.
   The script reloads what it wrote and stops, writing nothing for that site, if anything else on any line changed. */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const HERE = __dirname, ROOT = process.cwd(), WRITE = process.argv.includes("--write");
if (!fs.existsSync(path.join(ROOT, "places.js"))) throw new Error("run this from the project folder");
const SITES = [[".", "maine", "me"], ["nh", "new-hampshire", "nh"], ["nnj", "north-jersey", "nj"], ["reddeer", "alberta", "ab"]];
const load = s => new Function(s + ";return PLACES")();
const print = p => crypto.createHash("sha1").update([p.ed || "", p.tip || ""].join("|")).digest("hex").slice(0, 10);
/* a listing's line as [field, raw text] pairs; strings and nested lists are measured, never guessed */
function split(l) {
  const kv = []; let i = 1;
  while (l[i] !== "}") {
    const c = l.indexOf(":", i), k = l.slice(i, c).replace(/^"|"$/g, ""); let j = c + 1, d = 0;
    for (;; j++) {
      const ch = l[j]; if (ch === undefined) throw new Error("unreadable line: " + l.slice(0, 80));
      if (ch === '"') { for (j++; l[j] !== '"'; j++) if (l[j] === "\\") j++; }
      else if (ch === "[" || ch === "{") d++; else if ((ch === "]" || ch === "}") && d) d--; else if (!d && (ch === "," || ch === "}")) break;
    }
    kv.push([k, l.slice(c + 1, j)]); i = l[j] === "," ? j + 1 : j;
  }
  return { kv, tail: l.slice(i + 1) };
}
const ORDER = ["n", "t", "st", "ll", "pa", "ty", "tp", "cs", "kc", "ac", "ct", "hs", "h", "cx", "m", "hy", "s", "f", "cr", "pk", "ed", "tip", "dy", "hu", "ag", "vt", "ts", "surf", "hsp", "sp", "gp", "xc", "xt", "res", "cm", "dl", "dg", "web", "src", "checked"];
function put(kv, k, v) {
  const at = kv.findIndex(x => x[0] === k);
  if (v === undefined) { if (at >= 0) kv.splice(at, 1); return; }
  if (at >= 0) { kv[at][1] = JSON.stringify(v); return; }
  const later = new Set(ORDER.slice(ORDER.indexOf(k) + 1)), i = kv.findIndex(x => later.has(x[0]));
  kv.splice(i < 0 ? kv.length : i, 0, [k, JSON.stringify(v)]);
}
const eq = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const mergeXt = (old, add) => (old || []).filter(r => r[1] !== "wg" && r[1] !== "wt").concat(add);
const FIXES = JSON.parse(fs.readFileSync(path.join(HERE, "corrections.json"), "utf8"));
/* what a place should look like once its bullets, and its correction if it has one, are on */
function target(p, b, c, notes) {
  const q = { ...p }; delete q.wg; delete q.wt;
  if (!c) { q.wg = b.wg; if (b.wt) q.wt = b.wt; if (b.xt) q.xt = mergeXt(p.xt, b.xt); return q; }
  q.ed = c.ed; if (c.tip) q.tip = c.tip; else delete q.tip;
  q.wg = c.wg; if (c.wt) q.wt = c.wt;
  for (const f in c.set || {}) {
    if (eq(p[f], c.was[f]) || eq(p[f], c.set[f])) q[f] = c.set[f];
    else notes.push(`${p.n} (${p.t}) ${f}: the card now says ${JSON.stringify(p[f])}; the correction would have said ${JSON.stringify(c.set[f])}`);
  }
  /* lapsing notes: other fields keep theirs, and a note only stays if its text is really there */
  const text = f => Array.isArray(q[f]) ? q[f].join("\n") : q[f], rows = [];
  for (const r of (c.xt || []).concat((p.xt || []).filter(r => !["ed", "tip", "wg", "wt"].includes(r[1]))))
    if (typeof text(r[1]) === "string" && text(r[1]).includes(r[2]) && !rows.some(x => x[1] === r[1] && x[2] === r[2])) rows.push(r);
  if (rows.length) q.xt = rows; else delete q.xt;
  return q;
}
const checked = {}; let stop = false;
for (const [dir, file, reg] of SITES) {
  const at = path.join(ROOT, dir, "places.js"), src = fs.readFileSync(at, "utf8"), before = load(src), lines = src.split("\n");
  const B = JSON.parse(fs.readFileSync(path.join(HERE, "bullets-" + file + ".json"), "utf8")), by = new Map(B.map(b => [b.n + "|" + b.t, b]));
  const C = new Map(FIXES.filter(c => c.key.startsWith(reg + "|")).map(c => [c.n + "|" + c.t, c]));
  const want = new Map(), changed = [], none = [], notes = [], used = new Set(); let fixed = 0, twins = 0;
  before.forEach((p, i) => {
    const k = p.n + "|" + p.t, b = by.get(k), c = C.get(k);
    if (p.same && c && c.keep === p.same) { used.add(k); return; } /* a removal that is already done */
    if (!p.ed || p.same || p.gone) return;
    if (!b) { none.push(p.n + " (" + p.t + ")"); return; }
    if (used.has(k)) throw new Error("two places named " + k); used.add(k);
    if (c && c.verdict === "remove") {
      if (!before.some(x => x.n === c.keep && !x.same && !x.gone)) throw new Error("the listing to keep isn't there: " + c.keep);
      want.set(i, { same: c.keep, ...p }); twins++; return;
    }
    const is = (ed, tip) => p.ed === ed && (p.tip || "") === tip, rewrite = c && c.ed ? c : null;
    if (!is(b.was.ed, b.was.tip) && !(rewrite && is(rewrite.ed, rewrite.tip))) { changed.push({ p, b: rewrite || b, was: b.was }); return; }
    want.set(i, target(p, b, rewrite, notes)); if (rewrite) fixed++;
  });
  const starts = []; lines.forEach((l, i) => { if (/^\{(n|same|gone):/.test(l)) starts.push(i); });
  if (starts.length !== before.length) throw new Error(`${dir}: ${starts.length} listing lines but ${before.length} listings`);
  for (const [i, q] of want) {
    const p = before[i], L = split(lines[starts[i]]);
    if (q.same) L.kv.unshift(["same", JSON.stringify(q.same)]);
    else {
      for (const f of ["wg", "wt"]) put(L.kv, f, undefined);
      for (const f of new Set([...Object.keys(p), ...Object.keys(q)])) if (f !== "wg" && f !== "wt" && !eq(p[f], q[f])) put(L.kv, f, q[f]);
      const at = Math.max(L.kv.findIndex(x => x[0] === "tip"), -1), j = at >= 0 ? at : L.kv.findIndex(x => x[0] === "ed");
      L.kv.splice(j + 1, 0, ["wg", JSON.stringify(q.wg)], ...(q.wt ? [["wt", JSON.stringify(q.wt)]] : []));
    }
    lines[starts[i]] = "{" + L.kv.map(([k, v]) => k + ":" + v).join(",") + "}" + L.tail;
  }
  const out = lines.join("\n"), after = load(out);
  if (after.length !== before.length) throw new Error(dir + ": place count changed");
  const flat = o => JSON.stringify(Object.keys(o).filter(k => o[k] !== undefined).sort().map(x => [x, o[x]]));
  after.forEach((p, i) => { if (flat(want.get(i) || before[i]) !== flat(p)) throw new Error(dir + ": something else changed on " + p.n); });
  checked[reg] = Object.fromEntries(after.filter(p => p.wg).map(p => [p.n + "|" + p.t, print(p)]));
  if (WRITE) fs.writeFileSync(at, out);
  console.log(`${file}: ${want.size - twins} places ${WRITE ? "now have" : "would get"} bullets, ${fixed} of them with corrected text, ${twins} double listings folded in, ${changed.length} changed since, ${none.length} with no bullets yet, ${B.length - used.size} no longer listed`);
  notes.forEach(n => console.log("  LEFT ALONE " + n));
  changed.forEach(({ p, b, was }) => console.log(`  CHANGED ${p.n} (${p.t})\n    was: ${was.ed} | ${was.tip}\n    now: ${p.ed} | ${p.tip || ""}\n    bullets: ${b.wg.join(" / ")}${b.wt ? " / tip: " + b.wt : " / tip: as was"}`));
  none.forEach(n => console.log("  NO BULLETS " + n));
  B.filter(b => !used.has(b.n + "|" + b.t)).forEach(b => console.log("  GONE " + b.n + " (" + b.t + ")"));
}
if (WRITE) fs.writeFileSync(path.join(ROOT, "tools/why-go-checked.json"), JSON.stringify(checked, null, 1) + "\n");
