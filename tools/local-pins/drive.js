/* Recompute drive times for just the pins that apply.js moved (build-drive.js --all would redo every place).

     node tools/local-pins/drive.js me [--in reviewed.json]     run it once, after apply.js --write

   Asks the public OSRM server politely, one request a second, ten towns at a time. Nothing is written unless
   every answer has arrived. */
"use strict";
const fs = require("fs"), path = require("path"), L = require("./lib.js"), REGIONS = require("./regions.js");
const TOWNS = { me: "ME_TOWNS", nh: "NH_TOWNS", nj: "NJ_TOWNS", rd: "AB_TOWNS", vt: "VT_TOWNS" }, sleep = ms => new Promise(r => setTimeout(r, ms));
async function table(from, to) {
  const url = "https://router.project-osrm.org/table/v1/driving/" + from.concat(to).map(([a, o]) => o.toFixed(5) + "," + a.toFixed(5)).join(";") + `?sources=${from.map((_, i) => i).join(";")}&destinations=${to.map((_, i) => i + from.length).join(";")}&annotations=duration,distance`;
  for (let n = 0; n < 3; n++) {
    const r = await fetch(url, { headers: { "User-Agent": "free-afternoons-drive-table" }, signal: AbortSignal.timeout(60000) }).catch(e => ({ status: 0, why: e.message }));
    if (r.status === 403 || r.status === 429) throw new Error(`The routing server refused (${r.status}). Nothing was written; try another day.`);
    const j = r.json ? await r.json().catch(() => ({})) : {}; if (j.code === "Ok") return j;
    console.log("  retrying:", r.why || j.code || r.status); await sleep(4000 * (n + 1));
  }
  throw new Error("The routing server kept failing. Nothing was written; run this again later.");
}
(async () => {
  const a = process.argv.slice(2), k = a[0], g = REGIONS[k]; if (!g || g.dir == null) throw new Error("Say which region: " + Object.keys(REGIONS).filter(k => REGIONS[k].dir != null).join(", "));
  const i = a.indexOf("--in"), rows = JSON.parse(fs.readFileSync(i < 0 ? path.join(L.ROOT, "research", "pins", "local", k + ".json") : a[i + 1], "utf8")).filter(r => r.ok === true && r.new && r.moved_m > 0);
  const P = L.loadJs(path.join(L.ROOT, g.dir, "places.js"), "PLACES"), { list: T, key } = require("../drive-starts.js")(path.join(L.ROOT, g.dir), TOWNS[k] || k.toUpperCase() + "_TOWNS"), want = [];
  for (const r of rows) { const at = P.findIndex(p => p.n === r.n && p.t === r.t); if (at >= 0 && P[at].ll[0] === +r.new[0].toFixed(5) && P[at].ll[1] === +r.new[1].toFixed(5)) want.push(at); else console.log(`  left out, its pin isn't the looked-up one: ${r.n} (${r.t})`); }
  if (!want.length) return console.log("No moved pins to route.");
  console.log(`${g.name}: ${want.length} moved places from ${T.length} towns`);
  const file = i => path.join(L.ROOT, g.dir, "drive", key(i) + ".json"), files = T.map((_, i) => JSON.parse(fs.readFileSync(file(i), "utf8")));
  for (let t = 0; t < T.length; t += 10) for (let c = 0; c < want.length; c += 150) {
    const b = T.slice(t, t + 10), w = want.slice(c, c + 150), j = await table(b.map(x => [x[2], x[3]]), w.map(p => P[p].ll));
    b.forEach((_, x) => w.forEach((p, d) => { const s = j.durations[x][d], m = j.distances[x][d], none = s == null || m == null; files[t + x].m[p] = none ? null : Math.max(1, Math.round(s / 60)); files[t + x].k[p] = none ? null : Math.round(m / 1000); }));
    await sleep(1100);
  }
  files.forEach((f, i) => fs.writeFileSync(file(i), JSON.stringify(f))); console.log(`Done: ${T.length} files written.`);
  await require("../build-near.js").build(g.dir || ".");   // minutes to and from the neighbors of each moved pin
})().catch(e => { console.error(e.message); process.exit(1); });
