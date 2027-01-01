/* Town rec and sports: who runs kids' sports in each town. tools/town-rec.json holds it, one block per site (me, nh, nnj, reddeer, vt):
     "Town": { by: who runs it, kind: "own" | "regional" | "neighbor" | "league" | "school" | "y", serves: [towns it takes], sports: [...],
               url: official sign-up or sports page, listing: the place in places.js (when there is one), checked }
   Two towns with one name are told apart by county, "Union (Hunterdon)". A listing named here also carries rec:1 in places.js, for the
   "Town rec" chip in Sports & clubs.
     node tools/town-rec.js    writes <site>/rec.js, that site's towns only: window.REC = { "Town": [who (a sentence start), sports, url, listing or 0] }
                               The page fetches it when Sports & clubs opens. check.js runs this before stamp-assets.
   Stops when a named listing has closed, moved or lacks rec:1. build-towns.js takes the same data from here for the town pages. */
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, "..");
const SITES = { me: ["", "ME_TOWNS"], nh: ["nh", "NH_TOWNS"], nnj: ["nnj", "NJ_TOWNS"], reddeer: ["reddeer", "AB_TOWNS"], vt: ["vt", "VT_TOWNS"] };
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "town-rec.json"), "utf8"));
/* one name per sport, whatever each town's page calls it */
const SAME = { "t-ball": "T-ball", "tee ball": "T-ball", "tee-ball": "T-ball", cheer: "cheerleading", cheering: "cheerleading", "basketball cheer": "cheerleading", "competition cheer": "cheerleading",
  track: "track and field", "multisport": "multi-sport", "multi sports": "multi-sport", "multi-sports": "multi-sport", "ice skating": "skating", ultimate: "ultimate frisbee", taekwondo: "tae kwon do",
  "swim team": "swimming", "softball clinic": "softball", "tackle football": "football", "Sportball multi-sport": "multi-sport" };
const sportsOf = e => { const a = [...new Set(e.sports.map(s => SAME[s] || s))]; return a.includes("ice hockey") ? a.filter(s => s !== "hockey") : a; };
const list = a => a.length < 2 ? a.join("") : a.length === 2 ? a.join(" and ") : a.slice(0, -1).join(", ") + ", and " + a[a.length - 1];
const the = by => /^(Volunteer|Local|Private|Shared|Other|the|City of|Town of|Township of|Borough of|Lacombe County|Chester-Mendham)\b/i.test(by) || /^[^,]*('s |independent|Recreation with)/.test(by) || !/(Department|YMCA|YWCA|League|Association|Committee|Commission|Council|Clubs?|leagues|Program|Organization|Center|Centre|Society|PAL)( \([^)]*\))?( (of|in) [\w ]+)?$/.test(by.split(/,| and (?=[A-Z])/)[0]) ? by.replace(/^(Volunteer|Local|Private|Shared|Other)\b/, m => m.toLowerCase()).replace(/^(City|Town|Township|Borough) of/, "the $&") : "the " + by;
/* "Freeport kids play through RSU5 Community Programs." for a shared program; "Run by Augusta Parks & Recreation." for a town's own */
const who = (town, e, own) => own && e.kind === "own" ? `Run by ${the(e.by)}.` : `${town} kids play through ${the(e.by)}.`;
/* every town of a site: its own entry, or the entry of a program that says it takes that town */
function towns(site) {
  const [dir, tv] = SITES[site], bad = [], read = f => fs.readFileSync(path.join(ROOT, dir, f), "utf8"), T = DATA[site] || {}, out = {};
  const P = new Function(read("places.js") + ";return PLACES")(), TW = new Function(read("towns.js") + ";return " + tv)(), by = new Map(P.map(p => [p.n, p]));
  const names = new Map(); TW.forEach(t => names.set(t[0], [...(names.get(t[0]) || []), t[1]]));
  const key = k => names.has(k) || /^(.+) \((.+)\)$/.test(k) && (names.get(RegExp.$1) || []).includes(RegExp.$2);
  for (const [t, e] of Object.entries(T)) {
    if (!key(t)) continue;                                                       // a town the location box doesn't offer (a few in Alberta)
    if (names.has(t) && names.get(t).length > 1) bad.push(`${site}: there is more than one ${t}; say which, "${t} (${names.get(t)[0]})"`);
    if (!/^https?:\/\//.test(e.url)) bad.push(`${site}: ${t} needs a web address`);
    if (e.listing) { const p = by.get(e.listing); if (!p || p.gone || p.same) bad.push(`${site}: ${t} names "${e.listing}", which is ${p ? "closed or merged" : "not listed"}; fix the town in tools/town-rec.json`); else if (!p.rec) bad.push(`${site}: ${e.listing} needs rec:1 in places.js`); }
    out[t] = { ...e, town: t.replace(/ \(.+\)$/, ""), own: true };
  }
  for (const [t, e] of Object.entries(T)) for (const s of e.serves || []) if (!Object.keys(out).some(k => k === s || k.startsWith(s + " (")) && names.has(s) && names.get(s).length === 1) out[s] = { ...e, town: s, own: false };
  if (bad.length) throw new Error("town rec:\n" + bad.join("\n"));
  for (const e of Object.values(out)) { e.sports = sportsOf(e); if (e.sports.length === 1 && e.by.toLowerCase().includes(e.sports[0])) e.sports = [];   // not "Sanborn Community Basketball. Basketball."
    e.who = who(e.town, e, e.own); }
  return out;
}
module.exports = { towns, list };
if (require.main === module) {
  const said = [];
  for (const s of Object.keys(SITES)) {
    const T = towns(s), rows = Object.keys(T).sort().map(k => JSON.stringify(k) + ":" + JSON.stringify([T[k].who, T[k].sports.length ? list(T[k].sports) : "", T[k].url, T[k].listing || 0]));
    const txt = "/* Written by tools/town-rec.js from tools/town-rec.json. Don't edit. */\nwindow.REC={\n" + rows.join(",\n") + "\n};\n", f = path.join(ROOT, SITES[s][0], "rec.js");
    if (!fs.existsSync(f) || fs.readFileSync(f, "utf8").replace(/\r\n?/g, "\n") !== txt) fs.writeFileSync(f, txt);
    said.push(`${s} ${rows.length}`);
  }
  console.log("Town rec by town: " + said.join(", "));
}
