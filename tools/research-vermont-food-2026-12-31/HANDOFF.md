# Vermont food picks: hand-off for a PC session

Finished January 1, 2027. Nothing here is live, no database was touched, and `main` was not touched. This waits for the Vermont page (`research/vermont-site-dec-31`), which stays hidden until Ryan says yes.

**208 new food picks, all with a pin and open months, each read twice. 27 more are reused from the New Hampshire page.** Counted against the 909 Vermont places the other branches hold (478 on the site branch with southern Vermont in, 431 northern).

| | Places open | Food picks open | No pick within 6 miles | None within 8 miles |
|---|---|---|---|---|
| Any month | 909 | 235 | 48 | 5 |
| January | 772 | 208 | 53 | 8 |
| July | 849 | 221 | 57 | 8 |

With only the 27 reused picks, 723 places had nothing within 8 miles.

| County | New picks | Open in January | Open in July | Exact pins |
|---|---|---|---|---|
| Addison | 15 | 13 | 14 | 14 |
| Bennington | 15 | 12 | 14 | 14 |
| Caledonia | 10 | 10 | 9 | 10 |
| Chittenden | 32 | 27 | 31 | 28 |
| Essex | 2 | 2 | 2 | 2 |
| Franklin | 7 | 7 | 7 | 7 |
| Grand Isle | 5 | 4 | 5 | 4 |
| Lamoille | 14 | 14 | 13 | 9 |
| Orange | 8 | 5 | 8 | 7 |
| Orleans | 12 | 9 | 12 | 12 |
| Rutland | 19 | 18 | 18 | 18 |
| Washington | 21 | 21 | 19 | 20 |
| Windham | 26 | 23 | 23 | 23 |
| Windsor | 22 | 18 | 20 | 22 |
| **All** | **208** | **183** | **195** | **190** |

## Files
- `picks.json`: the 208, most useful first. The site takes only n, t, ll, pa, k, w, m and web; everything after that is research.
- `reuse-live-nh-picks.json`: 27 picks already live in `nh/eats.js` that are in Vermont or a short drive over the river. Town names are switched for the Vermont page ("Norwich", "Hanover, NH"). Sunnyside Coffee in Fairlee had no months there; its own page says open every day, so it reads "all" here.
- `held.json`: 152 leads not used, each with the reason and what would settle it (`phone`, `browser`, `spring`, `left off`).
- `cover.js`: counts coverage, January and July apart. `--list` names the gaps.
- `kit/`: briefs, second-reading notes and the fast pin lookup, to reuse for the next state.

## Steps
1. Read `CLAUDE.md`. `git pull`, `git status`, no other session in the folder, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. Have the Vermont page and both places batches in first.
3. `git fetch origin research/vermont-food-dec-31`, then `git checkout origin/research/vermont-food-dec-31 -- tools/research-vermont-food-2026-12-31`
4. `node tools/food-append.js vt/eats.js tools/research-vermont-food-2026-12-31/picks.json` (adds 208)
5. `node tools/food-append.js vt/eats.js tools/research-vermont-food-2026-12-31/reuse-live-nh-picks.json` (adds 27, total 235)
6. `node tools/research-vermont-food-2026-12-31/cover.js`. It should print the first table above.
7. `node tools/check.js`. Commit only on All clear. No trip-list SQL: these are food picks, not places.

**Tested** on a copy of the Vermont page with all 909 places: steps 4 to 7 ran and `check.js` ended "All clear. Preview, then publish." Nobody has looked at the cards in a browser yet.

## Pins
190 exact: the state address point and a mapped business of that name agree, or the map has the lodge or shop itself. 18 approximate (`"pa": 1`): address only, or the two disagree. Each `pinSrc` says which. Sources: National Address Database, OpenStreetMap, Overture Maps (December 16, 2026 release). Look first at Johnson General Store (its page prints a street corner, no number), the two von Trapp spots, Plainfield Co-op Deli (moved to Route 2) and Wally's Place (moved to Community Lane).

## Calls made
- **Months are the sure ones.** Stands with no printed closing date stop in September. Ski lodges are December to March. Trail Break (Quechee), Prouty's Parlor (Rutland), Woodstock Scoops and Willoughby Lake Store were cut from all year because no page shows them open in winter.
- **Pubs and taverns** are in only where their own page has a kids' menu or welcomes children: The Belfry, Essex House, Jericho Cafe & Tavern, von Trapp Bierhall, East Side, The Forge, Quarry Kitchen.
- **Pizza**: seven places, mostly where little else serves the spot.
- **Silloway Maple** (Randolph Center) is also a place card, so it will show as food on its own card. Drop the pick if that looks odd.
- **Roxbury Country Store** and **K's Creamery** (Stamford) have snacks or sweets, not meals. Each is the only food near its town.
- **No link** for Roasters Café, Willoughby Lake Store and Riverside Restaurant: no page of their own found, so the card opens the map.
- **Burton Island Bistro** is ready in `held.json`, but only a ferry reaches it. Add it when `vt/places.js` has `BOATS` for "Burton Island" and the park card carries `bo:"Burton Island"`. Before that it would show as steps from the mainland parks.
- **Yellow Deli** (Island Pond and Rutland): left off for Ryan to decide.

## Look again before launch
- **For sale but open**: J.J. Hapgood (Peru) and North Star Bowl & Pizza (Wilmington).
- **No 2026 sign, kept as likely open**: Mae's Place (Brandon), Boule Bakery (St. Johnsbury), Cafe Lotti (East Burke), The Village Restaurant (Hardwick), Amy's (Brattleboro), O'Maddi's (Northfield), Village Trading Post (Jacksonville). 71 picks in all are `"conf": "medium"`; `note` and `check` say why.
- **Spring**: opening months for Village Creeme Stand (Bristol), K's Creamery, Will-O-Barn (Brownington), Seb's (South Hero), and the 23 leads marked `spring`.

## Still without food within 8 miles
- **All year**: Danby library, East Fairfield rail trail and Branon maple orchard, Groton library, Fox Field trail (Gilman).
- **January only**: Mountain Meadow Preserve (Pownal), Stamford library, Mount Pisgah and Mount Hor trails.
- **July only**: Texas Falls and Silent Cliff (Hancock), Goshen Dam.

## Calls that would fix the most
Pond Village Pub in Brookfield (802-431-0462: are children welcome, which days), Upper Valley Grill in Groton, Fairfield Market, The Abbey in Sheldon, Franklin General Store, Little Bluestem Coffee in Rochester (was due to open around New Year), Willoughby Lake Store (is the kitchen open in winter).

## Sites that turned us away
- **Rules for automated readers said no, or the browser was blocked, so left alone**: fallsgeneralstore.com, playcafevt.com, theguiltyplatediner.com, higgiesicecreamandgrill.com, oldschoolbagels.com, mooselookdiner.com, hardwickgazette.org.
- **Would not answer (may be down)**: about 40 small sites, among them waysidestore.com, dairycentervt.com, theabbeyrestaurant.net, mckeespubsvt.com, singletonsvt.com, teagostore.com, willoughbylakestore.com.
- **Never link, now gambling, parked or unrelated pages**: sneakersbistro.com, bridgewatercornerstore.com, bigfattybbq.com, chelsearoyaldiner.com, thegleanery.com, wardsborocountrystore.com, northstarpizza.com, franklinsinproctor.com, swissfarmmarket.com, and Bernie's old site in Montgomery.
- The cloud's hourly page limit slowed this job several times. It is not a block on the PC.

No facts come from Yelp, Google or Tripadvisor.
