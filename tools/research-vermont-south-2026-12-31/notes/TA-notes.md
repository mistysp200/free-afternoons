# TA: Addison County parks, trails, water (January 1, 2027)

## Lists read
- https://www.middleburyvt.gov/government/departments/parks_and_recreation/town_parks.php (16 parks; townofmiddlebury.org now redirects here)
- https://middleburyvt.myrec.com/info/facilities/default.aspx (5 facilities, with courts and hours)
- https://www.maltvt.org/conserved-properties (about 40 properties) and https://www.maltvt.org/featured-land (4)
- https://bristolvt.org/explore/ (13 places) and the town's outdoor recreation PDF
- https://www.vergennes.org/departments/city_trails.php (4) and https://vergennesvt.myrec.com/info/facilities/default.aspx (9)
- https://moosalamoo.org/hiking, /swim-boat, /berry (about 15 names)
- https://monktonvt.com/monkton-rec/ (2), https://pantonvt.us/residents/life_in_panton/recreation/ (2), https://lincolnvermont.org/conservation (4 town forests)
- https://lakechamplaincommittee.org/explore/access-points (9 in Addison County, names only)
- https://www.addisoncounty.com/winter-outdoor-recreation (6 skating spots; chamber page, leads only)

## Refusals and failures
- vergennesrec.org: robots.txt could not be read. Pool prices live there.
- www.maltvt.org/wright-park and /otter-creek-gorge-preserve: server error (other pages on the host opened).
- moosalamoo.org PDF guides redirect to cdn.wildapricot.com, which failed (client error).
- www.vtfishandwildlife.com/watch-wildlife/dead-creek-wildlife-day: client error. The October 3 release on the same host opened.
- outside.vermont.gov (Ferrisburgh 2025 town plan): client error.
- Fetch service's own per-site limit, not the sites: vtfishandwildlife.com "Visitor Center is Open for the Season" release and middleburyvt.myrec.com Harold Curtiss Park page, two tries each. Both worth another try: spring hours, and whether a playground is named.

## Judgment calls
- DUPLICATE: Memorial Sports Center, Middlebury is also in FM-new.json, with other prices ($4, $3, rental $4, stick and puck $5, from an undated stored page). The rink's home page, which also carries this winter's break schedule, says $6, $4, rental $5, stick and puck $6. Keep the TA card and drop the FM one, or move these prices over.
- Battell Woods and Means Woods share a lot, so one card. Skate park, pump track and rink in Bristol are one park, so one card. Vergennes skate park and rink likewise; the pool next door has its own card.
- Dead Creek got two cards: the visitor center (seasonal, indoors) and the Route 17 goose pull-off (any time of year).
- Snake Mountain kept for its old hotel road and short-enough length; no dogs, falcon closure and hunting are on the card.
- Raven Ridge: Trail Finder warns of heavy use and six spaces. Maybe keep it out of featured picks.
- Silent Cliff and Sunset Ledge were not in the assignment; both are short and officially listed.
- Approximate pins: Wright Park, Chipman Hill, Murdock, Otter Creek Gorge, Hurd Grassland, MacIntosh, Arnold Bay, goose viewing area, Willard's Woods, Goshen Dam.
- Playgrounds at Middlebury Recreation Park, Harold Curtiss Park and Morse Park show on the map but no official page names them, so no playground flag.
- Seasonal portable toilets (Sycamore Park, Arnold Bay) carry the bath flag; the tip says summer.
- Some quotes came through the page reader shortened or joined with "..."; second check should re-read Murdock, conserved properties and the Dead Creek brochure.

## For others
- Lord's Prayer Rock: helper MW held it for want of an official page. The town page and a 2026 management plan cover it, so it is written here.
- Blueberry Hill Outdoor Center (Goshen) for the ski job. Lemon Fair Sculpture Park (Shoreham) for the arts job. Hub Teen Center (Bristol) for the teen job.

## Event calendars
- Memorial Sports Center, Middlebury | https://memorialsportscenter.org/schedules/public-skating-and-stick-puck/ | plain page with embedded calendar, kind not seen | opened by WebFetch: no (not tried)
- Middlebury Parks & Recreation | https://middleburyvt.myrec.com/info/calendar/default.aspx?FacilityID=14697&AreaID=14698 | MyRec | not tried; other MyRec pages there open
- Vergennes Parks & Recreation | https://vergennesvt.myrec.com/info/calendar/default.aspx | MyRec | not tried; other MyRec pages there open
- Bristol Recreation Department | https://bristolvt.myrec.com/info/default.aspx | MyRec | not tried; other MyRec pages there open
- Bristol Recreation Club | https://bristolrecclub.org/calendar/ | WordPress | not tried; site opens
- Bridport | https://bridportvt.org/town-events | Squarespace events | event page opened: yes
- Vermont Fish & Wildlife (Dead Creek talks, storytimes) | https://www.vtfishandwildlife.com/event-types/presentation | state site (Drupal) | not tried; site opens but is often rate limited
- Town of Middlebury news | https://www.townofmiddlebury.org/news_detail_T15_R185.php | Revize | not tried
- Experience Middlebury (monthly Otter Creek Audubon and land trust wildlife walk) | https://experiencemiddlebury.com/events/monthly-wildlife-walk/ | WordPress/The Events Calendar by its address | not tried
- Minibury (Middlebury family calendar, community run) | https://minibury.com/event/monthly-wildlife-walk/ | WordPress/The Events Calendar | not tried; lead only, not an official source
