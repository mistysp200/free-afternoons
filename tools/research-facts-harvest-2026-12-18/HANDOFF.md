# Hand-off: own-story "Did you know?" facts (Dec 18 harvest)

## Why
The owner, Dec 18: places with their own story (example: Coffin Pond's ice-cutting history on friendsofcoffinicepond.org) should carry several facts from their own pages, rotated, instead of a generic fact about a kind of thing. His words: "I would have wanted 3-4 facts 'harvested' from that informative page, to be rotated...that is the expectation", "*or more, how hard can some text be to store?", "all interesting facts, yeah". Coffin Pond itself was fixed in a separate PC session and is not in these files.

## What's here
- `me-facts.json`, `nj-facts.json`, `ab-facts.json`: one entry per researched place.
  - `i`: index in PLACES (places.js / nnj/places.js / reddeer/places.js) at main db7fc37. Match by `n` + `t` too, in case indexes shifted.
  - `verdict`: generic (current fact was about a kind of thing), own (current fact already about this place), none (no story of its own found).
  - `action`: **replace** = set `dy` to `facts` (the generic fact goes); **add** = append `facts` to the current `dy`; **keep** = no change.
  - `current`: the `dy` value when researched. If a place's live `dy` differs from `current`, someone changed it since: merge by hand (keep any newer own-story facts, still drop generic ones).
  - `facts`: `[text, sourceUrl]` pairs, the same shape `dy` already uses.
- `summary.json`: counts and how many research batches are done.
- `RESEARCH-BRIEF.md`: the rules the researchers followed.

## Applying
1. For each entry with action replace/add, update `dy` with tools/set-field.js or a small script, matching by index and checking name + town.
2. Dedupe: drop any new fact whose text duplicates a fact on another listing (all three sites).
3. `node tools/check.js`; publish only on All clear.
4. Rotation already cycles through `dy` (every two weeks per tools/did-you-know.md). With 4-6 facts a place now, check that the cycle period still makes sense (Ryan wants them rotated; a shorter cycle may suit better, ask him).
5. Spot-check about 10 facts against their sources before publishing.

## Applying with tools/add-facts.js
Main now has tools/add-facts.js, which reads these harvest files as they are (`node tools/add-facts.js . tools/research-facts-harvest-2026-12-18/me-facts.json --dry`, then without --dry, then `node tools/check.js`). It skips keep entries, refuses repeats across all three sites, and lists places whose live dy changed since research for a hand merge.

## Status (paused Dec 18, 6:05 PM, at the owner's request)
- Maine: 928 of 1,821 places researched (52 of 73 batches' worth). 877 places have new facts (820 replace, 57 add), 3,294 facts in all. Trails, preserves, historic sites, museums, beaches and farms are done.
- Maine still to research: 901 places, mostly libraries (120), rec (120), playgrounds (186), lessons (123), swim spots (85), markets, arts, games, skating, camps, groups. List: `queue/maine-remaining.json` (unresearched places put back at the front).
- North Jersey (19 batches, 468 places) and Alberta (24 batches, 586 places): not started. Batches are in `queue/nj-*.json` and `queue/ab-*.json`.

## Resuming (a cloud research session)
1. Read RESEARCH-BRIEF.md (the researcher brief) and tools/did-you-know.md.
2. Take the next 25 places from queue/maine-remaining.json per researcher; when Maine is empty, run the nj then ab batch files. Each researcher writes its own output file with the same entry shape.
3. Page reads are capped at about 400 an hour across all researchers: about 16 batches of 25 an hour at most. Run 4 at a time; when one reports "not researched: limit", put those places back at the front of the queue and wait about an hour.
4. Merge outputs into me-facts.json / nj-facts.json / ab-facts.json with queue/assemble.js (rule: a "not researched" entry never overrides a researched one), commit and push here.

## Listing issues spotted during research (check before applying)
- Children's Museum of Aroostook County (Maine, listed in Caribou): a Bangor Daily News article from Oct 2024 places the museum in Presque Isle, at the Aroostook Centre Mall. Check the town, address and pin on the museum's own site before applying its facts. Its entry in me-facts.json has action "hold" (add-facts.js skips it); set it back to held_action once the town is confirmed.
