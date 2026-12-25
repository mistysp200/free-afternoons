// node tools/research-me-bundle-2026-12-25/note-restrooms.js : records the new places where no page mentions a restroom, so no later sweep looks them up again. Safe to run twice.
const fs = require("fs"), path = require("path"), F = "tools/research-restrooms-2026-12-15/not-found.json", a = JSON.parse(fs.readFileSync(F, "utf8"));
if (!Array.isArray(a)) throw new Error("not-found.json is not a list any more; add restrooms-not-stated.json by hand");
const P = new Set(new Function(fs.readFileSync("places.js", "utf8") + ";return PLACES")().map(p => p.n)), have = new Set(a.map(x => x.site + "|" + x.n)), add = JSON.parse(fs.readFileSync(path.join(__dirname, "restrooms-not-stated.json"), "utf8")).filter(x => P.has(x.n) && !have.has(x.site + "|" + x.n));
fs.writeFileSync(F, JSON.stringify(a.concat(add), null, 1) + "\n"); console.log("noted", add.length);
