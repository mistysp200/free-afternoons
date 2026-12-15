# Fill pass 5: Kennebec/Aroostook and mini golf (Central Alberta, North Jersey), Dec 13, 2026

This pass replaces the empty fill-4 attempt, which stopped because the shared search limit had run out.

Budget used: about 42 of 50 WebSearch and 85 of 90 WebFetch calls. No limit errors this time. The pass stopped because the fetch budget was nearly spent.

Files written:
- `kennebec-aroostook-places.json`: 26 records
- `minigolf-reddeer.json`: 7 records
- `minigolf-nnj.json`: 5 records

Every record is a new place that isn't in existing-*.txt. Records carry "verify" in f wherever a fact came from somewhere other than the place's own current site, or the site looked out of date. The _note field says what is missing.

## Part 1: Kennebec and Aroostook, town by town

| Town | Added | Already listed (skipped) | Leads / not confirmed |
|---|---|---|---|
| Augusta | none new | Maine State Museum, Old Fort Western, Viles Arboretum, Lithgow Library, Blaine House, State House, Buker Center, YMCA, 1-7-10, the townparks-B parks | Kennebec River Rail Trail (filed under Hallowell) starts here. Mill Park, Viles ski and snowshoe rentals (gear-report.md lead) not rechecked. |
| Hallowell | Kennebec River Rail Trail; Hubbard Free Library; Vaughan Woods & Historic Homestead | Thomas College Ice Vault, Interstate Bowling | Granite City Park and Vaughan Field: still no city parks page. Rail trail facts come from Maine Trail Finder; the Friends' own site (kennebecriverrailtrail.org) wasn't read. |
| Waterville | Waterville Public Library | Children's Discovery Museum, Colby Museum, Opera House, AYCC, Quarry Road, North Street, Alfond Pool, Homeschool Hub | Head of Falls RiverWalk (51 Front St): the city page says only "large open space for special events." Its gazebo rents for $50/hr resident and $100/hr non-resident on the Dec 2025 facility-use form. Not added because no page describes the park. The city facility directory (12 pages) is mostly fields and squares. Chaplin Street Tot Lot and David Kenneth Quirion Park have no details (Quirion is open space and benches only). |
| Gardiner | Gardiner Public Library | Johnson Hall, Waterfront Park, Gardiner Common, CMAS | The library's children's program page dates from 2016 (edited 2022). |
| Winslow | Winslow Public Library | Fort Halifax, Norton Field | Library programs page says "coming soon." Fort Halifax Park and the Town Forest: as in pass B. |
| Oakland | Oakland Waterfront Park (gazebo rental, _party pavilion); Pleasant Point Park; Messalonskee Stream Trail; Oakland Overlook; Oakland Public Library | none | Wrigley Recreation Area (148 Fairfield St): still in development. Oakland Overlook is filed as ty play, but the page lists picnic shelters and views, not play equipment. |
| Winthrop | C.M. Bailey Public Library | Mt. Pisgah | Norcross Point Playground and Allen Whitney Memorial Forest are named on the town's Visit & Play page, with no details, and the town's new site has no parks page. Gott Pasture Preserve (Kennebec Land Trust) not checked. |
| Presque Isle | Mark & Emily Turner Memorial Library; Nordic Heritage Center (from Maine Trail Finder) | Aroostook State Park, Mi'kmaq museum, Solar System Model, Riverside Bicentennial, Mantle Lake, Peace Park, Bike Path, Double Eagle II, Sargent Center, Gentile Hall | UMPI's Northern Maine Museum of Science / planetarium: no current page found. Quoggy Jo, Northern Lanes, The Forum ice rink: not reached. Nordic Heritage Center's own site wasn't found, so day-ticket and rental prices are missing. |
| Caribou | Teague Park & Splash Pad; North Caribou Park; Hardison Playground; Caribou Wellness and Recreation Center (snowshoe and ski rentals) | Caribou Public Library, Children's Museum of Aroostook County, Collins Pond Park | **Nylander Museum: city page says "closed until further notice." Skip.** caribourec.org shows few dates after 2022. Collins Pond Park (listed) has a large picnic pavilion with a kitchen, rentable on the city's Facility Use Request Form: add _party pavilion to that card (source https://www.caribourec.org/?page_id=13). |
| Houlton | Cary Library (verify: Google Sites page with no recent date); Aroostook County Historical and Art Museum (tours by appointment, site footer 2022, verify) | Community Park & Skate Park, Riverfront Park, Houlton Community Market | John A. Millar Civic Center rink: no public skate times. Maliseet Rollerama: Facebook only. |
| Fort Kent | Jalbert Park Outdoor Rink (skate and snowshoe rentals); Fort Kent Town Pool & Mini Golf (9-hole course, summer); Fort Kent Public Library (from the Maine State Library directory) | Blockhouse, Outdoor Center, Riverside Park | Riverside Park (listed) has a pavilion and gazebo: the town links a Lions Pavilion Rental Application (2022), so add _party pavilion with https://www.fortkent.org/recreation. Little Black Lake picnic area (boat landing, fire pit) not added. Lonesome Pine Trails: only a Visit Maine listing (one T-bar, snowmaking, volunteer nonprofit); no own site, hours or prices found. |
| Madawaska | Birch Point Beach on Long Lake; Dionne Park; Madawaska Public Library (from the Maine State Library directory) | Acadian Landing Site & Tante Blanche Museum | The Multi-Purpose Building (160 7th Ave) is described as becoming an indoor rink in winter, but a news headline says a committee is considering bringing a rink to town. Not added until confirmed. Bicentennial Park is under construction. |

Not reached in Part 1: nothing was skipped by town, but these kinds weren't searched (budget): preserves beyond Vaughan Woods (Kennebec Land Trust, 7 Lakes Alliance), Augusta and Waterville rinks and pools beyond what's listed, and Aroostook ski hills (Quoggy Jo, Lonesome Pine own sites).

## Part 2: mini golf

### Central Alberta (minigolf-reddeer.json, 7)
| Town | Added | Already listed | Leads / not confirmed |
|---|---|---|---|
| Red Deer | none | Disc golf only | River Bend's "Mini-Links" is a 9-hole short-game golf course, not mini golf. No mini golf found in the city. |
| Sylvan Lake | Lakeside Go-Karts and Mini Golf (own site wouldn't render; facts from the Town of Sylvan Lake tourism site, verify) | | **Sylvan Adventure Park**, 1310 Township Rd 392, Lacombe County: 18-hole mini golf opened Aug 2026 (Daily Hive), Facebook only, no website. Maybe list. |
| Gull Lake / Lacombe | Joe's Mini Golf at Summerland RV Park (site copyright 2023, verify) | | |
| Calgary | Monster Mini Golf Calgary (indoor glow, hosts parties); WinSport Mini Golf (seasonal, 2026 prices); YesterYear Mini Golf at Granary Road (Foothills County, reopens spring 2027, hosts parties) | WinSport tube park card | Golf Future (7100 15 St SE) not checked. Taiko Canteen (a taco bar with mini golf) skipped as a bar. LaunchPad Golf is a simulator. |
| Airdrie | none | | **Rocky Mountain Mini Golf** at Apple Creek Golf Course & Arcade, 11064 Township Rd 275: outdoor, opened Aug 2026 (Daily Hive). No official site found. Maybe list. |
| Cochrane | none | | Cochrane Mini Golf, 18 holes at Cochrane Golf Club, 240 Riverview Dr. Cochrane Tourism page only; no season, prices or own page found. |
| Edmonton | Monster Mini Golf Edmonton (indoor glow, hosts parties); Professor WEM's Adventure Golf, West Edmonton Mall (indoor, hosts parties) | Dragon's Tale (WEM), Fun Park Canada North and South, Galaxyland | Mini golf at My Lakehouse, Rundle Park: Travel Alberta lists it (spring and summer, all ages), but the City of Edmonton's Rundle Park page doesn't mention it. Canada Golf Card mini golf (13510 Ellerslie Rd SW, "Edmonton's only outdoor course", 2023 article): not checked. |
| Spruce Grove | none | | Putting Horse Ranch, 53312 RR 272: an 18-hole putting course on bent grass, licensed, pitched at groups and dates, site silent on kids. Maybe list. |
| Lacombe, Innisfail, Olds, Camrose, Okotoks, St. Albert, Leduc | none | | One combined search found no mini golf in these towns. Not searched town by town (budget). |

### North Jersey (minigolf-nnj.json, 5)
| Area | Added | Already listed | Leads / not confirmed |
|---|---|---|---|
| Essex | MiniGolf Safari, West Orange (19 holes, county-run, 2026 prices) | Monster Mini Golf Fairfield, Turtle Back Zoo | |
| Morris | Mt. Freedom Golf Miniature Golf, Randolph (site copyright 2017, verify) | The Funplex East Hanover (has mini golf) | The Clubhouse Golf Center, Randolph (clubhousegolfcenter.com/mini-golf): the site wouldn't answer. The Golf Zone, 239 US 206, Flanders: the 2026 site lists mini golf but gives no hours or prices. Maybe list. |
| Passaic | Willowbrook Golf Center, Wayne (36 holes, waterfalls, daily 7-10) | | |
| Bergen | Closter Miniature Golf (year-round, weather permitting); Paramus Mini Golf (rates page, Library Days discount) | Monster Mini Golf Paramus | Blacklight Mini Golf, American Dream, East Rutherford: southern Bergen, outside the brief, not checked. |
| Sussex | none | | No mini golf found in two lists or one search. Great Gorge's new park golf isn't mini golf. |
| Warren (edge) | none | | Farmview Golf Center, Hackettstown: outside the brief's counties, not checked. |

## Maybe list (left out of the JSON)
- Sylvan Adventure Park, Lacombe County AB, Facebook only (new Aug 2026, mini golf plus planned go-karts and trout pond).
- Rocky Mountain Mini Golf, Apple Creek Golf Course, Airdrie AB: no official site found.
- Putting Horse Ranch, Spruce Grove AB (puttinghorseranch.com): licensed putting course, site doesn't mention kids.
- The Golf Zone, Flanders NJ (thegolfzonenj.com): mini golf named, no details; it may now be mostly club fitting and simulators.
- The Clubhouse Golf Center, Randolph NJ: site unreachable.
- Cochrane Mini Golf, Cochrane AB: tourism page only.
- Carried over from fill 4 (not rechecked): Bounce Zone (Waterville), Escape Augusta (moving), Brickyard Hollow (Augusta), Trampoline City and All-Star Galaxy Fun Zone (Presque Isle), Maliseet Rollerama (Houlton).

## Notes for the merge
- Kennebec River Rail Trail is filed under Hallowell, the midpoint. It also serves Augusta, Farmingdale and Gardiner.
- WinSport Mini Golf could be merged into the existing WinSport card instead of standing alone.
- Fort Kent Town Pool & Mini Golf is the only mini golf found in northern Aroostook.
- Two existing cards should get party tags (sources above): Collins Pond Park (Caribou) and Riverside Park (Fort Kent).
