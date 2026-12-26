# Maine check before launch: fixes for one PC session

> **Run this through `tools/research-prelaunch-fixes-2026-12-25/HANDOFF.md` instead.** That job holds the current steps and counts for all four sets. What follows is still right on reasons, sources and open items.

Made December 25, 2026 from `main` at `2351b7195`. Nothing here is live and `main` was not touched.

**Read:** all 460 of the day's new listings (164 places, 170 events, 126 food rows), plus 96 changed cards and 79 food month changes. The live site was looked at on a phone-size and a computer-size screen, and the soonest events and shakiest picks were compared with their official pages.

**Result:** the new listings read well and the cards are not broken. The one thing that would embarrass the site on Monday is places that say Open while they are closed. Most of those are older ski hills and skating rinks, because it has been too warm for ice and snow.

`B` below stands for `tools/research-me-live-check-2026-12-25`. Type the full path.

## Do this before Monday, December 28

1. Finish and publish the North Jersey work first. Read `CLAUDE.md`, then `git pull`, `git status`, `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/me-live-check-dec-25`, then `git checkout origin/research/me-live-check-dec-25 -- tools/research-me-live-check-2026-12-25`.
3. Read these five pages again with `tools/read-page.js`, since they can change any day. If one has opened, drop or change its row in `B/card-fixes.json` first.
   - Mt. Abram: mtabram.com
   - Titcomb: titcombmountain.com
   - Sugarloaf tubing: sugarloaf.com, the snow tubing page
   - Maine Huts: mainehuts.org/trail-conditions-and-updates
   - Brunswick rinks: brunswickme.gov/463/Winter-Activities
4. `node B/apply-cards.js` (expect `fields changed: 76 skipped: 0`). It changes a field only if it still holds the value this was written against, and it is safe to run twice.
5. `node B/apply-code.js` (expect `edits made: 6 skipped: 0`).
6. `node tools/parking-hint.js --write`. It was not rerun after today's additions. None of the 60 new Maine cards with an exact pin and no parking information has the map's parking hint. It needs the map files on the PC.
7. `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.
8. In the preview: search "playground" from Augusta (Calumet Park and other 3-minute parks should lead), and open `#go=p171` at phone width (the drive time on the card should match the one in the list).

**Test result:** steps 4 and 5 were run on a copy of `main`. `check.js` ended `All clear. Preview, then publish.`, with all 914 search tests passing. Not run: step 6, and the new code in a browser.

## What the steps fix, most important first

### 1. Places that say Open and are closed (step 4)

| Card | Shows now | Official page says | Becomes |
|---|---|---|---|
| Brunswick Mall Ice Rink (p59), Lishness Hockey Rink (p61) | Open 7am–10pm; Open until dusk. Both are on the first screen from Brunswick | Closed, waiting for cold (town, 12/22) | Depends on the ice, check ahead |
| Coffin Pond (p54) | Open until dusk | Closed in winter except skating; rink closed | Winter: skating only, when there's ice |
| Mt. Abram (p171) | Open Dec 26, 27, 31, Jan 1–3 | Not opening Dec 26, no date set | Opening day not set, check ahead |
| Nezinscot Farm (p2602, new) | Open Dec 26 to Jan 3, Wed–Sun | Closed until Wednesday, January 13 | Closed through Jan 12 |
| Quoggy Jo (p1824) | Open 10am–4pm | Closed, no trails | Depends on the snow, check ahead |
| Stratton Brook Hut (p2568, new), Flagstaff Lake Hut (p1874) | "December 26 to March 14, open daily" | "We anticipate an opening of Thursday, December 31st" | Closed through Dec 30, with a note on the trails |
| Sugarloaf Snow Tubing (p1396) | Open Dec 26, closed Mon–Thu | Aiming for Dec 27, then daily | Planned hours by day, check ahead |
| Ben and Molly's Christmas Trees (p848) | Open Dec 26 and 27 | Last days were Dec 11–12 | Closed |
| Northern Solstice Alpaca Farm (p656) | Open every day | Only Dec 26–27 posted | Check ahead from Dec 28 |

The same wording goes on other natural-ice and natural-snow places whose pages gave no status: Goddard's Pond, Orland H. Blake pond, Dover-Foxcroft rink, Riverside in Portland, Pinnacle Park, Baker Mountain and Carter's. Left alone: Lee Twombly Pond (refrigerated), Waterhouse Center (its own page gives fixed hours), Bigrock and Lost Valley (Lost Valley says it opens December 26, conditions allowing).

