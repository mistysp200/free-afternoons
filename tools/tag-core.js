// node tools/tag-core.js [dir] [--write] [--show key] : tags places with subject areas in a "cs" field (the region's CORE in places.js).
// Maine (dir "."): the core home-instruction subjects (20-A MRSA §5001-A(3)). North Jersey (nnj) and New Hampshire (nh): the same general subjects without Maine Studies. Alberta (reddeer): Math and Health only.
// Rules use the place's own topics, type, listing text and "sp" program lines only; nothing is guessed. Dry run unless --write. Idempotent.
// Math counts chess clubs, LEGO, robotics, coding and STEM (the owner's call, Dec 16 2026). NOT lists names whose text trips a rule by accident.
const fs = require("fs"), path = require("path");
const dir = process.argv.slice(2).find(a => !a.startsWith("--") && process.argv[process.argv.indexOf(a) - 1] !== "--show") || ".";
const file = path.join(__dirname, "..", dir, "places.js"), src = fs.readFileSync(file, "utf8");
const { PLACES } = new Function(src + ";return {PLACES}")();
const txt = p => [p.ed, p.tip, p.hsp, ...(p.hu || [])].filter(x => typeof x === "string").join(" ");
const has = (p, ...k) => k.some(x => (p.tp || []).includes(x));
const sp = (p, k) => (p.sp || []).some(x => x[0] === k);
const NOT = { math: new Set(["Goodie's Beach", "Cherryfield Public Library", "Thompson Free Library (Homeschool Drop-in)", "Strand Theatre"]), hlth: new Set() };
const RULES = {
  ela: p => has(p, "lit") || /\b(literacy|poetry|poet|storytime|story time|writing workshops?|author talks?|summer reading|book club)\b/i.test(txt(p)),
  math: p => sp(p, "math") || !NOT.math.has(p.n) && (/\b(math|mathematics|mathematical|geometry|arithmetic|fractions|chess clubs?|robotics|coding)\b/i.test(txt(p)) || /\b(STEM|STEAM|LEGO|Lego|Legos)\b/.test(txt(p))),
  sci: p => has(p, "eng", "geo", "space", "marine", "eco", "animals", "bot"),
  soc: p => has(p, "hist", "ind", "geog") || (has(p, "civ") && /\b(government|civic|civics|legislat\w*|courthouse|court|elections?|democracy|town hall|state house|first responders?|community helpers?|economy|economic)\b/i.test(txt(p))),
  phys: p => has(p, "pe"),
  hlth: p => sp(p, "hlth") || !NOT.hlth.has(p.n) && /\b(nutrition (class|classes|program|programs|education|lessons?)|healthy (eating|food|living|habits)|health education|first aid|mental health|cooking (class|classes|lessons?)|babysitt(ing|er)|home alone course|safe sitter)\b/i.test(txt(p)),
  libs: p => p.ty === "library" || /\blibrary skills\b/i.test(txt(p)),
  fine: p => has(p, "art", "perf"),
  mest: p => has(p, "ind") || (has(p, "hist", "geog") && /\b(Maine|Wabanaki|Penobscot|Passamaquoddy|Maliseet|Micmac|Abenaki|Acadian|lobster|shipbuilding|logging|lighthouses?)\b/i.test(txt(p))),
  comp: p => /\b(coding|programming|robotics|3D[- ]print\w*|makerspace|maker space|digital media|technology lab|computer (class|classes|lab|skills|science|programming|camp|basics))\b/i.test(txt(p)),
};
const ORDER = Object.keys(RULES).filter(k => dir === "." || (dir === "nnj" || dir === "nh" ? k !== "mest" : k === "math" || k === "hlth")), counts = {}, tagged = new Map();
for (const p of PLACES) { if (p.same || p.gone) continue; const cs = ORDER.filter(k => RULES[k](p)); if (cs.length) tagged.set(p.n, cs); for (const k of cs) counts[k] = (counts[k] || 0) + 1; }
const show = process.argv.indexOf("--show") > -1 ? process.argv[process.argv.indexOf("--show") + 1] : null;
if (show) for (const p of PLACES) if (!p.same && !p.gone && ORDER.includes(show) && RULES[show](p)) console.log(" -", p.n, "|", (p.tp || []).join(","), "|", p.ty);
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
