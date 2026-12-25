# Maine family events from calendars: hand-off for a PC session

Made December 25, 2026. Nothing here is live and `main` was not touched. 99 events for the Maine site, each read at its source and read again by a second reader, except four that were read once: Youth Curling (Belfast), the January ice skating (Presque Isle), and the second shows of Magic Tree House (May 1) and Star Wars in Concert (May 23).

It can go up before or after the Maine bundle (`tools/research-me-bundle-2026-12-25`). Stage 1 needs no pins and nothing from the bundle, so it fits in the same session as the bundle's own Stage 1.

| Stage | What | Needs |
|---|---|---|
| 1 | 77 events at places already live, and one fix to a live event | nothing |
| 2 | 1 event at Stratton Brook Hut | the bundle's places |
| 3 | 7 new places, then their 21 events | pins |

## Count by county

"Before" counts what is live plus the bundle.

| County | Before | New | After |
|---|---|---|---|
| Piscataquis | 20 | 0 | 20 |
| Washington | 22 | 6 | 28 |
| Somerset | 26 | 3 | 29 |
| Knox | 29 | 8 | 37 |
| Franklin | 30 | 7 | 37 |
| Lincoln | 32 | 17 | 49 |
| Aroostook | 32 | 14 | 46 |
| Waldo | 34 | 3 | 37 |
| Hancock | 42 | 20 | 62 |
| Sagadahoc | 44 | 0 | 44 |
| Oxford | 44 | 0 | 44 |
| Androscoggin | 59 | 4 | 63 |
| Kennebec | 65 | 13 | 78 |
| Penobscot | 85 | 3 | 88 |
| York | 97 | 0 | 97 |
| Cumberland | 239 | 1 | 240 |

## Soonest dates

- **December 28 to 31:** $1 Toy Story 5 matinees, The Grand, Ellsworth (Stage 3: do this pin first, or it misses the week)
- **December 28:** Family Climbing Night, Trenton; vacation day camp starts, Wiscasset
- **December 29 and 30:** video game club, story time and Pokemon club, Winthrop; story and craft time, Hallowell
- **January 1:** Penguin Plunge, Hendricks Head Beach, Southport
- **January 2 and 3:** Learn to Curl, Belfast (Stage 3); open climb, Rockport; hut lunches; WinterKids day, Lost Valley
- **January 4 to 7:** Caribou's ski and skating programs

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/me-events-calendars-dec-25`, then `git checkout origin/research/me-events-calendars-dec-25 -- tools/research-me-events-2026-12-25`. Below, `E` stands for that folder; type the full path.

**Stage 1**

3. Look at mainehuts.org/trail-conditions-and-updates with `tools/read-page.js`. The huts were closed on December 24 for fallen trees and expected to open December 31. If they are still shut, take "Weekend Hut Lunch at Flagstaff Lake" out of `events-stage1.json` for now, and check the live January 3 snowshoe too.
4. `node E/apply-cards.js` (expect `fields changed: 2`). It gives Explore Ecosystems, Ellsworth library, its 3:15 to 5:15 hours; today it shows none.
5. `node tools/add-events.js events.js places.js E/events-stage1.json` (expect 77; it leaves out any whose dates have passed).
6. `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.

**Stage 2**, only once the bundle's places are in

7. `node tools/add-events.js events.js places.js E/events-stage2.json` (1). Same check of the hut page first.

**Stage 3**

