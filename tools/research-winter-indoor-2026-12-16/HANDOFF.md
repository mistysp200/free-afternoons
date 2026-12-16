# Hand-off: winter (sledding, tubing) and indoor places, Dec 16 (all three sites)

Research done in the cloud on Dec 16 (branch research/winter-indoor-dec-16, on main 58e4a6f). This file is the PC session's
first prompt. Read CLAUDE.md first. Sonnet is enough: no new research is needed, only applying, pinning and checking.

## Why

The Dec 15 new-parent review (M1-M4) found no named sledding hills or tubing in Maine or North Jersey, thin North Jersey indoor
places, and Galaxyland and Calaway Park missing in Alberta. Much of its North Jersey and Maine list turned out to be live already
(Liberty Science Center, Land of Make Believe, Wild West City, bowling, mini golf, Old Orchard and Saco parks), so this pass
fills what was truly missing.

## What this pass adds: 116 places

| Region | Places | Pin from a page | Approximate pin | Needs a pin (PC) |
|---|---|---|---|---|
| Maine | 15 | 8 | 0 | 7 |
| North Jersey | 51 | 18 | 2 | 31 |
| Central Alberta | 50 | 26 | 5 | 19 |

By kind:
- Maine: sledding 10, ski hill 1 (Quoggy Jo), climbing 1 (Volta, Trenton), indoor play 2, trampoline 1 (FunZ, Lewiston).
- North Jersey: sledding 13, tubing 4 (Campgaw, Mountain Creek Snow Tubing, Big SNOW American Dream, Shawnee Mountain PA),
  indoor play 12, bowling 5 (Lucky Strike x4, Circle Bowl), museums 5 (incl. SEA LIFE, Yogi Berra, Longo Planetarium),
  climbing 3, rinks 3, roller rinks 2, amusement 1 (Nickelodeon Universe), LEGOLAND Discovery Center, YMCA 1, pool 1.
- Central Alberta: sledding 41 (Calgary, Edmonton, Sherwood Park, Spruce Grove, St. Albert, Airdrie, Leduc, Camrose, Blackfalds,
  Ponoka, Morinville, Sylvan Lake, Didsbury), tubing 4 (WinSport, Sunridge, Edmonton Ski Club, Rabbit Hill), Galaxyland,
  Calaway Park, farms 2, gymnastics drop-in 1.

## Files (this folder)

- `maine-places.json`, `nnj-places.json`, `reddeer-places.json`: records with a pin.
- `maine-needpin.json`, `nnj-needpin.json`, `reddeer-needpin.json`: records with `ll: null`, `_needpin: true` and a precise `_addr`.
  OpenStreetMap was blocked from the cloud machine this time, so these were researched in full but not pinned.
- `notes/`: per-agent coverage (`*-coverage.md`), leads held back (`*-maybe.md`) and the research rules (`RULES.md`).
  Never add from a maybe file without the place's own page.

Record fields are the usual research format (see RULES.md). Research-only fields: `_pinsrc`, `_how`, `_approx`, `_pinnote`,
`_addr`, `_kind`, `_note`, `_party`, `_party_url`, `_needpin`, `_file`. `add-places.js` strips `_` fields.

## Steps, in order (one PC session)

1. **Order.** Apply after the preserve-pins work (research/preserve-pins-dec-16) and the town parks session, because the
   "Approximate pin" note comes from the preserve-pins hand-off. Records with `_approx: true` get that same approximate flag
   and note; `_pinnote` says how each guess was made. If add-places throws "dupe NAME", drop the newer record.
2. **Duplicates against held lists.** Before adding, check each name against STILL-HELD.md and held-pins.json on the PC
   (the cloud could only see the live files). Possible overlaps to look at by hand:
   - Campgaw Mountain Ski Area and Snow Tubing vs the live Campgaw Mountain Reservation (kept separate: own site, own lot).
   - Mountain Creek Snow Tubing vs the live Mountain Creek Resort (kept separate: own page and entrance).
   - Branch Brook Park Roller Skating Center vs the live Branch Brook Park (separate building).
   - Government House Park toboggan hill (Edmonton) vs the live Government House (different place).
