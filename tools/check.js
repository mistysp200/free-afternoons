/* One command before publishing: node tools/check.js
   1. builds reddeer/index.html and nnj/index.html (and refreshes Maine's place count and script fingerprint)
   2. parse-checks the script in both pages
   3. checks both data sets: every event's host place exists, places parse, food parses
   4. runs the search tests (tools/search-tests.js), the place-link tests (tools/link-tests.js) and the wording check (tools/lint.js), printing only new kinds of wording problems
   Exits non-zero if anything is broken, so nothing broken gets published. */
const fs = require("fs"), path = require("path"), { execFileSync, spawn } = require("child_process");
const ROOT = path.join(__dirname, ".."); process.chdir(ROOT);
let bad = 0; const fail = m => { bad++; console.log("✗ " + m); }, ok = m => console.log("✓ " + m);

try { execFileSync(process.execPath, ["tools/build-legal.js"], { stdio: "inherit" }); ok("privacy and member rules pages built"); }
catch (e) { fail("build-legal failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-help.js"], { stdio: "inherit" }); ok("family services pages built"); }
catch (e) { fail("build-help failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-invite.js"], { stdio: "inherit" }); ok("friend-invite pages built"); }
catch (e) { fail("build-invite failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-reddeer.js"], { stdio: "inherit" }); ok("Alberta page built"); }
catch (e) { fail("build-reddeer failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-nnj.js"], { stdio: "inherit" }); ok("North Jersey page built"); }
catch (e) { fail("build-nnj failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-nh.js"], { stdio: "inherit" }); ok("New Hampshire page built"); }
catch (e) { fail("build-nh failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-vt.js"], { stdio: "inherit" }); ok("Vermont page built"); }
catch (e) { fail("build-vt failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-list.js"], { stdio: "inherit" }); ok("places.js split for the pages (list and card details), and the two add up"); }
catch (e) { fail("build-list failed (see above)"); }
try { execFileSync(process.execPath, ["tools/town-rec.js"], { stdio: "inherit" }); ok("town rec by town written for every site"); }
catch (e) { fail("town rec data (tools/town-rec.json)"); }
try { execFileSync(process.execPath, ["tools/stamp-assets.js"], { stdio: "inherit" }); ok("data file fingerprints stamped (cache-busting)"); }
catch (e) { fail("stamp-assets failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-hspage.js"], { stdio: "inherit" }); ok("Homeschool Resources pages built"); }
catch (e) { fail("build-hspage failed (see above)"); }
try { execFileSync(process.execPath, ["tools/stamp-build.js"], { stdio: "inherit" }); ok("build ids stamped, one service worker on every site"); }
catch (e) { fail("stamp-build failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-places.js"], { stdio: "inherit" }); ok("place pages built"); }
catch (e) { fail("build-places failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-towns.js"], { stdio: "inherit" }); ok("town pages built"); }
catch (e) { fail("build-towns failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-topics.js"], { stdio: "inherit" }); ok("topic pages built"); }
catch (e) { fail("build-topics failed (see above)"); }
try { execFileSync(process.execPath, ["tools/build-sitemap.js"], { stdio: "inherit" }); ok("sitemap and robots.txt written"); }
catch (e) { fail("build-sitemap failed (see above)"); }
/* the slow tests that only read the built files run side by side with everything below; their results are read further down */
const later = f => new Promise(res => { const c = spawn(process.execPath, [f]); let out = "", err = ""; c.stdout.on("data", d => out += d); c.stderr.on("data", d => err += d); c.on("close", code => res({ code, out: out.trim(), err: err.trim() })); });
const LINKS = later("tools/link-tests.js"), DYK = later("tools/dyk-tests.js"), HOL = later("tools/holiday-tests.js"), RCK = later("tools/recheck/tests.js"), LINT = later("tools/lint.js"), EVC = later("tools/event-check-tests.js"), NEAR = later("tools/near-tests.js");
/* every sitemap address is a real page (GitHub Pages: a folder serves its index.html, /homeschool serves homeschool.html) and none is noindex */
{ const urls = [...fs.readFileSync("sitemap.xml", "utf8").matchAll(/<loc>https:\/\/freeafternoons\.org\/([^<]*)<\/loc>/g)].map(m => m[1]), bad = [];
  for (const u of urls) { const f = u === "" || u.endsWith("/") ? u + "index.html" : /\.\w+$/.test(u) ? u : u + ".html";
    if (!fs.existsSync(f)) bad.push(u + " (no file)"); else if (/<meta name="robots" content="[^"]*noindex/i.test(fs.readFileSync(f, "utf8"))) bad.push(u + " (noindex)"); }
  bad.length ? fail(`sitemap: ${bad.length} bad addresses: ${bad.slice(0, 10).join(", ")}`) : ok(`sitemap (${urls.length} addresses, all real pages, none noindex)`); }

