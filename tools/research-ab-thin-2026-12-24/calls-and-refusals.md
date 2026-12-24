# Judgment calls, refusals and lists walked

## cal-fun: Refusals

No site refused outright (no 403, bot check or robots). Fetch-service rate limits, not the sites': calgaryphil.com, houseofwheels.ca, werockthespectrumnorthcalgary.ca, iflyworld.com, treehouseplay.com, koartscentre.org (one page), crockadoodle.com, eventbrite.ca, fitsetninja.com (one page), tsuutinamuseum.com (second read). The shared hourly budget (400) ran out at about 17:07 UTC.

## cal-fun: Edge calls

- YMCA prices are the 2027 table, a week early. The table says 3-9 and 0-23 months, leaving age 2 out; I used the table's words.
- YMCA climbing walls at Saddletowne and Shawnessy are worded as free for members, so the cards don't promise them on a drop-in ticket.
- "Boxing Day observed" hours put on Monday, Dec 28, the way the live Rocky Ridge card does.
- Shawnessy YMCA and Cardel Rec South share one building; two cards, since one is a pool and the other is skating with its own price.
- Two Splitsvilles, two Big Boxes and two ClimbParks: kept because they serve opposite ends of the city. Drop Creekside, Big Box North or ClimbPark Hanger first if this feels like too many.
- Saskatoon Farm is south of the city (Foothills County); listed under Okotoks. Check that the ring helper doesn't have it too.
- Loose Moose has no price on its card because none could be read.
- Chinese museum: the two official pages disagree on whether a self-guided visit is $5 or free; card says $5.
- "bath" given only to Vivo, Contemporary Calgary, Sam Centre and Big Box North, the ones whose pages name washrooms.
- Devonian Gardens is a City park, so it was left for the parks helper.

## cal-lib: Refusals and limits

- No site refused. calgary.bibliocommons.com/v2/events answers "The Events feature is not available at Calgary Public Library" (feature switched off, not a block).
- ymcacalgary.org/holiday-hours: the fetch service's own cap, twice. Not read. Would give Rocky Ridge's Dec 24 to Jan 1 hours.
- libraryfoundation.ca/2020/02/1837/ (Nose Hill play space): same cap, twice. Used the Library's own release instead.
- Shared hourly fetch limit ran out twice; waited it out.

## cal-lib: Edge calls

- Quarry Park parking: City's page contradicts itself ("three hours of free parking every day", "First three hours: Free", but "After two hours: $20 flat rate", "free two hour period"). Card uses the shorter time and says to check the sign. The page was read at the host parking-prd.calgary.ca, as search returned it.
- Village Square: leisure centre closed Aug 31, 2026 to end of 2027 (estimate); library stays open, one short closure planned, date to be confirmed. Recheck monthly.
- Judith Umbach: "currently undergoing renovations", "some services and spaces may be temporarily unavailable", no end date.
- Rocky Ridge: no cx, holiday hours follow the YMCA. "On most statutory holidays" 7 am to 8 pm. BiblioCommons shows an alert on Rocky Ridge and Sage Hill whose words couldn't be read.
- "Parking on site": the branch pages only list the word "Parking" as a feature (no price, no stall count). Nothing official says free, so no freepark flag. Bowness, Memorial Park, Nicholls and Skyview don't list it, so they carry the fallback line.
- Washrooms: no branch page mentions them; "bath" is the library default.
- Memorial Park is the only regular branch without "Accessible" in its features, so no acc flag.
- Coordinates: from the City dataset. Left out where its address is a different one (Bowness, Country Hills) or it has none (Skyview). If used, the City wants the credit line "Contains information licensed under the Open Government Licence - City of Calgary".
- Forest Lawn's Winter Count artwork tells of a massacre: left off the card, family site.
- Play space names and themes come from the Library's Early Learning Centres page. Several branches have no fuller description online, so those cards say only what the theme is.
- Some pages came as stored copies from Sept and Oct 2026 (noted by the fetch tool). Hours for all 21 were read on each branch's own page.
- Artists are named as public credits on the Library's own page.

