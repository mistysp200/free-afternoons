# Central Alberta event sources

Where Central Alberta family events come from: each organization's own calendar, never an aggregator.
Feeds live in `tools/event-feeds.json` (the `reddeer` block, 10 feeds, Dec 17 2026). Researched Dec 13, 2026; feeds re-tested from the PC Dec 12.

**What each source gave is recorded in `tools/source-checks.json`** (started Dec 22, 2026; includes the ones that gave nothing). Look there before
checking a source again, and add a row for every source you check.

## How to keep events current (the routine)

**Every 2 weeks:** `node tools/upkeep.js`, then `node tools/events-scan.js reddeer` (10 feeds). Confirm each lead on its own page,
add with `tools/add-events.js`, run `node tools/check.js`. A host the scanner calls "not a listed place yet" needs a place first.

**Once a month:** walk the "manual" rows and the "Gaps / manual checks" lists below.

**Each season:** re-probe the likely-but-untested feeds (`node tools/events-scan.js --probe site.org`); sites change platforms.

**Picking events (the bar).** The feeds cast a wide net; the site does not. An event makes it only when it is genuinely good
for families, its date is confirmed on the host's own page, and a weekly series goes in once (not once per date). Library
storytimes, LEGO, crafts and family nights are free unless the page shows a fee. Adult programs, support groups, club
meetings, bars and ticketed adult shows stay out.

**Added Dec 17, 2026 (5 new feeds, scanner types `bibliocommons` and `prl`):**
- Red Deer Public Library (BiblioCommons gateway), filed by branch: Downtown, Dawe, Timberlands. Collicutt Branch and
  online events show under "other venues" (Collicutt Branch is not a listed place).
- Parkland Regional Library System (one JSON calendar for its members), filed by library: Blackfalds, Camrose, Ponoka,
  Rocky Mountain House, Innisfail, Sundre and others. Small members that aren't listed places (Cremona, Nordegg, Spruce View,
  Water Valley, Clive, Forestburg) show under "other venues". Lacombe (Mary C. Moore), Sylvan Lake, Penhold and Stettler
  post little or nothing there; they stay manual. PRL posts about a month ahead.
- Edmonton Public Library, Stanley A. Milner branch only (family-looking events only).
- Tourism Red Deer's city-wide calendar (The Events Calendar REST), filed by venue (Westerner Park and the Centrium, MAG,
  Memorial Centre, Canada Games Centre, Sports Hall of Fame, Gasoline Alley market, Alberta Prairie Railway and more).
  Leads only: confirm on the venue's own page. Bars and adult shows skipped.
- First scan (45 days): 202 upcoming, 109 leads. Reviewed the same day: 27 events added (Red Deer storytimes, Camrose, Blackfalds, Ponoka, Sundre, Milner, plus three Red Deer venue events).
- PRL lists a weekly program only once per month (its first date); the event's isRepeatingEvent, daysOfWeekRepeat and repeatEndDate fields give the real pattern. The BiblioCommons gateway returns at most 50 events a page whatever `limit` says; the scanner pages through.
- Town calendars probed Dec 17: Lacombe's CivicPlus feed exists but is empty; Red Deer (reddeerevents.ca), Blackfalds,
  Olds, Innisfail, Ponoka, Penhold, Camrose, Rocky, Didsbury, Carstairs, Sundre offer no feed; Sylvan Lake, Stettler,
  Drumheller and Rimbey block scripted fetches. Waskasoo (Kerry Wood, Fort Normandeau) and Ellis have program pages, no feed.
  All stay on the manual list. Calgary Public Library is not on BiblioCommons events.

## Worth building next
Built Dec 17, 2026 (BiblioCommons and PRL). Next: a reader for the MAG WooCommerce products (dates in the text), and the Stettler and Art Gallery of Alberta .ics files once they parse.

## Red Deer area

### Source map

