# Why go as quick bullets, plus the card and location box clean-up

For the PC session. Written December 22, 2026 (Eastern) by a cloud session. Branch: research/why-go-bullets-dec-22.
The owner finds "Why go" rough to read as a paragraph and wants a few quick bullets there, for every place. He also wants the card
icons larger and most of the chips gone.

The owner's rules for this session: read CLAUDE.md first. Back up AGENDA.md (node tools/agenda-backup.js) and only append to it. Make sure
no other session is running in the folder. Run node tools/check.js and publish only on All clear. If a server blocks or slows the PC,
tell him the same day.

## What's here
- bullets-maine.json, bullets-new-hampshire.json, bullets-north-jersey.json, bullets-alberta.json: 4,724 places (2,368 / 646 / 781 / 929),
  one per line. key is region|name|town (unique). wg is the list of bullets. wt is the local tip as the last bullet, only where it was
  reworded; with no wt the card uses tip as it is. was holds the ed and tip the bullets were written from.
- apply.js: puts wg and wt on each line of the four places.js files.
- card.patch: the card change and four one-line tool changes, already tried on main at 1b6a5d8.
- LOOKS-WRONG.md: originals that look wrong or out of date. Not part of this job; see the end.

ed and tip stay exactly as they are. Search, the small pop-up card, place pages, town pages, topic pages, page descriptions and the
homeschool page all still read them.

## 1. Apply the bullets
1. Bring this folder over: git fetch origin research/why-go-bullets-dec-22, then
   git checkout origin/research/why-go-bullets-dec-22 -- research/why-go-bullets-dec-22 (research/ is git-ignored, so unstage it after:
   git restore --staged research/why-go-bullets-dec-22). Never merge the branch into main.
2. git apply --3way research/why-go-bullets-dec-22/card.patch. If index.html has moved on, make the same small edits by hand:
   lapse(), whyHTML(), one line in detHTML(), three lines of CSS.
3. Do every other places.js change that is waiting first (hours, prices, parking, new listings), then run
   node research/why-go-bullets-dec-22/apply.js (dry run). It lists any place whose ed or tip has changed since, and any place with no
   bullets yet. Rewrite those few by hand in the same style: edit wg, wt and was in the JSON, or add a line for a new place.
4. node research/why-go-bullets-dec-22/apply.js --write, then node tools/check.js.

What the tool changes are for: build-list.js sends wg and wt to places-more.js, since only the open card uses them. set-field.js and
add-places.js learn the two field names. check.js lets a lapsing note (xt) sit on a list. Nine places have dated text that lapses by
itself, and apply.js gives their bullets matching xt rows, so "First Day Hike on January 1, 2027" goes away on January 2 in both.

apply.js also writes tools/why-go-checked.json, a short fingerprint of each place's ed and tip. Please add to check.js: a warning (not a
failure) that lists places whose fingerprint no longer matches, or that have ed and no wg. Otherwise somebody fixes a write-up later and
the card keeps the old bullets. Also add wg and wt to the fields that lint.js and link-tests.js read (join the list with a space), and
one line to CLAUDE.md: a change to ed or tip needs the same change in wg and wt.

### How the card draws them
Under Why go: a list, one short line each, 16px, about 7px between lines, a small dot in the region's color. The local tip is the last
bullet, with "Local tip" in bold at its start and a gold dot. "Did you know?" stays its own box after the list. No heading for the tip.
A place with no bullets shows its paragraph and tip as today. The bullets are linked as one text, so a place named twice links once.

If a card is opened before places-more.js has landed, it shows the paragraph for a moment and then the bullets. If that looks jumpy on a
slow phone, leave the section blank until MOREOK is true.

Size: places-more.js grows from about 507 to 732 KB zipped for Maine (New Hampshire 88 to 120, North Jersey 145 to 213, Alberta 130 to
207). It loads after the list is up, so the first screen isn't slower.

## 2. Closed and open card clean-up (all four sites, not in the patch)
Closed card (cardHTML):
- Drop the subject tags (tag tp, the wantT part). Keep Homeschool programs, Summer camps and Pick your own. Search and filters unchanged.
- Drop the drive-time chip wherever it repeats the drive time already in the card's top line.

Closed card icons (cardIcons, .cic):
- Restroom, wheelchair, stroller and dog go from 15px to about 21px, and picnic joins them (ICP.picnic, PRAC.picnic). Keep the labels for
  screen readers. Seven places have all five, so let the row wrap under the town at 320px.

