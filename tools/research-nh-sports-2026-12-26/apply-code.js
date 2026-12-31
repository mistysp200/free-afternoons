// node tools/research-nh-sports-2026-12-26/apply-code.js : one search rule in index.html (check.js builds the other three pages from it).
// New field xv:1 = a ski hill, rink, pool or theater that also shows on Sports & clubs and keeps its full place in a search. Without it,
// "skiing" and "ice skating" in New Hampshire would drop its own hills and rinks below smaller places, because a card with xc and the
// "sched" flag is treated as a club. No card on the other sites has xv, so nothing changes there. Safe to run twice.
const fs = require("fs"), F = "index.html", s = fs.readFileSync(F, "utf8");
const was = 'const org=x=>!!x.xc&&(x.fl||', now = 'const org=x=>!!x.xc&&!x.xv/* a rink, hill, pool or theater first, with a kids\' program besides */&&(x.fl||';
if (s.includes(now)) console.log("already right");
else if (s.split(was).length !== 2) { console.error("STOP: the search rule in index.html has changed since; look at `const org=` by hand"); process.exit(1); }
else { fs.writeFileSync(F, s.replace(was, () => now)); console.log("search rule changed"); }
