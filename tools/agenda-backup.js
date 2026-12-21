/* AGENDA.md is private (git-ignored), so git cannot restore it. This keeps copies.
   node tools/agenda-backup.js           copy AGENDA.md to _backups/agenda/AGENDA-<timestamp>.md (skips if identical to the newest), keep the last 30
   node tools/agenda-backup.js --check   exit 1 if AGENDA.md is more than 20 lines shorter than the newest backup (set AGENDA_CUT_OK=1 for a cut you meant);
                                         otherwise takes a fresh backup. check.js runs this.
   _backups/ is git-ignored and lives in OneDrive, so it syncs. */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), SRC = path.join(ROOT, "AGENDA.md"), DIR = path.join(ROOT, "_backups", "agenda");
const lines = f => fs.readFileSync(f, "utf8").split("\n").length;
function newest() { if (!fs.existsSync(DIR)) return null; const f = fs.readdirSync(DIR).filter(x => /^AGENDA-.*\.md$/.test(x)).sort().pop(); return f ? path.join(DIR, f) : null; }
function backup() {
  if (!fs.existsSync(SRC)) return null;
  fs.mkdirSync(DIR, { recursive: true });
  const n = newest(); if (n && fs.readFileSync(n, "utf8") === fs.readFileSync(SRC, "utf8")) return n;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\..*/, "").replace("T", "-");
  const dest = path.join(DIR, `AGENDA-${stamp}.md`); fs.copyFileSync(SRC, dest);
  const all = fs.readdirSync(DIR).filter(x => /^AGENDA-.*\.md$/.test(x)).sort();
  for (const old of all.slice(0, Math.max(0, all.length - 30))) fs.unlinkSync(path.join(DIR, old));
  return dest;
}
function shrunk() { const n = newest(); if (!n || !fs.existsSync(SRC)) return null; const d = lines(n) - lines(SRC); return d > 20 ? { by: d, backup: n } : null; }
module.exports = { backup, shrunk };
if (require.main === module) {
  if (process.argv.includes("--check")) {
    const s = shrunk();
    if (s && !process.env.AGENDA_CUT_OK) { console.log(`AGENDA.md is ${s.by} lines shorter than ${path.relative(ROOT, s.backup)}: restore it, or set AGENDA_CUT_OK=1 if the cut was meant.`); process.exit(1); }
    backup(); process.exit(0);
  }
  const d = backup(); console.log(d ? "AGENDA.md backed up: " + path.relative(ROOT, d) : "no AGENDA.md");
}
