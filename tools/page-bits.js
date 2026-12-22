/* Shared by build-towns.js and build-topics.js (Maine only): today's listings, and the pieces both kinds of page are made of. */
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const ROOT = path.join(__dirname, ".."), BASE = "https://freeafternoons.org/";
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const TODAY = new Date().toISOString().slice(0, 10);
const slugify = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const months = m => { if (!m || m === "all") return ""; const [a, b] = String(m).split("-").map(Number); return !a || !b ? "" : a === b ? MONTHS[a - 1] : `${MONTHS[a - 1]} to ${MONTHS[b - 1]}`; };
const miles = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 7917.6 * Math.asin(Math.sqrt(x)); };
const byName = (a, b) => a.n.replace(/^The /, "").localeCompare(b.n.replace(/^The /, ""));

/* ---------- data ---------- */
const c = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "places.js"), "utf8") + ";this.__P=PLACES;this.__L=LPASS;this.__K=TYPES;", c);
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "eats.js"), "utf8"), c);
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "towns.js"), "utf8") + ";this.__T=ME_TOWNS;", c);
const SLUGS = JSON.parse(fs.readFileSync(path.join(__dirname, "place-slugs.json"), "utf8")).me;
const TOWN = new Map(c.__T.map(t => [t[0], { county: t[1], ll: [t[2], t[3]] }]));
const live = c.__P.map((p, i) => ({ ...p, id: "p" + i })).filter(p => p.n && !p.same && !p.gone && p.t);
/* dated text, as of today (same rule as build-places.js) */
live.forEach(p => { if (!p.xt) return; for (const [u, k, f, r] of p.xt) if (TODAY > u && typeof p[k] === "string" && p[k].includes(f))
  p[k] = p[k].replace(f, r || "").replace(/\s+([.,;:])/g, "$1").replace(/\s{2,}/g, " ").trim(); });
const index = p => !((!p.ed && !p.tip) || (!p.hs && !p.pk));                   // same rule as build-places.js: the rest are noindex
const at = new Map(live.map(p => [p.id, p]));

/* what a visit costs, only where the listing's own cost line plainly says so. Nothing for classes, clubs, volunteering, shops and
   markets ("free to browse" isn't news), or where free is only for some towns or runs out on a date. The place page has the rest. */
const PAIDPARK = /paid parking|parking (fee|permit)|parking[^.;]*\$|metered|fee parking|(?<!no )parking (pass|permits)|\blots?\b[^;]*\$/i, NOFREE = new Set(["lesson", "group", "volunteer", "market", "thrift"]);
function cost(p) {
  const s = String(p.ct || ""); let m;
  if (NOFREE.has(p.ty) || /pass required|through 20\d\d/i.test(s)) return "";
  if (/^(always )?free\b/i.test(s) && !/^free (basic|for (?!all|regular))/i.test(s) && !(p.ac > 0) && !(p.kc > 0)) return PAIDPARK.test(s) ? "Free, parking extra" : "Free";
  if (p.kc !== 0 || !(p.ac > 0)) return "";
  if ((m = /(\d+) ?(?:&|and) under\b[^;.$]*\bfree\b/i.exec(s) || /^free for (?:anyone |ages )?(\d+) ?(?:&|and) under/i.exec(s))) return `Free at ${m[1]} and under`;
  if ((m = /\bunder (\d+) free/i.exec(s))) return `Free under ${m[1]}`;
  return /\b(kids|children) free/i.test(s) ? "Kids free" : "";
}
const isFree = p => /^Free(, parking extra)?$/.test(cost(p));
const facts = p => [cost(p), months(p.m), p.ty !== "library" && (p.f || "").split(" ").includes("libpass") ? "Library pass available" : ""].filter(Boolean).join(" · ");
/* the first whole sentence or two of the listing, never cut mid-sentence */
function lead(s) {
  const parts = String(s).replace(/\s+/g, " ").trim().split(/(?<=[a-z0-9)”"%][.])(?<!\b(?:ca|St|Mt|Dr|Mr|Mrs|No|Rt|vs|Jr|Sr|[ap]\.m)\.) (?=[A-Z“"0-9])/);
  let out = parts[0]; for (let i = 1; i < parts.length && out.length < 80 && (out + parts[i]).length < 230; i++) out += " " + parts[i];
  return out;
}
const list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
const theme = (fs.readFileSync(path.join(ROOT, "index.html"), "utf8").match(/name="theme-color" content="([^"]+)"/) || [])[1] || "#0f5c3f";
const newest = ps => ps.map(p => p.checked || "").filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort().pop() || "";
const month = d => d ? `${MONTHS[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}` : "";

/* css: more style sheets; cls: the class on <main> */
function page({ url, up, title, desc, ld, body, updated }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · Free Afternoons</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Free Afternoons">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}preview.jpg">
${updated ? `<meta property="og:updated_time" content="${updated}">\n` : ""}<meta name="theme-color" content="${theme}">
<link rel="icon" href="${up}icon-192.png" type="image/png">
<link rel="stylesheet" href="/places.css">
<link rel="stylesheet" href="/towns.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body style="--acc:${theme}">
<header><a class="brand" href="${up}">Free Afternoons <span>· Maine</span></a></header>
<main class="town">
${body}
</main>
<footer><a href="${up}">Plan a day on Free Afternoons</a> · <a href="${up}towns/">All towns</a> · <a href="${up}topics/">By topic</a> · <a href="${up}places/">All places</a></footer>
</body>
</html>
`;
}
const crumbs = items => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });

/* a fingerprint of the listing text an intro was written from */
const print = (p, more) => crypto.createHash("sha1").update([p.n, p.ed, p.tip, p.m, ...(more || [])].join("|")).digest("hex").slice(0, 10);
module.exports = { fs, path, vm, crypto, ROOT, BASE, MONTHS, esc, TODAY, slugify, months, miles, byName, c, SLUGS, TOWN, live, index, at, cost, isFree, facts, lead, list, theme, newest, month, page, crumbs, print };