/* Place order: a place's id is its position in the list ("p"+index), and saved trips, tips, stars and drive times hang on it.
   tools/place-order.json holds every place's name by position. Appending is fine (the file grows); anything that moves,
   removes or renames an existing position fails. A deliberate rename: node tools/check.js --accept-order. */
{ const f = "tools/place-order.json", old = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}, next = {}, accept = process.argv.includes("--accept-order"); let moved = 0;
  for (const dir of [".", "reddeer", "nnj", "nh", "vt"]) {
    const names = new Function(fs.readFileSync(path.join(dir, "places.js"), "utf8") + ";return PLACES")().map(p => p.n), was = old[dir] || [];
    next[dir] = names;
    if (!accept) for (let i = 0; i < was.length; i++) if (names[i] !== was[i]) { moved++; fail(`${dir}/places.js: position ${i} (id p${i}) was "${was[i]}", now "${names[i] === undefined ? "(missing)" : names[i]}". Places must only be added at the end; to merge use {n,same}, to drop use {n,gone:1}`); if (moved > 5) break; }
  }
  if (!moved) { fs.writeFileSync(f, JSON.stringify(next)); ok("place order intact (" + Object.values(next).map(a => a.length).join(" / ") + " places)"); } }

for (const f of ["index.html", "reddeer/index.html", "nnj/index.html", "nh/index.html", "vt/index.html"]) {
  const s = fs.readFileSync(f, "utf8"), m = s.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/);
  try { new Function(m[1]); ok(f + " script parses"); } catch (e) { fail(f + ": " + e.message); }
  /* a function in a { } block also lands on window: one called open() replaced window.open and broke Google sign-in for a week (Dec 22) */
  const own = [...m[1].matchAll(/\bfunction\s+(open|close|stop|focus|blur|print|alert|confirm|prompt|fetch|scroll|scrollTo|scrollBy|postMessage|matchMedia|getComputedStyle|getSelection|setTimeout|clearTimeout|setInterval|clearInterval|requestAnimationFrame|cancelAnimationFrame|addEventListener|removeEventListener|dispatchEvent|queueMicrotask|structuredClone|atob|btoa)\s*\(/g)].map(x => x[1]);
  if (own.length) fail(f + ": a function named like one of the browser's own, which it would replace: " + own.join(", "));
}

