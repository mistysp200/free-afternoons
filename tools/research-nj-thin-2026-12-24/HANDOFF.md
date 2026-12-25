# North Jersey's thinnest counties: hand-off for a PC session

Research dates: December 24 and 25, 2026. Nothing here is live, and `main` was not touched.

The ask, in the owner's words: "fleshing out the weakest areas is a focus". And later: "most gain for lowest effort".

## What it does

Counted with `tools/coverage-audit.js` (branch `research/alberta-vermont-expansion-dec-21`) on `main` at e59f690d, then on a copy with these files added and stand-in pins.

| County | Places to visit, before | After | Upcoming events, before | After |
|---|---|---|---|---|
| Monmouth | 13 | 40 | 21 | 44 |
| Hudson | 16 | 65 | 19 | 90 |
| Union | 28 | 73 | 13 | 74 |
| Middlesex | 34 | 70 | 47 | 80 |
| Hunterdon | 39 | 59 | 29 | 79 |
| Somerset | 42 | 68 | 41 | 41 |
| Essex | 43 | 79 | 127 | 127 |
| Warren | 47 | 48 | 28 | 52 |

No county is under 25 places any more. A few places near a county line are counted next door, so rows can differ slightly from the files. Hudson had no libraries; it gets 24.

## Files

| File | What |
|---|---|
| `places-0-first.json` | 15 places that host the soonest events. Add these first |
| `places-<county>.json` | the other 225, strongest first in each file |
| `events.json` | 262 events. 64 have a date from December 26 to January 3 |
| `pins.md` | every address and where the pin goes. All 240 need a pin |
| `evidence.json` | exact words, in the form `tools/recheck.js add` takes |
| `evidence-by-hand.json` | facts read as a paraphrase, or not hours, cost or parking |
| `held.md`, `held-with-facts.json` | 306 looked at and left out, and why; the second file keeps the facts or full card where we had them |
| `events-held.json` | events that miss one fact |
| `live-card-fixes.md` | fixes to cards and events already live |
| `calls-and-refusals.md` | edge-case calls, what wasn't confirmed twice, sites that refused |

Fields that start with `_` are notes for you. `add-places.js` leaves them out. `_second: true` means another reader checked the card against its page; 235 of 240 have it.

## Test result

On that copy, `node tools/check.js` found one kind of failure: two of the 907 search tests.

- "pumpkin patch": Secor Farms comes 11th, not in the top 8. Two new places have those words in their names, so they rightly rank first.
- "mine": Sterling Hill comes 4th, not in the top 3, behind the new Mine Brook Park.

With those two limits set to 11 and 4 in `tools/search-cases.js`, it ended `All clear. Preview, then publish.` The copy used town-center pins, so run it with real pins before changing either limit. What was left were the usual notes: drive times, nearby minutes, bullets to accept and the member SQL files. `build-drive.js` was not run.

## Steps

1. Read `CLAUDE.md`. `git pull`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/nj-thin-counties-dec-24`, then `git checkout origin/research/nj-thin-counties-dec-24 -- tools/research-nj-thin-2026-12-24`.
3. **First, because of the dates:** pins for `places-0-first.json` (`node tools/local-pins/lookup.js nj --find "<name>" --town <town> --address "<address>"`). Set `ll`. Where `_approx` is true and only the road or park can be placed, add `"pa": 1`. Leave out any place you can't put on the right road, and say so. No Google data.
4. `node tools/add-places.js nnj/places.js <file with pins>`, then `node tools/add-events.js nnj/events.js nnj/places.js tools/research-nj-thin-2026-12-24/events.json`. It skips events whose place isn't in yet and drops past dates, so run it again after each places file.
5. `node tools/build-drive.js`, `node tools/build-near.js`, `node tools/why-go.js --accept` with the names, `node tools/recheck.js add` with the evidence for those names, `node tools/listed-places-sql.js`, `node tools/check.js`. Publish only on All clear.
6. Then the county files, in this order: Monmouth, Hudson, Union, Middlesex, Hunterdon, Somerset, Essex. Then `live-card-fixes.md`.
7. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

`recheck.js add` refuses words that aren't on the page. The words here came through a page reader, so a refusal may only mean a curly quote or a table: open the page and copy them again.

Pins to look at by eye: Holmdel Park and Longstreet Farm print one address and need two pins; North Bergen's Kennedy Branch (the library says 1231 Kennedy Boulevard, its system says 2123); Lincoln Park in Jersey City, DiDomenico and Rutkowski in Bayonne print no street; Mine Brook Park has two lots on the township map; Crane House shows 108 and 110 Orange Road.

## Look again

- **January 2 to 6**: Westfield Rink times (only posted to Jan 10); Dunellen and South Plainfield library hours, both held only for that; January events at Kearny, Roselle, Springfield, Metuchen, Matawan-Aberdeen and Keyport libraries; Miller-Cory and Crane-Phillips 2027 dates.
- **February 1**: Hoboken's main library reopens. Its card is in `held-with-facts.json`.
- **February**: Phillipsburg's Easter Bunny Train; the Rutgers preserve's bow hunt ends Feb 20.
- **March**: Proprietary House, Buccleuch Mansion, Everitt Farms and Treetop Adventure Course opening dates.
- **May and June**: 2027 prices and dates for every pool and spray park.

## Feeds worth adding

`https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10333` (Secaucus library) reads without a browser. Skip words: Teen Advisory, Lap Tots, Spanish Language Classes, CLOSED. Hoboken, North Bergen, Hunterdon and Warren library calendars only load in a real browser.

Row for the gaps log: Dec 24 | Hudson had no libraries, Monmouth 13 places | Our guess: libraries came from towns that already had events or passes, and parks from counties whose sites open to scripts | County-by-county count (`coverage-audit.js`) after every pass; walk every town library in a county together.
