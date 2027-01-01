# Inland and northern Maine: one hand-off for a PC session

Made January 1, 2027, against `main` at `ad421226`. Nothing here is live and `main` was not touched.

**156 places, 111 events, 34 food picks, and changes to 25 live cards and events.** Every record was read twice, by two different readers. Every place and food pick has a map pin.

## Files, in the order to add them

| File | What | Pins |
|---|---|---|
| `card-fixes.json` (run by `apply-cards.js`) | 22 live cards and 3 live events: summer camp rows, missing beaches and rinks, moved dates | none needed |
| `events.json` | 111 events, all at places already on the site | none needed |
| `places-1-exact-pins.json` | 137 places, those with dated lines first | exact |
| `places-2-approximate-pins.json` | 17 places | right spot within reach, marked `"pa": 1` |
| `food.json` | 34 picks | 33 exact, 1 approximate |
| `places-3-two-farms.json` | BrightBerry Farm and Apple Acres Farm | exact, but see "The two farms" |

Any file can be left out without breaking the others.

Also here: `pins.json` (each pin with its source), `check-me.json` (input for `lookup.js`), `use-checked-pins.js`, `evidence.json` (exact words for hours, price and parking), and `held.json` (73 left out or held, each with the reason; the held ones keep their facts).

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, and make sure no other session is using the folder. Then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text; never cut it by heading.
2. Get this folder:
   ```
   git fetch origin research/me-inland-north-dec-31
   git checkout origin/research/me-inland-north-dec-31 -- tools/research-me-inland-north-2026-12-31
   ```
3. Card changes and events first. They need no pins, and the events start January 2:
   ```
   node tools/research-me-inland-north-2026-12-31/apply-cards.js
   node tools/add-events.js events.js places.js tools/research-me-inland-north-2026-12-31/events.json
   ```
   `apply-cards.js` should print `fields changed: 47 skipped: 0`. It leaves alone any field that changed since. `add-events.js` skips dates that have passed by itself. This part can be checked and published on its own.
4. Check the pins against this PC's own map files. This adds nothing yet:
   ```
   node tools/local-pins/lookup.js me --file tools/research-me-inland-north-2026-12-31/check-me.json
   node tools/research-me-inland-north-2026-12-31/use-checked-pins.js
   ```
   It prints exact pins that differ by over 300 m, to look at by hand, and approximate pins the PC can better. Add `--write` to take the better ones.
5. Places and food:
   ```
   node tools/add-places.js places.js tools/research-me-inland-north-2026-12-31/places-1-exact-pins.json
   node tools/add-places.js places.js tools/research-me-inland-north-2026-12-31/places-2-approximate-pins.json
   node tools/food-append.js eats.js tools/research-me-inland-north-2026-12-31/food.json
   ```
   `add-places.js` stops on a name that is already there and adds nothing from that file. If main has gained one since, take it out of the file.
6. Finish the build:
   ```
   node tools/restroom-rule.js --write
   node tools/parking-hint.js --write
   node tools/build-drive.js
   node tools/build-near.js
   node tools/recheck.js add tools/research-me-inland-north-2026-12-31/evidence.json
   node tools/listed-places-sql.js
   node tools/why-go.js
   node tools/season-check.js --list
   ```
   Run `why-go.js --accept` with the new names only. `season-check` names 13 new cards, and all are fine: the six Katahdin Woods and Waters trails, Kinsley House Museum, Morgan's Beach, Prince Thomas Park, Lincoln Farmers & Artisans Market, Sunkhaze Meadows, Grand Lake Stream Historic Museum and Circle B Farms.
7. Credits (see "Pins"), then `node tools/check.js`. Preview, publish only on `All clear`, then `node tools/verify-live.js`.
8. **Trip lists:** adding the new names to the Maine trip list needs the owner's yes.
9. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

## Counts

`tools/coverage-audit.js . --areas` (from branch `research/alberta-vermont-expansion-dec-21`), on `ad421226` and on a copy with everything in except the two farms. It files each card by its pin, not its town.

