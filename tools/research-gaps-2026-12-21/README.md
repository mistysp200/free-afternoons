# Missing prices, parking and hours: paused December 22, 2026

Research only. Nothing here is on the sites yet. Read against data commit 227ed4b3.

**Read so far:** 909 of 1,006 listings: all of Central Alberta (254), New Hampshire (147) and North Jersey (120), and 388 of Maine's 485.
**Left:** the 97 in `me-not-started.json`, all Maine. Pick up there, following `BRIEF.md` (its /tmp paths were one session's; use your own).

| File | What it holds |
|---|---|
| `ab.json` `nh.json` `nj.json` `me.json` | The answers: old value, new value, page read and the words it rests on. `none` means the pages were read and post nothing |
| `*-open.json` | Not settled: `blocked` = the site refused the reader or shows it only as a picture; `unread` = not finished (the 97 are in here too) |
| `*-flags.json` | Things noticed along the way: closed, moved, pages that disagree, other card lines that look old |
| `me-not-started.json` | The 97 to do next |
| `apply.js` | Puts the answers on by name and town. Skips any card changed since the research. Try `--dry` first |

## Before applying
1. **Not done yet:** the random recheck against sources, and a test of `apply.js` with `check.js` on a scratch copy (only a dry run on a partial Alberta file so far). Do both first.
2. Pages were read December 21 and 22. Holiday-week hours were kept off cards where noticed; hours dated December 2026 need a fresh look in January (Canyon Ski Resort, Mayer Aquatic Centre, Ponoka Aquaplex).
3. Weak answers to change to "No fee listed": Pennings Farm and Morristown Wildcats (NJ). For places that clearly sell something (farms, lanes, lessons, leagues), "No prices listed" reads better than "No fee listed", which could pass for free.
4. Listings that need more than a filled field: Lincoln Woods Trail NH (closed through January 2027), Dr. Woods House Museum in Leduc (closed to tours), Jordan Acres School playground in Brunswick (school torn down), Wilton Free Public Library ME (link goes to Wilton, Connecticut), Lincoln Memorial Library ME (address may be wrong).
