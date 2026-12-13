# First prompt for the PC session: new kinds of places and family discounts

Read CLAUDE.md first. Work on branch `research/place-types-discounts` (from main 3830b8e). Research files are in
`tools/research-place-types-2026-12-13/`; delete that folder before publishing to main. Keep `tools/place-types.md` (the new
checklist of kinds; it stays in the repo). Start with `node tools/upkeep.js`. Opus for step 2 (site code), Sonnet is fine for the rest.

Read `REPORT.md` in the research folder first: it explains why these kinds were missed and what this pass did and didn't reach.

## 1. Add the places (all three sites)
Files: `maine-south-places.json` + `maine-north-places.json` (21) → places.js; `reddeer-places.json` (26) → reddeer/places.js;
`nnj-fun-places.json` + `nnj-base-places.json` (45) → nnj/places.js.
- **Geocode first.** Every record has `ll: null` and an `_addr` (geocoding was blocked from the cloud). Look each up (Nominatim),
  fill `ll` to 4 decimals, check it lands in the right town. add-places.js drops `_addr`, `_kind` and `_note`.
- **Read every `_note`** and fix, drop or recheck on the place's own site. Watch for: addresses marked "from general knowledge"
  (Bergen County Zoo, Butler library, SEA LIFE, Greenwood Gardens): confirm or blank; places that may be closed (Escape Room NJ Pompton
  Lakes, Family Time Dine & Play Auburn reopening, Treehouse Indoor Playground x3, Sky Zone Wayne vs. Pine Brook); Turtle Back Zoo prices
  read from an old copy; winter tubing parks with no 2026-27 opening date yet (Hermon, Sugarloaf, Bigrock, Mountain Creek, WinSport).
- Where a price isn't stated, leave `kc`/`ac` out (never 0 unless it's free). Use "Check the website for prices" in `ct` if needed.
- A dry run in the cloud added all 92 with no errors. Then `node tools/build-drive.js` and the region builds.
- Duplicate check: SEA LIFE and LEGOLAND are both inside American Dream; keep both as separate places, same `pk` address.

## 2. Discounts on listings (Opus) — ask Ryan before building if anything below is a new direction
Files: `discounts-maine.json` (32), `discounts-reddeer.json` (33), `discounts-nnj.json` (28). Each has `venues` (place names; most match
listed places exactly), a card `line`, `who`, `how`, `dates`, `src`.
- Add an optional place field `dc`: an array of `[line, kind, url, until]` (`until` "YYYY-MM-DD" or ""). Write each program's line onto
  every listed venue it names. Skip venue names that aren't on the site yet (list them in the summary).
- Show up to two `dc` lines under the price on a card with a small ticket mark; the detail view lists all with who qualifies and the link.
- Add one Cost chip, "Has a family deal" (places with any current `dc`). Keep "Library pass available" (`libpass`) and set that flag on
  venues the library-pass programs name.
- `upkeep.js`: report `dc` entries past their `until` date.
- Dated free days (NPS/Parks Canada fee-free days, Museums on Us first full weekends, Family Day free admission) also go into events.js
  with add-events.js where the date is posted.
- Don't add programs whose `_note` says the terms or dates aren't confirmed for 2027 as dated events; keep them as `dc` lines without dates
  only if the program itself is ongoing (e.g. Slugger's Reading Challenge returns each summer).

## 3. Source maps and the checklist
Add a "Kinds coverage" table to tools/sources-maine.md, sources-reddeer.md and sources-nnj.md from the `*-report.md` files:
each kind from tools/place-types.md, how many places, and what's still to check. Fold the unconfirmed candidates in as the to-do list.

## 4. Check and publish
`node tools/check.js`. Ryan asked for this work, so publish to main once it says All clear, then tell him what went live
(counts per site, and the deal line on a sample card). Spot-check an indoor play place and a deal line on a phone.

## Still to research (second pass, cloud)
This pass ran out of search and fetch limits about a third of the way through. The `*-report.md` files list the kinds and towns not reached:
Maine candlepin bowling, rinks, climbing, mini golf, horseback, Lewiston/Augusta/Waterville fun centers; Alberta Calgary and Edmonton
arcades, escape rooms, go-karts, library passes, team reading programs; North Jersey rinks, ski hills, farms, playgrounds, go-karts,
ropes courses, Mountain Creek and American Dream deals.
