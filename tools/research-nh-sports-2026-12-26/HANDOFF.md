# New Hampshire kids' sports, classes and clubs: hand-off for a PC session

Research date: December 26, 2026. Nothing here is live, and `main` was not touched. Built and tested against `main` at `1daf582c`.

The ask, in the owner's words: "How about cloud research to get other regions up to standard?" and "background research is what I wanted keep at it".

**194 new programs and 56 updates to cards already live.** Every card and update was read a second time by another reader against its own page: about half needed a small fix, and 21 more are held. 45 of the live cards (ski areas, rinks, theaters, nature centers) join the Sports & clubs tab, because each has a standing kids' program.

## Counts: programs on the Sports & clubs tab

| County | Now | After | New cards |
|---|---|---|---|
| Hillsborough | 26 | 67 | 34 |
| Rockingham | 27 | 55 | 25 |
| Grafton | 13 | 51 | 29 |
| Merrimack | 15 | 50 | 30 |
| Strafford | 14 | 48 | 30 |
| Carroll | 11 | 29 | 13 |
| Cheshire | 13 | 28 | 10 |
| Belknap | 7 | 22 | 12 |
| Coos | 6 | 15 | 7 |
| Sullivan | 5 | 11 | 4 |
| **State** | **137** | **376** | **194** |

Maine has 342. New cards by kind: 96 sports, 41 music, theater, dance and art, 43 clubs, 9 STEM and nature, 5 swim. `coverage-audit.js` will say clubs go from 147 to 385 and places to visit drop by 44; that is only the 45 live cards being counted under clubs once they carry `xc`. They stay in the ordinary list.

## What is here

| File | What |
|---|---|
| `places-1-dated-first.json` | 45 programs with a sign-up or start date by February 1, or camps already posted. **Add these first.** |
| `places-north.json`, `places-lakes-and-west.json`, `places-merrimack-hillsborough.json`, `places-rockingham-strafford.json` | 36, 23, 47 and 43 programs, strongest first |
| `live-card-changes.json`, `apply-cards.js` | 219 field changes on 56 live cards, each with its old value |
| `apply-code.js` | one search rule in `index.html`, needed before the live-card changes |
| `sign-up-dates.md` | every date found, soonest first |
| `pins.md` | every address and what to pin |
| `evidence.json`, `evidence-by-hand.json` | words for `tools/recheck.js add`. They came through a page reader that sometimes condenses, so a refusal may only mean wording; the second file holds changed lines, so open the page |
| `held.md`, `held-with-facts.json`, `calls.md`, `refusals.md` | what was left out and why, lists walked, every judgment call and refusal |

Fields that start with `_` are notes. `add-places.js` leaves them out.

**Test result.** On a copy with stand-in pins, all of it went in and `node tools/check.js` ended `All clear. Preview, then publish.`, with all 914 search tests passing. Not done: `build-drive.js`, `recheck.js add` (this session's shell can't reach the web), and looking at the pages in a browser.

## The search rule

A card with `xc` and the `sched` flag counts as a club and ranks at half strength, so that "hockey" finds rinks before teams. New Hampshire's ski hills and rinks all carry `sched`. Giving them `xc` alone pushed Storrs Hill off the top for "skiing" from Lebanon, and the Whittemore Center off the top for "ice skating" from Dover. No test caught it.

The fix is a new field, `xv:1`, on 29 of those cards, and one condition in `const org=`: a card with `xv` keeps its full place. No card on the other three sites has it, so nothing changes there. Add two tests with it: nh "skiing" from Lebanon, Storrs Hill first; nh "ice skating" from Dover, Whittemore Center first. Add `xv` to the field lists in `tools/add-places.js`, `tools/set-field.js` and `CLAUDE.md`.

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/nh-sports-classes-dec-25`, then `git checkout origin/research/nh-sports-classes-dec-25 -- tools/research-nh-sports-2026-12-26`.
3. **Live cards first; they need no pins.** `node tools/research-nh-sports-2026-12-26/apply-code.js`, then `apply-cards.js`. It skips and prints any field that has changed since. `node tools/check.js`, preview, publish on All clear.
4. Pins for `places-1-dated-first.json`: `node tools/local-pins/lookup.js nh --find "<name>" --town <town> --address "<_address>"`. Every `ll` is null. 23 records carry `"pa": 1` because the page names only a field, school or town. Leave out any you can't put in the right town, and say so. No Google data.
5. `node tools/add-places.js nh/places.js <file with pins>`, `node tools/build-drive.js`, `node tools/why-go.js --accept` with the names, `node tools/recheck.js add` with the evidence for those names, `node tools/listed-places-sql.js`, `node tools/check.js`. Preview, publish, `node tools/verify-live.js`.
6. The other four files the same way, one at a time, north first.
7. Dated sentences lapse by themselves (`xt`). If this runs after a date has passed, nothing needs taking out by hand.
8. The New Hampshire trip list SQL needs the owner's yes.
9. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

This doesn't overlap with `research/nh-trails-preserves-dec-25`: no name is in both, and either can go first.

## Soonest dates

- **December 28:** Kimball Jenkins winter art classes close (Concord). Flying Gravity circus camp opens (Wilton). Winter classes open to nonmembers at the Nashua, Merrimack and Manchester Ys.
- **December 30:** learn-to-skate sign-up closes at Southern New Hampshire Skating Club and the Skating Club at Dartmouth. Teen audition sign-up closes at North Country Community Theatre (Lebanon).
- **January 1 to 4:** Merrill Fay learn to skate opens (Laconia). Lightning Soccer opens (Lebanon). Abenaki Learn to Ski starts (Wolfeboro). Auditions at Arts in Motion, Epping and Peacock Players. Community Players' winter camp opens January 4 at noon, 35 places.
- **January 8 to 20:** Cranmore Junior Meisters closes. Seacoast Science Center camps open January 10. Camp Lincoln and McAuliffe-Shepard (members) open January 18. New Hampshire Youth Band closes January 19. Prescott Farm camps open January 20.
- **February:** UNH track closes February 1. Most UNH summer camps and Barry Conservation Camp open February 17. Girls on the Run takes applications February 18 to March 15.

## One wrong link that is live now

**Hudson's town page and "Town rec" line send families to Hudson, Massachusetts.** In `tools/town-rec.json`, nh, Hudson: change `url` from `https://hudsonrecreation.recdesk.com/community` to the town's own `https://www.hudsonnh.gov/2326/Youth-Sports-Clubs-and-Scouts`. Open it first and take the sports from that page, since the three listed came from the wrong Hudson.

