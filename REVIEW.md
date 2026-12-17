# Monthly place review

A scheduled cloud task runs this once a month. It re-checks places whose details may have gone stale and proposes updates as a pull request. **Nothing goes live until the owner merges the pull request.** Never merge it yourself, and never push to `main`.

## 1. Which places are due

Every place in `places.js` has a `checked:"YYYY-MM-DD"` field (the date it was last confirmed). A place with no `checked` date is due now. Skip any place that has a `same:` field: it is a duplicate the site hides.

Places whose details change often are checked more often. A place is due if any group it fits says so; count it under the first group (by number) that makes it due.

| Group | Which places | Due when |
|---|---|---|
| **1. Past dates** | Its `hs`, `ct` or `hsp` names a specific date (such as "Dec 12", "Jan 4–8 2027" or "fall 2026") that is now in the past | Now, whatever its `checked` date |
| **2. Scheduled** | `f` includes `sched` or `hsprog`, or it has an `hsp` field, or `ty` is `lesson`, `arts` or `group` (classes, clubs, shows, homeschool groups and co-ops, homeschool programs: terms and dates change all the time) | 1 month after `checked` |
| **3. Season about to turn** | `m` is a month range (such as `"5-10"`) rather than `"all"`, and next month is the first month of its season, or this month is the last | Now, if `checked` is more than 1 month old |
| **4. Steady, year-round outdoors** | `ty` is `trail`, `beach`, `play` or `library`, and `m` is `"all"` | 6 months after `checked` |
| **5. Everything else** | Museums, farms, rinks, pools, historic sites, attractions, volunteering | 3 months after `checked` |

**At most 200 places per run.** Take the due places in group order (1 first, then 2, and so on), oldest `checked` date first within each group. If more are due, the rest wait for next month: say how many in the pull request, by group.

When you re-check a group 1 place, also remove or update the past date so visitors never read about an event that has already happened. For example, drop a show that has ended, or change "Dec 8 and Jan 12 meetings" to "Jan 12 meeting". If the source gives the next date, use it.

If nothing is due, stop: no branch, no pull request.

## 2. How to check a place

Use only the place's **official sources**: the URLs in its `src` array and its `web` field (the organisation's own site, or the government or land-trust page that manages it). Do not use review sites, maps listings or social media as evidence. Fetch each page once; don't crawl the whole site.

Check these fields against what the official source says today:

- `hs` (hours as people read them) and `h` (hours in machine form; the format is documented at the top of `places.js`). Keep the two in agreement.
- `m` (months in season)
- `ct` (cost text), `kc` (kid price in $), `ac` (adult price in $)
- `hsp` (homeschool programs: dates, ages, prices, how to register)
- `web` (if the site has moved)
- `vt` (visit length in hours): when the official page states how long a visit, tour, show or loop takes at the place, record it in `vt`. Don't estimate.
- `surf` (path surface: `paved`, `gravel`, `boardwalk`, `rough` or `mixed`, outdoor places only): set or correct it only when the official page describes the walking route itself. Never change the `stroller` flag because of it.

Leave `ts` (the NOAA tide station a listing reads) alone; it is set from the pin, not from the official page.

Leave `ed`, `tip`, `pk`, `tp`, `ll` and the other descriptive fields alone unless the official source shows they are now plainly wrong (for example, the place has moved).

## 3. What to change

- **Confirmed and unchanged:** set `checked` to today's date. Nothing else.
- **Confirmed and changed:** update the fields, set `checked` to today, and put the page(s) you used in `src`.
- **Couldn't confirm** (site down, page gone, hours not published, sources disagree): change nothing and leave `checked` as it is, so the place is tried again next month. List it in the pull request.
- **Seems to have closed for good:** do not delete it. Change nothing and list it at the top of the pull request for the owner to decide.

Keep `places.js` exactly in its current format: one place per line, the same field names and order, UTF-8, no reformatting of lines you didn't change. Apart from the events step below, don't edit any other file.

## 4. The pull request

- Branch: `review/YYYY-MM` (this month).
- Title: `Place review: Month YYYY` (for example "Place review: March 2027").
- Body, in this order:
  1. **Possibly closed** (if any): place, what you found, source link.
  2. **Changed**: for each place, each field as old → new, with the source link. Plain words; the owner reads this on a phone.
  3. **Couldn't check**: place and why.
  4. **Confirmed unchanged**: just a count, plus the place names in a collapsed `<details>` list.
  5. **Still due**: how many places are waiting for next month, if any.

## 5. Events (both regions)

Events live in `events.js` (Maine) and `reddeer/events.js` (Central Alberta), one per line; the fields are explained at the top of each file. Run `node tools/upkeep.js` first: it lists what's due.

- **New events:** run `node tools/events-scan.js` (and `reddeer`). For each candidate worth listing, open its official page, confirm day, time, ages, cost and registration, and add it with `tools/add-events.js` (host must be a live place). Skip adult-only programs and one-off closures. Hosts without a feed (see `--probe`) get checked by hand from their own events page.
- **Library events are free:** give an event hosted at a library `ct:"Free"` unless its own page shows a fee. Storytime, LEGO, crafts and the like count as free even when the page doesn't say so. (A plainly free `ct` shows a FREE tag on the site.)
- **Finished events:** run `node tools/upkeep.js --prune` to remove events whose dates are all past. (The site already hides them; this keeps the files tidy.)
- **Repeating events ending within 30 days** (a term or season ends): check the event's `web` page. If the next term is posted, extend `until` or add the new dates, and set `checked`. If not, leave it; it will drop off on its own.
- **Events not checked in 2 months:** confirm day, time, ages and cost on the official page, then set `checked` to today. If it has been cancelled, remove the line. At most 30 events per run, oldest `checked` first.
- Same rules as places: official pages only, never guess a time or price, no research notes in visible text, no exclamation marks.
- Run `node tools/check.js` before opening the pull request; it must say "All clear".
- Add an **Events** section to the pull request body: removed, extended, changed (old → new with link), couldn't check.
