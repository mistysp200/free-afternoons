// node tools/season-check.js [--list] [--accept] : cards whose season (m), opening hours (h) and hours line (hs) disagree, on every site.
// Reminders, except a backwards day or month range in h, which makes a place read Closed every day and is an error.
// --list prints every open row; --accept files today's rows as looked at (tools/season-check-ok.json). A row comes back when its season or hours change.
const fs = require("fs"), path = require("path"), crypto = require("crypto"), ROOT = path.join(__dirname, ".."), OKF = path.join(__dirname, "season-check-ok.json");
const M = "jan feb mar apr may jun jul aug sep oct nov dec".split(" "), MRE = "(jan|feb|mar|apr|may|june?|july?|aug|sept?|oct|nov|dec)[a-z]*\\.?";
const HOL = [[/memorial day|victoria day/gi, "May"], [/labou?r day/gi, "Sep"], [/columbus day|indigenous peoples['’]? day/gi, "Oct"], [/thanksgiving/gi, "Nov"], [/easter/gi, "Apr"], [/christmas/gi, "Dec"], [/halloween/gi, "Oct"]];
const YEAR = /year[- ]?round|all year|year[- ]long|all seasons|four seasons/i, SEASONAL = /\b(open seasonally|in season\b|seasonal(ly)? (hours|only)|closed (for|in|during) (the )?(winter|season|summer)|closed for the season|winters? closed)/i;
const span = (a, b) => { const s = new Set(); for (let i = a; ; i = i % 12 + 1) { s.add(i); if (i === b) return s; } };
const months = m => { if (!m || m === "all") return span(1, 12); const [a, b] = String(m).split("-").map(Number); return span(a, b || a); };
const written = (t, ca) => { if (ca) t = t.replace(/thanksgiving/gi, "Oct"); for (const [r, v] of HOL) t = t.replace(r, v); const out = new Set(), D = "(?:\\s+\\d{1,2}(?:st|nd|rd|th)?)?(?:,?\\s+20\\d\\d)?\\s*", re = new RegExp("\\b" + MRE + D + "(?:–|-|—|to|through|thru|until|till)\\s*(?:(?:early|mid|late|the end of|end of)[- ]?)?" + MRE + "\\b", "gi"); let k;
  while (k = re.exec(t)) for (const x of span(M.indexOf(k[1].slice(0, 3).toLowerCase()) + 1, M.indexOf(k[2].slice(0, 3).toLowerCase()) + 1)) out.add(x); return out; };
exports.backwards = h => (h && typeof h === "object" ? Object.values(h) : [h]).some(v => typeof v === "string" && v.split(";").some(g => g.trim().split(" ")[0].split(",").some(d => { const [a, b] = d.split("-").map(Number); return b !== undefined && a > b; })));
exports.why = (p, ca) => { const hs = p.hs || "", ms = months(p.m), part = ms.size < 12, w = written(hs, ca), split = p.h && typeof p.h === "object";
  if (part && YEAR.test(hs)) return "listed for part of the year, but its hours line says year-round";
  if (part && w.size && [...w].some(x => !ms.has(x))) return "its hours line names months outside its season";
  if (split) { const u = new Set(); for (const k of Object.keys(p.h)) for (const x of months(k)) u.add(x); if ([...ms].some(x => !u.has(x)) && !(p.cx || []).length && !SEASONAL.test(hs)) return "its opening hours skip months it is listed for"; }
  if (!part && !split && p.h && !(p.cx || []).length && SEASONAL.test(hs)) return "listed all year with one set of hours, but its hours line says seasonal";
  return null; };
exports.key = p => crypto.createHash("sha1").update(JSON.stringify([p.n, p.t, p.m, p.h ?? null, p.hs])).digest("hex").slice(0, 10);
exports.run = (root = ROOT) => { const OK = fs.existsSync(OKF) ? JSON.parse(fs.readFileSync(OKF, "utf8")) : {}, open = [], bad = [];
  for (const [d, r] of [[".", "me"], ["nh", "nh"], ["nnj", "nj"], ["reddeer", "ab"], ["vt", "vt"]]) for (const p of new Function(fs.readFileSync(path.join(root, d, "places.js"), "utf8") + ";return PLACES")()) { if (p.gone || p.same) continue;
    if (exports.backwards(p.h)) bad.push(`${r}: ${p.n} (${p.t}) ${JSON.stringify(p.h)}`);
    const y = exports.why(p, r === "ab"), k = exports.key(p); if (y && !OK[k]) open.push({ r, k, n: p.n, t: p.t, y, m: p.m, hs: p.hs }); }
  return { open, bad, OK }; };
if (require.main === module) { const { open, bad, OK } = exports.run();
  bad.forEach(b => console.log("X day range runs backwards (write 0,5-6, not 5-0): " + b));
  if (process.argv.includes("--accept")) { for (const o of open) OK[o.k] = `${o.r} ${o.n}`; fs.writeFileSync(OKF, JSON.stringify(OK, null, 0).replace(/","/g, '",\n"') + "\n"); console.log("filed as looked at: " + open.length); }
  else { if (process.argv.includes("--list")) open.forEach(o => console.log(`${o.r} | ${o.n} (${o.t}) | ${o.y} | m ${o.m} | ${o.hs}`)); const c = {}; open.forEach(o => c[o.r] = (c[o.r] || 0) + 1); console.log(open.length ? "! season check: " + Object.entries(c).map(([r, n]) => r + " " + n).join(", ") + " to look at (node tools/season-check.js --list)" : "✓ season check"); }
  process.exit(bad.length ? 1 : 0); }
