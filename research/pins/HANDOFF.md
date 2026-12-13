# Map pins: hand-off for a PC session

## What's wrong

The map code is fine: `drawStreetMap()` in index.html hands `p.ll` ([lat, lng]) straight to Leaflet, the tiles line up, and nothing shifts or rounds the pins. The problem is the data. Many `ll` values were estimated by hand when places were added, not looked up, so they can be kilometres from the real spot even when they have 4 or 5 decimals.

Checked by hand on Dec 13:

| Place | Old pin | Real spot (car park) | Off by |
|---|---|---|---|
| Cathance River Nature Preserve | 43.95, -69.99 | 43.95489, -69.95045 | about 3.2 km |
| Head of Tide Park | 43.958, -69.985 | 43.96245, -69.92957 | about 4.5 km |

Both pins sat west of Route 201, off Route 196, in an area with no preserve at all.

A quick offline screen (no network) shows the size of the job, but it can't catch a pin that's wrong while still near its town, which is the usual case:

- Maine: 640 pinned places, 127 with 3 or fewer decimals, 15 at the town centre, 51 sharing a pin with another listing.
- Central Alberta: 313 places, 39 with 3 or fewer decimals, 3 at the town centre, 42 sharing a pin.
- North Jersey: 188 places, 9 with 3 or fewer decimals, none at the town centre, 2 sharing a pin.

So every pin gets looked up again in OpenStreetMap. The cloud session that wrote this can't reach the OpenStreetMap servers (Overpass and Nominatim), but the PC can.

## Files on this branch

- `tools/pin-audit.js`: looks each place up and writes suggestions. The header explains the method.
- `tools/apply-pins.js`: writes reviewed pins into the places files. It keeps CRLF and checks that the files still parse.
- `tools/pin-audit.test.js`: offline tests, including a fake network. Run `node tools/pin-audit.test.js` first.
- `research/pins/manual.json`: the two spots above, checked by hand. Manual rows always win, so add a row here for every pin you fix by hand.

## Steps (one session, Opus)

1. `git fetch origin research/map-pins` and check out its `tools/pin-audit*.js`, `tools/apply-pins.js` and `research/pins/` onto main. Don't merge the branch.
2. Run `node tools/pin-audit.test.js`. It should print 7 checks and one end-to-end check passing.
3. Smoke test against the live servers: `node tools/pin-audit.js me --only "Head of Tide Park"`, then the same for `"Maine Maritime Museum"` and `"Liberty Hall Museum"` with `nj`. If Overpass rejects the query syntax (for example the `out tags bb center` line), fix it there. The first should come back as the manual row; check that the other two land on the museum.
4. Full run: `node tools/pin-audit.js`. It takes about an hour at one request a second, and if it stops, a rerun resumes from `research/pins/cache.json`.
5. Review. Read `research/pins/<site>-review.md`: every low or none row, and every move over 5 km. For each one, find the spot from the listing's own parking text, trail map or website, put it in `manual.json` with its source, and rerun (cached lookups are instant). Also spot-check about 10 high and medium rows on openstreetmap.org. For outdoor places the pin belongs at the car park or trailhead the listing's `pk` text describes. Where a preserve has several lots, use the one `pk` names. Listings that shared a pin with another listing (a class at a museum) get the same spot; check that it makes sense.
6. Apply: `node tools/apply-pins.js --dry` and then `node tools/apply-pins.js`. Only run `--low` once every low row has been checked or moved into manual.json.
7. Drive times depend on the pins, so rebuild them: `node tools/build-drive.js --all`. This uses public OSRM, takes a few minutes per site, and covers all three sites.
8. Run `node tools/check.js`. Publish only on All clear. Commit the places files, drive tables, tools and `research/pins/*-pins.json` and `manual.json`, but not `cache.json`. Add `research/pins/cache.json` to .gitignore.
9. Report pins moved per site (over 150 m), how many were checked by hand, and any place still unplaced.

## Notes

- Fix pins only. Don't change any other listing field.
- The fix applies to all three sites.
- Nominatim needs a User-Agent and at most one request a second. The script does both, so keep it that way.
- Map data © OpenStreetMap contributors (ODbL). The site already credits it on the map.
