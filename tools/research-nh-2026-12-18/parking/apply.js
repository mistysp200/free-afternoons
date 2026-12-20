/* Applies the NH parking and pin research (out-*.json) to nh/places.js. Run from the project folder:
     node tools/research-nh-2026-12-18/parking/apply.js [--dry]
   - pk: the official parking line when a page gave one; otherwise the official street address ("29 School St, Hill."),
     the same convention Maine uses where nothing official describes parking. Never overwrites an existing pk.
   - pins: an approximate pin (pa) moves only when the official page gave coordinates, or, for buildings, when the official
     street address geocodes (Nominatim) to a house or building inside the named town. Trails, beaches and parks keep pa
     unless the page itself gave coordinates (an address is rarely where the trailhead lot is).
   - src gains the official page used. Geocodes are cached in geo-cache.json. Idempotent. */
const fs = require("fs"), path = require("path");
const D = __dirname, ROOT = path.join(D, "../../.."), F = path.join(ROOT, "nh/places.js"), DRY = process.argv.includes("--dry");
const CACHE_F = path.join(D, "geo-cache.json"), CACHE = fs.existsSync(CACHE_F) ? JSON.parse(fs.readFileSync(CACHE_F, "utf8")) : {};
const TOWNS = new Function(fs.readFileSync(path.join(ROOT, "nh/towns.js"), "utf8") + ";return NH_TOWNS")();
const OVR = JSON.parse(fs.readFileSync(path.join(D, "overrides.json"), "utf8")); /* hand-written lines, by place index */
const BUILDING = new Set(["library", "museum", "historic", "rec", "thrift", "arts", "game", "swim", "farm", "skate", "group", "camp", "market"]);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const km = (a, b) => { const R = Math.PI / 180, x = Math.sin((b[0] - a[0]) * R / 2) ** 2 + Math.cos(a[0] * R) * Math.cos(b[0] * R) * Math.sin((b[1] - a[1]) * R / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
const townKm = (t, ll) => { const ts = TOWNS.filter(x => x[0] === t); return ts.length ? Math.min(...ts.map(x => km(ll, [x[x.length - 2], x[x.length - 1]]))) : null; };
async function geocode(street, town) {
  const k = street + "|" + town; if (CACHE[k] !== undefined) return CACHE[k];
  await sleep(1100);
  const u = "https://nominatim.openstreetmap.org/search?" + new URLSearchParams({ format: "jsonv2", limit: "3", street, city: town, state: "New Hampshire", countrycodes: "us" });
  let res = [];
  try { res = await (await fetch(u, { headers: { "User-Agent": "free-afternoons-pin-check/1.0" } })).json(); } catch (e) { return null; }
  const hit = res.find(r => /house|building/.test(r.addresstype || "") || /house|building/.test(r.type || "")) || null;
  CACHE[k] = hit ? { ll: [+(+hit.lat).toFixed(5), +(+hit.lon).toFixed(5)], what: hit.addresstype + "/" + hit.type, name: hit.display_name } : null;
  fs.writeFileSync(CACHE_F, JSON.stringify(CACHE, null, 1));
  return CACHE[k];
}
/* "29 School St, Hill, NH 03243" -> street "29 School St", line "29 School St, Hill." */
function splitAddr(a, town) {
  const parts = a.replace(/\s+/g, " ").replace(/,?\s*(NH|New Hampshire)\b\.?\s*(\d{5}(-\d{4})?)?\s*$/i, "").split(",").map(s => s.trim()).filter(Boolean);
  const street = parts[0];
  const hasNum = /^\d+[A-Za-z]?\s/.test(street) || /^(Route|Rte\.?|NH|US)\s?\d/i.test(street);
  const place = parts.length > 1 ? parts[parts.length - 1] : town;
  return { street, hasNum, line: `${street}, ${place}.` };
}

(async () => {
  const lines = fs.readFileSync(F, "utf8").split("\n");
  const rows = fs.readdirSync(D).filter(f => /^out-\d+\.json$/.test(f)).flatMap(f => JSON.parse(fs.readFileSync(path.join(D, f), "utf8")));
  /* official fallback for libraries: the NH State Library's directory (read in a browser Dec 20, 2026; the page blocks scripts) */
  const DIR = JSON.parse(fs.readFileSync(path.join(D, "nhsl-directory.json"), "utf8")), DURL = "https://www.nhsl.dncr.nh.gov/services/library-directory";
  const ALIAS = { "Twin Mountain Public Library": "Twin Mt. Public", "Rodgers Memorial Library": "George H. & Ella M. Rodgers Memorial Library", "Manchester City Library West Branch": "West Manchester Branch Library",
    "Surry Reed Free Library": "Reed Free Library", "North Walpole Branch Library": "Walpole Town Library: North Walpole Branch", "Lebanon Public Library": "Lebanon Public Libraries" };
  const dnorm = s => s.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z]/g, "").replace(/publiclibrary|library|free|public|memorial|town/g, "");
  const PL = new Function(lines.join("\n") + ";return PLACES")();
  PL.forEach((p, i) => { if (p.ty !== "library" || p.same || p.gone) return;
    const d = DIR.find(x => x[0] === (ALIAS[p.n] || p.n)) || DIR.find(x => dnorm(x[0]) === dnorm(p.n)); if (!d) return;
    const town = /[,&]/.test(d[2]) ? p.t : d[2], street = d[1].replace(/^0+(\d)/, "$1").replace(/^(\d+), /, "$1 ");
    rows.push({ i, n: p.n, pkAddr: street + ", " + town, url: DURL, status: "ok", dir: true }); });
  const stat = { pk: 0, pkAddr: 0, pin: 0, pinKept: 0, skip: 0, noLine: [] };
  for (let r of rows) {
    const li = r.i + 2; /* line 1 is the comment, line 2 "const PLACES=[" */
    if (!lines[li] || !lines[li].startsWith(`{n:${JSON.stringify(r.n)},`)) { console.log("name mismatch, skipped:", r.i, r.n); stat.skip++; continue; }
    const p = new Function("return " + lines[li].replace(/,\s*$/, ""))();
    if (OVR[r.i] && !r.dir) { const v = [].concat(OVR[r.i]); r = { ...r, pk: v[0], url: v[1] || r.url, status: "ok" }; p.pk = ""; }
    if (r.status !== "ok") { if (!p.pk) stat.noLine.push(`${r.i} ${p.n} (${r.status}: ${r.why || ""})`); continue; }
    const url = /^https:\/\//.test(r.url || "") ? r.url : null; let changed = false;
    const addr = r.pkAddr || r.addr, A = addr ? splitAddr(addr, p.t) : null;
    if (!p.pk) {
      if (r.pk) { p.pk = r.pk.trim(); stat.pk++; changed = true; }
      else if (A && A.hasNum && p.ty !== "group") { p.pk = A.line; stat.pkAddr++; changed = true; }
      else stat.noLine.push(`${r.i} ${p.n} (address without a street number: ${addr || "none"})`);
    }
    if (p.pa) {
      let ll = null, how = "";
      if (typeof r.lat === "number" && typeof r.lng === "number" && /^https:\/\//.test(r.pinFrom || "")) { ll = [r.lat, r.lng]; how = "page"; }
      else if (A && A.hasNum && BUILDING.has(p.ty)) { const g = await geocode(A.street, p.t); if (g) { ll = g.ll; how = "geocode " + g.what; } }
      const d = ll && townKm(p.t, ll);
      if (ll && d != null && d < 10) { p.ll = ll; delete p.pa; stat.pin++; changed = true; console.log(`pin  ${p.n}: ${ll} (${how}, ${d.toFixed(1)} km from ${p.t})`); }
      else { stat.pinKept++; if (ll) console.log(`kept ${p.n}: candidate ${ll} is ${d == null ? "in an unknown town" : d.toFixed(1) + " km from " + p.t}`); }
    }
    if (changed && url && !(p.src || []).includes(url)) p.src = [...(p.src || []), url];
    if (changed) lines[li] = "{" + Object.entries(p).map(([k, v]) => k + ":" + JSON.stringify(v)).join(",") + "},";
  }
  if (!DRY) fs.writeFileSync(F, lines.join("\n"));
  console.log(DRY ? "(dry run)" : "written", JSON.stringify({ ...stat, noLine: stat.noLine.length }));
  stat.noLine.forEach(x => console.log("  no line: " + x));
})();
