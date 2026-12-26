# Alberta trails and natural areas: hand-off for a PC session

Research date: December 26, 2026. Nothing here is live and `main` was not touched. Built and tested on `main` at 1daf582c8.

The ask, in the owner's words: "How about cloud research to get other regions up to standard?" and "background research is what I wanted keep at it". Earlier: "we are leaving out way too many preserves and public lands" / "not to say all of them are great for families, but we need the ones that are".

**Use this after the waiting Alberta batch** (`tools/research-ab-thin-2026-12-24`, branch `research/ab-thin-areas-dec-24`) is in and published. Nothing here repeats it or anything live. It can go before or after the events and food batch (`research/ab-events-food-dec-25`); see step 4 for the one park both have.

## What it does

185 new places, 173 of them trails. Alberta goes from 103 trail listings (148 with the waiting batch) to 321.

| Area | New places | Trails: live, with the waiting batch, after | Places to visit after |
|---|---|---|---|
| Banff, Canmore and Kananaskis | 55 | 13, 28, 81 | 137 |
| Edmonton's ring | 31 | 16, 21, 50 | 183 |
| Calgary | 29 | 10, 21, 47 | 223 |
| Calgary's ring | 28 | 12, 12, 36 | 111 |
| Edmonton | 13 | 2, 10, 22 | 152 |
| Red Deer and Lacombe | 9 | 20, 20, 26 | 191 |
| Camrose, Wetaskiwin and east | 8 | 5, 5, 13 | 64 |
| Stettler, Hanna and Drumheller | 7 | 11, 11, 20 | 92 |
| Parkland, Drayton Valley and west | 3 | 2, 4, 8 | 56 |
| Olds, Didsbury and Sundre | 2 | 5, 5, 7 | 44 |
| Rocky Mountain House and Nordegg | 0 | 7, 11, 11 | 34 |

The first column goes by the owner's page; the site counts a place under its nearest hub, so rows can differ by one or two.

## Files

| File | What |
|---|---|
| `1-banff-kananaskis.json` to `10-parkland-drayton.json` | 183 places, strongest first in each file |
| `in-place.json`, `in-place.js` | 2 more places whose names already hold a line in `reddeer/places.js` as old names (step 5) |
| `pins.md` | every address or landmark, and where the pin goes. 69 have a point printed on or linked from the official page (`_coords`) |
| `fixes-ab.json`, `apply-fixes.js` | 32 changes to 19 cards already live or in the waiting batch. A field changes only if it still holds the value this was written against |
| `apply-search.js` | one search fix, explained below |
| `evidence.json` | exact words, in the form `tools/recheck.js add` takes |
| `evidence-by-hand.json` | paraphrases, and facts that aren't hours, cost or parking |
| `held.md` | what was looked at and left out, with why. "Not opened" means nobody looked yet |
| `held-with-cards.json` | 19 of those with their full card, ready if the reason goes away |
| `calls-and-refusals.md` | edge cases, cards to look at by hand, sites that would not open |
| `reader-notes.md` | each reader's notes: lists walked, doubts, sources |

