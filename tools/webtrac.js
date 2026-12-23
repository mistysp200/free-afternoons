#!/usr/bin/env node
/* WebTrac (Vermont Systems "myvscloud") activity search: Morris County Park Commission (njmorris) and
   Somerset County Park Commission (njsomerset) publish their programs only here. No feed: the keyword search
   page is server-rendered HTML, one .result-content block per activity (h2 "Name - <em>CODE</em>"), one table row
   per session with cells labelled data-title="Description|Dates|Times|Days|Location|Ages|Cost|Availability" (Morris) or by a
   <span class="mobile-column-header"> inside each cell (Somerset).

   Since Dec 2026 both sites sit behind a Cloudflare "Verify you are human" check that scripts can't pass, so:
     1. events-scan.js (type "webtrac") tries the site; if Cloudflare answers, it says so and uses the rows last read in a browser.
     2. To refresh those rows:  node tools/webtrac.js snippet nnj [--days 60]
        prints one JavaScript snippet per WebTrac feed. Open the site in a real browser (Claude in Chrome passes the
        check on its own; the built-in browser pane shows the box), run the snippet in that tab (javascript_tool or the
        console), and save what it returns as tools/webtrac-rows/<host>.json (it is already in that shape).
   parse() below is plain string code with no DOM, so the very same function runs in Node and in the page. */
const fs = require('fs'), path = require('path');

