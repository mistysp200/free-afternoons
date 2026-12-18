# Hand-off: paddling rentals, family paddling tours and ferries, Dec 16-18 (all three sites)

Research done in the cloud (branch research/paddling-ferries-dec-16, on main 7db4ffd). This file is the PC session's first
prompt. Read CLAUDE.md first. Sonnet is enough: no new research is needed, only applying, pinning and checking.
Never run two sessions in this folder at once: start only after the sessions already queued have finished.

## Why

The owner asked for kayak/canoe rentals like the Brunswick and Freeport ones (Seaspray Kayaking and Paddle Maine, Alice's
Awesome Adventures, L.L.Bean Flying Point Paddling Center) and for ferries. Maine had a few paddling shops and no ferries;
North Jersey had neither; Alberta had a handful of rentals and one cable ferry (Bleriot).

## What this pass adds: 58 places and fixes to 26 listed places

| Region | Places | Pinned from a page | Needs a pin (PC) | Fixes (fields) on listed places |
|---|---|---|---|---|
| Maine | 35 | 16 | 19 | 27 fields on 17 places |
| North Jersey | 16 | 8 | 8 | 2 fields on 2 places |
| Central Alberta | 7 | 4 | 3 | 7 fields on 7 places |

By kind (`_kind`): Maine ferries 17, rentals 10, guided tours 5, lesson 1, free/cheap gear lending 2. North Jersey rentals 9,
ferries 5, free kayaking 2. Alberta rentals 3, cable ferries 2, big-canoe tour 1, kids' paddle camp 1. `counts.json` has the
exact numbers. "Paddle Maine" is not a separate business: it is Seaspray's own brand (Seaspray's site lists it under Locations),
so it became fixes to the live Seaspray record, not a new place.

## Files (this folder)

- `maine-places.json`, `nnj-places.json`, `reddeer-places.json`: new records. `ll: null` with `_needpin: true` = pin needed;
  `_addr` is the exact shop, launch or terminal address.
- `maine-fixes.json`, `nnj-fixes.json`, `reddeer-fixes.json`: changes to LISTED places, one object per field:
  `{n, t, field, new, why, src}`. The cloud could not always see the live text, so `why` may say "append" or "replace if older".
- `notes/`: per-area coverage (`*-coverage.md`), leads held back (`*-maybe.md`) and the research rules (`RULES.md`).
  Never add from a maybe file without the place's own page.
- `counts.json`: what was handed off, for the "applied?" check below.

Research-only fields: `_pinsrc`, `_how`, `_approx`, `_approx_ok`, `_pinnote`, `_addr`, `_kind`, `_note`, `_needpin`, `_free`,
`_file`. `add-places.js` strips `_` fields. Map `_approx: true` (or a best-guess pin on an `_approx_ok` record) to `pa:1`.

## Hold until the owner answers (the brief that starts you will carry his answers; if it doesn't, hold these)

1. Pedal-boat and rowboat rentals, not kayaks: Verona Park Boat Rentals, Essex County Paddle Boat House (South Mountain),
   Warinanco Park Boathouse Pedal Boats (North Jersey). Add only if he says yes.
2. Lake Louise canoe rentals (Alberta): 191 km from Red Deer and $180 an hour. Add only if he says yes.
3. Squirrel Island "Novelty" mailboat (Maine): a ride out and back to a private summer colony. Add only if he says yes.
4. Alberta cable ferries (Crowfoot, Finnegan, and the live Bleriot record): no official page says they are free, so `ct` is
   left out. Add "Free" only if he says to go on news/Wikipedia wording; otherwise leave the price out.

## Steps, in order (one PC session)

