# New Hampshire's thinnest counties: hand-off for a PC session

Research dates: December 24 and 25, 2026. Nothing here is live, and `main` was not touched. Built against `main` at `62f930f`.

The ask, in the owner's words: "fleshing out the weakest areas is a focus".

**260 places and 99 events are ready.** Every place but one was read a second time by another reader against its own pages; the sled dog derby's card and event were read once. 21 more places are written up and held.

## Counts, from `tools/coverage-audit.js` (branch `research/alberta-vermont-expansion-dec-21`)

| County | Places now | After | Not libraries now | After | Upcoming events now | After |
|---|---|---|---|---|---|---|
| Sullivan | 30 | 73 | 16 | 59 | 24 | 44 |
| Belknap | 42 | 77 | 32 | 67 | 46 | 63 |
| Strafford | 43 | 82 | 30 | 69 | 66 | 84 |
| Coos | 45 | 108 | 31 | 94 | 20 | 35 |
| Cheshire | 57 | 106 | 33 | 82 | 42 | 69 |

These come from a copy with stand-in pins, so a card near a county line may land one over. The whole site goes from 1 market to 33 (9 of them are fairs), 5 campgrounds to 10 and 11 arts places to 26. 28 of the 260 places are outside the five counties.

## Soonest dates, so what goes first

`places-1-first.json` (31 places) and `events-1-first.json` (47 events): rinks, winter markets, theaters, indoor places and winter rides that are running now, plus every event that starts by January 10. **Do these before anything else.** The first events are on December 26. Drop any that are past when you run this; `add-events.js` skips past-only dates.

- Dec 26: train display (Stratford library), story lady (Gilmanton library), snowshoe tour (Great Glen), Recycled Percussion (Rochester Opera House), Peter Panto (Winnipesaukee Playhouse, through Jan 3)
- Dec 27: Gunstock torchlight parade and fireworks, 5 pm; Dover public skate
- Jan 1: First Day Hikes at Monadnock and Pisgah
- Jan 2: Keene Community Singalong, free, Colonial Theatre

## What is here

| File | What |
|---|---|
| `places-1-first.json` | 31 places to add first |
| `places-sullivan.json`, `places-coos.json`, `places-strafford.json`, `places-belknap.json`, `places-cheshire.json` | 40, 57, 35, 33 and 45 places, strongest first |
| `places-rest-of-state.json` | 19 markets, fairs, arts places and campgrounds elsewhere |
| `events-1-first.json`, `events-2-later.json` | 47 and 52 events |
| `pins.md` | every address and where the pin goes |
| `evidence.json`, `evidence-by-hand.json` | exact words for `tools/recheck.js add`; the second file holds lines that changed on the second reading or were summarized, so open the page |
| `held.md`, `held-with-facts.json` | what was left out and why, and what to look at again, with dates |
| `calls.md`, `refusals.md` | every judgment call and refusal, area by area |

Fields that start with `_` are notes for you. `add-places.js` and `add-events.js` leave them out. `_tier` 1 is a strong family pick, 3 the weakest.

**Test result.** On a copy with stand-in pins, all 260 places and 99 events went in, and `node tools/check.js` ended with `All clear. Preview, then publish.` What was left were the usual notes: drive times to build and bullets to accept. `build-drive.js` was not run.

## Steps

