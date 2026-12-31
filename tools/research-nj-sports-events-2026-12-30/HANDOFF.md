# North Jersey kids' programs and winter events: hand-off for a PC session

Research dates: December 30 and 31, 2026. Nothing here is live, and `main` was not touched. Built and tested against `main` at `daeca8815` (the evening of December 30, when the thin-counties batch was already in).

The ask, in the owner's words: "let's get a lot of cloud research going. Flesh out areas that are thin etc". Then: "let's finish existing research and then throttle back and focus on getting the site up to date".

**176 new kids' programs, 292 new events, later dates for 12 live events, and updates to 14 live cards.** Every card and event was read a second time against its own page, with these exceptions: Team Wilderness (its programs page would not open twice), and the ones named in "Look by eye" below.

## Counts

Counted with `tools/coverage-audit.js` on tonight's `main`, then on a copy with this batch in, stand-in pins. The audit files each card under the nearest town it knows, so with real pins a few near a county line will move.

| County | Programs now | After | Upcoming events now | After |
|---|---|---|---|---|
| Monmouth | 5 | 20 | 46 | 53 |
| Warren | 9 | 20 | 48 | 50 |
| Hunterdon | 10 | 29 | 78 | 78 |
| Hudson | 13 | 27 | 87 | 87 |
| Sussex | 16 | 42 | 42 | 42 |
| Middlesex | 17 | 36 | 76 | 107 |
| Somerset | 17 | 41 | 38 | 208 |
| Union | 22 | 42 | 71 | 124 |
| Essex | 27 | 50 | 121 | 121 |
| Passaic | 33 | 45 | 42 | 57 |

Bergen (74) and Morris (79) were left alone. New cards by kind: 97 sports, 36 music, theater, dance and art, 30 clubs, 11 swim, 2 STEM.

## Files

| File | What |
|---|---|
| `events-1-no-pin-needed.json` | 266 events at places already live. **First: no pins, and about 80 have a date by January 10** |
| `live-event-dates.json`, `apply-dates.js` | later dates for 12 series already live |
| `live-card-changes.json`, `apply-cards.js` | 45 field changes on 14 live cards, each with its old value |
| `places-1-dated-first.json` | 37 programs with a sign-up or start date by February 5 |
| `places-2-…` to `places-5-…` | 35, 39, 31 and 34 programs by county group, thinnest counties first, strongest first in each |
| `host-places.json` | 3 public hosts for the events below: Clifton Public Library, the theater at Raritan Valley Community College, Franklin Township library's Franklin Park branch |
| `events-2-after-host-places.json` | 26 events at those three |
| `sign-up-dates.md` | every sign-up and start date found, soonest first |
| `pins.md` | every address and what to pin. 55 carry `"pa": 1` because the page names only a field, school or town |
| `evidence.json`, `evidence-by-hand.json` | words for `tools/recheck.js add`. They came through a page reader that sometimes condenses, so a refusal may only mean wording. The second file holds changed lines: open the page |
| `held.md`, `held-with-facts.json`, `events-held.json` | what was left out and why, lists walked, what each needs |
| `calls.md`, `refusals.md` | judgment calls, calendars read and how far they go, sites that refused |

Fields that start with `_` are notes. The add scripts leave them out.

## Steps

