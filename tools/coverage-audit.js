/* How filled-in is each region? Counts what every listing has, what is missing, and what was checked and is simply not posted,
   then holds each region against the finish line (LINE below). Read-only: changes nothing on the site.

   Usage: node tools/coverage-audit.js                     summary for every region
          node tools/coverage-audit.js reddeer nh          only these folders ("." or "maine" = Maine)
          node tools/coverage-audit.js reddeer --areas     adds a table by county (Alberta: by area)
          node tools/coverage-audit.js nh --list hours     names the listings behind a number: hours, words, cost, parking,
                                                           restrooms, verify, pins, food, facts, tips, or "todo" for
                                                           every listing that needs opening (--list all for everything)
          node tools/coverage-audit.js --json out.json     the same numbers as data
          node tools/coverage-audit.js --today 2027-01-05  count events from another day

   The words it keeps apart:
     filled    a real answer is on the card
     checked   the card says plainly that nobody official posts it ("no hours posted", "nowhere official lists this")
     missing   blank, or the card only sends people elsewhere ("Check the website for current hours")
   A new region is picked up by adding one row to REGIONS. */
const fs = require("fs"), path = require("path");
const { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, "..");
const argv = process.argv.slice(2), opt = n => { const i = argv.indexOf(n); return i < 0 ? null : argv[i + 1]; };
const TODAY = opt("--today") || new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });

