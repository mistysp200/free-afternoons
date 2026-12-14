# Hand-off: new places, Dec 14 pass (all three sites)

Research done in the cloud on Dec 14. This file is the PC session's first prompt. Read CLAUDE.md first.

## What this pass adds

252 new places, all checked with `tools/add-places.js` on a fresh copy of main (f496544): no errors, no duplicate names.

| Region | Places | Sourced pins | Marked verify | Paid, with price |
|---|---|---|---|---|
| Maine | 117 | 18 | 61 | 8 |
| North Jersey | 66 | 3 | 56 | 6 |
| Central Alberta | 69 | 2 | 58 | 5 |

Files (all in this folder):
- Maine: aroostook-places.json (22), oxford-franklin-places.json (32), somerset-piscataquis-places.json (24), penobscot-places.json (18), washington-places.json (12), maine-kinds-indoor-places.json (5), maine-kinds-outdoor-places.json (1), named-places-maine.json (3)
- North Jersey: nnj-new-places.json (64), named-places-nnj.json (2)
- Central Alberta: ab-new-places.json (66), named-places-reddeer.json (3)
- Per-area notes: *-coverage.md. Unconfirmed leads: MAYBE.md (never add from it without the place's own page).
- Coverage tables: COVERAGE-before.md and COVERAGE-after.md (`node coverage.js <repo dir>` rebuilds them).

## Order

1. Apply research/place-types-discounts first, then research/outdoor-maine-coast, then this pass. If add-places throws "dupe NAME", drop the newer record.
2. From research/place-types-discounts, drop "Wild Blueberry Heritage Center" (Columbia Falls). Its own site shows no 2027 season; a Sept 2026 news story (lead only) says the property is for sale and the nonprofit voted to dissolve. Hold it until a 2027 season is posted.

## Before adding

- **Pins (the owner wants them right first time, without a hand-checking pass).** 23 records have a sourced pin (`_pinsrc`). The rest have `ll: null` and an `_addr`. Geocode each from `_addr` on the PC, put the pin at the entrance or parking where the address allows, keep 4 to 5 decimals, and run check.js's pin check. Records whose `_addr` is only a road, park name or cross street need a geocode by name and a look on the map: the agents' notes list them (Fort Fairfield Blockhouse, Eagle Lake rink, Lonesome Pine Trails, Jerry Pond Park, the Michaud trail, Spruce Mountain, Thompson's Point Rink, Play Away, Maple Grange Park and pump track, Finn Road Park, Peapack library, Blairstown/Independence/Stewartsville library branches, Prince's Island Park, Rotary/Kinsmen/Pysanka parks in Alberta, and the Greater Lovell Land Trust reserves).
- **"verify" records (175).** Each `_note` says why. Most are library hours taken from the Maine State Library directory or the Government of Alberta library directory because the library's own page gives none or wouldn't load. Open each one's own page once: confirm or fix the hours; if the page still gives none, keep the place and leave `h` empty rather than guess. Union County (NJ) parks have no hours or prices on the county list.
- **Prices.** Paid places have kc/ac from their own sites. Places marked "price not posted" keep no price; don't infer one.
- Drop underscore fields (add-places does this).

## Do not link these domains (now spam, casino, for-sale or unrelated)

allplay-fec.com, laseralleys.com, rumpus-room.com, milbridgehistoricalsociety.org, oldcanadaroad.org, claryandersonarena.com. Also sparetimerec.com now redirects to another bowling center. None is linked on the live site today.

## Other fixes found

- Bangor Escape Rooms: its own site says the Bangor location closed Dec 13 (Brewer opening planned early 2027). Check whether any listing names it.
- Salt Pump Climbing (Portland): a May 2026 headline says EVO bought another Portland gym, probably this one; recheck that listing's name and site.
- Red Deer's trampoline park has closed; check no listing points to it.
- Nylander Museum (Caribou) is closed until further notice: skip.
- Merrymeeting Arts Center (Bath), named by the owner for open pottery classes, couldn't be reached from the cloud. Check its own site from the PC and add it if it offers family or kids' classes.

## What's still thin (after this pass, live plus waiting)

- Maine towns with nothing within 8 miles: 100 before, 38 now. Harrington now has places within 15 minutes (its library, Woodworth and Redmond's Creek preserves, Milbridge, Cherryfield and Steuben libraries and parks). Still empty: Danforth, Vanceboro and Topsfield (Washington); Weston, Orient, Haynesville, Amity and small plantations (Aroostook); Lee, Mattawamkeag, Springfield, Lakeville (Penobscot); Lincoln plantation (Oxford).
- Thinnest Maine counties: Piscataquis 22, Somerset 32, Franklin 35, Oxford 44, Androscoggin 47.
- Bowling, drive-ins, arcades and roller rinks in Maine: most have Facebook only, so they're on the maybe list. The owner may want to decide whether a current Facebook page is enough for these, as he allowed for food in sparse areas.
- North Jersey: no trampoline parks, climbing gyms, batting cages, ropes courses, bowling or kids' movie series yet; town skateparks still thin; 9 empty towns are all at the Monmouth/Middlesex edge.
- Central Alberta: 65 empty towns before, 34 now, mostly villages. 5-pin bowling centres are on the maybe list (no own sites).
