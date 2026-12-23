"use strict";
/* Library hours from LibCal's standard /hours page (one system, same page on every library that uses it).
   Which libraries: tools/library-hours.json, rows of {host, rows:[{dir, n, t, loc}], skip:[days the page plainly has wrong]}; loc is the location's name on that page
   (leave it out when the page has only one). Pages are read through read-page.js, so robots.txt, LibCal's 10-second
   wait and the refusal rule all apply.

   node tools/library-hours.js                      closings and changed hours in the next 120 days, against each card
   node tools/library-hours.js --only curtis        hosts matching this
   node tools/library-hours.js --raw <host>         locations and every marked day on one page (for adding a row)
   node tools/library-hours.js --write              saves the new closings to _review/library-hours-<dir>.json for set-field.js (cx)
   --days 1                                         reread pages older than this many days (default 7)

   Rules: a closing the page shows is trusted. A day the page leaves blank or shows as open is never read as "open" on
   the card; it only goes in the report. A closing counts only where that weekday is normally open on the same page. */
const fs = require("fs"), path = require("path"), { read } = require("./read-page.js");
const ROOT = path.join(__dirname, ".."), MAP = path.join(__dirname, "library-hours.json");
const MONTHS = "January February March April May June July August September October November December".split(" ");
const pad = n => String(n).padStart(2, "0"), clean = s => s.replace(/<[^>]+>/g, " ").replace(/&ndash;/g, "–").replace(/&amp;/g, "&").replace(/&#0?39;|&rsquo;/g, "'").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

/* the page to {location: {"2027-01-01": {text, closed, changed}}} */
function parse(html) {
  const out = {};
  for (const tb of html.split(/<table/i).slice(1)) {
    const head = new RegExp("\\b(" + MONTHS.join("|") + ")\\s+(20\\d\\d)\\b").exec(clean(tb.slice(0, 6000))); if (!head) continue;
    const mo = MONTHS.indexOf(head[1]) + 1, yr = +head[2];
    for (const cell of tb.split(/<td/i).slice(1)) {
      const d = new RegExp(">\\s*" + head[1] + " (\\d{1,2})\\s*<").exec(cell); if (!d) continue;
      const day = `${yr}-${pad(mo)}-${pad(+d[1])}`;
      for (const loc of cell.split(/(?=<div class="[^"]*s-lc-hm-loc\b)/).slice(1)) {
        const name = clean((/loc_name">([\s\S]*?)<\/div>/.exec(loc) || [])[1] || ""), rest = loc.replace(/<div class="\s*loc_name">[\s\S]*?<\/div>/, ""), text = clean("<x " + rest.slice(rest.indexOf("<div") + 4));
        if (!text) continue;
        (out[name] = out[name] || {})[day] = { text, closed: /s-lc-closed/.test(rest) || /^closed\b/i.test(text), changed: /s-lc-h-excep/.test(rest) };
      }
    }
  }
  return out;
}
const dow = s => new Date(s + "T12:00Z").getUTCDay();
/* the weekday's usual entry on this page: the text seen most often, marked exceptions aside */
function usual(days) {
  const n = {}; for (const [d, x] of Object.entries(days)) if (!x.changed) { const k = dow(d); (n[k] = n[k] || {})[x.closed ? "closed" : x.text] = ((n[k] || {})[x.closed ? "closed" : x.text] || 0) + 1; }
  return k => { const e = Object.entries(n[k] || {}).sort((a, b) => b[1] - a[1])[0]; return e ? e[0] : ""; };
}
/* days that differ from the usual week: [{day, closed, text, usual}] */
function specials(days, from, to) {
  const u = usual(days), out = [];
  for (const d of Object.keys(days).sort()) { if (d < from || d > to) continue; const x = days[d], w = u(dow(d)); if (!w || w === "closed" && x.closed) continue; if (x.closed ? w !== "closed" : x.text !== w) out.push({ day: d, closed: x.closed, text: x.text, usual: w }); }
  return out;
}
/* a shorter day than usual, worded for the card ("Open 9 am to 1 pm"); "" when the hours are not one plain range, or not shorter */
function shorter(text, usual) {
  const R = /^(\d{1,2})(?::(\d\d))?(am|pm) – (\d{1,2})(?::(\d\d))?(am|pm)/, t = (h, m, x) => (+h % 12) + (x === "pm" ? 12 : 0) + (+m || 0) / 60, a = R.exec(text), u = R.exec(usual);
  if (!a || !u || /–.*–/.test(usual) || t(a[4], a[5], a[6]) - t(a[1], a[2], a[3]) >= t(u[4], u[5], u[6]) - t(u[1], u[2], u[3])) return "";
  const say = (h, m, x) => h + (m && m !== "00" ? ":" + m : "") + " " + x; return `Open ${say(a[1], a[2], a[3])} to ${say(a[4], a[5], a[6])}`;
}
const onCard = (cx, day) => (cx || []).find(([a, b]) => { const t = a.length === 5 ? day.slice(5) : day; return t >= a && t <= (b || a); });
module.exports = { parse, usual, specials, shorter, onCard };

if (require.main === module) (async () => {
  const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; }, days = +(opt("--days") || 7);
  const get = host => read("https://" + host + ".libcal.com/hours", { days });
  const iso = d => d.toISOString().slice(0, 10), from = iso(new Date()), to = iso(new Date(Date.now() + 120 * 864e5));
  if (opt("--raw")) for (const host of opt("--raw").split(",")) {
    const r = await get(host); if (r.skipped) { console.log(host, "SKIPPED", r.skipped, r.why); continue; }
    const p = parse(r.html); console.log(`${host}: status ${r.status}, ${Object.keys(p).length} locations`);
    for (const [n, d] of Object.entries(p)) { const k = Object.keys(d).sort(), u = usual(d); console.log(`  "${n}" ${k[0]} to ${k[k.length - 1]} | ` + [0, 1, 2, 3, 4, 5, 6].map(i => "SMTWTFS"[i] + " " + (u(i) || "?")).join(", ")); console.log("     " + specials(d, from, to).map(s => s.day.slice(5) + " " + s.text).join("; ")); }
  }
  if (opt("--raw")) return;
  const map = JSON.parse(fs.readFileSync(MAP, "utf8")).filter(m => !opt("--only") || m.host.includes(opt("--only"))), places = {}, write = {}; let pages = 0;
  const load = d => places[d] = places[d] || new Function(fs.readFileSync(path.join(ROOT, d, "places.js"), "utf8") + ";return PLACES")();
  const lines = [], one = async m => {
    const r = await get(m.host); if (r.skipped || r.status !== 200) { lines.push(`! ${m.host}: not read (${r.skipped || r.status} ${r.why || ""})`); return; }
    pages++; const all = parse(r.html), names = Object.keys(all);
    for (const row of m.rows) {
      const p = load(row.dir).find(p => p.n === row.n && p.t === row.t && !p.same && !p.gone), d = row.loc ? all[row.loc] : names.length === 1 ? all[names[0]] : null;
      if (!p || !d) { lines.push(`! ${m.host}: ${!p ? "no listing " + row.n : "location " + (row.loc || "?") + " not on the page (" + names.join(", ") + ")"}`); continue; }
      const add = [];
      for (const s of specials(d, from, to)) { if ((m.skip || []).includes(s.day)) continue; const c = onCard(p.cx, s.day);
        if (s.closed && !c) { add.push(s.day); lines.push(`+ ${row.n} (${row.t}): closed ${s.day}, not on the card`); }
        else if (s.closed && c[2]) lines.push(`? ${row.n}: page says closed ${s.day}, card says "${c[2]}"`);
        else if (!s.closed && !c) { const g = shorter(s.text, s.usual); if (g) add.push([s.day, s.day, g]); lines.push(`${g ? "+" : " "} ${row.n}: ${s.day} ${s.text} (usually ${s.usual})`); }
        else if (!s.closed && c && !c[2]) lines.push(`? ${row.n}: card says closed ${s.day}, page says ${s.text}`); }
      if (add.length) { const runs = add.filter(Array.isArray); for (const x of add) { if (Array.isArray(x)) continue; const l = runs[runs.length - 1]; if (l && !l[2] && Date.parse(x) - Date.parse(l[l.length - 1]) === 864e5) l[1] = x; else runs.push([x]); }
        (write[row.dir] = write[row.dir] || []).push({ n: row.n, t: row.t, v: [...(p.cx || []), ...runs].sort((a, b) => (b[0].length - a[0].length) || a[0].localeCompare(b[0])) }); }
    }
  };
  const q = map.slice(); await Promise.all(Array.from({ length: 8 }, async () => { while (q.length) await one(q.shift()); }));
  console.log(lines.sort().join("\n")); console.log(`\n${pages} of ${map.length} pages read; ${Object.values(write).flat().length} cards with a closing to add`);
  if (args.includes("--write")) for (const d in write) { fs.mkdirSync(path.join(ROOT, "_review"), { recursive: true }); const f = `_review/library-hours-${d === "." ? "me" : d}.json`; fs.writeFileSync(path.join(ROOT, f), JSON.stringify(write[d])); console.log(`node tools/set-field.js ${d} cx ${f}`); }
})();
