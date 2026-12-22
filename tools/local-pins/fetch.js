/* Download or refresh the map files for one or more regions into the local data folder.

     node tools/local-pins/fetch.js me            one region (keys are in regions.js)
     node tools/local-pins/fetch.js me nh nj rd   several, one after another
     node tools/local-pins/fetch.js me --force    even if the copy here is under 30 days old
     node tools/local-pins/fetch.js nj --only addr   one kind of file (osm, addr or areas). Different servers can then
                                                  run side by side; never two runs against the same server
     node tools/local-pins/fetch.js --status      what is here, how old, how big

   One request at a time, with a pause between them. Stops and says so when a server refuses. An
   interrupted download carries on where it stopped when the same command is run again. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto"), zlib = require("zlib");
const L = require("./lib.js"), REGIONS = require("./regions.js");
const args = process.argv.slice(2), FORCE = args.includes("--force"), ONLY = args.includes("--only") ? args[args.indexOf("--only") + 1] : null, DAYS = 30;
const UA = { "User-Agent": "free-afternoons-local-pins (freeafternoons.org)" };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const GEOFABRIK = process.env.FA_GEOFABRIK || "https://download.geofabrik.de"; // the variable is only for the self-test
const mb = n => (n / 1048576).toFixed(n < 1e7 ? 1 : 0) + " MB";
class Blocked extends Error {}

async function ask(url, headers = {}) {
  let last;
  for (let i = 0; i < 5; i++) {
    if (i) await sleep(process.env.FA_FAST ? 20 : 3000 * 2 ** i);
    let r; try { r = await fetch(url, { headers: { ...UA, ...headers }, redirect: "follow", signal: headers.Range !== undefined || headers.stream ? undefined : AbortSignal.timeout(120000) }); } catch (e) { last = e.cause ? e.cause.code || e.cause.message : e.message; continue; }
    if (r.status === 401 || r.status === 403 || r.status === 429) throw new Blocked(`${new URL(url).host} refused this PC (HTTP ${r.status}). Stop here, tell the owner the same day, and try again tomorrow; do not retry in a loop.`);
    if (r.ok || r.status === 416 || r.status === 404) return r;
    last = "HTTP " + r.status; await r.body?.cancel();
  }
  throw new Error(`${new URL(url).host} did not answer: ${last}`);
}

/* one big file, resumable */
async function download(url, file) {
  const part = file + ".part", mark = part + ".json";
  let have = 0, tag = null;
  if (fs.existsSync(part) && fs.existsSync(mark)) { have = fs.statSync(part).size; tag = JSON.parse(fs.readFileSync(mark, "utf8")).tag; }
  let r = await ask(url, have && tag ? { Range: `bytes=${have}-`, "If-Range": tag } : { stream: "1" });
  if (r.status === 404) throw new Error("Not found: " + url);
  if (r.status === 416) { await r.body?.cancel(); fs.rmSync(part, { force: true }); fs.rmSync(mark, { force: true }); return download(url, file); }
  if (r.status !== 206) have = 0;
  tag = r.headers.get("etag") || r.headers.get("last-modified"); if (tag && tag.startsWith("W/")) tag = r.headers.get("last-modified");
  fs.writeFileSync(mark, JSON.stringify({ tag }));
  const total = have + (+r.headers.get("content-length") || 0), fd = fs.openSync(part, have ? "a" : "w"); let got = have, shown = 0;
  try { for await (const chunk of r.body) { fs.writeSync(fd, chunk); got += chunk.length; if (Date.now() - shown > 5000) { shown = Date.now(); console.log(`  ${mb(got)}${total ? " of " + mb(total) : ""}`); } } }
  finally { fs.closeSync(fd); }
  if (total && got !== total) throw new Error(`The download stopped at ${mb(got)} of ${mb(total)}. Run the same command again to carry on.`);
  fs.rmSync(mark); fs.renameSync(part, file); return got;
}
const md5 = file => new Promise((ok, no) => { const h = crypto.createHash("md5"); fs.createReadStream(file).on("data", d => h.update(d)).on("end", () => ok(h.digest("hex"))).on("error", no); });

