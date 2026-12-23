# North Jersey event sources

Where North Jersey family events come from: each organization's own calendar, never an aggregator.
Feeds live in `tools/event-feeds.json` (the `nnj` block, 31 feeds, Dec 17, 2026). Researched Dec 13, 2026; every feed re-tested from the PC Dec 17.
First full scan (Dec 17, 45 days): 1,119 upcoming events in the feeds, 292 family-looking leads not yet in `nnj/events.js`.
The NJ Audubon feeds use `"floating": true` (they stamp local times with a Z). Both showed nothing upcoming on Dec 12; recheck.

**What each source gave is recorded in `tools/source-checks.json`** (started Dec 22, 2026; includes the ones that gave nothing). Look there before
checking a source again, and add a row for every source you check.

## How to keep events current (the routine)

**Every 2 weeks:** `node tools/upkeep.js`, then `node tools/events-scan.js nnj` (31 feeds; `--days 45` keeps it to a workable list). Confirm each lead on its own page,
add with `tools/add-events.js`, run `node tools/check.js`. A host the scanner calls "not a listed place yet" needs a place first.

**Once a month:** walk the "manual" rows and the "Gaps / manual checks" lists below.

**Each season:** re-probe the likely-but-untested feeds (`node tools/events-scan.js --probe site.org`); sites change platforms.

**Picking events (the bar):** the scan casts a wide net on purpose; the site doesn't. Take an event only when it's genuinely good
for families, has a confirmed date and time on the host's own page, and isn't a weekly drop-in already covered by the place listing.
Library storytime, LEGO and craft series: one entry per series (a `w` weekly or `mo` monthly event), not one per date.

## Added Dec 17, 2026 (tested from the PC; the fetch service had been blocked from all of these)
- **LibraryMarket ics works** for Montville, Parsippany, Mahwah, Chathams and Sparta (`/events/feed/ical`, type `ical`).
- **Google Calendar ics works** for Butler (butlerlibrarynj@gmail.com) and Pompton Lakes (main plus three children's calendars;
  one of those was empty on Dec 17).
- **Assabet Interactive (Kinnelon, Ridgewood, Jefferson) is readable** as type `jsonld`: each event on
  `/calendar/upcoming-events/` carries schema.org data (about a month ahead). Assabet gives a date plus a separate doorTime and a
  duration; the scanner now reads those as local times (it used to read date-only events as the evening before).
- **Morris County Park Commission** has a page reader: type `addevent` reads the AddEvent "Add to Calendar" blocks on
  `/things-to-do/calendar/` and its /page/N/ pages, and the feed's `venues` map files each event under its listed park
  (Frelinghuysen, Great Swamp Outdoor Ed, Pyramid Mountain, Fosterfields, Speedwell, Willowwood and the rest).
  Morris Parks posts a season at a time: on Dec 17 it ran only to Dec 31. Recheck late December for January to March.
- **Sterling Hill Mining Museum** Squarespace JSON works (type `squarespace`).
- **Randolph Township library is broken** (the site now answers scripts with an empty bot-check page): manual until it changes.

## Dec 21, 2026: Bloomingdale, Denville, Montville
- **Bloomingdale** has a public Google Calendar (bloomingdalelibrarynj@gmail.com), now a feed. Kids' sign-ups are on SignUpGenius (links on /kids).
- **Denville** kids' events are on Eventbrite organizer 31509949391 (posted Fridays, a week ahead); storytimes are a poster on the children's page. The ical feed is adults only, so it stays out.
- **Montville** was already a feed.

