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

## Generic facts to take off (rule from Dec 20)
New rule: only facts from each place's own official pages, about that place; a place with nothing good gets no fact. From Alberta batch 3 on, researchers mark such places action "clear" (facts []); add-facts.js skips empty entries, so clear those by hand (set dy to []).
For places researched earlier, `me-generic-left.json` and `nj-generic-left.json` list places where nothing of their own was found and the old fact was kept (Maine 260, North Jersey 98). These are candidates: some may already be among the 118 stray facts removed from the live sites on Dec 20, and a few "none" entries kept a fact that was already about the place. Clear only those whose live fact is still a subject-bank fact.

## Applying with tools/add-facts.js
Main now has tools/add-facts.js, which reads these harvest files as they are (`node tools/add-facts.js . tools/research-facts-harvest-2026-12-18/me-facts.json --dry`, then without --dry, then `node tools/check.js`). It skips keep entries, refuses repeats across all three sites, and lists places whose live dy changed since research for a hand merge.

## Status (Dec 21, 4:40 AM): research complete
- Maine: 1,513 places have new facts (1,449 replace, 64 add), 5,439 facts; 1 more on hold (Children's Museum of Aroostook County). Generic-fact candidates to clear: me-generic-left.json.
- North Jersey: 339 places have new facts (304 replace, 35 add), 1,255 facts. Generic-fact candidates to clear: nj-generic-left.json.
- Alberta: 362 places have new facts (287 replace, 75 add), 1,098 facts; 190 places marked "clear" (generic fact comes off, no fact of their own found).
- Total: 2,214 places, 7,792 facts. Two playgrounds were never reached (Hambleton Avenue Playground in Maine, Davit Street Playground in North Jersey); they keep their current fact.

## Resuming (only if new places need research)
1. Read RESEARCH-BRIEF.md (the researcher brief) and tools/did-you-know.md.
2. Take the next 25 places from queue/maine-remaining.json per researcher; when Maine is empty, run the nj then ab batch files. Each researcher writes its own output file with the same entry shape.
3. Page reads are capped at about 400 an hour across all researchers: about 16 batches of 25 an hour at most. Run 4 at a time; when one reports "not researched: limit", put those places back at the front of the queue and wait about an hour.
4. Merge outputs into me-facts.json / nj-facts.json / ab-facts.json with queue/assemble.js (rule: a "not researched" entry never overrides a researched one), commit and push here.

## Listing issues spotted during research (check before applying)
- Children's Museum of Aroostook County (Maine, listed in Caribou): a Bangor Daily News article from Oct 2024 places the museum in Presque Isle, at the Aroostook Centre Mall. Check the town, address and pin on the museum's own site before applying its facts. Its entry in me-facts.json has action "hold" (add-facts.js skips it); set it back to held_action once the town is confirmed.
- Coastal Children's Museum (Maine): its own site says it is temporarily closed (seen Dec 19). Check its listing status.
- Essex Park (North Jersey): the researcher tied the arena to the park only through the township page. Check that link before applying.
- Sandy Point (Alberta): its facts come from a local newspaper (Rimbey Review), not an official page. Under the own-official-pages rule, check or drop them.
- William J. Bagnall Wilderness Park (Alberta): its Skunk Hollow facts come from a local history blog, not an official page. Check or drop.
- Jean Statham place (Alberta): its facts come from the Mountain View Albertan newspaper, not an official page. Check or drop.
