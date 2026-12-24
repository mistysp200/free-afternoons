# North Jersey's thinnest counties: hand-off (PARTIAL, December 24, 2026)

Research only. Nothing here is live and `main` was not touched. More counties, events and a second reading are still coming to this branch, so pull it again before applying.

So far: Monmouth 27, Hudson 49, Union 49 and Middlesex 38 places. Monmouth, Hudson and Union's libraries and museums are read a second time and corrected; `_second` says which are not yet. `events.json`: 55 dated events for Hudson and Monmouth, read once, 19 of them starting by January 3, so those go in first, right after their places. On a copy of `main` at e59f690d with stand-in pins, `node tools/check.js` ended `All clear. Preview, then publish.` before the second reading.

Files: `places-<county>.json` in the shape `tools/add-places.js` takes (fields starting `_` are notes and are left out), `pins.md`, `held.md`, `evidence.json` for `tools/recheck.js add`, `evidence-by-hand.json`.
