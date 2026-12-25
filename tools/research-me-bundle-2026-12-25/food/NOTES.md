# Maine food picks: hand-off for a PC session

Researched December 24, 2026. Nothing here is live and `main` was not touched. Counts are against `main` at `e59f690d` (2,443 places, 183 food picks) with rough positions, so they can move a little with real pins.

| Maine places with no food pick near | Site today | Today, once months are right | With these 126 |
|---|---|---|---|
| Within 6 miles, any month | 351 | 351 | 143 |
| Within 8 miles (what a card shows), any month | 212 | 212 | 69 |
| Within 6 miles, January | 551 | 635 | 245 |
| Within 8 miles, January | 299 | 385 | 114 |

The January count was too kind: 60 of the 183 picks have no months, and the site shows those all year, ice cream stands included. `months.json` fixes that, so do both parts together.

By county, none within 6 miles, before and after: Aroostook 53 to 29, Washington 49 to 18, Oxford 43 to 12, Penobscot 31 to 23, Somerset 28 to 14, Piscataquis 25 to 21, Kennebec 19 to 2, Waldo 19 to 6, Franklin 18 to 7, Hancock 16 to 4, York 15 to 0, Knox 13 to 1, Cumberland 11 to 2, Lincoln 6 to 2, Androscoggin 5 to 2.

## Files
- `picks.json`: 126 picks in 128 rows, the ones that help the most places first (`helps`). Everything after `web` is research and never reaches the site. Each was read twice, by different readers; `conf` is high for 71.
- `months.json`: 79 changes to picks already on the site: 54 blanks filled, 25 seasons widened or narrowed, 2 links.
- `lookup-me.json`: the picks that need a pin, in the form `lookup.js` takes.
- `held.json`: 175 leads that are not ready, each with the reason and what would settle it (`phone`, `browser`, `spring` or `left off`).
- `apply-months.js`, `cover.js`: apply the months; check pins and recount.

