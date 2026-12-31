#!/usr/bin/env node
/* Events scanner: reads each host's OWN public calendar feed and lists upcoming events
   that aren't in events.js yet. Read-only; it never edits events.js. A person (or Claude)
   turns the candidates into entries from the official event page (facts from official sources only).

   node tools/events-scan.js                  scan Maine feeds, next 90 days
   node tools/events-scan.js reddeer          scan Alberta feeds
   node tools/events-scan.js nnj              scan North Jersey feeds
   node tools/events-scan.js nh               scan New Hampshire feeds
   node tools/events-scan.js vt               scan Vermont feeds
   A feed with "floating": true reads iCal times that end in Z as local time (for calendars that label local times as UTC).
   node tools/events-scan.js --days 45        change the window
   node tools/events-scan.js --only "mugo|lee"    scan just the calendars whose name, type or address matches
   node tools/events-scan.js --all            also show events we already have
   node tools/events-scan.js --check          after the leads, compare our listed events with their calendars and report
                                              any that vanished, moved or were cancelled (tools/event-check.js; read-only)
   node tools/events-scan.js --probe site.org [more.org]   find which feed type a site offers
   Feeds live in tools/event-feeds.json: {at, type, url, skip?, only?, note?}. skip/only are regexes (only also checks the
   event's location and the start of its description), for calendars that cover many venues or many non-family events.
   Feed types:
     squarespace  page URL; ?format=json is added      (Squarespace event collections; where robots.txt closes that
                    address, the page's own event cards are read instead)
     ical         a .ics URL                           (WordPress "Events Calendar" ?ical=1, Google Calendar, and library platforms:
                    LibCal  https://NAME.libcal.com/ical_subscribe.php?src=p&cid=ID   (ID is in the library's embed/calendar links)
                    LibraryMarket  https://SITE/events/feed/ical   (Drupal; sites like NAME.librarycalendar.com or a library's own domain))
     gcal         "id": the public calendar's id (the src= in the library's embed), read through Google's Calendar API with
                  the key in %LOCALAPPDATA%\FreeAfternoonsKeys (never in the repo); "url" is the library's own calendar page
     tribe        site origin; uses /wp-json/tribe/events/v1/events  (WordPress "Events Calendar")
     jsonld       an events page that embeds schema.org Event data (many Wix, Squarespace and ticketing pages);
                    "months": 2 also reads the next month pages of an Assabet library calendar (/calendar/2027-january/)
     rss          an RSS feed with RSS Event module dates (ev:startdate), as Carbonhouse venue sites offer at /events/rss.
                    Times read as written (they end in Z for UTC); "floating": true reads them as local. ev:type joins the description.
     addevent     a calendar page whose cards carry AddEvent "Add to Calendar" blocks (span.start/.end/.title/.location);
                    follows its /page/N/ links (Morris County Parks, which has no feed)
     bibliocommons  https://gateway.bibliocommons.com/v2/libraries/SLUG/events/search (BiblioCommons library calendars;
                    add &locations=CODE for one branch). Pair with "venues" to file branches under their listings.
     prl          https://prl.ab.ca/api/prl/eventcalendarapi/get (Parkland Regional Library, all member libraries; add
                    &audience=GUID to narrow). Each event's location is its library name, so pair with "venues".
     mugo         a library's /Events (or /programs) page on the shared Alberta design; reads one month page at a time
     webtrac      https://SITE.myvscloud.com plus "keywords" (WebTrac activity search has no feed and needs a keyword);
                    when Cloudflare blocks scripts it says so and uses rows read in a browser (tools/webtrac.js)
   "venues": {"regex": "Place name", ...} files each event under the listed place its location (or title) matches, for one
   calendar that covers several places; events matching none stay under the feed's own "at", with their location shown.
   --probe also finds Google Calendar embeds (public .ics), Tockify and any .ics/webcal link; it prints each page title to confirm the domain.
   Sites with no feed (Facebook-only, PDF calendars) stay on the manual list in REVIEW.md. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const val = (f, d) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : d; };

const cache = new Map();
async function getText(url, accept) { if (!cache.has(url)) cache.set(url, get(url, accept).then(r => r.text())); return cache.get(url); }
const { check, report, CANCEL } = require('./event-check.js');
const { refusal, recordRefusal, parseRobots, allowed, UA } = require('./read-page.js'); // a site that refused us is left alone here too
// robots.txt is followed too, as read-page.js does (Dec 22: that includes calendar.google.com)
const robots = new Map();
async function mayRead(u) {
  if (!robots.has(u.origin)) robots.set(u.origin, fetch(u.origin + '/robots.txt', { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(15000) }).then(r => r.status >= 500 ? 'User-agent: *\nDisallow: /' : r.ok ? r.text() : '').catch(() => '').then(parseRobots));
  return allowed((await robots.get(u.origin)).rules, u.pathname + u.search);
}
// One request at a time per site, 5 seconds apart (more if its robots.txt asks), as read-page.js does
const lastAsk = new Map();
async function pace(u) {
  const gap = Math.max(+(process.env.FA_PAUSE_MS || 5000), ((await robots.get(u.origin)) || {}).delay * 1000 || 0);
  const at = Math.max(Date.now(), (lastAsk.get(u.hostname) || 0) + gap); lastAsk.set(u.hostname, at);
  if (at > Date.now()) await new Promise(r => setTimeout(r, at - Date.now()));
}
async function get(url, accept) {
  const u = new URL(url), host = u.hostname, stop = refusal(host);
  if (stop) throw new Error('refused us ' + stop.date + ', left alone');
  if (!await mayRead(u)) throw new Error('robots.txt asks us not to read it');
  await pace(u);
  const r = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'FreeAfternoonsEventScan/1.0 (family adventure planner)', accept: accept || '*/*' }, signal: AbortSignal.timeout(20000) });
  if (r.status === 403 || r.status === 429) await recordRefusal(host, r.status === 403 ? '403 to scripts' : '429 too many requests');
  else if (r.headers.get('cf-mitigated') === 'challenge') { await recordRefusal(host, 'bot check (' + r.status + ')'); throw new Error('bot check'); }
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r;
}
const strip = (s) => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&#(\d+);/g, (_, c) => String.fromCharCode(+c)).replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, '’').replace(/&#038;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

