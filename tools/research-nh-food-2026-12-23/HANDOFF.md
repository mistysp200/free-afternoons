# New Hampshire food picks: hand-off for a PC session

Researched December 23 and 24, 2026. Nothing here is live and `main` was not touched. Counts are against `main` at `800c06a` (876 places, 100 food picks).

| No food pick near | Before | With these 78 |
|---|---|---|
| Within 6 miles, any month | 76 | 13 |
| Within 8 miles, any month | 30 | 2 |
| Within 6 miles, January | 107 | 16 |
| Within 8 miles, January | 54 | 3 |

The January row matters: Loon Mountain, Clark's Bears and Ice Castles had only summer picks, so their cards showed no food in ski season. Counts use rough positions, so they can move by one or two with real pins.

## Files
- `picks.json`: 78 picks, most useful first. `ll` is filled for 14 that sit inside a place already listed. Everything after `addr` is research and never reaches the site.
- `lookup-nh.json`: the 52 New Hampshire picks that need a pin, in the form `lookup.js` takes.
- `held.json`: 93 leads that are not ready, each with the reason and what would settle it (`phone`, `browser`, `spring` or `left off`).
- `cover.js`: checks the pins and recounts coverage.

## Steps
1. Read `CLAUDE.md`. `git pull`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/nh-food-picks-dec-23`, then `git checkout origin/research/nh-food-picks-dec-23 -- tools/research-nh-food-2026-12-23`.
3. Pins: `node tools/local-pins/lookup.js nh --file tools/research-nh-food-2026-12-23/lookup-nh.json`. Review the list it writes. Copy good pins (high, and medium after a look) into `ll`, and save the result as `research/nh-food-pinned.json`. `lookup-nh.json` drops "(Bird Dog Cafe)" from Rumney Village Store; otherwise match on name and town.
4. Twelve picks are over the state line, so the New Hampshire map files don't hold them (listed under "Over the line"). Find each in OpenStreetMap or on its official page, one at a time. The Maine files cover the Parsonsfield one.
5. No Google pins. Never copy `near` into `ll`. A pick with no sound pin stays without `ll`; `food-append.js` skips it. Say which.
6. `node tools/research-nh-food-2026-12-23/cover.js research/nh-food-pinned.json`. Fix every LOOK and NO PIN line, or leave the pick out.
7. `node tools/food-append.js nh/eats.js research/nh-food-pinned.json`. It writes only n, t, ll, k, w, m and web, and skips a pick already there.
8. `node tools/check.js`. Publish only on "All clear", then `node tools/verify-live.js`.

A dry run on a copy, with stand-in pins, added all 78 and ended "All clear. Preview, then publish." No trip-list SQL is needed: these are food picks, not places.

## Over the line
Vermont: King Arthur Baking Café (Norwich), Windsor Station (Windsor), Brattleboro Food Co-op, Brownsville Butcher & Pantry (West Windsor), Ranch Camp and Mon Vert Cafe (Woodstock), Howie's Diner (Jay), DeBanville's (Bloomfield). Massachusetts: Putnam Pantry and Daniella's (Danvers), The 1761 Old Mill (Westminster). Maine: The Carriage House (Parsonsfield).

## Pins that need care
- **Washington General Store**: its page prints no street address. Look it up by name in Washington, NH (there is another in Washington, Maine). It is the only food near three places. No match, no pick.
- **Ranch Camp**: the chamber and the newspaper put it at the east end of Woodstock on Route 4; one address file puts the same number in West Woodstock.
- **Red Parka** (Glen) prints no street number. **Muddy Moose**: two address points 0.3 mile apart. **Governor Adams Lodge** and **Sunapee Café**: use the lodge, not the resort's middle.

## Look before publishing
- 30 picks are `conf: medium`: open by all signs, but thin on dates or details. `now` and `note` say what was seen.
- **Newbury Deli**: "Friday closed" was read in Christmas week. No hours go on the site, so nothing to fix, but don't repeat it.
- **Ore Mill** (Warren): undated for-sale listings turned up; its own site says nothing. **Windsor Station**: listed for sale in 2022, still taking orders.
- **Miggy's** and **Lakeside Thai**: full hours not found.

## Calls made
- Pubs and taverns are in only where their own page has a kids' menu or welcomes children: Woodstock Inn Brewery, Waterhorse, Red Parka, Muddy Moose, Ore Mill, Daniel's (its site says "Good For Kids"). The Rustic Table has a full bar and calls itself family friendly.
- The Carriage House is a golf club tavern whose 2026 menu has no kids' section (2025's did). It stays as the only food found near Effingham.
- Ray's Corner and Danbury Country Store sell gas, but have real kitchens. DeBanville's also sells fuel.
- Ski lodge food is set to December through March, the sure months. Seasonal stands with no printed closing date stop in September.
- Two pizza places: Canaan Village Pizza (the only Canaan spot shown open) and Nolan's (open on winter Sundays and Mondays in Wolfeboro).
- Two Red Arrow Diners, one each in Nashua and Manchester.
- The 12 picks first found on Facebook were read once; the other 66 were read twice by different readers.

## Still past 6 miles
- **Nothing within 8 miles**: Dixville Notch, Fourth Connecticut Lake.
- **6 to 8 miles, all year**: Coleman (8.0), Umbagog, Monroe library, Acworth library, Salisbury library (6.2), Cheshire Rail Trail (Fitzwilliam).
- **6 to 8 miles, part of the year**: Magalloway Mountain (summer), Champney Falls, Russell-Colbath and Sabbaday Falls. The Kancamagus has no food of its own; its winter picks are across a ridge.
- **Meriden library**: 6.1 miles to a summer stand; 8.0 all year.

## Calls that would fix the most
South Acworth Village Store (603-835-6547), Poor Thom's Tavern in Meriden (is there a kids' menu?), Northern Bites in Bartlett (603-237-2722), Chappy's in Canaan (603-523-9255), Bacon Me Crazy in Hinsdale.

## Look again
- **January**: The Big Spoon in Newport reopens as Ollie J Cafe after January 12. Calamity Jane's (Warren) is on temporary November and December hours.
- **Spring**: opening months for Balthazar's, Green Acres and Sanctuary Dairy Farm; Dot's Market (Grafton), which was due to open last fall.
- Closed for good, never add: Downtown Crepes (Franklin, December 18, 2026), Red Wagon Bakery (Canaan), Route 78 Grill (Winchester).

## Sites that didn't open
- **Refused automated reading**: `crescentcoffee603.com` (a Unity coffee roaster, dropped) and the events pages of `warren-nh.com`.
- **Their rules file wouldn't load, so not read**: `washingtonnh.org`, `oldcornerstore.net`, `theoutlawkitchen.com`.
- **Errors, not blocks**: `purplefinchcafe.com`, `childrens-museum.org`, `acworthvillagestore.com` (site down), `thecommoncafeandtavern.com`, and single pages on the Colebrook chamber, Lancaster town and Toast sites.
- **Facebook** pages that want a sign-in: Bacon Me Crazy, Northern Bites, Dublin General Store, Tuftonboro General Store.
- `thelebanonvoice.com` now leads to a gambling page. Never link it.

No facts come from Yelp, Google or Tripadvisor.
