/* Adds open-license photos to a region's reading column.  node tools/apply-reading-images.js <site dir> <prefix> [--dry]
   Reads tools/research-reading-images-2026-12-20/out/<prefix>-images.json (written by the research helpers, each photo looked at),
   saves each local picture as <dir>/read/<prefix>-<i>.jpg (960 px wide, JPEG) and sets items[i].img in <dir>/reading.js:
   img {f file, a alt text, c author, l license name, lu license url, p Commons page, x y focus 0-1}. Only PD, CC0, CC BY and CC BY-SA pass. */
const fs = require("fs"), path = require("path"), vm = require("vm"), { spawnSync } = require("child_process");
const [dir, pre] = process.argv.slice(2), dry = process.argv.includes("--dry");
const root = path.join(__dirname, ".."), base = path.join(__dirname, "research-reading-images-2026-12-20");
const imgs = JSON.parse(fs.readFileSync(path.join(base, "out", pre + "-images.json"), "utf8"));
const file = path.join(root, dir, "reading.js"), txt = fs.readFileSync(file, "utf8");
const c = { window: {} }; vm.runInNewContext(txt, c); const R = c.window.READ;
const OK = /^(public domain|pd\b|pd-|cc0|cc by(-sa)? [1-4]\.\d|cc by(-sa)? 4\.0|cc-by)/i, NO = /nc|nd|gfdl|fair/i;
const outDir = path.join(root, dir, "read"); if (!dry) fs.mkdirSync(outDir, { recursive: true });
let n = 0; const bad = [];
for (const e of imgs) {
  const it = R.items[e.i]; if (!it || it.t !== e.title) { bad.push(e.i + ": title mismatch " + e.title); continue }
  const lic = String(e.license || "").trim();
  if (!(OK.test(lic) || /^public domain/i.test(lic)) || (/\b(nc|nd)\b/i.test(lic) || /gfdl|fair/i.test(lic))) { bad.push(e.i + ": license " + lic); continue }
  const src = path.join(base, e.local); if (!fs.existsSync(src)) { bad.push(e.i + ": missing " + e.local); continue }
  const f = `read/${pre}-${e.i}.jpg`;
  if (!dry) { const r = spawnSync("python", ["-c", "import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert('RGB');w=960;h=round(im.height*w/im.width) if im.width>w else im.height;im=im.resize((w,h),Image.LANCZOS) if im.width>w else im;im.save(sys.argv[2],'JPEG',quality=82,optimize=True)", src, path.join(root, dir, f)]); if (r.status) { bad.push(e.i + ": resize failed"); continue } }
  it.img = { f, a: e.alt, c: String(e.author).replace(/<[^>]*>/g, "").trim(), l: lic, lu: e.licenseUrl || "", p: e.page, x: (e.focus || [.5, .5])[0], y: (e.focus || [.5, .5])[1] }; n++;
}
const head = txt.slice(0, txt.indexOf("window.READ="));
if (!dry) fs.writeFileSync(file, head + "window.READ=" + JSON.stringify(R).replace(/\},\{"k"/g, '},\n{"k"') + ";\n");
console.log(`${dir}/reading.js: ${n} photos${dry ? " (dry run)" : ""}`); if (bad.length) console.log("skipped:\n" + bad.join("\n"));
