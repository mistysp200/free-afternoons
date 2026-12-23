/* Writes one plain page per town, "Things to do with kids in Brunswick, Maine", so a parent searching for a town finds the
   place pages:  /towns/<town>/  plus a list by county at /towns/. Maine only.
   Everything on a page comes from places.js and eats.js; the short intro and the six picks are hand-written per town in
   tools/town-pages.json. Plain HTML, places.css + towns.css, no scripts, no outside loads.

   Which towns: TOWN RULE below (10+ indexable places of 3+ kinds) AND an entry in town-pages.json. No intro, no page: a town
   that reaches the rule without one is only listed as a note, so no thin page is ever made by itself. A town keeps its page
   until it drops under FLOOR.

   town-pages.json:  "Town": { "intro": "… [[p54|Coffin Pond]] …", "picks": ["p54", …] }
   A pick shows the first sentence of the listing's Why go; "p54:tip" shows the first sentence of its local tip instead.
   Every place named in an intro is a [[id|name]] link. The build stops if one of them has closed, merged or gone missing,
   because the sentence around it is then wrong; a pick that closed is skipped with a note. Keep prices and hours out of
   intros: they change, and the place pages carry them. tools/town-checked.json remembers what each linked listing said when its
   intro was last read; when a listing's text changes, the build says which intro to reread. After rereading (and fixing it if
   needed):  node tools/build-towns.js --reviewed

   Run from the project folder:  node tools/build-towns.js   (after build-places.js, before build-sitemap.js) */
const { fs, path, ROOT, BASE, esc, slugify, months, miles, byName, c, TOWN, live, index, at, cost, isFree, facts, lead, list, theme, newest, month, page, crumbs, SLUGS, print } = require("./page-bits.js");
const REC = require("./town-rec.js").towns("me"), recList = require("./town-rec.js").list;   // stops the build when a named listing has closed
const { topics } = require("./topic-rules.js");
const OUT = path.join(ROOT, "towns");
const MIN = 10, KINDS = 3, FLOOR = 8;                                          // TOWN RULE
const PAGES = JSON.parse(fs.readFileSync(path.join(__dirname, "town-pages.json"), "utf8"));
const inTown = new Map();
live.filter(p => index(p) && !p.st).forEach(p => { if (!inTown.has(p.t)) inTown.set(p.t, []); inTown.get(p.t).push(p); });

/* ---------- which towns ---------- */
const bad = [], note = [], kinds = ps => new Set(ps.map(p => p.ty)).size, towns = [];
for (const t of Object.keys(PAGES)) {
  const ps = inTown.get(t) || [];
  if (!TOWN.has(t)) { bad.push(`${t}: not a town in towns.js`); continue; }
  if (ps.length < FLOOR) { note.push(`${t} is down to ${ps.length} places, so it gets no page`); continue; }
  towns.push({ t, ps, slug: slugify(t), ...TOWN.get(t), ...PAGES[t] });
}
for (const [t, ps] of inTown) if (!PAGES[t] && TOWN.has(t) && ps.length >= MIN && kinds(ps) >= KINDS) note.push(`${t} now has ${ps.length} places; it can have a page once tools/town-pages.json has an intro and picks for it`);
const pageFor = new Map(towns.map(x => [x.t, x]));

/* ---------- pieces ---------- */
const link = (p, text) => `<a href="../../places/${SLUGS[p.id]}/">${esc(text || p.n)}</a>`;
function intro(x) {
  const loose = x.intro.replace(/\[\[(p\d+)\|([^\]|]+)\]\]/g, ""); if (/\[\[|\]\]/.test(loose)) bad.push(`${x.t}: broken [[id|name]] link in the intro`);
  return x.intro.split(/(\[\[p\d+\|[^\]|]+\]\])/).map(s => { const m = /^\[\[(p\d+)\|(.+)\]\]$/.exec(s); if (!m) return esc(s);
    const p = at.get(m[1]); if (!p || !index(p) || !SLUGS[p.id]) { bad.push(`${x.t}: the intro names ${m[1]} "${m[2]}", which is closed, merged or has no indexed page; rewrite that sentence`); return esc(m[2]); }
    return link(p, m[2]); }).join("");
}
const SECTIONS = [
  ["Trails and preserves", p => p.ty === "trail"],
  ["Parks and playgrounds", p => p.ty === "play"],
  ["Beaches, state parks and swimming", p => p.ty === "beach" || p.ty === "swim"],
  ["Museums and history", p => p.ty === "museum" || p.ty === "historic"],
  ["Attractions and indoor play", p => p.ty === "rec"],
  ["Skating", p => p.ty === "skate"],
  ["Farms and markets", p => p.ty === "farm" || p.ty === "market"],
  ["Library", p => p.ty === "library"],
  ["Theater, music and dance", p => p.ty === "arts"],
  ["Games and sports", p => p.ty === "game"],
  ["Camping", p => p.ty === "camp"],
  ["Classes, clubs and volunteering", p => ["lesson", "group", "volunteer"].includes(p.ty)],
  ["Thrift shops", p => p.ty === "thrift"],
];
const li = p => { const f = facts(p); return `<li>${link(p)}${f ? ` <span>${esc(f)}</span>` : ""}</li>`; };

