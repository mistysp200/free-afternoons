# UPDATE January 1, 2027, 3:10 AM: first pass finished, 476 places (the counts and steps below are the December 31 ones). Second reading is under way.

# Southern Vermont family places: saved partway, December 31, 2026

**Not ready to add.** 286 places, each read once against its official page. None has had its second reading. Nothing is live, and `main` was not touched (built on `f7f14373e`).

| File | Places | Mostly |
|---|---|---|
| `windsor.json` | 82 | 26 trails, 22 libraries |
| `windham.json` | 79 | 25 trails, 14 libraries |
| `orange.json` | 37 | 14 libraries, 10 trails |
| `rutland.json` | 36 | 18 libraries |
| `addison.json` | 28 | 10 libraries |
| `bennington.json` | 24 | 7 libraries |

Pins: 267 marked exact, 19 approximate (`"pa": 1`), none missing. They come from official addresses, OpenStreetMap and Overture (December 16, 2026 release); each record's `_pin_src` says which. They have not been compared with the printed addresses yet. The map data is in the shared folder `free-afternoons/vermont-map-data-2026-12-31`.

Every record says `"_checked2": "NOT YET: read once only"`. Fields that start with `_` are notes. `notes/` has what was left out and why, refusals, judgment calls and event calendars. `kit/` has the helper rules and scripts.

## Done
First pass on libraries, state parks and historic sites, museums, ski hills and rinks, the river towns from Newbury to Vernon, and Windham County parks and trails. Several of those passes were cut off, so their last places may be missing: libraries in Windham, Bennington and Rutland (LC), state parks (SP), ski and indoor fun (SK), river towns (RN), Windham parks (RW).

## Next, in this order
1. Finish what was cut off. LC and SK have no notes file, and SK has no list of what it left out.
2. Town parks, playgrounds, pools and trails: Rutland, Bennington and Addison counties, then inland Windsor and Orange. Bennington (24) is the only county under 25.
3. Farms and markets; town sports, camps and clubs (first compare with branch `research/vermont-sports-dec-31`); a few food picks.
4. Second reading of every record, and a check of each pin against its address.
5. Three pins sit over a town line: Joseph Smith Birthplace Memorial (Sharon, card says Royalton), Weathersfield Town Forest (Windsor), Putney Mountain (Brookline).
6. Copy over the Vermont cards already on the New Hampshire site: Montshire Museum of Science, VINS Nature Center, Upper Valley Aquatic Center Splash Park, Billings Farm & Museum.
7. Test on a copy with the Vermont site branch (`research/vermont-site-dec-31`), then `node tools/check.js`. **Not run yet.** Only `kit/lint.js` was run: 8 small notes left, 3 of them hunting mentions to look at (Vernon Free Library, West River Railroad Museum, Dunn Nature Trail).