| Organisation | Town | Category | Calendar URL | Platform | Feed (type + URL + tested result) or "manual" | How often it posts / how far ahead | Notes |
|---|---|---|---|---|---|---|---|
| Red Deer Public Library (Downtown, Dawe, Timberlands, plus a Collicutt location) | Red Deer | Library | https://rdpl.bibliocommons.com/v2/events | BiblioCommons Events | No ical/RSS on the events page. Gateway JSON works: `https://gateway.bibliocommons.com/v2/libraries/rdpl/events/search?startDate=2026-12-13&endDate=2027-01-10&limit=200` returned 41 events (tested 2026-12-13); Jan 10 to Mar 13 returned 279. `q=` keyword filter works (q=family 42, q=craft 28); the `audience`/`audiences` param was ignored. | Jan to Mar already posted; adds one-off events a few weeks out | Needs a BiblioCommons scanner type (see section 3). Mixes many adult programs, so filter on audience ids or keywords. Some storytimes now also run at a "Collicutt" location, which is not in the place list. |
| Parkland Regional Library System (all member libraries: Blackfalds, Lacombe, Penhold, Innisfail, Ponoka, Camrose, Rocky Mountain House, Sundre, Eckville, Caroline, Cremona, Spruce View, Nordegg, etc.) | Region-wide | Library | https://prl.ab.ca/events | Sitecore site with its own JSON API | Works, needs a new scanner type: `https://prl.ab.ca/api/prl/eventcalendarapi/get?startDate=MM/DD/YYYY&view=list` (JSON `eventList`; tested 2026-12-13). Optional `&audience={GUID}` (Families 6FB4712C-370E-4363-837B-E02CA74E6BC9 returned 17 family events Dec 1–22) and `&libId={GUID}` (Innisfail EC54180A-3426-48F0-BBAB-8C0ECAA20808 returned Innisfail only). Returns about one week to a month per call. | About one month ahead. Nothing posted for Feb 2027 yet. | Each event has `eventUrl`, `requiresRegistration`, `eventAudienceList`, `eventDateList`. Some displayed times differ by an hour from the machine fields; use `eventDateStart`. Unfiltered calls are over 120 KB. |
| Sylvan Lake Municipal Library | Sylvan Lake | Library | https://www.sylvanlakelibrary.ca/events | Wix | manual (no feed) | About 3–4 weeks ahead | Calendar shows a "Noon Year' Eve" item Dec 31 11:00 that I could not open a detail page for. Homeschool Hub Dec 17 still listed. |
| Penhold & District Public Library | Penhold | Library | https://www.penholdlibrary.ca/events-calendar | Wix | manual | To early January only | Only chess club and STEM Explorers in view. |
| Stettler Public Library | Stettler | Library | https://www.stettlerpubliclibrary.ca/ | Wix | manual | n/a | Not re-checked this round (existing entries came from it). |
| Mary C. Moore Public Library | Lacombe | Library | https://www.lacombelibrary.com/ | Wix-style own site | manual | n/a | Not re-checked this round (PRL API also carries Lacombe). |
| Olds, Didsbury, Carstairs municipal libraries | Olds / Didsbury / Carstairs | Library | (not reached) | — | manual | — | Not part of PRL's feed (Marigold system). Fetch budget ran out before I reached their sites. |
| City of Red Deer — community events calendar | Red Deer | Municipal | https://reddeerevents.ca/ ; family filter: https://reddeerevents.ca/Events/Search?search=Family%2FChildren%20Activities%20%26%20Programs&searchByCategory=True | City IT custom app | manual (no feed found) | Sparse; mostly mirrors other hosts | Only 8 family listings, all of them Sports Hall of Fame duplicates plus the RDSO. |
| City of Red Deer — Red Deer Lights the Nights | Red Deer | Municipal | https://secure.reddeer.ca/whats-happening/event-information/red-deer-lights-the-nights | City site | manual | Seasonal | City Hall Park lights through January. Santa's Bus is not running in 2026. Lists the RDPL holiday storytimes. |
| City of Red Deer recreation (Collicutt, G.H. Dawe, Michener, Don Moore, Bower Ponds) | Red Deer | Recreation | https://www.reddeer.ca/whats-happening/holiday-hours/ ; drop-in: reddeer.ca/dropin | City site | manual | — | No special holiday or Family Day events posted. Holiday hours page only. |
| Tourism Red Deer (Visit Red Deer) | Red Deer region | Tourism listing | https://visitreddeer.com/events/ | WordPress The Events Calendar | tribe REST works: `https://visitreddeer.com/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13` (tested 2026-12-13, JSON `events` array; about 5 KB per event). Month view is JS-only. | Months ahead | A lead source only. Many venues, many adult events. Also co-runs Frost Fest at the World Juniors. |
| Red Deer Museum + Art Gallery (MAG) | Red Deer | Museum | https://reddeermuseum.com/product-category/event ; calendar https://reddeermuseum.com/events-calendar/ | WordPress + WooCommerce (events are products) | WooCommerce Store API works: `https://reddeermuseum.com/wp-json/wc/store/v1/products?per_page=100&category=event` (JSON, tested 2026-12-13). No ical. | Jan to Mar posted | The Saturday drop-in is now titled "MAGSaturdays: [project]"; miniMAG for ages 5 and under; "Make Art: Feel Better" Saturday mornings $20–25. No winter-break or Family Day program posted. |
| Waskasoo Park — Kerry Wood Nature Centre, Fort Normandeau | Red Deer | Nature | https://www.waskasoopark.ca/kerry-wood-nature-centre/programs/public-programs ; https://www.waskasoopark.ca/historic-fort-normandeau/programs/public-programs | WordPress with a JS events widget (`displayiCal: no`); registration on ActiveNet https://ca.apm.activecommunities.com/waskasoo/Home | manual | — | Both pages came back as "Loading events" this round. Needs a browser or ActiveNet. |
| Alberta Sports Hall of Fame & Museum | Red Deer | Museum | https://www.albertasportshall.ca/events | Wix; bookings on Acuity | manual | About 6 weeks | Halliday Celebration, NYE Family Party and Jan 29 PD camp added below. |
| Westerner Park | Red Deer | Venue / ag society | https://www.westernerpark.ca/events ; month pages https://www.westernerpark.ca/upcoming-events/page/2/ (Jan), /page/3/ (Feb), /page/4/ (Mar) | WordPress (custom) | manual (no feed; tribe not present) | Full season | Rebels home games, PBR Jan 29–30, RV Show Feb 18–21, Skijoring Feb 26–27, WJC. |
| Hockey Alberta | Red Deer | Sport | https://www.hockeyalberta.ca/news/recent | Custom | manual | News posts 1–2 weeks out | Try Hockey, WJC family day and Frost Fest details came from here. |
| Red Deer Memorial Centre | Red Deer | Theatre | https://reddeermemorialcentre.ca/whats-on/ | WordPress + Showpass | manual (tribe API refused) | Full season | Elf screening Dec 19 added. Cinderella and Annie already listed. CAT plays this season are adult titles. |
| Red Deer Polytechnic Arts Centre | Red Deer | Theatre | (no own calendar found) | — | manual | — | Only the RDSO's Feb 6 concert found for this window. |
| Central Alberta Theatre | Red Deer | Theatre | https://central-alberta-theatre-4b4c.squarespace.com/current-shows | Squarespace | Squarespace JSON blocked by robots.txt (not tested) | Season | This season's Jan–Mar shows (Crossing Delancey, Senior Moments) are adult plays. |
| Red Deer Symphony Orchestra | Red Deer | Music | https://rdso.ca | Own site, Showpass/TicketWeb | manual | Season | No family series this window. Dec 20 "Runway 2 the Holidays" at Sky Wings Aviation Academy not checked for family suitability. |
| Canyon Ski Resort | Red Deer County | Recreation | (own site not reachable) | — | manual | — | Could not find or open the resort's own site. Ski with Santa ran Dec 20 last year. |
| Ellis Bird Farm / Ellis Nature Centre | Lacombe County | Nature | https://ellisnaturecentre.ca/category/events/ | WordPress | tribe API refused | — | Closed until May 22, 2027. |
| Medicine River Wildlife Centre | Spruce View | Wildlife | https://medicineriverwildlifecentre.ca/visit/events | Own site | manual | — | "No scheduled onsite events at this time." |
| Reynolds-Alberta Museum | Wetaskiwin | Museum | https://www.reynoldsmuseum.ca/events ; Family Day https://reynoldsmuseum.ca/events/family-day | Own site | manual | Late | Family Day page still shows Feb 16 (2026). Recheck mid-January for Feb 15, 2027. |
| Royal Tyrrell Museum | Drumheller | Museum | https://www.tyrrellmuseum.com/whats_on ; Family Day https://tyrrellmuseum.com/node/162 | Drupal | manual | Late | No 2027 winter programs posted; Family Day page is last year's. |
| Alberta Prairie Railway | Stettler | Excursion | https://www.absteamtrain.com/events/ | WordPress (events plugin, not The Events Calendar; `?ical=1` returns HTML) | manual | Season | Polar Express dates added below. |
| Rosebud Theatre | Rosebud | Theatre | https://www.rosebudtheatre.com/shows/season-2026 | Own site | manual | Season | Christmas show added. 2027 season titles are posted without dates. |
| Town of Sylvan Lake / Experience Sylvan Lake | Sylvan Lake | Municipal tourism | https://experiencesylvanlake.ca/event/ | WordPress (tribe API blocked by robots.txt) | manual | Months ahead | New Year's Day fireworks and Ice Dragon Boat Festival added. Old visitsylvanlake.ca pages redirect here. |
| City of Lacombe | Lacombe | Municipal | https://lacombe.ca/Calendar.aspx | CivicPlus | CivicPlus iCal works but empty: `https://lacombe.ca/common/modules/iCalendar/iCalendar.aspx?catID=14&feed=calendar` returned BEGIN:VCALENDAR with 0 VEVENTs (tested 2026-12-13) | City posts few events | Not usable yet (no events). RSS also at https://lacombe.ca/rss.aspx#calendar. |
| Town of Innisfail | Innisfail | Municipal | https://innisfail.ca/events-calendar/ ; https://innisfail.ca/community-events/ | WordPress (JS calendar) | manual | Short | Lists the CPKC Holiday Train. |
| Town of Olds | Olds | Municipal | https://events.olds.ca/ (linked from https://www.olds.ca/living-in-olds/community-event-calendar/) | Same hosted calendar product as calendar.camrose.ca | manual (site refused the fetcher) | — | Needs a browser check. |
| City of Camrose / Tourism Camrose | Camrose | Municipal | https://calendar.camrose.ca/default/Month ; https://www.tourismcamrose.com/activities/events-festivals | Hosted calendar / Wix | manual (calendar refused the fetcher) | — | Only the Calforex biathlon cup (Jan 9–10) listed by Tourism Camrose. |
| Town of Ponoka | Ponoka | Municipal | https://www.ponoka.ca/p/ponoka-events-and-activities ; https://www.ponoka.ca/p/Christmas-in-Ponoka | Own CMS | manual | Stale | Both pages show last season's dates (Holly Jolly Skate "Sunday Dec 21", Family Day Feb 16). Lions Centennial Park lights stay up to the end of February. |
| Town of Stettler | Stettler | Municipal | https://www.stettler.net/events-calendar | Loop municipal platform | ICS link `https://www.stettler.net/public/ics/7992` (webcal subscribe offered). The fetch tool saw only binary data, so I could not confirm the contents. Worth testing with curl. | About 4–6 weeks | Best small-town calendar found: museum Light the Night, Skate with Santa and Museum NYE added. |
| Town of Blackfalds | Blackfalds | Municipal | https://www.blackfalds.ca/events | Catalis (JS) | manual | — | No events rendered. Winter activity guide on Issuu. |
| Town of Rocky Mountain House / Parks Canada RMH NHS | Rocky Mountain House | Municipal / historic site | https://parks.canada.ca/lhn-nhs/ab/rockymountain/activ/calendrier-calendar | Parks Canada (JS) | manual | — | Calendar showed "0 upcoming events". Crimson Lake Winterfest (Alberta Parks) page shows only the 2026 event, with no day given. |
| CPKC Holiday Train | Innisfail, Olds, Didsbury | Seasonal | https://gis.cpkcr.com/arcgis/rest/directories/arcgisoutput/HolidayTrain/Canada_Holiday_Train_Route.pdf | PDF | manual | Annual | Blackfalds, Lacombe and Ponoka stops were Dec 12 (past). Dec 14 stops added. |
| Historic Markerville Creamery, Stephansson House, Alberta Central Railway Museum, Discovery Wildlife Park, Sunnybrook Farm Museum | various | Museums | — | — | manual | — | Not reached before the fetch budget ran out. Most are seasonal (May to Sept) and are not expected to have winter events. Sunnybrook's site returned an empty page. |