/* ---------- pages ---------- */
const files = new Map();
for (const x of towns) {
  const tips = new Set(x.picks.filter(k => k.endsWith(":tip")).map(k => k.slice(0, -4)));
  const { t, ps, slug } = x, url = `${BASE}towns/${slug}/`, title = `Things to do with kids in ${t}, Maine`;
  const rec = REC[t], recP = rec && rec.listing && live.find(p => p.n === rec.listing && index(p) && SLUGS[p.id]);
  const picks = x.picks.map(k => { const id = k.split(":")[0], p = at.get(id); if (!p || !index(p) || p.t !== t) { note.push(`${t}: pick ${id}${p ? ` (${p.n})` : ""} is closed, merged or in another town; skipped`); return null; } return p; }).filter(Boolean);
  if (picks.length < 4) bad.push(`${t}: only ${picks.length} usable picks; choose more in tools/town-pages.json`);
  const rest = ps.filter(p => !picks.includes(p) && p !== recP);                   // "More in X" leaves out the places already under "Good places to start"
  const free = ps.filter(isFree).length, hs = ps.filter(p => p.hsp).sort(byName);
  const eats = (c.window.EATS || []).filter(e => e.t === t && e.web).sort((a, b) => miles(x.ll, a.ll) - miles(x.ll, b.ll));
  eats.filter(e => e.bo).forEach(e => { const i = eats.indexOf(e); if (i > 1) { eats.splice(i, 1); eats.splice(1, 0, e); } });   // a nudged spot (bo) moves up to second, never first
  const near = towns.filter(o => o !== x).map(o => ({ o, d: miles(x.ll, o.ll) })).sort((a, b) => a.d - b.d).filter(v => v.d <= 40).slice(0, 5).map(v => v.o);   // within 40 miles, or no section
  const mine = topics.map(o => [o, o.ps.filter(p => p.t === t).length]).filter(v => v[1]);                 // topic pages this town has places on
  const eatLink = e => { const p = ps.find(q => q.n === e.n); return p ? link(p) : `<a href="https://${esc(e.web.replace(/^https?:\/\//, ""))}" rel="nofollow">${esc(e.n)}</a>`; };
  const desc = `${ps.length} checked places for families in ${t}, Maine${free > 4 ? `, ${free} of them free to visit` : ""}, with hours, cost and parking. Start with ${list(picks.slice(0, 3).map(p => p.n.replace(/\s*\([^)]*\)/g, "")))}.`;
  const body = `<p class="kind"><a href="../">Maine towns</a> · ${esc(x.county)} County</p>
<h1>${esc(title)}</h1>
<p class="lead">${intro(x)}</p>
<p class="tally"><b>${ps.length}</b> checked places in ${esc(t)}${free ? `, <b>${free}</b> of them free to visit` : ""}. Latest check: ${month(newest(ps))}.</p>
<p><a class="go" href="../../">See what's open on your day</a></p>${rec ? `
<section class="trec"><h2>Town rec and sports</h2>
<p>${esc(rec.who)}${rec.sports.length ? ` ${esc(rec.sports[0][0].toUpperCase() + recList(rec.sports).slice(1))}.` : ""}</p>
<p><a class="go" href="${esc(rec.url)}">See sports and sign up</a>${recP ? ` <a class="more" href="../../places/${SLUGS[recP.id]}/">Ages, cost and dates</a>` : ""}</p></section>` : ""}
<h2>Good places to start</h2>
<ul class="picks">
${picks.map(p => { const f = facts(p); return `<li><h3>${link(p)}</h3>${f ? `<p class="fx">${esc(f)}</p>` : ""}<p>${esc(lead(tips.has(p.id) ? p.tip : p.ed || p.tip))}</p></li>`; }).join("\n")}
</ul>
<h2>More in ${esc(t)}</h2>
${SECTIONS.map(([h, f]) => { const a = rest.filter(f).sort(byName); return a.length ? `<h3>${h === "Library" && a.length > 1 ? "Libraries" : h}</h3>\n<ul class="near">${a.map(li).join("")}</ul>` : ""; }).filter(Boolean).join("\n")}
${hs.length ? `<h2>Homeschool programs</h2>\n<p>Classes, meetups or group visits for homeschoolers: ${list(hs.map(p => link(p)))}.</p>\n` : ""}${eats.length ? `<h2>Where to eat</h2>\n<ul class="near">${eats.map(e => `<li>${eatLink(e)} <span>${esc([e.k, months(e.m)].filter(Boolean).join(" · "))}</span><br>${esc(e.w)}</li>`).join("")}</ul>\n` : ""}${near.length ? `<h2>Nearby towns</h2>
<ul class="chips">${near.map(o => `<li><a href="../${o.slug}/">${esc(o.t)}</a> <span>${o.ps.length} places</span></li>`).join("")}</ul>` : ""}${mine.length ? `
<h2>Across Maine</h2>
<ul class="chips">${mine.map(([o, n]) => `<li><a href="../../topics/${o.slug}/">${esc(o.nav)}</a> <span>${n} in ${esc(t)}</span></li>`).join("")}</ul>` : ""}`;
  const ld = { "@context": "https://schema.org", "@graph": [crumbs([["Free Afternoons", BASE], ["Maine towns", BASE + "towns/"], [t, url]]),
    { "@type": "CollectionPage", name: title, url, description: desc, about: { "@type": "City", name: t, containedInPlace: { "@type": "State", name: "Maine" } },
      mainEntity: { "@type": "ItemList", itemListElement: picks.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.n, url: `${BASE}places/${SLUGS[p.id]}/` })) } }] };
  files.set(path.join(OUT, slug, "index.html"), page({ url, up: "../../", title, desc, ld, body, updated: newest(ps) }));
}
{ /* the list of towns, by county */
  const by = new Map(); towns.forEach(x => { if (!by.has(x.county)) by.set(x.county, []); by.get(x.county).push(x); });
  const url = BASE + "towns/", title = "Things to do with kids in Maine, town by town";
  const desc = `Family places in ${towns.length} Maine towns, from ${[...towns].sort((a, b) => b.ps.length - a.ps.length).slice(0, 3).map(x => x.t).join(", ").replace(/, ([^,]*)$/, " and $1")} to ${towns.some(x => x.t === "Presque Isle") ? "Presque Isle" : towns[0].t}: trails, playgrounds, museums, beaches and libraries, with hours, cost and parking checked.`;
  const body = `<p class="kind">Maine</p>
<h1>${esc(title)}</h1>
<p class="lead">Pick a town for a few good places to start, then more we've checked there. These are the towns with the most to choose from; places in smaller ones are in the <a href="../places/">list of places</a>.</p>
${[...by].sort((a, b) => a[0].localeCompare(b[0])).map(([k, a]) => `<h2>${esc(k)} County</h2>\n<ul class="chips">${a.sort((p, q) => p.t.localeCompare(q.t)).map(x => `<li><a href="${x.slug}/">${esc(x.t)}</a> <span>${x.ps.length} places</span></li>`).join("")}</ul>`).join("\n")}`;
  files.set(path.join(OUT, "index.html"), page({ url, up: "../", title, desc, ld: { "@context": "https://schema.org", ...crumbs([["Free Afternoons", BASE], ["Maine towns", url]]) }, body, updated: newest(towns.flatMap(x => x.ps)) }));
}

