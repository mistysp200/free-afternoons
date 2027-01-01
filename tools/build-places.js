/* Writes one plain page per place, so search engines can find each listing (the planner opens a place only at /#go=p12,
   and everything after a # is invisible to them):
     /places/<slug>/          Maine            /nh/places/<slug>/       New Hampshire
     /nnj/places/<slug>/      North Jersey     /reddeer/places/<slug>/  Central Alberta
   plus an A to Z list per site at /places/ (and /nh/places/ …). Plain HTML and one shared stylesheet (/places.css), no app scripts.
   Each page: name, town, kind, Why go, hours, season, cost and deals, parking, dogs, amenities, local tip, heads up, homeschool
   programs, website and sources, "Checked <month year>", nearby places, and "Open in the planner" (back to /#go=<id>).
   Merged (same:) and closed (gone:) slots get no page. Thin listings (no Why go and no tip, or neither hours nor parking) are
   noindex and stay out of the sitemap. Dated text (xt) is applied as of the build day, like the page does at load.
   Slugs are name + town, kept in tools/place-slugs.json: once a place has one it keeps it (a rename doesn't move its address),
   and a clash gets -2, -3. Only changed files are rewritten; page folders no longer in the list are removed.
   Run from the project folder:  node tools/build-places.js   (check.js runs it; then build-sitemap lists the pages). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, ".."), BASE = "https://freeafternoons.org/", SLUGF = path.join(__dirname, "place-slugs.json");
const SITES = [
  { dir: "", key: "me", region: "Maine", st: "ME", country: "US", hs: "Homeschool programs", km: false },
  { dir: "nh/", key: "nh", region: "New Hampshire", st: "NH", country: "US", hs: "Homeschool programs", km: false },
  { dir: "vt/", key: "vt", region: "Vermont", st: "VT", country: "US", hs: "Homeschool programs", km: false },
  { dir: "nnj/", key: "nj", region: "North Jersey", st: "NJ", country: "US", hs: "Homeschool programs", km: false },
  { dir: "reddeer/", key: "ab", region: "Central Alberta", st: "AB", country: "CA", hs: "Home-ed programs", km: true },
];
const STATE = { ME: "Maine", NH: "New Hampshire", NJ: "New Jersey", NY: "New York", PA: "Pennsylvania", MA: "Massachusetts", VT: "Vermont", AB: "Alberta" };
const SCHEMA = { museum: "Museum", historic: "LandmarksOrHistoricalBuildings", trail: "Park", beach: "Park", camp: "Campground", farm: "TouristAttraction",
  market: "TouristAttraction", thrift: "Store", play: "Park", swim: "TouristAttraction", skate: "SportsActivityLocation", game: "SportsActivityLocation",
  rec: "TouristAttraction", library: "Library", arts: "TouristAttraction", lesson: "Place", group: "Place", volunteer: "Place" };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const TODAY = new Date().toISOString().slice(0, 10);
const slugify = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/['’]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/^(.{1,70})-.*$/, (m, a) => m.length > 70 ? a : m);
const miles = (a, b) => { const r = Math.PI / 180, dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) ** 2; return 3958.8 * 2 * Math.asin(Math.sqrt(h)); };
const host = u => { try { return new URL(/^https?:/.test(u) ? u : "https://" + u).hostname.replace(/^www\./, ""); } catch (_) { return u; } };
const months = m => { if (!m || m === "all") return ""; const [a, b] = String(m).split("-").map(Number); return a && b ? `${MONTHS[a - 1]} to ${MONTHS[b - 1]}` : ""; };
const checked = c => { const m = /^(\d{4})-(\d{2})/.exec(c || ""); return m ? `${MONTHS[+m[2] - 1]} ${m[1]}` : ""; };
const cut = (s, n) => { s = String(s).replace(/\s+/g, " ").trim(); if (s.length <= n) return s; const t = s.slice(0, n - 1); return t.slice(0, t.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…"; };

/* schema.org openingHours from the machine hours (h), only for places open all year on fixed hours; anything the parser
   can't read exactly (dawn, dusk, month tables, days with no times) leaves the field out rather than guess */
