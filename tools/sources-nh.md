# New Hampshire event sources

Where New Hampshire family events come from: each organization's own calendar, never an aggregator.
The feed list is `tools/event-feeds.json` (the `nh` block); `node tools/events-scan.js nh` reads them all.
This file is the map around it. Built Dec 22, 2026.

**What each source gave is recorded in `tools/source-checks.json`** (one row per source: address, date, how it was read,
events taken, a short note, including the ones that gave nothing). Look there before checking a source again, and add a row
for every source you check.

## How to keep events current (the routine)

**Every 2 weeks:** `node tools/upkeep.js`, then `node tools/events-scan.js nh`. Confirm each lead on its own page, add with
`tools/add-events.js`, run `node tools/check.js`.

**Once a month:** walk the "No feed: check by hand" list below; the starred ones matter most.

**Each season (Mar, Jun, Sep, Dec):** check the "Seasonal and annual" list and re-run the probe
(`node tools/events-scan.js --probe --file list.txt`).

## Feeds in the scanner (best for families starred)

| Kind | Hosts | Notes |
|---|---|---|
| Libraries (LibCal) | ★ Hollis Social, ★ Pelham, ★ Manchester City, ★ Howe (Hanover), ★ Durham, ★ Kilton/Lebanon, ★ Concord, Meredith, Keene, Jaffrey | Post one to three months ahead. Concord posts about a month at a time |
| Libraries (other) | Seabrook (tribe), Portsmouth (robots), Taylor (robots), Newbury, Canaan, Frost Free, Paul Memorial, Wilton, Dunbar, Lincoln | Tracy refused this PC |
| Museums and nature | ★ Squam Lakes Natural Science Center, Children's Museum of NH, Enfield Shaker, Remick, Jackson Ski Touring, Strawbery Banke, Mt. Kearsarge Indian Museum (both read from their event pages), Woodman (refused) | |
| Google Calendar (API) | Gilford, Hopkinton, Littleton, Cook (Tamworth), Bethlehem, Holderness, Blaisdell, Langdon, Philbrick-James, Rollinsford, Chamberlin, Gorham, Gilman, Ashland | Public Google calendars are read through Google's Calendar API (feed type `gcal`: the calendar id from the library's own embed). The key is in `%LOCALAPPDATA%\FreeAfternoonsKeys\google-calendar-key.txt` on the owner's PC, never in the repo; without it those calendars are skipped with a note. calendar.google.com itself stays off, as its robots.txt asks. Brown Memorial and Thornton don't show a calendar id on their pages: check by hand |

## No feed: check by hand (monthly)

- ★ Whitefield library: monthly newsletter and weekly page (strong children's schedule) whitefieldpubliclibrary.org/newsletter
- ★ Epsom library: epsomlibrary.assabetinteractive.com month pages
- ★ Maxfield library (Loudon): engagedpatrons.org/EventsCalendar.cfm?SiteID=6396&thisMonth=1&thisYear=2027
- ★ Conway library: conwaypubliclibrary.org/calendar/month/ (posted through spring)
- ★ ELMM Community Center: elmmcenter.org/events.html (dates months ahead, times only in images)
- Moultonborough library: moultonboroughlibrary.assabetinteractive.com month pages (through March)
- Fitzwilliam library: JSON feed at fitzlib.org/?rhc_action=get_calendar_events&post_type[]=events&start=<unix>&end=<unix> (scanner can't read it yet)
- Boscawen (monthly PDF), Chichester (newsletter PDF), Gordon-Nash (weekly newsletter PDFs), Lebanon Recreation (program guide PDF)
- Sutton, Richards (Newport), Goshen (Olive Pettis), Westmoreland, Prescott Farm: a month or two posted as page text
- Posted as images or PDFs only, worth a look in a browser: Silsby (Charlestown), Holderness, Tucker Free (Concord)

## Seasonal and annual (check each season)

- First Day Hikes at state parks (January 1)
- Maple season: The Rocks, from mid-March (dates posted in February)
- February vacation weeks: libraries, recreation departments and ski areas post in late January
- Winter carnivals and festivals: late January and February

## Do not use

- Sites that refused this PC are listed in `tools/refused-hosts.json` (`node tools/read-page.js --refused`). Leave them for 4 weeks.

## Public calendars added Dec 23
Tier 1 of the public-calendar survey (`tools/research-public-calendars-2026-12-23/`) is in `tools/event-feeds.json`: 109 New Hampshire feeds now.
- **Tier 2 not tested yet** (20): mostly Assabet libraries, New Boston, Whitefield, Belknap Mill, Laconia rec, the Lebanon farmers' market, Davis rec, Hanover Conservancy.
- **Dropped** (errors, private, empty, or town meetings): Dummer-Milan and Exeter town calendars, Gorham library and town, Lee (two of three), Pillsbury and Silsby town meetings, Weeks, Chesterfield, Conway Arena (403), Kensington, Hurzeler, Hanover, Newmarket.
- **Lead:** Waterville Valley Ice Arena's Google calendar has public skate times.

## Tier 2 (Dec 23): 120 New Hampshire feeds now
- **Kept (11 of 20), all Assabet library calendars:** Barrington, Dover, Epsom, Goffstown, Kingston, Leach (Londonderry), Nesmith (Windham), Plaistow, Rochester, Rye, Wiggin (Stratham).
- **Dropped:** New Boston and Whitefield town calendars, City of Laconia (two), City of Lebanon (empty), Davis Public Library's recreation feed, Belknap Mill (nothing for children), Hanover Conservancy (not a listed place; five walks and talks in January are worth adding with the place).
