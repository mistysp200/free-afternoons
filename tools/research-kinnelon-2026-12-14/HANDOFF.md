# North Jersey launch prep, Dec 14 (research branch, nothing live changed)

Everything here was made on the branch `research/kinnelon-prep-dec-14`. Nothing in the site itself was
changed on the branch: the changes come as two patch files, a text patch and a folder of images. Each was
tested on a clean copy of main at 8de68a9: `node tools/check.js` ends "All clear" after each step.

## What North Jersey still lacks, next to Maine

| Gap | State | Where it's handled |
|---|---|---|
| Logo is a placeholder ("NJ" box) | Goldfinch photo logo made | Step 1 |
| No icons: the manifest points to icon-192/512/maskable, which don't exist | All made | Step 1 |
| No hero photo (plain blue band), hero alt text is a TODO | Ramapo Lake photo made | Step 1 |
| No preview.jpg, though og:image points to it | Made | Step 1 |
| Footer logo and photo credits removed, nothing in their place | Credits written | Step 1 |
| privacy/terms pages and sw.js use logo.svg | Switched to logo.jpg / icon.png | Step 1 |
| 26 places without a tip, 15 with a thin description | 18 tips, 21 fuller descriptions, 5 parking notes | Step 2 |
| Kinnelon Public Library has no events | Its calendar refused my browser | Step 3 |
| 31 more NJ libraries have no events (list below) | Not done | Later |
| `launched: false` (noindex) and not in the Maine or Alberta logo menus | Patch ready | Step 4, launch day only |
| Parking text missing on 140 of 289 places (Maine: 175 of 832) | 5 added | Later |
| No cost (ct) on 49 places, no hours (h) on 68 | Not done | Later |
| Food: 30 of 289 places have no food pick within ~10 min | Not done | Later |
| "First Night Morris County" (1 event, Dec 31) and Boonton Holmes Public Library are not places | Not done | Later |

Event host places: every host in the Dec 13 need-place list is now a place on main, except First Night
Morris County. So no new event host places are needed before launch.

## Step 1: images, icons, hero and credits (safe to publish now; the site stays hidden)

```
git checkout research/kinnelon-prep-dec-14 -- tools/research-kinnelon-2026-12-14
git apply tools/research-kinnelon-2026-12-14/1-images-and-credits.patch
cp tools/research-kinnelon-2026-12-14/nnj-images/* nnj/
git rm nnj/logo.svg
node tools/build-legal.js
node tools/check.js
```

What the patch does:
- `tools/build-lib.js`: North Jersey's logo becomes `nnj/logo.jpg` (header and every logo menu).
- `tools/build-nnj.js`: hero `url(hero.jpg) center 40%/cover`; og image alt "Ramapo Lake in Ramapo Mountain
  State Forest, New Jersey"; favicon `icon.png`; footer credit line:
  "Logo: an American goldfinch, New Jersey's state bird, photographed by Courtney Celley for the U.S. Fish and
  Wildlife Service (public domain). Photo: Ramapo Lake, by Famartin (Wikimedia Commons, CC BY-SA 3.0, cropped)."
- `tools/build-legal.js`: privacy and terms pages for any region folder use `logo.jpg` and `icon.png`
  (was Red Deer only).
- `nnj/sw.js`: caches `logo.jpg` in place of `logo.svg`.

Images in `nnj-images/` (copy into `nnj/`): logo.jpg 162x108, icon.png 96, icon-192.png, icon-512.png,
icon-maskable.png 512 (bird inside the safe zone), apple-touch-icon.png 180, hero.jpg 1800x600,
preview.jpg 1200x630. Same set and sizes as reddeer/.

Sources, both checked on their Commons file pages Dec 14:
- Goldfinch: https://commons.wikimedia.org/wiki/File:American_goldfinch_(48298666401).jpg
  "Photo by Courtney Celley/USFWS", U.S. Fish and Wildlife Service Midwest Region. Public domain (US government work).
  The American goldfinch is New Jersey's state bird.
- Ramapo Lake: https://commons.wikimedia.org/wiki/File:2013-05-12_10_25_37_View_west_across_Ramapo_Lake_from_the_Hoeferlin_Trail_atop_Ramapo_Lake_Dam_in_Ramapo_Mountain_State_Forest.jpg
  by Famartin, CC BY-SA 3.0. Ramapo Mountain State Forest is already a listed place on the North Jersey site. Cropped from the
  1920px Commons copy, so the hero is lightly upscaled; if it looks soft on a big screen, re-crop from the
  3264x2448 original with the same framing (sky, tree line, water).

Please look at the hero on a phone and a desktop before publishing: I could not open a local preview.
If the tree line sits too low or high, change `center 40%`.

## Step 2: tips, descriptions and parking notes

