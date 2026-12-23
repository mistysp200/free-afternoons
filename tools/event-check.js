/* Do our listed events still match the calendar each one came from? Used by tools/events-scan.js --check.
   Pure: it takes our events and what the feeds said, and returns what to look at. It never changes anything; a person
   reads the event's own page before a listing is edited or removed. Tests: node tools/event-check-tests.js

   An event "came from" a feed when the feed is for its place (or one of the feed's venues) and either the event's link
   is one of the feed's, or a feed item has its name, or its link looks like that calendar's event pages.
   Each listed date in the window is then: ok, vanished, moved (another date or time), cancelled, or unsure ("couldn't
   check": the calendar failed, was empty, stops before that date, or is a repeating series the reader can't expand).
   Flags that were read on the official page and found fine go in tools/event-check-ok.json:
     [{"region":"maine","n":"Name","at":"Place","date":"2027-01-05" or "*","why":"…"}] */
'use strict';

const DOWS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const ymd = (d) => d.toISOString().slice(0, 10);
const inRange = (spec, mon) => { const [a, b] = spec.split('-').map(Number); return a <= b ? mon >= a && mon <= b : (mon >= a || mon <= b); };

// The dates one of our events is listed for, between two "YYYY-MM-DD" days (the rules of evOn in index.html)
function datesOf(e, from, to, isHoliday) {
  const out = [];
  for (let d = new Date(from + 'T12:00:00Z'); ymd(d) <= to; d = new Date(+d + 864e5)) {
    const y = ymd(d);
    if ((e.from && y < e.from) || (e.until && y > e.until) || (e.skip && e.skip.includes(y))) continue;
    if (e.m && e.m !== 'all' && !inRange(e.m, d.getUTCMonth() + 1)) continue;
    if (e.d) { if (e.d.includes(y)) out.push(y); continue; }
    if (!e.r || (isHoliday && isHoliday(y))) continue; // a weekly event rests on a public holiday
    if (e.r.split(',').some(t => {
      const m = t.trim().match(/^(-?\d)?([A-Z][a-z]{2})$/); if (!m || d.getUTCDay() !== DOWS.indexOf(m[2])) return false;
      if (!m[1]) return true;
      if (+m[1] > 0) return Math.ceil(d.getUTCDate() / 7) === +m[1];
      return d.getUTCDate() + 7 > new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    })) out.push(y);
  }
  return out;
}

