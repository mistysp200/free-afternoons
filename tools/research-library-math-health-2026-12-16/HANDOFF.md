# Library passes, Math and Health Ed: research hand-off (Dec 16, 2026)

Research only. Nothing here is live. Claude will pass these files to the PC session (the PC cannot read /mnt/project-files).
Apply to all three sites. Facts come from official pages (library sites, the shared MAIN catalog in NJ, venue sites, .gov pages);
each record lists its `src` URLs. Doubts sit in `_note`; read them before publishing anything marked `verify: true`.

## The owner's asks (Dec 16)
- Library passes: "yes to showing it on the place, but that should also have a list of which libraries participate".
- Math and Health Ed: "research more"; "kids' chess clubs would count", "Lego, stem", "coding, etc".

## Files
| File | What | Count |
|---|---|---|
| libpass-maine.json | one object per attraction, with the libraries that lend its pass | 43 attractions, 229 library links (87 verify) |
| libpass-nnj.json | same, North Jersey (NYC ones have `nyc: true`) | 20 attractions, 234 links (76 verify) |
| libpass-reddeer.json | same, Alberta | 4 attractions, 4 links (3 verify) |
| mathhealth-maine.json | Math and Health Ed items | 19 math, 7 health (17 verify) |
| mathhealth-nnj.json | same | 14 math, 8 health (18 verify) |
| mathhealth-reddeer.json | same | 14 math, 6 health (18 verify) |
| *-coverage.md | what each run checked, what it could not reach, doubts | |
| existing-*.txt | Dec 15 place lists used for `match` (all `match`/`lib_match` names checked against them) | |

## Library pass record
`{"attraction","region","match" (exact site name or null),"label" ("Free with a library pass" | "Reduced with a library pass"),
"applies_to" (program-wide passes such as Maine State Parks),"nyc","libraries":[{"lib","town","lib_match","terms","free","who","how","season","src","checked","verify","_note"}],"src_program"}`

## Suggested build (Opus)
1. On each matched place: show the label line, then a short "Libraries that lend this pass" list (library name linked to its
   place card when `lib_match` is set, then `terms`, `who`, `season`). Keep the existing `libpass` flag and "Library pass available"
   chip; set the flag on every matched place. "Free" label only when at least one non-verify link is free; otherwise "Reduced".
2. Links with `verify: true`: leave them off unless the session can confirm them on the cited page (most lack posted terms).
   Show a link with empty `terms` as just the library name only if the owner prefers fuller lists.
3. Program-wide passes: Maine State Parks day-use pass (26 libraries) goes on every Maine state park day-use place except those
   named in `applies_to` (Baxter, Allagash, Penobscot Narrows, Maine Wildlife Park, Scarborough Beach, Acadia). Historic New England:
   which Maine houses honor it is not confirmed; hold.
4. Unmatched attractions (`match: null`): Maine 8 (incl. Maine's First Ship, Bar Harbor Oceanarium; no addresses collected),
   NJ 3 new places with `_addr` (Cooper Gristmill, Museum of Early Trades & Crafts, Yogi Berra Museum; Yogi Berra address from a
   library page), Alberta Contemporary Calgary. These need full vetting and pins before they go in; otherwise skip.
5. Liberty Science Center: library pages say a library card gets $3 off or 10% off membership; not on LSC's own site. Label
   "Reduced" only if confirmed.

## Math and Health Ed record
`{"chip":"math"|"health","kind":"tag-existing"|"program"|"new-place","n","t","match","prog" (one public sentence),"ag","ct","sched","months","signup","src","checked","verify","_note"}`
- `tag-existing`: add the chip's topic to the matched place and show `prog` as a program line (like the homeschool `hsp` line).
- `program`: a recurring program at a place not on the site. Add only if the host place is worth listing (vet + pin), otherwise skip.
- `new-place`: one (MoMath, NYC, `nyc: true`, full fields).
- Map `chip` to whatever topic codes the Math and Health Ed chips use (they are not in the Dec 13 topic list; check the code).
- The owner counts chess, Lego, STEM and coding as Math. Broad science exhibits (Southworth Planetarium, Children's Museum MakerSpace,
  Liberty Science Center) are tagged math as a judgment call; noted in `_note`.
- 53 of 68 items are `verify` (mostly library pages that show one month and no cost; "Free" assumed for drop-in library programs).
  Publish non-verify items; recheck the rest on their cited pages, and drop anything not current.

## Doubts to settle (also in each `_note`)
- Maine: Rockland passes only from a June 2025 news story (Owls Head Transportation Museum rests on it). Mineral & Gem Museum pass
  is "free" at Yarmouth, "discounted" at Lewiston. Maine State Museum pass paused for renovation. Merrymeeting Adult Ed babysitting
  date already past (hold). "The Village" (Augusta pass) not identified.
- NJ: Turtle Back Zoo pass only from Roxbury, which says the 2025 tickets expired; hold. Morris County historic sites pass is
  seasonal (about Apr-Oct), not valid weekends at Morristown, and terms differ by library (2 adults + 2 or 3 kids). Kinnelon
  Public Library's own calendar only loaded as a Jan 2025 copy, so no Kinnelon clubs were added.
- Alberta: passes are rare; TELUS World of Science Edmonton pass has no EPL page (science centre annual report + a Sept 2026
  news story). Red Deer chess meetup is a general meetup, not a kids' club: suggest dropping. One "Stay Safe!" course name has its
  official exclamation mark.
- Leads not followed: Passaic County "See Passaic County Pass" (2 passes per participating library, up to 6 people; lists not yet
  published, seepassaiccounty.org). Maine libraries not reached: Bangor, Waterville, Kittery (list would not load), Cumberland,
  Gray, Farmington, Skowhegan, Orono, Presque Isle and smaller towns. NJ libraries not reached: Riverdale, Bloomingdale, Ringwood,
  Oakland, Sparta, Franklin Lakes (blocked), Ridgewood, West Caldwell.
- Not found anywhere in the three regions: a kids' math circle open now (Calgary/Edmonton university ones may be 2025 dates),
  public fire-safety education centres, kids' cooking classes in Red Deer.
