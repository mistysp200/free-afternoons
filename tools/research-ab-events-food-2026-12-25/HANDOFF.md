# Alberta events and food: hand-off for a PC session

Research dates: December 25 and 26, 2026. Nothing here is live, and `main` was not touched.

The ask, in the owner's words: "How about cloud research to get other regions up to standard?" Alberta was furthest behind Maine on events and food, so this covers those two.

568 events, 41 places that host some of them, and 24 food stops. Each was read once and then checked against its page by a second reader: about 40 were dropped and 130 corrected. The Edmonton library's repeating classes were checked in the library's own feed, not date by date.

## Before and after

From `tools/coverage-audit.js reddeer --areas` (on branch `research/alberta-vermont-expansion-dec-21`), run on `main` at `1daf582c` with stand-in pins.

| | Live now | With the waiting batch (Dec 24) | With this too |
|---|---|---|---|
| Upcoming events | 577 | 668 | **1,236** |
| Places with an event | 125 | 160 | **276** |
| Typical day, next 30 days | 33 | 42 | **74** |
| Food picks | 138 | 138 | **162** |
| Listings with no food within 6 miles | 133 | 149 | **126** |
| Listings with no food within 8 miles | 101 | 111 | **95** |

Maine, for scale, had 997 events and a typical day of 67 on December 25.

| Area | Events live now | With the waiting batch | With this too |
|---|---|---|---|
| Calgary | 80 | 81 | 285 |
| Edmonton | 55 | 112 | 260 |
| Edmonton's ring | 156 | 160 | 257 |
| Red Deer and Lacombe | 124 | 124 | 152 |
| Calgary's ring | 41 | 41 | 81 |
| Banff, Canmore and Kananaskis | 11 | 27 | 40 |
| Olds, Didsbury and Sundre | 25 | 25 | 40 |
| Camrose, Wetaskiwin and east | 28 | 28 | 40 |
| Stettler, Hanna and Drumheller | 29 | 29 | 37 |
| Parkland, Drayton Valley and west | 22 | 30 | 31 |
| Rocky Mountain House and Nordegg | 3 | 8 | 8 |

About 380 of the 568 events are free.

## Files

| File | What | Needs |
|---|---|---|
| `1-events-live-places.json` | 186 events at places already live | nothing: no pins, no waiting batch |
| `2-events-waiting-places.json` | 249 events, mostly Calgary and Edmonton library branches | the December 24 Alberta batch live first |
| `3-places-new.json` | 41 places | pins (`pins.md`) |
| `4-events-new-places.json` | 133 events at those 41 | step 3's places live |
| `5-food.json` | 24 food stops | pins (`lookup-food.json`) |
| `live-card-fixes.md` | live entries that are wrong | a look at each page |
| `food-to-phone.json` | 19 stops that need a phone call before they can go up | the owner |
| `evidence.json` | exact words for the 41 places, for `tools/recheck.js add` | |
| `held.md`, `look-again.md`, `calls-and-refusals.md` | what was left out, what to reread and when, how each calendar was read | |

Fields that start with `_` are notes for you. The add scripts leave them out. Every file is in date order, soonest first. `add-events.js` drops dates that have passed.

## Steps

