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
for (const dir of ["", "reddeer/", "nnj/", "nh/"]) {
  const hsFile = path.join(ROOT, dir, "homeschool.js"), src = path.join(ROOT, dir, "index.html"), out = path.join(ROOT, dir, "homeschool.html");
  if (!fs.existsSync(hsFile)) { if (fs.existsSync(out)) fs.unlinkSync(out); continue; }
  const win = {}; vm.runInNewContext(fs.readFileSync(hsFile, "utf8"), { window: win });
  const H = win.HSR; if (!H || !H.title || !H.intro) throw new Error(dir + "homeschool.js: needs title and intro");
  let s = fs.readFileSync(src, "utf8").replace(/\r\n/g, "\n");
  const cut = s.indexOf("</head>"); let head = s.slice(0, cut); const rest = s.slice(cut);
  const rep = (re, to) => { const n = (head.match(new RegExp(re.source, "g")) || []).length; if (n !== 1) throw new Error(`${dir}homeschool.html: expected 1 match of ${re}, found ${n}`); head = head.replace(re, () => to); };
  const repBody = (a, b) => { if (rest.split(a).length !== 2) throw new Error(`${dir}homeschool.html: expected one ${a}`); s = head + rest.replace(a, b); };
  const site = (head.match(/<title>([^<]*)<\/title>/) || [])[1]; if (!site) throw new Error(dir + "index.html: no title");
  const title = `${H.title} · ${site}`, url = `https://freeafternoons.org/${dir}homeschool`;
  rep(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  rep(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(H.intro)}">\n<link rel="canonical" href="${url}">`);
  rep(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`);
  rep(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(H.intro)}">`);
  rep(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  rep(/<meta name="claude:search" content="[^"]*">/, `<meta name="claude:search" content="${esc(title)}: ${esc(H.intro)}">`);
  repBody(`<body data-tab="places">`, `<body data-tab="places" data-page="homeschool">`);
  fs.writeFileSync(out, s); made++;
  console.log(`${dir}homeschool.html built: "${title}"`);
}
console.log(`Homeschool pages built: ${made}.`);
