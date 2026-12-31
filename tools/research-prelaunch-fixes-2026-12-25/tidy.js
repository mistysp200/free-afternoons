// node tools/research-prelaunch-fixes-2026-12-25/tidy.js me|nj|nh|ab [...] : place rows that hold the same field twice (h:null,h:"..."), one site's places.js at a time.
// The page reads the last one, so the earlier ones do nothing but mislead whoever edits the row next. They are taken out, and a row is changed only if it reads
// exactly the same before and after. Safe to run twice. Add --dry to look without writing.
const fs = require("fs"), FILE = { me: "places.js", nh: "nh/places.js", nj: "nnj/places.js", ab: "reddeer/places.js" }, dry = process.argv.includes("--dry"), sites = process.argv.slice(2).filter(a => FILE[a]);
if (!sites.length) { console.log("say which site: me, nh, nj or ab"); process.exit(1); }
const read = s => JSON.stringify(Object.entries(new Function("return " + s.replace(/,\s*$/, ""))()).sort((a, b) => a[0] < b[0] ? -1 : 1));
/* where each top-level field starts in a row; strings and nested brackets are stepped over */
const fields = s => { const out = []; let depth = 0, quote = "", start = false; for (let i = 0; i < s.length; i++) { const c = s[i];
  if (quote) { if (c === "\\") i++; else if (c === quote) quote = ""; continue; }
  if (start && /[A-Za-z_]/.test(c)) { out.push([/^\w+/.exec(s.slice(i))[0], i]); start = false; continue; }
  if (c === '"' || c === "'" || c === "`") quote = c; else if ("{[(".includes(c)) { if (++depth === 1) start = true; } else if ("}])".includes(c)) depth--; else if (c === "," && depth === 1) start = true; } return out; };
for (const site of sites) { const lines = fs.readFileSync(FILE[site], "utf8").split("\n"); let rows = 0, cut = 0, skip = 0;
  lines.forEach((row, n) => { if (!row.startsWith("{n:")) return; const F = fields(row), last = {}; F.forEach(([k], i) => last[k] = i); if (Object.keys(last).length === F.length) return;
    let s = row; for (let i = F.length - 2; i >= 0; i--) if (last[F[i][0]] !== i) s = s.slice(0, F[i][1]) + s.slice(F[i + 1][1]);
    let same = false; try { same = read(s) === read(row); } catch (e) { } if (!same) { console.log("SKIP (would read differently):", row.slice(0, 60)); skip++; return; }
    lines[n] = s; rows++; cut += F.length - Object.keys(last).length; });
  if (!dry) fs.writeFileSync(FILE[site], lines.join("\n")); console.log(`${site}: rows tidied: ${rows} spare fields taken out: ${cut} skipped: ${skip}${dry ? " (dry run)" : ""}`); }
