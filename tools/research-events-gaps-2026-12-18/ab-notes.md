# Central Alberta (Red Deer area) events research, Dec 18, 2026

Scope: within about 60-75 minutes of Red Deer, Dec 19, 2026 to Jan 31, 2027. Canadian spelling. All facts from organizers' own pages or data feeds; Tourism Red Deer and news pages were used only as leads.

## Output counts
- ab-ready.json: 47 events (host in places list)
- ab-needplace.json: 6 events (hosts in ab-newplaces.json)
- ab-newplaces.json: 4 places (1 with a copied pin, 3 need pins: Nominatim blocked this fetcher via robots.txt)
- ab-feeds.json: 14 entries

Weekday-afternoon (12:00-17:00) additions: Lacombe Home School Reading Club (Tue 1:00), Story Time 3-5 (Wed 1:00), Reading Clubs (Tue/Thu 3:45); Olds Code Club, Minecraft Survival/Creative, STEM Explorers, Afterschool Art (Mon-Thu 3:30); Sylvan Lake Junior Anime (Mon 4:00) and Junior D&D (Tue 3:30); Stettler Something Cool After School (Tue/Thu 4:00), Glitter and Glue (alt. Mon 4:00), daily 1:00 school-break programs Dec 19-31; Lacombe Daytime Public Skate (Tue 2:30), Parent & Tot Skate (Mon 12:00); Olds holiday free skates; FSCA Pop In & Play (Tue to 3:00, needs place); Sundre LEGO sessions (3:15).

## Per source

### Red Deer Public Library (BiblioCommons gateway JSON)
Read: gateway search Dec 19-Jan 31 (112 events), plus Jan 9-11 and Jan 26-31 windows for detail. Added: Stories & More for Littles at the Collicutt location (Mon/Thu 10:00, host Collicutt Centre), Ukrainian New Year Tea Party (Jan 9, Dawe). Skipped: everything else is already listed (all storytimes, Tween Café, Sit Stay Read, LEGO, Red Hot Science, STEAM Libratory, Family Literacy Night, Noon Year) or adult/teen. Finding: winter break (Dec 22-Jan 3) has only the Dec 31 Noon Year party; RDPL simply runs very little over the break. Feed: add Dawe, Timberlands and Collicutt branch maps to the existing Downtown scanner entry (see ab-feeds.json).

### Parkland Regional Library API (prl.ab.ca)
Read: all-library calls, audience filters (Families, Kids 2-6, Kids 6-12, All Ages) for Dec and Jan, and libId calls for Innisfail, Rocky Mountain House and Ponoka. Added nothing new: Ponoka Playgroup, Dollhouse Play, Lightsaber Club, RMH Afternoon Fun Club and Sundre Family Gym Time are already listed. Skipped Blackfalds items (the scanner already reads Blackfalds; it should pick up Creative Explosion Tue 3:45, Snacks in the Stacks Tue 3:30, Shake it Up Tue/Wed 4:15, Crafty Corner and Games Fri 4:00, Video Game Club Tue 4:30, Anime & Otaku Club Mon 4:30, Caregiver & Tot Duplo Club Fri 11:15, Tales & Tunes Tue 11:15, Lego Club Sat Jan 16 2:00 - none of these are in reddeer-events.txt, so check the scanner's filters). Uke'in in the Rockies (all-ages ukulele jam) skipped as not kid-focused. Innisfail Free Play Friday (10:30-5) only posted for Dec 18, so not added. Eckville, Delburne, Bowden, Elnora, Spruce View, Didsbury: nothing in the window except reading challenges; their own PRL pages list no programs and point to Facebook. The API ignores startDate for the month start and returns roughly one month; step month by month.

### Sylvan Lake Municipal Library (Wix, sylvanlakelibrary.ca/events)
Read list page and 7 event pages. Added 8: Noon Year' Eve, Family Movie Matinee (Jan 2), Junior Anime Club, Junior D&D, Preschool Story Time, Junior Book Club. Skipped adult/teen items, Prism Club (youth GSA, off-site), Toddler D&D (already listed), Family S.T.E.M. (already listed). Calendar only loaded to Jan 14. No feed.

### Mary C. Moore Public Library, Lacombe (Squarespace)
Program details are only in banner images; read the linked Google Forms instead. Added: Story Time 3-5 (Wed 1:00; Wed/Thu 10:00 and 11:00), Reading Club 1 (Tue 3:45), Reading Club 2 (Thu 3:45), Home School Reading Club (Tue 1:00), Moore Stories Parent/Child Book Club. Uncertain: forms print 'January 12 to May 4' with no year; those weekdays only fit 2027, and registration opens Jan 6 at noon, so treat as winter 2027 but re-check after Jan 6. Special Events and Movie Night pages are images only. Lego at the Library already listed. No feed.

### Penhold & District Public Library (Wix)
Added Story & Craft (Tue/Thu 11:00, from Jan 12) and Baby Bookworms (Thu 9:30). After School Chess Club already listed. Calendar shows only to Jan 9 in month view. No feed.

### Olds Municipal Library (oldslibrary.ca, Wix)
Read programs page and 11 event pages. Added 10: Code Club, Minecraft Survival, Minecraft Creative, Afterschool Art, STEM Explorers, Family Literacy Day storytime, Book to Family Movie Club, Rhyme Time, Storytime 3-5, Stories with Kokum. Skipped: SFV Movie Matinee (Fridays 11:00 with Special Family Voices) because the detail page lists only fall films and the listing's dates did not line up; teen and adult programs; Bingo Buddies (a seniors' lodge visit). Library closed Dec 24-27 and Jan 1-3. No feed.

