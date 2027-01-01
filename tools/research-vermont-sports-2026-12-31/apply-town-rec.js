// node tools/research-vermont-sports-2026-12-31/apply-town-rec.js : puts town-rec-vt.json into tools/town-rec.json as its "vt" block. Run after every places file is in, because
// an entry names its card. Entries already there are kept. Safe to run twice.
const fs = require("fs"), path = require("path"), F = path.join(__dirname, "..", "town-rec.json");
const T = JSON.parse(fs.readFileSync(F, "utf8")), N = JSON.parse(fs.readFileSync(path.join(__dirname, "town-rec-vt.json"), "utf8")), crlf = fs.readFileSync(F, "utf8").includes("\r\n");
T.vt = T.vt || {}; let n = 0; for (const t in N) if (!T.vt[t]) { T.vt[t] = N[t]; n++; }
const s = JSON.stringify(T, null, 1) + "\n"; fs.writeFileSync(F, crlf ? s.replace(/\n/g, "\r\n") : s); console.log("town rec entries added:", n, "now", Object.keys(T.vt).length);
