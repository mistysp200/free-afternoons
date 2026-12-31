/* Keeps the Why go bullets (wg, wt) in step with the write-up (ed) and local tip (tip) they were written from.
   tools/why-go-checked.json holds a short fingerprint of each place's ed and tip from when its bullets were last right.
     node tools/why-go.js                                lists places whose ed or tip changed since, or that have no bullets yet
     node tools/why-go.js --accept "Place name" …        after rewriting wg and wt for those places (or --accept alone for all listed
                                                         places that have bullets): records them as right again
   check.js runs the first form as a warning; it never blocks All clear. */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.join(__dirname, ".."), FILE = path.join(__dirname, "why-go-checked.json");
const SITES = [["me", "."], ["nh", "nh"], ["nj", "nnj"], ["ab", "reddeer"], ["vt", "vt"]];
const print = p => crypto.createHash("sha1").update([p.ed || "", p.tip || ""].join("|")).digest("hex").slice(0, 10);
const load = dir => new Function(fs.readFileSync(path.join(ROOT, dir, "places.js"), "utf8") + ";return PLACES")();
function stale() {
  const F = JSON.parse(fs.readFileSync(FILE, "utf8")), out = [];
  for (const [reg, dir] of SITES) for (const p of load(dir)) {
    if (p.same || p.gone || !p.ed) continue;
    const k = p.n + "|" + p.t;
    if (!p.wg || !p.wg.length) out.push({ reg, k, p, why: "no bullets yet" });
    else if ((F[reg] || {})[k] !== print(p)) out.push({ reg, k, p, why: "write-up or tip changed since its bullets were written" });
  }
  return out;
}
module.exports = { stale };
if (require.main === module) {
  const L = stale(), a = process.argv.indexOf("--accept");
  if (a < 0) { L.forEach(x => console.log(`${x.reg}  ${x.p.n} (${x.p.t}): ${x.why}`)); console.log(L.length ? L.length + " to look at" : "every write-up matches its bullets"); }
  else {
    const names = process.argv.slice(a + 1), F = JSON.parse(fs.readFileSync(FILE, "utf8"));
    const miss = names.filter(n => !L.some(x => x.p.n === n)); if (miss.length) throw new Error("not on the list: " + miss.join(", "));
    const take = L.filter(x => x.p.wg && x.p.wg.length && (!names.length || names.includes(x.p.n)));
    for (const x of take) (F[x.reg] = F[x.reg] || {})[x.k] = print(x.p);
    fs.writeFileSync(FILE, JSON.stringify(F, null, 1) + "\n"); console.log(take.length + " recorded");
  }
}
