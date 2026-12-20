/* Digital Asset Links for the Android app (org.freeafternoons.app).
   The app opens freeafternoons.org full-screen only when /.well-known/assetlinks.json lists the
   SHA-256 fingerprint of the key that signed the installed copy.
     node tools/android/assetlinks.js                 show the fingerprints listed now
     node tools/android/assetlinks.js add AA:BB:...   add one (e.g. Play Console's "App signing key
                                                      certificate" SHA-256), then check.js and publish
   The upload key's fingerprint is listed from the start, so a copy installed straight from the
   .apk works; copies installed from Google Play are signed by Google's key, which must be added. */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..", ".."), FILE = path.join(ROOT, ".well-known", "assetlinks.json");
const PKG = "org.freeafternoons.app";
const read = () => fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : [{
  relation: ["delegate_permission/common.handle_all_urls"],
  target: { namespace: "android_app", package_name: PKG, sha256_cert_fingerprints: [] }
}];
const data = read(), fps = data[0].target.sha256_cert_fingerprints;
const [cmd, fp] = process.argv.slice(2);
if (cmd === "add") {
  const f = String(fp || "").trim().toUpperCase();
  if (!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(f)) throw new Error("Give the SHA-256 fingerprint as 32 pairs like AB:CD:...");
  if (!fps.includes(f)) fps.push(f);
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + "\n");
  console.log(`Listed ${fps.length} fingerprint(s). Next: node tools/check.js, then publish .well-known/assetlinks.json.`);
} else console.log(fps.join("\n") || "(none)");
