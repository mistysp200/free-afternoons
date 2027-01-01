# Vermont events: hand-off for a PC session

Finished January 1, 2027. Nothing here is live, `main` was not touched, and events wait until the owner says yes to the Vermont page going live.

The ask, in the owner's words: "let's research anywhere that's thin, plus add Vermont!" and, for this week's plan, "yes, start using up next week at 2am".

**660 events in all 14 counties, 616 of them ready to add.** Every event was read at its source and read again by a second reader, who corrected 264 of them. The exceptions are four the second readers added themselves (Sherlock Holmes at New England Youth Theatre, two records; weekday skating in Essex; February 6 skating at Spartan Arena). 29 places that the events need and nobody had written up are here too, each with a pin.

| County | Events | Ready in step 5 |
|---|---|---|
| Chittenden | 167 | 147 |
| Windsor | 78 | 74 |
| Washington | 75 | 72 |
| Windham | 56 | 56 |
| Rutland | 53 | 53 |
| Caledonia | 39 | 36 |
| Bennington | 36 | 34 |
| Lamoille | 35 | 34 |
| Addison | 30 | 27 |
| Franklin | 29 | 26 |
| Orange | 26 | 22 |
| Orleans | 25 | 25 |
| Grand Isle | 9 | 9 |
| Essex | 2 | 1 |
| **All** | **660** | **616** |

About 1,400 event dates fall in January, 1,200 in February and 1,000 in March. **Essex (2) and Grand Isle (9) are thin.** Three passes found no more: their libraries post little online, or only pictures.

## Files

| File | What |
|---|---|
| `places.json` | 29 places with pins (2 approximate), among them Rutland Free Library and Lincoln Library, which the southern places batch doesn't have |
| `events-1.json` | 616 events, soonest first |
| `events-2-sports.json` | 9 events whose place is a town recreation card in `research/vermont-sports-dec-31` |
| `events-3-no-place.json`, `event-sites.json` | 35 events at 24 halls, schools and downtowns that are not places on the site. `event-sites.json` has each address, and a pin for about half. Add a place card only if you want the event |
| `feeds.json` | 79 calendars in the shape of `tools/event-feeds.json`, for a `vt` region: 56 seen with events (`_tier` 1), 23 not opened yet (`_tier` 2). None was tried with `events-scan.js`; the cloud can't reach them |
| `calendars-by-hand.json` | 166 calendars with no feed seen, and what each had |
| `school-vacations.json` | 5 districts, all with winter break from February 22 and spring break April 19 to 23. Southwest Vermont's end date needs a look |
| `held.json`, `held-places.json` | 15 events and 1 place that need one more answer |
| `notes.md` | everything read, leads and refusals, helper by helper |

Fields that start with `_`, and `t` on an event, are notes. The add scripts leave them out.

## Steps

On the branch that holds the Vermont page, with the southern and northern places already in (`research/vermont-south-dec-31`, then `research/vermont-north-dec-31`). Below, `E` is `tools/research-vermont-events-2026-12-31`; type the full path.

1. Read `CLAUDE.md`. `git pull`, `git status`, `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/vermont-events-dec-31`, then `git checkout origin/research/vermont-events-dec-31 -- tools/research-vermont-events-2026-12-31`.
3. `node tools/add-places.js vt/places.js E/places.json` (29). It stops on a name that is already there: take that one out and run it again.
4. `node tools/build-drive.js`, `node tools/why-go.js --accept` with the 29 names, `node tools/restroom-rule.js --write`.
5. `node tools/add-events.js vt/events.js vt/places.js E/events-1.json` (616, fewer as dates pass). It must come after step 3.
6. Once the sports batch is in: the same command with `E/events-2-sports.json` (9).
7. If you want them, write cards for some of `E/event-sites.json`, then run `E/events-3-no-place.json`. An event whose place is missing is skipped by itself.
8. `node tools/check.js`. On "All clear", preview. The page stays hidden until the owner says so. The trip list SQL needs the owner's yes.
9. Calendars: add a `vt` region to `tools/event-feeds.json` from `E/feeds.json`, `_tier` 1 first, and run `node tools/events-scan.js vt --days 45`. Take out any that error, are empty or hold meetings. A few `at` names differ from the card (Merck Forest, Cedar Circle Farm, town recreation departments).

