"use strict";
/* Tests for tools/read-page.js against a little server on this computer. Usage: node tools/read-page-tests.js */
const fs = require("fs"), os = require("os"), path = require("path"), http = require("http"), assert = require("assert");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "fa-read-"));
process.env.FA_PAGE_CACHE = path.join(tmp, "cache");
process.env.FA_REFUSED = path.join(tmp, "refused.json");
process.env.FA_PAUSE_MS = "300";
const { read, parseRobots, allowed, UA } = require("./read-page.js");

const seen = [];
const server = http.createServer((q, s) => {
  seen.push({ url: q.url, at: Date.now(), ua: q.headers["user-agent"], tag: q.headers["if-none-match"] });
  if (q.url === "/robots.txt") return s.end("User-agent: *\nDisallow: /private\nAllow: /private/open\n");
  if (q.url === "/no") { s.statusCode = 403; return s.end("no"); }
  if (q.headers["if-none-match"] === "v1") { s.statusCode = 304; return s.end(); }
  s.setHeader("content-type", "text/html"); s.setHeader("etag", "v1");
  s.end('<html><p>Restrooms by the lot.</p><img alt="Restrooms"><a href="/visit">Visit us</a></html>');
});
(async () => {
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const base = "http://127.0.0.1:" + server.address().port;
  const hits = u => seen.filter(x => x.url === u).length;
  try {
    const a = await read(base + "/a");
    assert(a.status === 200 && /Restrooms by the lot/.test(a.text) && /\[icon: Restrooms\]/.test(a.text), "reads text and icon names");
    assert.strictEqual(a.links[0][1], base + "/visit");
    assert(seen.every(x => x.ua === UA), "says who it is");
    assert((await read(base + "/a")).cached && hits("/a") === 1, "a fresh copy is not fetched again");
    const again = await read(base + "/a", { days: 0 });
    assert(again.cached && seen[seen.length - 1].tag === "v1", "an old copy is rechecked with its ETag");
    await Promise.all([read(base + "/b"), read(base + "/c")]);
    const t = seen.map(x => x.at); for (let i = 1; i < t.length; i++) assert(t[i] - t[i - 1] >= 280, "one at a time, with a pause");
    assert.strictEqual((await read(base + "/private/x")).skipped, "robots");
    assert.strictEqual(hits("/private/x"), 0);
    assert.strictEqual((await read(base + "/private/open")).status, 200);
    assert.strictEqual((await read(base + "/no")).skipped, "refused");
    assert.strictEqual(JSON.parse(fs.readFileSync(process.env.FA_REFUSED))[0].host, "127.0.0.1");
    const n = seen.length;
    assert.strictEqual((await read(base + "/d")).skipped, "refused");
    assert.strictEqual(seen.length, n, "a refused host is left alone");
    const r = parseRobots("User-agent: FreeAfternoonsReader\nDisallow: /\n\nUser-agent: *\nDisallow:\n");
    assert(!allowed(r.rules, "/x"), "a rule naming us wins");
    assert(!allowed(parseRobots("User-agent: *\nDisallow: /*.pdf$").rules, "/a/b.pdf"));
    assert(allowed(parseRobots("User-agent: *\nDisallow: /*.pdf$").rules, "/a/b.pdf.html"));
    console.log("read-page: all tests passed");
  } finally { server.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
})().catch(e => { console.error(e.message); process.exit(1); });
