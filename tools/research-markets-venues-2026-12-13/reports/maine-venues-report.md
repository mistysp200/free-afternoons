# Maine event venues: touring family shows and 2027 fairs (checked 2026-12-13)

## Counts
- maine-venue-places.json: 19 new places (4 halls/arenas: Cross Insurance Center, Augusta Civic Center, Collins Center for the Arts, Camden Opera House, plus Ogunquit Playhouse; 14 fairgrounds)
- maine-venue-events.json: 20 events (10 touring/family shows, 10 fair or fairground events for 2027). 15 at new places, 5 at existing places (Cross Insurance Arena, Merrill Auditorium, Waterville Opera House)
- maine-venue-feeds.json: 6 entries. Only one uses a type the scanner reads today (Augusta Civic Center, squarespace, JSON untested). Cross Insurance Arena has an RSS feed that needs a new reader. The rest have no feed (type "none" or "jsonld", still to probe)
- No market files, as the brief asked. Notes on markets are below.
- Every place has ll null because Nominatim is closed to WebFetch (robots.txt). Each one carries "_addr". Collins Center borrows ll from the existing Bangor Symphony Orchestra place.

## Venues covered, by town
- **Portland:** Cross Insurance Arena (existing): Harlem Globetrotters Feb 11, 2027. Disney On Ice ran Dec 10–13 and has ended. Merrill Auditorium (existing): Cirque Alice Jan 10, 2027. The other PortTIX Family-genre shows are symphony, Ovations or Westbrook PAC shows that are already in events.js. Portland Expo (existing): Celtics games only, no touring family shows. State Theatre: concerts only (17 shows through June 2027, none for families), so no place proposed.
- **Bangor:** Cross Insurance Center (new): Globetrotters Feb 10, Wizard of Oz on Ice Apr 2. Bass Park, the land the center sits on, hosts the Bangor State Fair.
- **Augusta:** Augusta Civic Center (new): Globetrotters Feb 9.
- **Orono:** Collins Center for the Arts (new): Erth's Shark Dive Apr 7 (public) and Apr 8 (school show); school shows of Midsummer Night's Dream (Feb 25) and Magic School Bus (Apr 28).
- **Waterville:** Waterville Opera House (existing): The Peking Acrobats Mar 24. No time or price yet, because the detail page couldn't be read. MCT Little Mermaid and the school shows are already listed. Willy Wonka (Jan 9) wasn't added: its page didn't say whether it is a touring show, a local one or a film.
- **Camden:** Camden Opera House (new place, no event). See the MAROONED note in its _note.
- **Ogunquit:** Ogunquit Playhouse (new). Its 2027 run dates are posted but the titles aren't. The holiday Mary Poppins plays in Portsmouth NH, so it wasn't added.
- **Lewiston:** The Colisée's site names the Shrine Circus and Lipizzaners but gives no dates and no calendar. No place was proposed.
- **Fairgrounds with 2027 dates on the fair's own site (place and event):** Skowhegan (Aug 12–21), Cumberland (Sep 26–Oct 2, plus a rodeo Jul 9–10 and a 4-H Jamboree Jun 5), Windsor (Aug 28–Sep 6), Common Ground in Unity (Sep 24–26), Ossipee Valley in Hiram (Jul 8–11), Blue Hill (Sep 2–6), Litchfield (Sep 10–12), Piscataquis Valley in Dover-Foxcroft (Aug 26–29).
- **Fairgrounds listed as places but with no 2027 event yet (the fair's site still shows 2026):** Fryeburg, Topsham, Oxford, Union, Waterford, Pittston.

## 2027 fair dates from the Maine DACF license decision (an official state source, but not the fair's own site; not entered as events)
| Fair | Licensed 2027 dates | Fair's own site |
|---|---|---|
| Fryeburg Fair | Oct 3–10 | shows 2026 (Oct 4–11) |
| Bangor State Fair (Bass Park / Cross Insurance Center) | Jul 29–Aug 7 | shows 2026 (Jul 30–Aug 8) |
| Union Fair / Wild Blueberry Festival | Aug 3–8 | shows 2026 schedule |
| Oxford County Fair | Sep 15–18 | shows 2026 (Sep 16–19) |
| Topsham Fair | Aug 10–15 | shows 2026 (Aug 11–16) |
| Waterford World's Fair | Jul 16–18 | shows 2026 (Jul 17–19) |
| Pittston Fair | Jun 17–20 | shows 2026 (Jun 18–21) |
| Farmington Fair | Sep 19–25 | farmingtonfair.net unreachable (robots) |
| Northern Maine Fair, Presque Isle | Jul 24–Aug 1 | northernmainefair.org unreachable |
| Acton Fair | Aug 26–29 | actonfair.org unreachable |
| Monmouth Fair | Jun 23–26 | monmouthfair.org unreachable |
| Springfield Fair | Jun 10–13 | springfieldfair.com is a for-sale domain; real site not found |
| Clinton Lions Fair | Sep 9–12 | clintonlionsfair.com redirects to a parked page |
| Houlton Fair | Jul 9–11 or 10–12 (the decision gives both) | houltonfair.com shows only 2018 |
| Harmony Free Fair | Sep 3–6 | not tried |
| North New Portland Fair | Sep 17–19 | not tried |
| Washington County Fair | Aug 28–29 | not tried |
Source: https://www.maine.gov/DACF/ard/events/fairs/docs/2026-2029-fairdates-decision.pdf. For Common Ground, the state lists Sep 23–26 but MOFGA's own page says Sep 24–26; MOFGA's dates are used.

## Touring circuses and shows
- **Anah Shrine Circus (Bangor):** 2026 ran Apr 24–26 at Cross Insurance Center (shows Fri 3 & 7, Sat 10, 2 & 7, Sun 11 & 3). The 2027 dates aren't posted, and late April is the usual pattern. Recheck crossinsurancecenter.com/events in Jan–Feb.
- **Kora Shrine Circus (Lewiston):** korashriners.org runs The Events Calendar but lists no circus. The Colisée only says "Shrine Circus" without a date. A Hamid Circus played the Colisée in June 2025 (showpass.com, aggregator only).
- **Circus Smirkus:** the 2026 tour was called off. smirkus.org says the 2027 Big Top Tour depends on a fundraising goal by Jan 15, 2027. It played Cumberland Fairgrounds in 2025 (Portland Ovations). Recheck after Jan 15.
- **Harlem Globetrotters:** all three Maine dates are entered (Augusta Feb 9, Bangor Feb 10, Portland Feb 11).
- No Monster Jam, Paw Patrol Live, Bluey, Cirque Italia, Zerbini, Garden Bros or Royal Canadian Circus dates were found on Maine venue pages for Dec 2026–Jun 2027. The search budget ran out before a dedicated search of each tour's own site.

## Feeds (details in maine-venue-feeds.json)
- **Augusta Civic Center:** Squarespace collection (per-event ICS exports seen). ?format=json is blocked to WebFetch by robots.txt, so it needs a run of `events-scan --probe`.
- **Cross Insurance Arena:** `/events/rss` is RSS 2.0 with ev: dates, which the scanner can't read today (needs an rss reader or a jsonld probe).
- **Cross Insurance Center:** custom WordPress `event` type. wp/v2/event has no dates and the tribe endpoint errors. Probe for JSON-LD.
- **Collins Center, PortTIX/Merrill, Waterville Opera House:** no feed found, so check by hand.
- Johnson Hall (ical) and Maine State Music Theatre (tribe) already have feeds, so I didn't recheck them.
- Franco Center (Lewiston, francocenter.org/events/) shows The Events Calendar (TEC) meta tags, so a tribe feed is likely. I didn't propose a place because the page showed only December concerts and no family shows. It's worth a place and tribe feed if a family season shows up.

## Markets noticed at venues (not entered; for the markets worker)
- Merry Makers Market, Cross Insurance Center, Bangor: Sun Dec 20, 2026, 12–5, free, 100+ local makers (crossinsurancecenter.com/event/merry-makers-market-2026/).
- Augusta Civic Center hosts a holiday craft fair and a Christmas in New England craft show (Nov, ended) and "Augusta's Largest Indoor Flea Market" (Nov, ended), so watch for spring repeats.
- Cumberland Fairgrounds: Maine's Ultimate Yard Sale (Jun 12 and Sep 11, 2027) is a used-goods yard sale, and a Salvation Army fabric sale runs May 6–8. Neither is a craft market.
- None of the fair sites I read mentioned a recurring flea or craft market.

## Could not verify
- The fetch and search budgets ran out (200 searches; 400 fetches an hour, shared). Not reached: Gracie Theatre (Bangor), The Grand (Ellsworth, site unreachable), Lincoln Theater (Damariscotta, lcct.org robots unreachable; mostly film), Caribou PAC, Unity Center for the Performing Arts, Saco River Theatre, Lakewood Theater, the Bangor Waterfront/Maine Savings Amphitheater (summer concerts), the Northern Maine Fairgrounds/Forum, and the Farmington, Acton and Monmouth fair sites.
- Criterion Theatre (Bar Harbor): only classic films through Jan 3. Not proposed.
- Peking Acrobats: start time and prices.
- Willy Wonka (Waterville, Jan 9): whether it is a touring show, a local one or a film.
- School shows at Collins Center: whether homeschool families can buy tickets isn't stated.

## Recheck schedule
- **Mid-January 2027:** Ogunquit Playhouse 2027 titles; Circus Smirkus decision (after Jan 15); Anah Shrine Circus 2027 dates; Cross Insurance Center and Arena listings for spring family shows (Monster Jam, Disney, Paw Patrol, Bluey); Collins Center school-show booking details.
- **March 2027:** fair sites for 2027 dates (Fryeburg, Bangor State Fair, Union, Topsham, Oxford, Waterford, Pittston); Ossipee Valley's conflicting banner; Northern Maine, Farmington and Acton sites.
- **April 2027:** fair prices and daily schedules (Skowhegan by-day prices, Common Ground 2027 ticket prices, Cumberland 2027 schedule PDF); summer amphitheater family shows; Maine dates for Circus Smirkus or other big-top circuses.