| County | Places now | After | Events now | After | No food within 6 miles, now | After |
|---|---|---|---|---|---|---|
| Penobscot | 110 | 192 | 84 | 133 | 30 | 44 |
| Oxford | 99 | 122 | 44 | 50 | 13 | 12 |
| Aroostook | 117 | 126 | 47 | 48 | 34 | 26 |
| Washington | 138 | 147 | 29 | 35 | 15 | 16 |
| Piscataquis | 77 | 85 | 23 | 28 | 29 | 31 |
| Somerset | 103 | 109 | 27 | 30 | 19 | 12 |
| Franklin | 102 | 106 | 36 | 49 | 10 | 3 |
| Cumberland | 395 | 397 | 207 | 207 | 2 | 0 |
| Knox | 122 | 122 | 43 | 60 | 1 | 1 |
| Waldo | 101 | 101 | 42 | 49 | 8 | 1 |
| Hancock | 178 | 179 | 61 | 65 | 6 | 4 |
| Androscoggin | 87 | 87 | 73 | 73 | 2 | 0 |
| **All of Maine** | **2,702** | **2,856** | **987** | **1,098** | **170** | **151** |

The food column goes up in Penobscot and Piscataquis because many of the new places are trails and ponds far from any kitchen. Of the 170 listings with no pick nearby today, 52 get one.

Towns and townships on the site for the first time: Charleston, Chester, Chesterville, Clifton, Dixmont (with the two farms), Exeter, Howland, Medway, Merrill, St. Albans, Sangerville, Springfield, Waite and T3 Indian Purchase, plus four more townships around Katahdin Woods and Waters and the Golden Road.

## Test result

