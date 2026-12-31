# Alberta kids' sports, classes and clubs: hand-off for a PC session

Research dates: December 30 and 31, 2026. Nothing here is live, and `main` was not touched. Built and tested on `main` at `1daf582c`.

The ask, in the owner's words: "let's get a lot of cloud research going. Flesh out areas that are thin etc", then "let's finish existing research and then throttle back and focus on getting the site up to date".

**313 new programs, and updates to 26 cards (11 already live, 15 in the waiting December 24 batch).** Every one was read a second time against its own page by another reader: a bit under half needed a small fix, and 9 are held.

It can go **before or after** the three waiting Alberta batches. Both ways ended `All clear`.

## Counts: clubs, classes and teams

From `coverage-audit.js reddeer --areas` (branch `research/alberta-vermont-expansion-dec-21`), run on a copy with stand-in pins and the three waiting batches in. Those batches add no clubs.

| Area | Now | After | New cards |
|---|---|---|---|
| Calgary | 8 | 112 | 92 |
| Edmonton | 3 | 97 | 86 |
| Red Deer and Lacombe | 67 | 67 | 0 |
| Edmonton's ring | 13 | 64 | 50 |
| Calgary's ring | 8 | 51 | 41 |
| Camrose, Wetaskiwin and east | 23 | 35 | 11 |
| Olds, Didsbury and Sundre | 8 | 15 | 7 |
| Parkland, Drayton Valley and west | 0 | 15 | 15 |
| Stettler, Hanna and Drumheller | 6 | 13 | 7 |
| Banff, Canmore and Kananaskis | 4 | 8 | 3 |
| Rocky Mountain House and Nordegg | 2 | 3 | 1 |
| **All of the site** | **143** | **481** | **313** |

One more is in Brooks. The new-card column goes by the program's own town and the audit by the nearest hub, so rows can differ by one or two. 25 live or waiting cards (YMCAs, theatres, the science centres, rec centres, climbing gyms) join the Sports & clubs tab because each runs a standing kids' program. `places to visit` drops by 25 for that reason only; they stay in the ordinary list.

New cards by kind: 212 sports, 41 music, theatre, dance and art, 38 clubs, 18 swim, 4 STEM.

## Files

| File | What | Needs |
|---|---|---|
| `live-card-changes.json`, `apply-cards.js` | 26 cards, each field with its old value. 11 work today; the other 15 print "not live yet" until the December 24 batch is in | no pins |
| `apply-code.js` | one search rule, explained below | goes in before the card changes |
| `places-1-dated-first.json` | 56 programs with a sign-up or start date in January, soonest first | pins |
| `places-2-calgary.json`, `places-3-edmonton.json`, `places-4-calgary-ring.json`, `places-5-edmonton-ring.json`, `places-6-west.json`, `places-7-east-and-red-deer.json` | the other 257, strongest first in each area | pins |
| `sign-up-dates.md` | every date found, soonest first | |
| `pins.md` | every address and what to pin. 100 are marked approximate, because the club names only a field, a school or a town | |
| `evidence.json` | words for `tools/recheck.js add`. They came through a page reader that sometimes condenses, so a refusal may only mean wording: open the page and copy them again | |
| `evidence-by-hand.json` | lines that changed after the first reading, and table rows. Open the page for these | |
| `held.md`, `held-with-facts.json` | what was left out and why, and every list walked or not walked | |
| `calls.md`, `refusals.md` | every judgment call, every site that refused | |