// Zones whose published rules changed (Alberta went to permanent UTC-6 in Nov 2026): feeds that name them use the region's fixed zone instead.
const OLD_ZONES = new Set(['America/Edmonton']);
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

// Public Google calendars, through Google's Calendar API (calendar.google.com's robots.txt keeps scripts off its .ics files).
// The key lives in a file outside the repo (the repo is public). It is sent in a header, so it is never part of an
// address, and it is cut out of any error text. Errors here don't go on the refused list: one private calendar
// must not shut off all the others.
const KEYFILE = path.join(process.env.LOCALAPPDATA || '', 'FreeAfternoonsKeys', 'google-calendar-key.txt');
let gkey;
function googleKey() {
  if (gkey === undefined) { try { gkey = fs.readFileSync(KEYFILE, 'utf8').replace(/^\uFEFF|\0/g, '').trim(); } catch (e) { gkey = ''; } }
  if (!gkey) throw new Error('skipped: no Google Calendar key at %LOCALAPPDATA%\\FreeAfternoonsKeys\\google-calendar-key.txt');
  return gkey;
}
async function googleEvents(id, tz, from, to) {
  const key = googleKey(), out = []; let page = '';
  do {
    const u = new URL('https://www.googleapis.com/calendar/v3/calendars/' + encodeURIComponent(id) + '/events');
    for (const [k, v] of Object.entries({ singleEvents: 'true', orderBy: 'startTime', maxResults: '250', timeMin: new Date(from).toISOString(), timeMax: new Date(to).toISOString() })) u.searchParams.set(k, v);
    if (page) u.searchParams.set('pageToken', page);
    let j;
    try {
      const r = await fetch(u, { headers: { 'x-goog-api-key': key, 'user-agent': UA }, signal: AbortSignal.timeout(20000) });
      j = await r.json();
      if (!r.ok) throw new Error('Google API ' + r.status + ': ' + ((j.error && j.error.message) || 'no message'));
    } catch (e) { throw new Error(String(e.message).split(key).join('[key]')); }
    const at = (d) => { if (!d) return null; if (d.dateTime) return Date.parse(d.dateTime); const m = String(d.date).match(/^(\d{4})-(\d\d)-(\d\d)/); return m ? wall(+m[1], +m[2], +m[3], 0, 0, tz) : null; };
    for (const e of j.items || []) if (e.status !== 'cancelled' && at(e.start)) out.push({ n: strip(e.summary), start: at(e.start), end: at(e.end), allday: !e.start.dateTime, url: e.htmlLink || '', desc: strip(e.description).slice(0, 1000), loc: strip(e.location) });
    page = j.nextPageToken || '';
  } while (page);
  return out;
}
// The event cards on a Squarespace collection page (times are the site's local clock), for sites whose robots.txt
// closes the ?format=json address but leaves the page itself open (most of them)
function squarespaceCards(html, base, tz) {
  const out = [], at = (d, t) => { const m = String(d).match(/^(\d{4})-(\d\d)-(\d\d)/); if (!m) return null;
    const x = String(t || '').match(/(\d\d?):(\d\d)\s*([AP]M)?/i); let h = x ? +x[1] : 0; if (x && x[3]) h = h % 12 + (/p/i.test(x[3]) ? 12 : 0);
    return wall(+m[1], +m[2], +m[3], h, x ? +x[2] : 0, tz); };
  for (const c of html.split(/<article class="eventlist-event[ "]/).slice(1)) {
    const card = c.split('</article>')[0];
    const title = card.match(/<a href="([^"]+)" class="eventlist-title-link"[^>]*>([\s\S]*?)<\/a>/); if (!title) continue;
    const days = [...card.matchAll(/<time class="event-date" datetime="([^"]+)"/g)].map(m => m[1]);
    const clock = (k) => (card.match(new RegExp('<time class="event-time-(?:localized|12hr|24hr)-' + k + '"[^>]*>([^<]+)<')) || [])[1];
    const s = clock('start'), e = clock('end'); if (!days.length) continue;
    const place = card.match(/eventlist-meta-address[^>]*>\s*([^<]+?)\s*<a /);
    const desc = card.match(/class="eventlist-(?:description|excerpt)"[^>]*>([\s\S]*)/);
    out.push({ n: strip(title[2]), start: at(days[0], s), end: at(days[days.length - 1], e || s), allday: !s, url: new URL(title[1], base).href, desc: strip(desc ? desc[1] : '').slice(0, 1000), loc: place ? strip(place[1]) : '' });
  }
  return out.filter(e => e.start);
}
async function readSquarespace(f, tz) {
  const json = f.url + (f.url.includes('?') ? '&' : '?') + 'format=json';
  if (!await mayRead(new URL(json))) {
    const evs = squarespaceCards(await getText(f.url, 'text/html'), f.url, tz);
    if (!evs.length) throw new Error('no event cards on the page, and robots.txt closes the data address');
    return evs;
  }
  const j = JSON.parse(await getText(json));
  return [...(j.upcoming || []), ...(j.items || [])].map(e => ({ n: strip(e.title), start: e.startDate, end: e.endDate, url: e.fullUrl ? new URL(e.fullUrl, f.url).href : f.url, desc: strip(e.excerpt || e.body), loc: e.location ? strip([e.location.addressTitle, e.location.addressLine1].filter(Boolean).join(', ')) : '' }));
}
async function readTribe(f) {
  const u = new URL('/wp-json/tribe/events/v1/events', f.url); u.searchParams.set('per_page', '100'); u.searchParams.set('start_date', new Date().toISOString().slice(0, 10));
  const j = await (await get(u.href)).json();
  return (j.events || []).map(e => ({ n: strip(e.title), start: new Date(e.utc_start_date.replace(' ', 'T') + 'Z').getTime(), end: new Date(e.utc_end_date.replace(' ', 'T') + 'Z').getTime(), url: e.url, desc: strip(e.description), cost: e.cost, loc: e.venue && e.venue.venue ? strip(e.venue.venue) : '' }));
}
async function readIcal(f, tz) {
  const txt = (await getText(f.url)).replace(/\r?\n[ \t]/g, '');
  const out = [];
  for (const blk of txt.split('BEGIN:VEVENT').slice(1)) {
    const line = (k) => { const m = blk.match(new RegExp('^' + k + '([;:][^\\n]*)$', 'm')); return m ? m[1].replace(/\r$/, '') : ''; };
    const t = (k) => {
      const raw = line(k); if (!raw) return null;
      const v = raw.slice(raw.lastIndexOf(':') + 1), zone = (raw.match(/TZID=([^:;]+)/) || [])[1];
      const m = v.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(?:\d\d)?)?(Z?)$/); if (!m) return null;
      if (m[6] && !f.floating) return Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0));
      return wall(+m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0), zone && /^[A-Za-z]+\/[A-Za-z_]+$/.test(zone) && !OLD_ZONES.has(zone) ? zone : tz);
    };
    const un = (s) => s.replace(/\\n/g, ' ').replace(/\\,/g, ',').replace(/\\;/g, ';').replace(/\\\\/g, '\\');
    out.push({ n: strip(un(line('SUMMARY').replace(/^[;:]/, ''))), start: t('DTSTART'), end: t('DTEND'), url: (line('URL').match(/https?:.*$/) || [f.url])[0], desc: strip(un(line('DESCRIPTION').replace(/^[;:]/, ''))), loc: strip(un(line('LOCATION').replace(/^[;:]/, ''))), allday: /VALUE=DATE[:;]/.test(line('DTSTART')) || !/T/.test(line('DTSTART')), cancelled: /CANCELLED/.test(line('STATUS')), series: !!line('RRULE') });
  }
  return out.filter(e => e.start);
}

