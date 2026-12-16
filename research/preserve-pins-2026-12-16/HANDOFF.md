# Hand-off: add 187 held Maine preserves with best-guess pins (Dec 16)

For a Sonnet session on the PC, in the Free Afternoons folder. Read CLAUDE.md first.

## What this is

The public-lands research (branch `research/public-lands-dec-15`) left 203 Maine places off the site because their pins weren't confirmed. The owner set a different bar for preserves: a thoroughly plausible best guess from everything public, with a small note on the card when the pin is a guess. This folder has that result.

- `pins.json`: one entry per held place (203): pin, confidence (`confirmed`, `approximate`, `none`), action (`add`, `leave_out`, `merge`, `skip`), reasoning and source URLs. This is the record of how each pin was chosen.
- `maine-preserves-ready.json`: the 187 places to add, as full records for `tools/add-places.js`, with the new `ll`, a parking line (`pk`) written to match the pin, `checked: "2026-12-16"`, and flag `approxpin` on the 177 approximate ones.
- `PIN-RULES.md`: the method the research followed.

Counts: 10 confirmed + 177 approximate to add; 13 left out; 2 merged into live cards; 1 already live.

No Google Maps or Google Places data was used for any pin. Sources were land trust pages and maps, Maine Trail Finder pages and comments, Maine by Foot, town pages, Reddit, and Census road lines (TIGER) to place the pin on the right road.

## Steps

1. `git fetch origin research/preserve-pins-dec-16` and copy `research/preserve-pins-2026-12-16/` into your working folder (research/ is git-ignored). Work on main.

2. Card note for approximate pins, in `index.html`. Right after the existing verify line (about line 1886):
   ```
   ${p.fl.includes("verify")?`<p class="w vnote">Details not fully confirmed yet.</p>`:""}
   ```
   add:
   ```
   ${p.fl.includes("approxpin")?`<p class="w vnote">Map pin is approximate, so go by the parking directions above.</p>`:""}
   ```
   Make sure `approxpin` doesn't show up anywhere as a filter chip or tag (it is a display flag only, like `verify`). If a flag list in tools/ needs it to pass, add it there.

3. Add the places:
   ```
   node tools/add-places.js places.js research/preserve-pins-2026-12-16/maine-preserves-ready.json
   ```
   Expect "added 187". 61 records still carry `verify` from the original research; leave them.

4. Two merges into live cards (no new cards):
   - Thorne Head Preserve (Bath): add one sentence to its tip saying the 5-mile Whiskeag Trail starts from the same High Street lot and links Sewall Woods and McMann Fields.
   - Philbrick Trails (Skowhegan) is already folded into the new "Skowhegan River Trail & DeBe Park" tip. Nothing to do.

5. Search test: two new places in Old Orchard Beach push McDougal Orchards from 18th to 19th for the query "orchard" (the town name matches). In `tools/search-cases.js`, line 47, change the cutoff for that test from 18 to 22:
   ```
   ["orchard", 0, ["Boothby's Farm Market & Orchard", "McDougal Orchards"], 22],
   ```
   With that change, a trial run in the cloud got "All clear".

6. Optional, one place: Tributary Preserve (Kennebunk) was left out only because its lot, at the end of Drala Drive off Alfred Road, isn't in the Census road data. If OpenStreetMap shows the end of Drala Drive, add it with that pin, flag `approxpin`, and a parking line saying the lot is at the end of Drala Drive off Alfred Road. Its entry in `pins.json` has the rest. Skip it if OSM doesn't show the road.

7. Rebuild and check:
   ```
   node tools/build-drive.js --all
   node tools/listed-places-sql.js
   node tools/check.js
   ```
   Publish only on All clear. The Maine listed-places file deletes only `region = 'me'`; give the owner the path to paste, as usual.

8. Update AGENDA.md's status line and write your own hand-off note. Report: places added, the approximate-pin note now on cards, the SQL file to paste.

## Left out (13), with reasons

- Simonton Quarry Preserve (Rockport): no trail, a roadside look at deep quarries with steep edges.
- Island Coves (Lubec): open by appointment only.
- Trickey Pond Town Property (Naples): no road or parking found; town voted in 2023 to sell a lot there.
- Abagadasset River View (Bowdoinham): unmaintained, often blocked path with private land alongside.
- Rocky Lake Preserve (Whiting): trails still being built.
- Mendall Marsh Park (Frankfort): a boat launch, no trail.
- Tinker Preserve (Yarmouth): no named trail.
- Addison Marsh Preserve (Addison): a tiny marsh viewpoint, no trail.
- Gould Landing (Orono): parking is permit-only.
- Town Farm and Pollack Brook Trails (Cape Elizabeth): no public parking described.
- Blueberry Hill Preserve (Islesboro): no source says where to park.
- Tributary Preserve (Kennebunk): see step 6.
- North Caribou Park (Caribou): no source gives the entrance.

Also not added: Mill Brook Preserve (Westbrook) is already live.

## Worth knowing

- Many old Maine Trail Finder points sit in the middle of a property, not at the lot; the new pins move to the lot or trailhead.
- Midcoast Conservancy page metadata carries New York City coordinates, and Kennebec Land Trust pages carry their office's coordinates. Both were ignored.
- Renamed to keep names distinct: "Meadow Brook Preserve (St. George)", "Meadow Brook Preserve (Swanville)", "Mill Brook Preserve (Searsport)", "Eastern Trail to Mill Pond", "PAWS Trail".
- 30 records carry a Heads up line (tides, ferries, fees, hunting, seasonal closures, high clearance).
