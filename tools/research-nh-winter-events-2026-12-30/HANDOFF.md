# New Hampshire winter events: hand-off for a PC session

Made December 30, 2026. Nothing here is live and `main` was not touched. Built against `main` at `1daf582c`; Stage 1 was tested again on `0462e183`, after the Maine events went up, and passed.

The ask, in the owner's words: "Flesh out areas that are thin etc". Later the same day: "let's finish existing research and then throttle back and focus on getting the site up to date". So the search stopped there, and what wasn't reached is listed below.

**211 events and 10 fixes to events already live.** Every event was read at its source and read again by a second reader, except three from Keene Recreation (toddler gym, water park trip, Nerf wars) and four ELMM Center vacation days, which were read once off the page or the flyer.

| Stage | What | Needs |
|---|---|---|
| 1 | 10 fixes to live events, then 177 events at places already live | nothing |
| 2 | 13 events at places in the two waiting New Hampshire batches | those batches |
| 3 | 8 new places, then their 21 events | pins |

## Upcoming events by county, counted for December 31

From `tools/coverage-audit.js` on a copy. "All three" also includes the waiting batches, and uses stand-in pins.

| County | Now | After Stage 1 | All three |
|---|---|---|---|
| Coos | 33 | 38 | 38 |
| Sullivan | 42 | 44 | 44 |
| Carroll | 50 | 78 | 82 |
| Grafton | 53 | 79 | 96 |
| Belknap | 54 | 85 | 85 |
| Cheshire | 65 | 100 | 103 |
| Merrimack | 71 | 108 | 118 |
| Strafford | 78 | 88 | 91 |
| Hillsborough | 127 | 127 | 127 |
| Rockingham | 136 | 138 | 138 |
| **State** | **709** | **885** | **922** |

**Coos and Sullivan are still thin.** Their winter carnivals, ice derbies and most library calendars had no 2027 dates up. See "Where to look next".

## Soonest dates

- **December 31:** Glo Party at Cranmore, torchlight parade at Black Mountain, fireworks at Waterville Valley, free skate in Wolfeboro, public skating in Concord. `add-events.js` leaves out any that have passed.
- **January 1 and 2:** UNH women's hockey with a skate after the game, skating in Wolfeboro and Laconia, puzzle race in North Conway, story time in Gilmanton, tree walk and paper quilling at Prescott Farm.
- **January 4 to 8:** Keene learn to skate, Gilford and Lebanon story times, Newport's preschool drop-in, Keene toddler gym. Makers Mill's three classes (Stage 2) close sign-up January 4.

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/nh-winter-events-dec-30`, then `git checkout origin/research/nh-winter-events-dec-30 -- tools/research-nh-winter-events-2026-12-30`. Below, `E` stands for that folder; type the full path.

**Stage 1**

3. `node E/apply-events.js` (expect `fields changed: 19 removed: 1 skipped: 0`). A field changes only if it still holds the value this was written against. It must run before step 4.
4. `node tools/add-events.js nh/events.js nh/places.js E/events-stage1.json` (177, fewer once December 31 has passed).
5. `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.

**Stage 2**, once `research/nh-trails-preserves-dec-25` and `research/nh-sports-classes-dec-25` are in

6. `node tools/add-events.js nh/events.js nh/places.js E/events-stage2.json` (13). An event whose place is missing is skipped by itself. Hosts: Treehouse Gymnastics, Campion Rink, Owl Brook, Makers Mill, Grey Rocks, Broken Ground Trails, Jim Hill River Walk.

**Stage 3**

