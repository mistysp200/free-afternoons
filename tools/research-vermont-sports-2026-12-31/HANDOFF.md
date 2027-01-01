# Vermont kids' sports, classes, clubs and town rec: hand-off (PARTIAL)

Snapshot 2027-01-01T15:19Z. Nothing here is live. Built for a future `vt/` folder in the shape `nh/` uses, on main at f7f14373.

**State: first reading only.** 292 programs and 193 town rec entries, no map pins yet and not read a second time. Don't add these files to a site before that is done; a later push replaces this note.

| County | Programs |
|---|---|
| Chittenden | 65 |
| Washington | 33 |
| Windsor | 27 |
| Windham | 23 |
| Bennington | 22 |
| Lamoille | 21 |
| Addison | 20 |
| Rutland | 20 |
| Franklin | 18 |
| Orange | 14 |
| Caledonia | 13 |
| Orleans | 10 |
| Grand Isle | 5 |
| Essex | 1 |

- `places-1-dated-first.json`: 46 programs with a sign-up or start date by February 15, soonest first. Add these first.
- `places-<county>.json`: the rest. Every `ll` is null. `_host` and `_hostTown` name the listed place a program meets at.
- `town-rec-vt.json`: the `vt` block for `tools/town-rec.json`. Entries with `none` are towns where nothing was found; leave them out.
- `held.md`, `calls.md`, `refusals.md`: left out and why, judgment calls, sites that refused.

Still to do: pins from the Vermont map data (shared folder `free-afternoons/vermont-map-data-2026-12-31`), a second reading, a test on a copy with `node tools/check.js`.
