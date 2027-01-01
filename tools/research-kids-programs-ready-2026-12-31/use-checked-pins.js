/* Compare this batch's pins with this PC's own map files, before anything is added.

     node tools/local-pins/lookup.js nj --file tools/research-kids-programs-ready-2026-12-31/check-nj.json
     node tools/local-pins/lookup.js rd --file tools/research-kids-programs-ready-2026-12-31/check-rd.json
     node tools/research-kids-programs-ready-2026-12-31/use-checked-pins.js            shows, changes nothing
     node tools/research-kids-programs-ready-2026-12-31/use-checked-pins.js --write    improves the approximate pins in the six batch files

   Only an approximate or town-center pin is ever changed, and only for a "high" row within 2 km. An exact pin that differs by more
   than 300 m is printed for a person to look at. "pa": 1 stays when the PC found only the street address of a place whose own page
   names no exact spot. --in <folder> reads the lookup results from somewhere else. */
"use strict";
const fs = require("fs"), path = require("path"), D = __dirname, ROOT = path.join(D, "..", ".."), a = process.argv.slice(2), i = a.indexOf("--in");
const IN = i < 0 ? path.join(ROOT, "research", "pins", "local") : a[i + 1], write = a.includes("--write"), J = f => JSON.parse(fs.readFileSync(f, "utf8"));
const pins = J(path.join(D, "pins.json")), key = (n, t) => n + "|" + t, better = new Map(), look = [], agree = [], none = [];
for (const k of ["nj", "rd"]) {
  const f = path.join(IN, `${k}-check-${k}.json`); if (!fs.existsSync(f)) { console.log(`(no ${f}; run lookup.js for ${k} first)`); continue; }
  const rows = new Map(J(f).map(r => [key(r.n, r.t), r]));
  for (const p of pins.filter(p => p.site === k)) {
    const r = rows.get(key(p.n, p.t)); if (!r || !r.new || r.conf === "miss") { none.push(p); continue; }
    const m = r.moved_m, line = `${k} ${p.n} (${p.t}): ${m} m apart, ${r.conf}, ${r.what} [${r.src}]`;
    if (r.conf === "high" && m <= 300 && !p.pa) agree.push(p);
    else if (p.pa && r.conf === "high" && m <= 2000 && r.src) better.set(k + "|" + key(p.n, p.t), { ll: r.new.map(x => +x.toFixed(5)), src: r.src + ", " + r.what, keep: !!p.research_pa && /street address/.test(r.what || "") });
    else if (m > 300) look.push(line + (p.pa ? "  (pin here is approximate)" : "  (PIN HERE IS EXACT)"));
  }
}
console.log(`${agree.length} exact pins agree. ${better.size} approximate pins can be improved. ${none.length} not found on this PC, so they keep their pin and note.`);
if (look.length) console.log(`\nLook at these ${look.length}:\n` + look.join("\n"));
for (const [n, b] of better) console.log(`  better: ${n.replace(/\|/g, " / ")} -> ${b.src}${b.keep ? " (stays approximate)" : ""}`);
if (write) for (const f of fs.readdirSync(D).filter(f => /^(nj|ab)-\d-.*\.json$/.test(f))) {
  const k = f.startsWith("nj") ? "nj" : "rd", list = J(path.join(D, f)); let c = 0;
  for (const r of list) { const b = better.get(k + "|" + key(r.n, r.t)); if (b) { r.ll = b.ll; if (!b.keep) delete r.pa; r._pinsrc = b.src; c++; } }
  if (c) { fs.writeFileSync(path.join(D, f), "[\n" + list.map(o => JSON.stringify(o)).join(",\n") + "\n]\n"); console.log(`${f}: ${c} pins improved`); }
} else console.log("\nNothing changed. Add --write to use the better pins.");
