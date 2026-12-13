# Outdoor places, coastal Maine (York, Cumberland, Sagadahoc, Lincoln, Knox, Waldo, Hancock, Washington), passes 1 and 2

Researched 2026-12-13 in the cloud. Goal: every family-useful outdoor place in every town (town parks and playgrounds, land trust
and conservation preserves, town beaches and landings, state parks and historic sites, nature centers, farms open to visitors,
splash pads, sledding hills, rinks, skateparks). Facts come from each place's own site (town, land trust, state); `src` lists them.

Files (all for places.js):
- `<county>-places.json`: 621 new records (386 from pass 1, 235 from pass 2; `_pass` says which) in places.js format plus research fields: `_addr` (for geocoding), `_pinsrc` (where the pin
  came from), `_kind`, `_note` (doubts to read). add-places.js drops `_addr`, `_kind` and `_note`; drop `_pinsrc` and `_pass` too.
- `<county>-coverage.md` and `<county>-coverage-2.md` (pass 2; Cumberland's inland towns are in `cumberland-inland-*`): one row per town (added, already listed, skipped and why, not reached, leads).
- `<county>-maybe.md` and `<county>-maybe-2.md`: places left out pending a decision (commercial, unclear access, possibly closed). Leave them out unless Ryan says yes.
- `coverage-table.md`: places per county before and after.

Deduped by name, town and pin against places.js on main (d2bac8e) and every Maine file on research/place-types-discounts (6ce9093),
including the 48 Lincoln and Sagadahoc places in peninsulas-places.json there (35 overlapping records were dropped from this pass).
A dry run of tools/add-places.js on top of main added all 621 with no errors.

## Before adding
1. **Geocode the 188 records with `ll: null`** from `_addr` (Nominatim; geocoding is blocked from the cloud), 4-5 decimals, at the
   parking or entrance, and check each lands in its town. The 433 pinned records came from the owner's map link, Maine Trail Finder
   trailhead coordinates or the state's Maine Coastal Public Access Guide sheets (`_pinsrc`); where `_note` says the pin is a "listing
   point" or "access site" rather than the lot, move it to the lot if the map shows one. Coastal Rivers, Maine Coast Heritage Trust,
   Blue Hill Heritage Trust and most town pages give only street addresses or Google short links, so most of the 188 are theirs.
   Hills to Sea Trail (Waldo section): the trail's own map says to park at the Savage Road kiosk, not Route 7; fix `_addr` and `pk`.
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

## Pass 2 notes
- Possible merges: Denny Reed and Mica Mine Trails (Phippsburg) belong to the same Nature Conservancy lands as the live "The Basin Preserve";
  Birch Point Trail (Steuben) is in the same refuge unit as the live Hollingsworth Trail; Hendricks Head Beach (Southport) sits by the live
  Hendricks Head Hiking Trail (kept separate: one is a beach, one a trail).
- Many pass 2 beaches and landings rest on the state's Maine Coastal Public Access Guide (Digital Maine sheets, official, with coordinates);
  each `_note` says so. Ogunquit's four records (Main Beach, Footbridge Beach, Little Beach, Marginal Way) rest on that guide and the town
  code because townofogunquit.org didn't load: check parking fees and lifeguard dates there.
- Residents-only beaches (Wilkies Beach, Rich Memorial Beach, Kent's Landing, Sand Pond Town Beach) say so first in `ct`; drop them if they read as clutter.
- A news column says Unity's Field of Dreams park (pass 1) has declined; look before publishing.

## Still not reached after pass 2
Portland city parks, playgrounds and splash pads (portlandmaine.gov and trails.org refused every fetch); Long Island beyond South Beach;
Casco town beaches; York: Cornish, Dayton, Hollis, Newfield, Parsonsfield (no official pages with details; leads on the maybe list);
Hancock: Aurora, Dedham, Great Pond, Osborn, Otis, Waltham; Sagadahoc: Bowdoin and Richmond (nothing found); Waldo: Belmont, Morrill, Troy,
Brooks, Burnham (nothing found in county lists); Washington: Talmadge, Waite and the remote Princeton/Danforth/Topsfield area (paddling and
camping lands only). Each coverage file has leads.
