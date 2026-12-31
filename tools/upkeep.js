/* Upkeep report for all four sites: what needs attention, so a short session can go straight to it.
   Usage: node tools/upkeep.js            (read-only; changes nothing)
     node tools/upkeep.js --prune         also removes events that are fully over from the events files

   Reports, per region:
   - events that are over (every date past, or past their "until") — the site already hides them; --prune tidies the file
   - events whose last date or "until" falls in the next 30 days (look for the next run or term)
   - events not checked in over 2 months
   - places whose text names a date that has passed (the monthly review's group 1)
   - places not checked in over 6 months, and places with no drive times yet */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const PRUNE = process.argv.includes("--prune");
const today = new Date().toLocaleDateString("en-CA");
const addDays = (ymd, n) => { const d = new Date(ymd + "T12:00:00"); d.setDate(d.getDate() + n); return d.toLocaleDateString("en-CA"); };
const soon = addDays(today, 30), old2 = addDays(today, -61), old6 = addDays(today, -183);
const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };

for (const [label, dir] of [["Maine", "."], ["Central Alberta", "reddeer"], ["North Jersey", "nnj"], ["New Hampshire", "nh"], ["Vermont", "vt"]]) {
  const pf = path.join(ROOT, dir, "places.js"), ef = path.join(ROOT, dir, "events.js");
  const P = new Function(fs.readFileSync(pf, "utf8") + ";return PLACES")();
  const W = {}; let esrc = fs.readFileSync(ef, "utf8"); new Function("window", esrc)(W);
  const E = W.EVENTS;
  console.log(`\n=== ${label}: ${P.filter(p => !p.same && !p.gone).length} places, ${E.length} events`);

  const last = e => e.d ? e.d.slice().sort().pop() : e.until || null;
  const over = E.filter(e => { const l = last(e); return l && l < today; });
  const ending = E.filter(e => { const l = last(e); /* a series meets on a pattern (r) or lists dates about a week apart; a camp week or a show's run isn't one */
    const span = e.d && e.d.length > 3 ? (new Date(l) - new Date(e.d.slice().sort()[0])) / 864e5 : 0;
    const series = e.r || (span > 14 && span / (e.d.length - 1) >= 5);
    return series && l && l >= today && l <= soon; });
  const stale = E.filter(e => !over.includes(e) && (!e.checked || e.checked < old2));
  const show = (t, L, f) => { if (L.length) console.log(`\n${t} (${L.length}):\n` + L.map(f).join("\n")); };
  show("Events that are over" + (PRUNE ? ", removed" : " (run with --prune to remove)"), over, e => `  - ${e.n} @ ${e.at} (last ${last(e)})`);
  show("Repeating events ending in the next 30 days: look for the next term", ending, e => `  - ${e.n} @ ${e.at} (last ${last(e)})${e.web ? "  " + e.web : ""}`);
  show("Events not checked in 2+ months", stale, e => `  - ${e.n} @ ${e.at} (checked ${e.checked || "never"})`);

  // places whose visible text names a date that has passed, e.g. "Dec 12", "Jan 4–8 2027", "fall 2026"
  const live = P.map((p, i) => ({ p, i })).filter(x => !x.p.same && !x.p.gone);
  const past = [], tidy = [];
  const y0 = +today.slice(0, 4);
  for (const { p, i } of live) {
    /* text that a lapsing note (p.xt) already hides is not flagged; fields are joined with " | " so a date never runs into the next field */
    const T = { hs: p.hs, ct: p.ct, hsp: p.hsp }; for (const [u, k, f] of p.xt || []) if (today > u && T[k]) T[k] = T[k].replace(f, "");
    const txt = [T.hs, T.ct, T.hsp].filter(Boolean).join(" | ");
    const lapsed = (p.xt || []).filter(x => today > x[0]).length; if (lapsed) tidy.push("  - " + p.n + " (p" + i + "): " + lapsed + " lapsed note(s) in xt, safe to delete from the data");
    /* every dated mention with a year; a range ("Nov 13, 2026 – Feb 12, 2027", "Dec 4–20, 2026") counts by its end.
       A place is flagged only when its latest date has passed, so a range still running isn't a false alarm. */
    const M = "(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)[a-z]*\\.?";
    const re = new RegExp(`\\b${M}\\s+(\\d{1,2})(?:,?\\s*(20\\d\\d))?(?:\\s*[–-]\\s*(?:${M}\\s+)?(\\d{1,2})(?:,?\\s*(20\\d\\d))?)?`, "g");
    let latest = null, shown = "";
    for (const m of txt.matchAll(re)) {
      const [, m1, d1, y1, m2, d2, y2] = m; const y = +(y2 || y1); if (!y) continue; // only dates with a year are certain
      const end = d2 ? new Date(y, MON[(m2 || m1).toLowerCase()], +d2) : new Date(y, MON[m1.toLowerCase()], +d1);
      const ymd = end.toLocaleDateString("en-CA"); if (!latest || ymd > latest) { latest = ymd; shown = m[0].trim(); }
    }
    /* "closed Dec 14, 2026 to February 2027": a month and year with no day counts to the end of that month */
    for (const m of txt.matchAll(new RegExp("\\b" + M + ",?\\s+(20\\d\\d)\\b", "g"))) { const e = new Date(+m[2], MON[m[1].toLowerCase()] + 1, 0).toLocaleDateString("en-CA"); if (!latest || e > latest) { latest = e; shown = m[0].trim(); } }
    if (latest && latest < today && !p.hy) past.push(`  - ${p.n} (p${i}): "${shown}"`);
    if (/\b(spring|summer|fall|autumn|winter)\s+(20\d\d)\b/i.test(txt)) { const yy = +RegExp.$2; if (yy < y0) past.push(`  - ${p.n} (p${i}): "${RegExp.lastMatch}"`); }
  }
  if (past.length) console.log(`\nPlaces naming a date that has passed: recheck these (${past.length}):\n` + past.join("\n"));
  if (tidy.length) console.log("\nLapsed dated-text notes (xt), tidy when convenient (" + tidy.length + "):\n" + tidy.join("\n"));
  const oldP = live.filter(x => !x.p.checked || x.p.checked < old6);
  if (oldP.length) console.log(`\nPlaces not checked in 6+ months: ${oldP.length} (the monthly review works through these)`);

  // drive-time coverage
  const dd = path.join(ROOT, dir, "drive");
  try { const f = fs.readdirSync(dd).find(n => n.endsWith(".json")); const j = JSON.parse(fs.readFileSync(path.join(dd, f), "utf8"));
    const n = j.m.length;
    if (n < P.length) console.log(`\nDrive times cover ${n} of ${P.length} place slots: run node tools/build-drive.js`);
  } catch (e) { /* no drive folder */ }

  if (PRUNE && over.length) {
    const lines = esrc.split("\n"); let removed = 0;
    /* two events can share a name and host (a team's home games), so take the same one of them, counted in file order; last first, so earlier counts hold */
    for (const e of over.slice().reverse()) { const key = `{n:${JSON.stringify(e.n)},at:${JSON.stringify(e.at)},`, nth = E.filter(x => x.n === e.n && x.at === e.at).indexOf(e);
      const at = lines.flatMap((l, i) => l.startsWith(key) ? [i] : []); if (at[nth] >= 0) { lines.splice(at[nth], 1); removed++; } }
    esrc = lines.join("\n").replace(/,\n\];/, "\n];");
    new Function("window", esrc)({}); // still parses
    fs.writeFileSync(ef, esrc); console.log(`\nRemoved ${removed} finished events from ${dir}/events.js`);
  }
}
console.log("");
