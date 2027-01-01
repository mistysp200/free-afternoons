/* Writes sitemap.xml and robots.txt at the site root, covering every launched site (a site in HIDDEN, build-lib.js, is noindex and so left out)
   (Maine at /, New Hampshire /nh/, North Jersey /nnj/, Central Alberta /reddeer/).
   Lists each site's main page and whichever of homeschool, help, privacy and terms exist, then the place pages from
   tools/build-places.js (each site's places/ list and every place, lastmod = the listing's checked date), skipping any page
   marked noindex. robots.txt keeps the tools, research and Android folders out of search.
   Run from the project folder:  node tools/build-sitemap.js   (check.js runs it after the page builds). */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), BASE = "https://freeafternoons.org/";
const SITES = ["", "nh/", "vt/", "nnj/", "reddeer/"], PAGES = ["homeschool", "help", "privacy", "terms"];
const noindex = f => /<meta name="robots" content="[^"]*noindex/i.test(fs.readFileSync(f, "utf8"));
const urls = [], lastmod = {};
for (const d of SITES) {
  const main = path.join(ROOT, d, "index.html");
  if (!fs.existsSync(main) || noindex(main)) continue;
  urls.push(BASE + d);
  const pd = path.join(ROOT, d, "places");
  if (fs.existsSync(path.join(pd, "index.html"))) urls.push(BASE + d + "places/");
  if (fs.existsSync(pd)) for (const slug of fs.readdirSync(pd).sort()) {
    const f = path.join(pd, slug, "index.html"); if (!fs.existsSync(f)) continue;
    const h = fs.readFileSync(f, "utf8"); if (/<meta name="robots" content="[^"]*noindex/i.test(h)) continue;
    const u = BASE + d + "places/" + slug + "/"; urls.push(u);
    const m = h.match(/<meta property="og:updated_time" content="(\d{4}-\d{2}-\d{2})">/); if (m) lastmod[u] = m[1];
  }
  /* town and topic pages (tools/build-towns.js, build-topics.js), Maine only */
  if (d === "") for (const k of ["towns", "topics"]) { const td = path.join(ROOT, k); if (fs.existsSync(td)) for (const slug of ["", ...fs.readdirSync(td).sort()]) {
    const f = path.join(td, slug, "index.html"); if (!fs.existsSync(f) || noindex(f)) continue;
    const u = BASE + k + "/" + (slug ? slug + "/" : ""); urls.push(u);
    const m = fs.readFileSync(f, "utf8").match(/<meta property="og:updated_time" content="(\d{4}-\d{2}-\d{2})">/); if (m) lastmod[u] = m[1];
  } }
  for (const p of PAGES) { const f = path.join(ROOT, d, p + ".html"); if (fs.existsSync(f) && !noindex(f)) urls.push(BASE + d + p + (p === "homeschool" ? "" : ".html")); }
}
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc>${lastmod[u] ? `<lastmod>${lastmod[u]}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`);
/* the 404 page offers every launched site, and no other */
{ const { REGIONS, hidden } = require("./build-lib"), f = path.join(ROOT, "404.html"), s = fs.readFileSync(f, "utf8"), re = /<p><a href="\/">Maine<\/a>[^\n]*<\/p>/g;
  if ((s.match(re) || []).length !== 1) throw new Error("404.html: expected one line of regions");
  const out = s.replace(re, `<p>${["me", "nh", "vt", "nj", "ab"].filter(k => !hidden(k)).map(k => `<a href="/${REGIONS[k].dir}">${REGIONS[k].label}</a>`).join(" · ")}</p>`);
  if (out !== s) fs.writeFileSync(f, out); }
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /tools/\nDisallow: /research/\nDisallow: /android/\n\nSitemap: ${BASE}sitemap.xml\n`);
console.log(`sitemap.xml: ${urls.length} pages; robots.txt written.`);
