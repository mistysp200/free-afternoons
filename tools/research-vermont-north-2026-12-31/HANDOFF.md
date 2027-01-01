# Northern Vermont family places: hand-off (finished January 1, 2027)

**Ready to add to the Vermont page: 431 places in eight counties.** Every one has a map pin. Every card was read and then checked a second time, except that the second check of about a dozen could only compare the card with the words saved from the first reading, because the page opens only in a browser: the three fish hatcheries, the two Champlain Islands markets, Vermont Teddy Bear, FunZone 2.0, Smugglers' Notch Resort, and parts of Petra Cliffs, The Ice Center, Madsonian and Cutler Library. The Vermont page itself is not public yet and lives on branch `research/vermont-site-dec-31`, so this waits for that branch. `main` was not touched, nothing was published, and no database was changed.

| County | Libraries | Places to visit | File |
|---|---|---|---|
| Chittenden | 16 | 94 | `places-chittenden.json` |
| Washington | 13 | 60 | `places-washington.json` |
| Franklin | 10 | 32 | `places-franklin.json` |
| Grand Isle | 4 | 20 | `places-grand-isle.json` |
| Lamoille | 6 | 47 | `places-lamoille.json` |
| Orleans | 13 | 41 | `places-orleans.json` |
| Essex | 4 | 15 | `places-essex.json` |
| Caledonia | 12 | 44 | `places-caledonia.json` |
| **All** | **78** | **353** | |

Orleans shows 41 because the Jay Peak water park is already on the Vermont page (42 with it). Grand Isle and Essex stay under 25: their towns' own pages gave nothing more worth a card.

