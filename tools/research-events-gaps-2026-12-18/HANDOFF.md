# Hand-off: thin event days, North Jersey and Central Alberta (researched Dec 18, 2026)

Research only. Nothing in nnj/, reddeer/ or the help data was changed on this branch. Every event was read on the host's own page or its own data feed (no aggregators, no Yelp or Google data). `DRY=1 node tools/add-events.js` accepts all ready files against today's places: 122 North Jersey and 47 Alberta events, no unknown places, no duplicates.

## Why days looked empty
- The default view is afternoons (12-5) within an hour's drive. Before this branch, North Jersey had a median of 13 events a day within an hour of Kinnelon but only 5 in the afternoon, and 11 of the next 44 days had 2 or fewer (Jan 5 and Jan 29 had none). 209 of its 536 events are college and pro games, hidden by default.
- Almost all NJ events were library storytimes (mornings). Parks, nature centers, museums and the zoo were barely covered: of 63 trail places near Kinnelon 6 had events, of 17 museums 2, of 43 rec places 3.
- The feeds were last scanned before most January calendars posted.
- Central Alberta is thinner: a median of 3 events a day within an hour of Red Deer and 1 in the afternoon; 39 of 44 days had 2 or fewer. Most Alberta events are games or in Calgary and Edmonton. Red Deer Public Library posts about 112 kids' events from Dec 19 to Jan 31 across its branches, but the scanner only reads the Downtown branch.

## Counts (from `node tools/research-events-gaps-2026-12-18/day-counts.js`, drive time estimated the way the page does without the drive table)
- North Jersey, afternoon within 1 hr: median 5 -> 10; days with 2 or fewer: 11 -> 2 (Dec 25, Jan 26). Within 1 hr, any time: median 13 -> 21.
- Central Alberta, afternoon within 1 hr: median 1 -> 2; days with 2 or fewer: 39 -> 29. Within 1 hr, any time: median 3 -> 4. Still thin: see "Alberta next".

## Do these in order (PC session)
1. Add the ready events (DRY first):
   `node tools/add-events.js nnj/events.js nnj/places.js tools/research-events-gaps-2026-12-18/nnj-libtown-ready.json tools/research-events-gaps-2026-12-18/nnj-parks-ready.json`
   `node tools/add-events.js reddeer/events.js reddeer/places.js tools/research-events-gaps-2026-12-18/ab-ready.json`
2. Fix existing rows that break the rules (details in the notes files):
   - Residents-only, remove: all 18 Wayne Public Library children's rows ("Children's Programs are open to Wayne residents only"), the Franklin Lakes storytime row (residents only), Butler "LEGO Club Snowman Kit" (Jan 11) and "Snowman Wreath" (Jan 25) (Butler residents only).
   - Adults or teens only, remove: Holiday Heights Hike (Pyramid Mountain, Dec 26; ages 18+), Ornaments from Natural Materials (Great Swamp, Dec 19; ages 13+).
   - Wrong place: Dec 27 Family Nature Walk is at Pyramid Mountain, not Great Swamp (Morris Parks registration page).
3. Add the new places (official addresses in *-newplaces.json; pins were not reachable from the cloud, so pin each from its official address), then the events in *-needplace.json: 5 + 3 NJ, 6 AB. Penhold Regional Multiplex already has a pin in places.js.
4. Wire feeds into tools/event-feeds.json from nnj-libtown-feeds.json, nnj-parks-feeds.json and ab-feeds.json (each lists tested or not). Biggest wins:
   - **Red Deer Public Library:** add the Dawe, Timberlands and Collicutt locations to the BiblioCommons entry (ab-feeds.json).
   - **Parkland Regional Library:** add Ponoka, Rocky Mountain House, Innisfail, Sundre, Eckville and Delburne (library IDs in ab-feeds.json).
   - **Blackfalds Public Library:** its afternoon programs (Creative Explosion, Snacks in the Stacks, Video Game Club and more) are missing although the feed is wired; check the skip filter.
   - Randolph Township's town calendar (CivicPlus iCal, tested, 39 events), plus untested Boonton, Montville and Pequannock town feeds.
   - NJ nature centers: Scherman Hoffman, Flat Rock Brook, Teaneck Creek, Closter, Sterling Hill, Hudson Highlands (untested; try `--probe`).
   - Tourism Red Deer and Experience Sylvan Lake feeds are leads only (aggregators): every event still needs the host's own page.
