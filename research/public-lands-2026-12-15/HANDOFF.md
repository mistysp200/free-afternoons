# Hand-off: preserves and public lands, plus the Dec 13 research that never went live (all three sites)

Cloud research, Dec 15. This file is the PC session's first prompt. Read CLAUDE.md first.

The owner's ask, in his words: "we are leaving out way too many preserves and public lands" ... "not to say all of them are
great for families, but we need the ones that are". His example was interior Downeast Maine (Bradley, Sunkhaze, the
Narraguagus and Machias River lands), where the map showed public land with nothing listed.

Get the files: `git fetch origin research/public-lands-dec-15` then
`git checkout origin/research/public-lands-dec-15 -- research/public-lands-2026-12-15` (research/ is git-ignored; that's fine).
Work on main. Never two sessions in this folder at once.

## What is in this folder

| File | Places | Sourced pins | What it is |
|---|---|---|---|
| new-public-lands-maine.json | 128 | 90 | New this pass: preserves, public lands, refuges, town and community forests |
| new-public-lands-nnj.json | 52 | 19 | New this pass, North Jersey and nearby New York |
| new-public-lands-reddeer.json | 43 | 12 | New this pass, Central Alberta |
| waiting-coast-maine.json | 641 | 448 | Researched Dec 13 (outdoor-maine-coast pass, York to Washington County, 505 of them trails and preserves). Never added. Pins from that pass's pin files are already merged in. |
| waiting-dec13-maine.json | 257 | 0 | Researched Dec 13 (place-types pass): town parks, mini golf, gear lending, family breweries, Washington County, thin towns, Lincoln/Sagadahoc peninsulas. Never added. |
| waiting-dec13-nnj.json | 105 | 0 | Same pass, North Jersey |
| waiting-dec13-reddeer.json | 123 | 0 | Same pass, Central Alberta |

All of these were checked against main at 9227aae (by name in the same town, or a pin within about 300 m) and against each
other: 68 Dec 13 records already live and 30 duplicates were removed. `_from` says which research file each came from.
notes/ holds each research agent's coverage and maybe files; dec13-notes/ holds the Dec 13 pass's own hand-off
(DEC13-HANDOFF.md) and reports, which carry the owner's decisions on those places.

Why the Dec 13 work never went live: the Dec 14 new-places hand-off said to apply research/place-types-discounts and
research/outdoor-maine-coast first; the apply session skipped that step (only the discounts part of place-types went live).
Add a line to tools/gaps-log.md: "Dec 15 | ~1,100 researched places sat unapplied for two days | apply step skipped, nothing
checked that research had landed | each research folder gets a status line in AGENDA.md (waiting / applied with commit), and
the next hand-off lists anything still waiting first."

## Split into two sessions (the owner's rule: a fresh session per big job)

- **Part A (Opus): steps 1 to 6 for new-public-lands-*.json and waiting-coast-maine.json.** Publish at the end.
- **Part B (Sonnet is fine): the same steps for waiting-dec13-*.json, following dec13-notes/DEC13-HANDOFF.md sections 1, 1b
  and 1c (its section 2, discounts, is already live; skip it).** Publish at the end.
Part A writes AGENDA.md's hand-off for Part B.

## Steps (each part)

1. **Read every `_note`.** Fix from the place's own page, drop, or keep with the `verify` flag. Never write "unconfirmed",
   "unclear", "isn't posted" or "sources disagree" into ed/tip/ct/hs/pk. Drop the `_` fields when adding (add-places.js does).
2. **Pins (required, no exceptions; the owner wants them right).** Records with `ll` and `_pinsrc` came from a page (mostly
   Maine Trail Finder points, land trust map links, official coordinates); `_how` says whether the point is the lot or only the
   property, so audit them too. Records with `ll: null` and `_pinunconfirmed: true` need a lookup: copy `_addr` into `st` before
   adding, add them to the places file, run `node tools/pin-audit.js <me|nj|rd>` and `node tools/apply-pins.js`, and check
   `research/pins/<site>-review.md`. A place whose pin the audit can't confirm (low or none, or in the review list) comes back out
   of the places file into `held-pins.json` with the reason; it never goes live with a null, rough or guessed pin.
   `node tools/check.js --gaps` must show no rough (under 4 decimals) or out-of-town pins among the new places.
   Pins to look at by hand: McFeely Preserve, Moses Woodman, Evergreen Cemetery Woods (3-decimal source points),
   Indian Point-Blagden (3 decimals on the TNC page), Frost Gully (the trust's link points at a street address that may be a
   house), Harvey Brook and Rachel's Cove (same; their coordinates are only in `_note`), Mount Tom in Fryeburg (TNC point and
   Trail Finder point 1.3 km apart), Eagle Point PP (pin is the campground, not a trailhead), Beaverdam Flats (park centre).