function openingHours(p) {
  if (typeof p.h !== "string" || p.m !== "all" || /(^| )sched( |$)/.test(p.f || "")) return null;
  const out = [], t = x => { const v = +x; if (!(v >= 0 && v <= 24)) throw 0; const h = Math.floor(v), mi = Math.round((v - h) * 60); return `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`; };
  try {
    for (const seg of p.h.split(";").map(x => x.trim())) {
      const m = /^(\*|[0-6](?:-[0-6])?(?:,[0-6](?:-[0-6])?)*) ([0-9.]+-[0-9.]+(?:,[0-9.]+-[0-9.]+)*)$/.exec(seg); if (!m) return null;
      const ds = new Set(); if (m[1] === "*") [0, 1, 2, 3, 4, 5, 6].forEach(d => ds.add(d));
      else for (const r of m[1].split(",")) { const [a, b] = r.split("-").map(Number); if (b == null) ds.add(a); else for (let d = a; ; d = (d + 1) % 7) { ds.add(d); if (d === b) break; } }
      const dd = [...ds].sort().map(d => DAYS[d]).join(",");
      for (const r of m[2].split(",")) { const [a, b] = r.split("-"); if (+a >= +b) return null; out.push(`${dd} ${t(a)}-${t(b)}`); }
    }
  } catch (_) { return null; }
  return out.length ? out : null;
}

if (!fs.existsSync(path.join(ROOT, "places.css"))) throw new Error("places.css is missing");
/* Maine towns with their own page (tools/build-towns.js); the town name on a place page links to it */
const TOWNF = path.join(__dirname, "town-pages.json"), TOWNS = fs.existsSync(TOWNF) ? new Set(Object.keys(JSON.parse(fs.readFileSync(TOWNF, "utf8")))) : new Set();
const townSlug = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const slugs = fs.existsSync(SLUGF) ? JSON.parse(fs.readFileSync(SLUGF, "utf8")) : {};
let written = 0, removed = 0;
const write = (f, s) => { if (fs.existsSync(f) && fs.readFileSync(f, "utf8") === s) return; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); written++; };