const REGIONS = [
  { dir: ".", key: "me", label: "Maine", towns: "ME_TOWNS" },
  { dir: "nh", key: "nh", label: "New Hampshire", towns: "NH_TOWNS" },
  { dir: "nnj", key: "nj", label: "North Jersey", towns: "NJ_TOWNS" },
  { dir: "reddeer", key: "ab", label: "Central Alberta", towns: "AB_TOWNS", hubs: "AB" },
];
/* Alberta's town list has no counties, so a listing goes to the area of its nearest hub. */
const HUBS = { AB: [
  ["Red Deer and Lacombe", 52.2690, -113.8116], ["Red Deer and Lacombe", 52.4683, -113.7369], ["Red Deer and Lacombe", 52.3083, -114.0964], ["Red Deer and Lacombe", 52.6768, -113.5815], ["Red Deer and Lacombe", 52.0333, -113.9500], ["Red Deer and Lacombe", 52.6333, -114.2333],
  ["Olds, Didsbury and Sundre", 51.7928, -114.1067], ["Olds, Didsbury and Sundre", 51.7972, -114.6406], ["Olds, Didsbury and Sundre", 51.6658, -114.1311],
  ["Rocky Mountain House and Nordegg", 52.3753, -114.9217], ["Rocky Mountain House and Nordegg", 52.4711, -116.0772],
  ["Stettler, Hanna and Drumheller", 52.3236, -112.7192], ["Stettler, Hanna and Drumheller", 51.6472, -111.9278], ["Stettler, Hanna and Drumheller", 51.4633, -112.7197], ["Stettler, Hanna and Drumheller", 51.7000, -113.2667], ["Stettler, Hanna and Drumheller", 52.0833, -111.4500],
  ["Camrose, Wetaskiwin and east", 53.0167, -112.8333], ["Camrose, Wetaskiwin and east", 52.9694, -113.3769], ["Camrose, Wetaskiwin and east", 52.7833, -111.8500], ["Camrose, Wetaskiwin and east", 52.8333, -110.8500], ["Camrose, Wetaskiwin and east", 52.3500, -110.2667],
  ["Calgary", 51.0447, -114.0719], ["Calgary's ring", 51.2917, -114.0144], ["Calgary's ring", 51.1917, -114.4667], ["Calgary's ring", 51.0350, -113.8228], ["Calgary's ring", 51.0378, -113.4003], ["Calgary's ring", 50.7256, -113.9749], ["Calgary's ring", 50.5797, -113.8744], ["Calgary's ring", 50.6756, -114.2360], ["Calgary's ring", 50.9500, -114.5667],
  ["Banff, Canmore and Kananaskis", 51.1784, -115.5708], ["Banff, Canmore and Kananaskis", 51.0884, -115.3479], ["Banff, Canmore and Kananaskis", 51.4254, -116.1773], ["Banff, Canmore and Kananaskis", 50.6300, -115.1100], ["Banff, Canmore and Kananaskis", 50.9200, -115.1400],
  ["Edmonton", 53.5461, -113.4938], ["Edmonton's ring", 53.6305, -113.6256], ["Edmonton's ring", 53.5414, -113.2957], ["Edmonton's ring", 53.5450, -113.9000], ["Edmonton's ring", 53.2594, -113.5492], ["Edmonton's ring", 53.7128, -113.2133], ["Edmonton's ring", 53.8000, -113.6500], ["Edmonton's ring", 53.3525, -113.4153], ["Edmonton's ring", 53.4928, -112.0494], ["Edmonton's ring", 53.9500, -113.1167],
  ["Parkland, Drayton Valley and west", 53.2222, -114.9833], ["Parkland, Drayton Valley and west", 53.6000, -115.0000], ["Parkland, Drayton Valley and west", 53.7000, -114.3000], ["Parkland, Drayton Valley and west", 53.8000, -114.6500],
  ["Lethbridge and southwest", 49.6956, -112.8451], ["Lethbridge and southwest", 49.7256, -113.3972], ["Lethbridge and southwest", 49.4853, -113.9506], ["Lethbridge and southwest", 49.6000, -114.4500], ["Lethbridge and southwest", 49.2000, -113.3000], ["Lethbridge and southwest", 49.4980, -112.2920], ["Lethbridge and southwest", 49.7850, -112.1500], ["Lethbridge and southwest", 50.0250, -113.5850],
  ["Medicine Hat, Brooks and southeast", 50.0405, -110.6766], ["Medicine Hat, Brooks and southeast", 50.5642, -111.8989], ["Medicine Hat, Brooks and southeast", 50.4000, -112.8900], ["Medicine Hat, Brooks and southeast", 49.8100, -111.6200], ["Medicine Hat, Brooks and southeast", 49.0830, -111.6170],
  ["Jasper, Hinton and Edson", 52.8737, -118.0814], ["Jasper, Hinton and Edson", 53.4000, -117.5833], ["Jasper, Hinton and Edson", 53.5817, -116.4394], ["Jasper, Hinton and Edson", 53.8900, -119.1300],
  ["Whitecourt, Slave Lake and Athabasca", 54.1425, -115.6839], ["Whitecourt, Slave Lake and Athabasca", 55.2853, -114.7706], ["Whitecourt, Slave Lake and Athabasca", 54.7200, -113.2850], ["Whitecourt, Slave Lake and Athabasca", 54.1500, -113.8500], ["Whitecourt, Slave Lake and Athabasca", 54.1220, -114.4000],
  ["Lakeland, Cold Lake and Lloydminster", 54.4639, -110.1825], ["Lakeland, Cold Lake and Lloydminster", 54.2689, -110.7400], ["Lakeland, Cold Lake and Lloydminster", 53.9930, -111.2930], ["Lakeland, Cold Lake and Lloydminster", 53.2783, -110.0050], ["Lakeland, Cold Lake and Lloydminster", 54.7700, -111.9700], ["Lakeland, Cold Lake and Lloydminster", 54.1100, -112.4700],
  ["Grande Prairie and Peace Country", 55.1707, -118.7947], ["Grande Prairie and Peace Country", 56.2333, -117.2833], ["Grande Prairie and Peace Country", 58.5169, -117.1361], ["Grande Prairie and Peace Country", 55.7700, -117.7000], ["Grande Prairie and Peace Country", 55.5600, -116.4900], ["Grande Prairie and Peace Country", 54.4580, -116.7900],
  ["Fort McMurray and Wood Buffalo", 56.7267, -111.3790], ["Fort McMurray and Wood Buffalo", 58.7140, -111.1500],
] };

