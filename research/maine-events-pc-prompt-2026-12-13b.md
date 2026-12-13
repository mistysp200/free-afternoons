# PC session prompt: add Maine winter events (research/dec-13b)

Read CLAUDE.md first. Never publish without the owner's yes.

1. `git fetch origin research/dec-13b` and copy these from that branch into a scratch folder (don't merge the branch):
   `research/maine-events-2026-12-13b.md` (report, place stubs, repo fixes),
   `research/maine-events-ready-2026-12-13b.json`, `research/maine-events-need-places-2026-12-13b.json`.
2. Read the report. Each event's `_note` explains anything doubtful; add-events.js ignores `_note`.
3. Add the 20 ready events: `DRY=1 node tools/add-events.js events.js places.js <ready.json>`, then without DRY.
4. Add the places listed under "Place stubs" that have events (12). Research each full listing from its own official
   site as CLAUDE.md describes (coordinates, hours, flags, kid-friendly description), use `tools/add-places.js`, then
   `node tools/build-drive.js`. For Brunswick Town Mall and Buker Community Center, decide whether an existing place fits
   better (see the report) and change `at` in the JSON if so.
5. Add the 71 events in the need-places file the same way (DRY first).
6. Apply the repo fixes in the report: the Ellsworth and Gardiner feeds in tools/event-feeds.json point at libraries in
   Wisconsin and New York; Aldermere's feed is stale; Walker's feed moved to westbrookmaine.gov; Children's Discovery
   Museum is in Waterville in tools/sources-maine.md. Add the new places' feeds as listed places now.
7. Run `node tools/check.js`. Publish only on All clear and only after the owner says yes.
8. Facts only from official sources; warm, plain wording; American spelling. Several events start Dec 14 to 18, and
   add-events drops dates already past, so do this soon.
9. End with a short hand-off note: what was added, what was skipped and why, and next steps (recheck in January: Challenger
   February camp details, Maine Science Festival schedule, Wells and Maine Discovery Museum February programs, York library).
