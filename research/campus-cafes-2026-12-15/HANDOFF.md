# Hand-off: cheap campus and museum cafés, Dec 15 (all three sites)

Research done in the cloud on Dec 15. This file is the PC session's first prompt. Read CLAUDE.md first.

The owner's ask (Dec 15): "Bowdoin college has a hidden gem cheap place in student center for food, hours are weird but online...we need places like that!"

These are **food picks** (EATS in eats.js, nnj/eats.js, reddeer/eats.js), not places. Each was confirmed on the place's own official site: that the public can buy food there, and its hours. The exact quote is in each record's `pub`, the hours in `hs`, prices in `price`, doubts in `_note`.

## What to add now (ready files)

| Region | File | Food picks | Pinned | Kinds |
|---|---|---|---|---|
| Maine | me-ready.json | 13 | 1 | 6 college dining halls, 3 campus cafés, 3 museum cafés, 1 student restaurant |
| North Jersey | nj-ready.json | 6 | 1 | 3 museum cafés, 1 zoo café, 1 campus café, 1 college dining hall |
| Central Alberta | ab-ready.json | 12 | 3 | 4 college dining halls, 3 student restaurants, 5 museum cafés |

Not added yet, waiting on the owner:
- **Hospital cafés** (me-hospital.json 8, nj-hospital.json 4). Most pages say "visitors" rather than "the public". Add only if the owner says yes.
- **Held** (me-held.json, ab-held.json): EMCC Rangeley Café ($25 reservation lunch), Osprey Nest Café (April only, 2027 dates not posted), Lister Dining Hall at the U of A ($15.50-$21.99). Leave off unless the owner asks.

## Steps (one PC session, Sonnet is fine)

1. **Check each ready record once** on its own page (`web` and `src`): hours still current, nothing closed. Fix `w` if hours moved. Records whose `_note` says the hours may be last term's (Thomas College, UMaine York and Hilltop, William Paterson) need this most. Drop any that no longer show public access.
2. **Museum, zoo and science-centre cafés inside paid admission** (Liberty Science Center, Turtle Back Zoo, Royal Tyrrell, TELUS Spark, Royal Alberta Museum, Heritage Park Railway Café, Newark Museum PJ's, Coastal Maine Botanical Gardens): look on the place's own site for whether the café needs a ticket. If it does, end `w` with "; inside the museum (ticket needed)" or the zoo/garden equivalent. If the site doesn't say, leave `w` as is. PMA Café (no ticket needed), Colby Museum (free) and Ellis Nature Centre (free entry) are already settled.
3. **Pins (required).** 26 of 31 have `ll: null` with `_addr` and `_bldg`. Geocode with `node tools/food-geo.js <in.json> <out.json>` (copy `_addr` into `addr` first; the tool reads `addr`). Campus buildings must land on the named building (`_bldg`), not the campus centre or the college's mailing address: Bowdoin's Smith Union, Bates Commons and Chase Hall, Colby's Dana Hall and the museum, UMaine York Commons / Hilltop Commons / Memorial Union, SAIT Begin Tower and the Culinary Campus, U of A Augustana dining hall. Where food-geo only reaches the street or campus, use the OpenStreetMap feature for the building. Never type a coordinate by hand. A record whose building can't be pinned stays out (list it in your report).
4. **Write the EATS records.** Map fields: `n t ll k w m web` only (drop `_` fields, `hs`, `price`, `pub`, `breaks`, `src`, `checked`). Then `node tools/food-append.js eats.js me-ready.json`, `node tools/food-append.js nnj/eats.js nj-ready.json`, `node tools/food-append.js reddeer/eats.js ab-ready.json`.
5. **Check how they show.** The food card prints `k` with a capital first letter ("Campus café · 2.4 mi"). Check one Brunswick card shows The Café at Smith Union near the Bowdoin-area places, and that Elevenses still shows first in Brunswick (the owner's rule: recommend Elevenses near Brunswick often).
6. **Gaps log.** Add this row to tools/gaps-log.md:
   `| Dec 15 | Cheap public-open campus, museum and culinary-school cafés missing from food picks (owner's Bowdoin Smith Union tip) | Food picks came from OpenStreetMap restaurant tags and tourism lists, which skip spots inside colleges and museums | New "campuscafe" row in the 60-kind checklist; walk every college, museum and culinary program per region; own-site proof of public access and hours |`
   and add the "Food nearby" section with the `campuscafe` row to your copy of the 60-kind checklist (place-types.md; the updated copy is in this folder as place-types.md).
7. **Build and check.** `node tools/build-drive.js --all`, then `node tools/check.js`. Publish on All clear (the owner asked for this work), then report counts per region and any record dropped or held for a pin.

## Leads that weren't confirmed (don't add without the place's own page)

See *-maybe.md (96 lines in all). The strongest:
- Maine: SMCC Oceanview Dining Hall (South Portland) and The Landing café (SMCC Midcoast, Brunswick) take cash and cards but post no hours; UMaine Machias Galley; College of the Atlantic Take-A-Break (hours, but only admissions invites visitors); Maine Medical Center's Impressions Café (hours, no visitor wording).
- North Jersey: Hudson County CC Libby's Home Kitchen ($2-$10.50 menu, never says non-students may buy). Bergen CC's Bergen Bistro is closed for Fall 2026.
- Alberta: SAIT Highwood and NAIT Ernest's are open to the public but cost $28-$45.

## Do not add

- Chains inside campuses, libraries and museums (Second Cup at the Calgary and Edmonton central libraries, Starbucks counters).
- Glenbow (closed until fall 2027); Fort Edmonton (no food this winter); Calgary Zoo Grazers (closed for the season).
