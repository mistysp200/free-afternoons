# Missing prices, parking and hours

Research only. Nothing here is on the sites yet. Read against data commit 227ed4b3.

**Read:** all 1,006 listings that lacked a price, parking or hours, on December 21 and 22. What could not be settled is in the `-open.json` files. A second try at those, and at listings still marked unconfirmed, follows on this branch.

| File | What it holds |
|---|---|
| `ab.json` `nh.json` `nj.json` `me.json` | The answers: old value, new value, page read and the words it rests on. `none` means the pages were read and post nothing |
| `*-open.json` | Not settled: `blocked` = the site refused the reader or shows it only as a picture; `unread` = not finished |
| `*-flags.json` | Things noticed along the way: closed, moved, pages that disagree, other card lines that look old |
| `me-not-started.json` | Empty: nothing left unstarted |
| `me-confirm.json` | Maine listings marked unconfirmed that an official page confirms, with a few card fixes. Apply after `me.json`, with `--file me-confirm.json` |
| `me-not-confirmed.json` | The ones that still can't be confirmed, and why. Leave the flag on |
| `apply.js` | Puts the answers on by name and town. Skips any card changed since the research. Try `--dry` first |

## Before applying
1. **Not done yet:** the random recheck against sources, and a test of `apply.js` with `check.js` on a scratch copy (only a dry run on a partial Alberta file so far). Do both first.
2. Pages were read December 21 and 22. Holiday-week hours were kept off cards where noticed; hours dated December 2026 need a fresh look in January (Canyon Ski Resort, Mayer Aquatic Centre, Ponoka Aquaplex).
3. Farms, lessons, leagues, shows and camps with nothing posted say "No prices listed", because "No fee listed" could pass for free.
4. Listings that need more than a filled field: Lincoln Woods Trail NH (closed through January 2027), Dr. Woods House Museum in Leduc (closed to tours), Jordan Acres School playground in Brunswick (school torn down), Wilton Free Public Library ME (link goes to Wilton, Connecticut), Lincoln Memorial Library ME (address may be wrong).
