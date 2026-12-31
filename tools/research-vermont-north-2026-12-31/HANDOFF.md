# Northern Vermont family places: hand-off (PARTIAL, paused December 31, 2026, about 5:30 PM Eastern)

**Do not add these files to a site yet.** All 420 records were read once only. None has a map pin (`ll` is null everywhere), and none was tested with `check.js`. File names start with `unchecked-` for that reason, and each record carries `_second:false` and `_pinned:false`. Built for a future `vt/` folder in New Hampshire's record shape, against `main` at `f7f14373e`. `main` was not touched.

| County | Libraries | Places to visit | File |
|---|---|---|---|
| Chittenden | 16 | 89 | `unchecked-chittenden.json` |
| Washington | 13 | 55 | `unchecked-washington.json` |
| Lamoille | 6 | 48 | `unchecked-lamoille.json` |
| Orleans | 13 | 45 | `unchecked-orleans.json` |
| Caledonia | 12 | 41 | `unchecked-caledonia.json` |
| Franklin | 10 | 28 | `unchecked-franklin.json` |
| Grand Isle | 4 | 21 | `unchecked-grand-isle.json` |
| Essex | 5 | 14 | `unchecked-essex.json` |
| **All** | **79** | **341** | |

Counted without libraries, six counties are past the site's 25 places to visit. Grand Isle is at 21 and Essex at 14.

Also here:
- `held.json`: 336 looked at and left out, or not opened yet, with the reason.
- `calendars.json`: 169 event calendar entries (address, type, readable or not), for the events job. Some hosts may appear twice.
- `library-passes.json`: pass lists of 34 libraries. Null words mean the page names a pass but not its terms.
- `state-park-corrections.json`: 12 fixes from a second look at the 24 state park pages. **Not applied yet.**
- `notes.md`: each batch's doubts, weak picks and refusals. "Read" the F1 and M1 sections of batch GB: they correct the Saint Albans Museum and Smugglers' Notch Resort cards.

## What's next, in order

1. Apply `state-park-corrections.json` (two Molly's Falls rows edit the same fact list, so replace exact text), then the Saint Albans Museum and Smugglers' Notch facts in `notes.md`, batch GB.
2. Second reading of every record against its page. State park cards are the only ones already looked at twice, once step 1 is done.
3. Pins, from the shared Vermont map data (official addresses from the National Address Database, OpenStreetMap, Overture places). About 250 of the first 387 records have a street number, about 34 print a point on their own page, and about 103 give only a road, park or landmark. The last group is mostly approximate (`"pa": 1`).
4. Drop overlaps: the FunZone 2.0 card and the Smugglers' Notch Resort card; Newport's path and Beebe Spur; anything else that shares a door.
5. Build on a copy of the `vt/` folder, `node tools/check.js`, then rewrite this file with the order and commands for the PC. The PC's steps start with `node tools/agenda-backup.js`, and `AGENDA.md` is only appended to or changed by exact text.
6. If there is room: gaps in Essex, Grand Isle and Franklin, a town playground for the small towns that have none, then a few food picks.

Kids' sports, classes and clubs are a separate job (`research/vermont-sports-dec-31`), and so are the six southern counties.

## Confirmed at the source

- Every Vermont public library lends state park and state historic site passes: one car, up to eight people, free (Department of Libraries). The flag is `libpass`.
- State park day entry: ages 14 and up $5, ages 4 to 13 $2, 3 and under free (Vermont State Parks).

## Calls to know about

- Rock of Ages in Graniteville ended public access in January 2025, and Morse Farm's ski trails have closed for good. Neither is listed that way.
- Arvin A. Brown Library in Richford closed for renovation in July with no reopening notice found, so it is held.
- Willoughby State Forest's card should keep to the family trails and the main beach.
- Many season months are estimates, and many `_ev` quotes are the page reader's paraphrase, so the second reading matters.
- Never link `flemingmuseum.org` or `hardwicktownhouse.com`: both are now unrelated gambling pages.

## Sites that refused

`colchestervt.gov` and `montpelier-vt.org` (access denied), `birdsofvermont.org`, `ejrp.org` and `essexjunction.org` (human check). That leaves Montpelier's pool, playgrounds and rink, most Colchester parks, and Essex Junction's Maple Street Park and Pool unread. `vtstateparks.com` and the state library directory fail in the plain reader but open in a browser. Others are in `notes.md`.