for (const dir of [".", "reddeer", "nnj", "nh", "vt"]) {
  const P = new Function(fs.readFileSync(path.join(dir, "places.js"), "utf8") + ";return PLACES")();
  const live = new Set(P.filter(p => !p.same && !p.gone).map(p => p.n));
  const W = {}; new Function("window", fs.readFileSync(path.join(dir, "events.js"), "utf8"))(W);
  const missing = W.EVENTS.filter(e => !live.has(e.at));
  missing.length ? fail(`${dir}/events.js: ${missing.length} events at unknown places: ` + missing.map(e => e.at).join(", "))
                 : ok(`${dir}: ${live.size} places, ${W.EVENTS.length} events, all hosts found`);
  const badEv = W.EVENTS.filter(e => !e.ed || !e.web || /\s/.test(e.web) || !/\./.test(e.web) || (e.src || []).some(u => !/^https?:\/\/\S+$/.test(u)));
  if (badEv.length) fail(`${dir}/events.js: needs a description (ed), a real web address and source: ` + badEv.map(e => e.n + " @ " + e.at).join(", "));
  const badM = P.filter(p => !p.same && !p.gone && p.m && !/^(all|\d{1,2}-\d{1,2})$/.test(p.m));
  if (badM.length) fail(`${dir}/places.js: months must be "all" or a range: ` + badM.map(p => p.n).join(", "));
  const okCx = c => { if (!Array.isArray(c) || c.length < 1 || c.length > 3) return false; const [a, b = a] = c;
    return [a, b].every(s => /^(20\d\d-)?(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(s)) && a.length === b.length && a <= b; };
  const badCx = P.filter(p => p.cx && !(Array.isArray(p.cx) && p.cx.every(okCx)));
  if (badCx.length) fail(`${dir}/places.js: closed dates (cx) must be [from, to?, note?]: ` + badCx.map(p => p.n).join(", "));
  /* lapsing text (xt): [[until "YYYY-MM-DD", field, exact text, replacement?], ...]; the text must really be in the field, so a reworded listing cannot leave a dead note */
  const badXt = P.filter(p => p.xt && !(Array.isArray(p.xt) && p.xt.every(x => Array.isArray(x) && /^20\d\d-\d\d-\d\d$/.test(x[0]) && x[2] && [].concat(p[x[1]] || []).some(v => typeof v === "string" && v.includes(x[2])))));
  if (badXt.length) fail(`${dir}/places.js: lapsing text (xt) must be [until, field, exact text in that field, replacement?]: ` + badXt.map(p => p.n).join(", "));
  try { const F = {}; new Function("window", fs.readFileSync(path.join(dir, "eats.js"), "utf8"))(F); ok(`${dir}: ${F.EATS.length} food spots`); }
  catch (e) { fail(`${dir}/eats.js: ` + e.message); }
}

/* "Did you know?": no repeats. One fact belongs to one listing, across all three sites (tools/did-you-know.md). */
{ const seen = new Map(), twice = [];
  for (const dir of [".", "reddeer", "nnj", "nh", "vt"]) for (const p of new Function(fs.readFileSync(`${dir}/places.js`, "utf8") + ";return PLACES")()) {
    if (p.same || p.gone || !p.dy) continue;
    for (const [text] of p.dy) { const k = text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      if (seen.has(k)) twice.push(`${seen.get(k)} and ${p.n}`); else seen.set(k, p.n); } }
  if (twice.length) fail("Did you know facts must not repeat: " + twice.slice(0, 8).join("; ")); else ok(`Did you know: ${seen.size} facts, no repeats`); }

/* Why go bullets out of step with the write-up they came from (tools/why-go.js): a warning, never a failure */
{ const L = require("./why-go.js").stale();
  if (L.length) { console.log(`! Why go: ${L.length} places need their bullets (wg, wt) looked at, then node tools/why-go.js --accept "Name"`); L.slice(0, 15).forEach(x => console.log(`    ${x.reg}  ${x.p.n} (${x.p.t}): ${x.why}`)); if (L.length > 15) console.log("    … node tools/why-go.js lists them all"); }
  else ok("Why go: every write-up matches its bullets"); }

/* gap warnings (tools/gaps-log.md); they never block All clear. `node tools/check.js --gaps` lists them.
   (a) pins with under 4 decimals (read from the source text, so 44.1230 counts as 4); (a2) pins far from their town
   (b) places named in listing, event or food text (3+ word names ending in a kind of place, or ALLOW) with no listing of
       their own. Every listed place named there links to its small card (PLNK in index.html); these are the names that can't. */
{
  const KIND = "Museum|Park|Center|Centre|Library|Preserve|Sanctuary|Gardens?|Zoo|Aquarium|Farm|Beach|Lighthouse|Recreation Area|Nature Area|Conservation Area|Wildlife Area|Historic Site|Arboretum|Planetarium|Observatory|Skatepark|Fairgrounds|Orchard|Forest|Refuge|Campground";
  const SKIP = /\b(Medical|Health|Shopping|Transit|Hotel|Government|Commerce|Visitor|Welcome|Orientation|Information|Headquarters|Wellness|Education|Learning|Lending|Car Park|National Park|Regional Library|Dark Sky)\b/;
  const LEAD = /^(?:[a-z]\S*|[A-Z]|The|At|Visit|Near|From|In|Try|Next|Inside|Across|Behind|Beside|Pair|Combine|Also|Nearby|Like|Then|Or|And|Both|Before|After|On|Up|Down|Past|By|Via|Use|Stop|See|Head|Walk|Drive|Just|Free|Its|This|Our|Your|With|Within|Beyond|For|To|Over|Under|Around|Unlike|Plus|Check|Formerly|Once|Each|Every|Some|Most|Many|Find|Ask|Bring|Park|Call|Book|Join|Meet|Explore|Hike|Swim|Skate|An?|Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday)\s+/;
  const ALLOW = ["Fitzgerald Recreation Area", "Fitzgerald Conservation Area", "Hermit Island", "Giant's Stairs"];
  const norm = s => s.toLowerCase().replace(/’/g, "'").replace(/'s\b/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  const re = new RegExp("((?:[A-Z][\\w'’-]*\\s+(?:of\\s+)?){2,6}(?:" + KIND + "))\\b", "g");
  const list = process.argv.includes("--gaps");
  for (const dir of [".", "reddeer", "nnj", "nh", "vt"]) {
    const src = fs.readFileSync(path.join(dir, "places.js"), "utf8").replace(/ll:\[\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\]/g, 'll:["$1","$2"]');
    const { P, T } = new Function(src + ";return{P:PLACES,T:typeof TOWNS==='object'?TOWNS:{}}")();
    const live = P.filter(p => !p.same && !p.gone);
    const rough = live.filter(p => Array.isArray(p.ll) && p.ll.some(v => (String(v).split(".")[1] || "").length < 4));
    /* (a2) out-of-town pins: more than FAR km from the nearest centre of the listing's town (towns.js); towns not in the table are skipped */
    const TW = new Function(fs.readFileSync(path.join(dir, "towns.js"), "utf8") + ";return " + { ".": "ME_TOWNS", reddeer: "AB_TOWNS", nnj: "NJ_TOWNS", nh: "NH_TOWNS", vt: "VT_TOWNS" }[dir])();
    const FAR = dir === "nnj" ? 10 : 15, kmTo = (a, b) => { const R = Math.PI / 180, x = Math.sin((b[0] - a[0]) * R / 2) ** 2 + Math.cos(a[0] * R) * Math.cos(b[0] * R) * Math.sin((b[1] - a[1]) * R / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
    const far = live.filter(p => Array.isArray(p.ll) && !p.st).map(p => { const ll = p.ll.map(Number), ts = TW.filter(t => t[0] === p.t); return ts.length ? [p, Math.min(...ts.map(t => kmTo(ll, [t[t.length - 2], t[t.length - 1]])))] : null; }).filter(x => x && x[1] > FAR);
    const known = [...P.map(p => p.n), ...Object.keys(T), ...live.map(p => p.t || "")].map(norm).filter(Boolean);
    const listed = nm => { const n = norm(nm); return known.some(k => k === n || k.includes(n) || (n.includes(k) && k.includes(" "))); };
    const miss = new Map();
    const W = {}, FD = {};
    new Function("window", fs.readFileSync(path.join(dir, "events.js"), "utf8"))(W);
    new Function("window", fs.readFileSync(path.join(dir, "eats.js"), "utf8"))(FD);
    const sources = live.map(p => [p.n, [p.ed, p.hs, p.tip, ...(p.hu || []), p.hsp, p.pk]])
      .concat(W.EVENTS.map(e => [e.n + " (event)", [e.ed]]), FD.EATS.map(e => [e.n + " (food)", [e.w]]));
    for (const [who, parts] of sources) {
      const txt = parts.filter(x => typeof x === "string").join(" "), found = new Set();
      for (const m of txt.matchAll(re)) { let nm = m[1].trim(); while (LEAD.test(nm)) nm = nm.replace(LEAD, ""); if (nm.split(/\s+/).length >= 3 && !SKIP.test(nm)) found.add(nm); }
      for (const a of ALLOW) if (txt.includes(a)) found.add(a);
      for (const nm of found) if (!listed(nm)) miss.set(nm, (miss.get(nm) || []).concat(who));
    }
    if (rough.length || far.length || miss.size) console.log(`! ${dir}: ${rough.length} pins under 4 decimals, ${far.length} pins over ${FAR} km from their town, ${miss.size} places named on the site but not listed` + (list ? "" : " (--gaps to list)"));
    if (list) { rough.forEach(p => console.log(`    pin  ${p.n}: ${p.ll.join(", ")}`)); far.forEach(([p, d]) => console.log(`    far  ${p.n} (${p.t}): ${d.toFixed(1)} km from town`)); for (const [k, v] of miss) console.log(`    name ${k}  (in ${v.join("; ")})`); }
  }
  /* (c) food coverage: places with no eats.js pick within 6 miles in a straight line (about 10 minutes by road),
     and within 8 miles (beyond that the card says "No picks close by yet"). Counted per county (Maine, North Jersey;
     NY/PA places by state) or per town (Alberta, whose town list has no counties). --gaps lists the worst areas.
     Then the same again for January and July, counting only picks open that month (and on the place's own side of New York, as the
     card does): a summer ice cream stand is no help in January. "While they're open" leaves out places closed that month themselves. */
  const inMon = (e, M) => { if (!e.m || e.m === "all") return true; const [a, b = a] = e.m.split("-").map(Number); return a <= b ? M >= a && M <= b : M >= a || M <= b; };
  const side = new Function(fs.readFileSync("index.html", "utf8").match(/^const foodSide=.*$/m)[0] + ";return foodSide")();
  const mi = (a, b) => { const r = Math.PI / 180, dl = (b[0] - a[0]) * r, dg = (b[1] - a[1]) * r, x = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dg / 2) ** 2; return 7917.6 * Math.asin(Math.sqrt(x)); };
  for (const [dir, tv] of [[".", "ME_TOWNS"], ["nnj", "NJ_TOWNS"], ["nh", "NH_TOWNS"], ["reddeer", null], ["vt", "VT_TOWNS"]]) {
    const P = new Function(fs.readFileSync(path.join(dir, "places.js"), "utf8") + ";return PLACES")().filter(p => !p.same && !p.gone && Array.isArray(p.ll));
    const F = {}; new Function("window", fs.readFileSync(path.join(dir, "eats.js"), "utf8"))(F);
    const E = F.EATS.filter(e => e.ll);
    const TW = tv ? new Function(fs.readFileSync(path.join(dir, "towns.js"), "utf8") + ";return " + tv)() : [];
    const area = p => {
      if (!tv) return p.t || "?";
      if (p.st && p.st !== ({ NJ_TOWNS: "NJ", NH_TOWNS: "NH", VT_TOWNS: "VT" }[tv] || "ME")) return p.st;
      const byName = TW.find(t => t[0] === p.t); if (byName) return byName[1];
      let best = null, bd = 1e9; for (const t of TW) { const d = mi(p.ll, [t[2], t[3]]); if (d < bd) { bd = d; best = t[1]; } } return best || "?";
    };
    const near = p => E.reduce((m, e) => Math.min(m, mi(p.ll, e.ll)), 1e9);
    const by = new Map(); let g6 = 0, g8 = 0;
    for (const p of P) { const d = near(p), a = area(p), r = by.get(a) || { n: 0, g6: 0, g8: 0 };
      r.n++; if (d > 6) { r.g6++; g6++; } if (d > 8) { r.g8++; g8++; } by.set(a, r); }
    console.log(`! ${dir}: ${g6} of ${P.length} places have no food pick within ~10 min (6 mi), ${g8} none within 8 mi` + (list ? "" : " (--gaps to list by area)"));
    if (list) [...by].filter(([, r]) => r.g6).sort((a, b) => b[1].g6 - a[1].g6 || b[1].n - a[1].n)
      .forEach(([a, r]) => console.log(`    food ${a}: ${r.g6} of ${r.n} without (${r.g8} beyond 8 mi)`));
    for (const [name, M] of [["January", 1], ["July", 7]]) {
      const O = E.filter(e => inMon(e, M)), R = P.map(p => ({ p, d: O.reduce((m, e) => side(e.t) === side(p.t) ? Math.min(m, mi(p.ll, e.ll)) : m, 1e9) })).filter(x => x.d > 6);
      const up = R.filter(x => inMon(x.p, M)), lost = up.filter(x => near(x.p) <= 6);
      console.log(`! ${dir}: in ${name}, ${R.length} have no pick open within 6 mi, ${R.filter(x => x.d > 8).length} none within 8 mi; ${up.length} of them while they're open themselves` + (list ? "" : " (--gaps to list by area)"));
      if (list) { const c = new Map(); lost.forEach(x => { const a = area(x.p); c.set(a, (c.get(a) || 0) + 1); }); [...c].sort((a, b) => b[1] - a[1]).slice(0, 15).forEach(([a, n]) => console.log(`    food ${name}, ${a}: ${n} open places whose only nearby picks are closed`)); }
    }
  }
}

