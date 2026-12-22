# Missing prices, parking and hours

Researched December 21 and 22, 2026 from each place's own page or the public body that runs it, against data commit 227ed4b3. Nothing here is on the sites yet. This is also the hand-off.

| | Alberta | New Hampshire | North Jersey | Maine | All |
|---|---|---|---|---|---|
| Listings missing something | 254 | 147 | 120 | 485 | 1,006 |
| Answers found | 80 | 91 | 56 | 183 | 410 |
| Checked, nothing posted | 164 | 57 | 54 | 333 | 608 |
| Still open (listings) | 43 | 0 | 16 | 38 | 97 |

| File | What it holds |
|---|---|
| `ab.json` `nh.json` `nj.json` `me.json` | The answers: old value, new value, page read and the words it rests on. `none` means the pages were read and post nothing |
| `me-confirm.json` | 38 Maine listings marked unconfirmed that an official page confirms, with a few card fixes. Apply after `me.json`, with `--file me-confirm.json` |
| `me-not-confirmed.json` | 8 that should keep the flag, and why |
| `*-open.json` | Not settled. `blocked`: the site turned the reader away. `unread`: the page never opened |
| `*-flags.json` | Noticed along the way: closed, moved, pages that disagree, other card lines that look old |
| `me-not-started.json` | Empty: nothing left unstarted |
| `apply.js` | Puts the answers on by name and town. Skips any card changed since the research. Try `--dry` first |

## Steps
1. **Recheck a random sample** (about 15 per region) against the `page` in each row, and note the error rate. This has not been done.
2. Apply: `node tools/research-gaps-2026-12-21/apply.js reddeer`, then `nh`, `nnj`, `.`, then `. --file me-confirm.json`. Tried on a copy of main at 3d3c083e: 1,025 answers went on, 3 were skipped because the card had changed, and `check.js` said All clear.
3. By hand: Raymond Park (Auburn) is right as it is. Bashaw Minor Hockey was reworded today, so compare. Mount Apatite needs its hours ("Dawn to dusk, year-round").
4. `node tools/check.js`, preview, publish. Then `node tools/coverage-audit.js` to see what is left.

## Cards that need more than a filled field
- **Lincoln Woods Trail (NH):** closed from Highway 112 to the Osseo Trail junction through January 2027 unless lifted sooner. Parking, the bridge and the East Side Trail stay open.
- **Dr. Woods House Museum (Leduc):** closed to public tours, no reopening date.
- **Jordan Acres School Playground (Brunswick):** the school was torn down in 2018 and replaced by Kate Furbish Elementary. **Coffin School Playground:** no longer a school; check it's still open to families.
- **Wilton Free Public Library (Maine):** the link goes to the library in Wilton, Connecticut.
- **Lincoln Memorial Library (Lincoln, Maine):** its page says 21 West Broadway; the card says 29 Main Street, so the pin may be off.
- **Fort Kent Blockhouse:** state and card prices differ.

## Calls worth knowing
- A card says "Free" only where an official page does. Many town parks and playgrounds therefore say "No fee listed". Farms, lessons, leagues, shows and camps with nothing posted say "No prices listed", because the other wording could pass for free.
- Maine Coast Heritage Trust calls all its preserves free; the state says fees are generally not charged on Maine Public Lands. Those lines were used for each of their places.
- Older pages were used where nothing newer exists, and the card names the season: Innisfail Dolphins (2025), Sylvan Lake Blizzard and Keene Knights (2024), Lacombe Minor Hockey (2024–25).
- Weaker sources, flagged: Viking library parking (a 2022 town plan), Lambert Castle parking (a trail group's page), Prince's Island Park parking (a New Year's Eve notice), Cornelius Low House (an older heritage page).

## Look again in January
Canyon Ski Resort, Mayer Aquatic Centre, Ponoka Aquaplex, Michener Aquatic Centre, Sky Zone Wayne, Monster Mini Golf Fairfield and Edison, Little Falls Public Library, Big Valley and Cremona libraries. Their pages showed holiday weeks or schedules that end soon.

## Still open: what stopped the reader
- **Turned away by the site:** about 25 Alberta library sites, most Little League and small-club sites (Blue Sombrero, SportsEngine and similar). A normal browser may open them.
- **Facebook only:** Leisure Lanes (Ponoka), Northern Lanes, Rollerama, Stars & Strikes, Bridgton Twin Drive-In, Skylite Drive-In, Root & Bloom, three Alberta thrift stores.
- **Page-reading cap, not the site:** worth opening first.
  - Yellowhead library directory, for six Alberta libraries' hours: https://www.yrl.ab.ca/Member-Libraries/Member-Library-Directory
  - Bangor Pre-School Playtime fee: https://bangorme.myrec.com/info/activities/program_details.aspx?ProgramID=29188
  - Dead River museum: https://eustismaine.org/town-business/visit-eustis-maine/
  - Windham Little League: https://windhammaine.us/FAQ.aspx?QID=98
  - Woodland Park, Jefferson and Pequannock youth sports: http://www.wpnj.us/content/80/403/435/default.aspx , https://www.jeffersontownship.net/550/Recreation-Directory , https://www.peqtwp.org/DocumentCenter/View/15390/Summer
- **Innisfail Minor Hockey:** the 2026 fees may be in a Word file on the club's site that needs opening by hand.
