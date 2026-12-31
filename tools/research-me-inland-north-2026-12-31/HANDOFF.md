# Maine, inland and northern counties: work in progress

**NOT READY FOR A PC SESSION. Don't add any of this yet.** Stopped December 31, 2026, 5:32 PM, saved as it stood. Made against `main` at `f7f14373e`; nothing here is live and `main` was not touched.

## What is saved (`raw/`)

| Kind | Count | State |
|---|---|---|
| Places | 149 | read once by a helper, **no second reading, no pins** (`ll` is null) |
| Events | 123 | read once, no second reading; some hang on places not on the site yet (`_new_host`) |
| Camp rows (`c1-camps.json`) | for 15 live cards | read once, no second reading |
| Food picks | 12 (and 42 held leads) | read once, no pins |

Places by file: p1 Bangor and its neighbors 31, p2 Old Town, Orono, Dexter, Newport 27, p3 Lincoln to Millinocket and Katahdin Woods and Waters 26, p4 Piscataquis and Somerset 11, p5 northern Aroostook 3, p6 Oxford and Franklin 29, p7 trails and Washington 19, c1 camps 3. Events: e1 34, e2 25, e3 62, p1 and p2 one each.

By county (places): Penobscot 87, Oxford 29, Washington 9, Piscataquis 6, Aroostook 6, Somerset 4, Franklin 3, others 5. `coverage-before.txt` holds the counts before.

Each `*-notes.md` lists what was held, fixes to live cards, sites that refused, and calls. Files e1, e2, p1, p2, p4, p6, p7 and c1 were cut off before their helper finished, so their notes may be short. `_ev` quotes came through a page reader and may be stitched: not fit for `recheck.js` as they are.

## Next, in this order

1. Second reading of every record against its page (dated events first: some start January 1 and 2).
2. Pins from official addresses, OpenStreetMap and Overture (`map-tools/get.py` fetches the Maine slice; the method is in `tools/research-kids-programs-ready-2026-12-31/HANDOFF.md`, branch `research/kids-programs-ready-dec-31`).
3. Merge, drop repeats, try it on a copy: the add scripts, then `node tools/check.js`.
4. Rewrite this file with the steps, counts after, soonest dates and decisions.

Still thin after this: northern Aroostook places (3 found, the page reader's hourly limit ran out), Somerset events (2), and food (most of the 170 places with none nearby are still without).

## Known already

- Do not link: crosstonerestaurant.com, bear-pond.com, douinsmarket.com (taken over or parked).
- Look at first: the Northern Maine Museum of Science card rests on an undated stored copy; Cobscook Institute's live links give a 404; Prince Thomas Park and pool hours are from 2026 and 2025.
- A food helper opened umaine.edu (2 pages) and visitmaine.com (1 page), both on the refused list, by mistake. No record rests on them.
- The browser was refused by www.maineicevault.com and left it.
