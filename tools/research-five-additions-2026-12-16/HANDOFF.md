# Hand-off: five additions (daylight, tides, visit time, path surface, last checked)

This is your first prompt. Read CLAUDE.md first. Opus is the right model: it is card and trip-page code on all three sites plus about 700 small data edits that each need a read.

Run this after the winter and indoor places are applied. One session in this folder at a time.

## Why

Ryan asked for five things on every place, on all three sites: how long the light lasts, the tide, how long to allow, whether a stroller will manage the path, and when the listing was last checked. A cloud session did the research on Dec 15 and 16, 2026. Nothing on the live sites, the main branch or the database was changed. This branch holds only this folder.

## What is already on the sites (checked in index.html at 6c57dcf)

| Addition | Already there | Missing |
|---|---|---|
| Last checked | Full listing shows "Details last checked Dec 15, 2026" from `checked` (`fmtChk`, in `detHTML`). Every live place has a date. | Nothing required. See step 5. |
| Visit time | `vt` (hours) shows an "About 2 hr" chip in `glanceHTML`. `VISIT` by-kind table feeds the day sketch only. | Only 29 places have `vt` (ME 18, NJ 3, AB 8). |
| Stroller | `stroller` flag shows "Stroller friendly" (`PRAC`, `cardIcons`). On 136 places (ME 84, NJ 17, AB 35). | No word on the surface itself. |
| Tides | `loadTides()` reads one station, Portland 8418150, for every `tide`-flag place. `lowTides()` shows low tides on trip pages only. Footer credits NOAA. | The right station per place, high tide, and tides in the full listing. Nothing in NJ. |
| Daylight | Trip-page weather line shows sunset from open-meteo, 16 days out at most. | Sunset on the listing, for any date. |

## Counts

| | Maine | North Jersey | Alberta |
|---|---|---|---|
| Live places | 1,811 | 441 | 553 |
| Outdoor or both (get daylight) | 1,432 | 313 | 346 |
| Tide stations to apply | 206 | 4 | 0 |
| Tide places to leave until Ryan says | 6 | 3 | 0 |
| Surface leads to read | 391 | 50 | 58 |
| of those, one clear surface | 310 | 35 | 53 |
| Visit-time leads to read | 21 | 3 | 7 |
| Already have `vt` | 18 | 3 | 8 |
| Already dated `checked` | all | all | all |

## Files in this folder

- `sunset.js`: tested sunset function, no network.
- `noaa-stations.json`: 132 NOAA tide prediction stations (id, name, lat, lon, harmonic or subordinate), read from tidesandcurrents.noaa.gov on Dec 15, 2026.
- `tides-me.json`, `tides-nj.json`: one row per place with `tier`, `why`, nearest `station`, `km`, and the `next` nearest.
- `surface-leads-{me,nj,ab}.json`: wording about the path that is already in our own listing text, with a snippet.
- `visit-leads-{me,nj,ab}.json`: visit-length wording already in our own listing text.
- `sample-60-official-pages.json`: what 60 official pages said (20 per site). Leads, not ready data.
- `lead-counts.json`: the counts above.

Match rows to places by name (`n`) plus town (`t`).

## Steps, in order

### 1. Daylight: "Light until 4:05 PM"

- Copy `sunsetUTC(lat, lon, y, m, d)` from `sunset.js` into index.html. Checked here: Portland, Dec 16, 2026 gives 4:05 PM.
- Show it for places where `s` is `out` or `both`, using `p.ll` and the date the visitor has picked (today by default).
- Where: one chip in `glanceHTML` in the full listing, and on trip pages for the trip's date. On trip pages it replaces the open-meteo sunset in the weather line, so every date gets one. Leave the collapsed card alone.
- Wording: "Light until 4:05 PM". If the picked date is today and sunset has passed, show nothing.
- Format the time with `toLocaleTimeString` and `timeZone: CAL_TZ`. Never add or subtract hours by hand.
- Alberta: the time zone data on the research machine (tzdata 2026e) has America/Edmonton on daylight time in December 2026, which gives Red Deer 5:22 PM on Dec 16. The winter values in the Alberta `DUSK` table look like standard time (16.4 for December). Check both against a current official source before publishing, and fix the table if it is an hour early. This was not verified beyond the time zone data.

### 2. Tides: high and low, from the nearest NOAA station

- Add a station id to each place. Suggested: a new field `ts` (string). If you add a field, add it to the key order in `tools/add-places.js` and to REVIEW.md.
- Apply tiers `flagged`, `text` and `beach` from `tides-me.json` (206 places) and tier `shore` from `tides-nj.json` (4 places). Leave tier `check` alone (Maine 6, North Jersey 3) and list them in your report for Ryan.
- Do not add the `tide` flag to anything. That flag still means "Tide-dependent". `ts` only says which station to read.
- Change `loadTides()` to load per station, only when a listing or trip page with `ts` is opened, and keep results in memory by station and date. Same NOAA call as now with `station=` set to `ts` and `interval=hilo`. Subordinate stations only offer high and low, which is all we ask for. A `tide`-flag place with no `ts` keeps Portland.
- Where: one line in the full listing under "Before you go" for the picked date, such as "Tides: low 9:12 AM, high 3:20 PM (NOAA, Bath)". Trip pages keep their low-tide line but read the place's own station. Name the station, because some are a few miles off (`km`; the one marked `far` is 16 km).
- If NOAA does not answer, show nothing.
- Alberta has no tides. `tools/build-reddeer.js` removes the `loadTides()` call with an exact-text replace, so update that replace when the call changes. North Jersey has four places, so the tide code must stay in that build.
- The tiers are honest about how each place got on the list: `flagged` already had the flag, `text` means our own listing names salt water or a tide (`why` quotes the word), `beach` is a beach or outdoor swim spot with the freshwater ones taken out by name. Nearest station is by straight line from the pin, so glance at `next` where `km` is over 8.

