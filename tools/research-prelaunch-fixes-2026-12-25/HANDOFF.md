# Pre-launch fixes, all four sets in one job

Made December 25, 2026 in the cloud, on branch `research/prelaunch-fixes-dec-25`, tested on `main` at `2351b7195`. Nothing here is live and `main` was not touched.

**This replaces the step lists in four older hand-offs** (Maine live check, Maine launch week, New Hampshire live check, season check). Those files still hold the reasons, the sources and the longer lists of small finds.

**Result:** the four sets fit together. Applied in the order below, `check.js` ends `All clear`, 914 of 914 search tests pass, and the season check passes. The changed pages were looked at in a browser at phone and computer size.

**Deadline:** Part 1 (Maine and New Hampshire) must be live before Monday, December 28.

## Before you start

- Normal order: North Jersey's half-finished publish first (Part 0), then Part 1, then Part 2, then Alberta and Part 3.
- If North Jersey can't be finished in time, use "Maine first, from a second folder" below.
- Only one session at a time in the PC folder. Change `AGENDA.md` only by adding at the end or replacing exact text, after `node tools/agenda-backup.js`.
- `run.js` changes data and code files only. It never builds, commits or publishes. Each step prints a check mark when its count is right, "(already in)" on a second run, or `?` with the details. A field changes only if it still holds the value the fix was written against, so nothing newer is overwritten.

## Part 0. North Jersey first

Finish and publish North Jersey as planned. Its new places make four search tests fail with or without these fixes, so expect them there. Its own hand-off named only the first two:

| Search | Should be near the top | Where it lands |
|---|---|---|
| pumpkin patch | Secor Farms | 11th, wanted in the first 8 |
| mine | Sterling Hill Mining Museum | 4th, wanted in the first 3 |
| native american | Historic Speedwell | 4th, wanted in the first 3 |
| ice skating | Mennen Sports Arena | 6th, wanted in the first 5 |

The owner was promised that "pumpkin patch" and "mine" get a real fix, not a looser test. Places were tested with stand-in pins, so exact positions may differ a little.

## Part 1. Maine and New Hampshire, before Monday

1. `git status` (must be clean), `git pull`, `node tools/agenda-backup.js`
2. `git fetch origin research/prelaunch-fixes-dec-25`
3. Get the files (one line):
   ```
   git checkout origin/research/prelaunch-fixes-dec-25 -- tools/research-me-live-check-2026-12-25 tools/research-me-launch-week-2026-12-25 tools/research-nh-live-check-2026-12-25 tools/research-season-check-2026-12-25 tools/research-prelaunch-fixes-2026-12-25 tools/season-check.js tools/season-check-ok.json
   ```
4. Read the pages under "Read again on the day". If one has changed, edit its row in the file named there before step 6. The count in step 6 then shows `?` for that set, which is expected.
5. `node tools/events-scan.js maine --check`. Look for the 41 listings under "Not settled" in the launch-week hand-off, mostly library calendars that refuse the cloud. Skip this if time is short: none showed a sign of being off.
6. `node tools/research-prelaunch-fixes-2026-12-25/run.js launch`. Expect `All 10 steps as expected.`

   | Step | Count |
   |---|---|
   | Maine cards | 76 fields |
   | Search order and shared-link drive time, all sites | 6 edits |
   | Maine launch week | 43 fields |
   | New Year's Eve events | 2 added (0 after December 31) |
   | New Hampshire cards | 94 fields |
   | New Hampshire playground search | 1 edit |
   | Maine seasons and hours | 74 fields |
   | Doubled fields | 11 Maine rows, 2 New Hampshire rows |
   | No Christmas trees after Christmas | 6 edits |
   | Season check added to `check.js` | added |

