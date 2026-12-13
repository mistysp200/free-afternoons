# Maine winter events from sources with no feed (research, Dec 13, 2026)

Read-only research for the Maine site. Every fact comes from the host's own site, feed or ticketing page, read on
2026-12-13. Anything not stated there is left out, and anything doubtful is explained in the event's `_note`
(add-events.js ignores `_note`, so it never reaches the site).

## Files

| File | What it holds |
|---|---|
| `maine-events-ready-2026-12-13b.json` | 20 events at places already in places.js. Passes `DRY=1 node tools/add-events.js` with no skips. |
| `maine-events-need-places-2026-12-13b.json` | 71 events at 12 hosts that are not places yet. Add the places first (stubs below), then these pass add-events. |
| `maine-events-pc-prompt-2026-12-13b.md` | A ready prompt for a PC session to add all of this. |

Totals: 91 events ready to add (20 now, 71 after places), 10 held back, 0 from aggregators.

## Best picks for vacation week (Dec 26 to Jan 1)

- **Dec 26:** Game On Saturday board games (Baxter Memorial Library, Gorham); Community Chess Gathering (Ellsworth); Gardens Aglow (Boothbay, also Dec 27, 31, Jan 2).
- **Dec 28:** Puzzle Palooza family puzzle race (Scarborough); free LEGO Movie matinee (Yarmouth); Move & Groove music storytime (Ellsworth).
- **Dec 29:** Soda Pop Party for families (Scarborough); Family Bingo Night (Yarmouth).
- **Dec 30:** PokéPalooza (Scarborough); Nighttime Explorers (Pineland Farms); Kids' Crafternoon (Westbrook).
- **Dec 31:** New Year's Eve Indoor Beach Party plus a free sensory-friendly hour before it (Children's Museum & Theatre of Maine); Noon Year parties at South Portland, Scarborough, Ellsworth and Westbrook libraries; New Year's Eve Spectacular variety show at Johnson Hall, Gardiner (7:30 pm, all ages).

Just before the week: Light the Farm at Pineland (Dec 17 to 22), LEGOpalooza (South Portland, Dec 23), Mario Kart tournament (Yarmouth, Dec 23).

February vacation so far: Challenger February camp (Feb 15 to 18), Wolfe's Neck farm camp (Feb 16 to 19), Pineland's vacation lineup, Ellsworth Cardboard Creations (Feb 19). Most hosts haven't posted February yet.

## Events by host

Ready now (existing places): Children's Museum & Theatre of Maine 2, Coastal Maine Botanical Gardens 1 (Gardens Aglow),
Children's Discovery Museum 1, Pineland Farms 8, Wolfe's Neck Center 1, Maine Discovery Museum 4 (weekly school-year
programs), Challenger Learning Center 1 (February camp), Wells Reserve at Laudholm 2.

Need a place first: South Portland Public Library 8, Scarborough Public Library 10, Rice Public Library (Kittery) 4,
Baxter Memorial Library (Gorham) 11, Merrill Memorial Library (Yarmouth) 11, Ellsworth Public Library 12 (includes the
two Schoodic Institute programs, which are held at this library), Walker Memorial Library (Westbrook) 10, Jesup Memorial
Library 1, Johnson Hall Performing Arts Center 1, Aldermere Farm 1, Buker Community Center (Augusta) 1, Brunswick Town Mall 1.

Nothing to add: Maine State Museum (in-person programs resume March 2027, no dates yet), Gulf of Maine Research Institute
(adult talks and classroom webinars only), MOFGA (farming events only), Lewiston Recreation and South Portland city
calendars (registered classes, meetings and closures only), Gardiner Public Library and York Public Library (see below).

## What couldn't be checked

- **York Public Library:** its librarycalendar.com calendar and feed refused this research tool. Weekly programs appear in
  its October newsletter but the winter schedule isn't confirmed, so nothing is listed. The PC scanner may read the feed.
