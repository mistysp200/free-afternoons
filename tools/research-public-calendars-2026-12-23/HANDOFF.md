# Public calendars: hand-off for a PC session

Survey dates: December 22 and 23, 2026. Nothing here is live, and `main` was not touched.

The ask: find every public calendar the event scanner is allowed to read, in all four regions, so fewer places need checking by hand.

## What came out

| Region | Places checked | Google calendars | Other feeds | Places that gain a feed | Best first (tier 1) |
|---|---|---|---|---|---|
| Maine | 557 | 43 | 40 | 73 | 61 |
| New Hampshire | 297 | 40 | 63 | 85 | 83 |
| North Jersey | 289 | 8 | 85 | 70 | 65 |
| Central Alberta | 255 | 4 | 17 | 20 | 13 |
| **Total** | **1,398** | **95** | **205** | **248** | **222** |

- "Places checked" are places with no saved feed before. "Gain a feed" counts a place once, even when it has several calendars.
- 54 of the 248 were read by hand, page by page, in the December 22 rounds (17 Maine, 31 New Hampshire, 3 North Jersey, 3 Alberta).
- **Not proven yet:** nobody has seen inside the 95 Google calendars. The ids come from each place's own page. Some will turn out empty or private.
- 28 of the other feeds were opened in the cloud on December 23 and are valid (`_verified`). 39 addresses are worked out from the platform and not seen on the page (`_inferred`).

## Files

- `feeds.json`: the 300 calendars, same shape as `tools/event-feeds.json`, best first. Google ones are type `gcal` with `id` and the place's own page as `url`, as the scanner already uses. Fields starting with `_` are notes: `_tier`, `_page` (where it was seen), `_why`, `_listing`, `_town`.
- `apply.js`: adds them to `tools/event-feeds.json`. Skips what is already saved and any host on `refused-hosts.json`. Tested on `main` at 96f86e71: 222 tier 1 and 78 tier 2 went in, each in its own region.
- `later.json`: 116 feeds that exist but showed nothing upcoming, or that nobody could judge. Most are town categories. Look again in spring.
- `checks.json`: a row for every place read, including the 860 or so with no feed.

## Steps

1. Read `CLAUDE.md`, `git pull`, `node tools/agenda-backup.js`. In `AGENDA.md` only append, or replace exact text.
2. `git fetch origin`, then check this folder out of the research branch.
3. One region at a time, New Hampshire first (it gains the most): `node tools/research-public-calendars-2026-12-23/apply.js --region nh --tier 1 --dry`, then without `--dry`.
4. `node tools/events-scan.js nh --days 45`. Take out any calendar that errors, is private or not found, is empty and stale, or holds room bookings and meetings. A Google 404 means that calendar isn't public.
5. Review the leads by the usual bar: family events, date confirmed on the host's own page, a weekly series once.
6. Then Maine, North Jersey, Alberta. Tier 2 last, and only the ones that carry family events.
7. Time the weekly scan afterwards. It stops itself after 150 minutes, and this could double the number of calendars.
8. `node tools/check.js`, publish only on `All clear`. Update the counts and by-hand lists in the four `tools/sources-*.md` guides, and copy useful rows of `checks.json` into `source-checks.json`.

A feed called "Town of X events" is not a listed place, so the scanner will say so. File its events under the right listing with `venues`, or leave them as leads.

## Do these first

