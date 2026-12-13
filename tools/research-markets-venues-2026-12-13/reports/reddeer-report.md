# Central Alberta (reddeer): markets and event venues, researched 2026-12-13

**Important:** this pass ended early. The shared WebSearch budget (200 a turn) ran out partway through Part A. The shared WebFetch budget (400 an hour) then ran out too, so the last few fetches had to be spaced out. Everything below was read from official pages, but coverage is partial. Edmonton-area seasonal markets and most Part B venues still need a second pass.

## Counts
- reddeer-market-places.json: 24 new market places
- reddeer-market-events.json: 11 market events (Dec 15–23, 2026)
- reddeer-venue-places.json: 2 new venue places (Westerner Park; Cow Palace at Olds Regional Exhibition)
- reddeer-venue-feeds.json: 1 feed (Olds Regional Exhibition, tribe, tested)
- reddeer-venue-events.json: 2 events (Skijoring at Westerner Park, Feb 26–27, 2027; Troupe Vertigo Cirque Alice at the Southern Alberta Jubilee Auditorium, Feb 18–19, 2027)
- No ll could be geocoded. Nominatim is blocked for both curl (proxy) and WebFetch (robots). Two entries reuse ll from listed places on the same grounds (Cochrane at the SLS Centre, Westerner Park from the Centrium). Every other entry has ll null and an _addr.

## Markets covered, by town
- **Red Deer County:** Gasoline Alley Farmers' Market (year-round, Fri–Sun), with Merry Market Nights Dec 18 and Visit Santa Dec 19 (Santa date inferred from "Saturdays", see _note).
- **Calgary:** Calgary Farmers' Market South and West (year-round), with Christmas extra-vendor days to Dec 23 and Mini Moos Dec 18–20 at South. Crossroads Market (year-round, Fri–Sun), with Santa Dec 19 and Grinch Dec 20. Calgary Winter Market at Eau Claire Plaza (Dec 15–24). Hillhurst Sunnyside (year-round Wednesdays). Farmers & Makers Market Marda Loop, Bridgeland Riverside (both summer).
- **Edmonton:** Old Strathcona Farmers' Market (year-round), with Santa Dec 19–20 and the Dec 23 pop-up with sleigh rides. Edmonton Christmas Market at Fort Edmonton Park (already listed) Dec 17–20.
- **St. Albert:** St. Albert Farmers' Market (summer Saturdays; Market Buds kids' program).
- **Lacombe, Sylvan Lake, Ponoka (two markets), Camrose, Olds, Three Hills, Sundre (two markets), Bergen, Cochrane, Canmore, Banff, Millarville:** one seasonal place each, with 2026 patterns. 2027 dates aren't posted anywhere yet.

