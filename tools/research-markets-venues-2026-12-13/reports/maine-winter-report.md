# Maine winter markets (part 1): report, 2026-12-13

## Counts
- maine-winter-market-places.json: 13 new places (all ty "market")
- maine-winter-market-events.json: 5 events (all at new places, `_new_place: true`)
- No venue files: per the brief, Maine venues are another worker's job, and none of the verified markets meets at an event venue. (Merry Maker's Market at Cross Insurance Center, Bangor, is the one exception, but I couldn't confirm it; see candidates.)
- Coordinates: OpenStreetMap Nominatim is blocked from this session (both curl and WebFetch). So `ll` is null with `_addr` everywhere, except Augusta, where I copied the existing Buker Community Center coordinates because the address is the same.
- I ran out of web searches partway through (the 200-search limit for the turn, shared by all agents). The last few candidates were checked only with pages I had already found.

## Markets created, by town (exact `n` names, for the maine-summer worker)
| Town | Place name (n) | Model | Notes for maine-summer |
|---|---|---|---|
| Portland | Portland Winter Farmers' Market | weekly place, Sat 9-1, Dec 5-Apr 10, m 12-4 | Indoor at 631 Stevens Ave. The summer Portland Farmers' Market (Deering Oaks, Sat & Wed, Apr 17-Nov 24, 2027) is at a different location: create it as your own place. |
| Brunswick | Brunswick Winter Market | weekly place, Sat 9-12:30, m 11-4 | Fort Andross. A separate organization from the summer Brunswick Farmers' Market. |
| Belfast | Belfast Winter Farmers' Market | weekly place, Fri 9-12, m 11-4 | Winter season of the Belfast Farmers' Market at Seaport Community Health Center. Summer (Fri 9-1) is at Waterfall Arts, a different location: yours. |
| Augusta | Augusta Winter Farmers' Market | weekly place, Tue 3-5, m 11-4 | At Buker Community Center (already listed). Summer at Mill Park: yours. |
| Waterville | Downtown Waterville Winter Farmers' Market | weekly place, Thu 2-5, m 12-4 | Chace Forum, 150 Main St. Summer at Head of Falls Park: yours. |
| Rockport | Rockport Farmers' Market | YEAR-ROUND place, Sat 9-12, m all | Same site all year (310 Commercial St, Guini Ridge Farm). **Don't duplicate.** |
| Skowhegan | Skowhegan Winter Farmers' Market | sched place + event r "1Sat,3Sat" | Boynton's Greenhouse. Summer at Maine Grains: yours. |
| Berwick | Berwick Winter Farmers' Market | sched place + event (Jan 10, Feb 14, Mar 14, Apr 11, 2027) | Winter-only market. |
| Auburn | Lewiston Farmers' Market Winter Market (Edward Little High School) | sched place + event (Jan 12, Feb 11, 2027, 4-7 pm) | The summer Sunday Lewiston Farmers' Market is yours. |
| Orono | Orono Winter Farmers' Market | sched place, no event | Site still shows the 2024-25 winter pattern. Summer (Steam Plant lot) is yours. |
| Bar Harbor | YWCA MDI Winter Market | sched place + event (10 Sundays, Dec 20-Apr 25) | Winter only. The summer Eden Farmers' Market is separate. |
| Waterville | Made: Maine Makers Market at Ticonic Gallery | place, daily except Tue 11-6 through Jan 25, 2027 | Craft market (tp art). |
| York | Gateway Holiday Market | sched place + event Dec 19 (Santa photos) | Holiday only. York's summer farmers' market is yours. |

Rule I used: when the winter market meets at a different site from the summer one, the winter market is its own place with "Winter" in the name, and the summer market is left to maine-summer. Only Rockport is a single year-round place.

## Could not verify (and why)
- **Orono:** official site (snakeroot.net/orono) still shows the 2024-25 winter schedule. I created the place with f "verify" and no events.
- **Brunswick:** no closing date on the official site. m 11-4 follows the federation schedule.
- **Augusta:** the official site gives two closing times (5:00 and 5:30). h uses 5:00.
- **Skowhegan:** the federation directory lists 42 Court St and a season through April. The official site says Boynton's Greenhouse and November-March; I used the official site. Event dates follow the stated 1st/3rd Saturday pattern, since no specific dates are posted.
- **Waterville winter market:** the product list comes from the market's older page (2023-24). That page also mentioned a holiday break.
- **Lewiston winter market:** the official site gives no street address. 77 Harris St comes from the Sun Journal.
- **Products not listed:** the official pages for Portland, Belfast and Rockport say nothing about SNAP, parking or accessibility, so I left those out.

## Candidates found on aggregators but not verified
Most of these are Facebook-only; Facebook can't be fetched from here (robots disallowed).

