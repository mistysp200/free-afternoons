#!/usr/bin/env node
/* The weekly event scan, run by Windows Task Scheduler (task "Free Afternoons weekly event scan"). A plain script, no AI:
   for each region it lists new event leads and checks our listed events against their calendars (events-scan.js --check).
   It writes only inside _scan/ (git-ignored): no site files, no AGENDA.md, no commits, no publishing.

     _scan/scan.log                 a few dated lines per run
     _scan/results/YYYY-MM-DD/      summary.txt and one file per region; each ends with the check report
     _scan/calendars-<region>.json  what the calendars said (events-scan.js <region> --from-dump rechecks from it)
     _scan/refused-hosts.json       sites that refused this run; copy new ones into tools/refused-hosts.json

   Only one copy runs at a time, and it stops itself after LIMIT minutes.
   By hand: node tools/weekly-scan.js      Set up, pause or remove the task: see CLAUDE.md. */
'use strict';
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const root = path.join(__dirname, '..'), dir = path.join(root, '_scan');
const LIMIT = +(process.env.FA_SCAN_LIMIT_MIN || 150) * 60000;
const REGIONS = [['maine', 'Maine'], ['nh', 'New Hampshire'], ['nnj', 'North Jersey'], ['reddeer', 'Central Alberta'], ['vt', 'Vermont']];
const stamp = () => { const d = new Date(), z = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`; };

// the Google calendar key must never reach a file, even inside some other program's error message
let key = '';
try { key = fs.readFileSync(path.join(process.env.LOCALAPPDATA || '', 'FreeAfternoonsKeys', 'google-calendar-key.txt'), 'utf8').replace(/^\uFEFF|\0/g, '').trim(); } catch (e) { }
const clean = (s) => (key ? String(s).split(key).join('[key]') : String(s)).replace(/AIza[0-9A-Za-z_-]{30,}/g, '[key]');
const log = (s) => fs.appendFileSync(path.join(dir, 'scan.log'), `${stamp()}  ${clean(s)}\n`);

const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
function takeLock() {
  const f = path.join(dir, 'running.lock');
  for (let i = 0; i < 2; i++) {
    try { fs.writeFileSync(f, String(process.pid), { flag: 'wx' }); return f; }
    catch (e) {
      let pid = 0, age = 0; try { pid = +fs.readFileSync(f, 'utf8'); age = Date.now() - fs.statSync(f).mtimeMs; } catch (x) { }
      if (pid && alive(pid) && age < LIMIT + 600000) return null; // another copy is at work
      try { fs.unlinkSync(f); } catch (x) { } // left behind by a run that was stopped
    }
  }
  return null;
}

let child = null;
function scan(region, ms) {
  return new Promise((done) => {
    const args = [path.join(__dirname, 'events-scan.js'), ...(region === 'maine' ? [] : [region]), '--check'];
    let out = '', timedOut = false;
    child = spawn(process.execPath, args, { cwd: root, env: { ...process.env, FA_REFUSED_LOCAL: '1' }, windowsHide: true });
    child.stdout.on('data', (d) => out += d); child.stderr.on('data', (d) => out += d);
    const t = setTimeout(() => { timedOut = true; child.kill(); }, ms);
    child.on('error', (e) => out += '\n' + e.message);
    child.on('close', (code) => { clearTimeout(t); child = null; done({ out: clean(out), code, timedOut }); });
  });
}

(async () => {
  fs.mkdirSync(dir, { recursive: true });
  const lock = takeLock();
  if (!lock) { log('not started: a scan is already running'); return; }
  const unlock = () => { try { if (child) child.kill(); fs.unlinkSync(lock); } catch (e) { } };
  for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => { unlock(); process.exit(1); });
  try {
    const began = Date.now(), day = stamp().slice(0, 10), out = path.join(dir, 'results', day);
    fs.mkdirSync(out, { recursive: true });
    const summary = [`Weekly event scan, started ${stamp()}. Leads and flags only: read the event's own page before changing a listing.`, ''];
    log('started');
    for (const [region, name] of REGIONS) {
      const left = LIMIT - (Date.now() - began);
      if (left < 60000) { summary.push(`${name}: not scanned, out of time`); log(`${name}: not scanned, out of time`); continue; }
      const r = await scan(region, left);
      fs.writeFileSync(path.join(out, region + '.txt'), r.out);
      const leads = (r.out.match(/^(\d+) candidate event/m) || [])[1], checked = (r.out.match(/^Listed events checked against their calendars \([^)]*\): (.*)$/m) || [])[1];
      const unread = (r.out.match(/^!! /gm) || []).length;
      const line = r.timedOut ? `${name}: stopped at the time limit` : r.code || !checked ? `${name}: FAILED (exit ${r.code}), see ${region}.txt` : `${name}: ${leads} new leads; ${checked} ${unread} calendar(s) not read.`;
      summary.push(line); log(line);
    }
    log(`finished in ${Math.round((Date.now() - began) / 60000)} minutes; results in _scan/results/${day}/`);
    fs.writeFileSync(path.join(out, 'summary.txt'), summary.join('\n') + '\n');
  } catch (e) { log('FAILED: ' + e.message); process.exitCode = 1; }
  finally { unlock(); }
})();
