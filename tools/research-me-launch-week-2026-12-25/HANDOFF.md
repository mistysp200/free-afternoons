# Maine launch week: events Dec 26 to Jan 4, and New Year's Eve library hours

> **Run this through `tools/research-prelaunch-fixes-2026-12-25/HANDOFF.md` instead.** That job holds the current steps and counts for all four sets. What follows is still right on reasons, sources and open items.

Made December 25, 2026 in the cloud, on branch `research/me-launch-week-dec-25`. That branch starts from this morning's `research/me-live-check-dec-25`, so it holds BOTH hand-offs and one PC card can apply both. Nothing here is live and `main` was not touched.

`B` stands for `tools/research-me-launch-week-2026-12-25`, `A` for `tools/research-me-live-check-2026-12-25`. Type the full paths.

## One card, both hand-offs, live before Monday, December 28

1. Finish and publish the North Jersey work first. Read `CLAUDE.md`, then `git pull`, `git status`, `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/me-launch-week-dec-25`, then `git checkout origin/research/me-launch-week-dec-25 -- tools/research-me-live-check-2026-12-25 tools/research-me-launch-week-2026-12-25`.
3. Do step 3 of `A/HANDOFF.md` (five pages to read again), plus these with `tools/read-page.js`. If one has changed, edit its row in `B/fixes.json` first.
   - Black Mountain: skiblackmountain.org/mountain-report
   - Quarry Road: quarryroad.org/conditions (the table is an embedded sheet, so use a browser look if the reader shows none)
   - Saddleback: saddlebackmaine.com/mountain-report
   - Windham library: www.windham.lib.me.us (Dec 31 hours "to be announced")
