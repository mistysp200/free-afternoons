# Free Afternoons: family sports games and indoor pools, all three regions
Researched 2026-12-13. Research only: nothing on the site or repo was changed. Every fact was read on the team's, league's, college's, city's or facility's own site; resellers, maps and news were not used as evidence. Game window: Dec 14, 2026 to Mar 31, 2027.

Data file (same folder): `sports-pools-2026-12-13.json`, shaped as `{regions:{maine|reddeer|nnj:{places,events,notes,skipped}}}`. Place records use the places.js fields plus `addr`, `team`/`teams` and `listed`; events use the events.js fields. "On site?" was checked against the repo at commit 5b515e3.

## Summary

| Region | Sports venues | Pools | Home games | Already on site |
|---|---|---|---|---|
| Maine | 14 (4 pro/minor, 10 college) | 12 | 215 | USM Ice Arena (as a skating listing) |
| Central Alberta | 14 (WHL, AHL, NLL, NHL, AJHL, university, summer stadiums) | 18 | 165 | Olds Sportsplex (as a skating listing) |
| North Jersey | 19 (pro, minor league, D-I to D-III college) | 13 | 230 | none |

Before this, none of the three sites listed a single spectator sports venue or game. Alberta already had 17 pools (all left out here); Maine had a handful; North Jersey had none.