## cal-pools: Refusals

- None by a site. Fetch-service limits only: cospa.ca/services-4 (Forest Lawn page), app.amilia.com/store/en/silverspringsoutdoorpool/shop/programs, and at the end the hourly cap. Not read because of it: canyon-meadows-hours.html, renfrew-accessibility.html, each pool's -rates.html.
- Cloud browser used, read only, for pages that failed twice: acadia-features, foothills-features, killarney-hours, inglewood-schedules?start=2027-01-09, public-swim?start=2026-12-31.

## cal-pools: Edge calls

- Inglewood added as open. An old City page (https://calgary.ca/rec-locations/pools/inglewood-closure.html) still says it closed for good Dec 22, 2024, but the City's current hours page has it open and swims are scheduled into mid January 2027. Recheck each season.
- Prices: 2027 list used (child $4.28, adult $9.49). The 2026 list (child $4.15, adult $9.20) runs to year end. Taken from the City's shared aquatic and fitness centre price page, not each pool's own -rates page.
- hs gives January's pattern from the City schedule for Jan 4 to 14; it changes weekly, so res links each live schedule.
- Foothills and Sir Winston Churchill are tier 3: Foothills has only tot pool and lane drop-ins; Churchill's regular public swims are an hour in the dive tank.
- Outdoor pools: 2026 season facts (opened June 8 or 13, $6, Forest Lawn $2). The City says Father's Day weekend to the end of August, COSPA says to Labour Day; COSPA runs them, so Labour Day is used. No parking facts anywhere official.
- Silver Springs has no "bath": showers and change rooms are named, washrooms are not.
- COSPA addresses used; the City's open data gives a different street address for Highwood, Millican-Ogden, Mount Pleasant, South Calgary, Foothills and Inglewood (in each _note). _cityPt settles the pin.
- _cityPt is from City open data hxfu-6d96: needs "Contains information licensed under the Open Government Licence – City of Calgary" if used.
- Service-dog rule read only on Acadia's hours page, so dg is on that card alone.

## rockies: Refusals and blocks

- banff.ca: "Something went wrong while checking your browser... Access Denied: error code ...". Stopped after one page. CHOKE POINT: the whole Town of Banff (rinks, playgrounds, skatepark, calendar).
- artsplacecanmore.com: robots rules refuse automated reading. Stopped.
- canmorelibrary.ab.ca: rate-limited for most of an hour, then failed outright ("client_error") twice. Stopped. No new library events read.
- albertaparks.ca: not a refusal, but robots.txt often "unreachable", so only pages with a stored copy open.
- canmore.ca opened fine here (it refuses the PC).

## rockies: Edge calls

- Seven Canmore outdoor ice surfaces go in as seven cards: each has its own address, size and use on the Town's rink page. Merge the two or three smallest (Rundle Crescent, Spring Creek Pond) if that feels like too many.
- Outdoor rink months are "12-3": the Town gives no season dates, only open or closed per rink (all seven open when read).
- Canmore Cave Tours (10+) and Eureka Banff (8+) are businesses that welcome kids by a stated age rather than kids' places. Drop if too commercial.
- Banff Trail Riders: sleigh and pony rides make it a family place; trail rides are 8+.
- Skating on Lake Louise and Kananaskis Village: neither page says outright that non-guests are welcome. Notes on the records.
- Recreation prices for Canmore are before GST, no effective date on the page.
- Alberta Parks pages are stored copies, mostly undated; season dates come from its day-use list.
- Eagles prices were read on the Jan 2 game page and used for all home games.

## rocky: Refusals

No site refused with a 403 or bot check.
- www.rockyrodeo.com: robots.txt could not be read, on the one try that got through. Not read.
- albertaparks.ca park list page (/parks/central/): robots.txt could not be read, tried on both addresses. Other pages on the site opened.
- Fetch service limits (not the sites): the hourly cap ran out twice. Not read because of limits: Caroline museum directions and nature trail pages, davidthompsoncountry.ca trail-ride list, Caroline HUB's Google calendar, Clearwater County print calendar, Whispering Wilderness Walk page.
- Town event calendar print page: server error. The normal Town and County calendar pages came back empty because events load by script. A browser could read them; that is the most likely source of more events.

## rocky: Edge calls

- Sixteen playgrounds went on one card; Four Seasons Park has its own because of the sledding hill.
- Riverside Park and the waterfall trail share one card, since they share a parking lot.
- "No set hours" is my wording for town trails and parks whose pages give none.
- Canalta Kids Play Centre hours are the building's.
- Kurt Browning Arena: m is "all" because no ice-out date is given, and its two weekly events have no end date for the same reason.
- Rocky Cinemas and the Nordegg Adventures ice walk are private businesses; both are owner-call material.
- Many answers came from stored copies of the pages, some undated.

## cal-fun: Lists walked

- https://www.ymcacalgary.org/locations : 7 branches. 2 listed already, 4 added, South Health Campus YMCA left out (fitness branch at the hospital, page not opened). Camps and child care left out.
- https://www.visitcalgary.com/things-to-do/stories-from-calgary/art-galleries-and-museums (leads only) : 14. 7 listed (Gasoline Alley inside the Heritage Park card), 5 added (Contemporary, Sam Centre, Tsuut'ina, Chinese museum, Kiyooka Ohe), Glenbow held; cSPACE left out (venue, its craft gallery is listed).
- https://www.visitcalgary.com/things-to-do/stories-from-calgary/indoor-attractions-in-calgary (leads only) : 21. See Held and Already listed.
- https://familyfuncanada.com/calgary/indoor-play-places (leads only, old list) : 18. Big Box and The Beach added, the rest listed, held or closed.
- place-types.md rows. Added: indoorplay, climbing, bowling (with indoor mini golf), pool, skating, paintyourown, museum, theater, pyo. Already covered: trampoline, gokart, lasertag, escape, arcade, minigolf, planetarium, farm, railroad (Aspen Crossing), boat rentals. Held: ninja, kidsgym, vr. Nothing found or not reached: makerspace, playcafe, batting, sportsdome, axe, paintball, horseback (only tourism and ticket sites came up in the city), cinema programs, ropes outdoors, boat tours, corn maze, sugar, hatchery (Bow Habitat listed).

## cal-lib: Lists walked

- https://www.calgarylibrary.ca/your-library/locations/ : 22 on it, 1 listed (Central), 21 added, 0 left out.
- https://calgary.bibliocommons.com/v2/locations : same 22.
- https://data.calgary.ca/resource/m9y7-ui7j.json?$limit=50 : same 22.
- https://www.calgarylibrary.ca/connect/babies-and-toddlers/early-learning-centres : 15 play spaces at 13 branches, Central included; the other 12 branches' cards all mention theirs.
- https://www.calgarylibrary.ca/connect/indigenous-services/indigenous-placemaking/community-libraries : 11 branches with artworks; on 9 cards. Fish Creek's (Wolf Creek, 2024) and Forest Lawn's left off.

## cal-pools: Lists walked

- https://www.calgary.ca/rec-locations/pools.html : 13. 1 listed (Southland), 11 added, 1 held (Village Square).
- https://www.cospa.ca/ and https://www.calgary.ca/parks/activities/outdoor-pools-spray-parks.html : 8 outdoor pools, all added. Wading pools and spray parks on the City page left out (not this assignment).
- City open data hxfu-6d96: 21 pool rows, matches the above plus Riley Park and Prairie Winds wading pools (left out, same reason).

## rockies: Lists walked

- Town of Canmore outdoor rinks (canmore.ca .../outdoor-recreation/rinks): 7 on it, 7 added.
- Town of Canmore parks page: 6 parks + skatepark + 2 bike parks; 1 listed (Quarry Lake), 5 added (Lions, Centennial, Millennium with its bike park, Riverside, skatepark), left out Veterans Park (courts only), Stan Rogers Stage (in Centennial), Benchlands (no location). "33 playgrounds" exist but aren't named.
- Parks Canada picnic areas (23): listed 5 (Johnson, Minnewanka, Fenland, Moraine, via trails), added 4 plus Sundance Canyon, rest are roadside tables.
- Parks Canada hiking page, easy list (13) plus Lake Louise list (7): listed 6, added 6 plus Tunnel Mountain and Sundance (moderate).
- Icefields Parkway stops: added Bow Lake, Peyto, Herbert, Mistaya.
- Alberta Parks Kananaskis day-use list: 98; took the family ones with a readable page.
- MD of Bighorn recreation and parks pages: Exshaw 3 play places, 2 cards.
- Canmore Eagles home games: 10 left, 9 in, 1 is in Banff (held).
- Mt. Norquay events: 7, 2 in (2 dinners/parades to check, 3 carpool days left out).
- Banff Centre events, page 1 of 4: family series in.
- SnowDays 2027: 4 already in, 2 added, music and dinners left out.
- place-types.md rows with nothing found: indoor play, trampoline, climbing (Elevation Place, Sally Borden), ninja, arcade, laser tag, indoor and outdoor mini golf, roller rink, axe, VR, makerspace, paint-your-own, play cafe, kids' gym, dome, ropes, go-kart, amusement, brewery, batting, paintball, corn maze, pick-your-own, farm, sugar, kids' museum, planetarium, aquarium, zoo, hatchery, heritage railroad, kids' theatre series: none found on an official site in this area.

## rocky: Lists walked

- https://rockymtnhouse.com/p/parks-playgrounds-and-facilities : 12 entries. Listed already: Co-op Park, bike park, Helen Hunley, trail loop, oval and rink. Added: disc golf. Left out: campground, Curtis Field, ball diamonds, courts, dog park.
- https://rockymtnhouse.com/p/trails : 6. Listed 1, added 4 on 3 cards, Creekside left out.
- Town guide Fall 2025, playground list: 17 addresses, all added on 2 cards. Sledding hills: 2, one with an address.
- https://www.clearwatercounty.ca/p/community-halls : 18 halls plus 2 inactive, none added (see Held).
- https://clearwatercounty.ca/p/recreation-facilities-groups : 8. Added Caroline arena and Leslieville; the rest are listed or courts.
- https://clearwatercounty.ca/p/activities : hikes ruled out in the earlier round stay out; no new day-use site.
- https://clearwatercounty.ca/p/museum-historic-sites : 4, all listed.
- Alberta Parks: read Snow Creek, Kootenay Plains, Two O'Clock Creek, Aylmer, Harlech, Beaverdam, Shunda Viewpoint, Phyllis Lake, Cow Lake NA, Twin Lakes, Crimson Lake trails. Added Twin Lakes and Harlech. Not read on their own pages: Burnstick Lake, Buster Creek, Upper Shunda Creek, Tershishner, Dry Haven, Thompson Creek, Elk Creek, Peppers Lake. The campers guide describes the last four as campgrounds and doesn't include the first four.
- PRL library feed, January and February 2027 (first 100,000 characters of February): Rocky 2 series, Nordegg 2, Caroline none seen.
- Place-types walk. Added: indoor play, skating, cinema, sledding, playground, trail, fishing, guided tour. Already listed: pool, bowling, museums, library, historic, beach, oval. Searched, nothing official: escape room, mini golf, arcade, go-karts, pottery painting, trail rides, corn maze, u-pick, petting farm. Not searched one by one: trampoline, climbing, ninja, laser tag, axe, VR, makerspace, planetarium, aquarium, zoo, garden, hatchery, railroad, paintball, ropes course, tubing.