### Stettler Public Library (Wix) and Town of Stettler
Read events, list-events and 3 detail pages; town calendar. Added: Holidays at SPL daily 1:00 school-break programs (9 dates), Super Smash Bros. Tournament, Story Explorers, Something Cool After School, Glitter and Glue Crew, plus the Dec 23 Christmas storytime and family swim from the town's Skate with Santa listing. Skate with Santa, Light the Night, Night Before the Night Before and Museum NYE are already listed. Skipped Minds in Motion (adults with cognitive decline), Digital Art Club 13+, D&D (5:30, ages not shown). The PRL-hosted winter brochure PDF is last year's (Dec 2025-Feb 2026), so not used. Stettler is about 70-75 minutes from Red Deer.

### Sundre Municipal Library
December 2026 newsletter PDF gave two January after-school sessions (added, both registration by phone). Sundre is roughly 70-75 minutes away; include or drop by distance rule.

### Red Deer Museum + Art Gallery
Read WooCommerce Store API, event list page and 2 product pages. Added miniMAG (Mon 10-11:30) and MAGSparks (Tue 10-11:30, inclusive community art, not kid-specific). MAGSaturdays already listed. Skipped Make Art: Feel Better (adult wellness), talks. No winter-break program posted (museum closed Sundays and holidays).

### City of Red Deer
reddeerevents.ca family search: only 2025 items (stale). 'All the Holiday Things' and 'Red Deer Lights the Nights' pages show the 2025 season only. Drop-in pages say printable schedules are discontinued; Look 'n Book facility calendars errored. Look 'n Book preschool category gave Parachute & Play (Jan 23, G.H. Dawe, added). Other Look 'n Book items are multi-week paid classes (Mini Movers and Shakers, Terrific Buddies, Tiny Toes Dance) and Parent's Night Out (drop-off), skipped. data.reddeer.ca has an events API (record /api/datasets/events/21270 read) but the list endpoint would not load (robots unreachable); worth a direct test from a machine with network access.

### Waskasoo Environmental Education Society (Kerry Wood Nature Centre, Fort Normandeau)
Public programs page and What's New calendar are JS widgets ('Loading events'); ActiveNet (anc.ca.apm.activecommunities.com/waskasoo) is JS-only; the site's tribe REST URL returned a client error. Nothing added. This remains the biggest Red Deer gap (winter break snowshoe days, owl walks, Family Day). Lead only: a Tourism Red Deer guide lists Family Snowshoeing Dec 20 and Dec 27, 12-3; Dec 20 is already on the site, Dec 27 could not be confirmed on an official page.

### Alberta Sports Hall of Fame
All window items (Halliday Dec 20, NYE party Dec 31, Power Play PD Camp Jan 29) already listed. Mini Movers (Wed 10-11, under 5) ran Feb-Apr 2026 per a Tourism Red Deer listing; 2027 not posted yet.

### Red Deer Memorial Centre, Red Deer Polytechnic Arts Centre, Central Alberta Theatre, RDSO
Memorial Centre: only Elf (already listed) is family; rest adult. RDSO: no family concert in window. CAT: adult plays. RDP Arts Centre: Reel Movie Mondays (adult films), RDSO Feb 6. Nothing added.

### Westerner Park
Dec: World Juniors, Rebels (listed). Jan: Rebels games, PBR (Jan 29-30, evening, rodeo), wedding show. Nothing added.

