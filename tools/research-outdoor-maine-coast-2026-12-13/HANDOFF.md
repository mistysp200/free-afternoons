# Outdoor places, coastal Maine (York, Cumberland, Sagadahoc, Lincoln, Knox, Waldo, Hancock, Washington), pass 1

Researched 2026-12-13 in the cloud. Goal: every family-useful outdoor place in every town (town parks and playgrounds, land trust
and conservation preserves, town beaches and landings, state parks and historic sites, nature centers, farms open to visitors,
splash pads, sledding hills, rinks, skateparks). Facts come from each place's own site (town, land trust, state); `src` lists them.

Files (all for places.js):
- `<county>-places.json`: 386 new records in places.js format plus research fields: `_addr` (for geocoding), `_pinsrc` (where the pin
  came from), `_kind`, `_note` (doubts to read). add-places.js drops `_addr`, `_kind` and `_note`; drop `_pinsrc` too.
- `<county>-coverage.md`: one row per town (added, already listed, skipped and why, not reached, leads).
- `<county>-maybe.md`: places left out pending a decision (commercial, unclear access, possibly closed). Leave them out unless Ryan says yes.
- `coverage-table.md`: places per county before and after.

Deduped by name, town and pin against places.js on main (d2bac8e) and every Maine file on research/place-types-discounts (6ce9093),
including the 48 Lincoln and Sagadahoc places in peninsulas-places.json there (35 overlapping records were dropped from this pass).
A dry run of tools/add-places.js on top of main added all 386 with no errors.

## Before adding
1. **Geocode the 202 records with `ll: null`** from `_addr` (Nominatim; geocoding is blocked from the cloud), 4-5 decimals, at the
   parking or entrance, and check each lands in its town. The 184 pinned records came from the owner's map link, Maine Trail Finder
   trailhead coordinates or the state's Maine Coastal Public Access Guide (`_pinsrc`); where `_note` says the pin is the listing point
   rather than the lot, move it to the lot if the map shows one.
2. **Read every `_note`.** Records with `verify` in `f` are missing one owner-site detail (named in `_note`): fill it or keep the flag.
   Notable: six Acadia trails (Bar Island, Ship Harbor, Wonderland, Jordan Pond Path, Ocean Path, Flying Mountain) rest on Maine Trail
   Finder because nps.gov didn't load; Emery Field Park (Kittery) playground opening not confirmed; Richardson Memorial (Thorndike)
   land trust reports PFAS on its fields; Sears Island "largest undeveloped island" line needs a source or should go.
3. **Town calls to check:** Autumn View (Boothbay vs Boothbay Harbor), Mills Overlook (Newcastle vs Nobleboro), The Heath (Limerick vs
   Cornish), Grants Meadow (Berwick vs North Berwick), Mount Tuck (Prospect vs Stockton Springs), four Cobscook Shores parks in Dennysville
   and Pembroke whose town came from a blog.
4. **Cobscook Shores:** places.js has one record, "Cobscook Shores (Race Point and sister parks)". This pass adds its other parks one by
   one; merge them into that record instead if one card reads better.
5. Morris Farm (Wiscasset) is left off: it closed to the public in 2024 and was sold to a private family in 2026, and morrisfarm.org now
   shows a casino site. Don't link it.
6. Then `node tools/build-drive.js`, `node tools/check.js`, and delete this folder before publishing to main.

## Not reached in pass 1 (shared search and fetch limits ran out)
York: Arundel, Cornish, Dayton, Hollis, Lebanon, Lyman, Newfield, Parsonsfield. Cumberland: everything after Yarmouth, Cumberland,
Chebeague and part of North Yarmouth. Sagadahoc: Bowdoin, West Bath, Richmond. Lincoln: Somerville, Southport, Monhegan, Alna, Dresden;
town parks in Boothbay, Boothbay Harbor, Damariscotta, Waldoboro. Knox: Washington, Matinicus, Isle au Haut; farms. Waldo: Belmont,
Morrill, Troy, Waldo, Monroe, Brooks, Burnham, Winterport. Hancock: Amherst, Aurora, Bucksport, Dedham, Eastbrook, Franklin, Great Pond,
Lamoine, Osborn, Otis, Sorrento, Verona Island, Waltham. Washington: about 30 towns (see washington-coverage.md). A second pass follows.