- **Everything except the two farms, on a fresh copy of `main`:** 47 card fields changed with none skipped, 154 places, 111 events and 34 food picks added. All 997 search tests pass, and `node tools/check.js` ends with `All clear. Preview, then publish.`
- **Not run here:** drive times, `build-near.js`, `parking-hint.js` and `lookup.js` (they need map files or a server this session can't reach), `recheck.js add`, and looking at the pages in a browser. `use-checked-pins.js` was tried with made-up results only.

### The two farms

BrightBerry Farm (Dixmont) and Apple Acres Farm (South Hiram) are good picks with good pins. With them in, two search tests fail, and only those:

- "pick your own": Treworgy Family Orchards comes 21st and McDougal Orchards 22nd. The limit is 20.
- "u-pick": McDougal Orchards comes 22nd. The limit is 20.

They are simply closer to Wiscasset, where that search starts. Don't raise the limit without the coordinating Claude session's word. Picking doesn't start until July, so there is no hurry.

## Pins

| | Places | Food |
|---|---|---|
| Exact, from coordinates on an official page | 50 | 0 |
| Exact, from a state address or a map entry with the same name | 89 | 33 |
| Approximate (`"pa": 1`) | 17 | 1 |

None was typed by hand, and nothing came from Google or Yelp. Sources: official pages (mostly Maine Trail Finder, the National Park Service and land trusts), the National Address Database and OpenStreetMap, both read through Overture Maps' December 16, 2026 release, and Overture places for 16 businesses and venues.

**Credits.** The pin finder job already put the Overture credit on all four sites. Maine also needs this one if it isn't there: "National Address Database (NAD) from the U.S. Department of Transportation and the individual states that contribute to the database". Read the current terms first.

**Look at these first:**
- **Thomas Free Library (Howland):** the town page says 10 Bridge Road, and map data has the library at 8 Main Street, 460 m away. The pin follows the town page.
- **Kezar River Forest: Along the Bluffs:** a new trail that no map shows. The pin is a house on Fern Drive, short of the lot.
- **Brownfield Family Park:** the pin is the town office. Two unnamed playgrounds are mapped close by.
- **Rumford Community Forest and Lovell Recreation Center:** the pin is the address next door.
- **Camp Natarswi:** the pin is the middle of Lower Togue Pond.
- **Strong Public Beach (Porter Lake):** mapped close to the New Vineyard line. Change the town if this PC's town lines say so.
- **Jo-Mary Lake Campground Beach:** in an unorganized township, filed under Brownville, its mailing town, 26 km away.
- **Bald Ledge Preserve, Devils Den, Bishop Cardinal Reserve, Norcross Pond:** the pin is the middle of the land, not the trailhead.

## Edge-case calls

- **Twenty-four camp programs at Bryant Pond and 14 at Greenland Point** are grouped into 9 and 8 overnight rows by age, since no live card has more than 9 rows.
- **Hunter safety weeks** at those two camps get one row each. The Bryant Pond card already mentioned them.
- **2026 prices on summer camps** say "(2026 price)". The 2027 ones aren't out. Bryant Pond, Greenland Point, Tanglewood, Blueberry Cove, Camp Natarswi, Encore/Coda and Equinox have 2027 dates and prices.
- **Katahdin Woods and Waters** gets seven trail cards besides the live one, each with its own trailhead.
- **Dexter's roller skating** was left out as a place, because the live recreation card and its event cover it.
- **Farmers' market events** were left out where the live market card already gives the days.
- **Farms** are only those with picking, a maze, trees to cut or trails to walk, and a sign of life since 2025.
- **Northern Maine Museum of Science:** hallway displays at the university in Presque Isle. Its page is old, and the live solar system card says to call first. Keep the two in step.
- **Jerry Pond** doesn't say whether swimming is allowed. **East Millinocket Town Pool** has 2025 hours and says so.
- **Weakest picks,** first to drop for a shorter list: Camp Encore/Coda (its overnight camp runs $6,575 and up), Capri Street Park, Perkins Avenue Park, Norcross Pond, and among the food Deb's Variety and 1A Cafe.

## Live cards to look at again (read once, not changed here)

- **Cobscook Teen Technology Club:** the events list says 4:00 to 5:30, ages 13 to 18, and the live event says 3:00 to 4:30. Ask or reread before changing.
- **Waterfront Park (Bangor):** Maine Trail Finder says the riverside trail is partly closed for long construction.
- **Anti-Gravity Complex:** a town flyer gives $8 for kids and $11 for adults in the skate park or on the court. Check that the flyer is this winter's.
- **Central Maine Family Fun:** one page has a $50 Tuesday family deal and another $60.
- **Farmers' markets:** the federation's list and the live cards differ for Dover Cove (winter 9 or 10), Farmington (summer hours) and Machias Valley (May or June start).
- **Nordic Heritage and Northern Maine Community Trails** (Presque Isle): the county ski page says temporarily closed.
- **Wilton blueberry festival:** wiltonbbf.com now leads to a gambling site. No live link to it was found.

## Soonest dates

January 2 (weekend swims, skates and open gyms), January 4 (Tanglewood and Blueberry Cove sign-up opens at 7 pm), January 11 (LEGO Club in Buckfield, moved from the 18th; Greenland Point sign-up opens at 9 am), January 13 (Camp Natarswi sign-up opens at 9 am), February 27 ($50 off Camp Natarswi ends). Dated lines lapse by themselves.

Look again in early February: Penobscot Bay Y camps (sign-up opened then last year), the UMFK home games in Fort Kent on February 9 and 12, and the Greater Lovell Land Trust winter festival on February 6. Those need a card for their venue first; their facts are in `held.json`.

## Leads not followed up

- About 45 more farms in the state's Real Maine directory.
- Food is still missing near Baxter's south gate, Fort Fairfield, Limestone, Stockholm, Cutler, Corinth, Mattawamkeag and Waterford.
- Lakewood Theater, Celebration Barn and the Fryeburg Fair post their 2027 dates in March or April. Somerset SnowFest does so in mid-January.

## Never link

crosstonerestaurant.com, bear-pond.com, douinsmarket.com, circlebfarmsinc.com, wiltonbbf.com, mehorse.com. None is in the files that get added.

## Sites that refused or couldn't be read

- **New refusals:** www.maineicevault.com (turns away a browser), the Town of Howland's hosted PDF (bot check), grandbellyscafe.com (its robots file).
- **Already on the list and left alone:** maine.gov, umaine.edu, visitmaine.com. One helper opened three pages on two of them by mistake, and no record rests on those. The state fair dates are in a PDF on maine.gov, so Bangor State Fair is held.
- **Facebook sign-in walls:** three food places.

Row for the gaps log: Jan 1 | Inland Maine had whole towns with nothing on the site | Earlier passes searched by kind of place, so towns with one park or one library never came up | Walk each county town by town: the town's own recreation page, the library, the land trust and Maine Trail Finder, with pins taken in the same pass
