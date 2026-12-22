# Expansion plan: finish the four sites, then all of Alberta, then Vermont

Written Dec 21, 2026 (evening, Eastern). Research and planning only: no listing, page or database was changed. Branch `research/alberta-vermont-expansion-dec-21`.

**The owner's order:** existing places first ("if we reach the golden points for existing places"), then all of Alberta, then Vermont. "Golden points" is read here as: today's places are filled in and checked. If he meant something else, change `LINE` in `tools/coverage-audit.js` and nothing more.

**Where it stands:** no site has passed yet. 1,124 listings need opening. Once they're done and the thin event counties are filled, Alberta can start the same day with Calgary and Edmonton, which need no code change.

## 1. Where the four sites stand

Measured on data commit `227ed4b3` (Dec 21, 9:10 PM Eastern) with `node tools/coverage-audit.js`. A PC session was still publishing, so rerun it before acting. Full output: `coverage-2026-12-21.txt`; as data: `coverage-2026-12-21.json`.

"Missing" means blank, or a card that only sends people elsewhere ("Check the website for current hours"). A card that says "no hours posted" or "nowhere official lists this information" is **checked**, not missing.

| | Maine | New Hampshire | North Jersey | Central Alberta |
|---|---|---|---|---|
| Listings | 2,369 | 645 | 765 | 929 |
| Hours missing | 46 | 76 | 13 | 38 |
| Cost missing | 337 | 72 | 81 | 71 |
| Parking missing | 180 | 0 | 32 | 182 |
| Marked unconfirmed | 66 | 1 | 2 | 34 |
| Rough pins, not marked approximate | 21 | 33 | 7 | 2 |
| No food pick within 6 miles | 326 (14%) | 125 (19%) | 27 (4%) | 183 (20%) |
| Areas under 25 places | none | none | Hudson (13) | Rocky Mountain House and Nordegg (21) |
| Areas under 5 upcoming events | 6 | none | 2 | 4 |
| **Listings to open** (any of the first five) | **545** | **180** | **128** | **271** |

Reported, but not part of the line:

| | Maine | New Hampshire | North Jersey | Central Alberta |
|---|---|---|---|---|
| Restrooms never looked for | 1,156 | 499 | 302 | 388 |
| Restrooms looked for, no official statement | 359 | 0 | 141 | 154 |
| No "Did you know?" fact | 410 | 157 | 218 | 332 |
| Hours only in words (the map shows "check first") | 183 | 59 | 113 | 162 |
| Parking is a street address and nothing more | 804 | 410 | 267 | 360 |
| Pins marked approximate | 305 | 40 | 87 | 214 |
| Upcoming events (typical day) | 639 (34) | 224 (10) | 764 (31) | 434 (24) |

### County by county, the thin ones
- **Maine events:** Aroostook 0, Washington 0, Franklin 1, Piscataquis 3, Somerset 3, Oxford 4. Cumberland has over 230.
- **North Jersey events:** Hunterdon 0, Warren 0. **Places:** Hudson 13.
- **Central Alberta events:** Parkland, Drayton Valley and west 0; Calgary's ring 3; Rocky Mountain House and Nordegg 3; Banff, Canmore and Kananaskis 4. **Places:** Rocky Mountain House and Nordegg 21.
- **New Hampshire:** no county fails, but Jan 17 and 18 have under 3 events. Coos, Sullivan and Cheshire have the least food nearby.

## 2. The finish line (proposed)

A region is ready when every row passes. The script prints the pass or fail and how many are left.

| Check | Line | Why there |
|---|---|---|
| Hours, cost | under 1% missing | A plain "no hours posted" or "no fee posted" counts as answered, so this is reachable. The 1% covers listings added that week |
| Parking | 0 missing | The owner's rule: never blank, with the fallback line when nowhere official says |
| Unconfirmed | under 1% | "Vetted 100% first" |
| Pins | 0 rough unless marked approximate | His Dec 15 pin rule |
| Food within 6 miles | 80% of listings | Some trailheads have nowhere to eat nearby. Another job is adding Alberta and New Hampshire picks |
| Places per county or area | 25 | The point where a town in that county gets a real choice. Set by judgment |
| Upcoming events per county or area | 5 | Same, by judgment |
| Quiet days | none under 3 events in the next 30, holidays aside | Every day has something on |

