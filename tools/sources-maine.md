# Maine event sources

Where Maine family events come from: each organization's own calendar, never an aggregator.
The feed list itself is `tools/event-feeds.json` (108 feeds, Dec 2026); `node tools/events-scan.js` reads them all.
This file is the map around it: what each feed covers, and the important sources that have **no feed** and need a look by hand.

Built Dec 12, 2026 by probing ~180 likely organizations plus the official website of every Maine place in `places.js`
(`node tools/events-scan.js --probe --file list.txt`). "Posts" is how much each calendar held for the next 90 days at that time.

**What each source gave is recorded in `tools/source-checks.json`** (started Dec 22, 2026; includes the ones that gave nothing). Look there before
checking a source again, and add a row for every source you check.

## How to keep events current (the routine)

**Every 2 weeks (about 20 minutes with Claude):**
1. `node tools/upkeep.js`: anything ending, stale or past.
2. `node tools/events-scan.js`: leads from all 108 feeds for the next 90 days. Small calendars (museums, nature centers) show
   everything but obvious adult items; big ones (libraries, colleges) show only family-looking titles.
3. Confirm each lead on its own page, add with `tools/add-events.js`, run `node tools/check.js`.

**Once a month:** walk the "No feed: check by hand" list below (about 25 sites; the starred ones matter most).

**Each season (Mar, Jun, Sep, Dec):** check the "Seasonal and annual" list for dates, and re-run the probe on the
place sites (`--probe --file`), since organizations change website platforms and feeds move or break
(Hidden Valley moved from /events to /events-list and returned nothing for weeks).

**When a lead's host isn't a listed place,** the scanner says so: add the place first (research, `add-places.js`, drive times).

## Feeds in the scanner (by type)

| Kind | Hosts (feed type) | Posts |
|---|---|---|
| Science & space | Challenger Learning Center (Squarespace), Southworth Planetarium (USM iCal, filtered), Versant Power Astronomy Center (UMaine iCal, filtered), 4-H Science & Engineering Center (Extension iCal, statewide) | Challenger posts 2–6 weeks ahead; planetariums list vacation-week shows ~3 weeks ahead |
| Museums | Maine Maritime, Farnsworth, Portland Museum of Art, Brick Store, Saco Museum, Ogunquit, Owls Head Transportation, Pejepscot, Penobscot Marine, Boothbay Railway Village, Seal Cove Auto, Seashore Trolley, Peary-MacMillan Arctic & Bowdoin Art (Bowdoin iCal, filtered), Hudson, Zillman, Dorr, Abbe, Tate House, Old Fort Western, Wiscasset Old Jail (Lincoln County Historical), Fifth Maine, Wilson, Somesville (MDI Historical), Acadian Village, Bangor Historical, CMCA, Langlais | 0–30 each; most summer museums post nothing until spring |
| Audubon & birds | Gilsland Farm, Fields Pond, Scarborough Marsh (one Maine Audubon page, split by venue), Mid-Coast, Merrymeeting, Penobscot Valley, York County Audubon, Maine Young Birders, Birdsacre | 1–12 each |
| Nature centers & land trusts | Hidden Valley (Midcoast Conservancy), Merryspring, BTLT (Crystal Spring Farm), Coastal Rivers (Salt Bay Farm), Presumpscot (Black Brook), Kennebec LT (Howard Hill), Kennebec Estuary LT, Boothbay Region LT (Porter Preserve/Oak Point Farm), York LT, Kennebunk LT, Scarborough LT, Falmouth LT, Coastal Mountains LT, Freeport Conservation Trust, 7 Lakes Alliance, Portland Trails, Penobscot River Trails, Lake George Regional Park, Quarry Road Trails, Fort Williams Park | 1–25 each; land trusts post monthly, winter is light |
| Farms & outdoors | Pumpkin Vine Family Farm, Treworgy Orchards (fall), Mt. Abram, Carter's XC, Midcoast Rec Center, Bath YMCA, Apprenticeshop | Ski areas post weekly in season |
| Music, dance, theater | Portland Stage, 317 Main, Bay Chamber, Belfast Flying Shoes, Maine State Music Theatre (summer), Portland Odyssey Club | 317 Main ~60 in 90 days |
| Libraries (listed) | South Portland, Scarborough, Rice (Kittery), Baxter (Gorham), Merrill (Yarmouth), Ellsworth (LibCal), Walker (Westbrook), Jesup (Bar Harbor), Belfast, Camden, Skidompha, Topsham, Curtis, Bangor, Portland, Auburn, Freeport, Patten Free, Blue Hill, Boothbay Harbor, Thompson Free (Google Calendar), Lewiston (city calendar, empty in Dec) | 30–380 each; weekly story times dominate |
| Not listed places yet (leads only) | Libraries: York (its librarycalendar.com feed blocks scripts; check by hand), Gardiner (gardinerpubliclibrary.org uses a widget and Facebook, no feed). Others: Schoodic Institute (runs winter programs at Ellsworth Public Library; list them under the library), MOFGA, Franco Center, Bangor/Lewiston rec, South Portland city | Add the place before adding events |

