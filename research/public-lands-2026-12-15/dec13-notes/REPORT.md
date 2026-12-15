# Missing kinds of places and family discounts: findings (Dec 13, 2026)

## Why kinds of places were missed
1. **Where the lists came from.** The place lists were built from tourism boards, state and town parks, land trusts, library systems,
   museum lists and homeschool groups. Those sources rarely list private businesses, so indoor play centers, escape rooms, ropes courses,
   go-karts, laser tag and arcades were never searched for. The few on the Maine site (Urban Air, Orono Trampoline, Big 20 Bowling,
   Dolphin Mini Golf) came in by chance.
2. **The events scanner only finds places with calendar feeds.** Places get added when a feed names a host that isn't listed yet.
   These businesses almost never publish a feed, so the scanner can't surface them either.
3. **No checklist of kinds, and no category for them.** The type list has "Attraction" (rec) as a catch-all and "Playground" means outdoor
   playgrounds, so nobody walked "indoor play, trampoline, escape room..." per region. The "Free" in the name also pulled early research
   toward free places.
4. **North Jersey was built narrow.** It has 130 places in 6 kinds (trails, historic, games, museums, beaches, pools): no libraries,
   playgrounds, farms, rinks, ski hills, zoos, nature centers or indoor fun at all.

**Process fix:** `tools/place-types.md` is now the checklist. Every research pass walks every row for every region and records
"found / none within range / seasonal, research in spring" in the region's source map, and re-walks it each season with the events routine.
Franchise locators (Urban Air, Sky Zone, Flying Squirrel, Fun Park, Monster Mini Golf, LEGOLAND, Color Me Mine) are checked by brand.

Monkey C Monkey Do is in Wiscasset. It's an outdoor zip-line and treetop ropes park with a kids' course (May to October), not an indoor
play place, which is why no winter-focused or museum-focused pass caught it.

## Found this pass (all checked on each place's own site; doubts in `_note`)

| Region | New places | Kinds |
|---|---|---|
| Maine | 21 | ski/tubing 4, indoor play 3, amusement 3, bowling 2, trampoline 1, climbing 1, ropes 1, go-kart 1, arcade 1, escape 1, pottery 1, mini golf 1, pool 1 |
| Central Alberta | 26 | indoor play 5, trampoline 3, ski/tubing 3, climbing 2, ninja 2, bowling 2, pottery 2, amusement 2, arcade 1, go-kart 1, escape 1, ropes 1, glow golf 1 |
| North Jersey | 45 | indoor play 6, libraries 6, bowling 5, zoos 5, gardens 5, nature centers 3, trampoline 2, climbing 2, indoor mini golf 2, amusement 2, arcade 1, laser tag 1, escape 1, tubing 1, kids' museum 1, aquarium 1, planetarium 1 |

| Region | Discount programs | Tied to places already listed |
|---|---|---|
| Maine | 32 (library passes 10, free days 6, kids free 4, EBT 3, reading 2, other 7) | 32 places |
| Central Alberta | 33 (kids free 9, low-income 7, free days 3, military 3, discount days 3, reading 2, homeschool 2, other 4) | 46 places |
| North Jersey | 28 (library passes 11, other 4, reading 2, free days 2, kids free 2, military 2, EBT 2, season 2, discount day 1) | 22 places |

Highlights: Sea Dogs' **Slugger's Reading Challenge** (read 3 extra books, get a free Sea Dogs ticket and an Aquaboggan day pass; 2027
dates not posted); free Sea Dogs Hood Kids Club; Maine State Museum always free for homeschool families; NJ Families First Discovery Pass
(SNAP/WIC families, 100+ sites incl. Fosterfields, Montclair Art Museum); Kinnelon library lends Morris Museum, Newark Museum and MoMA passes;
Parks Canada free for 17 and under; Calgary Fair Entry; Oilers/Oil Kings classroom reading draw.

## Not finished (search and fetch limits ran out for all eight research runs at once)
This pass got roughly a third of the way. Gaps per region and kind are in each `*-report.md`. Biggest:
- **Maine:** candlepin bowling, roller rinks (Happy Wheels is listed; others not), climbing, mini golf, batting cages, horseback, most towns
  beyond Portland/Bangor; FunZ Lewiston, Aquaboggan, Powderhouse Hill. Facebook-only places (Rollerama Houlton, Bounce Zone Waterville,
  Escape Augusta) need a person in a browser.
- **Central Alberta:** Calgary and Edmonton arcades, escape rooms, roller rinks, go-karts, climbing (Edmonton), library attraction passes,
  most team reading programs, Kids Bowl Free.
- **North Jersey:** rinks, ski hills (Campgaw, Hidden Valley), farms and pick-your-own, playgrounds and splash pads, pottery, go-karts,
  ropes courses (TreEscape), horseback; Mountain Creek/American Dream deals.
- **Everywhere:** many prices aren't stated as readable text (bowling alleys, Liberty Science Center, Galaxyland); left blank, not guessed.

## How discounts should show (proposal)
- **On a place card:** one short line under the price with a small ticket mark, e.g. "Kids free with a summer reading log". Tap opens
  the details: who qualifies, how to get it, dates, and the official link. Up to two lines per card; more go in the detail view.
- **Data:** a new optional place field `dc`, an array of `[line, kind, url, until]` (until = "YYYY-MM-DD" or ""), so upkeep.js can drop
  expired deals. Program-wide deals (Museums for All, Museums on Us, Parks Canada, library passes) are written once and attached to each listed venue.
- **Dated free days** (fee-free days, Museums on Us first weekends, Family Day) also go in events.js as events, so they show on the day.
- **Filter:** one chip under Cost, "Has a family deal", plus the existing "Library pass available". An "EBT/SNAP discount" chip later if
  enough places carry it.