Fields that start with `_` are notes for you. `add-places.js` leaves them out. 173 places were read by one reader and checked by a second. Read once only: the 10 places with `"_second": false`, and the two Glenbow Ranch cards (the foundation's site put up a browser check on the second visit).

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/ab-trails-natural-areas-dec-25`, then `git checkout origin/research/ab-trails-natural-areas-dec-25 -- tools/research-ab-trails-2026-12-26`.
3. **Fixes first.** `node tools/research-ab-trails-2026-12-26/apply-fixes.js ab` (expect `fields changed: 32 skipped: 0` once the whole waiting batch is live). The one that matters most: the waiting **Lower Kananaskis Lake** card says open all year, and its owner opens that lot only December 1 to March 31. If the pre-launch fixes (`research/prelaunch-fixes-dec-25`, Part 3) already changed one of these fields it prints SKIP: read both and keep the newer fact.
4. Pins, one file at a time, in number order: `node tools/local-pins/lookup.js reddeer --find "<name>" --town <town> --address "<address>"`. Set `ll`. Check a printed `_coords` against the map before using it. Where `_approx` is true and only the road, lake or park can be placed, add `"pa": 1`. Leave out any place you can't put on the right road, and say so. No Google data.
   - **George Lane Memorial Park** (High River) is also in the events and food batch. Whichever goes second will be refused as a dupe: take the record out of that file first. This version has more in it; the New Year's Eve fireworks event finds either one by name.
5. Set `ll` in `in-place.json` too, then `node tools/research-ab-trails-2026-12-26/in-place.js tools/research-ab-trails-2026-12-26/in-place.json`. **Never delete those two lines or add these two with `add-places.js`:** places are known by their position in the file.
6. `node tools/add-places.js reddeer/places.js <file with pins>`.
7. `node tools/research-ab-trails-2026-12-26/apply-search.js`.
8. `node tools/build-drive.js`, `node tools/build-near.js`, `node tools/restroom-rule.js`, `node tools/why-go.js --accept` with the names, `node tools/recheck.js add` with the evidence for those names, `node tools/listed-places-sql.js`, `node tools/check.js`. Publish only on All clear. Publishing file by file is fine; run step 7 before file 1 goes up.
9. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

`recheck.js add` refuses words that aren't on the page. The words here came through a page reader, so a refusal may only mean a curly quote or a table: open the page and copy them again.

## Test result

`node tools/check.js` ended `All clear. Preview, then publish.` twice, on copies of `main` with stand-in pins: once with the waiting batch and its one-line `search-tests.js` fix, and once with the events and food batch as well.

`apply-search.js` fixes a real fault: "Tunnel Campground Loop" and "Lake Louise Campground Ski Loop" are walks and ski loops, but their names put them among the campgrounds for "camping". A trail whose name ends in "Loop" or "Trail" no longer counts as a campground by name. It runs on all four sites, and all 914 search tests pass with it on. No test was loosened.

Not run: anything in a browser, and the drive times (the routing server can't be reached from the cloud). Look at a few cards on a phone, among them Bill Milne Trail (walking in summer, skis only in winter), Hicks Conservation Land (closed September to November except by booking), Elbow Lake (June 15 to November 30) and Bow Valley Parkway (spring and fall).

After this 194 listings have no food pick within 6 miles (149 before), mostly in Kananaskis and along the Icefields Parkway, where there is little to list. That is within the finish line of 288. The food batch brings it down again.

## Good this winter

Skiing: Confederation, Shaganappi Point, Maple Ridge and South Glenmore (Calgary), Victoria, Riverside and Argyll (Edmonton), Kingswood Park and Riverlot 56 (St. Albert), West River's Edge (Fort Saskatchewan), Islet Lake, Sandy McNabb (with a rink), West Bragg Creek, Laudan Park (Okotoks), Tunnel Mountain and Lake Louise Campground. Snowshoes: Hogarth Lakes, Laggan's Loop, Upper Stoney, Cimarron Park (Okotoks). Edmonton's ski trails were closed for thin snow on December 22; the cards say to check first.

## Look again

- **Early spring:** Living Waters Boardwalk at Elk Island (closed for high water, a strong card when it reopens), Oster Lake, Black Prince Cirque (bridge washed out), Douglas Fir Trail (partly closed, main repair not funded), Bow Valley Parkway's 2027 car-free dates, Sunshine Meadows' 2027 gondola dates.
- **Fall:** hunting dates at Hicks; ski season dates in Calgary and Edmonton.
- Our own reading, not printed by the owner: the months on most mountain summer trails and the December to March ski season. Each `_note` says so.

Row for the gaps log: Dec 26 | Alberta had 103 trails to Maine's 969 | Big parks were listed once each and their separate trails never, and city natural areas sit on lists nobody had walked | Walk the owner's own trail table and day-use list for each park, and read the city's closures table before listing a trail (`https://data.edmonton.ca/resource/k4mi-dkvi.json` for Edmonton)