## Worth building next
Scanner types for **Engaged Patrons** (Pequannock, Lincoln Park, Rockaway Township, Madison: the richest kids' calendars near Kinnelon),
**LibCal JSON** (honors the audience filter, unlike the BCCLS ics), **NY State Parks RSS** (Bear Mountain, Harriman, Sterling Forest;
the date is in the title), and **Eventbrite organizers** (Riverdale and Denville libraries). The `venues` map now exists, so
**See Passaic County** (tribe, several venues) can be split by venue too.

## Libraries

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

## Parks, museums, theaters, farms and towns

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
| Mayo Performing Arts Center | Morristown | Theater | https://www.mayoarts.org/events/ | WordPress custom | manual (no feed links); listed place | full season posted | many family shows |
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
| bergenPAC | Englewood | Theater | https://www.bergenpac.org/events/rss | Carbonhouse | **rss** (in the scanner; listed place) | to Mar 6+ | only student productions Dec 19 in window; family series not seen |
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

## Markets and venues (added Dec 2026)
Markets are their own kind of place (`ty:"market"`, the Markets chip). Recheck summer markets in April for 2027 dates.
- **In the scanner:** bergenPAC (rss, ev:type "Family" and kids' titles).
- **By hand, monthly:** Mayo Performing Arts Center (mayoarts.org/events), NJPAC family filter, Prudential Center and MetLife Stadium (family entertainment), Sussex County Fairgrounds calendar (state fair Aug 6–14, 2027; hours and prices posted later), Warren County Farmers' Fair (2027 dates in spring).
- **Facebook-only or unreadable:** KFRESH Kinnelon (facts from borough alerts), Wayne YMCA winter market, Bernardsville winter market.
- **Not yet added:** Summit (only a stale 2025 page on a non-official address), Ridgewood, Glen Rock, Nutley (check nutleynj.org/farmersmarket in January), Maplewood, Sparta, Newton, Boonton, Morris Plains, Riverdale, Hoboken, Jersey City; Hunterdon 4-H Fair, Morris County Fair, Wellmont Theater, Meadowlands Expo; touring circuses (Garden Bros, Zerbini, UniverSoul).

**Dec 17, 2026 review:** the three Assabet library calendars (Kinnelon, Ridgewood, Jefferson) now read their next two month pages too (`"months": 2`), since the upcoming page covers only about a week. Their event pages refuse browsers and generic fetchers but answer the scanner's own client name (curl -A with the scanner's user agent). Ridgewood children's programs are open to Ridgewood cardholders only and fill fast, so none are listed. 162 events added across the sweep (agents plus Jefferson).

## Calendars the scanner can't read: check by hand (Dec 22)
The scanner reads whatever a site's robots.txt allows and nothing else.
- Library calendars closed to scripts (librarycalendar.com): Montville, Parsippany, Mahwah, Chathams, Sparta.
- Google calendars are now read by the scanner (Butler, Pompton Lakes, Bloomingdale). Public Google calendars are read through Google's Calendar API (feed type `gcal`: the calendar id from the library's own embed). The key is in `%LOCALAPPDATA%\FreeAfternoonsKeys\google-calendar-key.txt` on the owner's PC, never in the repo; without it those calendars are skipped with a note. calendar.google.com itself stays off, as its robots.txt asks.
- Sterling Hill and Midland Park (Squarespace) are read from their event pages.

## Public calendars added (Dec 23)
Of the survey's 65 tier 1 calendars (`tools/research-public-calendars-2026-12-23/`), 26 were kept and 39 dropped. Tier 2 is not tried (not part of the current order of work).
- Kept and giving events: Bernardsville, Clarence Dillon, Riverdale, Whippanong, Sayreville, South River, Sussex County (branches filed by `venues`), Woodbridge (Main only: Inman, Iselin and Fords are not listed places), Museum of Early Trades & Crafts, NJ Botanical Garden, Raritan Valley Planetarium, Visual Arts Center, Palisades (State Line Lookout), Teaneck Creek.
- Kept for checking and later: Mendham Borough, Mendham Township, Pequannock, Lincoln Park, Rockaway Township and Madison libraries (their family events were already listed), Tuxedo Park, Pocono EEC, Historic Richmond Town, The Raptor Trust, Thomas Edison Center, Closter Nature Center (Squarespace; nothing upcoming).
- Dropped: town and borough calendars (meetings, taxes, holidays, adult classes), Morris County 4-H and Vernon PAL (next to nothing for families), Closter gcal (empty), Visit Somerset (county tourism, not a listed place), Hudson Highlands (no readable events).
