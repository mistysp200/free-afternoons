/* Puts one of the shortlisted banner photos in place on the Vermont page.
     node tools/research-vermont-site-2026-12-31/use-banner.js <number from banners.json> [full-size photo]
   Writes vt/hero.jpg, hero.webp, hero-m.webp, preview.jpg and hero.json (credit line and place on the banner), then run
     node tools/build-invite.js --images     (the invite card uses the photo; put back the other sites' card.jpg files if they change)
     node tools/check.js
   banners/<n>.jpg is a 2400x1200 copy captured from the photo's page. For the sharpest banner, download the original ("file" in
   banners.json) and give its path as the second argument: it is cropped the same way. Needs Python with Pillow. */
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process");
const HERE = __dirname, VT = path.join(HERE, "..", "..", "vt"), n = +process.argv[2], full = process.argv[3];
const b = JSON.parse(fs.readFileSync(path.join(HERE, "banners.json"), "utf8")).find(x => x.n === n);
if (!b) { console.error("Give a number from banners.json"); process.exit(1); }
const py = `
import sys
from PIL import Image
src,vt,crop,y=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4])
im=Image.open(src).convert("RGB");W,H=im.size
if abs(W/H-2)>.01:
    h=W//2;t=max(0,min(H-h,round(crop*H)));im=im.crop((0,t,W,t+h))
im=im.resize((2400,1200),Image.LANCZOS)
im.save(vt+"/hero.jpg",quality=86,optimize=True,progressive=True)
im.save(vt+"/hero.webp",quality=70,method=6)
im.crop((300,0,2100,1200)).resize((1500,1000),Image.LANCZOS).save(vt+"/hero-m.webp",quality=76,method=6)
im.resize((1260,630),Image.LANCZOS).crop((30,0,1230,630)).save(vt+"/preview.jpg",quality=86,optimize=True,progressive=True)
`;
const r = ["python3", "python"].map(p => spawnSync(p, ["-c", py, full || path.join(HERE, "banners", n + ".jpg"), VT, b.crop, b.y], { encoding: "utf8" })).find(x => x.status === 0);
if (!r) { console.error("Python with Pillow is needed"); process.exit(1); }
const a = (u, t) => `<a href="${u.replace(/"/g, "&quot;").replace(/'/g, "%27")}" rel="noopener">${t}</a>`, pd = /public domain/i.test(b.license);
fs.writeFileSync(path.join(VT, "hero.json"), JSON.stringify({ y: b.y, by: b.author, page: b.page, lic: pd ? "" : b.license, credit: `${a(b.page, b.where)} by ${b.author}, ${pd || !b.licenseUrl ? "public domain" : a(b.licenseUrl, b.license)}${pd ? "" : ", cropped"}.` }) + "\n");
console.log("Banner " + n + ": " + b.where + ", " + b.author + ", " + b.license);
