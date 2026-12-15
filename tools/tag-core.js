// node tools/tag-core.js [--write] [--show key] : tags Maine places with the core home-instruction subjects (20-A MRSA §5001-A(3)) in a "cs" field.
// Rules use the place's own topics, type and listing text only; nothing is guessed. Dry run unless --write. Idempotent.
const fs = require("fs"), path = require("path");
const file = path.join(__dirname, "..", "places.js"), src = fs.readFileSync(file, "utf8");
const { PLACES } = new Function(src + ";return {PLACES}")();
const txt = p => [p.ed, p.tip, p.hsp, ...(p.hu || [])].filter(x => typeof x === "string").join(" ");
const has = (p, ...k) => k.some(x => (p.tp || []).includes(x));
const RULES = {
  ela: p => has(p, "lit") || /\b(literacy|poetry|poet|storytime|story time|writing workshops?|author talks?|summer reading|book club)\b/i.test(txt(p)),
  math: p => /\b(math|mathematics|mathematical|geometry|arithmetic|fractions)\b/i.test(txt(p)),
  sci: p => has(p, "eng", "geo", "space", "marine", "eco", "animals", "bot"),
  soc: p => has(p, "hist", "ind", "geog") || (has(p, "civ") && /\b(government|civic|civics|legislat\w*|courthouse|court|elections?|democracy|town hall|state house|first responders?|community helpers?|economy|economic)\b/i.test(txt(p))),
  phys: p => has(p, "pe"),
  hlth: p => /\b(nutrition|nutritious|healthy (eating|food|living|habits)|health education|wellness|first aid|mental health|farm[- ]to[- ](table|school)|cooking (class|classes|lessons?))\b/i.test(txt(p)),
  libs: p => p.ty === "library" || /\blibrary skills\b/i.test(txt(p)),
  fine: p => has(p, "art", "perf"),
  mest: p => has(p, "ind") || (has(p, "hist", "geog") && /\b(Maine|Wabanaki|Penobscot|Passamaquoddy|Maliseet|Micmac|Abenaki|Acadian|lobster|shipbuilding|logging|lighthouses?)\b/i.test(txt(p))),
  comp: p => /\b(coding|programming|robotics|3D[- ]print\w*|makerspace|maker space|digital media|technology lab|computer (class|classes|lab|skills|science|programming|camp|basics))\b/i.test(txt(p)),
};
const ORDER = Object.keys(RULES), counts = {}, tagged = new Map();
for (const p of PLACES) { if (p.same || p.gone) continue; const cs = ORDER.filter(k => RULES[k](p)); if (cs.length) tagged.set(p.n, cs); for (const k of cs) counts[k] = (counts[k] || 0) + 1; }
const show = process.argv.indexOf("--show") > -1 ? process.argv[process.argv.indexOf("--show") + 1] : null;
if (show) for (const p of PLACES) if (!p.same && !p.gone && RULES[show](p)) console.log(" -", p.n, "|", (p.tp || []).join(","), "|", p.ty);
console.log(JSON.stringify(counts), "places tagged:", tagged.size);
if (process.argv.includes("--write")) {
  let n = 0;
  const out = src.split("\n").map(line => {
    const m = line.match(/^\{n:("(?:[^"\\]|\\.)*")/); if (!m) return line;
    const name = JSON.parse(m[1]), cs = tagged.get(name); line = line.replace(/,cs:\[[^\]]*\]/, "");
    if (!cs) return line;
    if (!/,tp:\[[^\]]*\]/.test(line)) throw new Error("no tp field: " + name);
    n++; return line.replace(/(,tp:\[[^\]]*\])/, `$1,cs:${JSON.stringify(cs)}`);
  }).join("\n");
  fs.writeFileSync(file, out); console.log("wrote cs on", n, "places");
}