const FAMILY = /famil|kid|child|preschool|toddler|baby|babies|story ?time|storytime|lego|homeschool|youth|all ages|playdate|puppet|stem|steam|craft|camp|science|mission|junior|junior ranger|workshop for|drop-in|school vacation|winter break|santa|holiday show|storywalk|wiggle|rhyme|nature|scout|game|club/i;
const NOT_FAMILY = /adult|book club|knit|needlepoint|poetry|poets|writers|tai chi|qigong|zoom|career|closed|nursing|philosoph|yoga|sip and shop|director|donation|exhibit|reception|artist talk|PMA Films|(Past Event)|spanish conversation|songwriter|grieving|teen|tween|peer link|\bSTI\b|NAMI|bookstore|mahjong|riichi|chess|comix|stenciling|ukulele|embroidery|sashiko|seed|ASL|smartphone|computers|available anytime|cricut|d&d|dungeons|rug braiding|cards|hold-script|media club|safe voices|healthy relationships|bird club/i;
const looksFamily = (e) => !NOT_FAMILY.test(e.n) && (FAMILY.test(e.n) || FAMILY.test((e.desc || '').slice(0, 400)));
const words = (s) => new Set(String(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !['family', 'night', 'program', 'event', 'events', 'with'].includes(w)));
// "Already have it" = same event page (link in src/web), or most of the title's words match one of ours.
// (One shared word was too loose: "Family STEM Night" matched "Homeschool STEM Camp" and was hidden.)
const bare = (u) => String(u || '').toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/[?#].*$/, '').replace(/\/$/, '');
function known(ev, mine) {
  const u = bare(ev.url), w = [...words(ev.n)];
  return mine.some(m => {
    if (u && [m.web, ...(m.src || [])].some(x => x && bare(x) === u)) return true;
    const mw = words(m.n); if (!w.length || !mw.size) return false;
    const hit = w.filter(x => mw.has(x)).length;
    return hit >= Math.max(1, Math.ceil(0.6 * Math.max(w.length, mw.size)));
  });
}

// Pull events out of a page's JSON-LD (schema.org Event): many CMSes (Squarespace, Wix, WordPress plugins, ticketing) embed it.
// schema.org dates: a full timestamp reads as is; a date alone (Assabet library calendars) is that local day,
// at its doorTime when one is given, and ends after its duration (PT10800S) when there's no end time
function ldTime(d, door, tz) { if (/T/.test(d)) return Date.parse(d); const m = String(d).match(/^(\d{4})-(\d\d)-(\d\d)/); if (!m) return NaN;
  const t = String(door || '').match(/^(\d\d?):(\d\d)/); return wall(+m[1], +m[2], +m[3], t ? +t[1] : 0, t ? +t[2] : 0, tz); }
function jsonldEvents(html, base, tz) {
  tz = tz || 'America/New_York';
  const out = [];
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    let j; // some library pages leave raw line breaks inside the text, which JSON doesn't allow (they cost 22 of 126 events at one library)
    try { j = JSON.parse(m[1].replace(/[\u0000-\u001f]+/g, ' ').trim()); } catch (e) { continue; }
    const walk = (x) => { if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach(walk);
      const t = [].concat(x['@type'] || []); if (t.some(y => /Event$/.test(y)) && x.startDate) { const st = ldTime(x.startDate, x.doorTime, tz), dur = String(x.duration || '').match(/^PT(\d+)S$/);
        const en = /T/.test(x.endDate || '') ? Date.parse(x.endDate) : x.doorTime && dur ? st + dur[1] * 1000 : x.endDate ? ldTime(x.endDate, null, tz) : null;
        out.push({ n: strip(x.name), start: st, end: en, url: x.url ? new URL(x.url, base).href : base, desc: strip(x.description), loc: strip([].concat(x.location || []).map(l => typeof l === 'string' ? l : [l.name, l.address && (l.address.streetAddress || l.address.addressLocality || (typeof l.address === 'string' ? l.address : ''))].filter(Boolean).join(', ')).join('; ')), allday: !/T/.test(x.startDate) && !x.doorTime, cancelled: /Cancelled|Postponed|Rescheduled/.test(String(x.eventStatus || '')) }); }
      for (const k of ['@graph', 'itemListElement', 'item', 'subEvent']) walk(x[k]); };
    walk(j);
  }
  return out.filter(e => e.start && !isNaN(e.start));
}
// AddEvent widget blocks: <div class="addeventatc"> <span class="start">Wednesday, December 30, 2026 10:00 am</span> ... </div>
function addeventEvents(html, base, tz) {
  const out = [], ent = (x) => strip(x).replace(/&#8217;/g, '’').trim();
  const when = (t) => { const m = String(t).match(/(\w+) (\d{1,2}), (\d{4})(?: (\d{1,2}):(\d\d) ?([ap]m))?/i); if (!m) return NaN;
    const mo = 'janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(m[1].slice(0, 3).toLowerCase()) / 3 + 1; let h = m[4] ? +m[4] % 12 : 0; if (m[6] && /p/i.test(m[6])) h += 12;
    return wall(+m[3], mo, +m[2], h, m[5] ? +m[5] : 0, tz); };
  // each card: the event link, then one or more AddEvent blocks (one per date)
  const cards = html.split(/<div class="event_lst_row|<article\b/).slice(1);
  for (const c of (cards.length ? cards : [html])) {
    const link = (c.match(/href="([^"]+\/events?\/[^"]+)"/) || [])[1];
    for (const b of c.matchAll(/class="addeventatc[^"]*"[^>]*>([\s\S]*?)<\/div>/g)) {
      const sp = (k) => ((b[1].match(new RegExp('<span class="' + k + '">([\\s\\S]*?)</span>')) || [])[1] || '');
      const st = when(sp('start')), en = when(sp('end'));
      if (st) out.push({ n: ent(sp('title')), start: st, end: en || null, url: link ? new URL(link, base).href : base, desc: ent(sp('description')), loc: ent(sp('location')), allday: !/\d:\d\d/.test(sp('start')) });
    }
  }
  return out;
}
async function readAddevent(f, tz) {
  const first = await getText(f.url, 'text/html'), pages = [f.url];
  const max = Math.max(1, ...[...first.matchAll(/\/page\/(\d+)\//g)].map(m => +m[1]));
  for (let p = 2; p <= Math.min(max, 12); p++) pages.push(f.url.replace(/\/?$/, '/') + 'page/' + p + '/');
  const seen = new Set(), out = [];
  for (const u of pages) { let h; try { h = await getText(u, 'text/html'); } catch (e) { f.partial = 'a later page did not load'; break; }
    for (const e of addeventEvents(h, u, tz)) { const k = e.n + '|' + e.start + '|' + e.loc; if (!seen.has(k)) { seen.add(k); out.push(e); } } }
  return out;
}
// BiblioCommons libraries (Red Deer, Edmonton, Calgary): the public gateway JSON. url = .../v2/libraries/SLUG/events/search
// (extra filters like &locations=EPLMNA may be added). Reads the next "days" in one window, paging as needed.
async function readBiblio(f, days) {
  const out = [], s = new Date().toISOString().slice(0, 10), e = new Date(Date.now() + days * 864e5).toISOString().slice(0, 10);
  for (let page = 1, pages = 1; page <= pages && page <= 20; page++) {
    const u = new URL(f.url); u.searchParams.set('startDate', s); u.searchParams.set('endDate', e); u.searchParams.set('limit', '50'); u.searchParams.set('page', String(page));
    const j = await (await get(u.href, 'application/json')).json(), en = j.entities || {};
    const pg = (j.events && j.events.pagination) || {}; pages = Math.ceil((pg.count || 0) / 50) || 1; // the gateway returns at most 50 a page, whatever limit says
    const lib = (u.pathname.match(/libraries\/([^/]+)/) || [])[1];
    for (const ev of Object.values(en.events || {})) { const d = ev.definition || {}; 
      const aud = (d.audienceIds || []).map(a => (en.eventAudiences[a] || {}).name).filter(Boolean).join(', ');
      const loc = d.branchLocationId ? ((en.locations || {})[d.branchLocationId] || {}).name || d.branchLocationId : '';
      out.push({ n: strip(d.title), start: wallIso(d.start, f.tz), end: d.end ? wallIso(d.end, f.tz) : null, url: `https://${lib}.bibliocommons.com/v2/events/${ev.id}`, desc: (aud ? 'For: ' + aud + '. ' : '') + strip(d.description), loc, cancelled: !!d.isCancelled }); }
  }
  return out;
}
// "2026-12-17T17:30" in the region's zone -> epoch ms
const wallIso = (t, tz) => { const m = String(t).match(/(\d+)-(\d+)-(\d+)(?:T(\d+):(\d+))?/); return m ? wall(+m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0), tz) : NaN; };
// Parkland Regional Library System (all its member libraries): its own calendar JSON, one calendar month per call.
async function readPrl(f, days) {
  const out = [], seen = new Set(), d0 = new Date(), months = Math.ceil(days / 30) + 1;
  for (let i = 0; i < months; i++) {
    const d = new Date(d0.getFullYear(), d0.getMonth() + i, i ? 1 : d0.getDate()), u = new URL(f.url);
    u.searchParams.set('startDate', `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}/${d.getFullYear()}`); u.searchParams.set('view', 'month'); // "list" gives only the first date of a repeating event
    const j = await (await get(u.href, 'application/json')).json();
    for (const ev of j.eventList || []) for (const x of ev.eventDateList || []) {
      const k = ev.eventGuid + x.eventDateStart; if (seen.has(k)) continue; seen.add(k);
      // The feed's clock time is right, but its offset (-7:00) predates Alberta's permanent UTC-6, so read the clock time in the region's zone and ignore the offset.
      const ms = (t) => { const m = String(t || '').match(/(\d+)-(\d+)-(\d+) (\d+):(\d+)/); return m ? wall(+m[1], +m[2], +m[3], +m[4], +m[5], f.tz) : NaN; };
      out.push({ n: strip(ev.eventTitle), start: ms(x.eventDateStart), end: ms(x.eventDateEnd), allday: !!ev.isAllDayEvent, url: new URL(ev.eventUrl || '/events', 'https://prl.ab.ca').href, desc: 'For: ' + (ev.eventAudienceList || 'not stated') + '. ' + strip(ev.eventDescription), loc: ev.libraryList || '' });
    }
  }
  return out;
}
// Alberta library sites on one shared design (Marigold, Yellowhead, Chinook Arch and others): the /Events page, one month per
// ?month=&year= page. List pages give each date ("Date:"/"Time:"); card pages give a series' first and last day ("Start:"/"End:"),
// so a series shows once with its range and the page says which days it meets.
function mugoEvents(html, base, tz) {
  const out = [], text = (s) => strip(s).replace(/&#0?39;|&#x27;/g, "'").replace(/&quot;/g, '"'), parts = html.split('class="mugo-calendar-event-details"');
  const day = (s) => { const m = String(s).match(/(January|February|March|April|May|June|July|August|September|October|November|December) (\d\d?), (\d{4})/); return m ? [+m[3], ['January','February','March','April','May','June','July','August','September','October','November','December'].indexOf(m[1]) + 1, +m[2]] : null; };
  const clock = (s) => { const m = String(s).match(/(\d\d?):(\d\d)\s*([ap])\.?m/i); return m ? [+m[1] % 12 + (/p/i.test(m[3]) ? 12 : 0), +m[2]] : null; };
  const last = (s, re) => [...s.matchAll(re)].pop();
  for (let i = 1; i < parts.length; i++) {
    const before = parts[i - 1].slice(-4000), body = parts[i].split(/<div class="col-12 mb-3|class="btn-share"|class="btn-link"/)[0];
    const h = last(before, /class="h4[^"]*"[^>]*>([\s\S]*?)<\/div>/g); if (!h) continue;
    const link = last(before, /<a[^>]+href="(\/(?:events|programs)\/[^"]+)"/gi), cat = last(before, /item-cat[^"]*"[^>]*>([\s\S]*?)<\/div>/g);
    const when = text(body.split(/<\/div>/)[0].replace(/^[^>]*>/, ''));
    const a = when.match(/(?:Date|Start):\s*(.*?)(?:Time:|End:|$)/), z = when.match(/End:\s*(.*)$/), t = when.match(/Time:\s*(.*)$/);
    const d = a && day(a[1]); if (!d) continue;
    const d2 = z && day(z[1]), t1 = clock(t ? t[1] : a[1]), t2 = t ? clock(t[1].split(/\s-\s/)[1]) : z && clock(z[1]);
    const at = (x, c) => wall(x[0], x[1], x[2], c ? c[0] : 0, c ? c[1] : 0, tz);
    const series = d2 && at(d2) - at(d) > 864e5, start = at(d, t1);
    const loc = body.match(/Location:\s*<\/?strong>\s*(?:<strong>)?([^<]+)/), cost = body.match(/Cost:\s*<\/?strong>\s*(?:<strong>)?([^<]+)/), desc = body.match(/<p class="(?:mb-0 text-body|my-2)">([\s\S]*?)<\/p>/);
    out.push({ n: text(h[1]), start, end: series ? null : (d2 || t2) ? at(d2 || d, t2) : null, allday: !t1, url: link ? new URL(link[1], base).href : base,
      desc: (series ? 'Series ' + a[1].split(' - ')[0].trim() + ' to ' + z[1].split(' - ')[0].trim() + '; the page gives the days. ' : '') + (cat ? 'For: ' + text(cat[1]) + '. ' : '') + text(desc ? desc[1] : ''),
      loc: loc ? text(loc[1]) : '', cost: cost ? text(cost[1]) : '', series });
  }
  return out;
}
async function readMugo(f, days) {
  const out = [], seen = new Set(), d0 = new Date(), months = Math.ceil(days / 30) + 1;
  for (let i = 0; i < months; i++) {
    const d = new Date(d0.getFullYear(), d0.getMonth() + i, 1), u = f.url + (i ? `?month=${String(d.getMonth() + 1).padStart(2, '0')}&year=${d.getFullYear()}` : '');
    for (const e of mugoEvents(await getText(u, 'text/html'), f.url, f.tz)) {
      if (e.series && e.start < Date.now()) e.start = Date.now(); // still running: list it, the range is in the description
      const k = e.n + '|' + (e.series ? e.url : e.start); if (!seen.has(k)) { seen.add(k); out.push(e); }
    }
  }
  return out;
}
// "months": N also reads the next N month pages (Assabet library sites: /calendar/2027-january/), since their upcoming page covers about a week
async function readJsonld(f, tz) {
  const urls = [f.url];
  if (f.months) { const base = f.url.replace(/upcoming-events\/?$/, ''), d = new Date();
    for (let i = 0; i <= f.months; i++) { const m = new Date(d.getFullYear(), d.getMonth() + i, 1); urls.push(base + m.getFullYear() + '-' + m.toLocaleString('en-US', { month: 'long' }).toLowerCase() + '/'); } }
  const seen = new Set(), out = [];
  for (const u of urls) { let h; try { h = await getText(u, 'text/html'); } catch (e) { if (u === f.url) throw e; if (!/HTTP 404/.test(e.message)) f.partial = 'a month page did not load'; continue; }
    for (const e of jsonldEvents(h, u, tz)) { const k = e.n + '|' + e.start; if (!seen.has(k)) { seen.add(k); out.push(e); } } }
  return out;
}
// RSS with the RSS Event module (xmlns:ev): each <item> carries ev:startdate / ev:enddate. Items without dates are skipped.
const xml = (s) => String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (_, c) => String.fromCharCode(+c)).replace(/&amp;/g, '&');
function rssEvents(txt, f, tz) {
  const out = [];
  for (const m of txt.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    const tag = (k) => { const x = m[1].match(new RegExp('<' + k + '\\b[^>]*>([\\s\\S]*?)<\\/' + k + '>', 'i')); return x ? xml(x[1]).trim() : ''; };
    const when = (v) => { if (!v) return null; if (f && f.floating) { const d = v.match(/^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d))?/); return d ? wall(+d[1], +d[2], +d[3], +(d[4] || 0), +(d[5] || 0), tz) : null; } const t = Date.parse(v); return isNaN(t) ? null : t; };
    const start = when(tag('ev:startdate')); if (!start) continue;
    out.push({ n: strip(tag('title')), start, end: when(tag('ev:enddate')), url: tag('link') || (f && f.url), desc: strip([tag('ev:type'), tag('description')].filter(Boolean).join(' | ')), loc: strip(tag('ev:location')) });
  }
  return out;
}
async function readRss(f, tz) { return rssEvents(await getText(f.url, 'application/rss+xml, application/xml, text/xml'), f, tz); }

// Probe: which feed a site offers. Reads the home page and its likely events pages, looking for library platforms,
// Google Calendar embeds, .ics / webcal links, Tockify, Squarespace, WordPress "Events Calendar" and JSON-LD events.
// Prints the page title so a wrong or spam domain is obvious. Runs 8 sites at a time.
const icsCount = (t) => (t.match(/BEGIN:VEVENT/g) || []).length;
async function probeOne(s) {
  const o = /^https?:/.test(s) ? s.replace(/\/$/, '') : 'https://' + s.replace(/\/$/, '');
  const origin = new URL(o).origin;
  let home = '', title = '?';
  try { const r = await get(o, 'text/html'); home = await r.text(); title = strip((home.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').slice(0, 60); } catch (e) { return `· ${s}: site did not load (${e.message})`; }
  const tryIcs = async (u) => { try { const t = (await (await get(u)).text()).trimStart(); return t.startsWith('BEGIN:VCALENDAR') ? icsCount(t) : -1; } catch (e) { return -1; } };
  // likely events pages
  const pages = new Set([o]);
  for (const m of home.matchAll(/href="([^"#]+)"/gi)) { try { const u = new URL(m[1].replace(/&amp;/g, '&'), o); if (u.origin === origin && /event|calendar|whats-on|what-s-on|programs?\b|happening/i.test(u.pathname) && pages.size < 6) pages.add(u.href.replace(/\/$/, '')); } catch (e) {} }
  for (const p of ['/events', '/calendar']) pages.add(origin + p);
  const htmls = [[o, home]];
  for (const p of [...pages].slice(1)) { try { htmls.push([p, await (await get(p, 'text/html')).text()]); } catch (e) {} }
  const all = htmls.map(x => x[1]).join('\n');
  // CivicPlus town sites: a page of named iCal feeds (City Calendar, Parks & Recreation, Library ...)
  if (/civicplus|CivicEngage/i.test(home)) { try { const h = await (await get(origin + '/iCalendar.aspx', 'text/html')).text(); const cals = [...h.matchAll(/href="([^"]*iCalendar\.aspx\?catID=(\d+)&(?:amp;)?feed=calendar)"[^>]*>([^<]+)/gi)].map(m => `${strip(m[3])} = ${origin}/common/modules/iCalendar/iCalendar.aspx?catID=${m[2]}&feed=calendar`); if (cals.length) return `✓ ${s}: ical (CivicPlus; pick the family ones)  [${title}]\n      ` + cals.join('\n      '); } catch (e) {} }
  // LibCal
  const lc = all.match(/([a-z0-9-]+\.libcal\.com)[^"'\s]*?[?&;]cid=(\d+)/i);
  if (lc) return `✓ ${s}: ical  https://${lc[1]}/ical_subscribe.php?src=p&cid=${lc[2]}   (LibCal)  [${title}]`;
  // Google Calendar embed
  const gc = all.match(/calendar\.google\.com\/calendar\/(?:u\/\d\/)?embed\?[^"']*?src=([^&"']+)/i);
  if (gc) { const id = decodeURIComponent(gc[1].replace(/&amp;/g, '')); try { const n = (await googleEvents(id, 'UTC', Date.now(), Date.now() + 90 * 864e5)).length; return `✓ ${s}: gcal  "id": "${id}"   (Google Calendar, ${n} events in 90 days)  [${title}]`; } catch (e) {} }
  // Tockify
  const tk = all.match(/tockify\.com\/(?:embed\/|api\/feeds\/ics\/)?([a-z0-9_-]+)/i) || all.match(/data-tockify-calendar="([^"]+)"/i);
  if (tk) { const u = `https://tockify.com/api/feeds/ics/${tk[1]}`; const n = await tryIcs(u); if (n >= 0) return `✓ ${s}: ical  ${u}   (Tockify, ${n} events)  [${title}]`; }
  // Squarespace events collection on any of the pages (before loose .ics links: each Squarespace event has a one-event ?format=ical)
  const sqs = new Set(pages); for (const m of all.matchAll(/href="(\/[a-z0-9-]+)\/[a-z0-9-]+"/gi)) if (/event|calendar|program/i.test(m[1])) sqs.add(origin + m[1]);
  if (/squarespace/i.test(home)) for (const p of sqs) { try { const j = JSON.parse(await (await get(p + '?format=json')).text()); if (j.upcoming || j.past) return `✓ ${s}: squarespace  ${p}   (${(j.upcoming || []).length} upcoming)  [${title}]`; } catch (e) {} }
  // Any .ics / webcal / ical link on the pages
  for (const m of all.matchAll(/(?:href|data-[a-z-]+)="((?:webcal:|https?:)?[^"]*?(?:\.ics\b|ical=1|[?&]ical\b|\/ical\/|feed\/ical|outlook-ical=1|format=ical)[^"]*)"/gi)) {
    let u; try { u = new URL(m[1].replace(/&amp;/g, '&').replace(/^webcal:/, 'https:'), o).href; } catch (e) { continue; }
    const n = await tryIcs(u); if (n > 0) return `✓ ${s}: ical  ${u}   (${n} events)  [${title}]`;
  }
  // LibraryMarket (Drupal)
  if (/href="(?:https?:\/\/[a-z0-9.-]+)?\/event\/[a-z0-9-]+-\d+/i.test(all)) { const base = (all.match(/https?:\/\/[a-z0-9-]+\.librarycalendar\.com/i) || [origin])[0]; const n = await tryIcs(base + '/events/feed/ical'); if (n > 0) return `✓ ${s}: ical  ${base}/events/feed/ical   (LibraryMarket, ${n} events)  [${title}]`; }
  // WordPress "Events Calendar"
  try { const t = await (await get(origin + '/wp-json/tribe/events/v1/events?per_page=50')).text(); if (/"events"/.test(t)) { const n = (JSON.parse(t).events || []).length; return `✓ ${s}: tribe  ${origin}   (${n} upcoming)  [${title}]`; } } catch (e) {}
  for (const u of [origin + '/events/?ical=1', origin + '/?ical=1']) { const n = await tryIcs(u); if (n > 0) return `✓ ${s}: ical  ${u}   (${n} events)  [${title}]`; }
  // RSS with event dates (Carbonhouse venue sites: /events/rss), from <link rel="alternate"> or the usual path
  const rss = new Set([origin + '/events/rss']); for (const m of all.matchAll(/<link[^>]+type="application\/rss\+xml"[^>]*>/gi)) { const h = (m[0].match(/href="([^"]+)"/) || [])[1]; if (h) try { rss.add(new URL(h.replace(/&amp;/g, '&'), o).href); } catch (e) {} }
  for (const u of rss) { try { const t = await (await get(u)).text(); const n = rssEvents(t, null, 'UTC').filter(e => e.start > Date.now() - 864e5).length; if (n > 0) return `✓ ${s}: rss  ${u}   (${n} upcoming)  [${title}]`; } catch (e) {} }
  // JSON-LD events
  for (const [p, h] of htmls) { const ev = jsonldEvents(h, p).filter(e => e.start > Date.now() - 864e5); if (ev.length >= 2) return `✓ ${s}: jsonld  ${p}   (${ev.length} upcoming in page data)  [${title}]`; }
  const hint = /myrec\.com|recdesk|activenet|civicrec|amilia|eventbrite|facebook\.com\/events|wix\.com|ticketleap|ludus|showclix|etix|ticketmaster|blackbaud|tessitura|givecloud|civicplus|CivicEngage/i.exec(all);
  return `· ${s}: no feed found${hint ? ' (page uses ' + hint[0] + ')' : ''}  [${title}]`;
}
async function probe(sites) {
  const q = [...sites], out = new Map();
  await Promise.all(Array.from({ length: 8 }, async () => { while (q.length) { const s = q.shift(); out.set(s, await probeOne(s).catch(e => `· ${s}: error ${e.message}`)); console.log(out.get(s)); } }));
}

(async () => {
  if (flag('--probe')) { const list = val('--file') ? fs.readFileSync(val('--file'), 'utf8').split(/\r?\n/).map(x => x.replace(/#.*/, '').trim()).filter(Boolean) : args.filter(a => !a.startsWith('--') && a !== 'reddeer' && a !== 'nnj' && a !== 'nh' && a !== 'vt'); return probe(list); }
  const region = args.includes('reddeer') ? 'reddeer' : args.includes('nnj') ? 'nnj' : args.includes('nh') ? 'nh' : args.includes('vt') ? 'vt' : 'maine';
  const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'event-feeds.json'), 'utf8'))[region];
  const evFile = region === 'maine' ? 'events.js' : region + '/events.js';
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, evFile), 'utf8'), ctx);
  const mine = ctx.window.EVENTS || [];
  const pctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, region === 'maine' ? 'places.js' : region + '/places.js'), 'utf8') + ';window.P=PLACES', pctx);
  const placeNames = new Set(pctx.window.P.filter(p => !p.gone && !p.same).map(p => p.n));
  const days = +val('--days', 90), now = Date.now(), until = now + days * 864e5;
  let newCount = 0, total = 0;
  const seenFeeds = []; // what each calendar said, for --check
  const dumpFile = path.join(root, '_scan', 'calendars-' + region + '.json');
  const only = val('--only', '') && new RegExp(val('--only', ''), 'i'); // just the calendars whose name or address matches
  const feeds = flag('--from-dump') ? [] : cfg.feeds.filter(f => !only || only.test(f.at + ' ' + f.type + ' ' + (f.id || '') + ' ' + (f.url || ''))); // --from-dump re-runs --check on what the last scan read, asking no site anything
  for (const f of feeds) {
    let evs;
    try { evs = f.type === 'gcal' ? await googleEvents(f.id, cfg.tz, now - 864e5, until) : f.type === 'squarespace' ? await readSquarespace(f, cfg.tz) : f.type === 'tribe' ? await readTribe(f) : f.type === 'jsonld' ? await readJsonld(f, cfg.tz) : f.type === 'rss' ? await readRss(f, cfg.tz) : f.type === 'addevent' ? await readAddevent(f, cfg.tz) : f.type === 'bibliocommons' ? await readBiblio({ ...f, tz: cfg.tz }, days) : f.type === 'prl' ? await readPrl({ ...f, tz: cfg.tz }, days) : f.type === 'mugo' ? await readMugo({ ...f, tz: cfg.tz }, days) : f.type === 'webtrac' ? await require('./webtrac').read(f, cfg.tz, days, get, wall, (m) => console.log('\n' + m)) : await readIcal(f, cfg.tz); }
    catch (e) { console.log(`\n!! ${f.at}: could not read feed (${e.message}) ${f.url || f.id}`); seenFeeds.push({ f, items: null, error: e.message }); continue; }
    seenFeeds.push({ f, items: evs, error: f.partial || (f.saved ? 'only rows read in a browser on ' + f.saved : '') });
    // one calendar, several listed places: file each event under the place its location (or title) names
    const parts = [];
    if (f.venues) { const left = [];
      const vs = Object.entries(f.venues).map(([re, at]) => [new RegExp(re, 'i'), at]);
      for (const e of evs) { const v = vs.find(([re]) => re.test(e.loc || '')) || vs.find(([re]) => re.test(e.n)); if (v) { e.at = v[1]; } else left.push(e); }
      for (const at of [...new Set(vs.map(v => v[1]))]) parts.push([at, evs.filter(e => e.at === at)]);
      if (left.length) parts.push([f.at + ' (other venues: check the location)', left]);
    } else parts.push([f.at, evs]);
    for (const [at, evs] of parts) {
    const mineHere = mine.filter(m => m.at === at);
    const rows = evs.filter(e => e.start >= now - 864e5 && e.start <= until && !e.cancelled && !CANCEL.test(e.n)).sort((a, b) => a.start - b.start)
      .filter(e => !(f.skip && new RegExp(f.skip, 'i').test(e.n)))
      .filter(e => !f.only || new RegExp(f.only, 'i').test(e.n + ' | ' + (e.loc || '') + ' | ' + (e.desc || '').slice(0, 300)));
    // Small calendars (nature centers, museums) show everything but obvious adult items: their titles rarely say "family"
    // ("Winter Solstice Lantern Walk" was hidden). The keyword filter is for big library and college calendars.
    const small = rows.length <= 40;
    const fresh = rows.filter(e => !known(e, mineHere) && (flag('--everything') || looksFamily(e) || (small && !NOT_FAMILY.test(e.n))));
    const shown = flag('--all') ? rows : fresh;
    // collapse a repeating series into one line
    const groups = new Map();
    for (const e of shown) { const k = e.n.toLowerCase(); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(e); }
    total += rows.length; newCount += groups.size;
    if (f.venues && !rows.length) continue; // a venue of a shared calendar with nothing coming up
    const isPlace = placeNames.has(at) || / \(other venues/.test(at);
    console.log(`\n== ${at}${isPlace ? '' : '  [not a listed place yet: add it before its events]'}  (${rows.length} upcoming in feed, ${groups.size} family-looking not in events.js)`);
    for (const g of groups.values()) {
      const e = g[0], s = local(e.start, cfg.tz), en = e.end ? local(e.end, cfg.tz) : null;
      const dates = g.length > 1 ? `  [${g.length} dates: ${g.slice(0, 3).map(x => local(x.start, cfg.tz).date.slice(5)).join(', ')}${g.length > 3 ? ', ...' : ''}]` : '';
      console.log(`  ${s.date} ${e.allday ? 'all day' : s.time + (en && en.date === s.date ? '–' + en.time : '')}  ${e.n}${dates}${known(e, mineHere) ? '  [have it]' : ''}\n      ${e.url}${e.cost ? '  cost: ' + e.cost : ''}${f.venues && !e.at && e.loc ? '  at: ' + e.loc : ''}`);
    }
    }
  }
  console.log(`\n${newCount} candidate event(s) not in ${evFile} across ${cfg.feeds.length} feeds (${total} upcoming in feeds). Candidates are leads only: confirm on the official page, then add with tools/add-events.js.`);
  if (flag('--from-dump')) seenFeeds.push(...JSON.parse(fs.readFileSync(dumpFile, 'utf8')));
  else { const to = only ? dumpFile.replace('.json', '-only.json') : dumpFile; fs.mkdirSync(path.dirname(dumpFile), { recursive: true }); fs.writeFileSync(to, JSON.stringify(seenFeeds)); }
  if (flag('--check') || flag('--from-dump')) {
    const key = { maine: 'me', nnj: 'nj', nh: 'nh', reddeer: 'ab', vt: 'vt' }[region];
    const okFile = path.join(__dirname, 'event-check-ok.json');
    const ok = fs.existsSync(okFile) ? JSON.parse(fs.readFileSync(okFile, 'utf8')).filter(o => o.region === region) : [];
    const r = check({ events: mine, feeds: seenFeeds, local: (ms) => local(ms, cfg.tz), today: local(now + 864e5, cfg.tz).date, until: local(until, cfg.tz).date, isHoliday: holidays(key), ok });
    console.log('\n' + report(r, region));
  }
})();
// The region's public holidays, from index.html (as tools/holiday-tests.js reads them)
function holidays(key) {
  const s = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), a = s.indexOf('const HOLN='), b = s.indexOf('const holDay=');
  if (a < 0 || b < a) return null;
  const holOn = new Function('REGION', `const pad=n=>String(n).padStart(2,"0"),ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()),addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};${s.slice(a, b)};return holOn`)(key);
  return (day) => !!holOn(new Date(+day.slice(0, 4), +day.slice(5, 7) - 1, +day.slice(8)), key);
}