Town calendars: CivicPlus town sites (Bangor, Augusta, Lewiston, Brunswick, South Portland, Westbrook, Biddeford, Falmouth...)
publish named iCal feeds; `--probe town.gov` lists them. Most are meetings; use only Recreation, Library or Events.

## No feed: check by hand (monthly)

★ = an important family source. Platform in brackets explains why there is no feed.

| Source | Where to look | Notes |
|---|---|---|
| ★ Children's Museum & Theatre of Maine (Portland) | kitetails.org, events and theatre pages | [Blackbaud] Vacation-week programs, family shows |
| ★ Maine Discovery Museum (Bangor) | mainediscoverymuseum.org/special-events and /daily-programs | [Wix] |
| ★ Children's Discovery Museum of Central Maine (Waterville) | childrensdiscoverymuseum.org/programs | [Wix] |
| ★ Maine State Museum (Augusta) | mainestatemuseum.org/explore/exhibits-and-events/ | Homeschool days, vacation week |
| ★ Coastal Maine Botanical Gardens | mainegardens.org/classes-and-events/ | [Spektrix] Gardens Aglow (Nov–Dec), kids' programs |
| Aldermere Farm (Rockport) | aldermere.org/events | Its calendar feed is stale (newest item 2023); the events page is current |
| ★ Pineland Farms | pinelandfarms.org/events/ and /education/family-programs/ | [EventON plugin; dates not exposed] |
| ★ Wolfe's Neck Center | wolfesneck.org/calendar/ and /visit/events/ | |
| ★ Gulf of Maine Research Institute | gmri.org/events/ | [Amilia] |
| ★ Wells Reserve at Laudholm | wellsreserve.org/calendar | [Eventbrite] |
| ★ Challenger: camps | astronaut.org/february-camp, /april-camps, /summer-camps | Camps are separate pages, outside the events feed |
| ★ Maine state parks & Maine Wildlife Park | maine.gov/dacf/parks (events), maine.gov/ifw (Wildlife Park) | maine.gov blocks scripts; open in a browser |
| ★ Acadia National Park | nps.gov/acad/planyourvisit/calendar.htm | Ranger programs (summer), Junior Ranger |
| Friends of Acadia | friendsofacadia.org | [Blackbaud] |
| Maine Mineral & Gem Museum (Bethel) | mainemineralmuseum.org | |
| Penobscot Theatre (Bangor) | penobscottheatre.org | Blocks scripts; family shows, Homeschool Troupe |
| Portland Ovations, Merrill Auditorium (PortTIX), Collins Center (Orono) | each site's season page | Family series a few times a year |
| Portland Symphony (Kids Konzerts), Bangor Symphony | portlandsymphony.org, bangorsymphony.org | |
| Maine State Ballet (Nutcracker, family shows) | mainestateballet.org | [Wix] |
| Ski areas: Lost Valley, Camden Snow Bowl, Titcomb, Hermon, Pleasant Mountain, Sunday River, Sugarloaf | each site's events page | WinterKids days, torchlight, kids' races |
| Lithgow (Augusta), Lewiston, Waterville libraries | lithgowlibrary.org, lplonline.org, watervillelibrary.org | No feed (Waterville uses Eventbrite) |
| Topsham Public Library | topshamlibrary.org | Its "Events Calendar" feed went empty in Dec 2026; find where events moved |
| Town recreation (MyRec / RecDesk sites) | e.g. bangorme.myrec.com, portlandmaine.gov rec | Vacation camps, holiday events; no public feeds |

## Seasonal and annual (check each season)

- **Winter:** WinterKids Family Days (winterkids.org), U.S. National Toboggan Championships (Camden, Feb), ice-fishing derbies, Maine Science Festival (Bangor, March; mainesciencefestival.org).
- **Spring:** Maine Maple Sunday (mainemapleproducers.com, March), museum reopenings (May), Seashore Trolley (May 1).
- **Summer:** Maine Lobster Festival, Acadia ranger programs, state park programs, Maine State Music Theatre.
- **Fall:** Common Ground Country Fair (mofga.org, Sept), Fryeburg, Cumberland and Skowhegan fairs, orchards and corn mazes.

## Do not use (wrong or hijacked domains)

These look right but are not the organization, so never take facts from them:
maineairmuseum.org (spam; real: maineairmuseum.com), creamaine.org (now a casino page), willowbrookmuseum.org (now an
investment page), nordicheritagecenter.org (redirects to a slots site), visitbangormaine.com (parked domain),
coastalchildrensmuseum.org and ecologyschool.org (dead Wix domains). Out-of-state lookalikes: ellsworthlibrary.org is Ellsworth, Wisconsin (Maine's is ellsworthlibrary.net, LibCal at ellsworth.libcal.com), and gardinerlibrary.libcal.com is Gardiner, New York (Maine's is gardinerpubliclibrary.org). The probe prints each page title; check it.

