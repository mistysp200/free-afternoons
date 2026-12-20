// Fetch a page and print its readable text (for checking hours, prices and facts on a place's own site).
// Usage: node research/np14/fetch.js <url> [--grep "hours|open|admission"] [--max 6000] [--links]
// PDFs: printed through pdftotext when it is installed with Git.
"use strict";
const { execFileSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
const args = process.argv.slice(2), url = args[0];
const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const grep = opt("--grep"), max = +(opt("--max") || 6000), links = args.includes("--links");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const ent = s => s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#8211;|&ndash;/g, "–").replace(/&#8212;|&mdash;/g, "—").replace(/&#8217;|&rsquo;/g, "’").replace(/&#039;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (m, d) => String.fromCharCode(+d));
async function get(u) {
  try {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 25000);
    const r = await fetch(u, { headers: { "User-Agent": UA, "Accept-Language": "en" }, redirect: "follow", signal: ctl.signal }); clearTimeout(t);
    const buf = Buffer.from(await r.arrayBuffer());
    return { status: r.status, final: r.url, type: r.headers.get("content-type") || "", buf };
  } catch (e) {
    try { const out = execFileSync("curl", ["-sL", "-m", "25", "-A", UA, "-w", "\n__STATUS__%{http_code} %{url_effective}", u], { maxBuffer: 5e7 }); const s = out.toString("latin1"), i = s.lastIndexOf("\n__STATUS__"); const [st, fin] = s.slice(i + 11).split(" "); return { status: +st, final: fin, type: "", buf: out.slice(0, i) }; }
    catch (e2) { return { status: 0, final: u, type: "", buf: Buffer.from(""), err: String(e.message || e) }; }
  }
}
(async () => {
  const r = await get(url);
  console.log(`STATUS ${r.status} ${r.final}${r.err ? " ERROR " + r.err : ""}`);
  let text;
  if (/pdf/i.test(r.type) || r.buf.slice(0, 4).toString() === "%PDF") {
    const f = path.join(os.tmpdir(), "np14-" + Date.now() + ".pdf"); fs.writeFileSync(f, r.buf);
    try { text = execFileSync("C:/Program Files/Git/ucrt64/bin/pdftotext.exe", ["-layout", f, "-"]).toString(); } catch (e) { text = "(pdf: could not read)"; }
  } else {
    let h = r.buf.toString("utf8");
    if (args.includes("--coords")) { // map coordinates written in the page: Google Maps links and embeds, JSON-LD geo, data attributes
      const raw = h.replace(/\\u0026/g, "&").replace(/&amp;/g, "&"), seen = new Set(), pats = [
        [/@(-?\d{1,3}\.\d{4,}),(-?\d{1,3}\.\d{4,})/g, "maps @lat,lng"], [/[?&](?:q|ll|query|destination|daddr|center|sll)=(-?\d{1,3}\.\d{4,})(?:,|%2C)\s*(-?\d{1,3}\.\d{4,})/gi, "maps link parameter"],
        [/!3d(-?\d{1,3}\.\d{4,})!4d(-?\d{1,3}\.\d{4,})/g, "maps embed place marker"], [/!2d(-?\d{1,3}\.\d{4,})!3d(-?\d{1,3}\.\d{4,})/g, "maps embed centre (lng,lat)"],
        [/"latitude"\s*:\s*"?(-?\d{1,3}\.\d{4,})"?\s*,\s*"longitude"\s*:\s*"?(-?\d{1,3}\.\d{4,})/g, "JSON-LD geo"], [/data-lat(?:itude)?="(-?\d{1,3}\.\d{4,})"[^>]*data-(?:lng|lon|longitude)="(-?\d{1,3}\.\d{4,})"/g, "data attributes"]];
      for (const [re, what] of pats) for (const m of raw.matchAll(re)) { let [a, b] = [m[1], m[2]]; if (/lng,lat/.test(what)) [a, b] = [b, a]; const k = a + "," + b; if (!seen.has(k)) { seen.add(k); const i = m.index; console.log(`COORD ${a}, ${b}  (${what}) …${raw.slice(Math.max(0, i - 60), i + 40).replace(/\s+/g, " ")}…`); } }
      if (!seen.size) console.log("COORD none found in the page");
    }
    const title = (/<title[^>]*>([\s\S]*?)<\/title>/i.exec(h) || [])[1]; console.log("TITLE " + ent((title || "").trim()));
    if (links) { const seen = new Set(); for (const m of h.matchAll(/<a[^>]+href="([^"#]+)"[^>]*>([\s\S]*?)<\/a>/gi)) { const t = ent(m[2].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim(); let u; try { u = new URL(m[1], r.final).href; } catch (e) { continue; } if (seen.has(u) || !t) continue; seen.add(u); if (/hour|visit|contact|about|program|calendar|event|kid|child|youth|story|admission|price|rate|fee|skate|schedule|season|plan|direction|park|faq|info/i.test(t + u)) console.log("LINK " + t.slice(0, 60) + " -> " + u); } }
    h = h.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");
    text = ent(h.replace(/<(br|\/p|\/div|\/li|\/tr|\/h\d|\/td|\/th)[^>]*>/gi, "\n").replace(/<[^>]+>/g, " ")).replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
  }
  if (grep) { const re = new RegExp(grep, "i"), L = text.split("\n"); const keep = new Set(); L.forEach((l, i) => { if (re.test(l)) for (let j = Math.max(0, i - 1); j <= Math.min(L.length - 1, i + 2); j++) keep.add(j); }); text = [...keep].sort((a, b) => a - b).map(i => L[i]).join("\n"); }
  console.log(text.slice(0, max));
})();