Open card chips (glanceHTML): keep only ages, path surface (SURF) and "Light until". Drop Indoors/Outdoors, visit length, drive time,
Library pass, and restroom, stroller, wheelchair, picnic, free parking and dogs. The day planner keeps using vt and VISIT. Three things to
get right:
- **No dogs:** a place with dg "no" must still say so. 210 places have it, and 127 of them have no note, so the Dogs section never shows for
  them. Keep the red "No dogs" chip (or show the Dogs section with "No dogs." when there is no note).
- **Free parking:** about 880 places have the free parking tag and no "free" anywhere in their parking text, so the chip is the only place
  it says so. When freepark is set and pk doesn't say free, start the Parking & access line with "Free parking." (and show the line for
  the 17 of them with no pk at all).
- **Icons on an open card:** on phones the card opens as a sheet (fillSheet). Check that its header shows the icons, since the chips that
  repeated them are gone.

If nothing is left to show, glanceHTML should return "" so there's no empty gap.

## 3. The location box on the home banner (all four sites, not in the patch)
The owner finds a location icon at each end of the box confusing, and asked whether the arrow is widely understood.

1. **The X (.fclr) sticks out past the box.** It is 30px wide with a -34px left margin, but the 8px gap in .from pushes it back, so it ends
   4px outside. margin:0 6px 0 -44px puts it 6px inside the right edge and leaves the arrow button exactly where it is (-44 + 30 + 6 + the
   extra 8px gap = 0). Raise the padding-right in ".from:has(.fclr:not([hidden])) #fromIn" from 38px to 44px so the text stays clear. Add
   .fclr{position:relative} and .fclr::after{content:"";position:absolute;inset:-7px} for a 44px tap area; check that it doesn't
   overlap the arrow button. The 340px rule sets padding-right:6px on ".hero #fromIn", so make sure the X still has its room there.
2. **Remove the pin on the left (.floc).** Keep the label and its words for screen readers: give the label class="sr" and take out the svg.
   Then take back the room it had: padding-left:42px on #fromIn in the phone rules, in .hsloc #fromIn, and 38px in the 340px rule, all to
   about 14px; delete the .floc rules. On desktop the pin was a flex item, so check the box now lines up with the headline and the rows
   below. The tour points at #fromIn, not .floc, so it needs nothing.
3. **"Use my location" as the first row of the town list** (#fromList, renderFrom), with the arrow icon. Picking it does exactly what
   #geoBtn does; asking the browser for location still happens only then.
   - Show it when the box is opened with nothing typed. Drop it once letters are typed. Leave it out when there is no navigator.geolocation.
   - It must be a role="option" row that the arrow keys reach. enterFrom() returns early when the box is empty, so Enter on this row
     would do nothing unless that is changed. It also needs o.ll, which this row doesn't have.
   - The "Not listed? Type any Maine town or ZIP." line shows only when FOPTS===MCOM, so don't lose it by copying the list.
   - The first row shouldn't be highlighted on open when a town is already set; keep the highlight on that town.
4. .hsloc on the homeschool page borrows this same box (parkFrom / lendFrom), so check all three there too. The sister sites are built from
   index.html, so check that their builds' exact-match replacements still pass.

## 4. What to test
- Nobody has seen any of this in a browser: the cloud session had none that opens local pages. check.js gave All clear with the patch and
  all bullets applied, and a script drew all 4,724 cards' Why go sections with every place link still there (417 before, 417 after).
- At 320px, 390px and desktop, light and dark: Reid State Park (five lines, links), Randolph Public Library in New Hampshire (one bullet, no
  tip), Discovery Canyon in Red Deer (rules), High Point State Park in North Jersey, Patten Free Library, and a place with "No dogs".
- Bullets wrap under their own text, not under the dot. The gold tip dot shows on both themes.
- Location box: no town, a short town, a long one (Mount Desert Island towns, Old Orchard Beach), keyboard only, location refused.

## 5. Calls made while writing
- The tip often held several things. The most useful stayed as the tip, and closures, dog rules, hunting and booking moved up to bullets.
- 82 places, all dense with rules or prices, have five lines counting the tip. About 120 have just one, because the write-up holds one fact.
- Acreage, who owns or runs a place, and street names were dropped where they don't help a parent decide. They stay in ed.
- Chain stores and library branches with word-for-word the same write-up have word-for-word the same bullets.
- Bullets have no period at the end; the tip does.

## 6. Originals that look wrong
LOOKS-WRONG.md lists them by site. Don't fix them as part of this job unless the owner says so, except that dates about to pass suit the site's
own lapsing notes (xt). The first to look at are listed at the top of that file.
