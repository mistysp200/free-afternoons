# Event research hand-off: North Jersey and Central Alberta (Dec 13, 2026)

Research only, on a side branch. Every event fact was read on the host's own page or its own data feed, never an aggregator.
Window: Dec 13, 2026 to Mar 13, 2027. Rebased on main at 653dd60 (games and Maine vacation-week events).
This folder is `tools/event-research-2026-12-13/` because `research/` is gitignored. It is working data: once its events and places are added and the source maps are copied into `tools/sources-nnj.md` and `tools/sources-reddeer.md`, delete the folder before publishing.

## What is on this branch
- `tools/events-scan.js`: adds the `nnj` region (`node tools/events-scan.js nnj`, also used by `--probe` filtering) and a per-feed
  `"floating": true` option that reads iCal times ending in Z as local time. Both NJ Audubon feeds need it: they stamp New Jersey
  local times with a Z, so without it every event reads five hours off.
- `tools/event-feeds.json`: a new `nnj` block (15 tested feeds) and 5 tested feeds in the empty `reddeer` block.
  12 of the NJ feeds point at hosts that are not places yet (libraries, The Growing Stage, Alstede, Lorrimer); the scanner will list
  their events as "host not a listed place" until the places are added. `node tools/check.js` passes on this branch.
- `tools/event-research-2026-12-13/` (this folder):
  - `nnj-events-ready.json` (33) and `reddeer-events-ready.json` (41): hosts already exist; `DRY=1 node tools/add-events.js` accepts them all.
  - `nnj-events-need-place.json` (106) and `reddeer-events-need-place.json` (14): add the host place first (list in the detail below).
  - Five Alberta events that main already lists were removed.

## Steps, in order
1. Read CLAUDE.md. Check `git log main` for anything newer than 653dd60 in `tools/events-scan.js` or `tools/event-feeds.json` and merge by hand if so.
2. Bring over the two tool files. Run `node tools/events-scan.js nnj` and `node tools/events-scan.js reddeer` from the PC; feeds were
   tested from a cloud fetcher, so confirm each loads. Then `--probe` the likely-but-untested ones named in the source maps
   (LibraryMarket libraries: Montville, Mahwah, Parsippany, Chatham, Sparta; Google Calendar feeds for Butler and Pompton Lakes;
   Squarespace sites Sterling Hill and Flat Rock Brook; The Confluence and Art Gallery of Alberta). Some only blocked the research fetcher.
3. Add the places in "New places needed" (tools/add-places.js, facts from each official site, drive times). North Jersey has no
   libraries, theaters, zoos or farms yet, so this unlocks most NJ events.
4. Add events: `DRY=1 node tools/add-events.js nnj/events.js nnj/places.js tools/event-research-2026-12-13/nnj-events-ready.json`, then
   for real; same for reddeer; then the need-place files once their places exist. Past dates drop out on their own.
5. Fix the existing Alberta entries listed below.
6. Write `tools/sources-nnj.md` and `tools/sources-reddeer.md` in the style of `tools/sources-maine.md`, from the source maps below.
7. `node tools/check.js`, preview, and publish only on All clear and the owner's yes.

