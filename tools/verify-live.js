"use strict";
/* After a push: waits until the live files match this folder. node tools/verify-live.js [files…]   (default: the last commit's files that visitors load)
   Line endings are ignored. Exits 1 if something still differs after about two minutes. */
const fs = require("fs"), { execFileSync } = require("child_process");
const args = process.argv.slice(2), files = (args.length ? args : execFileSync("git", ["show", "--name-only", "--format=", "HEAD"]).toString().split("\n")).filter(f => f && fs.existsSync(f) && !/^(tools|research|android|supabase)\/|^(\.|CLAUDE|REVIEW|README)/.test(f));
const pick = files.length > 60 ? files.filter(f => !/\/(places|towns|topics)\/|^(places|towns|topics)\//.test(f)).concat(files.filter(f => /(^|\/)(places|towns|topics)\//.test(f)).filter((f, i, a) => i % Math.ceil(a.length / 25) === 0)) : files;
const same = (a, b) => a.replace(/\r/g, "") === b.replace(/\r/g, ""), sleep = ms => new Promise(r => setTimeout(r, ms));
/* Read once at the start, so the next stage can be built while this waits. */
const want = new Map(pick.map(f => [f, fs.readFileSync(f, "utf8")]));
(async () => {
  let left = pick; const t0 = Date.now();
  while (left.length && Date.now() - t0 < 130000) {
    const bad = []; const q = left.slice();
    await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) { const f = q.shift(); try { const r = await fetch(`https://freeafternoons.org/${f}?n=${Date.now()}`); if (!r.ok || !same(await r.text(), want.get(f))) bad.push(f); } catch (e) { bad.push(f); } } }));
    left = bad; if (left.length) await sleep(10000);
  }
  console.log(left.length ? `NOT LIVE YET (${left.length} of ${pick.length}): ${left.slice(0, 12).join(", ")}` : `live: ${pick.length} files match (${Math.round((Date.now() - t0) / 1000)} s)`); process.exit(left.length ? 1 : 0);
})();