1. Read `CLAUDE.md`. `git pull`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/nh-thin-counties-dec-24`, then `git checkout origin/research/nh-thin-counties-dec-24 -- tools/research-nh-thin-2026-12-24`.
3. Pins for `places-1-first.json`: `node tools/local-pins/lookup.js nh --find "<name>" --town <town> --address "<address>"`. Every `ll` is null and none was typed by hand. 22 records carry `"pa": 1` because only the road or area is known; add it to any other preserve or town park you can only place roughly. Leave out any place you can't put on the right road, and say so. No Google data.
4. `node tools/add-places.js nh/places.js <file with pins>`, then `node tools/build-drive.js`, `node tools/why-go.js --accept` with the names, `node tools/recheck.js add` with the evidence for those names, `node tools/listed-places-sql.js`, `node tools/check.js`.
5. `node tools/add-events.js nh/events.js nh/places.js tools/research-nh-thin-2026-12-24/events-1-first.json`. Publish only on All clear.
6. The live-card fixes below; Claremont First Night has to be right before December 31.
7. Then the county files one at a time, Sullivan and Coos first, publishing after each. Then `places-rest-of-state.json`, then `events-2-later.json`. It needs its hosts in first, so it goes last.
8. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

`recheck.js add` refuses words that aren't on the page. The words came through a page reader, so a refusal may only mean a curly quote.

## Fixes to cards already live

- **First Night, Claremont** (event, Dec 31): the city's parks page now says 6 pm, with a $1 button, at the community center and Arrowhead.
- **Ingalls Memorial Library, Rindge**, story time already listed: skip January 11 and 13, February 8 and 10, March 8 and 10, when Toddler Playgroup takes its place.
- **Stratford Public Library**: add its small railroad museum and working O-scale model railroad, open library hours. https://stratfordnh.gov/about/
- **Robin Hood Park and Wheelock Park, Keene**: both have public pools; 2026 days, hours and the $2 price are in `held.md`.
- **Bretton Woods Ski Area**: add the climbing wall in the base lodge, ages 5 and up, Friday to Sunday 12 to 4, with a waiver.
- **Miner Memorial Library, Lempster**: its site is now https://www.lempsterlibrary.org

## Weakest picks: drop these first if you want fewer

Rindge Historical Society Museum, Barrington Town Museum and Springfield Historical Museum (small, few hours); Claremont Opera House (mostly adult shows); Carroll's Hill Trail, Farnum Trails and Levey Park (plain walks); Sanborn Park and Wyatt Park (small Laconia playgrounds); Fuller Park and Central Square, Keene (in mainly as event hosts); Otter Brook Lake (its beach is closed for good); Muddy Paw Sled Dog Kennel (real and well known, but $500 and up a sled).

## Edge-case calls

- Fairs are place cards of kind "market" with the 2027 month. Prices are 2026's where 2027's aren't out, and the card says so.
- Pinkham Notch has three cards from one lot, Randolph five short walks, Swanzey five town trails and Rindge several, since parents look for each by name.
- "Free" is used where a town, state or land trust page lists no fee. Trail months are our reading where no season is given; `_note` says so.
- Restroom tags on staffed museums, indoor rinks and theaters come from the owner's common-sense rule, not a page. `_note` says which.
- UNH Observatory's 2027 nights come from its first-and-third-Saturday rule; no 2027 dates are printed yet.
- Homeschool Group at Philip Read library: on the live calendar for December 29 and January 5, though the page's own text gives a season that ended in June. The card says to call ahead.
- Surry Mountain Lake: an old notice says the beach is closed, the reservation page shows it open. Listed with a call-first line; confirm in May.
- Mount Orne Bridge: the town's old "closed" notice is still up, and local news says it reopened. Check before it goes in.
- Colebrook's Kiwanis rink and Gorham's rink rest on last winter's pages.
- Sled dog derby: "free" comes from the 2025 listing, and 2027 start times aren't out.

## Held, and the quickest wins

- **Cornish Flat and Historical Newport Quests** (letterbox walks): the clue sheets wouldn't load that day. If the PDFs open, both can go straight in.
- **Cornish Swimming Area**: one call to Town Hall on whether visitors may swim.
- **Tilton Island Park**: the footbridge was taken out for repair in August 2025. Add it when the town says it's back.
- **Berlin library**: January newsletter and spring programs are posted but both files gave server errors. https://www.berlinnh.gov/DocumentCenter/View/4187/2027-Jan-NL and https://www.berlinnh.gov/DocumentCenter/View/4188/BL-Spring-2027
- **Vacation camp at UNH's Hamel Recreation Center**: right in every detail, but needs a host card.

## Sites that refused

No new site refused the reader with an error page. Two bar robots: www.bcfairnh.org (Belknap County 4-H Fair) and keene.finnlyconnect.com (Keene ice schedule). Towns we still can't read, because they were already on the refused list: Sunapee, Rochester, Somersworth, Milton, Walpole and Marlow. That is why those towns stay thinner than their neighbors. Someone opening Sunapee's and Milton's beach pages in a browser would likely add two or three good swimming spots.

Never link `firstadventistchurch.org`: it now shows a gambling site. `townofcolebrook.org` is Colebrook, Connecticut.

## Look again

- **January 4 to 20**: Keene and Meredith recreation winter sheets, Gordon-Nash and Gilmanton libraries, Alton Bay carnival date, Newport Winter Carnival schedule (February 9 to 14 is set).
- **February 1**: derby start times, NH Farm Museum, March programs.
- **March 1**: the open sugarhouse list for Maple Weekend, March 20 and 21.
- **April to June**: 2027 market dates, fair prices, theater seasons, town pools and beaches.
