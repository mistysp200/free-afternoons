const L = require("./todo.js"), first = require("./batch3.json");
const klt = L.filter(p => (p.src || []).some(u => /kennebunklandtrust\.org/.test(u))).map(p => p.n);
const batch = [...new Set(first.concat(klt))];
const full = s => { const l = batch.filter(n => n.startsWith(s)); if (l.length !== 1) throw new Error(s + ": " + l.length); return l[0]; };
const M = "https://www.mainetrailfinder.com/trails/trail/", ONE = "There's a toilet on site.";
const toilet = (slug) => [M + slug, "Toilet (Maine Trail Finder's list of features on the trail)", ONE];
const yes = Object.fromEntries([
  ["Mount Blue State Park: Center Hill", toilet("mount-blue-state-park-center-hill-nature-trail")],
  ["Jordan Pond Path", toilet("acadia-national-park-jordan-pond-path")],
  ["Black Mountain (Donnell", toilet("donnell-pond-public-reserved-land-black-mountain")],
  ["Baxter State Park: Sandy Stream", toilet("sandy-stream-pond-trail")],
  ["French Falls", toilet("french-falls-river-walk")],
  ["Tunk Mountain", toilet("tunk-mountain")],
  ["Royal River Park", toilet("royal-river-park-beth-condon-pathway")],
  ["Great Pond Mountain Wildlands: Hothole", [M + "wildlands-hothole-valley", "An outhouse is available just south of the Valley Road and Hot Hole Brook Trail junction.", "There's an outhouse near the central parking area."]],
  ["Timber Point Trail", ["https://www.fws.gov/sites/default/files/documents/Southern%20Maine%20Trails%20Brochure%20rev25Mar2020.pdf", "There is a restroom at the trailhead. However, there is no running water at this facility.", "There's a restroom at the trailhead, without running water."]],
  ["Bethel Community Forest", [M + "bethel-community-forest-hiking", "do not dump in portable toilet!", "There's a portable toilet."]],
  ["Amherst Mountains", [M + "amherst-mountains-community-forest-ducktail-and-partridge-ponds", "an outhouse at Ducktail Pond and a small box style privy at Partridge", "There's an outhouse at the Ducktail Pond campsite and a small privy at Partridge."]],
  ["Little Moose Public Land", [M + "little-moose-mountain", "Seven primitive campsites with outhouses are situated on the ponds in this trail network.", "There are outhouses at the primitive campsites on the ponds."]],
  ["Nahmakanta Public Land", ["https://apps.web.maine.gov/cgi-bin/online/doc/parksearch/details.pl?park_id=60", "5 authorized campsites with privies on Wadleigh Pond, 2 near Musquash Brook, and 2 on Pollywog Pond", "There are privies at the authorized campsites."]],
].map(([k, v]) => [full(k), v]));
const P = new Function("window", require("fs").readFileSync(__dirname + "/../../places.js", "utf8") + ";return PLACES")({});
for (const k of ["Amherst Mountains"]) { const p = P.find(x => x.n === full(k)), u = (p.src || []).find(s => /amherst/i.test(s) && /trailfinder/.test(s)); if (u) yes[full(k)][0] = u; }
const no = Object.fromEntries([
  ...klt.map(n => [n, ["https://kennebunklandtrust.org/trail-policies-and-etiquette", "Trails do not have trash cans or bathroom facilities."]]),
  [full("Thurston Park"), [M + "thurston-park", "Thurston Park is a carry-in carry-out park and there are no bathroom facilities."]],
]);
module.exports = { batch, yes, no, fix: {},
  skip: Object.fromEntries(["Pineland Public Land", "Deboullie Public Land", "Scarborough River Wildlife", "Waldoboro Marine Park", "Mailly Waterfront Park"].map(s => [full(s), "its page couldn't be read (maine.gov PDF, a refusing site or no answer)"])) };
