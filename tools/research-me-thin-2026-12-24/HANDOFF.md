# Maine's thinnest counties: hand-off for a PC session

Research date: December 24, 2026. Nothing here is live, and `main` was not touched. **Batch 1 is ready.** More batches may follow in this folder; each stands on its own.

The ask, in the owner's words: "fleshing out the weakest areas is a focus".

| County | Places before | After batch 1 | Events before | After batch 1 |
|---|---|---|---|---|
| Piscataquis | 50 | 73 | 14 | 14 |
| Androscoggin | 57 | 83 | 59 | 60 |
| Franklin | 67 | 102 | 26 | 26 |
| Sagadahoc | 77 | 88 | 16 | 39 |
| Washington | 135 | 137 | 13 | 16 |
| Lincoln | 122 | 122 | 18 | 32 |

Counted with `tools/coverage-audit.js` (on branch `research/alberta-vermont-expansion-dec-21`) before and after adding the batch to a copy of `main` at `62f930f`.

## What is here

| File | What |
|---|---|
| `batch1/places.json` | 98 places, each read twice against its own page |
| `batch1/events.json` | 41 events, each read twice. 40 are at places already live; Saturday Pool Hours needs the new Machias pool card first |
| `batch1/pins.md` | every address and where the pin goes |
| `batch1/evidence.json` | page words behind hours, cost, parking and restrooms, for `tools/recheck.js add` |
| `batch1/held-with-facts.json` | 8 left out after the second reading, with the reason |
| `batch1/search-cases.patch` | nine search tests to look at (see step 6) |
| `held.md` | everything else looked at and left off, by area, and what would settle it |
| `live-card-fixes.md` | small fixes to live cards. Kineowatha Park (Wilton) and Main Street Park (Madison) are missing their winter ice rinks: do those two first |
| `calls-and-refusals.md` | judgment calls and sites that refused |

Fields that start with `_` are notes for you. The add scripts leave them out. `_second` says what the second reader decided, `_unread` what nobody could check.

**Test result.** On a copy of `main`, with stand-in pins at each town's center: `added 98`, `added 41`, then `node tools/check.js` failed 9 of 904 search tests. With the patch in step 6 it ended with `All clear. Preview, then publish.` `build-drive.js` was not run (no internet in the cloud shell).

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/me-thin-counties-dec-24`, then `git checkout origin/research/me-thin-counties-dec-24 -- tools/research-me-thin-2026-12-24`.
3. Pins (`batch1/pins.md`): `node tools/local-pins/lookup.js me --find "<name>" --town <town> --address "<address>"`. Approximate is fine for preserves and town parks, with `"pa": 1`. If a place can't be put on the right road, leave it out and say so. No Google data. Take extra care with Quill Hill (the trust's point may mark the turn, not the top) and Baxter's Ledge Falls (township is a guess).
4. `node tools/add-places.js places.js tools/research-me-thin-2026-12-24/batch1/places.json`, then `node tools/add-events.js events.js places.js tools/research-me-thin-2026-12-24/batch1/events.json`.
5. `node tools/build-drive.js`, `node tools/why-go.js --accept` with the new names, `node tools/recheck.js add` with the evidence. `recheck.js` refuses words that aren't on the page: here that may only mean a curly quote or a paraphrase, so open the page and copy them again.
6. `node tools/check.js`. From Wiscasset, three searches now find a nearer place first: "museum" (Southard House, Richmond), "lighthouse" (Doubling Point, Arrowsic) and "free museum" (Phippsburg). Maine Maritime drops from 2nd to 3rd and Pemaquid Point from 2nd to 6th. Check again with the real pins. If they still fail, either lift the well-known places in the ranking or accept it with `git apply tools/research-me-thin-2026-12-24/batch1/search-cases.patch`. Lifting them is the better result for families, since Southard House opens once a month.
7. `node tools/listed-places-sql.js`, so trips work at the new places. Publish only on All clear.
8. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

## Put these in first

- **Rinks and skating:** Haley Pond in Rangeley (free loaner skates), Poland, Wales, MTM Center in Lisbon Falls, Beaver Park, Greenville, Blanchard Park, and the Piscataquis County Ice Arena. No outdoor rink shows proof of ice this winter, so each card says to call.
- **Winter trails:** A Fierce Chase (Monson), Big Moose Nordic, Mount Blue's ski and snowshoe trails, Stratton Brook Hut (daily from December 26), Topsham's transfer station trails, and the Cathance ecology center, which lends snowshoes on Sundays.
- **Indoors:** Just-In-Time Recreation, the UMF pool, Western Maine Play Museum, the Anti-Gravity Complex, the SugarBowl, Lisbon Library.
- **Events by date:** Winter Sleep story trail at Oak Point Farm (up now), Topsham library movies December 29 and 30, story times from December 30, Bath's indoor Half Pints skate from January 2.

## Calls made, worth a look

- **Baxter State Park** gets six cards of its own, each a spot a family would aim for, with its own gate and trailhead. The live park card stays.
- **Mount Blue's winter trails** are a separate card, because the live one is a beach card that never mentions snow. Its fee and hours are copied from the live card, since the state's site refuses readers.
- **Three Sabattus sugarhouses** are in for Maine Maple Weekend, with 2026 hours marked as 2026. The 2027 weekend is March 27 and 28; look for their hours in February.
- **MAINEiacs hockey** is in with $7 adult tickets and no game dates, which are only on the league's schedule.
- **Family Time Dine & Play, Auburn, is held:** its own page still says closed through early December 2026. Call 207-784-2400.
- **Smitty's Cinema, Topsham, is left out:** bar, axe throwing and R-rated live shows, no kids' program.
- **Restrooms** follow the owner's rule of December 24: assumed at libraries, staffed museums, indoor pools, ice arenas, bowling, theaters and ski areas; anywhere else only where a page says so.

**Weakest in the batch:** Scott B. Paul Memorial Park (Strong), Clifford Woods (Farmington), Turner Historical Museum, Summer Street Park Trails (Lisbon Falls), Monson Arts Gallery, Six Mile Lake (Marshfield).

## Needs a person's browser or a phone call

- maine.gov refuses automated readers. Three good places wait on it: Low's Covered Bridge (Guilford), Milo's kids-only fishing pond, and Winter Family Fun Day at Cobscook Bay State Park (probably January 23).
- Piscataquis County Ice Arena's public skate calendar, and Fairway Fields ski trails in Chesterville (fairwayfields.com, services page), bar automated readers.
- Ice at the town rinks: the phone number is on each card.
