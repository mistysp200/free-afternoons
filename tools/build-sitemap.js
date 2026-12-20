/* Writes sitemap.xml and robots.txt at the site root, covering all four sites
   (Maine at /, New Hampshire /nh/, North Jersey /nnj/, Central Alberta /reddeer/).
   Lists each site's main page and whichever of homeschool, help, privacy and terms exist,
   skipping any page marked noindex. No lastmod dates, so the file only changes when pages come or go.
   Run from the project folder:  node tools/build-sitemap.js   (check.js runs it after the page builds). */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), BASE = "https://freeafternoons.org/";
const SITES = ["", "nh/", "nnj/", "reddeer/"], PAGES = ["homeschool", "help", "privacy", "terms"];
const noindex = f => /<meta name="robots" content="[^"]*noindex/i.test(fs.readFileSync(f, "utf8"));
const urls = [];
for (const d of SITES) {
  const main = path.join(ROOT, d, "index.html");
  if (!fs.existsSync(main) || noindex(main)) continue;
  urls.push(BASE + d);
  for (const p of PAGES) { const f = path.join(ROOT, d, p + ".html"); if (fs.existsSync(f) && !noindex(f)) urls.push(BASE + d + p + (p === "homeschool" ? "" : ".html")); }
}
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
console.log(`sitemap.xml: ${urls.length} pages; robots.txt written.`);
