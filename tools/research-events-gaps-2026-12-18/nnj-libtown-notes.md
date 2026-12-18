# North Jersey: libraries and town calendars, gap research (Dec 18, 2026)

Scope: public libraries within about 45 minutes of Kinnelon already in the places list, Boonton Holmes, and 20 town/municipal calendars. Window Dec 19, 2026 to Jan 31, 2027. Every event was checked against ref/nnj-events.txt; nothing here duplicates an existing row.

Files:
- nnj-libtown-ready.json: 54 events, hosts already in the places list.
- nnj-libtown-needplace.json: 5 events whose hosts need a new place.
- nnj-libtown-newplaces.json: 3 new places (no pins: Nominatim refused the fetch service via robots, so all are "needs pin").
- nnj-libtown-feeds.json: 9 feed records (1 new tested municipal feed, 5 re-checks of library feeds, 3 untested municipal CivicPlus feeds).

The fetch service hit its hourly cap near the end, so a few planned reads were not done (listed under "Not finished").

## Important finding: residents-only events already on the site

RULES say to skip residents-only programs. These rows are already in nnj-events.txt and their own pages say they are restricted:
- **Wayne Public Library, all children's programs** (18 rows, including the Winter Story Times, Lego Lab, Pokemon Meet Up, Stuffed Animal Checkup, American Girl party). The programs page says: "Children's Programs are open to Wayne residents only." Even the Noon Year's Eve concert is "Open to Wayne children of all ages."
- **Franklin Lakes Public Library, Storytime with Miss Jen**: "Franklin Lakes residents ONLY." (Snow Monster Plush and Jiggly Wiggly give residents priority only; those are fine.)
- **Butler Public Library, LEGO Club: Snowman Kit (Jan 11) and Snowman Wreath (Jan 25)**: "Butler Residents Only."
- **Ridgewood Public Library**: every winter children's program says "Open to Ridgewood Library cardholders" (Morning Stories, Maker Mondays, Bilingual Storytime, yoga, World Explorers, I Survived Book Club, Wise Wonder). The existing Ridgewood rows (Family Movie Matinees, "All welcome") are fine; nothing new was added from Ridgewood.
Recommend removing or flagging the Wayne, Franklin Lakes storytime and two Butler rows.

## Libraries: what I read, added, skipped