**Winter farmers' markets**
- Bangor Winter Farmers' Market. Bangor, Seadog banquet room, 26 Front St; 1st and 3rd Sundays 11-1 through April. Only on the Downtown Bangor Partnership listing; the market itself is Facebook-only.
- Bangor's European Market. Bangor, 117 Buck St; Saturdays 8:30-12:30, year-round. Hosted by Ingrid's German Gift Shop. Downtown Bangor Partnership listing and facebook.com/bangoreuropeanmarket.
- Bath Winter Farmers' Market. Bath Freight Shed, 27 Commercial St; Sat 9-12, Nov-Apr. Facebook-only.
- United Farmers' Market of Maine. Belfast, 18 Spring St; Sat 9-2, year-round. No official site found (maine-summer may cover it).
- South Portland Farmers' Market (winter). Sundays 10-2, Nov-Apr. The location conflicts: the federation's 2026 schedule says 21 Nelson Rd, older listings say 496 Ocean St.
- Yarmouth Farmers' Market (winter). Tue 3-6, 189 Main St, mid-Nov to March. An older listing says Thursdays at 317 Main St.
- Freeport Harraseeket Grange Farmers' Market. Wed 3-6, 13 Elm St, year-round.
- Greater Gorham Winter Market. 1st and 3rd Saturdays 9-1, Gorham Rec Dept Activity Room, 75 South St, Nov-Apr.
- Bridgton Winter Farmers' Market. Sat 9-12, Harrison Rd (listed as both 156 and 166), Nov-Apr.
- Farmington Winter Farmers' Market. Sat 10-1, St. Joseph's Parish Hall (Quebec & Middle St), Nov-Apr. No market the weekends after Thanksgiving and Christmas.
- Wilton Winter Farmers' Market. Sat 10-1, 386 Main St, Nov-Apr.
- Hampden Winter Farmers' Market. Fri 2-5:30, 177 Cold Brook Rd (Citizens of Maine Building). Weekly in December, every other Friday January-March.
- Greenwood Farmers' Market. Locke Mills, 27 Main St; every other Friday 4-6. The Bethel Area Chamber lists Jan 22 and Feb 12, 2027.
- Dover Cove Farmers' Market. Dover-Foxcroft, 1049 W Main St; Sat 9-1, through May.
- Blue Hill Winter Market. 48 South St; Sat 10-1, from Nov 1.
- Tri-Town Farmers' Markets (winter). Marshwood Great Works School, 49 Academy St, South Berwick, Nov-Apr. The official site (tritownfarmersmarkets.com) gives no dates or hours.
- Rockland Farmers' Market. Thu 9-11:30, 61 Limerock St. The last market is Dec 17, so it's barely in scope.
- Bucksport Bay Farmers' Market: season ends mid-December. Pumpkin Vine Family Farm market (Somerville): dates not set.
- Old winter markets that only appear in 2014-2023 lists, with no current information: Damariscotta (Fridays at the Central Lincoln County YMCA, 2018), Saco River Winter Market, Norway, Topsham fairgrounds, Casco, Kittery, Falmouth.

**Holiday and makers markets**
- Merry Maker's Market. Sun Dec 20, 2026, Cross Insurance Center, Bangor. Hours disagree between listings (12-5 or 12-6), and I couldn't reach the venue's own page. The venue worker may be able to confirm it.
- Augusta Last Minute Arts & Craft Fair Part II. Dec 19-20, Augusta Armory, 179 Western Ave, $3 admission. Only on thecraftmap; no organizer site found.
- GAHS Interact Club Holiday Craft Fair. Dec 19, Gardiner Area High School. Aggregator-only; the school site doesn't show it.
- Christmas in Machias. Dec 19, Pellon Center. Aggregator-only.
- Holiday Craft Fair at The House of Entertainment, Bangor, Dec 19, 11-3. Skipped on purpose: the host is a bar and entertainment venue.
- "Heirlooms by Twilight" and "Winter Warmth on Lisbon & Canal". Lewiston, Dec 18-20. Aggregator-only, with no organizer named; they look auto-generated. Skipped.
- Hearth and Handwork Winter Market. Jan 29-31, 2027, Deering Oaks Park, Portland. Eventbrite only.

## Gaps worth a recheck
- **Early January 2027**
  - Thompson's Point Maker's Market, Portland (thompsonspoint.com/makersmarket; spring 2026 dates were Feb 7, Mar 29 and May 10, 10-3, free entry, has a bar).
  - Woodlawn Winter Market at the Barn, Ellsworth (woodlawnellsworth.org; the 2025-26 dates were Nov 22, Dec 13, Jan 24 and Feb 28, 10-2 or 10-1).
  - Orono winter calendar.
  - Winter Craft Market at Sanford Memorial Gym, 678 Main St (last held Jan 17, 2026, 9-2).
  - Micmac Farms Winter Festival Market, Caribou (a past February event with the City of Caribou and the Presque Isle Farmers' Market).
  - Rockland Elks Winter Artisan Fair (Feb 7 in 2026).
- **March 2027:** spring craft fairs. Nothing for Maine is listed yet for March 2027 on the aggregators I checked.
- **April 2027:** winter seasons end and hand off to summer markets. Confirm the end dates for Brunswick, Portland (Apr 10), Belfast, Augusta, Waterville and Berwick (Apr 11).
- **Next November:** Wabanaki Winter Market at the Hudson Museum (annual; the 2026 one was Dec 12, already past), plus the Gateway Holiday Market and Ticonic's "Made" market.
- **Aroostook, Farmington/Skowhegan beyond Skowhegan, Bethel/Norway, Lewiston-Auburn holiday fairs and Kennebunk/Saco:** no official-source winter markets found. These areas are thin in this file.
