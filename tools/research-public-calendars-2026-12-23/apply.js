#!/usr/bin/env node
/* Adds the surveyed calendars in feeds.json to tools/event-feeds.json, one line each, at the end of each region's list.
     node apply.js --region nh --tier 1 --dry     show what would be added
     node apply.js --region nh --tier 1           add them
   --tier 1 (default) or 2; --region maine|nh|nnj|reddeer (default all); --only <regex> matches the name or address.
   Skips calendars already saved and hosts on refused-hosts.json. Notes starting with _ are left out. */
'use strict';
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, '..', 'event-feeds.json'), args = process.argv.slice(2);
const val = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const tier = +val('--tier', 1), region = val('--region', ''), only = val('--only', '') && new RegExp(val('--only', ''), 'i'), dry = args.includes('--dry');
const norm = (f) => (f.id || String(f.url).replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')).toLowerCase();
const { refusal } = require('../read-page.js');
let text = fs.readFileSync(FILE, 'utf8');
const nl = text.includes('\r\n') ? '\r\n' : '\n';
const now = JSON.parse(text), mine = JSON.parse(fs.readFileSync(path.join(__dirname, 'feeds.json'), 'utf8'));
// where a region's "feeds" list closes, skipping anything inside strings
function listEnd(s, r) {
  let i = s.search(new RegExp('"' + r + '"\\s*:\\s*\\{')); if (i < 0) throw new Error('no region ' + r); i = s.indexOf('"feeds"', i); i = s.indexOf('[', i);
  for (let d = 0, q = false; i < s.length; i++) { const c = s[i]; if (q) { if (c === '\\') i++; else if (c === '"') q = false; } else if (c === '"') q = true; else if (c === '[') d++; else if (c === ']' && --d === 0) return i; }
  throw new Error('no feeds list for ' + r);
}
let total = 0;
for (const r of Object.keys(mine)) {
  if (region && r !== region) continue;
  const have = new Set(now[r].feeds.map(norm)), add = [];
  for (const f of mine[r].feeds) {
    if (f._tier !== tier || (only && !only.test(f.at + ' ' + (f.id || '') + ' ' + f.url))) continue;
    if (have.has(norm(f))) { console.log('  already saved: ' + f.at); continue; }
    if (f.type !== 'gcal' && refusal(new URL(f.url).hostname)) { console.log('  refused us, skipped: ' + f.at); continue; }
    have.add(norm(f)); add.push(Object.fromEntries(Object.entries(f).filter(([k]) => k[0] !== '_')));
  }
  console.log(`${r}: ${add.length} to add`); if (dry) add.forEach(f => console.log('  + ' + f.type + '  ' + f.at));
  if (!add.length) continue; total += add.length;
  const e = listEnd(text, r), head = text.slice(0, e).replace(/\s+$/, ''), gap = text.slice(head.length, e);
  text = head + ',' + nl + add.map(f => '   ' + JSON.stringify(f)).join(',' + nl) + gap + text.slice(e);
}
const after = JSON.parse(text); // each region must have grown by its own calendars and nothing else
if (Object.values(after).reduce((n, v) => n + v.feeds.length, 0) !== Object.values(now).reduce((n, v) => n + v.feeds.length, 0) + total) throw new Error('count is off, nothing written');
for (const r of Object.keys(mine)) for (const f of after[r].feeds.slice(now[r].feeds.length)) if (!mine[r].feeds.some(m => norm(m) === norm(f))) throw new Error('a calendar landed in the wrong region, nothing written');
if (!dry && total) fs.writeFileSync(FILE, text);
console.log(dry ? `Dry run: ${total} would be added.` : `Added ${total}.`);