### Tourism Red Deer (visitreddeer.com tribe API) - leads only
Dec 19-21 and Dec 22-Jan 31 (search=family/kids/skate/Kerry) read. Led to: Polar Express Dec 21-23 (could not confirm on absteamtrain.com: schedule page shows only to Dec 4, so not added); Frost Fest (listed); Parkland Mall Santa photos Dec 18-23 (mall page has no details, not added). January listings are adult classes, improv and films.

### Town of Sylvan Lake / Experience Sylvan Lake
Event list: New Year's Day fireworks and Ice Dragon Boat Festival (both listed), Growing Gardeners (not kid-specific, skipped). Winter Village page read: added Winter Village lights and light shows (daily 5-9, shows 6/7/8). Rinks 'opening dates coming soon'. NexSource Centre page: holiday hours only, rest are tournaments.

### City of Lacombe
CivicPlus calendar empty for the window. Public Skating page: added Parent & Tot Skate (Mon 12), Daytime Public Skate (Tue 2:30), Free Kinsmen Skate (Sun 12:45), PD Day skate (Jan 29). The Holiday Skates PDF (Dec 24-31) and pop-up skates are on SharePoint, blocked for the fetcher (robots); times 'TBD'. Lacombe Museum (Flatiron) list: exhibits only.

### Town of Innisfail
Community events page read. Added the New Year's Eve skate and fireworks (Twin Arena) and two all-ages evening drop-ins (climbing, badminton; need a new place). Skipped adult-only drop-ins (volleyball 18+, strength, Pound fitness) and a grief workshop.

### Town of Penhold
Special events page lists nothing in the window (Community Christmas was Nov 20). Drop-in page: added Kid's Gym (needs place). Free Sunday public skate Oct-Mar has no times posted, so not added. Event calendar print view errored. Monarch Winter Village (Dec 14-Jan 4, 7-10 pm, Penhold RV Park) seen only on Tourism Red Deer; town page has no details, not added.

### Town of Olds
events.olds.ca refused the fetcher. Public Skating page gave holiday free skates (added, 3 records). Sticks and Pucks ($5, register online) skipped as a regular rink session.

### Town of Ponoka
Events and Christmas pages are last season's (2025-26 dates), and the skating notice is undated. Nothing added. Lead for re-check: Holly Jolly Public Skate (last year Dec 21) and Winter Day in the Park (last year Feb 7).

### Town of Blackfalds
Events (Catalis) render nothing; Abbey Centre page has no schedules; skating page says outdoor rinks not yet open. Winter guide on Issuu is last year's. Nothing added; library covered by scanner.

### Red Deer County, Lacombe County, Didsbury
Red Deer County CivicPlus calendar: only an ag conference. Lacombe County calendar would not load. Didsbury community events calendar shows nothing. Nothing added.

### Family Services of Central Alberta (fsca.ca)
Added Pop In & Play (Tue 9:30-3), Come Play! (Mon/Thu 9:30-12), Fun with Friends (Wed, registered) - all need new places. Their /calendar page is empty/outdated.

### Others checked, nothing added
- Sunnybrook Farm Museum: Google Calendar embed not readable; winter by appointment. Family Snow Day lead for Family Day 2027.
- Historic Markerville: last listing is Christmas 2025.
- Canyon Ski Resort: events page shows only Oktoberfest; Ski with Santa page is 2025.
- Rocky Mountain House NHS (Parks Canada): calendar shows summer daily programs only.
- Bower Place: site would not load (robots). Parkland Mall: events list has no kids events.
- Ellis Bird Farm: closed until May (Dec 13 research).
- YMCA / Boys & Girls Club: no open public family programs found in Red Deer.
- Red Deer Arts Council: only a Jan 2026 newsletter surfaced.

