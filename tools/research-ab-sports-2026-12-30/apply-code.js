// node tools/research-ab-sports-2026-12-30/apply-code.js : one search rule in index.html (check.js builds the other three pages from it).
// New field xv:1 = a ski hill, rink, pool or theater that also shows on Sports & clubs and keeps its full place in a search. Without it,
// a pool, rink or theatre here would drop below smaller places in searches for swimming, skating or shows, because a card with xc and the
// "sched" flag is treated as a club. The New Hampshire sports hand-off (branch research/nh-sports-classes-dec-25) makes the same change; whichever runs second prints "already right". Safe to run twice.
const fs = require("fs"), F = "index.html", s = fs.readFileSync(F, "utf8");
const was = 'const org=x=>!!x.xc&&(x.fl||', now = 'const org=x=>!!x.xc&&!x.xv/* a rink, hill, pool or theater first, with a kids\' program besides */&&(x.fl||';
if (s.includes(now)) console.log("already right");
else if (s.split(was).length !== 2) { console.error("STOP: the search rule in index.html has changed since; look at `const org=` by hand"); process.exit(1); }
else { fs.writeFileSync(F, s.replace(was, () => now)); console.log("search rule changed"); }