5. New scanner type worth building: **WebTrac** (Morris County Park Commission and Somerset County Parks registration). The public calendar on morrisparks.net shows December only, but WebTrac already lists January to March programs. URL patterns are in nnj-parks-notes.md. This is the richest NJ family source.
6. Re-run `node tools/events-scan.js nnj` and `node tools/events-scan.js reddeer` now: most January library calendars have posted since the last scan.
7. Free help page: add the entries in food-help.json to tools/help-data/{me,nj,ab}.json (drop the research-only `schedule` field; `d` and `who` are the page text). 11 entries: Maine 5, North Jersey 4, Alberta 2. No YMCA veggie van was found in any region. City Green's Veggie Mobile (Clifton) was removed on the owner's word ("Leave it off"): it sells discounted produce rather than giving free help. Do not add it. CUMAC and PSS Journey post monthly stops and need a monthly recheck.
8. `node tools/check.js`; publish only on All clear.

## Alberta next (still thin after this branch)
- Kerry Wood Nature Centre and Fort Normandeau: program pages and booking are script-only; needs a browser pass. Biggest Red Deer gap.
- City of Red Deer holiday drop-in and skate schedules are not posted yet; Blackfalds Abbey Centre calendar is script-only; Lacombe's holiday skate PDF was blocked.
- Many library calendars stop around Jan 9-14: rescan about Jan 5. Family Day (Feb 15) leads are in ab-notes.md.

## North Jersey still open
- Kinnelon and Jefferson (Assabet) and Montville, Mahwah, Parsippany, Chatham, Sparta (LibraryMarket) block the cloud fetcher; their feeds are already wired, so the PC scan covers them.
- Pompton Lakes, Bloomingdale and Denville post schedules as images or widgets; Riverdale and Boonton have nothing posted for January yet.
- Town calendars hold mostly registered classes and leagues in January; their family festivals are in December and spring. Town calendar URLs are listed in nnj-libtown-notes.md as leads.
- Recheck before Jan 1: NJ State Parks First Day Hikes (state site refused the fetcher). Recheck around Jan 5: MLK Day (Jan 18) programs. Longo Planetarium public shows resume Jan 29 (schedule not posted).

## Files
- nnj-libtown-*.json / notes: libraries and town calendars. nnj-parks-*.json / notes: parks, nature centers, museums, zoo, theaters, YMCAs.
- ab-*.json / notes: Red Deer area.
- food-help.json / notes: mobile pantries and produce programs, all three regions.
- day-counts.js: per-day counts (`node day-counts.js DIR LAT LNG START DAYS [places] [events]`).
- RULES.md: the research rules every file followed.

## Per-day counts
### North Jersey (from Kinnelon)

| Day | Within 1 hr, before | after | Afternoon (12-5) within 1 hr, before | after |
|---|---|---|---|---|
| 2026-12-19 Sat | 30 | 42 | 18 | 27 |
| 2026-12-20 Sun | 15 | 26 | 9 | 18 |
| 2026-12-21 Mon | 16 | 21 | 6 | 10 |
| 2026-12-22 Tue | 11 | 17 | 5 | 9 |
| 2026-12-23 Wed | 13 | 19 | 7 | 12 |
| 2026-12-24 Thu | 10 | 14 | 6 | 10 |
| 2026-12-25 Fri | 2 | 2 | 2 | 2 |
| 2026-12-26 Sat | 11 | 17 | 9 | 15 |
| 2026-12-27 Sun | 9 | 17 | 6 | 13 |
| 2026-12-28 Mon | 18 | 24 | 7 | 12 |
| 2026-12-29 Tue | 23 | 28 | 13 | 18 |
| 2026-12-30 Wed | 25 | 32 | 15 | 21 |
| 2026-12-31 Thu | 16 | 23 | 8 | 14 |
| 2027-01-01 Fri | 3 | 5 | 1 | 3 |
| 2027-01-02 Sat | 7 | 13 | 4 | 9 |
| 2027-01-03 Sun | 4 | 9 | 3 | 8 |
| 2027-01-04 Mon | 12 | 15 | 3 | 4 |
| 2027-01-05 Tue | 9 | 17 | 0 | 4 |
| 2027-01-06 Wed | 13 | 19 | 5 | 9 |
| 2027-01-07 Thu | 18 | 28 | 4 | 10 |
| 2027-01-08 Fri | 16 | 22 | 2 | 6 |
| 2027-01-09 Sat | 13 | 22 | 4 | 13 |
| 2027-01-10 Sun | 7 | 12 | 3 | 7 |
| 2027-01-11 Mon | 14 | 21 | 6 | 10 |
| 2027-01-12 Tue | 12 | 24 | 1 | 6 |
| 2027-01-13 Wed | 23 | 33 | 6 | 14 |
| 2027-01-14 Thu | 20 | 32 | 5 | 13 |
| 2027-01-15 Fri | 12 | 19 | 2 | 5 |
| 2027-01-16 Sat | 12 | 22 | 3 | 10 |
| 2027-01-17 Sun | 6 | 12 | 3 | 8 |
| 2027-01-18 Mon | 9 | 15 | 2 | 6 |
| 2027-01-19 Tue | 22 | 29 | 5 | 8 |
| 2027-01-20 Wed | 22 | 36 | 5 | 14 |
| 2027-01-21 Thu | 23 | 35 | 8 | 15 |
| 2027-01-22 Fri | 10 | 18 | 1 | 6 |
| 2027-01-23 Sat | 11 | 22 | 5 | 13 |
| 2027-01-24 Sun | 4 | 10 | 2 | 8 |
| 2027-01-25 Mon | 18 | 23 | 6 | 8 |
| 2027-01-26 Tue | 15 | 22 | 1 | 2 |
| 2027-01-27 Wed | 20 | 32 | 3 | 11 |
| 2027-01-28 Thu | 21 | 28 | 8 | 14 |
| 2027-01-29 Fri | 9 | 17 | 0 | 4 |
| 2027-01-30 Sat | 9 | 16 | 4 | 9 |
| 2027-01-31 Sun | 4 | 12 | 3 | 9 |