## Aggregators (leads only, never a source of facts)

Visit Portland, Bar Harbor Chamber, Visit Freeport, local newspaper calendars. Use them only to spot an organization
missing from this map; then go to that organization's own site.

## Markets and venues (added Dec 2026)
Markets are their own kind of place (`ty:"market"`, the Markets chip). Most 2027 seasons were not posted when they were added: recheck the summer markets in March–April and set dates, and the winter markets each November.
- **In the scanner:** Cross Insurance Arena (rss, touring family shows only), Augusta Civic Center (squarespace, family shows only).
- **By hand, monthly:** Cross Insurance Center, Bangor (crossinsurancecenter.com/events; no feed; the Anah Shrine Circus usually plays here in late April, 2027 dates not out yet), Merrill Auditorium (porttix.com/whats-on-search/?genre=family), Collins Center for the Arts (collinscenterforthearts.com/events), Waterville Opera House (watervillecreates.org/operahouse/events/), Camden Opera House, Ogunquit Playhouse (2027 titles usually announced mid-January).
- **Fairs:** each fairground's own site posts dates and prices in spring or summer. The state's agricultural fair license list gives 2027 dates earlier (Fryeburg, Topsham, Oxford, Union, Waterford, Pittston), but add a fair as an event only from the fair's own site.
- **Facebook-only or unreachable markets (check by hand):** Bangor European Market, Bath winter market, Rockland (farmers' and makers'), Ellsworth, South Portland, Scarborough, Farmington and Wilton, Bethel, Bridgton, Presque Isle, Belgrade Lakes, Gorham winter market, Hampden, Greenwood, Dover Cove, Blue Hill winter market, United Farmers' Market (Belfast), Harraseeket Grange (Freeport).
- **Not yet researched:** Topsham, Hallowell, Gardiner, Biddeford, York (summer), Cape Elizabeth, Caribou; Wayne (left out: no exact location); the Gracie, The Grand (Ellsworth) and Lincoln Theater.
- Use rss feeds only where items carry `ev:startdate`; `--probe` finds them.

## Calendars the scanner can't read: check by hand (Dec 22)
The scanner reads whatever a site's robots.txt allows and nothing else.
- Library calendars closed to scripts: Portland Public Library, Saco (Dyer) Museum, York, Rice (Kittery), Falmouth Memorial (all librarycalendar.com), Auburn Public Library, William Fogg (Tockify).
- Google calendars are now read by the scanner (Thompson Free, Windham, Carver Memorial, New Gloucester). Public Google calendars are read through Google's Calendar API (feed type `gcal`: the calendar id from the library's own embed). The key is in `%LOCALAPPDATA%\FreeAfternoonsKeys\google-calendar-key.txt` on the owner's PC, never in the repo; without it those calendars are skipped with a note. calendar.google.com itself stays off, as its robots.txt asks.
- Squarespace pages with no event list to read: Jesup Memorial Library, Kennebec Estuary Land Trust, Quarry Road Trails.
- The server was not answering for robots.txt on Dec 22 (try again next time): UMaine 4-H Learning Center, Zillman Art Museum.

## Public calendars added Dec 23
Tier 1 of the public-calendar survey (`tools/research-public-calendars-2026-12-23/`) is in `tools/event-feeds.json`: 162 Maine feeds now. Tier 2 is not tested yet.
- **Added with a skip rule** (the calendar also shows private bookings or board meetings): Guilford Memorial Library, Northeast Harbor Library, Town of Old Orchard Beach, South Portland Land Trust.
- **Dropped, nothing for families** (empty, or only pantries, holidays, pools or adult groups): the town calendars of Millinocket, Otisfield, Falmouth, Hollis, Casco and Wiscasset; Gibbs Library; UMaine Presque Isle (three); Weld (two); Great Pond Mountain; Boothbay Region Historical; North Gorham.
- **Refused scripts Dec 23** (leave 4 weeks): Norway Memorial Library, Alfond Youth & Community Center, Lost Valley, Penobscot Theatre, and umaine.edu (Page Farm, Maine Bound, Zillman, Orono Bog and the UMaine calendar feeds; check by hand in a browser).
- **robots.txt says no:** Canton Historical Society, Newport Cultural Center.

### Tier 2 (Dec 23, later): 165 Maine feeds now
- **Kept (3 of 22):** Raymond Village Library (one of the Town of Raymond's six unnamed calendars), Wells Public Library, Eastern Trail Alliance.
- **Dropped:** the other town calendars (meetings, closures or empty), Titcomb (race schedule), North Haven, Westport Island, Yarmouth History Center, Wiggins YMCA, Gallison, Whitman, Saco River Theatre; Greater Lovell Land Trust and Margaret Chase Smith Library (robots.txt closes the data address).
