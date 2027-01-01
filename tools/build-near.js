/* Road minutes from each place to its neighbors, for "Explore nearby", "Make a day of it" and "Sketch the day".
   The town files (drive/<town>.json) can't answer that: they start at a town, which can be many miles from the pin
   (Six Flags Great Adventure once said an East Brunswick farm was 7 minutes away). So each place has a row of its own,
   from the same OpenStreetMap roads (OSRM), twenty places to a file:

     drive/n<floor(position / 20)>.json = {"<position>":[neighbor, minutes, neighbor, minutes, ...], ...}   nearest first

   A row lists every neighbor within 25 minutes by road (at most 120). Not in the row = farther than that, or no road there.
   0 instead of a row = the pin itself is too far from any road a car can use (Monhegan), so the page shows no minutes at all.
   tools/near-pins.json remembers the pin each row was made from and how far that pin is from the road, so a moved pin is noticed.

     node tools/build-near.js            every site: only new places and moved pins (build-drive.js and reroute.js run it)
     node tools/build-near.js nj --all   one site (me rd nj nh vt), everything again: about 5 to 10 minutes a site
     node tools/build-near.js --check    no network: says what is missing or out of date

   One request a second to the public OSRM server; it stops at once if the server refuses. Safe to stop and run again. */
"use strict";
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, "..");
const DIRS = { me: ".", rd: "reddeer", nj: "nnj", nh: "nh", vt: "vt" }, STATE = path.join(__dirname, "near-pins.json");
const PER = 20, REACH = 25, MOST = 120, CAND = 100, MILES = 25, OFFROAD = 800;   // OFFROAD: metres from pin to road before minutes mean nothing
/* The router counts a car ferry as road ("20 min" from Portland to Peaks Island, whatever the timetable). Islands where that comes
   within reach, as [name, south, west, north, east]: minutes never cross their edge. BOAT: places close to shore that only a boat
   reaches, which the OFFROAD rule misses; they are treated the same as places far from a road. */
