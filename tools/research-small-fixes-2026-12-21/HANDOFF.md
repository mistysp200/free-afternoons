# Small fixes: hand-off (researched December 22, 2026, ET December 21 evening)

Research only. Nothing on main was changed. Every record has its source pages in `src` (or `_src`) and the date checked. Tried end to end on a scratch copy of main at ceaa9f74: everything applies, and check.js passes except for the two search tests in step 7.

## Get the files (PC, main folder)

    git fetch origin research/small-fixes-dec-21
    git checkout origin/research/small-fixes-dec-21 -- tools/research-small-fixes-2026-12-21
    git restore --staged tools/research-small-fixes-2026-12-21

Run everything below from the repository root. `R` stands for tools/research-small-fixes-2026-12-21. Back up AGENDA.md first (node tools/agenda-backup.js) and append to it only.

## Apply

1. **South Portland dogs** (3 changes; all three parks are already listed). Each city park page lists an off-leash area, and the city's rules give 6am–9pm.

       node R/set-fields.js . R/1-south-portland-dogs.json

2. **Library passes** (17 rows from 4 libraries, plus a new tip on each library's card). Adds the first pass lists for the Intrepid and the American Museum of Natural History.

       node R/merge-libpass.js nnj R/2-library-pass-rows.json R/passes-all.json
       node tools/apply-libpass.js nnj R/passes-all.json
       node R/set-fields.js nnj R/2-library-tips.json

3. **Food** (5 of the 6 held spots).

       node tools/food-append.js reddeer/eats.js R/3-food-reddeer.json
       node tools/food-append.js nh/eats.js R/3-food-nh.json

4. **Hidden Pond Tree Farm** (1 change). Takes the farm's own website off the card, its sources and its fact, and replaces them with the state growers' association, the state tourism site and the state Department of Agriculture. Don't open the farm's site. Rebuild afterwards so the old address also leaves places-list.js, places-more.js and nnj/places/hidden-pond-tree-farm-mendham/. Check with a search for "hiddenpondtreefarm" across the site (the tools/ research files may keep it).

       node R/set-fields.js nnj R/4-hidden-pond.json

5. **Two pins to find first**, with OpenStreetMap (the cloud can't reach it): **Bergen County 4-H** (One Bergen County Plaza, Hackensack) in 5-nj-4h.json, and **Hanover Lanes** (119 State Route 10, East Hanover) in 7-nj-places.json. Both have `ll: null` and an `addr`. While there, look up **Sussex County 4-H** (130 Morris Turnpike, Newton): the Census pin is about 0.6 mile north of the county library at number 125, so it carries the approximate mark. A record that still has no pin stays out.

6. **New North Jersey places** (3 + 1 + 13). Remove any record with `ll: null`, then add each file. add-places.js drops the `_pin` and `addr` notes.

       node tools/add-places.js nnj/places.js R/5-nj-4h.json
       node tools/add-places.js nnj/places.js R/6-sports-clubs.json
       node tools/add-places.js nnj/places.js R/7-nj-places.json

7. **Build and check.** Drive times (node tools/build-drive.js), place pages, sitemap and the database place list, as CLAUDE.md says, then node tools/check.js. Two search tests will fail because two new farms rank above an expected one: "pick your own" (Stony Hill Farms moves from 9th to 10th) and "apple picking" (Melick's Califon moves from 8th to 9th). Look at the results. If they still read well, raise those two limits by one in tools/search-cases.js. Publish only on All clear.

## Nothing to do
- **Somersworth YMCA and Exeter Parks & Recreation** are already live with addresses.
- **Town rec departments:** none of these items turned out to be one that needs the town rec thread. Exeter's is live.

## Pins
From two public government address services: the US Census geocoder and the Government of Canada geolocator. No Google data. Each record's `_pin` says how exact it is. The Canadian service also finds Alberta grid addresses, which stopped several Alberta clubs on Dec 18 (Academy of Gymnastics Lacombe, Camrose Academy of Dance, BGC Camrose), so they are worth another try.

## Calls made (undo any of them by leaving the record out)
- **Five Nationwide Bowling centers:** hours and kids' parties are on their own pages, but no prices, so the card says to call. Boonton Lanes, already live, is the same chain.
- **Hidden Pond:** the train rides, bonfires, 14-foot trees and cash-only note came only from the farm's own site, so they come off with it. The association's dates have no year.
- **Chelsea's Pub** (Bon Accord): its site has hours but nothing dated 2026, and its pin is mid-block, within about 100 m. **Rainbow Wok:** its own address (5032) fits its neighbors, so the town directory's 4920 is wrong. Its pin is mid-block too.
- **The Table** (Onoway): Facebook could not be opened this time. The December 21 post was seen by the earlier session.
- **Cup & Cone** (Berlin NH) is open: its own site has 2026 hours and a Christmas Day closing.
- **Germonds mini golf:** hours and prices are from the town's 2025 guide, and its web page agrees.
- **Wightman's Farms:** $25 is the price for the November 7–8, 2026 festival. September prices may differ.
- **Orchards of Concklin:** the farm gives no picking months, so September to October is the usual apple season.
- **Long Hill Library** doesn't say who may borrow a pass, so the card doesn't either. Its Newark Museum pass is "coming soon" and left out. Emerson's MoMA and Guggenheim passes are named in its tip only, since those museums aren't listed.
- **Intrepid and Natural History passes:** other listed libraries mention lending these too (Butler, Oakland, Jefferson, Randolph), so the lists start short. A later pass can add them from each library's own page.
- **Berry Lane, Collins and Ann Van Middlesworth parks:** addresses and hours are from the county tourism offices, since the city and township pages don't print them.

What stays held, and why: HELD.md.