- **Engaged Patrons libraries have a feed after all:** `https://engagedpatrons.org/icalfeed.cfm?SiteID=N`. We had them down as page-only. It covers 11 North Jersey libraries (Mendham Township, Mendham Borough, Whippanong, Riverdale, Pequannock, Lincoln Park, Rockaway Township, Madison, Clarence Dillon, South River, Sayreville) and Maxfield and Aaron Cutler in New Hampshire. Eight were opened and are valid. Lincoln Park, Rockaway Township, Madison, South River and Sayreville were not opened. Chesley's (Northwood) opens but is empty.
- **Libraries with their own LibCal, opened and valid:** Lithgow (Augusta), Northeast Harbor, Nashua, Rodgers (Hudson), Merrimack, Hooksett, Sussex County, Bernardsville, Woodbridge, Tuxedo Park.
- **Assabet libraries in New Hampshire:** Amherst, Bedford, Derry, Hampstead, Kelley (Salem), Lane (Hampton), Moultonborough, Pease (Plymouth), Sandown, Sunapee, Whipple, Wolfeboro and others. Saved as `jsonld` with `months: 2`, like Kinnelon.
- **Family events seen on the page this week:** Pittsfield library and Newport Cultural Center (Maine), Norway library, Old Orchard Beach, Fryeburg Rec, Penobscot Theatre, Harris Center and Southeast Land Trust (NH), Hanover Rec, Raritan Valley planetarium, NJ Botanical Garden, Raptor Trust, Beaumont AB.
- **Google calendars most likely to carry children's events:** Lubec, Gibbs (Washington), Guilford, Bridgton, Farmington, Claremont Parks & Rec, Weeks (Lancaster, has a youth calendar), Brentwood kids' calendar, Lee (three calendars), Gafney, Epping, Cheshire Children's Museum, Morris County 4-H, Vernon PAL.

Watch for: Guilford holds private bookings (skip titles with "Private"). Lincoln's is the town clerk's calendar. Presque Isle has three calendars for Gentile Hall, likely rock wall, pool and court times. Raymond has six unnamed town calendars. Epping, Gafney, Effingham, Yarmouth History Center and the Town of Guilford were decoded from an event link, so test those ids.

## Sites that refuse the PC

85 refused hosts belong to event hosts in the four regions. Another allowed source was found like this:

| | Feed covers it | Page only, by hand | Partly, or not confirmed | Nothing found |
|---|---|---|---|---|
| Maine | 0 | 2 | 7 | 11 |
| New Hampshire | 3 | 0 | 5 | 18 |
| North Jersey | 2 | 0 | 9 | 10 |
| Central Alberta | 0 | 1 | 9 | 8 |

