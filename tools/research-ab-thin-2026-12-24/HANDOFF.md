# Alberta's thin areas: hand-off for a PC session

Research dates: December 24 and 25, 2026. Nothing here is live, and `main` was not touched. This replaces the partial version pushed earlier on this branch.

The ask, in the owner's words: "fleshing out the weakest areas is a focus", then "progress to more site work, particularly where we'll get most gain for lowest effort."

274 places and 91 events, all inside the area the site already covers. Every place was read by one reader and checked against its page by a second one. 29 were dropped at that second look.

## Before and after

From `tools/coverage-audit.js reddeer --areas` (it lives on branch `research/alberta-vermont-expansion-dec-21`). Before is `main` at `62f930f`. After is a test copy with stand-in pins, so an area can shift by one or two once the real pins are in.

| Area | Places | Upcoming events |
|---|---|---|
| Calgary | 97 to 194 | 82 to 81 |
| Edmonton | 61 to 139 | 56 to 112 |
| Banff, Canmore and Kananaskis | 38 to 81 | 11 to 27 |
| Rocky Mountain House and Nordegg | 22 to 33 | 3 to 6 |
| Parkland, Drayton Valley and west | 31 to 52 | 22 to 30 |
| Olds, Didsbury and Sundre | 42 to 43 | 25 to 27 |
| Calgary's ring | 81 to 84 | 41 to 41 |
| Edmonton's ring | 133 to 153 | 156 to 160 |
| **All of the site** | **984 to 1,258** | |

No area is left under 25 places or under 5 upcoming events. Calgary got no real event work, so its event count only moved with the calendar. That is the best next job: whole calendars, not place by place.

## What is here

| File | What |
|---|---|
| `events.json` | 91 events, soonest first. 42 start by January 3 |
| `1-calgary.json` | 100 places |
| `2-edmonton.json` | 82 places |
| `3-rocky-nordegg.json` | 12 places |
| `4-banff-canmore-kananaskis.json` | 43 places |
| `5-west-and-olds.json` | 37 places |
| `pins.md` | every address and where the pin goes |
| `evidence.json` | exact words, in the form `tools/recheck.js add` takes |
| `live-card-fixes.md` | cards already live that are wrong or thin |
| `held.md` | what was left out, and why |
| `calls-and-refusals.md` | judgment calls, lists walked and sites that failed, area by area |

Fields that start with `_` are notes for you. `add-places.js` leaves them out.

## Test result

