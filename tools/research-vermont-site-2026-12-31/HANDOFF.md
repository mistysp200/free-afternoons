# Vermont site: hand-off

Finished January 1, 2027, on `main` at `ad421226`. Branch `research/vermont-site-dec-31`. Nothing here is live, no database was touched, and Vermont stays hidden until Ryan says yes.

**The Vermont page works.** It has 255 towns, 478 places (the 473 southern ones are already added here), 16 stories with 14 photos, a homeschool page, 43 free-help entries, privacy, terms and invite pages. `node tools/check.js` says All clear.

## The one switch
`const HIDDEN = ["vt"];` in `tools/build-lib.js`. While "vt" is in it, every Vermont page is noindex, out of the sitemap and linked from nowhere, and `check.js` fails if a public page links to it. To launch: make it `[]`, run `node tools/check.js`, look at the pages, publish. Once the branch is merged the pages can be opened by anyone who types the address, even while hidden.

## What changes on the live sites
The four main pages are byte for byte the same as `main`. Six files each gain the `/vt/` address and nothing else: `sw.js`, `nh/sw.js`, `nnj/sw.js`, `reddeer/sw.js`, `signed-in.html`, `404.html`. Region menus change only at launch.

## Steps for a PC session
1. Read `CLAUDE.md`, `git pull`, `git status`, no other session in the folder, `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/vermont-site-dec-31`, then `git merge origin/research/vermont-site-dec-31`. If `tools/place-order.json` or `tools/place-slugs.json` conflict, keep main's copy; `check.js` rebuilds them.
3. Banner: Ryan chose Lake Willoughby (number 1) on January 1, 2027, and it is in place. For the sharpest picture, download the original ("file" of number 1 in `banners.json`) and run `node tools/research-vermont-site-2026-12-31/use-banner.js 1 <downloaded photo>`, then `node tools/build-invite.js --images`, and put the other four `invite/card.jpg` files back with `git checkout`.
4. Southern places are in: skip steps 2 and 3 of the southern hand-off and the restroom and why-go parts of step 4. Still to run from it: `parking-hint.js --write`, `recheck.js add`.
5. Add the other Vermont batches when their own hand-offs say they're ready: northern places, sports, food, events. `town-rec-vt.json` goes in `tools/town-rec.json` as `vt`.
6. `node tools/build-drive.js vt` (drive times and nearby minutes; the cloud can't reach the road server).
7. `node tools/check.js`, then publish hidden.

## Before launch
- Northern Vermont places. Big names still missing are almost all there: ECHO, Shelburne Museum, Ben & Jerry's, Stowe, Smugglers' Notch and more (`node tools/region-check.js vt`).
- Food, events and sports. Drive times.
- The database: three files in the private project folder `free-afternoons/vermont-2026-12-31/database` (not here, because this repo is public). Needs Ryan's yes. Compare with `supabase/031_new_hampshire.sql` first. Until it runs, signing in, trips and tips won't work on the Vermont page.
- Sign-in, the map and weather on the Vermont page: the cloud can't reach those servers, so they weren't tried.
- Homeschool page: have the lawyer look with the other legal questions. Open points are in `homeschool/NOTES.md` and `factcheck/FINDINGS.md`. The Agency's December 1, 2026 report on home study law isn't posted yet; it could lead to changes in 2027.
- Free help: recheck entries with end dates (`help/NOTES.md`): no-heat line April 4, Crop Cash and Crisis Fuel April 30, 2027.
- Search tests for Vermont start by themselves at launch; add typed cases to `search-tests.js` then.

## Calls made
- Banner: Lake Willoughby, Ryan's pick. It is the only one nothing like Maine's and New Hampshire's mountain views. Small campers show at its lower right.
- `banners.json` notes a doubt or two: photo 2's page says only "Vermont"; photo 8's page names Chittenden Reservoir, not the state.
- "Barre" and "Barre Town" (also Rutland, St. Albans, Newport) are two towns each, as Vermont has them. Warner's Grant is left out: one address.
- Story photos that aren't the very thing in the story say so in their description: Davenport's 1837 motor, the Philadelphia gunboat, belugas in Alaska, limestone photographed in Ohio. The turnip story and the maple story have no photo.
- Holidays follow 1 V.S.A. 371, read January 1: Town Meeting Day, Bennington Battle Day and Indigenous Peoples' Day are added.
- No story on the Abenaki yet. It deserves its own careful research with Abenaki sources.
- Story lines still resting on one source are listed in `factcheck/FINDINGS.md`.

## Sites that turned the cloud away
UPI (human check), nrm.org and vermont211.org (refused the browser). Nothing waits on them.

The nine photos not chosen were taken out of `banners/`. Their sources stay in `banners.json`.