**Test:** on a copy of `research/vermont-site-dec-31` at January 1, 10:10 AM Eastern, with both places batches and steps 3 and 5: 938 places and 616 events, `All clear. Preview, then publish.` Not run: drive times, `events-scan.js`, and looking at the pages in a browser.

## Soonest dates

- **January 4:** Spartan, Giorgetti and Leddy skating, Read to a Cat (Williston), Read to a Dog (South Burlington), Beaded Cactus (South Hero).
- **January 5 to 8:** Snow White at the O.N.E. Community Center, Sock Snowmen (Waterbury), Montshire homeschool courses, family dance and karaoke (Rochester).
- **Bigger ones:** Waterbury Winterfest January 27 to 31, Montpelier Winterfest puzzle race February 6, Harris Hill Ski Jump February 20 and 21, the fairs from July on.

## Calls made, for the owner to see

- **Weekly programs with only January dates posted** run to March 31 here when the page reads as a standing program. Look again in late February.
- **March 2** is skipped on five library series for Town Meeting Day, though no closing was posted.
- **Fairbanks Museum, St. Johnsbury:** its calendar says closed January 4 to 15, so two homeschool classes in those weeks were taken out, though sign-up still lists them.
- **Brattleboro rink:** Friday evening is marked adults only, so it's left out. The $1 price comes from the names Dollar Day and Dollar Night.
- **Essex Skating Facility:** prices and times came from its calendar in a browser. A later look found the page empty. Check it first.
- **Brandon library:** times rest on a list last updated in June 2026.
- **College games** are in when kids get in free or cheaply, or can skate afterward.
- **Fat bike demo, Waterbury:** the festival gives two places. This follows its newest schedule picture, Dascomb Rowe Field, 2 to 4.
- **Rutland Free Library** had 18 events and keeps 13.
- **Burlington's winter farmers' market** is left out: it's inside a brewery, with nothing listed for kids.
- **Stowe Winter Carnival is canceled for 2027**, by the town's tourism site.

**Weakest places:** Chip Kenyon '85 Arena, Vergennes Opera House, Champlain Valley Exposition. **Glice rink, Burlington:** its season is an estimate, so look again in March.

## Sites that refused

Stopped at each one. Add to `tools/refused-hosts.json`:

- Browser or bot check: `colchestervt.gov`, `hartfordvt.gov`, `birdsofvermont.org`, `mclvt.org` (Manchester library).
- Robots rules: `essexfreelibrary.org`, `richmondfreelibraryvt.org`, `libcal.ilsleypubliclibrary.org`, `cairnsarena.finnlyconnect.com`, `rileyrink.com`, `butterfieldlibrarywestminster.wordpress.com`, `petteelibrary.substack.com`, `gomotionapp.com`.

`robots.txt` didn't load, which may not be a refusal: `whitinglibrary.org`, `westhartfordlibraryvt.org`, `whiterivercraftcenter.org`, `southlondonderryfreelibrary.org`, `readsborolibrary.org`, `greaticevt.org`, `northcountrymushers.com`, `addisoncountyfielddays.com`, `vtssm.org`.

**So nothing could be read for** the Essex town, Richmond, Colchester, Chester and South Londonderry libraries. Someone could open those calendars by hand.

## Look again

- **January 15 to 31:** Brattleboro Winter Carnival, St. Albans and Milton winter festivals, Free Ice Fishing Day (likely January 30), Great Ice in North Hero, Brookfield Ice Harvest, sled dog race in Morrisville, Bromley's start times, Stratton's Presidents' Week, Leddy's February skating.
- **Early February:** Magic of Maple at Billings Farm (February 13 to 21), the sugarhouse map for Maple Open House Weekend (March 20 and 21), Town Meeting week camps.
- **Hard to read from the cloud, best first:** Bennington Free Library and Bradford library calendars, Okemo, Mount Snow and Stowe events, recreation catalogs for Burlington, South Burlington and Rutland.
