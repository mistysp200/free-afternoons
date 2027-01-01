# Vermont kids' sports, classes, clubs and town rec: hand-off (PARTIAL)

Snapshot 2027-01-01T13:06Z. Nothing here is live. Built for a future `vt/` folder in the shape `nh/` uses, on main at f7f14373.

**State: first reading only.** 192 programs and 149 town rec entries, no map pins yet and not read a second time. Don't add these files to a site before that is done; a later push replaces this note.

| County | Programs |
|---|---|
| Chittenden | 44 |
| Washington | 19 |
| Bennington | 16 |
| Windsor | 15 |
| Franklin | 15 |
| Windham | 15 |
| Rutland | 14 |
| Lamoille | 13 |
| Addison | 11 |
| Caledonia | 10 |
| Orange | 9 |
| Orleans | 7 |
| Grand Isle | 3 |
| Essex | 1 |

- `places-1-dated-first.json`: 23 programs with a sign-up or start date by February 15, soonest first. Add these first.
- `places-<county>.json`: the rest. Every `ll` is null. `_host` and `_hostTown` name the listed place a program meets at.
- `town-rec-vt.json`: the `vt` block for `tools/town-rec.json`. Entries with `none` are towns where nothing was found; leave them out.
- `held.md`, `calls.md`, `refusals.md`: left out and why, judgment calls, sites that refused.

Still to do: pins from the Vermont map data (shared folder `free-afternoons/vermont-map-data-2026-12-31`), a second reading, a test on a copy with `node tools/check.js`.
