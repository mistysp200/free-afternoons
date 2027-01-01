/* First-visit load on a throttled phone, in headless Chrome (nothing to install):
     node tools/measure-load.js                              the live sites
     node tools/measure-load.js --local [folder]             this folder, or another copy of it, served with gzip like GitHub Pages
     node tools/measure-load.js --runs 5 / nnj/              only these pages, median of 5
   Profile (Lighthouse's phone): 412x823, 1.6 Mbps down, 150 ms round trips, CPU four times slower, empty cache.
   Prints medians. The four pages load side by side (a tab each), so a run takes about a minute.
   KB received before the list is up, KB in all (once the network has been quiet 2.5 s; the service worker's own downloads are not counted), first paint, largest paint, list ready
   (the first place card is on the page and the main thread is free), and the time the main thread was blocked. */
const { spawn } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path"), http = require("http"), zlib = require("zlib");
const A = process.argv.slice(2), take = (f, d) => { const i = A.indexOf(f); if (i < 0) return d; const v = A[i + 1]; A.splice(i, 2); return v; };
const RUNS = +take("--runs", 3), li = A.indexOf("--local"); let root = null;
if (li >= 0) { const next = A[li + 1]; const isDir = next && !/^\/$/.test(next) && !next.endsWith("/") && fs.existsSync(path.join(next, "index.html")); root = path.resolve(isDir ? next : path.join(__dirname, "..")); A.splice(li, isDir ? 2 : 1); }
const PAGES = A.length ? A : ["/", "nnj/", "nh/", "reddeer/", "vt/"];
const CHROME = process.env.CHROME || ["C:/Program Files/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find(f => fs.existsSync(f));
const sleep = ms => new Promise(r => setTimeout(r, ms)), med = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
const T = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".webp": "image/webp", ".png": "image/png", ".json": "application/json", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
const gz = new Map();
function serve() { return new Promise(res => { const s = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(root, p), e = path.extname(f);
  if (!f.startsWith(root) || /[\\/](supabase|\.git)([\\/]|$)/.test(f) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  let b = fs.readFileSync(f); const h = { "Content-Type": T[e] || "application/octet-stream", "Cache-Control": "max-age=600" };
  if (/html|js|css|svg|json|manifest/.test(e)) { if (!gz.has(f)) gz.set(f, zlib.gzipSync(b)); b = gz.get(f); h["Content-Encoding"] = "gzip"; }
  r.writeHead(200, h); r.end(b); }); s.listen(0, "127.0.0.1", () => res(s)); }); }
const WATCH = `(()=>{const M=window.__m={lcp:0,fcp:0,list:0,tbt:0,cards:0};
  new PerformanceObserver(l=>{for(const e of l.getEntries()){M.lcp=e.startTime;M.el=(e.element&&(e.element.id||e.element.className||e.element.tagName))||e.url}}).observe({type:"largest-contentful-paint",buffered:true});
  new PerformanceObserver(l=>{for(const e of l.getEntries())if(e.name==="first-contentful-paint")M.fcp=e.startTime}).observe({type:"paint",buffered:true});
  new PerformanceObserver(l=>{for(const e of l.getEntries())M.tbt+=Math.max(0,e.duration-50)}).observe({type:"longtask",buffered:true});
  const o=new MutationObserver(()=>{if(!M.list&&document.querySelector("#list article,#list .card,#list details")){o.disconnect();setTimeout(()=>{M.list=performance.now();M.at=performance.now()},0)}});o.observe(document,{childList:true,subtree:true})})()`;
(async () => {
  let srv = null, base = "https://freeafternoons.org/"; if (root) { srv = await serve(); base = `http://127.0.0.1:${srv.address().port}/`; }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fa-load-")), ch = spawn(CHROME, ["--headless=new", "--no-sandbox", "--remote-debugging-port=0", "--user-data-dir=" + dir, "--no-first-run", "about:blank"], { stdio: "ignore" });
  let port = 0; for (let i = 0; i < 100 && !port; i++) { await sleep(200); try { port = +fs.readFileSync(path.join(dir, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch (_) {} }
  const v = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(), ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let n = 0; const wait = {}, on = {};
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait[d.id]) { wait[d.id](d.result || d.error); delete wait[d.id]; } else if (d.method && on[d.sessionId]) on[d.sessionId](d.method, d.params); };
  const send = (method, params = {}, sessionId) => new Promise(r => { const id = ++n; wait[id] = r; ws.send(JSON.stringify({ id, method, params, sessionId })); });
  console.log("page".padEnd(10) + ["KB to list", "KB total", "first paint", "largest paint", "list ready", "blocked"].map(s => s.padStart(15)).join(""));
  const lines = await Promise.all(PAGES.map(async pg => { const rows = [];
    for (let k = 0; k < RUNS; k++) {
      const { browserContextId } = await send("Target.createBrowserContext"), { targetId } = await send("Target.createTarget", { url: "about:blank", browserContextId }), { sessionId: s } = await send("Target.attachToTarget", { targetId, flatten: true });
      const got = []; let t0 = 0, last = Date.now(); on[s] = (m, p) => { if (/^Network/.test(m)) last = Date.now(); if (m === "Network.requestWillBeSent" && !t0) t0 = p.timestamp; if (m === "Network.loadingFinished") got.push([p.timestamp, p.encodedDataLength]); };
      await send("Network.enable", {}, s); await send("Page.enable", {}, s); await send("Runtime.enable", {}, s);
      await send("Emulation.setDeviceMetricsOverride", { width: 412, height: 823, deviceScaleFactor: 1.75, mobile: true }, s);
      await send("Emulation.setCPUThrottlingRate", { rate: 4 }, s);
      await send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }, s);
      await send("Page.addScriptToEvaluateOnNewDocument", { source: WATCH }, s);
      await send("Page.navigate", { url: base + (pg === "/" ? "" : pg.replace(/^\//, "")) }, s);
      let M = null; const end = Date.now() + 60000; while (Date.now() < end) { await sleep(500); const r = await send("Runtime.evaluate", { expression: "window.__m", returnByValue: true }, s); M = r.result && r.result.value; if (M && M.list) break; }
      while (Date.now() < end && Date.now() - last < 2500) await sleep(250); M = (await send("Runtime.evaluate", { expression: "window.__m", returnByValue: true }, s)).result.value;
      const kb = f => got.filter(f).reduce((a, x) => a + x[1], 0) / 1024;
      rows.push([kb(x => (x[0] - t0) * 1000 <= M.list), kb(() => true), M.fcp, M.lcp, M.list, M.tbt, M.el]);
      delete on[s]; await send("Target.disposeBrowserContext", { browserContextId });
    }
    const c = i => med(rows.map(r => r[i])), sec = x => (x / 1000).toFixed(2) + " s";
    return pg.padEnd(10) + [c(0).toFixed(0), c(1).toFixed(0), sec(c(2)), sec(c(3)), sec(c(4)), sec(c(5))].map(x => x.padStart(15)).join("") + "   largest: " + [...new Set(rows.map(r => r[6]))].join(", ");
  })); lines.forEach(l => console.log(l));
  ws.close(); ch.kill(); if (srv) srv.close(); await sleep(500); try { fs.rmSync(dir, { recursive: true, force: true }); } catch (_) {} process.exit(0);
})();