async function getOsm(slug, dir) {
  const url = `${GEOFABRIK}/${slug}-latest.osm.pbf`, file = path.join(dir, path.basename(slug) + ".osm.pbf"), tmp = file + ".new";
  for (let go = 0; go < 2; go++) {
    const bytes = await download(url, tmp), r = await ask(url + ".md5"), want = r.ok ? (await r.text()).trim().split(/\s+/)[0].toLowerCase() : null;
    if (want && want !== await md5(tmp)) { console.log("  checksum differs (the file may have been replaced during the download); starting again"); fs.rmSync(tmp); continue; }
    fs.renameSync(tmp, file); return { bytes, checked: !!want };
  }
  throw new Error("The checksum of " + url + " failed twice.");
}

/* every row of an ArcGIS layer, in id order, written with `put(attributes, geometry, domains)` */
async function eachRow(src, { page, geom, file, line }) {
  const q = o => `${src.layer}/query?` + new URLSearchParams(o), js = async u => {
    for (let i = 0; ; i++) { const r = await ask(u); let d; try { d = await r.json(); } catch (e) { d = { error: { message: "not JSON" } }; } if (!d.error) return d; if (i === 4) throw new Error(`${new URL(u).host}: ${d.error.message} ${(d.error.details || []).join(" ")}`); await sleep(process.env.FA_FAST ? 20 : 3000 * 2 ** i); } };
  const info = await js(`${src.layer}?f=json`), oid = info.objectIdField || (info.fields.find(f => f.type === "esriFieldTypeOID") || {}).name;
  const f = src.f, cols = [...new Set(Object.values(f).flat().filter(Boolean))], gone = cols.filter(c => !info.fields.some(x => x.name === c));
  if (gone.length) throw new Error(`${src.label}: the layer no longer has the column(s) ${gone.join(", ")}. Open ${src.layer} and update regions.js. The old file is kept.`);
  const dom = {}; for (const x of info.fields) if (x.domain && x.domain.codedValues) dom[x.name] = new Map(x.domain.codedValues.map(c => [String(c.code), c.name]));
  const val = (a, c) => { const v = a[c]; return v == null ? "" : dom[c] && dom[c].get(String(v)) || v; };
  const total = (await js(q({ where: src.where, returnCountOnly: "true", f: "json" }))).count;
  const part = file + ".part", mark = part + ".json"; let st = { last: -1, n: 0, size: 0, total };
  if (fs.existsSync(mark) && fs.existsSync(part)) { const old = JSON.parse(fs.readFileSync(mark, "utf8")); if (old.total === total) { st = old; fs.truncateSync(part, st.size); console.log(`  carrying on at ${st.n} of ${total}`); } }
  const fd = fs.openSync(part, st.n ? "a" : "w"), size = Math.min(page, info.maxRecordCount || page); let shown = Date.now();
  try { for (;;) {
    const d = await js(q({ where: `(${src.where}) AND ${oid}>${st.last}`, outFields: [oid, ...cols].join(","), orderByFields: oid, resultRecordCount: String(size), outSR: "4326", f: "json", ...geom }));
    if (!d.features || !d.features.length) break;
    let out = ""; for (const x of d.features) { const l = line(c => val(x.attributes, c), x.geometry, x.attributes[oid]); if (l) out += l + "\n"; }
    st.last = d.features[d.features.length - 1].attributes[oid]; st.n += d.features.length; const b = Buffer.from(out); fs.writeSync(fd, b); st.size += b.length; fs.writeFileSync(mark, JSON.stringify(st));
    if (Date.now() - shown > 5000) { shown = Date.now(); console.log(`  ${st.n} of ${total}`); }
    await sleep(process.env.FA_FAST ? 0 : 200);
  } } finally { fs.closeSync(fd); }
  if (st.n < total * 0.995) throw new Error(`${src.label}: only ${st.n} of ${total} rows came back. The old file is kept.`);
  fs.rmSync(mark); fs.renameSync(part, file); return { rows: st.n, edited: info.editingInfo && info.editingInfo.lastEditDate ? new Date(info.editingInfo.lastEditDate).toISOString().slice(0, 10) : null };
}
const first = (get, cols) => { for (const c of [].concat(cols || [])) { const v = L.cell(get(c)); if (v) return v; } return ""; };
const getArcAddr = (src, file) => eachRow(src, { page: 2000, file, geom: { geometryPrecision: "6" }, line: (get, g, id) => {
  if (!g || !(Math.abs(g.y) > 1)) return ""; const f = src.f;
  /* both spellings of a street or a mailing town are kept, split by "|" */
  const all = c => [...new Set([].concat(c || []).map(x => L.cell(get(x))).filter(Boolean))].join("|");
  return [first(get, f.num), all(f.street), first(get, f.town), all(f.postal), all(f.name), first(get, f.type), first(get, f.place), g.y.toFixed(6), g.x.toFixed(6), id].map(L.cell).join("\t"); } });
