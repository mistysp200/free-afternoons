/* Builds each region's friend-invite landing page, so a pasted friend link shows a card in texts, iMessage, Messenger and mail:
     invite/index.html, reddeer/invite/index.html, nnj/invite/index.html  (check.js runs this)
   A friend link is https://freeafternoons.org/<region>/invite/#friend=CODE. Link previews never see the part after #, so the page's
   preview (Open Graph title, words and picture) is the same for everyone; the page then sends the visitor on to ../#friend=CODE,
   where the site asks them to send the friend request. The personal card, with the member's name and a code to scan, is drawn in
   the browser (friendCardDraw in index.html).
   node tools/build-invite.js --images  also redraws each invite/card.jpg with that same friendCardDraw (between FCARD-START and
   FCARD-END in index.html), in headless Chrome or Edge through a small local server. Run it after changing the card or when
   the place counts move up (check.js only builds the pages). */
const fs = require("fs"), path = require("path"), http = require("http"), crypto = require("crypto"), { spawn } = require("child_process");
const ROOT = path.join(__dirname, "..");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const REGIONS = [
  { key: "me", dir: "", focus: [.5, .7], area: "Maine", around: "around Maine", lang: "en" },
  { key: "ab", dir: "reddeer/", focus: [.21, 0], area: "Central Alberta", around: "around central Alberta", lang: "en-CA" },
  { key: "nj", dir: "nnj/", focus: [.5, .3], area: "North Jersey", around: "around North Jersey", lang: "en" },
  { key: "nh", dir: "nh/", focus: [.5, .5], area: "New Hampshire", around: "around New Hampshire", lang: "en" },
  { key: "vt", dir: "vt/", focus: [.5, .5], area: "Vermont", around: "around Vermont", lang: "en" },
];
const counts = r => [...fs.readFileSync(path.join(ROOT, r.dir, "index.html"), "utf8").matchAll(/class="nplaces">([^<]+)</g)].map(m => m[1]);
const SCRIPT = `location.replace("../"+location.hash);`;
const SHA = crypto.createHash("sha256").update(SCRIPT).digest("base64");

function page(r) {
  const [places, free] = counts(r), base = "https://freeafternoons.org/" + r.dir + "invite/", png = path.join(ROOT, r.dir, "invite", "card.jpg");
  const v = fs.existsSync(png) ? crypto.createHash("sha1").update(fs.readFileSync(png)).digest("hex").slice(0, 10) : "";
  const title = "A friend invite on Free Afternoons";
  const desc = `Open it to add your friend and plan adventures together ${r.around}: ${places} places, ${free} of them free. Free to join, no ads.`;
  return `<!DOCTYPE html>
<html lang="${r.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'unsafe-inline'; img-src 'self'; script-src 'sha256-${SHA}'; object-src 'none'; base-uri 'self'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<meta name="robots" content="noindex">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Free Afternoons">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${base}">
<meta property="og:image" content="${base}card.jpg${v ? "?v=" + v : ""}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A Free Afternoons friend invite card: plan adventures together">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../${r.dir ? "icon.png" : "logo.svg"}" type="${r.dir ? "image/png" : "image/svg+xml"}">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fbf8ee;color:#18291f;font:16px/1.6 system-ui,sans-serif;text-align:center}a{color:#2f7d52}</style>
</head>
<body>
<p>Opening Free Afternoons…<br><a href="../">Continue</a></p>
<script>${SCRIPT}</script>
</body>
</html>
`;
}

for (const r of REGIONS) {
  const dir = path.join(ROOT, r.dir, "invite"), f = path.join(dir, "index.html");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  const html = page(r), old = fs.existsSync(f) ? fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n") : "";
  if (old !== html) fs.writeFileSync(f, html);
  if (!process.argv.includes("--images") && !fs.existsSync(path.join(dir, "card.jpg"))) throw new Error(r.dir + "invite/card.jpg is missing: run node tools/build-invite.js --images");
}
console.log("Invite pages built for " + REGIONS.length + " regions.");

if (process.argv.includes("--images")) drawImages().catch(e => { console.error(e.message); process.exit(1); });

