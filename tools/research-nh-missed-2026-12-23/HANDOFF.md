# New Hampshire's missed places: hand-off for a PC session

Research dates: December 23 and 24, 2026. Nothing here is live, and `main` was not touched.

The ask, in the owner's words: "if we missed StoryLand...like, let's figure out why", "more sweeps in NH for sure", and indoor water parks "w/ details, deals, etc."

## Why Story Land was missed

Nobody walked the list of attraction kinds for New Hampshire.

- New Hampshire was built from parks, trails, museums, winter lists and libraries, then farms and indoor sports. The agenda's December 20 "still to cover" list names events, food, towns, facts, passes and thin counties, and never attractions.
- The round that finds theme parks, water parks and mini golf ran for Maine on December 14, and for North Jersey (`1808cb1f7`) and Alberta (`7a19f6dee`) on December 21. It never ran for New Hampshire.
- The checklist that asks for it, `tools/place-types.md`, was only ever on the branch `research/place-types-discounts`. It never reached `main`, so later sessions couldn't see it.
- Later passes looked at places already listed, or counted places by county, so an empty kind raised no flag. New Hampshire had one amusement park (Santa's Village), no other water park and no mini golf course of its own.
- "Story Land", Canobie, Whale's Tale, Water Country, Living Shores and Kahuna appear nowhere in `nh/` or `tools/` on any branch. So it wasn't dropped by a rule in the repo.
- One gap in this: the raw New Hampshire research is only on the PC. **Search it for "Story Land" and "Storyland"** (the git-ignored `research/` folder). If it's there, it was found and never applied, and the gaps log should say so.

## What is here

| File | What |
|---|---|
| `1-big-attractions.json` | 56 places: theme and water parks, 5 indoor water parks, 14 ski mountains, trains, boats, whale watches, mini golf, trampoline parks. Put these up first |
| `2-more-places.json` | 93 more, town by town |
| `3-maine.json` | 7 misses on the Maine site, 3 of them whale watches |
| `pins.md` | every address and where the pin goes |
| `evidence.json` | exact words, in the form `tools/recheck.js add` takes |
| `evidence-by-hand.json` | facts from tables, or read as a paraphrase: open the page to check |
| `held.md`, `held-with-facts.json` | places left out, and why |
| `live-card-fixes.md` | small fixes to live cards |
| `calls-and-refusals.md` | judgment calls and sites that refused, area by area |
| `region-check.js`, `region-check.json` | the automatic check (see below) |

Fields that start with `_` are notes for you. `add-places.js` leaves them out.

**Test result.** On copies of `main` at `a10b4b1ce`, with stand-in pins and the one-line fix in step 3, `node tools/check.js` ended with `All clear. Preview, then publish.` twice: with files 1 and 3, and with all three. What was left were the usual notes: drive times to rebuild and bullets to accept. `build-drive.js` was not run. 28 of the biggest places were read a second time by another reader and corrected; the rest were read once.

## Steps

1. Read `CLAUDE.md`. `git pull`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/nh-missed-places-dec-23`, then `git checkout origin/research/nh-missed-places-dec-23 -- tools/research-nh-missed-2026-12-23`.
3. In `tools/build-places.js`, line 21, add `MA: "Massachusetts", VT: "Vermont"` to `STATE`. Without it the page for Great Wolf Lodge says "Fitchburg, New Hampshire".
4. Pins for file 1 (`pins.md`). `node tools/local-pins/lookup.js nh --find "<name>" --town <town> --address "<address>"`.
   - Seven places are in Massachusetts or Vermont, which the New Hampshire map files don't cover: Great Wolf Lodge, Water Park of New England, Jay Peak, Upper Valley Aquatic Center, Montshire, VINS and Billings Farm (that one is in file 2). Get those from OpenStreetMap or the official page. If you can only place the road, use `"pa": 1`.
   - Leave out any place you can't put on the right road, and say so. No Google data.
5. `node tools/add-places.js nh/places.js <file 1 with pins>`, then `node tools/build-drive.js`, `node tools/why-go.js --accept` with the names, `node tools/recheck.js add` with the evidence for those names, `node tools/listed-places-sql.js`, `node tools/check.js`. Publish only on All clear.
6. The same for `3-maine.json` into `places.js`, before Monday the 28th if there's time.
7. Then file 2, then `live-card-fixes.md`.
8. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

`recheck.js add` refuses words that aren't on the page. The words here came through a page reader, so a refusal may only mean a curly quote: open the page and copy them again.

## Indoor water parks

All five sell day tickets with no hotel stay. None was found open to the public in Maine.

| Park | Price | Hours | Deals from its own pages |
|---|---|---|---|
| Kahuna Laguna, North Conway, NH | $37 on Wed Dec 23, $50 on Sat Dec 26, same for all ages; 2 and under free | daily 11:30am-7:30pm, some closures | code BOGO, buy one get one on Thursdays until February; Family Pizza Night $97.45 for 4 passes, pizza and soda (no date open when checked); memberships from $29.99 a month |
| Great Wolf Lodge, Fitchburg, MA (the chain) | from $40, half-day from 4pm; 2 and under free; parking $20 plus tax | by date | up to 15% off for first responders, code WPHEROES, visits to July 12, 2027; bundle code WPBUNDLE to December 31 |
| Water Park of New England, Danvers, MA | $35-$50; under 2 free | school year Fri 4-9pm, Sat-Sun 11am-7pm; daily Dec 26-Jan 3 | none seen |
| Jay Peak Pump House, Jay, VT | ahead: ages 4-14 $32-$38, 15 and up $45-$53, plus 6% tax; 3 and under free | changes weekly | $5 off each ticket bought ahead |
| Upper Valley Aquatic Center, White River Junction, VT | ages 3-18 $13, adults $18 | weekdays 5am-7:15pm, shorter weekends | half off for active military |

Not read: Great Wolf's price by date (its page asks visitors to accept terms, so nothing was pressed), and which Danvers ticket costs what (the shop's pages bar automated reading).

## Places over the border

New Hampshire had none. North Jersey lists 79 places in New York and Pennsylvania with `st`, Great Wolf Lodge Poconos among them. This follows that: a place just over the line goes on the New Hampshire site with `st` when it is a big draw New Hampshire has little of its own of. Seven are here: four water parks, Montshire, VINS and Billings Farm. The Maine site stays in Maine, so the water parks aren't added there.

## Offers that end

`dl` lines can't expire, so dated offers sit in `ct`, `tip` or `hs` with an `xt` date and drop off by themselves. Two sales show no end date (Story Land $34.99, Water Country $29.99); they are set to vanish after January 4. If a sale is still on then, extend it.

## Look again

- **January**: Story Land and Water Country sales; Sky Zone Manchester's regular Monday to Friday hours; Crotched Mountain's reopening; Tenney's daily hours; Ice Castles' opening date.
- **February**: Ben's Sugar Shack tours and Maple Weekend.
- **May and June**: 2027 prices and dates for Canobie, Whale's Tale, Cranmore's summer park, the Lakes boats, both railways, pools, the Lumberjack Show, and summer rides at Attitash and Wildcat.
- **July**: Great Wolf's first responder code ends July 12.
- **September**: the Ski NH passport for 4th and 5th graders ($59) opened September 23 in 2026 and sold out.

## Calls made

- One card for each mountain, winter and summer together. Tubing cards that were already live stay.
- The Hobo Railroad was renamed Granite State Railway in 2024 (its own history page). The card carries both names. The old site's $19 and $14 fares are undated, so they are left off.
- Ages, heights and prices from 2025 or 2026 say their year where no 2027 page exists.
- Months are our reading where a page gives no dates: Water Country, Isles of Shoals, Gundalow, both railways, town beaches and parks. Each `_note` says so.
- Chuck E. Cheese and two escape rooms are in, as the Maine site has escape rooms and chains like Urban Air. Dave & Buster's, Chunky's and a pub's bowling lanes are held.
- `mwvchildrensmuseum.org`, `songoriverqueen.net` and `legendsgolfnh.com` now lead to unrelated sites, two of them gambling. Never link them.

## Sites that refused the cloud reader

Nothing was opened another way. visit.canobie.com (bot check, so no Canobie dollar price), waitingroom.snow.com (tickets for Mount Sunapee and Crotched), store.brettonwoods.com, portsmouthharborlighthouse.org, hamptonbeachcasinonh.com, the Danvers ticket shop, churchillrink.org (a second page there was tried by mistake after the first refusal; both refused), northwoodnh.org, beyondescapenh.com, funcitygoffstown.com, ledalanes.com, kinglanes.com, parkplacelanes.com, uberblast.com, foreugolf.com, stuartandjohnssugarhouse.com, meadowledgefarm.com, powderhousehill.com, maineindoorkarting.com. Some of these may open for a person or for the PC's own reader.

## The check that would have caught this

`node tools/research-nh-missed-2026-12-23/region-check.js` fails a region that has no place for a kind of outing, or that lacks a name on a short list of places any parent would name, unless there is a written reason. Results:

- New Hampshire before this: no amusement park, indoor water park, aquarium, whale watch, drive-in or escape room by its wording, and 17 big names missing, Story Land first.
- New Hampshire and Maine after: nothing missing.
- North Jersey and Alberta have a few empty kinds and no list of big names yet. Write reasons or research them.

To adopt it, move both files to `tools/`, fix the `ROOT` line, bring `tools/place-types.md` over from `research/place-types-discounts`, and have `check.js` run it with `--fail` for every launched region. A new region then can't launch without its list of big names.

Row for the gaps log: Dec 23 | Story Land and most big attractions missing in New Hampshire | the kinds round ran for the other three regions and never for New Hampshire, and its checklist sat on a side branch | `region-check.js` in `check.js`, checklist on `main`.