const getAreas = (src, file) => eachRow(src, { page: 500, file, geom: { geometryPrecision: "5", maxAllowableOffset: "0.00004" }, line: (get, g, id) => {
  const n = [...new Set(src.f.name.map(c => L.cell(get(c))).filter(Boolean))]; if (!n.length || !g || !g.rings) return "";
  return JSON.stringify({ id, n, rings: g.rings.map(r => r.map(p => [L.r5(p[1]), L.r5(p[0])])) }); } });

/* ---------- Statistics Canada's zip ---------- */
function zipList(fd) {
  const size = fs.fstatSync(fd).size, rd = (pos, n) => { const b = Buffer.alloc(n); fs.readSync(fd, b, 0, n, pos); return b; };
  const tail = rd(Math.max(0, size - 66000), Math.min(size, 66000)), e = tail.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6])); if (e < 0) throw new Error("Not a complete zip file.");
  let n = tail.readUInt16LE(e + 10), len = tail.readUInt32LE(e + 12), off = tail.readUInt32LE(e + 16);
  if (off === 0xffffffff || n === 0xffff || len === 0xffffffff) { const z = rd(Number(tail.readBigUInt64LE(e - 20 + 8)), 56); n = Number(z.readBigUInt64LE(32)); len = Number(z.readBigUInt64LE(40)); off = Number(z.readBigUInt64LE(48)); }
  const c = rd(off, len), out = []; let p = 0;
  for (let i = 0; i < n; i++) {
    const nl = c.readUInt16LE(p + 28), xl = c.readUInt16LE(p + 30), cl = c.readUInt16LE(p + 32), it = { method: c.readUInt16LE(p + 10), csize: c.readUInt32LE(p + 20), size: c.readUInt32LE(p + 24), at: c.readUInt32LE(p + 42), name: c.toString("utf8", p + 46, p + 46 + nl) };
    for (let x = p + 46 + nl, end = x + xl; x + 4 <= end; x += 4 + c.readUInt16LE(x + 2)) if (c.readUInt16LE(x) === 1) { let y = x + 4; for (const k of ["size", "csize", "at"]) if (it[k] === 0xffffffff) { it[k] = Number(c.readBigUInt64LE(y)); y += 8; } }
    out.push(it); p += 46 + nl + xl + cl;
  }
  return { out, open(it) { const h = rd(it.at, 30), start = it.at + 30 + h.readUInt16LE(26) + h.readUInt16LE(28), s = fs.createReadStream(null, { fd, autoClose: false, start, end: start + it.csize - 1, highWaterMark: 1 << 20 }); if (it.method === 0) return s; if (it.method !== 8) throw new Error("Zip method " + it.method + " is not supported."); return s.pipe(zlib.createInflateRaw()); } };
}
function csvRow(l) { if (!l.includes('"')) return l.split(","); const o = []; let c = "", q = false; for (let i = 0; i < l.length; i++) { const x = l[i]; if (q) { if (x === '"') { if (l[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"') q = true; else if (x === ",") { o.push(c); c = ""; } else c += x; } o.push(c); return o; }
/* Statistics Canada Lambert (EPSG:3347) metres to latitude and longitude */
const lambert = (() => { const a = 6378137, f = 1 / 298.257222101, e = Math.sqrt(2 * f - f * f), R = Math.PI / 180, m = p => Math.cos(p) / Math.sqrt(1 - (e * Math.sin(p)) ** 2), t = p => Math.tan(Math.PI / 4 - p / 2) / ((1 - e * Math.sin(p)) / (1 + e * Math.sin(p))) ** (e / 2);
  const p1 = 49 * R, p2 = 77 * R, p0 = 63.390675 * R, l0 = -(91 + 52 / 60) * R, n = Math.log(m(p1) / m(p2)) / Math.log(t(p1) / t(p2)), F = m(p1) / (n * t(p1) ** n), r0 = a * F * t(p0) ** n;
  return (x, y) => { x -= 6200000; y -= 3000000; const r = Math.hypot(x, r0 - y), T = (r / (a * F)) ** (1 / n), th = Math.atan2(x, r0 - y); let p = Math.PI / 2 - 2 * Math.atan(T); for (let i = 0; i < 8; i++) p = Math.PI / 2 - 2 * Math.atan(T * ((1 - e * Math.sin(p)) / (1 + e * Math.sin(p))) ** (e / 2)); return [p / R, (th / n + l0) / R]; }; })();
async function readNar(zip, src, file) {
  const fd = fs.openSync(zip, "r"), z = zipList(fd), pick = re => z.out.filter(i => re.test(i.name) && /\.csv$/i.test(i.name)), mine = l => { const m = l.filter(i => new RegExp(`_${src.prov}(\\D|$)`).test(path.basename(i.name))); return m.length ? m : l; };
  const each = async (it, fn) => { const rl = require("readline").createInterface({ input: z.open(it), crlfDelay: Infinity }); let head = null; for await (let l of rl) { if (!head) { head = csvRow(l.replace(/^\uFEFF/, "")).map(h => h.trim().toUpperCase()); continue; } const c = csvRow(l); fn(k => { const i = head.indexOf(k); return i < 0 ? "" : c[i] || ""; }, head); } };
  const at = g => { const a = +g("BG_LATITUDE"), b = +g("BG_LONGITUDE"); if (a && b) return [a, b, "building"]; if (+g("BG_X") && +g("BG_Y")) return [...lambert(+g("BG_X"), +g("BG_Y")), "building"]; const c = +g("BF_REPPOINT_LATITUDE") || +g("REPPOINT_LATITUDE"), d = +g("BF_REPPOINT_LONGITUDE") || +g("REPPOINT_LONGITUDE"); return c && d ? [c, d, "blockface"] : null; };
  const loc = new Map(); for (const it of mine(pick(/location/i))) await each(it, g => { if (g("PROV_CODE") && g("PROV_CODE") !== src.prov) return; const p = at(g); if (p) loc.set(g("LOC_GUID"), p); });
  const w = L.lineWriter(file + ".part"), seen = new Set(); let bad = 0;
  for (const it of mine(pick(/address/i))) await each(it, g => {
    if (g("PROV_CODE") && g("PROV_CODE") !== src.prov) return; const id = g("LOC_GUID"), num = g("CIVIC_NO"); if (!num) return;
    const p = at(g) || loc.get(id); if (!p) { bad++; return; }
    const st = (a, b, c) => [g(a), g(b), g(c)].filter(Boolean).join(" "), s = [...new Set([st("OFFICIAL_STREET_NAME", "OFFICIAL_STREET_TYPE", "OFFICIAL_STREET_DIR"), st("MAIL_STREET_NAME", "MAIL_STREET_TYPE", "MAIL_STREET_DIR")])].filter(Boolean).join("|"), k = id + "|" + num + "|" + s; if (seen.has(k)) return; seen.add(k);
    w.put([num + g("CIVIC_NO_SUFFIX"), s, g("CSD_ENG_NAME"), g("MAIL_MUN_NAME"), "", g("BU_USE") === "3" ? "Non-residential" : "", p[2], p[0].toFixed(6), p[1].toFixed(6), id.slice(0, 8)].map(L.cell).join("\t")); });
  const rows = w.close(); fs.closeSync(fd); if (rows < (process.env.FA_FAST ? 1 : 100000)) throw new Error(`Only ${rows} Alberta addresses were read (${bad} had no position). The zip's layout may have changed: ${z.out.slice(0, 6).map(i => i.name).join(", ")}`);
  fs.renameSync(file + ".part", file); return { rows, noPosition: bad };
}

async function main() {
  const D = L.dataDir(), book = path.join(D, "status.json"), read = () => fs.existsSync(book) ? JSON.parse(fs.readFileSync(book, "utf8")) : {}, S = read();
  if (args.includes("--only") && !/^(osm|addr|areas)$/.test(ONLY || "")) { console.log("--only takes osm, addr or areas"); process.exit(1); }
  if (args.includes("--status")) { console.log("Map data folder: " + D); for (const [k, v] of Object.entries(S)) console.log(`${k.padEnd(12)} ${v.when.slice(0, 10)}  ${v.bytes ? mb(v.bytes) : v.rows + " rows"}${v.edited ? ", source last changed " + v.edited : ""}  ${v.from}`); return; }
  const keys = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--only"); if (!keys.length || keys.some(k => !REGIONS[k])) { console.log("Say which regions: " + Object.keys(REGIONS).join(", ")); process.exit(1); }
  let failed = 0;
  for (const k of keys) {
    const g = REGIONS[k], dir = path.join(D, k); fs.mkdirSync(dir, { recursive: true });
    const step = async (id, from, file, fn) => {
      const old = S[id]; if (!FORCE && old && old.from === from && fs.existsSync(file) && Date.now() - new Date(old.when) < DAYS * 864e5) { console.log(`${g.name}: ${path.basename(file)} is from ${old.when.slice(0, 10)}, kept`); return; }
      console.log(`${g.name}: getting ${path.basename(file)} from ${new URL(from).host}`);
      try { const r = await fn(); const now = read(); S[id] = now[id] = { when: new Date().toISOString(), from, ...r }; fs.writeFileSync(book, JSON.stringify(now, null, 1)); /* read again first: another run may have added its own rows */ console.log(`  done: ${r.bytes ? mb(r.bytes) : r.rows + " rows"}`); }
      catch (e) { failed++; console.log("  STOPPED: " + e.message); } };
    if (!ONLY || ONLY === "osm") for (const o of g.osm) await step(`${k}/osm/${path.basename(o)}`, `${GEOFABRIK}/${o}-latest.osm.pbf`, path.join(dir, path.basename(o) + ".osm.pbf"), () => getOsm(o, dir));
    if (g.addr && (!ONLY || ONLY === "addr")) { const file = path.join(dir, "addresses.tsv");
      if (g.addr.kind === "nar") await step(`${k}/addresses`, g.addr.url, file, async () => { const zip = path.join(D, "nar-" + path.basename(g.addr.url)); if (!fs.existsSync(zip)) await download(g.addr.url, zip); const r = await readNar(zip, g.addr, file); fs.rmSync(zip); return r; });
      else await step(`${k}/addresses`, g.addr.layer, file, () => getArcAddr(g.addr, file)); }
    if (!ONLY || ONLY === "areas") for (const [i, a] of g.areas.entries()) await step(`${k}/areas${i}`, a.layer, path.join(dir, `areas${i}.ndjson`), () => getAreas(a, path.join(dir, `areas${i}.ndjson`)));
  }
  console.log(failed ? `${failed} file(s) not fetched. Any older copy was kept.` : "All files are here. Next: node tools/local-pins/build.js " + keys.join(" "));
  process.exitCode = failed ? 1 : 0;
}
if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
module.exports = { lambert, csvRow, zipList };