| Library | Source read | Added | Skipped / notes |
|---|---|---|---|
| Pequannock | Engaged Patrons Jan + Dec (audience=c), event pages | 3: Open Play Chess (Jan 5, monthly; only Jan date posted), Cursive Writing grades 4+ (Jan 20, 27 of 5 sessions), Wood Painting (Jan 14) | Craft-kit pickups, Winter Reading log (not events), Jeff Kinney virtual talk (online). Dec items already listed |
| Lincoln Park | Engaged Patrons Jan + Dec | 12: Kids' Crochet, Toddler Time (4 Weds), Baby Book Time, Snow Story & Craft, Felt Board Story Time, Playdough Club, Crafty Cooking, Hibernation Story & Craft, LEGO Club, Popsicle Stick Snowflakes, Penguin Pillows, Styrofoam Snowmen. 8 are weekday 4:30-5 pm | Dec rows already listed. February not posted |
| Rockaway Township | Engaged Patrons Jan + Dec | 11 (mostly morning series: storytime, Babytime, Play-doh, Toddler Art, Exploration Stations, Music & Movement, Busy Builders; plus STEM Ice Cream and Family Story & Craft at 6 pm) | Picatinny Kindergarten (registration event), Red Cross babysitting course ($50 deposit, 11-15). All January events at Main; Hibernia branch had none |
| Madison | Engaged Patrons Jan + Dec | 5: Baby Time and Rhyme Time (Tuesdays Jan 5-26), Thursday Tales: Mittens (Jan 14, 4 pm), 3D Design Club (Jan 13), Friday Fact Finders: Penguins (Jan 29, 4 pm) | College-cost Zoom talk; nothing Dec 19-31 in the kids view |
| Morristown & Morris Twp | LibCal JSON (Events for Kids) | 3: Children's Room Scavenger Hunt (daily Dec 19 - Jan 3 and Jan 11-24, no times), 2nd-3rd and 4th-5th grade book clubs | Storytimes, LEGO, Stay and Make, Stories & Cuentos already listed. Calendar shows nothing Jan 4-10 |
| Morris County Library | Children's programs page + 3 event pages | 3: LEGO Club (Sat Jan 16, Feb 6, Mar 20, 10-12), Paws for Reading (Thu Jan 21, Feb 18, Mar 18, 3:30-4:30), Preschool Storytime with Mr. Laurence (Tuesdays from Jan 26) | Winter Bingo Reading Challenge (not an event) |
| Wyckoff | BCCLS LibCal JSON (both parts) | 5: Toddler Tales (Mon and Fri), Rhyme Time (Tue/Wed), Rocket Science Drop-In (Jan 12, 4-5), Little Learners (Wed 4-4:30) | Thursday "Little Learners" 10 am has no description/ages (left out). Monday Movies (no audience listed). Polmander, Graphic Novelist, Owls & Lions, Snow Globe already listed |
| Oakland | BCCLS LibCal JSON | 1: Children's Yoga (Dec 19) | Minecraft workshop full; craft-to-go; Scout troop room bookings; teen/tween rows; everything else already listed |
| Franklin Lakes | BCCLS LibCal JSON | 0 | Only grab-and-go and existing rows |
| Montclair | BCCLS LibCal JSON (audience 1123) Dec 19 - Jan 15, then day pages Jan 16, 20, 21, 23, 25, 27 | 3 ready (Family Storytime Wed 2 pm Jan 6-27; Homeschool Open House Jan 5, hs; Lunar New Year special storytime Jan 23) + 3 needplace at the Bellevue Avenue Branch (Color Jam Mondays, Paperbook Pals book club, Spanish music lapsit) | Preschool Fair (for parents), Reading Specialist (adults), Period Party (left out as not a family outing; ages 7-14, Jan 9 2:30, if wanted). Afternoon Storytime Thu 3 pm at Bellevue looks like the same slot as the existing Mr. Michael's Thu 3 pm row. Days Jan 15, 18, 19, 22, 26, 28-30 not read (fetch cap) |
| Ringwood | Tribe JSON (Dec) + month view Jan | 4: Chess Club (Jan 12), Tween Squishy Trading (Jan 15), Tween Book Talk (Dec 22, Jan 19), Read to Winky (Jan 26) | Math tutoring, Tween Advisory Board, Film Friday "The Breadwinner" (no audience stated), YA/adult rows. "+1 more" entries on Jan 11 and 20 were hidden in the month view |
| West Milford | Children's category list | 2: Winter Scavenger Hunt (Dec 19-31), Creative Writing Lab (Dec 28) | January not posted yet (feed already in event-feeds.json from Dec 13) |
| Butler | Children's programs page | 1: Pizza & Paint (Jan 8, ages 11-14) | Contests (Book in a Jar, purple purse). Rest already listed |
| Randolph | Tribe JSON Jan + Dec | 1: Chapter Chats grades 3-4 (Jan 11) | Everything else already listed; take-and-make kits |
| Kinnelon | Assabet calendar + kinnelonlibrary.org/children/ | 0 | Assabet pages still fail for the fetch service (client error). 36 rows already exist |
| Jefferson | Assabet | 0 | Same Assabet failure; 19 rows already exist |
| Montville, Mahwah, Parsippany (+ branches), Chathams, Sparta | LibraryMarket | 0 | librarycalendar.com blocks the fetch service (robots). chathamlibrary.org/kids has no schedule text. Existing rows came from elsewhere |
| Wayne | programs page | 0 | Residents only (see above) |
| Ridgewood | children's services page | 0 | Cardholders only (see above) |
| Pompton Lakes | calendar page, children's programs page | 0 | Calendars are embedded Google/Burbio (not readable). Winter session Jan 11 - Mar 19; storytimes already listed |
| Riverdale | library events page + its Eventbrite collection and organizer page | 0 | Nothing posted after Dec 17 for kids; library says a new registration calendar is "coming soon". Recheck early January |
| Bloomingdale | /kids and /whats-happening (Wix) | 0 | No dates in page text; programs (Kids Yoga at Fireman's Hall, monthly Art Class) are on SignUpGenius |
| Denville | children's take & makes page | 0 | Winter storytime schedule is an image; events on Eventbrite, open the Friday before. Evening storytimes "two per month on select Monday nights at 6:00 pm" (no dates) |
| Boonton Holmes | home page | 0, no place added | Only a stale summer cached copy loaded; no current calendar found. Not added as a place |

## Town and municipal calendars (source list)

| Town | Calendar URL | Platform / feed | January family events found |
|---|---|---|---|
| Kinnelon | https://www.kinnelonboro.org/cn/eventscalendar/index.cfm?tpid=8663&vm=1&vy=2027 ; rec https://www.kinnelonboro.org/cn/webpage.cfm?tpid=18128 | "cn" ColdFusion CMS, events load by script; no feed | None readable. Winter rec is registered sports (wrestling, Colts clinic). Winter Wonderland was early December |
| Butler | https://www.butlerborough.com/cn/EventsCalendar/index.cfm?DID=2606 | cn CMS (Butler Museum calendar); empty in fetch; no feed | None |
| Riverdale | https://www.riverdalenj.gov/Calendar | script-loaded; meetings only; no feed | None |
| Pequannock | https://peqtwp.org/calendar.aspx?view=month&CID=14 ; https://www.peqtwp.org/242/Activities-Events | CivicPlus (Main Calendar CID 14; also Parks and Recreation, Senior House calendars). iCal pattern in feeds file, untested | None (next dated event Apr 10 cleanup) |
| Pompton Lakes | not found on an official site (search returned only aggregators) | n/a | Not reached |
| Bloomingdale | https://www.bloomingdalenj.net/cn/webpage.cfm?tpid=13055 ; rec registration https://parksrec.egov.basgov.com/bloomingdalenj/Search?TagId=725 | cn CMS + BAS rec registration | Only paid multi-week programs: Drama Club Wed Jan 6 - Feb 3 4-5 pm ($75, grades 3-8, Fire Hall) and Ski/Snowboard Club to Campgaw (closed). Not added (classes, not events) |
| Lincoln Park | https://www.lincolnpark.org/calendar.aspx?CID=23 ; rec https://www.lincolnpark.org/188/Recreation | CivicPlus (CID 23); untested | Only Zumba (adults). Winter Wonderland/Santa events are early December |
| Wayne | https://waynetownship.com/calendar-and-events/ | Trumba embed (script); no feed URL found | None readable; rec page lists clinics/camps only |
| West Milford | https://westmilford.org/cn/webpage.cfm?TPID=1783 ; January calendar PDF https://www.westmilford.org/FCpdf/January%202027%20Calendar-R1.pdf ; open gym https://www.westmilford.org/cn/EventsCalendar/?tpid=18943 | cn CMS + PDFs | January PDF is senior programs only. Kids classes (Bob Ross painting, sewing/doll making, soccer squirts) are registered classes |
| Ringwood | https://www.ringwoodnj.net/ (calendar.aspx failed) | custom CMS, PDF senior calendars | None found |
| Montville | http://montvillenj.org/calendar.aspx?view=month&CID=0 | CivicPlus, iCal subscribe page https://montvillenj.org/iCalendar.aspx | December shows only 55+ programs; January not shown |
| Boonton | https://www.boonton.org/calendar.aspx | CivicPlus (Main Calendar CID 14), https://www.boonton.org/iCalendar.aspx | Only Boonton Historical Society museum open hours (Dec 20, 1-4); not a kids event |
| Denville | https://www.denvillenj.gov/calendar.aspx (redirect from denvillenj.org) | failed to load for the fetch service | Not read. Lead only: a Denville Polar Plunge at Cook's Pond appears on runsignup (fundraiser, not added) |
| Morristown (town) | https://www.townofmorristown.org/calendar ; rec https://www.townofmorristown.org/activities | Catalis; news RSS only | None; winter rec is paid classes (Code Ninjas etc.) and a basketball league (non-residents +$10) |
| Morristown Partnership (downtown) | https://www.morristown-nj.org/event-category/morristown-partnership-events/ | WordPress, no feed | **Christmas Festival at the Morristown Green, Dec 19-20, noon-7 (added, needs place)** |
| Morris Township | https://morristwp.com/1252/16024 ; https://morristwp.com/calendar.aspx | no feed; December says "no published events" | None |
| Parsippany | https://www.parsippany.net/Departments/recreation-department | calendar.aspx failed; programs via ActiveNet | None found |
| Oakland | not found (oakland-nj.org search returned nothing) | n/a | Not reached |
| Franklin Lakes | not found (search returned only aggregators) | n/a | Not reached |
| Jefferson | https://www.jeffersontownship.net/Calendar.aspx (calendars: Camp Jefferson, Community Events, Recreation Dept, Teen Scene...) | CivicPlus; CIDs not visible | None; Camp Jefferson Holidays and Winter Stroll are early December |
| Rockaway Township | https://www.rockawaytownship.org/calendar.aspx?CID=27 (Community Services), CID 14 Main | CivicPlus | None (December shows health clinics only) |
| Randolph | https://randolphnj.org/Calendar.aspx ; https://randolphnj.org/400/Special-Events | CivicPlus, **iCal tested (39 events)** | **Newsies Jr. at Brundage Park Playhouse Dec 19-20 (added, needs place)**. Chunky Blanket Workshop Jan 23 12-4 (no ages; not added). Eggstravaganza Mar 20 |

Town takeaway: in this area, January municipal calendars are nearly empty of open family events. Town rec departments run registered classes and leagues, and their festivals are in early December (tree lightings, Santa) and spring. Towns are worth keeping as leads for March-December, not for January.

## Not yet posted / recheck dates
- MLK Day (Jan 18, 2027) family service events: no 2027 lists posted yet (NJ state MLK list and Morris County HRC page still show 2026). Recheck about Jan 5.
- West Milford library January: not posted (feed will catch it).
- Riverdale library winter session: not posted.
- Montclair Jan 15, 18, 19, 22, 26, 28, 29, 30: not read (fetch cap); the BCCLS feed will carry them.
- Pequannock chess is monthly but only Jan 5 is posted; Cursive Writing's other sessions are not dated.

## Not finished (fetch service hourly cap reached)
Montclair day pages listed above. No other source was left half-read.

## Gaps I could not fill
- Weekday afternoons in the closest ring (Kinnelon, Butler, Riverdale, Bloomingdale, Pompton Lakes, Boonton) stay thin: Kinnelon/Jefferson Assabet and the LibraryMarket libraries cannot be read by the fetch service, Bloomingdale/Denville/Pompton Lakes publish schedules only in images or embedded widgets, and Riverdale has nothing posted.
- New weekday-afternoon (12-5) rows from this pass: Lincoln Park (8 at 4:30-5), Wyckoff (Rocket Science, Little Learners x3), Madison (Thursday Tales, Fact Finders, 3D Design), Morris County Library (Paws for Reading), Montclair (Family Storytime Wed 2 pm x4), Pequannock (Chess, Wood Painting), Randolph (Chapter Chats), MMT scavenger hunt (all day).

## Small data notes
- Both scavenger hunts (Morristown & Morris Township, West Milford) are self-guided, all-day, no start time. I dropped Dec 25 and Jan 1 from their date lists even though the MMT calendar shows the hunt those days, because libraries are normally closed then; Dec 24 and Dec 31 are kept but hours may be short.
- Newsies Jr. also has a 7 pm show on Sat Dec 19; it is mentioned in the description rather than as a separate row.
