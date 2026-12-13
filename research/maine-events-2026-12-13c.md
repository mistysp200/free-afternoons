# Camden Lego Club, Lewiston and Waterville (follow-up, Dec 13, 2026)

Facts from each library's own pages, read 2026-12-13.

## Camden Lego Club: keep the listed dates
The library's own "all dates" page lists Jan 4, Jan 18, Feb 1, Feb 15, Mar 1, Mar 15, Mar 29, Apr 12, Apr 26,
May 10, May 24 and Jun 7, 2027, 4-5 pm. Its description says "2nd and 4th Mondays", but January through March fall on
the 1st and 3rd (and 5th) Mondays. Our listing matches the dated entries, which is what families will find at the door,
and our description doesn't mention a pattern. Suggested change: add the Apr 12 through Jun 7 dates to the existing
entry. Source: https://www.librarycamden.org/event/lego-club/all/

## Lewiston Public Library: 3 events, ready (place exists)
`maine-events-ready-2026-12-13c.json` passes `DRY=1 node tools/add-events.js`:
- Make Art with ArtVan: 2nd and 4th Wednesdays, 3:30-5, ages 5-14, free, starting Dec 23 (vacation week).
- Baby Storytime: Tuesdays 10:15-11:15, ages 0-3, free.
- Baby Sensory Playtime: Thursdays 10-12, birth to 18 months, free. Library closes 11-1 on Dec 17.
No vacation-week specials or teen programs are posted. The library's site lists events individually
(lplonline.org/events/...); try `node tools/events-scan.js --probe lplonline.org` to see if it has a feed.

## Waterville Public Library: 2 events, need a place
`maine-events-need-place-2026-12-13c.json`: Crafternoons (Tuesdays 2:30-4) and Rhymetime (Fridays 10:30-11).
Only "Homeschool Hub (Waterville Public Library)" exists as a place, so add a plain "Waterville Public Library" first
(address and hours from watervillelibrary.org). Its event calendar page returned an error to this research tool, and the
children's page (updated Dec 11) shows no vacation-week or New Year programs.
