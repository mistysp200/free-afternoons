# Vermont food picks: UNFINISHED, paused December 31, 2026, 5:35 PM Eastern

Do not add any of this to the site yet. Nothing here is live, and `main` was not touched.

## Done
- `picks-unchecked.json`: 28 picks. Each was read once on an official page. **None has a pin or a second reading.** `near` is a rough position: never publish it.
  Washington 8, Windham 7, Rutland 6, Bennington 4, Lamoille 2, Orleans 1.
- `reuse-live-nh-picks.json`: picks already live in `nh/eats.js`, with pins, that sit within 6 miles of likely Vermont places. They can be reused in `vt/eats.js`. Where `m` is missing the site treats the pick as open all year, so check those (Sunnyside Coffee, North Country Family Restaurant).
- `held.json`: leads not ready, with reasons.
- `leads/`: likely family places and mapped eateries by town, all 14 counties. Leads only, some closed.
- `method/`: the research brief, the stand-in list of 941 likely places and the scripts. The Vermont place branches were not pushed when this began.

## Seen but not written up (read once; needs a full record)
- **Chittenden**: Al's French Frys (1251 Williston Road, South Burlington), Archie's Grill (4066 Shelburne Road, kids' menu), Milton Diner (address needed), Parkside Cafe (10240 Route 116, Hinesburg), Pioneer Lakeshore Cafe (824 West Lakeshore Drive, Colchester), Poorhouse Pies (419 VT-15, Underhill), Beansie's Bus and Burlington Bay (Burlington; months needed).
- **Caledonia and Orange**: Freighthouse (1000 Broad Street, Lyndonville), Cafe Lotti (603 VT-114, East Burke), Three Ponds (11 Route 2 East, Danville), Boule Bakery (462 Railroad Street, St. Johnsbury), Front Seat Coffee (101 South Main, Hardwick), Tuttles (41 Main Street North, Wells River), Tunbridge General Store (304 VT Route 110), Red Clover (3052 Route 5, East Thetford; closed until May 2027). News says Miss Lyndonville Diner reopened under new owners in 2026 and the Forest Country Store in Groton reopened in July 2026.
- **Lamoille and Washington**: Cupboard Deli (4837 Route 15, Jeffersonville), Canteen Creemee (Waitsfield; its page speaks of winter opening).
- **Closed or gone, don't add**: Westford Provisions, Stowe Street Cafe (Waterbury), McCarthy's (Stowe), Moog's Joint (Johnson). `sneakersbistro.com` is now a gambling page: never link it.

## Not started or nothing saved
Addison, Franklin, Grand Isle, Essex, Windsor. Chittenden, Caledonia and Orange have only the notes above.

## Next
1. Finish the counties with `method/BRIEF.md`. The web-reading limit is hourly and shared, so run two or three counties at a time.
2. Second reading of every pick against its page; months above all.
3. Pins from `/mnt/project-files/free-afternoons/vermont-map-data-2026-12-31` (`find.py`), exact only where name and street fit, otherwise `"pa": 1`.
4. Rerun the places list against the Vermont places branches, fill gaps, count coverage for January and July, dry run, final hand-off.
