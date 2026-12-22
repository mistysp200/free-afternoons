/* Puts the Why go bullets into the four places.js files: wg (the bullets) and wt (the local tip as the last bullet, only where it was reworded;
   with no wt the card uses tip as it is).
   Run from the project folder:
     node research/why-go-bullets-dec-22/apply.js           dry run: says what would change, writes nothing
     node research/why-go-bullets-dec-22/apply.js --write   writes places.js for each site, and tools/why-go-checked.json
   A place is matched by name and town. It only gets its bullets when its ed and tip are still exactly the text the bullets were
   written from; any place whose text has changed since is listed and left alone, and so is any place with no bullets yet.
   Nine places have dated text that lapses by itself (xt); their bullets get matching xt rows.
   Nothing else on any line changes: the script reloads what it wrote and stops if it did. Safe to run twice. */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const HERE = __dirname, ROOT = process.cwd(), WRITE = process.argv.includes("--write");
if (!fs.existsSync(path.join(ROOT, "places.js"))) throw new Error("run this from the project folder");
const SITES = [[".", "maine", "me"], ["nh", "new-hampshire", "nh"], ["nnj", "north-jersey", "nj"], ["reddeer", "alberta", "ab"]];
const load = s => new Function(s + ";return PLACES")();
const print = p => crypto.createHash("sha1").update([p.ed || "", p.tip || ""].join("|")).digest("hex").slice(0, 10);
/* where the value after ",field:" ends on a line; strings and nested lists are measured, never guessed */
function span(l, f) {
  /* step through the line, skipping strings, so ",tip:" inside a sentence never counts */
  let d = 0;
  for (let i = 0; i < l.length; i++) {
    const c = l[i];
    if (c === '"') { for (i++; l[i] !== '"'; i++) if (l[i] === "\\") i++; continue; }
    if (c === "{" || c === "[") d++; else if (c === "}" || c === "]") d--;
    else if (c === "," && d === 1 && l.startsWith("," + f + ":", i)) {
      let j = i + f.length + 2, e = 0;
      for (; j < l.length; j++) {
        const x = l[j];
        if (x === '"') { for (j++; l[j] !== '"'; j++) if (l[j] === "\\") j++; continue; }
        if (x === "{" || x === "[") e++; else if (x === "]" || x === "}") { if (!e) break; e--; } else if (x === "," && !e) break;
      }
      return [i, j];
    }
  }
  return null;
}
const mergeXt = (old, add) => (old || []).filter(r => r[1] !== "wg" && r[1] !== "wt").concat(add);
const checked = {}; let stop = false;
for (const [dir, file, reg] of SITES) {
  const at = path.join(ROOT, dir, "places.js"), src = fs.readFileSync(at, "utf8"), before = load(src), lines = src.split("\n");
  const B = JSON.parse(fs.readFileSync(path.join(HERE, "bullets-" + file + ".json"), "utf8")), by = new Map(B.map(b => [b.n + "|" + b.t, b]));
  const want = new Map(), changed = [], none = [], used = new Set();
  before.forEach((p, i) => {
    if (!p.ed || p.same || p.gone) return; const k = p.n + "|" + p.t, b = by.get(k);
    if (!b) { none.push(p.n + " (" + p.t + ")"); return; }
    used.add(k);
    if (p.ed !== b.was.ed || (p.tip || "") !== b.was.tip) { changed.push({ p, b }); return; }
    if (want.has(k)) throw new Error("two places named " + k); want.set(k, b);
  });
  let done = 0;
  for (const [k, b] of want) {
    const li = lines.findIndex(l => l.startsWith("{n:" + JSON.stringify(b.n) + ",") && l.includes(",t:" + JSON.stringify(b.t) + ","));
    if (li < 0) throw new Error("line not found: " + k);
    let l = lines[li];
    for (const f of ["wg", "wt"]) { const s = span(l, f); if (s) l = l.slice(0, s[0]) + l.slice(s[1]); }
    const s = span(l, "tip") || span(l, "ed"); if (!s) throw new Error("no ed or tip on the line: " + k);
    l = l.slice(0, s[1]) + ",wg:" + JSON.stringify(b.wg) + (b.wt ? ",wt:" + JSON.stringify(b.wt) : "") + l.slice(s[1]);
    if (b.xt) { /* dated bullets lapse with the text they came from */
      const x = span(l, "xt"), rows = mergeXt(before.find(p => p.ed && p.n === b.n && p.t === b.t).xt, b.xt);
      l = x ? l.slice(0, x[0]) + ",xt:" + JSON.stringify(rows) + l.slice(x[1]) : l.replace(/\}(,?)(\s*)$/, (_, c, e) => ",xt:" + JSON.stringify(rows) + "}" + c + e);
    }
    lines[li] = l; done++;
  }
  const out = lines.join("\n"), after = load(out);
  if (after.length !== before.length) throw new Error(dir + ": place count changed");
  const flat = o => JSON.stringify(Object.keys(o).sort().map(x => [x, o[x]]));
  after.forEach((p, i) => {
    const o = { ...before[i] }, b = want.get(p.n + "|" + p.t);
    if (b && o.ed && !o.same && !o.gone) { delete o.wg; delete o.wt; o.wg = b.wg; if (b.wt) o.wt = b.wt; if (b.xt) o.xt = mergeXt(o.xt, b.xt); }
    if (flat(o) !== flat(p)) throw new Error(dir + ": something else changed on " + p.n);
  });
  checked[reg] = Object.fromEntries(after.filter(p => p.wg).map(p => [p.n + "|" + p.t, print(p)]));
  if (WRITE) fs.writeFileSync(at, out);
  console.log(`${file}: ${done} places ${WRITE ? "now have" : "would get"} bullets, ${changed.length} changed since, ${none.length} with no bullets yet, ${B.length - used.size} no longer listed`);
  changed.forEach(({ p, b }) => console.log(`  CHANGED ${p.n} (${p.t})\n    was: ${b.was.ed} | ${b.was.tip}\n    now: ${p.ed} | ${p.tip || ""}\n    bullets: ${b.wg.join(" / ")}${b.wt ? " / tip: " + b.wt : " / tip: as was"}`));
  none.forEach(n => console.log("  NO BULLETS " + n));
  B.filter(b => !used.has(b.n + "|" + b.t)).forEach(b => console.log("  GONE " + b.n + " (" + b.t + ")"));
}
if (WRITE) fs.writeFileSync(path.join(ROOT, "tools/why-go-checked.json"), JSON.stringify(checked, null, 1) + "\n");
