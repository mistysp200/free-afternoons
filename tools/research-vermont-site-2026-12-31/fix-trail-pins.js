// Jan 1, 2027. The same fault as Maine: a trailfinder.info page's own coordinates are the middle of the trail map, not the parking lot.
// [id, name, lat, lng, source, approximate?]. "marker" = the parking or trailhead marker on that trail's page, picked to match the card's parking line.
// node tools/research-vermont-site-2026-12-31/fix-trail-pins.js : safe to run twice. Then build-drive.js vt (or reroute.js vt "Name" once it has run).
const fs = require("fs"), path = require("path"), L = require("../local-pins/lib.js"), F = path.join(__dirname, "..", "..", "vt", "places.js");
const M = "marker", N = [
  [17, "Faulkner Trail", 43.62318, -72.52613, M], [24, "Lost Mine Trail", 43.28364, -72.63474, M], [28, "Mount Peg", 43.62154, -72.51555, M], [54, "Amity Pond Natural Area", 43.74498, -72.52462, M],
  [110, "Weathersfield Town Forest", 43.43794, -72.4056, M], [136, "Dunn Nature Trail", 43.12347, -72.55435, M], [165, "Weeks Forest Carriage Trail", 42.79381, -72.62631, M], [238, "Allis State Park", 44.04329, -72.63387, M, 1],
  [246, "Ellis Lot Town Forest", 43.93188, -72.6668, M], [333, "Helen W. Buckner Preserve at Bald Mountain", 43.57344, -73.40435, M], [439, "Chipman Hill", 44.02029, -73.16256, M], [488, "Colchester Pond Natural Area", 44.5508, -73.12516, M],
  [532, "Centennial Woods Natural Area", 44.47524, -73.18843, M, 1], [534, "Charlotte Park and Wildlife Refuge", 44.32982, -73.25577, M], [542, "Geprags Community Park", 44.34078, -73.12613, M], [545, "Hinesburg Town Forest", 44.33549, -73.03395, M],
  [546, "Huntington Center River Path", 44.29439, -72.96776, M], [548, "Intervale Trail", 44.49251, -73.20565, M], [574, "Volunteers Green", 44.40202, -72.9967, M], [576, "Warren and Ruth Beeken Rivershore Trail", 44.39022, -72.96527, M],
  [592, "Barre Town Forest and Millstone Trails", 44.157, -72.46997, M], [614, "Owl's Head (Groton State Forest)", 44.31385, -72.28882, M], [629, "Cross Vermont Trail: East Montpelier to Plainfield", 44.25827, -72.48487, M], [641, "North Branch River Park", 44.27754, -72.57209, M],
  [671, "Hard'ack Recreation Area and Aldis Hill", 44.81634, -73.06515, M], [988, "St. Albans Nordic youth ski program", 44.81634, -73.06515, "pin of Hard'ack"], [679, "Missisquoi Valley Rail Trail: Sheldon Junction bridge", 44.90145, -72.94711, M],
  [690, "Fairfax Community Park and Recreation Path", 44.66127, -73.01276, "state address point, 96 Hunt Street"], [714, "Tracy Woods", 44.64703, -73.31667, M], [724, "Roy Marsh Trail", 44.64452, -73.3155, M], [729, "Bingham Falls", 44.51831, -72.76983, M],
  [736, "Lamoille Valley Rail Trail: Cambridge Junction", 44.6506, -72.81442, M], [739, "Moss Glen Falls (Stowe)", 44.48516, -72.62708, M], [742, "Peter A. Krusch Nature Preserve", 44.66114, -72.879, M], [782, "Bluffside Farm", 44.95603, -72.2115, M],
  [797, "NorthWoods Stewardship Center Trails", 44.82893, -71.94818, M], [825, "Wheeler Pond Trail (Willoughby State Forest)", 44.71825, -72.10067, M], [838, "Moose Bog Trail (Wenlock Wildlife Management Area)", 44.75936, -71.72927, M], [840, "Bluff Mountain Community Trail", 44.82535, -71.87619, M],
  [841, "Brousseau Mountain", 44.9771, -71.74108, M], [847, "Victory Basin and Damon's Crossing", 44.52786, -71.81662, M], [856, "Burke Mountain Hiking Trails", 44.58739, -71.91811, M], [860, "Devil's Hill (Groton State Forest)", 44.31208, -72.21746, M], [903, "St. Johnsbury Town Forest", 44.42454, -72.00579, M]];
const P = new Function(fs.readFileSync(F, "utf8") + ";return PLACES")(); let s = fs.readFileSync(F, "utf8"), n = 0;
for (const [i, name, la, lo, src, pa] of N) {
  const p = P[i]; if (!p || p.n !== name) throw new Error(i + " is " + (p && p.n) + ", not " + name);
  const head = `{n:${JSON.stringify(name)},t:${JSON.stringify(p.t)},`, at = s.indexOf("\n" + head) + 1; if (!at || s.indexOf("\n" + head, at) >= 0) throw new Error("row not found once: " + name);
  const end = s.indexOf("\n", at), row = s.slice(at, end), now = row.replace(/,ll:\[[^\]]*\](,pa:1)?/, `,ll:[${la},${lo}]${pa ? ",pa:1" : ""}`);
  if (now === row) continue; n++; console.log(String(Math.round(L.metres(p.ll, [la, lo]))).padStart(5) + " m  " + name + (pa ? " (approximate)" : "") + "  <- " + src); s = s.slice(0, at) + now + s.slice(end);
}
fs.writeFileSync(F, s); console.log(n + " pins moved");
