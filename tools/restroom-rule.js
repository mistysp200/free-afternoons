"use strict";
/* Restrooms by common sense (owner, Dec 25, 2026), on all four sites. Sets the "bath" flag by kind of place, no web reading.
   Yes without a source: libraries, staffed museums, indoor pools, ice arenas, bowling, trampoline parks, theaters, ski areas,
   water parks and Goodwill stores; also roller rinks, drive-ins, climbing gyms and arcades (owner, later the same day).
   Still needs an official source: trails, playgrounds, beaches, farms, one-room historic sites, other thrift shops, and
   anything else not named above.
   An official "no" always wins: "no restrooms" in the listing's own text, or tools/research-restrooms-2026-12-15/no-restrooms.json.
   A place that already has the flag is never touched.

     node tools/restroom-rule.js           lists what the rule would add (check.js runs this and says when something is waiting)
     node tools/restroom-rule.js --write   adds the flags, and records them in tools/restroom-assumed.json

   restroom-assumed.json tells an assumed yes from a sourced one: if an official page later says there are none, take the
   flag off and write "No restrooms" in hu. Libraries, museums, Goodwills, indoor pools and rinks go by type; bowling,
   trampolines and water parks by name; theaters, ski areas, college arenas and the rest by YES below. A new place the rule
   should cover but can't tell by itself goes in YES; one it should leave alone goes in HOLD with the reason. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, ".."), DIRS = { me: ".", nh: "nh", nj: "nnj", ab: "reddeer", vt: "vt" };
const LEDGER = path.join(__dirname, "restroom-assumed.json");

const YES = {
  me: ["The Theater Project", "Chocolate Church Arts Center", "Portland Stage", "Lyric Music Theater", "Waterville Opera House", "The Public Theatre", "Strand Theatre", "Hackmatack Playhouse", "The Portland Players", "The Center Theatre", "Johnson Hall Performing Arts Center", "Camden Opera House", "RFA Lakeside Theater", "Eastport Arts Center", "Leura Hill Eastman Performing Arts Center", "Mayo Street Arts",
    "Mt. Abram Ski Area", "Titcomb Mountain", "Pleasant Mountain", "Sunday River", "Lonesome Pine Trails", "Big Moose Mountain", "Spruce Mountain Ski Slope", "New Hermon Mountain Tubing Park", "Sugarloaf Snow Tubing", "Quoggy Jo Ski Center", "Baker Mountain Ski Area", "Saddleback Mountain", "Sugarloaf Mountain",
    "Spare Time Portland", "Sammi's Family Entertainment Center", "Newport Entertainment Center", "Ellsworth Candlepin Alley",
    "Bath Area Family YMCA", "Penobscot Bay YMCA", "Mount Desert Island YMCA", "Old Town-Orono YMCA", "Piscataquis Area Community Center (youth programs)",
    "Cross Insurance Arena", "Sidney J. Watson Arena", "Harold Alfond Sports Arena", "USM Ice Arena (Huskies hockey)", "Harold Alfond Forum", "Underhill Arena", "Harold Alfond Athletics and Recreation Center",
    "Old Fort Western", "Boothbay Railway Village", "Washburn-Norlands Living History Center", "Museums of Old York", "General Henry Knox Museum (Montpelier)", "Children's Museum of Aroostook County"],
  nh: ["Seacoast Repertory Theatre", "Flying Monkey Performance Center", "Rochester Opera House", "Andy's Summer Playhouse",
    "Cranmore Tubing Park", "Black Mountain", "Abenaki Ski Area", "Granite Gorge snow tubing", "Bretton Woods snow tubing", "Whaleback Mountain", "McIntyre Ski Area and tubing hill", "Storrs Hill Ski Area", "Dartmouth Skiway", "Cannon Mountain", "Waterville Valley Resort", "King Pine Ski Area", "Pats Peak Ski Area", "Ragged Mountain Resort", "Tenney Mountain Resort", "Loon Mountain Resort", "Gunstock Mountain Resort", "Bretton Woods Ski Area", "Cranmore Mountain Resort", "The Vets (Veterans Memorial Recreation Area)", "Campton Mountain Ski Area", "Arrowhead Recreation Area",
    "Funspot", "Waterville Alley and Arcade", "Merrimack Ten Pin Center", "FunWorld",
    "New Hampshire Farm Museum", "Remick Country Doctor Museum & Farm", "The Fort at No. 4", "Canterbury Shaker Village"],
  nj: ["bergenPAC", "Brundage Park Playhouse",
    "Mountain Creek Resort", "Campgaw Mountain Ski Area and Snow Tubing", "Big SNOW American Dream (SNOW Play and Tubing)",
    "T-Bowl", "Pin Street at Warwick", "Quinnz Pinz", "The Funplex East Hanover", "The Castle Fun Center",
    "Launch Riverdale", "Rock 'N' Air Adventure Park", "Dorney Park and Wildwater Kingdom", "Lehigh Valley Phantoms (PPL Center)",
    "Lambert Castle Museum", "Liberty Hall Museum", "Red Mill Museum Village", "Museum Village", "Statue of Liberty National Monument and Ellis Island"],
  ab: ["Rosebud Theatre", "Red Deer Polytechnic Arts Centre", "Jeanne & Peter Lougheed Performing Arts Centre", "Southern Alberta Jubilee Auditorium", "Northern Alberta Jubilee Auditorium", "StoryBook Theatre (Beddington Theatre Arts Centre)",
    "Snow Valley Ski Club", "Rabbit Hill Snow Resort", "WinSport Servus Tube Park (Canada Olympic Park)", "Sunridge Ski Area tube park",
    "Splitsville Edmonton Northwest", "Fun Park Canada South Edmonton", "Fun Park Canada North Edmonton", "Innisfail Aquatic Centre", "Olds Aquatic Centre",
    "Marchant Crane Centrium at Westerner Park", "Gary W. Harris Canada Games Centre", "Olds Sportsplex (Grizzlys hockey)", "Encana Arena", "Drumheller Memorial Arena", "Max Bell Centre, Ken Bracko Arena", "GFL Twin Arena", "Father David Bauer Arena",
    "Stony Plain & Parkland Pioneer Museum", "Fort Heritage Precinct (NWMP Fort)", "Lougheed House"],
  vt: [],
};
const TINY = "one room or a very small building", FEW = "small and volunteer-run, open a few hours a week or by appointment", OLD = "museum in an old house, station or lighthouse, open only at set times", CLUB = "a club or team, not a building";
const HOLD = {
  me: { "Laura E. Richards Library": "seasonal, in a one-room schoolhouse", "Kenneth E. Stoddard Shell Museum": "inside a covered bridge", "Haystack Historical Society Museum (Old Mill Schoolhouse)": TINY, "Umbrella Cover Museum": TINY,
    "Oakfield Railroad Museum": FEW, "The Telephone Museum": FEW, "Lubec Historical Society Museum": FEW, "Portage Lake Historical Society Museum": FEW, "Maysville Museum": FEW, "Dead River Area Historical Society Museum": FEW, "Monson Museum (Monson Historical Society)": FEW, "Pittsfield Depot House Museum": FEW, "Maine's Paper & Heritage Museum": FEW, "Wilton Farm & Home Museum": FEW, "Allagash Historical Society Museum": FEW, "Greater Grand Isle Historical Society Museum": FEW, "Island Falls Historical Society (Tingley House Museum)": FEW, "Jackman-Moose River Valley Historical Society Museum": FEW,
    "1875 Vera Estey House Museum": OLD, "Monhegan Museum and Lighthouse": OLD, "Portland Head Light & Museum": OLD, "Maine Ski & Snowboard Museum": "no hours posted",
    "Titcomb House Museum and Octagon House (Farmington Historical Society)": FEW, "Phippsburg Historical Society Museum": FEW, "Southard House Museum": FEW, "Phillips Historical Society Museum": FEW, "Kingfield Historical Society House": FEW, "Pelletier-Marquis House (St. Agatha Historical Society)": FEW,
    "Casco Bay Hockey Association": CLUB, "Maine Evolution Youth Hockey": CLUB, "Portland Porpoise Swim Club": CLUB },
  nh: { "Old Sandown Depot Museum": FEW, "Heritage Park Railroad Museum and Freight House": FEW, "Gorham Historical Society and Railroad Museum": FEW, "Ice House Museum (William F. Kidder)": FEW },
  nj: { "Whippany Railway Museum": FEW, "Canal Museum at Waterloo Village": FEW, "Hope Historical Society Museum": TINY },
  ab: { "Alliance and District Museum": FEW, "Edmonton Radial Railway Society Museum": FEW, "Breton and District Historical Museum": "two-room schoolhouse, by appointment", "Irma Museum": OLD, "Ryley District Museum": FEW, "Holden Historical Society Museum": FEW, "Alberta Beach Heritage Village and Museum": FEW,
    "Red Deer Catalina Swim Club": CLUB, "Red Deer Silhouettes Artistic Swim Club": CLUB, "Camrose Sea Serpents Swim Club": CLUB, "Innisfail Dolphins Swim Club": CLUB, "Stettler Swim Club": CLUB, "Wetaskiwin Orcas Lifesaving Club": CLUB },
  vt: { "Enosburgh Historical Society Museum": FEW, "Ronald F. Kilburn Transportation Museum": FEW, "Isle La Motte Historical Society": FEW, "Peacham Historical House and Blacksmith Shop": FEW, "Bread and Puppet Museum": "self-serve barn", "Museum of Everyday Life": "self-serve, no staff", "Northern Skies Observatory": "open on posted nights only" }
};

/* "no restrooms", "no public washrooms", "there is no toilet"; "nearest restroom is…" says no too */
const NO = /\b(no|without|neither)\b[^.;]{0,30}\b(rest|wash|bath)rooms?\b|\bno (public )?(toilets?|outhouse|facilities)\b|\b(rest|wash)rooms? (aren['’]t|are not|isn['’]t|is not)\b|\bnearest (public )?(rest|wash|bath)rooms?\b/i;
const text = p => [p.tip, p.pk, p.hs, p.ed, p.wt].concat(p.hu || [], p.wg || []).join(" . ");
const flags = p => (p.f || "").split(" ").filter(Boolean);
const BOWL = /\bbowl\b|bowling|\blanes\b|bowladrome|bowl-[ao]-rama|bowler city/i, JUMP = /trampoline|urban air|sky zone|flying squirrel|xtreme energy/i, SPLASH = /water ?park/i;
const ROLLER = /roller|rollodrome|skate (and event )?center/i, DRIVEIN = /drive-?in\b/i, CLIMB = /climb|boulder|rock gym|gravity vault|vertical dreams|evo rock/i, ARCADE = /\barcade\b/i;

