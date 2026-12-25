# North Jersey's thinnest counties: hand-off (PARTIAL, December 24, 2026)

Research only. Nothing here is live and `main` was not touched. More counties, events and a second reading are still coming to this branch, so pull it again before applying.

So far: Monmouth 27, Hudson 49, Union 45, Middlesex 33 and Hunterdon 21 places. All but Hunterdon are read a second time and corrected (`_second` says which are not). `events.json`: 145 dated events for Hudson, Monmouth, Union and Middlesex, read once. Soonest dates go in first, right after their places.

Files: `places-<county>.json` in the shape `tools/add-places.js` takes (fields starting `_` are notes and are left out), `pins.md`, `held.md`, `evidence.json` for `tools/recheck.js add`, `evidence-by-hand.json`.
