/* Applies text-patch.json to nnj/places.js: new tips, fuller descriptions (ed) and parking notes (pk),
   matched by place name. Run from the site folder: node tools/research-kinnelon-2026-12-14/apply-text.js
   Add --dry to only report. It edits only the fields it names, in place, and leaves the rest of each line as is. */
const fs = require("fs"), path = require("path");
const FILE = path.join(process.cwd(), "nnj/places.js");
const patch = JSON.parse(fs.readFileSync(path.join(__dirname, "text-patch.json"), "utf8"));
const dry = process.argv.includes("--dry");
const lines = fs.readFileSync(FILE, "utf8").split("\n");
const byName = new Map();
lines.forEach((ln, i) => {
  if (!ln.startsWith("{")) return;
  const o = Function("return (" + ln.replace(/,\s*$/, "") + ")")();
  byName.set(o.n, { i, o });
});
let done = 0;
for (const p of patch) {
  const hit = byName.get(p.n);
  if (!hit) { console.log("not found (skipped): " + p.n); continue; }
  let ln = lines[hit.i]; const o = hit.o, was = ln;
  const add = (k, v) => { ln = ln.replace(/}(,?\s*)$/, `,${k}:${JSON.stringify(v)}}$1`); };
  if (p.ed_changed && p.ed && p.ed !== o.ed) {
    const old = "ed:" + JSON.stringify(o.ed);
    if (ln.includes(old)) ln = ln.replace(old, () => "ed:" + JSON.stringify(p.ed));
    else console.log("ed not matched, do by hand: " + p.n);
  }
  if (p.tip && !o.tip) add("tip", p.tip);
  if (p.pk && !o.pk) add("pk", p.pk);
  if (ln !== was) {
    const chk = Function("return (" + ln.replace(/,\s*$/, "") + ")")(); /* still parses */
    if (chk.n !== o.n) throw new Error("edit broke " + p.n);
    lines[hit.i] = ln; done++; console.log("updated: " + p.n);
  }
}
if (!dry) fs.writeFileSync(FILE, lines.join("\n"));
console.log((dry ? "would update " : "updated ") + done + " places. Then run node tools/check.js.");