/* member text check (tools/filter-lib.js): in every built page, real names pass, links and bad words are refused,
   and the database SQL (supabase/023, private, so only where that folder exists) was built from the same rules */
{
  const L = require("./filter-lib.js"), prints = new Set();
  const real = [];                                   // every real name on the three sites: places, towns, events, food spots
  for (const dir of [".", "reddeer", "nnj", "nh", "vt"]) {
    const P = new Function(fs.readFileSync(path.join(dir, "places.js"), "utf8") + ";return PLACES")();
    const W = {}, F = {}; new Function("window", fs.readFileSync(path.join(dir, "events.js"), "utf8"))(W);
    new Function("window", fs.readFileSync(path.join(dir, "eats.js"), "utf8"))(F);
    real.push(...P.flatMap(p => [p.n, p.t]), ...W.EVENTS.map(e => e.n), ...F.EATS.map(e => e.n));
  }
  const names = [...new Set(real.filter(s => typeof s === "string" && s))];
  for (const f of ["index.html", "reddeer/index.html", "nnj/index.html", "nh/index.html", "vt/index.html"]) {
    try {
      const T = L.load(f), miss = [];
      for (const s of [...L.PASS, ...names]) if (T.problem(s)) miss.push(`"${s}" refused (${T.problem(s)})`);
      for (const s of L.LINKS) if (T.problem(s) !== "link") miss.push(`link "${s}" not refused`);
      for (const s of L.WORDS) if (T.problem(s) !== "word") miss.push(`word test "${L.r13(s)}" (rot13) not refused`);
      if (T.problem("see example.com", false)) miss.push("words-only mode refused a link");
      prints.add(L.rules(T).print);
      miss.length ? fail(`${f} member text check: ` + miss.slice(0, 8).join("; ") + (miss.length > 8 ? ` (+${miss.length - 8} more)` : ""))
                  : ok(`${f} member text check (${L.PASS.length + names.length} names pass, ${L.LINKS.length} links and ${L.WORDS.length} words refused)`);
    } catch (e) { fail(`${f} member text check: ` + e.message); }
  }
  if (prints.size > 1) fail("the three pages have different member text rules: rebuild them");
  const sqlf = "supabase/023_content_filter.sql";
  if (fs.existsSync(sqlf) && prints.size === 1) {
    const m = fs.readFileSync(sqlf, "utf8").match(/rules fingerprint: (\w+)/);
    m && prints.has(m[1]) ? ok("database filter SQL matches the page rules")
      : fail(`${sqlf} is out of date: node tools/build-filter-sql.js, then run it again in both Supabase projects`);
  }
}

