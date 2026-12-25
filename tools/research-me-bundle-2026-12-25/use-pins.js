/* Join looked-up pins to the bundle's places or food. Changes no site file.
     node tools/research-me-bundle-2026-12-25/use-pins.js places   (or: food)
   Reads research/pins/local/me-lookup-<which>.json (from lookup.js) and writes research/me-bundle-<which>.json, ready for add-places.js or food-append.js.
   high: used. medium: used and printed as LOOK. rough: used with pa:1 (the "Approximate pin" note).
   low or miss, or over a mile from its street address: a trailhead point printed on the trail's own page (trailhead-points.json) is used with pa:1; otherwise the row is LEFT OUT.
   A food row that already has a pin (it sits at a place on the site) keeps it.
   Your own decisions go in research/me-bundle-choices.json, and win: {"Name | Town": "drop" | "approx" | "exact" | {"ll":[lat,lon],"pa":1}}. An ll may only be copied from a lookup.js answer. */
const fs = require("fs"), path = require("path"), which = process.argv[2]; if (!/^(places|food)$/.test(which)) { console.log("Say places or food"); process.exit(1); }
const rd = f => JSON.parse(fs.readFileSync(f, "utf8")), here = f => path.join(__dirname, f), key = o => o.n + " | " + o.t;
const mi = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 7917.6 * Math.asin(Math.sqrt(x)); };
const L = rd(here(which === "food" ? "food/picks.json" : "places.json")), R = new Map(rd(`research/pins/local/me-lookup-${which}.json`).map(r => [key(r), r])), C = fs.existsSync("research/me-bundle-choices.json") ? rd("research/me-bundle-choices.json") : {};
if (which === "food") { const nh = "research/pins/local/nh-lookup-food-nh.json"; if (fs.existsSync(nh)) for (const r of rd(nh)) R.set(key(r), r); }
const T = new Map(which === "food" ? [] : rd(here("trailhead-points.json")).map(p => [key(p), p.pt])), out = [], no = [], look = [], n = { exact: 0, approx: 0 };
for (const p of L) {
  const k = key(p), c = C[k], r = R.get(k) || { conf: "miss", why: "not in the lookup" }, pt = T.get(k), ref = pt || (p.near && p.nearSrc === "census" ? p.near : null); let ll, pa;
  if (c === "drop") { no.push(k + ": your choice"); continue; }
  if (c && c.ll) { ll = c.ll; pa = c.pa; }
  else if (p.ll) { ll = p.ll; pa = p.pa; }
  else if (r.new && (/^(high|medium|rough)$/.test(r.conf) || c === "approx" || c === "exact")) { ll = r.new; pa = c === "approx" ? 1 : c === "exact" ? 0 : r.conf === "high" ? 0 : r.conf === "rough" ? 1 : p.pa || 0; if (!c && r.conf !== "high") look.push(`${r.conf}: ${k}: ${r.what || ""}; ${r.note || ""}`);
    if (!c && ref && mi(ll, ref) > 1) { const far = `FAR, ${mi(ll, ref).toFixed(1)} mi from ${pt ? "the trail page's own point" : "the street address"}: ${k}`; if (!pt) { no.push(far); continue; } look.push(far + " (used the trail page's point)"); ll = pt; pa = 1; }
    else if (!c && ref && mi(ll, ref) > 0.5) look.push(`FAR (${mi(ll, ref).toFixed(1)} mi from ${pt ? "the trail page's own point" : "the street address"}): ${k}`); }
  else if (pt) { ll = pt; pa = 1; look.push("trail page's point: " + k); }
  else { no.push(`${k}: ${r.conf}, ${r.why || r.note || ""} | ${p._pin || p.addr || ""}`); continue; }
  const o = { ...p, ll: ll.map(x => +x.toFixed(5)) }; delete o.pa; if (pa) o.pa = 1; n[pa ? "approx" : "exact"]++; out.push(o);
}
fs.writeFileSync(`research/me-bundle-${which}.json`, "[\n" + out.map(x => JSON.stringify(x)).join(",\n") + "\n]\n");
console.log(look.length ? "LOOK at these " + look.length + ":\n" + look.join("\n") : "Nothing to look at"); console.log(no.length ? "\nLEFT OUT " + no.length + ":\n" + no.join("\n") : "\nNone left out"); console.log(`\n${out.length} of ${L.length} ${which} ready: ${n.exact} exact, ${n.approx} approximate. Wrote research/me-bundle-${which}.json`);
