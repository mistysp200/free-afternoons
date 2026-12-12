#!/usr/bin/env node
/* Events scanner: reads each host's OWN public calendar feed and lists upcoming events
   that aren't in events.js yet. Read-only; it never edits events.js. A person (or Claude)
   turns the candidates into entries from the official event page (facts from official sources only).

   node tools/events-scan.js                  scan Maine feeds, next 90 days
   node tools/events-scan.js reddeer          scan Alberta feeds
   node tools/events-scan.js --days 45        change the window
   node tools/events-scan.js --all            also show events we already have
   node tools/events-scan.js --probe site.org [more.org]   find which feed type a site offers
   Feeds live in tools/event-feeds.json. Feed types:
     squarespace  page URL; ?format=json is added      (Squarespace event collections)
     ical         a .ics URL                           (WordPress "Events Calendar" ?ical=1, Google Calendar, and library platforms:
                    LibCal  https://NAME.libcal.com/ical_subscribe.php?src=p&cid=ID   (ID is in the library's embed/calendar links)
                    LibraryMarket  https://SITE/events/feed/ical   (Drupal; sites like NAME.librarycalendar.com or a library's own domain))
     tribe        site origin; uses /wp-json/tribe/events/v1/events  (WordPress "Events Calendar")
   Sites with no feed (Facebook-only, PDF calendars) stay on the manual list in REVIEW.md. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const val = (f, d) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : d; };

async function get(url, accept) {
  const r = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'FreeAfternoonsEventScan/1.0 (family adventure planner)', accept: accept || '*/*' }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r;
}
const strip = (s) => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&#(\d+);/g, (_, c) => String.fromCharCode(+c)).replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, '’').replace(/&#038;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

function local(ms, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}
// Turn a wall-clock time in a zone into epoch ms (for iCal floating / TZID times)
function wall(y, mo, d, h, mi, tz) {
  let guess = Date.UTC(y, mo - 1, d, h, mi);
  for (let i = 0; i < 2; i++) { const l = local(guess, tz); const [ly, lm, ld] = l.date.split('-').map(Number), [lh, lmi] = l.time.split(':').map(Number); guess += Date.UTC(y, mo - 1, d, h, mi) - Date.UTC(ly, lm - 1, ld, lh, lmi); }
  return guess;
}

async function readSquarespace(f) {
  const j = await (await get(f.url + (f.url.includes('?') ? '&' : '?') + 'format=json')).json();
  return [...(j.upcoming || []), ...(j.items || [])].map(e => ({ n: strip(e.title), start: e.startDate, end: e.endDate, url: e.fullUrl ? new URL(e.fullUrl, f.url).href : f.url, desc: strip(e.excerpt || e.body) }));
}
async function readTribe(f) {
  const u = new URL('/wp-json/tribe/events/v1/events', f.url); u.searchParams.set('per_page', '100'); u.searchParams.set('start_date', new Date().toISOString().slice(0, 10));
  const j = await (await get(u.href)).json();
  return (j.events || []).map(e => ({ n: strip(e.title), start: new Date(e.utc_start_date.replace(' ', 'T') + 'Z').getTime(), end: new Date(e.utc_end_date.replace(' ', 'T') + 'Z').getTime(), url: e.url, desc: strip(e.description), cost: e.cost }));
}
async function readIcal(f, tz) {
  const txt = (await (await get(f.url)).text()).replace(/\r?\n[ \t]/g, '');
  const out = [];
  for (const blk of txt.split('BEGIN:VEVENT').slice(1)) {
    const line = (k) => { const m = blk.match(new RegExp('^' + k + '([;:][^\\n]*)$', 'm')); return m ? m[1].replace(/\r$/, '') : ''; };
    const t = (k) => {
      const raw = line(k); if (!raw) return null;
      const v = raw.slice(raw.lastIndexOf(':') + 1), zone = (raw.match(/TZID=([^:;]+)/) || [])[1];
      const m = v.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(?:\d\d)?)?(Z?)$/); if (!m) return null;
      if (m[6]) return Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0));
      return wall(+m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0), zone && /^[A-Za-z]+\/[A-Za-z_]+$/.test(zone) ? zone : tz);
    };
    const un = (s) => s.replace(/\\n/g, ' ').replace(/\\,/g, ',').replace(/\\;/g, ';').replace(/\\\\/g, '\\');
    out.push({ n: strip(un(line('SUMMARY').replace(/^[;:]/, ''))), start: t('DTSTART'), end: t('DTEND'), url: (line('URL').match(/https?:.*$/) || [f.url])[0], desc: strip(un(line('DESCRIPTION').replace(/^[;:]/, ''))), allday: /VALUE=DATE[:;]/.test(line('DTSTART')) || !/T/.test(line('DTSTART')) });
  }
  return out.filter(e => e.start);
}

