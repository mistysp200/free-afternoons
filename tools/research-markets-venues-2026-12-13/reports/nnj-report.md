# North Jersey (nnj): markets and event venues, researched 2026-12-13

## Counts
- Market places proposed: 15 (nnj-market-places.json). Market events: 4 (nnj-market-events.json), all at new places.
- Venue places proposed: 6 (Mayo Performing Arts Center, MetLife Stadium, bergenPAC, NJPAC, Sussex County Fairgrounds, Warren County Farmers' Fair).
- Venue feeds: 1 working (bergenPAC RSS, needs a new "rss" scanner type). Five more venues were tested and have no feed (listed below).
- Touring family show events: 25 (nnj-venue-events.json): Mayo 10, bergenPAC 6, NJPAC 4, Prudential Center 3 (existing place), MetLife 1, NJ State Fair 1.
- No place in nnj/places.js has ty "market" yet, and none of the proposed names already exist. Coordinates: OpenStreetMap Nominatim refused the fetcher (robots), so every new place has ll null and an _addr, except Warren County Farmers' Fair (the fair's own map pin).

## Covered by town
**Winter markets running Dec 14, 2026 to Mar 31, 2027**
- Morristown: Grow It Green Winter Farmers Market (Convent Station, Sundays Dec-Apr, 9:30-1)
- Montclair: Montclair Farmers Market (every Saturday all year; winter hours 9-1; closed Dec 26, 2026); Montclair Flea Holiday Market (Dec 19-20 event)
- Ramsey: Ramsey Farmers Market (Sundays all year; winter 10-1)
- West Milford: West Milford Farmers Market winter dates (Jan 9, Feb 13, Mar 13, Apr 10, 2027; indoors)
- Denville: Denville Farmers Market winter market (Sundays Jan 10-Apr 25, 2027, from the site banner)
- Summit: Summit Farmers Market (Sundays to Dec 21 in 2025; the 2026 calendar was not seen)

**Seasonal 2027 farmers' markets (2026 or 2025 pattern; 2027 dates not posted yet)**
Kinnelon (KFRESH, Mon 3-7), Morristown (Sun), Madison (Sat), Chatham (Sat), Bedminster (Sat), Summit (Sun), Denville (Sun), Hackettstown West End (Sun), Augusta Sussex County Farmers Market at the fairgrounds (2nd and 4th Sat), Warwick NY (Sun).

