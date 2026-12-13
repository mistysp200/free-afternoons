/* Offline checks for tools/pin-audit.js and tools/apply-pins.js: node tools/pin-audit.test.js */
"use strict";
const assert = require("assert");
const A = require("./pin-audit.js"), { applyRows } = require("./apply-pins.js");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("✓ " + name); };

t("names match", () => {
  assert(A.nameScore("Head of Tide Park", "Head of Tide Park") === 1);
  assert(A.nameScore("Cathance River Nature Preserve", "Cathance River Preserve") >= 0.8);
  assert(A.nameScore("Head of Tide Park", "Head of Tide Preserve") >= 0.6);   // close, so distance and town decide
  assert(A.nameScore("Head of Tide Park", "Tide Mill Road") < 0.6);
  assert(A.nameScore("Children's Museum & Theatre of Maine", "Children's Museum and Theatre of Maine") === 1);
});
t("overpass name filter", () => {
  assert.strictEqual(A.nameFilters("Head of Tide Park"), '["name"~"head",i]["name"~"tide",i]');
  assert(A.nameFilters("Cathance River Nature Preserve").includes('"cathance"'));
});
t("address in parking text", () => {
  assert.strictEqual(A.addressIn({ pk: "Visitor center lot at 472 Boonton Avenue, Montville. It is the main trailhead." }), "472 Boonton Avenue");
  assert.strictEqual(A.addressIn({ pk: "6 Main Street, by Mailly Waterfront Park." }), "6 Main Street");
  assert.strictEqual(A.addressIn({ pk: "Lots on both sides of Cathance Road." }), null);
  assert.strictEqual(A.addressIn({ st: "1 Elm St", pk: "x" }), "1 Elm St");
});
const HOT = { n: "Head of Tide Park", t: "Topsham", s: "out", ty: "trail", pk: "Lots on both the north and south sides of Cathance Road where it crosses the river." };
const topsham = [43.9276, -69.9759];
t("picks the park, not the Belfast preserve or a road", () => {
  const c = [
    { type: "way", id: 1, tags: { name: "Head of Tide Park", leisure: "park" }, center: { lat: 43.9627, lon: -69.9300 }, bounds: { minlat: 43.960, minlon: -69.933, maxlat: 43.965, maxlon: -69.927 } },
    { type: "way", id: 2, tags: { name: "Head of Tide Road", highway: "residential" }, center: { lat: 43.93, lon: -69.97 } },
    { type: "way", id: 3, tags: { name: "Head of Tide Preserve", leisure: "nature_reserve" }, center: { lat: 44.4463, lon: -69.0482 } },
  ];
  const f = A.pickFeature(HOT, c, topsham); assert.strictEqual(f.e.id, 1);
});
t("outdoor place goes to the car park inside it", () => {
  const feat = { e: { type: "way", id: 1, tags: { name: "Head of Tide Park" }, bounds: { minlat: 43.960, minlon: -69.933, maxlat: 43.965, maxlon: -69.927 } }, ll: [43.9627, -69.9300] };
  const acc = [
    { type: "way", id: 10, tags: { amenity: "parking" }, center: { lat: 43.9615, lon: -69.9295 } },
    { type: "way", id: 11, tags: { amenity: "parking", access: "private" }, center: { lat: 43.9626, lon: -69.9301 } },
    { type: "way", id: 12, tags: { amenity: "parking" }, center: { lat: 43.975, lon: -69.95 } },
  ];
  assert.strictEqual(A.pickAccess(HOT, feat, acc).e.id, 10);
});
t("indoor place ignores a random nearby lot", () => {
  const p = { n: "Maine Maritime Museum", t: "Bath", s: "in", ty: "museum" };
  const feat = { e: { type: "way", id: 1, tags: { name: "Maine Maritime Museum" } }, ll: [43.8960, -69.8137] };
  assert.strictEqual(A.pickAccess(p, feat, [{ type: "way", id: 9, tags: { amenity: "parking" }, center: { lat: 43.8962, lon: -69.8140 } }]), null);
  assert.strictEqual(A.pickAccess(p, feat, [{ type: "node", id: 8, tags: { entrance: "main" }, lat: 43.8961, lon: -69.8138 }]).e.id, 8);
});
t("apply rewrites only ll, keeps the rest", () => {
  const src = 'const PLACES=[\n{n:"A",t:"X",ll:[43.95,-69.99],ty:"trail"},\n{n:"B",hu:["x"],t:"Y",ll:[1,2],ty:"museum"}\n];\n';
  const out = applyRows(src, [{ n: "A", new: [43.95221, -69.93757] }, { n: "C", new: [1, 1] }]);
  assert.strictEqual(out.changed, 1); assert.deepStrictEqual(out.missed, ["C"]);
  assert(out.src.includes('{n:"A",t:"X",ll:[43.95221,-69.93757],ty:"trail"}') && out.src.includes('ll:[1,2]'));
});
console.log(`${n} offline checks passed`);

/* end to end with a stand-in network (no real requests) */
(async () => {
  const calls = [];
  global.fetch = async (url, o) => { calls.push(url); const body = o && o.body ? decodeURIComponent(o.body) : "";
    const j = /interpreter/.test(url)
      ? (/"head"/.test(body) ? { elements: [{ type: "way", id: 1, tags: { name: "Head of Tide Park", leisure: "park" }, center: { lat: 43.9627, lon: -69.93 }, bounds: { minlat: 43.96, minlon: -69.933, maxlat: 43.965, maxlon: -69.927 } }] }
        : /parking/.test(body) ? { elements: [{ type: "way", id: 10, tags: { amenity: "parking" }, center: { lat: 43.9615, lon: -69.9295 } }] } : { elements: [] })
      : /street=6/.test(url) ? [{ lat: "44.0089", lon: "-69.8959", osm_type: "node", osm_id: 5, name: "" }] : [];
    return { ok: true, status: 200, json: async () => j, text: async () => JSON.stringify(j) }; };
  const r = await A.locate(Object.assign({ ll: [43.958, -69.985] }, HOT), "me", topsham, {});
  assert.strictEqual(r.conf, "high"); assert.deepStrictEqual(r.new, [43.9615, -69.9295]); assert(r.moved_m > 4000);
  const s = await A.locate({ n: "Matthew Townsend Parker Memorial Skatepark", t: "Bowdoinham", ll: [44.00888, -69.89593], s: "out", ty: "play", pk: "6 Main Street, by Mailly Waterfront Park." }, "me", [44.0087, -69.8988], {});
  assert.strictEqual(s.method, "address"); assert.strictEqual(s.conf, "low");
  const m = await A.locate({ n: "X", t: "Y", ll: [1, 1] }, "me", [1, 1], { "me|X": { ll: [2, 2], src: "s" } });
  assert.strictEqual(m.method, "manual");
  console.log("✓ end to end with stand-in network (" + calls.length + " requests)");
})().catch(e => { console.error(e); process.exit(1); });
