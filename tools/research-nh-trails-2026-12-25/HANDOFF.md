# New Hampshire trails and preserves: hand-off for a PC session

Research dates: December 25 and 26, 2026. Nothing here is live, and `main` was not touched. Built and tested against `main` at `1daf582c`.

The ask, in the owner's words: "How about cloud research to get other regions up to standard?" The coverage check put trails furthest behind, 261 against Maine's 969.

**313 places and 3 events are ready.** 298 are trails; the rest are playgrounds and beaches with a walk, three covered bridge or furnace stops, a trail network and one host card. Every place but one was read a second time by another reader against its official page: most needed a small fix, and 31 more are held with their facts.

## Counts (a copy with stand-in pins, so a card near a county line may land one over)

| County | Trails now | After |
|---|---|---|
| Merrimack | 9 | 73 |
| Rockingham | 14 | 72 |
| Carroll | 19 | 46 |
| Grafton | 22 | 86 |
| Hillsborough | 23 | 87 |
| Belknap | 28 | 36 |
| Sullivan | 27 | 27 |
| Strafford | 29 | 32 |
| Coos | 42 | 43 |
| Cheshire | 47 | 56 |
| **State** | **260** | **558** |

All listings go from 1,133 to 1,446. The last five counties had a full round on December 24, so only gaps were filled there. Most new cards: Concord 17, then New London, Hanover and Lebanon with 11 each.

## What is here

| File | What |
|---|---|
| `places-1-winter-ready.json` | 68 of the strongest picks whose own page speaks of winter use or a plowed lot. **Add these first.** |
| `places-merrimack.json`, `-rockingham`, `-hillsborough`, `-grafton`, `-carroll` | 55, 50, 46, 54 and 23 places, strongest first |
| `places-other-counties.json` | 17 in Belknap, Cheshire, Strafford and Coos |
| `events.json` | 3 Hanover Conservancy walks: January 17, January 23, February 20 |
| `pins.md` | every trailhead or lot, and where the pin goes |
| `evidence.json`, `evidence-by-hand.json` | exact words for `tools/recheck.js add`; the second file holds lines changed on the second reading or paraphrased, so open the page |
| `held.md`, `held-with-facts.json` | what was left out and why, what would settle it, and which owners' lists were walked |
| `calls.md`, `refusals.md` | every judgment call and refusal, area by area |

Fields that start with `_` are notes for you. `add-places.js` leaves them out. `_tier` 1 is a strong family pick, 3 the weakest.