- **Rice Public Library:** same block; only December items and the Tue/Fri story time from its Youth page.
- **Scarborough:** feed copy was stale; events came from the LibCal home page, December newsletter and event pages.
- **Gardens Aglow:** extra late-December nights exist but aren't listed; hours conflict (4 to 9 pm vs 4 to 7:30 pm), so only the start time is set.
- **Years inferred from weekdays** (no year on the page): Pineland shop dates (February items confirmed on Pineland's February Vacation 2027 page) and Mr. Drew at the Children's Discovery Museum (Jan 16).
- **Challenger February camp:** times, grades and cost not posted; the page contradicts itself on whether registration is open. Recheck in January.
- **Wolfe's Neck:** calendar and family programs sit on a booking platform that couldn't be read; only the February camp is confirmed.
- **Maine Discovery Museum:** no Noon Year's Eve, vacation-week or homeschool programs posted; daily programs are "subject to change". Recheck late December.
- **Ellsworth feed** was readable only through Jan 25, so some later dates may exist.
- Explore Ecosystems (Schoodic Institute at Ellsworth library): times disagree between the two sources, so none is set.

## Held back (10)

- Afterschool kids musical, Children's Museum: a 16-week paid class; page gives no year.
- Holiday Lights Express, Pineland: sold out.
- Saturday Programs, Maine Discovery Museum: no topics, ages or cost posted.
- Maine Science Festival, Mar 23 to 27 (free): no 2027 venues, times or schedule yet. Recheck in February.
- Winter Wildlife Tracking, Wells Reserve: adults and teens, $40.
- Story and Play, Jesup: undated page with two names for one program.
- Adult/Teen Craft, Walker: mainly adult.
- A Christmas Story film, Johnson Hall: not billed for families.
- Children's performance inside a weekday adult luncheon, Franco Center (Mar 11).
- Pre School Playtime, Bangor Parks & Recreation Center: closure dates have no year.

## Fixes for the repo (found during research)

1. **tools/event-feeds.json has two wrong feeds:**
   - Ellsworth Public Library: `ellsworthlibrary.org` is Ellsworth, **Wisconsin**. The Maine library's calendar is LibCal:
     `https://ellsworth.libcal.com/ical_subscribe.php?src=p&cid=20223` (site ellsworthlibrary.net).
   - Gardiner Public Library: `gardinerlibrary.libcal.com` (cid 21138) is Gardiner, **New York**. Remove it. The Maine
     library (gardinerpubliclibrary.org) uses a whofi widget and Facebook; move it to the "No feed" list.
2. **Aldermere Farm feed is stale** (newest item 2023); its events page is current. Move it to the "No feed" list.
3. **Walker Memorial Library feed** redirects from westbrookmaine.com to westbrookmaine.gov; update the URL.
4. **tools/sources-maine.md:** the Children's Discovery Museum is in Waterville (7 Eustis Parkway; official name Children's
   Discovery Museum of Central Maine), not Augusta. Add Ellsworth and Gardiner to "Do not use" notes as out-of-state lookalikes.
5. Schoodic Institute runs winter programs at Ellsworth Public Library, so list them under the library.

## Place stubs (for add-places.js; research the full listing before adding)

Facts from each host's own site. Fields not stated there are blank, not guessed.

| Place (exact name used in the events file) | Town | Address | Website | Hours as stated |
|---|---|---|---|---|
| South Portland Public Library | South Portland | 482 Broadway (Branch: 155 Wescott Rd.) | southportlandlibrary.com | not read |
| Scarborough Public Library | Scarborough | 48 Gorham Road | scarboroughlibrary.org | Mon, Fri 9-5; Tue-Thu 9-7; Sat 9-5 |
| Rice Public Library | Kittery | 8 Wentworth Street | rice.lib.me.us | Tue 10-5; Wed-Thu 12-8; Fri 10-5; Sat 10-2 |
| Baxter Memorial Library | Gorham | 71 South Street | baxterlibrary.org | Mon, Fri 9-4; Tue-Thu 9-7; Sat 9-1 |
| Merrill Memorial Library | Yarmouth | 215 Main Street | yarmouthlibrary.org | Mon 10-5; Tue-Wed 10-7; Thu-Fri 10-5; Sat 10-3 (no Sat Jul-Aug) |
| Ellsworth Public Library | Ellsworth | 20 State Street | ellsworthlibrary.net | Mon, Tue, Fri 9-5; Wed-Thu 9-6; Sat 9-2 |
| Walker Memorial Library | Westbrook | 800 Main Street | westbrookmaine.gov/936 | not read |
| Jesup Memorial Library | Bar Harbor | 34 Mount Desert Street | jesuplibrary.org | not found |
| Johnson Hall Performing Arts Center | Gardiner | 280 Water Street | johnsonhall.org | event venue |
| Aldermere Farm | Rockport | 20 Russell Avenue (walks at Erickson Fields Preserve, 164 West Street) | aldermere.org | Welcome Center Dec-Feb Fri-Sun 8:30-3:30; Mar-Nov Tue-Sun 8:30-3:30 |
| Buker Community Center | Augusta | 22 Armory Street | augustamaine.gov | not read (a place "Buker Community Center (Homeschool PE)" exists; consider a plain listing for the building) |
| Brunswick Town Mall | Brunswick | Maine Street town green | brunswickme.gov | (the existing place "Brunswick Mall Ice Rink" may be used instead) |
| York Public Library (no events yet) | York | 15 Long Sands Road | yorkpubliclibrary.org | Mon-Thu 10-7; Fri 10-5; Sat 10-2 |
| Gardiner Public Library (no events yet) | Gardiner | 152 Water Street | gardinerpubliclibrary.org | Mon 10-5:30; Tue 10-7:30; Wed-Fri 10-5:30; Sat 9:30-12:30 |

Children's Discovery Museum (existing place): official name Children's Discovery Museum of Central Maine, 7 Eustis
Parkway, Waterville; Wed-Sat 9-4, Sun 10-4; $9 Maine residents, $12 non-residents; closes when Waterville schools close
for weather. Maine State Museum: homeschool groups get free admission and free 30-minute gallery programs by reservation.
