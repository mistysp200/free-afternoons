/* The last build step for the eight app pages (each site's index.html and homeschool.html); check.js runs it after build-hspage.
   1. <meta name="fa-build"> gets a fingerprint of the finished page. The page sends it to the service worker to ask whether it is
      still the current version, so every published change must change it.
   2. /sw.js is copied to the other three sites, so there is one service worker to edit. */
const fs = require("fs"), path = require("path"), crypto = require("crypto"), ROOT = path.join(__dirname, "..");
const lf = s => s.replace(/\r\n?/g, "\n"), RE = /<meta name="fa-build" content="[0-9a-f]*">/g;
let n = 0;
for (const dir of ["", "reddeer", "nnj", "nh"]) for (const name of ["index.html", "homeschool.html"]) {
  const f = path.join(ROOT, dir, name); if (!fs.existsSync(f)) continue;
  const s = fs.readFileSync(f, "utf8"); if ((s.match(RE) || []).length !== 1) throw new Error(`${path.join(dir, name)}: expected one <meta name="fa-build">`);
  const id = crypto.createHash("sha256").update(lf(s).replace(RE, "")).digest("hex").slice(0, 12), out = s.replace(RE, `<meta name="fa-build" content="${id}">`);
  if (out !== s) { fs.writeFileSync(f, out); n++; }
}
const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8"); let m = 0;
for (const dir of ["reddeer", "nnj", "nh"]) { const f = path.join(ROOT, dir, "sw.js"); if (!fs.existsSync(f) || lf(fs.readFileSync(f, "utf8")) !== lf(sw)) { fs.writeFileSync(f, sw); m++; } }
console.log(`Build ids ${n ? "updated on " + n + " page(s)" : "already current"}; service worker ${m ? "copied to " + m + " site(s)" : "the same on all four sites"}.`);