function kind(p, r) {
  if ((HOLD[r] || {})[p.n]) return null;
  if (YES[r].includes(p.n)) return "listed by name";
  if (p.ty === "library") return "library";
  if (p.ty === "thrift") return /^goodwill\b/i.test(p.n) ? "Goodwill" : null;
  if (p.ty === "museum") return "museum";
  if (p.ty === "swim" && (p.s === "in")) return "indoor pool";
  if (["skate", "rec"].includes(p.ty) && p.s === "in" && ROLLER.test(p.n)) return "roller rink";
  if (["rec", "arts"].includes(p.ty) && DRIVEIN.test(p.n)) return "drive-in";
  if (p.ty === "rec" && p.s === "in" && CLIMB.test(p.n)) return "climbing gym";
  if (p.ty === "skate" && p.s !== "out") return "ice arena";
  if (["rec", "game", "swim"].includes(p.ty)) { if (SPLASH.test(p.n)) return "water park"; if (p.s !== "out" && BOWL.test(p.n)) return "bowling"; if (p.s !== "out" && JUMP.test(p.n)) return "trampoline park"; }
  if (p.ty === "rec" && p.s === "in" && ARCADE.test(p.n + " . " + (p.ed || ""))) return "arcade";
  return null;
}
const load = r => { const c = { window: {} }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, DIRS[r], "places.js"), "utf8") + ";this.P=PLACES", c); return c.P; };
const noList = () => { try { return new Set([].concat(...Object.values(JSON.parse(fs.readFileSync(path.join(__dirname, "research-restrooms-2026-12-15/no-restrooms.json"), "utf8")))).map(x => x.site + "|" + x.n)); } catch (e) { return new Set(); } };

