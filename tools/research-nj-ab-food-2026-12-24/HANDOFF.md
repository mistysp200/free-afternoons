# North Jersey and Alberta food picks: hand-off for a PC session

Researched December 24, 2026, for the 51 big attractions that went live on December 23. Nothing here is live and `main` was not touched. Counts are against `main` at `538354f7`.

| Of the 51 attractions, no food pick near | Before | With these 52 |
|---|---|---|
| Within 6 miles, any month | 21 | 2 |
| Within 8 miles, any month | 16 | 1 |
| Within 6 miles, January | 23 | 4 |
| Within 8 miles, January | 17 | 2 |

Four more looked covered but weren't: the only picks for Central Park Zoo, Circle Line and the Empire State Building were across the Hudson, and the Staten Island Children's Museum's was across the harbor. All four now have picks on their own side. Counts use rough positions, so they can move by one or two with real pins.

## Files
- `picks-nnj.json` (39) and `picks-ab.json` (13): biggest attractions first. `ll` is filled for 13 that sit inside a place already listed. Everything after `web` is research and never reaches the site.
- `lookup-nj.json` (13), `lookup-ny.json` (14), `lookup-pa.json` (4), `lookup-ab.json` (5): the picks that need a pin, in the form `lookup.js` takes, one file for each set of map files.
- `held.json` (37): leads that are not ready, each with the reason and what would settle it (`phone`, `browser`, `spring` or `left off`).
- `cover.js`: checks the pins and recounts coverage.
- `food-side.patch`: a one-rule change to `index.html`, needed before the New York picks go live (next section).

## Apply the patch first
The card measures in a straight line, so without it about 85 New Jersey cards would offer food across the Hudson or the harbor: a Harlem ice cream shop for Fort Lee, Coney Island for Sandy Hook. It already happened the other way round, with Hoboken pizza on the Manhattan cards. The patch keeps New York City (with Yonkers), Staten Island and everywhere else to their own side, for the food list and for the "Lunch at" line. No card that had food loses all of it. It is a behavior change, so by the owner's rule it goes to an Opus session. If it is not applied, leave out the New York City and Staten Island picks (the 14 in `lookup-ny.json` and the 6 cafes inside New York attractions).