7. `node tools/local-pins/lookup.js nh --file E/lookup-places.json`. Copy each sound pin into `ll` in a copy of `E/places.json` (keep it in `research/`). `_pin` says what to pin. The Preserve at Chocorua carries `"pa": 1`. No Google data, and never type a pin by hand. Drop a place with no sound pin; its events are then skipped.
8. `node tools/add-places.js nh/places.js <your copy>`, then `node tools/add-events.js nh/events.js nh/places.js E/events-stage3.json` (21). First dates: January 2 (Dartmouth women's hockey) and January 3 (UNH women's basketball).
9. `node tools/build-drive.js`, `node tools/why-go.js --accept`, then `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.
10. `node tools/listed-places-sql.js nh`, so trips work at the new places. Running that SQL needs the owner's own yes.

At the end, add a Done section to the end of `AGENDA.md` and tell the owner the counts, what was left out and any site that refused.

**Test result.** On copies of `main`, each of these ended `All clear. Preview, then publish.`: Stage 1 alone; Stages 1 and 3 without the waiting batches; all three stages on top of both batches' places. Not run in the cloud: `lookup.js`, `build-drive.js`, `verify-live.js`, and the pages in a browser. The sports batch's own live-card changes were not part of the test.

## Wrong on the live site now (step 3 fixes all of these)

- **Whitefield library:** Pre-K Stories & Play and Toddler Tales & Tunes do run on December 31, though both are marked off. The library is closed Tuesday, January 5.
- **Cheshire Children's Museum:** Noon Year's Eve shows as all day. It runs 11am to 1pm.
- **Cranapalooza, Cranmore:** stops at January 9, but goes on January 16, 17, 23, 30 and February 6. It's at the ski area's Fairbank Lodge, not the tubing park.
- **Gafney Library, Wakefield:** January 22 is story time, not music.
- **Remick Museum, Tamworth:** the March 20 open house is listed twice.
- **ELMM Center, Winchester:** bowling, the valentine dance and the Tiny Riot party show as all day and now have hours. The five vacation days were one all-day record and are now one a day.

**Look again, not changed:**

- **The Vets, Franklin:** the card says skiing from January 2. Its events page says it expects to open January 9.
- **Bill Koch League, Great Glen:** live dates stop at February 21. The events page says Sundays to March 7.
- **Boscawen library's January sheet:** its weekdays wouldn't read, so the live LEGO and story time days weren't confirmed.

## Calls made, for the owner to see

- **College games (16 records):** mostly women's teams, or a women's game with the men's right after. UNH hockey sits on the live card "Public Skating at the Whittemore Center (UNH)", because it's the same building. A plainer name for that card would read better.
- **Classes and day camps with a fee** are in when anyone can sign up for one session. Concord, Bow, Keene and Jaffrey show higher prices for people from other towns, and the cost line says so. Seats left couldn't be checked for Concord, Bow or Barrington.
- **Black Mountain camp, Jackson,** is $599 for four days plus lift tickets. It's on the page as posted.
- **No year on the page, dated by weekday:** Cannon's Family Fun Night (February 20) and MoCo's Magic Toy Shop (January 17).
- **MoCo's April camp:** the page says "April 26 to May 30". Listed as April 26 to 30, the vacation week.
- **Friday Family Fun Night, Waterville Valley,** starts February 5 here. The January 29 listing contradicts itself.
- **Shamrock Shenanigans, Gunstock:** the calendar says March 17 and the text says 18. Listed on the 17th.
- **Gilford's Home School Club:** the text says it ends at noon, the calendar 12:30. Listed as noon.
- **Prescott Farm's homeschool Fridays** from February 5 are one listing with prices from $15 to $25. January was already live.
- **Moonlight Princesses, Concord,** is an unofficial tribute show, and the text says tribute.
- **Hall Memorial Library** is in Northfield, so its four events count for Merrimack County.
- **Fairs for 2027** (North Haverhill, Sandwich, Hopkinton, Deerfield, League of Craftsmen) carry 2026 prices only where the text says so.

**Weakest picks, drop these first if you want fewer:** Valentine Craft Fair (Jefferson), Runs 'n' Roses and Sweets on Snow (Gunstock), Heart & Soles 5K (Keene), Go Group and Magic night (Conway), Birdfeeder Watching (Hebron), Winter Navigation (Prescott Farm).

**Dropped or held:** four dropped (a social with background music in Tuftonboro, popcorn day in Gilford, a plain 5K in Claremont, an adults' ski dinner in Wolfeboro). Five are written up in `held.json` with what would settle each: Workout with Baby (Lebanon), Puzzle Palooza (Colebrook), softball for grades 7 to 12 (Haverhill), Meister Cup under 8 (Gunstock), and the robotics event at Bedford High.

## Sites that refused

Stopped at each one, no workarounds. Add to `tools/refused-hosts.json`: `community.forestsociety.org` (browser check), `hop.dartmouth.edu` (security check in a browser; some pages open to a reader), `webtrac.concordnh.gov`, `teamup.com`, `attitash.com` and `waitingroom.snow.com` (robots rules), `prod5.agileticketing.net` single-event pages (bot check; its list page opens).

Could not be read, which may not be a refusal: Fish and Game's event calendar, hopkinscenter.dartmouth.edu, fortat4.org, hamarena.com's calendar.

**Slow spot:** the page reader has its own hourly allowance, shared with the day's other research. It ran out several times.

## Where to look next

**Not reached, in Coos and Sullivan first:**

- Sullivan: Fiske (Claremont), Abbott (Sunapee), Olive Pettis (Goshen), Miner (Lempster), Shedd (Washington), Libbie Cass (Springfield) and Stowell (Cornish) libraries; Charlestown and Grantham recreation; Mount Sunapee events; both opera houses.
- Elsewhere: Laconia, Meredith and Alton recreation, Wright Museum, Castle in the Clouds, Winnipesaukee Playhouse, Concord and Somersworth Ys, New London, most small Cheshire libraries, Monadnock Conservancy.

**Best leads, with a date:**

- **Now:** Hopkins Center's free HopStop days, January 23, February 28, March 6 and May 15. Only the start times are missing. Box office page or a phone call.
- **January 4:** Family Resource Center toddler time, Berlin and Littleton (frc123.org); Whitefield, Berlin and Conant library calendars.
- **January 20 to 31:** Newport Winter Carnival (February 9 to 14, day by day), Bretton Woods and Mount Washington Valley vacation weeks, Dartmouth's Winter Carnival, Concord's Ski the Beav (January 30).
- **One phone call each:** Berlin Recreation open gym, weekdays 1:30 to 4:30 (603-752-2010); Nordic Nights at Bretton Woods, February 27 and 28, no year on the page (603-278-3322); ELMM Center's Nerf nights and Baby Rave (603-239-4316).
- **Missing place:** Kanc Ski Area, Lincoln's town-run hill, isn't on the site.

**Add to the weekly scan** (probe the feed first):

- Lebanon Public Library: `https://leblibrary.libcal.com/ical_subscribe.php?src=p&cid=17790`
- Gilford Public Library: Tockify calendar on gilfordlibrary.org/storytimes-events (kids) and /teen-events-reads (teens)
- Hurzeler library, Jefferson: mahlibrary.org/event-calendar/list
- Loon Mountain: loonmtn.com/events

**Monthly by hand, no feed:** Prescott Farm, the RecDesk lists for Keene, Jaffrey, Wolfeboro, Haverhill and Newport, Pop Whalen's rink calendar, Park Theatre, Capitol Center for the Arts.

## Files

| File | What |
|---|---|
| `events-stage1.json`, `events-stage2.json`, `events-stage3.json` | 177, 13 and 21 events, soonest first. Fields starting with `_` are notes; the add script leaves them out |
| `event-fixes.json`, `apply-events.js` | the ten fixes to live events |
| `places.json`, `lookup-places.json` | 8 new places, `ll` empty; the form `lookup.js` takes |
| `held.json` | five records that need one more answer |
| `left-out.md` | every calendar read, leads held, refusals |
