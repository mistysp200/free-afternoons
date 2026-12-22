/* Writes one plain page per topic, "Playgrounds in Maine", for parents who search by what they want to do:
   /topics/<topic>/  plus a list at /topics/. Maine only. Same looks and rules as the town pages (build-towns.js), no scripts, no outside loads.
   Which places belong: tools/topic-rules.js. The words and the picks: tools/topic-pages.json.
     "intro"  every place named is a [[p54|Coffin Pond]] link; also [[topic:playgrounds|text]] and [[/homeschool|text]]. The build stops
              if a named place has closed, merged or left the topic, because the sentence around it is then wrong.
     "picks"  "p54" shows the first sentence of Why go; "p54:tip" or "p54:hsp" of the local tip or homeschool programs;
              "p54~sled" the first sentence that has that word.
     {count} {picks} {libs} {n:p50} are filled in from the listings, so no number is ever typed by hand.
   tools/topic-checked.json remembers what each listing named in an intro said when the intro was last read (as for the towns);
   after rereading:  node tools/build-topics.js --reviewed
   Run from the project folder:  node tools/build-topics.js   (after build-places.js and build-towns.js, before build-sitemap.js) */
const { fs, path, ROOT, BASE, esc, byName, c, live, at, lead, list, newest, month, page, crumbs, SLUGS, print } = require("./page-bits.js");
const { topics, thin, unsorted, county, PASS, slugify } = require("./topic-rules.js");
const OUT = path.join(ROOT, "topics"), bad = [], note = [...unsorted, ...thin.map(x => `${x.slug} is down to ${x.ps.length} places, so it gets no page`)];
const townPage = t => fs.existsSync(path.join(ROOT, "towns", slugify(t), "index.html"));
const link = (p, text) => `<a href="../../places/${SLUGS[p.id]}/">${esc(text || p.n)}</a>`;
const short = n => n.replace(/\s*\([^)]*\)/g, "");
const libsOf = p => { const k = PASS.get(p.n).n; return k === 1 ? "one library" : `${k} libraries`; };

function intro(x) {
  const has = new Set(x.ps.map(p => p.id));
  const s = x.intro.replace(/\{n:(p\d+)\}/g, (m, id) => at.get(id) && PASS.has(at.get(id).n) ? libsOf(at.get(id)) : (bad.push(`${x.slug}: ${m} has no library pass`), ""));
  const out = s.split(/(\[\[[^\]|]+\|[^\]|]+\]\])/).map(t => { const m = /^\[\[([^|]+)\|(.+)\]\]$/.exec(t); if (!m) { if (/\[\[|\]\]|[{}]/.test(t)) bad.push(`${x.slug}: broken link or {word} in the intro`); return esc(t); }
    if (m[1].startsWith("topic:")) { const o = topics.find(y => y.slug === m[1].slice(6)); if (!o) { bad.push(`${x.slug}: the intro links to topic "${m[1].slice(6)}", which has no page`); return esc(m[2]); } return `<a href="../${o.slug}/">${esc(m[2])}</a>`; }
    if (m[1].startsWith("/")) return `<a href="${esc(m[1])}">${esc(m[2])}</a>`;
    const p = at.get(m[1]); if (!p || !has.has(p.id)) { bad.push(`${x.slug}: the intro names ${m[1]} "${m[2]}", which is closed, merged or no longer on this topic; rewrite that sentence`); return esc(m[2]); }
    return link(p, m[2]); }).join("");
  return out;
}
function pick(x, k) {
  const m = /^(p\d+)(?::(tip|hsp)|~(.+))?$/.exec(k), p = m && x.ps.find(q => q.id === m[1]);
  if (!p) { note.push(`${x.slug}: pick ${k} is closed, merged or off this topic; skipped`); return null; }
  let text = m[2] ? lead(p[m[2]] || p.ed) : lead(p.ed || p.tip);
  if (m[3]) { const s = `${p.ed} ${p.tip} ${p.hsp || ""}`.split(/(?<=[a-z0-9)][.!?]) (?=[A-Z0-9])/).find(s => s.toLowerCase().includes(m[3].toLowerCase())); if (s) text = s; else note.push(`${x.slug}: pick ${k}: no sentence with "${m[3]}" any more`); }
  return { p, text };
}
const files = new Map(), li = (x, p) => { const f = x.fact(p), t = p.t.replace(/\s*\([^)]*\)/g, ""); return `<li>${link(p)} <span>${esc([p.n.includes(t) && p.ty === "library" ? "" : t, f].filter(Boolean).join(" · "))}</span></li>`; };
const treeOnly = p => (p.cr || []).length && p.cr.every(([n]) => /tree/i.test(n));

