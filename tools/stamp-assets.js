/* Cache-busting for all four sites. Each page loads places-list.js, eats.js, events.js and towns.js as
   "events.js?v=<fingerprint of the file>" (places-more.js, fetched after the list is up, from <meta name="fa-more">), and fetches road drive times as "drive/N.json?v=<fingerprint of
   the drive folder>" (from <meta name="fa-data">). A publish that changes a file changes its address, so no
   browser or cache can pair a new page with an old data file. check.js runs this after the builds. */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.join(__dirname, "..");
const fp = bufs => { const h = crypto.createHash("sha256"); bufs.forEach(b => h.update(b.toString("utf8").replace(/\r\n?/g, "\n"))); return h.digest("hex").slice(0, 10); };
const DATA = ["places-list.js", "eats.js", "events.js", "towns.js"];
let changed = 0;
for (const dir of ["", "reddeer", "nnj", "nh", "vt"]) {
  const f = path.join(ROOT, dir, "index.html"), label = path.join(dir, "index.html");
  let s = fs.readFileSync(f, "utf8"); const before = s;
  for (const d of DATA) {
    const re = new RegExp(`<script src="${d.replace(".", "\\.")}(\\?v=[0-9a-f]*)?"></script>`, "g");
    if ((s.match(re) || []).length !== 1) throw new Error(`${label}: expected one <script src="${d}"> tag`);
    s = s.replace(re, `<script src="${d}?v=${fp([fs.readFileSync(path.join(ROOT, dir, d))])}"></script>`);
  }
  /* each data file is also preloaded in the head, so they download together, not one behind another; same address, or it downloads twice */
  s = s.replace(/<link rel="preload" href="([a-z-]+\.js)(?:\?v=[0-9a-f]*)?" as="script">(\r?\n)/g, (m, d, nl) =>
    s.includes(`<script src="${d}`) ? `<link rel="preload" href="${d}?v=${fp([fs.readFileSync(path.join(ROOT, dir, d))])}" as="script">${nl}` : "");
  /* optional per-region page data (Homeschool Resources, the reading column): stamped when the page loads it */
  for (const d of ["homeschool.js", "reading.js"]) {
    const re = new RegExp(`<script src="${d.replace(".", "\\.")}(\\?v=[0-9a-f]*)?"></script>`, "g"), n = (s.match(re) || []).length;
    if (n > 1) throw new Error(`${label}: more than one <script src="${d}"> tag`);
    if (n) s = s.replace(re, `<script src="${d}?v=${fp([fs.readFileSync(path.join(ROOT, dir, d))])}"></script>`);
  }
  const dd = path.join(ROOT, dir, "drive");
  const files = fs.existsSync(dd) ? fs.readdirSync(dd).filter(n => n.endsWith(".json")).sort() : [];
  const dv = fp(files.flatMap(n => [Buffer.from(n), fs.readFileSync(path.join(dd, n))]));
  const mre = /<meta name="fa-data" content="[0-9a-f]*">/g;
  if ((s.match(mre) || []).length !== 1) throw new Error(`${label}: expected one <meta name="fa-data">`);
  s = s.replace(mre, `<meta name="fa-data" content="${dv}">`);
  const pre = /<meta name="fa-more" content="places-more\.js\?v=[0-9a-f]*">/g;
  if ((s.match(pre) || []).length !== 1) throw new Error(`${label}: expected one <meta name="fa-more">`);
  s = s.replace(pre, `<meta name="fa-more" content="places-more.js?v=${fp([fs.readFileSync(path.join(ROOT, dir, "places-more.js"))])}">`);
  const rre = /<meta name="fa-rec" content="rec\.js\?v=[0-9a-f]*">/g;                                          // town rec by town, fetched when Sports & clubs opens
  if ((s.match(rre) || []).length !== 1) throw new Error(`${label}: expected one <meta name="fa-rec">`);
  s = s.replace(rre, `<meta name="fa-rec" content="rec.js?v=${fp([fs.readFileSync(path.join(ROOT, dir, "rec.js"))])}">`);
  for (const [, u] of s.matchAll(/<link rel="preload" href="([^"]+)" as="script">/g)) if (!s.includes(`<script src="${u}"></script>`)) throw new Error(`${label}: ${u} is preloaded but loaded from another address, so it would download twice`);
  if (s !== before) { fs.writeFileSync(f, s); changed++; }
}
console.log(`Asset fingerprints ${changed ? "updated on " + changed + " page(s)" : "already current"}.`);