1. Read `CLAUDE.md`. `git pull`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/ab-events-food-dec-25`, then `git checkout origin/research/ab-events-food-dec-25 -- tools/research-ab-events-food-2026-12-25`.
3. **Events at live places.** `node tools/add-events.js reddeer/events.js reddeer/places.js tools/research-ab-events-food-2026-12-25/1-events-live-places.json`, then `node tools/check.js`. This stage was run alone on `main` at `1daf582c` and ended `All clear`, so it can be published before the waiting Alberta batch. 39 of these start by January 3.
4. The event fixes at the top of `live-card-fixes.md`, Frozen first.
5. Do the waiting batch (`tools/research-ab-thin-2026-12-24/HANDOFF.md` on `research/ab-thin-areas-dec-24`), if it isn't live yet. Its step 4, the one-line change in `tools/search-tests.js`, is needed here too.
6. **Events at the waiting places:** the same command with `2-events-waiting-places.json`. If it reports "unknown place", that branch was renamed or left out: use the live name, or skip it.
7. **New places.** Find each pin from `pins.md` with `tools/local-pins/lookup.js reddeer --find ... --town ... --address ...`, fill in `ll`, then `node tools/add-places.js reddeer/places.js 3-places-new.json`, then add `4-events-new-places.json`. Leave out any place you can't put on the right road, and its events with it. No Google data.
8. **Food.** `node tools/local-pins/lookup.js rd --file tools/research-ab-events-food-2026-12-25/lookup-food.json`, copy the good pins into `ll` in `5-food.json`, then `node tools/food-append.js reddeer/eats.js` with it. A stop with no `ll` is skipped.
9. `node tools/build-drive.js`, `node tools/build-near.js`, `node tools/why-go.js --accept` with the 41 names, `node tools/recheck.js add` with the evidence, `node tools/listed-places-sql.js`, `node tools/check.js`. Publish only on All clear. Then look at a few cards in a browser: nobody has yet.
10. The weekly library programs and the food cards in `live-card-fixes.md`.

All stages together, on a copy of `main` at `1daf582c` with the waiting batch and stand-in pins, ended `All clear. Preview, then publish.` Real pins, drive times and the pages themselves were not tested.

A second Alberta thread is researching trails and natural areas on its own branch. Check its list for the same park before adding Emerald Hills Regional Park or George Lane Memorial Park.

## Pins that need care

- **Ponoka Stampede Grounds**: the address is the office's, so pin the grandstand.
- **Benalto grounds**: the address comes from the provincial tourism site; the society's own page prints none.
- **4th Street Lilac Festival site**: a stretch of road, so any point in the middle is a guess. Mark it approximate.
- **Central Commons Park**: the street address is not printed by the park's own site.
- **Rothney Astrophysical Observatory** is already listed under Space Nights; no new card.
- **Dow Centennial Centre and Shell Theatre** share a building and an address.
- **Silver Sands, Pine Hills, Boulton Creek, Horseshoe Canyon, Speargrass** (food): no ordinary street number. See the notes in `5-food.json`.

## Edge-case calls

- **How many library classes:** Calgary's 21 branches got 5 to 8 each and Edmonton's 20 got 3 to 8, not every class they run. Full classes were left out. The text repeats between branches when the program is the same.
- **Mid-February end dates:** nearly every Calgary library series ends between February 14 and 28. The next set goes up around then.
- **Aggie Days:** entered for April 17 and 18. One line on the page prints August; two others and the school dates say April.
- **Prices nobody prints:** those lines say "Price to come", "Ticketed" or to ask. "Free" is used without printed proof only for plainly public things, such as town fireworks.
- **World Juniors Fan Fest** sits on Rogers Place's card with "(Stantec Tower)" in its title, because it is across the street.
- **Silver Skate Festival:** the hours of its free family zone and of Family Day are separate entries beside the festival that is already waiting.
- **Farther-off dates:** summer 2027 festivals and rodeos are in only where the host has posted the dates.
- **Skyview Library** gets a card. The library calls it a prototype branch, but it runs a full set of kids' programs.
- **Food at golf clubs and campgrounds:** four are in because the page welcomes the public or sells to visitors. Their months are partly a judgment (May to September).
- **Pizza:** one, in Lougheed, the only stop there.

## Weakest picks

Drop these first if it feels like too much: the 4th Street Lilac Festival site (one day a year), Myer Horowitz Theatre (one $5 show), Central Commons Park (one event), the Pet Expo and Waterpark Beach Ball in Edmonton, the Rosebud backstage tour, the Puzzle Races and Ride to Reynolds (nothing on their pages about kids), and the near-alike baby and toddler classes at library branches. In food: Silver Sands, the Horseshoe Canyon ice cream shop, Mae's Kitchen, LRT Cafe and Country Kitchen.

## Still thin

- **Rocky Mountain House and Nordegg:** 8 events. The town had nothing new posted.
- **Hanna, Three Hills, Wetaskiwin, Vulcan, Nanton:** nothing new. Their library pages would not open from the cloud.
- **Food:** 126 listings still have none within 6 miles. Many are lakes, trails and campgrounds, or villages where nothing turned up: Alliance, Donalda, Carbon, Hussar, Innisfree, Gleichen, Veteran, Youngstown, Caroline, Exshaw. `food-to-phone.json` would settle 19 more, about five of them in towns with several listings (Castor, Coronation, Darwell, Sangudo, Consort).

## Look again

- **January 15 to 20:** Family Day pages. Almost every town still shows 2026. Also Family Literacy Day, community league carnivals and Lunar New Year.
- **Late February:** Calgary Public Library's March and April programs.
- **Bow Habitat's Fish Hatchery Tour** (January 5 to March 25): two readings disagree, so it is held. One look at the live page settles it.
- **Jubilations Junior's parking line** and the **EXPO Centre's** accessibility page were not read a second time.
- The rest is in `look-again.md`.

## Sites that failed

- **The owner's PC is refused** by calgarylibrary.ca, youraga.ca, canmore.ca and winsport.ca, which opened from the cloud. Keep their facts as they are here; `recheck.js` can't confirm them. The Calgary library shows its class dates only in a real browser, so its next round is a cloud job.
- **Bot checks, left alone:** movelearnplay.edmonton.ca (Edmonton's special swims) and vivo.ca.
- **Robots rules say no:** facebook.com, cineplex.com, wildlifefestival.ca, devon.ca events.
- **Errors from the cloud, not refusals:** about a dozen small-town library pages on the shared design, the Morinville, Strathmore and Parkland County calendars, traveldrumheller.com, Werklund Centre's ticket pages. The PC reads the library pages already.
- Nothing was read through copies or mirrors on purpose. Some pages came back as stored copies, and the notes say so where it mattered.