On a copy of `main` at `e59f690d`, with stand-in pins, all 274 places, all 91 events and the one-line fix in step 4, `node tools/check.js` ended with `All clear. Preview, then publish.` Still to do there: drive times (the routing server can't be reached from the cloud), the "Why go" bullets to accept, and the listed-places SQL. Real pins were not tested, so read the check again after step 5.

## Steps

1. Read `CLAUDE.md`. `git pull`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/ab-thin-areas-dec-24`, then `git checkout origin/research/ab-thin-areas-dec-24 -- tools/research-ab-thin-2026-12-24`.
3. **Closures first.** If the restroom and Alberta session hasn't already done them, fix these live cards and publish:
   - Johnston Canyon Lower Falls Trail: closed since October 13, 2026, no reopening date (Parks Canada).
   - Rocky Mountain House Museum: closed until March 1, 2027.
   - Many Springs Interpretive Trail: closed since October 14, 2026 until further notice. This was read once, so open the page again.
   - Victoria Park oval and IceWay, Edmonton: the pavilion is shut all winter after a fire. Skating is on, with temporary washrooms and warming shelters, and no rentals there.
   - The rest of `live-card-fixes.md` can wait until the end.
4. In `tools/search-tests.js`, line 196, the "a star jumped the list" test blames the star for an order that was already there without it. Change
   `r.p.min < res2[i].p.min - 10); })`
   to
   `r.p.min < res2[i].p.min - 10 && plain.indexOf(r.p.n) < plain.indexOf(m)); })`
   Without it, "library" fails once the new branches are in. First check that search really does put near libraries first when signed out. If it doesn't, fix the search and leave the test.
5. Pins, one file at a time, from `pins.md`: `node tools/local-pins/lookup.js reddeer --find "<name>" --town <town> --address "<address>"`.
   - A record marked `_pa` is a park, trail or pond where a plausible approximate pin is fine. Set `pa:1` so the card says so.
   - Drayton Valley's pump track isn't likely to be in the map files: it is in Lions West Valley Park, off 49 Avenue.
   - Leave out any place you can't put on the right road, and say so. No Google data.
   - Pins marked (C) also have a point in the city's open data, for checking only. If you use a Calgary point as the pin, the Alberta About page needs this line: "Contains information licensed under the Open Government Licence – City of Calgary." Edmonton's terms ask for no credit.
6. For each file: `node tools/add-places.js reddeer/places.js <file with pins>`. Order: 2 (most of the early events need it), 1, 4, 5, 3. Then `node tools/add-events.js` with the events whose place is now live. Drop any that have passed.
7. `node tools/build-drive.js`, `node tools/why-go.js --accept` with the names, `node tools/recheck.js add` with the evidence for those names, `node tools/listed-places-sql.js`, `node tools/check.js`. Publish only on All clear.
8. Then the rest of `live-card-fixes.md`.
9. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

`recheck.js add` refuses words that aren't on the page. The words here came through a page reader, so a refusal may only mean a curly quote or a changed page: open it and copy them again.

## What is dated soonest

- December 26: Metro Cinema family film, Edmonton.
- December 27 to 30: free skates at Drayton Valley's Omniplex, holiday swims at its Ricochet Aquatic Centre, a free skate at Glenn Hall Arena, and Edmonton library sessions at Jasper Place, Lois Hole, West Henday and Heritage Valley.
- December 31: New Year's Eve at the Rink in Canmore, and Edmonton's Meadows library.
- Until January 3: Sam Centre's four-for-one ticket.
- January 2 onward: weekly Edmonton library sessions at most branches.

If the PC starts after New Year's, nothing else is lost.

## Weakest picks

Drop these first if the list feels long. Reasons are in the records and in `calls-and-refusals.md`.

- Edmonton: Downtown Community Arena, Glengarry Park, O'Leary pool (its own page never loaded), West Henday Promenade and Idylwylde libraries.
- Calgary: Foothills and Churchill pools, the five plainest toboggan hills, the Ogden, Diamond Cove, West Hillhurst and Ted Harrison playgrounds, Loose Moose (no price could be read).
- Mountains and west: Abraham Lake Ice Walk ($95 a person), Eureka in Banff (no price), the Cynthia and Lodgepole rinks.

## Edge-case calls

- Washrooms: assumed for libraries, staffed museums, indoor pools, arenas, theatres and ski areas, as the owner's December 24 rule says. Indoor play centres and climbing gyms aren't named in that rule, so they have no washroom tag unless their own page says so.
- YMCA prices are the 2027 table, a week early.
- Nine places were renamed a little so they don't crowd searches for other things, for example "The Saskatoon Farm" and "Borden Park Natural Pool".
- Two similar events were dropped because the site already has them.
- Some festival years are inferred: Flying Canoë Volant's page doesn't state 2027.
- The Loyal Edmonton Regiment Museum is held. The rest are in `held.md`.

## Recheck in January

- Silver Skate Festival hours (February 5 to 15) and Winterfest times: late January.
- Family Literacy Day events: after January 15.
- Calgary pool slides and hot tubs, which come back as water restrictions ease.
- KidsFringe in Edmonton: add as an August event once dated.
- Village Square Leisure Centre (closed to about the end of 2027), Hardisty pool (late spring 2027) and Lewis Farms centre (2028) are held until they open.

## Sites that failed

- Refused: banff.ca (browser check), so the Town of Banff's rinks and skatepark are held. artsplacecanmore.com turns readers away.
- Didn't load or couldn't be read: rockyrodeo.com, trileisure.com, kjbowl.ca, try.brazeau.ab.ca and one Alberta Parks list page. edmonton.ca gave errors in one browser but read fine another way.
- canmore.ca opened fine from the cloud but refuses the owner's PC (see `tools/refused-hosts.json`), so keep its facts as they are here and don't try to reach it another way.
- Nothing was read through copies or mirrors.
