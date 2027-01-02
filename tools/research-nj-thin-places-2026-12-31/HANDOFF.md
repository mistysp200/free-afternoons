# North Jersey's thin places and food: hand-off for a PC session

Research dates: December 31, 2026 and January 1, 2027. Nothing here is live and `main` was not touched. Built and tested on `main` at `ad421226`.

The ask, in the owner's words: "let's research anywhere that's thin".

**286 new places to visit and 13 food picks, every one with a map pin.** 282 places were read a second time against their own pages; the other four are named under "Look by eye".

## Counts

`coverage-audit.js nnj --areas` (branch `research/alberta-vermont-expansion-dec-21`), on `main` and on a copy with everything in. It files a card by its pin, so one near a county line can sit next door.

| County | New here | Places now | After |
|---|---|---|---|
| Bergen | 106 | 73 | 179 |
| Monmouth (northern towns) | 28 | 37 | 62 |
| Warren | 23 | 49 | 72 |
| Somerset | 21 | 70 | 93 |
| Sussex | 20 | 44 | 63 |
| Hunterdon | 18 | 59 | 77 |
| Hudson | 18 | 65 | 83 |
| Middlesex | 14 | 66 | 81 |
| Morris | 14 | 153 | 167 |
| Passaic | 13 | 65 | 78 |
| Essex | 7 | 79 | 86 |
| Union | 4 | 73 | 77 |
| **All** | **286** | **927** | **1,213** |

The 200 trails on `research/nj-trails-preserves-dec-25` and the 143 kids' programs on `research/kids-programs-ready-dec-31` come on top. None of these repeats them.

By kind: 126 parks with playgrounds, 63 libraries (44 in Bergen, which had 17), 16 places to swim, 16 museums, 14 historic sites, 14 farmers' markets, 11 farms, 8 trails, 6 family fun places, 5 for skating, 4 campgrounds, 2 beaches, 1 arts center.

Food picks: 108 to 121. Live places with none within 6 miles: 46 to 17.

## Files

| File | What |
|---|---|
| `places-<county>.json` | the places, strongest first, pins set (`"pa": 1` on 29) |
| `food.json` | 13 food picks with pins |
| `apply-search.js` | one search fix in `index.html` |
| `pins-to-check.md`, `check-nj.json` | every pin and its source; the same list for `lookup.js` |
| `evidence.json`, `evidence-by-hand.json` | exact words for `recheck.js add`; the rest to open by hand |
| `held.md`, `held-with-cards.json` | 473 looked at and left out, and why; 8 full cards that only lack a pin |
| `notes/` | towns walked, doubts and leads, area by area |

Fields that start with `_` are notes for you; the add scripts leave them out.

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, and make sure no other session is using the folder. Then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. ```
   git fetch origin research/nj-thin-places-dec-31
   git checkout origin/research/nj-thin-places-dec-31 -- tools/research-nj-thin-places-2026-12-31
   ```
3. Pins: `node tools/local-pins/lookup.js nj --file tools/research-nj-thin-places-2026-12-31/check-nj.json`. Look at any that differ by more than 300 m, and at the first two lists in `pins-to-check.md`.
4. Add each county file, Bergen first: `node tools/add-places.js nnj/places.js tools/research-nj-thin-places-2026-12-31/places-bergen.json`, then the rest the same way. It stops on a name already there; take that one out.
5. `node tools/food-append.js nnj/eats.js tools/research-nj-thin-places-2026-12-31/food.json`
6. `node tools/research-nj-thin-places-2026-12-31/apply-search.js`, then settle the search limits below.
7. ```
   node tools/restroom-rule.js --write
   node tools/parking-hint.js --write
   node tools/build-drive.js
   node tools/build-near.js
   node tools/recheck.js add tools/research-nj-thin-places-2026-12-31/evidence.json
   node tools/listed-places-sql.js
   node tools/why-go.js
   node tools/season-check.js --list
   ```
   `why-go.js --accept` with the new names only. `season-check` names two new cards, Burnt Mills Park and Pluckemin School House Park, and both are right: Bedminster closes its parks December through March.
8. The live cards to fix (below), then `node tools/check.js`. Preview, publish only on `All clear`, then `node tools/verify-live.js`.
9. **Trip list:** adding these names needs the owner's yes.

Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it. `recheck.js add` refuses words that aren't on the page; the words here came through a page reader, so open the page and copy them again.

## Test result

On the copy, with `apply-search.js` in, `check.js` found one problem: nine of 993 search tests. With the limits in the last column it ended `All clear. Preview, then publish.` This branch does not change the limits. Look at each order with real drive times first.

| North Jersey search | Wanted | Limit now | Comes | Ahead of it | Limit it would need |
|---|---|---|---|---|---|
| museum | Stickley, Botto House | 2 | 4, 3 | Wayne Museum, Montville Museum | 4 |
| muesum | the same | 3 | 4 | the same | 4 |
| lenape | South Mountain Reservation | 2 | 3 | Lenape Park (Raritan Township) | 3 |
| water park, waterpark | DreamWorks Water Park | 1 | 3 | Tomahawk Lake, Mountain Creek | 3 |
| christmas, xmas | Ringwood Manor | 4 | 5 | four tree farms | 5 |
| hockey | Prudential Center | 4 | 5 | Ice House (Hackensack) | 5; 16 once the kids' programs are in |
| ice skating | Mennen Sports Arena | 5 | 6 | Mackay Park and Ice Rink | 6 |

All are real matches, mostly nearer to Kinnelon. The water parks and tree farms are closed now, and the page puts closed places last in winter.

`apply-search.js` fixes a real fault: "ferry" from Jersey City found the library in Little **Ferry**. It works beside the trails batch's own search script.

