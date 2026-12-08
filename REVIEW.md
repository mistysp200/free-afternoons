# Monthly place review

A scheduled cloud task runs this once a month. It re-checks places whose details may have gone stale and proposes updates as a pull request. **Nothing goes live until the owner merges the pull request.** Never merge it yourself, and never push to `main`.

## 1. Which places are due

Every place in `places.js` has a `checked:"YYYY-MM-DD"` field (the date it was last confirmed). A place with no `checked` date is due now.

| Kind of place (`ty`) | Re-check every |
|---|---|
| `trail`, `beach`, `play` (trails, preserves, state parks, beaches, playgrounds) | 6 months |
| everything else (museums, farms, classes, rinks, libraries, arts, attractions, swimming, historic sites, volunteer) | 3 months |

A place is due when today is at or past its `checked` date plus its interval.

**At most 120 places per run**, oldest `checked` date first. If more are due, the rest wait for next month: say how many in the pull request.

If nothing is due, stop: no branch, no pull request.

## 2. How to check a place

Use only the place's **official sources**: the URLs in its `src` array and its `web` field (the organisation's own site, or the government or land-trust page that manages it). Do not use review sites, maps listings or social media as evidence. Fetch each page once; don't crawl the whole site.

Check these fields against what the official source says today:

- `hs` (hours as people read them) and `h` (hours in machine form; the format is documented at the top of `places.js`). Keep the two in agreement.
- `m` (months in season)
- `ct` (cost text), `kc` (kid price in $), `ac` (adult price in $)
- `hsp` (homeschool programs: dates, ages, prices, how to register)
- `web` (if the site has moved)

Leave `ed`, `tip`, `pk`, `tp`, `ll` and the other descriptive fields alone unless the official source shows they are now plainly wrong (for example, the place has moved).

## 3. What to change

- **Confirmed and unchanged:** set `checked` to today's date. Nothing else.
- **Confirmed and changed:** update the fields, set `checked` to today, and put the page(s) you used in `src`.
- **Couldn't confirm** (site down, page gone, hours not published, sources disagree): change nothing and leave `checked` as it is, so the place is tried again next month. List it in the pull request.
- **Seems to have closed for good:** do not delete it. Change nothing and list it at the top of the pull request for the owner to decide.

Keep `places.js` exactly in its current format: one place per line, the same field names and order, UTF-8, no reformatting of lines you didn't change. Don't edit any other file.

## 4. The pull request

- Branch: `review/YYYY-MM` (this month).
- Title: `Place review: Month YYYY` (for example "Place review: March 2027").
- Body, in this order:
  1. **Possibly closed** (if any): place, what you found, source link.
  2. **Changed**: for each place, each field as old → new, with the source link. Plain words; the owner reads this on a phone.
  3. **Couldn't check**: place and why.
  4. **Confirmed unchanged**: just a count, plus the place names in a collapsed `<details>` list.
  5. **Still due**: how many places are waiting for next month, if any.