3. **Near-duplicates.** After pins are in, any new place within about 300 m of a live place with a similar name: keep the live
   one, add the new facts to it if useful, and skip the new record. Known pairs to decide:
   - Falmouth Town Forest (new) and Falmouth Nature Preserve (coast waiting)
   - Mill Brook Preserve South (new, downtown trailhead) and Mill Brook Preserve (coast waiting)
   - Great Pond Mountain Wildlands: Hothole Valley South Trailhead (new) and Great Pond Mountain Wildlands (coast waiting, Dead
     River gate): keep both only if they read as two outings; otherwise one record with both trailheads in pk
   - SR&RL Railroad Loop (new, Phillips) is 570 m from the live Sandy River & Rangeley Lakes Railroad record: merge into it
   - Prescott Field Accessible Trail, Brown Woods and Kenduskeag Stream Trail sit near other listings (library, a co-op, Coe
     Park); they're different places, keep them
   - Dec 13 town parks against the playgrounds added Dec 14 (names differ, e.g. "X Park" vs "X Park playground")
4. **Wording.** Warm, plain, specific; American spelling for Maine and NJ, Canadian for Alberta. Records were written from each
   place's own page; bring thin ones up to the level of nearby listings from the same source. No personal names.
5. **Build and check.** `node tools/build-drive.js --all`, then `node tools/check.js` until All clear.
6. **Trips at the new places.** `node tools/listed-places-sql.js` (each file deletes only its own region). Give the owner the
   three supabase/listed-places-*.sql files to paste, or say they're ready for the cloud session to run.
7. **Publish on All clear** (the owner's standing rule for work he asked for), then report: places added per region, held for
   pins (with names), dropped and why, near-duplicates merged.

## Places to check before adding (from the research)

- Deboullie Public Land (Aroostook): remote, behind a North Maine Woods fee gate; keep only as a "plan a day" listing, or drop.
- Number 4 Mountain (Piscataquis): logging-road access; facts from Maine Trail Finder only.
- Troll Falls (Kananaskis): an older Alberta Parks trail report still showed a closure; confirm open before adding.
- Bragg Creek PP: whether the Kananaskis Conservation Pass applies isn't stated.
- Grassi Lakes, Grotto Canyon, Johnson Lake: trailhead road names were filled from general knowledge (flagged in `_note`);
  confirm from Alberta Parks or Parks Canada, or blank them.
- Jockey Cap (Fryeburg): Maine Trail Finder names no manager; confirm public access.
- Oxbow Trail (Waterville): parking at a church lot; confirm it's public.
- Thurston Park (China): access road name was inferred.
- Kezar River Reserve: a fee exists but no amount.
- Holden Community Learning Trails, Reeds Brook (Hampden), Stockholm Landing: Maine Trail Finder only; Holden's condition is
  unknown.
- Clifford E. Lee Nature Sanctuary: the boardwalk is being rebuilt. Grey Nuns White Spruce Park: pipeline work closes some
  paths late 2026 to early 2027. Caribou Bog (Newman Hill): most trails close April 1 to August 31 for nesting birds.
- Merrill Creek Reservoir (NJ): near the 40-mile edge; privately owned but open to the public.
- Dogs: where a page only said "pets permitted" the `dg` rule was left out; don't guess a leash rule.

## Fixes to live listings found along the way

- Horseshoe Canyon (Alberta, live): Kneehill County says it's closed for the season and expects to reopen next year; add a
  seasonal line.
- Lily Pond Park (Deer Isle, check where it's listed): Island Heritage Trust says the Quaco Road lot is closed from July 6, 2026
  for trail work; use the Deer Run entrance.
- Reversing Falls Preserve (Pembroke, Downeast Coastal Conservancy) uses the same town lot as the live Reversing Falls Park: add
  a line to the live card rather than a new listing.

## The owner's four example places

- Bradley Public Reserved Land: the state gives it no deeded public access or trails; families walk the next-door TNC
  Bradley-Sunkhaze Preserve and the Sunkhaze Meadows refuge, which are in new-public-lands-maine.json (three records).
- Spring River-Narraguagus: The Nature Conservancy says it has no trails or facilities yet. Not added; River Bend Preserve on the
  Narraguagus (Deblois) and the Downeast Salmon Federation's Rock Dam and Chalk Pond preserves (Beddington) are added nearby.
- Machias River Corridor public lands: canoe routes and primitive campsites only. Not added; Machias River Preserve is in the
  coast waiting file.

## Still not reached (a later research pass, once search allowances reset)

The cloud search and page-read allowances ran out twice. Not yet swept: Maine public lands Scraggly Lake, Seboeis, Duck Lake,
Great Heath, Cold Stream, Scopan, Holeb, Mount Abraham, most of the Mahoosucs; WMAs Hurds Pond, Vernon Walker, Ruffingham,
Garcelon; the Maine side of Umbagog; TNC's full Maine list; Eagle Bluff, Chick Hill and Parks Pond Bluff in Clifton (no official
page found); Upper Saco Valley Land Trust; town lands in Rumford, Wilton, Livermore, Dexter, Newport, Lincoln, Millinocket and the
Moosehead area; NJ wildlife management areas and High Point's Cedar Swamp boardwalk (dep.nj.gov wouldn't load from the cloud);
town open space near Kinnelon; Orange County NY parks; Alberta Parks pages for Ma-Me-O Beach, Westward Ho, Barrier Lake and the
Sundre natural areas; Wagner Natural Area (no parking stated). The maybe files in notes/ list each candidate with its link.