### Other working feeds (need a new scanner type)

1. **Red Deer Public Library, BiblioCommons gateway JSON.** `https://gateway.bibliocommons.com/v2/libraries/rdpl/events/search?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&limit=200` (add `&page=2` for more). Returns JSON with `entities.events` keyed by id (title, `definition.start`/`end`, `branchLocationId`, `audienceIds`, `registrationInfo`) plus a page count. Tested 2026-12-13: Dec 13 to Jan 10 gave 41 events; Jan 10 to Mar 13 gave 279. `q=` (keyword) filtering works. The audience filter param I tried was ignored, so filter client-side on audience ids. From the records: 600713435b24473a006d1523 = school-age kids, 6007136a25c2fc430bf34497 = preschoolers, 6007132a5b24473a006d1522 and 600713625b24473a006d153a = babies/toddlers, 5fd0ef5182e8c53b005b772d = all ages, 600713495b24473a006d1524 = teens, 6007131225c2fc430bf34494 and 600713180c78da240031df45 = adult groups. Branch ids are DOWNTOWN, DAWE, TIMBERLAND (and a Collicutt location). The event page is `https://rdpl.bibliocommons.com/v2/events/{id}`. What it would take: a `bibliocommons` type taking the library slug, a branch-to-place map and an audience allow-list. The same type would serve Edmonton (epl) and Calgary, which also run BiblioCommons.
2. **Parkland Regional Library System JSON API**, one source for all PRL member libraries in the region. `https://prl.ab.ca/api/prl/eventcalendarapi/get?startDate=MM/DD/YYYY&view=list`, optional `&libId={GUID}` (Innisfail = EC54180A-3426-48F0-BBAB-8C0ECAA20808) and `&audience={GUID}` (Families 6FB4712C-370E-4363-837B-E02CA74E6BC9; Kids 2–6 955133C3-E459-44DD-B427-903EBBC002C6; Kids 6–12 A689B597-2751-4C80-B26E-A2B5A986A380; Preteens 7D112D4B-BF74-44CF-9BB4-C4FE3139B538; Teens BEB58A31-4AD8-49D2-90CB-D343BB4C19E5; All Ages 54EAA149-81D7-47D4-AFA7-639A30D9EDCE). Returns `eventList` with `eventTitle`, `eventDescription` (HTML), `libraryList`, `eventAudienceList`, `requiresRegistration`, `isRepeatingEvent`, `eventDateList` (local and UTC), `eventUrl`, `eventTypeList` ("Free"). Tested 2026-12-13. Each call covers roughly one week to one month from the start date, so the scanner should step through the 90 days week by week. What it would take: a `prl` type with a libraryList-to-place map (Blackfalds Public Library, Mary C. Moore Public Library, Penhold & District Public Library, Innisfail Public Library, Ponoka Jubilee Library, Camrose Public Library, Rocky Mountain House Public Library, Sundre Municipal Library, Eckville Municipal Library, Caroline Municipal Library, Stettler Public Library, Sylvan Lake Municipal Library where listed). Use `eventDateStart`, not the display time, which is sometimes an hour off.
3. **Red Deer MAG, WooCommerce Store API.** `https://reddeermuseum.com/wp-json/wc/store/v1/products?per_page=100&category=event` gives JSON products (name, permalink, prices, short description). Tested 2026-12-13. The event date is not a structured field (it is in the name or description, and on the calendar page), so a scanner would need to parse dates out of each product page. Low priority.
4. **Tourism Red Deer, The Events Calendar REST** (a tribe type, but multi-venue). `https://visitreddeer.com/wp-json/tribe/events/v1/events?start_date=...&end_date=...&per_page=50` works, as does `&search=family`. Usable as a lead generator with a venue-to-place map and a family keyword filter, not as a source of record.
5. **Town of Stettler (Loop municipal platform) ICS.** `https://www.stettler.net/public/ics/7992` (also offered as webcal). The fetch tool received binary data, so I could not confirm that it parses. Worth one curl test from a machine with network access. If it parses, add it as `ical` with `at` mapped per event (museum, rec centre, Agriplex), since it is a town-wide calendar.