function parse(html) {
  const ent = (s) => s.replace(/&#(\d+);/g, (_, c) => String.fromCharCode(+c)).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const txt = (s) => ent(String(s || '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
  const cf = /<title>\s*Just a moment|cf-chl|challenge-platform/i.test(html) && !/result-content/.test(html);
  const sm = html.match(/Showing results\s*(\d+)\s*-\s*(\d+)\s*of\s*(\d+)/i);
  const out = { cf, shown: sm ? +sm[2] : 0, total: sm ? +sm[3] : 0, rows: [] };
  for (const b of html.split(/<div[^>]*class=["']?result-content\b[^>]*>/i).slice(1)) {
    const h = b.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i), code = h && h[1].match(/<em[^>]*>([\s\S]*?)<\/em>/i);
    const group = h ? txt(h[1].replace(/<em[^>]*>[\s\S]*?<\/em>/i, '')).replace(/\s*-\s*$/, '') : '';
    const about = b.match(/result-header__description[^>]*>([\s\S]*?)<\/(?:div|p|span)>/i);
    for (const tr of b.match(/<tr\b[\s\S]*?<\/tr>/gi) || []) {
      const c = {}; let href = '';
      for (const m of tr.matchAll(/<td\b([^>]*)>([\s\S]*?)<\/td>/gi)) {
        // Morris labels cells data-title="Dates"; Somerset puts <span class="mobile-column-header">Dates</span> inside
        let label = (m[1].match(/data-title=["']([^"']*)["']/i) || [])[1], body = m[2];
        const mh = body.match(/<span[^>]*mobile-column-header[^>]*>([\s\S]*?)<\/span>/i);
        if (mh) { label = label || txt(mh[1]); body = body.replace(mh[0], ''); }
        if (!label) continue;
        c[label] = txt(body);
        if (label === 'Description') { const a = body.match(/href=["']([^"']*)["']/i); if (a) href = ent(a[1]); }
      }
      if (!c.Description || !c.Dates) continue;
      const fm = href.match(/FMID=(\d+)/i);
      out.rows.push({ group, code: code ? txt(code[1]) : '', about: about ? txt(about[1]).slice(0, 300) : '', n: c.Description, dates: c.Dates, times: c.Times || '', days: c.Days || '', loc: c.Location || '', ages: c.Ages || '', cost: c.Cost || '', avail: c.Availability || '', fmid: fm ? fm[1] : '' });
    }
  }
  return out;
}

const mdY = (d) => `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}/${d.getFullYear()}`;
function searchUrl(origin, kw, from, to, page) {
  return `${origin.replace(/\/$/, '')}/webtrac/web/search.html?Display=Detail&Module=AR&Keyword=${encodeURIComponent(kw)}&begindate=${encodeURIComponent(mdY(from))}&enddate=${encodeURIComponent(mdY(to))}&search=yes${page > 1 ? '&page=' + page : ''}`;
}

// One snippet per feed, to run in a browser tab on that site. The feed's skip regex is applied there, and rows come back
// compact (COLS, group as an index into groups [[name, about]]), so what it returns is small enough to pass along and is
// saved as it is: {host, read, from, to, keywords, skip, skipped, warnings, groups, cols, rows ("~"-joined COLS)}.
// (A browser tool may mask the host value as a token; the file name says which site it is.)
const COLS = ['n', 'dates', 'times', 'days', 'loc', 'ages', 'cost', 'avail', 'fmid', 'g'];
function snippet(f, days) {
  return `(async () => {
const parse = ${parse.toString()};
const mdY = ${mdY.toString()};
const searchUrl = ${searchUrl.toString()};
const from = new Date(), to = new Date(Date.now() + ${days} * 864e5), seen = new Set(), rows = [], warnings = [];
for (const kw of ${JSON.stringify(f.keywords)}) {
  for (let page = 1; page <= 10; page++) {
    const r = await fetch(searchUrl(location.origin, kw, from, to, page)); const p = parse(await r.text());
    if (p.cf || !r.ok) { warnings.push(kw + ': HTTP ' + r.status + (p.cf ? ' (Cloudflare check: tick it in this tab, then run again)' : '')); break; }
    for (const x of p.rows) { const k = x.fmid + '|' + x.n + '|' + x.dates + '|' + x.times; if (!seen.has(k)) { seen.add(k); delete x.code; rows.push(x); } }
    if (p.shown >= p.total) break; if (page === 10) warnings.push(kw + ': more than 10 pages; add narrower keywords');
  }
}
const skip = ${JSON.stringify(f.skip || '')}, keep = rows.filter(x => !skip || !new RegExp(skip, 'i').test(x.n + ' | ' + x.group + ' | ' + x.ages));
const groups = [], gi = {}; for (const x of keep) { if (!(x.group in gi)) { gi[x.group] = groups.length; groups.push([x.group, x.about]); } }
return { host: location.host, read: new Date().toISOString().slice(0, 10), from: mdY(from), to: mdY(to), keywords: ${JSON.stringify(f.keywords)}, skip, skipped: rows.length - keep.length, warnings, groups,
  cols: ${JSON.stringify(COLS)}, rows: keep.map(x => [x.n, x.dates, x.times, x.days, x.loc, x.ages, x.cost.replace(/Add To Cart For Price[/]?/i, ''), x.avail, x.fmid, gi[x.group]].map(v => String(v).replace(/~/g, '-')).join('~')) };
})()`;
}

const rowsFile = (origin) => path.join(__dirname, 'webtrac-rows', new URL(origin).host + '.json');

// Rows -> scanner events. A session with several dates starts on its first; its days and times go in the description.
function toEvents(rows, origin, tz, wall) {
  return rows.map(x => {
    const d = [...x.dates.matchAll(/(\d\d)\/(\d\d)\/(\d{4})/g)], t = [...x.times.matchAll(/(\d{1,2}):(\d\d)\s*([ap])m/gi)];
    if (!d.length) return null;
    const hm = (m) => m ? [(+m[1] % 12) + (/p/i.test(m[3]) ? 12 : 0), +m[2]] : [0, 0];
    const [h1, m1] = hm(t[0]), [h2, m2] = hm(t[1]);
    const start = wall(+d[0][3], +d[0][1], +d[0][2], h1, m1, tz), end = t[1] ? wall(+d[0][3], +d[0][1], +d[0][2], h2, m2, tz) : null;
    const multi = d[1] && d[1][0] !== d[0][0];
    return { n: x.n, start, end, allday: !t.length, loc: x.loc, url: x.fmid ? `${origin.replace(/\/$/, '')}/webtrac/web/iteminfo.html?Module=AR&FMID=${x.fmid}` : origin,
      cost: x.cost.replace(/Add To Cart For Price\/?/i, '').trim(),
      desc: [x.group, multi ? `${x.dates.replace(/\s+/g, ' ')} ${x.days}` : x.days, x.ages, x.avail, x.about].filter(Boolean).join(' | ') };
  }).filter(Boolean);
}

// For events-scan.js. Tries the live site first; Cloudflare -> rows read in a browser, with the reason said plainly.
async function read(f, tz, days, get, wall, note) {
  const origin = f.url, from = new Date(), to = new Date(Date.now() + days * 864e5);
  let live = null, why = '';
  try {
    const seen = new Set(); live = [];
    for (const kw of f.keywords) {
      for (let page = 1; page <= 10 && live; page++) {
        let html; try { html = await (await get(searchUrl(origin, kw, from, to, page), 'text/html')).text(); } catch (e) { why = e.message; live = null; break; }
        const p = parse(html); if (p.cf) { why = 'Cloudflare check'; live = null; break; }
        for (const x of p.rows) { const k = x.fmid + '|' + x.n + '|' + x.dates + '|' + x.times; if (!seen.has(k)) { seen.add(k); live.push(x); } }
        if (p.shown >= p.total) break;
      }
      if (!live) break;
    }
  } catch (e) { why = e.message; live = null; }
  if (live) return toEvents(live, origin, tz, wall);
  const file = rowsFile(origin), host = new URL(origin).host;
  if (!fs.existsSync(file)) throw new Error(`${host} answered with a Cloudflare "Verify you are human" check (${why}), and no rows have been read in a browser yet: node tools/webtrac.js snippet ${f.region || 'nnj'}`);
  const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
  f.saved = saved.read; // --check can't call anything missing from saved rows
  const age = Math.max(0, Math.floor((Date.now() - Date.parse(saved.read + 'T12:00:00')) / 864e5));
  note(`   (${host} blocks scripts with a Cloudflare "Verify you are human" check (${why}). Using ${saved.rows.length} rows (${saved.skipped || 0} skipped by the feed's skip list) read in a browser on ${saved.read}, ${age} day${age === 1 ? '' : 's'} ago, through ${saved.to}.${age > 14 ? ' STALE: refresh with node tools/webtrac.js snippet nnj' : ''}${saved.warnings && saved.warnings.length ? ' Warnings then: ' + saved.warnings.join('; ') : ''})`);
  return toEvents(saved.rows.map(r => { const x = {}; if (typeof r === 'string') r = r.split('~'); saved.cols.forEach((c, i) => { x[c] = r[i] == null ? '' : String(r[i]); }); const g = saved.groups[+x.g] || ['', '']; x.group = g[0]; x.about = g[1]; return x; }), origin, tz, wall);
}

module.exports = { parse, read, toEvents, snippet, searchUrl };

if (require.main === module) {
  const a = process.argv.slice(2);
  if (a[0] === 'snippet') {
    const region = a[1] || 'nnj', i = a.indexOf('--days'), days = i >= 0 ? +a[i + 1] : 60;
    const feeds = JSON.parse(fs.readFileSync(path.join(__dirname, 'event-feeds.json'), 'utf8'))[region].feeds.filter(f => f.type === 'webtrac');
    if (!feeds.length) { console.log('No webtrac feeds for ' + region); process.exit(1); }
    for (const f of feeds) console.log(`// ${f.at}: run in a tab open on ${f.url}, save the result as tools/webtrac-rows/${new URL(f.url).host}.json\n${snippet(f, days)}\n`);
  } else if (a[0] === 'parse') {
    const p = parse(fs.readFileSync(a[1], 'utf8')); console.log(JSON.stringify(p, null, 1));
  } else console.log('node tools/webtrac.js snippet [nnj] [--days 60]   |   node tools/webtrac.js parse saved.html');
}