/* draws each card.jpg with the page's own friendCardDraw, in a headless browser that posts the picture back */
async function drawImages() {
  const code = fs.readFileSync(path.join(ROOT, "index.html"), "utf8").match(/\/\* FCARD-START[\s\S]*?\*\/([\s\S]*?)\/\* FCARD-END \*\//);
  if (!code) throw new Error("FCARD-START / FCARD-END not found in index.html");
  const T = { ".html": "text/html", ".js": "text/javascript", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2" };
  const render = r => { const [places, free] = counts(r); return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="/fonts/fonts.css">
<style>@font-face{font-family:"FA Wordmark";font-style:normal;font-weight:800;src:url(/fonts/fraunces-wordmark.woff2) format("woff2")}
@font-face{font-family:"FA Wordmark";font-style:italic;font-weight:700;src:url(/fonts/fraunces-wordmark-italic.woff2) format("woff2")}</style></head><body><script>
${code[1]}
(async()=>{await Promise.all(["800 60px Archivo","700 30px Archivo","500 24px Inter","600 18px Inter","800 40px 'FA Wordmark'","italic 700 40px 'FA Wordmark'"].map(f=>document.fonts.load(f)));
const logo=await new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src="/${r.dir}${r.dir ? "logo.jpg" : "logo.svg"}"});
const ph=await new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src="/${r.dir}${r.dir ? "hero.jpg" : "hero-maine.jpg"}"});
const c=await friendCardDraw({photo:ph,focus:${JSON.stringify(r.focus)},W:1200,H:630,square:true,name:"",area:${JSON.stringify(r.area)},region:"${r.key}",month:6,logo,places:${JSON.stringify(places)},free:${JSON.stringify(free)},host:"freeafternoons.org${r.dir ? "/" + r.dir.slice(0, -1) : ""}"});
c.toBlob(b=>fetch("/__save/${r.key}",{method:"POST",body:b}),"image/jpeg",.9)})();
</script></body></html>`; };
  const want = new Set(REGIONS.map(r => r.key));
  let done;
  const finished = new Promise(res => done = res);
  const srv = http.createServer((q, s) => {
    const u = decodeURIComponent(q.url.split("?")[0]);
    if (u.startsWith("/__render/")) { const r = REGIONS.find(x => x.key === u.slice(10)); s.writeHead(200, { "Content-Type": "text/html" }); return s.end(render(r)); }
    if (q.method === "POST" && u.startsWith("/__save/")) {
      const r = REGIONS.find(x => x.key === u.slice(8)), parts = [];
      q.on("data", d => parts.push(d)); q.on("end", () => {
        fs.writeFileSync(path.join(ROOT, r.dir, "invite", "card.jpg"), Buffer.concat(parts)); console.log(r.dir + "invite/card.jpg drawn");
        want.delete(r.key); s.end("ok"); if (!want.size) done(); });
      return;
    }
    const f = path.join(ROOT, u);
    if (!f.startsWith(ROOT) || /[\\/](supabase|\.git)([\\/]|$)/.test(f)) { s.writeHead(403); return s.end(); }
    fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { "Content-Type": T[path.extname(f)] || "application/octet-stream" }); s.end(b); });
  });
  await new Promise(res => srv.listen(0, "127.0.0.1", res));
  const port = srv.address().port;
  const browser = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/opt/pw-browsers/chromium", "/usr/bin/chromium", "/usr/bin/google-chrome"].find(p => fs.existsSync(p));
  if (!browser) throw new Error("No Chrome or Edge found to draw the pictures");
  const tmp = fs.mkdtempSync(path.join(require("os").tmpdir(), "fa-invite-"));
  const kids = REGIONS.map(r => spawn(browser, ["--headless=new", "--no-sandbox", "--disable-gpu", "--no-first-run", "--user-data-dir=" + path.join(tmp, r.key), `http://127.0.0.1:${port}/__render/${r.key}`], { stdio: "ignore" }));
  const timer = setTimeout(() => done("timeout"), 60000);
  const res = await finished; clearTimeout(timer);
  kids.forEach(k => { try { k.kill(); } catch (e) {} }); srv.close();
  if (res === "timeout") throw new Error("Timed out drawing: " + [...want].join(", "));
  for (const r of REGIONS) { const f = path.join(ROOT, r.dir, "invite", "index.html"); fs.writeFileSync(f, page(r)); }
  console.log("Invite pictures drawn; pages restamped.");
}