Fields that start with `_` are notes. `add-places.js` leaves them out.

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/ab-sports-classes-dec-30`, then `git checkout origin/research/ab-sports-classes-dec-30 -- tools/research-ab-sports-2026-12-30`.
3. **Cards already live first; they need no pins.** `node tools/research-ab-sports-2026-12-30/apply-code.js`, then `apply-cards.js`. `node tools/check.js`, preview, publish on All clear. This puts up the YMCA's January 5 spring break camp sign-up, StoryBook's summer programs and Citadel's classes. A field that has changed since prints SKIP: read both and keep the newer fact.
4. Pins for `places-1-dated-first.json`: `node tools/local-pins/lookup.js reddeer --find "<name>" --town <town> --address "<_address>"`. Every `ll` is null. Leave out any you can't put in the right town, and say so. No Google data.
5. `node tools/add-places.js reddeer/places.js <file with pins>`, `node tools/restroom-rule.js --write`, `node tools/build-drive.js`, `node tools/build-near.js`, `node tools/why-go.js --accept` with the names, `node tools/recheck.js add` with the evidence for those names, `node tools/listed-places-sql.js`, `node tools/check.js`. Preview, publish on All clear, `node tools/verify-live.js`.
6. The other six files the same way, one at a time, in number order.
7. Once the December 24 batch is live, run `apply-cards.js` again for its 15 cards. It is safe to run twice.
8. `node tools/season-check.js --list` will name Wolverines Hockey Club, Acadia Community Soccer and Green Shack. They are fine: the months it sees are sign-up dates. Accept them.
9. Dated sentences lapse by themselves (`xt`), so nothing needs taking out by hand if this runs late.
10. `tools/town-rec.json` has no card for Drayton Valley, Three Hills or Hanna. Each has one now (Drayton Valley Minor Hockey Association, Three Hills Arts Academy, Hanna Minor Hockey Association).
11. The Alberta trip list SQL needs the owner's yes.
12. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

## The search rule

A card with `xc` and the `sched` flag counts as a club and ranks at half strength, so that "hockey" finds rinks before teams. The pools, theatres and rec centres that join the tab here carry `sched`, and would drop below smaller places. They get `xv:1`, and `apply-code.js` lets a card with `xv` keep its full place. The New Hampshire sports hand-off (branch `research/nh-sports-classes-dec-25`) makes the very same change; whichever runs second prints "already right". Add `xv` to the field lists in `tools/add-places.js`, `tools/set-field.js` and `CLAUDE.md`.

## Test result

`node tools/check.js` ended `All clear. Preview, then publish.` twice with stand-in pins: on `main` plus the three waiting Alberta batches, and on `main` alone. All 914 search tests pass and none was loosened. Two failed at first ("dinosaur" and "kids"), fixed by plainer card names. I also compared the top results for 20 searches from five towns before and after: rinks, pools, trails and museums keep their places, and "gymnastics", "soccer", "baseball" and "dance" now find something close to home.

Not done: drive times, `recheck.js add`, and looking at the pages in a browser (this session's shell can't reach the web).

## Soonest dates

- **January 3:** free try-it hour with the Calgary Speed Skating Association. Sign-up closes for EMSA North's adaptive soccer and Olympian's Mini O's in Edmonton.
- **January 4 and 5:** skating, diving, fencing, judo, gymnastics and junior curling terms start in both cities and their towns. Sherwood Park ball hockey and the Calgary YMCA's spring break camps open.
- **January 8:** free Children and Youth Expo at Westside Recreation Centre (a waiting card).
- **January 9:** Citadel, Edmonton Musical Theatre, Pumphouse, Okotoks Skating and Edmonton Ski Club lessons start.
- **January 14:** Dynamyx Gymnastics (St. Albert) opens. Field Hockey Futures (Calgary) closes.
- **January 24 and 25:** auditions at St. Albert Children's Theatre; Centennial Little League majors closes.
- **January, no day given:** Bow Ridge and Calgary East Little League, and Confederation Park Little League in Edmonton.
- **February:** EMSA South West outdoor soccer and the YMCA's summer camps (2nd), Lakeview soccer (12th), CALTAF outdoor track (16th), Beaumont, High River and Parkland soccer.

## Cards already on the site

Nothing badly wrong turned up. Two to know about:

- **Edmonton Minor Soccer Association** told people to check the website for dates. It has real seasons now, in `live-card-changes.json`.
- **Terwillegar Community Recreation Centre:** the City's pages now call it the Booster Juice Recreation Centre in places. Look before changing the name.

## Edge-case calls

- **Hockey:** Calgary and Edmonton kids must play for the club that covers their address, so each part of the city got one club, not all of them. The rest are named in `held.md`.
- **EMSA:** four soccer zones have their own cards beside the citywide one, since each runs its own sign-up.
- **Businesses:** very few. Zebra Robotics (a chain) and Volleydome are in for their fixed address, posted ages, dates and prices.
- **City arts centres:** North Mount Pleasant and Wildflower have cards of their own, since the live City of Calgary card is about sports.
- **Groups for some families:** Nîkânîw (Indigenous youth), Black Boys Code, a Christian homeschool group and several language or dance schools say plainly who they are for, in the same words as any other card.
- **Cadets:** a few army and air cadet units are in where their own page gives ages and nights.
- **Calgary Stampede Showband** takes experienced players 16 and up. Its card points beginners to the two bands that hold no auditions.
- **Last season's prices** carry their year on the card. Dates printed without a year were used only where the weekday fits 2027.
- **Small-town clubs:** about a dozen rest on a town page or Hockey Alberta's sign-up table because their own site is closed or missing (Drumheller, 3 C's, Provost, Viking and Kneehill hockey, and some around Drayton Valley).
- **Brazeau Gymnastics** (Drayton Valley): the town's two lists disagree on the address. Call before pinning.
- **Nanton** is a little over 200 km from Red Deer. Kept, because two Nanton places are already live.
- **Swimming in High River:** the pool is closed for an expansion, and both swim club cards say so.

## Weakest picks: drop these first if you want fewer

North Calgary FC, Calgary Field Lacrosse, Calgary Pee Wee Football Association, Calgary Fiddlers (nothing newer than 2025-26), Edmonton Elks Youth Flag Football (2025 dates), Edmonton Youth Basketball (its page is from 2022-23, though a 2026 tournament shows it still runs), Forza FC, HSCF Edmonton, Zebra Robotics, Tofield and Vegreville skating, Lamont and Drayton Valley Minor Ball, Provost and Viking hockey.

## Held: the quickest wins

- **One look in a browser each:** Lake Bonavista Figure Skating, Calgary Aquabelles, Calgary Tennis Club lessons, St. Albert Nordic, Airdrie Minor Hockey, Nose Creek Swim, Canmore Minor Hockey. Facts are ready in `held-with-facts.json`. The last three sites bar automated reading, so a person has to look.
- **Stettler Skating Club:** its new site isn't published yet.
- **Fort Saskatchewan Piranhas:** nothing newer than 2024.

## Not reached, for a next round

- **Provincewide youth groups:** Scouts, Girl Guides outside Edmonton, 4-H by region, BGC Calgary, sea cadets, nature clubs, homeschool groups in Calgary.
- **Kinds still thin in Calgary:** box lacrosse, basketball, archery, table tennis, BMX, alpine and freestyle clubs. In Edmonton: ringette, tennis, badminton, archery, pottery.
- **Towns with little or nothing:** Rocky Mountain House, Nordegg, Caroline, Sundre, Didsbury, Carstairs, Thorsby, Warburg, Breton, Evansburg, Langdon, Irricana, Beiseker, Trochu. Banff and Canmore need a person at the computer, since their town sites refuse.
- **Red Deer and Lacombe** were left alone at 67.
- **Named and ready to open:** about eight Beaumont clubs, Olds curling and lacrosse, Canmore Illusions Gymnastics, Dance Celebration in Three Hills, Phoenix Academy (Camrose and Wetaskiwin), Beaverhill Junior Players (Holden).
- **Lists nobody walked:** the Federation of Calgary Communities, Edmonton's community league directory, Baseball Alberta, Athletics Alberta, Skate Canada Alberta, Alberta Gymnastics, Curling Alberta, Choir Alberta.

Many leagues post spring sign-up in January, so a look around January 12 will find more dates than one now.

## Sites

- **Refused,** nearly all by robots rules: about 25, in `refusals.md`. Worth adding to `tools/refused-hosts.json`: hornetslacrosse.com, calgarylacrosse.com, edmontonringetteclub.com, foothillsringette.com, smhockey.com, cochraneminorhockey.com, airdriehockey.com, ncsaswim.ca, canmorehockey.org, redwaterminorhockey.ca, lmha.ab.ca, pembinapirates.com, wainwrightminorhockey.ca, kneehillminorhockey.ca, gomotionapp.com (some team pages).
- **Never link:** scfabadgers.ca (Strathmore football, now forwards to a loans site), dvringette.com (Drayton Valley ringette, now an unrelated page), rechockeycalgary.com (full of unrelated articles). None of them is on the site today.
- One reader opened a ualberta.ca page once by mistake, though that host is on the refused list. Nothing from it is used.
- Nothing was read through mirrors or caches on purpose. A few pages only came back as older stored copies: those cards are held, or the old figures were taken out.

Row for the gaps log: Dec 30 | Alberta had 143 kids' programs to Maine's 431, with 8 in Calgary and 3 in Edmonton | The first round only looked near Red Deer, and big cities were covered by one City card | For a city, walk each sport's own club list, then one club per part of town, and tag the rinks, pools and theatres that already run kids' programs
