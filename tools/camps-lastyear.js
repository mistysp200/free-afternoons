/* When did each camp post its info last year?  node tools/camps-lastyear.js [year]
   For every camp URL in places.js (field cm), asks the Internet Archive (Wayback CDX) for that page's snapshots
   from Oct of the year before through Aug, fetches them oldest first, and reports the first snapshot that names
   the season year ("2026") together with "camp" and a price or a date. Writes tools/camps-lastyear.json.
   An answer is a hint, not a promise: the archive only has the snapshots it happened to take. */
const fs = require("fs"), path = require("path");
const Y = +(process.argv[2] || new Date().getFullYear()), ROOT = path.join(__dirname, "..");
const P = new Function(fs.readFileSync(path.join(ROOT, "places.js"), "utf8") + ";return PLACES")();
const urls = {};
for (const p of P) for (const c of p.cm || []) if (/^https?:/.test(c[4] || "")) (urls[c[4]] = urls[c[4]] || []).push(p.n + ": " + c[0]);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const get = async u => { for (let i = 0; i < 3; i++) { try { const r = await fetch(u, { headers: { "User-Agent": "free-afternoons-camp-timing" } }); if (r.ok) return await r.text(); } catch (e) {} await sleep(2000) } return null };
(async () => {
  const out = [];
  for (const [u, who] of Object.entries(urls)) {
    const host = u.replace(/^https?:\/\/(www\.)?/, "").replace(/#.*/, "");
    const cdx = await get(`http://web.archive.org/cdx/search/cdx?url=${encodeURIComponent(host)}&from=${Y - 1}1001&to=${Y}0831&output=json&fl=timestamp,statuscode&filter=statuscode:200&collapse=timestamp:8&limit=40`);
    let rows = []; try { rows = JSON.parse(cdx || "[]").slice(1) } catch (e) {}
    let first = null, checked = 0;
    for (const [ts] of rows.slice(0, 14)) {
      const html = await get(`http://web.archive.org/web/${ts}id_/${u}`); checked++; await sleep(1200);
      if (!html) continue;
      const t = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, " ");
      if (new RegExp(Y).test(t) && /camp/i.test(t) && /(\$\s?\d|june|july|august|week of|register|registration)/i.test(t)) { first = ts; break }
    }
    out.push({ url: u, camps: who, snapshots: rows.length, checked, firstPostedSeen: first ? `${first.slice(0, 4)}-${first.slice(4, 6)}-${first.slice(6, 8)}` : null, earliestSnapshot: rows[0] ? rows[0][0].slice(0, 8) : null });
    console.log((first ? first.slice(0, 8) : "none    "), rows.length, u);
    fs.writeFileSync(path.join(__dirname, "camps-lastyear.json"), JSON.stringify(out, null, 1));
  }
})();
