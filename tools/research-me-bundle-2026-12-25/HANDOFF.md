# Maine bundle: one hand-off for one PC session

Made December 25, 2026. Nothing here is live and `main` was not touched. This folder joins three finished pieces of research, so one session can put them all on the Maine site before Monday:

- 159 places and 76 events for Maine's thinnest counties (batches 1 and 2, `tools/research-me-thin-2026-12-24/`)
- 126 food picks and 79 month fixes (`tools/research-me-food-2026-12-24/` on its own branch)
- 17 small fixes to cards and events already live

Use only this file for the steps. The separate hand-offs stay as background; nothing in them needs doing twice.

**Three stages, each published by itself.** If the session has to stop, whatever is published stands. Stage 1 needs no pins and takes the least work, so it goes out first.

| Stage | What goes in | Needs |
|---|---|---|
| 1 | 79 month fixes on food, 17 card and event fixes, 66 events at places already live | nothing |
| 2 | 159 places, then the 10 events held at them | pins |
| 3 | 126 food picks (128 rows) | pins |

## What it does for the site

| County | Places now | After | Events now | After |
|---|---|---|---|---|
| Piscataquis | 50 | 80 | 14 | 20 |
| Androscoggin | 57 | 87 | 58 | 59 |
| Franklin | 67 | 106 | 26 | 30 |
| Sagadahoc | 77 | 89 | 16 | 44 |
| Somerset | 86 | 105 | 26 | 26 |
| Aroostook | 98 | 119 | 29 | 32 |
| Waldo | 100 | 102 | 23 | 34 |
| Washington | 135 | 138 | 13 | 22 |
| Lincoln | 122 | 122 | 18 | 32 |
| Penobscot | 105 | 106 | 85 | 85 |

Maine goes from 2,443 listings to 2,602. With all of it in, listings with no food pick within 6 miles drop from 351 to about 163 (from 388 if the places went in without the food), and in January from 682 to about 270.

**Test result.** Every step below was run in order on a copy of `main` at `e59f690d`, with stand-in pins at town centers. Each of the three stages ended `All clear. Preview, then publish.` Not run, because the cloud shell has no internet or map files: `lookup.js`, `build-drive.js`, `recheck.js add`, `verify-live.js`. Real pins can move the search order, so trust your own run over this one.

## Before you start

1. Read `CLAUDE.md`. `git pull`, `git status`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/me-thin-counties-dec-24`, then `git checkout origin/research/me-thin-counties-dec-24 -- tools/research-me-bundle-2026-12-25`.
3. If `main` is newer than `e59f690d`, carry on: the scripts skip and print anything that changed or is already listed.
4. Read web pages only with `tools/read-page.js`. If a site refuses, stop there, note it and tell the owner.

In the steps, `B` stands for `tools/research-me-bundle-2026-12-25`. Type the full path.

## Stage 1: no pins needed

1. `node B/food/apply-months.js` (expect `79 of 79`).
2. `node B/apply-cards.js` (expect `fields changed: 39 skipped: 0`). It adds two missing winter ice rinks (Wilton, Madison), fills out Houlton Riverfront Park, and fixes hours, a phone number, links, parking and fees.
3. `node tools/add-events.js events.js places.js B/events-stage1.json` (expect 66; it leaves out any whose dates have passed).
4. `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.

Soonest dates: Oak Point Farm's Winter Sleep story trail (up now), Topsham library's movies December 29 and 30, story times from December 28, the Last Night Belfast contra dance December 31, Bath's indoor Half Pints skate from January 2.

## Stage 2: places

1. `node tools/local-pins/lookup.js me --file B/lookup-places.json`
2. `node B/use-pins.js places`. It joins the pins to the places and writes `research/me-bundle-places.json`. It prints two lists:
   - **LOOK**: used, but check each on the map. `B/pins.md` says where each pin belongs.
   - **LEFT OUT**: no sound pin. Try `lookup.js me --find "<name>" --town <town> --address "<address>"` with what `pins.md` says.