const ISLES = { ".": [["Peaks Island", 43.645, -70.206, 43.668, -70.17], ["Islesboro", 44.22, -68.965, 44.31, -68.85], ["Islesboro", 44.31, -68.93, 44.42, -68.85]] };
const BOAT = { ".": ["Fort Gorges", "Burnt Island Light Station"] };
const isle = (dir, p) => ((ISLES[dir] || []).find(([, s, w, n, e]) => p.ll[0] > s && p.ll[0] < n && p.ll[1] > w && p.ll[1] < e) || [""])[0];
const boat = (dir, p) => (BOAT[dir] || []).includes(p.n);
const miles = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 7917.6 * Math.asin(Math.sqrt(x)); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const places = dir => new Function(fs.readFileSync(path.join(ROOT, dir, "places.js"), "utf8") + ";return PLACES")();
const state = () => fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : {};
const live = p => !p.same && !p.gone && Array.isArray(p.ll);
const file = (dir, k) => path.join(ROOT, dir, "drive", "n" + k + ".json");
/* all rows of a site: position -> [neighbor, minutes, ...] */
function rows(dir) {
  const R = new Map(), dd = path.join(ROOT, dir, "drive");
  if (fs.existsSync(dd)) for (const f of fs.readdirSync(dd)) if (/^n\d+\.json$/.test(f)) for (const [i, r] of Object.entries(JSON.parse(fs.readFileSync(path.join(dd, f), "utf8")))) R.set(+i, r);
  return R;
}
/* positions with no row, and positions whose pin has moved since their row was made */
function due(dir, P = places(dir), R = rows(dir), S = state()[dir] || {}) {
  const none = [], moved = [];
  P.forEach((p, i) => { if (!live(p)) return; if (!R.has(i) || !S[i]) none.push(i); else if (S[i][0] !== p.ll[0] || S[i][1] !== p.ll[1]) moved.push(i); });
  return { none, moved };
}
async function table(src, dst) {
  const url = "https://router.project-osrm.org/table/v1/driving/" + src.concat(dst).map(([a, o]) => o.toFixed(5) + "," + a.toFixed(5)).join(";")
    + `?sources=${src.map((_, i) => i).join(";")}&destinations=${dst.map((_, i) => i + src.length).join(";")}&annotations=duration`;
  for (let n = 0; n < 5; n++) {
    const r = await fetch(url, { headers: { "User-Agent": "free-afternoons-drive-table" }, signal: AbortSignal.timeout(60000) }).catch(e => ({ status: 0, why: e.message }));
    if (r.status === 403 || r.status === 429) throw new Error(`The routing server refused (${r.status}). What was done so far is saved; try another day.`);
    const j = r.json ? await r.json().catch(() => ({})) : {}; if (j.code === "Ok") return j;
    console.log("  retrying:", r.why || j.code || r.status); await sleep(3000 * (n + 1));
  }
  throw new Error("The routing server kept failing. What was done so far is saved; run this again later.");
}
async function build(dir, all) {
  const P = places(dir), R = all ? new Map() : rows(dir), full = state(), S = all ? {} : full[dir] || {};
  const d = due(dir, P, R, S), todo = new Set([...d.none, ...d.moved]), start = new Set(todo);
  const wet = [...R].some(([i, r]) => r && live(P[i]) && (boat(dir, P[i]) || S[i] && S[i][2] > OFFROAD) || r && live(P[i]) && r.some((q, k) => k % 2 === 0 && (!live(P[q]) || isle(dir, P[q]) !== isle(dir, P[i]))));   // a new island or boat-only place on the lists above, or a neighbor since taken off the site
  if (!todo.size && !wet) { console.log(`${dir}: nearby minutes up to date (${R.size} places)`); return; }
  console.log(`${dir}: nearby minutes for ${todo.size} places`);
  for (const i of start) { R.delete(i); delete S[i]; }
  const dry = (i, r) => { if (!r || boat(dir, P[i]) || S[i] && S[i][2] > OFFROAD) return 0; const L = [], me = isle(dir, P[i]);
    for (let k = 0; k < r.length; k += 2) { const q = P[r[k]]; if (live(q) && !boat(dir, q) && isle(dir, q) === me) L.push(r[k], r[k + 1]); } return L; };
  const save = () => {
    const by = {}; for (const [i, r] of [...R].sort((a, b) => a[0] - b[0])) if (live(P[i])) (by[Math.floor(i / PER)] ||= {})[i] = dry(i, r);
    fs.mkdirSync(path.join(ROOT, dir, "drive"), { recursive: true });
    for (const [k, v] of Object.entries(by)) fs.writeFileSync(file(dir, k), JSON.stringify(v));
    full[dir] = S; fs.writeFileSync(STATE, JSON.stringify(full));
  };
  const near = i => P.map((q, j) => j !== i && live(q) ? [j, miles(P[i].ll, q.ll)] : null).filter(x => x && x[1] <= MILES).sort((a, b) => a[1] - b[1]).slice(0, CAND).map(x => x[0]);
  const put = (row, j, m) => { const L = []; for (let k = 0; k < row.length; k += 2) if (row[k] !== j) L.push([row[k], row[k + 1]]); if (m != null) L.push([j, m]);
    return L.sort((a, b) => a[1] - b[1]).slice(0, MOST).flat(); };
  let n = 0, asked = 0;
  try { while (todo.size) {
    /* neighbors share most of their neighbors, so up to ten places close together go in one request */
    const first = todo.values().next().value, src = [], dst = new Set();
    for (const i of [first, ...near(first).filter(j => todo.has(j))]) { const u = new Set([...dst, ...near(i)]); if (src.length && u.size > 150) continue; src.push(i); u.forEach(x => dst.add(x)); if (src.length === 10) break; }
    const D = [...dst]; let j = null;
    if (D.length) { j = await table(src.map(i => P[i].ll), D.map(i => P[i].ll)); asked++; }
    src.forEach((i, a) => {
      const off = j ? Math.round(j.sources[a].distance) : 0, mine = new Set(near(i)); let row = [];
      D.forEach((q, b) => { const s = j.durations[a][b], bad = off > OFFROAD || j.destinations[b].distance > OFFROAD, m = s == null || bad ? null : Math.max(1, Math.round(s / 60)), ok = m != null && m <= REACH;
        if (q !== i && mine.has(q) && ok) row.push([q, m]);
        if (!start.has(q) && R.get(q)) R.set(q, put(R.get(q), i, ok ? m : null)); });
      R.set(i, row.sort((x, y) => x[1] - y[1]).slice(0, MOST).flat()); if (off > OFFROAD) R.set(i, 0); S[i] = [...P[i].ll, off]; todo.delete(i); n++;
    });
    if (asked % 25 === 0) { save(); console.log(`  ${n}/${start.size}`); }
    if (j) await sleep(1100);
  } } catch (e) { save(); throw e; }
  /* a moved pin leaves old minutes in rows it is no longer near */
  for (const i of d.moved) { const me = near(i); for (const [q, r] of R) if (r && !start.has(q) && !me.includes(q)) R.set(q, put(r, i, null)); }
  save(); console.log(`${dir}: done, ${n} places in ${asked} requests`);
}
module.exports = { isle, boat, places, rows, due, state, live, miles, build, OFFROAD, REACH, PER, DIRS };
if (require.main === module) (async () => {
  const a = process.argv.slice(2), keys = a.filter(x => DIRS[x]), L = keys.length ? keys : Object.keys(DIRS);
  for (const k of L) if (a.includes("--check")) { const d = due(DIRS[k]); console.log(`${k}: ${d.none.length} places without a row, ${d.moved.length} moved pins`); } else await build(DIRS[k], a.includes("--all"));
})().catch(e => { console.error(e.message); process.exit(1); });
