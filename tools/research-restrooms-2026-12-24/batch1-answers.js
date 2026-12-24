const P = new Function("window", require("fs").readFileSync(__dirname + "/../../places.js", "utf8") + ";return PLACES")({});
const BH = "https://barharbormaine.gov/294/Comfort-Stations", park = "Restrooms are at the ball fields on Park Street; the ones at the YMCA there are open year-round.";
const fix = {};
const web = (test, url, src) => P.filter(p => !p.same && !p.gone && test.test(p.web || "")).forEach(p => { fix[p.n] = { web: url, src: [...new Set((p.src || []).map(u => test.test(u) ? src : u))] }; });
web(/bangormaine\.gov\/parks\/?$/, "bangormaine.gov/714/Parks-Amenities", "https://www.bangormaine.gov/714/Parks-Amenities");
web(/kennebunkportme\.gov\/node\/1216/, "kennebunkportme.gov/departments/parks_and_recreation/parks.php", "https://www.kennebunkportme.gov/departments/parks_and_recreation/parks.php");
web(/cascomaine\.org\/recreation\/pages/, "cascomaine.org", "https://www.cascomaine.org");
P.filter(p => (p.src || []).some(u => /brewermaine\.gov\/parks-recreation\/parks-cemeteries/.test(u))).forEach(p => { fix[p.n] = { src: [...new Set(p.src.map(u => /parks-cemeteries/.test(u) ? "https://brewermaine.gov/253/Parks-Cemeteries" : u))] }; });
fix["Northwoods Nectar Sugarhouse"] = { hs: "Open house on Maine Maple Weekend (fourth weekend in March), 10–4" };
module.exports = {
  batch: require("./batch1.json"),
  yes: {
    "Agamont Park": [BH, "Seasonal: Newport Drive (by Agamont Park)", "Public restrooms on Newport Drive, by the park, are open seasonally."],
    "Village Green (Bar Harbor)": [BH, "Year Round: Across from the Village Green on Firefly Lane", "Public restrooms across the way on Firefly Lane are open year-round."],
    "Park Street Playground": [BH, "YMCA on Park Street / ballpark athletic fields", park],
    "Bar Harbor Skate Park": [BH, "Park Street (at ballpark athletic fields)", park],
    "Lake Pennesseewassee Park": ["https://norwaymaine.com/pages/lakes-ponds", "Public Bathrooms: Yes", ""],
  },
  no: {},
  skip: {
    "Port Clyde Public Landing": "only source is digitalmaine.com (refuses this PC)", "Grimes Cove": "only source is digitalmaine.com (refuses this PC)",
    "Damariscotta Riverside Park and Town Landing": "only source is digitalmaine.com (refuses this PC)", "Mosman Park": "sources are digitalmaine.com (refuses) and a maine.gov PDF",
    "Hippach Field": "farmington-maine.org robots.txt asks us not to", "Casco Village Park": "town's parks page is gone (404)", "Libby Park (Casco)": "town's parks page is gone (404)",
  },
  fix,
};
