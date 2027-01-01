/* Road drive times from every town to every place, using OpenStreetMap roads (OSRM).
   Writes one small file per town: drive/<town index>.json = {"m":[minutes...],"k":[road km...]},
   indexed by place position in PLACES (the same positions as place IDs). null = no route.
   The site loads only the file for the visitor's town and falls back to a straight-line
   estimate for any place not in it.

   Usage:  node tools/build-drive.js            every region, only places added since the last run
           node tools/build-drive.js --all      recompute everything (about once a year)
           node tools/build-drive.js rd         Alberta only ("me" Maine, "nj" North Jersey)

   It finishes with tools/build-near.js: minutes from each new or moved place to its neighbors (drive/n<number>.json).
   Run it whenever places are added, before publishing. It uses the public OSRM demo server,
   politely (one request a second), so a full Maine build takes a few minutes. */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const ALL = process.argv.includes("--all");
const only = process.argv.find(a => a === "me" || a === "rd" || a === "nj" || a === "nh" || a === "vt");
const REGIONS = [
  { key: "me", dir: ROOT, towns: "ME_TOWNS" },
  { key: "rd", dir: path.join(ROOT, "reddeer"), towns: "AB_TOWNS" },
  { key: "nj", dir: path.join(ROOT, "nnj"), towns: "NJ_TOWNS" },
  // New Hampshire: only when nh/places.js exists (the site is unpublished); run `node tools/build-drive.js nh`
  { key: "nh", dir: path.join(ROOT, "nh"), towns: "NH_TOWNS" },
  { key: "vt", dir: path.join(ROOT, "vt"), towns: "VT_TOWNS" },
].filter(r => only ? r.key === only : (!/^(nh|vt)$/.test(r.key) || fs.existsSync(path.join(r.dir, "places.js"))));
const OSRM = "https://router.project-osrm.org/table/v1/driving/";
const PER = 10, CHUNK = 150; // towns and places per request (very long URLs fail)
const sleep = ms => new Promise(r => setTimeout(r, ms));
const load = (file, name) => new Function(fs.readFileSync(file, "utf8") + `;return ${name}`)();

async function table(srcs, dsts) {
  const pts = srcs.concat(dsts).map(([la, lo]) => lo.toFixed(5) + "," + la.toFixed(5)).join(";");
  const url = `${OSRM}${pts}?sources=${srcs.map((_, i) => i).join(";")}&destinations=${dsts.map((_, i) => i + srcs.length).join(";")}&annotations=duration,distance`;
  for (let tries = 0; tries < 5; tries++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": "free-afternoons-drive-table" } });
      const j = await r.json();
      if (j.code === "Ok") return j;
      throw new Error(j.code + " " + (j.message || ""));
    } catch (e) { console.log("  retrying:", e.message); await sleep(3000 * (tries + 1)); }
  }
  throw new Error("OSRM kept failing; nothing more was written. Run it again later.");
}

(async () => {
  for (const R of REGIONS) {
    const places = load(path.join(R.dir, "places.js"), "PLACES");
    const { list: towns, key } = require("./drive-starts.js")(R.dir, R.towns);
    const out = path.join(R.dir, "drive");
    fs.mkdirSync(out, { recursive: true });
    const file = i => path.join(out, key(i) + ".json");
    const rows = towns.map((_, i) => {
      if (ALL || !fs.existsSync(file(i))) return { m: [], k: [] };
      return JSON.parse(fs.readFileSync(file(i), "utf8"));
    });
    /* towns added since the last run (no file yet) get every place; the rest only the new places */
    const fresh = rows.map((r, i) => r.m.length ? -1 : i).filter(i => i >= 0);
    const old = rows.filter(r => r.m.length);
    const groups = [];
    if (fresh.length && old.length) groups.push({ from: 0, idx: fresh });
    const from0 = old.length ? Math.min(...old.map(r => r.m.length)) : 0;
    if (from0 < places.length) groups.push({ from: from0, idx: rows.map((_, i) => i).filter(i => !(old.length && fresh.length && !rows[i].m.length)) });
    if (!groups.length) { console.log(`${R.key}: up to date (${towns.length} towns × ${places.length} places)`); continue; }
    for (const G of groups) {
    const from = G.from, idx = G.idx;
    const want = [];
    for (let p = from; p < places.length; p++) if (places[p].ll) want.push(p);
    console.log(`${R.key}: routing places ${from}–${places.length - 1} (${want.length} with a location) from ${idx.length} towns`);
    for (let t = 0; t < idx.length; t += PER) {
      const bi = idx.slice(t, t + PER), batch = bi.map(i => towns[i]);
      const dur = batch.map(() => []), dist = batch.map(() => []);
      for (let c = 0; c < want.length; c += CHUNK) {
        const part = want.slice(c, c + CHUNK), j = await table(batch.map(x => [x[2], x[3]]), part.map(p => places[p].ll));
        batch.forEach((_, b) => { dur[b].push(...j.durations[b]); dist[b].push(...j.distances[b]) });
        await sleep(1100);
      }
      batch.forEach((_, b) => {
        const row = rows[bi[b]];
        row.m.length = row.k.length = from;
        for (let p = from; p < places.length; p++) { row.m.push(null); row.k.push(null) }
        want.forEach((p, d) => {
          const s = dur[b][d], m = dist[b][d];
          if (s != null && m != null) { row.m[p] = Math.max(1, Math.round(s / 60)); row.k[p] = Math.round(m / 1000) }
        });
        fs.writeFileSync(file(bi[b]), JSON.stringify(row));
      });
      process.stdout.write(`  ${Math.min(t + PER, idx.length)}/${idx.length}\r`);
      await sleep(1100);
    }
    }
    console.log(`\n${R.key}: done`);
  }
  /* then the minutes from each place to its neighbors (Explore nearby, Make a day of it, Sketch the day): new places and moved pins */
  const N = require("./build-near.js");
  for (const R of REGIONS) await N.build(N.DIRS[R.key], ALL);
})().catch(e => { console.error(e.message); process.exit(1) });