Titcomb's note is stretched to January 10. Camden Snow Bowl gets the mountain's own guess, January 9.

### 2. Wrong hours

- **Anti-Gravity Complex (p2557, new):** weekday afternoons start at 3 pm Mon–Thu and 4 pm Fri in winter, not 5:30.
- **Ecology Center, Topsham (p2540, new):** closed all of December, so it says Closed rather than Check ahead. Hummer and Finestkind tree farms get the same.

### 3. Search and drive time (step 5)

- **"playground"** puts places with Playground in the name ahead of parks minutes away. Seen on the live site from Augusta: Waterville (27 min) comes first, then Brunswick and Rockland, and no Augusta park is in the first 20. Same from Lewiston, Farmington, Belfast, Greenville and Wilton. After the fix, a park in town comes first in all six. Only Maine's order changes.
- **"bowling"** from Lewiston put Just-In-Time (4 min) behind lanes 36 and 50 minutes away. It now comes first.
- **Shared links on a phone** open the card before the road times load, and the card keeps the straight-line guess. Mt. Abram said 1 hr 40 min on the card and 1 hr 34 min in the list. From Brunswick the guess is off by 10 minutes or more for 731 of 1,460 places within 90 minutes. Affects every site, and the fix covers every site.

### 4. School-year events shown in vacation week

Four after-school or school-year events would show December 28–30, though nothing official says they run that week. The fix skips that one date for each: Mechanic Falls story time (Dec 28), Cary Library LEGO Club in Houlton (Dec 29), and the LEGO clubs at Libby Library and on Islesboro (Dec 30).

### 5. Small things in the same script

- 36 dog notes that say the same thing twice ("Dogs welcome. Pets are permitted").
- One card filed under "Swan's Island" while four use "Swans Island", which split the town in two on the All places page.

## Edge cases, for the owner to know about

- **Quarry Road's free ski day, Monday December 28:** still on its calendar, but it needs snow and no conditions report could be read. Look again on December 27.
- **Snowshoe walk to Flagstaff Lake Hut, January 3:** depends on the huts opening on time.
- **Spruce Mountain, Jay:** the card says opening day is December 26. No news could be read either way.
- **Cary Library LEGO Club:** its source page no longer mentions it. Take it off if the next check finds nothing.
- **Littles Library Hour, Eastport:** rests on a tourism page; the library's own page is silent.
- **Islesboro library:** the basement kids' room is closed until further notice for renovation. Its two clubs may have moved.
- **Skowhegan open gym and Mighty Movers, Houlton open rec:** no vacation-week change posted, so they were left up.
- **Three events sit at places marked closed that day**, and the events are right: SKI4LIFE at Quoggy Jo on Mondays, Friday climbing at Camp Beech Cliff, and LEGO League at Princeton library, which starts at the library's posted closing time.
- **Not posted anywhere:** New Year's Eve and Day hours for Just-In-Time, SugarBowl, Western Maine Play Museum, the UMF rec center and Lisbon Library.

## Can wait for January

- 303 of Maine's cards read "[address]. We've checked but nowhere official lists this information." It can sound as if the address is in doubt. "Parking: we've checked..." would fix it, but that sentence is the owner's own, so ask.
- "plantation" is lower case in seven towns and capitalized in two (Kingsbury, Lincoln). The town list and page addresses depend on it, so do it in a quiet week.
- Two web links go to odd pages: Blanchard Park (a town report PDF) and Greene Recreation Trails (a news list).
- Farmington Fair is filed as a market; other fairgrounds are filed under arts.
- The same name-beats-distance problem shows more weakly for climbing wall, disc golf, petting zoo and skatepark. A general fix was tried three ways and each broke 7 to 23 search tests.

## Checked and fine

About 45 events and series, and about 20 places, matched their official pages. No duplicates among the 164 new places. The boat wording, approximate-pin notes, event days and tone all looked right.

## Sites that refused or could not be read

- Refused automated reading: harborhousemdi.org and bbhlibrary.org.
- Could not be read: class guides posted as PDFs by the Damariscotta and Boothbay YMCAs, Skowhegan's winter guide (pictures only), and Quarry Road's conditions table.
- mainefarmersmarkets.org shows a brief automatic check, then loads.