**Left out of the line on purpose:** facts, tips and restrooms. On Dec 21 he asked for places, events and sports before more facts, and 2,345 places have never had a restroom check, which would hold Alberta back for a long time. They carry on alongside. New places still get their restroom check when they're added.

An address with nothing said about parking counts as answered, as it did for New Hampshire's launch. If he wants more than that, 1,841 listings go back on the list.

## 3. Gaps, in the order worth doing

One read of a listing's page can settle hours, cost, parking and confirming together, so do 1 to 4 as a single pass, listing by listing, not four passes. `--list todo` prints exactly what each one needs.

1. **Cost: 561.** The biggest gap, and not in tonight's PC hand-off. 167 are clubs, classes and teams; new league listings are adding more. Maine has 337, mostly trails, libraries, playgrounds and museums that are likely free, but each needs its page to say so.
2. **Parking: 394.** Also not in tonight's hand-off. Alberta 182 (libraries 51, playgrounds 49, pools 16, museums 16), Maine 180, North Jersey 32.
3. **Hours: 173.** New Hampshire's 76 are mostly trails and parks still reading "Check the website for current hours"; if the page posts none, say "no hours posted".
4. **Unconfirmed: 103.** The PC session is on these.
5. **Events in the 12 thin counties and areas above.** Start with Aroostook and Washington (Maine), Hunterdon and Warren (North Jersey), and Parkland (Alberta): library calendars first.
6. **Rough pins: 63.** New Hampshire 33, Maine 21. Confirm each or mark it approximate.
7. **Places:** 12 more in Hudson County, 4 more around Rocky Mountain House and Nordegg.
8. **A quick win that isn't on the line:** 517 listings have their hours written out while the map still says "check first". About half name clock times and need no research, only the `h` field filled from the words already there.

## 4. All of Alberta

### What the site covers now
The town list stops about 200 km from Red Deer (326 towns); a few listings sit farther out, like Writing-on-Stone. That already takes in Calgary, Edmonton, Banff, Drumheller and Camrose. Listings by area: Red Deer and Lacombe 183 places, Edmonton's ring 128, Calgary 96, Stettler–Hanna–Drumheller 82, Calgary's ring 78, Edmonton 60, Camrose–Wetaskiwin 56, Olds–Sundre 42, Banff–Canmore 31, Parkland 31, Rocky 21, Brooks and southeast 11.

**The surprise is inside the circle, not outside it.** Calgary (1.3 million people) and Edmonton (1 million) are the thinnest places on the site for their size, and a third of Calgary's non-club listings are thrift shops and toboggan hills. On the cities' own lists:

| | On the official list | Not on the site |
|---|---|---|
| Calgary libraries | 22 | 21 |
| Calgary City indoor pools | 13 | 12 |
| Calgary YMCAs | 7 | 5 |
| Calgary outdoor pools | 8 | 8 |
| Calgary toboggan hills | 22 | 12 |
| Edmonton libraries | 21 | 20 |
| Edmonton outdoor pools | 5 | 5 |
| Edmonton river valley parks | 20 | 11 |

### One site or several: one
**One Alberta site.** The database already treats Alberta as one region (`ab`), Maine already runs 2,369 listings on one page, and people pick a town and a drive time, so a Lethbridge family never wades through Red Deer. Several sites would split accounts' home pages, search ranking and upkeep, and would cut Calgary off from Drumheller and Banff.
- **Page weight:** `reddeer/places.js` is about 300 KB compressed and Maine's is about 970 KB. If Alberta grows to Maine's size it weighs what Maine weighs today. Past that, both need the lighter loading that the 50-state plan covers.
- **Name:** "Alberta" replaces "Central Alberta" when the first area outside today's circle goes live (step 2 below), not before.

