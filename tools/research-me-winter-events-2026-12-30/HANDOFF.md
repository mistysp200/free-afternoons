# Maine winter events, quieter counties: hand-off for a PC session

Made December 30, 2026, from `main` at `1daf582c`. Nothing here is live and `main` was not touched. 85 new events, 9 new places, and 5 small fixes to live events. 4 more are written and waiting on snow or a phone call.

| Stage | What | Needs |
|---|---|---|
| 1 | 73 events at places already live, soonest first, and 5 live-event fixes | nothing, no pins |
| 2 | 9 new places and their 12 events | pins |
| Later | 4 events in `events-recheck.json` | one look each, reasons in `_recheck` |

**Soonest:** four First Day hikes on January 1 (Camden Hills, Holbrook Island, Bradbury Mountain, Two Lights). If Stage 1 goes up after that, they and any other past date drop out by themselves.

## Count by county

Live events still to come, counted with `coverage-audit.js`.

| County | Before | After stage 1 | After stage 2 |
|---|---|---|---|
| Piscataquis | 19 | 23 | 24 |
| Somerset | 27 | 27 | 28 |
| Washington | 27 | 27 | 31 |
| Franklin | 32 | 39 | 39 |
| Waldo | 35 | 46 | 46 |
| Knox | 38 | 43 | 44 |
| Sagadahoc | 43 | 52 | 52 |
| Oxford | 44 | 46 | 47 |
| Aroostook | 46 | 50 | 50 |
| Lincoln | 49 | 56 | 57 |
| Hancock | 59 | 63 | 64 |
| Androscoggin | 60 | 73 | 75 |
| Kennebec | 75 | 79 | 79 |
| Penobscot | 86 | 87 | 87 |
| York | 93 | 93 | 93 |
| Cumberland | 229 | 231 | 231 |

Somerset and Washington barely moved. Their readable calendars are used up until towns post January and February dates.

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/me-winter-events-dec-30`, then `git checkout origin/research/me-winter-events-dec-30 -- tools/research-me-winter-events-2026-12-30`. Below, `E` stands for that folder; type the full path.

**Stage 1**

3. `node E/apply-cards.js` (expect `fields changed: 5`).
4. `node E/trim.js`. It takes out classes that have already started, so nobody is sent to a class under way.
5. `node tools/add-events.js events.js places.js E/events-stage1.json` (73 on December 30, fewer later).
6. `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.

**Stage 2**