## Sources with no machine-readable feed
Sylvan Lake, Penhold, Olds and Stettler libraries (all Wix event pages with stable /events-1/ and /event-details/ URLs - a Wix events scraper would cover four libraries at once); Lacombe library (Squarespace images + Google Forms); Kerry Wood/Fort Normandeau (JS widget + ActiveNet); City of Red Deer drop-ins (Look 'n Book); towns of Innisfail (WordPress, JS calendar but readable list), Lacombe (empty CivicPlus), Olds (blocked), Ponoka, Penhold, Blackfalds; FSCA.

## Top unfilled gaps
1. Kerry Wood Nature Centre / Waskasoo public programs (JS + ActiveNet). Needs a browser pass.
2. City of Red Deer holiday drop-ins and special skates for 2026-27 (not posted, or only in Look 'n Book).
3. Blackfalds Abbey Centre and Eagle Builders Centre (JS calendar) and Lacombe holiday skates PDF (SharePoint blocked).
4. Late January: most library calendars only show to about Jan 9-14 (Stettler, Penhold, Sylvan Lake), so re-scan around Jan 5.
5. Family Day (Feb 15, 2027) and Teachers' Convention (Feb) events are not posted yet anywhere checked.

## Per-event notes for the builder
- **Stories & More for Littles (Collicutt)** (Collicutt Centre): RDPL lists this at 'Collicutt Branch, 3031 30 Avenue' = Collicutt Centre address. Dates seen: Jan 11,14,18,21,25,28.
- **Ukrainian New Year Tea Party** (Red Deer Public Library – Dawe Branch): Tagged all ages incl. babies to seniors; cost not stated (RDPL programs are free) - ct Free is an inference, change to blank if strict.
- **Family Movie Matinee: Inside Out 2** (Sylvan Lake Municipal Library): Page says 'Inside Out (2024, rated G)' - the 2024 film is Inside Out 2; builder may prefer plain 'Family Movie Matinee'.
- **Junior Anime Club** (Sylvan Lake Municipal Library): Drop-in; runs Mondays through the school year (16 dates), so until can be extended past Jan 31.
- **Junior D&D** (Sylvan Lake Municipal Library): Registration showed closed on Jan 12 listing; only these 4 of 11 dates shown.
- **Preschool Story Time** (Sylvan Lake Municipal Library): 24 dates in series; cost not shown on page (other library programs say free).
- **Story Time (ages 3 to 5)** (Mary C. Moore Public Library): Registered session Jan 13 to May 5; registration opens Jan 6 at noon via the library's Google Form. Year not printed on form; Jan 13 = Wednesday only in 2027. Same class also runs Wed 10:00 and 11:00 and Thu 10:00 and 11:00.
- **Story Time (ages 3 to 5, mornings)** (Mary C. Moore Public Library): Thu classes start Jan 14. Registration opens Jan 6.
- **Reading Club 1 (ages 6 to 8)** (Mary C. Moore Public Library): Session Jan 12 to May 4; registration opens Jan 6 at noon.
- **Reading Club 2 (ages 9 to 13)** (Mary C. Moore Public Library): Session Jan 14 to May 6; registration opens Jan 6.
- **Home School Reading Club** (Mary C. Moore Public Library): Session Jan 12 to May 4; registration opens Jan 6.
- **Story & Craft** (Penhold & District Public Library): 8 dates in the series (Jan 12 to about Feb 4). No ages or cost on page.
- **Baby Bookworms** (Penhold & District Public Library): 7 dates, Jan 14 to about Feb 25.
- **miniMAG** (Red Deer Museum + Art Gallery (MAG)): Weekly Monday drop-in Sept to June except holidays; each date is its own product with a Register button. Jan projects: Jan 4 Métis Moccasins, Jan 11 Paper Bag Tipi, Jan 18 Norval Morrisseau Inspired Bear, Jan 25 Yarn Wrapped Talking Stick.
- **MAGSparks community art drop-in** (Red Deer Museum + Art Gallery (MAG)): Not kid-specific (adult and child tickets); builder may skip if site wants kid-focused only.
- **Winter Village lights and light shows** (Sylvan Lake Beachfront & Pier): Page: lights daily 5-9 pm Nov-Feb (until Family Day weekend); light shows daily at 6, 7, 8 from Dec 5; ambient music stops in January, so the shows may stop in January. No cost stated; ct Free is inferred from it being a public park display.
- **Parent & Tot Skate** (Lacombe Public Skating (Gary Moe Auto Group Sportsplex)): Echo Energy Arena 1; Sept-March; no regular skates Dec 22-Jan 1; cancelled Feb 15.
- **Daytime Public Skate** (Lacombe Public Skating (Gary Moe Auto Group Sportsplex)): Thursday 12-1 session (no sticks) also runs; regular rink session rather than a special event - include only if site lists drop-in skates as events.
- **Free Kinsmen Public Skate** (Lacombe Public Skating (Gary Moe Auto Group Sportsplex)): Echo Internet Arena #2; also Fridays 6:45-8:15 pm. Regular public skating paused Dec 22-Jan 1 (holiday pop-up skates instead, times TBD in a PDF the fetcher could not open).
- **New Year's Eve Celebration skate and fireworks** (Innisfail Twin Arena – Public Skating): Cost not listed. End 20:15 approximates the fireworks; page says 6-8 pm then fireworks at 8.
- **Minecraft Survival Club** (Olds Municipal Library): Choose Survival (Tue) or Creative (Thu).
- **Afterschool Art Club** (Olds Municipal Library): No end time or ages on page (listed under Youth).
- **STEM Explorers** (Olds Municipal Library): No end time or ages on page.
- **Book to Family Movie Club: How to Train Your Dragon** (Olds Municipal Library): Last Wednesday monthly.
- **Rhyme Time** (Olds Municipal Library): Runs Thursdays Jan 7 to June 17 (no session May 27).
- **Stories with Kokum** (Olds Municipal Library): Third Thursday monthly drop-in; Jan 21 is shown on the programs listing, the detail page still lists fall dates.
- **Christmas Storytime (Night Before the Night Before)** (Stettler Public Library): Listed inside the town's Skate with Santa entry (Dec 23). Cost not stated.
- **Family Swim (Night Before the Night Before)** (Stettler Aquatic Centre (Stettler Recreation Centre)): Listed inside the town's Skate with Santa entry. Cost not stated.
- **Holidays at SPL school-break programs** (Stettler Public Library): Themes: Dec 19 Plant Powered Machines, Dec 21 Watercolour Christmas Ornaments, Dec 22 Reindeer Food & Frozen Movie, Dec 23 Snow Storm, Dec 24 FX Mat, Dec 28 Snowball Printing & Frozen 2, Dec 29 Melted Snowman Craft, Dec 30 Beaded Icicles, Dec 31 Shooting into the New Year. Ages/cost not shown. Library closes early Dec 24 and 31.
- **Super Smash Bros. Tournament** (Stettler Public Library): 5 dates in series, 4 shown.
- **Story Explorers** (Stettler Public Library): 9 weekly dates from Dec 21 (to about Feb 15). The events list showed Dec 21, Dec 28, Jan 4, Jan 18 but the detail page lists Jan 11 too.
- **Something Cool After School** (Stettler Public Library): List view shows Jan 5 and Jan 7 and says Tuesdays and Thursdays at 4; calendar only posted to Jan 9.
- **Glitter and Glue Crew** (Stettler Public Library): Page says tweens; ag 9-12 is the usual tween range - drop ag if strict. Every other Monday, so Jan 18 likely next.
- **Holiday Free Public Skate** (Olds Sportsplex – Public Skating): End times differ: Dec 22 and 31 12-1; Dec 24 12-1:30; Dec 27 12-3; Jan 3 12-1:15. Schedule may change for tournaments.
- **Holiday Free Public Skate (afternoon)** (Olds Sportsplex – Public Skating): There is also a Dec 30 holiday skate 11:00-12:45.
- **Parachute & Play** (G.H. Dawe Community Centre): Page has no description beyond the title; ed inferred from the name. Not residents-only (non-resident price shown).
- **Moore Stories Parent/Child Book Club** (Mary C. Moore Public Library): Page says it typically meets the last Thursday of the month; no 2027 dates posted.
- **Middle Year Mayhem: LEGO Challenges** (Sundre Municipal Library): From the library's December 2026 newsletter; register by phone 403-638-4000. Ages not stated. Sundre is about 70-75 min from Red Deer.
- **Mini Builders** (Sundre Municipal Library): From the December 2026 newsletter; register by phone. Ages not stated.
- **Drop-in Climbing** (Innisfail High School & Middle School gyms (Town drop-in programs)): Town lists Tue and Wed but dated entries are every second Tuesday: Jan 5, 19, Feb 2, 16, Mar 2, 16, 30, Apr 13, 27, May 11. Two waiver forms required.
- **Drop-in Badminton (all ages)** (Innisfail High School & Middle School gyms (Town drop-in programs)): Winter season Jan 4 to May 31; no program Feb 15 or May 24. Gym #4 at Innisfail Middle School, entry from 51 Avenue east lot.
- **Kid's Gym** (Penhold Regional Multiplex): Mondays 10:00-11:30 and Thursdays 9:30-11:00 (Thursday starts 30 min earlier), September to June. Page shows no holiday schedule; Jan 4 start assumed after the break - confirm. Could instead attach to existing place 'Penhold Regional Multiplex – Public Skating' (same building) if the builder prefers.
- **Pop In & Play** (Family Services of Central Alberta (50 Avenue)): Page says it began Sept 9 and gives no end date or holiday breaks, so no until set. Confirm January dates (403-343-6400) or with the program page before publishing a long series.
- **Come Play!** (Family Services of Central Alberta Play Space (Parkland Mall)): Page lists 2026 closures incl. Dec 28 2026 and Jan 1, so the series is ongoing; no explicit January 2027 dates.
- **Fun with Friends (ages 2 to 5)** (Family Services of Central Alberta Play Space (Parkland Mall)): Session 4 Jan 20 to Feb 10; up to 14 children; register through the page's Zeffy link.