4. `node tools/events-scan.js maine --check`. The PC can read many library calendars that turned the cloud away; the list under "Not settled" says which listings to look for.
5. `node A/apply-cards.js` (expect 76 changed), `node A/apply-code.js` (expect 6), then `node B/apply.js` (expect `fields changed: 43 already right: 0 skipped: 0`). Run them in that order. All are safe to run twice.
6. `node tools/add-events.js events.js places.js B/new-events.json` (expect `added 2`; after Dec 31 it adds none).
7. `node tools/parking-hint.js --write` (from the first hand-off), `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.

**Test result:** steps 5 and 6 were run on a copy of `main` at `2351b7195`. `check.js` ended `All clear. Preview, then publish.` Not run: steps 4 and 7's parking hint, and nothing was looked at in a browser.

## What it fixes, soonest first

| Date | Listing | Was | Now |
|---|---|---|---|
| Sat Dec 26 | Black Mountain of Maine, Rumford | Open | Closed. "We won't be opening on Dec 26th as planned"; no new date |
| Dec 26 to Jan 1 | Snow Tubing at Black Mountain | On every day | Taken off until Jan 2 at the earliest |
| Sat Dec 26 | Candy Cane Hunt, Saddleback | 8:30 am, whole mountain | 10:30 am, Smelt Streamer trail |
| Sat Dec 26 | Dorcas, Wayne and Turner libraries | Open | Closed |
| Dec 26 to Jan 3 | Quarry Road Trails | Open 8 to 9 | Thin snow, check the trail report first |
| Dec 26 to Jan 10 | Bigrock, Lost Valley, Spruce Mountain (Jay) | Open | Planned or depends on snow, check ahead |
| Mon Dec 28 | Quarry Road free ski day | No warning | Still on; asks families to check conditions |
| Tue Dec 29 | Winter Star Party, Quarry Road | 7 to 9 pm | Same, and says the page also mentions 5 pm |
| Tue Dec 29 | Yarmouth library | Until 7 | Closes at 5. The 5:30 bingo still runs |
| Wed Dec 30 | Bates vs. Saint Joseph's, Lewiston | 7 pm | 3 pm, on both schools' schedules |
| Wed Dec 30 | Story time, Umberhine library, Richmond | On | Off for school vacation |
| Wed Dec 30 | Windham library games | Shown twice | Shown once |
| Thu Dec 31 | Thoughtful Thursdays, Lithgow library, Augusta | On | Off that day for party prep |

Also: three blurbs corrected (Lincoln story time named Dennysville; a USM game at 5:30 pm was "lunchtime-friendly"; Robots Galore was an "evening" at 2 pm), Volta Climbing's holiday hours, and the Cutler library's hours (Tue and Wed 9:30 to 5, Thu 9:30 to 1:30, on both the town's and the library's pages).

**Two events added:** Rockland library's Happy Noon Year's Party (Dec 31, 11 am) and L.L.Bean's New Year's Eve in Freeport (Dec 31, 5 to 9 pm).

## Libraries on Thursday, December 31

Of 229 Maine library cards, 53 already had something for Dec 31 and 32 are shut on Thursdays. The other 144: 129 were read this time, and 15 were read on Dec 23 and said nothing of the day.

- **Closed:** Portland (all locations), Lovell, Winslow, Norridgewock.
- **Shorter:** Yarmouth, Southwest Harbor and Gouldsboro (Dorcas) close at 1 pm; Liberty 10 to 1; Unity and Guilford close at 2; Waterville at 3; Gardiner at 3:30; East Waterboro at 4.
- **Regular hours, said so:** Gray. Nothing to change.
- **Partly known:** York says "limited hours" with no times. Windham says "to be announced".
- **Homeschool Hub, Waterville:** no session; back January 7.
- **Probably regular:** 23 libraries post their holiday closings and leave Dec 31 out, among them South Portland, Freeport, Ellsworth, Kennebunk, Belfast, Lithgow, Gorham and Bar Harbor. Cards left alone, since a missing notice proves nothing.
- **Unknown:** the rest say nothing readable. A phone call is the only quick way to settle most of them.
- **Jan 1 closings added:** Waterville, Vinalhaven, Lovell, Norridgewock.

Every row is in `B/libraries-read.json`.

## Events: how sure

305 listings fall on these ten days. About 250 are on, 67 of those by a weekly pattern with nothing against it rather than a dated entry. 41 could not be settled. Every row is in `B/events-read.json`.

### Not settled
None of these showed a sign of being off. Look for them in step 4.
- **Auburn library (7):** movie Dec 28, LEGO Club Dec 28, Parachute Play Dec 29, Toddler Toy Bin Dec 31 and Jan 2, Countdown to 2027 Dec 31, Read to a Dog and Tiny Tunes Jan 4
- **York library (4):** Preschool Storytime Dec 29, Little Movers and Noon Year's Eve Party Dec 31, Canine Cuddles Jan 2
- **Falmouth (3):** story time and Construction Club Dec 29, Countdown to Noon Dec 30
- **Kennebunk (3):** Family BinGLOW Dec 29, Family Fun Play Dec 31 (overlaps the pajama party), Monday Storytime Jan 4
- **Cary Library, Houlton (3); Skidompha, Presque Isle, Norway and Millinocket (2 each)**
- **One each:** Curtis story time Dec 31 (its page now starts January 7, so take the date off if the calendar doesn't show it), Dyer, Brewer Dec 30, South Berwick, Wells, Casco Jan 3, Windham Nurturing Playtime Dec 29, Cape Elizabeth playgroup
- **Not libraries:** The Grinch at Penobscot Theatre, NyteWalk at Moon Lantern Forest, the Seashore Trolley model railroad, Night of Lights in Fryeburg, The Underground in Northeast Harbor

### Look again on Sunday, December 27
- Quarry Road's conditions, for the free ski day on Monday. On Dec 25: all trails closed for the day, 0 of 3 downhill runs open, "should have some level of skiing by Saturday afternoon".
- Black Mountain's report. If tubing opens, put its Dec 28 to Jan 1 dates back.
- Saddleback, closed Dec 25; it expected to ski Dec 26. Cookies, s'mores and fireworks don't need snow.
- Windham library's Dec 31 hours (Dec 29 is likelier).
- Maine Huts (snowshoe walk Jan 3), Lost Valley's WinterKids day (Jan 3), Quoggy Jo's SKI4LIFE (Jan 4) and Bigrock's Sunday lessons all need snow.

## Edge cases and calls made

- **Umberhine:** its rule is "will not meet when school is closed". The school calendar couldn't be read, so vacation week is assumed. The same rule would skip Feb 17 and April 21.
- **Norridgewock:** the notice covers all town departments; the library isn't named.
- **Waterville, Dec 31:** 3 pm comes from the children's December calendar, whose Dec 24 hours were wrong, so the card adds "check ahead".
- **Portland:** the notice prints "December 31" with no year, beside this week's Dec 26 one.
- **Spruce Mountain, Jay:** no news on its site; marked "depends on the snow" because Rumford and Farmington are both waiting.
- **Rangeley wagon rides, Dec 31:** Saddleback's page says 4 pm. The card's 5 pm came from Rangeley's own chamber calendar, so it stays.
- **New Gloucester's two story times (Dec 29, 30):** the library's vacation list names crafts those days. Left on.
- **Black Mountain's tubing table** says "closed for the season", which looks left over from spring.

## Noticed, not changed

- Brownville library: the town page says Thursday 3 to 9; the card says noon to 7. Neither is dated.
- Peabody library, Jonesport: its page shows no Tuesday hours; the card does.
- Caribou, China and Bethel libraries each post two different sets of hours.
- Possible additions: Dog Ears reading hour, Brewer library, Dec 30, 3:30 to 5 (sign up by phone); Game On, North Berwick library, Dec 29, 2 to 3:30 (ages not given).

## Sites that turned the cloud away

- Robots rules: auburnpubliclibrary.org (events), yorkpl, dyersaco, ricepl, portlandme and falmouth at librarycalendar.com, thomas-me.whofi.com, fryeburgrec.com, 19620.rmwebopac.com, tickettailor.com (date picker only)
- Blocked or behind a check: trolleymuseum.org, pimainelibrary.org and bigrockmaine.com (browser check), kennebunklibrary.assabetinteractive.com, frenchmanbaylibrary.wixsite.com
- Already on the list and not opened: skidompha.org, norwaymemoriallibrary.org, penobscottheatre.org, harborhousemdi.org, bbhlibrary.org, lostvalleyski.com
- business.rangeleymaine.com is on the PC's refused list and was read once by mistake; not opened again.
- `refused-hosts.json` is unchanged, since these reads didn't come from the PC.
