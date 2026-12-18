# Hand-off: Sports & clubs, region by region (Dec 18, all three sites), batch 1

Research done in the cloud on Dec 18. This file is the PC session's first prompt. Read CLAUDE.md first, and the Greater Portland pilot folder (tools/research-sports-clubs-2026-12-17/) for how that batch went in.

The owner's ask (Dec 18): "Grow Sports & clubs region by region the way Portland went, organizations only." This is batch 1. Every region was started at once and the cloud's shared web limits cut each one short, so coverage is partial. A batch 2 (same branch, new files) will fill the gaps listed in held/*.md.

## What's here

| Site | File | New listings | Tags for existing places |
|---|---|---|---|
| Maine | maine-places.json / maine-tags.json | 55 | 19 |
| North Jersey | nnj-places.json / nnj-tags.json | 32 | 3 |
| Central Alberta | reddeer-places.json / reddeer-tags.json | 18 | 5 |

By region (counts.json): Maine Greater Portland gaps 11, York County 8, Midcoast 6, Lewiston-Auburn and west 8, Augusta-Waterville 11, Bangor and Down East 5, Aroostook and Piscataquis 6; North Jersey Morris 21, Passaic and nearby 11; Alberta Red Deer 7, towns around Red Deer 11.

Kinds: town recreation departments' youth programs (the biggest group), youth soccer, basketball and football associations, YMCAs, Boys & Girls Clubs, 4-H counties, scouting councils, gymnastics, martial arts, dance and music schools, youth theater, tutoring and learning centers (Mathnasium, Kumon), skating and swim clubs.

Rules followed (RULES.md is the brief each researcher used): organizations only, no personal names; nothing school-run; facts only from each organization's own site (or a town's own site); no Yelp or Google data; checked against existing listings by name and website; parking never blank (fallback line used where nothing official is posted); warm, plain wording; American spelling for Maine and NJ, Canadian for Alberta.

## Steps (one PC session; Sonnet is fine for 2–6, Opus for step 1)

1. **Quick check.** Read each new record once against its `src` pages. 28 records carry `f` flag `verify` (thin pages or no 2026 dates). Keep `verify` where the page still shows no current season. Drop anything that has closed or turned out to be school-run. Record names stay as they are unless the page names the organization differently.
2. **Pins (required).** Every new record has `ll: null` and an `addr` from the organization's own site. Geocode with `node tools/food-geo.js <in.json> <out.json>` (it reads `addr`).
   - Records with `_approx: true` (no fixed venue: leagues at town fields, councils, 4-H offices, rec departments with programs at several sites) take the best-supported pin for the named field, office or rec center and get `pa:1`, per the owner's Dec 15 pin rule for iffy pins.
   - A few `addr` values are only a town ("Camrose, AB", "Red Deer, AB", "Vernon, NJ"): pin the named field or office from the record's own `pk`/`hs` if one is named; otherwise use the town center with `pa:1`, or hold it and list it in your report.
   - Never type a coordinate by hand. A record that can't be pinned stays out (list it).
3. **Strip research fields and add.** Drop `addr`, `_approx`, `_note`, `_region` (add-places.js strips notes; check). Then:
   `node tools/add-places.js places.js maine-places.json`, `node tools/add-places.js nnj/places.js nnj-places.json`, `node tools/add-places.js reddeer/places.js reddeer-places.json`.
4. **Tags.** Each `*-tags.json` row names an existing place (exact name and town) and its `xc`. Convert to set-field input (`{"n","t","v":xc}`) and run `node tools/set-field.js <dir> xc values.json` per site. Two need a look first:
   - Campgaw Mountain (NJ): its site said it hadn't opened for 2026–27 yet. Tag only if its youth ski programs show for this season.
   - Bath Skatepark (indoor), Maine: tagged `club` for the youth center's free after-school program. Change to `sport` if that reads better on the tab.
5. **Did you know.** Only 1 of 105 new records has a `dy` fact (the researchers ran out of web budget). Fill `dy` for the rest the way the Did you know sweeps did (tools/did-you-know.md): one true, kid-interesting fact per listing from an authoritative page, checked against its source.
6. **Build and check.** `node tools/build-drive.js --all`, then `node tools/check.js`. Publish on All clear (the owner asked for this work), then report counts per site and anything dropped or held.

## Merge question to leave for the owner (don't decide)

- Osher School of Music Summer Camps (USM), Maine: same school as the existing "Portland Youth Symphony & Youth Ensembles (USM)" listing. Kept separate (summer camps vs. school-year ensembles). Mention it in the report.

## Held and not yet reached

held/*.md lists, per region, every organization found but held (stale site, page wouldn't load, school-run, no current season) and the kinds and towns not reached. Batch 2 starts from those lists. Notable gaps: Little Leagues (most sites showed only 2021–2024 seasons or wouldn't load), youth hockey associations (several on RAMP pages the cloud can't read), chess clubs (none found that aren't school-run), music/STEM/coding in most regions, Washington County, and most Alberta towns other than Lacombe and Camrose.

## Gaps log

Add this row to tools/gaps-log.md:
`| Dec 18 | Sports & clubs tab thin outside Greater Portland | The tab started from places already listed; leagues, rec departments and studios weren't a listing kind before Dec 17 | Region-by-region research of town rec, leagues, studios and clubs from their own sites; held lists carry the rest into batch 2 |`

## Round 2 (Maine only, added Dec 18 after batch 1)

Files: maine-round2-places.json (20 new) and maine-round2-tags.json (10 tags), plus held/me-south2-held.md, held/me-central2-held.md, held/me-northeast2-held.md. Apply them with the same steps as batch 1 (same fields, `addr` for pins, `_approx` for `pa:1`).

**Already covered, so skip these in any new research:**
- New listings in Auburn, Bangor, Biddeford, Blue Hill, Eliot, Farmington, Gray (with New Gloucester and Raymond Little League), Kittery, Lewiston, Lincoln, Madawaska, Orono, Paris (Oxford County 4-H), Saco, Skowhegan, Standish, Waterboro and Westbrook. Kinds: town rec departments (Kittery, Eliot, Waterboro, Farmington, Skowhegan, Lewiston, Lincoln, Madawaska), Franklin and Oxford County 4-H, Boys & Girls Club (Auburn-Lewiston), Katahdin Area Council scouting, Children's Dyslexia Center of Bangor, Kollegewidgwok sailing, three Biddeford-Saco dance studios, a Westbrook karate school, Schoolhouse Arts Center.
- Tags checked: Titcomb Mountain, Black Mountain of Maine, Camden Snow Bowl, Lost Valley, The Pitch, Heartwood Regional Theater, Robinson Ballet, Fort Kent Outdoor Center, Lonesome Pine Trails, Hackmatack Playhouse. Checked and NOT tagged (no regular youth classes or no current dates): Merrymeeting Arts Center, Maine State Music Theatre, Theater at Monmouth, Johnson Hall, Waterville Creates, Quarry Road, Quoggy Jo, Big Moose.

**One merge:** "Lewiston Recreation (youth programs)" in round 2 covers the batch 1 record "Lewiston Recreation Jr. Blue Devils Youth Basketball". Add only the round 2 record and drop the batch 1 one from maine-places.json.

**Overlap to keep:** the new Farmington and Skowhegan rec listings sit beside the existing single-program listings "Farmington Community Center (Homeschool Gym)" and "Skowhegan Community Center (Homeschool Meet & Greet)". They cover different things, so keep both unless check.js objects.

**Still not reached anywhere (start here):** Little Leagues (most sites stale or unreadable), youth hockey and lacrosse, music schools, STEM/coding, chess, Washington County, Greenville, Milo, Millinocket, Newport, Dover-Foxcroft, Calais, Buxton, Hollis, Berwicks; North Jersey and Alberta gaps as listed in batch 1's held files.

Totals with round 2: Maine 75 new (one to drop in the merge, so 74), 29 tags; North Jersey 32 new, 3 tags; Alberta 18 new, 5 tags.
