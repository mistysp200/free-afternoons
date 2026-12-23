# New Year's hours for Maine's library cards (read Dec 23, 2026)

Covers the 116 Maine library cards that show "Check holiday hours" on Friday, Jan 1, 2027 because they have no New Year's closing. Maine only, on the owner's word; the other three sites were left out.

## Result
| | Cards |
|---|---|
| Confirmed on the library's or town's own page | 43 |
| Seen only in a Google calendar on the library's page, to confirm first (held) | 3 |
| Page names no New Year's date, only "closed holidays" or the town office's list (loose) | 11 |
| Pages read, nothing posted for New Year's yet (none) | 50 |
| The page that would say it couldn't be read (refused 7, retry 2) | 9 |

Of the 43: 38 state Jan 1 (all closed) and 26 state Dec 31. Not stated, so left alone: Jan 1 for Hartland, Monroe, Stockton Springs, William Fogg (Eliot) and Harrison.

## Apply it
From the repo folder, on an up-to-date main:

    node tools/research-new-years-library-hours-2026-12-23/apply.js                        (dry run)
    node tools/research-new-years-library-hours-2026-12-23/apply.js --write --christmas

- The first form alone changes 42 cards. `--christmas` adds 9 more whose notices cover only Dec 24-29 (Farmington, Pittsfield, Cushing, Porter, Vose and others), useful only if this goes live before Christmas.
- It only adds to `cx`, never changes a closing already on a card, and leaves out days already past.
- "differs, card kept" for Scarborough and Harrison is wording only; both cards are right.
- Then the usual steps after a places.js edit (generated files, check.js). Tried on a copy of main at 4a099ba: 51 cards changed, only places.js touched, check.js all clear.

## Do on the PC
1. **Held rows.** The PC's Google Calendar API reader can check these calendars, then `--held "Name"` applies a row: Fort Kent Public Library, Millinocket Memorial Library, Alice L. Pendleton Library.
2. **Libraries whose events sit in a Google calendar that was not read.** The same reader may settle them: Guilford, Cary (Houlton), Bridgton, New Vineyard, Old Town, Farmington, Lincolnville.
3. **Look again from about Dec 28**, since many small libraries post late: the "none" rows in hours.json. Wells shows only the current week, so Dec 27 on.

## New refusals (nothing further was tried there)
- `princememorial.librarycalendar.com`: robots.txt turns away scripted reading (Prince Memorial, Cumberland)
- `calendar.google.com`: same (use the API reader)
- `facebook.com`: same (Lawrence, Fairfield, has no other site)
- `mailchi.mp`: same (some library newsletters)
- `jaynileslibrary.com`: bot check in a browser; the plain page text had been read fine and had nothing on New Year's
- Failed twice with an unnamed 4xx error, so treat as possible refusals: `watervillelibrary.org/content/1056/hours-and-holidays.php`, `bremenlibrary.org/calendar`, `wellslibrary.assabetinteractive.com`, `danforthmaine.org`; once: the newsletter archive on `fryeburgmaine.org`
- Already on the list and not opened: `skidompha.org`, `norwaymemoriallibrary.org`

refused-hosts.json is not changed on this branch, because these reads came from the cloud and not the PC.

## Judgment calls
- Standing lists that name New Year's Day are stored as every-year closings (`01-01`, `12-25`): Waterford, Carver, WTA Hansen, Oakland, Shaw (Greenville), Turner (Presque Isle), Hollis Center, Wilton. Oakland's list is headed 2026, but says it closes on all federal holidays and names New Year's Day. Wilton's is in the trustees' handbook.
- Thompson's "Library Closing Early, 1 pm to 7 pm" is read as closing at 1 pm. Winterport's "Early closing 2:00-5:00" is stored as open 2 to 5.
- About a dozen notices are pictures and were read by eye; their notes in hours.json start with "picture".

## Seen along the way (card details to check, not changed)
- Danforth: its site gives winter hours as Saturday 10 to 2 only; the card has no hours.
- Woodland (Baileyville): the town page says Tue-Thu 11:30 to 4:30; the card says 12:30 to 5:30.
- South Thomaston: Saturday closes at noon in two places on its home page, at 1 pm in the footer and on the card.
- Pendleton (Islesboro): the basement, kids' room included, is closed until further notice.

## Not covered
41 more Maine library cards are open on Thursdays, shut on Fridays, and have no holiday closings at all. They show the right thing on Jan 1 but normal hours on Dec 31, which nobody has checked.

Files: `hours.json` has one row per card (status, dec31, jan1, other days on the notice, page, exact words, notes). `normal` means the notice itself says regular hours.