1. Read `CLAUDE.md`. `git pull`, `git status`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/nj-sports-events-dec-30`, then `git checkout origin/research/nj-sports-events-dec-30 -- tools/research-nj-sports-events-2026-12-30`.
3. **No pins needed, so do these the same day:**
   - `node tools/add-events.js nnj/events.js nnj/places.js tools/research-nj-sports-events-2026-12-30/events-1-no-pin-needed.json`
   - `node tools/research-nj-sports-events-2026-12-30/apply-dates.js` (expect 12 extended, 0 skipped)
   - `node tools/research-nj-sports-events-2026-12-30/apply-cards.js` (expect 45 changed, 0 skipped; it prints and leaves alone anything changed since)
   - `node tools/check.js`, preview, publish on All clear.
4. Pins for `places-1-dated-first.json` and `host-places.json`: `node tools/local-pins/lookup.js nj --find "<name>" --town <town> --address "<_address>"`. Every `ll` is null and none was typed by hand. Leave out any you can't put in the right town, and say so. No Google data.
5. `node tools/add-places.js nnj/places.js <file with pins>`, then `events-2-after-host-places.json` with `add-events.js`. Then `build-drive.js`, `build-near.js`, `restroom-rule.js --write`, `why-go.js --accept` with the names, `recheck.js add` with the evidence for those names, `listed-places-sql.js`, `check.js`. Publish only on All clear.
6. The other four places files the same way, in number order.
7. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

This batch doesn't depend on the trails batch (`research/nj-trails-preserves-dec-25`). It has nearer dates, so it can go first.

## Test result

On a copy of `main`, once with the trails batch and once without, everything went in and `node tools/check.js` ended `All clear. Preview, then publish.`, with one test limit changed. The search "hockey" expects the Prudential Center in the top 4. With four new youth hockey clubs it comes 15th, behind rinks and clubs. In `tools/search-cases.js`, change that North Jersey limit from 4 to 16. Real pins may move it, so look at the results before accepting.

Not done: `build-drive.js`, `recheck.js add` (this session's shell can't reach the web), and looking at pages in a browser.

## Soonest dates

- **January 1 to 5:** First Day Hike at White Lake, and story times starting again at the Somerset County, Bernards, Franklin Township and Union County libraries.
- **January 4:** sign-up closes for Skyline Arts winter classes and musicals (Jersey City). One class picture says "closed", so some may be full.
- **January 9:** early price ends at the School of Nimbus Dance (Jersey City).
- **January 6, 8 and 11:** Deer Path YMCA spring sign-up opens (Flemington), by membership.
- **January 15:** Piscataway soccer opens, Sparta lacrosse closes, West Milford baseball's $30 off ends, Lebanon Township Theater camps open.
- **January 31:** Clifton Stallions, Hawthorne baseball and Summit lacrosse close.

Three early prices end December 31 (Edison Boys Baseball, Edison United Soccer, North Newark Little League). Their cards already lapse that wording by themselves.

## Edge-case calls

- **Monmouth:** the town list has seven towns, but live cards already sit in Middletown, Holmdel, Atlantic Highlands and Highlands, so those counted. Nothing in Red Bank, Freehold or south. The county 4-H and county park classes are carded for what they run in the covered towns.
- **Easton Phillipsburg YMCA** is in Pennsylvania. Easton is already on live cards.
- **Chains and thin businesses left out:** Goldfish Swim, i9, The Little Gym, British Swim School, One River School, The Artsy Palette. Njswim (Sparta) and Golden Rule Karate (Warren County) are in because their sites post ages, times and prices.
- **Residents only** is on the card where the page says so (Stillwater Fredon Wrestling, Warren Youth Basketball).
- **Two cards share one web address** with the live Stillwater Recreation card (Kittatinny Little League, Stillwater Fredon Wrestling), because the township page is all they have.
- **Three names changed** so that "kids" in a name doesn't crowd the search for "kids": Clifton Arts Center, Montclair Film, Monmouth County Park System, now "youth classes".
- **Prices from 2026** say 2026 on the card when 2027's aren't up.
- **White Lake hikes:** the county page posts no price, and the entries say so.

## Live cards that were wrong

- **Bayshore Sports and Recreation** (Union Beach) told people to check the website. It now has spring 2027 dates and prices, and the club's own address.
- **Ringwood Recreation:** ice hockey was missing.
- **Peters Valley, Mountain Creek, Skylands Ice World, Codey Arena, Paper Mill, Hunterdon Art Museum:** kids' classes and 2027 dates were missing.
- Not fixed, needs a look: **Bayshore Lancers** pins Holmdel, while an undated copy of its site shows Keyport High School's field. **Monmouth Museum** Storytime & Crafts also runs Wednesday January 6 at 11, which the live entry leaves out.

## Look by eye

- **GlassRoots** (Newark): two readings of the teen program disagreed on grades (7 to 12, or high school) and the deadline (January 12, or December 15). The card gives neither.
- **St. Columcille Pipe Band** (Kearny): its site moved, and lessons are now free on Mondays. Check the new address.
- **Girl Scouts Heart of New Jersey:** a January 7 open house in Newark was seen once and not again, so it is off the card.
- **ShowKids (SKIT):** "Descendants, May 1-9, 2027" was seen once and not again, so it is off the card.
- **South Amboy YMCA:** confirm that swim lessons happen in that building.
- **Thin but kept:** Hoboken United Juniors, High Point Youth Softball, Hopatcong Youth Wrestling, Metuchen Grapplers, Flemington-Raritan Baseball (newest date March 2025).

## Never link

- highpointhawksfootball.com has lapsed and is an unrelated streaming site now.
- leagues.bluesombrero.com/waynecentralll is Wayne, West Virginia.

## Not reached

- **Warren** is still the thinnest: Blairstown, Great Meadows, Washington, Lopatcong, Pohatcong and Greenwich clubs, and Hackettstown football, lacrosse and wrestling. Most have no site of their own.
- **Best quick wins on the PC:** Giant Gymnastics in Hackettstown and Sparta (class times load by script), Bayonne Little League, Lincroft Little League, Mile Square Theatre, New City Kids, Head Over Heels Gymnastics (Middletown), North Edison Baseball, NJPAC's youth classes.
- **Hudson** outside Jersey City and Hoboken: only town recreation turned up.
- **Passaic:** most Wayne clubs, Little Falls, Totowa, Paterson and Passaic city leagues.
- **Essex and Union:** Plainfield, Irvington, Hillside, Roselle, Nutley, Belleville, Verona; Elizabeth has no Little League card.
- **Events:** Sussex and Hudson gained none, and Essex and Hunterdon none. Unread: Paterson, Totowa, Wanaque, Woodland Park and Phillipsburg libraries, Keyport library, Sussex County YMCA and college, Lambert Castle.
- Scouts, chess, robotics and homeschool groups were barely touched.

## Look again

- **January 14:** Kenilworth, Mountainside and Union libraries show two weeks at a time. Franklin Township library's February calendar.
- **Late January:** Monmouth County Library's February fliers. Rutgers Geology Museum open house (usually the last Saturday of January, no 2027 date up).
- **February 5:** Monmouth County parks spring guide; sign-up February 10, camps February 28.
- **February:** maple days at Tranquility Farms, Trailside's Presidents' week, Howell Farm (nine dated programs held for hours, in `held.md`).

## Feeds worth adding to the weekly scan

Westfield Memorial Library children's (`https://events.wmlnj.org/ical_subscribe.php?src=p&cid=15909&cat=57001`, reaches August) and Clifton Public Library (`https://cliftonpl.libcal.com/ical_subscribe.php?src=p&cid=21195`, once its card is in). The Somerset County Library System (`sclsnj.libnet.info/events`), Franklin Township (`franklintwp.libnet.info/events`) and Edison (`edisonpubliclibrary.libnet.info/events`) calendars only load in a real browser. One reader type for that software would cover all three, and Somerset went from 38 events to 208 on it.

Row for the gaps log: Dec 30 | Monmouth, Warren and Hunterdon had 5 to 10 kids' programs, Somerset 38 events | Volunteer leagues sat inside one town card, and three big library calendars load only by script | Work from each town's own list of leagues, and read script calendars in a browser