- **Feed:** Merrimack library, Hooksett library, Hillsborough NH town (on Fuller library's Google calendar), Sussex County Library. Parsippany's library already had one.
- **Page:** York ME at yorkparksandrec.org/communityeventcalendar, Waterville farmers' market at mainefarmersmarkets.org, Sylvan Lake festivals at experiencesylvanlake.ca/event/.
- **Partly, with a feed in this folder:** Pittsfield ME (its library), Sunapee NH (its library).
- So a Google calendar rescues only one refused site. Most towns that refuse the PC run their calendar on that same site.

**Pages Ryan could open once in his own browser.** If there is a Google calendar, click its plus sign or "Add to Google Calendar" and copy the address of the page that opens. All are guesses that a calendar is there; the first three are likelier.

1. boontonholmeslibrary.org, calendar page (Boonton Holmes library, NJ)
2. jacksonlibrary.org, calendar page (Jackson library, NH)
3. somersworthnh.gov/somersworth-public-library/pages/childrens-programs (NH)
4. wadleighlibrary.org/Pages/Index/20328/monthly-events (Milford, NH)
5. scotchplainsnj.gov/events (NJ)
6. tofieldalberta.ca/events (AB)

## Left out on purpose

Five Google calendar ids look like a person's own address, so they are not in this public branch. The scanner's PC can see each on the place's own page. Ask Ryan before saving one, because `event-feeds.json` is public too.

- Isaac F. Umberhine library, Richmond ME: umberhine.lib.me.us, Calendar page (story time Wednesdays; probably the library's own mailbox)
- Daland Memorial library, Mont Vernon NH: dalandlibrary.com/calendar
- Byron G. Merrill library, Rumney NH: rumneylibrary.org
- Latitude Learning, Derry NH: latitudelearning.org/calendar-2 (a staff member's work address)
- Vassalboro town calendar, ME: vassalboro.net/pages/town-calendar (mostly meetings)

## The PC can settle these

- **Calendar there, id not visible to the cloud reader.** Look for `calendar.google.com` in the raw page: Thornton library NH (thorntonpubliclibrary.org/tpl-calendar), Gilman library NH (gilmanlibrary.org/calendar-1), Caldwell library NJ, Arrowsic ME. Ricker library (Poland ME, rickerlibrary.org/calendar) redirects to Google, so the id is in the redirect address; read that header without following it.
- **Alberta libraries, the biggest gap.** About 35 small libraries (Marigold, Yellowhead, Northern Lights systems) seem to share one `/Events` page design, and about 30 gave the cloud reader an error with no reason. Try one from the PC with `--probe`, such as pclibraries.ca or nantonlibrary.ca. One reader could cover most of them.
- **Alberta town calendars** for Wetaskiwin, Camrose, Olds, Fort Saskatchewan, Strathmore and Morinville failed the same way and look like one vendor. "Loop" town sites offer `/public/ics/<number>`.
- **LibNet libraries** (Somerset County, Franklin Township, Edison, Maplewood) are on the same platform as Warren County, whose `/feeds?data=` address already worked. Not in `feeds.json`: build and test the addresses.
- **LibCal without a visible id:** Airdrie AB (bookings.yourapl.ca), Hillsdale NJ (bccls.libcal.com/calendar/hillsdale).

## Good dates, but only as page text (by hand)

- Maine: McArthur (Biddeford), Bailey (Winthrop), Canaan, Oakland, Vassalboro, Ogunquit, Machias and Sebago libraries; Royal River Conservation Trust, Harpswell Heritage and Maine Coast Heritage land trusts, Mahoosuc Land Trust, Thompson Ice House (February), Maine Huts & Trails, Center for Wildlife, Eastport Arts Center, Mayo Street Arts.
- New Hampshire: Forest Society, NH Historical Society, SEE Science Center, Prescott Farm, UNH 4-H; Conway, Ossipee, Weare, Hall (Northfield) and Goshen libraries.
- North Jersey: Hudson River Museum, Tenafly Nature Center, Long Hill and North Haledon libraries.
- Alberta: Stony Plain, Deep Freeze (January 16 and 17), Brooks library.

## No to scripts

These ask scripts to stay out, so leave them by hand: Prince Memorial (Cumberland), Thomas Memorial (Cape Elizabeth), Ricker's Google page, Katahdin and East Blue Hill libraries, New Hampshire's Baker Free and Brookline, Mountain Lakes and Piscataway libraries NJ, Belleville library's Tockify feed, Children's Museum of Manhattan's feed, sacomaine.org and farmington-maine.org. So do towns built by EvoGov: Richmond ME, Nyack, Florham Park, Rochelle Park, Nutley and Verona. Millburn, Union Township and Banff showed a bot check. Teamup and Tockify feeds may be closed as well.

## Listings to fix

- **Evergreen Cemetery Woods and Ponds** links to portland.gov, which is Portland, Oregon.
- **Field of Dreams Loop and Playground, Unity** links to unitybarnraisers.org, now a domain-for-sale page.
- Moved: raymondmaine.org to raymondmaine.gov (7 links), solon.govoffice.com to solon.maine.gov, wiscasset.org to wiscasset.gov (8), capeelizabeth.com to capeelizabeth.gov (17), kennebecriverrailtrail.org to krrt.org. Check each new address before changing it.

## How it was read

Pages were read with a cloud reader that follows robots.txt. calendar.google.com was never opened, refused hosts were left alone, and no copies or caches were used on purpose. Some pages came back as stored copies, and `checks.json` says so. For many "none" rows only the home page was read, so a calendar deeper in the site could have been missed. Shops, bowling alleys, ski lodges, campgrounds, fairs, farm stands, markets and homeschool co-ops were mostly skipped.
