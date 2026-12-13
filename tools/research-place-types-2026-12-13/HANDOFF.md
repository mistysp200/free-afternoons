# First prompt for the PC session: new kinds of places and family discounts

Read CLAUDE.md first. Work on branch `research/place-types-discounts` (from main 3830b8e). Research files are in
`tools/research-place-types-2026-12-13/`; delete that folder before publishing to main. Keep `tools/place-types.md` (the new
checklist of kinds; it stays in the repo). Start with `node tools/upkeep.js`. Opus for step 2 (site code), Sonnet is fine for the rest.

Read `REPORT.md` in the research folder first: it explains why these kinds were missed and what this pass did and didn't reach.

## 1. Add the places (all three sites)
Files (150 places in all, plus 171 town parks in step 1b; a cloud dry run added every one with no errors):
- places.js (48): `maine-south-places.json`, `maine-north-places.json`, `maine-pass2-places.json`, `minigolf-places.json`, `named-places.json`
  (includes Moose Mountain Adventure Park in Richmond and the Kenneth E. Stoddard Shell Museum).
- reddeer/places.js (47): `reddeer-places.json`, `reddeer-pass2-places.json`.
- nnj/places.js (55): `nnj-fun-places.json`, `nnj-base-places.json`, `nnj-pass2-places.json`.
- Records with `verify` in `f` were read on their own site but are missing a detail (named in `_note`): fill it from the site or keep the flag.
- Drop places whose domain now shows something else (pass 2 found rockinhorsemaine.com and All Play Belfast now show gambling sites; they
  were not added). Check Escape Room Brunswick's contact page the same way before adding it.
- **Geocode first.** Every record has `ll: null` and an `_addr` (geocoding was blocked from the cloud). Look each up (Nominatim),
  fill `ll` to 4 decimals, check it lands in the right town. add-places.js drops `_addr`, `_kind` and `_note`.
- **Read every `_note`** and fix, drop or recheck on the place's own site. Watch for: addresses marked "from general knowledge"
  (Bergen County Zoo, Butler library, SEA LIFE, Greenwood Gardens): confirm or blank; places that may be closed (Escape Room NJ Pompton
  Lakes, Family Time Dine & Play Auburn reopening, Treehouse Indoor Playground x3, Sky Zone Wayne vs. Pine Brook); Turtle Back Zoo prices
  read from an old copy; winter tubing parks with no 2026-27 opening date yet (Hermon, Sugarloaf, Bigrock, Mountain Creek, WinSport).
- Where a price isn't stated, leave `kc`/`ac` out (never 0 unless it's free). Use "Check the website for prices" in `ct` if needed.
- Then `node tools/build-drive.js` and the region builds.
- Duplicate check: SEA LIFE and LEGOLAND are both inside American Dream; keep both as separate places, same `pk` address.

## 1b. Town and city parks (Ryan: "Do we not have town-level parks?!")
Files (171 parks; a cloud dry run added every one, on top of step 1, with no errors): places.js (84) `maine-townparks-A.json`
(Brunswick incl. Capt. William A. Fitzgerald Recreation & Conservation Area, Topsham, Bath) and `maine-townparks-B.json` (22 more towns);
reddeer/places.js (83) `reddeer-townparks.json`; nnj/places.js (4) `nnj-townparks.json`. Each `.md` says which towns were walked.
- Same geocode and `_note` rules as step 1. Nine Alberta parks carry `_party: "pavilion"`: tag them `pavilion` as in step 2b.
- Belfast City Park is already listed and rents a pavilion (from $30): add the `pavilion` tag and `pty` from `maine-townparks-B.md`.
- Two are for residents only (Bicentennial Nature Park, Augusta; Stonybrook Swim Club, Kinnelon): keep that first in `ct` so no one drives
  there for nothing, or drop them if they read as clutter.
- Lake George Regional Park (Canaan) was found again; it's already listed and was left out.

## 1c. Washington County, family breweries, gear rental and lending
Files (a cloud dry run added all 56 on top of steps 1 and 1b): places.js `washington-places.json` (33), `breweries-maine.json` (7),
`gear-maine.json` (7), `thin-maine-places.json` (58: Lewiston-Auburn, York County, Skowhegan, Madison, Oxford County); reddeer/places.js
`breweries-reddeer.json` (2), `gear-reddeer.json` (5); nnj/places.js `gear-nnj.json` (2), `breweries-nnj.json` (6), `nnj-townparks-2.json` (59).
Pass 4: places.js `peninsulas-places.json` (48, Lincoln and Sagadahoc land trust preserves, libraries, town parks) and
`kennebec-aroostook-places.json` (26); reddeer/places.js `minigolf-reddeer.json` (6); nnj/places.js `minigolf-nnj.json` (5).
A cloud dry run added all of them with no errors.
- Ryan's limit: "keep the commercial listings very, very tight and only vetted, real family places." Each brewery's own site says kids
  are welcome (exact wording and URL in `breweries-report.md`); age or time limits go first in `tip`.
- Maine Beer Company is left off by Ryan's choice (its site only says under-21s are welcome with a parent). Don't add it.
  Ricker Hill's cider shop may sit better inside a farm listing. Krogh's (Sparta) is a brewpub kept for its kids' menu; drop it if it reads as a restaurant.
- Residents-only swim spots (Bicentennial Nature Park, Stonybrook Swim Club, Mount Hope Pond, James Roe pool, Mountain Lakes beaches): say so
  first in `ct`, or drop them if they read as clutter.
- Another research branch, `research/outdoor-maine-coast`, sweeps Maine's coastal counties. Merge whichever lands second with care:
  add-places.js refuses exact-name duplicates, but check near-duplicates (same preserve, different name) by town.