## Steps
1. Read `CLAUDE.md`. `git pull`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/nj-ab-food-picks-dec-24`, then `git checkout origin/research/nj-ab-food-picks-dec-24 -- tools/research-nj-ab-food-2026-12-24`.
3. Pins, one state at a time (Alberta's key is `rd`):
   - `node tools/local-pins/lookup.js nj --file tools/research-nj-ab-food-2026-12-24/lookup-nj.json`
   - the same with `ny` and `lookup-ny.json`, `pa` and `lookup-pa.json`, `rd` and `lookup-ab.json`
4. Review the lists. Copy good pins (high, and medium after a look) into `ll`, matching on name and town, and save the results as `research/nnj-food-pinned.json` and `research/ab-food-pinned.json`.
5. Three picks are in no lookup file, because their printed address is the bottom of the mountain (see "Pins that need care"). Find each by name in OpenStreetMap.
6. No Google pins. Never copy `near` into `ll`. A pick with no sound pin stays without `ll`; `food-append.js` skips it. Say which.
7. `node tools/research-nj-ab-food-2026-12-24/cover.js nnj research/nnj-food-pinned.json`, then the same with `reddeer` and `research/ab-food-pinned.json`. Fix every LOOK and NO PIN line, or leave the pick out.
8. `git apply tools/research-nj-ab-food-2026-12-24/food-side.patch`. If it no longer fits, make the same edit by hand in `foodNear`.
9. `node tools/food-append.js nnj/eats.js research/nnj-food-pinned.json` and `node tools/food-append.js reddeer/eats.js research/ab-food-pinned.json`. It writes only n, t, ll, k, w, m and web, and skips a pick already there.
10. `node tools/check.js`. Publish only on "All clear", then `node tools/verify-live.js`.

A dry run on a copy, with stand-in pins, and the patch, added all 52 and ended "All clear. Preview, then publish." No trip-list SQL is needed: these are food picks, not places.

## Pins that need care
- **Castle Mountain Coffee Co.** is in the Banff Gondola's summit building on Sulphur Mountain. 100 Mountain Avenue is the bottom.
- **Alpine Grill** is in the Centennial Daylodge in Sunshine Village, at the top of the gondola. **Java Station** is in Creekside Lodge at the bottom. Both print 1 Sunshine Access Road.
- **Corner Bagelry** (Belmar): use 1014 Main Street. Its home page prints 1104; its locations and ordering pages print 1014.
- **John's Italian** (Hamlin): 580 Hamlin Highway on the tourism page, 570 on the chamber's.
- **Aspen Outpost** (Mossleigh) prints no street number. An older notice gives the building as 17 Highway 24.
- **Jenkinson's Sweet Shop** prints the boardwalk's main address. It is next to the aquarium.
- **Mueller's Bakery** is in Bay Head, just south of Point Pleasant Beach.
- **Junior's**: the Flatbush Avenue Extension shop. **Egger's**: the Forest Avenue shop only.

## Look before publishing
- 14 picks are `conf: medium`. `now` and `note` say what was seen.
- **GianMarco's** (Millstone) is the only place found close to Six Flags' gates. Its only page is its live ordering page, and no weekly hours could be read.
- **Nathan's Famous**: winter opening is likely, not printed. If only sure months are wanted, use `4-10`.
- **Country Café** (Lake Ariel): its own pages disagree on Sundays.
- **Blackfoot Crossing Cafeteria**: weekdays only, and shut with the park until January 4, 2027. Its line says weekdays.
- **Castle Mountain Coffee Co.** and **The Black Anchor** have no page or hours of their own, only a mention on the operator's page. The Banff Gondola is closed January 4 to 15, 2027.
- **Ample Hills**, **Halo Pub**, **Egger's** and **Old John's Diner** each print two or more sets of hours. No hours go on the site.

## Calls made
- **Food inside the attraction counts**, because it is what families will use, but nearly every one also has a pick outside. Inside only: Columbia Icefield, Sunshine, Nakiska and Blackfoot Crossing, where nothing else is near.
- **A ticket is needed or likely** for Dancing Crane, Pine Tree, Seaside Café, Zoo Café, NYSCI Café, the Brooklyn Children's Museum café, Van Gogh Café, Granny's, Castle Mountain and Alpine Grill.
- **Nathan's** is a national brand. The 1916 Coney Island stand is in as a landmark; the other branches are not.
- **Pubs**: Aspen Crossing Tavern and Aspen Outpost are in because each has its own kids' menu. Mad Trapper's at Sunshine is out, because its kids' menu is only on an undated page.
- **Castle Mountain Coffee** replaced the Banff Gondola's $55 buffet.
- **Pizza**: three places in 39 for North Jersey (Millstone, Belmar, Hamlin), none in Alberta.
- **Banff** had one bakery for five big attractions, so it gets a family restaurant and an ice cream shop too.
- Queens and Harlem picks (Hall of Science, Hamilton Grange) and Richmond Town's cafe are extras for places already on the site.
- Every pick was read twice except Castle Mountain Coffee, read once.

## Still bare
- **Head-Smashed-In Buffalo Jump**: its site says its cafe "remains closed", with a vending machine and picnic tables on site. The nearest good stop is Blackwood Coffee Co. in Fort Macleod, about 11.5 miles, past the card's 8. The card could say to bring lunch.
- **Yamnuska Wolfdog Sanctuary**: nothing within 6 miles, but it now shows a diner, a cafe and MacKay's Ice Cream, all 7 to 8 miles off in Cochrane.
- **January only**: Columbia Icefield and Warwick Drive-In, both closed then.
- **Blackfoot Crossing** has nothing on weekends.

## Seen on the way, for the listings
- **Six Flags Great Adventure** is listed all year, but the park is closed from January 4 to about late March (the 2026 season opened March 28).
- **Banff Sunshine Village** is listed all year. By its own dates it is closed from May 25 to June 24, 2027, and from September 20 until ski season.
- Egger's says its Historic Richmond Town shop is closing.

## Calls that would fix the most
The Mug Rack (Jackson), Denino's (Staten Island, pizza), Tom's Restaurant (Brooklyn), The Lemon Ice King of Corona, Forte in Kananaskis Village (are there kids' plates?), Cochrane Baking Company (is it still open?).

Closed for good or gone, never add: Pop's Corner (Point Pleasant Beach), Freedman's Bakery (Belmar), Tom's Coney Island (looks gone; Nathan's now lists a stand at its address).

## Sites that didn't open
- **Robots rules say no**: `tomsbrooklyn.com`.
- **Bot check**: two directory pages on `cochranetourism.ca`. Its other pages opened.
- **Their rules file wouldn't load, so not read**: `lemonicekingofcorona.com`, `candytreats.com`, `hoffmansicecream.net`, `tksicecream.com`.
- **Errors, not blocks**: `mitzbakery.weebly.com`, `poconogo.com`, and single pages on `countrycafehamlin.com`, `skibanff.com` and `cochraneeagle.ca`.

No facts come from Yelp, Google or Tripadvisor.