## Venues (Part B)
- **Red Deer Memorial Centre:** the name is confirmed as already listed. It already has 2027 events in events.js (Cinderella, Annie, The Illusion Effect), so I didn't re-check it.
- **ENMAX Centrium** is now the **Marchant Crane Centrium at Westerner Park** (already listed). I proposed a separate fairgrounds place, **Westerner Park**. The Westerner Park calendar is manual, with no feed, no JSON-LD and no .ics. Dec–Mar it is mostly Rebels games and the World Juniors (from Dec 18); PBR Red Deer Classic Jan 29–30 and Red Deer RV Show Feb 18–21 are also listed. Westerner Days 2027 dates weren't read, because the westernerdays.ca fetch was refused by the budget.
- **Scotiabank Saddledome** (already listed; Scotia Place isn't open yet): I read the full /events/ list through May 2027. It has no family touring shows, only hockey, lacrosse and concerts. There's no feed (no JSON-LD, no .ics, no wp-json).
- **Rogers Place** (already listed): no family touring shows are visible to Jun 2027. The /events/ list loads more items with JavaScript ("Load more"), and there's no JSON-LD or .ics.
- **Southern Alberta Jubilee Auditorium** (listed): I read page 1 of 4 of what's-on, which runs to Mar 5. Cirque Alice is added. Calgary Opera's Cinderella (Jan 29–Feb 6) might suit families, but it isn't labelled family, so I didn't add it. No feed.
- **Northern Alberta Jubilee Auditorium** (listed): I read page 1 of 4. Shumka's Nutcracker is already in events.js. Edmonton Opera's The Magic Flute (Feb 4–9) isn't labelled family. No feed.
- **Olds Regional Exhibition / Cow Palace:** a new place. Its tribe REST feed works but holds mostly cattle sales, so I suggested only/skip regexes.
- **Not reached (budget):** BMO Centre / Stampede Park and Calgary Stampede 2027 dates; Edmonton EXPO Centre and K-Days 2027 dates; Camrose Exhibition (Encana Arena is listed); Ponoka Stampede grounds; Stettler Agriplex / Stettler Ag Society; Wetaskiwin and Rocky Mountain House ag grounds; Drumheller (Badlands Community Facility). Touring-company official sites (Royal Canadian Circus, Shrine circuses, Disney on Ice, Monster Jam, Paw Patrol Live, Bluey, Harlem Globetrotters, Cirque Italia) weren't reached either.
- **Stettler extra (town calendar, not a venue page):** Skate with Santa Dec 23, 11–3, free, Stettler Recreation Centre; Christmas Dinner & Dance with free kids' shopping Dec 16 at the Stettler Agriplex. Neither was added.

## Could not verify, and why
- **Downtown Red Deer Wednesday Market** (Little Gaetz / 5023 Ross St; Wed 3:30–6:30, May–Oct). The Downtown Business Association said it would wind down at the end of 2025, so the 2026–27 operator is unknown. Not added.
- **The Market at Red Deer** (reddeermarket.com; Saturdays at Red Deer Polytechnic's east lots). The official page gives no hours or dates; Travel Alberta says Sat 8–12:30, May long weekend to Thanksgiving. Facebook only; recheck in April.
- **Facebook-only markets** (Facebook is robots-blocked to our fetcher): Rocky Mountain House Town & Country Farmers' Market (facebook.com/Rockyfarmersmarket; Travel Alberta says year-round Saturdays 10–1 at 5406 48 St) and Wetaskiwin Farmers' Market (Wednesdays 3–6 at the Wetaskiwin Ag Grounds, 4214 72 Ave, called year-round).
- **Drumheller Farmers' Market:** the only source found was the Alberta Farmers' Market Association page (2025 pattern: Badlands Community Facility Feb–May monthly, Railway Ave Jun–Sep weekly, Saturdays 10–3). No market-owned page.
- **Innisfail market page** (innisfail.ca/area-attractions/local-markets-growers/) returned a server error. An aggregator places the market at the Innisfail Twin Arenas, May–Sept.
- **Airdrie Farmers' Market** (airdriefarmersmarket.com): the home page has no schedule, and the what's-happening page couldn't be fetched. A roundup says Wednesdays 3:30–7, June 3–Oct 7, 2026 at the Plainsmen Arena, 320 Centre Ave E.
- **Cochrane Christmas Farmers' Market:** the home page says Dec 12–13 and the schedule page says Dec 13–14, 2026. Both are at or before the window, so it wasn't added.
- **Calgary Farmers' Market** holiday closures (Dec 24–26, Jan 1) aren't posted, and the FAQ answers didn't render.
- **Ponoka Christmas markets** (December, two dates) are on Facebook only.

## Candidates found on aggregators, not verified (name, town, official URL if known)
- Bountiful Farmers' Market, Edmonton (year-round Fri–Sun, 3696 97 St NW). No official URL found before search ran out.
- 124 Grand Market, Edmonton (summer). Official site not reached.
- Downtown Farmers' Market, Edmonton (104 Street, Saturdays): edmontondowntown.com/farmersmarket. 2027 dates not posted, hours not stated; read, but not added because the hours were missing.
- Salisbury Farmers' Market, Sherwood Park (year-round Thursdays, Salisbury Greenhouse, 52337 RR 232).
- The Public Market in Ritchie (Tuesdays, June–Sept), Callingwood (Sun/Wed), Southwest Edmonton (Wed), Century Park (Sun), South Common, Beverly Towne, Ottewell, Orchards: all Edmonton, from the City of Edmonton list, which has no URLs.
- Rose City Farmers' Market (Thursdays), Downtown Mirror Lake market (Tuesdays) and Miquelon Lake market, Camrose: tourismcamrose.com/markets.
- Market on Main, Ponoka (Tue/Wed 12–6, Sat 12–4; Facebook group).
- Didsbury market (Wed 5–7, Lutheran church, from July), Cremona market (Sun 11–4): news only.
- Bearspaw Lions (bearspawlions.com/farmersmarket), Cambrian Heights (cambrianheightscommunity.com/farmers-market), Cranston (cranstonra.ca/summer-farmers-market), Dalhousie (dalhousiecalgary.ca/farmersmarket-summer), Haysboro (haysboro.org/HOM), Triwood (triwoodcommunity.com/farmers-market), Mahogany (Facebook): all Calgary community markets.
- Crossfield (Facebook), Strathmore (strathmorefarmersmarket.ca), Okotoks (inclusionfoothills.org page covers only High River), High River (inclusionfoothills.org, about 200 km away).
- Leduc, Beaumont, Spruce Grove/Stony Plain, Fort Saskatchewan, Blackfalds, Penhold, Rimbey, Bentley (townofbentley.ca shows a tribe calendar), Carstairs, Stettler: not searched before the budget ran out.
- Winter markets seen but already ended: Spruce Meadows (to Dec 6), Banff Christmas Market (to Dec 13), Millarville Christmas Market (Nov), St. Albert indoor Christmas market (to Dec 12), Marda Loop Christmas market (Nov 20–21), Three Hills Christmas market (Nov 27–28), Stettler Ag Society Christmas Market (Dec 11–12), Olds Country Wonderland Market (Nov 13–14), Westerner Park Made with Magic Market (Dec 12–13).

## Rechecks with dates
- **Jan 5, 2027:** Westerner Days, Calgary Stampede and K-Days 2027 dates. Sylvan Lake Winter Market (Feb 2026 had one; 2027 date?). Calgary's Chinook Blast and Lunar New Year markets (Feb). Jubilee what's-on pages 2–4 (Mar–Jun). Rogers Place and Saddledome for newly announced spring family shows (Disney on Ice, Monster Jam and Paw Patrol usually announce 3–5 months ahead).
- **Mar 1, 2027:** Cochrane and Millarville spring markets; Drumheller's monthly winter market; Hillhurst Sunnyside winter location; Edmonton EXPO Centre spring family shows; Shrine circus dates.
- **Apr 15, 2027:** all 2027 summer market dates (St. Albert, Sylvan Lake, Lacombe, Banff, Canmore, Bridgeland, Marda Loop, Three Hills, Cochrane, Millarville, Olds, Sundre, Ponoka); The Market at Red Deer; whether the downtown Red Deer Wednesday market continues; Westerner Days Market vendor page.

## Feed notes
- Olds Regional Exhibition: tribe REST works (3 events, all cattle sales on Dec 17–19, 2026). Only/skip regexes are suggested.
- No feed exists for Westerner Park, Scotiabank Saddledome, Rogers Place, or the Jubilee Auditoriums (none of the four shows JSON-LD or .ics on the listing pages).
- downtownreddeer.com uses The Events Calendar (an ?ical=1 URL appeared in search results). It was not tested and is not a venue feed.
