# Hand-off: rough and unconfirmed map pins, Maine and Central Alberta (Dec 14)

This file is the PC session's first prompt (Sonnet is enough). Read CLAUDE.md first. Pins only: change no other listing field.

## What this branch holds

Research done in the cloud on Dec 14, on a copy of main at 3cc7327. No site code or data file is changed here.

- `pins.json`: 82 checked pins, in the same row format as `research/pins/manual.json` (site, n, ll, what, src, note). Central Alberta 25, Maine 57.
- `pins.csv`: the same 82 rows as site, name, lat, lon, source.
- `held.json`: 3 Maine places whose spot couldn't be confirmed. Leave their pins as they are.

Each pin is Google Maps' own place marker (the `!3d…!4d…` values in the place's Maps address, seen in the browser), except Auburn Nordic, which is not in this file (it already had a manual row). Where the listing's `pk` text names a lot, landing, wharf or trailhead, the pin is that spot. 5 decimals. The cloud could not reach OpenStreetMap, Nominatim, Overpass or the Census geocoder from its shell, so the Google marker was the lookup used.

Places that already had a row in `research/pins/manual.json` were left out (13 of them; the existing row wins).

## Steps (one session)

1. `git fetch origin research/rough-pins-dec-14`, then `git checkout origin/research/rough-pins-dec-14 -- research/rough-pins-dec-14` onto main. Don't merge the branch.
2. Add the rows to the manual pins, skipping any name already there:
   ```
   node -e "const fs=require('fs'),f='research/pins/manual.json',m=JSON.parse(fs.readFileSync(f,'utf8')),k=new Set(m.map(r=>r.site+'|'+r.n)),add=JSON.parse(fs.readFileSync('research/rough-pins-dec-14/pins.json','utf8')).filter(r=>r.ll&&!k.has(r.site+'|'+r.n));fs.writeFileSync(f,JSON.stringify(m.concat(add),null,1)+'\n');console.log('added',add.length)"
   ```
   It should print `added 82`.
3. `node tools/pin-audit.js me`, then `node tools/pin-audit.js rd` (manual rows always win; other lookups come from research/pins/cache.json).
4. `node tools/apply-pins.js --dry`, check the moves look like the ones listed below, then `node tools/apply-pins.js`. Don't use `--low`.
5. `node tools/build-drive.js --all`, then `node tools/check.js`. `node tools/check.js --gaps` should show the rough-pin counts dropping: Maine from 17 to about 0, Alberta from 13 to 0. Any still listed go into AGENDA.md with the reason.
6. Publish on All clear. Commit the places files, drive tables, `research/pins/manual.json` and the refreshed `tools/pin-review.md`. Place names didn't change, so the listed-places SQL doesn't need a new paste.
7. Report: pins moved per region, anything apply-pins refused, and the places still unconfirmed (below).

## Biggest moves (old pin was this far off)

- Maine: Katahdin Woods and Waters 18.2 km, Sailing Ships Maine 4.1 km, Merritt Island 3.6 km, Mount Kineo 2.5 km, Abbot Fletcher 2.0 km, Northern Christian Co-op 1.9 km, Cobscook Bay State Park 1.2 km, SailMaine 1.1 km.
- Alberta: Abraham Lake ice bubbles 5.5 km, Ellis Nature Centre (both rows) 4.3 km, McKenzie Trails 1.8 km, Medicine River 1.7 km, Rocky Mountain House NHS 1.7 km, Anderson Park 1.6 km, Lacombe Farmers' Market 1.3 km, Waskasoo (Bower Ponds lot) 1.2 km.

## Judgment calls worth a look

- **Katahdin Woods and Waters:** pinned at Haskell Gate parking on New River Road, the North Entrance lot in season. From about November the road closes at the North Gate lot, farther out, which Google doesn't list. Drive times in winter will be a little short. If the listing's text or the park's own map gives the North Gate lot, replace the pin.
- **Skating on Sylvan Lake:** Google has no entry for parking on the ice; pinned at Sylvan Lake Park on the Lakeshore Drive waterfront.
- **Innisfail Outdoor Rinks:** pk lists three rinks; pinned at the Twin Arena, 5810 42 St, whose lot serves the main one.
- **Lacombe and Bridgeland markets:** pk names no venue, so Google's market marker was used (5214 50 Ave, Lacombe; 917 Centre Ave NE, Calgary). Worth a check against each market's own page.
- **Narrow Gauge Pathway:** pinned at the Carrabassett Valley Town Office, one of the approved trailheads in pk.
- **Buck's Ledge and Williamsburg Forest:** Google had no separate trailhead or parking entry, so the pin is the forest's own marker.
- **Camden Skate Park:** pinned at the park; the free public lot at 4 Knowlton St is about 60 m away.
- **Northern Christian Co-op:** pinned at its meeting place, a public church; sessions are for members only.
- **Purinton Homestead and Ogunquit Museum of American Art:** Google marks both "temporarily closed". Pins are fine; the closure may be worth checking at upkeep.
- **Cobscook Shores (Race Point):** not in this file (it already has a manual row), but Google's Race Point trail marker beside Crows Neck Road is about 700 m from the current pin. Worth a look on the Cobscook Shores map.

## Still unconfirmed (pins left as they are)

- **Friends of Acadia drop-in stewardship volunteers:** the meeting spot (Hulls Cove storage area, past an "authorized vehicles only" sign) has no map entry.
- **Bear Brook Picnic Area (Acadia):** no map entry for the picnic area or its lot.
- **Intervale Gateway Trail (Bethel):** no map entry for the trail or its trailhead, and no trailhead location found on the web. The pin audit suggested a car park 4.4 km away that may not serve it.

Also not done in this pass: Maine homeschool groups that share their location only with members (Sweet Tomatoes, White Ash), Harpswell Heritage Land Trust work days (location varies), the rest of the Alberta rows in tools/pin-review.md that aren't rough, and North Jersey.
