# Restroom tags, all three sites (Dec 15)

Ryan's ask (Dec 15, 1:36 AM): "Tag libraries". Every library gets the restroom flag (`bath`) by default. Every other place gets it only where its own official page, or its town, park, state or provincial page, says there are restrooms (portable and seasonal count).

## Counts (places with the restroom flag)

| Site | Places | Before | Libraries added | From official pages | After |
|---|---|---|---|---|---|
| Maine | 856 | 138 | 91 | 42 | 271 |
| North Jersey | 310 | 38 | 47 | 44 | 129 |
| Central Alberta | 432 | 111 | 37 | 27 | 175 |

Counted on main at 0efebf9. Every untagged non-library place (1,132) was checked on its listed sources, and parks, trails, beaches, pools, rinks, historic sites and museums also got one web search for an official amenities page.

## Files

- `tag.json`: places to flag, with the official page (`url`) and its own words (`quote`). Nine seasonal ones carry `add_pk`, a short sentence added to `pk` when the listing doesn't already mention restrooms.
- `libraries.json`: every library not yet flagged (tag by default).
- `apply-restrooms.js`: applies both files. Matches by exact name and town, adds `bath` to `f`, adds the source page to `src` when missing, adds `add_pk`. Safe to run twice.
- `review.json`: 11 places left untagged because the evidence is thin (locker rooms only, implied, or next door). Not applied.
- `no-restrooms.json`: 16 places whose official page says there are none. Not applied; nothing to change.
- `not-found.json`: 990 places with no official statement either way. Left untagged.

## Steps for the PC session

1. `git pull` on main, then `git checkout research/restrooms-dec-15 -- tools/research-restrooms-2026-12-15` (or merge the branch: it only adds this folder).
2. `node tools/research-restrooms-2026-12-15/apply-restrooms.js` from the repo root. It prints changed lines per site (expect about me 133, nj 91, ab 64 on 0efebf9) and lists anything it couldn't match. Fix any listed by hand: a place renamed since 0efebf9 keeps the same flag.
3. `node tools/check.js`. Publish only on All clear (it was All clear here on 0efebf9 with the tags applied).
4. Spot-check one library and one seasonal place on a phone card: the restroom icon shows, and the seasonal line reads in `pk`.
5. Commit, publish, tell Ryan the after counts.

## Not changed, worth a look later

Listing text that says restrooms but no official page confirmed it (text left as is, no tag):
- Lulu Lobster Boat Ride (Maine): "use the pier restrooms"; the FAQ answer didn't load.
- Esposito Park (North Jersey): Union County's amenity list leaves restrooms out.
- Boonton Avenue Fields Playground (Kinnelon): the borough's plan PDF wouldn't load.
- Portage Lake Recreational Area (Maine): the town page lists privies at the public beach, not the rec area.

Pages that wouldn't load for the check (places there may have restrooms): portlandmaine.gov park pages (Fox Field, McIntyre Park, East End, Lyseth and Reiche school playgrounds, Fort Allen Park, Riverton Trolley Bike Park), sacomaine.org park pages (Pepperell Park, Diamond Riverside Park), and dep.nj.gov state park pages.