/* search: real searches on each built page must still put the right places on top (tools/search-tests.js, cases in search-cases.js) */
try { const r = require("./search-tests.js").run(); r.bad ? fail(`search: ${r.bad} of ${r.n} tests fail:\n` + r.out.join("\n")) : ok(`search (${r.n} tests on every site)`); }
catch (e) { fail("search tests: " + e.message); }
/* place links: names of listed places in listing, event and food text link to their small card (tools/link-tests.js) */
(async () => {
{ const r = await LINKS; r.code ? fail("place links:\n" + (r.out || r.err)) : ok(r.out.replace(/^✓ /, "")); }

/* Explore nearby, Make a day of it, Sketch the day: minutes measured from the place itself, none impossible for its distance (tools/near-tests.js) */
{ const r = await NEAR; r.code ? fail("nearby times: " + (r.err || r.out)) : r.out.split("\n").forEach(l => l.startsWith("!") ? console.log(l) : ok(l)); }

/* the starting-location box: every town, village and ZIP finds itself (tools/from-tests.js) */
try { const r = require("./from-tests.js").run(); r.bad ? fail(`starting location: ${r.bad} of ${r.n} tests fail:\n` + r.out.slice(0, 20).join("\n")) : ok(`starting location (${r.n} tests on every site)`); }
catch (e) { fail("starting-location tests: " + e.message); }
/* public holidays, each region's own (tools/holiday-tests.js) */
{ const r = await HOL; r.code ? fail("holidays: " + (r.err || r.out)) : ok(r.out); }
/* season against hours (tools/season-check.js): a reminder of new disagreements; a backwards day range ("5-0") reads as Closed every day, so that one fails */
try { const S = require("./season-check.js").run(); S.bad.length ? fail("hours with a backwards day range (write 0,5-6, not 5-0): " + S.bad.join("; ")) : S.open.length ? console.log("! season and hours disagree on " + S.open.length + " cards, to look at: node tools/season-check.js --list, then --accept once each is fixed or fine") : ok("season and hours agree"); }
catch (e) { fail("season check: " + e.message); }
/* the parking hint reads the same on the cards and the place pages, and stands only where nothing official is known */
/* machine hours (h) must be written the way hoursOn reads them ("1-5 9-17;6 9-12,13-16", "* 9-dusk"): anything else shows as closed or as NaN */
{ const R = /^(\*|[0-6](-[0-6])?(,[0-6](-[0-6])?)*)( (dawn|\d+(\.\d+)?)-(dusk|\d+(\.\d+)?)(,\d+(\.\d+)?-(dusk|\d+(\.\d+)?))*)?$/, bad = [];
  for (const d of [".", "nh", "nnj", "reddeer", "vt"]) for (const p of new Function(fs.readFileSync(path.join(d, "places.js"), "utf8") + ";return PLACES")())
    for (const h of p.h && typeof p.h === "object" ? Object.values(p.h) : [p.h]) if (h != null && !String(h).split(";").every(g => R.test(g.trim()))) bad.push(d + ": " + p.n + " " + JSON.stringify(h));
  bad.length ? fail("hours (h) the page can't read:\n  " + bad.join("\n  ")) : ok("machine hours are readable"); }
{ const H = require("./parking-hint.js"), bad = []; for (const d of [".", "nh", "nnj", "reddeer", "vt"]) { if (!fs.readFileSync(path.join(d, "index.html"), "utf8").includes(JSON.stringify(H.PKM))) bad.push(d + "/index.html words differ");
    for (const p of new Function(fs.readFileSync(path.join(d, "places.js"), "utf8") + ";return PLACES")()) if (p.pkm && (p.pa || !H.NONE.test(p.pk || ""))) bad.push(p.n); }
  bad.length ? fail("parking hint (run tools/parking-hint.js --write): " + bad.slice(0, 5).join("; ")) : ok("parking hints match"); }
/* restrooms by common sense (tools/restroom-rule.js): a reminder, not a failure; an official "no" on an assumed one does fail */
try { const P = require("./restroom-rule.js").plan(), n = Object.entries(P).filter(([, o]) => o.add.length).map(([r, o]) => r + " " + o.add.length), un = Object.values(P).flatMap(o => o.unknown), cl = Object.values(P).flatMap(o => o.clash);
  if (cl.length) fail("tagged with restrooms, but the listing says there are none: " + cl.join("; "));
  if (un.length) fail("restroom rule: names in tools/restroom-rule.js not in the listings: " + un.join("; "));
  n.length ? console.log("! restroom rule: places waiting (" + n.join(", ") + "): node tools/restroom-rule.js --write") : ok("restroom rule applied"); }
catch (e) { fail("restroom rule: " + e.message); }
/* would a parent say "how did you miss that?" (tools/region-check.js): a region with a list of big names must have every kind of outing and every big name */
try { ok("big attractions: " + execFileSync(process.execPath, ["tools/region-check.js", "me", "nh", "nj", "ab", "--fail"], { encoding: "utf8" }).trim().split("\n").map(l => l.split(":")[0]).join(" and ") + " have every kind of outing and every big name"); }
catch (e) { fail("big attractions missing (add them, or a written reason in tools/region-check.json):\n" + (e.stdout || e.message)); }
/* a site not launched yet (HIDDEN in tools/build-lib.js): the same list, as a reminder; and nothing public may point to it */
{ const { REGIONS, hidden } = require("./build-lib.js"), pages = ["index.html", "homeschool.html", "404.html", "sitemap.xml", "nnj/index.html", "nnj/homeschool.html", "nh/index.html", "nh/homeschool.html", "reddeer/index.html", "reddeer/homeschool.html"];
  for (const k of Object.keys(REGIONS).filter(hidden)) { const d = REGIONS[k].dir, bad = [];
    for (const f of pages) if (new RegExp(`(?:href="(?:\\.\\./|/)?|freeafternoons\\.org/)${d}`).test(fs.readFileSync(f, "utf8"))) bad.push(f + " links to it");
    const walk = x => fs.readdirSync(x, { withFileTypes: true }).forEach(e => { const f = x + "/" + e.name; if (e.isDirectory()) walk(f); else if (e.name.endsWith(".html") && !/<meta name="robots" content="[^"]*noindex/i.test(fs.readFileSync(f, "utf8"))) bad.push(f + " is open to search engines"); });
    walk(d.slice(0, -1));
    bad.length ? fail(`${REGIONS[k].label} is still hidden, but ${bad.slice(0, 6).join("; ")}`) : ok(`${REGIONS[k].label} is kept out of view (not linked, not in the sitemap, every page noindex)`);
    try { console.log("! before launch: " + execFileSync(process.execPath, ["tools/region-check.js", k], { encoding: "utf8" }).trim()); } catch (e) { fail("region check " + k + ": " + e.message); } } }
/* the listing rechecker's matching rules (tools/recheck/match.js) */
{ const r = await RCK; r.code ? fail("rechecker: " + (r.err || r.out)) : ok(r.out); }
/* the events-against-calendars comparison (tools/event-check.js) */
{ const r = await EVC; r.code ? fail("event check: " + (r.err || r.out)) : ok(r.out); }
/* Did you know: the fact picker rotates every 3 days and rests shown facts (tools/dyk-tests.js) */
{ const r = await DYK; r.code ? fail("did you know: " + (r.err || r.out)) : ok(r.out); }

/* listed-places SQL: each file may delete only its own region's rows, never the whole table, never TRUNCATE (the database refuses cross-region deletes) */
{ const want = { maine: "me", nnj: "nj", reddeer: "ab", nh: "nh", vt: "vt" };
  for (const [f, rg] of Object.entries(want)) {
    const file = `supabase/listed-places-${f}.sql`;
    if (!fs.existsSync(file)) { console.log(`! ${file} missing: node tools/listed-places-sql.js`); continue; }
    const q = fs.readFileSync(file, "utf8").replace(/--.*$/gm, "");
    const dels = q.match(/\bdelete\s+from\b[^;]*;/gi) || [], good = new RegExp("^delete\\s+from\\s+private\\.listed_places\\s+where\\s+region\\s*=\\s*'" + rg + "'\\s*;$", "i");
    const badDel = dels.filter(d => !good.test(d.trim()));
    /\btruncate\b/i.test(q) || dels.length !== 1 || badDel.length
      ? fail(`${file} must contain exactly one delete, "delete from private.listed_places where region = '${rg}'", and no TRUNCATE`)
      : ok(`${file} deletes only region '${rg}'`);
  }
}

/* wording: known, accepted hits are proper names (Theatre, Centre in Maine names; SING!, MAROONED!) */
const lint = await LINT; if (lint.code) fail("lint: " + (lint.err || lint.out));
const out = lint.out.split("\n")
  .filter(l => (/ \| /.test(l) || /missing ed\/tip/.test(l)) && !/CA spelling|US spelling/.test(l) && !/SING!|MAROONED!|Omu!|POPS!|Outing Club/.test(l));
out.length ? console.log("! wording to look at:\n" + out.join("\n")) : ok("wording check");

/* the member-rules version that members agree to must match the date on the rules page */
{ const g = fs.readFileSync("signed-in.html", "utf8").replace(/\r\n/g, "\n"), js = (g.match(/<script>([\s\S]*?)<\/script>/) || [])[1] || "", sha = require("crypto").createHash("sha256").update(js).digest("base64");
  g.includes("'sha256-" + sha + "'") ? ok("signed-in.html script matches its security policy") : fail("signed-in.html: the script changed, so its security policy needs sha256-" + sha); }
{ const e = (fs.readFileSync("tools/build-legal.js", "utf8").match(/EFFECTIVE = "([0-9-]+)"/) || [])[1], t = (fs.readFileSync("index.html", "utf8").match(/const TERMS_V="([0-9-]+)"/) || [])[1];
  if (e && e === t) ok("member rules version matches (" + e + ")"); else fail("TERMS_V in index.html (" + t + ") and EFFECTIVE in tools/build-legal.js (" + e + ") must be the same date"); }
/* the privacy page names who runs the site; warn (without blocking) while that is still a placeholder */
if (fs.existsSync("privacy.html") && fs.readFileSync("privacy.html", "utf8").includes("[Owner's name or business]")) console.log("! privacy.html still has the owner placeholder: fill it in before publishing that page.");

/* AGENDA.md is git-ignored, so a bad edit can't be undone from git: stop if it shrank (AGENDA_CUT_OK=1 for a cut you meant); otherwise keep a backup */
{ const A = require("./agenda-backup.js"), s = A.shrunk();
  if (s && !process.env.AGENDA_CUT_OK) fail(`AGENDA.md is ${s.by} lines shorter than its newest backup (${path.relative(".", s.backup)}): restore it, or set AGENDA_CUT_OK=1 if the cut was meant`);
  else { A.backup(); ok("AGENDA.md backup"); } }
console.log(bad ? `\n${bad} problem(s): fix before publishing.` : "\nAll clear. Preview, then publish.");
process.exit(bad ? 1 : 0);
})();
