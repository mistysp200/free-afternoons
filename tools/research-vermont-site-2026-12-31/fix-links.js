// Jan 1, 2027. Link check of every Vermont card, event and food pick from the PC: dead or moved pages replaced with the working official one. Safe to run twice.
const fs = require("fs"), path = require("path"), V = path.join(__dirname, "..", "..", "vt"), J = JSON.stringify;
const W = { "VINS Nature Camp": "vinsweb.org/nature-camp/", "Canaan Recreation Park": "canaan-vt.org/recreationpark.html", "FunZone 2.0 at Smugglers' Notch": "www.smuggs.com/facilities/funzone-2-0-smugglers-notch-resort", "C. Douglas Cairns Arena": "www.cairnsarena.com/ps",
  "Westminster West Public Library": "www.westminsterwestlibrary.org", "Madsonian Museum of Industrial Design": "www.madsonian.org", "Waterville Town Library": "www.watervillelib.org", "Cutler Memorial Library": "www.cutlerlibrary.org", "Vibe Volleyball Club (Minis and Juniors)": "www.vibevolleyballclub.com/teams-fees",
  "The Hub: Bradford Teen Center": "www.bradfordteencenter.org/teen-center", "Barre Figure Skating Club": "www.barrefigureskatingclub.org", "Mansfield Nordic Club Bill Koch League": "www.mansfieldnordic.org/bkl/kids/", "Canaan Historical Society Museum": "vermonthistory.org/essex-and-orleans-county-museum-directory",
  "Mount Anthony Trails (BATS)": "www.trailfinder.info/trails/trail/bennington-area-trail-system-bats", "Central Vermont Swim Club": "www.gomotionapp.com/team/necvsc/", "Town Hill Common, Whitingham": "whitinghamvt.gov/visit-us/see-and-do", "Cleveland Avenue Park, Shaftsbury": "www.shaftsburyvt.gov/recreationcommittee", "Howard Park, Shaftsbury": "www.shaftsburyvt.gov/howardpark",
  "Old Mill Museum and Farrar-Mansur House": "www.westonvt.org/historical-society/", "Tinmouth Library": "tinmouthvt.gov/library/", "Burke Mountain Explorer programs": "skiburke.com/lessons-rentals/kids-winter-programs", "Wells Lakeside Park and Delaney Woods": "vlt.org/featured-properties/wells-lakeside-park-delaney-woods/", "Rockingham Recreation Center": "www.rockinghamvt.org/recreationcenter",
  "Arnold Bay": "pantonvt.gov", "Girl Scouts in Vermont (troops and day camps)": "www.girlscoutsgwm.org/en/get-involved/join.html", "Camp Farnsworth (Girl Scout overnight camp)": "www.girlscoutsgwm.org/en/activities/camp-and-outdoors/farnsworth.html", "Cochran's Ski Area kids' lessons": "cochranskiarea.com/learn-to-ski/ski-tots/", "Dana L. Thompson Memorial Park": "manchester-vt.gov/dlt-facilities",
  "Paradise Park and Lake Runnemede": "trailfinder.info/trails/trail/paradise-park", "Cathedral Rocks": "springfieldvt.gov/index.asp?SEC=BCC47BD5-78C2-4D53-8BC7-317B4EAF67EE", "Hartness Park": "springfieldvt.gov/index.asp?SEC=BCC47BD5-78C2-4D53-8BC7-317B4EAF67EE", "North Springfield Bog": "springfieldvt.gov/index.asp?SEC=BCC47BD5-78C2-4D53-8BC7-317B4EAF67EE", "Hardy Hill": "cavendishccca.org/trails-committee/",
  "Georgia Beach": "www.townofgeorgia.com", "Mollie Beattie Bog Boardwalk": "www.fws.gov/refuge/silvio-o-conte", "Covered Bridge at the Green, West Arlington": "npgallery.nps.gov/AssetDetail/0d43207a-eda9-4d58-9a81-154fe9f8bc54", "Hardwick Trails": "hardwickvt.gov/wp-content/uploads/2026/08/Hardwick-Outdoors-KIOSK-MAP.pdf" };