8. `node tools/local-pins/lookup.js me --file E/lookup-places.json`. Copy each sound pin into `ll` in a copy of `E/places.json` (keep it in `research/`). `_pin` says what to pin. An approximate one gets `"pa": 1`. No Google data, and never type a pin by hand. Drop a place with no sound pin, and its events are skipped by themselves.
9. `node tools/add-places.js places.js <your copy>`, then `node tools/add-events.js events.js places.js E/events-stage3.json` (21).
10. `node tools/build-drive.js`, `node tools/why-go.js --accept`, then `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.
11. `node tools/listed-places-sql.js`, so trips work at the new places. Running that SQL needs the owner's own yes.

At the end, add a Done section to the end of `AGENDA.md` and tell the owner the counts, what was left out and any site that refused.

**Test result.** Run on copies of `main` at `e59f690d` with stand-in pins at town centers: Stage 1 alone, Stages 1 and 3 without the bundle, and everything on top of the whole bundle's places and events (its food picks were left out). Each ended `All clear. Preview, then publish.` Not run in the cloud: `lookup.js`, `build-drive.js`, `verify-live.js`.

## Calls made, for the owner to see

- **Washington County (6):** the Calais, Baileyville and Princeton library programs come from a county guide kept by Maine Families of Washington County, last edited August 6, 2026. The libraries post no schedule themselves. The guide matches the Lubec and Machias libraries' own times, and each listing says to call first.
- **College basketball (17):** 61 home games at four small colleges, folded into 17 listings. The live Bates, Colby and Husson games are one each. No ticket prices are posted. Two January 9 games show other times on the visitors' sites; the home team's time is used.
- **Classes with one sign-up:** in, when open to anyone and not marked full. Small ones at the same Y are folded together. Many Y classes cost less for members, and the price line says so.
- **MDI YMCA's free events:** read as open to everyone. The guide keeps six other free programs for island residents and doesn't put that limit on these.
- **Hut lunches:** the page says nothing about kids. Flagstaff Lake is an easy 2.2 miles each way; Stratton Brook is a real climb and the text says so.
- **Penobscot Bay Y open climb:** the page doesn't say whether a day pass covers the wall, so the text says to call.
- **Penobscot artist Firefly, Camden Opera House:** not billed as a kids' show; in because youth get in free on a Sunday afternoon.
- **Youth Curling, Belfast:** the page says every Sunday in season without listing dates. Starts January 10 and stops before Easter.
- **Presque Isle ice skating, January 6 to 27:** dates and price are only in Caribou's sign-up catalog, read in a browser on December 25, with 8 of 13 spots left. Nothing says whether skates are included.
- **After School Arts Lab, Presque Isle:** the center calls its dates tentative, and the text says so.
- **FIRST Robotics, Skowhegan, April 3 and 4:** free and well backed, but two addresses are printed for the school. Not urgent.
- **Union Fair, August 4 to 8:** the dates are on the fair's own page; 2027 prices aren't.

**Weakest picks:** After School Swim Lessons (Wiscasset), Little Chef, Big Chef and Zumbini (Damariscotta), Bogey Monster golf (Caribou), Healthy Kids Day (Bar Harbor, a date with no program yet).

**Held:** Flamingo Festival, Southwest Harbor (its 2027 dates look left over from 2026). The rest, with reasons, is in `left-out.md`.

## Sites that refused

Stopped at each one, no workarounds: grandonline.org, pcia.finnlyconnect.com and widgets.courtreserve.com (robots rules). Add them to `tools/refused-hosts.json`.

Could not be read, which may not be a refusal: lakegeorgepark.org, fryeburgrec.com, moosestompers.com and sahs.msad54.org (robots file unreachable); theneighborhoodhouse.com and extension.umaine.edu/hancock (site errors).

**Slow spots a person's browser would settle:** public skate times at Midcoast Recreation Center (Rockport) and Piscataquis County Ice Arena (Dover-Foxcroft); the January pool and gym schedules at the Waldo, Penobscot Bay and Boothbay Ys and Wiscasset, which are PDFs whose columns scramble.

## Where to look next

- **Add to the weekly scan** (probe the feed type first): georgesriver.org/events, baileylibrary.org/eventlistings, farmington.edu/events, western.maineaudubon.org/events, mainehuts.org/events.
- **By hand, in season:** Damariscotta Y guide (late April), Boothbay Y guide (early February), MDI YMCA guide and Caribou rec booklet (August, September), Wiscasset MyRec (January, for February vacation camp), wcresourceguide.org (twice a year).
- **Piscataquis, Oxford and Sagadahoc gave nothing new.** Their readable calendars are used up until January and February dates are posted, so another pass now would be slow going.

## Files

| File | What |
|---|---|
| `events-stage1.json`, `events-stage2.json`, `events-stage3.json` | 77, 1 and 21 events, soonest first. Fields starting with `_` are notes; the add script leaves them out |
| `places.json`, `lookup-places.json` | 7 new places, `ll` empty; the form `lookup.js` takes |
| `card-fixes.json`, `apply-cards.js` | the one fix to a live event |
| `left-out.md` | calendars read, leads held, refusals |
