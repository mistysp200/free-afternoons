# Southern Vermont family places: hand-off for a PC session

Finished January 1, 2027. Nothing here is live, and `main` was not touched. Tested on a copy of the Vermont page branch `research/vermont-site-dec-31` at `71e8df7d`.

**473 places are ready, each with a map pin and each read twice against an official page.** The second reading corrected about 300 of them. Three more are held back.

| File | Places | Libraries | Places to visit | Approximate pins |
|---|---|---|---|---|
| `places-windsor.json` | 126 | 22 | 104 | 17 |
| `places-windham.json` | 89 | 14 | 75 | 6 |
| `places-rutland.json` | 77 | 18 | 59 | 5 |
| `places-addison.json` | 75 | 10 | 65 | 11 |
| `places-bennington.json` | 59 | 7 | 52 | 13 |
| `places-orange.json` | 47 | 13 | 34 | 11 |
| **All** | **473** | **84** | **389** | **63** |

Every county is past the finish line of 25 places to visit.

**Test:** all six files went in, `node tools/check.js` said `All clear. Preview, then publish.` The Vermont page went from 5 to 478 places. Not run: drive times, nearby minutes, `recheck.js add` (this shell can't reach the web), and looking at the page in a browser.

## Steps, once the Vermont page itself is ready to take places

1. Read `CLAUDE.md`. `git pull`, `git status`, make sure no other session uses the folder, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/vermont-south-dec-31`, then `git checkout origin/research/vermont-south-dec-31 -- tools/research-vermont-south-2026-12-31`
3. Add the files, in this order:
   ```
   node tools/add-places.js vt/places.js tools/research-vermont-south-2026-12-31/places-windsor.json
   node tools/add-places.js vt/places.js tools/research-vermont-south-2026-12-31/places-windham.json
   node tools/add-places.js vt/places.js tools/research-vermont-south-2026-12-31/places-orange.json
   node tools/add-places.js vt/places.js tools/research-vermont-south-2026-12-31/places-rutland.json
   node tools/add-places.js vt/places.js tools/research-vermont-south-2026-12-31/places-bennington.json
   node tools/add-places.js vt/places.js tools/research-vermont-south-2026-12-31/places-addison.json
   ```
4. `node tools/restroom-rule.js --write` (adds 4), `node tools/parking-hint.js --write`, `node tools/build-drive.js`, `node tools/build-near.js`, `node tools/why-go.js --accept` with these names, `node tools/recheck.js add tools/research-vermont-south-2026-12-31/evidence.json`, `node tools/listed-places-sql.js`, `node tools/season-check.js --list` (5 Vermont rows, all fine: an orchard that runs to November 1, and four museums whose grounds stay open after the museum closes), then `node tools/check.js`.
5. The Vermont page stays hidden until Ryan says so. The trip list SQL needs Ryan's yes.

Fields that start with `_` are notes and are left out by `add-places.js`. No name here matches the northern Vermont files or the 5 places already on the Vermont page. Sports programs (`research/vermont-sports-dec-31`) and food (`research/vermont-food-dec-31`) are separate; their names were not compared with these.

## Also here

- `second-reading.md`: what changed and why, place by place. `pins-to-check.md`: the 63 approximate pins.
- `library-passes.json`: which library lends which museum or park pass, for `tools/apply-libpass.js`. Museum names still need matching to the card names, and words on terms need a look.
- `event-calendars.md`: event calendars for the events job.
- `held-with-cards.json`: the three held back. `notes/`: everything else looked at and left out, with what would settle it.
- `evidence.json` for `recheck.js`; `evidence-by-hand.json` for lines corrected or paraphrased, so open the page.
- `kit/`: the rules and scripts, to reuse for the next state.

## Held back

- **Tunbridge Public Library:** three official pages give three sets of hours. Call 802-889-9404.
- **Star Lake, Mount Holly:** the town's own plan says it is often closed for algae.
- **Hippo Park Beach, Brookfield:** same spot as the Floating Bridge card, which now covers the swimming.

## Confirmed at the source

- **Library passes:** every Vermont public library lends state park and state historic site passes. One car, up to eight people, free (Department of Libraries). Tagged on the libraries, parks and historic sites.
- **State parks:** day entry is $5 for ages 14 and up, $2 for ages 4 to 13. Season dates come from the state's own 2027 schedule. Out of season you can walk in for free. Fort Dummer's closing day is printed as 2026 in that schedule; the cards read it as 2027.

## Edge-case calls

- **Freedley Quarry, Dorset:** an old marble quarry tunnel at the end of a 1.25-mile walk. The town lists it as a hike. Kept, with a line to look in from outside and keep kids close. Drop it if that is too much for the site.
- **Helen W. Buckner Preserve:** kept, with snake and hunting warnings.
- **Townshend Public Library:** no hours posted anywhere, so the card says to call. Its street number comes from map data.
- **Salisbury Free Public Library:** just back in its building. The card says to call first.
- **Lake Paran:** the card follows the lake's own page (swim at your own risk); the town's page still mentions lifeguards.
- **Okemo tubing price** is from an older page and dated on the card. Its winter hours could not be confirmed.
- **Middlebury Snowbowl prices** may be last winter's, and the card says so.
- **Randolph pool and rink, Sam Fishman Pool, Treasure Island, Giorgetti Arena:** old or missing prices, said on the card.
- **Small evening markets** (East Dover, Arlington, Chelsea, Royalton, West Townshend) rest on the state farmers market directory.
- **61 weakest picks** have `"_strength": 1`: drop these first for a shorter list. 20-odd are small-town libraries worth keeping.

## Look again in spring

Bennington Battle Monument (elevator out all of 2026), Calvin Coolidge boyhood home, Mount Independence and Hubbardton prices (2024), Elfin Lake, Killington town pool, Olympus Pool, Rockingham Meeting House repairs, Dead Creek Visitor Center dates, and market locations for Rutland, Norwich and Dorset, which move outdoors in May.

## Soonest dates on the cards

January 10 (Ski Quechee opening), January 12 to 18 (Bradford library closed for new carpet), January 14, 15 and 20 (library clubs, Stratton lifts), January 22 (Rochester library movie), January 29 (Union Arena theme skate). These lines lapse by themselves; 26 cards have one.

## Credits

The pins use OpenStreetMap, the National Address Database and about 90 Overture Maps places. The credit lines are in the December 31 kids' programs hand-off.

## Sites that turned the cloud away

- **Refused:** hartford-vt.org (access denied), vergennesrec.org, mailchi.mp and tunbridgelibrary.org (robots rules), and okemo.com's winter page (a waiting room).
- **Only open in a browser:** vtstateparks.com's park pages and schedule.
- **Would not open:** historicsites.vermont.gov hours page, accd.vermont.gov press releases.
- The cloud's shared reading limit ran out in most hours. That was the slow part, not any site.

## Still thin, for a next round

Fair Haven, and town parks in Danby, Benson, Sudbury, Cornwall, Ripton, Shoreham, Vershire, Topsham and Washington, where no town recreation page turned up. Quick wins: Little Rock Pond, Estabrook Park (Brandon), Lye Brook Falls (Manchester), Adams Family Farm (Wilmington), Riley Rink (Manchester), and five libraries whose hours wouldn't open (Whitingham, South Londonderry, Readsboro, Benson, Winhall).
