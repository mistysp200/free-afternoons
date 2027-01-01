# Vermont events: hand-off (partial, work paused)

Started and paused December 31, 2026. Nothing here is live and `main` was not touched. Built on `main` at `f7f14373e`.

**91 events at 26 places, read once. None has had its second read, so none is ready to publish.** Every record carries `_second_read: "not yet"`. The work paused because the owner's plan was nearly used up, in the owner's words: "let's leave a tad to wrap things up and implement is all".

## Counts by county

| County | Events so far |
|---|---|
| Windsor | 18 |
| Chittenden | 16 |
| Windham | 16 |
| Rutland | 11 (8 of them at Killington and Pico) |
| Washington | 10 |
| Franklin | 7 |
| Caledonia | 4 |
| Addison | 3 |
| Grand Isle | 3 |
| Orange | 2 |
| Orleans | 1 |
| Bennington, Essex, Lamoille | 0 |

## Files

| File | What |
|---|---|
| `events.json` | the 91 events, by county and then first date, in the shape `nh/events.js` uses. Fields that start with `_` are notes, and `t` is the town. `tools/add-events.js` leaves both out |
| `hosts.json` | 29 places (3 have no events yet), named as their own sites write them, with town, county and address. Match `n` and `t` against the Vermont places batches before adding events, because `at` must equal a place's exact name |
| `feeds.json` | 17 calendars seen so far that the weekly scan may be able to read. Only two showed a feed address. None has been opened as a feed |

## Needs a closer look

- **Weekly programs** at Woodstock, Quechee, Wilder, Springfield, South Hero and Newport libraries stand on a schedule without an end date. They run to March 31 here, and vacation weeks may need skipping.
- **Brandon library** (2) came from titles on its home page only.
- **Billings Farm** (2) still needs its event pages for price and details.
- **Brattleboro's dollar skating:** the $1 price is taken from the session's name.
- **Audubon playgroup, Huntington,** stops at February 8 until later dates are read.
- **Fletcher Free Library:** only the first date of each series was visible.
- **Kellogg-Hubbard Library:** read through February. The teen center is covered for two weeks only.
- **Weak picks:** the silent film matinee (St. Albans), chess for teens and adults (Springfield), the storytelling night (Wilder), Pond Skim (Killington).
- January 1 to 3 events have probably passed by the time the Vermont page goes live. `add-events.js` leaves out past dates.

## Sites that refused

- `colchestervt.gov`: browser check.
- `birdsofvermont.org`: bot check.

The page reader's hourly limit was also used up at the start. That isn't a refusal.

## What's next

1. Finish the first read. Bennington, Essex and Lamoille first, then the rest of every county's libraries, town recreation, rinks, museums, ski hills and winter carnivals.
2. Vacation weeks for winter 2027 from the districts' own calendars. Not started.
3. Second read of every event against its page.
4. Match hosts to the Vermont places batches, test on a copy of the Vermont page's branch with `add-events.js` and `check.js`, and write the exact steps here.

Nothing was tested with `check.js` yet. A format check (dates against weekdays, times, wording, towns) found no problems.
