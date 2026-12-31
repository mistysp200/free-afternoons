# Maine kids' sports, classes and clubs in the thin counties: hand-off for a PC session

Research dates: December 30 and 31, 2026. Nothing here is live, and `main` was not touched. Built and tested against `main` at `cc430b6d`, which already has the December 30 winter-event places in it.

The ask, in the owner's words: "let's get a lot of cloud research going. Flesh out areas that are thin etc", then "let's finish existing research and then throttle back and focus on getting the site up to date".

**89 new programs and 41 updates to cards already live.** Each was read a second time against its own page, by a different reader (Maine Mystics was written in that second pass and read once). About two thirds needed a small fix. 5 more are held.

## Counts: programs on the Sports & clubs tab

| County | Now | After | New cards |
|---|---|---|---|
| Washington | 3 | 11 | 7 |
| Piscataquis | 4 | 7 | 1 |
| Waldo | 5 | 11 | 4 |
| Franklin | 5 | 11 | 2 |
| Somerset | 6 | 11 | 3 |
| Lincoln | 7 | 15 | 7 |
| Oxford | 10 | 19 | 7 |
| Hancock | 12 | 29 | 15 |
| Sagadahoc | 13 | 21 | 7 |
| Aroostook | 14 | 24 | 9 |
| Knox | 19 | 31 | 9 |
| Androscoggin | 21 | 27 | 5 |
| Kennebec | 34 | 41 | 6 |
| Penobscot | 43 | 49 | 5 |
| York | 47 | 47 | 0 |
| Cumberland | 99 | 101 | 2 |
| **State** | **342** | **455** | **89** |

The other 24 are live cards that join the tab. `coverage-audit.js` counts "clubs" a little wider, so its numbers run higher (Washington 5 now, Piscataquis 5, Waldo 8). New cards by kind: 34 clubs and camps, 29 sports, 15 music, dance, theater and art, 8 nature and science, 3 swim. About 30 of the 89 are summer camps, not year-round programs: that is much of what these counties have.

## What is here

| File | What |
|---|---|
| `live-card-changes.json`, `apply-cards.js` | 151 field changes on 41 live cards, each with its old value. **No pins needed. Do this first.** |
| `places-1-dated-first.json` | 22 programs with a January or February 1 to 2 date |
| `places-2-downeast-and-north.json`, `places-3-inland.json`, `places-4-midcoast.json` | 30, 21 and 16 programs, strongest first |
| `apply-tests.js` | one search test loosened, one added. Run it with the first batch of places |
| `sign-up-dates.md` | every date found, soonest first |
| `pins.md` | every address and what to pin |
| `evidence.json`, `evidence-by-hand.json` | words for `tools/recheck.js add`. They came through a page reader that sometimes condenses, so a refusal may only mean wording; the second file is for lines to check by opening the page |
| `held.md`, `held-with-facts.json`, `calls.md`, `refusals.md` | what was left out and why, lists walked, every judgment call and refusal |

Fields that start with `_` are notes. `add-places.js` leaves them out.

