# Markets and event venues: research hand-off (Dec 13, 2026)

Research only, on branch `research/markets-venues` (based on main 3830b8e). Nothing here is live.
Delete this folder before publishing to main.

## What's here

| Region | New places (markets + venues) | Events | Feeds | Places with no coordinates |
|---|---|---|---|---|
| Maine | 62 (43 markets, 19 venues incl. 14 fairgrounds) | 28 | 6 | 56 |
| Central Alberta | 26 (24 markets, 2 venues) | 13 | 1 | 24 |
| North Jersey | 21 (15 markets, 6 venues) | 29 | 1 | 20 |

Files: `REGION-places.json`, `REGION-events.json`, `REGION-feeds.json` (REGION = maine, reddeer, nnj).
`reports/` holds each research run's notes: coverage by town, unverified candidates, Facebook-only markets, recheck dates.
Facts come from each market's or venue's own site. Doubts sit in `_note` fields, which add-places.js drops; read them before adding.

## Do first (time-sensitive)
Holiday-market events run Dec 15-23 (Calgary Winter Market, Edmonton Christmas Market at Fort Edmonton Park, Gasoline Alley Merry Market Night,
York Gateway Holiday Market Dec 19, Montclair Flea Holiday Market Dec 19-20, Merry Makers Market note below). Apply these in the first session or drop them.

## Steps for the PC session (Opus for step 1, Sonnet ok after)
1. **Add a "market" place type** (new `ty:"market"`) on all three sites, the same way Games & sports was added: label "Markets", an icon,
   a chip in the type filter, treat it as a day-trip destination like "farm" (DEST lists), and `sched` entries (f "sched", h null) as by-schedule.
   Update the place-data header comment. If Ryan prefers, map markets to `ty:"farm"` instead; ask before building the new type if unsure.
2. **Geocode**: most places have `ll: null` and an `_addr`. Geocoding was blocked from the cloud. Look up each `_addr` (Nominatim) and fill
   `ll` to 4 decimals before running add-places.js (it drops `_addr`). Check each lands in the right town.
3. **Read every `_note`** and fix or drop as it says. Known ones:
   - Seven Maine markets are split into a summer place (trimmed to the outdoor season) and a separate "... Winter ..." place, because the winter
     market meets at a different address. Shorten the summer place's `hs` to the outdoor season and add one line to its tip naming the winter market.
   - Augusta winter hours: the winter file says Tue 3-5, the summer file says 3-5:30. Recheck the market's own page.
   - Gasoline Alley Santa visit Dec 19 was read from "Saturdays 12-2" with no dates on the page; confirm or drop.
   - bergenPAC street address came from memory, not a page; confirm. Morristown market lot address came from the state WIC list.
   - Peking Acrobats (Waterville Opera House, Mar 24): start time and price missing.
   - Camden Opera House MAROONED Mar 27 may duplicate the Strand Theatre Family Series date that day.
   - Merry Makers Market, Dec 20 12-5 at Cross Insurance Center, Bangor: seen only on the venue's events list, not added; add as an event if the venue page confirms.
   - Seasonal markets mostly use the 2026 pattern (2027 dates not posted). They are fine as places; recheck in March/April.
4. **Add**: `node tools/add-places.js places.js tools/research-markets-venues-2026-12-13/maine-places.json` (and reddeer/places.js, nnj/places.js),
   then `node tools/add-events.js events.js places.js .../maine-events.json` (same for the other two). A dry run in the cloud added all 109 places
   and 70 events with no errors. Then `node tools/build-drive.js` and the region builds.
5. **Feeds**: merge `REGION-feeds.json` into tools/event-feeds.json (drop the `_tested` key), then test each with `node tools/events-scan.js --probe HOST`
   and a scan. Two venues offer only RSS (Cross Insurance Arena, bergenPAC): adding an "rss" type to events-scan.js would catch their touring shows
   (bergenPAC times are UTC). Olds Regional Exhibition's feed is mostly cattle sales: keep its only/skip regex.
6. **Source maps**: add a Markets and a Venues section to tools/sources-maine.md, sources-reddeer.md and sources-nnj.md from the reports,
   including the Facebook-only markets as manual checks.
7. `node tools/check.js`. Publish only on Ryan's yes and only on All clear. Spot-check a market and a fairground on a phone.

## Not covered yet (search limits ran out)
- Maine: Facebook-only markets (Bangor winter, Bath, South Portland, Rockland, Ellsworth, Farmington and more), Topsham, Hallowell, Gardiner,
  Biddeford, York summer, Cape Elizabeth, Gorham, Caribou; 17 fairs whose 2027 dates are only in the state licensing list; small theatres
  (Gracie, The Grand, Lincoln Theater). Anah Shrine Circus 2027 dates not out (2026 ran late April at Cross Insurance Center).
- Central Alberta: BMO Centre/Stampede Park, Edmonton EXPO Centre, Camrose, Ponoka, Stettler, Wetaskiwin, Rocky Mountain House and Drumheller
  grounds; Westerner Days, Stampede and K-Days 2027 dates; Edmonton-area summer markets; touring circus sites.
- North Jersey: Ridgewood, Glen Rock, Nutley, Maplewood, Sparta, Newton, Boonton, Morris Plains, Riverdale, Hoboken, Jersey City, Wayne and
  Bernardsville winter markets; Hunterdon 4-H Fair, Morris County Fair, Wellmont, Meadowlands Expo; touring circuses (Garden Bros, Zerbini, UniverSoul).
A second research pass can start from the reports' candidate lists.