const FAMILY = /famil|kid|child|preschool|toddler|baby|babies|story ?time|storytime|lego|homeschool|youth|all ages|playdate|puppet|stem|steam|craft|camp|science|mission|junior|junior ranger|workshop for|drop-in|school vacation|winter break|santa|holiday show|storywalk|wiggle|rhyme|nature|scout|game|club/i;
const NOT_FAMILY = /adult|book club|knit|needlepoint|poetry|poets|writers|tai chi|qigong|zoom|career|closed|nursing|philosoph|yoga|sip and shop|director|donation|exhibit|reception|artist talk|PMA Films|(Past Event)|spanish conversation|songwriter|audubon|grieving|teen|tween|peer link|\bSTI\b|NAMI|bookstore|mahjong|riichi|chess|comix|stenciling|ukulele|embroidery|sashiko|seed|ASL|smartphone|computers|available anytime|cricut|d&d|dungeons|rug braiding|cards|hold-script|media club|safe voices|healthy relationships|bird club/i;
const looksFamily = (e) => !NOT_FAMILY.test(e.n) && (FAMILY.test(e.n) || FAMILY.test((e.desc || '').slice(0, 400)));
const words = (s) => new Set(String(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !['family', 'night', 'program', 'event', 'events', 'with'].includes(w)));
function known(ev, mine) {
  const w = words(ev.n);
  return mine.some(m => { const mw = words(m.n); for (const x of w) if (mw.has(x)) return true; return false; });
}