### New places needed

| Name | Town | Official URL | What it is |
|---|---|---|---|
| Westerner Park | Red Deer | https://www.westernerpark.ca/ | Exhibition grounds (Marchant Crane Centrium, Prairie Pavilion, racetrack). Home of the Rebels, the World Juniors in Red Deer, Skijoring and Agri-Trade. |
| Gary W. Harris Canada Games Centre | Red Deer | https://www.hockeyalberta.ca/ (Hockey Alberta's home, 120 College Circle on the Red Deer Polytechnic campus) | Twin-rink and fieldhouse complex, home of Hockey Alberta and the Alberta Hockey Hall of Fame. |
| CPKC Holiday Train – Innisfail stop | Innisfail | https://www.cpkcr.com/en/community/HolidayTrain | Holiday Train concert stop at the 50 Street railway crossing. |
| CPKC Holiday Train – Olds stop | Olds | https://www.cpkcr.com/en/community/HolidayTrain | Holiday Train concert stop at the 50 Street railway crossing. |
| CPKC Holiday Train – Didsbury stop | Didsbury | https://www.cpkcr.com/en/community/HolidayTrain | Holiday Train concert stop at 20 Street and 18 Avenue. |
| Stettler Recreation Centre | Stettler | https://www.stettler.net/ | Town arenas (Blue Arena) and pool. Hosts Skate with Santa and the Family Day winter carnival. |
| Stettler Agriplex | Stettler | https://www.stettler.net/events-calendar | Stettler Agricultural Society's event centre, 4516 52 Street. |
| Red Deer Public Library – Collicutt location | Red Deer | https://rdpl.bibliocommons.com/v2/events | RDPL programs held at the Collicutt Centre (Stories & More for Littles). Confirm with RDPL whether it is a branch or a program space before adding. |

### Gaps / manual checks

