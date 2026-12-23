"use strict";
/* Puts the New Year's closings in hours.json on Maine's library cards (the cx field in places.js).
     node tools/research-new-years-library-hours-2026-12-23/apply.js              dry run: each card's new closings
     node tools/research-new-years-library-hours-2026-12-23/apply.js --write      add them (through set-field.js)
   --christmas      also add Dec 24-29 closings from notices that say nothing about New Year's
   --held "Name"    also apply one of the held rows, once its calendar has been checked (repeat for more)
   --from DATE      leave out days before this (default today)
   Keeps every closing already on a card, and never changes one: a day that is already covered is skipped, and named
   when the notice says something different. Days a notice gives as normal hours are not written. Then run
   build-places.js and the other generators, and check.js, as after any places.js edit. */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, "../.."), args = process.argv.slice(2);
const val = k => args.flatMap((a, i) => a === k ? [args[i + 1]] : []);
const today = new Date(), pad = n => String(n).padStart(2, "0"), from = val("--from")[0] || `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
const held = new Set(val("--held")), rows = JSON.parse(fs.readFileSync(path.join(__dirname, "hours.json"), "utf8"));
const P = new Function(fs.readFileSync(path.join(ROOT, "places.js"), "utf8") + ";return PLACES")();
const onCard = (cx, day) => cx.find(([a, b]) => { const t = a.length === 5 ? day.slice(5) : day; return t >= a && t <= (b || a); });
const next = d => { const x = new Date(d + "T12:00Z"); x.setUTCDate(x.getUTCDate() + 1); return x.toISOString().slice(0, 10); };
const out = [], missing = [];
for (const h of held) if (!rows.some(r => r.status === "held" && r.n === h)) { console.error("no held row named " + h); process.exit(1); }
for (const r of rows) {
  const nye = r.status === "confirmed" || (r.status === "held" && held.has(r.n)), xmas = !nye && r.status !== "held" && args.includes("--christmas") && r.other.some(([, v]) => v !== "normal");
  if (!nye && !xmas) continue;
  const p = P.find(p => p.n === r.n && p.t === r.t && !p.same && !p.gone); if (!p) { missing.push(`${r.n} (${r.t})`); continue; }
  const cx = p.cx || [], yearly = (r.yearly || []).filter(d => !cx.some(c => c[0].length === 5 && onCard([c], "2026-" + d)));
  const days = [...r.other, ["2026-12-31", r.dec31], ["2027-01-01", r.jan1]].filter(([d, v]) => v && v !== "normal" && d >= from).sort((a, b) => a[0].localeCompare(b[0])), add = [];
  for (const [d, v] of days) {
    const c = onCard(cx, d), note = v === "closed" ? undefined : v;
    if (c) { if (c[2] !== note) console.log(`  differs, card kept: ${r.n}, ${d}: card "${c[2] || "closed"}", notice "${v}"`); continue; }
    if (yearly.includes(d.slice(5))) continue;
    const last = add[add.length - 1];
    if (!note && last && !last[2] && next(last[1] || last[0]) === d) last[1] = d; else add.push(note ? [d, d, note] : [d]);
  }
  for (const d of yearly) add.push([d]);
  if (!add.length) continue;
  /* dated closings first, then the every-year ones, each by date */
  const v = [...cx, ...add].sort((a, b) => (b[0].length - a[0].length) || a[0].localeCompare(b[0]));
  out.push({ n: r.n, t: r.t, v }); console.log(`${r.n} (${r.t})\n  + ${JSON.stringify(add)}`);
}
if (missing.length) { console.error("not on the site under this name, nothing written:\n" + missing.join("\n")); process.exit(1); }
if (!args.includes("--write")) console.log(`Dry run: ${out.length} cards would change.`);
else if (out.length) {
  const f = path.join(ROOT, "_review", "new-years-library-hours.json"); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(out));
  execFileSync(process.execPath, [path.join(ROOT, "tools/set-field.js"), ".", "cx", f], { cwd: ROOT, stdio: "inherit" });
} else console.log("Nothing to add.");
