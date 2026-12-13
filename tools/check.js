/* One command before publishing: node tools/check.js
   1. builds reddeer/index.html and nnj/index.html (and refreshes Maine's place count and script fingerprint)
   2. parse-checks the script in both pages
   3. checks both data sets: every event's host place exists, places parse, food parses
   4. runs the wording check (tools/lint.js) and prints only new kinds of problems
   Exits non-zero if anything is broken, so nothing broken gets published. */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, ".."); process.chdir(ROOT);
let bad = 0; const fail = m => { bad++; console.log("✗ " + m); }, ok = m => console.log("✓ " + m);

try { execFileSync(process.execPath, ["tools/build-legal.js"], { stdio: "inherit" }); ok("privacy and member rules pages built"); }
catch (e) { fail("build-legal failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-reddeer.js"], { stdio: "inherit" }); ok("Alberta page built"); }
catch (e) { fail("build-reddeer failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-nnj.js"], { stdio: "inherit" }); ok("North Jersey page built"); }
catch (e) { fail("build-nnj failed (see above)"); }

for (const f of ["index.html", "reddeer/index.html", "nnj/index.html"]) {
  const s = fs.readFileSync(f, "utf8"), m = s.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/);
  try { new Function(m[1]); ok(f + " script parses"); } catch (e) { fail(f + ": " + e.message); }
}

for (const dir of [".", "reddeer", "nnj"]) {
  const P = new Function(fs.readFileSync(path.join(dir, "places.js"), "utf8") + ";return PLACES")();
  const live = new Set(P.filter(p => !p.same && !p.gone).map(p => p.n));
  const W = {}; new Function("window", fs.readFileSync(path.join(dir, "events.js"), "utf8"))(W);
  const missing = W.EVENTS.filter(e => !live.has(e.at));
  missing.length ? fail(`${dir}/events.js: ${missing.length} events at unknown places: ` + missing.map(e => e.at).join(", "))
                 : ok(`${dir}: ${live.size} places, ${W.EVENTS.length} events, all hosts found`);
  const badM = P.filter(p => !p.same && !p.gone && p.m && !/^(all|\d{1,2}-\d{1,2})$/.test(p.m));
  if (badM.length) fail(`${dir}/places.js: months must be "all" or a range: ` + badM.map(p => p.n).join(", "));
  try { const F = {}; new Function("window", fs.readFileSync(path.join(dir, "eats.js"), "utf8"))(F); ok(`${dir}: ${F.EATS.length} food spots`); }
  catch (e) { fail(`${dir}/eats.js: ` + e.message); }
}

/* wording: known, accepted hits are proper names (Theatre, Centre in Maine names; SING!, MAROONED!) */
const out = execFileSync(process.execPath, ["tools/lint.js"]).toString().split("\n")
  .filter(l => (/ \| /.test(l) || /missing ed\/tip/.test(l)) && !/CA spelling|US spelling/.test(l) && !/SING!|MAROONED!|Omu!|POPS!|Outing Club/.test(l));
out.length ? console.log("! wording to look at:\n" + out.join("\n")) : ok("wording check");

/* the member-rules version that members agree to must match the date on the rules page */
{ const e = (fs.readFileSync("tools/build-legal.js", "utf8").match(/EFFECTIVE = "([0-9-]+)"/) || [])[1], t = (fs.readFileSync("index.html", "utf8").match(/const TERMS_V="([0-9-]+)"/) || [])[1];
  if (e && e === t) ok("member rules version matches (" + e + ")"); else fail("TERMS_V in index.html (" + t + ") and EFFECTIVE in tools/build-legal.js (" + e + ") must be the same date"); }
/* the privacy page names who runs the site; warn (without blocking) while that is still a placeholder */
if (fs.existsSync("privacy.html") && fs.readFileSync("privacy.html", "utf8").includes("[Owner's name or business]")) console.log("! privacy.html still has the owner placeholder: fill it in before publishing that page.");

console.log(bad ? `\n${bad} problem(s): fix before publishing.` : "\nAll clear. Preview, then publish.");
process.exit(bad ? 1 : 0);