// A link as an ID: scheme, www, trailing slash and tracking words don't count; ?EID= / ?FMID= do
function linkKey(u) {
  let x; try { x = new URL(/^https?:/i.test(u) ? u : 'https://' + u); } catch (e) { return ''; }
  const q = [...x.searchParams].filter(([k]) => !/^(utm_|fbclid|format|hl$|ctz$)/i.test(k)).map(p => p.join('=')).sort().join('&');
  return (x.hostname.replace(/^www\./, '') + x.pathname.replace(/\/+$/, '') + (q ? '?' + q : '')).toLowerCase();
}
const CANCEL = /\b(cancell?ed|cancell?ation|postponed|rescheduled)\b/i;
const SMALL = new Set(['the', 'and', 'for', 'with', 'at', 'of', 'a', 'an', 'in', 'on', 'to', 'program', 'event']);
// Room numbers libraries put on their event names ("STREAM: RM 4", "Music and Movement: RM 4")
const ROOM = /\s*[:\-–,]?\s*\b(cll[ -]*)?rms?\b[ .\-]*\d[\d\s&,\-]*$/i;
// words too common to tell one program from another
const COMMON = new Set(['story', 'time', 'storytime', 'club', 'class', 'kid', 'family', 'craft', 'night', 'day', 'library', 'children', 'childrens', 'teen', 'tween', 'toddler', 'baby', 'preschool', 'winter', 'spring', 'holiday']);
const AGES = /\s*[(,\-–]\s*ages?\b[^)]*\)?\s*$/i; // "Storytime (Ages 0 to 5)", "Storytime, Ages 2-3yo"
const tokens = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(ROOM, '').replace(AGES, '').toLowerCase().replace(CANCEL, ' ').replace(/[’']/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim().split(' ')
  .filter(w => w && !SMALL.has(w)).map(w => w.length > 3 ? w.replace(/s$/, '') : w);
function sameName(a, b) {
  const x = tokens(a), y = tokens(b); if (!x.length || !y.length) return false;
  if (x.join('') === y.join('')) return true; // "Story Time" / "Storytime"
  const X = new Set(x), Y = new Set(y), hit = [...X].filter(w => Y.has(w)).length;
  if (hit >= 2 && hit === Math.min(X.size, Y.size)) return true; // one name inside the other ("Lego Club" / "Lego Club for Kids")
  return hit >= Math.ceil(0.7 * Math.max(X.size, Y.size));
}

// Same day and same start time, and a telling word in common: the same event under another wording
// (or one name is wholly inside the other: our "Storytime", their "Storytime with Taylor")
const alike = (a, b) => { const x = tokens(a), X = new Set(x), y = tokens(b), Y = new Set(y); return x.some(w => w.length > 2 && !COMMON.has(w) && Y.has(w)) || (x.length > 0 && y.length > 0 && (x.every(w => Y.has(w)) || y.every(w => X.has(w)))); };
// feeds: [{f (event-feeds.json entry), items:[{n,start,allday,url,at?,cancelled?,series?}] or null, error}]
// local(ms) -> {date, time} in the region's zone
function check({ events, feeds, local, today, until, isHoliday, ok = [] }) {
  const flags = [], unsure = [], stats = { events: 0, dates: 0, ok: 0 };
  const read = feeds.map(x => {
    const items = (x.items || []).map(i => { const l = local(i.start); const last = i.end && i.end - i.start > 864e5 ? local(i.end - 60000).date : l.date;
      return { ...i, date: l.date, last, time: i.allday || l.time === '00:00' ? '' : l.time, key: linkKey(i.url || '') }; });
    const feedKey = linkKey(x.f.url || '');
    // a "link" many differently named items share is the calendar's own page, not an ID
    const names = new Map(); for (const i of items) { if (!names.has(i.key)) names.set(i.key, new Set()); names.get(i.key).add(tokens(i.n).join('')); }
    for (const i of items) if (i.key === feedKey || (names.get(i.key) || []).size > 1) i.key = '';
    const shape = new Set(items.filter(i => i.key).map(i => i.key.split(/[/?]/).slice(0, 2).join('/')));
    return { ...x, items, shape, reach: items.reduce((a, i) => i.date > a ? i.date : a, ''), places: new Set([x.f.at, ...Object.values(x.f.venues || {})]) };
  });
  for (const e of events) {
    const mine = read.filter(x => x.places.has(e.at)); if (!mine.length) continue;
    const dates = datesOf(e, today, until, isHoliday); if (!dates.length) continue;
    const links = [e.web, ...(e.src || [])].filter(Boolean), keys = new Set(links.map(linkKey));
    // the items of these feeds that belong to this event's place
    const pool = mine.flatMap(x => x.items.filter(i => !x.f.venues || (i.at ? i.at === e.at : x.f.at === e.at && !Object.values(x.f.venues).includes(e.at))));
    const byLink = pool.filter(i => i.key && keys.has(i.key)), byName = pool.filter(i => sameName(i.n, e.n));
    const found = [...new Set([...byLink, ...byName])];
    const host = (u) => linkKey(u).split(/[/?]/)[0];
    const hosts = new Set(mine.flatMap(x => [x.f.url && host(x.f.url), ...x.items.map(i => i.key.split(/[/?]/)[0])]).filter(Boolean));
    if (!links.some(u => hosts.has(host(u)))) continue;
    const fromHere = found.length > 0 || mine.some(x => links.some(u => {
      const k = linkKey(u); return (x.f.url && k === linkKey(x.f.url)) || x.shape.has(k.split(/[/?]/).slice(0, 2).join('/'))
        // a calendar that failed or came back empty shows no links, so the same website is enough to list it as unchecked
        || (!x.items.length && !!x.f.url && k.split('/')[0] === linkKey(x.f.url).split('/')[0]);
    }));
    if (!fromHere) continue;
    stats.events++;
    for (const date of dates) {
      stats.dates++;
      const where = { n: e.n, at: e.at, date, s: e.s || '', url: links[0] || '' };
      if (ok.some(o => o.n === e.n && o.at === e.at && (o.date === date || o.date === '*'))) { stats.ok++; continue; }
      let on = found.filter(i => i.date === date);
      // inside a run of several days (an exhibit, a tournament): it is on, whatever the clock says
      if (!on.length && found.some(i => i.date < date && date <= i.last && !i.cancelled)) { stats.ok++; continue; }
      if (!on.length && e.s) on = pool.filter(i => i.date === date && i.time === e.s && alike(i.n, e.n));
      if (on.length) {
        // the event's own link wins over a name match, unless that link points at another day (one link for a series)
        const own = byLink.filter(i => i.date === date), use = own.length ? own : on;
        const live = use.filter(i => !i.cancelled && !CANCEL.test(i.n));
        if (!live.length) flags.push({ ...where, kind: 'cancelled', now: use[0].n, link: use[0].url });
        else if (e.s && !e.ad && live.every(i => i.time) && !live.some(i => i.time === e.s)) {
          if (byName.some(i => i.date === date && i.time === e.s && !i.cancelled && !CANCEL.test(i.n))) stats.ok++;
          else flags.push({ ...where, day: on.length ? pool.filter(i => i.date === date).slice(0, 8).map(i => (i.time ? i.time + ' ' : '') + i.n) : [], kind: 'moved', now: date + ' ' + [...new Set(live.map(i => i.time))].join(', '), link: live[0].url });
        } else stats.ok++;
        continue;
      }
      // what that calendar does show that day, to help whoever reads the page
      where.day = pool.filter(i => i.date === date).slice(0, 8).map(i => (i.time ? i.time + ' ' : '') + i.n);
      // Nothing on that day. Say so only when every calendar it could be in was read, and reaches past the day.
      const failed = mine.find(x => x.error), series = found.find(i => i.series);
      const why = failed ? 'the calendar could not be read (' + failed.error + ')'
        : mine.some(x => !x.items.length) ? 'the calendar came back empty'
        : mine.some(x => date >= x.reach) && !(byLink.length && e.d && e.d.length === 1) ? 'the calendar only reaches ' + mine.map(x => x.reach).sort()[0]
        : series ? 'a repeating series the reader cannot expand' : '';
      if (why) { unsure.push({ ...where, why }); continue; }
      const moved = dates.length > 1 ? [] : byLink.filter(i => i.date >= today && !dates.includes(i.date));
      if (moved.length) flags.push({ ...where, kind: moved[0].cancelled || CANCEL.test(moved[0].n) ? 'cancelled' : 'moved', now: [...new Set(moved.map(i => i.date + (i.time ? ' ' + i.time : '')))].slice(0, 3).join(', '), link: moved[0].url });
      else flags.push({ ...where, kind: 'vanished', now: '', link: '' });
    }
  }
  return { flags, unsure, stats };
}

// The result as plain lines, one per event and kind, dates gathered
function report(r, region) {
  const out = [`Listed events checked against their calendars (${region}): ${r.stats.events} events, ${r.stats.dates} dates; ${r.stats.ok} dates match, ${r.flags.length} to look at, ${r.unsure.length} couldn't be checked.`];
  const gather = (rows, key, line) => { const m = new Map(); for (const x of rows) { const k = key(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); } for (const g of m.values()) out.push(line(g[0], g)); };
  const some = (g, f) => g.slice(0, 6).map(f).join('; ') + (g.length > 6 ? `; and ${g.length - 6} more` : '');
  for (const kind of ['cancelled', 'moved', 'vanished']) {
    const rows = r.flags.filter(x => x.kind === kind); if (!rows.length) continue;
    out.push('', `-- ${kind.toUpperCase()} --`);
    gather(rows, x => x.n + '|' + x.at, (x, g) => `  ${x.n} @ ${x.at}: ${some(g, y => y.date + (y.s ? ' ' + y.s : '') + (y.now ? ' → calendar says ' + y.now : ''))}\n      ours: ${x.url}${g[0].link ? '\n      calendar: ' + g[0].link : ''}${g[0].day && g[0].day.length ? '\n      that day (' + g[0].date + '): ' + g[0].day.join(' | ') : ''}`);
  }
  if (r.unsure.length) { out.push('', "-- COULDN'T CHECK (not a problem in itself) --"); gather(r.unsure, x => x.at + '|' + x.why, (x, g) => `  ${x.at}: ${g.length} date(s), ${x.why}`); }
  return out.join('\n');
}

module.exports = { check, report, datesOf, linkKey, sameName, CANCEL };
