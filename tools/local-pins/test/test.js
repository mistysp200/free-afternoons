/* Self-test: node tools/local-pins/test/test.js
   Runs fetch, build, lookup and apply against a small made-up map (sample-map.pbf), a made-up Alberta zip and a
   pretend server on this machine. The seven Brunswick address rows are real rows copied from Maine's public layer.
   Nothing here touches the internet, the real data folder or any places.js. Needs the map reader (see HANDOFF.md). */
"use strict";
const http = require("http"), fs = require("fs"), os = require("os"), path = require("path"), crypto = require("crypto"), assert = require("assert");
const real = (() => { try { return path.join(require("../lib.js").dataDir(), "node_modules"); } catch (e) { return ""; } })();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "fa-pins-")); process.env.FA_MAPDATA = tmp; process.env.FA_FAST = "1";
fs.cpSync(process.env.FA_READER || real, path.join(tmp, "node_modules"), { recursive: true });
const R = require("../regions.js"), L = require("../lib.js"), map = fs.readFileSync(path.join(__dirname, "sample-map.pbf")), nar = fs.readFileSync(path.join(__dirname, "sample-nar.zip"));
const rows = [["20", "Barrows Street", "Coffin School", 43.902148, -69.97476, ""], ["284", "Bath Road", "Brunswick Fire Department", 43.910610, -69.901494, ""], ["44", "McKeen Street", "Harriet Beecher Stowe Elementary ", 43.908249, -69.971522, "Structure - Rooftop"], ["85", "Pleasant Street", "Brunswick PD", 43.912882, -69.975715, ""], ["65", "Columbia Avenue", "Brunswick Jr High School", 43.902177, -69.976155, "Structure - Rooftop"],
  /* made up from here on */ ["12", "River Road", "", 43.8903, -69.8697, "Structure - Rooftop"], ["31", "Elm Street", "", 43.9900, -69.9500, "Structure - Rooftop"], ["400", "Long Road", "", 43.9000, -70.0400, "Geocoding"]].map((r, i) => ({ attributes: { OBJECTID: i * 7 + 1, ADDRESS_NUMBER: +r[0], ST_FULLNAME: r[1], RDNAME: r[1].replace("Street", "St").replace("Road", "Rd"), TOWN: i === 6 ? 2 : 1, POSTCOMM: "Brunswick", MSAGCOMM: null, LANDMARK: r[2] || null, LOC: null, PLACE_TYPE: null, PLACEMENT: r[5] || null }, geometry: { x: r[4], y: r[3] } }));