/* The proposed finish line. A region is ready when every row passes. Percentages are shares of live listings.
   Facts, tips and restrooms are reported but don't hold a region back (owner, Dec 21: places, events and sports before more facts). */
const LINE = {
  hoursMissing:   { max: 1, pct: true, say: "hours blank or \"check the website\"" },
  costMissing:    { max: 1, pct: true, say: "cost blank or \"check the website\"" },
  parkingMissing: { max: 0, pct: true, say: "parking blank or \"check the website\"" },
  verify:         { max: 1, pct: true, say: "listings still marked unconfirmed" },
  pinsBad:        { max: 0, pct: true, say: "pins rough and not marked approximate" },
  foodFar:        { max: 20, pct: true, say: "listings with no food pick within 6 miles" },
  thinAreas:      { max: 0, pct: false, say: "counties or areas under 25 places to visit" },
  noEvents:       { max: 0, pct: false, say: "counties or areas under 5 upcoming events" },
  quietDays:      { max: 0, pct: false, say: "days in the next 30 with under 3 family events (holidays aside)" },
};
const AREA_MIN = 25, EVENT_MIN = 5, DAY_MIN = 3, DAYS = 30;
const HOLIDAY = /-(12-24|12-25|12-31|01-01|07-01|07-04)$/;
/* Alberta areas outside today's site: they are the expansion, so they never count against the line */
const NEXT = new Set(["Lethbridge and southwest", "Medicine Hat, Brooks and southeast", "Jasper, Hinton and Edson", "Whitecourt, Slave Lake and Athabasca", "Lakeland, Cold Lake and Lloydminster", "Grande Prairie and Peace Country", "Fort McMurray and Wood Buffalo"]);