```
node tools/research-kinnelon-2026-12-14/apply-text.js --dry   # report only
node tools/research-kinnelon-2026-12-14/apply-text.js
node tools/check.js
```

`text-patch.json` holds 41 places. The script matches by name, adds a tip only where none exists, replaces
`ed` only where `ed_changed` is true, adds `pk` only where none exists, and edits just those fields in place.
It updated 32 places in testing. Every line is from the place's own site or its town's or county's site
(`src_used` on each entry; `_note` says what each source did and didn't say).

Worth knowing:
- Baldwin Gym: the old description was wrong. Drew University's athletics site says it is an 800-seat gym
  inside the Simon Forum, opened 1994, court refurbished 2017. The patch fixes it.
- Hershfield Park Playground: the description came from map data only; no official page was found to check it.
- Rockaway Borough posts real hours: Park Lake 9 am to dark; Memorial Park dawn to dusk, courts until 10 pm;
  Donatoni Park dawn to dusk. Worth putting in `h`/`hs`.
- Pulis Avenue Playground is due to be replaced (a $750,000 inclusive playground grant), and Bogue Pond has a
  plan for one. Recheck both in the spring.
- No tip was possible from an official source for 8 small parks: Centennial Park & Playground, Davit Street
  Playground, Willow Avenue Playground (Lincoln Park), Mayor's Park, Kanouse Pocket Park (Boonton), Telemark
  Park, Municipal Field Playground (Franklin Lakes), Jefferson Township Creative Playground. Lint will still
  list them as "missing ed/tip".
- The Boonton Avenue Fields tip avoids the word "hike" on purpose: with it, that playground outranked
  Pyramid Mountain for "hiking" and two search tests failed.

## Step 3: Kinnelon Public Library events (not done here)

The library's calendar is on Assabet (https://kinnelonlibrary.assabetinteractive.com/calendar/), and it
refuses cloud browsers (HTTP 403), including inside the iframe on kinnelonlibrary.org. From the home
network it should load. Read each month page (`/calendar/2026-december/` through `/calendar/2027-march/`)
and add family and kids events (story times, baby/toddler programs, crafts, LEGO, school-break events, family
movies) to `nnj/events.js` in the usual shape, for example:

```
{"n":"Toddler Story Time","at":"Kinnelon Public Library","d":["2027-01-06","2027-01-13"],"s":"10:30","ct":"Free","ed":"<1-2 plain sentences from the listing>","web":"<the event's own Assabet page>","src":["<same>"],"checked":"<today>"}
```

Skip adult-only programs, anything that says registration is full, and private group visits. The same
pattern works for the other libraries with no events; Morristown & Morris Township's LibCal kids feed
(category 21894) already answers from cloud browsers, so it is the easiest second one.

Libraries with no events yet: Kinnelon, Bloomingdale, Montville, Denville, Morristown & Morris Township,
Parsippany-Troy Hills, Ringwood, Oakland, Mahwah, Jefferson Township, Library of the Chathams, Sparta,
Sussex County (Newton), the Somerset County system branches (Bridgewater, Hillsborough, Manville, North
Plainfield, Peapack & Gladstone, Warren, Watchung), Clarence Dillon (Bedminster), Bernards Township,
Bernardsville, Franklin Township, Raritan, Warren County (Blairstown, Independence, Stewartsville),
Hunterdon County (Clinton, Bunnvale), Readington Township, Three Bridges.

## Step 4: launch day only (Dec 28), after Steps 1-3

```
git apply tools/research-kinnelon-2026-12-14/2-launch-day.patch
node tools/check.js
```

- `tools/build-nnj.js`: `launched: true` (drops noindex); the North Jersey page's logo menu lists
  Maine, Central Alberta, North Jersey.
- `index.html` (Maine): adds "North Jersey" with the goldfinch to the logo menu.
- `tools/build-reddeer.js`: `MENU = ["me", "ab", "nj"]`.
- One menu order on all three sites (Maine, Central Alberta, North Jersey), because build-nnj and
  build-reddeer find Maine's menu by its exact HTML.

Also on launch day: the listed-places SQL for nnj will need regenerating if places changed
(`node tools/listed-places-sql.js`, region-only file).

## Not done, for a later session
- Boonton Holmes Public Library (Boonton) as a place: official site boontonholmeslibrary.org; pin from an
  official or map source, not typed by hand.
- "First Night Morris County" host place for its Dec 31 event, or move the event onto an existing place.
- Parking notes, costs and hours on the places listed in the table above (`node tools/lint.js`).
- Food picks near the 30 places with none within ~10 minutes (`node tools/check.js --gaps`).
- 7 NJ pins under 4 decimals and 10 places named on the site but not listed (`node tools/check.js --gaps`).
