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

## cal-parks: Refusals

No site refused. Fetch-service rate limits: calgary.ca once (hourly cap, 21:36 UTC, waited for the reset), parksfdn.com three times (vivo twice, ramsay once), so nothing from it was used.
- coreshopping.ca/hours loads its times by script, so the CORE's hours (which Devonian Gardens follows) couldn't be read.

## cal-parks: Edge calls

- Edworthy Park and Pearce Estate Park were held by an earlier round. Edworthy added because the page now says it "will remain open" with two other lots and year-round washrooms; the closed lot and fire pits are in hu. Pearce shares its grounds with Bow Habitat Station: fold it in if one card is enough.
- Ten playgrounds from the inclusive list got cards of their own, some thin (tier 3: Ted Harrison, Ogden, Diamond Cove, West Hillhurst, Ramsay). They're useful to families who need that equipment. Drop these first if there are too many.
- Five toboggan hills added to match the live hill cards, mostly where the map is thin.
- Sikome: 2026 prices and hours; page said "Opening Date to be Confirmed". Months 6-8 are read from "summer months" and "until mid-August".
- Outdoor water restrictions (Nov 4) are lifted per the City; several stored pages still show the banner. Left off the cards.
- City open data gives the skatepark _cityPt values (needs the Open Government Licence credit line).
- Leads: Mobile Skate and Scoot Spot, free summer drop-ins (https://www.calgary.ca/parks-rec-programs/mobile-skate-and-scoot.html); Canyon Meadows Bee Boulevard walk (https://www.calgary.ca/parks/bee-boulevard-walking-tour.html).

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

## edm-fun: Refusals

No site refused with a 403 or a bot check. Could not be read: kjbowl.ca (robots file unreachable), hidenseekplayground.ca (client error), verticallyinclined.com, trapped.com and treehouseplay.com (one guessed sub-page each). rollersrollerrink.com and blocs.ca were wrong guesses. Fetch service rate limits: the hourly cap was hit once at 02:35 UTC; werockthespectrumedmonton.ca twice on second reads.

## edm-fun: Edge calls

- Adults ride free at Allstars, Amazone and PlayDen, so ac is 0 there.
- Vertically Inclined: kc is the $34 first-timer package, not the $16.50 day pass, since that is what a new family pays.
- Washrooms: play centres and climbing gyms are not on the owner's common-sense list and no official page mentions them, so they have no bath tag. If the rule should cover indoor play centres and climbing gyms too, that is Allstars, Amazone, Treehouse North, Bouncy Planet (a trampoline park, so it is covered already and tagged), Sandcastle, Utopia, We Rock, Sweet Pea, PlayDen, Clip 'n Climb, Vertically Inclined, Rollers.
- High Level Bridge Streetcar, riverboat, KidsFringe, Riverhawks: 2026 season facts, 2027 not up yet; re-read in April or May.
- U of A observatory: fall hours only; the winter term is not up yet.
- Elks and Riverhawks went in as games, since the site has a game type and no Edmonton football or baseball card.

## edm-lib: Refusals

- None by any site. The shared WebFetch limit ran out three times (21:36, 22:17 and 23:09 UTC), and visits to bibliocommons.com were capped for part of the 22:00 hour.

## edm-lib: Edge calls

- Several branches have no washroom words on their fact page; "bath" is the library default (each says so in _note).
- Easter Sunday (March 28, 2027): most Sunday series drop it, so it is in skip.
- Lois Hole LEGO also runs Dec 27 with a shorter time (12:30 to 2 pm); the series here starts Jan 3.
- Good Friday (March 26): Woodcroft and Sprucewood drop it, so Friday series at Abbottsfield and Strathcona skip it too, though the calendar still lists them. Same for Easter Sunday at Capilano (Discovery Club). Woodcroft's Baby Social Time skips Family Day and Victoria Day, as the class before it does.
- "Registration recommended, drop in if there's room" classes have reg:1 and ct "Free", as on Milner's Preschool Read and Rhyme. Only a true sign-up says "registration required".
- New Year's Eve Family Storytime (Heritage Valley, Meadows): EPL's title is just Family Storytime.
- Londonderry, Riverbend and Whitemud Crossing are mall units: the pin may need the mall's address.

## edm-parks: Refusals

- No site refused. www.edmonton.ca gave "502 Bad Gateway" in the cloud browser on all three tries (Castle Downs twice, Alex Decoteau once), so the browser is no use for it; WebFetch works.
- Rate limits (the fetch service's, not the sites'): data.edmonton.ca often; wagnerfen.ca trail guide PDF four times; albertaparks.ca Wagner facilities page twice; the City's Public Washroom Strategy PDF twice.

## edm-parks: Edge calls

- One card per park. Three sit beside a live card on purpose: Indigenous Art Park (toboggan hill card in the same park), Whitemud Ravine north trail (toboggan hill card at the same lot), The Meadows outdoor ice and spray park (rec centre card).
- River Valley Alliance (rivervalley.ab.ca) counted as official for trail facts: it is the body the region's municipalities set up for the valley.
- hawrelak.ca is the boathouse operator in the City's park; used for rentals and free parking.
- The Edmonton ice page and spray park page came back as off-season copies, so hours are the City's standing ones and no opening dates are given. Re-read before relying on "open now".
- River boat launches (Laurier, Capilano, Dawson) left out: closed for 2026 per an earlier pass.
- Kinsmen spray park is "Queen Elizabeth Spray Park" in the dataset.
- Dermott's nature play details come from a 2016 City plan, not the finished park.
- Wagner's street address is the society's mailing address: check the pin.

## edm-rec: Refusals

- No site refused outright. www.edmonton.ca/activities_parks_recreation/oleary failed on every try ("robots.txt could not be read"), though other pages on the same site opened. Not tried by any other route.
- movelearnplay.edmonton.ca: O'Leary public swim list, the all-pools swim list and dated Jasper Place pages gave client errors. Category pages open, but as old stored copies (June to August 2026).

## edm-rec: Edge calls

- City facility notices (coewebapps.edmonton.ca/facilitynotifications) are the only official place closures show up; the centres' own pages stay silent. Read for Grand Trunk, Hardisty, Bonnie Doon, Confederation, Eastglen, Jasper Place, Kinsmen, Londonderry, O'Leary and Commonwealth. Not read for A.C.T. and Coronation.
- Confederation: pool closed December 14, 2026 to January 9, 2027 (the notice's table says January 8). Kept, with the closure on the card.
- Eastglen: hot tub closed for repairs to about March 1, 2027. Kinsmen: fieldhouse shut from April 13, 2026 for 12 to 16 months, pool open.
- Bonnie Doon: the Pool Pod lift is under repair, the other lift works (300 lb limit). Left off the card since it may be short.
- Downtown Community Arena: kept as tier 3 on thin proof. The City's drop-in page names its skate schedule and one June 2026 parent and tot session names it. Check for a January skate before publishing.
- O'Leary: extra adult at the indoor playground is $2.50 on one City page and $3 on another, so left off.
- Zoominescence and the Crimson and Cheer pyramid dropped: both already on the site. Sensory Escape is new.
- John Janzen Nature Centre (live card): one City page still says "remains closed due to a significant flood in April 2025", but the centre's own page gives daily hours, and a news lead says it reopened after 18 months. No change suggested.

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

## west: Refusals

- trileisure.com: the Stony Plain Outdoor Pool page failed at its site (client error), not tried again. So pool prices and swim times are missing.
- try.brazeau.ab.ca: robots.txt could not be read (www.brazeau.ab.ca works).
- Rate limits only, not refusals: draytonvalley.ca (skating PDFs, recreation map), admitone.com, hockeytech.com, sassygs.ca, sebabeach.ca, pembinanordic.com, pembinanordic.ca, nordiqalberta.ca, albertabeach.com/event-calendar.
- calendar.stonyplain.com: not tried, as briefed.

## west: Edge calls

- Washrooms tagged without a source: Glenn Hall arena, Team Auctions Centre, Ricochet pool, Community Recreation Facility, Red Brick Common, Landmark cinema (your common-sense rule). Stony Plain Outdoor Pool too, though the rule names indoor pools: check.
- "Free" where the official page names no fee: town parks, rinks, spray parks, Wabamun Waterfront, the ski trails, Wagner.
- Seasons such as April to October for skate parks and pump tracks, June to September for Alberta Beach and June to August for Rochfort Bridge are common sense, not posted.
- Wagner Natural Area was held before only for having no parking statement; the parking fallback line covers it now.
- Family Fest: no admission price listed by the Town; the 2023 post asked for a food bank donation.
- Rochfort Bridge isn't in the town list, so its card says Sangudo.
- Pump track address: the directory prints 6737 45 Ave, the arena in the same park is 5737 45 Avenue. Check the pin.
- Landmark Cinemas is a plain cinema, kept for its standing kids' and discount days.
- The aquatic centre's two pages disagreed about December 24, so that day was left out.
- Small safety or comfort tips (helmets, sleds away from the pond, staying near the river) are plain sense, not from the pages.

## west2: Edge calls

- Sassy G's shows three clashing price sets, so its card gives the range and tells people the gate costs $5 more.
- Violet Grove's covered rink comes from the county hall list and the town directory. Neither confirms ice this winter.
- No refusals this round.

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

## cal-parks: Lists walked

- https://www.calgary.ca/parks/locations.html : 78. About 21 listed already; 19 added; Olympic Plaza, Douglas Fir/Lawrey, McHugh, Central Memorial, Barb Scott, River Park held above. Not opened, small plazas or corridors: Beaulieu Gardens (Lougheed House card), Bow to Bluff, Connaught, Haultain, Humpy Hollow, Harmony, Lois Szabo, Nat Christie, Peace, Poetic, Rouleauville, Sien Lok, Tomkins, Poppy Plaza, Jack Long, Enoch, Mills, Munro, Crescent, Bottomlands, Laycock, J.H. Woods, Old Refinery. Not opened, worth a look next time: Edgemont Ravine, Ranchlands, Bridlewood Wetlands, Strathcona Ravines, Lindsay, Pumphouse, Killarney, Kingsland.
- https://www.calgary.ca/parks/activities/inclusive-playgrounds.html : 17 named of 24. Own card: Shouldice, Thorncliffe Greenview, Vivo, Forest Lawn, Redstone, Ted Harrison, Ogden, Diamond Cove, West Hillhurst, Ramsay. Inside a park card: Edworthy, Elliston, North Glenmore, Sandy Beach. Fix to a live card: Hidden Hut, Somerset, South Glenmore.
- https://www.calgary.ca/parks/activities/playgrounds.html : names none (1,100 playgrounds, map only). https://www.calgary.ca/parks/natural-play-spaces.html : locations don't come through as text.
- https://www.calgary.ca/rec-locations/skate-parks.html : 11. 5 added, 6 held.
- https://www.calgary.ca/parks/activities/outdoor-skating-rinks.html and ice-trails.html : 8 parks. 3 added (North Glenmore, Big Marlborough, Thomson), 5 listed.
- https://www.calgary.ca/parks/activities/tobogganing.html : 22 plus a blank row. 12 listed or inside a listed park; 7 added (5 cards, 2 inside Big Marlborough and Thorncliffe); 4 held.
- Spray parks and wading pools (City dataset): all listed already. The outdoor-pools-spray-parks page itself was not opened.
- https://www.calgary.ca/parks/activities/walking-tours.html (seen as a link list only): 13 walks; Dale Hodges, 12 Mile Coulee, West Nose Creek and Mahogany added from it.

## cal-pools: Lists walked

- https://www.calgary.ca/rec-locations/pools.html : 13. 1 listed (Southland), 11 added, 1 held (Village Square).
- https://www.cospa.ca/ and https://www.calgary.ca/parks/activities/outdoor-pools-spray-parks.html : 8 outdoor pools, all added. Wading pools and spray parks on the City page left out (not this assignment).
- City open data hxfu-6d96: 21 pool rows, matches the above plus Riley Park and Prairie Winds wading pools (left out, same reason).

## edm-fun: Lists walked

- Family Fun Canada, Edmonton indoor playgrounds (updated Dec 8, 2026; lead only): 24 named; 7 live, 9 added (Allstars, Amazone, Bouncy Planet, Sandcastle, PlayDen, Sweet Pea, Treehouse North, Utopia, We Rock), 5 held (Bok, Fun 4 All, Hide n Seek, Kidz Kingdom x2), 2 skipped (IKEA, Bountiful Market), 1 is a room inside TELUS World.
- Edmonton Mama indoor playgrounds (Jan 2024) and bowling (Feb 2024), leads only: Clip 'n Climb added; bowling results above.
- Family Fun Canada mini golf: 14 named; inside the city all live but one, Canada Golf Card, added.
- place-types.md rows inside the city: axe, VR, paintball, fishing, sugar, hatchery, aquarium: nothing for kids found or not searched on their own; go-kart, laser tag, corn, zoo, garden: covered by live cards.

## edm-lib: Lists walked

- https://gateway.bibliocommons.com/v2/libraries/epl/locations (pages 1 to 3): 21 locations, Milner already listed, the other 20 are ours.
- https://gateway.bibliocommons.com/v2/libraries/epl/events/search, by title for the week of January 4 (all branches):
  - LEGO: 13 series, 12 used. Left out: Highlands' Sunday session (named in the Saturday one's text).
  - "Family Storytime": 7 series, 5 used. Left out: Milner, and a pop-up at a residents' association hall.
  - "Family Films": Londonderry, Clareview and Whitemud Crossing used; Milner is already on the site.
  - "Discovery Club": 7 series, 4 used. Left out: Milner, Londonderry (named in its STEAM Lab), Meadows (Tuesdays 4:30 to 5:30 pm, January 5 to May 25, event 6ada26929dbc2b002c904bed).
  - "STEAM Lab": 7 series, 5 used. Left out: Sprucewood (see Held), Heritage Valley (Wednesdays in January).
- The same feed by branch, that week: Idylwylde, Strathcona, Woodcroft, Capilano, West Henday Promenade, Riverbend (first page of two), Sprucewood, Castle Downs, Calder, Mill Woods.
- Ages 6 to 8, December 27 to January 3, all branches: 37 events, both pages read; the three one-offs are in.
- "Literacy Day", January 20 to February 1: nothing listed yet. Look again after January 15.
- Ages 6 to 8 on January 29 (day off school): Londonderry and Highlands one-offs are in.
- Not walked by branch: Abbottsfield, Clareview, Heritage Valley, Highlands, Jasper Place, Lois Hole, Londonderry, McConachie, Meadows, Whitemud Crossing (their events came from the title searches).

## edm-parks: Lists walked

- River valley parks, https://www.edmonton.ca/activities_parks_recreation/parks_rivervalley/river-valley-parks : 20 parks. Already listed under some name 9 (Mill Creek, Terwillegar, Gallagher, Whitemud, Emily Murphy, Government House, Queen Elizabeth, Rundle, Victoria). Added 11 (Buena Vista, Hermitage, Capilano, Dawson, Northeast, Laurier, Gold Bar, Louise McKinney, Jan Reimer, Kinsmen, Hawrelak).
- Toboggan hills, https://data.edmonton.ca/resource/5rxu-ru64.json : 7 on it, all already on the site. (sp3a-4hzr returns empty rows.) O-day'min Park has a hill that is not on that list; it is in the new card.
- City outdoor ice, https://www.edmonton.ca/activities_parks_recreation/outdoor-ice-rinks : 7. Listed 2 (Rundle, Victoria). Added 5 (City Hall, Laurier, Castle Downs, Jackie Parker, Meadows). Hawrelak has ice too but is not on that page.
- Spray parks, https://data.edmonton.ca/resource/jyra-si4k.json : 78. Ten are the larger "Spray Park" type: added 7 (Jackie Parker, Castle Downs, Mill Woods, Callingwood, Kinsmen, Meadows, Glengarry), left 3 (see Held). Gallagher spray deck sits in a listed park. The other 67 are neighbourhood decks.
- Skateparks, https://www.edmonton.ca/activities_parks_recreation/skateparks : 12. In new cards 4 (Callingwood, Castle Downs, Clareview, Mill Woods). Left 8 neighbourhood ones (Grovenor, North Glenora, Cumberland, Dovercourt, Fulton, Kaskitayo, McKernan, Ramsey): nothing official beyond an address.
- Playgrounds, https://data.edmonton.ca/resource/9nqb-w48x.json : 73 rows that are wheelchair accessible and redone since 2018. Added or covered: Laurier, Clareview, Northeast, Glengarry, Dermott, Griesbach RCAF. The rest are school or neighbourhood ones.

## edm-rec: Lists walked

- City pools asked about: Kinsmen, Eastglen, Confederation and Borden Natural Swimming Pool all have records. St. Francis Xavier has no pool on its page, and Scona has no open page (see Held). Nothing to add, so there is no edm-rec2-new.json.
- City notices list of recreation centres (20 names): 5 already live, 11 with records here, 1 opening in 2028, 1 held (St. Francis Xavier). Central Lions and Dr. Anne Anderson not looked at. https://coewebapps.edmonton.ca/facilitynotifications/default.aspx?args=2,21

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

## west: Lists walked

- Town of Drayton Valley things to do, outdoor recreation, parks and trails, 2025 resource directory: all read. Left out: Downtown Park, RV Park, tennis, dog park, ball fields, Violet Grove park (names only).
- Parkland County parks and trails: 7 main, 3 day-use, 6 secondary. Added Wabamun Waterfront, Jackfish Lake, Constable Chelsey Robinson. Left out Tucker's Field (part of the Devonian Trail card) and Sundance (boat launch).
- Stony Plain parks and trails, sports facilities, destination guide 2026: added 12. Left out Hall Park, Oatway, Willow Park (150 m of trail), Whispering Waters, dog park.
- Brazeau County day use: 5 entries. Added Berrymoor, Pembina Nordic and 3 rinks.
- Lac Ste. Anne County points of interest (8) and open spaces (6): added Pegg Garden, Rochfort Bridge, Sangudo sundial. Left out the shrine and Fallen Four memorial (not family stops), and the natural areas with no marked trails.
- Yellowhead County recreation: added Evansburg and Wildwood pumptracks.
- place-types.md rows with nothing found out here: indoor play, trampoline, climbing, ninja, arcade, laser tag, escape rooms, mini golf, roller rink, axe, VR, makerspace, board-game cafe, ropes, go-karts, amusement, brewery, paintball, horseback, boat tours, zoo, aquarium, planetarium, hatchery, heritage railway. Searched in groups, one or two searches per area, so not exhaustive.
