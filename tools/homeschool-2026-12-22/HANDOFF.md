# Homeschool page: subject links and "Your year at a glance" (all four sites)

Branch `feature/homeschool-subjects-year-dec-22`, two commits on top of main 227ed4b3a:
1. the feature (source files only)
2. this note (don't merge it; the site doesn't need it)

## Merge and publish
1. Back up AGENDA.md first: `node tools/agenda-backup.js`
2. `git fetch origin` and `git log --oneline -2 origin/feature/homeschool-subjects-year-dec-22`
3. `git cherry-pick <feature commit>` (the older of the two, "Homeschool page: subject links to places and a year at a glance"). Cherry-picking it alone leaves this note out.
4. `node tools/check.js`. **Required:** the commit holds source files only, so the script fingerprint in index.html is stale and the page's script won't run until this rebuilds it. It also rebuilds the static search copies (homeschool.html on all four sites).
5. Look at the four pages (list below), then publish on All clear.

Source files touched: `index.html`, `homeschool.js`, `nh/homeschool.js`, `nnj/homeschool.js`, `reddeer/homeschool.js`, `tools/build-hspage.js`.
Rebuilt by check.js: `index.html` (fingerprints), `homeschool.html`, and `index.html` + `homeschool.html` in `nh/`, `nnj/`, `reddeer/`. No places, events, food or database changes.
If a built file conflicts, take main's version and run check.js again.
index.html changes sit in three spots: one CSS line at `#results>.achips`, the HSR CSS near `.hsfh`, and the "Homeschool Resources" script block near the end.

## How it works
- In homeschool.js text, `[places](#subj:math)` draws "· 71 places": the count comes from places.js, the link opens Places on that subject. Several topic keys work too: `#subj:hist-ind-geog`. No matching places, no link. An unknown key stops the build.
- `/#subj=mest` (also under /nh/, /nnj/, /reddeer/) opens Places on that subject, any day, any distance, so the list total equals the count on the page. The address stays until a filter changes. Leaving the homeschool page records the section, so Back returns to it.
- A law section can carry `sub: [lead line, [items]]`, a subject list under it.
- `year: { lead, items: [[when, text, sources, [last day, text from then on]?]] }` draws "Your year at a glance" on Start here, linkable as `#start:year`. The two dated Alberta lines switch to undated wording after June 22 and June 28, 2027.

## Choices made
- **Maine** has the only legal subject list, so its ten subjects are linked in place in The law, section 3.
- **New Hampshire and New Jersey** require no subject list, so their list is introduced with "If you plan by subject, these places can help". **Alberta**'s sits under "The schedule of outcomes".
- NH and Alberta use topic tags for the broad subjects (science = engineering, geology, space, marine, ecology, animals, botany, the same grouping as tag-core.js). Those links show several filter chips on arrival.
- Maine "Is there testing?" reworded. It said "Not in your first year", but the DOE page asks for the prior year's assessment with every September 1 filing after the first notice, the first year's included.
- Two small fixes the links exposed: "Clear all" beside the chips was white on cream, and a section heading opened by a link got a black focus ring.

## Sources read Dec 21, 2026
maine.gov DOE requirements page, 20-A §5001-A, homeschoolersofmaine.org portfolio page, College Board AP homeschool page, RSA 193-A, 193:1, 193:1-c, nj.gov homeschool FAQ and athlete health page, alberta.ca home education page, 2026-27 PAT schedule and bulletin, 2026-27 diploma schedule.

## Left out
- Alberta "notify by Sept 30": alberta.ca says the program must be accepted before September 30 and isn't funded after September 29, so the page says September 29.
- Alberta "answers within 15 school days" and diploma registration deadlines: kings-printer.alberta.ca was down for maintenance and the bulletin's date table couldn't be read.
- NH Department of Education pages refused the cloud browser, so every NH line rests on the statutes.
- Maine's home-education convention date (already on the Advice tab).

## Checked
- check.js: All clear on main 227ed4b3a plus the feature commit.
- Scripted page test (jsdom), all four sites: static copy matches the live page, counts match the lists on a fresh load and with a town saved, Back and forward, an unknown key, in-page links, no script errors.
- Real browser: all four sites at 375 px wide, both the year block and the subject lists; desktop for Maine, Alberta (year) and NH (subject landing); the Maine link and Back.
- Not checked: a real phone, dark mode, signed-in pages.

## Look at before publishing
/homeschool#start:year, /homeschool#law:3 (tap Maine studies, then Back), /nh/homeschool#law:3, /nnj/homeschool#law:3, /reddeer/homeschool#law:5

## Found, not changed
New Hampshire's subject tags are incomplete: its Filters show Science 4 and Physical Education 14, and most subjects are missing, because tools/tag-core.js gives NH only Math and Health. Fix: in its ORDER line change `dir === "nnj"` to `(dir === "nnj" || dir === "nh")`, then `node tools/tag-core.js nh --write` and check.js. A dry run gives Science 244, Social Studies 207, PE 208, English 228, Fine Arts 59, Library Skills 221, Math 39, Computer Skills 11. NH's law section 3 could then use the plain subject keys.