7. `node tools/local-pins/lookup.js me --file E/lookup-places.json`. Copy each sound pin into `ll` in a copy of `E/places.json` (keep it in `research/`). `_pin` says what to pin. An approximate one gets `"pa": 1`. No Google data, and never type a pin by hand. Drop a place with no sound pin, and its events are skipped by themselves.
8. `node tools/add-places.js places.js <your copy>`, then `node tools/add-events.js events.js places.js E/events-stage2.json` (12).
9. `node tools/build-drive.js`, `node tools/why-go.js --accept`, then `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.
10. `node tools/listed-places-sql.js`, so trips work at the new places. Running that SQL needs the owner's own yes.

At the end, add a Done section to the end of `AGENDA.md` and tell the owner the counts, what was left out and any site that refused.

**Test result.** Run on a copy of `main` at `1daf582c`: Stage 1 alone, then Stage 2 on top with stand-in pins at town centers. Both ended `All clear. Preview, then publish.` Not run in the cloud: `lookup.js`, `build-drive.js`, `verify-live.js`. The sled dog race's place has no "sled" in its name on purpose: with it, a search for "sledding" pushed Pineland Farms down and failed.

**How well checked.** The first 64 finds were read again by a second reader. The 35 found in a browser were read once. A second look at the Lincolnville library, the Northeast Harbor lunches and Fort Kent's free ski lessons agreed.

## Live events to look at

Fixed in `card-fixes.json`: Can-Am Crown now names its three start times; Owls Nest gains 7 mornings to March 17; Babytime, Minecraft Mondays and Kids Movement Morning gain a date each.

Not changed, needs a look:

- **Mt. Abram, WinterKids Family Day, January 24:** the mountain is closed for repairs after the Christmas Day storm, with no reopening date. The February 17, 18 and March 7 days there hang on it too.
- **Black Mountain, Saturday and Sunday tubing and Free Ski Nights:** the hill hadn't opened as of December 29.
- **Titcomb Mountain:** not open yet on December 30. Its card already says so.
- **Healthy Kids Playgroup, Thomaston library (first Mondays):** not on the library's own calendar for December 7 or January 4.
- **Littles Library Hour, Peavey library, Eastport (Tuesdays at 11):** the library's site gives no day or time. One call settles it: 207-853-4021.

## Calls made, for the owner to see

- **Snow-dependent listings:** Sugarloaf's new tubing hill gives hours but no price or closing date, so the text says to check. Titcomb's vacation week is in for the same reason.
- **Camps:** overnight camp weeks go on the camp's card, not in the events list. Only day camps and Hog Island's family week are events.
- **Maine Homeschool Convention, Rockport, March 18 to 20:** run by a Christian homeschool group. In, because the homeschool page already names it.
- **Bumps & Babies, Belfast:** a support group for parents of little ones, not a playgroup. The text says so.
- **PACC day program, Dover-Foxcroft:** $100 a day and no hours posted. In, because it covers February and April vacation.
- **Titcomb's two championship weekends:** in as races to watch. No start times yet.
- **Winterport library, Littles and Paws for Tales:** weekly and monthly dates carried on from November and December; January's calendar wasn't up. That Paws for Tales has a dog comes from its name.
- **Fort Kent free ski lessons:** the calendar says only "JYP Ski", read as the Jalbert Youth Ski Program.
- **Cobscook Institute co-op and teen club:** cost and sign-up weren't readable, so the text says to call first.
- **Wilderness Sled Dog Race, February 6:** hung on last year's start line in Greenville. The text says to check the race site that week.
- **WW&F specials (spring to October):** days are set, times aren't. The text gives last year's times and says so.
- **Biddy Ball, Augusta:** listed at Buker, played at Cony High School. The text says so.
- **Cut:** after-school care in Lewiston and Tenants Harbor, a teen D&D group that meets away from the library, a snowmobile club supper, and residents-only swims and gyms.

**Weakest picks:** Bumps & Babies, Border Riders' vintage race (no time yet), Evening Open Swim (Dover-Foxcroft), Safe Sitter (Lewiston).

## Held, with the best dates to look again

- **About January 7 to 12:** Mt. Abram race; Camden Snow Bowl tubing and its February 15 to 19 ski week; Jesup library's January list; Rangeley Snodeo (January 29 to 31).
- **Mid January:** Somerset SnowFest (February 13 to 20); Oakland's kids' ice fishing (likely February 7); Fields Pond WinterFest; Norway Snowshoe Festival; Bath Winterfest; Katahdin Snowdown; state parks' Winter Family Fun Days and the state derby list, both still showing 2026 or empty.
- **About February 1:** Sugarloaf's and Saddleback's February vacation schedules; Sunday River; Lewiston, Auburn and Augusta rec for vacation camps; Moosestompers in Houlton.
- **March 1:** sugarhouses for Maine Maple Weekend, March 27 and 28.

The rest, with reasons, is in `left-out.md`.

## Not reached

Research stopped on December 30 at the owner's word. Never opened: Limestone, Van Buren and Madawaska town pages; Gould Academy; Strong library; Millinocket's town calendar; the Northern Timber Cruisers; China's two libraries; stocktonspringslibrary.org; Titcomb, Waldo County Y and Augusta calendars past January.

## Sites that refused

- **norwaysavingsbankarena.com** (Auburn's rink): 403. Add it to `tools/refused-hosts.json`.
- **lakegeorgepark.org** and, once, **cobscookinstitute.org's calendar:** robots file unreadable. Cobscook's opened in the browser.
- **The tri-town rec page** (East Millinocket and Medway) asks for a Google sign-in.
- **maine.gov** refuses the PC's scripts, but opened in the cloud browser.

## Worth adding to the weekly scan

Probe the feed type first: lincolnvillelibrary.org, whrl.org (Milbridge, looks like tribe), fortkentoc.org/events (shows the reader's own time zone), cobscookinstitute.org, waldocountyymca.org/events, business.piscataquischamber.com/events, saddlebackmaine.com/events, sugarloaf.com/events, augustame.myrec.com. Augusta's list also shows private birthday bookings by family name: never copy those.

## Files

| File | What |
|---|---|
| `events-stage1.json`, `events-stage2.json` | 73 and 12 events, soonest first. Fields starting with `_` are notes; the add script leaves them out. `_by` is a class's first day |
| `events-recheck.json` | 4 events written and waiting; `_recheck` says on what |
| `places.json`, `lookup-places.json` | 9 new places, `ll` empty; the form `lookup.js` takes |
| `card-fixes.json`, `apply-cards.js`, `trim.js` | the live-event fixes and the two small scripts |
| `left-out.md` | calendars read, leads held, refusals |