1. **Fresh main.** Pull main, then copy this folder in from the branch (don't merge the branch: main has moved on).
2. **Duplicates.** Check each new name against the live files and against STILL-HELD.md / held-pins.json on the PC. Known
   near-overlaps to look at by hand: Statue of Liberty ferry vs the live Liberty State Park (kept separate: own ticketed ferry);
   Flatwater Paddle Co. at Monksville vs Long Pond Ironworks State Park (could be a fix instead; keep separate unless the
   park record already names the rental); Casco Bay Lines records vs any live Peaks Island or Fifth Maine Museum record
   (keep: the ferry is the outing). If add-places throws "dupe NAME", drop the newer record.
3. **Add places.** `node tools/add-places.js <places file> <region>-places.json` per site (minus the held ones).
4. **Pins for the 30 needpin records.** Run `node tools/pin-audit.js <site>` and `node tools/apply-pins.js` (OpenStreetMap
   features first, then `_addr`). Shops, outfitters and ferry terminals need an exact pin at the shop, launch or terminal
   lot: no approximate pins for these. Only `_approx_ok` records (public launches: New Gloucester library boats at the
   Fairgrounds) may take a plausible best-guess pin with `pa:1`. Anything that can't be placed stays off the live site and
   goes in held-pins.json with the reason. Specific cases:
   - Verona Park's pin is the park centre from the county map, not the boathouse (if added at all).
   - Chebeague ferry: pin is the Cousins Island wharf; most riders park at the satellite lot off Route 1 in Cumberland
     and take the shuttle. Keep the wharf pin; the `pk` text says where to park.
   - Rockland (Vinalhaven, North Haven), Bass Harbor (Swan's Island, Frenchboro) and Cousins Island pins came from the
     federal ferry-terminals dataset (data year 2019). Confirm each sits on the terminal lot.
   - Maine State Kayak (Hadley Point): pin the Hadley Point meeting place, not the Southwest Harbor shop.
5. **Fixes.** For each fix object, read the live field first. Apply with `node tools/set-field.js <dir> <field> values.json`
   only where the live text is older, thinner or wrong; for "append" fixes, add the new sentence to the end of the live
   text. Notable fixes: Seaspray (Paddle Maine brand, 2026 prices, kids' camps, Thomas Point Beach site closed for rebuild),
   Portland Paddle, H2Outfitters, Hardy Boat (adds its Monhegan ferry and fares, renames to show the ferry), River Valley
   Adventure Co. (Edmonton closed its river launches for 2026), Millinocket Memorial Library (gear library now charges
   for paddling gear), and state parks that rent boats on site (Lake St. George, Roque Bluffs, Aroostook, Peaks-Kenny,
   Mount Blue, Rangeley Lake, Swan Lake, Ringwood/Shepherd Lake, Wawayanda, Wabamun Lake, Pigeon Lake, Aspen Beach,
   Crimson Lake, Bower Ponds).
6. **Search.** The site already maps kayak, canoe, paddle, ferry and boat. With `node tools/search-tests.js`, check that
   "kayak", "canoe", "paddleboard", "ferry" and "boat rental" each find the new places on each site; add search cases.
7. **Build and check.** `node tools/build-drive.js --all`, then `node tools/check.js` (and `--gaps`: no rough or out-of-town
   pins among the new places).
8. **Applied? check (do this before publishing).** Count what landed against `counts.json`:
   `node -e "const c=require('./tools/research-paddling-ferries-2026-12-16/counts.json');for(const[s,d]of [['maine','.'],['nnj','nnj'],['reddeer','reddeer']]){const P=new Function(require('fs').readFileSync(d+'/places.js','utf8')+';return PLACES')();const n=require('./tools/research-paddling-ferries-2026-12-16/'+s+'-places.json').filter(r=>P.some(p=>p.n===r.n)).length;console.log(s,'landed',n,'of',c[s].places)}"`
   Then list every handed-off record that did not land, and every fix not applied, each with its reason (held by the owner,
   no pin, duplicate, failed check). Nothing may go missing silently.
9. **Trips at the new places.** `node tools/listed-places-sql.js`; the supabase/listed-places-*.sql files go to the owner
   to paste (each file deletes only its own region).
10. **Publish on All clear**, then report counts per region (landed vs handed off), places held for pins and why, and fixes
    applied vs skipped.

## Held back (in notes/*-maybe.md)

- Maine: Sunrise Canoe and Kayak (Machias; real Downeast outfitter, but its site shows no year), Sea Kayak Stonington (site
  is only a booking link), Water Walker (Belfast; private tours only), Kayak Excursions (Kennebunkport; delivery only, 2024),
  Riversbend Paddle Co. (Houlton; site unreadable to a script), Ducktrap Kayak (multi-day delivery only), Matinicus ferry
  (40 trips a year, return unclear), Isles of Shoals boats (not checked), Yarmouth's Royal River Park canoes (town page
  empty). Closed or dead: Breakwater Kayak (no 2026 tours), Old Quarry Ocean Adventures (closed), Castine Kayak and Acadia
  Park Kayak Tours (sites now show gambling spam: do not link), Custom Kayak Tours (redirects elsewhere), Aquaterra (stale).
- North Jersey: Seastreak (about 45 miles, over an hour's drive), NYC Ferry (no NJ landings), Kittatinny Canoes (no ages or
  prices), Laurel Hill (rentals on hold in 2026). Newburgh-Beacon ferry is buses only until the Beacon landing is repaired.
  NJ state parks (Spruce Run, Round Valley, Swartswood, Hopatcong): park pages came back empty; no official rental found.
- Alberta: Hawrelak Park boathouse (reopened with rentals; operator site shows no prices or ages), The Paddle Station
  (Calgary; no season), Kananaskis Boathouse (no kid policy, prices in an image), Canmore Raft Tours and other raft floats,
  Sun Sport (Sylvan Lake; mostly motorboats), Wabamun Marina (2023 prices), KAYAKOMAT kiosks (shown unavailable).
- Not reached (search limit): Isles of Shoals, small Maine water taxis, Jackman/Moose River, The Birches (Rockwood),
  Bangor-area outfitters (Bullfrog Adventures, Skyline Maine Adventures), Moraine Lake, Ponoka and Wetaskiwin town pages.
