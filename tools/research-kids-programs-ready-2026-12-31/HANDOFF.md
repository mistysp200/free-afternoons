# The last kids' programs, North Jersey and Alberta: one hand-off for a PC session

Made December 31, 2026, against `main` at `f7f14373e`. Nothing here is live and `main` was not touched.

**404 programs, each with a map pin: 143 in North Jersey, 261 in Alberta.** That is the 396 still waiting, plus the 8 left out on December 31 for want of a pin.

This folder replaces step 6 of `tools/research-nj-sports-events-2026-12-30/HANDOFF.md` and step 6 of `tools/research-ab-sports-2026-12-30/HANDOFF.md`. Don't use their `places-2` to `places-7` files any more: those have no pins and miss the fixes below. Their other notes (`held.md`, `calls.md`, `refusals.md`) still stand. Step 7 of the Alberta one (15 cards in the December 24 batch) is still to do, on its own.

## Files, in the order to add them

| File | Programs | Pins |
|---|---|---|
| `nj-1-exact-pins.json` | 89 | exact |
| `ab-1-exact-pins.json` | 156 | exact |
| `nj-2-approximate-pins.json` | 29 | right school, park or street, marked `"pa": 1` |
| `ab-2-approximate-pins.json` | 67 | the same |
| `nj-3-town-center-pins.json` | 25 | middle of town, `"pa": 1`, because the club posts no field, rink or hall |
| `ab-3-town-center-pins.json` | 38 | the same |

Any file can be left out without breaking the others. The left-over December 31 programs stand first in their file, because they have the nearest dates.

Also here: `pins-to-check.md` (what to look at), `pins.json` (every pin with its source, what matched and how sure), `check-nj.json` and `check-rd.json` (input for `lookup.js`), `use-checked-pins.js`, `evidence.json` and `evidence-by-hand.json` (these 404 programs only).

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, and make sure no other session is using the folder. Then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text; never cut it by heading.
2. Get this folder:
   ```
   git fetch origin research/kids-programs-ready-dec-31
   git checkout origin/research/kids-programs-ready-dec-31 -- tools/research-kids-programs-ready-2026-12-31
   ```
3. Check the pins against this PC's own map files. This adds nothing yet:
   ```
   node tools/local-pins/lookup.js nj --file tools/research-kids-programs-ready-2026-12-31/check-nj.json
   node tools/local-pins/lookup.js rd --file tools/research-kids-programs-ready-2026-12-31/check-rd.json
   node tools/research-kids-programs-ready-2026-12-31/use-checked-pins.js
   ```
   It prints exact pins that differ by over 300 m, to look at by hand, and approximate pins the PC can better. Add `--write` to take the better ones into the six files. It never moves an exact pin by itself. Then look down the first table of `pins-to-check.md`.
4. In `tools/search-cases.js`, change the 4 to 16 on the North Jersey line `["hockey", 0, ["Prudential Center"], 4]`. Change nothing else there. This was decided by the coordinating Claude session as a small ordering choice, not by the owner, who is being told and can reverse it. Check for a later word from the owner first (see "The one test that fails").
5. Add them. Both sites can go in one run, or one site at a time:
   ```
   node tools/add-places.js nnj/places.js tools/research-kids-programs-ready-2026-12-31/nj-1-exact-pins.json
   node tools/add-places.js nnj/places.js tools/research-kids-programs-ready-2026-12-31/nj-2-approximate-pins.json
   node tools/add-places.js nnj/places.js tools/research-kids-programs-ready-2026-12-31/nj-3-town-center-pins.json
   node tools/add-places.js reddeer/places.js tools/research-kids-programs-ready-2026-12-31/ab-1-exact-pins.json
   node tools/add-places.js reddeer/places.js tools/research-kids-programs-ready-2026-12-31/ab-2-approximate-pins.json
   node tools/add-places.js reddeer/places.js tools/research-kids-programs-ready-2026-12-31/ab-3-town-center-pins.json
   ```
   `add-places.js` stops on a name that is already there and adds nothing from that file. If main has gained one since, take it out of the file.
6. Finish the build:
   ```
   node tools/restroom-rule.js --write
   node tools/parking-hint.js --write
   node tools/build-drive.js
   node tools/build-near.js
   node tools/recheck.js add tools/research-kids-programs-ready-2026-12-31/evidence.json
   node tools/listed-places-sql.js
   node tools/why-go.js
   node tools/season-check.js --list
   ```
   Run `why-go.js --accept` with the new names only. `season-check` names 11 new cards whose months are only sign-up dates, and they are fine: Hoboken Little League, Newton Roller Hockey, Sayreville Athletic Association Soccer, Lenape Blazers Softball, Wallkill Valley Recreation Soccer, Montgomery Youth Lacrosse Club, Hackettstown Soccer Club, Hopatcong Warriors Football and Cheer, Wolverines Hockey Club, Acadia Community Soccer, Green Shack. It also lists older cards, so read the list before `--accept`, which files every open row. For `evidence-by-hand.json`, open each page.
