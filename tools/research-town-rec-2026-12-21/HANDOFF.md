# Hand-off: town rec sports (research, PAUSED part way)

**Paused at the owner's request on Dec 22, 1:54 AM Eastern. Nothing on main or the live site was changed.** Start nothing here until he asks for it again.

| Site | Towns in scope | Settled | Still to do | New listings written | Better links |
|---|---|---|---|---|---|
| Maine | 160 | 159 (Milford: nothing official found) | 0 | 46 | 27 |
| New Hampshire | 125 | 25 (6 of them: nothing official found) | 100 | 10 | 1 |
| North Jersey | 245 | 37 (Franklin, Sussex County: nothing official found) | 208 | 19 | 0 |
| Central Alberta | 47 | 23 | 24 | 18 | 0 |

In scope: towns of 2,500 people and up by official estimates, every Maine town page, and towns that already had a rec listing. All 62 Maine town pages have an official link.

**Done outside Maine**
- New Hampshire: Brentwood (recheck, old copy), Barrington, Dover, Milton, Goffstown, Hudson, Keene, Rindge, Swanzey, Walpole, Winchester, Charlestown, Claremont, Grantham, Newport, Sunapee, Allenstown, Boscawen, Bow, Hopkinton, New London, Pembroke, Warner, Gilmanton, Meredith.
- North Jersey: all of Passaic and Sussex counties, plus Boonton Township, Dover, Mine Hill and Riverdale.
- Alberta: everything in the second batch (Edmonton, Calgary and their neighbours, Drayton Valley, Red Deer County, Lacombe County, Canmore, Banff, Hanna, Brooks, Wainwright and others).

**Pick up here:** rows with `"kind":"notreached"` in the `*-towns.json` files, in this order: Alberta batch 1 (Red Deer, Sylvan Lake, Lacombe, Olds and 20 more), the rest of New Hampshire, the rest of Morris County, then Bergen, Essex and Hudson, Union with Warren and Hunterdon, Somerset with Middlesex. `kit/BRIEF.md` is the helper brief and `kit/in/` holds the batches, with leads where a search had found one. Page reads are capped at about 400 an hour for all helpers together, so run three or four at a time.

## Files
- `<site>-towns.json`: one row per town. `kind` (own, neighbor, regional, y, school, league, notfound, notreached), `run_by`, `serves` with the page that says so, `sports`, `url` (the sign-up link), `listing` (existing id, or "new"), `others`, `note`.
- `<site>-new-listings.json`: listings in the usual shape. `ll` is null, `addr` is from an official page. Drop every field that starts with `_` and `addr` before adding.
- `<site>-links.json`: existing listings, with `better` where another page suits parents more.

Ids such as `p1889` are positions in places.js at main ceaa9f7. **Match by name (`n`) if places.js has changed since.**

## Before anything goes live
1. These rows were written by several helpers and not read a second time against their sources. Read each new listing once against its `src`.
2. Pins: geocode `addr` with `tools/food-geo.js`, or the local pin tool if it is in by then. `_approx: true` gets `pa:1`. No address yet, so hold: Casco, Bowdoinham, Jefferson, Mechanic Falls, Hall-Dale Youth Basketball, Litchfield. Casco and Bowdoinham also need parking: use the standard fallback line.
3. Town names not in the Alberta town list: Red Deer County, High River, Brooks, Wainwright. Decide before adding.
4. 50 Maine links were not opened (`opens: null`).

## Edge cases
- **School-run, so linked in the table but given no listing:** Freeport and Durham (RSU5 Community Programs, which also takes Pownal), Boothbay, Vinalhaven, Lubec.
- **Thin proof:** Limerick, Lyman and Shapleigh have a department but no current sign-up. Bristol, Searsport and Unity rest on a Y that names the county. West Gardiner, Greenville and Newport are judgment calls.
- **Phippsburg and Woolwich** use Bath through its "RSU 1 towns" wording. Bath's page doesn't name them.
- **Mexico and Rumford:** only youth football found, with no link.
- **Open in a normal browser** (these refused or came up blank): Bridgton's store, Auburn, Orono and Presque Isle catalogs, Minot-Hebron, Winterport, fairfield-pal.com, sabattusrec.com, augustalittleleague.org, banff.ca.
- **Never link:** prymca.org and islandcommunitycenter.net now lead to unrelated sites. Use islandcommunitycenter.org.
- North Haledon's facts come from a temporary-looking address. Paterson's league list is from 2023. Edmonton's row covers minor soccer only.

## Build proposal
**1. A "Town rec and sports" box near the top of each town page.** In `tools/build-towns.js`, add it to `body` after the "See what's open on your day" button and before "Good places to start". It shows who runs it, the sports, and one button, "See sports and sign up", to `url`. For a shared program: "Freeport kids play through RSU5 Community Programs." Link the provider's place page when it has a listing, and leave that listing out of "Classes, clubs and volunteering" below. Data: a small `tools/town-rec.json` keyed by town with `run_by`, `kind`, `serves`, `sports`, `url`, `listing` name, `checked`. `me-towns.json` already has all of it. No row or no `url`: no box. The build should stop if a named listing has closed.

**2. A "Town rec" filter in Sports & clubs.** `renderXC()` in index.html draws the chips from `XCATS`, and a listing has one `xc` value, so keep `xc` and add a flag (say `rec:1`) to town departments and to the Y or league that runs town sports. The chip tests that flag. Data: the flag on every provider in `*-towns.json`.

**3. The family's own town first.** When a home town is set and Sports & clubs is open, put the provider that serves that town first, then the nearest others. Use `serves`, not distance alone, because Durham's program is in Freeport and Phippsburg's is in Bath. Data: `town-rec.json` for all four sites, so this waits for the other towns. Maine can go first.

A new listing field has to be added to the list in `tools/add-places.js`. index.html is shared by the four sites, so check the filter hides itself where no listing carries the flag.