for (const S of SITES) {
  const c = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, S.dir, "places.js"), "utf8") + ";this.__P={PLACES,TYPES,PRAC};", c);
  const { PLACES, TYPES, PRAC } = c.__P;
  const live = PLACES.map((p, i) => ({ ...p, id: "p" + i })).filter(p => p.n && !p.same && !p.gone && p.t);
  /* dated text, as of today (same rule as index.html) */
  live.forEach(p => { if (!p.xt) return; for (const [u, k, f, r] of p.xt) if (TODAY > u && typeof p[k] === "string" && p[k].includes(f))
    p[k] = p[k].replace(f, r || "").replace(/\s+([.,;:])/g, "$1").replace(/\s{2,}/g, " ").trim(); });
  /* stable slugs */
  const map = slugs[S.key] || (slugs[S.key] = {}), used = new Set(Object.values(map));
  for (const p of live) {
    if (map[p.id]) continue;
    /* the name without its "(…)" note, plus the town; on a clash the full name, then -2, -3 */
    const sl = nm => slugify(wide(p) || nm.toLowerCase().includes(p.t.toLowerCase()) ? nm : nm + " " + p.t) || p.id;
    const base = sl(p.n.replace(/\s*\([^)]*\)/g, "").trim() || p.n), full = sl(p.n);
    let s = used.has(base) && !used.has(full) ? full : base, k = 2; while (used.has(s)) s = base + "-" + k++;
    map[p.id] = s; used.add(s);
  }
  /* a listing for a whole region (Across Maine, Central Alberta) has no town to name and no neighbours */
  function wide(p) { return /^(Across |Statewide|Online)/.test(p.t) || p.t === S.region; }
  const off = require("./build-lib").hidden(S.key); /* a site not launched yet: every page noindex */
  const index = p => !off && !((!p.ed && !p.tip) || (!p.hs && !p.pk));
  const dirOut = path.join(ROOT, S.dir, "places"), home = BASE + S.dir, icon = S.dir ? "icon.png" : "icon-192.png";
  const theme = (fs.readFileSync(path.join(ROOT, S.dir, "index.html"), "utf8").match(/name="theme-color" content="([^"]+)"/) || [])[1] || "#0f5c3f";
  const where = p => wide(p) ? p.t : `${p.t}, ${STATE[p.st || S.st] || S.region}`;
  const townPage = p => S.key === "me" && !p.st && TOWNS.has(p.t);
  const keep = new Set();
  for (const p of live) {
    const slug = map[p.id], url = `${home}places/${slug}/`, kind = TYPES[p.ty] || "Place", fl = (p.f || "").split(" ");
    keep.add(slug);
    const title = `${p.n}${wide(p) || p.n.includes(p.t) ? "" : ", " + p.t} · Free Afternoons`;
    const desc = cut(p.ed || p.tip || `${kind} in ${where(p)}.`, 155);
    const row = (k, v) => v ? `<dt>${esc(k)}</dt><dd>${v}</dd>` : "";
    const season = months(p.m);
    const deals = (p.dl || []).filter(d => d && d[0]).map(([t, u]) => u ? `<a href="${esc(u)}" rel="nofollow">${esc(t)}</a>` : esc(t));
    const dog = p.dg ? `${{ yes: "Dogs welcome", leash: "Dogs on leash", no: "No dogs" }[p.dg[0]] || ""}${p.dg[1] ? ". " + esc(p.dg[1]) : ""}` : "";
    const amen = ["acc", "stroller", "bath", "picnic", "freepark"].filter(k => fl.includes(k) && PRAC[k]).map(k => PRAC[k]);
    const near = p.ll && !wide(p) ? live.filter(q => q !== p && q.ll && index(q) && !wide(q)).map(q => ({ q, d: miles(p.ll, q.ll) })).sort((a, b) => a.d - b.d).slice(0, 6) : [];
    const dist = d => S.km ? `${Math.max(1, Math.round(d * 1.609))} km` : `${d < 10 ? Math.max(0.5, Math.round(d * 2) / 2) : Math.round(d)} mi`;
    const srcs = [...new Set((p.src || []).map(host))].filter(h => !p.web || h !== host(p.web)).slice(0, 4);
    const oh = openingHours(p), free = p.kc === 0 && p.ac === 0;
    const ld = { "@context": "https://schema.org", "@type": SCHEMA[p.ty] || "Place", name: p.n, description: desc, url,
      address: { "@type": "PostalAddress", addressLocality: p.t, addressRegion: p.st || S.st, addressCountry: S.country } };
    if (p.ll) ld.geo = { "@type": "GeoCoordinates", latitude: p.ll[0], longitude: p.ll[1] };
    if (oh) ld.openingHours = oh;
    if (free) ld.isAccessibleForFree = true;
    if (p.web) ld.sameAs = "https://" + p.web.replace(/^https?:\/\//, "");
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${index(p) ? "" : `<meta name="robots" content="noindex">\n`}<meta property="og:type" content="website">
<meta property="og:site_name" content="Free Afternoons">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${home}preview.jpg">
${/^\d{4}-\d{2}-\d{2}$/.test(p.checked || "") ? `<meta property="og:updated_time" content="${p.checked}">\n` : ""}<meta name="theme-color" content="${theme}">
<link rel="icon" href="../../${icon}" type="image/png">
<link rel="stylesheet" href="/places.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body style="--acc:${theme}">
<header><a class="brand" href="../../">Free Afternoons <span>· ${esc(S.region)}</span></a></header>
<main>
<p class="kind">${esc(kind)} · ${townPage(p) ? `<a href="../../towns/${townSlug(p.t)}/">${esc(where(p))}</a>` : esc(where(p))}</p>
<h1>${esc(p.n)}</h1>
${p.ed ? `<p class="lead">${esc(p.ed)}</p>\n` : ""}<p><a class="go" href="../../#go=${p.id}">Open in the planner</a></p>
<dl>
${row("Hours", esc(p.hs || "") + (season ? `${p.hs ? "<br>" : ""}Open ${esc(season)}` : ""))}${row("Cost", esc(p.ct || "") + (deals.length ? `<br>${deals.join("<br>")}` : ""))}${row("Parking", esc(require("./parking-hint.js").text(p)))}${row("Dogs", dog)}${row("Good to know", esc(amen.join(" · ")))}${row("Best ages", esc((p.ag || "").replace(/^ages? (?=\d)/i, "").replace(/(\d)-(\d)/g, "$1–$2").replace(/^[a-z]/, c => c.toUpperCase())))}
</dl>
${p.tip ? `<h2>Local tip</h2>\n<p>${esc(p.tip)}</p>\n` : ""}${(p.hu || []).length ? `<h2>Heads up</h2>\n<ul>${p.hu.map(x => `<li>${esc(x)}</li>`).join("")}</ul>\n` : ""}${p.hsp ? `<h2>${S.hs}</h2>\n<p>${esc(p.hsp)}</p>\n` : ""}<p class="meta">${p.web ? `<a href="https://${esc(p.web.replace(/^https?:\/\//, ""))}" rel="nofollow">${esc(host(p.web))}</a> · ` : ""}${srcs.length ? `Sources: ${srcs.map(esc).join(", ")} · ` : ""}Checked ${esc(checked(p.checked))}</p>
${near.length ? `<h2>Nearby</h2>\n<ul class="near">${near.map(({ q, d }) => `<li><a href="../${map[q.id]}/">${esc(q.n)}</a> <span>${esc(q.t)} · ${dist(d)}</span></li>`).join("")}</ul>\n` : ""}</main>
<footer><a href="../../">Plan a day on Free Afternoons</a> · <a href="../">All places</a></footer>
</body>
</html>
`;
    write(path.join(dirOut, slug, "index.html"), html);
  }
  /* A to Z, by town */
  const byTown = new Map(); live.filter(index).forEach(p => { const k = where(p); if (!byTown.has(k)) byTown.set(k, []); byTown.get(k).push(p); });
  const towns = [...byTown].sort((a, b) => a[0].localeCompare(b[0]));
  const n = live.filter(index).length, t2 = `All places to visit around ${S.region} · Free Afternoons`;
  write(path.join(dirOut, "index.html"), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t2)}</title>
<meta name="description" content="${esc(`${n} places for family adventures and ${S.key === "ab" ? "home-ed" : "homeschool"} field trips around ${S.region}, town by town.`)}">
${off ? `<meta name="robots" content="noindex">\n` : ""}<link rel="canonical" href="${home}places/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Free Afternoons">
<meta property="og:title" content="${esc(t2)}">
<meta property="og:description" content="${n} places for family adventures around ${S.region}, town by town.">
<meta property="og:url" content="${home}places/">
<meta property="og:image" content="${home}preview.jpg">
<meta name="theme-color" content="${theme}">
<link rel="icon" href="../${icon}" type="image/png">
<link rel="stylesheet" href="/places.css">
</head>
<body style="--acc:${theme}">
<header><a class="brand" href="../">Free Afternoons <span>· ${esc(S.region)}</span></a></header>
<main class="az">
<h1>All places, town by town</h1>
<p class="lead">Every listing on Free Afternoons ${esc(S.region)}, ${n} in all. <a class="go" href="../">Open the planner</a> to see what's open on your day and how far each one is.${S.key === "me" && TOWNS.size ? ` Or <a href="../towns/">start with a town</a> or <a href="../topics/">a topic</a>.` : ""}</p>
<nav class="towns">${towns.map(([t], i) => `<a href="#t${i}">${esc(t.replace(/, [^,]+$/, ""))}</a>`).join(" ")}</nav>
${towns.map(([t, ps], i) => `<h2 id="t${i}">${esc(t)}</h2>\n<ul>${ps.sort((a, b) => a.n.localeCompare(b.n)).map(p => `<li><a href="${map[p.id]}/">${esc(p.n)}</a> <span>${esc(TYPES[p.ty] || "")}</span></li>`).join("")}</ul>`).join("\n")}
</main>
<footer><a href="../">Plan a day on Free Afternoons</a></footer>
</body>
</html>
`);
  /* remove page folders that no longer have a place */
  if (fs.existsSync(dirOut)) for (const d of fs.readdirSync(dirOut)) {
    const f = path.join(dirOut, d);
    if (!keep.has(d) && fs.statSync(f).isDirectory() && fs.existsSync(path.join(f, "index.html"))) { fs.rmSync(f, { recursive: true }); removed++; }
  }
  console.log(`${S.dir || "(Maine) "}places/: ${live.length} pages, ${live.filter(index).length} indexable.`);
}
fs.writeFileSync(SLUGF, JSON.stringify(slugs, null, 0).replace(/\},"/g, '},\n"') + "\n");
console.log(`Place pages: ${written} files written, ${removed} folders removed.`);