### Order of work
Areas match `HUBS` in `tools/coverage-audit.js`, so the script measures each as it fills. Populations are the 2021 census.

| Step | Area | Main towns | Start with | Sources file |
|---|---|---|---|---|
| 1 | **Calgary and Edmonton in depth, with their rings** | Calgary, Airdrie, Cochrane, Okotoks, High River, Chestermere, Strathmore; Edmonton, St. Albert, Sherwood Park, Spruce Grove, Stony Plain, Leduc, Beaumont, Fort Saskatchewan, Devon | The 94 named above, then Calgary's 78-park list, inclusive playgrounds, arenas | `sources/ab-cities.md` |
| 2 | **Lethbridge and southwest** | Lethbridge 98,406; Taber 8,862; Coaldale 8,771; Raymond 4,199; Cardston 3,724; Pincher Creek 3,622; Fort Macleod 3,297; Crowsnest Pass; Waterton | Waterton, Head-Smashed-In, Frank Slide, Remington Carriage Museum, Helen Schuler Nature Centre, Birds of Prey Centre | `sources/ab-south.md` |
| 3 | **Medicine Hat, Brooks and southeast** | Medicine Hat 63,271; Brooks 14,924; Redcliff 5,581; Bow Island 2,036; Oyen 917 | Cypress Hills, Dinosaur, Writing-on-Stone, Medalta, Police Point, Brooks Aqueduct | `sources/ab-south.md` |
| 4 | **Jasper, Hinton and Edson** | Hinton 9,817; Edson 8,374; Jasper | Jasper after rechecking closures, Beaver Boardwalk, Switzer park | `sources/ab-north.md` |
| 5 | **Grande Prairie and Peace Country** | Grande Prairie 64,141; Peace River 6,619; High Level 3,922; Fairview 2,817; Grimshaw 2,601; High Prairie 2,380; Beaverlodge 2,271; Grande Cache | Philip J. Currie Dinosaur Museum, Muskoseepi Park, Eastlink Centre, Dunvegan | `sources/ab-north.md` |
| 6 | **Lakeland, Cold Lake and Lloydminster** | Lloydminster 19,739 (Alberta side); Cold Lake 15,661; Bonnyville 6,404; St. Paul 5,863; Vermilion 3,948; Lac La Biche | Kinosoo Beach, Métis Crossing, Victoria Settlement, Whitney Lakes | `sources/ab-north.md` |
| 7 | **Whitecourt, Slave Lake and Athabasca** | Whitecourt 9,927; Slave Lake 6,836; Westlock 4,921; Barrhead 4,320; Athabasca 2,759 | Lesser Slave Lake, Canadian Tractor Museum, Muskeg Creek | `sources/ab-north.md` |
| 8 | **Fort McMurray and Wood Buffalo** | Fort McMurray, Fort Chipewyan | Oil Sands Discovery Centre, Birchwood Trails | `sources/ab-north.md` |

An area goes live when it passes the same line: 25 places, 5 upcoming events, nothing missing. Publish area by area rather than waiting for the province.

### Sources that cover many towns at once
- **Libraries:** the province's directory (July 2024 PDF, linked in the sources files) counts over 330 service points; the site lists 138 libraries. Shortgrass branches mostly follow `town.shortgrass.ca`. Peace Library System names 46 members. The scanner already reads Parkland's one calendar for all its members; check whether Chinook Arch, Shortgrass, Peace, Yellowhead, Northern Lights and Marigold have the same.
- **Museums and historic sites:** `alberta.ca/historic-sites-museums` links every provincial site.
- **Alberta Parks:** the campers' guide PDF is the best province-wide list found. The site's region pages load their lists by script and came back empty.
- **City open data:** both cities publish parks, recreation, playground, rink and toboggan datasets. Every direct download failed from the cloud, so use a real browser. They would settle pins as well as names. Check each dataset's licence.
- **Town sites:** 45 or so were opened; none refused outright. Some return text with no link addresses, so read their raw HTML.