**Could not read (JS-only, blocked or not found):**
- Kerry Wood Nature Centre and Fort Normandeau public-program pages (JS widget, "Loading events"). Registration is on ActiveNet (`ca.apm.activecommunities.com/waskasoo`). Winter-break programs, owl prowls and Family Day here are the biggest Red Deer gap. Needs a browser check.
- Town of Olds community calendar (events.olds.ca) and City of Camrose calendar (calendar.camrose.ca): both run on the same hosted calendar product and refused the fetcher. Olds' calendar did show a Dec 13 children's Christmas drama and gift giveaway.
- Canyon Ski Resort: I couldn't find or reach the resort's own site. Last year it ran Ski with Santa on Dec 20.
- Town of Blackfalds events (Catalis, JS) and Innisfail events calendar (JS).
- Parks Canada Rocky Mountain House NHS calendar (JS, "0 upcoming events").
- Olds, Didsbury and Carstairs municipal libraries (Marigold system, so not in the PRL feed): the fetch budget ran out before I reached them.
- Historic Markerville Creamery, Stephansson House, Alberta Central Railway Museum, Sunnybrook Farm Museum: not checked this round (Sunnybrook's homepage came back empty). These are mainly summer-season sites.

**Posted only for last year, so recheck in mid-January for Family Day (Feb 15, 2027) and Teachers' Convention week:**
- Reynolds-Alberta Museum Family Day page (shows Feb 16, 2026: free admission, giant games, wind tunnel). https://reynoldsmuseum.ca/events/family-day
- Royal Tyrrell Museum Family Day page (shows 2026 schedule: fossil casting, Express Dig, Science on Stage). https://tyrrellmuseum.com/node/162
- Town of Ponoka events page (shows Family Day Feb 16 free swim and skate, Winter Day in the Park Feb 7, all apparently 2026). The Christmas page shows a "Sunday Dec 21" Holly Jolly Public Skate, which is the 2025 weekday. https://www.ponoka.ca/p/ponoka-events-and-activities
- Town of Stettler Family Day winter carnival (only the 2023 post found).
- Crimson Lake Winterfest (Alberta Parks): page shows a February event but no 2027 date.
- PRL member libraries: nothing posted yet for February.

**Leads seen on listings but not confirmed on a host page:**
- Sylvan Lake Municipal Library "Noon Year' Eve" Dec 31 at 11:00 (calendar cell only).
- Sylvan Lake: The Big Jig Ice Fishing Derby, Feb 13–15, 2027 (on the town's event list; details page not opened). Winter Village lights run nightly 5 to 9 pm with pier light shows at 6, 7 and 8 pm, but the season end date isn't posted.
- Red Deer Rebels Family Day home game, Feb 15, 2027 (Westerner Park list); not checked for family promotions.
- RDSO "Runway 2 the Holidays", Dec 20 at 4 pm, Sky Wings Aviation Academy; not checked for suitability or tickets.
- Tourism Red Deer listings: Winterlust Family Carnival & Movie Night (Bo's Bar and Stage, Dec 13); Parkland Garden Centre ice sculptures; downtown light displays through mid-January.

**Process notes:**
- The WebFetch service hit its shared hourly cap near the end, so a few planned checks (Olds/Didsbury libraries, Markerville, ACRM) were not done.
- Ordinary web search finds aggregator pages (allevents, todocanada, familyfuncanada) far more often than host pages for this region. The host pages above were found by going to each organisation directly, by Hockey Alberta's news feed, and through Tourism Red Deer's tribe API as a lead list.

## Calgary, Edmonton and mountain parks

### Source map
| Organisation | Town | Category | Calendar URL | Platform | Feed | Posting horizon | Notes |
|---|---|---|---|---|---|---|---|
| TELUS Spark Science Centre | Calgary | Science centre | https://www.sparkscience.ca/events ; camps: https://www.sparkscience.ca/for-kids/camps/pd-day-camps | Prismic (headless) | manual – no feed | Camps posted to May 2027; events page thin | Home-ed admission $15 + GST per student, $13 + GST per adult, booked by phone a day ahead (kb.sparkscience.ca/home-education-bookings). No winter-break camp dates posted. Spark After Dark is 18+ (skip). |
| Wilder Institute/Calgary Zoo | Calgary | Zoo | https://www.calgaryzoo.com/events/ | WordPress (custom events, not The Events Calendar) | manual – /wp-json/tribe/… returns client error | Dec–Jan only (4 events) | ZOOLIGHTS Nov 13 2026 – Jan 3 2027, closed Dec 25. Winter day hours 10–5:30 to Feb 12. |
| Heritage Park Historical Village | Calgary | Living history | https://heritagepark.ca/events/ | WordPress + The Events Calendar | **tribe https://heritagepark.ca – tested 2026-12-13, 31 events in window** (?ical=1 gave client error to our fetcher) | ~3 months | Feed mixes adult programs (murder-mystery nights, Love, Sex & History tours, lectures, teas) – skip regex given. |
| Studio Bell (National Music Centre) | Calgary | Music museum | https://www.studiobell.ca/whats-on | Custom; tickets purchase.nmc.ca | manual – /events fails; no feed | Only adult concerts posted for window | Family Day (free admission, usually third Monday of Feb) page is undated – 2027 not announced. Winter Weekends (December Sunday choirs) page undated. |
| The Confluence Historic Site & Parkland (Fort Calgary) | Calgary | History site | https://www.theconfluence.ca/events | Squarespace | squarespace **untested** – ?format=json blocked by robots.txt to our fetcher; per-event ?format=ical links exist | To Dec 18 only | Site in winter closure after Dec 13. Test the squarespace feed from the scanner itself. |
| Inglewood Bird Sanctuary and Nature Centre | Calgary | Nature centre (City) | https://www.calgary.ca/parks-rec-programs/nature/free-nature-activities.html | calgary.ca (AEM) + City registration | manual | No winter dates posted | Only summer drop-ins listed. |
| Calgary Central Library / Calgary Public Library | Calgary | Library | https://www.calgarylibrary.ca/events-and-programs/events ; programs: /events-and-programs/programs | Silverstripe (own site); BiblioCommons only for catalogue | **No feed.** BiblioCommons gateway (libraries/calgary/events/search) tested 2026-12-13: valid JSON, 0 events – CPL does not use BiblioCommons Events | Program pages show no session dates | Session dates render client-side; needs browser. Illustrator-in-residence exhibit at Central Dec 3 – Jan 31 (year not stated). |
| The Hangar Flight Museum | Calgary | Aviation museum | https://thehangarmuseum.ca/upcoming-events | Drupal | manual | Next homeschool day only | Homeschool Day Jan 29 already listed (confirmed). Closed Dec 21–26 and Jan 1. Family Day 2027 not posted. |
| The Military Museums | Calgary | Museum | https://themilitarymuseums.ca/events | Custom | manual | to Feb 2027 | Family Day Feb 15 2027. Closed Dec 25–26, Jan 1. |
| Lougheed House | Calgary | Historic house | https://www.lougheedhouse.com/events | Squarespace + CiviCRM registration | not tested (no ics link found) | December only | Mostly adult programs (teas, wreaths, candlelight tours). |
| Glenbow Ranch Park Foundation | Cochrane | Provincial park | https://grpf.ca/events/ | WordPress + The Events Calendar | **tribe https://grpf.ca – tested 2026-12-13, 1 event; ical https://grpf.ca/events/month/?ical=1 also returns VCALENDAR (1 VEVENT)** | Sparse in winter | Only event (Park Talk Dec 16) is sold out. Summer camps/bike programs post here. |
| Friends of Fish Creek Provincial Park | Calgary | Provincial park | https://friendsoffishcreek.org/events/ | WordPress + The Events Calendar | **tribe https://friendsoffishcreek.org – tested 2026-12-13, 3 events** | Monthly | All 3 in window are adult-leaning soundwalks; "Get to Know Nature" family events appear in other seasons. Alberta Parks' own Fish Creek school programs are not public events. |
| Royal Alberta Museum | Edmonton | Museum | https://royalalbertamuseum.ca/whats-on (empty); events live on homepage + /node/NNNN pages | Drupal 11 | manual – no feed | ~2 months | Closed Mon & Tue except holiday Mondays. Family Day free admission confirmed (annual). The "family winter drop-in" page is from 2023 (stale). |
| TELUS World of Science – Edmonton | Edmonton | Science centre | https://telusworldofscienceedmonton.ca/events/ (client error) | Custom | manual | — | **Closed; homepage says it reopens January 23** (news coverage says the reopening was pushed to 2027). Home School Days: "Stay tuned for future dates." |
| Fort Edmonton Park | Edmonton | Living history | https://www.fortedmontonpark.ca/events/calendar | Custom | manual – no feed | Season to Apr 2027 | Winter: only the Indigenous Peoples Experience (weekends) and Winter Wagon Rides (Nov 15 – Feb 27; nights not listed; wagon page still shows 2025-26). |
| Muttart Conservatory | Edmonton | Conservatory (City) | https://www.edmonton.ca/attractions_events/muttart_conservatory/event-days | edmonton.ca (Drupal) | manual | Seasonal pyramid only | Wed 5–9 pm is adults only. Closed Dec 25. |
| Edmonton Valley Zoo / Valley Zoo Development Society | Edmonton | Zoo | https://www.edmonton.ca/attractions_events/edmonton_valley_zoo/event-days ; https://www.buildingourzoo.com/events/zoominescence/ | edmonton.ca; buildingourzoo.com WordPress | manual – buildingourzoo tribe endpoint client error | Through Jan 3 | Zoominescence tickets via City "move.learn.play" (not fetchable). |
| John Janzen Nature Centre | Edmonton | Nature centre (City) | https://www.edmonton.ca/attractions_events/john-janzen-nature-centre | edmonton.ca | manual | No dated events | Main page: open 9–4 daily, closed Dec 25 & Jan 1; drop-ins included with admission ($8 child). Several subpages still carry the 2025 flood-closure notice (stale). |
| Alberta Legislature & Visitor Centre | Edmonton | Government / heritage | https://www.assembly.ab.ca/visit/events | Custom | manual | Undated event pages | Family Day page is generic ("third Monday of February"); 2027 lineup not posted. Celebrate the Season (choirs in rotunda) undated. |
| Art Gallery of Alberta | Edmonton | Art gallery | https://www.youraga.ca/whats-on/calendar | Custom; tickets shop.youraga.ca | ics https://www.youraga.ca/public/ics/8567 – **returned binary to our fetcher, untested**; webcal link on calendar page | To Apr 2027 | Tours for Tots weekly; Free Entry Thursday already listed. |
| Stanley A. Milner Library (Edmonton Public Library) | Edmonton | Library | https://epl.bibliocommons.com/events | BiblioCommons Events | BiblioCommons gateway JSON works (branch code EPLMNA) – needs new scanner type | ~3 months | 347 events at Milner in window; mostly weekly storytimes. |
| Alberta Aviation Museum | Edmonton | Aviation museum | https://albertaaviationmuseum.com/events/ ; camps: /programs/camps/ | WordPress + Elementor + The Events Calendar | **tribe https://albertaaviationmuseum.com – tested 2026-12-13, valid JSON, 0 events in window** | Camps to Mar 2027 | Closed Mondays, Dec 25–26 and Jan 1; Dec 24 10–1. PD camps are on a static page, not in the feed. |
| Musée Héritage Museum / Art Gallery of St. Albert / Little White School (Arts and Heritage St. Albert) | St. Albert | Museum + gallery | https://www.artsandheritage.ca/ | Shopify | Shopify collection JSON works: https://www.artsandheritage.ca/collections/home-school-programs/products.json – needs new scanner type | To Mar 2027 | Both venues free admission; closed Dec 25 – Jan 1. Father Lacombe Chapel seasonal (closed). |
| Elk Island National Park | Fort Saskatchewan area | National park | https://parks.canada.ca/pn-np/ab/elkisland/activ/calendrier-calendar | Parks Canada (JS calendar) | manual – renders "0 upcoming events" without JS | — | Winter activity pages undated. |
| Ukrainian Cultural Heritage Village | Lamont County | Living history | — | — | manual | — | Seasonal site; no winter public events found. |
| Strathcona Wilderness Centre | Strathcona County | Nature centre | https://www.strathcona.ca/recreation-events/festivals-and-events/event-calendar/ | Trumba (county) | Trumba – webName not exposed in fetched HTML; would be ical at https://www.trumba.com/calendars/WEBNAME.ics once found | — | No dated winter events found on SWC page. |
| Canmore Nordic Centre Provincial Park | Canmore | Provincial park | https://albertaparks.ca/parks/kananaskis/canmore-nordic-centre-pp/events/events/ | Alberta Parks | manual | Updated Nov 3 2026 | Only races in window (AB Cup Dec 19–20, Ski for Light Jan 25–29, CalforEx Cup Feb 20–21); Spirit North festival is private. |
| Cave and Basin National Historic Site | Banff | National historic site | https://parks.canada.ca/lhn-nhs/ab/caveandbasin/activ | Parks Canada | manual | — | Calendar is JS-only. |
| Whyte Museum of the Canadian Rockies | Banff | Museum | https://www.whyte.org/events ; https://book.whyte.org/Events.aspx?display=events | Wix + separate booking site | manual – booking site client error | — | |
| Banff & Lake Louise Tourism – SnowDays | Banff / Lake Louise | Festival | https://www.banfflakelouise.com/events/snowdays | Custom | manual | Full 2027 schedule posted | SnowDays Jan 21 – Feb 7 2027. Banff & Lake Louise Tourism produces the festival, so its pages are the host pages. |
| Chinook Blast | Calgary | Festival | https://www.chinookblast.ca/ ; https://www.visitcalgary.com/chinook-blast | Custom | manual | 2027 schedule partly posted (some placeholder listings) | Jan 29 – Feb 15 2027 at Eau Claire Plaza; free. |
| Deep Freeze: A Byzantine Winter Festival (Arts on the Ave) | Edmonton | Festival | https://www.deepfreezefest.ca/ | Custom | manual | Dates posted | Jan 16–17 2027; hours not yet posted. |
| Silver Skate Festival | Edmonton | Festival | https://silverskatefestival.org/ | — | manual | Host site shows 2020 content; www. gives client error | 2027 dates not confirmable on host site. |
| Ice on Whyte → Activate Arts Alberta | Edmonton | Festival | https://activateartsab.ca/ | WordPress | RSS https://activateartsab.ca/feed/ (not tested, news only) | — | Ice on Whyte no longer runs under that name; its successor Chiseled is biannual and returns **January 2028** – no 2027 ice festival. |
| City of Edmonton festivals & attractions calendar | Edmonton | Civic calendar | https://www.edmonton.ca/attractions_events/schedule-festivals-events | Trumba embed | manual – robots.txt unreadable to fetcher; Trumba webName unknown | — | Family Day page on edmonton.ca still shows 2026. |
| Citadel Theatre | Edmonton | Theatre | https://citadeltheatre.com/ ; tickets secure.citadeltheatre.com | Custom (Tessitura-style) | manual | Full season | Annie (Jan 30 – Mar 7) matches existing entry; relaxed performance Sat Mar 6 1:30 pm, ASL Tue Mar 2 7:30 pm. |
| StoryBook Theatre | Calgary | Family theatre | https://www.storybooktheatre.org/ | Squarespace-style | not tested | Full season | |
| Winspear Centre (ESO) | Edmonton | Concert hall | https://www.winspearcentre.com/events | JS listings | manual | — | Listings failed to load; existing ESO kids entries not re-verified. |

### Other working feeds (need a new scanner type)
- **Edmonton Public Library – BiblioCommons gateway JSON.** `https://gateway.bibliocommons.com/v2/libraries/epl/events/search?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&locations=EPLMNA&limit=100` (Stanley A. Milner = EPLMNA). Returns JSON with `events.results` plus an `entities.events` map; tested 2026-12-13 (347 Milner events in window). A `bibliocommons` scanner type would take library slug + branch code and page through results; filter out storytimes and adult/ESL programs by title or audience id. The same type already serves Red Deer (rdpl). Calgary (slug `calgary`) returns 0 – CPL does not use it.
- **Arts and Heritage St. Albert – Shopify collection JSON.** `https://www.artsandheritage.ca/collections/home-school-programs/products.json` (also other collections, e.g. art-history-classes). Dates live inside product titles/body_html, not structured fields, so a scanner would need date parsing from text. Tested 2026-12-13, 6 products with Jan–Mar 2027 sessions.
- **Art Gallery of Alberta ics** `https://www.youraga.ca/public/ics/8567` – served as a binary download to our fetcher; likely a normal .ics. Add as `ical` once the scanner confirms BEGIN:VCALENDAR.
- **The Confluence (Squarespace)** `https://www.theconfluence.ca/events` – squarespace type; robots.txt blocked our fetcher, so untested. Site is in winter closure, so expect few events until spring.
- **Strathcona County / City of Edmonton – Trumba.** Both embed Trumba calendars. Trumba exposes `https://www.trumba.com/calendars/WEBNAME.ics` (ical) and RSS once the webName is read from the embed script in a browser.

### New places needed
- **Little White School** – St. Albert (2 Madonna Drive). https://www.artsandheritage.ca/ – A restored 1940s two-room schoolhouse run by Arts and Heritage St. Albert; hosts holiday drop-ins and school programs.
- **Deep Freeze Festival site (118 Avenue, Alberta Avenue District)** – Edmonton, 118 Ave between 90 and 95 St. https://www.deepfreezefest.ca/ – Street site of Deep Freeze: A Byzantine Winter Festival (Arts on the Ave), mid-January. Could instead be named "Deep Freeze: A Byzantine Winter Festival" as a seasonal place.
- **Eau Claire Plaza** – Calgary (downtown, by Prince's Island Park). https://www.chinookblast.ca/ – New home of Chinook Blast from 2026, with lagoon skating; markets at the Calgary Chinese Cultural Centre next door.
- **Banff Central Park** – Banff. https://www.banfflakelouise.com/events/snowdays/play-zone – Town park that hosts the free SnowDays Play Zone.
- **Bear Street, Banff** – Banff downtown. https://www.banfflakelouise.com/events/snowdays – Pedestrian street that hosts SnowDays snow sculptures, Weekend of Wonder and the Art of Ice carving competition.
- **Fairmont Chateau Lake Louise grounds** – Lake Louise. https://www.banfflakelouise.com/events/snowdays/ice-magic – Site of Ice Magic (ice sculpture display); access is limited to guests of participating Lake Louise hotels and local residents.

### Gaps / manual checks
**Closures and corrections that affect existing listings or trip planning**
- **TELUS World of Science – Edmonton is closed until January 23** (host homepage; news reports say the reopening slipped to 2027). Any place card or suggestion for Dec 13 – Jan 22 should say closed.
- **John Janzen Nature Centre**: main page says open daily 9–4, but its drop-in, programs and other subpages still show the 2025 flood-closure notice. Treat as open, but confirm before promoting events.
- **Ice on Whyte** no longer runs; successor Chiseled returns January 2028. Do not list an Ice on Whyte event for 2027.
- **The Confluence (Fort Calgary)** is in winter closure from Dec 14.
- **Royal Alberta Museum** is closed Mondays and Tuesdays except holiday Mondays (Family Day free admission confirmed; existing entry OK, but the 10:00–16:00 times are not shown on the hours page).
- Hangar Flight Museum closed Dec 21–26 and Jan 1; Military Museums closed Dec 25–26 and Jan 1; Alberta Aviation Museum closed Mondays, Dec 25–26, Jan 1.

**Existing events checked**
- Homeschool Day (Hangar, Jan 29): confirmed.
- Homeschool History (Musée Héritage, Jan 20): confirmed; the same series also runs **Feb 17 (Exploring Archaeology)** – added above – and Mar 17 (Butter + Biscuits, just outside the window). Consider merging into the existing entry.
- Homeschool Days (Alberta Aviation Museum, Mar 25): outside window, not rechecked.
- Annie (Citadel, Jan 30 – Mar 7): run confirmed.
- StoryBook Theatre: Frozen run (Nov 20 – Jan 16) confirmed. **Oliver! runs Feb 26 – Mar 21** (existing entry stops at Mar 20) and **The Little Mermaid runs May 21 – Jun 20** (existing entry stops at May 30) – worth re-checking performance dates.
- Military Museums Family Day: the listing carries an "18+ Only" tag that contradicts its own "all ages" description. Likely a template error; confirm with the museum (403-410-2340) before featuring for families. Ticket price not shown.
- Winspear Centre (ESO kids series, Musical Mornings) and Calgary Phil Sundays for Kids: listings did not load; not re-verified.

**Could not confirm (worth a manual look)**
- Studio Bell Family Day 2027 (annual free-admission day; 2027 date and lineup not posted) and Winter Weekends (December Sunday choirs; year not stated).
- Silver Skate Festival 2027 (Edmonton, usually around Family Day): host site shows only 2020 content; no 2027 dates confirmable.
- Fort Edmonton Park Winter Wagon Rides (Nov 15 – Feb 27; 6 and 7 pm; adults $27, youth 3–10 $12): which nights run is not listed, and the wagon page still shows 2025-26 dates.
- Alberta Legislature Family Day: page is undated and the performer lineup may be last year's; entry kept with no times. Celebrate the Season (holiday choirs) undated.
- TELUS Spark: no winter-break camps or Family Day event posted; homeschool admission by phone only.
- Calgary Zoo: no Family Day or homeschool programs posted; ZOOLIGHTS prices are dynamic.
- Calgary Public Library: program sessions load client-side (e.g., "Buggy, it's cold outside!" ages 6–12 has no dates in the HTML). Needs a browser pass; no feed.
- Edmonton Public Library: only winter-break specials at Milner were pulled; Family Day (Feb 15) and other branches not checked. The gateway JSON is the efficient route.
- Elk Island National Park and Cave and Basin: Parks Canada calendars are JavaScript-only; no winter programs could be read.
- Inglewood Bird Sanctuary: no winter public programs posted on calgary.ca.
- Whyte Museum: booking site would not load.
- Strathcona Wilderness Centre and City of Edmonton civic calendar: Trumba embeds; webName needed to test ics.
- Ukrainian Cultural Heritage Village: seasonal; nothing in window.
- Canmore Nordic Centre: only races; Banff SnowDays covers the mountain-parks family events.
- Muttart / Valley Zoo Family Day 2027: edmonton.ca Family Day page still shows 2026.
- Confluence "Elf (2003) | Season's Screenings" Dec 13 2 pm at Burnswest Theatre: price and venue relationship unclear; not added.

## Markets and venues (added Dec 2026)
Markets are their own kind of place (`ty:"market"`, the Markets chip). Recheck summer markets in April for 2027 dates; Sylvan Lake's one-day winter market (Feb) in January.
- **In the scanner:** Cow Palace, Olds Regional Exhibition (tribe; mostly livestock sales, so only/skip regexes keep markets, rodeos and family events).
- **By hand:** Westerner Park calendar (Westerner Days 2027 dates not out yet), Southern and Northern Alberta Jubilee Auditoriums.
- **Facebook-only:** The Market at Red Deer, Rocky Mountain House, Wetaskiwin, Ponoka (Christmas markets, Market on Main), Crossfield.
- **Not yet added:** Millarville (left out: no exact location, and far), Innisfail, Airdrie, Drumheller, Edmonton markets (Bountiful, Downtown, 124 Grand, City list), Salisbury (Sherwood Park), Camrose's Rose City and Mirror Lake markets, Calgary community markets (Bearspaw, Cambrian Heights, Cranston, Dalhousie, Haysboro), Strathmore; BMO Centre / Stampede Park, Edmonton EXPO Centre, and the Camrose, Ponoka, Stettler, Wetaskiwin, Rocky Mountain House and Drumheller grounds; Stampede and K-Days 2027 dates.

## Dec 23: shared library sites, and calendars still to add
- **New feed type `mugo`** reads the event pages of the shared Alberta library site design. In: Thorsby, Drumheller, Nanton, Duffield (with Entwistle, Keephills, Tomahawk, Wabamun). About 30 libraries use that design; test each `/Events` page for `mugo-calendar-event-details` and add the ones that have it (Okotoks does).
- The public-calendar survey (`tools/research-public-calendars-2026-12-23/`) has 13 tier 1 calendars for Alberta, plus tier 2. None tested yet: `apply.js --region reddeer --tier 1`.

## Dec 23: tier 1 and the shared library sites added (70 feeds now)
- The `mugo` reader works on most Marigold, Yellowhead, Northern Lights and Chinook Arch library sites; those with upcoming events are in the feed list.
- **Closure banners:** these calendars keep listing weekly programs through holiday closures. Read the banner on the event page before adding (Dec 23: Rich Valley closed to Jan 5, Strathmore to Jan 1, Wainwright to Jan 3).
- **Not listed places, leads only:** the town calendars of Beaumont, Leduc (New Year's Eve fireworks), Coronation and Hardisty, and Eagle Point park.
- **Dropped:** Standard (Google 404), Museum of the Highwood (robots.txt), City of Chestermere (401, recorded as refused), Beaumont library's /Events (404), and calendars with nothing upcoming.