## Edge-case calls

- **Businesses:** gymnastics gyms, dance schools, two fencing locations and a few martial arts schools are in only where their own site shows ages, a real schedule or season, and a fixed address. No more than two of a kind in a town.
- **Race clubs** at Cranmore, Wildcat, Waterville Valley and Abenaki cost up to about $4,150 a season. The prices are on the cards.
- **Firearms:** Barry Conservation Camp (4-H) and Owl Brook (Fish and Game) both teach firearm safety to kids, and the cards say so. Chester's 4-H rifle and archery league is held for the owner to decide.
- **Referral programs:** Circle Program and Mayhew are free and for girls or boys only. Copper Cannon is free with an income limit. All three say so.
- **Two general clubs** are in because they welcome kids in writing: Capital Mineral Club and Keene Amateur Astronomers.
- **Statewide groups** are pinned at their office or first host: Girls on the Run, First Tee, NH Golf Junior Tour, Special Olympics, the Chess Association (move its pin after January 23).
- **Last year's prices and dates** carry their year on the card. Dates printed without a year were used only where the weekday fits 2027.
- **UNH** gives two different sign-up dates for its Writers Academy, so that card says to start looking in mid-January.
- **Squam Ridge School of Music:** the address is on a residential road. The school prints it as its public site.
- **Rochester Youth Soccer** and **UVAC New London** show 2025 seasons as their newest.
- **MoCo Arts and Studio 550** only opened as old copies, so they get the tab and no new facts.
- **Mac Pac at McIntyre** closed December 26, and the card says so.

## Weakest picks: drop these first if you want fewer

Concord National Youth Softball, Greater Nashua Little League (no ages), Dover Little Green Cheerleading (undated), Hanover Bears Football, Gym-Ken Gymnastics (no class days), Powerhouse Theatre Collaborative (one teen show a year), Joy of Dance NH, Chesterbrook School (a private school's co-ops, high prices), Waterville Valley BBTS (the dearest).

## Held: the quickest wins

- **Portsmouth Indoor Pool lessons:** ages, dates and prices are in a picture on the city's page.
- **Gunstock Ski Club, Laconia Little League, Chester Baseball and Softball:** each needs one look in a browser.
- **Mount Washington Valley Youth Hockey, TimberNook Barrington, Lakes Region Dance:** one call each.
- **Learn to Play hockey at Merrill Fay (Mischa's Little Stars, free):** ask the arena, 603-528-0789.

## Not walked to the end, for a next round

The New Hampshire Cal Ripken list, the youth football and lacrosse associations' member lists (all closed to automated readers), the Granite State Swim Association, USA Fencing and USA Gymnastics club lists, most mountain bike clubs, Squam and Sunapee sailing, indoor tennis clubs, 4-H day camps, and the community lists of Berlin, Lancaster, Whitefield, Tilton, Ossipee, Wakefield, Claremont and Haverhill. Sullivan (11) and Coos (15) stay thinnest. Many leagues post spring sign-up in January, so a look around January 10 will find more dates than one now.

## Sites

- **Refused:** about 45, nearly all by robots rules and mostly leagues on sports-website builders. The full list is in `refusals.md`. New ones worth adding to `tools/refused-hosts.json`: moco.org (class schedule), nhyfsc.sportngin.com, windhambaseball.com, salemnhsoftball.org, nashuacalripken.org, franconiaskiclub.com, nhalpine.org, bgcn.com.
- **Never link:** pgagym.com, a gymnastics gym in Derry (looks hacked), grandmonadnockyouthchoirs.org and aannh.org (both now send visitors to unrelated sites).
- **Same name, wrong state:** plymoutharts.org (Wisconsin), concordsoccer.ottosport.ai (Delaware), rochester-fc.com (Minnesota).
