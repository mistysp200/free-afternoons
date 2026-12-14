# Hand-off: pick-your-own farms, Dec 14 (all three sites)

Research done in the cloud on Dec 14 for a Sonnet PC session. Read CLAUDE.md first. This builds on the pick-your-own
feature already live on main (3cc7327): the `pyo` flag in `f`, the `cr` crops field, the chip, tag and Suggested boost.
No site code changes are needed except the one-line tool fix in step 1.

## What this pass adds

| Region | New farms | Existing listings to mark | Held | PYO farms after (was) |
|---|---|---|---|---|
| Maine | 22 | 1 (Pineland Farms) | 0 | 27 (4) |
| North Jersey | 21 | 2 (Alstede Farms, Abma's Farm) | 2 | 34 (11) |
| Central Alberta | 6 | 0 | 0 | 8 (2) |

Kinds: Maine 11 apple or berry farms, 1 flower and berry farm, 8 cut-your-own Christmas tree farms, plus wild blueberry
raking (Kingsbury Plantation) and organic blueberries and cranberries (Pembroke). North Jersey 9 orchards and berry
farms, 12 cut-your-own Christmas tree farms. Alberta 3 berry or saskatoon u-picks, 1 flower and fruit u-pick, 1 tree
farm and 1 agritourism farm with u-pick fields.

Every fact comes from the farm's own website (checked Dec 14). Every record has `f` containing `pyo`, a `cr` list of
crops with the months picking usually runs, and a street address in `_addr` (pins not looked up yet, `ll` is null).
`add-places.js` was dry-run on copies of today's main: no errors, no duplicate names, no exclamation marks.

Files in this folder:
- maine-pyo-places.json (22), nnj-pyo-places.json (21), reddeer-pyo-places.json (6): new records.
- mark-existing.json: existing listings to mark, with crops, months and sources.
- nnj-held.json (2): Race Farm (Blairstown) and Hillview Farms (Gillette). Do NOT add them now: Race Farm's site still
  says "closed for the 2025 season, see you next year" with nothing for 2026, and Hillview's site shows no year at all.
  Add each only if its own site shows a 2026 or 2027 season.
- not-marked-beech-hill.json: Beech Hill Preserve (Rockport) holds one free public blueberry pick a year. That's an event,
  not everyday picking, so it is NOT marked. Leave it as is.
- coverage.md (one row per town, all three regions), maybe.md (over 200 leads not confirmed on an own site),
  RULES.md (the research rules).

## Steps, in order

1. **Tool fix.** `tools/add-places.js` keeps only the fields in its `K` list, and `cr` isn't in it, so crops would be
   dropped. Add `'cr'` to `K` (after `'f'`). Then dry-run on a copy and check one added record still has `cr`.
2. **Add the new farms** with `node tools/add-places.js <site>/places.js <file>.json` for each region
   (Maine: places.js; North Jersey: nnj/places.js; Alberta: reddeer/places.js). Fields starting with `_`, and
   `bring`, `kids`, `dogs`, are research notes and get dropped by the tool; their useful parts are already in `tip`.
3. **Mark existing listings** from mark-existing.json: add `pyo` to the listing's `f` and set its `cr` exactly as given.
   Keep everything else on the listing as it is. Abma's Farm: its U-Pick page doesn't say which of its two farms
   (Wyckoff or Hillsborough) hosts each event; mark the Wyckoff listing and add a tip line to check the U-Pick page for
   which farm hosts that day's picking.
4. **Pins (required).** Look up each new farm's pin from `_addr` with the Census geocoder (US) or Nominatim /lookup
   (Alberta), using the repo's usual tools (`tools/apply-pins.js`, then `node tools/pin-audit.js <site>`). Never type
   a coordinate. Hold off the site (keep in held-pins.json with the reason) any farm whose pin the audit can't confirm.
   Ones that need care:
   - **Smithereen Farm (Pembroke):** pin the blueberry field at 306 Youngs Cove Rd; the cranberry field is a separate
     site at 4 Cranberry Drive, Dennysville. One listing, pinned at the blueberry field; the tip already says the
     cranberry field is elsewhere.
   - **Spiller Farm (Wells):** u-pick parking is off Route 9A by the U PICK sign, not at the farm store (see `_park`).
   - **Weston's Farm (Fryeburg):** address is the farm market's; the site doesn't say where the tree fields are.
   - **Hummer Tree Farm (Bath), Tree-ee-Licious (Port Murray), Koski's (Hope):** no ZIP on their sites.
   - **Longmeadow Farm (Hope, NJ):** no address (its directions page wouldn't load). Find it on the farm's own site from
     the PC; if you can't, hold it.
   - **Alberta rural routes:** Saskaberry Ranch, Fir Ever Green Tree Farm and Solstice Berry Farm give road directions,
     not a street address (see `_addr` and `_park`). Pin them only if a lookup lands on the right road; otherwise hold.
5. **Records marked `verify`** (most of them): each `_note` says what's missing, usually hours or prices the farm
   doesn't post, or crop months read from the site's wording. Keep `h` empty where hours aren't posted; never guess.
6. **Build and check:** `node tools/build-drive.js --all`, then `node tools/check.js`.
7. **Trips at the new places:** `node tools/listed-places-sql.js` and give the owner the three
   supabase/listed-places-*.sql files (or the cloud session runs them).
8. **Publish on All clear,** then report counts per region and any farms held for pins.

## The owner's call (ask, don't decide)

- **Prairie Gardens (Bon Accord, AB):** real u-pick fields, but you pay farm admission to pick, and it also has mazes,
  a petting farm and a garden centre. It's included; drop it if he thinks it's too commercial.
- **Morrison Hill Orchard (Farmington, ME) and Ricker Hill Orchards (Turner, ME):** real pick-your-own apples, but each
  runs a hard-cider tasting room. Left on the maybe list under the "no wineries or cideries" rule.

## What's still thin, and why

Many small farms, above all Christmas tree farms and Down East blueberry barrens, have only a Facebook page or no
website at all, so they couldn't be confirmed under the owner's rules. maybe.md lists them by area with what's
needed. The best next checks, from the PC where sites load better:
- Maine: Douglas Hill Orchard, Randall Orchards, Gile's Family Farm, Five Fields Farm, Sweetser's Apple Barrel,
  Kents Hill Orchard, North Star Orchards, Bessey Ridge Farms (sites wouldn't load from the cloud); Goughan's Berry Farm
  (Caribou, already listed) to mark if its Facebook shows a 2026 season.
- North Jersey: Stokes Farm (Old Tappan), Kimball's U-Pick and Mackey's Orchard (Belvidere), Pochuck Valley Farms,
  Middle Valley Farms (Mendham: 2026 pumpkin picking confirmed, no address).
- Alberta: Attracted 2 Apples (Fort Saskatchewan: u-pick confirmed, no address), Big Rock Berry Farm, 1017 Orchards
  (Spruce Grove), Prairie Berry Farm (Sherwood Park), Saskatoon Valley Orchards (Stony Plain), Bokey Blooms (Morinville).

## Skipped (domains to never link)

xmastreeranch.com (gambling), Granatas Nursery's domain (gaming spam), Holiday Tree Farm's domain (for sale), DNA
Gardens and Brix 'n Berries domains (unrelated content).
