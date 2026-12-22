# Hand-off: map pins from files on this PC

Written Dec 22, 2026 (cloud session). Branch `research/local-pins-dec-21`. For the Claude Code session on the PC.

**Goal.** Look up the approximate pins (places with `pa:1`) in map files on this PC instead of one at a time online, publish the better ones, and leave a tool that works for every later region.

**What was tested in the cloud, and what was not.** The cloud session could not reach any of the map servers from its shell, so **no real Maine, New Hampshire, New Jersey or Alberta file has been through this tool yet.** Tested there:
- 24 checks on a small made-up map with a pretend server (`node tools/local-pins/test/test.js`).
- One real OpenStreetMap file, central Helsinki (685 KB): 714 named places compared with a second reader, every centre within 2 m. 34 more were left out by design (banks, cash machines, suburb labels).
- Size: a made-up file of 6.6 million objects built in 7 s using 351 MB of memory; 2.4 million address rows were searched for 305 places in under 3 s.
- `apply.js` run in memory on all four real places.js files: every one of the 646 `pa:1` places was found, and the files still loaded.
- `node tools/check.js`: All clear with these files added.

The column names in `regions.js` were read from the live layers on Dec 21-22 (all but Alberta's zip, which was read only from its published guide). So the first real run is the real test: do New Hampshire first (smallest), then Maine.

## Steps

1. `node tools/agenda-backup.js`, then check no other session is working in this folder.
2. Bring over **only** the tool and the ignore lines, not this hand-off (research/ stays off main):
   ```
   git fetch origin research/local-pins-dec-21
   git checkout origin/research/local-pins-dec-21 -- tools/local-pins
   git show origin/research/local-pins-dec-21:.gitignore
   ```
   Add the last six lines of that .gitignore to ours if they are missing.
3. Check space: about **6 GB free** is plenty. About 0.65 GB is map files, the Alberta address zip is about 1.7 GB while it is being read (then deleted), and roughly 1 to 1.5 GB stays. (The last two are estimates.)
4. The data folder is `%LOCALAPPDATA%\FreeAfternoonsMapData`. The tool refuses a folder inside the repo or OneDrive. To use another place, set `FA_MAPDATA`.
5. Install the one reader, in the data folder and not in the repo. In PowerShell:
   ```
   npm install --prefix "$env:LOCALAPPDATA\FreeAfternoonsMapData" --ignore-scripts osm-pbf-parser-node@1.1.4
   ```
   osm-pbf-parser-node 1.1.4, MIT licence, plain JavaScript, 544 KB with its helpers (pbf, BSD-3-Clause). The owner approved "one small free tool to read the map files". Install nothing else without asking.
6. `node tools/local-pins/test/test.js` must end with "24 checks passed."
7. `node tools/local-pins/fetch.js nh`, then `node tools/local-pins/build.js nh`, then `node tools/local-pins/lookup.js nh`. Read the result before going on.
8. The same three commands for `me`, then `nj`, then `rd`. New Jersey's addresses come in about 1,200 pages, so expect that one to take a while. If a download stops, run the same command again: it carries on.
9. Review (below), then for each region:
   ```
   node tools/local-pins/apply.js me            (shows the changes, writes nothing)
   node tools/local-pins/apply.js me --write
   ```
10. Moved pins need new drive times: `node tools/build-drive.js me --all` for each region that changed (one request a second to the public OSRM server; Maine takes a few minutes). Then `node tools/check.js`, commit the generated files too (places-list.js, places-more.js), publish only on "All clear".
11. Add the credit lines (below) to each site's data-credit sentence in the same publish.
12. Add a short AGENDA.md entry by **appending** (never cut by heading): counts per region, edge cases, the date the files were fetched.

**If a server refuses this PC** (the tool says "refused this PC"), stop that source, tell the owner the same day, and do not loop. The rest still runs without it. If Node runs out of memory on Alberta, use `node --max-old-space-size=8192 tools/local-pins/build.js rd`.

## Reviewing

`lookup.js` writes `research/pins/local/<region>.md` (to read, with map links) and `.json` (what `apply.js` uses). Both are git-ignored. `apply.js` uses only rows with `"ok": true`.

| How sure | What it means | What to do |
|---|---|---|
| high | Name fits, right town, and the pin is a door, car park, trailhead or small site | Already `ok: true` when it moves 2 km or less. Open 15 on the map per region; look at every one that moves more than 2 km |
| medium | Weaker: part of the name, address only, or one of several car parks | Look at each. Good: set `ok: true`. Set `clear: true` only if it is clearly the way in; otherwise the approximate note stays |
| rough | The outline is mapped, the way in is not | Fine to use for preserves and town parks: `ok: true`, `clear: false`, note stays |
| low | Two sources disagree, or two places share the name | Do not use unless you can settle it from the place's own page |
| miss | Neither source has it in the right town | **Keep the old pin and its note.** The `why` says if the name exists in another town: that can mean our listing's town is wrong, so list those |

- `clear: true` takes off the approximate-pin note (`pa:1`).
- Never type a pin by hand. If the lookup is wrong, find the spot in OpenStreetMap or the official layer and record it in `research/pins/manual.json` with its source. Rows there always win.
- No Google data, no Yelp.
- If more than about 1 in 15 of the "high" ones look wrong, stop and fix the rule before applying any.
- After the approximate ones, `lookup.js me --all` checks the exact pins too. Report big disagreements; do not apply those in bulk.

New places, before they go on a site: `lookup.js me --file new.json` with `[{"n":"...","t":"...","pk":"...","s":"out","ty":"trail"}]`, or one at a time with `--find "Name" --town "Town" --address "12 Main Street"`.

## Refresh every few months

```
node tools/local-pins/fetch.js --status
node tools/local-pins/fetch.js me nh nj rd      (skips anything under 30 days old; --force to override)
node tools/local-pins/build.js me nh nj rd
node tools/local-pins/lookup.js me
```
For Alberta, open the register's page (in `regions.js`, `page:`), and if there is a newer zip, change the date in `url:` and in the credit line first. If a layer renames a column, the tool names the missing one and keeps the old file.

## Add a region

1. Add one row to `tools/local-pins/regions.js`: the site's folder, the towns variable, the state code, and the state's name on download.geofabrik.de.
2. If the state publishes address points, add the layer's address and match its columns (open the layer address with `?f=json` for the list). If not, `addr: null` works; New Hampshire runs that way.
3. If the state publishes park and preserve outlines, add that under `areas`. This matters most for trails.
4. Run fetch, build, lookup.

Vermont's row is already filled in and only needs `dir` once the site exists. More of Alberta needs nothing: the files already cover the whole province.

## Sources, terms and credit

Facts as each source states them, not legal advice.

| Region | Source and page | Format, size | Updated | Terms in their words | Credit |
|---|---|---|---|---|---|
| All | OpenStreetMap, from Geofabrik: download.geofabrik.de | .osm.pbf: Maine 87 MB, New Hampshire 70, New Jersey 160, Vermont 44, Alberta 337 | Daily | Open Database License 1.0: "Provide credit to OpenStreetMap", "Make clear that the data is available under the Open Database License", "If you alter or build upon our data, you may distribute the result only under the same license" | (c) OpenStreetMap contributors, ODbL. **Already on every site** |
| Maine | Maine E911 Addresses: maine.hub.arcgis.com (item 27e5daf37f1f4e5c8231d6e3989835c4) | Map service, 801,786 points | No schedule stated ("as needed"); current to Aug 27, 2026 | "Access: Public. Use: No restrictions and user accepts risk." | Maine Emergency Services Communication Bureau, Maine municipalities, Maine counties |
| New Hampshire | **No open statewide address file.** A state report says 9-1-1 data "is not available on a wholesale basis due to RSA 106:H-14" | | | | |
| New Jersey | NJOGIS address points: nj.gov/njgin/edata/addresses | Map service (also shapefile and geodatabase; their sizes are not stated), about 3.78 million points; the tool takes the 12 northern counties, about 2.4 million | Every other month; last Nov 30, 2026 | May "be used, including commercially, without fee, license, agreement, or permission". A changed copy must not be presented as the original | "Credit to the NJ Office of Information Technology, Office of GIS is requested." |
| Vermont | E911 site and structure points: geodata.vermont.gov (VCGI) | Map service, 354,725 points | Weekly | **Unclear.** Only a no-warranty statement on the layer; the state's open data policy says reproducing the data unchanged "with intent to sell is prohibited" | None requested; name VCGI |
| Alberta | Statistics Canada National Address Register: www150.statcan.gc.ca, catalogue 46-26-0002 | Zip of CSV files, all of Canada; the Dec 2024 one was 1.7 GB | About twice a year; Dec 18, 2026 is the latest | Statistics Canada Open Licence. It may not be combined with other data to identify a person or business | "Adapted from Statistics Canada, National Address Register, December 2026. This does not constitute an endorsement by Statistics Canada of this product." |

Park and preserve outlines (used to tell which car park belongs to a place):

| Region | Layer | Terms |
|---|---|---|
| Maine | Maine Conserved Lands, updated yearly | Approximate boundaries, not a survey; "Access to these lands is not implied." **No reuse licence stated** |
| New Hampshire | GRANIT Conservation and Public Lands, updated twice a year | Credit GRANIT. **Terms not read** |
| New Jersey | NJDEP State, Local and Nonprofit Open Space | Credit NJDEP Green Acres. **Terms not read** |
| Alberta | Parks and Protected Areas of Alberta | Credit Alberta Parks, Government of Alberta. **Licence not read on the layer itself** |

For the last three, read the terms on the layer's own page before the first publish. If one forbids this use, empty that region's `areas` list and run lookup again.

**Credit wording to add** to the sentence that already credits OpenStreetMap (index.html and homeschool.html of each site), only for sources that placed a pin there:
- Maine: `Some pins use address points from the Maine Emergency Services Communication Bureau, Maine municipalities and Maine counties.`
- North Jersey: `Some pins use address points from the NJ Office of Information Technology, Office of GIS.`
- Central Alberta: the Statistics Canada sentence in the table, word for word.

**Open license question:** whether pins looked up from OpenStreetMap make places.js something that must be shared under the same license. The site already credits it; this tool does not change that question, it only adds more such pins.

**Optional, the owner's step:** the Alberta Municipal Data Sharing Partnership has roads, addresses **and local place names** (amos.amdsp.ca), a better fit for small Alberta towns. The download form asks for a name and email and to accept its licence, so it is his to do. The tool would need a small reader for that file.

## Edge cases and choices made

- **Ten North Jersey listings are in New York or Pennsylvania.** They are skipped and named when the lookup runs. To include them, add rows for those states.
- **New Hampshire has no official addresses,** so indoor places there rest on OpenStreetMap alone.
- **Clubs and leagues with no fixed place** (little leagues, 4-H, hockey associations) will mostly be "not found". That is right: they have no building of their own.
- **Alberta towns are small islands inside counties.** A match up to 12 km outside the town's line is allowed when it is not in another town, but never better than medium.
- **Villages inside a Maine or New Jersey town** (East Boothbay, Oquossoc) use the town around them and must be within 6 km of the village.
- **Same name, two towns or two spots:** never guessed. It goes to low with both spots listed.
- **Several car parks at one big place:** the one nearest the old pin is suggested, as medium, with the others listed.
- **Trail in a bigger park** ("Delaware Water Gap: Coventry Pond Trail"): the trail's own name is tried first; a match on only the park is low.
- **An address that belongs to a neighbor** ("across from", "behind", "west of") is ignored.
- `tools/apply-pins.js` is left as it was. It has no New Hampshire and does not take off the approximate note, so this has its own `apply.js`.
