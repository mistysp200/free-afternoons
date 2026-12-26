# New Hampshire check before launch: fixes for one PC session

> **Run this through `tools/research-prelaunch-fixes-2026-12-25/HANDOFF.md` instead.** That job holds the current steps and counts for all four sets. What follows is still right on reasons, sources and open items.

Made December 25, 2026 from `main` at `2351b7195`. Nothing here is live and `main` was not touched. Do it together with Maine's card (`tools/research-me-live-check-2026-12-25/HANDOFF.md`), Maine first.

**Read:** all 258 of the day's new places and the new events, plus the older rinks and ski hills. The live site was looked at on a phone-size and a computer-size screen. The shakiest cards and soonest events were compared with their official pages.

**Result:** the new cards read well and draw well. Three things are wrong enough to fix before Monday: a museum that is in Rhode Island, places that say Open while they are closed, and cards that say "Out of season" for places open all year.

`B` below stands for `tools/research-nh-live-check-2026-12-25`. Type the full path.

## Do this before Monday, December 28

1. Finish and publish North Jersey first. Read `CLAUDE.md`, then `git pull`, `git status`, `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. Do steps 2 to 6 of Maine's hand-off.
3. `git fetch origin research/nh-live-check-dec-25`, then `git checkout origin/research/nh-live-check-dec-25 -- tools/research-nh-live-check-2026-12-25`.
4. Read these again with `tools/read-page.js`, since they change daily. If one has opened, change or drop its row in `B/card-fixes.json` first.
   - Great Glen Trails, Franconia Inn trails, Jackson Ski Touring, Bretton Woods tubing and Nordic
   - Whaleback, Abenaki (both hoped for December 26), Storrs Hill, Dartmouth Skiway
5. `node B/apply-cards.js` (expect `fields changed: 94 skipped: 0`). A field changes only if it still holds the value this was written against. Safe to run twice.
6. `node B/apply-code.js` (expect `edits made: 1 skipped: 0`). It needs Maine's `apply-code.js` to have run.
7. `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.
8. In the preview: New Hampshire, search "playground" from Laconia (Sanborn Park and Weirs Community Park should lead); open `#go=p1013` (should say By schedule, not Out of season); search "Barrington" (no town museum).
9. One place is gone, so the New Hampshire trip list needs refreshing: `node tools/listed-places-sql.js nh`, then run it the usual way with the owner's yes. The live list has 1,136 names; it should drop by one.

**Test result:** steps 2 (without the map files), 5 and 6 were run on a copy of `main`. `check.js` ended `All clear. Preview, then publish.` with all 914 search tests passing. The cards alone, without Maine's changes, pass too. `check.js` prints one "Why go" note about Burnt Coat Harbor Light; that one is Maine's. Not run: the changed site in a browser.

## What the steps fix, most important first

### 1. A museum in the wrong state
**Barrington Town Museum (p1038, new).** Its source, barringtonpreservation.org, belongs to Barrington, **Rhode Island**. The row becomes `{n:"Barrington Town Museum",gone:1}`, so no other place changes its id. No event uses it. The other new cards' web addresses were looked over for the same slip and none was found.

### 2. Places that say Open and are closed

| Card | Shows now | Official page, December 25 | Becomes |
|---|---|---|---|
| Storrs Hill (p589) | Open Sat, Sun and Fri evenings | "No Skiing Yet", early January 2027 | Early January opening planned, check ahead (to Jan 10). Sunday hours are 10 to 4, not 11 to 5 |
| Whaleback (p284) | Open | No lifts, December 26 only projected | Opening day not confirmed, check ahead (to Jan 10) |
| Abenaki (p274) | Open from December 26 | Planned December 26, not confirmed | Same |
| Dartmouth Skiway (p596) | By schedule | Opening day to be announced | Opening day not set, check ahead (to Jan 10) |
| Great Glen Trails (p277) | Open 8:30 to 4 daily | Nothing open | Depends on the snow, check ahead |
| Franconia Inn (p285), Jackson (p273) | Open daily | Trails closed after rain | Same |
| Bretton Woods tubing (p279), Nordic (p899, new) | Open weekends; Check ahead | Tubing closed; Nordic closed December 26 | Same |
| Barnstead Rink (p878, new) | Open 7am to 10pm | Closed whenever it is above 32 | Depends on the ice, check ahead |
| Gorham rink (p884, new) | Open dawn to 9pm | Town page gives no status; the hours are from an undated tourism sheet | Same |
| Emery Farm (p537) | Open 8 to 6 daily | Closed December 25 to January 1 | Closed through Jan 1 |
| Library Arts Center (p890, new) | Open Tue to Sat | Last exhibit ended December 23 and the gallery only opens for exhibits | Between exhibits, check ahead (to Jan 31) |

