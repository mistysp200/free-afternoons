/* Which Maine places go on which topic page. Everything comes from the tags and text in places.js; the words are in tools/topic-pages.json.
   build-topics.js writes the pages, build-towns.js links each town to the topics it has places on.
     in    which listings belong
     fact  the short line beside a name (cost, months, dog rule, crops …)
     only  hand-checked ids, for a topic no tag covers (sledding). `not` holds listings that mention it but are no place to do it.
           A listing that mentions it and is on neither list is reported by build-topics.js, so new ones get looked at. */
const { fs, path, live, index, cost, isFree, months, slugify, miles, TOWN, SLUGS, c } = require("./page-bits.js");
const MIN = 12;                                                                // fewer than this is a thin page: it isn't made
const M3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const flag = (p, f) => (p.f || "").split(" ").includes(f), join = a => a.filter(Boolean).join(" · ");
const set = s => new Set(s.split(" "));

/* library passes: place name → how many libraries lend one, and on what terms */
const PASS = new Map(); c.__L.forEach(l => l.at.forEach(n => PASS.set(n, { n: l.libs.length, l: l.l })));
const passFact = p => { const x = PASS.get(p.n), libs = x.n === 1 ? "1 library" : `${x.n} libraries`; return `${x.l === "free" ? "Free with a pass" : x.l === "reduced" ? "Reduced price with a pass" : "Pass"} from ${libs}`; };
const dogFact = p => { const [k, s] = p.dg, t = (s || "").trim().replace(/\.$/, ""); return k === "yes" ? t || "Dogs welcome" : !t ? "On leash" : /leash/i.test(t) ? t : `On leash. ${t}`; };
const mon = r => { const [a, b] = r.split("-").map(Number); return !b || a === b ? M3[a - 1] : `${M3[a - 1]} to ${M3[b - 1]}`; };
const cropFact = p => (p.cr || []).map(([n, r]) => `${n} ${mon(r)}`).join(", ");

const SLED = set("p35 p52 p85 p136 p172 p318 p519 p530 p658 p679 p688 p1014 p1390 p1391 p1396 p1495 p1532 p1615 p1819 p1820 p1821 p1822 p1825 p1826 p1828 p1829 p2177 p2601");
const NOTSLED = set("p889 p940 p1782 p1995 p2404 p2627");                            // same hill as p136, p688 and p1826; two youth programs
const PROGRAM = set("p72 p75 p76 p192 p361 p364 p1371 p1896 p1909 p1910 p1970"); // indoor, but classes, teams or a brewery, not somewhere to walk in with kids
const NOPLAY = set("p535 p1624");                                              // the text only mentions a playground somewhere near
const PLAYWORD = /play ?(ground|scape|structure|area|set)|play equipment/i;

const RULES = {
  "free": { in: p => isFree(p) && !flag(p, "pyo") && !["trail", "play", "library", "game", "camp"].includes(p.ty), fact: p => join([cost(p) === "Free" ? "" : cost(p), months(p.m)]) },
  "sledding": { only: SLED, not: NOTSLED, word: /sledd|toboggan|snow ?tub/i, fact: p => join([p.ty === "rec" ? months(p.m) : "", cost(p)]) },
  "rainy-day": { in: p => p.s === "in" && ["museum", "historic", "rec", "skate", "swim", "play"].includes(p.ty) && !PROGRAM.has(p.id), fact: p => join([cost(p), months(p.m)]) },
  "library-passes": { in: p => PASS.has(p.n), fact: passFact },
  "dog-friendly-trails": { in: p => p.ty === "trail" && p.dg && p.dg[0] !== "no", fact: dogFact },
  "playgrounds": { in: p => p.s !== "in" && !NOPLAY.has(p.id) && (flag(p, "playground") || (p.ty === "play" && PLAYWORD.test(`${p.n} ${p.ed} ${p.tip}`))), fact: p => cost(p) },
  "pick-your-own": { in: p => flag(p, "pyo"), fact: cropFact },
  "homeschool-programs": { in: p => p.hsp && !flag(p, "hsrecheck"), fact: p => c.__K[p.ty] || "" },
};

const WORDS = JSON.parse(fs.readFileSync(path.join(__dirname, "topic-pages.json"), "utf8"));
/* villages and islands that aren't in towns.js take the county of the nearest town that is */
const county = p => { if (/^Across Maine/.test(p.t)) return "Statewide"; if (TOWN.has(p.t)) return TOWN.get(p.t).county; let best = null, d = 1e9; for (const t of TOWN.values()) { const m = miles(p.ll, t.ll); if (m < d) { d = m; best = t; } } return best.county; };
const pool = live.filter(p => index(p) && !p.st && SLUGS[p.id]), all = [];
for (const [slug, w] of Object.entries(WORDS)) { const r = RULES[slug]; if (!r) throw new Error(`topic-pages.json has "${slug}", which has no rule in topic-rules.js`);
  all.push({ slug, ...w, ...r, ps: pool.filter(p => r.only ? r.only.has(p.id) : r.in(p)) }); }
const topics = all.filter(x => x.ps.length >= MIN), thin = all.filter(x => x.ps.length < MIN);
const unsorted = topics.filter(x => x.only).flatMap(x => pool.filter(p => x.word.test(`${p.n} ${p.ed} ${p.tip} ${p.hs}`) && !x.only.has(p.id) && !x.not.has(p.id)).map(p => `${x.slug}: ${p.n} (${p.id}) mentions it; add it to the list or the "not" list in tools/topic-rules.js`));
module.exports = { topics, thin, unsorted, county, PASS, slugify };
