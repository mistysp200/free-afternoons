# North Jersey trails and preserves: hand-off for a PC session

Research dates: December 25 and 26, 2026. Nothing here is live and `main` was not touched. Built and tested on `main` at 1daf582c8.

The ask, in the owner's words: "How about cloud research to get other regions up to standard?" Earlier: "we are leaving out way too many preserves and public lands" / "not to say all of them are great for families, but we need the ones that are".

**Use this after the waiting North Jersey batch** (`tools/research-nj-thin-2026-12-24`) is all in and published. Nothing here repeats it or anything live.

## What it does

200 new places, 181 of them trails. North Jersey goes from 153 trail listings (177 with the waiting batch) to 358.

| Area | New places | Places to visit, before (waiting batch included) | After |
|---|---|---|---|
| Morris | 34 | 153 | 187 |
| Hunterdon | 30 | 61 | 89 |
| Bergen | 19 | 73 | 92 |
| Sussex | 17 | 46 | 66 |
| Middlesex | 15 | 67 | 82 |
| Warren | 13 | 47 | 60 |
| Somerset | 10 | 68 | 87 |
| Monmouth | 9 | 40 | 48 |
| Passaic | 5 | 64 | 69 |
| Essex, Union, Hudson | 3, 3, 1 | 80, 73, 66 | 83, 76, 67 |
| New York side | 24 | | |
| Princeton and Hopewell (Mercer) | 9 | | |
| Pennsylvania side | 8 | | |

The site counts a place under the nearest town it knows, so Mercer, New York and Pennsylvania places land in next-door counties and rows don't add up exactly.

## Files

| File | What |
|---|---|
| `places-<area>.json` | the 200 places, strongest first. Each was read by one reader and checked against its page by a second |
| `pins.md` | every address or landmark, and where the pin goes. 32 have a point printed on or linked from the official page (`_coords`) |
| `fixes-nj.json`, `apply-fixes.js` | 48 changes to 23 cards already live or in the waiting batch. A field changes only if it still holds the value this was written against |
| `apply-search.js` | one search fix and five test limits, explained below |
| `evidence.json` | exact words, in the form `tools/recheck.js add` takes |
| `evidence-by-hand.json` | paraphrases, and facts that aren't hours, cost or parking |
| `held.md` | 564 names from the owners' lists that were left out, with why. "Not opened" means nobody looked yet |
| `held-with-cards.json` | 8 of those with their full card, ready if the reason goes away |
| `calls-and-refusals.md` | edge cases, what to look at by eye, sites that would not open |

