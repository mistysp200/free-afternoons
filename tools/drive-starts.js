/* The starting points that have a drive-time file: every town (drive/<position>.json), then the villages in towns.js where a
   region has them (drive/v<position>.json). Used by build-drive.js, reroute.js and local-pins/drive.js. */
const fs = require("fs"), path = require("path");
module.exports = (dir, name) => {
  const [t, v] = new Function(fs.readFileSync(path.join(dir, "towns.js"), "utf8") + `;return [${name}, typeof VILLAGES === "undefined" ? [] : VILLAGES]`)();
  return { list: t.concat(v), key: i => i < t.length ? String(i) : "v" + (i - t.length) };
};