The same ice or snow wording goes on places whose pages gave no status: Roby Park, Goffstown, Pat Walsh, Garrison Hill sledding, Eastman, Waterville Valley Nordic (its hours were wrong too: Mon to Thu 9 to 4, Fri to Sun 9 to 5), and the town rinks in Ashland and Moultonborough. Left alone: Puddle Dock Pond (refrigerated), Black Mountain (open), White Park (a city park first), Colebrook (already January to February and Check ahead).

### 3. Holiday week hours
- **Urban Air Nashua:** Dec 31 10 to 4, Jan 1 10 to 9.
- **FunWorld:** Dec 31 1 to 6, Jan 1 1 to 9. Dec 30 says vacation week hours, check ahead.
- **King Pine tubing:** 10 to 6 daily through January 3, weather permitting. It showed Closed on weekdays.
- **Wolfeboro market:** on winter break, so it stops saying By schedule in late December.

### 4. "Out of season" on places open all year, and the reverse
- **Open all year:** UNH Observatory, public skating at UNH's Whittemore Center, Bellamy Park, Oyster River Forest, Mill Pond Nature Sanctuary, Otter Brook, Surry Mountain, Fanny Mason Town Forest, Warwick Preserve. Whitefield Common and the Harrisville walking tour too.
- **Canaan market:** moves indoors Sundays 9 to noon in the cold months.
- **Only part of the year:** Bedrock Gardens (May to October), Granite State Fair (September), Spring Harvest Maple Farm (March).
- **Hours by season now fill in:** Dover Community Trail, Dover Skatepark, Henry Law Park, Bellamy Park, Devil's Hopyard, Sunnycrest Farm.

### 5. Search
"playground" ranked places with Playground in the name ahead of parks down the street. From Laconia the first result was in Dover, 99 minutes away. After Maine's fix is extended to New Hampshire, parks in town lead in all nine towns tried. Camp Morgan in Washington becomes a play card, because as a trail it would have jumped to third place in every town.

### 6. "Check ahead" on things you can see any day
Ten new cards, most of them covered bridges, and eight older outdoor places now say Open until dusk. The ten new ones say "No hours posted, so plan a daylight visit", as older cards do. Ten older town parks with playgrounds get the missing Playground tag, so the Playgrounds filter finds them.

## Calls made, worth a second look
- **Yearly labels:** the ice and snow wording comes back every winter by itself, as in Maine.
- **Jan 10 labels** lapse by themselves. If Storrs Hill, Whaleback, Abenaki or the Skiway are still closed then, the cards go back to Open. Look again around January 8.
- **Cold River Bridge (p931):** the state lists it as closed with barriers. The card says to look from the road, so it still counts as something to see.
- **Everett Arena:** skating runs until 2, not 1, on weekdays December 28 to January 1. The card's text already says so; the hours line can't hold one week's change.
- **Canterbury Shaker Village:** the grounds are free all year but the card says May to October. Left, since "Open" beside a $25 price in January would mislead.
- **Museum of the White Mountains (p253):** in past years it closed from mid-December to about January 20. Nothing posted for this winter, so it is unchanged.
- **Salem market:** says "Closed Christmas Break" with no dates.
- **No holiday closing posted** at Indoor Ascent, AVA Gallery, the Lake Sunapee art center, Studio 550, the Rochester museum and the Audubon centers. Their cards already say Check holiday hours on January 1.
- **Events at closed trails:** the first dates of Great Glen's snowshoe tour and Jackson's Saturday ski league are December 26. The tour already says it needs snow.

## Can wait
- Farm shops never say "Check holiday hours", because the site skips that note for anything outdoors. In `index.html`, `holUnsure` could count `p.ty==="farm"` too. It touches all four sites, so it needs its own look.
- The check that found section 4 compares each card's season with its own hours line. It would likely find the same slips on the other three sites.
- New Year hours for New Hampshire libraries were not checked.

## Sites that refused
None. Two addresses failed on their own: an old King Pine tubing page (the current one worked) and 550arts.com.
