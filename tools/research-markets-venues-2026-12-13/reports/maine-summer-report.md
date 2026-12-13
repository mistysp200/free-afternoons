# Maine markets, part 2 (spring/summer/fall 2027 + makers' markets): report

Checked 2026-12-13. Output files are in this folder:
- maine-summer-market-places.json: 30 new places (27 farmers' markets, 3 craft shows)
- maine-summer-market-events.json: 3 events (2027 craft show dates at the new craft-show places)
- No venue files (skipped, as the brief said).

None of these places already exist in places.js. Before writing an entry I searched for each name. Where a market meets at a listed place, I copied that place's ll and said so in _note: Crystal Spring Farm, Deering Oaks Park Playground, Waterfall Arts and Round Top Farm. Every other ll is null, because Nominatim was blocked: the proxy rejected it in Bash, and WebFetch was refused by robots.txt. Every entry has an _addr.

## Covered, by town
- Portland: Portland Farmers' Market (whole year: Deering Oaks Wed/Sat, then indoors Sat at 631 Stevens Ave); Portland Fine Craft Show (Aug 21, 2027)
- Brunswick: Brunswick-Topsham Land Trust Farmers' Market (Crystal Spring Farm, Sat; moving to Dionne Farm across the road during 2027); Guild Fine Craft Show: Brunswick (Oct 23–24, 2027)
- Bath: Bath Farmers' Market (whole year, Sat)
- Freeport: Freeport Farmers Market (Fri)
- Yarmouth: Yarmouth Farmers' Market (whole year: Thu summer; the winter weekday is unclear, see below)
- Cumberland: Cumberland Farmers' Market (Sat). Falmouth: Falmouth Farmers' Market (Wed)
- Windham: Windham Farmers' Market (Sat, Jun–Aug)
- Damariscotta: Damariscotta Farmers' Market (Fri, Round Top Farm)
- Camden: Camden Farmers' Market (Sat, plus Wed in summer)
- Belfast: Belfast Farmers Market (whole year, Fri)
- Blue Hill: Blue Hill Farmers' Market (Sat)
- Bar Harbor: Eden Farmers' Market (Sun); Guild Fine Craft Show: Mount Desert Island (Aug 7–8, 2027)
- Mount Desert: Northeast Harbor Farmers' Market (Thu, Jun–Aug)
- Bangor: Bangor Farmers' Market (whole year, Sun). Orono: Orono Farmers' Market (whole year)
- Augusta: Augusta Farmers' Market at Mill Park (whole year, Tue)
- Waterville: Downtown Waterville Farmers' Market (whole year, Thu)
- Wayne: Wayne Farmers' Market (Sat, Memorial Day to Labor Day, with fourth-Saturday kids' activity days)
- Skowhegan: Skowhegan Farmers' Market (whole year, Sat)
- Lewiston: Lewiston Farmers' Market (Sun; summer hours aren't on its site, so h gives the day only)
- Norway: Norway Farmers' Market at the Alan Day Community Garden (Fri evenings, Jul–Aug)
- Saco, Sanford, Kennebunk: one Saturday market each
- Kittery: Kittery Community Market (Sun, Jun–Nov, farm and craft vendors)
- Houlton: Houlton Community Market (Sat)

Pineland Farms: the "market" there is The Market & Welcome Center. It is a year-round farm store and café, and the listed Pineland Farms place already covers it. Its site shows no seasonal farmers' market or makers' market, so I added nothing.

## Overlaps with the Maine winter worker (maine-winter-*)
The winter worker made winter-only places. I followed my brief and modeled these markets as one place covering the whole year, so the following pairs need a decision. Keep one of each pair and merge or drop the other. Each overlapping entry of mine has an "OVERLAP:" line in its _note.
- Portland Farmers' Market and their Portland Winter Farmers' Market
- Belfast Farmers Market and their Belfast Winter Farmers' Market
- Augusta Farmers' Market at Mill Park and their Augusta Winter Farmers' Market
- Downtown Waterville Farmers' Market and their Downtown Waterville Winter Farmers' Market
- Skowhegan Farmers' Market and their Skowhegan Winter Farmers' Market
- Orono Farmers' Market and their Orono Winter Farmers' Market
- Lewiston Farmers' Market (my summer place) and their Lewiston Farmers' Market Winter Market (Edward Little High School). They also have the winter dates as an event, so I removed my own copy of that event.
- My whole-year places that the winter worker did not create: Bath, Bangor, Yarmouth.
- Guild Fine Craft Show: Brunswick is in the same building as their Brunswick Winter Market (Fort Andross). It is a different event, not a duplicate.