### Watch out
- **Jasper:** Parks Canada's page (undated copy) has Maligne Canyon closed with no reopening date and the Edith Cavell area expected in summer 2027. Reread the live page first.
- **Edson pool:** closed for water clarity, no end date, renovation under way.
- **Calgary pools:** slides, waves and hot tubs were still coming back in mid-December after water restrictions. **High River's** new pools opened Dec 18, 2026.
- **Waterton:** Red Rock Parkway is closed to cars October to May.
- **Not found yet:** town sites for Duchess, Vauxhall, Wembley and Manning; most small-town museums; homeschool groups and sports leagues outside today's area.
- Every address in the sources files is a lead until its page is read. Anchor descriptions there are partly general knowledge.

### What in the code assumes Red Deer
Nothing here is needed for step 1. All of it goes in one Opus PC session before step 2 publishes.

| Where | What it assumes | Change |
|---|---|---|
| `tools/build-reddeer.js` 77–85, 113, 127–135, 162–167 | "Central Alberta", "around Red Deer" in the title, share text, About, search and location messages | "Alberta" |
| same, 144 | Map and distances start at Red Deer (52.27, -113.81) when no town is set | Keep a sensible start, but don't sort a whole province by distance from Red Deer. Ask for a town first, or centre on the province |
| same, 160 | 19 quick-pick towns, all central | Add Lethbridge, Medicine Hat, Grande Prairie, Fort McMurray, Lloydminster, Banff; drop the smallest |
| same, 165 | "Looks outside central Alberta" if no town within 50 miles | Works once `towns.js` covers the province; reword. Remote northern visitors may still be over 50 miles from a town |
| same, 129 | Trips shown within 160 km | Fine as is |
| `reddeer/towns.js` | 326 towns within 200 km | Add the rest of the province (about 19 cities, 107 towns, 81 villages, 403 hamlets in all) from the same official names database. Append only: drive files are numbered by position |
| `reddeer/places.js` 968–970 | `TOWNS` has 6 towns; one sunrise and sunset table for all listings, set for Red Deer | Winter daylight in High Level is much shorter. Work out dawn and dusk from each pin (the "Light until" chip already does) |
| `reddeer/drive/` | Every town to every place | Rerun `build-drive.js rd` after adding towns. Fort Chipewyan may have no route (fly-in or winter road; confirm), so expect blanks. The free routing server is slow for this: do it in one overnight run |
| `tools/build-lib.js` 19, `build-places.js` 19, `build-help.js` 17, `build-invite.js` 15, `build-legal.js` 24, `upkeep.js` 19, `apply-pins.js` 50, `404.html` 26, `reddeer/manifest.webmanifest`, `android/twa-manifest.json` 28 | The name "Central Alberta" | "Alberta" |
| `reddeer/homeschool.js` 12–13, 124, 131, 139 | `nearMi: 75` from Red Deer; group areas are central | Drop the radius; add areas for the south and north. The law section already covers the province |
| `reddeer/reading.js`, `tools/help-data/ab.json` | "Know your Central Alberta"; Red Deer food bank, FCSS and legal clinic | Add province-wide help first (211, provincial programs), then a few per area. Keep the central items |
| `tools/event-feeds.json` | Feeds from today's area only | Add a feed per area as its libraries are checked |
| `tools/search-cases.js`, `search-tests.js` 10 | Tests run from Red Deer | Keep them; add cases from Calgary, Lethbridge and Grande Prairie |
| Web address `/reddeer/` | The folder, the installed app, saved settings (`rd.`), sign-in links and 929 place pages | **Recommend leaving the address alone.** GitHub Pages can't do true redirects, so moving means a stub page for every listing and a reinstalled app, for a word few people read. If the owner wants `/alberta/`, do it before step 2 so new pages never exist at the old address |

