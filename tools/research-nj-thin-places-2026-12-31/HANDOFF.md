# North Jersey thin places and food: PAUSED PARTWAY, do not add to the site yet

Paused December 31, 2026, about 5:30 PM Eastern, because the plan's limit was close. Work carries on in the cloud after it resets. Built against `main` at `f7f14373e`. Nothing here is live.

## Done
268 places and 15 food picks in `raw/`. **Every one was read once only, and none has a map pin (`ll` is null).**

| File key | What | Places | State |
|---|---|---|---|
| B1, B2 | Bergen libraries, small museums | 20, 30 | batch finished |
| B3 | Bergen parks and pools, north | 31 | batch finished |
| B4 | Bergen parks, south, and markets | 24 | cut off partway |
| SX, WA | Sussex, Warren | 18, 15 | batches finished |
| G1 | Sussex and Warren, second pass | 13 | cut off partway |
| PA1 | Passaic and bare Morris towns | 32 | batch finished |
| SO | Somerset | 19 | cut off partway |
| MX | Middlesex and northern Monmouth | 30 | cut off partway |
| HU | Hudson, Essex, Union | 29 | cut off partway |
| HT | Hunterdon | 7 | cut off early |
| FOOD | food stops, `FOOD-food.json` | 15 | batch finished |

`*-held.json` lists what was looked at and left out, and why. `*-notes.md` has doubts, leads and sites that failed. HU, HT, G1 and SO have no notes file yet.

## Next, in the cloud
1. Finish HT, then the rest of B4, G1, SO, HU and MX.
2. Second reader on every record. Known doubts: Lodi library reopening after January 4, Old Mill Pool day passes, Walters Park pool passes, Tomahawk Lake's price (only in a picture), Garretson Forge and the Behnke museum's prices.
3. Pins from official addresses, OpenStreetMap and Overture.
4. Test on a copy with `node tools/check.js`, counts before and after, then rewrite this file with the steps for the PC.

## Live cards to fix (found on the way)
- James W. Roe pool (Wayne): the township says residents only, membership required.
- Memory Park (Newton): visitors pay $10 a day, ages 3-54; $5 for 55 and up; 2 and under free with a paid parent; cash only (newtontownhall.com/310/Pricing).
- Waiting trails batch: Turkey Brook Park has a splash pad; Hugh Force Canal Park has a playground, picnic area and fishing.

Never link: newtonfiremuseum.org, mackeysorchard.com, belviderepool.com.