Not run here: drive times and nearby minutes (286 places wait for them), `parking-hint.js`, `recheck.js add`, and looking at the pages in a browser.

## Pins

- **223 exact from official addresses or two agreeing sources**, 34 from one source or chosen one at a time, 29 approximate. None typed by hand, nothing from Google or Yelp.
- Sources: US National Address Database, OpenStreetMap and Overture places (December 16, 2026 release). 136 pins lean on Overture, so the credit line from the pin finder job must be on North Jersey.
- Eight more places have no pin and stay out: Ross Applegate Park, Silver Creek Park, Brant Park Skate Park, Thompson Playground, Hrizcak Field, Clove Lake Playground, Joseph Turner House, 11th Street Oval.

## Look by eye before publishing

- **Not read twice:** Dumont, Edgewater and Garfield libraries and Marlboro's county branch. Their sites would not open again. Garfield's Saturday hours disagree (1-5 on its own site, 9:30-5 on the system's); Marlboro's Monday to Thursday closing time needs one look.
- **Lodi Memorial Library** is closed for renovation through January 4. Confirm it reopened, then drop those lines.
- **Prices or hours only in a picture:** Tomahawk Lake's gate price (fill `kc`, `ac`), Mackay rink's skating times, Ice House session times, the NJAA Observatory's newest hours.
- **East Hills Park (Livingston)** is closed for deer hunting through February 20 (`cx` is set). Best added after that.
- **Swimming:** the card says what a visitor pays. Graydon, Leonia, Old Mill and Mahwah sell season memberships to other towns but no day pass. Palisades Park's $30 visitor day price is our reading of its 2026 form. Walters Park's pool names no visitor rule or price.
- **Woodland Park library** seems to be back at 7 Brophy Lane; its building page still gives the old address.
- **Blairstown and River Edge farmers' markets:** nothing dated confirms this year.
- **Glotzbach playground (Nutley):** the town calls it "available to all Nutley residents", with no rule against visitors. Kept.

## Calls made

- Every town library with confirmed hours is in, even where its page names nothing special for kids (Northvale, Paramus Reid branch).
- Pools, lakes and parks for residents or members only are left out: Glen Rock, Ramsey, Park Ridge, Crestwood Lake, Fair Lawn, Hope's park, Hardyston's complex.
- Orchard View Lavender Farm is out; its own page says it closed.
- Weakest, first to drop: Hillman Park, Vogt Park, Harrington Park Farmers Market, Reid branch, Northvale library.
- Food without a winter closing date: Shivers, Magnifico's and Hot Dog Johnny's say all year, likely but not proven. Stony Point Family Diner's hours come from a local directory.

## Live cards to fix

- **Hunterdon County Library, Headquarters** ("Check the website for hours"): Mon-Thu 9-9, Fri-Sat 9-5, Sun 1-5. `h: "1-4 9-21;5-6 9-17;0 13-17"`
- **Hunterdon County Library, South County Branch** (the same): Mon 9-5, Tue-Wed 9-9, Thu-Sat 9-5, closed Sun. `h: "1,4-6 9-17;2-3 9-21"`. Both from https://www.hclibrary.us/about/Affiliates
- **Memory Park (Newton):** the tip says to call about visitors. The pool takes them: $10 a day ages 3-54, $5 for 55 and up, 2 and under free with a paid parent, cash only. https://www.newtontownhall.com/310/Pricing
- **Readington and Three Bridges libraries** also close Saturdays in August.
- **Old Bridge ice arena:** compare prices and season (October 12 to March 27). https://www.oldbridge.com/page/recreation/
- Waiting trails batch: **Turkey Brook Park** has the Pirates Cove splash pad from May 29 (https://www.mountolivetwpnj.org/535/Pirates-Cove---Splash-Pad); **Hugh Force Canal Park** has a playground, picnic area and fishing (https://whartonnj.com/index.php/departments/recreation); **Thompson Park (Monroe)** has playgrounds and a small zoo (https://jamesburgborough.org/residents/services/parks.php).

## Still thin

No park page turned up for Dumont, New Milford, River Vale, Allendale, Park Ridge, Bogota, Carlstadt, Cliffside Park, Garfield, Hasbrouck Heights, Little Ferry, North Arlington, Ridgefield, Rochelle Park, Wallington, South Bound Brook, Far Hills or Hampton. New Milford and Washington Township (Bergen) libraries have hours in `held.md` and need only a card. Best leads: Flemington Ice Arena, Carteret Waterfront Park, Nutley Museum.

No food found near Hardwick, Walpack, Stillwater, Oak Ridge, Randolph or Ringoes (Everitt Farms).

## Sites

- **Refused (robots rule):** frenchtownboro.com, and the rules PDF on phillipsburgnj.org.
- **Would not open, cause not given:** nmplnj.org, oakland-nj.gov, monmouthcountylib.org, harmonyridgecampground.com, maddysdiner.com, magnificosicecream.com and a few more, in `notes/`. Try them from the PC.
- **A slip:** one research helper opened two ecode360.com pages, a host on the refused list. Nothing from them is used.
- **Never link:** newtonfiremuseum.org, mackeysorchard.com, belviderepool.com (all now show unrelated pages).

## Look again

January 5 (Lodi library), February 21 (East Hills Park), April and May (pools, spray parks, markets, Big Bear Gear, Mountain Creek's 2027 prices), November (tree farms).

Row for the gaps log: Jan 1 | Bergen had 28 towns with nothing and 4 playground cards | Earlier passes worked from attractions and county lists, and never walked the town libraries and town parks there | Count towns with nothing listed after every pass, and walk the library system's member list first