Fields that start with `_` are notes for you. `add-places.js` leaves them out.

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/nj-trails-preserves-dec-25`, then `git checkout origin/research/nj-trails-preserves-dec-25 -- tools/research-nj-trails-2026-12-25`.
3. Pins, one area at a time, in this order: Passaic, Morris, Bergen, Sussex, Essex, Union, Hudson, Warren, Hunterdon, Somerset, Middlesex, Monmouth, NY, Mercer, PA. `node tools/local-pins/lookup.js nj --find "<name>" --town <town> --address "<address>"`. Set `ll`. Check a printed `_coords` against the map before using it. Where `_approx` is true and only the road or preserve can be placed, add `"pa": 1`. Leave out any place you can't put on the right road, and say so. No Google data.
4. `node tools/add-places.js nnj/places.js <file with pins>`.
5. **After Sussex is in:** `node tools/research-nj-trails-2026-12-25/apply-fixes.js nj` (expect `fields changed: 48 skipped: 0` once the whole waiting batch is live). The Wallkill refuge card now points at the trail by its own pin, because Liberty Loop gets a card. If `research-season-check-2026-12-25` has already changed one of these fields, it prints SKIP: read both and keep the newer fact.
6. `node tools/build-drive.js`, `node tools/build-near.js`, `node tools/restroom-rule.js`, `node tools/why-go.js --accept` with the names, `node tools/recheck.js add` with the evidence for those names, `node tools/listed-places-sql.js`.
7. When every file is in: `node tools/research-nj-trails-2026-12-25/apply-search.js`, then `node tools/check.js`. Publish only on All clear. Publishing area by area is fine; see the search note first.
8. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

`recheck.js add` refuses words that aren't on the page. The words here came through a page reader, so a refusal may only mean a curly quote or a table: open the page and copy them again.

## Test result

On a copy of `main` with the whole waiting batch in (stand-in pins), then these 200, the card fixes and `apply-search.js`, `node tools/check.js` ended `All clear. Preview, then publish.` It also needs the two searches the waiting batch already has to settle ("pumpkin patch" and "mine", see its hand-off); for the test their limits were set to 11 and 4.

Without `apply-search.js`, seven more searches fail:
- "ferry" from Jersey City: a preserve in Little **Ferry** came third. That is a real fault, so the script fixes it in `index.html`: on North Jersey, one word of a two-word town no longer counts as a kind of place. Typing the whole town name still works. All 914 tests ran with it on.
- "lenape", "nature center", "nature centre", "hike", "hiking", "botanical garden": each has a new real match near the top (two places named Lenape, Fanwood Nature Center, the Bedminster Hike & Bike Trail, the Gardens of Wyckoff). The script moves those limits by one place, and points "lenape" at the two places with the name. Look at them with real pins before accepting.

Not run: anything in a browser, and `build-drive.js`. Look at a few cards on a phone, among them The Watershed Institute Reserve (closed days), Negri-Nepote (Sundays only this winter) and Undercliff (April to November).

After this, 69 listings have no food pick within 6 miles (37 before), most of them in Hunterdon and southern Middlesex. That is within the finish line. 14 places named in these cards have no card of their own (`check.js --gaps`); Burnt Mills Park, Hell Mountain Preserve and Princeton Battlefield are the ones worth a look.

## Hunting and closed days, winter 2026-27

New Jersey hunts deer on a lot of this land into February. Cards say so where the owner does. Three have closed dates typed in:
- **The Watershed Institute Reserve**: December 29 to 31 and 15 days between January 7 and February 20, read off the two pictures on its trails page.
- **Negri-Nepote** (new) and **John Clyde** (waiting, in `fixes-nj.json`): Sundays only through about February 13. The dates follow the last two seasons, because the township's 2026-27 dates were not on any page that opened. **John Clyde should not go live without this.**
- **South Mountain Reservation** (live): January 12, 19 and 26 and February 2.

Look again each September to November: Watershed Institute, Negri-Nepote, John Clyde, South Mountain, Thompson Park (Lincroft), Hartshorne Woods, Warren Township's trails, Mendham Township's natural areas (newest dates found: 2022-23), Chester Township's preserves (2021-22).

Look again in spring: Roxbury's storm-closed trails (Veterans Park red, Ledgewood red, West Morris Greenway from Horseshoe Lake), Dyckman Hill Road at the Palisades, Route 615 in Walpack, Bear Mountain's detours.

## Good in snow

Christie Hoffman Farm Park, Croton Gorge, Village Park (Cranbury), Woodlot Park and Thomas Bull Memorial Park have sledding hills on the owner's page. Ski or snowshoe trails: Thompson Park (Lincroft), Cramer's Creek, Jacobsburg, Rockefeller, Old Croton Aqueduct, Orange Heritage Trail, Butler Road, Blue Mountain Lakes, McDade at Eshback, Institute Woods.

Row for the gaps log: Dec 26 | North Jersey had 153 trails to Maine's 969 | Places were found by attraction and town, and most land there belongs to small trusts and township open-space committees that no attraction list names | Work from each owner's own property list, compare it by script, and keep the names left out with why (`held.md`)

## Published January 2, 2027

199 of the 200 places and all 23 card fixes are live. The live cards in `nnj/places.js` are the final version: pins, links, hours and some wording changed from the files here, so do not add from these files or run the apply scripts again. Left out: Orange County Recreation Area at Laroe Road (no sound pin).