function byCounty(x, ps, tag) {
  const by = new Map(); ps.forEach(p => { const k = county(p); if (!by.has(k)) by.set(k, []); by.get(k).push(p); });
  const a = [...by].sort((p, q) => (p[0] === "Statewide") - (q[0] === "Statewide") || p[0].localeCompare(q[0])), id = k => tag + slugify(k), name = k => k === "Statewide" ? "Across Maine" : `${k} County`;
  const jump = ps.length > 40 ? `<ul class="chips">${a.map(([k, v]) => `<li><a href="#${id(k)}">${esc(k === "Statewide" ? "Across Maine" : k)}</a> <span>${v.length}</span></li>`).join("")}</ul>\n` : "";
  return jump + a.map(([k, v]) => `<h3 id="${id(k)}">${esc(name(k))}</h3>\n<ul class="near">${v.sort(byName).map(p => li(x, p)).join("")}</ul>`).join("\n");
}
/* library passes: who lends what. The state parks are one pass, so they are one item */
function lenders() {
  const libs = new Map(), listed = new Map(live.map(p => [p.n, p]));
  c.__L.forEach(l => { const what = l.at.length > 5 ? "Maine state parks" : list(l.at.map(short)); l.libs.forEach(b => { const k = b[0] + "|" + b[1]; if (!libs.has(k)) libs.set(k, { n: b[0], t: b[1], p: listed.get(b[2]) || listed.get(b[0]), w: [] }); libs.get(k).w.push([what, b[4]]); }); });
  const a = [...libs.values()].sort(byName);
  return { n: a.length, html: `<h2>Libraries that lend them</h2>\n<ul class="lend">${a.map(b => `<li>${b.p && SLUGS[b.p.id] ? link(b.p, b.n) : esc(b.n)}${b.n.includes(b.t) ? "" : ` <span>${esc(b.t)}</span>`}<br>${b.w.sort((p, q) => p[0].localeCompare(q[0])).map(([w]) => esc(w)).join(", ")}</li>`).join("")}</ul>` };
}

/* ---------- pages ---------- */
for (const x of topics) {
  const url = `${BASE}topics/${x.slug}/`, picks = x.picks.map(k => pick(x, k)).filter(Boolean), got = new Set(picks.map(v => v.p)), rest = x.ps.filter(p => !got.has(p));
  if (picks.length < 4) bad.push(`${x.slug}: only ${picks.length} usable picks; choose more in tools/topic-pages.json`);
  const L = x.slug === "library-passes" ? lenders() : null;
  let desc = x.desc.replace("{count}", x.ps.length).replace("{libs}", L ? L.n : "").replace("{picks}", list(picks.slice(0, 2).map(v => short(v.p.n)))); if (/[{}]/.test(desc)) bad.push(`${x.slug}: a {word} in the description isn't filled in`);
  if (desc.length > 165) desc = desc.replace(/ Start with .*$/, "");             // search results cut a longer one off
  const trees = x.slug === "pick-your-own" ? rest.filter(treeOnly) : [], main = rest.filter(p => !trees.includes(p));
  const n = new Map(); x.ps.forEach(p => n.set(p.t, (n.get(p.t) || 0) + 1));
  const towns = [...n].filter(([t, k]) => k > 1 && townPage(t)).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10);
  const body = `<p class="kind"><a href="../">Maine by topic</a></p>
<h1>${esc(x.title)}</h1>
<p class="lead">${intro(x)}</p>
<p class="tally"><b>${x.ps.length}</b> ${esc(x.tally)}. Latest check: ${month(newest(x.ps))}.</p>
<p><a class="go" href="../../">See what's open on your day</a></p>
<h2>Good places to start</h2>
<ul class="picks">
${picks.map(({ p, text }) => `<li><h3>${link(p)}</h3><p class="fx">${esc([p.t, x.fact(p)].filter(Boolean).join(" · "))}</p><p>${esc(text)}</p></li>`).join("\n")}
</ul>
<h2>${esc(x.more)}</h2>
${byCounty(x, main, "")}
${trees.length ? `<h2>Cut your own Christmas tree</h2>\n${byCounty(x, trees, "tree-")}\n` : ""}${L ? L.html + "\n" : ""}${towns.length ? `<h2>Towns with the most</h2>
<ul class="chips">${towns.map(([t, k]) => `<li><a href="../../towns/${slugify(t)}/">${esc(t)}</a> <span>${k}</span></li>`).join("")}</ul>
` : ""}<h2>Other topics</h2>
<ul class="chips">${topics.filter(o => o !== x).map(o => `<li><a href="../${o.slug}/">${esc(o.nav)}</a></li>`).join("")}</ul>`;
  const ld = { "@context": "https://schema.org", "@graph": [crumbs([["Free Afternoons", BASE], ["Maine by topic", BASE + "topics/"], [x.nav, url]]),
    { "@type": "CollectionPage", name: x.title, url, description: desc, about: { "@type": "State", name: "Maine" },
      mainEntity: { "@type": "ItemList", itemListElement: picks.map(({ p }, i) => ({ "@type": "ListItem", position: i + 1, name: p.n, url: `${BASE}places/${SLUGS[p.id]}/` })) } }] };
  files.set(path.join(OUT, x.slug, "index.html"), page({ url, up: "../../", title: x.title, desc, ld, body, updated: newest(x.ps) }));
}
{ const url = BASE + "topics/", title = "Things to do with kids in Maine, by topic";
  const desc = `Maine family places sorted by what you're after: ${list(topics.map(x => x.nav.toLowerCase()))}.`;
  const body = `<p class="kind">Maine</p>
<h1>${esc(title)}</h1>
<p class="lead">Each page has a few good places to start, then more by county. If you'd rather go by place, there's a page for <a href="../towns/">each of the bigger towns</a>.</p>
<ul class="picks">
${topics.map(x => `<li><h3><a href="${x.slug}/">${esc(x.nav)}</a></h3><p>${x.ps.length} ${esc(x.tally)}, including ${esc(list(x.picks.slice(0, 2).map(k => at.get(k.match(/^p\d+/)[0])).filter(Boolean).map(p => short(p.n))))}.</p></li>`).join("\n")}
</ul>`;
  files.set(path.join(OUT, "index.html"), page({ url, up: "../", title, desc, ld: { "@context": "https://schema.org", ...crumbs([["Free Afternoons", BASE], ["Maine by topic", url]]) }, body, updated: newest(topics.flatMap(x => x.ps)) })); }

