# Jackman and the North Woods: hand-off for a PC session

Research date: December 22, 2026. Nothing here is live, and `main` was not touched.

The ask, in the owner's words: "nothing at all in that Jackman and north area...weird".

## What this is

- `new-places.json`: 14 places. Nine have a pin. Five have `ll: null` and need a lookup on the PC first.
- `evidence.json`: the exact words behind hours, cost and parking, in the form `tools/recheck.js add` takes.
- `evidence-by-hand.json`: facts that sit in a table or a page field, so there is no sentence to store.

Fields that start with `_` are notes for you. `add-places.js` leaves them out.

**Test result.** On a fresh copy of `main` at `dd9a644`, with stand-in pins for the five, `add-places.js` printed `added 14` and `node tools/check.js` ended with `All clear. Preview, then publish.` Its only new notes were the drive times and the 14 sets of bullets to accept. `build-drive.js` was not run.

## Steps

1. Read `CLAUDE.md`. Run `git pull`, then `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. `git fetch origin research/jackman-north-dec-22`, then `git checkout origin/research/jackman-north-dec-22 -- tools/research-jackman-north-2026-12-22`.
3. Pins. For each place, read `_pin` and `_address`, then `node tools/local-pins/lookup.js me --find "<name>" --town <town> --address "<_address>"`.
   - The five with none: Slidedown Falls; Parlin Pond Picnic Area; Dead River and Salmon Stream Trail; West Forks Ball Field and Ice Rink; Number 5 Mountain (Leuthold Forest Preserve).
   - If a lookup finds nothing, find the road or lot named in `_address` on the map files and use `"pa": 1`. If you can't place it to the right road, leave that place out and say so. Never guess.
   - Those with `pa: 1` have a likely pin. Confirm it, then drop `pa`.
   - No Google data.
4. `node tools/add-places.js places.js tools/research-jackman-north-2026-12-22/new-places.json`, then `node tools/build-drive.js`, then `node tools/why-go.js --accept` with the 14 names.
5. `node tools/recheck.js add tools/research-jackman-north-2026-12-22/evidence.json`. It refuses words that aren't on the page. The words here were read through a page reader in the cloud, so a refusal may only mean a curly quote or a dash: open the page and copy the words again.
6. `node tools/listed-places-sql.js`, so trips work at the new places.
7. `node tools/check.js`. Publish only on All clear.
8. Read pages only with `tools/read-page.js`. If a site refuses, stop there and report it.

Every parking line that says "We've checked but nowhere official lists this information." had a real search behind it. Cost uses "No fee listed" where no page mentions one, the wording 168 live cards already use.

## The places, with sources

### Cold Stream Falls, Johnson Mountain Township (north of The Forks)

- Pin: 45.45944, -70.03738 (confirm). Maine Trail Finder's point for the trail. The falls themselves map 0.5 mile northeast (45.46588,-70.03145), which fits a trailhead here. Confirm against the road on the PC, then drop pa.
- Hours: no official sentence found. The card says "No hours posted, so plan a daylight visit"
- Cost: The page's Fees field says No. https://www.mainetrailfinder.com/trails/trail/cold-stream-falls
- Parking: "Park in the small parking area provided by the clearing." https://www.mainetrailfinder.com/trails/trail/cold-stream-falls
- Sources: https://www.mainetrailfinder.com/trails/trail/cold-stream-falls , https://www.jackmanmaine.us/biking-hiking , https://oldcanadaroadbyway.org/waterfalls/
- Notes: Sources differ on height (20 ft chamber and state plan, about 30 ft byway) and length (1.0, 1.2 and 1.6 miles). Card uses 20 ft and 'a little over a mile each way'. Road: the chamber says most vehicles can pass; a hiker's comment dated July 29, 2025 says it was like a washed-out streambed. m 5-11 is our call: the trailhead sits on snowmobile route ITS 87.

### Slidedown Falls, Dennistown plantation (north of Jackman)

- Pin: none yet. Needs a lookup. Pin the parking by the yellow gate, about 1 mile down South Dumas Road (Dumas South Road).
- Hours: no official sentence found. The card says "No hours posted, so plan a daylight visit"
- Cost: no official sentence found. The card says "No fee listed"
- Parking: "There is a small parking area where you will be able to park and start your hike." https://www.jackmanmaine.us/biking-hiking
- Sources: https://www.jackmanmaine.us/biking-hiking , https://jackmanme.net/newsletters , https://www.conservationfund.org/our-impact/press-room/the-conservation-fund-protects-jobs-outdoor-recreation-in-northwestern-maine/
- Notes: Directions are the chamber's. 'Muddy after rain' and dogs allowed come from Maine by Foot (updated July 2026), an independent guide. The town's December 2026 newsletter announces the trail grant and doesn't say open or closed. Look again in May 2027.

### Attean Overlook and Owl's Head Trail, Jackman

- Pin: 45.58306, -70.17919 (confirm). From a local directory's directions link, not an official page. The rest area is about 4.25 road miles south of the Route 15 junction and this point may be a little far out. Confirm in OpenStreetMap (Attean View rest area), then drop pa.
- Hours: no official sentence found. The card says "No hours posted, so plan a daylight visit"
- Cost: no official sentence found. The card says "No fee listed"
- Parking: "This overlook is a rest area with picnic tables and portable facilities and is the beginning of the Owl's Head Trail." https://oldcanadaroadbyway.org/hiking/
- Sources: https://oldcanadaroadbyway.org/hiking/ , https://www.jackmanmaine.us/biking-hiking , https://oldcanadaroadbyway.org/jackman-moose-river/ , https://forksarea.com/hiking/
- Notes: Trail length: chamber 0.7 mile round trip, Maine by Foot 0.3 each way, byway and Forks chamber 1.5 round trip. The first two agree, so the card says under a mile. The byway plan says the land is private (Weyerhaeuser), open as a rest area. No source says whether the lot is plowed.

### Parlin Pond Picnic Area, Parlin Pond Township (south of Jackman)

- Pin: none yet. Needs a lookup. Pin the pull-off with the stone tables; the launch sits across Route 201 from the start of Spencer (Hardscrabble) Road.
- Hours: no official sentence found. The card says "No hours posted, so plan a daylight visit"
- Cost: no official sentence found. The card says "No fee listed"
- Parking: no official sentence found. The card says "Pull-off beside Route 201 at Parlin Pond. We've checked but nowhere official lists this information."
- Sources: https://oldcanadaroadbyway.org/foliage-viewing/ , https://oldcanadaroadbyway.org/jackman-moose-river/ , https://nsbfoundation.com/nb/old-canada-road-national-scenic-byway/ , https://forksarea.com/Scenic-drives/
- Notes: One source calls the picnic area and boat launch one stop; others describe them apart. If the map shows two spots, pin the picnic area. m 5-10 is our call.

### The Falls Rest Area (Jim Mac Falls), Sandy Bay Township (north of Jackman)

- Pin: 45.73633, -70.29567 (confirm). New England Waterfalls' trailhead point (45.736333,-70.295667), an independent site. Its distance from Jackman (8.9 road miles) fits. Confirm in OpenStreetMap, then drop pa.
- Hours: no official sentence found. The card says "No hours posted, so plan a daylight visit"
- Cost: no official sentence found. The card says "No fee listed"
- Parking: "Beginning at the north end of the parking lot, you will start to see the falls ahead as the path leads to the brook below." https://stqry.app/projects/5966/tour/27956/preview
- Sources: https://stqry.app/projects/5966/tour/27956/preview , https://oldcanadaroadbyway.org/explore-the-byway/ , https://www.jackmanmaine.us/play
- Notes: The same independent site says there are picnic tables. No official page does, so they are left off. m 5-10 is our call. Also called Sandy Bay Falls.

### Forest Hills Nature Trail, Jackman

- Pin: 45.63789, -70.26264 (confirm). Copied from the listed Jackman Public Library next door, where walkers are told to park. Move it to the trail start if the map shows one.
- Hours: no official sentence found. The card says "No hours posted; it's behind the school, so weekends and school breaks are best"
- Cost: no official sentence found. The card says "No fee listed"
- Parking: "park near the library, which will be on your left if you’re headed north out of Jackman on Route 201." https://mainebyfoot.com/forest-hills-nature-trail-jackman/
- Sources: https://jackmanme.net/newsletters , https://www.centralmaine.com/2023/10/04/jackman-teen-completes-eagle-scout-service-project/ , https://mainebyfoot.com/forest-hills-nature-trail-jackman/
- Notes: The town's June 2026 newsletter lists the trail on its summer bingo card for families, which is the sign that it's open to all. Length, surface and tree signs are from Maine by Foot (updated July 2026). Keeping to weekends and breaks is our caution. Weekend hours in h follow from it.

### Jackman-Moose River Valley Historical Society Museum, Jackman

- Pin: 45.63434, -70.26185 (confirm). A local directory's point (45.6343421,-70.2618461) for the street address. Confirm against the state address file for 574 Main Street, then drop pa.
- Hours: "Open Fri–Sun, Noon–4 PM (May–Oct)" https://oldcanadaroadbyway.org/history-heritage/
- Cost: no official sentence found. The card says "No admission price listed"
- Parking: no official sentence found. The card says "574 Main Street, Jackman. We've checked but nowhere official lists this information."
- Sources: https://oldcanadaroadbyway.org/history-heritage/
- Notes: Hours are the scenic byway's. The society's own Google Site asks for a sign-in, so it couldn't be read. A directory says the building was once the fire station; the byway says town hall.

### Jackman Public Boat Launch (Big Wood Lake), Jackman

- Pin: 45.61975, -70.2576. Maine Trail Finder gives this point for the Jackman Public Boat Launch.
- Hours: no official sentence found. The card says "No hours posted, so plan a daylight visit"
- Cost: no official sentence found. The card says "No fee listed"
- Parking: "we were able to triple the size of the lot" https://jackmanme.net/vertical/sites/%7B51EB72E9-3442-4EDF-AC20-00E0B0D413C3%7D/uploads/Jackman_Newsletter_September_2026(1).pdf
- Sources: https://www.jackmanmaine.us/boating , https://www.mainetrailfinder.com/trails/trail/moose-river-bow-trip , https://maine.gov/holeb , https://apps.web.maine.gov/dacf/parks/docs/maineboatsitelist.pdf , https://jackmanme.net/newsletters
- Notes: The state's boat site list has it as Wood Pond, owned by the town, hard ramp. The town's June 2026 bingo card also names a Big Wood Beach; nothing official says where it is, so it isn't on the card. Drop 'due to finish in spring 2027' after that.

### Dead River and Salmon Stream Trail, West Forks

- Pin: none yet. Needs a lookup. Pin the lot by the cemetery on Dead River Road, West Forks.
- Hours: no official sentence found. The card says "No hours posted, so plan a daylight visit"
- Cost: no official sentence found. The card says "No fee listed"
- Parking: "Drive a short distance until you come to the trailhead parking lot near a family cemetery." https://oldcanadaroadbyway.org/biking/
- Sources: https://oldcanadaroadbyway.org/biking/ , https://mainebyfoot.com/dead-river-trail-west-forks/
- Notes: Length, access and tables are the byway's. Gravel surface and dogs are from Maine by Foot. That guide says one grassy stretch crosses a rafting company's property; the byway still sends families there.

### West Forks Ball Field and Ice Rink, West Forks

- Pin: none yet. Needs a lookup. Pin the Ball Field parking by the Route 201 bridge in West Forks.
- Hours: "Open to the public, a family friendly place to spend a winter day in the West Forks!" https://westforks.org/community/
- Cost: no official sentence found. The card says "No fee listed"
- Parking: "Parking at the Ball Field is recommended." https://oldcanadaroadbyway.org/biking/
- Sources: https://westforks.org/community/ , https://westforks.org/ , https://oldcanadaroadbyway.org/biking/ , https://forksarea.com/category-directory/snowshoe-ski-skate/
- Notes: The rink was announced December 2024 and the page was last changed April 2025. The Forks chamber still lists it. Nobody has posted that it's up this winter, so call before listing it as open now. 'Bring your own skates' because no page mentions loaners.

### Little Kineo Mountain, Days Academy Grant Township (Moosehead Lake)

- Pin: 45.73508, -69.68575. Maine Trail Finder's point for the trail. Confirm it falls on the road and not the summit.
- Hours: no official sentence found. The card says "No hours posted, so plan a daylight visit"
- Cost: The page's Fees field says No. https://www.mainetrailfinder.com/trails/trail/little-kineo
- Parking: "There is room for several vehicles at the trailhead, which is marked." https://www.mainetrailfinder.com/trails/trail/little-kineo
- Sources: https://www.mainetrailfinder.com/trails/trail/little-kineo , https://www.maine.gov/DACF/parksearch/PropertyGuides/PDF_GUIDE/moosehead-lake-shoreline-guide.pdf
- Notes: The steep first lookout comes from a family's comment dated October 28, 2026. m 5-11 follows 'passenger vehicle in the non-winter months'.

### Number 5 Mountain (Leuthold Forest Preserve), Leuthold Forest Preserve (southwest of Jackman)

- Pin: none yet. Needs a lookup. Pin where cars stop on Spencer Road at mile 16.6 (Conservancy sign). The tower is at 45.50115,-70.38694 (Forest Fire Lookout Association), so the road point should be a few miles from there. The Conservancy's own point (45.47483,-70.37393) marks the preserve, not the trailhead.
- Hours: "Sunrise to Sunset" https://www.nature.org/en-us/get-involved/how-to-help/places-we-protect/me-leuthold-forest-preserve/
- Cost: no official sentence found. The card says "No fee listed"
- Parking: "Most cars should park here and hikers should walk the .5 miles up the rough jeep track." https://oldcanadaroadbyway.org/hiking/
- Sources: https://www.nature.org/en-us/get-involved/how-to-help/places-we-protect/me-leuthold-forest-preserve/ , https://oldcanadaroadbyway.org/hiking/ , https://www.jackmanmaine.us/biking-hiking
- Notes: The Conservancy page gives no township, so the town line names the preserve; use the PC's town file if it has the right one. Round trip: a newspaper says about 6 miles, the chamber 3 each way, the byway 2.6. The camp plaque is the byway's.

### B-52 Memorial on Elephant Mountain, Greenville

- Pin: 45.52714, -69.43384. Maine Trail Finder's point. The path is only 0.2 mile, so trailhead and wreck are close together.
- Hours: no official sentence found. The card says "No hours posted, so plan a daylight visit"
- Cost: The page's Fees field says No. https://www.mainetrailfinder.com/trails/trail/b-52-crash-site-trail
- Parking: "after about 8 miles you will see the trailhead and a parking area." https://www.mainetrailfinder.com/trails/trail/b-52-crash-site-trail
- Sources: https://www.mainetrailfinder.com/trails/trail/b-52-crash-site-trail
- Notes: East of Moosehead, so outside the area asked about, but missing from the map and well known. The page says the trail crosses private land and has a no-harvest zone around it.

### The Birches Resort Cross-Country Ski Trails, Rockwood

- Pin: 45.70049, -69.78709. Same resort as the listed Moose Cruises, so its pin is copied.
- Hours: no official sentence found. The card says "Once there's enough snow; check the resort's ski trail report"
- Cost: "Season Passes available for $70.00." https://www.birches.com/resort-info/activities/cross-country-skiing/ (The day prices sit in a table: half day $11 adult, $8 child; full day $14 and $10; children under 12)
- Parking: no official sentence found. The card says "281 Birches Road, Rockwood. We've checked but nowhere official lists this information."
- Sources: https://www.birches.com/resort-info/activities/cross-country-skiing/ , https://www.birches.com/resort-info/activities/snowshoeing/ , https://www.birches.com/winter/trail-reports/x-country-ski-trail-report/
- Notes: The home page (read as of December 22, 2026) says trails get groomed as soon as there's reliable snow. The price page was last changed in February 2026.

## Left out, and why

| Place | Why |
|---|---|
| Grand Falls on the Dead River | Maine Huts & Trails says the trails around its hut are temporarily closed after flood damage, and a bridge on the falls trail is ruined. Local chambers still send people there by 14 miles of logging road. Best one to look at again, June 2027 |
| Coburn Mountain | Steep, rocky snowmobile track with no sign, and the road needs a high-clearance vehicle |
| Williams Mountain | State page says the trailhead is not built yet; hikers report prickly, overgrown stretches |
| Big Spencer Mountain | Ladders and steep, eroding ground |
| Boundary Bald Mountain | Rated strenuous. Trail repairs planned for spring 2027 |
| Burnt Jacket Mountain | Starts behind a gate, then an unmarked track |
| Sally Mountain | Needs a boat across Attean Pond, then crosses an active railroad |
| Mosquito Mountain, The Forks | Steep, faded markers, room for two or three cars, and no land manager named |
| Magic Falls trail | Ends at big whitewater below a dam that releases water |
| Holeb Landing | 12 miles of logging road to a boat launch and campsites. Fine for a canoe trip, thin for an afternoon |
| Attean Landing | Private road, sometimes gated, with reports of no-parking signs. The town launch covers it |
| Kennebec West Outlet paddle | 11 miles with rapids and an open-water crossing |
| Allagash Mountain | A mile's walk past a gate before the climb starts, deep in the woods behind a paid checkpoint |
| Eagle Lake tramway and locomotives | Reached by water only, at least 6 miles of paddling |
| Round Pond Mountain | Trailhead reached by canoe or kayak only |
| Pittston Farm | A working lodge for snowmobilers and hunters. Its site says nothing for day visitors or about a museum |
| Armand Pomerleau Park, Jackman | A town park with covered picnic tables, but no official page gives its place or hours |
| Big Wood Beach, Jackman | Named on the town's June 2026 family bingo card. Nothing official says where it is. A call to the town office (207-668-2111) would settle this and the park |
| St. Francis Historical Society, turntable | By appointment only |

Between 46 N and Allagash village nothing passed. It is private working forest behind paid checkpoints: day use is $13 for Maine residents and $18 for others, free under 18 and at 70 and over (https://northmainewoods.org/?p=18545). The good things there are canoe trips. Churchill Dam and Deboullie, both already live, are the two real drive-to places.

Already live, so not repeated: Moxie Falls, Mount Kineo, Pleasant Pond Mountain, Forks Area Scenic Trail, Deboullie, Saint John Valley Heritage Trail, Allagash Historical Society Museum.

## Small fixes to live listings

- **Forks Area Scenic Trail:** the south lot has picnic tables and no restroom (https://oldcanadaroadbyway.org/foliage-viewing/). Add the `picnic` flag, and `freepark`, since the card already says its three lots are free.
- **Moxie Falls:** the Forks chamber and the byway both list it as a winter snowshoe walk to see the ice (https://oldcanadaroadbyway.org/home/winter-on-the-byway/). Worth a line in the tip.

## Event leads in Jackman

- Friday family movie nights in July, free, Town Office Park (2026 dates have passed; look in the town's June 2027 newsletter).
- Family Engagement Night with a poetry workshop for Pre-K to grade 4, Wednesday, March 10, 2027, 5:30 to 7 pm, Forest Hills Consolidated School. From the town's December 2026 newsletter, https://jackmanme.net/newsletters.

## Look again

- May 2027: Slidedown Falls trail repairs; the Jackman launch parking lot.
- June 2027: Grand Falls.
- Before relying on it this winter: whether the West Forks rink is up (207-281-6586).

## How pages were read, and which refused

Everything was read from the cloud with a page reader, not from the owner's PC. Some state pages came as stored copies with no date.

- **Read from maine.gov** (it refuses the PC, so these can't be rechecked there): the Moosehead shoreline guide, the Holeb page, the state boat site list, and the guides for the Allagash, Deboullie and Seboomook. On the cards they back only the Attean pavilion, the town launch and state ownership at Little Kineo.
- **Refused or failed, and left alone:** sunjournal.com, openstreetmap.org, mapquest.com and alltrails.com (robots rules); three maine.gov pages (a DOT project PDF, the boat launch web page, the Allagash map file); the Jackman town grounds page; the historical society's Google Site, which asks for a sign-in.
- **centralmaine.com** is on the PC's refused list. Two facts came from it: the maple operations at Slidedown Falls and the school trail's use.