## Best free or cheap family picks
- **Maine, free:** Bowdoin (every regular-season game except men's hockey vs. Colby on Jan 30), UNE in Biddeford (free from this season; Saturday basketball doubleheaders), Bates (all regular-season basketball). **Cheap:** USM in Gorham, adults $5 and kids under 12 free. **Promos:** Mariners Teddy Bear Toss Sun Dec 20 at 3 pm, Family Funday Dec 27, a 10 am school-day game Tue Mar 9; Celtics New Year's Eve 1 pm matinee.
- **Alberta:** Olds Grizzlys vs. Grande Prairie Dec 17 free with code FLINT26 (posted on the team's site); Camrose Kodiaks family pack $35; Drumheller Dragons kids $8; U of Calgary Dinos family pack $48, 6 and under free; Red Deer Rebels family pack $99 for four with hot dogs and pop, and a Family Day matinee Feb 15; Oilers Skills Competition Feb 1 from $15. Rebels have no home games Dec 20 to Jan 7 (Red Deer co-hosts the World Juniors).
- **North Jersey:** Ramapo basketball $5 adults, $2 kids; William Paterson $6/$4 (Jan 6 doubleheader is a Youth Day); Montclair State $10/$5; Drew under 10 free; Devils family games Jan 9 noon, Feb 20 Youth Hockey Day, Mar 5 Mascot Madness.
- **Pools:** Kennebec Valley YMCA, Augusta (warm family pool with beach entry, family day pass $20); Portland's Reiche Pool ($4 resident youth); Mill Woods in Edmonton (cheapest city wave pool, child $6.50); Okotoks free swim Wednesdays 7–8 pm (2027 rates); Drumheller $3 Thrifty Swims; Five Star Swim School Oakland, NJ, Sunday family swim $10 a head about 10 minutes from Kinnelon.

## Needs fixing before import
1. **No coordinates.** No official page gave lat/long, so every new place has `addr` instead of `ll`. Get `ll` from each address before add-places.
2. **No sports type on the site.** TYPES has no spectator-sports type. Simplest: `ty:"rec"`, `tp:["pe"]`, `f:"sched"`. Better (needs the owner's okay): a new type such as `game:"Games & sports"` in all three regions.
3. **Two venues already exist as skating listings:** attach games to "USM Ice Arena" and decide whether Olds Sportsplex games go on "Olds Sportsplex – Public Skating" or a new venue listing.
4. **Two NNJ records are teams, not venues:** "Felician University Golden Falcons basketball" and "New Jersey Titans junior hockey" need real venue names (and the Titans have no games, since their schedule pages didn't load).
5. **Missing cost text:** Portland Expo (Celtics), Fitzpatrick Stadium, Memorial Gym (UMaine basketball) and several NNJ D-I venues say prices are sold through the team; add `ct` before import, or leave "Tickets through the team" wording.
6. **Older price pages, re-check:** Drew (2022 post), Ramapo (undated page), Drumheller pools (2025 list), Okotoks (rates from Jan 1, 2027).
7. **Events attach to the exact place `n`.** Run `DRY=1 node tools/add-events.js` per region after the places are in.

## Maine

### Spectator sports venues (14)

| Venue | Town | Teams | Cost | Home games Dec 14–Mar 31 | On site? |
|---|---|---|---|---|---|
| Delta Dental Park at Hadlock Field | Portland | Portland Sea Dogs (Eastern League (Double-A, Boston Red Sox affiliate)) | Kids under 2 free without a ticket; Ballpark Pass for all 69 home games $99, family of four $199 | none in window | New |
| Cross Insurance Arena | Portland | Maine Mariners (ECHL) | Dynamic single-game pricing; kids 12 and under discounted; under 2 free on a parent's lap; $2 off for military, seniors and students at the box office | 25 (2026-12-19 to 2027-03-27) | New |
| Portland Expo | Portland | Maine Celtics (NBA G League) | not posted | 18 (2026-12-16 to 2027-03-24) | New |
| Fitzpatrick Stadium | Portland | Portland Hearts of Pine (USL League One) | not posted | none in window | New |
| Sidney J. Watson Arena | Brunswick | Bowdoin Polar Bears men's ice hockey (NESCAC (NCAA D-III)); Bowdoin Polar Bears women's ice hockey (NESCAC (NCAA D-III)) | Free for all regular-season games; men's hockey vs. Colby needs a ticket | 15 (2027-01-08 to 2027-02-20) | New |
| Morrell Gymnasium | Brunswick | Bowdoin Polar Bears men's basketball (NESCAC (NCAA D-III)); Bowdoin Polar Bears women's basketball (NESCAC (NCAA D-III)) | Free for all regular-season games | 13 (2026-12-14 to 2027-02-14) | New |
| Harold Alfond Sports Arena | Orono | Maine Black Bears men's ice hockey (Hockey East (NCAA D-I)); Maine Black Bears women's ice hockey (Hockey East (NCAA D-I)) | Women's hockey $15–$32, men's hockey $31–$95; $7 more per ticket when bought at the box office on game day | 18 (2026-12-19 to 2027-03-05) | New |
| Memorial Gym (The Pit) | Orono | Maine Black Bears men's basketball (America East (NCAA D-I)); Maine Black Bears women's basketball (America East (NCAA D-I)) | not posted | 17 (2026-12-21 to 2027-02-27) | New |
| USM Ice Arena | Gorham | USM Huskies men's ice hockey (Little East Conference (NCAA D-III)); USM Huskies women's ice hockey (Little East Conference (NCAA D-III)) | Adult $5, seniors $3, students with ID and kids under 12 free | 11 (2027-01-08 to 2027-02-20) | Yes, as "USM Ice Arena" |
| Hill Gymnasium | Gorham | USM Huskies men's basketball (Little East Conference (NCAA D-III)); USM Huskies women's basketball (Little East Conference (NCAA D-III)) | Adult $5, seniors $3, students with ID and kids under 12 free | 16 (2026-12-30 to 2027-02-13) | New |
| Harold Alfond Forum | Biddeford | UNE Nor'easters men's ice hockey (Conference of New England (NCAA D-III)); UNE Nor'easters women's ice hockey (Conference of New England (NCAA D-III)); UNE Nor'easters men's basketball (Conference of New England (NCAA D-III)); UNE Nor'easters women's basketball (Conference of New England (NCAA D-III)) | Free for regular-season games, general admission seating | 29 (2027-01-02 to 2027-02-20) | New |
| Underhill Arena | Lewiston | Bates Bobcats men's basketball (NESCAC (NCAA D-III)); Bates Bobcats women's basketball (NESCAC (NCAA D-III)) | Free for all regular-season home games | 13 (2026-12-30 to 2027-02-13) | New |
| Harold Alfond Athletics and Recreation Center | Waterville | Colby Mules men's ice hockey (NESCAC (NCAA D-III)); Colby Mules women's ice hockey (NESCAC (NCAA D-III)); Colby Mules men's basketball (NESCAC (NCAA D-III)); Colby Mules women's basketball (NESCAC (NCAA D-III)) | Home games open to all visitors | 25 (2027-01-05 to 2027-02-20) | New |
| William P. Newman Gymnasium | Bangor | Husson Eagles men's basketball (North Atlantic Conference (NCAA D-III)); Husson Eagles women's basketball (North Atlantic Conference (NCAA D-III)) | Tickets for men's and women's basketball; other regular-season events free | 15 (2027-01-15 to 2027-02-20) | New |

### Indoor pools (12)

| Pool | Town | Cost | Official page | On site? |
|---|---|---|---|---|
| Reiche Community Pool (Hap Frank Pool) | Portland | Youth (3–17) $4 Portland residents, $6 non-residents; adult $6 residents, $8 non-residents; cash at the door or buy online | portlandme.myrec.com/info/facilities/details.aspx?ActivityID=147875 | New |
| South Portland Community Center Pool | South Portland | Child $5 residents, $7 non-residents; adult $6 residents, $8 non-residents; drop-in, no registration | southportland.gov/567/Aquatics-Programs | New |
| Richards Community Pool | Cape Elizabeth | Ages 4–10 $5, 11 and up $6, seniors $5, under 4 free; non-residents add $1 | www.capecommunityservices.org/departments/richards-community-pool/ | New |
| Greater Portland Branch YMCA | Portland | Non-member day passes sold at the front desk, up to three visits a year; no day passes Mon–Fri 4–8pm | www.ymcaofsouthernmaine.org/poolschedules | New |
| Y Health Club & Spa (YMCA of Auburn-Lewiston) | Lewiston | Non-members buy a day pass or punch card at the Welcome Center; call 207-795-4095 for the current price | alymca.org/locations/hcs/ | New |
| Kennebec Valley YMCA | Augusta | Day pass: youth and teen $5, adult $10, young adult or senior $8, family $20 | kvymca.org/pools/ | New |
| Bangor Region YMCA | Bangor | Day pass: youth (0–17) $5, adult $20, family $25; photo ID required | bangory.org/open-swim/ | New |
| Down East Family YMCA, Wiggins Center | Ellsworth | Daily user fee: youth and teen (14–18) $5, adult $15, family $20 | www.defymca.org/programs/aquatics-programs/pool-facilities-rules/ | New |
| Down East Family YMCA, Lawrence Center | Blue Hill | Daily user fee: youth and teen (14–18) $5, adult $15, family $20 | www.defymca.org/programs/aquatics-programs/pool-facilities-rules/ | New |
| Waldo County YMCA | Belfast | Day guest pass: youth (0–18) $6, adult (26–59) $12, young adult or senior $10, family $25, single-parent family $18 | www.waldocountyymca.org/schedules/ | New |
| Boothbay Region YMCA | Boothbay Harbor | Daily guest pass: youth (12–18) $10, adult $15, family (2 adults and kids 11 and under) $35 | boothbayregionymca.org/schedules.html | New |
| Gentile Hall Pool, University of Maine at Presque Isle | Presque Isle | Community day pass $5, all ages | www.umpi.edu/gentile-hall/pool | New |

### Gaps and notes (Maine)

- maine-sports: Sea Dogs: 2027 single-game and kids ticket prices not posted on milb.com/portland (checked Ballpark Pass, Kids Club, Baby's First Game pages); Kids Club page still shows 2026 dates. Cheapest stated is the 2027 Ballpark Pass ($99 / $199 family of four). Address from the Sea Dogs contact page.
- maine-sports: Mariners: no dollar amounts posted (dynamic pricing); kids discount amount not given. Lap policy confirmed on mainemariners.com.
- maine-sports: Maine Celtics: ticket prices not posted on team pages. Times and promos come from the promos-2026-27 page; Mar 7 is listed there at 7 p.m. even though it is a Sunday. Opponents for Jan 22, Jan 24, Jan 29, Feb 27 and Mar 10, and opponent and time for Jan 2 and Mar 12, not on any team page I could read (home-schedule is an image; schedule PDF text was scrambled). Dec 31 opponent (Motor City) from the schedule-release article; Opponent names kept exactly as the team writes them (e.g. Capital City, Laketown, Delaware).
- maine-sports: Hearts of Pine: 2027 single-match prices and 2027 schedule not yet released (club says 'at a later date'); place m 4-10 based on the 2026 home schedule (Apr 11 to Oct 24). Club says Fitzpatrick stays home while the Cassidy Point stadium is built (target 2029). No kids pricing posted.
- maine-sports: Maine Nordiques: skipped. mainenordiques.com announces a move to Norway Savings Bank Arena in Auburn but posts no 2026-27 schedule or prices; NAHL's 2026-27 schedule announcement doesn't list the team and nahl.com team page returns 'team not found'.
- maine-sports: UMaine: only price ranges posted (men's hockey $31-$95, women's hockey $15-$32, plus $7 game-day box office fee stated for men's); no youth price posted. Basketball single-game prices not posted (only season tickets $115/$180). No street addresses on official pages; addr fields describe campus location. UMaine women's basketball schedule page ends Feb 27.
- maine-sports: USM admission ($5 adult, $3 senior, under 12 free) comes from the Husky Quick Facts page (2020 URL, may be dated - verify). Hill Gym coordinates are the Gorham campus GPS from USM's directions page (37 College Ave), not the gym itself. LEC tournament games TBA, not included.
- maine-sports: UNE: free admission for hosted regular-season games from 2026-27 (athletics.une.edu news, Aug 24 2026). Lobster Pot Jan 2-3 men's hockey is hosted at USM per UNE's schedule but not on USM's own schedule; not included. Conference/NCAA tournament games not included.
- maine-sports: Bates: basketball home games are listed at Underhill Arena (not Alumni Gym) on the 2026-27 schedules; Underhill street address not found on official pages, so addr is the college address. Men's schedule summary said 8 home games but listed 7; only the 7 listed are included. Bates hockey is not varsity; not included.
- maine-sports: Colby: spectator policy (updated 2022) says all visitors are welcome at home games but does not say admission is free, so no price fields. Venue name from Colby buildings page (ice arena and Crook Center courts inside the athletics center); schedules list only 'Waterville, ME'.
- maine-sports: Husson: basketball requires a ticket per the gameday policies page, but no price is posted. Husson has no varsity hockey.
- maine-sports: Bowdoin: no street addresses on official pages; addr describes the Route 123 approach from Bowdoin's directions page. No coordinates on official pages for most venues, so ll omitted except Hill Gym.
- maine-sports: Season month ranges (m) outside the Dec-Mar window are approximate from the schedules read (e.g. Oct/Nov starts); verify if the import relies on them.
- maine-sports: Web search budget ran out before I could check Saint Joseph's College, UMaine Farmington and Thomas College admission policies, and Maine Roller Derby or other spectator events.
- maine-pools: No coordinates added: no official page gave lat/lng, so every place has addr only and needs geocoding.
- maine-pools: Reiche Community Pool: current open swim days/times not readable from the city's schedule PDFs (scrambled text); portlandmaine.gov aquatics page would not load. Prices from the myrec drop-in pass page (youth ages 3–17). Swim cap and no-flotation rules come from the 2024–25 program guide.
- maine-pools: South Portland: open swim times change monthly and are posted on southportlandme.myrec.com; not captured. Center and pool closed weekends Memorial Day–Labor Day.
- maine-pools: Cape Elizabeth Richards Pool: open swim times are the December 2026 calendar only; street address not on the official page (only 'housed at Cape Elizabeth High School').
- maine-pools: Greater Portland YMCA: day pass price not posted on any YMCA of Southern Maine page; Family Swim listed 10:00am–1:45pm on the Dec 14–20 schedule but the day could not be read. Guests limited to three visits in 12 months.
- maine-pools: Y Health Club & Spa Lewiston: day pass price not posted ('call ahead'); detailed pool schedule is an image.
- maine-pools: Kennebec Valley YMCA: family/open swim times on schedules.kvymca.org, not read.
- maine-pools: Bangor Region YMCA: Family Swim times in the winter PDF could not be matched to days (12:30–3:30pm, 5:30–8:30pm and 7–8:30pm blocks appear). Family Sunday Funday (free inflatable obstacle course, 1–3:30pm) is billed as a member appreciation party; non-member access not stated, so not listed as an event.
- maine-pools: Down East Family YMCA: rates page lists 'Daily User Fee' but does not say outright it is the non-member price; youth rate is for ages 14–18 and no under-14 price is posted. Family swim times are in Google Sheets, not read.
- maine-pools: Waldo County YMCA: guest passes give 'facility access'; pool not named explicitly for guests. Open swim slots could not be matched to days. Building hours not read (membership page failed to load).
- maine-pools: Boothbay Region YMCA: pool schedule PDF has no readable text; pool features and building hours not posted on pages read.
- maine-pools: Gentile Hall: day pass $5 all ages per membership page; no family rate. A city of Presque Isle partnership exists but its terms were not on official pages read.
- maine-pools: Web search budget ran out before checking Scarborough, Westbrook, Windham, Gorham, Yarmouth, Old Orchard Beach, Skowhegan, Colby, Bates, UNE, UMaine Wallace Pool and Sanford YMCA's pool schedule PDF.

### Skipped

- maine-sports: Maine Nordiques (NAHL): no 2026-27 schedule or prices on official sites; not on NAHL 2026-27 team list
- maine-sports: Saint Joseph's College (Standish): no admission policy found on official site; not researched further
- maine-sports: UMaine Farmington: no admission policy found on official site; not researched further
- maine-sports: Thomas College (Waterville): no admission policy found on official site; not researched further
- maine-sports: Maine Roller Derby / other: not checked (search budget used up)
- maine-pools: Riverton Community Center pool (Portland): myrec facility page says the pool is currently closed to the public.
- maine-pools: Casco Bay YMCA (Freeport) and Northern York County YMCA (Biddeford): day passes exist but are not sold on weekends, school vacations or weekdays 4–8pm, prices not posted, and open swim is small-pool only; left out as weak for family trips.
- maine-pools: Bowdoin College Greason Pool: indoor facilities limited to students, staff and specific groups; no community or day-pass swim.
- maine-pools: Mount Desert Island YMCA (Bar Harbor): sells day and family visitor passes but prices are only in an image; pool details and times not posted in text. Wibit obstacle course events found were from 2024–2025, none confirmed for 2027.
- maine-pools: Sanford-Springvale YMCA: day pass price and pool details not posted (only membership rates).
- maine-pools: Brewer Municipal Pool: page does not say indoor or outdoor; weekday-afternoon-only general swim looks seasonal.
- maine-pools: Bucksport Tim Emery Municipal Pool: no fees or indoor status on official pages read.
- maine-pools: Millinocket pool: outdoor.
- maine-pools: Caribou Parks & Recreation: no indoor pool details found on official pages.
- maine-pools: UMF Fitness & Recreation Center (Farmington): pool exists but no public pricing or open swim times posted.
- maine-pools: Indoor hotel water parks with day passes in Maine: none found on any hotel's own site; only an aggregator (ResortPass) came up, which can't be used as a source.

## Central Alberta (/reddeer)

### Spectator sports venues (14)

| Venue | Town | Teams | Cost | Home games Dec 14–Mar 31 | On site? |
|---|---|---|---|---|---|
| Marchant Crane Centrium at Westerner Park | Red Deer | Red Deer Rebels (WHL) | Family pack (2 adults, 2 youth, 4 hot dogs, 4 pops) $99; youth is 3–17; 2 and under free on a lap; 5-game pack youth $84, adult $124 | 18 (2026-12-15 to 2027-03-27) | New |
| Gary W. Harris Canada Games Centre | Red Deer | Red Deer Polytechnic Kings and Queens (ACAC) | Tickets sold online through RDP Athletics | none in window | New |
| Olds Sportsplex | Olds | Olds Grizzlys (AJHL) | Dec 17 game free with code FLINT26 from Flint Energy | 12 (2026-12-17 to 2027-03-07) | Yes, as "Olds Sportsplex – Public Skating" |
| Encana Arena | Camrose | Camrose Kodiaks (AJHL) | Online: student (7–17) $6, adult $15, senior $13; at the gate student $8, adult $17; family pack (2 adults, up to 4 students) $35 | 13 (2027-01-02 to 2027-03-03) | New |
| Drumheller Memorial Arena | Drumheller | Drumheller Dragons (AJHL) | Child $8, senior or student $13, adult $18 | 12 (2026-12-19 to 2027-02-26) | New |
| Max Bell Centre Ken Bracko Arena | Calgary | Calgary Canucks (AJHL) | Minor hockey players get in free when their team buys 4 adult tickets ($80) | 13 (2026-12-19 to 2027-02-27) | New |
| GFL Twin Arena | Devon | Devon Xtreme (AJHL) | Single-game tickets sold online through the Xtreme box office | 14 (2026-12-15 to 2027-03-06) | New |
| Scotiabank Saddledome | Calgary | Calgary Flames (NHL); Calgary Hitmen (WHL); Calgary Wranglers (AHL); Calgary Roughnecks (NLL) | Wranglers child $21, adult $36 (Sunday Funday child $17.50); under 2 free on a lap; Flames, Hitmen and Roughnecks prices on Ticketmaster | 47 (2026-12-18 to 2027-03-28) | New |
| Father David Bauer Arena | Calgary | Calgary Dinos (U Sports Canada West) | Youth (7–17) $9, adult $18, 6 and under free; family pack (2 adults, up to 4 youth) $48 | 11 (2027-01-08 to 2027-02-20) | New |
| Jack Simpson Gym | Calgary | Calgary Dinos (U Sports Canada West) | Youth (7–17) $9, adult $18, 6 and under free; family pack (2 adults, up to 4 youth) $48 | 6 (2027-01-08 to 2027-02-13) | New |
| ATCO Field at Spruce Meadows | Calgary | Cavalry FC (Canadian Premier League) | Tickets through Cavalry FC | none in window | New |
| McMahon Stadium | Calgary | Calgary Stampeders (CFL) | Tickets through the Stampeders | none in window | New |
| Rogers Place | Edmonton | Edmonton Oilers (NHL); Edmonton Oil Kings (WHL) | Oil Kings seats from $20; Oilers Skills Competition $15 upper bowl, $20 lower bowl | 19 (2026-12-18 to 2027-03-28) | New |
| Commonwealth Stadium | Edmonton | Edmonton Elks (CFL) | Tickets through the Elks | none in window | New |

### Indoor pools (18)

| Pool | Town | Cost | Official page | On site? |
|---|---|---|---|---|
| World Waterpark | Edmonton | Family of 4 pass $199 (good at World Waterpark or Galaxyland, Nov 12, 2026 to Jun 25, 2027); kids 2 and under free | www.wem.ca/worldwaterpark | New |
| Terwillegar Community Recreation Centre | Edmonton | Child (2–12) $8.50, youth $10.50, adult $13.25, household (up to 7) $36.50 | www.edmonton.ca/terwillegarrec | New |
| Mill Woods Recreation Centre | Edmonton | Child (2–12) $6.50, youth $8.25, adult $9.75, household (up to 7) $26.50 | www.edmonton.ca/activities_parks_recreation/mill-woods | New |
| Clareview Community Recreation Centre | Edmonton | Child (2–12) $8.50, youth $10.50, adult $13.25, household (up to 7) $36.50 | www.edmonton.ca/activities_parks_recreation/clareview | New |
| The Meadows Community Recreation Centre | Edmonton | Child (2–12) $8.50, youth $10.50, adult $13.25, household (up to 7) $36.50 | www.edmonton.ca/meadowsrec | New |
| Commonwealth Community Recreation Centre | Edmonton | Child (2–12) $8.50, youth $10.50, adult $13.25, household (up to 7) $36.50 | www.edmonton.ca/commonwealthrec | New |
| Servus Place (Bright Dental Aquatic Centre) | St. Albert | Child (2–12) $6.75, youth $8.75, adult $11.50, family $28.50, under 2 free | stalbert.ca/rec/facilities/servus/amenities/aquatics/ | New |
| TransAlta Tri Leisure Centre | Spruce Grove | Day admission sold at the front desk; passes free for anyone over 80 | www.trileisure.com/aquatics/ | New |
| Beaumont Sport and Recreation Centre | Beaumont | Child (3–12) $5.46, youth $7.44, adult $11.19, family $25.81, 2 and under free | www.beaumont.ab.ca/bsrc | New |
| Leduc Recreation Centre (Woodbend Dental Aquatic Centre) | Leduc | Child (3–7) $4.75, youth (8–17) $7, adult $10.25, family $23.25, 2 and under free | www.leduc.ca/node/442 | New |
| Harbour Pool | Fort Saskatchewan | Child (2–12) $5, youth $6.50, adult $8.50, family $23.50, under 2 free | www.fortsask.ca/recreation-parks/harbour-pool/ | New |
| Southland Leisure Centre | Calgary | Child (6–12) $6.85, youth $7.90, adult $15.30, family $31.10, parent and preschooler $9, under 6 free | www.calgary.ca/rec-locations/pools/southland-hours.html | New |
| Shane Homes YMCA at Rocky Ridge | Calgary | Child (2–9) $7.25, child (10–11) $10.30, youth $12.50, adult $20.25, family $44, under 2 free | www.ymcacalgary.org/node/42 | New |
| Brookfield Residential YMCA at Seton | Calgary | Child (2–9) $7.25, child (10–11) $10.30, youth $12.50, adult $20.25, family $44, under 2 free | www.ymcacalgary.org/node/35 | New |
| SLS Centre (Jayman Built Aquatic Centre) | Cochrane | Child (2–12) $8, youth (13–22) $11.50, adult $18, family $34.50, plus GST | www.slscentre.com/facilities/jayman-built-aquatic-centre | New |
| Okotoks Recreation Centre | Okotoks | Preschool (3–5) $2.75, child (6–11) $4, youth $7.25, adult $9.25 (rates from Jan 1, 2027) | www.okotoks.ca/fees-admissionpasses | New |
| Stettler Aquatic Centre (Stettler Recreation Centre) | Stettler | Child (3–8) $3.75, student (9–17) $5, adult $6, family $17, 2 and under free | www.stettler.net | New |
| Drumheller Aquaplex | Drumheller | Preschool (3–5) $2, youth (6–17) $6, adult $9.50, family $22, Thrifty Swim $3 each, 2 and under free | www.drumheller.ca | New |

### Gaps and notes (Central Alberta (/reddeer))

- alberta-sports: All game times for the Rebels, Hitmen, Oil Kings and AJHL teams come from the official league calendar feeds (cluster.leaguestat.com, linked from the team schedule pages). The feeds mark times as UTC but are actually 6 hours ahead of local time all season; I converted with UTC-6 and cross-checked against the Rebels site (Dec 15 7 pm, Dec 19 1 pm), the Hitmen site and the Oil Kings promo schedule, which all match.
- alberta-sports: Red Deer Rebels: single-game prices are not posted on the team site (Tickets Alberta event list would not load). Posted: East Side Mario's family pack $99 (2 adults, 2 youth, 4 hot dogs, 4 pops), 5-game pack $124 adult/$104 senior/$84 youth, groups of 20+ $26 adult/$18 youth, youth = 3–17, 2 and under free without a seat. kc/ac left out.
- alberta-sports: Rebels promo schedule lists Fri Mar 5 vs. Calgary (Cinco de Marcho/Beer Night) but the league feed has Vancouver on Mar 5 and Calgary on Fri Mar 12. I used the feed's opponents and left that promo out.
- alberta-sports: Rebels arena is now Marchant Crane Centrium (renamed June 2025; the DQ birthday page still says Peavey Mart Centrium). 18 home games fall in the window; no home games Dec 20–Jan 7 because Red Deer co-hosts the 2027 World Junior Championship (Rebels site confirms Red Deer hosts Pool B, 14 games, but I could not read official dates or prices; worth adding as a big event if the coordinator can confirm).
- alberta-sports: Red Deer Polytechnic: could not reach rdpolytechathletics.ca or ACAC schedule pages (site errors); no admission prices or 2026-27 home dates found. Place only.
- alberta-sports: AJHL 2026-27 has 12 teams (ajhl.ca): Bonnyville, Calgary Canucks, Camrose, Canmore, Devon, Drayton Valley, Drumheller, Fort McMurray, Grande Prairie, Lloydminster, Olds, Whitecourt. Blackfalds and Sylvan Lake are not in the AJHL. Okotoks, Brooks, Sherwood Park and Spruce Grove (BCHL) and Junior B teams were not researched (web search budget ran out).
- alberta-sports: Olds Grizzlys, Calgary Canucks and Devon Xtreme ticket sites would not load, so single-game prices are missing. Olds Sportsplex, Encana Arena, Drumheller Memorial Arena, Ken Bracko Arena and GFL Twin Arena addresses not found on official pages; no addr or ll given.
- alberta-sports: Camrose: team ticket page says home games are at Encana Arena; league feed calls the venue Camrose Recreation Centre. One Dec 19 home game vs. Bonnyville is at Max McLean Arena, so I left it out.
- alberta-sports: Calgary Hitmen, Flames, Roughnecks single-game prices are only on Ticketmaster; not read. Hitmen Feb 28 time is TBD on the team site. Roughnecks' venue per game isn't stated; the home page refers to the 'Dome, so I placed them at the Saddledome.
- alberta-sports: Oilers: cheapest posted price is the Feb 1 Skills Competition ($15 upper bowl, $20 lower). Regular-game prices not posted; no Oilers or Flames regular games added. Oilers Skills Competition year is inferred from the Monday Feb 1 date on a page read Dec 2026.
- alberta-sports: Dinos: page doesn't give arena street addresses; used the university's listed address. Women's basketball schedule not read.
- alberta-sports: ATCO Field, McMahon Stadium, Commonwealth Stadium: no official street address or season months read; m and addr left out, flagged verify.
- alberta-pools: No coordinates (ll) given for any entry: no official page gave them; street addresses from official pages are in addr where posted.
- alberta-pools: World Waterpark: individual ticket prices did not load on the official ticket store (date/time selection required); only the $199 Family of 4 pass showed. The WEM FAQ says children 2 and under are free. Hours shown on stored copies of WEM pages (11–4 and 11–6) disagreed, so hours left as 'see calendar'.
- alberta-pools: Edmonton city centres: per-facility pages (Terwillegar, Clareview, Meadows, Commonwealth, Mill Woods) give single-visit prices; stored page dates unknown. An older city admission page showed slightly lower figures (Value adult $9.25, Benefits Plus adult $12.75), so the facility-page prices may be the newer 2026 rates. Under-2 pricing not stated on the facility pages. Public swim times are only on MoveLearnPlay (not read); hs/h are building or aquatic hours.
- alberta-pools: Southland: the hours page lists the wave pool as Closed in its status table; waves, slides, splash zones, hot tubs and kiddie pools were being returned to regular operation after water restrictions ended Dec 10, 2026. The hours table had no Friday row. Flagged verify.
- alberta-pools: TransAlta Tri Leisure Centre: no daily admission prices on any TLC page read (admissions, drop-in, passes, FAQ); pool schedule is a graphic. No wave pool is mentioned on official pages. A 'pool extended shutdown' page exists but failed to load, so a current closure is possible. Flagged verify.
- alberta-pools: SLS Centre Cochrane: prices listed plus GST; orange slide closed for repair until Dec 16; no free age posted (child rate starts at 2).
- alberta-pools: YMCA Calgary: also Young Adult (18–25) $15.10 drop-in and non-peak rates; family $44 is the Seton/Rocky Ridge rate. ac uses the Adult (26+) rate.
- alberta-pools: Okotoks: prices shown are effective Jan 1, 2027 (current 2026 rates not seen); pool features beyond '2 indoor pools, hot tub and sauna' not stated; no family daily rate.
- alberta-pools: Stettler: 2026 rates from the town's rate page; leisure pool and slide from the town rental-rate policy (Dec 2024). No official street address or swim times found.
- alberta-pools: Drumheller Aquaplex: only the 2025 price list and 2025 schedules were found on drumheller.ca; aquaplex.ca blocked fetching. 2026 prices and address not confirmed.
- alberta-pools: Leduc: no official street address found on the pages read (only the Civic Centre's). Climbing wall currently unavailable.
- alberta-pools: Beaumont: aquatic centre closes for annual maintenance in September (Sep 10–Oct 1 in 2026). Prices page had no effective date.
- alberta-pools: Search budget ran out before Repsol Sport Centre, Vivo, Westside Recreation Centre, Cardel Rec South, Kinsmen Sports Centre, Jasper Place, Carstairs, Bentley, Eckville, Stony Plain and Chestermere could be researched.

### Skipped

- alberta-sports: Mount Royal Cougars: prices found (youth 7–17 $6, adult $16, 6 and under free) and home dates, but official pages never name the hockey or basketball venue.
- alberta-sports: University of Alberta Golden Bears/Pandas, MacEwan Griffins, Concordia Thunder, Augustana Vikings, Olds College Broncos: official athletics sites failed to load or couldn't be found without search.
- alberta-sports: Burman University (Lacombe): teams are the Bobcats; site gives no venue, prices or winter schedule.
- alberta-sports: Canmore Eagles: about 210 km by road and no prices on the team site.
- alberta-sports: Drayton Valley Thunder: no prices on official pages; edge of the radius.
- alberta-sports: Calgary Surge, Edmonton Stingers, Edmonton Riverhawks: official sites didn't load.
- alberta-sports: 2027 World Junior Championship (Red Deer and Edmonton): official dates and prices not read.
- alberta-pools: Abbey Centre (Blackfalds): its aquatic centre is outdoor and seasonal; official amenities page lists only an outdoor pool and waterslides.
- alberta-pools: Village Square Leisure Centre (Calgary): closed for upgrades from Aug 31, 2026 until the end of 2027.
- alberta-pools: Genesis Place (Airdrie): no official page with prices, address or hours could be read; only a news article had prices.
- alberta-pools: Hardisty (Edmonton): official page lists public swim but no slides or leisure features and no prices.
- alberta-pools: Jasper Place (Edmonton): official page showed only construction notices.

## North Jersey (/nnj)

### Spectator sports venues (19)

| Venue | Town | Teams | Cost | Home games Dec 14–Mar 31 | On site? |
|---|---|---|---|---|---|
| Panzer Athletic Center, Montclair State | Montclair | Montclair State Red Hawks (NCAA Division III, NJAC) | Basketball: adult $10, under 12 and seniors $5, Montclair State students free with ID | 15 (2026-12-16 to 2027-02-17) | New |
| William Paterson Sports and Recreation Center | Wayne | William Paterson Pioneers (NCAA Division III, NJAC) | Basketball: adult $6, under 12 and seniors 65+ $4; swimming, volleyball and other regular-season sports free | 14 (2026-12-16 to 2027-02-17) | New |
| Bradley Center, Ramapo College | Mahwah | Ramapo College Roadrunners (NCAA Division III, NJAC) | Adult $5; seniors and children 12 and under $2 | 12 (2027-01-09 to 2027-02-13) | New |
| Baldwin Gym, Drew University | Madison | Drew University Rangers (NCAA Division III, Landmark Conference) | Adult $5, senior $4, children under 10 free | 16 (2026-12-20 to 2027-02-20) | New |
| George R. Newman Center, Caldwell University | Caldwell | Caldwell University Cougars (NCAA Division II, CACC) | Tickets through HomeTown Ticketing at caldwellathletics.com/tickets | 18 (2026-12-15 to 2027-02-27) | New |
| Felician University Golden Falcons basketball | Rutherford | Felician University Golden Falcons (NCAA Division II, CACC) | Admission set by Felician Athletics | 19 (2026-12-16 to 2027-02-27) | New |
| Bogota Savings Bank Center, FDU | Hackensack | FDU Knights (NCAA Division I, NEC) | Single-game tickets through FDU Athletics; birthday packages from $100 for 20 tickets | 19 (2026-12-19 to 2027-02-27) | New |
| Wellness and Events Center, NJIT | Newark | NJIT Highlanders (NCAA Division I, America East) | Tickets through NJIT Ticket Central | 17 (2026-12-29 to 2027-02-27) | New |
| Walsh Gymnasium, Seton Hall | South Orange | Seton Hall Pirates women's basketball (NCAA Division I, Big East) | Women's basketball single-game tickets from $15 | 10 (2026-12-15 to 2027-02-27) | New |
| Prudential Center | Newark | New Jersey Devils (NHL); Seton Hall Pirates men's basketball (NCAA Division I, Big East) | Devils and Seton Hall single-game tickets sold through Ticketmaster from the teams' sites | 13 (2026-12-23 to 2027-03-05) | New |
| Run Baby Run Arena, Yanitelli Center | Jersey City | Saint Peter's Peacocks (NCAA Division I, MAAC) | Tickets through Saint Peter's Ticket Central | 21 (2026-12-18 to 2027-02-27) | New |
| Jersey Mike's Arena, Rutgers | Piscataway | Rutgers Scarlet Knights women's basketball (NCAA Division I, Big Ten); Rutgers Scarlet Knights wrestling (NCAA Division I, Big Ten); Rutgers Scarlet Knights gymnastics (NCAA Division I, Big Ten) | Women's basketball from $10 for some games, most from $15; wrestling and gymnastics tickets on the Rutgers ticket site | 21 (2026-12-20 to 2027-03-05) | New |
| Westchester County Center | White Plains, NY | Westchester Knicks (NBA G League) | Single-game tickets through Ticketmaster from the Westchester Knicks site | 17 (2026-12-27 to 2027-03-27) | New |
| PPL Center | Allentown, PA | Lehigh Valley Phantoms (AHL) | Ticket prices through the Phantoms ticket office | 18 (2026-12-27 to 2027-03-24) | New |
| New Jersey Titans junior hockey | Middletown | New Jersey Titans (NAHL) | Single-game tickets through the Titans site | none in window | New |
| Sports Illustrated Stadium | Harrison | New York Red Bulls (MLS); NJ/NY Gotham FC (NWSL) | Gotham FC single-match tickets from $24 (2026 season); Red Bulls single-match tickets through the club | none in window | New |
| TD Bank Ballpark | Bridgewater | Somerset Patriots (Double-A Eastern League) | Upper Box $14.50, Field Box $16, Premium Field Box $18.50; Sluggers Kids Club $30 for the season | none in window | New |
| Clover Stadium | Pomona, NY | New York Boulders (Frontier League) | Single-game tickets $12 to $16, premium $18; kids 12 and under $5 on Sunday Fundays; Kids Club members free | none in window | New |
| Heritage Financial Park | Wappingers Falls, NY | Hudson Valley Renegades (High-A South Atlantic League) | Single-game tickets through the Renegades site; parking $10, or $7 prepaid | none in window | New |

### Indoor pools (13)

| Pool | Town | Cost | Official page | On site? |
|---|---|---|---|---|
| DreamWorks Water Park at American Dream | East Rutherford | Timed-session tickets sold online, which saves $10 over buying at the counter | www.americandream.com/venue/dreamworks-water-park | New |
| Great Wolf Lodge Poconos Indoor Water Park | Scotrun, PA | Day passes from $35; half-day pass runs 4 pm to close; ages 2 and under free | www.greatwolf.com/poconos/daypass | New |
| Kalahari Indoor Waterpark | Pocono Manor, PA | Day pass prices vary by date (see the online calendar); half-day passes start at 4 pm; ages 2 and under free | www.kalahariresorts.com/pennsylvania/parks-and-passes/day-passes/waterpark-day-passes/ | New |
| Aquatopia Indoor Waterpark at Camelback | Tannersville, PA | Day and twilight (3 pm to close) tickets sold online; ages 2 and under free | www.camelbackresort.com/waterparks/aquatopia-tickets | New |
| Kartrite Indoor Waterpark | Monticello, NY | Family 4-pack $299 full day; ages 2 and under free with a paid Splash Pass; $10 parking fee per ticket | www.thekartrite.com/tickets-passes/splash-pass/ | New |
| Five Star Swim School Oakland | Oakland | Adults and children 4+ $10; 3 and under free; 10-visit punch card $94 | fivestarswimschool.com/swim_school/our-locations/oakland-nj.html | New |
| Five Star Swim School East Hanover | East Hanover | Adults and children $20; 3 and under free; 10-visit punch card $188 | fivestarswimschool.com/swim_school/our-locations/east-hanover-nj.html | New |
| Goldfish Swim School Wayne | Wayne | $10 per swimmer, $30 max per family | goldfishswimschool.com/wayne | New |
| Goldfish Swim School Wyckoff | Wyckoff | $10 per swimmer | goldfishswimschool.com/wyckoff/programs/family-swim/ | New |
| Goldfish Swim School Livingston | Livingston | $10 per person, $30 max for up to 5 people | goldfishswimschool.com/livingston/ | New |
| Goldfish Swim School Springfield | Springfield | $10 per person, $30 max for up to 5 people | goldfishswimschool.com/springfield/ | New |
| Goldfish Swim School Closter | Closter | $10 per swimmer | goldfishswimschool.com/closter/ | New |
| The Connection Recreational Swim | Summit | Non-members $20 per person (waiver and non-member account required) | www.theconnectionnj.org/recreational-swim/ | New |

### Gaps and notes (North Jersey (/nnj))

- nnj-sports: Montclair State address given is the university's main address (1 Normal Ave) from the athletics footer; the tickets page does not give a separate Panzer address.
- nnj-sports: William Paterson, Ramapo, Drew, Caldwell, Felician, FDU, NJIT, Walsh Gym, Saint Peter's, Rutgers, Westchester County Center, PPL Center and Sports Illustrated Stadium: no street address on the official pages read, so ll and addr are left out. Web search budget ran out before I could find each venue's directions page.
- nnj-sports: Drew admission ($5 adult, $4 senior, under 10 free) comes from a Feb 2022 Drew athletics announcement; no newer price page found. Flagged verify.
- nnj-sports: Caldwell, Felician, FDU, NJIT, Saint Peter's, Westchester Knicks, Phantoms, Devils, Red Bulls, NJ Titans: single-game prices not posted in readable text on official pages (FDU and Saint Peter's show prices only in images or Ticketmaster).
- nnj-sports: Seton Hall women's $15 starting price is from the 2025-26 single-game announcement; 2026-27 price page not found.
- nnj-sports: Seton Hall women vs. Providence Feb 11: schedule lists Walsh Gymnasium but also Alumni Hall, Providence, so left out. Jan 18 vs. UConn at Prudential Center (Coretta Scott King Classic) looks neutral-site, left out.
- nnj-sports: Devils Youth Hockey Day Feb 20 vs. Buffalo: theme-night release says 3:00 PM, single-game ticket page says 1:30 PM, so start time omitted. Devils cheapest seat and kid pricing are not posted on nhl.com/devils; tickets go to Ticketmaster.
- nnj-sports: Rutgers wrestling and gymnastics prices: evenue ticket page did not load; gymnastics Jan 24 and Feb 19 times TBA. Rutgers men's basketball not checked.
- nnj-sports: NJ Titans (NAHL): schedule and ticket pages did not load any games or prices; rink name not stated (address 214 Harmony Road, Middletown). About 70 minutes from Kinnelon.
- nnj-sports: Red Bulls 2027: MLS Sprint Season starts in February 2027 but no home dates are posted yet. Gotham FC 2027 schedule not found; $24 single-match price is from the 2026 season.
- nnj-sports: Boulders and Renegades 2027 schedules not posted; season months (m) are typical summer ranges, flagged verify. Renegades ticket prices not shown in readable text. Patriots 2027 home season runs Apr 2 to Sep 12 per the team.
- nnj-sports: Westchester Knicks: two Winter Showcase games are TBD and not included; School Day games (11 a.m.) are aimed at school groups.
- nnj-sports: Phantoms list shows 18 home dates in the window as published in July; check the team site for changes.
- nnj-sports: Web search budget was exhausted near the end of research; remaining gaps above could be filled in a follow-up.
- nnj-pools: DreamWorks Water Park: American Dream's ticket, FAQ and venue pages load prices and hours by script, so no price, hours or street address could be read from an official page; only the help-centre articles (height zones, food rule, buying tickets) were readable. ct/hs written without numbers; add prices after checking americandream.com/venue/dreamworks-water-park/ticket-info in a browser.
- nnj-pools: No ll coordinates given for any entry: none of the official pages listed coordinates, so addr is given instead (DreamWorks has neither).
- nnj-pools: Great Wolf Lodge Poconos: day pass advertised only as 'from $35'; per-age prices and water park hours were blank on the official pages. The $25 parking fee is from the general FAQ and may be aimed at overnight guests.
- nnj-pools: Kalahari Poconos: per-date day pass prices not shown on the official page (booking calendar only). Tiko's Watering Hole closed for renovation until late December; Anaconda, VR Waterslide and the swim-up bar closed for maintenance. About 80+ minutes from Kinnelon, at the edge of the range.
- nnj-pools: Camelback Aquatopia: ticket prices not shown in the readable page text; hours 'daily 10 AM–8 PM' but 'vary by date and occupancy'.
- nnj-pools: Kartrite: Splash Pass page lists only the Family 4-Pack price ($299) and a 'Highlights' line saying '3 PM–7 PM access only', which conflicts with the full-day wording; single-pass price not shown.
- nnj-pools: Five Star East Hanover: open swim moves from Sat 2–3 pm to Sat 1:30–2:30 pm on Jan 2, 2027; h uses the 2027 time.
- nnj-pools: Goldfish Wyckoff and Closter: $10 per swimmer from the pricing pages; a family cap is not stated there (Wayne, Livingston and Springfield state $30 max).
- nnj-pools: The Connection (Summit): recreational swim times are on a linked schedule page I did not read; price effective 9/9/23 per the page.
- nnj-pools: Search budget ran out before checking: Wayne YMCA, YMCA of Greater Bergen/Hackensack, Paramus, Glen Rock, Greater Somerset, Lakeland Hills YMCA (Mountain Lakes), JCC MetroWest (West Orange), YM-YWHA/JCC of Northern NJ, William Paterson, Ramapo College, Drew, Rockland County NY pools, Bergen/Passaic/Morris county facilities. Mommy Poppins was used only as a lead list.

### Skipped

- nnj-sports: New Jersey Jackals (Hinchliffe Stadium): jackals.com returned an error and no other official page was readable; left out.
- nnj-sports: Rutgers men's basketball: not checked in time; Big Ten men's prices are rarely family-priced.
- nnj-sports: Princeton and other more distant hockey programs: beyond about an hour and not researched.
- nnj-sports: NFL/NBA/MLB in NYC: no family-priced official offer researched, per brief.
- nnj-pools: YMCA of Montclair: rates page says the Y does not offer daily guest passes.
- nnj-pools: Madison Area YMCA: sells $20 adult / $15 youth guest passes, but Family Swim is exclusive to family members.
- nnj-pools: Summit Area YMCA (Summit and Berkeley Heights indoor pools): Family Swim is for registered members and paid participants only; pool guests must be with a member.
- nnj-pools: West Morris Area YMCA (Randolph): $20 adult / $15 youth guest pass exists, but Family Swim community guests must be accompanied by an active member.
- nnj-pools: Ridgewood YMCA: $10 guest pass limited to 3 visits a year; page does not say it covers Family Swim and gives no family swim times.
- nnj-pools: Montclair State University Student Recreation Center: open swim and family swim limited to university affiliates and their guests.
- nnj-pools: Kaplen JCC on the Palisades (Tenafly): aquatics page lists member lap swim and no non-member day pass.
- nnj-pools: Crystal Springs Resort Biosphere (Hamburg): resort says vacation day passes are no longer available.
- nnj-pools: Stevens DeBaun Aquatics Center (Hoboken): only 2017-18 drop-in prices posted ($25 family swim), too stale to list.
- nnj-pools: Pershing Field Pool (Jersey City): free for Jersey City residents with family swim times posted, but no non-resident fee stated for this pool.

## Hand-off prompt for a Claude Code session on the owner's PC (Opus)

Paste this, with the JSON file contents, into the session (the PC can't read the cloud folder):

> Read CLAUDE.md first. Task: add family spectator sports venues, their home games (Dec 14, 2026 to Mar 31, 2027) and indoor pools to all three regions of Free Afternoons, from the researched data I'm pasting (sports-pools-2026-12-13.json; regions maine = root, reddeer = /reddeer, nnj = /nnj). Every fact came from official sources and is dated checked 2026-12-13.
> 1. Places: skip any with listed:true (USM Ice Arena, Olds Sportsplex) and attach their games to the existing listing. Rename the two NNJ team-named records to their venue names from the official sites. For each new place, look up ll from its addr, drop the helper fields (addr, team, teams, listed, listedAs), and use ty "rec", tp ["pe"], f "sched" for sports venues unless the owner has okayed a new "Games & sports" type (then add it to TYPES in all three regions). Pools stay ty "swim". Add with node tools/add-places.js (it rejects "!" and research-note words).
> 2. Events: node tools/add-events.js per region, DRY=1 first. Drop any game whose date has passed.
> 3. Copy: keep descriptions warm and a little lively, never drab, never cozy, corny or AI-sounding; exclamation marks are fine in prose where they fit, but the import tools reject them in data fields.
> 4. Run node tools/build-drive.js and node tools/check.js. Publish only on All clear and the owner's yes.
> 5. End with hand-off notes: what was added per region, anything skipped, and next steps (Sea Dogs and Hearts of Pine 2027 game times when posted; Red Bulls and Gotham 2027 dates; Maine pools in Scarborough, Westbrook, Windham, Gorham, Yarmouth; Calgary's Repsol, Vivo, Westside and Cardel pools; Wayne, Hackensack and Paramus YMCAs and the JCCs in NJ).