**Test result.** On a copy, all 313 places and 3 events went in and `node tools/check.js` ended `All clear. Preview, then publish.` What was left were the usual notes: drive times to build and bullets to accept. Not done: `build-drive.js`, `recheck.js add` (this session's shell can't reach the web), and looking at the pages in a browser.

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/nh-trails-preserves-dec-25`, then `git checkout origin/research/nh-trails-preserves-dec-25 -- tools/research-nh-trails-2026-12-25`.
3. Pins for one file at a time, with the local map files: `node tools/local-pins/lookup.js nh --find "<name>" --town <town> --address "<_address>"`. Every `ll` is null. 60 records have coordinates printed on the official page or its directions link in `_coords`; use those and check they land on the named road. 16 records carry `"pa": 1` because only the road or area is known; add it to any other preserve or town park you can only place roughly, so the card gets its approximate note. Leave out any place you can't put on the right road, and say so. No Google data.
4. `node tools/add-places.js nh/places.js <file with pins>`, `node tools/build-drive.js`, `node tools/why-go.js --accept` with the names, `node tools/recheck.js add` with the evidence for those names, `node tools/listed-places-sql.js`, `node tools/check.js`.
5. Preview, publish on All clear, `node tools/verify-live.js`. Winter file first, then Merrimack, Rockingham, Hillsborough, Grafton, Carroll, the other counties. Publish after each.
6. Events: `node tools/add-events.js nh/events.js nh/places.js tools/research-nh-trails-2026-12-25/events.json`, once their hosts are in (`Hanover Conservancy` is in `places-grafton.json`). First date January 17.
7. The New Hampshire trip list SQL needs the owner's yes.
8. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

## Settle while pinning

- **Charles E. Rand Memorial Forest, Rye:** the land trust says North Road, Trail Finder says South Road by Boutilier Lane and prints coordinates. Use those; the card names neither road.
- **Profile Falls, Bristol:** the lot off Route 3A comes from the Army Corps' 1997 plan.
- **Gumpus Pond and Wolven Park, Pelham; Cooper Hill, Marlborough; Ferrin Pond, Weare:** only a road is known.
- **National forest walks:** Trail Finder pages are the source for most of them, because the Forest Service site refuses.

## Edge-case calls

- **Hours:** 248 places have no posted hours. They say "No hours posted, so plan a daylight visit" and count as open in daylight, as Maine's do.
- **Parking:** 29 use the set fallback line after the road name. The rest describe the lot.
- **"Free"** where a town, land trust or state page lists no fee.
- **Winter:** all year unless a page says the place or its road closes. An unplowed lot is a heads-up on the card. Concord plows four city lots: Oak Hill, Winant, Swope and Broken Ground.
- **Months read, not stated:** White Farm's ski trails (December to March), Piper Mountain (May to October) and the two Lake Winnipesaukee islands (May to October).
- **One card per lot, or per walk that stands alone.** Crawford Notch, Franconia Notch and the Harris Center already had one card each; their short walks from other lots now have their own.
- **Markus Wildlife Sanctuary, Moultonborough,** shares an address with the Loon Center card. It has its own because its trails are open daily while the center closes Sunday to Wednesday in winter.
- **Franconia Notch Recreation Path:** the state says no pets, Trail Finder says leashed. The state's rule is on the card.
- **Piscassic Greenway, Newfields:** logging is planned this winter, and the card says so.
- **Deerfield's three small town places** rest on a 2011 inventory.
- **Abe Emerson Marsh, Candia:** the one card read fully only once; the second reader confirmed most of it.
- **Hanover Conservancy walks:** no 2027 page gives cost or ages, so the cards point to the event page. The February 20 tracking walk isn't on the Enfield Shaker Museum's own calendar yet; look again in early February.

## Weakest picks: drop these first if you want fewer

Church Pond Trail (river wade), Langenau Forest, Oak Hill Trails (Concord), Lindsay Flanders, Peg King Park, Mill Road Mill Ruins, Albert Schweitzer Trails (behind the hospital), Lyme Town Forest and Holt's Ledge (long for little kids), The Pinnacle in Lyme (no distance given), Appel Way (Keene), Bath Covered Bridge, the natural area trail in Effingham.

## Held: the quickest wins

- **Brook Walk, Castle in the Clouds Conservation Area:** seven waterfalls in a third of a mile, but the land trust lists a section as closed with no reason or date. Ask at 603-253-3301.
- **Cook Conservation Property, New London:** the brochure wouldn't open the second time. Read it and the card can go in.
- **Webb/Crowell Forest, Sutton:** needs a trailhead. Ausbon Sargent, 603-526-6555.
- **Haverhill Lime Kilns:** needs the distance to the kilns.
- **Canterbury's Riverland, Schoodac and Kimball Pond:** one email to the town's conservation commission could settle all three.
- **Nashua River Rail Trail:** every official lot is in Massachusetts.

## Lists not walked to the end, for a next round

Lakes Region Conservation Trust after its first ten names, the full Upper Saco Valley Land Trust list, Moose Mountains Regional Greenways, SRK Greenway maps, and the town pages of Freedom, Wakefield, Brookfield, Bartlett, Danbury, Hill, Salisbury, Laconia, Belmont, Tilton, Barnstead, Farmington, Campton, Thornton, Warren, Lisbon and New Ipswich. The planning commission's trail maps for Hollis and Litchfield open only as pictures.

## Small additions to cards already live

- **Odell Park, Franklin:** a half-mile hard-packed river walk with four accessible fitness stations, from the gazebo. Source in `held.md`.
- **Hay Forest, Newbury:** Sunset Hill from Chalk Pond Road is 0.9 mile with a 556-foot climb and a Lake Sunapee view. Source in `held.md`.

## Sites

- **Refused (robots rules), one page each:** nh-bow.civicplus.com, nh-gillmanton.civicplus.com, brentwoodnh.gov's trails page, and Manchester Water Works' trail map PDF.
- **Never link:** `mmrg.info` (now a casino page), `barringtonconcom.org` and `dacres.org` (both send visitors to unrelated sites). No live card on any of the four sites uses them.
- **Look at:** `gilmantonlandtrust.org` has unrelated text in a page footer. Two live cards link there, Joe Urner Trail and Cogswell Mountain.