## Worth building next (biggest gains)
- Scanner types for **BiblioCommons** (Red Deer and Edmonton public libraries), **Parkland Regional Library's JSON API**
  (every PRL member library, filterable by audience), **Engaged Patrons** (Pequannock, Lincoln Park, Rockaway Township, Madison:
  the richest kids' calendars near Kinnelon), and a page reader for **Morris County Parks** (the most valuable NJ family source; no feed).

## Rechecks with dates
- Mid-January: Family Day (Feb 15, 2027) at Reynolds-Alberta, Royal Tyrrell, Ponoka, Stettler, Studio Bell; Silver Skate 2027.
- As soon as posted: Morris County Parks January to March programs; NJ First Day Hikes; maple sugaring (Weis, Trailside, Great Swamp).
- By hand now: Kinnelon Public Library (its Assabet calendar blocked every fetch, so no Kinnelon events are here yet).
- Left out on purpose: Ice Magic at Lake Louise (tickets only for guests of participating hotels and local residents).

## Existing Alberta events to fix
- **MAGnificent Saturdays (MAG):** now titled "MAGSaturdays: [project]" each week; the museum's store lists $0 to $5. Rename and recheck the cost text.
- **StoryBook Theatre:** Oliver! runs Feb 26 to Mar 21 (entry ends Mar 20); The Little Mermaid runs May 21 to Jun 20 (entry ends May 30).
- **Homeschool History (Musée Héritage):** the series also runs Feb 17 (added below as its own entry; could be merged as an extra date) and Mar 17.
- **Military Museums Family Day:** the page tags it "18+ Only" while describing an all-ages day. Confirm with the museum before featuring it.
- **Red Deer Public Library storytimes** also run at a Collicutt Centre location that isn't a place yet.
- Nothing in the current list looks cancelled.


# Detail by research area

## North Jersey: libraries

### Source map

| Organisation | Town | Category | Calendar URL | Platform | Feed (type + URL + tested result) or "manual" | How often it posts / how far ahead | Notes |
|---|---|---|---|---|---|---|---|
| Kinnelon Public Library | Kinnelon | Library | https://kinnelonlibrary.assabetinteractive.com/calendar/upcoming-events/ (linked from kinnelonlibrary.org/calendar/) | Assabet Interactive | manual. Every Assabet page (month views like /calendar/2026-december/, event pages, upcoming-events) returned an error to the fetcher on 2026-12-13; no feed link found | Unknown for 2026-27 (2025 month pages showed a full month of storytimes and kids' crafts) | Home library and the biggest gap. Needs a person in a browser, or a scanner that can read Assabet HTML. Children's mailing list sign-up on kinnelonlibrary.org/children/ |
| Butler Public Library | Butler | Library | https://www.butlerlibrary.org/childrens-programs-ii/ ; https://www.butlerlibrary.org/calendar/ | WordPress + embedded Google Calendar (butlerlibrarynj@gmail.com) | ical candidate: https://calendar.google.com/calendar/ical/butlerlibrarynj%40gmail.com/public/basic.ics (not testable: Google blocks the fetcher via robots; the scanner may work). The children's page itself is the best source | Children's page already lists the whole winter session through March 2027 | Registration is by Google Forms; some programs are Butler residents only |
| Riverdale Public Library | Riverdale | Library | https://www.riverdalelibrary.org/upcoming-events-at-the-riverdale-public-library-nj | Squarespace site; events on Eventbrite organizer 121090277766 | manual / needs new scanner (Eventbrite organizer page https://www.eventbrite.com/o/121090277766; collections for children /cc/childrens-events-at-riverdale-public-library-nj-4826053). Site calendar is a picture | About 2 weeks ahead; 10 upcoming events on 2026-12-13, nothing after Dec 28 | Fall storytime session ends Dec 15/16; winter session not yet posted. Riverdale is a past dinosaur/space-rock show venue (summer 2026) |
| Pequannock Township Public Library | Pompton Plains | Library | https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998 | Engaged Patrons (WordPress site links to it) | Needs new scanner: month pages at EventsCalendar.cfm?SiteID=5998&thisMonth=M&thisYear=YYYY are plain HTML and read cleanly (tested Dec 2026, Jan, Feb, Mar 2027). No ics/RSS; only per-event "Add to Calendar" | 3+ months ahead (March 2027 already posted) | All events free. Best-covered library near Kinnelon |
| Pompton Lakes Public Library (Free Public Library of the Borough of Pompton Lakes) | Pompton Lakes | Library | https://www.pomptonlakeslibrary.org/calendar-of-events/ ; https://www.pomptonlakeslibrary.org/childrens-programs/story-time/ | WordPress + Google Calendar embeds | ical candidates (untested, Google blocks the fetcher): pomptonlakeslibrary@gmail.com plus children's calendars ebp5c2ni0i3hh2akmf5oiakrmo@group.calendar.google.com, dduob8uuofac27g3e9hc6sq9t4@group.calendar.google.com, ht3jlfaac5lfd6263ulfh4tql8@group.calendar.google.com (each as https://calendar.google.com/calendar/ical/ID/public/basic.ics) | Story time page has the full winter session | Winter storytime Jan 11 - Mar 19, 2027 |
| Bloomingdale Free Public Library | Bloomingdale | Library | https://www.bloomingdalelibrary.org/whats-happening ; /kids | Wix; storytime sign-ups on SignUpGenius | manual. Calendar page has no readable events; kids page has no dates | Unknown | Baby Storytime (0-2), Family Storytime (2-5), monthly Art Class with Miss Liana; dates only via SignUpGenius |
| Montville Township Public Library | Pine Brook | Library | https://montville.librarycalendar.com/ | LibraryMarket (LibraryCalendar) | ical candidate https://montville.librarycalendar.com/events/feed/ical — not testable (robots blocks the fetcher); montvillelibrary.org robots unreachable | Unknown | Note: montvillelib.org is NOT the library (spam site) |
| Boonton Holmes Public Library | Boonton | Library | https://www.boontonholmeslibrary.org/ | Unknown | manual. Site robots unreachable on 2026-12-13; only a stale cached copy | Unknown | |
| Denville Public Library | Denville | Library | https://www.denvillelibrary.org/library-calendar/ ; https://www.denvillelibrary.org/children/childrens-take-makes-and-events/ | WordPress The Events Calendar (adult) + Eventbrite (children) | tribe works (tested 2026-12-13, 16 events Dec 13 - Mar 13) but it carries ADULT programs only, so it is not listed in event-feeds.json. Children's events are on Eventbrite (organizer "Denville Library") | Kids events open for reservations Fridays at noon, about a week ahead | Holiday magic show (Dec 12) and Sunday Funday (Dec 13, sold out) already past/full. Winter storytime schedule is a picture |
| Morris County Library | Whippany | Library | https://www.mclib.info/Programs/Children | OpenCities (Granicus); registration via Eventbrite | manual / needs HTML scanner. No ics or RSS on event pages | 3 months ahead (March 2027 posted) | Strong special events. Cyber-incident banner (Nov 2026, Pillar Libraries) |
| Morristown & Morris Township Library | Morristown | Library | https://mmtlibrary.libcal.com/calendar/events-for-kids | LibCal (own instance) | ical works: https://mmtlibrary.libcal.com/ical_subscribe.php?src=p&cid=21894 (Events for Kids), tested 2026-12-13, 181+ events through 2027-04-13. Adults cid 19446, teens 21895. Also LibCal JSON: /ajax/calendar/list?c=-1&date=0000-00-00&perpage=48&page=1 | ~4 months ahead | Kids feed is mostly book clubs, LEGO Club and storytimes; no big shows posted yet |
| Parsippany-Troy Hills Public Library | Parsippany | Library | https://parsippany.librarycalendar.com/ | LibraryMarket | ical candidate https://parsippany.librarycalendar.com/events/feed/ical — robots blocks the fetcher; parsippanylibrary.org robots-disallowed | Unknown | Has held Lunar New Year celebrations in past years |
| West Milford Township Library | West Milford | Library | https://www.wmtl.org/events/category/childrens-events/list/ | WordPress The Events Calendar | tribe works: https://www.wmtl.org (tested 2026-12-13; children's category 11 events Dec 13-31). Also ical works: https://www.wmtl.org/events/?ical=1 (30 events, Dec 1-26) | Posts one month at a time; January 2027 empty so far | Domain is wmtl.org (not wmtpl.org) |
| Wayne Public Library | Wayne | Library | https://www.waynepubliclibrary.org/programs.html ; https://waynepubliclibrary.libcal.com/calendar?cid=16730 | LibCal (one combined calendar) | ical works: https://waynepubliclibrary.libcal.com/ical_subscribe.php?src=p&cid=16730 (tested 2026-12-13; 105+ events in the first 3 weeks alone, all ages mixed) | Month by month; winter storytime schedule PDF posted | Children's programs are for Wayne residents only. Winter Story Times Jan 18 - Mar 1, 2027 (registration opens Jan 4): https://www.waynepubliclibrary.org/images/pdf/kids/Winter_2027_Story_Time_schedule.pdf |
| Ringwood Public Library | Ringwood | Library | https://www.ringwoodlibrary.org/events/month/ | WordPress The Events Calendar | tribe works: https://www.ringwoodlibrary.org (tested 2026-12-13, events JSON returned) | 1-2 months ahead | Mostly clubs (LEGO, chess, Pokemon, D&D Jr.) and tutoring; no big shows posted |
| Oakland Public Library (NJ) | Oakland | Library (BCCLS) | https://bccls.libcal.com/calendar/oakland?cid=10316 | BCCLS shared LibCal | ical works: https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10316 (tested 2026-12-13, ~242 events through June 2027) | 6 months ahead | oaklandnjlibrary.org (oaklandlibrary.org is California) |
| Franklin Lakes Public Library | Franklin Lakes | Library (BCCLS) | https://bccls.libcal.com/calendar/franklinlakes | BCCLS shared LibCal | ical works: https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10284 (tested 2026-12-13, 102 events, 2026-11-12 to 2027-04-29) | Children's events posted only through Dec 29 | Storytime with Miss Jen is Franklin Lakes residents only |
| Ridgewood Public Library | Ridgewood | Library (BCCLS) | https://ridgewoodlibrary.assabetinteractive.com/calendar/upcoming-events/ ; https://ridgewoodlibrary.org/childrens-services/ | Assabet Interactive | manual. Assabet not readable; children's services page and winter brochure PDF are readable | Winter brochure covers Dec - Mar | Children's page says programs need a Ridgewood Library card unless noted; brochure does not repeat that. Confirm before listing as open to all |
| Mahwah Public Library | Mahwah | Library (BCCLS) | https://mahwah.librarycalendar.com/events/upcoming | LibraryMarket | ical candidate https://mahwah.librarycalendar.com/events/feed/ical — robots blocks the fetcher | Unknown | |
| Randolph Township Free Public Library | Randolph | Library | https://randolphlibrarynj.org/events/ | WordPress The Events Calendar | tribe works: https://randolphlibrarynj.org (tested 2026-12-13, events JSON returned through early Feb 2027) | ~2 months ahead | Site moved: randolphnj.org/library redirects to randolphlibrarynj.org (randolphlibrary.org is a different library) |
| Rockaway Township Free Public Library | Rockaway (Main + Hibernia branch) | Library | https://engagedpatrons.org/EventsCalendar.cfm?SiteID=6762 | Engaged Patrons | Needs new scanner (same Engaged Patrons HTML as Pequannock). Tested Dec, Jan, Feb pages | ~3 months ahead | Site is rtlibrary.org (rockawaytownshiplibrary.org robots unreachable) |
| Jefferson Township Public Library | Oak Ridge | Library | https://jeffersonlibrary.assabetinteractive.com/calendar/ | Assabet Interactive | manual | Unknown | |
| Lincoln Park Public Library | Lincoln Park | Library | https://engagedpatrons.org/EventsCalendar.cfm?SiteID=8153 | Engaged Patrons (Wix site) | Needs new scanner (Engaged Patrons HTML). Dec and Jan pages read cleanly; Feb not yet posted | ~1 month ahead; registration for January opened Dec 16 | All events free. Very active winter-break schedule |
| Wyckoff Public Library | Wyckoff | Library (BCCLS) | https://bccls.libcal.com/calendar/wyckoff | BCCLS shared LibCal | ical works: https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10344 (tested 2026-12-13, 135 events, to 2027-11-25) | Months ahead (adult); kids thinner | |
| Library of the Chathams | Chatham | Library | https://chathamlibrary.librarycalendar.com/ | LibraryMarket | ical candidate https://chathamlibrary.librarycalendar.com/events/feed/ical — robots blocks the fetcher | Unknown | |
| Madison Public Library | Madison | Library | https://engagedpatrons.org/EventsCalendar.cfm?SiteID=1689 | Engaged Patrons (WordPress site madisonnjlibrary.org) | Needs new scanner (Engaged Patrons HTML). Dec, Jan, Feb tested | ~3 months ahead | madisonpubliclibrary.org is Wisconsin |
| Montclair Public Library | Montclair | Library (BCCLS) | https://bccls.libcal.com/calendar/montclair?cid=10306 | BCCLS shared LibCal | ical works: https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10306 (tested 2026-12-13, 100+ events in first week alone; the audience filter is ignored in the ics) | Weeks to months ahead | Busy; needs a strong skip regex. ~40 min from Kinnelon |
| Sparta Public Library | Sparta | Library | https://spartapl.librarycalendar.com/events/list | LibraryMarket | ical candidate https://spartapl.librarycalendar.com/events/feed/ical — only a stale (Dec 2025) cached page was readable | Unknown | Has had winter-break STEM Saturdays and art carts in past years |

### Other working feeds (need a new scanner type)

1. **Engaged Patrons** (Pequannock SiteID=5998, Lincoln Park 8153, Rockaway Township 6762, Madison 1689). URL pattern `https://engagedpatrons.org/EventsCalendar.cfm?SiteID=N&thisMonth=M&thisYear=YYYY` (add `&audience=c` for kids). Plain server-rendered HTML; each event links to `EventsExtended.cfm?SiteID=N&EventID=ID`. No ics/RSS. A new scanner type that walks 3 month pages per site would cover four libraries within 15-25 minutes of Kinnelon, and these were the richest kids' calendars found.
2. **LibCal JSON** (any LibCal site): `https://SITE.libcal.com/ajax/calendar/list?c=CID&date=0000-00-00&perpage=100&page=1&audience=AUD&cats=&camps=&inc=0` returns JSON with `total_results` and `results`, and unlike the ics it honors the audience filter (e.g. Montclair children = audience 1123). Tested on mmtlibrary (c=-1, 242 results; also reveals every calendar id) and bccls (Montclair). Worth a scanner type because the BCCLS ics feeds mix in lots of adult programs.
3. **Eventbrite organizer pages** (Riverdale organizer 121090277766; Denville Library; Morris County Library uses Eventbrite for registration). Would need the Eventbrite API or HTML parsing.
4. **Assabet Interactive** (Kinnelon, Ridgewood, Jefferson): month pages `/calendar/YYYY-month/` exist, but the fetch service got errors on every page on 2026-12-13. Unknown whether Assabet offers a feed. Worth testing from the scanner's own network before writing it off.
5. **LibraryMarket** (Montville, Mahwah, Parsippany, Chatham, Sparta): standard LibraryMarket ics is `/events/feed/ical`, but their robots.txt blocked the fetch service, so none are tested. Test from the scanner; if they load, they are plain `ical`.
6. **Google Calendar** (Butler butlerlibrarynj@gmail.com; Pompton Lakes, four calendars): public `basic.ics` URLs blocked to the fetch service by Google's robots rules. Test from the scanner; if they load, they are plain `ical`.

### New places needed

| Name (proposed `at`) | Town | Official URL | What it is |
|---|---|---|---|
| Kinnelon Public Library | Kinnelon | https://kinnelonlibrary.org/ | Borough library, 132 Kinnelon Rd; Pillar (MAIN) member |
| Butler Public Library | Butler | https://www.butlerlibrary.org/ | Borough library with weekly storytimes and therapy-dog reading |
| Riverdale Public Library | Riverdale | https://www.riverdalelibrary.org/ | Borough library, 93 Newark Pompton Tpke; programs ticketed via Eventbrite |
| Pequannock Township Public Library | Pompton Plains | https://pequannocklibrary.org/ | Township library, 477 Newark Pompton Tpke |
| Pompton Lakes Public Library | Pompton Lakes | https://www.pomptonlakeslibrary.org/ | Free Public Library of the Borough of Pompton Lakes, 333 Wanaque Ave |
| Bloomingdale Free Public Library | Bloomingdale | https://www.bloomingdalelibrary.org/ | Borough library, 101 Hamburg Tpke |
| Montville Township Public Library | Pine Brook | https://montville.librarycalendar.com/ | Township library, 90 Horseneck Rd |
| Boonton Holmes Public Library | Boonton | https://www.boontonholmeslibrary.org/ | Town library, 621 Main St |
| Denville Public Library | Denville | https://www.denvillelibrary.org/ | Township library, 121 Diamond Spring Rd |
| Morris County Library | Whippany | https://www.mclib.info/ | County library, 30 East Hanover Ave; big children's special events |
| Morristown & Morris Township Library | Morristown | https://mmtlibrary.org/ | Joint free public library, 1 Miller Rd |
| Parsippany-Troy Hills Public Library | Parsippany | https://parsippany.librarycalendar.com/ | Main library plus Lake Hiawatha and Mount Tabor branches |
| West Milford Township Library | West Milford | https://www.wmtl.org/ | Township library |
| Wayne Public Library | Wayne | https://www.waynepubliclibrary.org/ | Township library; kids' programs for Wayne residents |
| Ringwood Public Library | Ringwood | https://www.ringwoodlibrary.org/ | Borough library |
| Oakland Public Library (NJ) | Oakland | https://oaklandnjlibrary.org/ | Borough library, 2 Municipal Plaza (BCCLS) |
| Franklin Lakes Public Library | Franklin Lakes | https://franklinlakeslibrary.org/ | Borough library (BCCLS) |
| Ridgewood Public Library | Ridgewood | https://ridgewoodlibrary.org/ | Village library, 125 N. Maple Ave (BCCLS) |
| Mahwah Public Library | Mahwah | https://www.mahwahlibrary.org/ | Township library, 100 Ridge Rd (BCCLS) |
| Randolph Township Free Public Library | Randolph | https://randolphlibrarynj.org/ | Township library, 28 Calais Rd; family concerts and children's theater |
| Rockaway Township Free Public Library | Rockaway | https://www.rtlibrary.org/ | Main library plus Hibernia branch |
| Jefferson Township Public Library | Oak Ridge | https://www.jeffersonlibrary.net/ | Township library |
| Lincoln Park Public Library | Lincoln Park | https://www.lincolnparklibrary.org/ | Borough library, 12 Boonton Tpke |
| Wyckoff Public Library | Wyckoff | https://bccls.libcal.com/calendar/wyckoff | Township library with Rizzo Children's Library (BCCLS) |
| Library of the Chathams | Chatham | https://chathamlibrary.org/ | Joint library for Chatham Borough and Township |
| Madison Public Library | Madison | https://www.madisonnjlibrary.org/ | Borough library, 39 Keep St |
| Montclair Public Library | Montclair | https://montclairlibrary.org/ | Main library plus Bellevue Ave branch (BCCLS) |
| Sparta Public Library | Sparta | https://spartapl.librarycalendar.com/ | Township library |

### Gaps / manual checks

- **Kinnelon Public Library (home library): not readable.** Every Assabet page failed for the fetch service. Nothing from Kinnelon is in the events list. A person opening https://kinnelonlibrary.assabetinteractive.com/calendar/upcoming-events/ in a browser, or the scanner trying it from its own network, is the fix. Ridgewood and Jefferson are on the same platform.
- **Montville, Boonton Holmes, Parsippany, Mahwah, Chatham, Sparta: not readable.** Robots rules or unreachable sites blocked the fetch service. Montville and Boonton are in the closest ring, so their storytimes are missing.
- **Bloomingdale:** Wix site with no calendar text; storytime dates are only on SignUpGenius. Manual.
- **Riverdale:** winter storytime session not posted yet (fall ends Dec 15/16). Recheck early January on the Eventbrite organizer page.
- **Storytimes still missing for the closest ring:** Kinnelon, Montville, Boonton, Bloomingdale (blocked/no dates), Riverdale (winter not posted). Pequannock lists no weekly storytime in its calendar; its baby/preschool play groups (first Friday/Saturday) are included instead.
- **Pillar Libraries (formerly MAIN, the Morris Automated Information Network) is not a shared events platform.** mainlib.org now redirects to pillarlibraries.org, and member libraries each run their own calendar (Assabet, Engaged Patrons, LibCal, LibraryMarket, Google). Several member sites showed a Nov 2026 cybersecurity notice from Pillar; registration systems may be affected.
- **BCCLS (Bergen County) does share one platform:** bccls.libcal.com hosts each member library as its own calendar id (Franklin Lakes 10284, Montclair 10306, Oakland 10316, Wyckoff 10344). The ids appear in `cal%5B%5D=` links on any event page or in each library's own "calendar" link. Ridgewood and Mahwah are BCCLS members but run their own calendars (Assabet, LibraryMarket).
- **Residency limits:** Wayne children's programs are for Wayne residents; Butler LEGO Club and Snowman Wreath are Butler residents only; Franklin Lakes storytime is residents only; Ridgewood's children's page says programs need a Ridgewood Library card unless noted. The `ed` text mentions this where the page said it; consider a field for it.
- **Dates checked against weekdays:** all 2026-27 dates above match their stated weekdays. Some fetches returned stale cached pages (e.g. Kinnelon January 2025, Sparta December 2025, Boonton summer); none of those were used.
- **Butler "Valentine Fairy Wands" (Feb 13):** the page lists the time as "11:00-11:30pm", likely a typo for a.m.; time left out.
- **Oakland "Trains" (Feb 27, 9:30-1:00) and NJ Choral Society concert (Dec 18, 7pm):** pages give no audience/description (concert page also says "online event"), so not added. Check closer to the date.
- **Morris County Library Read Across America scavenger hunt:** page gives "9:00 AM to 5:00 PM" once for Mar 1-6 without saying it applies every day, so times were left out.
- **Morris County Library LEGO Club (from Jan 16, ages 4-12, registration) and Paws for Reading (Dec 17, Jan 21 + 2 more)** were seen in the listing but times were not confirmed on their event pages; not added.
- **Morristown & Morris Township:** kids feed shows LEGO Club (Dec 29 3:30, Jan 19 and Feb 16 4:30), grade 2-5 book clubs, storytimes (Tue/Wed 10:00 ages 2-5; Sat 11:00 ages 2-8 Jan 16 - Mar 6; bilingual Stories & Cuentos Thu 6:00 pm), but no shows yet. The feed will pick them up.
- **Montclair:** the children's list was cut off after Jan 7 by the fetch limit; only Noon Year's Eve was added. The feed will carry the rest.
- **Denville:** winter storytime schedule is a picture; kids events are on Eventbrite and open about a week ahead.
- **Wayne winter storytime** details are in a PDF (Jan 18 - Mar 1, 2027; Itsy Bitsy Tue/Wed 10:00; 2's Tue 11:00 or Thu 10:00; 3-5 Mon 10:30 or Thu 1:15; All Ages Wed 10:45; Free Play Fridays 9:30-11:45). Not added because Wayne is outside the storytime ring and programs are residents only.

## North Jersey: parks, museums, theaters, farms and towns

### Source map

| Organisation | Town | Category | Calendar URL | Platform | Feed (type + URL + tested result) or "manual" | How often it posts / how far ahead | Notes |
|---|---|---|---|---|---|---|---|
| Morris County Park Commission | Morris Twp etc | County parks | https://www.morrisparks.net/things-to-do/calendar/ | WordPress custom (planeteriaweb theme), WebTrac registration | manual: no ical (?ical=1 returns HTML), tribe API 4xx, /wp-json/wp/v2/events works but has no event-date fields (acf empty) | Monthly; on 2026-12-13 only December 2026 posted (paging repeats same month) | Biggest family source in region. Check again late Dec for Jan. |
| First Night Morris County | Morristown | Festival | https://www.firstnightmorris.org/ ; tickets https://www.mayoarts.org/shows/first-night-morris-2027/ | HubSpot | manual | annual | Dec 31 2026 |
| See Passaic County (Passaic County Dept of Cultural & Historic Affairs) | Paterson/Wayne | County tourism + historic sites (Dey Mansion, Lambert Castle) | https://seepassaiccounty.org/events/list/ | WordPress The Events Calendar | tribe https://seepassaiccounty.org - tested 2026-12-13, 4 events (Dec 13 - Jan 30) | sparse | Shea Center shows mixed in |
| NJ DEP State Parks events | statewide | State parks | https://dep.nj.gov/events/category/park-event/month | WP (dep.nj.gov) | tribe API 4xx; page returned stale spring content, no NNJ parks | ? | manual |
| Essex County Turtle Back Zoo | West Orange | Zoo | https://www.turtlebackzoo.com/events/ | WordPress (no tribe; ?ical=1 returns HTML) | manual | seasonal series pages posted a season ahead (winter 2026-27 series fully dated) | Hornblower registration |
| Essex County Parks (Dept of Parks, Rec & Cultural Affairs) | Essex | County parks | https://essexcountyparks.org/cultural/calendar ; /cultural/culture-calendar | custom (Lform) | manual; calendar page rendered empty | ? | JS calendar |
| Zoological Society of NJ | West Orange | Zoo friends group | https://zoologicalsocietyofnj.org/events-calendar/ | WordPress/Elementor | manual | fundraisers mostly | no winter events |
| Newark Museum of Art | Newark | Museum + planetarium | https://newarkmuseumart.org/events/ | WordPress custom (no tribe; ?ical=1 HTML) | manual | ~6 weeks ahead; Junior Museum classes Jan 23 | planetarium $10 |
| Morris Museum | Morristown | Museum/theater | https://morrismuseum.org/events | custom | manual | months ahead | 1 family concert in window |
| Mayo Performing Arts Center | Morristown | Theater | https://www.mayoarts.org/events/ | WordPress custom | manual (no feed links) | full season posted | many family shows |
| Bergen County Parks | Hackensack etc | County parks | https://bergencountynj.gov/events/ | WordPress | manual: tribe 4xx, events page renders empty | ? | |
| Liberty Science Center | Jersey City | Science museum | https://lsc.org/ | Concrete CMS | manual | | no dated family events found |
| NJ Audubon (Lorrimer Sanctuary) | Franklin Lakes | Nature center | https://njaudubon.org/calendar/category/lorrimer-sanctuary/list/ | WordPress The Events Calendar | ical https://njaudubon.org/calendar/category/lorrimer-sanctuary/list/?ical=1 tested 2026-12-13, 30 events (to Feb 21 2027); also tribe https://njaudubon.org (categories=lorrimer-sanctuary) JSON works. NOTE DTSTART carries TZID=UTC but values are local wall-clock times | ~10 weeks ahead | includes off-site walks (DeKorte) + adult workshops |
| NJ Audubon (Scherman Hoffman) | Bernardsville | Nature center | https://njaudubon.org/calendar/category/scherman-hoffman-wildlife-sanctuary/list/ | same | ical on same pattern returned a stale cached HTML page in fetch tool; should work like Lorrimer (retest) | ~4 weeks | |
| NJ Audubon whole calendar | statewide | | https://njaudubon.org/calendar/ | tribe | tribe origin https://njaudubon.org works, but statewide -> use category ical feeds | | |
| Highlands Nature Friends / New Weis Center | Ringwood | Nature center | https://www.highlandsnaturefriends.org/programs---events.html | Weebly | manual | posts a few weeks ahead; nothing dated past Dec 5 2026 on 12-13 | maple sugaring Feb/Mar undated |
| Tenafly Nature Center | Tenafly | Nature center | https://tenaflynaturecenter.org/seasonal-programs/ | WordPress + Qgiv registration | manual (no feed) | full winter posted | ages/costs only at Qgiv registration |
| Duke Farms | Hillsborough | Nature/estate | https://www.dukefarms.org/events/ | WordPress The Events Calendar | tribe https://www.dukefarms.org tested 2026-12-13: JSON events array works, first 27 are all hours rows (Campus Open / Farm Barn Cafe Open / Campus Closed) -> needs skip; ical /events/month/YYYY-MM/?ical=1 also returns VCALENDAR | | campus closed many Sun/Mon in winter |
| Trailside Nature & Science Center (Union County) | Mountainside | Nature center | https://ucnj.org/trailside-nature-and-science-center/events/ | WordPress | manual | February Festivities listed without dates on 12-13 | |
| Morristown NHP | Morristown | NPS | https://home.nps.gov/morr/planyourvisit/calendar.htm | NPS calendar (JS) | manual | | page renders empty in fetch |
| Friends of Great Swamp NWR | Basking Ridge | NWR friends group | https://friendsofgreatswamp.org/site/events-new/ | WordPress (custom events plugin, ?occurrence=) | manual | weekly walks only, through Jan 8 | FWS refuge page just points here |
| Great Swamp Watershed Association | Morristown | Conservation | https://www.greatswamp.org/events/ | WordPress The Events Calendar | ical works (tested /events/month/2026-02/?ical=1 -> VCALENDAR 4 events) but mostly adult/library talks; low family value | | not added |
| Trailside Museums and Zoo (Bear Mountain) | Bear Mountain NY | Zoo/museum | https://trailsidemuseumsandzoo.org/events/ | WordPress + Eventbrite | manual | few events | First Day Hike Jan 1 |
| Sterling Hill Mining Museum | Ogdensburg | Museum | https://sterlinghillminingmuseum.org/special-events | Squarespace | squarespace candidate https://sterlinghillminingmuseum.org/special-events (?format=json blocked to fetch tool by robots.txt; untested) | special events posted short-term; none Dec 13-Mar 13 | winter: weekend tours; Christmas vacation tours last year |
| Hudson River Museum | Yonkers NY | Museum + planetarium | https://www.hrm.org/calendar/ | WordPress (no tribe) | manual | ~7 weeks ahead | very rich family programming |
| Montclair Art Museum | Montclair | Art museum | https://www.montclairartmuseum.org/family-programs | Drupal | manual | Sunday Studio weekly; homeschool day monthly (no dates in fetch) | |
| Macculloch Hall | Morristown | Historic house | https://maccullochhall.org/upcoming-events/ | JS-loaded calendar | manual | | sensory-friendly tour 3rd Sat Feb-May, Sep-Dec |
| Thomas Edison NHP | West Orange | NPS | https://www.nps.gov/edis/ | NPS | manual | | no current events pages found |
| The Growing Stage | Netcong | Children's theater | https://growingstage.com/events/ | WordPress The Events Calendar | ical https://growingstage.com/events/?ical=1 tested 2026-12-13, 30 events (to May 23 2027) | whole season | includes class-registration all-day items -> skip regex |
| Paper Mill Playhouse | Millburn | Theater | https://papermill.org/26-27_season/ | WordPress + Tessitura (my.papermill.org) | manual | full season | Theater for Young Audiences page JS-only |
| bergenPAC | Englewood | Theater | https://www.bergenpac.org/events | custom | manual | to Mar 6+ | only student productions Dec 19 in window; family series not seen |
| Aviation Hall of Fame & Museum of NJ | Teterboro | Museum | https://njahof.org/events/ | WordPress | manual | Open Cockpit 2027 dates TBD | |
| Franklin Mineral Museum | Franklin | Museum | https://franklinmineralmuseum.com/calendar/ | WordPress The Events Calendar | stale (latest event 2020) | | |
| Paterson Great Falls NHP | Paterson | NPS | https://home.nps.gov/pagr/planyourvisit/park-tours-and-special-programs.htm | NPS | manual | daily orientation walks as staffing permits | |
| Mountain Creek Resort | Vernon | Ski resort | https://mountaincreek.com/activities-events/event-calendar/ | WordPress (posts as events) | manual | season posted in Oct/Nov | NYE Kid's Bash; races |
| Morris County 250 (Morris County Tourism Bureau) | Morristown | Visitor bureau calendar | https://morriscounty250.morristourism.org/events | WordPress Modern Events Calendar | ical https://morriscounty250.morristourism.org/?mec-ical-feed=1 tested 2026-12-13: VCALENDAR, 3 events (all copies of Morris Parks / Historical Society items) - aggregator, list only | thin | |
| Morris County Tourism Bureau main calendar | Morristown | Visitor bureau | https://www.morristourism.org/events-and-activities/ | WP (NitroPack) | manual; nothing after Dec 12 loaded | | aggregator: list only |
| NJ Fish & Wildlife / Pequest | Oxford | Hatchery/education center | Eventbrite organizer https://www.eventbrite.com/o/34051889281 | Eventbrite | manual | "Nothing planned right now" on 12-13 | dep page uses tribe shortcode that didn't render |
| Kinnelon Recreation | Kinnelon | Town rec | https://www.kinnelonboro.org/cn/webpage.cfm?tpid=18128 | "cn" ColdFusion municipal CMS (not CivicPlus) + Community Pass | manual, no feeds | | no winter events posted |
| Butler Borough | Butler | Town | https://www.butlerborough.com/cn/EventsCalendar/index.cfm?DID=2606 | same cn CMS | manual; calendar empty in fetch | | |
| West Milford Community Services & Rec | West Milford | Town rec | https://westmilford.org/cn/webpage.cfm?TPID=1783 ; calendar https://westmilford.org/cn/EventsCalendar/?tpid=1440 | cn CMS; PDF flyers | manual (PDFs) | Jan 2027 calendar PDF posted | classes mostly |
| Passaic County Parks & Rec (MyRec) | Passaic Co | County rec | https://passaiccountynj.myrec.com/info/calendar/list.aspx | MyRec | manual; no feed | | only seniors programs in window |
| Alstede Farms | Chester | Farm | https://www.alstedefarms.com/farm-events-calendar/ | WordPress The Events Calendar | tribe https://www.alstedefarms.com tested 2026-12-13: 10 events (all to Dec 20) | seasonal; winter quiet | brunch with Santa etc |
| Flat Rock Brook Nature Center | Englewood | Nature center | https://www.flatrockbrook.org/calendar-2 | Squarespace | squarespace candidate (fetch tool blocked by robots/client error; untested) | | manual check |
| Bergen County Zoo / Friends of Bergen County Zoo | Paramus | Zoo | https://friendsofbergencountyzoo.org/zoo-lights ; https://bergencountynj.gov/bergen-county-department-of-parks/bergen-county-zoo/ | | manual | | Zoo Lights to Jan 17 |
| Bergen County Winter Wonderland | Paramus (Van Saun) | Holiday attraction | http://www.bergencountywinterwonderland.com/ | | manual | from Nov 27 2026; end date not stated | skating, bumper cars |
| Essex County Environmental Center | Roseland | Nature center | https://essexcountyparks.org/facilities/environmental-center | custom (Lform) + Hornblower | manual | posts ~10 weeks ahead | |
| Essex County (essexcountynj.org) | Newark | County gov | https://essexcountynj.org/events/list | WordPress The Events Calendar | tribe works (2 events, job recruitment) - not useful | | |

### Other working feeds (need a new scanner type) and caveats

- **NJ Audubon ical caveat:** both NJ Audubon feeds stamp DTSTART with `TZID=UTC`, but the clock values are local New Jersey wall-clock times (e.g. Tiny Tots 10:00 shows as 20261217T100000 UTC, and the event page says 10:00 am). The scanner should treat these as America/New_York or the times will shift 5 hours. The tribe JSON (`https://njaudubon.org/wp-json/tribe/events/v1/events?categories=lorrimer-sanctuary`) also works and has the same UTC timezone label; its `cost` field is empty (cost is only in the description).
- **NJ Audubon whole-org:** tribe origin `https://njaudubon.org` works but is statewide (Cape May, etc.); use the two category ical feeds above instead.
- **See Passaic County (tribe):** tested, 4 events. It is Passaic County's Cultural & Historic Affairs site and mixes venues (Dey Mansion, Lambert Castle, Shea Center, Passaic County Arts Center). The single `at` in the feed entry will be wrong for non-Dey items; ideally the scanner would map `venue.venue` to place names (needs a small scanner change: per-event venue mapping).
- **Duke Farms (tribe):** works but the first ~27 items are all opening-hours rows; the skip regex removes them. Real programs may be sparse in winter.
- **NY State Parks RSS** `https://staffportal.parks.ny.gov/feeds/events.ashx` (linked from https://parks.ny.gov/feeds): RSS 2.0, ~100+ items statewide; event date is in the title, `pubDate` is sometimes the posting date. Would need an RSS scanner type plus a filter on park name (Bear Mountain, Harriman, Sterling Forest, Rockland Lake, Tallman, Stony Point, Trailside). The page offers per-park RSS via a dropdown but the URL parameter could not be read.
- **Morris County Park Commission** `https://www.morrisparks.net/wp-json/wp/v2/events?per_page=100`: WordPress REST works but carries no event-date fields (acf empty; dates live only in rendered HTML). Not usable without HTML parsing. This is the single most valuable family source in the region, so an HTML scraper of `/things-to-do/calendar/` (custom theme "planeteriaweb"; each card has date, time, park and /events/ link) would be worth building.
- **Great Swamp Watershed Association** ical `https://www.greatswamp.org/events/month/YYYY-MM/?ical=1` works (tested Feb 2026 month: 4 events) but content is mostly adult talks/webinars; not added.
- **Morris County 250 (Tourism Bureau, Modern Events Calendar)** ical `https://morriscounty250.morristourism.org/?mec-ical-feed=1` works (3 events) but only re-posts Morris Parks items; aggregator, not added.
- **Essex County government (tribe)** `https://essexcountynj.org` works (2 events, job fairs); not useful.
- **Squarespace candidates, untested** (the fetch tool is blocked by robots.txt on `?format=json`, the site scanner may not be): Sterling Hill Mining Museum `https://sterlinghillminingmuseum.org/special-events`, Flat Rock Brook Nature Center `https://www.flatrockbrook.org/calendar-2`. Test these from the scanner itself.

### New places needed

| Name (as used in `at`) | Town | Official URL | What it is |
|---|---|---|---|
| Essex County Turtle Back Zoo | West Orange | https://www.turtlebackzoo.com/ | County zoo next to South Mountain Reservation; strong winter programming (Holiday Lights, homeschool days, toddler classes). |
| Essex County Environmental Center | Roseland | https://essexcountyparks.org/facilities/environmental-center | County nature center on the Passaic River with trails, toddler hikes, campfires and break camps. |
| NJ Audubon Lorrimer Sanctuary | Franklin Lakes | https://njaudubon.org/calendar/category/lorrimer-sanctuary/list/ | Small NJ Audubon sanctuary and nature center with weekly toddler and family nature programs. |
| Mayo Performing Arts Center | Morristown | https://www.mayoarts.org/ | Large Morristown theater with many touring family shows and sensory-friendly performances. |
| The Growing Stage (Palace Theatre) | Netcong | https://growingstage.com/ | The Children's Theatre of New Jersey, in the historic Palace Theatre; full season of picture-book musicals. |
| Paper Mill Playhouse | Millburn | https://papermill.org/ | Regional musical theater; Mary Poppins runs through Jan 3, 2027. |
| bergenPAC | Englewood | https://www.bergenpac.org/ | Bergen Performing Arts Center; touring shows and student productions. |
| Alstede Farms | Chester | https://www.alstedefarms.com/ | Pick-your-own farm with seasonal weekend events (holiday weekends through Dec 20). |
| Bergen County Zoo | Paramus (Van Saun County Park) | https://bergencountynj.gov/bergen-county-department-of-parks/bergen-county-zoo/ | Free county zoo with train and carousel; Zoo Lights through Jan 17. |
| Mountain Creek Resort | Vernon | https://mountaincreek.com/ | Ski area with family New Year's Eve party and winter events. |
| First Night Morris County (Downtown Morristown) | Morristown | https://www.firstnightmorris.org/ | Annual alcohol-free New Year's Eve arts festival across ~20 downtown venues (an event-place rather than a single venue). |

Also worth adding as places (no events entered this round): Duke Farms is already listed; Passaic County Arts Center (Paterson); Willowwood Arboretum (Chester Twp, Morris Parks); William G. Mennen Sports Arena (Morris Parks public skating); Lord Stirling Park is listed.

### Gaps / manual checks

- **Morris County Park Commission January-March 2027 programs are not posted yet.** On 2026-12-13 the calendar (all 4 "pages") shows December only; individual pages for Jan-Mar (e.g. the March Maple Sugar Festival at Great Swamp) still show 2026 dates. Re-check around Dec 20-31. This is the biggest single gap: Morris Parks runs homeschool days, tot treks, maple sugaring and break camps at Great Swamp, Pyramid Mountain, Frelinghuysen, Fosterfields and Speedwell. Their WebTrac site also showed an alert that new account creation and some logins were failing.
- **NJ State Parks (Ringwood Manor, Skylands/NJ Botanical Garden, Long Pond, Wawayanda, High Point, Hopatcong, Stokes):** no usable calendar. dep.nj.gov's park-event calendar returned stale spring content and the tribe API refused; nj.gov/dep/parksandforests/firstdayhikes/ rendered empty, so the **2027 NJ First Day Hikes list is not confirmed** (it usually comes out mid-December; re-check). NJ Botanical Garden (njbg.org, The Events Calendar) showed "no results" for upcoming events.
- **Pequest Trout Hatchery:** NJ Fish & Wildlife Eventbrite says "Nothing planned right now"; DEP page's events shortcode did not render.
- **Weis / Highlands Nature Friends (Ringwood):** Weebly site; nothing dated after Dec 5; maple sugaring and break programs listed without dates. Facebook likely has more.
- **Trailside Nature & Science Center (Union Co.):** "February Festivities" listed with no date yet (in past years Presidents' Day weekend with maple sugaring).
- **Flat Rock Brook:** Squarespace calendar could not be read (client error / robots); manual.
- **Tenafly Nature Center:** dates and times confirmed, but ages and fees are only on the Qgiv registration pages, so events are entered without `ag`/`ct`.
- **Turtle Back Zoo:** Zoo Tots, Winter Storytime and Behind-the-Scenes series exist but their pages were not read in full; add after a check.
- **Newark Museum of Art:** events list stops at Jan 23 behind a "Show More" button; MLK/February family days not seen. Junior Museum 5-week courses (from Jan 23, ages 3-13) exist but costs not read.
- **Hudson River Museum:** calendar visible only to Jan 30; Lunar New Year festival (late Feb in past years) not yet posted. Ticket prices for planetarium shows not on the event page.
- **Bergen County Parks:** bergencountynj.gov/events renders empty in fetch; Campgaw ski area, Darlington, Wortendyke Barn, McFaul nature programs not confirmed. Bergen County Winter Wonderland (Van Saun) opened Nov 27 but hours, prices and end date were not on its home page.
- **Essex County Parks cultural calendar** (essexcountyparks.org/cultural/calendar) rendered empty; South Mountain/Branch Brook events not covered except via Turtle Back Zoo and the Environmental Center.
- **Liberty Science Center:** no dated family events found (Concrete CMS; golive.lsc.org not read because the shared fetch budget ran out).
- **Montclair Art Museum:** weekly Sunday Studio and a monthly Homeschool Day exist but no dates/times were on the pages read; Drupal site, manual.
- **Macculloch Hall:** events calendar is JS-loaded; sensory-friendly tour is 3rd Saturday Feb-May & Sep-Dec (9:30-11:30) per the children's programs page, not entered because no dated listing was seen.
- **Morristown NHP, Thomas Edison NHP, Paterson Great Falls NHP:** NPS calendars rendered empty; Edison's birthday (Feb 11) programming not confirmed. Paterson Great Falls offers orientation walks daily "as staffing permits" (not entered).
- **Sterling Hill Mining Museum / Franklin Mineral Museum / Aviation Hall of Fame / Stickley Museum:** nothing family-specific dated in the window (Stickley has Dec 19 pysanky workshops, ages/cost not read; Aviation Hall of Fame Open Cockpit 2027 dates TBD).
- **Shea Center (William Paterson), Wellmont Theater:** not read (budget). Wellmont is a concert venue; family shows are occasional.
- **Abma's Farm, Secor Farms, Demarest Farms:** not checked (budget); likely no winter events.
- **Town recreation (Kinnelon, Butler, Pequannock, Montville, West Milford):** these sites run a ColdFusion "cn" municipal CMS (not CivicPlus), no iCal found; Kinnelon/Butler calendars empty; West Milford posts PDF flyers and a January 2027 calendar PDF. Pequannock and Montville not reached (Montville search only returned Patch).
- **Bear Mountain First Day Hike:** NY State Parks lists it 10:00-2:00 from Bear Mountain Inn (entered); Trailside Museums & Zoo separately lists a Jan 1 "Hike to Perkins Tower via Major Welch Trail" 10:00-1:30 with Eventbrite registration. Probably the same hike; the NY Parks page says Perkins Tower itself will be closed.
- **Data oddities seen on host pages:** Morris Parks "Homeschool Days: The Science of Soil" shows 5:01 pm-3:00 pm; Morris Parks "Family Nature Walk" text mentions Pyramid Mountain but is listed at Great Swamp; MPAC pages show conflicting price ranges in page metadata vs the visible listing (visible listing used); First Night online sales cutoff stated as both 2 pm and 3 pm.
- **Fetch budget:** the shared web-fetch budget (400/hour) ran out near the end, which is why the last few sources above are unread rather than checked.

## Central Alberta: Red Deer area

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

## Central Alberta: Calgary, Edmonton and mountain parks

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