3. Put your decisions in `research/me-bundle-choices.json` and run step 2 again. The form is at the top of `use-pins.js`. Never type a pin by hand and use no Google data. Preserves and town parks may be approximate (`"pa": 1`). Leave out what can't be put on the right road, and say so.
4. `node tools/add-places.js places.js research/me-bundle-places.json`
5. `node tools/add-events.js events.js places.js B/events-stage2.json` (10; an event is skipped if its place was left out). Two are on **December 31** at the Belfast Maskers theater, so do that pin first.
6. `node tools/build-drive.js`, then `node tools/why-go.js --accept`, then `node tools/recheck.js add B/evidence.json`. `recheck.js` refuses words that aren't on the page. Here that may only mean a curly quote or a paraphrase, so don't chase them now: list them for later.
7. `node B/note-restrooms.js`. It records the new places where no page mentions a restroom, so nobody searches for them again.
8. In `tools/topic-rules.js`, sledding: add Maine Outdoor Wellness Center to the list (it lends sleds) and Infinity Farm to the "not" list (camp and craft days only).
9. `node tools/check.js`. Expect up to nine search tests to fail: from Wiscasset, "museum", "lighthouse" and "free museum" now find a nearer small place first (Southard House in Richmond, Doubling Point in Arrowsic, Phippsburg's museum). Maine Maritime is 3rd and Pemaquid Point 6th. If those are the only failures, `git apply B/search-cases.patch`, run it again, and note it for the owner. Any other failure is real.
10. `node tools/listed-places-sql.js`, so trips work at the new places. Running that SQL needs the owner's own yes.
11. On "All clear", preview, publish, `node tools/verify-live.js`.

Pins that need care: Quill Hill (the trust's point may mark the turn, not the top), Baxter's Ledge Falls (the township is a guess), and anything with "Township" for a town.

## Stage 3: food

1. `node tools/local-pins/lookup.js me --file B/lookup-food.json`, then `node tools/local-pins/lookup.js nh --file B/lookup-food-nh.json` (Fold'd Community Diner is in Somersworth, NH).
2. `node B/use-pins.js food`, with the same two lists and the same choices file. It writes `research/me-bundle-food.json`. Pleasant Point Inn and The Birches have two rows each, summer and winter, and both get the same pin.
3. `node B/food/cover.js research/me-bundle-food.json`. Look at every LOOK line, or leave the pick out.
4. `node tools/food-append.js eats.js research/me-bundle-food.json`
5. `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.

Pins that need care, weakest picks and calls are in `food/NOTES.md`. Its own steps are replaced by these.

## At the end

Add a Done section to the end of `AGENDA.md`, and tell the owner: counts published per stage, places left out for want of a pin, how many pins are approximate, sites that refused, and the calls below.

## Calls made, for the owner to see

- **Baxter State Park** gets nine cards of its own, each a spot a family would aim for. If that feels like too many, fold the Ledges in first. The Roaring Brook and Katahdin Stream lots need a paid parking reservation from June to October, and the cards say so.
- **Outdoor rinks**: no town shows proof of ice this winter, so each card says to call.
- **Town farmers' markets** in small towns are in where a current official page gives a day and time.
- **MAINEiacs hockey** is in with $7 adult tickets and no game dates, which are only on the league's schedule.
- **Maple sugarhouses** carry 2026 hours marked as 2026. The 2027 weekend is March 27 and 28; look for new hours in February.
- **Restrooms** follow the owner's rule of December 24.
- **Not fixed**: the live Somerset SnowFest ice fishing derby (Lake George Regional Park) is dated February 13, but its own page also says February 14. It needs a call.

**Weakest places:** Van Buren and Madawaska farmers' markets, Narrow Gate Creamery (Dover-Foxcroft, call for prices), Lake Wesserunsett Beach, Hight Pond (Skowhegan), Islesboro Community Center, Wyman Lake Rest Area, Scott B. Paul Memorial Park (Strong), Clifford Woods (Farmington), Summer Street Park Trails (Lisbon Falls), Six Mile Lake (Marshfield).

**Left out on purpose:** `held-with-facts.json` has 28, with the reason for each. Airport Trail and Poplar Stream Falls (Carrabassett Valley) has trees down as of December 24, so look again in spring.

## Later, not now

- Seven Maine towns now have enough places for a page of their own: Madawaska, Fort Kent, Machias, Wilton, Fryeburg, Carrabassett Valley and Madison.
- `tools/research-me-thin-2026-12-24/live-card-fixes.md` holds smaller fixes that weren't worth a stop today.
- Places waiting on a person's browser or a phone call are in that folder's `HANDOFF.md`. maine.gov refuses automated readers, and three good places wait on it.

## Files

| File | What |
|---|---|
| `events-stage1.json`, `events-stage2.json` | 66 and 10 events |
| `places.json`, `lookup-places.json`, `pins.md`, `trailhead-points.json` | 159 places; the form `lookup.js` takes; where each pin goes; 23 points printed on trail pages, used only as a check or an approximate pin |
| `use-pins.js` | joins looked-up pins to places or food |
| `card-fixes.json`, `apply-cards.js` | fixes to live cards, each with its source; a field that changed since is skipped |
| `evidence.json` | page words behind hours, cost and parking |
| `restrooms-not-stated.json`, `note-restrooms.js` | places already checked for restrooms |
| `search-cases.patch` | the nine search tests |
| `food/` | picks, months, held leads, notes |