**Test result.** On a copy with stand-in pins, all of it went in and `node tools/check.js` ended `All clear. Preview, then publish.`, with all 993 search tests passing. Not done: `build-near.js`, `build-drive.js`, `recheck.js add` (this session's shell can't reach the web), the season check on live ski conditions, and looking at the pages in a browser.

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/me-sports-classes-dec-30`, then `git checkout origin/research/me-sports-classes-dec-30 -- tools/research-me-sports-2026-12-30`.
3. **Live cards.** `node tools/research-me-sports-2026-12-30/apply-cards.js`. It skips and prints any field that has changed since. `node tools/check.js`, preview, publish on All clear. The check will ask for a second look at the town intros for Camden, Rockport and Farmington and the homeschool topic, because a card they mention changed.
4. Pins for `places-1-dated-first.json`: `node tools/local-pins/lookup.js me --find "<name>" --town <town> --address "<_address>"`. Every `ll` is null. 11 records in all carry `"pa": 1` because the page names only a field, school or town. Leave out any you can't put in the right town, and say so. No Google data.
5. `node tools/add-places.js places.js <file with pins>`, `node tools/research-me-sports-2026-12-30/apply-tests.js` (once), `node tools/build-near.js`, `node tools/build-drive.js`, `node tools/why-go.js --accept` with the names, `node tools/recheck.js add` with the evidence for those names, `node tools/listed-places-sql.js`, `node tools/check.js`. Preview, publish, `node tools/verify-live.js`.
6. The other three files the same way, downeast and north first.
7. Dated sentences lapse by themselves (`xt`). If this runs after a date has passed, nothing needs taking out by hand.
8. The Maine trip list SQL follows whatever the owner has already said about it; ask if it isn't settled.
9. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

`tools/research-nh-sports-2026-12-26` brought in the `xv` field; four live cards here use it (Bigrock, Lakewood Theater, Belfast Curling Club, Piscataquis County Ice Arena), and nothing else is needed for it.

## Soonest dates

- **January 1:** sign-up opens for Camp Beech Cliff vacation camps (Mount Desert), Nichols Day Camps (Sedgwick) and Hart-to-Hart Farm (Albion).
- **January 2 to 3:** Saddleback kids' programs and Quarry Road Learn to Downhill start (Rangeley, Waterville).
- **January 4:** Quoggy Jo's after-school ski meeting, 5:30 pm (Presque Isle). Summer sign-up opens at Tanglewood and Blueberry Cove, 7 pm. Wrestling starts in Baileyville. Winter soccer starts in Ellsworth and Waterville. Bath Y classes start.
- **January 5 to 10:** theater classes in Damariscotta, dance in Milbridge (7), Fields Pond vacation camp sign-up (8, noon), homeschool ecology day in Jefferson (8), Bigrock Rockers (9), free futsal's paid clinic in Lewiston (9), Bethel's Sunday Nordic (10), free ski club at Hidden Valley (10).
- **January 11 to 27:** Greenland Point sign-up (11, 9 am), Camp Natarswi sign-up (13, 9 am), homeschool labs in Blue Hill (13 and 27), CREA Camp lottery (25 to February 2).
- **February:** Chop Point and Camp Mummichog open the 1st, Fields Pond summer camps the 5th, Girls on the Run lottery the 15th, Beech Cliff summer the 16th.

## Wrong on the live site now (fixed by step 3 unless it says otherwise)

- **Three kids' camps are filed under Camping, beside the campgrounds:** Bryant Pond 4-H, Greenland Point 4-H and Hog Island Audubon. They went live December 30 with type `camp`, which means campground here. Changed to `group`.
- **Greenland Point's tip** says sign-up opens January 11, with nothing to take it down afterward.
- **Norway Recreation** lists Little Hoop Stars and 4-H crafts, which the town page no longer has. It misses free after-school skating and the 2027 baseball and softball sign-up that is open now.
- **The Center Theatre's** price line still has two December films.
- **Titcomb Mountain** says its Monday Nordic starts January 4. The hill was still closed on December 31 with all programs on hold.
- **Camden Snow Bowl** still lists the December 26 to 30 lessons.
- **Search, not fixed here:** "skiing" from Mars Hill puts Bigrock 22nd, and from Rangeley puts Saddleback 23rd. "Ice skating" from Dover-Foxcroft puts the county ice arena 20th. The same happens on `main` without this work. It looks like the big hills' and rink's cards rarely use the plain word people type. Worth its own look before ski season is over.

## Edge-case calls

- **Summer and overnight camps** are in because these counties have little else, nearly all from nonprofits or 4-H. The dearest: New England Music Camp ($3,900 for two weeks), Moose River Outpost ($2,045), Hurricane Island ($1,750). Each says it has aid.
- **Businesses:** two gymnastics gyms, two jiu-jitsu gyms, two dance schools and a farm camp. Each posts ages, a schedule or season and an address.
- **Gracie Fighter Caribou** teaches kids chokes and joint locks, and its card says so.
- **Clubs in tribal communities:** Sipayik, Indian Township and Maliseet. The Maliseet page says it is for Native youth, so the card says that and gives the number. The other two have no posted hours, so their cards say to call.
- **Religious camps** (Fair Haven, Moose River Outpost, Baptist Park, Friends Camp) say what they are in plain words.
- **Hunter safety** at Bryant Pond and Greenland Point starts at age 10, and the cards say so.
- **After-school at public schools:** Farmington's 21st Century Kids is in because a nonprofit runs and enrolls it.
- **Civil Air Patrol** cadet squadrons in Trenton and Presque Isle are in as plain facts.
- **One card or two:** Hidden Valley, the Bath Y's swim team and the Machias swim club each have a card beside their building's, because each has its own sign-up.
- **Last year's dates and prices** carry their year. Dates printed without a year were used only where the weekday fits 2027.
- **Vinalhaven and North Haven** cards carry the ferry field `bo`.
- **Maine Mystics' free Saturday soccer** is outdoors and has no end date on its page. Check that it runs in deep winter.
- **Hearty Roots** (Bremen): the page says only "campus grounds in Bremen", so treat the road in `_address` as unproven.

## Weakest picks: drop these first if you want fewer

Oxford Hills Athletic Boosters (one 2025 notice), Brewer Soccer Club, Moose River Outpost, Maine Media Summer Academy, Down East Teen Leadership Camp (no 2027 date), Island Sail (newest season 2025), Boreal Theater (no 2027 camp yet), ArtWaves (one camp at a time).

## Held

- **CVA weekend ski program** (Carrabassett Valley): open sign-up, but $2,495 a season. Owner's call.
- **Auburn-Lewiston Civil Air Patrol:** its page wouldn't open the second time. One look settles the meeting time.
- **City Lights North** (Farmington): nothing newer than July 2025.
- **Jefferson Sports Association:** nothing newer than 2022.
- **Come Boating** (Belfast): youth rowing is suspended.

## Not reached, for a next round

A second round was planned for Somerset, Piscataquis and Franklin and was dropped when the owner asked to finish up. Leads that are one step from a card:

- **Open in a browser:** Penquis Youth Hockey (Dover-Foxcroft, the best Piscataquis lead; it refuses automated reads, so a person has to look), Lincoln Little League, Windjammer Basketball (Camden; spring sign-up has opened in January), Bagaduce Music (Blue Hill), Friends Camp's 2027 dates and prices (pictures on its page), Islesboro Community Center.
- **One phone call:** Machias Civil Air Patrol, Orland Karate, Lubec Lego Club, Calais dance class, The Game Loft (Belfast), tae kwon do and dance at Friends of Community Fitness (Guilford).
- **Look again in early January:** the $10 Sunday Nordic program in Turner (Maine Outdoor Wellness Center).
- **Lists not walked:** Maine Summer Camps directory pages 2 to 14, the Maine Arts Commission directory, the chambers of Oxford Hills, Bethel, Belfast, central Aroostook and Houlton, Little League's league finder, and Thomas School of Dance (Bangor, Dexter, Unity).
- **Searched and thin:** no studio, dojo, gym or music school with its own site turned up in Franklin, Oxford's north, Somerset outside Pittsfield, or Piscataquis outside Guilford. More searching there is unlikely to pay.

## Sites

- **Refused, all by robots rules but one:** penquisyouthhockey.com, lcocmaine.org, maineskaters.com, mainelegendsfc.org, thebirdofthecircus.com, butstilliamone.org, dailybulldog.com, outrightla.org (bot check), plus single pages at cobscookinstitute.org, greeneyouthathletics.com, oxfordhillsathleticboosters.org, deerisleyachtclub.wildapricot.org and gomotionapp.com. None is new for the PC; they refused the cloud reader.
- **Never link:** partnersinthearts.org (Presque Isle) now shows gambling pages.
- **Same name, wrong place:** Hartland Christian Camp is in California.
