/* Builds each site's own Homeschool Resources page from that site's built index.html:
     homeschool.html  ->  freeafternoons.org/homeschool
     nnj/homeschool.html  ->  /nnj/homeschool          reddeer/homeschool.html  ->  /reddeer/homeschool
   Same header, footer, styles and script as the main page, so the look can't drift (the page's code switches on
   <body data-page="homeschool">: it hides the planner and draws the tabs from homeschool.js). Only the title, description,
   link preview and canonical address change. GitHub Pages serves homeschool.html at /homeschool.
   Run from the project folder:  node tools/build-hspage.js   (check.js runs it after stamp-assets, so data fingerprints are current). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
let made = 0;
/* the page's search title names the state or province whose law it explains */
const SEO = { "": "Homeschooling in Maine", "nnj/": "Homeschooling in New Jersey", "nh/": "Homeschooling in New Hampshire", "reddeer/": "Home Education in Alberta", "vt/": "Homeschooling in Vermont" };
/* The whole page as plain HTML, so search engines and readers without scripts get every tab's text. The page script
   hides it (#hsStatic) and draws the tabbed version. Group cards come from places.js gp, like the Groups tab. */
function staticPage(dir, H) {
  const url = k => (H.S && H.S[k]) || k, T = new Date().toISOString().slice(0, 10);
  const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, dir, "places.js"), "utf8") + ";this.__P=PLACES;this.__T={...(typeof CORE===\"undefined\"?{}:CORE),...TOP};", c);
  const live = c.__P.filter(p => !p.gone && !p.same);
  /* [places](#subj:key): the same count and link the page script draws (subj() in index.html); an unknown key stops the build */
  const subj = k => { const ks = k.split("-"), odd = ks.filter(t => !c.__T[t]); if (odd.length) throw new Error(`${dir}homeschool.js: #subj:${k} has unknown topic keys: ${odd.join(", ")}`);
    const n = live.filter(p => ks.some(t => (p.tp || []).includes(t) || (p.cs || []).includes(t))).length; return n ? `<span class="hssub">· <a href="./#subj=${esc(k)}">${n} ${n === 1 ? "place" : "places"}</a></span>` : ""; };
  const fmt = t => String(t).split(/(\[[^\]]+\]\([^)\s]+\))/).map(x => { const m = x.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (m) { const io = m[2].match(/^#(\w+)(?::([\w-]+))?/); if (io && io[1] === "subj") return subj(io[2]); return io ? `<a href="#${esc(io[1])}">${esc(m[1])}</a>` : `<a href="${esc(m[2])}">${esc(m[1])}</a>`; }
    return esc(x).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }).join("");
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (_) { return "source"; } };
  const src = l => l && l.length ? ` <span class="hssrc">Source: ${[...new Set(l.map(url))].map(u => `<a href="${esc(u)}">${esc(host(u))}</a>`).join(" · ")}</span>` : "";
  const tab = k => esc((H.tabs.find(t => t[0] === k) || [k, k])[1]);
  let o = `<main id="hsStatic" class="hspage"><div class="hstop"><h1>${esc(H.title)}</h1><p class="hsi">${esc(H.intro)}</p></div>`;
  o += `<section><h2>${tab("start")}</h2><h3>In short</h3><ol>${H.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
  if (H.year) o += `<h3>Your year at a glance</h3><p>${fmt(H.year.lead)}</p><dl class="hsyear">${H.year.items.map(([w, t, s, x]) => `<div><dt>${esc(w)}</dt><dd>${fmt(x && T > x[0] ? x[1] : t)}${src(s)}</dd></div>`).join("")}</dl>`;
  o += H.faq.map(x => typeof x === "string" ? `<h3>${esc(x)}</h3>` : `<h4>${esc(x[0])}</h4><p>${fmt(x[1])}${src(x[2])}</p>`).join("") + "</section>";
  o += `<section><h2>${tab("law")}</h2><p>${fmt(H.lawLead)}</p>` + H.law.map((x, i) => `<h3>${i + 1}. ${esc(x.h)}</h3>${(x.p || []).map(t => `<p>${fmt(t)}</p>`).join("")}${x.ul ? `<ul>${x.ul.map(t => `<li>${fmt(t)}</li>`).join("")}</ul>` : ""}${x.ol ? `<ol>${x.ol.map(t => `<li>${fmt(t)}</li>`).join("")}</ol>` : ""}<p>${src(x.s)}</p>${x.sub ? `<p>${fmt(x.sub[0])}</p><ul>${x.sub[1].filter(t => fmt(t).includes("hssub")).map(t => `<li>${fmt(t)}</li>`).join("")}</ul>` : ""}`).join("")
    + `<h3>Read it yourself</h3><ul>${H.lawLinks.map(([l, k]) => `<li><a href="${esc(url(k))}">${esc(l)}</a></li>`).join("")}</ul></section>`;
  o += `<section><h2>${tab("advice")}</h2><p>${fmt(H.adviceLead)}</p>` + H.advice.map(a => { let ul = a.ul || []; if (a.xt && T > a.xt[0]) ul = ul.map(t => t === a.xt[1] ? a.xt[2] : t);
    return `<h3>${esc(a.h)}</h3><p><b>For:</b> ${fmt(a.f)}</p><p><b>How:</b> ${fmt(a.how)}</p>${ul.length ? `<ul>${ul.map(t => `<li>${fmt(t)}</li>`).join("")}</ul>` : ""}<p>${src(a.s)}</p>`; }).join("") + "</section>";
  const gs = new Map(); c.__P.forEach(p => { const g = p.gp; if (!g || p.gone || p.same || (g.u && T > g.u) || /(^| )hsrecheck( |$)/.test(p.f || "")) return; const n = g.n || p.n; if (!gs.has(n)) gs.set(n, { g, ps: [] }); gs.get(n).ps.push(p); });
  const kname = k => k ? (H.kname && H.kname[k]) || k[0].toUpperCase() + k.slice(1) : "";
  o += `<section><h2>${tab("groups")}</h2><p>${fmt(H.groupsLead)}</p><ul>${[...gs].sort((a, b) => a[0].localeCompare(b[0])).map(([n, { g, ps }]) => `<li><b>${esc(n)}</b>${[kname(g.k), g.t || [...new Set(ps.map(p => p.t))].join(", "), g.ag && "ages " + g.ag].filter(Boolean).map(x => " · " + esc(x)).join("")}</li>`).join("")}</ul><p>${fmt(H.groupsEnd)}</p></section>`;
  o += `<section><h2>${tab("resources")}</h2><p>${fmt(H.resLead)}</p>` + H.res.map(r => `<h3>${esc(r.h)}</h3><ul>${r.items.map(([b, t, sr]) => `<li><b>${fmt(b)}</b>: ${fmt(t)}${src(sr)}</li>`).join("")}</ul>`).join("") + "</section>";
  return o + `<p class="hsfoot">${fmt(H.foot)}</p><p><a href="./">Back to places and events</a></p></main>\n`;
}
for (const dir of ["", "reddeer/", "nnj/", "nh/", "vt/"]) {
  const hsFile = path.join(ROOT, dir, "homeschool.js"), src = path.join(ROOT, dir, "index.html"), out = path.join(ROOT, dir, "homeschool.html");
  if (!fs.existsSync(hsFile)) { if (fs.existsSync(out)) fs.unlinkSync(out); continue; }
  const win = {}; vm.runInNewContext(fs.readFileSync(hsFile, "utf8"), { window: win });
  const H = win.HSR; if (!H || !H.title || !H.intro) throw new Error(dir + "homeschool.js: needs title and intro");
  let s = fs.readFileSync(src, "utf8").replace(/\r\n/g, "\n");
  const cut = s.indexOf("</head>"); let head = s.slice(0, cut); const rest = s.slice(cut);
  const rep = (re, to) => { const n = (head.match(new RegExp(re.source, "g")) || []).length; if (n !== 1) throw new Error(`${dir}homeschool.html: expected 1 match of ${re}, found ${n}`); head = head.replace(re, () => to); };
  const repBody = (a, b) => { if (rest.split(a).length !== 2) throw new Error(`${dir}homeschool.html: expected one ${a}`); s = head + rest.replace(a, b); };
  const site = (head.match(/<title>([^<]*)<\/title>/) || [])[1]; if (!site) throw new Error(dir + "index.html: no title");
  const title = `${SEO[dir] || H.title}: Law, Groups & Resources · Free Afternoons`, url = `https://freeafternoons.org/${dir}homeschool`;
  rep(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  rep(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(H.intro)}">`);
  rep(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  rep(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`);
  rep(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(H.intro)}">`);
  rep(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  rep(/<meta name="claude:search" content="[^"]*">/, `<meta name="claude:search" content="${esc(title)}: ${esc(H.intro)}">`);
  rep(/(?:<link rel="preload" href="hero[^>]*>\n){2}/, "");   // this page hides the banner
  repBody(`<body data-tab="places">`, `<body data-tab="places" data-page="homeschool">`);
  s = s.replace(`<section class="hero">`, () => staticPage(dir, H) + `<section class="hero">`);
  if (!s.includes(`id="hsStatic"`)) throw new Error(dir + "homeschool.html: hero not found for the static text");
  fs.writeFileSync(out, s); made++;
  console.log(`${dir}homeschool.html built: "${title}"`);
}
console.log(`Homeschool pages built: ${made}.`);