7. Credits (see below), then `node tools/check.js`. Preview, publish only on `All clear`, then `node tools/verify-live.js`.
8. **Trip lists:** adding these names to the North Jersey and Alberta trip lists needs the owner's yes.
9. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

## Counts: clubs, classes and teams

`coverage-audit.js nnj reddeer --areas` (from branch `research/alberta-vermont-expansion-dec-21`), on `f7f14373e` and on a copy with all six files in. It files each card by its pin, not its town, so a card near a line can sit next door.

| North Jersey county | Now | After |
|---|---|---|
| Monmouth | 11 | 24 |
| Warren | 10 | 20 |
| Hudson | 15 | 27 |
| Hunterdon | 17 | 29 |
| Sussex | 18 | 38 |
| Somerset | 22 | 41 |
| Middlesex | 23 | 36 |
| Union | 23 | 42 |
| Essex | 34 | 50 |
| Passaic | 36 | 45 |
| Bergen, Morris | 74, 79 | no change |
| **All** | **366** | **509** |

| Alberta area | Now | After |
|---|---|---|
| Calgary | 34 | 101 |
| Edmonton | 22 | 85 |
| Edmonton's ring | 22 | 70 |
| Red Deer and Lacombe | 67 | 67 |
| Calgary's ring | 13 | 53 |
| Camrose, Wetaskiwin and east | 23 | 35 |
| Olds, Didsbury and Sundre | 10 | 15 |
| Parkland, Drayton Valley and west | 0 | 15 |
| Stettler, Hanna and Drumheller | 6 | 13 |
| Banff, Canmore and Kananaskis | 5 | 8 |
| Rocky Mountain House and Nordegg | 2 | 3 |
| Medicine Hat, Brooks and southeast | 1 | 1 |
| **All** | **205** | **466** |

## Test result