/* ---------- checks: nothing is written when something is wrong ---------- */
for (const [f, s] of files) { const dir = path.dirname(f);
  for (const m of s.matchAll(/href="((?:\.\.\/)*(?:places|towns)\/[^"/]+\/)"/g)) if (!fs.existsSync(path.join(dir, m[1], "index.html"))) bad.push(`${path.basename(dir)}: no page at ${m[1]}`);
  for (const m of s.matchAll(/href="#([^"]+)"/g)) if (!s.includes(`id="${m[1]}"`)) bad.push(`${path.basename(dir)}: jump link #${m[1]} goes nowhere`);
  const seen = s.split("<h2>Good places to start</h2>")[1]; if (seen) { const ids = [...seen.split("<h2>Libraries that lend them</h2>")[0].matchAll(/places\/([^"/]+)\//g)].map(m => m[1]); const twice = ids.filter((v, i) => ids.indexOf(v) !== i); if (twice.length) bad.push(`${path.basename(dir)}: listed twice: ${twice.slice(0, 5).join(", ")}`); } }
for (const k of ["title", "desc", "nav"]) if (new Set(topics.map(x => x[k])).size !== topics.length) bad.push(`two topics share a ${k}`);
/* listings whose text changed since the intro that names them was last read */
{ const f = path.join(__dirname, "topic-checked.json"), was = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}, all = process.argv.includes("--reviewed"), now = {};
  for (const x of topics) { now[x.slug] = {}; for (const [, id] of x.intro.matchAll(/\[\[(p\d+)\|/g)) { const p = at.get(id); if (!p) continue;
    const h = print(p, [x.fact(p), x.slug === "homeschool-programs" ? p.hsp : ""]), old = (was[x.slug] || {})[id]; now[x.slug][id] = all || !old ? h : old;
    if (!all && old && old !== h) note.push(`${x.slug}: the listing for ${p.n} (${id}) changed since the intro was written; reread the intro, then run with --reviewed`); } }
  if (!bad.length) fs.writeFileSync(f, JSON.stringify(now).replace(/\},"/g, '},\n"') + "\n"); }
note.forEach(n => console.log("! topics: " + n));
if (bad.length) { [...new Set(bad)].forEach(b => console.log("✗ topics: " + b)); process.exit(1); }

let written = 0, removed = 0;
for (const [f, s] of files) { if (fs.existsSync(f) && fs.readFileSync(f, "utf8") === s) continue; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); written++; }
for (const d of fs.readdirSync(OUT)) { const f = path.join(OUT, d); if (fs.statSync(f).isDirectory() && !files.has(path.join(f, "index.html"))) { fs.rmSync(f, { recursive: true }); removed++; } }
console.log(`Topic pages: ${topics.map(x => `${x.slug} ${x.ps.length}`).join(", ")}; ${written} files written, ${removed} folders removed.`);
