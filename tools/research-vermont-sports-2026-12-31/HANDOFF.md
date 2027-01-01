# Vermont kids' sports, classes, clubs and town rec: hand-off for a PC session

Finished January 1, 2027. Nothing here is live, and `main` was not touched. Tested on a copy of `research/vermont-site-dec-31` at `2235e978`, with and without the northern places.

**330 programs with map pins, and a town rec line for 176 of Vermont's 255 towns.** Every program was read a second time by another reader against its own page: about half needed a small fix, and 8 are held. 52 have a date by March 1 and sit in the first file.

## Counts

Vermont's Sports & clubs tab is empty today, so these are all new.

| County | Programs | Of them, dated by March 1 | Towns with a rec line |
|---|---|---|---|
| Chittenden | 79 | 17 | 18 of 19 |
| Washington | 36 | 3 | 14 of 20 |
| Windsor | 33 | 4 | 19 of 24 |
| Windham | 26 | 4 | 15 of 23 |
| Addison | 25 | 7 | 23 of 23 |
| Bennington | 25 | 5 | 13 of 17 |
| Rutland | 23 | 4 | 13 of 28 |
| Lamoille | 21 | 1 | 9 of 10 |
| Franklin | 18 | 0 | 13 of 15 |
| Caledonia | 13 | 2 | 11 of 17 |
| Orange | 13 | 3 | 12 of 17 |
| Orleans | 12 | 2 | 11 of 19 |
| Grand Isle | 5 | 0 | 2 of 5 |
| Essex | 1 | 0 | 3 of 19 |
| **State** | **330** | **52** | **176 of 256** |