## 5. Vermont (after Alberta)

- **Shape:** one site, region `vt`, built like New Hampshire: `vt/` folder, `tools/build-vt.js` copied from `build-nh.js`, one database region, one row in `REGIONS` and one in `coverage-audit.js`. New Hampshire's hand-off steps in the work log are the recipe.
- **Order:** the Connecticut River towns first (Norwich, Hartford, Bellows Falls, Brattleboro), since they sit across from listings New Hampshire already has; then Chittenden, Washington, Rutland and Windsor counties; then the rest. 14 counties, so at 25 places each the floor is 350.
- **Best sources** (`sources/vermont.md`): 187 public libraries, about 160 linked from one consortium page; the state's 911 landmark layer for pins (licence not confirmed, coordinates need converting); Green Mountain National Forest site pages; 105 wildlife management areas, most open to hunting, so only a few suit families; Ski Vermont's 20 alpine and 30 cross-country members; the farm and market directories of the organic farmers' association.
- **Library passes are a gift here:** every public library gets a free state parks pass and two historic sites passes, each good for a carload of up to eight.
- **Needs a real browser:** the state parks site, the historic sites hours page and the library directory all refused the reader.
- **Homeschool law:** a state page still describes older rules than the 2023 statute. Work from the statute, and check what became of 2026 bill H.930 before writing.
- **Before launch:** banner photo, colours, homeschool page, free-help page, database region.

## 6. What stands between today and starting Alberta

1. **The gap pass:** 1,124 listings to open for hours, cost, parking, confirming or a pin. This is the real work. Page reads have been capped near 400 an hour, so it is several hours of reading, not days.
2. **Events in 12 thin counties and areas**, and 16 more places in two of them.
3. **Nothing else for step 1.** Calgary and Edmonton are already inside the site's map, town list and drive times. No code, name or database change is needed.
4. **Before step 2 goes live:** the one code session in the table above.

The strict reading is all four sites pass first. Research for Alberta runs on its own branch and touches no live listing, so it could start as soon as **Alberta's own 271** are done, while the PC finishes Maine. That is the coordinator's or the owner's call.

## 7. Briefs to paste

**A. Gap pass (PC, Sonnet; after tonight's session ends).**
"Read CLAUDE.md and the newest AGENDA.md entries. Get `tools/coverage-audit.js` from branch research/alberta-vermont-expansion-dec-21 (it only reads files). Run it for each site with `--list todo`: every line is one listing and what it needs. Work Central Alberta, New Hampshire, North Jersey, then Maine. Open each listing's own page once and settle hours, cost, parking, confirming and pin together. Official sources only. If the page posts none, write the plain line ("no hours posted", "No fee posted", or the parking fallback), never a guess and never 'check the website'. Clubs: use the posted fee, or 'Fees vary by program' only where the page says so. Helpers: at most 4 at a time, about 25 listings each, saved every 5. Then fill events in the thin counties the script names. check.js All clear, publish, rerun the script, and put its finish-line lines in AGENDA.md."

**B. Alberta step 1 (cloud, once the line is met).**
"Read tools/research-expansion-2026-12-21/HANDOFF.md sections 4 and 6 and sources/ab-cities.md. Run `node tools/coverage-audit.js reddeer --areas` first. Research Calgary and Edmonton from the cities' own lists, one category at a time: libraries, indoor pools and Ys, outdoor pools, river valley and city parks, inclusive playgrounds, toboggan hills, arenas. Skip anything already in reddeer/places.js. Every record gets hours, cost, parking, a restroom check and an official source, so it never joins the gap list. No more thrift shops. Leave `ll` empty with the official street address where no official pin exists; the cloud can't reach the map lookup, so a PC session pins them. Write batches to a dated tools/research folder on a new branch; never main."

**C. Rename and town list (PC, Opus; before step 2 publishes).**
"Read HANDOFF.md section 4, 'What in the code assumes Red Deer', and do every row except the web address."