const load = (f, name) => new Function("window", fs.readFileSync(path.join(ROOT, f), "utf8") + `;return ${name}`)({});
const win = (f, name) => { const W = {}; new Function("window", fs.readFileSync(path.join(ROOT, f), "utf8"))(W); return W[name] || []; };
const R = Math.PI / 180, KM = (a, b) => { const x = Math.sin((b[0] - a[0]) * R / 2) ** 2 + Math.cos(a[0] * R) * Math.cos(b[0] * R) * Math.sin((b[1] - a[1]) * R / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };

/* ---- one listing's state, field by field ---- */
const flags = p => (p.f || "").split(" ").filter(Boolean);
const NONE = /\b(no|not|aren['’]t|isn['’]t|without)\b[^.;]{0,24}\b(posted|listed|published)\b|\bno (posted|listed|published|set) \b|nowhere official/i;
const DEFER = /\b(check|call|see|ask|contact|visit|confirm)\b|website|calendar|online schedule/i;
const OUTDOOR = new Set(["trail", "beach"]), SCHED = new Set(["lesson", "arts", "volunteer", "group", "game", "market"]);
const ROVING = new Set(["lesson", "volunteer", "group", "game"]); // clubs, classes and teams: not places you drop in to
function hours(p) { // the page counts trails, beaches and playgrounds with no hours as dawn to dusk, and clubs as "By schedule"
  const t = (p.hs || "").trim(), real = /\d|dawn|dusk|daylight|sunrise|sunset|all (year|day)|year-round|24 hours|when (there|it|the|ice)|season|summer|winter|always|any ?time/i.test(t);
  if (p.h != null) return "filled";
  if (NONE.test(t)) return "checked";
  if (SCHED.has(p.ty) || flags(p).includes("sched")) return t ? "filled" : "missing";
  if (!t || (DEFER.test(t) && !real)) return "missing";
  if (OUTDOOR.has(p.ty) || (p.ty === "play" && flags(p).includes("playground"))) return "filled";
  return "words"; // the card tells people, but the page can't tell open from closed, so it shows "check first"
}
function cost(p) {
  const t = (p.ct || "").trim();
  if (!t) return "missing";
  if (/\d|free|donation|varies|vary|included|membership|by the/i.test(t)) return "filled";
  if (NONE.test(t)) return "checked";
  return DEFER.test(t) ? "missing" : "filled";
}
function parking(p) {
  const t = (p.pk || "").trim();
  if (!t) return "missing";
  if (/nowhere official/i.test(t)) return "checked";
  if (/check the website for parking/i.test(t)) return "missing";
  if (/\bparking\b|\blots?\b|garage|parkade|ramp|meter|\bspaces?\b|\bspots?\b|pull-?(off|out)|pullout|curb|shoulder|stalls?|\bpark (at|in|on|along|near|by|behind|across|beside|outside|only)\b|park-and-ride/i.test(t)) return "filled";
  return "address"; // an official street address with nothing said about parking
}
/* restrooms: tagged, said in the text, looked for on Dec 15 without finding a statement, or never looked for */
const REST = (() => { const s = new Set(), d = path.join(ROOT, "tools/research-restrooms-2026-12-15");
  for (const f of ["not-found.json", "no-restrooms.json", "review.json"]) try { for (const x of [].concat(...Object.values(JSON.parse(fs.readFileSync(path.join(d, f), "utf8"))))) if (x && x.n) s.add((x.site || "") + "|" + x.n); } catch (e) { /* folder gone: everything unmarked counts as never looked for */ }
  return s; })();
function restrooms(p, key) {
  if (flags(p).includes("bath")) return "filled";
  if (/restroom|washroom|toilet|outhouse|porta-?pott|privy|bathroom/i.test([p.tip, p.pk, p.hs, p.ed, p.ct].concat(p.hu || []).join(" "))) return "filled";
  if (ROVING.has(p.ty) || p.xc) return "n/a";
  return REST.has(key + "|" + p.n) ? "checked" : "missing";
}

/* ---- events: which ones run on a day (same rules as evOn in index.html) ---- */
const DN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const inR = (r, m) => { if (!r || r === "all") return true; return String(r).split(",").some(x => { const [a, b = a] = x.split("-").map(Number); return a <= b ? m >= a && m <= b : m >= a || m <= b; }); };
function runs(e, ymd) {
  if ((e.from && ymd < e.from) || (e.until && ymd > e.until) || (e.skip && e.skip.includes(ymd))) return false;
  const d = new Date(ymd + "T12:00:00Z"); if (!inR(e.m, d.getUTCMonth() + 1)) return false;
  if (e.d) return e.d.includes(ymd); if (!e.r) return false;
  const day = d.getUTCDate(), last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  return e.r.split(",").some(x => { const m = x.match(/^(-1|\d)?([A-Z][a-z]{2})$/); if (!m || m[2] !== DN[d.getUTCDay()]) return false; return !m[1] || (m[1] === "-1" ? day + 7 > last : Math.ceil(day / 7) === +m[1]); });
}
const plus = (ymd, n) => new Date(Date.parse(ymd + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);

/* ---- one region ---- */
function audit(S) {
  const src = fs.readFileSync(path.join(ROOT, S.dir, "places.js"), "utf8");
  const P = load(path.join(S.dir, "places.js"), "PLACES"), L = P.filter(p => !p.same && !p.gone);
  const T = load(path.join(S.dir, "towns.js"), S.towns), E = win(path.join(S.dir, "events.js"), "EVENTS"), F = win(path.join(S.dir, "eats.js"), "EATS").filter(e => e.ll);
  /* decimals as typed: 44.1230 counts as four */
  const dec = {}; { const Q = new Function(src.replace(/ll:\[\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\]/g, 'll:["$1","$2"]') + ";return PLACES")(); Q.forEach((p, i) => dec[i] = Array.isArray(p.ll) ? Math.min(...p.ll.map(v => (String(v).split(".")[1] || "").length)) : 9); }
  const hubs = S.hubs && HUBS[S.hubs];
  const area = p => {
    if (hubs) { let b = null, m = 1e9; for (const h of hubs) { const d = KM(p.ll, [h[1], h[2]]); if (d < m) { m = d; b = h[0]; } } return b; }
    if (p.st && p.st !== { me: "ME", nh: "NH", nj: "NJ" }[S.key]) return "Out of state (" + p.st + ")";
    const c = T.filter(t => t[0] === p.t); let b = null, m = 1e9;
    for (const t of c.length ? c : T) { const d = KM(p.ll, [t[2], t[3]]); if (d < m) { m = d; b = t[1]; } } return b;
  };
  const count = (f, list = L) => list.reduce((o, p) => { const k = f(p); o[k] = (o[k] || 0) + 1; return o; }, {});
  const near = p => F.reduce((m, e) => Math.min(m, KM(p.ll, e.ll) / 1.609344), 1e9);
  const rows = L.map(p => ({ p, area: area(p), hours: hours(p), cost: cost(p), parking: parking(p), restrooms: restrooms(p, S.key), verify: flags(p).includes("verify"),
    pin: dec[P.indexOf(p)] < 4 && !p.pa ? "rough" : p.pa ? "approx" : "exact", food: near(p), facts: (p.dy || []).filter(x => x[2] !== "g").length, anyFact: (p.dy || []).length, tip: !!p.tip, visit: !(ROVING.has(p.ty) || p.xc) }));
  const c = (k, v, list = rows) => list.filter(r => r[k] === v).length, n = L.length, N = f => rows.filter(f).length;
  /* events */
  const days = Array.from({ length: DAYS }, (_, i) => { const d = plus(TODAY, i); return { d, n: E.filter(e => runs(e, d)).length }; });
  const up = E.filter(e => { const l = e.d ? e.d.slice().sort().pop() : e.until || "9"; return l >= TODAY; });
  const hosts = new Set(up.map(e => e.at));
  /* areas */
  const names = hubs ? [...new Set(hubs.map(h => h[0]))] : [...new Set(T.map(t => t[1]))].sort();
  const rowsBy = a => rows.filter(r => r.area === a);
  const areas = names.map(a => { const x = rowsBy(a), v = x.filter(r => r.visit), k = new Set(v.map(r => r.p.ty)), inA = new Set(x.map(r => r.p.t));
    return { area: a, listings: x.length, visit: v.length, notLib: v.filter(r => r.p.ty !== "library").length, kinds: k.size, towns: hubs ? null : T.filter(t => t[1] === a).length, townsWith: hubs ? inA.size : T.filter(t => t[1] === a && inA.has(t[0])).length,
      hours: x.filter(r => r.hours === "missing").length, cost: x.filter(r => r.cost === "missing").length, parking: x.filter(r => r.parking === "missing").length, verify: x.filter(r => r.verify).length, food: x.filter(r => r.food > 6).length, events: up.filter(e => x.some(r => r.p.n === e.at)).length }; });
  /* an area with a handful of listings is over the edge of the region, not a thin part of it */
  const live = areas.filter(a => a.listings > 9 && !NEXT.has(a.area));
  const todo = r => r.hours === "missing" || r.cost === "missing" || r.parking === "missing" || r.verify || r.pin === "rough";
  rows.forEach(r => r.todo = todo(r));
  const A = { region: S.label, dir: S.dir, listings: n, todo: N(r => r.todo), visit: N(r => r.visit), clubs: N(r => !r.visit),
    hours: { filled: c("hours", "filled"), words: c("hours", "words"), checked: c("hours", "checked"), missing: c("hours", "missing") },
    cost: { filled: c("cost", "filled"), checked: c("cost", "checked"), missing: c("cost", "missing") },
    parking: { filled: c("parking", "filled"), address: c("parking", "address"), checked: c("parking", "checked"), missing: c("parking", "missing"), vague: N(r => /parking lot nearby/i.test(r.p.pk || "")) },
    restrooms: { filled: c("restrooms", "filled"), checked: c("restrooms", "checked"), missing: c("restrooms", "missing"), na: c("restrooms", "n/a") },
    pins: { exact: c("pin", "exact"), approx: c("pin", "approx"), rough: c("pin", "rough") }, verify: N(r => r.verify),
    food: { picks: F.length, within6: N(r => r.food <= 6), beyond6: N(r => r.food > 6), beyond8: N(r => r.food > 8) },
    facts: { none: N(r => !r.anyFact), generalOnly: N(r => r.anyFact && !r.facts), one: N(r => r.facts === 1), two: N(r => r.facts === 2), threePlus: N(r => r.facts >= 3) },
    tips: { filled: N(r => r.tip), missing: N(r => !r.tip) },
    events: { upcoming: up.length, hosts: hosts.size, next30: days.reduce((a, d) => a + d.n, 0), medianDay: days.map(d => d.n).sort((a, b) => a - b)[DAYS / 2], quiet: days.filter(d => d.n < DAY_MIN && !HOLIDAY.test(d.d)).map(d => d.d) },
    kinds: count(p => p.ty), areas };
  const v = { hoursMissing: A.hours.missing, costMissing: A.cost.missing, parkingMissing: A.parking.missing, verify: A.verify, pinsBad: A.pins.rough, foodFar: A.food.beyond6, thinAreas: live.filter(a => a.visit < AREA_MIN).length, noEvents: live.filter(a => a.events < EVENT_MIN).length, quietDays: A.events.quiet.length };
  A.line = Object.entries(LINE).map(([k, l]) => { const allow = l.pct ? Math.floor(n * l.max / 100) : l.max; return { k, say: l.say, now: v[k], allow, left: Math.max(0, v[k] - allow), pass: v[k] <= allow }; });
  A.thin = live.filter(a => a.visit < AREA_MIN).map(a => a.area); A.noEvents = live.filter(a => a.events < EVENT_MIN).map(a => a.area + " " + a.events);
  return { A, rows };
}

/* ---- print ---- */
const pick = argv.filter((a, i) => !a.startsWith("--") && !["--list", "--json", "--today"].includes(argv[i - 1])).map(a => a === "maine" ? "." : a);
const all = REGIONS.filter(S => fs.existsSync(path.join(ROOT, S.dir, "places.js")) && (!pick.length || pick.includes(S.dir)));
let commit = "?"; try { commit = execFileSync("git", ["log", "-1", "--format=%h %cI", "--", ...all.flatMap(S => ["places.js", "events.js", "eats.js"].map(f => path.join(S.dir, f)))], { cwd: ROOT, encoding: "utf8" }).trim(); } catch (e) { /* not a git folder */ }
const out = all.map(S => ({ S, ...audit(S) }));
const pc = (x, n) => Math.round(100 * x / n) + "%";
console.log(`Coverage on ${TODAY}, data commit ${commit}`);
for (const { S, A, rows } of out) {
  const n = A.listings, row = (t, ...x) => console.log("  " + t.padEnd(12) + x.join("  ·  "));
  console.log(`\n=== ${A.region}: ${n} listings (${A.visit} places to visit, ${A.clubs} clubs, classes and teams)`);
  row("Hours", `filled ${A.hours.filled} (${pc(A.hours.filled, n)})`, `in words only ${A.hours.words}`, `checked, not posted ${A.hours.checked}`, `MISSING ${A.hours.missing}`);
  row("Cost", `filled ${A.cost.filled} (${pc(A.cost.filled, n)})`, `checked, not posted ${A.cost.checked}`, `MISSING ${A.cost.missing}`);
  row("Parking", `filled ${A.parking.filled} (${pc(A.parking.filled, n)}, ${A.parking.vague} just "lot nearby")`, `street address only ${A.parking.address}`, `checked, not posted ${A.parking.checked}`, `MISSING ${A.parking.missing}`);
  row("Restrooms", `known ${A.restrooms.filled} (${pc(A.restrooms.filled, A.visit)} of places)`, `checked, no statement ${A.restrooms.checked}`, `NEVER CHECKED ${A.restrooms.missing}`);
  row("Pins", `exact ${A.pins.exact} (${pc(A.pins.exact, n)})`, `marked approximate ${A.pins.approx}`, `ROUGH ${A.pins.rough}`);
  row("Unconfirmed", String(A.verify));
  row("Food", `${A.food.picks} picks`, `within 6 mi ${A.food.within6} (${pc(A.food.within6, n)})`, `NONE within 6 mi ${A.food.beyond6}`, `none within 8 mi ${A.food.beyond8}`);
  row("Facts", `3 or more ${A.facts.threePlus}`, `two ${A.facts.two}`, `one ${A.facts.one}`, `general only ${A.facts.generalOnly}`, `NONE ${A.facts.none}`);
  row("Tips", `filled ${A.tips.filled} (${pc(A.tips.filled, n)})`, `BLANK ${A.tips.missing}`);
  row("Events", `${A.events.upcoming} upcoming at ${A.events.hosts} places`, `${A.events.next30} in the next ${DAYS} days`, `typical day ${A.events.medianDay}`, `days under ${DAY_MIN}: ${A.events.quiet.length}${A.events.quiet.length ? " (" + A.events.quiet.map(d => d.slice(5)).join(", ") + ")" : ""}`);
  row("Kinds", Object.entries(A.kinds).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + " " + v).join(", "));
  console.log("  Finish line:"); A.line.forEach(l => console.log(`    ${l.pass ? "✓" : "✗"} ${l.say}: ${l.now} (allowed ${l.allow})${l.pass ? "" : `, ${l.left} to go`}`));
  console.log(`    listings to open for hours, cost, parking, confirming or a pin: ${A.todo}`);
  if (A.thin.length) console.log("    thin on places: " + A.thin.join(", "));
  if (A.noEvents.length) console.log("    thin on events: " + A.noEvents.join(", "));
  if (argv.includes("--areas")) { console.log("  " + ["Area", "Places", "not libraries", "kinds", S.hubs ? "towns" : "towns with/all", "clubs", "hours?", "cost?", "parking?", "unconfirmed", "no food", "events"].join(" | "));
    A.areas.slice().sort((a, b) => a.visit - b.visit).forEach(a => console.log("  " + [a.area, a.visit, a.notLib, a.kinds, S.hubs ? a.townsWith : a.townsWith + "/" + a.towns, a.listings - a.visit, a.hours, a.cost, a.parking, a.verify, a.food, a.events].join(" | "))); }
  const want = opt("--list"); if (want) { const TESTS = { todo: r => r.todo, hours: r => r.hours === "missing", words: r => r.hours === "words", cost: r => r.cost === "missing", parking: r => r.parking === "missing", restrooms: r => r.restrooms === "missing", verify: r => r.verify, pins: r => r.pin === "rough", food: r => r.food > 6, facts: r => !r.anyFact, tips: r => !r.tip };
    for (const [k, f] of Object.entries(TESTS)) if (want === "all" || want === k) { const x = rows.filter(f); console.log(`\n  -- ${k} (${x.length})`); x.sort((a, b) => String(a.area).localeCompare(b.area) || a.p.t.localeCompare(b.p.t)).forEach(r => console.log(`  ${r.area} | ${r.p.t} | ${r.p.ty} | ${r.p.n} | ${k === "todo" ? "needs " + [r.hours === "missing" && "hours", r.cost === "missing" && "cost", r.parking === "missing" && "parking", r.verify && "confirming", r.pin === "rough" && "pin"].filter(Boolean).join(", ") : { hours: r.p.hs, words: r.p.hs, cost: r.p.ct, parking: r.p.pk }[k] || ""} | ${r.p.web || ""}`)); } }
}
if (opt("--json")) fs.writeFileSync(opt("--json"), JSON.stringify({ today: TODAY, commit, line: LINE, areaMin: AREA_MIN, eventMin: EVENT_MIN, regions: out.map(o => o.A) }, null, 1) + "\n");