function plan() {
  const no = noList(), out = {}, led = fs.existsSync(LEDGER) ? JSON.parse(fs.readFileSync(LEDGER, "utf8")) : {}, assumed = new Set(Object.entries(led).flatMap(([r, a]) => a.map(n => r + "|" + n)));
  for (const r in DIRS) {
    const all = load(r), P = all.filter(p => !p.same && !p.gone), names = new Set(P.map(p => p.n)), o = out[r] = { add: [], no: [], clash: [], unknown: [...YES[r], ...Object.keys(HOLD[r])].filter(n => !names.has(n)), total: P.length, tagged: 0 };
    all.forEach((p, i) => {
      if (p.same || p.gone) return; if (flags(p).includes("bath")) { o.tagged++; if (assumed.has(r + "|" + p.n + " | " + p.t) && (no.has(r + "|" + p.n) || NO.test(text(p)))) o.clash.push(p.n); return; }
      const k = kind(p, r); if (!k) return;
      (no.has(r + "|" + p.n) || NO.test(text(p)) ? o.no : o.add).push({ i, n: p.n, t: p.t, k });
    });
  }
  return out;
}
/* sets the flag in the one line that holds the place, leaving the rest of the line alone */
function write(out) {
  const led = fs.existsSync(LEDGER) ? JSON.parse(fs.readFileSync(LEDGER, "utf8")) : {};
  for (const r in out) {
    const f = path.join(ROOT, DIRS[r], "places.js"), L = fs.readFileSync(f, "utf8").split("\n"), before = load(r);
    for (const a of out[r].add) {
      const head = "{n:" + JSON.stringify(a.n) + ",", at = L.map((l, i) => l.startsWith(head) && !/^\{n:"(?:[^"\\]|\\.)*",(same|gone):/.test(l) ? i : -1).filter(i => i >= 0 && (L[i].includes(',t:' + JSON.stringify(a.t))));
      if (at.length !== 1) throw Error(r + ": " + a.n + ", " + a.t + " is on " + at.length + " lines");
      let l = L[at[0]]; const m = l.match(/,f:"([^"]*)"/);
      if (m) l = l.replace(m[0], () => ',f:"' + (m[1] ? m[1] + " " : "") + 'bath"');
      else { const s = l.match(/,s:"[^"]*"/); if (!s) throw Error(r + ": no s field, " + a.n); l = l.replace(s[0], () => s[0] + ',f:"bath"'); }
      L[at[0]] = l;
    }
    fs.writeFileSync(f, L.join("\n"));
    /* nothing but the flags may differ */
    const after = load(r), want = new Set(out[r].add.map(a => a.i)), bare = p => { const { f, ...rest } = p; return JSON.stringify(rest) + flags(p).filter(x => x !== "bath").join(" "); };
    before.forEach((p, i) => { if (bare(p) !== bare(after[i]) || flags(after[i]).includes("bath") !== (flags(p).includes("bath") || want.has(i))) throw Error(r + ": unexpected change at " + p.n + " (git checkout the file)"); });
    led[r] = [...new Set([...(led[r] || []), ...out[r].add.map(a => a.n + " | " + a.t)])].sort();
  }
  fs.writeFileSync(LEDGER, JSON.stringify(led, null, 1) + "\n");
}
module.exports = { plan };
if (require.main === module) {
  const out = plan(), W = process.argv.includes("--write");
  for (const r in out) { const o = out[r], by = {}; o.add.forEach(a => (by[a.k] = by[a.k] || []).push(a.n));
    console.log(`## ${r}: ${o.tagged} of ${o.total} have the flag, the rule adds ${o.add.length}`);
    for (const k in by) console.log(`  ${k} (${by[k].length})` + (k === "library" || k === "Goodwill" ? "" : ": " + by[k].join("; ")));
    if (o.no.length) console.log("  official no wins: " + o.no.map(a => a.n).join("; "));
    if (o.unknown.length) console.log("  NOT FOUND, fix the name in YES or HOLD: " + o.unknown.join("; ")); }
  if (W) { if (Object.values(out).some(o => o.unknown.length)) { console.log("Nothing written."); process.exit(1); } write(out); console.log("Written. Now run node tools/check.js."); }
}
