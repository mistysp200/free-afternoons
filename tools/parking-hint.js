"use strict";
/* The parking hint. Where a listing has an exact pin and its parking text says nowhere official lists any, this looks for a parking lot on
   the map files on this PC (OpenStreetMap, tools/local-pins) and sets pkm:1. The card and the place page then say PKM below in place of
   "We've checked but…". It is a map hint, never an official fact: `pk` itself is left alone, and an edit to `pk` that drops the "We've
   checked" sentence drops the hint with it.
     node tools/parking-hint.js            counts and a few examples (reads only)
     node tools/parking-hint.js --write    sets and clears pkm in all four places.js files; then check.js
   A lot counts when its outline (or point) is within 75 m of the pin and the map has it open to all: no access tag, "yes" or
   "permissive". Private, customers, permit, staff, students and the like never count, nor do garages (buildings), street or underground
   parking. Run it again after adding places, moving pins or refreshing the map files. */
const fs = require("fs"), path = require("path"), rl = require("readline"), { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, ".."), NONE = /We've checked but nowhere official lists this information\./, NEAR = 75;
const PKM = "The map (OpenStreetMap) shows a parking lot nearby, but we found nothing official about parking here.";
const text = p => p.pkm && NONE.test(p.pk || "") ? p.pk.replace(NONE, () => PKM) : p.pk || "";
const open = o => /^(|yes|permissive)$/.test(o.t.access || "") && !o.t.building;
async function main() {
  const L = require("./local-pins/lib.js"), write = process.argv.includes("--write");
  await Promise.all([[".", "me"], ["nh", "nh"], ["nnj", "nj"], ["reddeer", "rd"], ["vt", "vt"]].map(async ([dir, reg]) => {
    const P = new Function(fs.readFileSync(path.join(ROOT, dir, "places.js"), "utf8") + ";return PLACES")().filter(p => p.n && !p.same && !p.gone);
    const want = P.filter(p => !p.pa && p.ll && NONE.test(p.pk || "") && !/\bfreepark\b/.test([].concat(p.f || []).join(" "))), grid = {}, cell = (a, b) => Math.floor(a * 50) + "," + Math.floor(b * 50);
    for await (const s of rl.createInterface({ input: fs.createReadStream(path.join(L.dataDir(), reg, "osm.ndjson")) })) if (s.startsWith('{"k":"parking"')) { const o = JSON.parse(s); if (open(o)) (grid[cell(o.ll[0], o.ll[1])] = grid[cell(o.ll[0], o.ll[1])] || []).push(o); }
    const hit = want.filter(p => { for (const a of [-.02, 0, .02]) for (const b of [-.02, 0, .02]) for (const o of grid[cell(p.ll[0] + a, p.ll[1] + b)] || []) if ((o.rings ? L.distRings(p.ll, o.rings) : L.metres(p.ll, o.ll)) <= NEAR) return true; return false; });
    const H = new Set(hit), ch = P.filter(p => !!p.pkm !== H.has(p)).map(p => ({ n: p.n, t: p.t, v: H.has(p) ? 1 : null }));
    console.log(`${dir === "." ? "maine" : dir}: ${want.length} exact pins with no official parking; a lot nearby for ${hit.length}; ${ch.length} to change. ${hit.slice(0, 3).map(p => p.n).join("; ")}`);
    if (write && ch.length) { const f = path.join(ROOT, "_review", `pkm-${reg}.json`); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(ch)); console.log("  " + execFileSync(process.execPath, ["tools/set-field.js", dir, "pkm", f], { cwd: ROOT }).toString().trim()); }
  }));
}
if (require.main === module) main();
module.exports = { PKM, NONE, text, open };
