/* Draws the North Jersey and Alberta logo marks ("NJ" and "AB" in the site's wordmark font) as logo.jpg, icon.png, icon-192/512,
   icon-maskable and apple-touch-icon in nnj/ and reddeer/, using headless Chrome or Edge.  node tools/build-marks.js
   (Maine keeps its flag, logo.svg.) Colours follow each site: NJ royal blue and gold, Alberta orchid and leaf green. */
const fs = require("fs"), path = require("path"), os = require("os"), { spawnSync } = require("child_process");
const ROOT = path.join(__dirname, "..");
const browser = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/opt/pw-browsers/chromium", "/usr/bin/chromium", "/usr/bin/google-chrome"].find(p => fs.existsSync(p));
if (!browser) throw new Error("No Chrome or Edge found");
const font = "file:///" + path.join(ROOT, "fonts", "fraunces-wordmark.woff2").replace(/\\/g, "/");
const SITES = [{ dir: "nnj", text: "NJ", bg: "#1b2a8a", fg: "#f5c04a", big: 1.2 }, { dir: "nh", text: "NH", bg: "#34526b", fg: "#f2c14e", big: 1.2 }, { dir: "vt", text: "VT", bg: "#863618", fg: "#ffd9a8", big: 1.2 }, { dir: "reddeer", text: "AB", bg: "#7a3b8f", fg: "#a9d693" }];
/* name, width, height, letter height as a share of the height, radius */
const FILES = [["logo.jpg", 324, 216, .52], ["icon.png", 96, 96, .36], ["icon-192.png", 192, 192, .36], ["icon-512.png", 512, 512, .36],
  ["icon-maskable.png", 512, 512, .28], ["apple-touch-icon.png", 180, 180, .36]];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "marks-"));
const only = process.argv[2]; /* node tools/build-marks.js vt   one site only */
for (const s of SITES) if (!only || only === s.dir) for (const [name, w, h, k] of FILES) {
  const html = `<!DOCTYPE html><meta charset="utf-8"><style>@font-face{font-family:W;font-weight:800;src:url(${font})}html,body{margin:0;width:${w}px;height:${h}px;background:${s.bg};overflow:hidden}
  div{width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;font:800 ${Math.round(h * k * (s.big || 1) * 1.38)}px/1 W,Georgia,serif;color:${s.fg};letter-spacing:-.02em;padding-bottom:${Math.round(h * .03)}px;box-sizing:border-box}</style><div>${s.text}</div>`;
  const f = path.join(tmp, "m.html"), out = path.join(ROOT, s.dir, name);
  fs.writeFileSync(f, html);
  const r = spawnSync(browser, ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", `--window-size=${w},${h}`, "--virtual-time-budget=3000", "--default-background-color=00000000", `--screenshot=${out}`, "file:///" + f.replace(/\\/g, "/")], { stdio: "ignore" });
  console.log(s.dir + "/" + name, r.status === 0 && fs.existsSync(out) ? "drawn" : "FAILED");
}