### 3. Visit time: "Allow about 1 hour"

- Official pages rarely say. In the sample of 60, 3 pages gave a real visit, tour or loop time. So most places get a default.
- Sourced: keep the 29 `vt` values. Read the `visit-leads` rows (31) and set `vt` only where the snippet is about the length of a visit, tour, show or loop at that place. Several rows are about one walk inside a larger place: skip those.
- Wording, full listing: with `vt`, "Allow about 2 hours". Without it, the by-kind `VISIT` value, labeled as a default: "Allow about 2 hours, typical for a trail". Keep the existing "About 2 hr" chip for sourced values only.
- No line at all for kinds that run on a schedule (`lesson`, `group`, `volunteer`) or that have no `VISIT` value.
- Add one line to REVIEW.md: when a monthly review finds a stated visit length on the official page, record it in `vt`.

### 4. Path surface for strollers

- New field, suggested `surf`, one of `paved`, `gravel`, `boardwalk`, `rough`, `mixed`. Outdoor places only.
- Source: `surface-leads-*.json`. Each row has snippets from our own listing text, which was written from the official pages. Read every snippet. Set `surf` only when it describes the walking route at that place, not the parking lot, the road in or the scenery. `about_path: false` rows and rows with two or more `buckets` need the most care. The `rough trail` bucket is loose (it catches "ledges" and "steep" used as scenery). When in doubt, open the first `src` link, and if that does not settle it, leave it blank.
- Wording: a chip beside the others in `glanceHTML`: "Paved path", "Packed gravel path", "Boardwalk", "Rough trail", "Mixed surfaces".
- Never set or remove the `stroller` flag from a surface. A paved path is not a promise. Official pages almost never use the word stroller (1 of 60).
- Blank stays blank and shows nothing. Expect about 1,600 of the 2,091 outdoor places to stay blank after this step. Say the final blank count per site in your report.
- `sample-60-official-pages.json` has 15 more surface statements with quotes. They came through a summarizing reader and several are judgment calls (noted below), so reread the page before using one.

### 5. Last checked

Already live. Nothing to build. One idea Ryan has not asked for: the December review suggested adding the source link to that line. Ask him before building it.

### 6. Check and publish

- Rebuild North Jersey and Alberta with `tools/build-nnj.js` and `tools/build-reddeer.js`.
- Run `node tools/check.js`. Publish only if it prints "All clear".
- Public copy talks about Maine only. Warm, plain wording, American spelling for Maine.
- Write your own hand-off note with the blank counts and the Alberta sunset answer.

## The sample, and the size of a full sweep

Sixty places, 20 per site, picked at random across trails, playgrounds, beaches, museums, historic sites, farms and recreation. Each place's official page was read.

| Stated on the official page | Maine | North Jersey | Alberta | All |
|---|---|---|---|---|
| Path surface | 5 | 2 | 8 | 15 |
| The word "stroller" | 0 | 1 | 0 | 1 |
| Wheelchair wording | 3 | 3 | 5 | 11 |
| A visit, tour or loop time | 2 | 1 | 2 | 5 (3 clear) |
| Trail length | 7 | 6 | 6 | 19 |
| Page silent on all of it | 9 | 8 | 8 | 25 |
| Page refused the reader | 0 | 2 | 0 | 2 |

The two refused pages were both New Jersey state park pages on dep.nj.gov.

Judgment calls in the sample: Mays Brook Cove's surface comes from Maine Trail Finder, not the land trust's own page. Steep Falls is mostly flat with some uneven stretches. Abraham Lake and Wabamun describe a shore and a nearby boardwalk, not the route. Liberty Hall's gravel is its walkways. Fish Creek's and Siffleur's lengths are a whole corridor and a one-way distance. Portland Pottery and Fun Park times are class and session lengths.

A full sweep of all 2,805 places was not run. It would mean about 5,600 page reads. Going by the sample it would add a surface for roughly 1 place in 4 and a visit time for about 1 in 15, and it would cost roughly 45 times what the sample did. The cheaper route is step 3 and step 4 as written, then picking these two facts up during the rolling monthly reviews.

## Rules that apply here

- Facts only from the place's own page or its land manager. Blank is fine. Never guess.
- No Yelp and no Google data.
- The repo is public: no personal names, no street address for the owner.
- Fields that start with `_` are research notes and never ship.
