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

## Status
Research ran in batches of 25, Maine first (historic, museum, trail types first), then North Jersey and Alberta. See summary.json for what's done; this branch gets new commits as batches finish.