- Skip the Nylander Museum (Caribou says it's closed until further notice). Morris Farm (Wiscasset) was left out: its old domain now
  shows a casino page and the farm has new private owners. WinSport Mini Golf can merge into the existing WinSport card.
- Existing cards to tag `pavilion`: Collins Pond Park, Caribou (caribourec.org/?page_id=13); Riverside Park, Fort Kent (fortkent.org/recreation).
- Pavilions to tag `pavilion` (`_party` in the records): 5 in `nnj-townparks-2.json`, 4 in `thin-maine-places.json`.
- `thin-maine-report.md` has updates for existing cards: Lake Grove Park (Auburn) lends free canoes, kayaks and pedal boats; Kennedy Park
  (Lewiston) has an outdoor pool.
- `gear-report.md` has "Add to existing cards": rentals at parks already listed (Pyramid Mountain snowshoes, Sunrise Lake boats,
  Strathcona Wilderness Centre, Bower Ponds). Add a line to those cards rather than new listings. Merge Maine Bound Gear Library into
  the existing Maine Bound card if that reads better. Katahdin Gear Library shows a "November 2026 Closure" image: check it's open.
- **Maybe lists for Ryan** are in `breweries-report.md`, `gear-report.md` and `washington-report.md`. Leave those places out unless he says yes.

## Coverage by area
`COVERAGE.md` has places per county (Maine) and per town (Alberta, North Jersey). Thin areas: York, Androscoggin (Lewiston-Auburn),
Somerset, Oxford, Kennebec, Penobscot, Aroostook and Washington County in Maine; Calgary, Edmonton and the towns around them in Alberta;
nearly every North Jersey town. Add a check to check.js that prints this table, so thin areas show up after each pass.

## 2. Discounts on listings (Opus) — ask Ryan before building if anything below is a new direction
Files: `discounts-maine.json` (32), `discounts-reddeer.json` (33), `discounts-nnj.json` (28), `discounts-pass2.json` (33, with a `region` field; where it covers the same program as pass 1, e.g. Museums for All, pass 2 wins). Each has `venues` (place names; most match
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

## 2b. Birthday parties and pavilions (Ryan asked for this)
Files: `party-tags-A.json` to `party-tags-D.json` (records: region, n, party hosts|pavilion|both, line, url), `_party`/`_party_url` on
`minigolf-places.json` records, and `pavilion-systems.md` (which park agencies rent shelters, and how).
- Add two `f` flags, `party` (the place hosts birthday parties) and `pavilion` (a shelter or pavilion can be reserved), and a field
  `pty` = `[line, url]` shown in the detail view ("Birthday party packages from $249" / "Picnic pavilion you can reserve").
- Add a "Birthday parties" filter chip that shows both, with the card saying which: "Hosts parties" or "Pavilion rental".
- Only tag from these files; they are all from each place's own site (some from an own-site search result; `_note` says so: open the page once).
- Tagging is partial: 196 places checked of about 700 candidates (146 tagged; many `party-tags-C` records rest on a menu link to the
  party page, which `_note` says: open it once) (`party-candidates.txt`, not-reached lists in `party-tags-A.md` and `-B.md`).
  The next cloud pass continues it; the PC session applies what exists.

## 3. Source maps and the checklist
Add a "Kinds coverage" table to tools/sources-maine.md, sources-reddeer.md and sources-nnj.md from the `*-report.md` files:
each kind from tools/place-types.md, how many places, and what's still to check. Fold the unconfirmed candidates in as the to-do list.

## 4. Check and publish
`node tools/check.js`. Ryan asked for this work, so publish to main once it says All clear, then tell him what went live
(counts per site, and the deal line on a sample card). Spot-check an indoor play place and a deal line on a phone.

## Still to research (cloud)
Ryan's ask: every county on all three sites, town by town, for parks and outdoor spots. Queue: Maine inland counties (Androscoggin,
Oxford, Franklin, Kennebec, Somerset, Piscataquis, Penobscot, Aroostook), then Central Alberta, then North Jersey. Coastal Maine is on
`research/outdoor-maine-coast`. Keep `COVERAGE.md` current per county.
All passes ran into the shared search and fetch limits. The `*-report.md` files list the kinds and towns not reached. Also left:
mini golf in Alberta and North Jersey (`minigolf-report.md`), 20 places named in listings (`named-shortlist.md`, incl. Statue of Liberty /
Ellis Island for NNJ), party tags for ~510 places (resume from `party-tags-D.md`, "Not reached"), leads in `fill4-report.md` and `peninsulas-report.md`, pavilion pages for Alberta Parks, Parks Canada, Edmonton, Red Deer and Maine towns. Earlier list:
Maine candlepin bowling, rinks, climbing, mini golf, horseback, Lewiston/Augusta/Waterville fun centers; Alberta Calgary and Edmonton
arcades, escape rooms, go-karts, library passes, team reading programs; North Jersey rinks, ski hills, farms, playgrounds, go-karts,
ropes courses, Mountain Creek and American Dream deals.
Town parks still to walk: North Jersey pages not reached in `nnj-townparks-2.md` (Morris County directory, Passaic County parks, Lincoln Park, Parsippany); Maine Freeport to Rockport, Hallowell,
Farmington, Orono, Old Town, Caribou. Thin-area fill: rest of Washington County (farms, Pembroke, Princeton, Danforth), Saco and the gaps in `thin-maine-report.md`, then Kennebec,
Aroostook. Breweries: North Jersey beyond Morris County, Lewiston-Auburn, Augusta, Midcoast, York County, Bar Harbor, Edmonton, Olds, Sylvan Lake, Calgary.
Gear: New Jersey state park rentals (pages came back empty).