const NODG = ["Georgia Beach", "Howard Park, Shaftsbury", "Curtis Pond Recreation Area", "Missisquoi National Wildlife Refuge Visitor Center and Discovery Trail"]; // dog rule's page is gone and nothing else official says it
const DG = { "Wrightsville Beach": "https://www.wrightsvillebeachvt.com/rules.html", "West Rutland Recreation Area": "https://www.westrutlandvt.org/recreation/" };
const GONE = { "Northern Vermont Youth Football League": "its only site now forwards to a gambling page", "Rutland Amateur Hockey Association Jr. Spartans": "its site's front page is gone (404); the only page left is last season's sign-up form" };
const RES = { "Village Community Park": [["6020_a.disk_golf_map.jpg", "https://willistonvt.myrec.com/info/facilities/details.aspx?FacilityID=14747"]] }, NORES = { "East End Park and Ottauquechee River Trail": "Ottauquechee%20River%20Trail%20Map.pdf", "Hardwick Trails": "hardwicktrails.com" };
const seen = new Set(); let F = path.join(V, "places.js");
let rows = fs.readFileSync(F, "utf8").split("\n").map(row => {
  const m = row.match(/^\{n:("(?:[^"\\]|\\.)*"),/); if (!m) return row; const n = JSON.parse(m[1]); let r = row;
  if (GONE[n]) { seen.add(n); return `{n:${J(n)},gone:1},`; }
  if (W[n]) { seen.add(n); r = r.replace(/,web:"[^"]*"/, () => `,web:${J(W[n])}`); }
  if (NODG.includes(n)) { seen.add(n); r = r.replace(/,dg:\[[^\]]*\]/, "").replace(/,f:"([^"]*)"/, (x, f) => `,f:${J(f.split(" ").filter(k => k !== "dogs" && k !== "nodogs").join(" "))}`); }
  if (DG[n]) { seen.add(n); r = r.replace(/(,dg:\["[^"]*","[^"]*",)"[^"]*"/, (x, a) => a + J(DG[n])); }
  const res = r.match(/,res:(\[\[.*?\]\])(?=,|\})/);
  if (res && (RES[n] || NORES[n])) { seen.add(n); let l = JSON.parse(res[1]); if (NORES[n]) l = l.filter(x => !x[1].includes(NORES[n])); for (const [a, b] of RES[n] || []) l.forEach(x => { if (x[1].includes(a)) x[1] = b; }); r = r.replace(res[0], () => l.length ? ",res:" + J(l) : ""); }
  return r;
});
const miss = [...Object.keys(W), ...NODG, ...Object.keys(DG), ...Object.keys(GONE)].filter(n => !seen.has(n)); if (miss.length) throw new Error("not found: " + miss.join("; "));
fs.writeFileSync(F, rows.join("\n"));
F = path.join(V, "events.js"); let s = fs.readFileSync(F, "utf8"); s = s.split("thetfordlibrary.org/programs/childrens-programs").join("thetfordlibrary.org/calendar/"); fs.writeFileSync(F, s);
F = path.join(V, "eats.js"); const DROP = ["Amy's Café & Bakery", "Prouty's Parlor", "Crow's Bakery & Café", "Vermont Sandwich Company"]; // own page or listing gone, and nothing else shows they are open
s = fs.readFileSync(F, "utf8").split("\n").filter(l => !DROP.some(d => l.startsWith(`{n:${J(d)},`))).join("\n")
  .replace('web:"johnsonvtgeneralstore.com"', 'web:"www.johnsonvtgeneralstore.com"').replace('web:"palmerlanemaple.com"', 'web:"palmerlanemaple.mybigcommerce.com"').replace('web:"skiburke.com/the-mountain/dining"', 'web:"skiburke.com/dining"');
fs.writeFileSync(F, s); const X = {}; new Function("window", s)(X); console.log("cards touched", seen.size, "food", X.EATS.length, X.EATS.every(Boolean));