async function probe(sites) {
  const tries = (o) => [
    ['tribe', o + '/wp-json/tribe/events/v1/events?per_page=1', (t) => /"events"/.test(t)],
    ['ical', o + '/events/?ical=1', (t) => t.startsWith('BEGIN:VCALENDAR')],
    ['ical', o + '/?ical=1', (t) => t.startsWith('BEGIN:VCALENDAR')],
    ['squarespace', o + '/events?format=json', (t) => /"upcoming"|"collection"/.test(t)],
    ['squarespace', o + '/calendar?format=json', (t) => /"upcoming"|"collection"/.test(t)],
    ['squarespace', o + '/events-hidden?format=json', (t) => /"upcoming"|"collection"/.test(t)],
  ];
  for (const s of sites) {
    const o = /^https?:/.test(s) ? s.replace(/\/$/, '') : 'https://' + s.replace(/\/.*/, '');
    let hit = null;
    // Library platforms: read the home page for a LibCal host + calendar id, or a LibraryMarket site
    try {
      const res = await get(o), html = await res.text();
      const lc = html.match(/([a-z0-9-]+\.libcal\.com)[^"'\s]*?[?&;]cid=(\d+)/i) || html.match(/([a-z0-9-]+\.libcal\.com)/i);
      if (lc) {
        const cid = (html.match(new RegExp(lc[1].replace(/\./g, '\\.') + '[^"\'\\s]*?[?&;]cid=(\\d+)', 'i')) || [])[1];
        if (cid) { console.log(`✓ ${s}: ical  https://${lc[1]}/ical_subscribe.php?src=p&cid=${cid}   (LibCal)`); continue; }
        console.log(`~ ${s}: LibCal at ${lc[1]} but no calendar id found; look for cid= in its calendar links`); continue;
      }
      const lm = /href="(?:https?:\/\/[a-z0-9.-]+)?\/event\/[a-z0-9-]+-\d+/i.test(html) && (html.match(/https?:\/\/[a-z0-9-]+\.librarycalendar\.com/i) || [res.url.replace(/\/$/, '')])[0];
      if (lm) { const u = lm + '/events/feed/ical'; const t = (await (await get(u)).text()).trimStart(); if (t.startsWith('BEGIN:VCALENDAR')) { console.log(`✓ ${s}: ical  ${u}   (LibraryMarket)`); continue; } }
    } catch (e) { /* fall through to the standard checks */ }
    for (const [type, url, ok] of tries(o)) {
      try { const t = (await (await get(url)).text()).trimStart(); if (ok(t)) { hit = { type, url: type === 'tribe' ? o : type === 'squarespace' ? url.replace('?format=json', '') : url }; break; } } catch (e) { /* next */ }
    }
    console.log(hit ? `✓ ${s}: ${hit.type}  ${hit.url}` : `· ${s}: no standard feed found (try the site's events page for a "subscribe" or calendar link, else manual)`);
  }
}

(async () => {
  if (flag('--probe')) return probe(args.filter(a => !a.startsWith('--')).concat([]).filter(a => a !== 'reddeer'));
  const region = args.includes('reddeer') ? 'reddeer' : 'maine';
  const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'event-feeds.json'), 'utf8'))[region];
  const evFile = region === 'maine' ? 'events.js' : 'reddeer/events.js';
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, evFile), 'utf8'), ctx);
  const mine = ctx.window.EVENTS || [];
  const days = +val('--days', 90), now = Date.now(), until = now + days * 864e5;
  let newCount = 0, total = 0;
  for (const f of cfg.feeds) {
    let evs;
    try { evs = f.type === 'squarespace' ? await readSquarespace(f) : f.type === 'tribe' ? await readTribe(f) : await readIcal(f, cfg.tz); }
    catch (e) { console.log(`\n!! ${f.at}: could not read feed (${e.message}) ${f.url}`); continue; }
    const mineHere = mine.filter(m => m.at === f.at);
    const rows = evs.filter(e => e.start >= now - 864e5 && e.start <= until).sort((a, b) => a.start - b.start)
      .filter(e => !(f.skip && new RegExp(f.skip, 'i').test(e.n)));
    const fresh = rows.filter(e => !known(e, mineHere) && (flag('--everything') || looksFamily(e)));
    const shown = flag('--all') ? rows : fresh;
    // collapse a repeating series into one line
    const groups = new Map();
    for (const e of shown) { const k = e.n.toLowerCase(); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(e); }
    total += rows.length; newCount += groups.size;
    console.log(`\n== ${f.at}  (${rows.length} upcoming in feed, ${groups.size} family-looking not in events.js)`);
    for (const g of groups.values()) {
      const e = g[0], s = local(e.start, cfg.tz), en = e.end ? local(e.end, cfg.tz) : null;
      const dates = g.length > 1 ? `  [${g.length} dates: ${g.slice(0, 3).map(x => local(x.start, cfg.tz).date.slice(5)).join(', ')}${g.length > 3 ? ', ...' : ''}]` : '';
      console.log(`  ${s.date} ${e.allday ? 'all day' : s.time + (en && en.date === s.date ? '–' + en.time : '')}  ${e.n}${dates}${known(e, mineHere) ? '  [have it]' : ''}\n      ${e.url}${e.cost ? '  cost: ' + e.cost : ''}`);
    }
  }
  console.log(`\n${newCount} candidate event(s) not in ${evFile} across ${cfg.feeds.length} feeds (${total} upcoming in feeds). Candidates are leads only: confirm on the official page, then add with tools/add-events.js.`);
})();