## Steps
1. Read `CLAUDE.md`. `git pull`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/me-food-picks-dec-24`, then `git checkout origin/research/me-food-picks-dec-24 -- tools/research-me-food-2026-12-24`.
3. `node tools/research-me-food-2026-12-24/apply-months.js`. It touches only rows whose name, town and old months still match, and prints any it skips.
4. Pins: `node tools/local-pins/lookup.js me --file tools/research-me-food-2026-12-24/lookup-me.json`. Review the list. Copy good pins (high, and medium after a look) into `ll`, matching on name AND town (there are two called Milk & Honey), and save as `research/me-food-pinned.json`. Fold'd Community Diner is in Somersworth, NH: use the `nh` files.
5. Pleasant Point Inn and The Birches each have two rows, one for summer and one for winter. Give both rows of a pair the same pin. Both must be in the same `food-append.js` run, or the second is skipped.
6. No Google pins. Never copy `near` into `ll`. A pick with no sound pin stays without `ll` and is skipped. An address-only pin may go in with `"pa":1`, the "Approximate pin" note.
7. `node tools/research-me-food-2026-12-24/cover.js research/me-food-pinned.json`. Fix every LOOK and NO PIN line, or leave the pick out.
8. `node tools/food-append.js eats.js research/me-food-pinned.json`.
9. `node tools/check.js`. Publish only on "All clear", then `node tools/verify-live.js`.

A dry run on a copy of `main`, with stand-in pins, applied all 79 changes, added all 128 rows and ended "All clear. Preview, then publish." No trip-list SQL is needed.

## Pins that need care
- **Puzzle Mountain Bakery** (Newry): one source prints 824 Bear River Road, another 806. It has no page of its own.
- **Farm & Table at Toddy Pond** (Monroe) is the food for ten places, so its Carver Road pin decides them.
- **Lori's Cafe** and **John's Ice Cream** (Liberty) carry the Liberty area the same way.
- **Harbor and mountain spots**: Northern Lights is in the Jordan Hotel (27 Grand Circle), not at the resort's main address. Big Moose cafeteria is in the ski lodge.
- **Bagaduce Lunch**: the ZIP is in doubt (04476 or 04617).

## Weakest picks: look before publishing
- **Elmer's Country Store** (Columbia Falls): sells gas and its chicken is a franchise counter, but it is the only winter food for nine places.
- **Farm & Table at Toddy Pond**: dinner by reservation, Friday and Saturday only.
- **Pleasant River Drive In** (Columbia Falls): closed early on September 2 with building damage; says it will be back in spring 2027. Look again in May.
- **Water's Edge** (Edgecomb), **Dean's** (Portage Lake), **The Island Market & Supply** (Swans Island), **The Pine Tree Store** (already listed): open, but each has been for sale.
- **Hope General Store**: new owners right after December 29. Recheck in January.
- **JimBob's** (Denmark): its site sits on a free address, so it may not be the store's own.
- **No 2026 sign found**: Sweet & Savory, Waterboro Market, Fold'd, Washington General Store, Coffin's, Nook & Cranny. Current pages, no date.
- **The Alna Store**: weekends only, nothing about children.
- **Months that are careful guesses**: Harbor Table (likely open past October), The Slice, Anderson's, Sue's, Otis, Bagaduce, Long Lake Creamery, and the winter half of The Birches.

## Edge-case calls made
- **Stores that sell gas** are in only where they have a real kitchen: Whiting, Moosabec, Steuben, Otis, Cobbie's, JimBob's, Waterboro, Uncle Pete's, Coffin's, Amherst, Elmer's. Dresden Take Out was left off as a convenience counter.
- **Pubs and taverns** are in only with their own kids' menu: Deck House, Doolin's, The Lakeshore House, Foggy's, The Public House. Lake St. George Brewing (Liberty) is held: its own site says nothing about children.
- **Sweet Cheeks Diner & Bar** is in for its daily breakfasts; it has karaoke at night.
- **Pizza**: one pizza-only shop in 126 (Jonesport).
- **Left off as too dressy or too thin**: the Lucerne Inn (Dedham), Trailside at Leisure Life (Greenville), Hawk's Nest (West Forks), Bold Coast Coffee, The Lake Store.
- **Seasonal spots** with no printed closing date end in the last sure month. Kate's Kones, Homeport, Raymond's and J.M. Gerrish are set to June to August until someone can say better; what is certain is that they are shut in winter.
- **Facebook-only spots** (35) were read signed out; only the newest post shows, so their months lean on December 2026 posts.

## Food across the water
Twelve cards show food that is close on a map and a long drive by road, and still have none on their own side: South Bristol (Thompson Ice House, Seal Cove Shore, Plummer Point, Library Park, Tracy Shore, Rutherford Island: food shown is in Boothbay), Cushing (Cross Cushing, Pleasant Point, Olson Field: Port Clyde), Friendship (Martin Point: Round Pond), Westport Island (Bonyun, Beaver Pond: Georgetown and Southport). About 25 others had the same trouble and now have food on their own side, though the far side can still show beside it. The fix used for New York (`foodSide`) could be extended to these peninsulas. That is a behavior change, so it is not done here.

## Still bare past 8 miles (69)
Mostly deep woods: Baxter, Katahdin Woods and Waters, the Allagash, the AMC lodges, Gulf Hagas, Parlin Pond. Real towns left: Cutler (4 places), Grand Isle, Stockholm, Eagle Lake, Ashland, Corinth, Bradford, New Vineyard, Vanceboro, Robbinston, Starks, Isle au Haut.
In January only, the biggest gaps are Georgetown (6), Mexico and Rumford (6), Monhegan (3) and Island Falls (3).

## Calls that would fix the most
- Downtown Deli and Bakery, Fort Fairfield (6 places; opened in 2026, page not readable signed out).
- Center Lovell Market, 207-925-1051 (10 places near Lovell, a daytime choice).
- Georgetown Country Store (10, winter), Brisson's in Waterford, 207-583-8260 (last post 2021), Scovils in Harrington (8, sign-in wall).
- AMC, 603-466-2727: can day visitors eat at its lodges? Up to six places.
- Harbor Table, 207-244-8100: open January to April? About 20 places.

## Seen on the way, for picks already listed
- **Maine Diner** (Wells): chapter 11 and a postponed auction in June 2026. Open then; no later news found.
- **Airline Lodge** (Beddington): its link is dead and the building may be for sale. **Sherry's Kitchen** (Vinalhaven): the island chamber lists it as catering only. **Elaine's** (Milo) no longer serves breakfast. **Holbrook's** now goes by The Holbrook Store.
- **College dining halls** shut from about December 19 to mid-January, which one month range can't show.
- **Still no months**: The Island Market (Islesboro), Elaine's, Common House of Pizza, Gonneville Farm, Jo's Diner, Airline Lodge. Phone calls.
- Closed for good, never add: Jodie's Cafe (Wiscasset), Lunt's Deli (Frenchboro), The Lunch Pad (Livermore Falls), Columbia Falls General Store, the Morgan's Beach snack shack (Enfield), Long Lake Sporting Club (no longer a restaurant).
- **Never link `wildgracefarm.com`** (Liberty): it now leads to a gambling site.

## Sites that refused or didn't open
- **Refused automated reading**: `mainediner.com`, `sherryskitchenvinalhaven.com`, `pressherald.com`, `sunjournal.com`, `lcnme.com`, `pleasantriverdrivein.com`, `loopnet.com`, `raveis.com`, Facebook pages behind a sign-in (Scovils, Young's Market, Kawanhee Inn, Lake St. George Brewing, Slow Bell Cafe, Sportsman's Kitchen).
- **Bot check, left alone**: `rangeley-maine.com`, `harpswellmaine.org`, the Town of Otis site.
- **Their rules file wouldn't load, so not read**: `themontsweag.com`, `kateskones.com`, `houltonfarmsdairy.com`, `shiretowninnandsuites.com`, `dresdentakeout.com`, `newwahgarden.com`, `thestorekeepers.weebly.com`.

No facts come from Yelp, Google or Tripadvisor.