const ring = (a, b, c, d) => [[b, a], [d, a], [d, c], [b, c], [b, a]], areas = [{ attributes: { OBJECTID: 5, PARCEL_NAME: "Kittredge Brook Forest", PROJECT: "KB" }, geometry: { rings: [ring(43.860, -69.990, 43.870, -69.975)] } }];
let hits = 0, tripped = false, cut = false;
const server = http.createServer((q, s) => {
  const u = new URL(q.url, "http://x"), p = u.searchParams, js = o => { s.setHeader("content-type", "application/json"); s.end(JSON.stringify(o)); }; hits++;
  if (u.pathname.endsWith(".md5")) return s.end(crypto.createHash("md5").update(map).digest("hex") + "  maine-latest.osm.pbf\n");
  if (u.pathname.endsWith(".pbf") || u.pathname.endsWith(".zip")) { const b = u.pathname.endsWith(".zip") ? nar : map, m = /bytes=(\d+)-/.exec(q.headers.range || ""); s.setHeader("etag", '"v1"');
    if (m) { s.statusCode = 206; const c = b.subarray(+m[1]); s.setHeader("content-length", c.length); return s.end(c); }
    s.setHeader("content-length", b.length); if (!cut) { cut = true; s.write(b.subarray(0, 900)); return setTimeout(() => s.destroy(), 50); } return s.end(b); }
  if (u.pathname.startsWith("/blocked")) { s.statusCode = 403; return s.end(); }
  const data = u.pathname.startsWith("/areas") ? areas : rows, cols = Object.keys(data[0].attributes);
  if (!u.pathname.endsWith("/query")) return js({ objectIdField: "OBJECTID", maxRecordCount: 3, editingInfo: { lastEditDate: 1787800000000 }, fields: cols.map(name => ({ name, domain: name === "TOWN" ? { codedValues: [{ code: 1, name: "Brunswick" }, { code: 2, name: "Topsham" }] } : null })) });
  if (p.get("returnCountOnly")) return js({ count: data.length });
  if (!tripped) { tripped = true; return js({ error: { code: 500, message: "busy" } }); }
  const after = +/OBJECTID>(-?\d+)/.exec(p.get("where"))[1]; js({ features: data.filter(r => r.attributes.OBJECTID > after).slice(0, Math.min(3, +p.get("resultRecordCount"))) });
});
const run = (f, ...a) => new Promise(ok => { const c = require("child_process").spawn(process.execPath, ["-e", `const R=require(${JSON.stringify(path.join(__dirname, "..", "regions.js"))}),B=process.env.B;R.me.addr.layer=B+"/addr";R.me.areas[0].layer=B+"/areas";R.rd.addr.url=B+"/x.zip";R.rd.osm=[];R.rd.areas=[];R.vt.osm=[];R.vt.addr.layer=B+"/blocked";process.argv=[process.argv[0],"x",...process.argv.slice(1)];const f=${JSON.stringify(path.join(__dirname, "..", f))};require("module").runMain.length;process.argv[1]=f;require("module").runMain()`, ...a], { env: { ...process.env, B: base, FA_GEOFABRIK: base } }); let o = ""; c.stdout.on("data", d => o += d); c.stderr.on("data", d => o += d); c.on("close", code => ok({ code, o })); });
let base, last, n = 0; const t = (name, ok) => { if (!ok && last) console.log(JSON.stringify(last)); n++; assert(ok, "FAILED: " + name); console.log("ok  " + name); };
server.listen(0, "127.0.0.1", async () => { base = "http://127.0.0.1:" + server.address().port; try {
  let r = await run("fetch.js", "me"); t("a download that is cut off is reported, and nothing half-finished is used", /STOPPED/.test(r.o) && !fs.existsSync(path.join(tmp, "me", "maine.osm.pbf")));
  r = await run("fetch.js", "me"); t("running it again carries on and the file is whole", r.code === 0 && fs.readFileSync(path.join(tmp, "me", "maine.osm.pbf")).equals(map));
  const A = fs.readFileSync(path.join(tmp, "me", "addresses.tsv"), "utf8").trim().split("\n"); t("all address pages arrive, once each, with town codes turned into names", A.length === 8 && A[6].split("\t")[2] === "Topsham" && A[0].startsWith("20\tBarrows Street|Barrows St\tBrunswick"));
  const h = hits; r = await run("fetch.js", "me"); t("a fresh copy is kept and no server is asked", hits === h && /kept/.test(r.o));
  r = await run("fetch.js", "vt"); t("a server that refuses is named, with no retry loop", /refused this PC/.test(r.o) && r.code === 1);
  r = await run("fetch.js", "rd"); if (r.code) console.log(r.o); const Z = fs.readFileSync(path.join(tmp, "rd", "addresses.tsv"), "utf8").trim().split("\n").map(l => l.split("\t")); t("the Alberta zip gives Alberta rows only, no repeats, right positions", Z.length === 2 && Math.abs(Z[0][7] - 52.27) < 1e-5 && Math.abs(+Z[0][8] + 113.81) < 1e-5 && L.streetKey(Z[1][1]) === "range road 260" && !fs.existsSync(path.join(tmp, "nar-x.zip")));
  const { build } = require("../build.js"), K = require("../lookup.js"); await build("me"); const X = await K.load("me");
  const go = async (p) => last = (await K.lookup("me", [{ t: "Brunswick", s: "both", ll: [43.92, -69.96], pa: 1, ...p }], X))[0], near = (r, a, b, m = 25) => r.new && L.metres(r.new, [a, b]) < m;
  r = await go({ n: "Heron Brook Preserve", s: "out", ll: [43.885, -70.01] }); t("a preserve gets its own car park, not the private one or the shop's", r.conf === "high" && near(r, 43.8703, -70.02885));
  r = await go({ n: "Otter Point Preserve", s: "out" }); t("a same-named place in the next town is refused and named", r.conf === "miss" && /Topsham/.test(r.why));
  r = await go({ n: "Otter Point Preserve", s: "out", t: "Topsham", ll: [43.97, -69.98] }); t("and is found when the listing says that town", r.conf === "high" && near(r, 43.981, -69.995));
  r = await go({ n: "Miller Memorial Library", s: "in" }); t("a building gets its main door", r.conf === "high" && r.what === "main entrance" && near(r, 43.91, -69.95985, 3));
  r = await go({ n: "Coffin School", s: "in", pk: "Street parking at 20 Barrows St." }); t("an official address with the place's own name", r.conf === "high" && near(r, 43.902148, -69.97476, 3));
  r = await go({ n: "Some New Arcade", s: "in", pk: "Lot at 85 Pleasant Street, Brunswick." }); t("an address with no name to back it up is only medium", r.conf === "medium" && !r.ok && near(r, 43.912882, -69.975715, 3));
  r = await go({ n: "Some New Arcade", s: "in", pk: "Lot at 31 Elm Street." }); t("the same street address in the next town is refused", r.conf === "miss" && /Topsham/.test(r.why));
  r = await go({ n: "Cedar Studio", s: "in", pk: "7 Cedar Ln" }); t("OpenStreetMap's own addresses work too", r.conf === "medium" && near(r, 43.9201, -69.92985));
  r = await go({ n: "Big Woods Town Forest", s: "out", ll: [43.86, -69.90] }); t("a big forest with no way in mapped is only rough and keeps its note", r.conf === "rough" && r.ok === false && r.clear === false);
  r = await go({ n: "Big Woods Town Forest", s: "out", ll: [43.935, -70.03] }); t("and the old pin stays when it is already inside", r.conf === "miss" && /already/.test(r.why));
  r = await go({ n: "Riverside Park", s: "out" }); t("two parks of one name in one town are never picked between", r.conf === "low" && r.alt.length === 1);
  r = await go({ n: "Riverside Park", s: "out", pk: "12 River Rd" }); t("unless the address settles it", r.conf === "high" && near(r, 43.89025, -69.86965, 60));
  r = await go({ n: "Fox Loop Trail", s: "out", ty: "trail", ll: [43.91, -69.91] }); t("a trail drawn in pieces gets its trailhead", r.conf === "high" && near(r, 43.9001, -69.9003, 3));
  r = await go({ n: "Kittredge Brook Forest", s: "out", ll: [43.80, -69.98] }); t("an outline only the state has", r.conf === "rough" && /Maine Conserved Lands/.test(r.src));
  r = await go({ n: "Pejepscot Playground", s: "out", t: "Pejepscot", ll: [43.905, -69.95] }); t("a village inside a town", r.conf === "high" && near(r, 43.9011, -69.95085));
  r = await go({ n: "Heron Brook Preserve", s: "out", t: "Atlantis" }); t("an unknown town is never trusted", r.conf === "low" || r.conf === "miss");
  t("Alberta's dashed addresses", ["4703 - 50th Ave, Camrose.", "4810-50 Street"].map(x => L.addressesIn(x)[0]).map(a => a.num + " " + L.streetKey(a.street)).join() === "4703 50 avenue,4810 50 street");
  t("roads named in the parking text", JSON.stringify(L.roadsIn("Park on Murray Lane, 1.1 miles in from Spout Hill Road, off Route 1A.")) === '[{"n":"Murray Lane","by":false},{"n":"Spout Hill Road","by":true},{"n":"Route 1A","by":false}]');
  t("St. George is Saint George", L.townKey("St. George") === L.townKey("Saint George"));
  t("a recreation department is not the police department", L.nameLevel("Londonderry Recreation Department", "Londonderry Police Department", { amenity: "police" }, "Londonderry") === 0);
  const hand = { site: "me", n: "Z", ll: [43.2, -70.2], src: "OpenStreetMap way/1" }, was = { n: "Z", t: "X", old: [43.1, -70.1], pa: 1, conf: "low", ok: false }, by = (h, r) => K.manual("me", [{ ...was, ...r }], [{ n: "Z", t: "X" }], [{ ...hand, ...h }])[0];
  t("a spot checked by hand wins and clears the note", by({ what: "the car park" }).ok && by({ what: "the car park" }).clear);
  t("one placed only roughly by hand never clears it, and gives way to a sure match", by({ what: "approximate: middle of the park" }).conf === "miss" && !by({ what: "approximate: middle of the park" }).ok && by({ what: "approximate" }, { conf: "high", ok: true, new: [43.3, -70.3] }).new[0] === 43.3);
  const { applyRows } = require("../apply.js"), src = 'const PLACES=[\r\n{n:"A",t:"X",ll:[43.10000,-70.10000],pa:1,ty:"trail"},\r\n{n:"B",t:"X",ll:[43.2,-70.2],pa:1,ty:"trail"},\r\n{n:"C",t:"X",ll:[43.3,-70.3],pa:1,ty:"trail"}\r\n];', w = { t: "X", src: "s", new: [43.123456, -70.5], ok: true };
  const a = applyRows(src, [{ ...w, n: "A", old: [43.1, -70.1], clear: true }, { ...w, n: "B", old: [43.2, -70.2], clear: false }, { ...w, n: "C", old: [43.9, -70.3], clear: true }, { ...w, n: "D", old: [1, 1] }]);
  t("apply writes 5 decimals, clears the note only when told, keeps line endings, skips a pin that changed", a.src.includes('{n:"A",t:"X",ll:[43.12346,-70.50000],ty:"trail"}') && a.src.includes('{n:"B",t:"X",ll:[43.12346,-70.50000],pa:1,') && a.src.includes('{n:"C",t:"X",ll:[43.3,-70.3],pa:1,') && a.src.split("\r\n").length === 5 && a.skipped.length === 2);
  process.env.FA_MAPDATA = path.join(L.ROOT, "x"); assert.throws(L.dataDir); process.env.FA_MAPDATA = path.join(tmp, "OneDrive", "x"); assert.throws(L.dataDir); t("a data folder inside the repo or OneDrive is refused", true);
  console.log(`\n${n} checks passed.`);
} catch (e) { console.error(e.message || e); process.exitCode = 1; } finally { server.close(); if (!process.env.FA_KEEP) fs.rmSync(tmp, { recursive: true, force: true }); } });
