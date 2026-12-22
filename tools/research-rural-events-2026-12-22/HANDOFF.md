# Rural Maine events: hand-off for a PC session

Research date: December 22, 2026. Nothing here is live yet, and `main` was not touched.

The ask: find family events for the six counties with the fewest on the Maine site.

| County | Live before | Ready to add | Needs a new place first | Would be live |
|---|---|---|---|---|
| Aroostook | 0 | 28 | 1 | 29 |
| Washington | 0 | 12 | 2 | 14 |
| Franklin | 1 | 16 | 9 | 26 |
| Somerset | 3 | 21 | 0 | 24 |
| Piscataquis | 3 | 8 | 0 | 11 |
| Oxford | 4 | 36 | 4 | 44 |
| **Total** | **11** | **121** | **16** | **148** |

Of the 121 ready ones, 62 repeat and 59 have set dates, at 60 different hosts.

## Files

- `ready.json`: 121 events at places already on the site. Loads as is.
- `new-places.json`: 10 places. Seven have `ll: null` and need a pin before they load.
- `need-place.json`: 16 events that load once those 10 places are in.
- `held.json`: 161 leads not to add yet, each with the reason (`_why`) and when to look again (`_recheck`).

Every record has its source in `src` and the date in `checked`. Fields that start with `_` are notes for you. The two add scripts leave them out.

## Test results

Run on a fresh copy of `main` at `a19c9ed7`:

- `ready.json` alone: `add-events.js` printed `added 121` and skipped none. `node tools/check.js` ended with `All clear. Preview, then publish.`
- With the 10 places (test pins at each town's center) and `need-place.json`: `added 10`, then `added 16`. `check.js` ended with the same `All clear. Preview, then publish.`
- `check.js` also listed the 10 new places under "no bullets yet" and "missing ed/tip". Those are notes and did not stop it.
- `build-drive.js` could not reach its driving-time server from the cloud. Run it on the PC.

## Brief for the PC session

1. Read `CLAUDE.md`. Run `git pull`, then `node tools/agenda-backup.js` before anything else.
2. In `AGENDA.md`, only append, or replace exact text. Never cut by heading.
3. Copy this folder from the branch: `git fetch origin research/rural-maine-events-dec-22`, then `git checkout origin/research/rural-maine-events-dec-22 -- tools/research-rural-events-2026-12-22`.
4. Preview, then add the ready events:
   - `DRY=1 node tools/add-events.js events.js places.js tools/research-rural-events-2026-12-22/ready.json` (in PowerShell, `$env:DRY="1"` first and `Remove-Item Env:DRY` after)
   - The same command without `DRY`. The script drops dates that have passed by itself.
5. Run `node tools/check.js`. Publish only on `All clear`. These can go up before the new places are done.
6. Then the new places. For each `ll: null`, use `node tools/local-pins/lookup.js me --find "<name>" --town <town> --address "<_address>"`. If a pin isn't exact, add `"pa": 1`. Read `_pin` where there is one. No Google data.
7. Add a `tip`, bullets and real parking where the official page gives them. Then `node tools/add-places.js places.js <file>`, `node tools/build-drive.js`, `node tools/add-events.js` with `need-place.json`, and `node tools/check.js` again.
8. Read web pages only with `tools/read-page.js`. If a site refuses, stop there and report it.
9. Wording: warm and plain, American spelling, for Mainers. No exclamation marks in event text.

## Do these first, they are about to happen

Ready now:

- Dec 26 on: yeti visits at Sunday River, wagon rides in Rangeley
- Dec 27: free Polar Express movie, Dover-Foxcroft
- Dec 28 to 31: Houlton vacation camp, tubing at Black Mountain
- Dec 29: yeti dinner at Sunday River (may be sold out)
- Dec 30: Tiny Tunes Time, Houlton
- Dec 31: noon parties in Eastport and Waterford, LEGO Club in Fort Fairfield, wagon rides in Rangeley, fireworks at Sunday River, the sardine drop in Eastport
- Jan 1: First Day Hike, Lovell. Jan 2: Wall-E in Bethel. Jan 3: snowshoe to Flagstaff Lake Hut

Need a new place first:

- Dec 26 to 31: five Saddleback events
- Dec 29: mask workshop, Eastport Arts Center
- Dec 31: Sugarloaf juggling show and fireworks, Night of Lights in Fryeburg

Saddleback and Sugarloaf already have pins, copied from their listed bike parks at the same base lodges. Start with those two.

## Events that rest on an official page with no date

These follow the "common sense is OK" rule. Each site showed other signs of being current unless noted.

- Presque Isle: Family Storytime, Toddler Storytime and Children's Chess Club at Turner Memorial; both Toddler Times at the Sargent center (that page is about a year old); General Swim at Gentile Hall
- Bigrock Mountain: Adaptive Ski Lessons
- Cherryfield: Chess Club, Books & Bricks
- Lubec: Wiggles and Giggles, Chess Club
- Farmington library: Baby Rhymes, Preschool Stations and Stories, Library Links
- Wilton library: Friday Morning Storytime, LEGO Building Group, Homeschool Book Share
- Madison: Tuesday Story Time
- New Portland: LEGO Club, Homeschool Fridays
- Dixfield (Ludden): Pre-School Storytime
- South Paris: Weekly Storytime, Video Game Club
- Baker Mountain weekend skiing, and Family Bowl at Central Maine Family Fun

## Calls made, worth a look

- **Holidays:** Friday programs skip December 25 and January 1 even where the page doesn't say so. Three weekly programs start in January because no holiday closure is posted (Presque Isle chess, Farmington Library Links, Fort Kent storytime).
- **General Swim, Presque Isle:** starts January 23. That date is ours, since no hours are posted for the semester break.
- **Lovell land trust programs** (Puddle Ducks, Homeschool Outing): the meeting spot changes, so they hang on Heald and Bradley Pond Reserve, and the text says to sign up for the spot.
- **Eastport Pirate Festival:** hangs on the listed Sea Wall Walkway, since the festival only says "Downtown, Water St".
- **Can-Am sled dog races:** listed at Lonesome Pine Trails, where the 30-mile race finishes. The text gives the Main Street start.
- **Night of Lights, Fryeburg:** hangs on the arts center at 18 Bradley Street, so a street doesn't need a listing.
- **Saplings, Presque Isle:** listed at the arts center that runs it, though it meets at the UMPI Library in winter. The text says so.
- **WinterKids Family Days:** the deals need a paid WinterKids Passport membership, and the cost line says so.
- **Rangeley wagon rides, December 31:** the chamber poster says 5 to 7 and a Saddleback page says 4. The poster was used.
- **Tracks and Trees snowshoe:** March 20. One list on the same site says March 21.
- **Black Mountain tubing, Adaptive Ski Lessons and Skowhegan Open Gym:** the months are our setting, since no season dates are posted.
- **Great Sardine and Maple Leaf Drop:** runs 11 pm to midnight. Kept because the host calls it all ages and chem free.
- **Pond-A-Palooza, the Flagstaff Lake Hut novice snowshoe, Backyard Maple Sugaring and Video Game Club:** kept, though their pages don't say they are for kids.
- **Left out:** multi-week paid sign-ups (Titcomb ski school, Caribou ski programs), adult-only programs, and residents-only trips.
- **Bear Mountain Inn, Waterford:** a land trust winter festival on February 6 is held, because the host is a private inn. The facts are in `held.json` if wanted.

## Counties still thin, and why

- **Piscataquis (11):** the Milo, Brownville and Dover-Foxcroft libraries post their schedules on Facebook, which refuses our reader.
- **Washington (14):** the Calais, Baileyville, Jonesport and Milbridge libraries post no children's schedule we could read. The Machias playgroup and LEGO time have no 2027 dates yet.
- **Aroostook (29):** better, but rink times in Houlton, Fort Kent and Presque Isle are only on Facebook, by phone or two winters old.

## Sites that refused or would not open

Stopped at each one. No workarounds. Those marked (robots) disallow automated reading.

- facebook.com (robots)
- calendar.google.com (robots)
- nominatim.openstreetmap.org (robots)
- rangeleylakestrailscenter.org (robots)
- bethellibraryassociation.org, its services page only (robots)
- dailybulldog.com (robots)
- campscui.active.com and go.active.com, Norway Recreation's sign-up (robots)
- webgen1.revize.com and webgen1files1.revize.com, Madawaska's calendar files (robots)
- lawrence.lib.me.us and maineswedishcolony.info (robots file could not be read)
- pimainelibrary.org and pirec.org: a "please wait" check in the browser. Both opened for the plain reader earlier the same day.
- stjohnvalleychamber.org, the Cobscook Institute calendar, the fryeburgmaine.org newsletter: errors
- farmingtonfair.org: would not load
- Not tried, already on the refused list: pittsfieldmaine.gov, skowheganoutdoors.com, centralmaine.com, web.colby.edu, visitmaine.com

## Fixes for listings already on the site

- prymca.org now goes to an unrelated site. Use paccmaine.com for the Dover-Foxcroft center.
- margarettadays.com now shows gambling spam. Don't link it.
- Bingham Union Library: the town page says Tuesday until 7 (the listing says 7:30) and gives the phone as 207-672-3002 (the tip says 207-672-3302).
- New Portland Community Library has its own site: new-portland.lib.me.us/home
- Coolidge Public Library, Solon: solon.maine.gov/pages/library is a better link than the catalog.
- Aroostook County Historical and Art Museum has no link. houltonmuseum.org works.
- Fort Kent Outdoor Center is at www.fortkentoc.org.
- Woodland Public Library: baileyville.org/1196/Public-Library is a better link.
- Fairfield's town site moved to fairfield-me.gov.
- Piscataquis Area Community Center also has open swim: Monday, Wednesday and Friday 6 to 7 pm, Thursday 6:30 to 7:30 pm, $10 day pass.
- Skowhegan has a free outdoor rink at the community center, 8 am to 8 pm when the weather allows, with free skate loans. Opening date not announced. Worth adding as a place.

## When to look again

- **Now, by phone:** Norway Recreation open gym and toddler time, which start January 2 but name no building (207-739-7050). Presque Isle Forum public skating (207-764-0491). Houlton rink times (207-532-1313). Eagle Lake rink location (207-444-5511).
- **Early January:** Porter library playgroup and LEGO time, Skowhegan library LEGO club, Pittsfield playgroup, Western Foothills Land Trust winter programs, Fort Kent youth ski program
- **Mid January:** state park Winter Fun Days, Moosestompers in Houlton, Rangeley Snodeo, Somerset SnowFest, the Easton planetarium shows, Cherryfield skating
- **Late January:** February vacation weeks at Saddleback, Sugarloaf, Sunday River, Mt. Abram and Black Mountain
- **February:** each farm's hours for Maine Maple Weekend, which is March 27 and 28, 2027
- **Spring:** the fairs. Their 2027 dates are in the state's fair dates list, but most fairs haven't posted their own.

## Calendar feeds that could be read by script

- Pittsfield library: https://www.pittsfield.lib.me.us/events/list/?ical=1 (marked UTC but the times are local)
- Rangeley library: https://www.rangeleylibrary.org/events/month/?ical=1
- Ashland town: https://townofashland.org/events/list/?ical=1
- Carrabassett Valley town: https://carrabassettvalley.gov/calendar/month/?ical=1
- Easton science center: https://francismalcolmsciencecenter.com/events/month/?ical=1