## Verified only in part
- 2027 dates are not posted yet for nearly all markets. I used the 2026 pattern from each official site and said so in _note. The exceptions are Portland (2027 summer dates are posted: Apr 17–Nov 24) and the three craft shows (2027 dates are posted).
- Some official sites show dates with no year, and the weekdays match an older or a future year. Camden fits 2025. Eden and Northeast Harbor fit 2027 or 2021. Belfast's site may be from about 2024, and Bath's footer says 2023. All are marked verify or noted.
- Yarmouth winter market: the site says Tuesdays in one place and Thursdays in another. I used Tuesday with a verify flag.
- Saco and Sanford: the sites give the day and hours but not the season months, so I assumed May–October from the summer listings. Lewiston's summer hours and months are also missing from its site.
- Freeport: the months (through late September) come from the Visit Freeport calendar, which is the town's tourism bureau, not the market's own site.
- Guild Fine Craft Shows page: the header shows 2026 dates, but the day-by-day schedule matches 2027 (MDI Aug 6–8, Brunswick Oct 23–24). Recheck in spring.
- Some street numbers came from the Maine Harvest Bucks list because the official site had none: Bath, Blue Hill, Windham, Sanford, Kennebunk and Eden. Each is noted.

## Candidates found but not verified (no official site I could read)
These were found on the Maine Harvest Bucks list, the state 2026 market list, MFFM or Visit Maine. Most appear to be Facebook-only, or their sites failed robots.txt:
- Brunswick Farmers' Market (Town Mall, Tue & Fri 8–1, May–Thanksgiving), Brunswick: no website found
- Rockland Farmers' Market (Harbor Park, Thu 9–1), Rockland: rocklandfarmersmarket.org/.com unreachable
- Rockland Makers Market (Harbor Park, summer), Rockland: rocklandmakersmarket.com unreachable
- Ellsworth Farmers' Market (Sat 9:30–12:30, 25 Pine St), Ellsworth: ellsworthfarmersmarket.com is a blank page
- South Portland Farmers' Market, South Portland: the MFFM listing is old, and the site was unreachable
- Scarborough Farmers' Market (Town Hall lot, Sun, Jun–Oct), Scarborough
- Farmington Farmers' Market (Fri, Front St; Sat, Main St), Farmington: farmingtonfarmersmarket.com belongs to a Michigan market
- Bethel Farmers' Market (Sat 9–12:30, 1 Parkway), Bethel: bethelfarmersmarket.org belongs to a Connecticut market
- Presque Isle Farmers' Market at Riverside (Sat 8:30–12:30, 19 Riverside Dr), Presque Isle
- Lewiston: Kennedy Park market (Tue 2–5)
- Bridgton (facebook.com/BridgtonFarmersMarket), Boothbay (Thu, Town Common), Bowdoinham (Sat, Mailly Waterfront Park), Brewer (Sat, 318 Wilson St), Bucksport Bay (Thu), Dover-Foxcroft Dover Cove (Sat/Tue), Fairfield (Wed/Sat), Hampden (Fri), Howland (Sun), Pittsfield (Mon), Steep Falls (Sat), Stonington (Fri), Turner (Tue)
- Belgrade Lakes Market (facebook.com/BelgradeLakesMarket)
- Bangor European Market (year-round, Sunnyside Greenhouse)
- Machias Valley Farmers' Market: machiasvalleyfarmersmarket.com redirects to a broken county PDF
- Farmers Market at Pumpkin Vine Family Farm, Somerville (pumpkinvinefamilyfarm.com/farmers-market/): verified, but it runs only on "select Sundays" May–Oct, 11–2. No 2027 dates are posted, so I made no event. Add one at the listed Pumpkin Vine Family Farm place once dates are out.
- Gardiner: Summer Ritual Market (gardinermaine.gov listed a one-day makers' market on Jul 12, 2026 at Waterfront Park, free, 50+ vendors). No 2027 date yet; ritualmaine.com was unreachable.
- Not found at all (searches ran out before I reached them): Topsham, Hallowell, Gardiner farmers' market, Biddeford, York (summer), Cape Elizabeth, Gorham, Caribou

## Why coverage stopped where it did
The session's shared WebSearch budget (200) ran out midway. I then fetched likely official domains directly until the shared WebFetch budget (400 an hour) ran out too. The unverified list above is where to pick up.

## Rechecks worth scheduling
- Late January 2027: Brunswick-Topsham Land Trust (move to Dionne Farm, opening date); Freeport (vendor sign-up opens Jan 1, so dates may follow); Portland (confirm the Apr 17 outdoor opening).
- Early March 2027: 2027 dates for Camden, Damariscotta, Blue Hill, Kittery, Wayne, Windham, Cumberland/Falmouth, Kennebunk, Saco, Houlton, Eden/Northeast Harbor. Confirm the Yarmouth winter weekday. Confirm the Guild Fine Craft Show dates.
- Early April 2027: run the unverified list above again (Rockland, Brunswick Mall, Ellsworth, South Portland, Scarborough, Farmington, Bethel, Presque Isle, Gardiner, Topsham, Biddeford, York, Cape Elizabeth, Gorham, Caribou, Machias). Look for the Rockland Makers Market and Gardiner Ritual Market 2027 dates, and Pumpkin Vine market Sundays.