3. **Pins for the 57 needpin records.** Add them, then run `node tools/pin-audit.js <site>` and `node tools/apply-pins.js`
   (OpenStreetMap features first, then `_addr`). Town sledding hills may use the owner's best-guess bar (his Dec 15 rule for
   preserves and town parks): a plausible lot or park entrance from OSM, marked approximate. Commercial places need a confirmed
   pin at the building. Anything the audit can't place stays off the live site and goes in held-pins.json with the reason.
   Specific cases:
   - The four American Dream records share the mall address pin from Big SNOW's directions page. Move each to its own
     entrance if OSM has it; otherwise keep the shared pin (it is the right building).
   - Montclair's Canterbury, Essex and Yantacaw Brook parks have no address on the town page; hold them if OSM can't find
     the named park in Montclair. They are also thin: bring ed/tip up to nearby listings from the town page only.
   - Shawnee Mountain Snow Tubing is in Pennsylvania, about 37 miles from Kinnelon by a rough estimate. Check the drive time
     after build-drive; drop it if it falls outside the North Jersey radius the site uses.
   - McMann Field (Bath) pin is the city page's pin, which may mark the street address rather than the hill. Check it.
4. **Flags marked verify (24).** Each `_note` says why. Open the place's own page once and fix or keep; never guess.
   Main ones: Nickelodeon Universe (no ticket prices or hours readable: script-rendered page), Campgaw (site still says
   "Not yet open for the season"), Quoggy Jo (tentative Dec 19 opening), GoPlayland (is $25 per child?), Exelta drop-in days,
   Sassy G's prices, Double T Percherons (no prices or dates), Mike McGraw Park (only a 2022 city news page).
5. **Existing listings that already hold a sledding hill.** Many parks are live but their text may not say sledding. For each
   in `notes/me-winter-coverage.md` ("Sledding hills inside parks already listed"), `notes/nj-winter-coverage.md` and
   `notes/ab2-coverage.md`, open the park's own page and, only where it names sledding, tobogganing or a sliding hill, add one
   winter line to ed or tip (e.g. "In winter the hill by the lot is a town sledding spot."). Examples with an official
   mention: Pineland Farms, Foreside Recreation Fields, Lowell Preserve, Salt Bay Farm and Round Top Farm, Middle River Park,
   Mount Blue State Park, Millinocket sliding hill, Echo Lake Park (Union County's main sledding hill), Lewis Morris, Tourne,
   Chinook Winds (Airdrie), Didsbury Memorial Park, Critters Corner (Penhold), Olds Rotary Park.
   Also add tubing to the live Canyon Ski Resort record (six-lane tube park with night tubing) from Canyon's own site.
6. **Search.** The review asked that "sledding", "sled", "toboggan", "tubing" find these. Check `node tools/search-tests.js`
   with a sledding query on each site; if search doesn't match `_kind`-less text, make sure each new hill's name or ed says
   sledding or tobogganing (they do) and add search cases.
7. **Build and check.** `node tools/build-drive.js --all`, then `node tools/check.js` (and `--gaps`: no rough or
   out-of-town pins among the new places).
8. **Trips at the new places.** `node tools/listed-places-sql.js`; the three supabase/listed-places-*.sql files go to the
   owner to paste (each file deletes only its own region).
9. **Publish on All clear**, then report counts per region, places held for pins and why.

## Held back (in notes/*-maybe.md)

- North Jersey: Sky Zone Mt. Olive, Allendale and Springfield (no address anywhere on skyzone.com; prices found), The Rink and
  the two mini golf spots at American Dream (script pages), Clary Anderson Arena (only Feb 2025 sessions), Florham Park Roller
  Rink (empty site), several indoor play spaces with no prices or hours. Not reached: BounceU Paramus, NRG Adventure Park,
  Kids Empire Paramus, Neverland Fun. YMCAs: Montclair sells no day passes; Lakeland Hills and Madison admit only members'
  guests; Metro YMCAs offer only a trial pass.
- Maine: Belfast Common, Heritage Park, Snow Marine Park, Harbor Park, Clark's Hill (Saco), Union Street Gully, Davenport Park,
  Albert's Hill, Val Halla: no official page names sledding. Powderhouse Hill (South Berwick) site wouldn't load. Kennebunk's
  Sea Road hill only in a town plan.
- Alberta: Red Deer's own cold-weather page returned a server error, and no other City page names a hill beyond Bower Ponds
  (live). Boardwalk Entertainment Centre (licensed lounge, no ages or prices), Gameland, Ponoka Gymnastics open gym (PO box
  only), Beaumont and Okotoks hills (no addresses / image-only map), Medicine Lodge Ski Hill (Facebook only).

## Closed or changed (found along the way)

- Sky Zone Pine Brook (Montville): "temporarily closed, we're moving" (Dec 2026).
- Rockin' Jump Wayne now redirects to Sky Zone Wayne (live).
- Kids Empire Fairfield: location gone from its own site.
- Hidden Valley (Vernon): not public; now a group-only winter center.
- Eaton Mountain (Maine): domain for sale. Mt. Jefferson: for sale, Facebook only.
- Every North Jersey Bowlero is now a Lucky Strike.
- Do not link claryandersonarena.com (now a gambling site) or rumpus-room.com.