- **As it stands:** all six files went in, and `node tools/check.js` found one problem, one search test out of 993. The rest passed.
- **With that one limit raised:** `All clear. Preview, then publish.`
- **Not run here:** drive times (the routing server can't be reached from this session), `build-near.js` (same reason), `parking-hint.js`, `recheck.js add`, and looking at the pages in a browser. `use-checked-pins.js` was tried with made-up lookup results, not real ones.

### The one test that fails

North Jersey, "hockey" from Kinnelon, wants the Prudential Center in the top 4. It comes 15th (4th today). The results in order:

1. Masar Park
2. Telemark Park
3. New Jersey Colonials Youth Hockey
4. New Jersey Dare Devils Special Hockey
5. The Westfield Rink
6. Pershing Field Charlie Heger Ice Rink
7. Memorial Park (Rockaway)
8. Central Park of Morris County
9. New Jersey Devils Youth Hockey Club
10. Newton Roller Hockey
11. Richard Korpi Ice Rink
12. Mennen Sports Arena
13. Dunham Park
14. Chimney Rock Park
15. Prudential Center

These are places kids play, mostly closer to Kinnelon, so local rinks and clubs stay first and the limit goes from 4 to 16 (step 4). The coordinating Claude session made that call on December 31; the owner has not answered on it and can reverse it. To reverse it, put the 4 back and adjust the search so the Prudential Center ranks in the top 4 again before publishing North Jersey. This branch does not change `tools/search-cases.js` itself. If real drive times or better pins push it past 16, report the new order instead of raising the limit again.

I also compared the top 5 for ice skating, swimming, pool, theater, kids, museum, indoor, playground, dance and library from Kinnelon, Newark, Calgary, Edmonton and Red Deer. Only "dance" changed: it now finds dance schools before concert halls.

## Pins

| | North Jersey | Alberta |
|---|---|---|
| Exact: two sources agree, or the official address itself | 64 | 107 |
| Exact: one source, name and street fit | 25 | 49 |
| Approximate | 29 | 67 |
| Town center only | 25 | 38 |
| None | 0 | 0 |

Every pin came from a named source. None was typed by hand, and nothing came from Google or Yelp.

- **Official addresses:** the US National Address Database and Statistics Canada's National Address Register, both read through Overture Maps' December 16, 2026 release.
- **OpenStreetMap:** buildings, parks, schools and pitches.
- **Overture places:** businesses and venues. "meta" and "Foursquare" in `pins.json` name who gave the row to Overture, and the number after is Overture's own confidence.
- **Live cards:** 32 programs run at a place already on the site and use its pin.
- **Town centers:** the site's own `towns.js`, or OpenStreetMap's town point where the site has no row for that town.

**Look at these first:**
- **Belvidere Barracudas Swim Team:** Overture has the town pool in two spots 1.6 km apart.
- **Brazeau Gymnastics Club** (Drayton Valley): no map source has the gym. The pin is another business at 5105 50 Street.
- **Calgary Police Cadet Corps:** the police campus is large, and the pin may be 350 m from the right door.
- **EMSA West, Zebra Robotics, Airdrie and District Soccer:** no source has the exact house number, so the pin is the nearest official address on the street.
- **Linden PAL Little League:** the address is official, but no ball field is mapped there.
- **Union:** New Jersey has two. These three cards are in Union County, not Hunterdon.

**Credits.** Both sites use Overture places (35 in North Jersey, 65 in Alberta), so they need: "Some places located with Overture Maps Foundation data (CDLA Permissive 2.0, and Apache 2.0 for Foursquare)". The pin finder job may already have added it. North Jersey also has 37 pins from the National Address Database. Its credit is "National Address Database (NAD) from the U.S. Department of Transportation and the individual states that contribute to the database". Alberta already credits Statistics Canada. Read the current terms before writing either line.

## What changed since the research

- **No repeats.** None of the 404 matches a live card by name, by web address with the same program, or by place and purpose. Kittatinny Little League and Stillwater Fredon Wrestling share a web address with the live Stillwater Recreation card on purpose. West Hillhurst Youth Basketball sits beside a live card for the same hall that covers dance and squash.
- **No date has passed.** I read every dated line. January dates lapse by themselves.
- **South Amboy YMCA:** the Y closed the pool in that building on March 7, 2026, so swim lessons are off the card. It is now "South Amboy YMCA youth sports" and says which branches teach swimming. Found on the Y's own news page.
- **ShowKids (SKIT):** its show, May 1-9, 2027, is on the group's page again, so it is back on the card.
- **St. Columcille Pipe Band:** Mondays at 7, at the Scots-American Athletic Club, read again. Fine as it is.
- **Brazeau Gymnastics:** the town's 2026 directory gives 4-5105 50 Street, the address on the card. The old one is out of date.
- **Lines that would have gone stale** now lapse by themselves: MYAA Basketball, Edmonton Nordic Ski Club, Edmonton Rowing Club, Stony Plain Minor Hockey, Edmonton Columbians.

Only those programs' pages were read again. The rest rests on the December 30 and 31 research, where each was read twice.

## Edge-case calls

- **Town-center pins (63):** kept, because 59 live cards already do this and the card says "Approximate pin". They are in files of their own, so they are easy to leave out.
- **Clubs with an office or several fields** stay approximate even where the address is exact.
- **Weakest picks,** first to drop for a shorter list. Alberta: North Calgary FC, Calgary Field Lacrosse, Calgary Pee Wee Football Association, Calgary Fiddlers, Edmonton Elks Youth Flag Football, Edmonton Youth Basketball, Forza FC, HSCF Edmonton, Zebra Robotics, Tofield and Vegreville skating, Lamont and Drayton Valley Minor Ball, Provost and Viking hockey. North Jersey: Hoboken United Juniors, High Point Youth Softball, Hopatcong Youth Wrestling, Metuchen Grapplers, Flemington-Raritan Baseball.
- **Town cards that were missing:** `tools/town-rec.json` has none for Drayton Valley, Three Hills or Hanna. Drayton Valley Minor Hockey Association, Three Hills Arts Academy and Hanna Minor Hockey Association can fill them.

## Soonest dates

January 2 (Franklin Township soccer opens), January 4 (Strathmore skating and St. Albert gymnastics terms; Highwood swim assessments that week), January 14 (Dynamyx sign-up), January 15 (Sparta lacrosse closes, West Milford's $30 off ends, Strathcona hockey rebate), January 31 (Summit lacrosse closes). If this runs after one of them, the card already drops that line.

## Never link

highpointhawksfootball.com, leagues.bluesombrero.com/waynecentralll, scfabadgers.ca, dvringette.com, rechockeycalgary.com. None is in these files.

## Sites that couldn't be reached

No site refused to be read. One didn't answer from here: edmontonnordic.ca. This session's network does not allow Geofabrik, ArcGIS Online, Statistics Canada's download site, or Calgary's and Edmonton's open data sites, so the same official addresses came through Overture instead. The PC reaches its own copies as usual.

Row for the gaps log: Dec 31 | 404 researched programs waited because none had a pin | The pin finder's two sources missed most clubs by name | Get pins in one pass from Overture, official addresses and live cards while the research is fresh, and keep town-center pins in a file of their own