Other files: `held.json` (331 left out, with reasons), `calendars.json` (169 event calendars, for the events job), `library-passes.json` (37 libraries' museum passes), `evidence.json` and `evidence-by-hand.json` (exact page words), `notes.md` (doubts and refusals by batch), `restroom-hold.txt` (one edit for step 4).

## Steps on the PC

Run from `Project Free Afternoons`, on a working branch that already has `research/vermont-site-dec-31` merged with current `main`. Bring this folder over with `git fetch origin research/vermont-north-dec-31` and `git checkout origin/research/vermont-north-dec-31 -- tools/research-vermont-north-2026-12-31`.

1. `node tools/agenda-backup.js`. Only append to `AGENDA.md` or replace exact text in it.
2. Add the places, one county at a time (the tool stops on a name that is already there):
   ```
   node tools/add-places.js vt/places.js tools/research-vermont-north-2026-12-31/places-chittenden.json
   node tools/add-places.js vt/places.js tools/research-vermont-north-2026-12-31/places-washington.json
   node tools/add-places.js vt/places.js tools/research-vermont-north-2026-12-31/places-franklin.json
   node tools/add-places.js vt/places.js tools/research-vermont-north-2026-12-31/places-grand-isle.json
   node tools/add-places.js vt/places.js tools/research-vermont-north-2026-12-31/places-lamoille.json
   node tools/add-places.js vt/places.js tools/research-vermont-north-2026-12-31/places-orleans.json
   node tools/add-places.js vt/places.js tools/research-vermont-north-2026-12-31/places-essex.json
   node tools/add-places.js vt/places.js tools/research-vermont-north-2026-12-31/places-caledonia.json
   ```
   `vt/places.js` goes from 5 to 436. Add the southern places after these, never in between: place IDs go by position.
3. `node tools/build-drive.js vt` (drive times and nearby minutes; needs the internet, about one request a second).
4. Make the edit in `restroom-hold.txt`, then `node tools/restroom-rule.js --write`. It adds the restroom tag to one place, the Old Red Mill.
5. `node tools/season-check.js --list`. Five Vermont lines are right as they are (Catamount, Shelburne Museum, Capital City Farmers Market, Hazen's Notch, FunZone 2.0): accept them.
6. `node tools/why-go.js --accept` as the tool describes, after a look at the bullets.
7. `node tools/check.js`. Commit only on All clear. Vermont stays hidden until Ryan says to show it.
8. Trip lists: the Vermont names go in with the Vermont database setup, on Ryan's yes.

## Test result

On a copy of the Vermont site branch with all 431 added, `node tools/check.js` ended "All clear. Preview, then publish." Steps 2, 4 and 7 were run there. Steps 3 and 6 were not, and nobody has looked at the cards in a browser. The check warned that no Vermont place has a food pick nearby yet: that is the food job (`research/vermont-food-dec-31`). No search test was changed.

## Pins

404 exact, 27 approximate (`"pa": 1`), none missing. Each card's `_pin_src` says where its pin came from: the National Address Database, OpenStreetMap or Overture Maps (December 16, 2026 release), or the point printed on the trail's own page. The approximate ones worth a look first: Fox Field (Gilman), Swanton and Cambridge Junction rail trail lots, Ticklenaked Pond beach, Chester Arthur site. Credit for the three map sources belongs wherever the other sites give theirs.

## Calls made, worth knowing

- **Lake Willoughby:** the card covers Mount Pisgah and Mount Hor only. The south shore loop is left out because it ends at a cove known for nude bathing.
- **Newport path and Beebe Spur:** one trail, two cards, and each names the other.
- **Left out:** Bayside Park in Colchester (the town's site refuses our readers, so it could not be read twice; facts are in `held.json`), Shelburne Town Beach (residents and their guests), White's Beach in South Hero (permit by lottery for visitors), Prospect Rock in Johnson (no official parking, falcon closures), Guildhall library (summer hours only, from a town report), Guildhall's green (its concerts rest on an old town plan), Kiwanis Pool in St. Johnsbury (no season, hours or price posted), MAC Center in Newport (nothing for kids on its pages).
- **Yates Family Orchard** uses a Hinesburg address, but its pin is just over the line in Monkton, Addison County. It is not in the southern files.
- **Waterville library:** winter hours are not posted, so the card says to email the library.
- **Thin cards kept:** Sheldon school playground and forest, Davis Park in Richford (a riverside green, no playground), Spruce Peak Performing Arts Center, York Branch library.
- **Greenbank's Hollow** in Danville: no page says what shape its trail is in after the 2023 and 2024 floods.
- **Never link** flemingmuseum.org or hardwicktownhouse.com. Both old addresses now lead to gambling pages. The Fleming Museum card links uvm.edu.

## Dates that go stale

- January 8: Sam Mazza's reopens. January 12 and 26: Warren library's Tuesdays. January 16: Fairbanks Museum's new exhibits (closed for some weeks before). January 24: Barre Opera House show. January 29: Spruce Peak sing-along. February 27: the last theme skate at the BOR Ice Arena in Barre.
- March 31: Jay Peak's posted schedule ends. April 3: Smugglers' Notch closes for the season.
- May: Burlington's North Beach fee (two city pages disagree), Red Rocks parking, Hyde Log Cabin and Stowe schoolhouse hours, Stowe gondola and toll road prices, ArborTrek prices.

## Sites that refused or failed

- Refused, left alone: colchestervt.gov, montpelier-vt.org, birdsofvermont.org, ejrp.org and essexjunction.org (a "prove you're human" check), cambridge.vermont.gov, walden.mimas.opalsinfo.net, grotonlibrary.kohavt.org, and inner pages of skilyndon.com, miltonlibraryvt.org and essexfreelibrary.org.
- Would not load: allenholm.com, enosburgoperahouse.org, champlainlanes.com, wolcottvtpubliclibrary.com, noyeshousemuseum.org, wayneslanesvt.com, mrvrd.org, cabotrecsports.com, riverberryfarm.com, morristownvt.org, vtfishandwildlife.com.
- **Biggest hole:** Essex Junction's Maple Street Park and Pool, Cascade Park, Stevens Park and the Essex skatepark, because the city's sites refuse our readers. Worth trying from the PC.
- vtstateparks.com and smuggs.com only open in a browser; those cards were read there.

## Later, if wanted

Kiwanis Pool in June, Lyndon State Forest (facts in `held.json`, ready to write up), Montgomery's covered bridges, Northfield's pool and parks (one call to the town), Wolcott's rink, St. Johnsbury's skatepark. Kids' sports and classes are on `research/vermont-sports-dec-31`.