/* every place link must lead to a page build-places.js has written */
const dead = new Set(); for (const s of files.values()) for (const m of s.matchAll(/href="(?:\.\.\/)+places\/([^"/]+)\//g)) if (!fs.existsSync(path.join(ROOT, "places", m[1], "index.html"))) dead.add(m[1]);
if (dead.size) bad.push(`no place page for: ${[...dead].slice(0, 8).join(", ")} (run tools/build-places.js first)`);
if (new Set(towns.map(x => x.slug)).size !== towns.length) bad.push("two towns share an address");
/* listings whose text changed since the intro that names them was last read */
{ const f = path.join(__dirname, "town-checked.json"), was = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}, all = process.argv.includes("--reviewed"), now = {};
  for (const x of towns) { now[x.t] = {}; for (const [, id] of x.intro.matchAll(/\[\[(p\d+)\|/g)) { const p = at.get(id); if (!p) continue;
    const h = print(p), old = (was[x.t] || {})[id]; now[x.t][id] = all || !old ? h : old;
    if (!all && old && old !== h) note.push(`${x.t}: the listing for ${p.n} (${id}) changed since the intro was written; reread the intro, then run with --reviewed`); } }
  if (!bad.length) fs.writeFileSync(f, JSON.stringify(now).replace(/\},"/g, '},\n"') + "\n"); }
note.forEach(n => console.log("! towns: " + n));
if (bad.length) { bad.forEach(b => console.log("✗ towns: " + b)); process.exit(1); }                 // nothing is written when something is wrong

let written = 0, removed = 0;
for (const [f, s] of files) { if (fs.existsSync(f) && fs.readFileSync(f, "utf8") === s) continue; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); written++; }
for (const d of fs.readdirSync(OUT)) { const f = path.join(OUT, d); if (fs.statSync(f).isDirectory() && !files.has(path.join(f, "index.html"))) { fs.rmSync(f, { recursive: true }); removed++; } }
console.log(`Town pages: ${towns.length} towns, ${written} files written, ${removed} folders removed.`);