### Central Alberta (from Red Deer)

| Day | Within 1 hr, before | after | Afternoon (12-5) within 1 hr, before | after |
|---|---|---|---|---|
| 2026-12-19 Sat | 6 | 7 | 4 | 4 |
| 2026-12-20 Sun | 3 | 4 | 2 | 2 |
| 2026-12-21 Mon | 1 | 2 | 0 | 0 |
| 2026-12-22 Tue | 3 | 4 | 1 | 1 |
| 2026-12-23 Wed | 2 | 3 | 1 | 1 |
| 2026-12-24 Thu | 3 | 4 | 2 | 2 |
| 2026-12-25 Fri | 2 | 3 | 0 | 0 |
| 2026-12-26 Sat | 2 | 3 | 1 | 1 |
| 2026-12-27 Sun | 2 | 3 | 1 | 1 |
| 2026-12-28 Mon | 2 | 3 | 1 | 1 |
| 2026-12-29 Tue | 4 | 5 | 2 | 2 |
| 2026-12-30 Wed | 3 | 4 | 2 | 2 |
| 2026-12-31 Thu | 5 | 8 | 2 | 3 |
| 2027-01-01 Fri | 3 | 4 | 0 | 0 |
| 2027-01-02 Sat | 4 | 6 | 3 | 4 |
| 2027-01-03 Sun | 1 | 3 | 0 | 1 |
| 2027-01-04 Mon | 0 | 4 | 0 | 1 |
| 2027-01-05 Tue | 2 | 5 | 1 | 2 |
| 2027-01-06 Wed | 2 | 3 | 1 | 1 |
| 2027-01-07 Thu | 3 | 4 | 3 | 3 |
| 2027-01-08 Fri | 1 | 2 | 0 | 0 |
| 2027-01-09 Sat | 2 | 4 | 1 | 2 |
| 2027-01-10 Sun | 0 | 2 | 0 | 1 |
| 2027-01-11 Mon | 1 | 6 | 1 | 3 |
| 2027-01-12 Tue | 5 | 12 | 2 | 6 |
| 2027-01-13 Wed | 3 | 7 | 1 | 2 |
| 2027-01-14 Thu | 5 | 12 | 2 | 3 |
| 2027-01-15 Fri | 3 | 4 | 0 | 0 |
| 2027-01-16 Sat | 2 | 3 | 1 | 1 |
| 2027-01-17 Sun | 0 | 2 | 0 | 1 |
| 2027-01-18 Mon | 1 | 7 | 1 | 3 |
| 2027-01-19 Tue | 5 | 12 | 2 | 6 |
| 2027-01-20 Wed | 4 | 8 | 2 | 3 |
| 2027-01-21 Thu | 5 | 12 | 2 | 3 |
| 2027-01-22 Fri | 3 | 4 | 0 | 0 |
| 2027-01-23 Sat | 3 | 5 | 1 | 2 |
| 2027-01-24 Sun | 0 | 2 | 0 | 1 |
| 2027-01-25 Mon | 1 | 6 | 1 | 3 |
| 2027-01-26 Tue | 6 | 13 | 2 | 6 |
| 2027-01-27 Wed | 3 | 7 | 0 | 1 |
| 2027-01-28 Thu | 4 | 12 | 2 | 3 |
| 2027-01-29 Fri | 5 | 7 | 2 | 3 |
| 2027-01-30 Sat | 3 | 4 | 2 | 2 |
| 2027-01-31 Sun | 0 | 2 | 0 | 1 |