**Venues**
Morristown (Mayo), Englewood (bergenPAC), Newark (NJPAC, Prudential Center), East Rutherford (MetLife), Augusta (Sussex County Fairgrounds / NJ State Fair Aug 6-14, 2027), Harmony (Warren County Farmers' Fair, 2027 dates not set).

## Could not verify, and why
- **Search and fetch budgets ran out** (200 searches per turn and 400 fetches per hour, shared with other agents). This stopped the work partway through the market towns and the touring-circus checks. Everything below the line "not reached" still needs a pass.
- Kinnelon KFRESH market: its own Facebook page can't be read by the fetcher. Facts come from Kinnelon Borough's Nixle community alerts (2025 season). 2026 and 2027 dates were not seen on an official page.
- Summit Farmers Market: the Summit Downtown page (served from summit-downtown.herokuapp.com) still shows the 2025 season.
- Morristown Farmers Market: the Partnership pages don't give the lot address; 10 Wilmot St comes from the NJ WIC list.
- Chatham: no season start or end on the borough page (m "6-11" estimated; place flagged verify).
- Bernardsville: the market site says "closed for the season"; the separate outdoor winter market page was not readable (last winter it ran Saturdays from Jan 17, 10-12, per a news list).
- Wayne winter market (YMCA, 1st and 3rd Saturdays, Jan-Apr last winter): only an Eventbrite listing was found, no official page.
- Nutley Indoor Winter Farmers Market: the town page shows only Feb 15, 2026. Check nutleynj.org/farmersmarket in January for 2027.
- Jersey City Historic Downtown market: the jcdowntown.org page still shows 2021 dates.
- Hoboken: the city page lists three markets (Downtown Thu, Midtown Tue, Uptown Sat) but no year on the dates; not added.
- Riverdale: the borough news post "2026 Farmer's Market" has only a picture. The WIC list says Tuesdays 2:30-7, June-Oct at 211 Hamburg Tpk.
- Boonton (Saturdays, Upper Plane St lot) and Morris Plains (Saturdays, 24th season opened June 13, 2026): only news or vendor pages were read, so they were not added.
- Sussex County Fairgrounds farmers market: no dates for 2026 or 2027 on the page, only the pattern.
- Warren County Farmers' Fair: the page covers 2026 only. Hunterdon County 4-H and Agricultural Fair and Morris County Fair: the guessed URLs could not be reached (robots unreachable), so they're not covered.
- Prudential Center: its Monster Jam page says "Thursday, January 29" with no year, a weekday mismatch for 2027. Monster Jam's own page (Fri Jan 29 to Sun Jan 31, 2027) was used. The Pru page dates carry no year; the weekdays were checked against 2026-27.
- Westchester County Center: countycenter.biz returned an old cached page (Royal Hanneford Circus, Feb 14-16, 2026) and /events gave an error. The 2027 circus was not confirmed.
- Wellmont Theater: client error. Meadowlands Expo Center, Count Basie and Rockland County venues: not reached.
- Circuses and tours: Garden Bros (the map loads by script, so no dates could be read), Cirque Italia (no NJ/NY dates listed through Feb 2027), Harlem Globetrotters (2027 nearby dates are Barclays Jan 3, Nassau Coliseum Feb 20 and Trenton Feb 26, none at a listed nnj place; the schedule after Mar 26 was not read). Paw Patrol Live, UniverSoul, Zerbini and Big Apple Circus were not reached (fetch budget).

## Venues with no feed (manual)
| Venue | Calendar | What was tested |
|---|---|---|
| Mayo Performing Arts Center | https://www.mayoarts.org/events/ | tribe API client error; show pages have no Event JSON-LD (og:type article), only Add-to-Calendar links |
| Prudential Center | https://www.prucenter.com/events | Craft CMS; no ics/RSS/JSON-LD; Ticketmaster venueId 16847 |
| MetLife Stadium | https://www.metlifestadium.com/events | no feed; Family Entertainment category empty |
| NJPAC | https://www.njpac.org/events/ (Family filter: /tickets-events/#?event-listing_related-genres=1464) | tribe API client error; /feed/ = 2 old blog posts |
| Sussex County Fairgrounds | https://sussexcountyfairgrounds.org/html/calendar.cfm | plain HTML list, no ics/RSS |

## Candidates found on aggregators, not verified (name, town, official URL if any)
- Bernardsville Farmers Market winter market, Bernardsville: https://www.bernardsvillefarmersmarket.com/
- Wayne Farmers Market (Alstede Farms; Sat 9-2 May-Nov, 475 Valley Rd) and its winter season at the Wayne YMCA
- Boonton Farmers Market, Boonton (Saturdays)
- Morris Plains Farmers Market, Morris Plains: https://morrisplainsboro.org (vendor page only)
- Riverdale Farmers Market, Riverdale: https://www.riverdalenj.gov/News/View/1224/2026-farmer-s-market
- East Hanover Farmers Market (Lurker Park, Mondays)
- Sparta Farmers Market (Saturdays, 89 Sparta Ave); Lafayette Farmers Market (Sundays, Shoppes at Lafayette); Newton winter farmers market
- Ridgewood (Sun, train station), Glen Rock (Sun), Fair Lawn (Wed), Cresskill (Thu), Teaneck (Thu), Rutherford (Wed)
- Nutley (Sun summer and indoor winter), South Orange (Wed), Maplewood (Mon), Bloomfield (Tue)
- Westfield (Sat), Scotch Plains (Sat), Springfield (Mon)
- Blairstown (Sat), Washington Borough (Sat), Phillipsburg (Sat summer; winter indoor Sundays per news), Stangl Factory Market, Flemington (out of range)
- Warwick Winter Farmers Market, Pine Island NY (Sundays 10-2, 115 Liberty Corners Rd; Orange County tourism page only)
- Hoboken Uptown, Midtown and Downtown markets: https://www.hobokennj.gov/resources/farmers-market
- Holiday: Main Street Pops Hoboken Holiday Market (Dec 20, 2026, 11-4, 770 Jackson St Plaza): https://mainstreetpops.com; Holiday Pop-Up Market at Headquarters Plaza, Morristown (Tue Dec 15, 2026, 10-2; a weekday shopping pop-up, not added)
- Non-market holiday events seen on official pages (not markets, not added): Christmas Festival at the Morristown Green (Dec 13, 18, 19, 20, 2026; Santa, train rides, crafts; free; Santa photos $15) at https://www.morristown-nj.org/christmasfestival2026/ ; Maplewood Dickens Village (first three Saturdays in December, so Dec 19 qualifies).
- First Night Morris 2027 (Dec 31, $20 single or $70 four-pack, tickets via Mayo); already noted in tools/sources-nnj.md as its own place.
- bergenPAC "Daniel in the Lions' Den" (Jun 20, 2027) is in the RSS but was not opened.
- Mayo: The Oak Ridge Boys (May 2) is billed for the whole family but left out as a concert. The Price Is Right Live and Star Wars in Concert were left out as borderline.

## Rechecks worth scheduling
- **Early Jan 2027:** Denville winter skip dates; Nutley indoor winter market 2027; Wayne YMCA winter market; Bernardsville winter market; Summit's 2026 season close and the SDI domain; Westchester County Center for Royal Hanneford Circus (mid-Feb); Garden Bros and Zerbini spring routes; Paw Patrol Live and UniverSoul NYC-area dates; Harlem Globetrotters' schedule after Mar 26.
- **March 2027:** Mayo and NJPAC spring family additions; bergenPAC RSS (scanner); Hunterdon 4-H Fair and Morris County Fair 2027 dates; Warren County Farmers' Fair 2027 dates and prices; NJ State Fair 2027 hours and tickets.
- **April-May 2027:** 2027 opening dates for every seasonal market here (Morristown posts vendors from April; Madison, Bedminster and Chatham usually announce in spring; Warwick opens in May; KFRESH Kinnelon in June); Sussex County fairgrounds market dates.
