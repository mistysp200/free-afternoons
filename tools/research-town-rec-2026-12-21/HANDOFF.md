# Hand-off: town rec sports (research finished Dec 22)

Where every town of 2,500 people and up sends its kids for rec sports, on all four sites, plus every Maine town page and any town that already had a rec listing. Nothing on main or the live site was changed.

| Site | Towns | With an official link | New listings | Better links for existing listings | Listings held |
|---|---|---|---|---|---|
| Maine | 160 | 157 | 45 | 34 | 1 |
| New Hampshire | 125 | 125 | 84 | 8 | 2 |
| North Jersey | 245 | 244 | 201 | 2 | 1 |
| Central Alberta | 47 | 47 | 32 | 1 | 0 |

- All 62 Maine town pages have a link.
- **Nothing official found:** Milford (Maine) and White Township (Warren County, NJ). Mexico and Rumford (Maine) have youth football only, with no sign-up page.
- Every new listing was read twice against its own site, the second time by a different reader, and about two thirds were corrected. `_second_read`, `_corrected` and `_unread` say what changed and what could not be confirmed.

## Files
- `town-rec.json`: ready for the build. Per site and town: `by`, `kind` (own, neighbor, regional, y, school, league), `serves`, `sports`, `url` (the sign-up link), `listing` (name of the listing), `open` only where the link was not opened by the researcher.
- `<site>-towns.json`: the same rows in full, with the page that proves a sharing (`serves_src`), other leagues the town points to (`others`) and notes.
- `<site>-new-listings.json`: listings in the usual shape. `ll` is null and `addr` comes from an official page.
- `<site>-links.json`: existing listings; use `better` where it is set. `<site>-held.json`: listings with no sign of a current season.
- Ids such as `p1889` are positions in places.js at main ceaa9f7. **Match by name if places.js has changed.**

## Steps for the PC session
1. Back up AGENDA.md first (`node tools/agenda-backup.js`).
2. **Pins.** Geocode `addr` with the local pin tool, or `tools/food-geo.js`. Most are an office or a main field, so `_approx: true` gets `pa:1`. About 49 have no street number (named park, or town only): pin the named field, or the town center with `pa:1`, or hold it.
3. **Add.** Remove `addr`, `county` and every field that starts with `_`, then run `tools/add-places.js` for each site. It refuses doubles by name.
   Look by eye at these pairs, which share a site with an existing listing: Hopatcong, Camrose, Wetaskiwin (Manluk Centre), Penhold, Rocky Mountain House.
   Not in the Alberta town list: Red Deer County, High River, Brooks, Wainwright. Add the towns or hold those four.
4. **Fix links** from `<site>-links.json`.
5. **Build** the three pieces below, then `node tools/check.js`, and publish only on All clear.

## Build proposal
**1. A "Town rec and sports" box near the top of each town page.** In `tools/build-towns.js`, add it to `body` after "See what's open on your day" and before "Good places to start". It names who runs it and the sports, with one button, "See sports and sign up", to `url`. For a shared program: "Freeport kids play through RSU5 Community Programs." Link the listing's place page when there is one, and leave that listing out of "Classes, clubs and volunteering". Data: `town-rec.json`, moved to `tools/`. The build should stop if a named listing has closed. Leave the sports line out where `sports` is empty.

**2. A "Town rec" filter in Sports & clubs.** `renderXC()` in index.html draws the chips from `XCATS`, and a listing holds one `xc` value, so keep `xc` and add a flag (say `rec:1`) to every listing named in `town-rec.json`. The chip tests the flag. Add the new field to the list in `tools/add-places.js`. Hide the chip on a site where nothing carries the flag.

**3. The family's own town first.** With a home town set and Sports & clubs open, show the program that serves that town first, then the nearest. Use `town-rec.json` and `serves`, not distance alone: Durham's program is in Freeport and Phippsburg's is in Bath. If the town has no listing, show a plain line with its official link. Load only the current site's part of the file.

## Edge cases
- **School-run:** linked, with no listing, because earlier batches kept school programs out. Freeport and Durham (RSU5 Community Programs, which also takes Pownal), Boothbay, Vinalhaven, Lubec.
- **Towns with a link but no listing**, because the page names no current kids' sport or the provider is another town's: see rows with no `listing`. In Maine: Limerick, Lyman, Shapleigh, Westbrook, Greene, Leeds, Paris, Rangeley, Newport, Greenville and Jefferson among them.
- **Thin proof:** Boothbay, Vinalhaven, Rindge, Charlestown, New London, Barnstead. Phippsburg and Woolwich use Bath through its "RSU 1 towns" wording. Bristol, Searsport and Unity rest on a Y that names the county.
- **Weakest listings that stayed in, all still linked by their town:** Sabattus, Minot-Hebron, Litchfield, Farmington 500, New Durham, New Ipswich, Hooksett, Wilton (NH), Wharton Soccer, Waldwick Soccer, Branchburg Soccer, Ridgefield Park, Montvale, Belvidere, High Bridge Soccer, Hillside.
- **Held, no sign of a current season:** Jefferson Sports Association (Maine), Plainfield Recreation and Belmont Baseball (NH), Dumont Recreation Commission (NJ).
- **Never link, now unrelated sites:** prymca.org, islandcommunitycenter.net (use .org), taa-sports.org, thelebanonvoice.com.

## Sites that refused the cloud reader
Nothing was worked around, and another official page was used where there was one. A normal browser may open them:
fremont-athletic-association.sportngin.com, greenlandrec.com, hyasports.org, rososoccerclub.org, hyaanh.org, plainfieldnh.gov, bartlettrec.org (its sign-up form is the better link), plymouthareababeruth.sportngin.com, triborolittleleague.com, cmbaseballsoftball.org, parsippany.net, cliffsideparknj.gov, waldwicksoccer.org, twp.millburn.nj.us, westorange.org, uniontownship.com, ltaanj.org, ridgeyouthsports.com, franklintwpnj.org, carteretsocceracademy.com, cityofnewbrunswick.org, ponokasoccer.ca, didsburysoccer.ca, carstairsminorhockey.ca, threehillssoccer.ca, banff.ca, fairfield-pal.com, sabattusrec.com, augustalittleleague.org.
Sign-up catalogs that load blank for the reader: Bridgton, Auburn, Orono, Presque Isle, Hoboken, Jersey City, Hackensack.