New Hampshire reached 376 on the same tab. By kind: 185 sports, 61 music, theater, dance and art, 44 clubs, 21 STEM and nature, 19 swim. 25 have a daytime homeschool class, and 70 town and league programs carry the "Town rec" chip. (256 counts Warner's Grant, which the site leaves out.)

## What is here

| File | What |
|---|---|
| `places-1-dated-first.json` | 52 programs with a sign-up or start date from January 8 to March 1. **Add first** |
| `places-2-north.json` | 65: Franklin, Grand Isle, Lamoille, Orleans, Essex, Caledonia |
| `places-3-chittenden.json` | 62 |
| `places-4-central.json` | 43: Washington, Orange |
| `places-5-windsor-rutland-addison.json` | 66 |
| `places-6-windham-bennington.json` | 42 |
| `town-rec-vt.json`, `apply-town-rec.js` | the `vt` block for `tools/town-rec.json`, and the script that adds it |
| `place-card-changes.json`, `apply-cards.js` | New England Youth Theatre and Rutland Youth Theatre are already place cards, so each gets the tab (`xc`, `xv`) in place of a second card |
| `sign-up-dates.md` | every date found, soonest first |
| `pins-to-check.md` | the 32 approximate pins |
| `hosts.md` | which listed place each program meets at, and 28 hosts with no place card |
| `evidence.json`, `evidence-by-hand.json` | words for `tools/recheck.js add`; the second file holds changed or paraphrased lines, so open the page |
| `held.md`, `held-with-facts.json`, `calls.md`, `refusals.md`, `second-reading.md` | what was left out and why, towns with no rec line, judgment calls, refusals, what the second reading changed |

Fields that start with `_` are notes, and `add-places.js` leaves them out.

## Steps, once the Vermont page is merged and holds the southern and northern places

1. Read `CLAUDE.md`. `git pull`, `git status`, make sure no other session uses the folder, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/vermont-sports-dec-31`, then `git checkout origin/research/vermont-sports-dec-31 -- tools/research-vermont-sports-2026-12-31`
3. Add the files, in this order. `add-places.js` stops on a name that is already there and adds nothing from that file.
   ```
   node tools/add-places.js vt/places.js tools/research-vermont-sports-2026-12-31/places-1-dated-first.json
   node tools/add-places.js vt/places.js tools/research-vermont-sports-2026-12-31/places-2-north.json
   node tools/add-places.js vt/places.js tools/research-vermont-sports-2026-12-31/places-3-chittenden.json
   node tools/add-places.js vt/places.js tools/research-vermont-sports-2026-12-31/places-4-central.json
   node tools/add-places.js vt/places.js tools/research-vermont-sports-2026-12-31/places-5-windsor-rutland-addison.json
   node tools/add-places.js vt/places.js tools/research-vermont-sports-2026-12-31/places-6-windham-bennington.json
   node tools/research-vermont-sports-2026-12-31/apply-cards.js
   node tools/research-vermont-sports-2026-12-31/apply-town-rec.js
   ```
4. `node tools/parking-hint.js --write`, `node tools/build-drive.js vt`, `node tools/build-near.js`, `node tools/why-go.js --accept` with these names, `node tools/recheck.js add tools/research-vermont-sports-2026-12-31/evidence.json`, `node tools/listed-places-sql.js`. `restroom-rule.js` has nothing to add.
5. `node tools/season-check.js --list`: accept Girls on the Run Vermont, Northwest Little League, Highgate Parks and Recreation, Williston Little League and Far Post Soccer Club. Their extra months are only sign-up dates.
6. `node tools/check.js`. On `All clear`, preview. The page stays hidden until Ryan says yes. The trip list SQL needs his yes too.
7. The 9 events waiting for this batch (`events-2-sports.json` on `research/vermont-events-dec-31`) can go in now. All 9 find their card here.
8. Dated sentences lapse by themselves (`xt`), so a late start needs nothing taken out by hand. Read pages only with `tools/read-page.js`, and stop at a refusal.

**Test:** all six files, the two card changes and the town rec block went in, and `node tools/check.js` ended `All clear. Preview, then publish.` The page went from 909 to 1,239 places with the north in, 478 to 808 without. Not run: drive times, `parking-hint.js`, `recheck.js add` (this shell can't reach the web), and looking at the page in a browser. Vermont's own search tests start at launch, so type "hockey", "skiing" and "swimming" from a few towns then: a program may sit above the rink or hill itself.

## Soonest dates

- **January 8 to 17:** Crow's Path camp applications (Burlington). Manchester camp opens to everyone January 8.
- **January 11:** Northern Stage summer camps (White River Junction). **January 12:** Shelburne Craft School classes at noon, and Vermont Sun swim lessons start (Middlebury).
- **January 15:** ROOTS School early price, Rutland camp scholarships, Miss Lorraine's dance sign-up all end.
- **January 19 to 24:** Shelburne Museum camp lottery for members. **January 20 and 22:** VINS nature camp, members then everyone. **January 20:** Camp Downer scholarships close.
- **January 24:** Nordic winter soccer closes (Essex Junction). **January 25:** Stowe camp for residents, February 8 for others.
- **February 1 and 2:** Merck Forest, The Collaborative, Upper Valley Aquatic Center and Community Sailing Center camps.
- **February 17:** Girls on the Run Vermont opens, to March 24.

## Edge-case calls

- **Hunting and firearms:** Green Mountain Conservation Camp is the state's own and teaches hunter education with live firearms. The card says so, as the two New Hampshire ones do. Shooting clubs and town archery classes are listed in `held.md` for Ryan to decide. Craftsbury's ski program includes biathlon.
- **Businesses:** gyms, dance schools and martial arts schools only where their own site shows ages, real class times and a fixed address, two of a kind in a town at most.
- **Town rec lines that point to a school** (24 towns, mostly the Kingdom): no town or volunteer program was found there, so the line names the school's own after-school or team page. None has a card.
- **Addison United Soccer Club** fills the line for 16 Addison towns, because it says it takes every player in the county. That is a long drive from Granville and Hancock.
- **Last year's prices and dates** carry their year on the card. Dates printed without a year were used only where the weekday fits 2027.
- **Town names:** a program in a village the site knows uses the village (White River Junction, Morrisville), like the place cards. Two programs sit in another town than their mail says: ROOTS School is in Corinth, and Green Mountain Performing Arts is in Moretown.
- **St. Albans' Hard'ack** programs are pinned at Hard'ack, just over the line in St. Albans Town.
- **Statewide groups** are pinned at their office or a main site: Girls on the Run, Special Olympics, Young Writers Project, Vermont Folklife, Governor's Institutes, Vermont Youth Cycling, the lacrosse and football leagues.
- **Bethany Birches** is a Christian camp, and its card says so in plain words.

## Weakest picks: drop these first if you want fewer

Milton Recreation Department (no program names could be read), Essex Chargers Youth Football, Villari's, Studio 3 Dance (Swanton), Northeast Kingdom Hockey, Shoreham youth soccer (newest season fall 2025, and a low-sure pin), Junior Horsemanship Clinic (still the 2026 page), Stowe Youth Hockey (program page says 2024-25, with 2026 summer skates), Mount Mansfield Youth Basketball (titled 2025-26, dates fit the year before).

## Held: the quickest wins

- **Brattleboro Ski Hill lessons, Harris Hill junior jumping, Ballet Wolcott, Buccaneers Youth Football:** one look in a browser or one call each. All have full facts in `held-with-facts.json`.
- **Queen City Football Club:** a travel soccer club near $900 a season. Ryan's call.
- **Springfield and Ludlow recreation:** both towns have a rec line but no card, because their program pages bar automated readers.
- **Little Bellas mountain biking in Williston:** look before January 13, when its other states open.
- **Calais, Marshfield, Middlesex, Plainfield and Worcester:** probably Central Vermont Little League, whose site wouldn't open.

## Needs a normal browser

Town catalogs that run on scripts: Burlington, South Burlington, Winooski, Milton, Stowe, Manchester and St. Johnsbury. Their cards are right but short on prices and 2027 dates. Colchester's rec line links a page nobody opened (the town site refuses readers), and Montpelier's link is unread for the same reason.

## Not walked to the end, for a next round

Most Little Leagues (about ten; few had 2027 dates), the state youth hockey member list, the Learn to Skate finder, pony clubs, First Tee, rugby, ultimate, about 17 soccer clubs with no readable site, Burlington, Essex and Barre youth hockey (old pages), Hulbert and Killooleet camps, and Retreat Farm. Essex County (1), Grand Isle (5) and Orleans (12) stay thinnest, and searches there had stopped turning up new names. Leagues post spring sign-up in January, so a look around January 15 will find more dates than today.

## Sites

- **Refused:** the full list is in `refusals.md`. New ones worth adding to `tools/refused-hosts.json`: montpelier-vt.org, hartfordvt.gov, colchestervt.gov, springfieldvtparksandrec.com, ludlowvtparksandrec.com, vtshelburneweb.myvscloud.com, vermontgymnastics.com, lyrictheatrevt.org, marblecitydance.weebly.com, basementteencenter.org, blackbearhockey.org, layha.org, stoweyouthhockey.com, troyvt.org, northherovt.com, cambridge.vermont.gov.
- **Never link** (taken over by gambling or other content, or look hacked): bristolhub.org, creativeimagination.org, girlsrockvermont.org, inclusiveartsvermont.org, archytas.org, baldmountaintheater.org, danceintheislevt.com.
- One PDF on cdn3.sportngin.com, already on the refused list, was opened by mistake. Nothing from it is used.