7. `node tools/parking-hint.js --write` (needs the map files on chuchu; not run in the cloud, so its count isn't known)
8. `node tools/check.js`. Expect `All clear. Preview, then publish.` Two notes are normal:
   - "season and hours disagree on 6 cards": those are North Jersey's and Alberta's, fixed in Parts 2 and 3. Don't accept them.
   - "Why go" names Burnt Coat Harbor Light and Louise Clements Memorial Library. Both read fine: `node tools/why-go.js --accept "Name"` for each.
9. Preview (list below), publish, `node tools/verify-live.js`.
10. **Needs the owner's yes first:** the New Hampshire trip list loses one name, Barrington Town Museum (it is in Rhode Island). `node tools/listed-places-sql.js nh`, then run the SQL the usual way. The list goes from 1,136 names to 1,135.

## Part 2. North Jersey, once all its places are live

1. `node tools/research-prelaunch-fixes-2026-12-25/run.js nj`. Expect `All 2 steps as expected.`: 83 fields, then 15 rows tidied. If it says "not listed yet: 6", some counties aren't in; the rest went in, and it can run again later.
2. `node tools/check.js`, preview, publish, `verify-live.js`.

This one is worth doing by Saturday or soon after: 11 tree farms and farmers markets say Open on December 26 or 27 though their season is over.

## Part 3. Alberta, with or without its waiting batch

1. `node tools/research-prelaunch-fixes-2026-12-25/run.js ab`. Expect `All 2 steps as expected.`: 49 fields, then 7 rows tidied.
2. `node tools/check.js`, preview, publish, `verify-live.js`.

With the waiting batch in:
- Search test "outdoor rink" fails (Centennial Park Outdoor Rink is 8th, wanted in the first 6). That comes from the batch, not from these fixes.
- The season check lists Peter Lougheed Discovery Centre. It is fine: `node tools/season-check.js --accept`.
- If the batch session renames "Confederation Park toboggan hill", run Part 3 before the rename.

## Maine first, from a second folder

Use this only if North Jersey can't be finished before Monday. It was rehearsed on copies, start to finish, and worked. The North Jersey folder is not touched until step 5, and its unsaved work stays where it is.

1. Make a new folder outside `Project Free Afternoons` (on chuchu or the laptop) and get a clean copy of the site there:
   ```
   git clone https://github.com/mistysp200/free-afternoons.git fa-launch
   cd fa-launch
   ```
2. Do Part 1 from step 2. In a fresh copy, `CLAUDE.md`, `AGENDA.md`, `supabase/` and the map files are missing, so read `CLAUDE.md` in the old folder first, and skip the agenda backup and, on the laptop, step 7. `check.js` still ends `All clear` without them.
3. Publish from that folder: `git add -A`, `git commit -m "Maine and New Hampshire fixes before launch"`, `git push origin main`, then `verify-live.js`.
4. Don't run Part 2 or Part 3 from there. Leaving `nnj/places.js` alone is what keeps step 5 easy.
5. Later, in the North Jersey folder, before it publishes anything:
   ```
   git add -A
   git commit -m "North Jersey: work in progress"
   git pull --no-rebase
   ```
   Expect conflicts in `nnj/index.html` and `nnj/homeschool.html`, and perhaps other built files. Both are built files, so take the published copy and rebuild:
   ```
   git checkout --theirs nnj/index.html nnj/homeschool.html
   git add -A
   git commit -m "Bring in the launch fixes"
   node tools/check.js
   ```
   If git names a file that is not built by `check.js` (`places.js`, `events.js`, the main `index.html`, anything in `tools/`), stop and merge it by hand. The rehearsal had none.

**The risk:** small for Maine and New Hampshire, since they go out from a clean copy that passed every check. The real risk is afterwards: a North Jersey session that pushes without step 5 is refused by GitHub, and forcing that push would wipe out the launch fixes. Never use `--force`. Tell the North Jersey session about step 5 before it goes on. The rehearsal used the finished batch as the unsaved work; the real folder may hold a different part of it.

**What was the same after step 5:** Maine, New Hampshire and Alberta matched the published copy exactly, and all 1,260 North Jersey places were there.

## Read again on the day

Use `tools/read-page.js`. `A` is `tools/research-me-live-check-2026-12-25`, `B` is `tools/research-me-launch-week-2026-12-25`, `N` is `tools/research-nh-live-check-2026-12-25`.

| Page | Why | Row to change |
|---|---|---|
| quarryroad.org/conditions | Free ski day is Monday, December 28 | `B/fixes.json` |
| skiblackmountain.org/mountain-report | Closed December 26, tubing off until January 2 | `B/fixes.json` |
| saddlebackmaine.com/mountain-report | Candy Cane Hunt; hoped to ski December 26 | `B/fixes.json` |
| www.windham.lib.me.us | December 31 hours "to be announced" | `B/fixes.json` |
| mtabram.com, titcombmountain.com, sugarloaf.com (tubing) | Opening days not set | `A/card-fixes.json` |
| mainehuts.org/trail-conditions-and-updates | Huts hope to open December 31 | `A/card-fixes.json` |
| brunswickme.gov/463/Winter-Activities | Rinks wait for cold | `A/card-fixes.json` |
| Great Glen Trails, Franconia Inn, Jackson Ski Touring, Bretton Woods | Waiting for snow | `N/card-fixes.json` |
| Whaleback, Abenaki, Storrs Hill, Dartmouth Skiway | Opening days not set | `N/card-fixes.json` |

For Parts 2 and 3 only: skicampgaw.com, and Edmonton's toboggan hill list on data.edmonton.ca (`fixes-nj.json` and `fixes-ab.json` in the season-check folder).

## Look at these in the preview

At phone width and at computer width. Everything but number 6 was seen in the cloud preview and looked right.

1. **Front page of each site**, no town chosen: draws, no sideways scrolling. In New Hampshire no farm says "Pick your own: christmas trees".
2. **Maine cards**, town set to Brunswick: Brunswick Mall Ice Rink ("Depends on the ice, check ahead"), Mt. Abram, Black Mountain, Quarry Road, Sugarloaf tubing.
3. **Shared links:** open `#go=p171` with the town set to Brunswick. The card and the list should both say 1 hr 34 min. Give it a second: the straight-line guess shows until road times load.
4. **Maine searches:** "playground" from Augusta (Augusta parks first, 3 minutes), "bowling" from Lewiston (Just-In-Time first).
5. **New Hampshire:** "playground" from Laconia (Laconia parks first), "Barrington" (no town museum), UNH Observatory ("By schedule").
6. **Maine events, not yet seen on a page:** on December 31 the L.L.Bean and Rockland parties are listed. On December 26 the Candy Cane Hunt says 10:30 am, and there is no snow tubing at Black Mountain.
7. **North Jersey, Part 2:** Stony Hill Farms ("Closed through Dec 31"), Lake Welch Beach (closed on weekends).
8. **Alberta, Part 3:** Ponoka Arena outdoor rink, Gallagher Park toboggan hill.

## What this job changed in the four sets

- **Ponoka Arena outdoor rink:** its source page is gone. The new one, ponoka.ca/outdoor-rink-odr, gives the same hours, so only the link changed. Alberta's count went from 47 to 48, and to 49 with the tree farm below.
- **Tree farms and markets that had ended:** 11 North Jersey farms and markets said Open between Christmas and New Year, and two more said "Check ahead". Ten have an earlier last day in their own hours line. The other three (Shale Hills, Wyckoff's, Alger) sell only Christmas trees and give no last day, so they close from December 25. North Jersey's count went from 70 to 83. Alberta's R Family farm got the same.
- **Christmas trees after Christmas:** the "Pick your own: christmas trees" tag, and the lift it gives in the Suggested list, stop on December 25 on all four sites (`trees.js`).
- **Doubled fields:** 35 rows held the same field twice, with an empty one first. The page already used the second, so nothing changes on screen (`tidy.js`).
- **Backwards hours:** North Star Orchards was the only one, and the season set already fixes it.
- **Running twice:** Maine's two scripts complained on a second run once New Hampshire's had run. Fixed.

## Open, none of it blocks Monday

- Ponoka Golf Course ski trails and Tom Hamilton Memorial Hill use the same dead town page. No new page was found for either.
- Odell Park (Franklin), Liberty Tree Park and B&M Railroad Park (both Alton), New Hampshire, now have the Playground tag but still say "Out of season" from December to March. Their pages give no season; the dates are our own guess. The skate park in Franklin is the same.
- Labels that end January 10 lapse by themselves. Look at Maine's and New Hampshire's ski hills again around January 8.
- Maine Bound (Orono) says Open on January 1. Its page doesn't mention the day.
- 303 Maine cards read "[address]. We've checked but nowhere official lists this information." The owner was asked whether to start it with "Parking:".
- The rest is listed under "Can wait", "Noticed, not changed" and "Calls made" in the older hand-offs.

## Tested and not tested

- **Tested on copies of `main`:** Part 1 alone; all parts; all parts with North Jersey's 156 waiting places; Part 1 and 3 with Alberta's 274 waiting places and 91 events; every part a second time; the second-folder route.
- **Looked at in a browser:** about 50 changed cards across the four sites, the searches above and every front page. The preview host doesn't serve photos, so photos were not seen. No code here touches them. The Events tab was not looked at either; its changes were checked in the data only.
- **Read as text:** the label every changed card shows on 16 dates from December 26 to October.
- **Not run:** the parking hint, `events-scan.js`, `verify-live.js` and the trip-list SQL. They need the PC.

## Leftover to delete

`preview-prelaunch-dec-25` on GitHub is a throwaway copy used for the browser look. Never merge it. The cloud isn't allowed to delete branches, so from the PC: `git push origin --delete preview-prelaunch-dec-25`.
