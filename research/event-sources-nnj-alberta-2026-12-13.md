# Free Afternoons: event sources and events for North Jersey and Central Alberta
Researched 2026-12-13 for the Dec 28 goal. Research only: nothing was committed. Every event fact was read on the host's own page (or its own data feed), never an aggregator. Window: Dec 13, 2026 to Mar 13, 2027.

## Summary
- About 160 sources mapped (North Jersey: 28 libraries, about 55 parks, nature centers, museums, theaters, farms and towns. Central Alberta: about 40 Red Deer-area sources and 38 Calgary, Edmonton and mountain-park sources).
- 20 tested feeds of the three types the scanner reads (15 North Jersey, 5 Alberta), ready for tools/event-feeds.json.
- 199 events: 139 North Jersey, 60 Central Alberta. 33 NJ and 44 AB events use places that already exist and pass `DRY=1 node tools/add-events.js` today. The other 106 NJ and 16 AB events need their host added as a place first (list below).
- Left out on purpose: Ice Magic at Lake Louise (tickets only for guests of participating hotels and local residents).

## Hand-off for the Claude Code session (do these in order)
1. Read CLAUDE.md as usual. Note: CLAUDE.md is not in the GitHub repo (it lives only on the PC), so this research followed REVIEW.md and the file headers.
2. **Scanner: add a North Jersey region.** `tools/events-scan.js` only knows `maine` and `reddeer` (region and events file are hard-coded). Add `nnj` (events file `nnj/events.js`, tz America/New_York), and paste the `nnj` block below into `tools/event-feeds.json`. Paste the `reddeer` feeds into its empty `feeds` array.
3. **Timezone quirk:** both NJ Audubon iCal feeds stamp local New Jersey times with a Z (UTC). Without a per-feed fix (for example `"floating": true` to ignore the Z), those events will read five hours off.
4. Run `node tools/events-scan.js reddeer` and the new `nnj` scan. Feeds were tested from the research tools, so confirm each one loads from the PC. Untested-but-likely feeds (LibraryMarket libraries, Google Calendar libraries, Squarespace sites) are in the source maps; try `--probe` on them from the PC, since some only blocked the research fetcher.
5. **Add places** for the hosts in "New places needed" (tools/add-places.js, facts from each official site). North Jersey has no libraries, theaters, zoos or farms in places.js yet, so this is the biggest unlock: about 106 NJ events wait on it.
6. Save the event arrays below as JSON files and add them with `node tools/add-events.js nnj/events.js nnj/places.js FILE.json` (and the reddeer equivalent). Use `DRY=1` first. Past dates drop out on their own (for example the Dec 14 Holiday Train stops).
7. Fix existing Alberta entries (list below), then `node tools/check.js`, and publish only on All clear and the owner's yes.
8. Worth building next (biggest gains): scanner types for **BiblioCommons** (Red Deer and Edmonton public libraries), **Parkland Regional Library's JSON API** (every PRL member library, filterable by audience), **Engaged Patrons** (Pequannock, Lincoln Park, Rockaway Township, Madison: the richest kids' calendars near Kinnelon), and a page reader for **Morris County Parks** (the most valuable NJ family source, with no feed).
9. Rechecks on a calendar: mid-January for Family Day (Feb 15, 2027) at Reynolds-Alberta, Royal Tyrrell, Ponoka, Stettler, Studio Bell and Silver Skate; Morris Parks January to March programs as soon as they post; NJ First Day Hikes list; maple sugaring dates (Weis, Trailside, Great Swamp); Kinnelon Public Library by hand (its Assabet calendar blocked every fetch, so no Kinnelon events are in this list yet).

## Feed entries for tools/event-feeds.json
Each `skip` regex is meant to be matched case-insensitively (the scanner already uses the `i` flag).
```json
{
 "nnj": {
  "tz": "America/New_York",
  "feeds": [
   {
    "at": "Franklin Lakes Public Library",
    "type": "ical",
    "url": "https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10284",
    "skip": "\\bteen|adult|closed|board of trustees|grades 6-12"
   },
   {
    "at": "Wyckoff Public Library",
    "type": "ical",
    "url": "https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10344",
    "skip": "\\bteen|adult|closed|book club|board|monday movies|mah ?jongg|yoga|tech help"
   },
   {
    "at": "Oakland Public Library (NJ)",
    "type": "ical",
    "url": "https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10316",
    "skip": "\\bteen|adult|closed|scout|cub|pack \\d+|board|book club|tiny treasures"
   },
   {
    "at": "Montclair Public Library",
    "type": "ical",
    "url": "https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10306",
    "skip": "\\bteen|adult|senior|closed|board|book club|esl|tech|medicare|resume|job"
   },
   {
    "at": "Morristown & Morris Township Library",
    "type": "ical",
    "url": "https://mmtlibrary.libcal.com/ical_subscribe.php?src=p&cid=21894",
    "skip": "closed|book sale"
   },
   {
    "at": "Wayne Public Library",
    "type": "ical",
    "url": "https://waynepubliclibrary.libcal.com/ical_subscribe.php?src=p&cid=16730",
    "skip": "\\bteen|adult|senior|closed|board|book club|lunchbox learning|tech|esl|mah ?jongg|yoga|knit"
   },
   {
    "at": "West Milford Township Library",
    "type": "tribe",
    "url": "https://www.wmtl.org",
    "skip": "\\bteen|adult|closed|board of trustees|book club"
   },
   {
    "at": "Ringwood Public Library",
    "type": "tribe",
    "url": "https://www.ringwoodlibrary.org",
    "skip": "\\bteen|y\\.a\\.|adult|senior|closed|writing from the heart|french|mah ?jong|fiber arts|sketching|tech class|wellness evening"
   },
   {
    "at": "Randolph Township Free Public Library",
    "type": "tribe",
    "url": "https://randolphlibrarynj.org",
    "skip": "\\bteen|adult|closed|chair yoga|book club(?!.*grade)|comedy|tax"
   },
   {
    "at": "NJ Audubon Lorrimer Sanctuary",
    "type": "ical",
    "url": "https://njaudubon.org/calendar/category/lorrimer-sanctuary/list/?ical=1",
    "skip": "(?i)DeKorte|Barnegat|Fire Cider|Soap Making|Sowing|Phonograph|Wreath|Centerpiece|Coffee and Birds|Tree ID Hike"
   },
   {
    "at": "Scherman Hoffman Wildlife Sanctuary",
    "type": "ical",
    "url": "https://njaudubon.org/?post_type=tribe_events&tribe_events_cat=scherman-hoffman-wildlife-sanctuary&ical=1&eventDisplay=list",
    "skip": "(?i)Yoga|VIRTUAL|Photography|Lord Stirling|Hawk Rise|Duck Identification|Workshop|Lecture|Book"
   },
   {
    "at": "The Growing Stage (Palace Theatre)",
    "type": "ical",
    "url": "https://growingstage.com/events/?ical=1",
    "skip": "(?i)Classes Begin|Registration Opens|Creative Arts Academy"
   },
   {
    "at": "Duke Farms",
    "type": "tribe",
    "url": "https://www.dukefarms.org",
    "skip": "(?i)Campus Open|Campus Closed|Farm Barn Cafe|Wildlife & Ecosystem Recovery"
   },
   {
    "at": "Alstede Farms",
    "type": "tribe",
    "url": "https://www.alstedefarms.com",
    "skip": "(?i)Cut Your Own Christmas Tree"
   },
   {
    "at": "Dey Mansion",
    "type": "tribe",
    "url": "https://seepassaiccounty.org",
    "skip": "(?i)WP Presents|Shea|Artist Talk|PCAC|Rea House|Waistcoat"
   }
  ]
 },
 "reddeer": {
  "tz": "America/Edmonton",
  "feeds": [
   {
    "at": "Flatiron Building Museum",
    "type": "tribe",
    "url": "https://lacombemuseum.com",
    "skip": "(?i)^(throwing clay|lacombe through the years)$"
   },
   {
    "at": "Heritage Park Historical Village",
    "type": "tribe",
    "url": "https://heritagepark.ca",
    "skip": "Murder at the Park|Love, Sex|Culturally Speaking|Holiday Tea|Breakfast Buffet|History Keepers"
   },
   {
    "at": "Glenbow Ranch Provincial Park",
    "type": "tribe",
    "url": "https://grpf.ca"
   },
   {
    "at": "Fish Creek Provincial Park – Bow Valley Ranch",
    "type": "tribe",
    "url": "https://friendsoffishcreek.org",
    "skip": "Soundwalk|AGM|Annual General|Volunteer"
   },
   {
    "at": "Alberta Aviation Museum",
    "type": "tribe",
    "url": "https://albertaaviationmuseum.com"
   }
  ]
 }
}
```

## Existing Alberta events to fix
- **MAGnificent Saturdays (MAG):** now titled "MAGSaturdays: [project]" each week; the museum's store lists $0 to $5. Rename and recheck the cost text.
- **StoryBook Theatre:** Oliver! runs Feb 26 to Mar 21 (entry ends Mar 20); The Little Mermaid runs May 21 to Jun 20 (entry ends May 30).
- **Homeschool History (Musée Héritage):** the series also runs Feb 17 (added below as its own entry; could be merged as an extra date) and Mar 17.
- **Military Museums Family Day:** the page tags it "18+ Only" while describing an all-ages day. Confirm with the museum before featuring it.
- **Red Deer Public Library storytimes** also run at a Collicutt Centre location that isn't a place yet.
- Nothing in the current list looks cancelled.

## Events ready now: North Jersey (33, hosts already in nnj/places.js)
```json
[
 {
  "n": "Owl Pellet Dissection",
  "at": "Great Swamp Outdoor Education Center",
  "d": [
   "2026-12-13"
  ],
  "s": "14:00",
  "e": "15:30",
  "ag": "7+",
  "ct": "$15 per child",
  "reg": 1,
  "ed": "Kids learn how owls hunt and digest, then pull apart a real owl pellet to find out what the owl ate.",
  "web": "www.morrisparks.net/events/owl-pellet-dissection-5/",
  "src": [
   "https://www.morrisparks.net/events/owl-pellet-dissection-5/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Jolly Old Christmas",
  "at": "Historic Speedwell",
  "d": [
   "2026-12-13"
  ],
  "s": "10:00",
  "e": "15:00",
  "ag": "All ages",
  "ct": "$5 per person",
  "ed": "A 19th-century style Christmas with a called country dance, Civil War reenactors in camp, seasonal crafts and demonstrations, and an afternoon visit from Santa.",
  "web": "www.morrisparks.net/events/jolly-old-christmas-6/",
  "src": [
   "https://www.morrisparks.net/events/jolly-old-christmas-6/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Scavenger Hunt: Winter Stars",
  "at": "Frelinghuysen Arboretum",
  "d": [
   "2026-12-13",
   "2026-12-14",
   "2026-12-15",
   "2026-12-16",
   "2026-12-17",
   "2026-12-18",
   "2026-12-19",
   "2026-12-20",
   "2026-12-21",
   "2026-12-22",
   "2026-12-23",
   "2026-12-24",
   "2026-12-25",
   "2026-12-26",
   "2026-12-27",
   "2026-12-28",
   "2026-12-29",
   "2026-12-30"
  ],
  "s": "10:00",
  "e": "16:00",
  "ed": "Families walk the winter garden hunting for the sights on a photo list, and get a small prize for finishing.",
  "web": "www.morrisparks.net/events/family-scavenger-hunt-winter-stars/",
  "src": [
   "https://www.morrisparks.net/things-to-do/calendar/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Festival of Trees",
  "at": "Frelinghuysen Arboretum",
  "d": [
   "2026-12-18",
   "2026-12-19",
   "2026-12-29",
   "2026-12-30",
   "2026-12-31"
  ],
  "s": "10:00",
  "e": "16:00",
  "ag": "All ages",
  "ct": "$10 per person",
  "reg": 1,
  "ed": "Walk through the arboretum's mansion decked out for the holidays, with trees decorated by scouts, families, floral designers and garden clubs. This year's trees take America's 250th as their theme.",
  "web": "www.morrisparks.net/events/festival-of-trees/",
  "src": [
   "https://www.morrisparks.net/events/festival-of-trees/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Homeschool Days: Animal Games",
  "at": "Great Swamp Outdoor Education Center",
  "d": [
   "2026-12-15"
  ],
  "s": "13:30",
  "e": "15:00",
  "ed": "Children play some of the world's oldest animal-themed games, which build the awareness and stalking skills animals use to survive.",
  "web": "www.morrisparks.net/events/homeschool-days-animal-games-5/",
  "src": [
   "https://www.morrisparks.net/things-to-do/calendar/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Story Hour at the Festival of Trees",
  "at": "Frelinghuysen Arboretum",
  "d": [
   "2026-12-16"
  ],
  "s": "10:30",
  "e": "11:30",
  "ag": "3-5",
  "ct": "$10 per child with an adult",
  "reg": 1,
  "ed": "Preschoolers hear holiday stories inside the decorated mansion, and the ticket also covers Festival of Trees admission for one adult and one child. A second session runs 1:00 to 2:00 pm.",
  "web": "www.morrisparks.net/events/story-hour-at-the-festival-of-trees-6/",
  "src": [
   "https://www.morrisparks.net/events/story-hour-at-the-festival-of-trees-6/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Winter Solstice Celebration",
  "at": "Great Swamp Outdoor Education Center",
  "d": [
   "2026-12-18"
  ],
  "s": "18:30",
  "e": "19:30",
  "ag": "6+ with an adult",
  "ct": "$12 per person",
  "reg": 1,
  "ed": "Families gather around a campfire under the winter moon with hot cider and toasted marshmallows while storytellers share the history, science and lore of the solstice.",
  "web": "www.morrisparks.net/events/winter-solstice-celebration-6/",
  "src": [
   "https://www.morrisparks.net/events/winter-solstice-celebration-6/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Ornaments from Natural Materials",
  "at": "Great Swamp Outdoor Education Center",
  "d": [
   "2026-12-19"
  ],
  "s": "13:00",
  "e": "14:30",
  "ag": "13+ with an adult",
  "ct": "$10 per person",
  "reg": 1,
  "ed": "Teens and adults make holiday ornaments from natural materials, with all supplies provided.",
  "web": "www.morrisparks.net/events/ornaments-from-natural-materials-5/",
  "src": [
   "https://www.morrisparks.net/events/ornaments-from-natural-materials-5/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Evergreens for Littles",
  "at": "Pyramid Mountain Natural Historic Area",
  "d": [
   "2026-12-20"
  ],
  "s": "10:00",
  "e": "11:00",
  "ag": "2-5 with an adult",
  "ct": "$8 per child",
  "reg": 1,
  "ed": "Little ones learn about evergreen trees through a story, a song and a short hike, then taste pine needle tea.",
  "web": "www.morrisparks.net/events/evergreens-for-littles-5/",
  "src": [
   "https://www.morrisparks.net/events/evergreens-for-littles-5/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Hot Chocolate Walk",
  "at": "Fosterfields Living Historical Farm",
  "d": [
   "2026-12-20"
  ],
  "s": "11:00",
  "e": "12:00",
  "ag": "All ages",
  "ct": "$5 per person",
  "reg": 1,
  "ed": "Farm staff lead a walk around Fosterfields with hot chocolate along the way, showing how the farm and its animals change as the weather turns cold. A second walk runs 1:00 to 2:00 pm.",
  "web": "www.morrisparks.net/events/hot-chocolate-walk-5/",
  "src": [
   "https://www.morrisparks.net/events/hot-chocolate-walk-5/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Holiday Heights Hike",
  "at": "Pyramid Mountain Natural Historic Area",
  "d": [
   "2026-12-26"
  ],
  "s": "10:00",
  "e": "12:30",
  "ed": "A ranger leads a climb up Pyramid Mountain over the holiday break, with snowshoes available to rent if there is snow on the ground.",
  "web": "www.morrisparks.net/events/holiday-heights-hike-5/",
  "src": [
   "https://www.morrisparks.net/things-to-do/calendar/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Nature Walk",
  "at": "Great Swamp Outdoor Education Center",
  "d": [
   "2026-12-27"
  ],
  "s": "10:00",
  "e": "11:00",
  "ag": "All ages",
  "ct": "Free",
  "reg": 1,
  "ed": "A naturalist leads families along the trails to look for winter wildlife and talk about how local animals get by.",
  "web": "www.morrisparks.net/events/family-nature-walk-7/",
  "src": [
   "https://www.morrisparks.net/events/family-nature-walk-7/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Creatures of the Night",
  "at": "Great Swamp Outdoor Education Center",
  "d": [
   "2026-12-27"
  ],
  "s": "16:00",
  "e": "17:00",
  "ag": "8+ with an adult",
  "ct": "$8 per child",
  "reg": 1,
  "ed": "At dusk, families follow the trails looking for signs of animals that are most active after dark. Bring a flashlight.",
  "web": "www.morrisparks.net/events/creatures-of-the-night-5/",
  "src": [
   "https://www.morrisparks.net/events/creatures-of-the-night-5/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Day Off with Nature: Seeds",
  "at": "Great Swamp Outdoor Education Center",
  "d": [
   "2026-12-28"
  ],
  "s": "09:00",
  "e": "15:00",
  "ag": "6-10",
  "ct": "$65 per child",
  "reg": 1,
  "ed": "A winter-break nature day camp on where seeds come from, with a seed-hunting hike, games, observation and a craft. Kids bring a lunch and a nut-free snack.",
  "web": "www.morrisparks.net/events/day-off-with-nature-seeds-5/",
  "src": [
   "https://www.morrisparks.net/events/day-off-with-nature-seeds-5/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Day Off with Nature: Snow",
  "at": "Great Swamp Outdoor Education Center",
  "d": [
   "2026-12-29"
  ],
  "s": "09:00",
  "e": "15:00",
  "ag": "6-10",
  "ct": "$65 per child",
  "reg": 1,
  "ed": "A winter-break nature day camp on the science of snow and clouds, ending with paper snowflakes.",
  "web": "www.morrisparks.net/events/day-off-with-nature-snow-5/",
  "src": [
   "https://www.morrisparks.net/events/day-off-with-nature-snow-5/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Day Off with Nature: Winter Birds",
  "at": "Great Swamp Outdoor Education Center",
  "d": [
   "2026-12-30"
  ],
  "s": "09:00",
  "e": "15:00",
  "ag": "6-10",
  "ct": "$65 per child",
  "reg": 1,
  "ed": "A winter-break nature day camp about the birds that stay through winter and how they survive, with a bird feeder to make.",
  "web": "www.morrisparks.net/events/day-off-with-nature-winter-birds-5/",
  "src": [
   "https://www.morrisparks.net/events/day-off-with-nature-winter-birds-5/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Day Off with Nature: Tracks and Signs",
  "at": "Great Swamp Outdoor Education Center",
  "d": [
   "2026-12-31"
  ],
  "s": "09:00",
  "e": "15:00",
  "ag": "6-10",
  "ct": "$65 per child",
  "reg": 1,
  "ed": "A winter-break nature day camp on reading animal tracks and the other signs wildlife leaves behind.",
  "web": "www.morrisparks.net/events/day-off-with-nature-tracks-and-signs-6/",
  "src": [
   "https://www.morrisparks.net/events/day-off-with-nature-tracks-and-signs-6/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Twelfth Night Party",
  "at": "Dey Mansion",
  "d": [
   "2027-01-09"
  ],
  "s": "16:00",
  "e": "20:00",
  "reg": 1,
  "ed": "Close out the holidays 18th-century style with period music, holiday crafts, parlor games and treats, then help carry the greenery out to the fire pit for a last lighting.",
  "web": "seepassaiccounty.org/event/twelfth-night-party/",
  "src": [
   "https://seepassaiccounty.org/event/twelfth-night-party/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Planetarium: Zula Patrol: Down to Earth",
  "at": "Newark Museum of Art",
  "d": [
   "2026-12-13",
   "2026-12-17",
   "2026-12-18",
   "2026-12-19",
   "2026-12-20",
   "2026-12-24",
   "2026-12-26",
   "2026-12-27",
   "2026-12-31",
   "2027-01-02",
   "2027-01-03"
  ],
  "ag": "4+",
  "ct": "$10",
  "reg": 1,
  "ed": "A planetarium show for younger kids in which the Zula Patrol try to stop a villain from dumping toxic waste. Shows run at 2 pm Thursdays and Fridays and at 1 and 2 pm on weekends, and seats are capped at 50.",
  "web": "newarkmuseumart.org/event/planetarium-shows-dec-2026/",
  "src": [
   "https://newarkmuseumart.org/event/planetarium-shows-dec-2026/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Drop In: Cultural Heritage",
  "at": "Newark Museum of Art",
  "d": [
   "2026-12-13",
   "2026-12-19",
   "2026-12-20"
  ],
  "s": "13:00",
  "e": "16:00",
  "ct": "Free with general admission tickets",
  "ed": "Families share stories and traditions and make something to keep: a family flag or banner on Saturday and a wooden ornament on Sunday. There is also a 3D snowflake project on symmetry and crystal patterns.",
  "web": "newarkmuseumart.org/event/dec-2026-family-dropin/",
  "src": [
   "https://newarkmuseumart.org/event/dec-2026-family-dropin/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "What Can a Tune Do?: An Interactive Family Concert with Decoda",
  "at": "Morris Museum",
  "d": [
   "2027-01-30"
  ],
  "s": "13:00",
  "ct": "$33 general, $28 members, $23 youth",
  "reg": 1,
  "ed": "An hour-long chamber concert for young listeners in which a flutist and string trio from Carnegie Hall's affiliate ensemble play, demonstrate how musicians work together and invite the audience to join in.",
  "web": "morrismuseum.org/live-arts/decoda-presents-flute-strings",
  "src": [
   "https://morrismuseum.org/live-arts/decoda-presents-flute-strings"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Meet the Reptiles",
  "at": "Scherman Hoffman Wildlife Sanctuary",
  "d": [
   "2026-12-13"
  ],
  "s": "13:00",
  "e": "14:00",
  "ct": "$10.00 per family",
  "reg": 1,
  "ed": "An up-close indoor visit with the sanctuary's snakes and turtles, looking at their patterns and how they get through the winter.",
  "web": "njaudubon.org/event/nj-audubon-meet-the-reptiles-2/",
  "src": [
   "https://njaudubon.org/event/nj-audubon-meet-the-reptiles-2/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "The January Night Sky",
  "at": "Scherman Hoffman Wildlife Sanctuary",
  "d": [
   "2027-01-03"
  ],
  "s": "16:00",
  "e": "17:00",
  "ct": "$10 members / $15 nonmembers",
  "reg": 1,
  "ed": "A naturalist tells the myths behind Orion, Gemini and other winter constellations indoors, then takes the group outside to find the Big and Little Dippers and any visible planets.",
  "web": "njaudubon.org/event/nj-audubon-the-january-night-sky/",
  "src": [
   "https://njaudubon.org/event/nj-audubon-the-january-night-sky/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Winter Solstice Campfire and Night Hike",
  "at": "Tenafly Nature Center",
  "d": [
   "2026-12-20"
  ],
  "s": "16:00",
  "reg": 1,
  "ed": "Mark the longest night of the year with a campfire and a night hike through the nature center's woods.",
  "web": "tenaflynaturecenter.org/seasonal-programs/",
  "src": [
   "https://tenaflynaturecenter.org/seasonal-programs/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Nature Story Time",
  "at": "Tenafly Nature Center",
  "d": [
   "2026-12-19",
   "2027-01-16",
   "2027-02-20"
  ],
  "s": "10:00",
  "reg": 1,
  "ed": "A monthly nature-themed story time for young children at the nature center.",
  "web": "tenaflynaturecenter.org/seasonal-programs/",
  "src": [
   "https://tenaflynaturecenter.org/seasonal-programs/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Crafty Critters",
  "at": "Tenafly Nature Center",
  "d": [
   "2027-01-02",
   "2027-02-06",
   "2027-03-06"
  ],
  "s": "14:00",
  "reg": 1,
  "ed": "A monthly hands-on nature craft program for kids.",
  "web": "tenaflynaturecenter.org/seasonal-programs/",
  "src": [
   "https://tenaflynaturecenter.org/seasonal-programs/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Winter Break Camp",
  "at": "Tenafly Nature Center",
  "d": [
   "2026-12-23",
   "2026-12-24",
   "2026-12-28",
   "2026-12-29",
   "2026-12-30",
   "2026-12-31"
  ],
  "s": "09:00",
  "reg": 1,
  "ed": "Nature day camp during the school winter break, with time outdoors in the nature center's preserve.",
  "web": "tenaflynaturecenter.org/seasonal-programs/",
  "src": [
   "https://tenaflynaturecenter.org/seasonal-programs/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "MLK Jr. Day Camp",
  "at": "Tenafly Nature Center",
  "d": [
   "2027-01-18"
  ],
  "s": "09:00",
  "reg": 1,
  "ed": "A one-day nature camp for kids on the Martin Luther King Jr. Day school holiday.",
  "web": "tenaflynaturecenter.org/seasonal-programs/",
  "src": [
   "https://tenaflynaturecenter.org/seasonal-programs/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "February Break Camp",
  "at": "Tenafly Nature Center",
  "d": [
   "2027-02-12",
   "2027-02-15",
   "2027-02-16"
  ],
  "s": "09:00",
  "reg": 1,
  "ed": "Nature day camp over the February school break.",
  "web": "tenaflynaturecenter.org/seasonal-programs/",
  "src": [
   "https://tenaflynaturecenter.org/seasonal-programs/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "First Day Hike",
  "at": "Bear Mountain State Park",
  "d": [
   "2027-01-01"
  ],
  "s": "10:00",
  "e": "14:00",
  "ct": "$10 parking fee",
  "ed": "A challenging guided New Year's Day loop of about 4 miles, up the Major Welch Trail to the summit and down the Appalachian Trail, with stone steps and short rock scrambles. Meet at the kiosk in front of Bear Mountain Inn; sturdy boots needed.",
  "web": "parks.ny.gov/visit/events/first-day-hike-67",
  "src": [
   "https://parks.ny.gov/visit/events/first-day-hike-67"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Friday Walks with Friends",
  "at": "Great Swamp National Wildlife Refuge (Wildlife Observation Center)",
  "d": [
   "2026-12-18",
   "2027-01-01",
   "2027-01-08"
  ],
  "s": "10:00",
  "e": "11:30",
  "ed": "An easy weekly walk along Pleasant Plains Road at your own pace, with birding along the way, starting from the Helen C. Fenske Visitor Center. Binoculars help, and leashed dogs are welcome.",
  "web": "friendsofgreatswamp.org/events/friday-walks-with-friends-2-121/",
  "src": [
   "https://friendsofgreatswamp.org/",
   "https://friendsofgreatswamp.org/events/friday-walks-with-friends-2-121/?occurrence=2026-12-18"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "School's Out, Stars Are In",
  "at": "Hudson River Museum",
  "d": [
   "2026-12-28",
   "2026-12-29",
   "2026-12-30",
   "2026-12-31"
  ],
  "s": "11:00",
  "e": "17:00",
  "ed": "A holiday-break week of family art and science workshops, planetarium laser shows, a live sky show and tours of the museum's Gilded Age house, Glenview.",
  "web": "www.hrm.org/events/schools-out-stars-are-in-sosi/",
  "src": [
   "https://www.hrm.org/events/schools-out-stars-are-in-sosi/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Little Skywatchers: A Cosmic Adventure",
  "at": "Hudson River Museum",
  "d": [
   "2026-12-13",
   "2026-12-19",
   "2026-12-20",
   "2027-01-09",
   "2027-01-10",
   "2027-01-16",
   "2027-01-17",
   "2027-01-23",
   "2027-01-24",
   "2027-01-30"
  ],
  "s": "11:30",
  "e": "12:00",
  "ag": "3-6",
  "reg": 1,
  "ed": "A gentle, musical 30-minute planetarium show where young children learn about the sun, moon, stars and planets while singing along.",
  "web": "www.hrm.org/events/little-skywatchers-a-cosmic-adventure/",
  "src": [
   "https://www.hrm.org/events/little-skywatchers-a-cosmic-adventure/",
   "https://www.hrm.org/calendar/"
  ],
  "checked": "2026-12-13"
 }
]
```

## Events ready now: Central Alberta (44, hosts already in reddeer/places.js)
```json
[
 {
  "n": "The Polar Express Train Ride",
  "at": "Alberta Prairie Railway Excursions",
  "d": [
   "2026-12-13",
   "2026-12-17",
   "2026-12-18",
   "2026-12-19",
   "2026-12-20"
  ],
  "s": "16:30",
  "e": "17:30",
  "ct": "$120 adults; $80 ages 13 and under",
  "reg": 1,
  "ed": "A one-hour round trip from Stettler to the North Pole: families in pyjamas follow along with the story, sip hot chocolate, meet Santa and each child gets a silver sleigh bell, with carols on the way back. There is a second departure at 6:45 pm, and Dec 19 and 20 were sold out when checked.",
  "web": "www.absteamtrain.com/events/",
  "src": [
   "https://www.absteamtrain.com/events/",
   "https://www.absteamtrain.com"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Light the Night drive-through lights",
  "at": "Discovery Wildlife Park",
  "r": "Mon,Tue,Wed,Thu,Fri,Sat,Sun",
  "from": "2026-12-13",
  "until": "2027-01-03",
  "s": "18:00",
  "e": "21:00",
  "ct": "$30 per vehicle (up to 8 people), $50 for 9–15, $100 for 16 or more; plus GST",
  "ed": "Drive a 20 to 25 minute route through millions of lights at the wildlife park, then stop at the new walk-through section, the Christmas store and the mini-donut concession. The Grinch visits Thursday to Monday evenings. Closures for weather are posted on the park's site by 3 pm.",
  "web": "discoverywildlifepark.com/light-display-alberta/",
  "src": [
   "https://discoverywildlifepark.com/light-display-alberta/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Lacombe Holidays Exhibit & Santa's Workshop",
  "at": "Flatiron Building Museum",
  "r": "Wed,Thu,Fri,Sat",
  "from": "2026-12-13",
  "until": "2026-12-24",
  "s": "10:00",
  "e": "16:00",
  "ed": "A small exhibit on how Lacombe has celebrated Christmas over the years, with family-friendly crafts in Santa's Workshop. Days and hours follow the museum's posted Wednesday to Saturday hours.",
  "web": "lacombemuseum.com/event/lacombe-christmas-exhibit-santas-workshop-2/",
  "src": [
   "https://lacombemuseum.com/event/lacombe-christmas-exhibit-santas-workshop-2/",
   "https://lacombemuseum.com/upcoming-events/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Sugarplum Storytime",
  "at": "Red Deer Public Library – Downtown Branch",
  "d": [
   "2026-12-14"
  ],
  "s": "18:00",
  "e": "19:00",
  "ag": "5+",
  "reg": 1,
  "ed": "Kids come in pyjamas for an evening of holiday puppet shows, stories, activities and crafts. Children 8 and under need an adult with them.",
  "web": "rdpl.bibliocommons.com/v2/events/6a67a126f213992f00c76a9a",
  "src": [
   "https://rdpl.bibliocommons.com/v2/events/6a67a126f213992f00c76a9a"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Every Christmas Story Ever Told (And Then Some!)",
  "at": "Rosebud Theatre",
  "d": [
   "2026-12-17",
   "2026-12-18",
   "2026-12-19"
  ],
  "s": "16:30",
  "ct": "Adults $28; youth and children 4–18 $18",
  "reg": 1,
  "ed": "Student actors abandon A Christmas Carol and race through every holiday story they can think of, from the Grinch to Frosty, with quick costume changes and plenty of comedy. About 90 minutes.",
  "web": "www.rosebudtheatre.com/shows/every-christmas",
  "src": [
   "https://www.rosebudtheatre.com/shows/every-christmas"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Light the Night",
  "at": "Stettler Town & Country Museum",
  "d": [
   "2026-12-18",
   "2026-12-19",
   "2026-12-20"
  ],
  "s": "17:30",
  "e": "21:00",
  "ct": "Cash donation at the gate",
  "ed": "Walk the museum grounds lit up by local businesses and groups, take a horse-drawn wagon ride and ride the Elevator to the North Pole. Santa visits on some nights.",
  "web": "www.stettler.net/events-calendar",
  "src": [
   "https://www.stettler.net/events-calendar"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Indigenous Winter Solstice Storytime",
  "at": "Red Deer Public Library – Downtown Branch",
  "d": [
   "2026-12-19"
  ],
  "s": "12:00",
  "e": "14:00",
  "ed": "Cree and Danish Métis Elder Theresa \"Corky\" Larsen-Jonasson shares winter stories from Indigenous oral tradition about the seasons and the natural world. Held in the Snell Auditorium and open to all ages.",
  "web": "rdpl.bibliocommons.com/v2/events/6a679ef5a41369ab2c692057",
  "src": [
   "https://rdpl.bibliocommons.com/v2/events/6a679ef5a41369ab2c692057"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Elf on the big screen",
  "at": "Red Deer Memorial Centre",
  "d": [
   "2026-12-19"
  ],
  "s": "19:00",
  "ct": "$5 for kids 12 and under and seniors; $7 for ages 13 and up",
  "reg": 1,
  "ed": "A holiday screening of the movie Elf in the historic theatre, with a $5 kids' popcorn and hot chocolate option. Doors open at 6 pm, and guests are invited to bring food, toys or money for the Red Deer Christmas Bureau.",
  "web": "reddeermemorialcentre.ca/event/red-deer-memorial-centre-presents-elf/",
  "src": [
   "https://reddeermemorialcentre.ca/event/red-deer-memorial-centre-presents-elf/",
   "https://reddeermemorialcentre.ca/whats-on/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "The Great HALLiday Celebration",
  "at": "Alberta Sports Hall of Fame & Museum",
  "d": [
   "2026-12-20"
  ],
  "s": "13:00",
  "e": "16:00",
  "ct": "Admission by donation",
  "ed": "A holiday afternoon at the sports museum with seasonal crafts and games, the hands-on galleries, and a visit with Santa from 1:30 to 3:30.",
  "web": "www.albertasportshall.ca/events",
  "src": [
   "https://www.albertasportshall.ca/events"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Night Before the Night Before",
  "at": "Stettler Town & Country Museum",
  "d": [
   "2026-12-23"
  ],
  "s": "17:30",
  "e": "21:00",
  "ed": "A last holiday evening among the light displays, with horse-drawn wagon rides, cider, hot chocolate and cookies, and a visit with Santa.",
  "web": "www.stettler.net/events-calendar",
  "src": [
   "https://www.stettler.net/events-calendar"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Growing Minds STEM Class",
  "at": "Blackfalds Public Library",
  "d": [
   "2026-12-30"
  ],
  "s": "14:00",
  "e": "14:30",
  "reg": 1,
  "ed": "A short winter-break science experiment or STEAM activity at the library for kids.",
  "web": "prl.ab.ca/events/blackfalds/growing-minds-stem-class",
  "src": [
   "https://prl.ab.ca/api/prl/eventcalendarapi/get?startDate=12/21/2026&view=list&audience=%7BA689B597-2751-4C80-B26E-A2B5A986A380%7D"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Happy Noon Year Dance Party",
  "at": "Red Deer Public Library – Downtown Branch",
  "d": [
   "2026-12-31"
  ],
  "s": "11:00",
  "e": "12:00",
  "ed": "Families put on party clothes, dance, do crafts and count down to noon together in the Snell Auditorium, a New Year's Eve party timed for little ones.",
  "web": "rdpl.bibliocommons.com/v2/events/6a679e6d9943bdf31ea1ecf5",
  "src": [
   "https://rdpl.bibliocommons.com/v2/events/6a679e6d9943bdf31ea1ecf5",
   "https://secure.reddeer.ca/whats-happening/event-information/red-deer-lights-the-nights"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "New Year's Eve Family Party",
  "at": "Alberta Sports Hall of Fame & Museum",
  "d": [
   "2026-12-31"
  ],
  "s": "17:30",
  "e": "20:30",
  "ct": "$20 per person",
  "reg": 1,
  "ed": "An early New Year's Eve for families with a live DJ, games, pizza, dancing and a balloon drop, finished well before bedtime.",
  "web": "www.albertasportshall.ca/events",
  "src": [
   "https://www.albertasportshall.ca/events"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Museum New Year's Eve Celebration",
  "at": "Stettler Town & Country Museum",
  "d": [
   "2026-12-31"
  ],
  "s": "18:00",
  "e": "21:00",
  "ed": "An early, family-friendly New Year's Eve outdoors with bonfires, roasted marshmallows and hot dogs, and a Regret Tree that is set alight around 8 pm.",
  "web": "www.stettler.net/events-calendar",
  "src": [
   "https://www.stettler.net/events-calendar"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "New Year's Day Fireworks",
  "at": "Sylvan Lake Beachfront & Pier",
  "d": [
   "2027-01-01"
  ],
  "s": "20:00",
  "ct": "Free",
  "ed": "A free lakeside fireworks show to start the year, an easy outing to pair with the Winter Village lights.",
  "web": "experiencesylvanlake.ca/events/new-years-day-fireworks/",
  "src": [
   "https://experiencesylvanlake.ca/events/new-years-day-fireworks/",
   "https://experiencesylvanlake.ca/event/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Literacy Night: Craft Together, Learn Together",
  "at": "Red Deer Public Library – Dawe Branch",
  "d": [
   "2027-01-27"
  ],
  "s": "17:30",
  "e": "19:30",
  "ed": "A Family Literacy Day evening of reading and crafting together, open to everyone from babies to grown-ups, with staff sharing reading resources for all ages.",
  "web": "rdpl.bibliocommons.com/v2/events/6b0715c77c779d002c9248a6",
  "src": [
   "https://rdpl.bibliocommons.com/v2/events/6b0715c77c779d002c9248a6"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Power Play PD Camp",
  "at": "Alberta Sports Hall of Fame & Museum",
  "d": [
   "2027-01-29"
  ],
  "s": "09:00",
  "e": "16:30",
  "ag": "5-11",
  "ct": "$30 per child",
  "reg": 1,
  "ed": "A full-day drop-off camp for the January PD day, with sport-themed games, crafts, art projects and interactive play in the museum galleries.",
  "web": "www.albertasportshall.ca/events",
  "src": [
   "https://www.albertasportshall.ca/events"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Ice Dragon Boat Festival",
  "at": "Sylvan Lake Beachfront & Pier",
  "d": [
   "2027-01-29",
   "2027-01-30"
  ],
  "ct": "Free to watch",
  "ed": "Teams race dragon boats fitted with skis across the frozen lake, with practice runs on Friday. Spectators watch from the shore for free.",
  "web": "experiencesylvanlake.ca/dragonboats/",
  "src": [
   "https://experiencesylvanlake.ca/dragonboats/",
   "https://experiencesylvanlake.ca/event/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Elephant & Piggie Party",
  "at": "Red Deer Public Library – Timberlands Branch",
  "d": [
   "2027-02-19"
  ],
  "s": "13:30",
  "e": "14:30",
  "reg": 1,
  "ed": "A party for fans of Mo Willems' Gerald and Piggie books, with puppet shows, activities and a craft. Aimed at preschool and school-age kids.",
  "web": "rdpl.bibliocommons.com/v2/events/6b07151a7c779d002c924832",
  "src": [
   "https://rdpl.bibliocommons.com/v2/events/6b07151a7c779d002c924832"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Black History Month: Special Storytime",
  "at": "Red Deer Public Library – Downtown Branch",
  "d": [
   "2027-02-20"
  ],
  "s": "11:00",
  "e": "12:00",
  "ed": "Ubuntu and the library celebrate Black History Month with stories, activities and crafts led by guests from the community. All ages, no registration.",
  "web": "rdpl.bibliocommons.com/v2/events/6aff510e32ce6d08d54c1606",
  "src": [
   "https://rdpl.bibliocommons.com/v2/events/6aff510e32ce6d08d54c1606"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Mario Day",
  "at": "Red Deer Public Library – Downtown Branch",
  "d": [
   "2027-03-10"
  ],
  "s": "17:30",
  "e": "19:30",
  "ed": "Celebrate MAR10 Day with a screening of the Super Mario Bros. movie and a Mario craft in the Snell Auditorium. Listed for all ages.",
  "web": "rdpl.bibliocommons.com/v2/events/6b07343c2c95110045349439",
  "src": [
   "https://rdpl.bibliocommons.com/v2/events/6b07343c2c95110045349439"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Spark PD Day Camps",
  "at": "TELUS Spark Science Centre",
  "d": [
   "2027-01-29",
   "2027-02-11",
   "2027-02-12",
   "2027-02-26"
  ],
  "s": "09:00",
  "e": "16:00",
  "ag": "5-12",
  "ct": "$80.00 per day; free before and after care 8–9 am and 4–5 pm",
  "reg": 1,
  "ed": "Full-day science camps on school days off, split into age groups of 5–7, 7–9 and 9–12. Themes run from insect engineering and animal architecture in January to codes, patterns and robots in February.",
  "web": "www.sparkscience.ca/for-kids/camps/pd-day-camps",
  "src": [
   "https://www.sparkscience.ca/for-kids/camps/pd-day-camps",
   "https://www.sparkscience.ca/for-kids/camps"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "ZOOLIGHTS",
  "at": "Wilder Institute/Calgary Zoo",
  "r": "Mon,Tue,Wed,Thu,Fri,Sat,Sun",
  "from": "2026-12-13",
  "until": "2027-01-03",
  "skip": [
   "2026-12-25"
  ],
  "s": "17:30",
  "e": "21:30",
  "ct": "Plan-Ahead Pricing varies by date and is lowest online in advance; last admission 9 pm",
  "reg": 1,
  "ed": "An evening walk through the zoo lit up for the holidays, with a light show, a maze, walk-through gingerbread houses, firepits and free carousel rides. Santa's Polar Palace is open until December 23, and New Year's Eve adds kids' crafts and performers.",
  "web": "www.calgaryzoo.com/events/zoolights",
  "src": [
   "https://www.calgaryzoo.com/events/zoolights/",
   "https://www.calgaryzoo.com/events/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Once Upon a Christmas",
  "at": "Heritage Park Historical Village",
  "d": [
   "2026-12-13",
   "2026-12-19",
   "2026-12-20"
  ],
  "s": "10:00",
  "e": "16:00",
  "ct": "Adults (16+) $24.95, children (3–15) $14.95, under 3 free; holiday train extra",
  "reg": 1,
  "ed": "The historic village decorated for the season, with Santa in the Famous Five House, horse-drawn wagon rides, free crafts, a kids-only gift shop and short holiday plays at the Canmore Opera House. An optional holiday train ride can be added.",
  "web": "heritagepark.ca/events/once-upon-a-christmas-2/2026-12-13",
  "src": [
   "https://heritagepark.ca/events/once-upon-a-christmas-2/2026-12-13/",
   "https://heritagepark.ca/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-14&per_page=50"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Story Time",
  "at": "Heritage Park Historical Village",
  "d": [
   "2026-12-16"
  ],
  "s": "10:30",
  "e": "11:30",
  "ag": "1-6",
  "ct": "Free drop-in",
  "ed": "Volunteers read classic and new picture books in the Railway Orientation Centre, followed by sing-along songs and a craft to take home.",
  "web": "heritagepark.ca/events/story-time-4/2026-12-16",
  "src": [
   "https://heritagepark.ca/events/story-time-4/2026-12-16/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Day at The Military Museums",
  "at": "The Military Museums",
  "d": [
   "2027-02-15"
  ],
  "s": "10:00",
  "e": "17:00",
  "reg": 1,
  "ed": "A full day of hands-on stations, demonstrations and talks across the museum, from handling artifacts and tasting rations to exploring family history.",
  "web": "themilitarymuseums.ca/events/family-day",
  "src": [
   "https://themilitarymuseums.ca/events/family-day",
   "https://themilitarymuseums.ca/events"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Christmas Decor at Lougheed House",
  "at": "Lougheed House",
  "r": "Fri,Sat,Sun",
  "from": "2026-12-13",
  "until": "2026-12-20",
  "s": "11:30",
  "e": "15:00",
  "ed": "The historic Lougheed mansion dressed for Christmas and open for weekend visits through December 20. A free holiday pop-up display stays up in the garden into January.",
  "web": "www.lougheedhouse.com/events",
  "src": [
   "https://www.lougheedhouse.com/events"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Alberta's Black Hockey History",
  "at": "Royal Alberta Museum",
  "d": [
   "2027-02-13"
  ],
  "s": "13:00",
  "e": "15:00",
  "ag": "All ages",
  "ct": "$25.00, includes gallery admission and the HOCKEY: Faster Than Ever exhibition",
  "reg": 1,
  "ed": "A Black History Month talk on Black Albertan hockey players who shaped the game, followed by a look at a rookie-card collection featuring nearly 100 Black NHL players.",
  "web": "www.royalalbertamuseum.ca/node/4122",
  "src": [
   "https://www.royalalbertamuseum.ca/node/4122"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Indigenous Peoples Experience (winter weekends)",
  "at": "Fort Edmonton Park",
  "r": "Sat,Sun",
  "from": "2026-12-13",
  "until": "2027-04-25",
  "s": "12:00",
  "e": "16:00",
  "ct": "Adult (18+) $20, child/youth (3–17) $12, family (2 adults and up to 3 kids) $50; Indigenous Peoples free",
  "ed": "The park's Indigenous Peoples Experience stays open on winter weekends, with galleries and stories of First Nations and Métis life in the Edmonton area. It is the only part of the park open this season.",
  "web": "www.fortedmontonpark.ca/plan-your-visit/fallandwinterhours",
  "src": [
   "https://www.fortedmontonpark.ca/plan-your-visit/fallandwinterhours",
   "https://www.fortedmontonpark.ca/events/calendar"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Classic Christmas feature pyramid",
  "at": "Muttart Conservatory",
  "r": "Mon,Tue,Wed,Thu,Fri,Sat,Sun",
  "from": "2026-12-13",
  "until": "2027-01-03",
  "skip": [
   "2026-12-25"
  ],
  "s": "10:00",
  "e": "17:00",
  "ct": "Included with admission: child (2–12) $7.75, youth/senior $12.95, adult $14.95, under 2 free",
  "ed": "The feature pyramid is filled with trees, lights, poinsettias and a wooden train, with a Santa's chair set up for family photos.",
  "web": "www.edmonton.ca/attractions_events/muttart_conservatory/event-days",
  "src": [
   "https://www.edmonton.ca/attractions_events/muttart_conservatory/event-days",
   "https://www.edmonton.ca/attractions_events/muttart_conservatory/muttart-drop-in-programs"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Mornings at Muttart",
  "at": "Muttart Conservatory",
  "r": "Mon,Tue,Wed,Thu,Fri",
  "s": "11:00",
  "e": "11:30",
  "ag": "3-5",
  "ct": "Included with admission",
  "ed": "A short weekday-morning program for preschoolers and their grown-ups in Classroom 3, with plant-themed activities. The Imagination Station play area for kids five and under is open daily 10 to 3.",
  "web": "www.edmonton.ca/attractions_events/muttart_conservatory/muttart-drop-in-programs",
  "src": [
   "https://www.edmonton.ca/attractions_events/muttart_conservatory/muttart-drop-in-programs"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Zoominescence",
  "at": "Edmonton Valley Zoo",
  "d": [
   "2026-12-13",
   "2026-12-18",
   "2026-12-19",
   "2026-12-20",
   "2026-12-21",
   "2026-12-22",
   "2026-12-23",
   "2026-12-26",
   "2026-12-27",
   "2026-12-28",
   "2026-12-29",
   "2026-12-30",
   "2026-12-31",
   "2027-01-01",
   "2027-01-02",
   "2027-01-03"
  ],
  "s": "17:00",
  "e": "22:00",
  "ct": "Online: children (2–12) $10.50, youths (13–17) $13.75, adults $16.95, seniors $13.75; tots and zoo members free; walk-up prices higher; last admission 9 pm",
  "reg": 1,
  "ed": "An evening walk past light installations by local artists, this year themed on animal conservation success stories, with illuminated animal puppets roaming the grounds.",
  "web": "www.buildingourzoo.com/events/zoominescence",
  "src": [
   "https://www.buildingourzoo.com/events/zoominescence/",
   "https://www.edmonton.ca/attractions_events/edmonton_valley_zoo/event-days"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Conservation Talks",
  "at": "Edmonton Valley Zoo",
  "d": [
   "2027-01-07",
   "2027-02-04",
   "2027-03-04"
  ],
  "ct": "Free with general admission",
  "ed": "A monthly talk on the first Thursday about the zoo's conservation work. Daily keeper talks about the red pandas, reindeer, wolves, seals and otters run every day as well.",
  "web": "www.edmonton.ca/attractions_events/edmonton_valley_zoo/event-days",
  "src": [
   "https://www.edmonton.ca/attractions_events/edmonton_valley_zoo/event-days"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Day at the Legislature",
  "at": "Alberta Legislature & Visitor Centre",
  "d": [
   "2027-02-15"
  ],
  "ct": "Free",
  "ed": "A free indoor family day with stage shows, storytelling, crafts, a LEGO zone and an open house of the Legislature Building. The Visitor Centre's hands-on Democracy Discovery Centre and 4-D film are open too.",
  "web": "www.assembly.ab.ca/visit/events/family-day",
  "src": [
   "https://www.assembly.ab.ca/visit/events/family-day"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Tours for Tots",
  "at": "Art Gallery of Alberta",
  "r": "Wed",
  "from": "2027-01-06",
  "until": "2027-04-28",
  "s": "10:00",
  "e": "11:00",
  "ag": "3-5",
  "ct": "Tickets $0–$12 by category",
  "reg": 1,
  "ed": "A weekly hour for preschoolers and a caregiver: a peek at the current exhibitions, a story and an art project led by a gallery educator, with a new theme each week.",
  "web": "shop.youraga.ca/18167/18168",
  "src": [
   "https://shop.youraga.ca/18167/18168",
   "https://www.youraga.ca/whats-on/calendar"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "New Year's Eve at the AGA",
  "at": "Art Gallery of Alberta",
  "d": [
   "2026-12-31"
  ],
  "s": "16:00",
  "e": "23:00",
  "ct": "Free admission",
  "ed": "The gallery stays open late and free on New Year's Eve as a warming stop during the downtown celebrations, with family-friendly entertainment and exhibitions to explore.",
  "web": "www.youraga.ca/whats-on/calendar/new-years-eve-at-the-aga",
  "src": [
   "https://www.youraga.ca/whats-on/calendar/new-years-eve-at-the-aga"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Design Lab Sundays: Snow Globes",
  "at": "Art Gallery of Alberta",
  "d": [
   "2026-12-13"
  ],
  "s": "10:00",
  "e": "11:30",
  "ct": "$15.00 per child",
  "reg": 1,
  "ed": "A 90-minute studio workshop where kids make their own snow globes with the gallery's education team.",
  "web": "shop.youraga.ca/17488/17937",
  "src": [
   "https://shop.youraga.ca/17488/17937",
   "https://www.youraga.ca/whats-on/calendar"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Films at the Library: Harry Potter",
  "at": "Stanley A. Milner Library",
  "d": [
   "2026-12-13",
   "2026-12-27"
  ],
  "s": "13:30",
  "e": "16:15",
  "ed": "Holiday-break family movie afternoons: Harry Potter and the Chamber of Secrets on December 13 and Harry Potter and the Goblet of Fire on December 27, both rated PG. No registration is needed.",
  "web": "epl.bibliocommons.com/events/6a7351f8e30fe484596718b7",
  "src": [
   "https://epl.bibliocommons.com/events/6a7351f8e30fe484596718b7",
   "https://gateway.bibliocommons.com/v2/libraries/epl/events/search?startDate=2026-12-21&endDate=2027-01-04&limit=100&locations=EPLMNA"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "The Kitchen: All-Ages Open House – Cream Puffs",
  "at": "Stanley A. Milner Library",
  "d": [
   "2026-12-31"
  ],
  "s": "12:00",
  "e": "15:00",
  "ct": "Free; drop-in",
  "ed": "Drop by the library's teaching kitchen to taste a chef's cream puff and choose your own filling, one per person while supplies last.",
  "web": "epl.bibliocommons.com/events/6b09be7d821b6e002c0ca439",
  "src": [
   "https://epl.bibliocommons.com/events/6b09be7d821b6e002c0ca439",
   "https://gateway.bibliocommons.com/v2/libraries/epl/events/search?startDate=2026-12-21&endDate=2027-01-04&limit=100&locations=EPLMNA"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "PD Day Camps",
  "at": "Alberta Aviation Museum",
  "d": [
   "2027-01-29",
   "2027-02-25",
   "2027-02-26",
   "2027-03-10",
   "2027-03-11",
   "2027-03-12"
  ],
  "s": "09:00",
  "e": "16:00",
  "ag": "6-11",
  "ct": "$65 for Jan 29 (Winged Wonders), $130 for Feb 25–26 (Pilot Training Academy), $195 for Mar 10–12 (Mission: Land, Sea, and Sky); bursaries available",
  "reg": 1,
  "ed": "Full-day camps at the aviation museum on school days off, with a different flight theme for each date: Winged Wonders, Pilot Training Academy, and Mission: Land, Sea, and Sky.",
  "web": "albertaaviationmuseum.com/programs/camps",
  "src": [
   "https://albertaaviationmuseum.com/programs/camps/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Homeschool Art: Major Art Movements",
  "at": "Art Gallery of St. Albert",
  "d": [
   "2027-01-07",
   "2027-01-14",
   "2027-01-21",
   "2027-01-28",
   "2027-02-04",
   "2027-02-11",
   "2027-02-18",
   "2027-02-25",
   "2027-03-04",
   "2027-03-11"
  ],
  "s": "11:30",
  "e": "13:00",
  "ct": "$60 per month (4 classes); a 1:30–3 pm section also runs",
  "hs": 1,
  "reg": 1,
  "ed": "A weekly art-history-and-studio class for home-ed kids that moves through the great art movements, from the Renaissance and Baroque in January to Impressionism, Cubism and Pop Art later in the winter.",
  "web": "www.artsandheritage.ca/collections/home-school-programs",
  "src": [
   "https://www.artsandheritage.ca/collections/home-school-programs/products.json",
   "https://www.artsandheritage.ca/collections/home-school-programs"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Homeschool History: Exploring Archaeology",
  "at": "Musée Héritage Museum",
  "d": [
   "2027-02-17"
  ],
  "s": "13:30",
  "e": "15:00",
  "ct": "$10 per family",
  "hs": 1,
  "reg": 1,
  "ed": "A family history program for the St. Albert home-ed community. February's theme is archaeology.",
  "web": "www.artsandheritage.ca/collections/home-school-programs",
  "src": [
   "https://www.artsandheritage.ca/collections/home-school-programs/products.json"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "A Christmas Carol",
  "at": "Citadel Theatre",
  "d": [
   "2026-12-13",
   "2026-12-16",
   "2026-12-17",
   "2026-12-18",
   "2026-12-19",
   "2026-12-20",
   "2026-12-22",
   "2026-12-23",
   "2026-12-24"
  ],
  "s": "19:30",
  "e": "21:40",
  "ag": "6+",
  "reg": 1,
  "ed": "Edmonton's holiday staging of Dickens' ghost story, set in the mid-1900s, in the Maclab Theatre. Matinees at 1:30 pm on Dec 13, 19, 20, 23 and 24; expect some jump scares, haze and loud effects.",
  "web": "citadeltheatre.com/productions/a-christmas-carol-26",
  "src": [
   "https://citadeltheatre.com/productions/a-christmas-carol-26/",
   "https://secure.citadeltheatre.com/overview/10236"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "One Christmas Carol",
  "at": "StoryBook Theatre (Beddington Theatre Arts Centre)",
  "d": [
   "2026-12-20",
   "2026-12-21"
  ],
  "ag": "12+",
  "ct": "$25 for all ages, plus GST and a $3.50 per-ticket fee",
  "reg": 1,
  "ed": "A 90-minute musical version of A Christmas Carol with no intermission, following Scrooge and the three spirits through one Christmas Eve.",
  "web": "www.storybooktheatre.org/season-50-productions/one-christmas-carol",
  "src": [
   "https://www.storybooktheatre.org/season-50-productions/one-christmas-carol"
  ],
  "checked": "2026-12-13"
 }
]
```

## Events that need a new place first: North Jersey (106)
```json
[
 {
  "n": "Noon Year's Eve for Kids",
  "at": "Pequannock Township Public Library",
  "d": [
   "2026-12-30"
  ],
  "s": "11:30",
  "ct": "Free",
  "ed": "Kids ring in the new year at lunchtime instead of midnight, and the party builds to a balloon drop at noon.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=596781",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=12&thisYear=2026"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "LEGO Lab",
  "at": "Pequannock Township Public Library",
  "d": [
   "2026-12-21",
   "2027-01-25",
   "2027-02-22"
  ],
  "s": "16:00",
  "ag": "Grades K-5",
  "ct": "Free",
  "ed": "Kids build towers, make and race cars, and design mansions using the library's LEGO bricks.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=596780",
  "src": [
   "https://engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=596780",
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=1&thisYear=2027",
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=2&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Movie Night (All Ages)",
  "at": "Pequannock Township Public Library",
  "d": [
   "2026-12-28"
  ],
  "s": "17:30",
  "ag": "All ages",
  "ct": "Free",
  "ed": "A family movie night with popcorn during winter break.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=595162",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=12&thisYear=2026"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Snowflake Luminary",
  "at": "Pequannock Township Public Library",
  "d": [
   "2027-01-06"
  ],
  "s": "16:00",
  "ag": "Grades K-5",
  "ct": "Free",
  "ed": "Kids decorate a mason jar with snowflakes and light it with a battery tea light to take home.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=606065",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=1&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Sledding Stories & Craft",
  "at": "Pequannock Township Public Library",
  "d": [
   "2027-01-19"
  ],
  "s": "17:00",
  "ag": "All ages",
  "ct": "Free",
  "ed": "Sledding-themed picture books read aloud, followed by a winter craft.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=606753",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=1&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Fun Drop In",
  "at": "Pequannock Township Public Library",
  "d": [
   "2027-01-23",
   "2027-02-20",
   "2027-03-13"
  ],
  "s": "10:00",
  "e": "15:00",
  "ag": "All ages",
  "ct": "Free",
  "ed": "Families drop in any time to play games, color and build with blocks together.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=606755",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=1&thisYear=2027",
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=2&thisYear=2027",
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=3&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "The Bear's Sneeze Launcher",
  "at": "Pequannock Township Public Library",
  "d": [
   "2027-01-28"
  ],
  "s": "16:00",
  "ag": "Grades K-2",
  "ct": "Free",
  "ed": "A story, then kids build a simple lever launcher and test how far it flings.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=606922",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=1&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Take Your Kid to the Library: Mini Librarian Training",
  "at": "Pequannock Township Public Library",
  "d": [
   "2027-02-01"
  ],
  "s": "16:00",
  "ag": "All ages",
  "ct": "Free",
  "ed": "Kids try library-themed crafts and games and earn an honorary librarian degree.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=607260",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=2&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Learn Magic with Mystique",
  "at": "Pequannock Township Public Library",
  "d": [
   "2027-02-04"
  ],
  "s": "16:00",
  "ag": "Grades 1-3",
  "ct": "Free",
  "ed": "Kids learn a magic trick they can take home and perform for family and friends.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=607271",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=2&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Sensory Activities (for children with special needs)",
  "at": "Pequannock Township Public Library",
  "d": [
   "2027-02-03",
   "2027-02-17",
   "2027-03-03"
  ],
  "s": "18:00",
  "ag": "5-10",
  "ct": "Free",
  "ed": "Playtime and stories followed by a hands-on sensory activity, for children with special needs and a grown-up.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=607268",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=2&thisYear=2027",
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=3&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Little Learners",
  "at": "Pequannock Township Public Library",
  "d": [
   "2027-02-05",
   "2027-03-05"
  ],
  "s": "10:00",
  "e": "12:00",
  "ag": "6-23 months",
  "ct": "Free",
  "ed": "Babies and caregivers play together and meet other local families. No older siblings.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=607272",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=2&thisYear=2027",
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=3&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Preschool Play",
  "at": "Pequannock Township Public Library",
  "d": [
   "2027-02-06",
   "2027-03-06"
  ],
  "s": "10:00",
  "e": "12:00",
  "ag": "2-5",
  "ct": "Free",
  "ed": "Open free play for preschoolers to make friends while grown-ups play along.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=5998&EventID=607273",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=2&thisYear=2027",
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998&thisMonth=3&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Let's Make a Bird Feeder",
  "at": "Butler Public Library",
  "d": [
   "2026-12-29"
  ],
  "s": "11:00",
  "e": "11:45",
  "ag": "7-12",
  "reg": 1,
  "ed": "A vacation-week craft: kids coat a pinecone in sunflower butter and birdseed to hang for winter birds.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Free Movie Wednesday: Olaf's Frozen Adventure",
  "at": "Butler Public Library",
  "d": [
   "2026-12-30"
  ],
  "s": "10:30",
  "ct": "Free",
  "ed": "A morning holiday movie on a no-school day, with crafts and coloring pages on hand.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Free Movie Wednesday: Forgotten Island",
  "at": "Butler Public Library",
  "d": [
   "2026-12-30"
  ],
  "s": "13:00",
  "ct": "Free",
  "ed": "An afternoon family movie on a no-school day, with crafts and coloring pages on hand.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "LEGO Club: Snowman Kit",
  "at": "Butler Public Library",
  "d": [
   "2027-01-11"
  ],
  "s": "16:00",
  "e": "16:45",
  "ag": "7-12",
  "reg": 1,
  "ed": "Kids build a LEGO snowman kit. Open to Butler residents; spaces are limited.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Snowman Wreath",
  "at": "Butler Public Library",
  "d": [
   "2027-01-25"
  ],
  "s": "16:00",
  "e": "16:45",
  "ag": "6-12",
  "reg": 1,
  "ed": "Kids build a 12-inch snowman wreath to hang at home. Open to Butler residents.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Winter Bingo",
  "at": "Butler Public Library",
  "d": [
   "2027-02-08"
  ],
  "s": "16:00",
  "e": "16:30",
  "ag": "6-12",
  "reg": 1,
  "ed": "A half hour of winter-themed bingo with small prizes.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Valentine Fairy Wands",
  "at": "Butler Public Library",
  "d": [
   "2027-02-13"
  ],
  "ag": "6-12",
  "reg": 1,
  "ed": "Kids decorate their own Valentine fairy wand.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Nesting Supply Box for the Birds",
  "at": "Butler Public Library",
  "d": [
   "2027-02-22"
  ],
  "s": "16:00",
  "e": "16:30",
  "ag": "5-12",
  "reg": 1,
  "ed": "Kids fill a box with nesting materials to put out for spring birds.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Story Time (Winter 2027)",
  "at": "Butler Public Library",
  "r": "Tue",
  "from": "2027-01-12",
  "until": "2027-03-16",
  "s": "10:30",
  "e": "11:00",
  "ag": "3-5",
  "reg": 1,
  "ed": "A half-hour preschool storytime limited to 12 children; parents stay in the library.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Toddler Time (Winter 2027)",
  "at": "Butler Public Library",
  "r": "Thu",
  "from": "2027-01-14",
  "until": "2027-03-18",
  "s": "10:30",
  "e": "11:00",
  "ag": "2-3",
  "reg": 1,
  "ed": "A short story and a small craft for toddlers and their caregivers, limited to eight children.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Read to Cory (therapy dog)",
  "at": "Butler Public Library",
  "r": "Mon",
  "from": "2026-12-14",
  "s": "18:15",
  "e": "19:15",
  "ct": "Free",
  "reg": 1,
  "ed": "Beginning readers book a 15-minute slot to read aloud to Cory, a therapy dog. Call the library to sign up.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Read to Tucker (therapy dog)",
  "at": "Butler Public Library",
  "d": [
   "2026-12-17",
   "2027-01-21",
   "2027-02-18"
  ],
  "s": "16:00",
  "e": "17:00",
  "ct": "Free",
  "reg": 1,
  "ed": "Beginning readers book a 15-minute slot to read aloud to Tucker, a therapy dog. Call the library to sign up.",
  "web": "www.butlerlibrary.org/childrens-programs-ii/",
  "src": [
   "https://www.butlerlibrary.org/childrens-programs-ii/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Messy Monday",
  "at": "Riverdale Public Library",
  "d": [
   "2026-12-14"
  ],
  "s": "11:00",
  "e": "11:30",
  "ag": "2-5",
  "ct": "Free",
  "reg": 1,
  "ed": "Toddler-friendly art projects with Ms. Geneva; come dressed for mess.",
  "web": "www.eventbrite.com/e/messy-monday-tickets-1998546762165",
  "src": [
   "https://www.eventbrite.com/e/messy-monday-tickets-1998546762165",
   "https://www.eventbrite.com/o/121090277766"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Toddler Time Storytime",
  "at": "Riverdale Public Library",
  "d": [
   "2026-12-15"
  ],
  "s": "11:00",
  "e": "11:30",
  "ag": "2-5",
  "ct": "Free",
  "reg": 1,
  "ed": "Books, songs and silly activities, then a craft to finish at the library or take home. Last date of the fall session.",
  "web": "www.eventbrite.com/e/toddler-time-storytime-tickets-1996894261491",
  "src": [
   "https://www.eventbrite.com/e/toddler-time-storytime-tickets-1996894261491",
   "https://www.eventbrite.com/o/121090277766"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Baby & Me Storytime",
  "at": "Riverdale Public Library",
  "d": [
   "2026-12-16"
  ],
  "s": "10:30",
  "e": "11:00",
  "ag": "0-23 months",
  "ct": "Free",
  "reg": 1,
  "ed": "Simple books, classic songs and play for babies and their grown-ups. Last date of the fall session.",
  "web": "www.eventbrite.com/e/baby-me-storytime-tickets-1996996852343",
  "src": [
   "https://www.eventbrite.com/e/baby-me-storytime-tickets-1996996852343",
   "https://www.eventbrite.com/o/121090277766"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Children's Holiday Ornament Craft-A-Palooza",
  "at": "Riverdale Public Library",
  "d": [
   "2026-12-17"
  ],
  "s": "16:30",
  "e": "17:30",
  "ag": "5+",
  "ct": "Free",
  "reg": 1,
  "ed": "Kids turn everyday materials into holiday ornaments to take home.",
  "web": "www.eventbrite.com/e/childrens-holiday-ornament-craft-a-palooza-tickets-2003093540702",
  "src": [
   "https://www.eventbrite.com/e/childrens-holiday-ornament-craft-a-palooza-tickets-2003093540702",
   "https://www.eventbrite.com/o/121090277766"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Tot Time (Winter 2027)",
  "at": "Pompton Lakes Public Library",
  "r": "Tue,Wed,Fri",
  "from": "2027-01-11",
  "until": "2027-03-19",
  "s": "10:30",
  "ag": "0-3",
  "reg": 1,
  "ed": "A storytime for babies and toddlers up to 36 months; a guardian stays in the story time room.",
  "web": "www.pomptonlakeslibrary.org/childrens-programs/story-time/",
  "src": [
   "https://www.pomptonlakeslibrary.org/childrens-programs/story-time/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Tot Time, evening (Winter 2027)",
  "at": "Pompton Lakes Public Library",
  "r": "Wed",
  "from": "2027-01-11",
  "until": "2027-03-19",
  "s": "17:30",
  "ag": "0-3",
  "reg": 1,
  "ed": "An evening storytime for babies and toddlers up to 36 months; a guardian stays in the story time room.",
  "web": "www.pomptonlakeslibrary.org/childrens-programs/story-time/",
  "src": [
   "https://www.pomptonlakeslibrary.org/childrens-programs/story-time/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Preschool Story Time (Winter 2027)",
  "at": "Pompton Lakes Public Library",
  "r": "Mon",
  "from": "2027-01-11",
  "until": "2027-03-19",
  "s": "12:00",
  "ag": "3-6",
  "reg": 1,
  "ed": "Stories for children 3 to 6 not yet in kindergarten; a guardian stays on the second floor.",
  "web": "www.pomptonlakeslibrary.org/childrens-programs/story-time/",
  "src": [
   "https://www.pomptonlakeslibrary.org/childrens-programs/story-time/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Preschool Story Time, morning (Winter 2027)",
  "at": "Pompton Lakes Public Library",
  "r": "Thu",
  "from": "2027-01-11",
  "until": "2027-03-19",
  "s": "10:30",
  "ag": "3-6",
  "reg": 1,
  "ed": "Stories for children 3 to 6 not yet in kindergarten; a guardian stays on the second floor.",
  "web": "www.pomptonlakeslibrary.org/childrens-programs/story-time/",
  "src": [
   "https://www.pomptonlakeslibrary.org/childrens-programs/story-time/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Preschool Story Time, evening (Winter 2027)",
  "at": "Pompton Lakes Public Library",
  "r": "Wed",
  "from": "2027-01-11",
  "until": "2027-03-19",
  "s": "18:30",
  "ag": "3-6",
  "reg": 1,
  "ed": "An evening storytime for children 3 to 6 not yet in kindergarten; a guardian stays on the second floor.",
  "web": "www.pomptonlakeslibrary.org/childrens-programs/story-time/",
  "src": [
   "https://www.pomptonlakeslibrary.org/childrens-programs/story-time/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Watercolor for Kids",
  "at": "Lincoln Park Public Library",
  "d": [
   "2026-12-28"
  ],
  "s": "15:00",
  "ag": "5+",
  "ct": "Free",
  "reg": 1,
  "ed": "A winter-break art session with Miss Alix using watercolor, pencil, crayon and paint.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=8153&EventID=603147",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=8153&thisMonth=12&thisYear=2026"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Clay Snowmen",
  "at": "Lincoln Park Public Library",
  "d": [
   "2026-12-29"
  ],
  "s": "15:00",
  "ct": "Free",
  "reg": 1,
  "ed": "Kids shape their own clay snowman during winter break. Space and supplies are limited.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=8153&EventID=603149",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=8153&thisMonth=12&thisYear=2026"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Bracelet Making",
  "at": "Lincoln Park Public Library",
  "d": [
   "2026-12-30"
  ],
  "s": "11:00",
  "e": "13:00",
  "ag": "All ages",
  "ct": "Free",
  "ed": "Drop in to string bracelets from a table of beads and materials.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=8153&EventID=603151",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=8153&thisMonth=12&thisYear=2026"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Snowman Ceramic Painting",
  "at": "Lincoln Park Public Library",
  "d": [
   "2026-12-30"
  ],
  "s": "14:00",
  "ag": "All ages",
  "ct": "Free",
  "reg": 1,
  "ed": "Paint a ceramic snowman to take home. Materials are limited.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=8153&EventID=603152",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=8153&thisMonth=12&thisYear=2026"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Sensory Saturday",
  "at": "Lincoln Park Public Library",
  "d": [
   "2027-01-09"
  ],
  "s": "10:30",
  "e": "11:30",
  "ag": "All ages",
  "ct": "Free",
  "ed": "Sensory bins and hands-on activities for little ones to explore.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=8153&EventID=607115",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=8153&thisMonth=1&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Science Club: Volcanoes",
  "at": "Lincoln Park Public Library",
  "d": [
   "2027-01-13"
  ],
  "s": "16:30",
  "ag": "7+",
  "ct": "Free",
  "reg": 1,
  "ed": "Kids build and erupt their own volcanoes.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=8153&EventID=607123",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=8153&thisMonth=1&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "After Hours Movie: Ice Age",
  "at": "Lincoln Park Public Library",
  "d": [
   "2027-01-15"
  ],
  "s": "17:30",
  "ct": "Free",
  "reg": 1,
  "ed": "A PG family movie with a snack after the library closes to the public. Starts promptly at 5:30.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=8153&EventID=607106",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=8153&thisMonth=1&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Holiday Move & Groove Concert with Miss Jolie",
  "at": "Wayne Public Library",
  "d": [
   "2026-12-14"
  ],
  "s": "16:00",
  "e": "16:45",
  "ag": "2-8",
  "reg": 1,
  "ed": "A holiday music-and-movement concert where kids sing and dance along. Children's programs are for Wayne residents.",
  "web": "www.waynepubliclibrary.org/programs.html",
  "src": [
   "https://www.waynepubliclibrary.org/programs.html"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Rockin' Noon Year's Eve Concert with Kurt Gallagher",
  "at": "Wayne Public Library",
  "d": [
   "2026-12-31"
  ],
  "s": "11:15",
  "e": "12:00",
  "ag": "All ages",
  "reg": 1,
  "ed": "A family concert with snacks that ends in a balloon drop and a countdown to noon. Children's programs are for Wayne residents.",
  "web": "www.waynepubliclibrary.org/programs.html",
  "src": [
   "https://www.waynepubliclibrary.org/programs.html"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Holiday Bubble Show with Miss Jolie",
  "at": "West Milford Township Library",
  "d": [
   "2026-12-18"
  ],
  "s": "13:30",
  "e": "14:30",
  "ag": "1-6",
  "reg": 1,
  "ed": "A high-energy holiday show with singing, dancing and lots of bubbles.",
  "web": "www.wmtl.org/event/gobble-groove-with-miss-jolie-2-2/",
  "src": [
   "https://www.wmtl.org/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13&per_page=50&categories=childrens-events"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Drop-in: Holiday Greeting Cards",
  "at": "West Milford Township Library",
  "d": [
   "2026-12-19"
  ],
  "s": "10:00",
  "e": "16:30",
  "ag": "Grades K-6",
  "ed": "Kids drop in to design and make their own holiday cards.",
  "web": "www.wmtl.org/event/drop-in-holiday-greeting-cards/",
  "src": [
   "https://www.wmtl.org/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13&per_page=50&categories=childrens-events"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "STEAM Lab: Tangrams",
  "at": "West Milford Township Library",
  "d": [
   "2026-12-22"
  ],
  "s": "16:15",
  "e": "17:00",
  "ag": "Grades 3-6",
  "reg": 1,
  "ed": "Kids follow the story of Grandfather Tang and make their own tangram pictures.",
  "web": "www.wmtl.org/event/steam-lab-tangrams/",
  "src": [
   "https://www.wmtl.org/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13&per_page=50&categories=childrens-events"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Art Adventures: Pastel & Charcoal Polar Bears",
  "at": "West Milford Township Library",
  "d": [
   "2026-12-30"
  ],
  "s": "16:00",
  "e": "17:00",
  "ag": "Grades 2-4",
  "reg": 1,
  "ed": "An hour-long art class with artist Meg Martinelli where kids draw polar bears in pastel and charcoal.",
  "web": "www.wmtl.org/event/art-adventures-with-megs-artistry-2-2/",
  "src": [
   "https://www.wmtl.org/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13&per_page=50&categories=childrens-events"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Bobalions Lunar New Year",
  "at": "Morris County Library",
  "d": [
   "2027-02-09"
  ],
  "s": "16:00",
  "e": "16:40",
  "ag": "7-12",
  "ct": "Free",
  "reg": 1,
  "ed": "The Bobalions lion dancers bring a Lunar New Year lion dance to the library. Registration opens January 19; caregivers stay with children.",
  "web": "www.mclib.info/Events/Children/2027-feb9-bobalions",
  "src": [
   "https://www.mclib.info/Events/Children/2027-feb9-bobalions"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Read Across America: Scavenger Hunt",
  "at": "Morris County Library",
  "d": [
   "2027-03-01",
   "2027-03-02",
   "2027-03-03",
   "2027-03-04",
   "2027-03-05",
   "2027-03-06"
  ],
  "ag": "0-12",
  "ct": "Free",
  "ed": "Storybook characters are lost in the Children's Room; kids find them all to collect a prize.",
  "web": "www.mclib.info/Events/Children/2027-march-scavenger-hunt",
  "src": [
   "https://www.mclib.info/Events/Children/2027-march-scavenger-hunt"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Draw with Mr. Mike",
  "at": "Morris County Library",
  "d": [
   "2027-03-02"
  ],
  "s": "16:00",
  "e": "16:45",
  "ag": "Grades K-3",
  "ct": "Free",
  "reg": 1,
  "ed": "Author-illustrator Mike Ciccotello reads a story and leads an interactive drawing workshop for Read Across America. Registration opens February 16.",
  "web": "www.mclib.info/Events/Children/2027-mar2-mr.mike",
  "src": [
   "https://www.mclib.info/Events/Children/2027-mar2-mr.mike"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Meet George and Martha Washington",
  "at": "Morris County Library",
  "d": [
   "2027-03-04"
  ],
  "s": "16:00",
  "e": "16:45",
  "ag": "Grades K-6",
  "ct": "Free",
  "reg": 1,
  "ed": "Re-enactors portray George and Martha Washington, marking 250 years since Washington's encampment in Morristown. Registration opens February 16.",
  "web": "www.mclib.info/Events/Children/2027-mar4-washington",
  "src": [
   "https://www.mclib.info/Events/Children/2027-mar4-washington"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Read to Cody (therapy dog)",
  "at": "Rockaway Township Free Public Library",
  "d": [
   "2026-12-19"
  ],
  "s": "09:30",
  "e": "11:30",
  "ag": "All ages",
  "ct": "Free",
  "ed": "Kids drop in to practice reading aloud to Cody, a volunteer therapy dog, in the children's room.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=6762&EventID=606588",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=6762"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family STEM Activity: Binary Beads",
  "at": "Rockaway Township Free Public Library",
  "d": [
   "2026-12-23"
  ],
  "s": "18:00",
  "ct": "Free",
  "reg": 1,
  "ed": "Families use basic computer code to spell a name or message in beads for jewelry or decorations.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=6762&EventID=604383",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=6762"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Holiday Pokemon Drawing Class",
  "at": "Rockaway Township Free Public Library",
  "d": [
   "2026-12-29"
  ],
  "s": "14:00",
  "ag": "7-11",
  "ct": "Free",
  "reg": 1,
  "ed": "A holiday-themed Pokemon drawing class during winter break.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=6762&EventID=601308",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=6762"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Winter Craft",
  "at": "Rockaway Township Free Public Library",
  "d": [
   "2026-12-30"
  ],
  "s": "15:00",
  "ct": "Free",
  "reg": 1,
  "ed": "Families make a cozy winter craft together during the school break.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=6762&EventID=604385",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=6762"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Move & Groove with Miss Jolie",
  "at": "Rockaway Township Free Public Library",
  "d": [
   "2027-01-13",
   "2027-02-16"
  ],
  "s": "10:30",
  "ag": "18 months-6",
  "ct": "Free",
  "reg": 1,
  "ed": "A singing and dancing session for toddlers and preschoolers.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=6762&EventID=600774",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=6762&thisMonth=1&thisYear=2027",
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=6762&thisMonth=2&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Winter Wonderland Magic with Steve Woyce",
  "at": "Rockaway Township Free Public Library",
  "d": [
   "2027-01-16"
  ],
  "s": "14:00",
  "e": "15:00",
  "ag": "5+",
  "ct": "Free",
  "reg": 1,
  "ed": "A winter-themed family magic show.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=6762&EventID=599533",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=6762&thisMonth=1&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Library Dance Party: Countdown Edition",
  "at": "Madison Public Library",
  "d": [
   "2026-12-29"
  ],
  "s": "10:30",
  "e": "11:00",
  "ag": "0-5",
  "ed": "Little ones stretch, sing and dance to favorite songs and practice the year-end countdown. Drop in, no registration.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=1689&EventID=603213",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=1689&thisMonth=12&thisYear=2026"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Jump, Dance, Sing with JP Arthur",
  "at": "Madison Public Library",
  "d": [
   "2027-01-09"
  ],
  "s": "10:30",
  "ag": "0-6",
  "ct": "Free",
  "ed": "Kids help JP Arthur write a new song, join his band, and sing and dance. Drop in.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=1689&EventID=603203",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=1689&thisMonth=1&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Game Time",
  "at": "Madison Public Library",
  "d": [
   "2027-01-21",
   "2027-02-11",
   "2027-03-11"
  ],
  "s": "15:30",
  "e": "17:30",
  "ag": "5+",
  "ed": "Board and card games with snacks; kids can bring a favorite game. Drop in.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=1689&EventID=605749",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=1689&thisMonth=1&thisYear=2027",
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=1689&thisMonth=2&thisYear=2027",
   "https://www.madisonnjlibrary.org/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "STEM with Jen: Slime Lab",
  "at": "Madison Public Library",
  "d": [
   "2027-01-25"
  ],
  "s": "16:00",
  "ag": "7-11",
  "ct": "Free",
  "reg": 1,
  "ed": "Each child mixes two slimes to take home, choosing the consistency, color and toppings.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=1689&EventID=605739",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=1689&thisMonth=1&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Friday Fact Finders: Year of the Goat",
  "at": "Madison Public Library",
  "d": [
   "2027-02-05"
  ],
  "s": "16:00",
  "ag": "5-8",
  "reg": 1,
  "ed": "Kids learn about Chinese New Year and craft a goat for the new year. Registration opens January 5.",
  "web": "engagedpatrons.org/EventsExtended.cfm?SiteID=1689&EventID=606055",
  "src": [
   "https://engagedpatrons.org/EventsCalendar.cfm?SiteID=1689&thisMonth=2&thisYear=2027"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Jan Findlay Quartet holiday concert",
  "at": "Randolph Township Free Public Library",
  "d": [
   "2026-12-13"
  ],
  "s": "14:00",
  "e": "15:00",
  "ag": "All ages",
  "ed": "A holiday music program for all ages. No registration.",
  "web": "randolphlibrarynj.org/event/jan-findlay-quartet/",
  "src": [
   "https://randolphlibrarynj.org/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13&per_page=50"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Pajama Time",
  "at": "Randolph Township Free Public Library",
  "d": [
   "2026-12-28",
   "2027-01-25"
  ],
  "s": "19:00",
  "e": "19:30",
  "ag": "All ages",
  "ed": "An evening story and craft; kids are welcome to come in pajamas. No registration.",
  "web": "randolphlibrarynj.org/events/",
  "src": [
   "https://randolphlibrarynj.org/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13&per_page=50"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Garden State Homegrown: A Tribute to NJ Musicians",
  "at": "Randolph Township Free Public Library",
  "d": [
   "2027-01-17"
  ],
  "s": "14:00",
  "e": "15:00",
  "ag": "All ages",
  "ed": "Gerard and Diane Barros play songs by New Jersey musicians. No registration; snow date January 24.",
  "web": "randolphlibrarynj.org/events/",
  "src": [
   "https://randolphlibrarynj.org/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13&per_page=50"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "STEAM Explorers",
  "at": "Randolph Township Free Public Library",
  "d": [
   "2027-01-19"
  ],
  "s": "16:30",
  "e": "17:00",
  "ag": "Grades 2-5",
  "ct": "Free",
  "reg": 1,
  "ed": "A hands-on STEAM challenge; an adult attends with the child. Registration opens January 12.",
  "web": "randolphlibrarynj.org/events/",
  "src": [
   "https://randolphlibrarynj.org/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13&per_page=50"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Treasure Island (Trilogy Repertory)",
  "at": "Randolph Township Free Public Library",
  "d": [
   "2027-01-23"
  ],
  "s": "15:00",
  "e": "15:45",
  "ag": "4+",
  "ct": "Free",
  "reg": 1,
  "ed": "A live, interactive pirate play where kids help tell the story. Adults and children both register, starting January 15.",
  "web": "randolphlibrarynj.org/events/",
  "src": [
   "https://randolphlibrarynj.org/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13&per_page=50"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Stuffed Animal Sleepover",
  "at": "Randolph Township Free Public Library",
  "d": [
   "2027-01-28"
  ],
  "s": "16:00",
  "e": "16:30",
  "ag": "3-6",
  "ct": "Free",
  "reg": 1,
  "ed": "Kids bring a stuffed animal for a story, then leave it at the library overnight for a sleepover. Registration opens January 21.",
  "web": "randolphlibrarynj.org/events/",
  "src": [
   "https://randolphlibrarynj.org/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13&per_page=50"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Movie Matinee: Home Alone 2",
  "at": "Ridgewood Public Library",
  "d": [
   "2026-12-28"
  ],
  "s": "14:00",
  "ag": "All ages",
  "ed": "A winter-break family movie; bring your own seating. Adult supervision required.",
  "web": "ridgewoodlibrary.org/childrens-services/",
  "src": [
   "https://ridgewoodlibrary.org/childrens-services/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Movie Matinee: Eloise at Christmastime",
  "at": "Ridgewood Public Library",
  "d": [
   "2026-12-29"
  ],
  "s": "14:00",
  "ag": "All ages",
  "ed": "A winter-break family movie; bring your own seating. Adult supervision required.",
  "web": "ridgewoodlibrary.org/childrens-services/",
  "src": [
   "https://ridgewoodlibrary.org/childrens-services/",
   "https://ridgewoodlibrary.org/wp-content/uploads/2026/12/Winter-26-27-Childrens-Brochure-5.pdf"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Movie Matinee: Elf",
  "at": "Ridgewood Public Library",
  "d": [
   "2026-12-30"
  ],
  "s": "14:30",
  "ag": "All ages",
  "ed": "A winter-break family movie; bring your own seating. Adult supervision required.",
  "web": "ridgewoodlibrary.org/childrens-services/",
  "src": [
   "https://ridgewoodlibrary.org/childrens-services/",
   "https://ridgewoodlibrary.org/wp-content/uploads/2026/12/Winter-26-27-Childrens-Brochure-5.pdf"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Seollal Lunar New Year",
  "at": "Ridgewood Public Library",
  "d": [
   "2027-02-07"
  ],
  "s": "14:00",
  "e": "16:00",
  "ag": "Grades PreK-5",
  "reg": 1,
  "ed": "Kids try Korean calligraphy and learn Seollal customs with the Korean Community of Ridgewood. Siblings welcome; space is limited.",
  "web": "ridgewoodlibrary.org/wp-content/uploads/2026/12/Winter-26-27-Childrens-Brochure-5.pdf",
  "src": [
   "https://ridgewoodlibrary.org/wp-content/uploads/2026/12/Winter-26-27-Childrens-Brochure-5.pdf"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Little Scientists",
  "at": "Ridgewood Public Library",
  "d": [
   "2027-02-09"
  ],
  "s": "16:00",
  "e": "16:30",
  "ag": "4-7",
  "reg": 1,
  "ed": "A short hands-on science experiment for young kids.",
  "web": "ridgewoodlibrary.org/wp-content/uploads/2026/12/Winter-26-27-Childrens-Brochure-5.pdf",
  "src": [
   "https://ridgewoodlibrary.org/wp-content/uploads/2026/12/Winter-26-27-Childrens-Brochure-5.pdf"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Elephant & Piggie Palooza",
  "at": "Ridgewood Public Library",
  "d": [
   "2027-03-06"
  ],
  "s": "10:30",
  "e": "11:30",
  "reg": 1,
  "ed": "Elephant and Piggie stories, snacks, and photos with Piggie and Gerald.",
  "web": "ridgewoodlibrary.org/wp-content/uploads/2026/12/Winter-26-27-Childrens-Brochure-5.pdf",
  "src": [
   "https://ridgewoodlibrary.org/wp-content/uploads/2026/12/Winter-26-27-Childrens-Brochure-5.pdf"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "2027 Library Con",
  "at": "Ridgewood Public Library",
  "d": [
   "2027-03-06"
  ],
  "s": "12:00",
  "e": "15:00",
  "ag": "All ages",
  "ed": "A mini comic con with graphic novelists, games and cosplay. All welcome.",
  "web": "ridgewoodlibrary.org/wp-content/uploads/2026/12/Winter-26-27-Childrens-Brochure-5.pdf",
  "src": [
   "https://ridgewoodlibrary.org/wp-content/uploads/2026/12/Winter-26-27-Childrens-Brochure-5.pdf"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Build Your Own Snow Monster Plush",
  "at": "Franklin Lakes Public Library",
  "d": [
   "2026-12-21"
  ],
  "s": "16:30",
  "ag": "Grades PreK-5",
  "reg": 1,
  "ed": "Kids stuff and finish a snow monster plush with a wishing star.",
  "web": "bccls.libcal.com/event/18080064",
  "src": [
   "https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10284"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Concert: Owls & Lions",
  "at": "Wyckoff Public Library",
  "d": [
   "2027-01-23"
  ],
  "s": "14:00",
  "e": "15:00",
  "ag": "All ages",
  "reg": 1,
  "ed": "An upbeat concert of reimagined covers and classic tunes from the 1970s and 1980s plus country hits, for adults, teens and children.",
  "web": "bccls.libcal.com/event/16316969",
  "src": [
   "https://bccls.libcal.com/event/16316969"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Noon Year's Eve",
  "at": "Montclair Public Library",
  "d": [
   "2026-12-30"
  ],
  "s": "11:00",
  "e": "12:00",
  "ag": "3+",
  "ed": "An early New Year's party with music, games and crafts, counting down to noon in the auditorium.",
  "web": "bccls.libcal.com/event/18021780",
  "src": [
   "https://bccls.libcal.com/ajax/calendar/list?c=10306&date=0000-00-00&perpage=100&page=1&audience=1123&cats=&camps=&inc=0"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "First Night Morris County 2027",
  "at": "First Night Morris County (Downtown Morristown)",
  "d": [
   "2026-12-31"
  ],
  "s": "16:30",
  "e": "23:59",
  "ct": "$25 single / $90 4-pack through Dec 21; $30 / $95 Dec 22-31; $35 at the event; children 4 and under free",
  "reg": 1,
  "ed": "An alcohol-free New Year's Eve across about 20 downtown Morristown venues, with more than 80 performances, a children's fun festival at Morristown High School, a film festival and a midnight countdown. One button gets you into everything.",
  "web": "www.firstnightmorris.org/",
  "src": [
   "https://www.firstnightmorris.org/",
   "https://www.mayoarts.org/shows/first-night-morris-2027/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Holiday Lights",
  "at": "Essex County Turtle Back Zoo",
  "d": [
   "2026-12-13",
   "2026-12-14",
   "2026-12-15",
   "2026-12-16",
   "2026-12-17",
   "2026-12-18",
   "2026-12-19",
   "2026-12-20",
   "2026-12-21",
   "2026-12-22",
   "2026-12-23",
   "2026-12-26",
   "2026-12-27",
   "2026-12-28",
   "2026-12-29",
   "2026-12-30",
   "2026-12-31"
  ],
  "s": "17:00",
  "e": "21:00",
  "ct": "Free admission; no reservations needed (carousel, pony track, food and some attractions extra)",
  "ed": "An evening stroll through the zoo under strings of lights with more than 50 lit winter and animal figures. The zoo asks visitors to bring canned food, new toys or gently used coats to donate.",
  "web": "www.turtlebackzoo.com/events/holiday-lights-2026-1213/",
  "src": [
   "https://www.turtlebackzoo.com/events/holiday-lights-2026-1213/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Homeschool Days",
  "at": "Essex County Turtle Back Zoo",
  "d": [
   "2026-12-16",
   "2027-01-20",
   "2027-02-24"
  ],
  "s": "11:00",
  "e": "13:00",
  "ag": "6-12",
  "ct": "$30.00 per session (zoo admission not included)",
  "reg": 1,
  "ed": "A drop-off outdoor science class held in the zoo or nearby South Mountain Reservation. Themes are Life in the Cold (Dec 16), Amazing Amphibians (Jan 20) and Rainy Rainforests (Feb 24).",
  "web": "www.turtlebackzoo.com/events/homeschool-days-winter-2026-27/",
  "src": [
   "https://www.turtlebackzoo.com/events/homeschool-days-winter-2026-27/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Nature Club: Nature Adventurers",
  "at": "Essex County Turtle Back Zoo",
  "d": [
   "2026-12-13",
   "2027-01-10",
   "2027-01-31",
   "2027-02-14",
   "2027-02-28"
  ],
  "s": "13:00",
  "ag": "6+",
  "ct": "$15 per person (zoo admission not included)",
  "reg": 1,
  "ed": "Guided family hikes in South Mountain Reservation and nearby county parks, each with a theme: a holiday hike, woodland wandering, birding and a geology hike. Meeting instructions are sent before each outing.",
  "web": "www.turtlebackzoo.com/events/family-nature-club_winter_2026-27/",
  "src": [
   "https://www.turtlebackzoo.com/events/family-nature-club_winter_2026-27/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Stroller Safari",
  "at": "Essex County Turtle Back Zoo",
  "d": [
   "2026-12-16",
   "2027-01-13",
   "2027-02-17"
  ],
  "s": "10:00",
  "e": "11:00",
  "ag": "1-4 with a caregiver",
  "ct": "$15 for one child and one adult; $10 each additional adult; $5 each additional child over 2 (zoo admission not included)",
  "reg": 1,
  "ed": "An educator leads toddlers and their grown-ups on a 30 to 40 minute walk through one part of the zoo, with a different topic each month: Celebrating Families, Reptiles Rock and Winter Coats.",
  "web": "www.turtlebackzoo.com/events/stroller_safari_winter_2026-27/",
  "src": [
   "https://www.turtlebackzoo.com/events/stroller_safari_winter_2026-27/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Turtle Back Hatchlings",
  "at": "Essex County Turtle Back Zoo",
  "d": [
   "2026-12-13",
   "2027-01-10",
   "2027-02-07"
  ],
  "s": "10:00",
  "e": "11:00",
  "ag": "12-24 months with a caregiver",
  "ct": "$30 per child per class (zoo admission not included)",
  "reg": 1,
  "ed": "A gentle first-animals class where toddlers meet small, friendly animals up close and explore feathers, turtle shells and puppets with a grown-up.",
  "web": "www.turtlebackzoo.com/events/turtle-back-hatchlings-winter-2026-27/",
  "src": [
   "https://www.turtlebackzoo.com/events/turtle-back-hatchlings-winter-2026-27/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "New Jersey Ballet's The Nutcracker with New Jersey Symphony",
  "at": "Mayo Performing Arts Center",
  "d": [
   "2026-12-13",
   "2026-12-19",
   "2026-12-20",
   "2026-12-24",
   "2026-12-26",
   "2026-12-27"
  ],
  "s": "13:00",
  "ag": "4+",
  "ct": "$45 - $101",
  "reg": 1,
  "ed": "The New Jersey Ballet's holiday Nutcracker, danced to Tchaikovsky's score played live by the New Jersey Symphony. About two hours with an intermission; most days also have a 6 pm show and there is a 7:30 pm show on Dec 18.",
  "web": "www.mayoarts.org/shows/new-jersey-ballets-the-nutcracker-with-new-jersey-symphony/",
  "src": [
   "https://www.mayoarts.org/shows/new-jersey-ballets-the-nutcracker-with-new-jersey-symphony/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Mutts Gone Nuts: Unleashed",
  "at": "Mayo Performing Arts Center",
  "d": [
   "2027-01-09"
  ],
  "s": "13:00",
  "ct": "$26 - $41",
  "reg": 1,
  "ed": "A comedy show starring a troupe of trained dogs doing acrobatics, dancing and tricks. The 4:30 pm show the same day is sensory friendly.",
  "web": "www.mayoarts.org/shows/mutts-gone-nuts-unleashed/",
  "src": [
   "https://www.mayoarts.org/shows/mutts-gone-nuts-unleashed/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Cirque Alice",
  "at": "Mayo Performing Arts Center",
  "d": [
   "2027-01-27"
  ],
  "s": "19:00",
  "ct": "$45 - $91",
  "reg": 1,
  "ed": "Aerialists, contortionists, puppets and dancers retell Lewis Carroll's Alice stories as a circus show for all ages.",
  "web": "www.mayoarts.org/shows/cirque-alice/",
  "src": [
   "https://www.mayoarts.org/shows/cirque-alice/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Mike Super: Three's A Charm",
  "at": "Mayo Performing Arts Center",
  "d": [
   "2027-01-30"
  ],
  "s": "15:00",
  "ct": "$35 - $67",
  "reg": 1,
  "ed": "A family magic show of new illusions, comedy and audience participation from an America's Got Talent finalist. There is also a 7:30 pm show.",
  "web": "www.mayoarts.org/shows/mike-super-threes-a-charm/",
  "src": [
   "https://www.mayoarts.org/shows/mike-super-threes-a-charm/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Pinkalicious The Musical",
  "at": "Mayo Performing Arts Center",
  "d": [
   "2027-01-31"
  ],
  "s": "13:30",
  "ct": "$26 - $41",
  "reg": 1,
  "ed": "The picture-book musical about a girl who eats too many pink cupcakes and turns pink. The 4:30 pm show is sensory friendly, with softer sound and light and room to move around.",
  "web": "www.mayoarts.org/shows/pinkalicious-the-musical/",
  "src": [
   "https://www.mayoarts.org/shows/pinkalicious-the-musical/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Dog Man: The Musical",
  "at": "Mayo Performing Arts Center",
  "d": [
   "2027-02-20"
  ],
  "s": "14:00",
  "ag": "6+",
  "ct": "$45 - $79",
  "reg": 1,
  "ed": "Dav Pilkey's half-dog, half-cop hero takes the stage to battle Flippy the cyborg fish and other villains. There is also a 6 pm show.",
  "web": "www.mayoarts.org/shows/dog-man-the-musical/",
  "src": [
   "https://www.mayoarts.org/shows/dog-man-the-musical/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Grand Shanghai Circus",
  "at": "Mayo Performing Arts Center",
  "d": [
   "2027-02-27"
  ],
  "s": "15:00",
  "ct": "$35 - $67",
  "reg": 1,
  "ed": "About twenty circus acts mixing acrobatics, aerial work, dance, comedy and magic. There is also a 7 pm show.",
  "web": "www.mayoarts.org/shows/grand-shanghai-circus/",
  "src": [
   "https://www.mayoarts.org/shows/grand-shanghai-circus/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "New Jersey Ballet: Once Upon a Time",
  "at": "Mayo Performing Arts Center",
  "d": [
   "2027-03-06",
   "2027-03-07"
  ],
  "s": "14:00",
  "ag": "5+",
  "ct": "$35 - $85",
  "reg": 1,
  "ed": "A narrated ballet for families with a live orchestra, touring favorite scenes from Swan Lake, Sleeping Beauty and other classics, with chances for the audience to join in.",
  "web": "www.mayoarts.org/shows/guest-attraction-new-jersey-ballet-presents-once-upon-a-time/",
  "src": [
   "https://www.mayoarts.org/shows/guest-attraction-new-jersey-ballet-presents-once-upon-a-time/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Winter Solstice at Lorrimer Sanctuary",
  "at": "NJ Audubon Lorrimer Sanctuary",
  "d": [
   "2026-12-19"
  ],
  "s": "15:30",
  "e": "17:00",
  "ag": "4+",
  "ct": "$6.00",
  "reg": 1,
  "ed": "Families mark the shortest day of the year around a bonfire, write and burn wishes for the new year, and walk a solstice spiral together.",
  "web": "njaudubon.org/event/winter-solstice-at-lorrimer-sanctuary-3/",
  "src": [
   "https://njaudubon.org/event/winter-solstice-at-lorrimer-sanctuary-3/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Tiny Tots: Winter Series",
  "at": "NJ Audubon Lorrimer Sanctuary",
  "d": [
   "2026-12-17",
   "2027-01-07",
   "2027-01-14",
   "2027-01-21",
   "2027-01-28"
  ],
  "s": "10:00",
  "e": "10:45",
  "ag": "18 months-3.5 years",
  "ct": "$8 member / $9 non-member per child; $64 / $72 all sessions",
  "reg": 1,
  "ed": "A grown-up-and-me nature class with stories and time outside, on themes from the winter solstice to stars, moon phases and the solar system.",
  "web": "njaudubon.org/event/tiny-tots-winter-series-3/2026-12-17/",
  "src": [
   "https://njaudubon.org/event/tiny-tots-winter-series-3/2026-12-17/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "After School Nature Club (Winter Session)",
  "at": "NJ Audubon Lorrimer Sanctuary",
  "d": [
   "2026-12-16",
   "2027-01-06",
   "2027-01-13",
   "2027-01-20",
   "2027-01-27"
  ],
  "s": "15:30",
  "e": "16:30",
  "ag": "4-7",
  "ct": "$9 member / $11 non-member per child; $72 / $88 all sessions",
  "reg": 1,
  "ed": "An hour-long drop-off nature class with a book, time exploring outdoors and a nature craft, on winter themes like the solstice, stars and moon phases. Homeschoolers are welcome.",
  "web": "njaudubon.org/event/after-school-nature-club-winter-session-2/2026-12-16/",
  "src": [
   "https://njaudubon.org/event/after-school-nature-club-winter-session-2/2026-12-16/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Winter Wonder Sundays",
  "at": "NJ Audubon Lorrimer Sanctuary",
  "d": [
   "2027-01-10",
   "2027-01-17",
   "2027-01-24",
   "2027-01-31",
   "2027-02-07",
   "2027-02-14",
   "2027-02-21",
   "2027-02-28"
  ],
  "s": "10:30",
  "e": "11:30",
  "ct": "$5 per family",
  "reg": 1,
  "ed": "A weekly family nature hour with a different theme each Sunday, including a winter woods walk, moon phases, stars, snowflakes, winter birds, owls and Valentine cards. Children under 16 come with an adult.",
  "web": "njaudubon.org/event/winter-wonder-sundays/2027-01-10/",
  "src": [
   "https://njaudubon.org/event/winter-wonder-sundays/2027-01-10/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "The Pigeon Gets A Big Time Holiday Extravaganza!",
  "at": "The Growing Stage (Palace Theatre)",
  "d": [
   "2026-12-13",
   "2026-12-18",
   "2026-12-19",
   "2026-12-20"
  ],
  "ag": "Pre-K to 3rd grade",
  "reg": 1,
  "ed": "A new Mo Willems musical in which Elephant and Piggie come to a holiday party and the Pigeon has to decide whether to join in or head to the North Pole for the best gift ever, with songs and audience participation. Shows are 2 pm Sundays, 4 pm Saturday and 7:30 pm Friday.",
  "web": "growingstage.com/event/the-pigeon-gets-a-big-time-holiday-extravaganza-dec13/",
  "src": [
   "https://growingstage.com/events/",
   "https://growingstage.com/event/the-pigeon-gets-a-big-time-holiday-extravaganza-dec13/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Lilly's Purple Plastic Purse",
  "at": "The Growing Stage (Palace Theatre)",
  "d": [
   "2027-02-05",
   "2027-02-06",
   "2027-02-07",
   "2027-02-13",
   "2027-02-14",
   "2027-02-20",
   "2027-02-21"
  ],
  "reg": 1,
  "ed": "A stage version of Kevin Henkes's picture book about Lilly, whose prized purse gets taken away at school and who learns to say sorry. Saturday shows are at 4 pm, Sunday shows at 2 pm, and opening night is Friday at 7:30; the Feb 14 show is sensory friendly.",
  "web": "growingstage.com/lillys-purple-plastic-purse/",
  "src": [
   "https://growingstage.com/lillys-purple-plastic-purse/",
   "https://growingstage.com/events/?ical=1"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Disney and Pixar's Finding Nemo",
  "at": "The Growing Stage (Palace Theatre)",
  "d": [
   "2027-03-05",
   "2027-03-06",
   "2027-03-07",
   "2027-03-12",
   "2027-03-13"
  ],
  "reg": 1,
  "ed": "A children's-theater musical of Finding Nemo, following Marlin and Dory across the ocean to bring Nemo home. Fridays at 7:30 pm, Saturdays at 4 pm and Sundays at 2 pm, running through March 21.",
  "web": "growingstage.com/events/",
  "src": [
   "https://growingstage.com/events/?ical=1"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Mary Poppins",
  "at": "Paper Mill Playhouse",
  "d": [
   "2026-12-13",
   "2026-12-16",
   "2026-12-17",
   "2026-12-18",
   "2026-12-19",
   "2026-12-20",
   "2026-12-22",
   "2026-12-23",
   "2026-12-24",
   "2026-12-26",
   "2026-12-27",
   "2026-12-29",
   "2026-12-30",
   "2027-01-01",
   "2027-01-02",
   "2027-01-03"
  ],
  "ag": "4+",
  "reg": 1,
  "ed": "Paper Mill's full-scale production of the musical about the magical nanny and the Banks children, at about 2 hours 50 minutes with an intermission. Matinees are at 1:30 pm and evening shows at 7 pm; Dec 19 and 20 have audio-described, captioned and ASL-interpreted shows.",
  "web": "papermill.org/mary-poppins/",
  "src": [
   "https://papermill.org/mary-poppins/",
   "https://my.papermill.org/overview/6550"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Disney's 101 Dalmatians KIDS",
  "at": "bergenPAC",
  "d": [
   "2026-12-19"
  ],
  "s": "11:00",
  "ct": "$30",
  "reg": 1,
  "ed": "Young performers from bergenPAC's performing arts school stage Disney's story of Pongo, Perdita and the puppies outsmarting Cruella de Vil.",
  "web": "www.bergenpac.org/events/detail/101-dalmations",
  "src": [
   "https://www.bergenpac.org/events/detail/101-dalmations"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "NYE Kid's Bash",
  "at": "Mountain Creek Resort",
  "d": [
   "2026-12-31"
  ],
  "s": "20:30",
  "reg": 1,
  "ed": "A New Year's Eve party for kids and families in the Appalachian lodge, with a balloon-filled dance floor, photo stations, a family movie on the big screen and a kid-friendly buffet.",
  "web": "mountaincreek.com/2026/11/12/nye-kids-party-2026/",
  "src": [
   "https://mountaincreek.com/2026/11/12/nye-kids-party-2026/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Country Christmas Weekends",
  "at": "Alstede Farms",
  "d": [
   "2026-12-13",
   "2026-12-19",
   "2026-12-20"
  ],
  "s": "10:00",
  "e": "15:00",
  "ct": "Free admission; cut-your-own trees $124.99",
  "ed": "Holiday weekends on the farm with tractor-drawn wagon rides, cut-your-own Christmas trees, hot cocoa, decorated photo spots and a holiday market.",
  "web": "www.alstedefarms.com/farm-events-calendar/country-christmas-weekends-12-19-26/",
  "src": [
   "https://www.alstedefarms.com/farm-events-calendar/country-christmas-weekends-12-19-26/",
   "https://www.alstedefarms.com/wp-json/tribe/events/v1/events"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Zoo Lights",
  "at": "Bergen County Zoo",
  "d": [
   "2026-12-13",
   "2026-12-17",
   "2026-12-18",
   "2026-12-19",
   "2026-12-20",
   "2026-12-24",
   "2026-12-26",
   "2026-12-27",
   "2026-12-28",
   "2026-12-29",
   "2026-12-30",
   "2026-12-31",
   "2027-01-01",
   "2027-01-02",
   "2027-01-03",
   "2027-01-07",
   "2027-01-08",
   "2027-01-09",
   "2027-01-10",
   "2027-01-14",
   "2027-01-15",
   "2027-01-16",
   "2027-01-17"
  ],
  "s": "17:00",
  "e": "21:00",
  "ct": "Adults $15, children 3-17 $8, 2 and under free (includes one train ride)",
  "ed": "An evening walk through the zoo past light displays and lit-up animal exhibits, with fire pits, s'mores kits and a train ride to finish. Dec 24 and Dec 31 close early at 7 pm.",
  "web": "friendsofbergencountyzoo.org/zoo-lights",
  "src": [
   "https://friendsofbergencountyzoo.org/zoo-lights"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "S'mores n' More",
  "at": "Essex County Environmental Center",
  "d": [
   "2026-12-19"
  ],
  "s": "14:30",
  "e": "16:00",
  "ag": "All ages",
  "ct": "$20 per person",
  "reg": 1,
  "ed": "A naturalist leads a winter trail walk, teaches basic fire-building, and helps the group build a campfire for roasting s'mores.",
  "web": "essexcountyparks.org/facilities/environmental-center/calendar/s-mores-n-more-14067",
  "src": [
   "https://essexcountyparks.org/facilities/environmental-center/calendar/s-mores-n-more-14067"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Toddler Seasonal Sensory Hike",
  "at": "Essex County Environmental Center",
  "d": [
   "2026-12-19",
   "2027-01-09",
   "2027-01-23",
   "2027-02-13",
   "2027-02-27"
  ],
  "s": "10:00",
  "e": "11:00",
  "ag": "1-5 with a caregiver",
  "ct": "$15 per person",
  "reg": 1,
  "ed": "Toddlers explore the forest trails, frog pond and Passaic River with a naturalist, rain or shine. Themes are hibernation, animal tracks, groundhogs, eagles and woodpeckers.",
  "web": "essexcountyparks.org/facilities/environmental-center/calendar/toddler-seasonal-sensory-hike-hibernation",
  "src": [
   "https://essexcountyparks.org/facilities/environmental-center/calendar/toddler-seasonal-sensory-hike-hibernation"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Winter Wildlife Explorers 3-Day Camp",
  "at": "Essex County Environmental Center",
  "d": [
   "2026-12-29",
   "2026-12-30",
   "2026-12-31"
  ],
  "s": "09:30",
  "e": "15:30",
  "ag": "6-10",
  "ct": "$120 per child per day",
  "reg": 1,
  "ed": "A winter-break nature camp with hikes through wooded wetlands, storytelling, crafts and campfires.",
  "web": "essexcountyparks.org/facilities/environmental-center/calendar/winter-wildlife-explorers-camp-13353",
  "src": [
   "https://essexcountyparks.org/facilities/environmental-center/calendar/winter-wildlife-explorers-camp-13353"
  ],
  "checked": "2026-12-13"
 }
]
```

## Events that need a new place first: Central Alberta (16)
```json
[
 {
  "n": "CPKC Holiday Train",
  "at": "CPKC Holiday Train – Innisfail stop",
  "d": [
   "2026-12-14"
  ],
  "s": "12:55",
  "e": "13:25",
  "ed": "The lit-up Holiday Train pulls in at the 50 Street railway crossing for a short trackside concert by Sam Roberts Band and Owen Riegling.",
  "web": "www.cpkcr.com/en/community/HolidayTrain",
  "src": [
   "https://gis.cpkcr.com/arcgis/rest/directories/arcgisoutput/HolidayTrain/Canada_Holiday_Train_Route.pdf",
   "https://innisfail.ca/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "CPKC Holiday Train",
  "at": "CPKC Holiday Train – Olds stop",
  "d": [
   "2026-12-14"
  ],
  "s": "14:30",
  "e": "15:00",
  "ed": "The lit-up Holiday Train pulls in at the 50 Street railway crossing for a short trackside concert by Sam Roberts Band and Owen Riegling.",
  "web": "www.cpkcr.com/en/community/HolidayTrain",
  "src": [
   "https://gis.cpkcr.com/arcgis/rest/directories/arcgisoutput/HolidayTrain/Canada_Holiday_Train_Route.pdf"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "CPKC Holiday Train",
  "at": "CPKC Holiday Train – Didsbury stop",
  "d": [
   "2026-12-14"
  ],
  "s": "15:45",
  "e": "16:15",
  "ed": "The lit-up Holiday Train pulls in at 20 Street and 18 Avenue for a short trackside concert by Sam Roberts Band and Owen Riegling.",
  "web": "www.cpkcr.com/en/community/HolidayTrain",
  "src": [
   "https://gis.cpkcr.com/arcgis/rest/directories/arcgisoutput/HolidayTrain/Canada_Holiday_Train_Route.pdf"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Christmas Dinner & Dance with Free Kids Shopping",
  "at": "Stettler Agriplex",
  "d": [
   "2026-12-16"
  ],
  "s": "15:30",
  "e": "21:00",
  "ct": "Kids' shopping free; donations requested",
  "ed": "A community Christmas dinner and dance where children get to pick out a gift for a parent, sibling or someone special at no cost.",
  "web": "www.stettler.net/events-calendar",
  "src": [
   "https://www.stettler.net/events-calendar"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Try Hockey: Hockey Starts Here",
  "at": "Gary W. Harris Canada Games Centre",
  "d": [
   "2026-12-19"
  ],
  "s": "09:30",
  "e": "12:30",
  "ag": "5-12",
  "ct": "Free; equipment provided if needed",
  "reg": 1,
  "ed": "A first taste of hockey for kids who have never been registered in minor hockey: an information session, time on the ice and a light lunch. Each registration includes a ticket for the child and a guardian to a Team Canada World Juniors pre-tournament game.",
  "web": "www.hockeyalberta.ca/news/122026/hockey-starts-here-hockey-alberta-try-hockey-2327/",
  "src": [
   "https://www.hockeyalberta.ca/news/122026/hockey-starts-here-hockey-alberta-try-hockey-2327/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Road to the World Juniors Family & Community Day",
  "at": "Gary W. Harris Canada Games Centre",
  "d": [
   "2026-12-20"
  ],
  "ed": "Hockey Alberta's family day at its home rink ahead of the World Juniors. Families can bring gently used sports equipment to donate to Sport Central.",
  "web": "www.hockeyalberta.ca/news/122026/hockey-alberta-encourages-community-give-back-through-sport-central-equipment-drive-2329/",
  "src": [
   "https://www.hockeyalberta.ca/news/122026/hockey-alberta-encourages-community-give-back-through-sport-central-equipment-drive-2329/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Skate with Santa",
  "at": "Stettler Recreation Centre",
  "d": [
   "2026-12-23"
  ],
  "s": "11:00",
  "e": "15:00",
  "ct": "Free",
  "ed": "Free holiday fun at the rec centre: skate with Santa in the Blue Arena (Santa is there 12 to 1), hear a Christmas story time from the library, then join the family swim from 1 to 3.",
  "web": "www.stettler.net/events-calendar",
  "src": [
   "https://www.stettler.net/events-calendar"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Frost Fest and the Molson Ice Barn (World Juniors)",
  "at": "Westerner Park",
  "d": [
   "2026-12-26",
   "2026-12-27",
   "2026-12-28",
   "2026-12-29",
   "2026-12-30",
   "2026-12-31",
   "2027-01-02"
  ],
  "ct": "Free",
  "ed": "On every World Juniors game day in Red Deer, Frost Fest sets up lit ice slides, fireside tables and warm-up spots outside the Prairie Pavilion, next to a free all-ages watch party and a Hockey Alberta fan zone. On Dec 26 and Dec 31 there is ice carving from 5 to 7 pm and fireworks at 6 pm.",
  "web": "www.hockeyalberta.ca/news/122026/fan-fest-molson-ice-barn-brings-world-juniors-excitement-fans-edmonton-red-deer-2325/",
  "src": [
   "https://www.hockeyalberta.ca/news/122026/fan-fest-molson-ice-barn-brings-world-juniors-excitement-fans-edmonton-red-deer-2325/",
   "https://www.nhl.com/news/2027-world-junior-championship-schedule-announced"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Skijoring at Westerner Park",
  "at": "Westerner Park",
  "d": [
   "2027-02-26",
   "2027-02-27"
  ],
  "ct": "General admission free",
  "ed": "Watch skiers towed at speed by horses around the racetrack in novice and open races, plus a Big Air jump segment. Food vendors and concessions are on site.",
  "web": "www.westernerpark.ca/events/skijoring-westerner-park/",
  "src": [
   "https://www.westernerpark.ca/events/skijoring-westerner-park/",
   "https://www.westernerpark.ca/upcoming-events/page/3/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Family Drop-In: Freeze the Day",
  "at": "Little White School",
  "d": [
   "2026-12-29",
   "2026-12-30",
   "2026-12-31"
  ],
  "s": "10:00",
  "e": "14:00",
  "ag": "All ages",
  "ct": "Free; donations welcome",
  "ed": "Explore a 1940s two-room schoolhouse over the holiday break, make a craft and play winter-themed games.",
  "web": "www.artsandheritage.ca/products/family-drop-in-freeze-the-day",
  "src": [
   "https://www.artsandheritage.ca/products/family-drop-in-freeze-the-day"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Deep Freeze: A Byzantine Winter Festival",
  "at": "Deep Freeze Festival site (118 Avenue, Alberta Avenue District)",
  "d": [
   "2027-01-16",
   "2027-01-17"
  ],
  "ed": "A neighbourhood winter street festival with snowshoeing and bannock over the fire in Pipon Village, Deep Freezer races, ice sculptures, live music and storytelling.",
  "web": "www.deepfreezefest.ca",
  "src": [
   "https://www.deepfreezefest.ca/"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Chinook Blast",
  "at": "Eau Claire Plaza",
  "d": [
   "2027-01-30",
   "2027-01-31",
   "2027-02-06",
   "2027-02-07",
   "2027-02-13",
   "2027-02-14",
   "2027-02-15"
  ],
  "ct": "Free admission",
  "ed": "Calgary's downtown winter festival with lagoon skating, light installations, roving performers and markets next door at the Chinese Cultural Centre. Most programming runs on weekends.",
  "web": "www.chinookblast.ca",
  "src": [
   "https://www.chinookblast.ca/",
   "https://www.visitcalgary.com/chinook-blast"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "SnowDays Play Zone (weekends)",
  "at": "Banff Central Park",
  "r": "Sat,Sun",
  "from": "2027-01-23",
  "until": "2027-02-07",
  "s": "11:00",
  "e": "19:30",
  "ct": "Free; online waiver for each adult, covering up to four minors",
  "ed": "Outdoor winter games in Central Park during SnowDays: classic Canadian games, fat biking, curling and snow sculptures for all ages.",
  "web": "www.banfflakelouise.com/events/snowdays/play-zone",
  "src": [
   "https://www.banfflakelouise.com/events/snowdays/play-zone"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "SnowDays Play Zone (Thursday and Friday evenings)",
  "at": "Banff Central Park",
  "r": "Thu,Fri",
  "from": "2027-01-21",
  "until": "2027-02-05",
  "s": "15:30",
  "e": "19:30",
  "ct": "Free; online waiver for each adult, covering up to four minors",
  "ed": "Outdoor winter games in Central Park during SnowDays: classic Canadian games, fat biking, curling and snow sculptures for all ages.",
  "web": "www.banfflakelouise.com/events/snowdays/play-zone",
  "src": [
   "https://www.banfflakelouise.com/events/snowdays/play-zone"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "SnowDays Weekend of Wonder",
  "at": "Bear Street, Banff",
  "d": [
   "2027-01-29",
   "2027-01-30",
   "2027-01-31"
  ],
  "ct": "Free; free tickets required for most activities, available from December 15",
  "reg": 1,
  "ed": "Three themed days on Bear Street: mountain films and a bison presentation on Friday, Indigenous dance, drumming and a snowflake-science session on Saturday, and a Sunday Discovery Day with hands-on science from TELUS Spark, IndigeSTEAM robotics and the University of Calgary.",
  "web": "www.banfflakelouise.com/events/snowdays/weekend-of-wonder",
  "src": [
   "https://www.banfflakelouise.com/events/snowdays/weekend-of-wonder"
  ],
  "checked": "2026-12-13"
 },
 {
  "n": "Art of Ice: Carving Competition",
  "at": "Bear Street, Banff",
  "d": [
   "2027-02-05",
   "2027-02-06",
   "2027-02-07"
  ],
  "ct": "Free",
  "ed": "Watch professional ice carvers at work: team sculptures on Friday, one-hour Ice Battles on Saturday and speed carving on Sunday.",
  "web": "www.banfflakelouise.com/events/snowdays/art-of-ice",
  "src": [
   "https://www.banfflakelouise.com/events/snowdays/art-of-ice"
  ],
  "checked": "2026-12-13"
 }
]
```

# Detail by research area

## North Jersey: libraries

### Source map

| Organisation | Town | Category | Calendar URL | Platform | Feed (type + URL + tested result) or "manual" | How often it posts / how far ahead | Notes |
|---|---|---|---|---|---|---|---|
| Kinnelon Public Library | Kinnelon | Library | https://kinnelonlibrary.assabetinteractive.com/calendar/upcoming-events/ (linked from kinnelonlibrary.org/calendar/) | Assabet Interactive | manual. Every Assabet page (month views like /calendar/2026-december/, event pages, upcoming-events) returned an error to the fetcher on 2026-12-13; no feed link found | Unknown for 2026-27 (2025 month pages showed a full month of storytimes and kids' crafts) | Home library and the biggest gap. Needs a person in a browser, or a scanner that can read Assabet HTML. Children's mailing list sign-up on kinnelonlibrary.org/children/ |
| Butler Public Library | Butler | Library | https://www.butlerlibrary.org/childrens-programs-ii/ ; https://www.butlerlibrary.org/calendar/ | WordPress + embedded Google Calendar (butlerlibrarynj@gmail.com) | ical candidate: https://calendar.google.com/calendar/ical/butlerlibrarynj%40gmail.com/public/basic.ics (not testable: Google blocks the fetcher via robots; the scanner may work). The children's page itself is the best source | Children's page already lists the whole winter session through March 2027 | Registration is by Google Forms; some programs are Butler residents only |
| Riverdale Public Library | Riverdale | Library | https://www.riverdalelibrary.org/upcoming-events-at-the-riverdale-public-library-nj | Squarespace site; events on Eventbrite organizer 121090277766 | manual / needs new scanner (Eventbrite organizer page https://www.eventbrite.com/o/121090277766; collections for children /cc/childrens-events-at-riverdale-public-library-nj-4826053). Site calendar is a picture | About 2 weeks ahead; 10 upcoming events on 2026-12-13, nothing after Dec 28 | Fall storytime session ends Dec 15/16; winter session not yet posted. Riverdale is a past dinosaur/space-rock show venue (summer 2026) |
| Pequannock Township Public Library | Pompton Plains | Library | https://engagedpatrons.org/EventsCalendar.cfm?SiteID=5998 | Engaged Patrons (WordPress site links to it) | Needs new scanner: month pages at EventsCalendar.cfm?SiteID=5998&thisMonth=M&thisYear=YYYY are plain HTML and read cleanly (tested Dec 2026, Jan, Feb, Mar 2027). No ics/RSS; only per-event "Add to Calendar" | 3+ months ahead (March 2027 already posted) | All events free. Best-covered library near Kinnelon |
| Pompton Lakes Public Library (Free Public Library of the Borough of Pompton Lakes) | Pompton Lakes | Library | https://www.pomptonlakeslibrary.org/calendar-of-events/ ; https://www.pomptonlakeslibrary.org/childrens-programs/story-time/ | WordPress + Google Calendar embeds | ical candidates (untested, Google blocks the fetcher): pomptonlakeslibrary@gmail.com plus children's calendars ebp5c2ni0i3hh2akmf5oiakrmo@group.calendar.google.com, dduob8uuofac27g3e9hc6sq9t4@group.calendar.google.com, ht3jlfaac5lfd6263ulfh4tql8@group.calendar.google.com (each as https://calendar.google.com/calendar/ical/ID/public/basic.ics) | Story time page has the full winter session | Winter storytime Jan 11 - Mar 19, 2027 |
| Bloomingdale Free Public Library | Bloomingdale | Library | https://www.bloomingdalelibrary.org/whats-happening ; /kids | Wix; storytime sign-ups on SignUpGenius | manual. Calendar page has no readable events; kids page has no dates | Unknown | Baby Storytime (0-2), Family Storytime (2-5), monthly Art Class with Miss Liana; dates only via SignUpGenius |
| Montville Township Public Library | Pine Brook | Library | https://montville.librarycalendar.com/ | LibraryMarket (LibraryCalendar) | ical candidate https://montville.librarycalendar.com/events/feed/ical — not testable (robots blocks the fetcher); montvillelibrary.org robots unreachable | Unknown | Note: montvillelib.org is NOT the library (spam site) |
| Boonton Holmes Public Library | Boonton | Library | https://www.boontonholmeslibrary.org/ | Unknown | manual. Site robots unreachable on 2026-12-13; only a stale cached copy | Unknown | |
| Denville Public Library | Denville | Library | https://www.denvillelibrary.org/library-calendar/ ; https://www.denvillelibrary.org/children/childrens-take-makes-and-events/ | WordPress The Events Calendar (adult) + Eventbrite (children) | tribe works (tested 2026-12-13, 16 events Dec 13 - Mar 13) but it carries ADULT programs only, so it is not listed in event-feeds.json. Children's events are on Eventbrite (organizer "Denville Library") | Kids events open for reservations Fridays at noon, about a week ahead | Holiday magic show (Dec 12) and Sunday Funday (Dec 13, sold out) already past/full. Winter storytime schedule is a picture |
| Morris County Library | Whippany | Library | https://www.mclib.info/Programs/Children | OpenCities (Granicus); registration via Eventbrite | manual / needs HTML scanner. No ics or RSS on event pages | 3 months ahead (March 2027 posted) | Strong special events. Cyber-incident banner (Nov 2026, Pillar Libraries) |
| Morristown & Morris Township Library | Morristown | Library | https://mmtlibrary.libcal.com/calendar/events-for-kids | LibCal (own instance) | ical works: https://mmtlibrary.libcal.com/ical_subscribe.php?src=p&cid=21894 (Events for Kids), tested 2026-12-13, 181+ events through 2027-04-13. Adults cid 19446, teens 21895. Also LibCal JSON: /ajax/calendar/list?c=-1&date=0000-00-00&perpage=48&page=1 | ~4 months ahead | Kids feed is mostly book clubs, LEGO Club and storytimes; no big shows posted yet |
| Parsippany-Troy Hills Public Library | Parsippany | Library | https://parsippany.librarycalendar.com/ | LibraryMarket | ical candidate https://parsippany.librarycalendar.com/events/feed/ical — robots blocks the fetcher; parsippanylibrary.org robots-disallowed | Unknown | Has held Lunar New Year celebrations in past years |
| West Milford Township Library | West Milford | Library | https://www.wmtl.org/events/category/childrens-events/list/ | WordPress The Events Calendar | tribe works: https://www.wmtl.org (tested 2026-12-13; children's category 11 events Dec 13-31). Also ical works: https://www.wmtl.org/events/?ical=1 (30 events, Dec 1-26) | Posts one month at a time; January 2027 empty so far | Domain is wmtl.org (not wmtpl.org) |
| Wayne Public Library | Wayne | Library | https://www.waynepubliclibrary.org/programs.html ; https://waynepubliclibrary.libcal.com/calendar?cid=16730 | LibCal (one combined calendar) | ical works: https://waynepubliclibrary.libcal.com/ical_subscribe.php?src=p&cid=16730 (tested 2026-12-13; 105+ events in the first 3 weeks alone, all ages mixed) | Month by month; winter storytime schedule PDF posted | Children's programs are for Wayne residents only. Winter Story Times Jan 18 - Mar 1, 2027 (registration opens Jan 4): https://www.waynepubliclibrary.org/images/pdf/kids/Winter_2027_Story_Time_schedule.pdf |
| Ringwood Public Library | Ringwood | Library | https://www.ringwoodlibrary.org/events/month/ | WordPress The Events Calendar | tribe works: https://www.ringwoodlibrary.org (tested 2026-12-13, events JSON returned) | 1-2 months ahead | Mostly clubs (LEGO, chess, Pokemon, D&D Jr.) and tutoring; no big shows posted |
| Oakland Public Library (NJ) | Oakland | Library (BCCLS) | https://bccls.libcal.com/calendar/oakland?cid=10316 | BCCLS shared LibCal | ical works: https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10316 (tested 2026-12-13, ~242 events through June 2027) | 6 months ahead | oaklandnjlibrary.org (oaklandlibrary.org is California) |
| Franklin Lakes Public Library | Franklin Lakes | Library (BCCLS) | https://bccls.libcal.com/calendar/franklinlakes | BCCLS shared LibCal | ical works: https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10284 (tested 2026-12-13, 102 events, 2026-11-12 to 2027-04-29) | Children's events posted only through Dec 29 | Storytime with Miss Jen is Franklin Lakes residents only |
| Ridgewood Public Library | Ridgewood | Library (BCCLS) | https://ridgewoodlibrary.assabetinteractive.com/calendar/upcoming-events/ ; https://ridgewoodlibrary.org/childrens-services/ | Assabet Interactive | manual. Assabet not readable; children's services page and winter brochure PDF are readable | Winter brochure covers Dec - Mar | Children's page says programs need a Ridgewood Library card unless noted; brochure does not repeat that. Confirm before listing as open to all |
| Mahwah Public Library | Mahwah | Library (BCCLS) | https://mahwah.librarycalendar.com/events/upcoming | LibraryMarket | ical candidate https://mahwah.librarycalendar.com/events/feed/ical — robots blocks the fetcher | Unknown | |
| Randolph Township Free Public Library | Randolph | Library | https://randolphlibrarynj.org/events/ | WordPress The Events Calendar | tribe works: https://randolphlibrarynj.org (tested 2026-12-13, events JSON returned through early Feb 2027) | ~2 months ahead | Site moved: randolphnj.org/library redirects to randolphlibrarynj.org (randolphlibrary.org is a different library) |
| Rockaway Township Free Public Library | Rockaway (Main + Hibernia branch) | Library | https://engagedpatrons.org/EventsCalendar.cfm?SiteID=6762 | Engaged Patrons | Needs new scanner (same Engaged Patrons HTML as Pequannock). Tested Dec, Jan, Feb pages | ~3 months ahead | Site is rtlibrary.org (rockawaytownshiplibrary.org robots unreachable) |
| Jefferson Township Public Library | Oak Ridge | Library | https://jeffersonlibrary.assabetinteractive.com/calendar/ | Assabet Interactive | manual | Unknown | |
| Lincoln Park Public Library | Lincoln Park | Library | https://engagedpatrons.org/EventsCalendar.cfm?SiteID=8153 | Engaged Patrons (Wix site) | Needs new scanner (Engaged Patrons HTML). Dec and Jan pages read cleanly; Feb not yet posted | ~1 month ahead; registration for January opened Dec 16 | All events free. Very active winter-break schedule |
| Wyckoff Public Library | Wyckoff | Library (BCCLS) | https://bccls.libcal.com/calendar/wyckoff | BCCLS shared LibCal | ical works: https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10344 (tested 2026-12-13, 135 events, to 2027-11-25) | Months ahead (adult); kids thinner | |
| Library of the Chathams | Chatham | Library | https://chathamlibrary.librarycalendar.com/ | LibraryMarket | ical candidate https://chathamlibrary.librarycalendar.com/events/feed/ical — robots blocks the fetcher | Unknown | |
| Madison Public Library | Madison | Library | https://engagedpatrons.org/EventsCalendar.cfm?SiteID=1689 | Engaged Patrons (WordPress site madisonnjlibrary.org) | Needs new scanner (Engaged Patrons HTML). Dec, Jan, Feb tested | ~3 months ahead | madisonpubliclibrary.org is Wisconsin |
| Montclair Public Library | Montclair | Library (BCCLS) | https://bccls.libcal.com/calendar/montclair?cid=10306 | BCCLS shared LibCal | ical works: https://bccls.libcal.com/ical_subscribe.php?src=p&cid=10306 (tested 2026-12-13, 100+ events in first week alone; the audience filter is ignored in the ics) | Weeks to months ahead | Busy; needs a strong skip regex. ~40 min from Kinnelon |
| Sparta Public Library | Sparta | Library | https://spartapl.librarycalendar.com/events/list | LibraryMarket | ical candidate https://spartapl.librarycalendar.com/events/feed/ical — only a stale (Dec 2025) cached page was readable | Unknown | Has had winter-break STEM Saturdays and art carts in past years |

### Other working feeds (need a new scanner type)

1. **Engaged Patrons** (Pequannock SiteID=5998, Lincoln Park 8153, Rockaway Township 6762, Madison 1689). URL pattern `https://engagedpatrons.org/EventsCalendar.cfm?SiteID=N&thisMonth=M&thisYear=YYYY` (add `&audience=c` for kids). Plain server-rendered HTML; each event links to `EventsExtended.cfm?SiteID=N&EventID=ID`. No ics/RSS. A new scanner type that walks 3 month pages per site would cover four libraries within 15-25 minutes of Kinnelon, and these were the richest kids' calendars found.
2. **LibCal JSON** (any LibCal site): `https://SITE.libcal.com/ajax/calendar/list?c=CID&date=0000-00-00&perpage=100&page=1&audience=AUD&cats=&camps=&inc=0` returns JSON with `total_results` and `results`, and unlike the ics it honors the audience filter (e.g. Montclair children = audience 1123). Tested on mmtlibrary (c=-1, 242 results; also reveals every calendar id) and bccls (Montclair). Worth a scanner type because the BCCLS ics feeds mix in lots of adult programs.
3. **Eventbrite organizer pages** (Riverdale organizer 121090277766; Denville Library; Morris County Library uses Eventbrite for registration). Would need the Eventbrite API or HTML parsing.
4. **Assabet Interactive** (Kinnelon, Ridgewood, Jefferson): month pages `/calendar/YYYY-month/` exist, but the fetch service got errors on every page on 2026-12-13. Unknown whether Assabet offers a feed. Worth testing from the scanner's own network before writing it off.
5. **LibraryMarket** (Montville, Mahwah, Parsippany, Chatham, Sparta): standard LibraryMarket ics is `/events/feed/ical`, but their robots.txt blocked the fetch service, so none are tested. Test from the scanner; if they load, they are plain `ical`.
6. **Google Calendar** (Butler butlerlibrarynj@gmail.com; Pompton Lakes, four calendars): public `basic.ics` URLs blocked to the fetch service by Google's robots rules. Test from the scanner; if they load, they are plain `ical`.

### New places needed

| Name (proposed `at`) | Town | Official URL | What it is |
|---|---|---|---|
| Kinnelon Public Library | Kinnelon | https://kinnelonlibrary.org/ | Borough library, 132 Kinnelon Rd; Pillar (MAIN) member |
| Butler Public Library | Butler | https://www.butlerlibrary.org/ | Borough library with weekly storytimes and therapy-dog reading |
| Riverdale Public Library | Riverdale | https://www.riverdalelibrary.org/ | Borough library, 93 Newark Pompton Tpke; programs ticketed via Eventbrite |
| Pequannock Township Public Library | Pompton Plains | https://pequannocklibrary.org/ | Township library, 477 Newark Pompton Tpke |
| Pompton Lakes Public Library | Pompton Lakes | https://www.pomptonlakeslibrary.org/ | Free Public Library of the Borough of Pompton Lakes, 333 Wanaque Ave |
| Bloomingdale Free Public Library | Bloomingdale | https://www.bloomingdalelibrary.org/ | Borough library, 101 Hamburg Tpke |
| Montville Township Public Library | Pine Brook | https://montville.librarycalendar.com/ | Township library, 90 Horseneck Rd |
| Boonton Holmes Public Library | Boonton | https://www.boontonholmeslibrary.org/ | Town library, 621 Main St |
| Denville Public Library | Denville | https://www.denvillelibrary.org/ | Township library, 121 Diamond Spring Rd |
| Morris County Library | Whippany | https://www.mclib.info/ | County library, 30 East Hanover Ave; big children's special events |
| Morristown & Morris Township Library | Morristown | https://mmtlibrary.org/ | Joint free public library, 1 Miller Rd |
| Parsippany-Troy Hills Public Library | Parsippany | https://parsippany.librarycalendar.com/ | Main library plus Lake Hiawatha and Mount Tabor branches |
| West Milford Township Library | West Milford | https://www.wmtl.org/ | Township library |
| Wayne Public Library | Wayne | https://www.waynepubliclibrary.org/ | Township library; kids' programs for Wayne residents |
| Ringwood Public Library | Ringwood | https://www.ringwoodlibrary.org/ | Borough library |
| Oakland Public Library (NJ) | Oakland | https://oaklandnjlibrary.org/ | Borough library, 2 Municipal Plaza (BCCLS) |
| Franklin Lakes Public Library | Franklin Lakes | https://franklinlakeslibrary.org/ | Borough library (BCCLS) |
| Ridgewood Public Library | Ridgewood | https://ridgewoodlibrary.org/ | Village library, 125 N. Maple Ave (BCCLS) |
| Mahwah Public Library | Mahwah | https://www.mahwahlibrary.org/ | Township library, 100 Ridge Rd (BCCLS) |
| Randolph Township Free Public Library | Randolph | https://randolphlibrarynj.org/ | Township library, 28 Calais Rd; family concerts and children's theater |
| Rockaway Township Free Public Library | Rockaway | https://www.rtlibrary.org/ | Main library plus Hibernia branch |
| Jefferson Township Public Library | Oak Ridge | https://www.jeffersonlibrary.net/ | Township library |
| Lincoln Park Public Library | Lincoln Park | https://www.lincolnparklibrary.org/ | Borough library, 12 Boonton Tpke |
| Wyckoff Public Library | Wyckoff | https://bccls.libcal.com/calendar/wyckoff | Township library with Rizzo Children's Library (BCCLS) |
| Library of the Chathams | Chatham | https://chathamlibrary.org/ | Joint library for Chatham Borough and Township |
| Madison Public Library | Madison | https://www.madisonnjlibrary.org/ | Borough library, 39 Keep St |
| Montclair Public Library | Montclair | https://montclairlibrary.org/ | Main library plus Bellevue Ave branch (BCCLS) |
| Sparta Public Library | Sparta | https://spartapl.librarycalendar.com/ | Township library |

### Gaps / manual checks

- **Kinnelon Public Library (home library): not readable.** Every Assabet page failed for the fetch service. Nothing from Kinnelon is in the events list. A person opening https://kinnelonlibrary.assabetinteractive.com/calendar/upcoming-events/ in a browser, or the scanner trying it from its own network, is the fix. Ridgewood and Jefferson are on the same platform.
- **Montville, Boonton Holmes, Parsippany, Mahwah, Chatham, Sparta: not readable.** Robots rules or unreachable sites blocked the fetch service. Montville and Boonton are in the closest ring, so their storytimes are missing.
- **Bloomingdale:** Wix site with no calendar text; storytime dates are only on SignUpGenius. Manual.
- **Riverdale:** winter storytime session not posted yet (fall ends Dec 15/16). Recheck early January on the Eventbrite organizer page.
- **Storytimes still missing for the closest ring:** Kinnelon, Montville, Boonton, Bloomingdale (blocked/no dates), Riverdale (winter not posted). Pequannock lists no weekly storytime in its calendar; its baby/preschool play groups (first Friday/Saturday) are included instead.
- **Pillar Libraries (formerly MAIN, the Morris Automated Information Network) is not a shared events platform.** mainlib.org now redirects to pillarlibraries.org, and member libraries each run their own calendar (Assabet, Engaged Patrons, LibCal, LibraryMarket, Google). Several member sites showed a Nov 2026 cybersecurity notice from Pillar; registration systems may be affected.
- **BCCLS (Bergen County) does share one platform:** bccls.libcal.com hosts each member library as its own calendar id (Franklin Lakes 10284, Montclair 10306, Oakland 10316, Wyckoff 10344). The ids appear in `cal%5B%5D=` links on any event page or in each library's own "calendar" link. Ridgewood and Mahwah are BCCLS members but run their own calendars (Assabet, LibraryMarket).
- **Residency limits:** Wayne children's programs are for Wayne residents; Butler LEGO Club and Snowman Wreath are Butler residents only; Franklin Lakes storytime is residents only; Ridgewood's children's page says programs need a Ridgewood Library card unless noted. The `ed` text mentions this where the page said it; consider a field for it.
- **Dates checked against weekdays:** all 2026-27 dates above match their stated weekdays. Some fetches returned stale cached pages (e.g. Kinnelon January 2025, Sparta December 2025, Boonton summer); none of those were used.
- **Butler "Valentine Fairy Wands" (Feb 13):** the page lists the time as "11:00-11:30pm", likely a typo for a.m.; time left out.
- **Oakland "Trains" (Feb 27, 9:30-1:00) and NJ Choral Society concert (Dec 18, 7pm):** pages give no audience/description (concert page also says "online event"), so not added. Check closer to the date.
- **Morris County Library Read Across America scavenger hunt:** page gives "9:00 AM to 5:00 PM" once for Mar 1-6 without saying it applies every day, so times were left out.
- **Morris County Library LEGO Club (from Jan 16, ages 4-12, registration) and Paws for Reading (Dec 17, Jan 21 + 2 more)** were seen in the listing but times were not confirmed on their event pages; not added.
- **Morristown & Morris Township:** kids feed shows LEGO Club (Dec 29 3:30, Jan 19 and Feb 16 4:30), grade 2-5 book clubs, storytimes (Tue/Wed 10:00 ages 2-5; Sat 11:00 ages 2-8 Jan 16 - Mar 6; bilingual Stories & Cuentos Thu 6:00 pm), but no shows yet. The feed will pick them up.
- **Montclair:** the children's list was cut off after Jan 7 by the fetch limit; only Noon Year's Eve was added. The feed will carry the rest.
- **Denville:** winter storytime schedule is a picture; kids events are on Eventbrite and open about a week ahead.
- **Wayne winter storytime** details are in a PDF (Jan 18 - Mar 1, 2027; Itsy Bitsy Tue/Wed 10:00; 2's Tue 11:00 or Thu 10:00; 3-5 Mon 10:30 or Thu 1:15; All Ages Wed 10:45; Free Play Fridays 9:30-11:45). Not added because Wayne is outside the storytime ring and programs are residents only.

## North Jersey: parks, museums, theaters, farms and towns

### Source map

| Organisation | Town | Category | Calendar URL | Platform | Feed (type + URL + tested result) or "manual" | How often it posts / how far ahead | Notes |
|---|---|---|---|---|---|---|---|
| Morris County Park Commission | Morris Twp etc | County parks | https://www.morrisparks.net/things-to-do/calendar/ | WordPress custom (planeteriaweb theme), WebTrac registration | manual: no ical (?ical=1 returns HTML), tribe API 4xx, /wp-json/wp/v2/events works but has no event-date fields (acf empty) | Monthly; on 2026-12-13 only December 2026 posted (paging repeats same month) | Biggest family source in region. Check again late Dec for Jan. |
| First Night Morris County | Morristown | Festival | https://www.firstnightmorris.org/ ; tickets https://www.mayoarts.org/shows/first-night-morris-2027/ | HubSpot | manual | annual | Dec 31 2026 |
| See Passaic County (Passaic County Dept of Cultural & Historic Affairs) | Paterson/Wayne | County tourism + historic sites (Dey Mansion, Lambert Castle) | https://seepassaiccounty.org/events/list/ | WordPress The Events Calendar | tribe https://seepassaiccounty.org - tested 2026-12-13, 4 events (Dec 13 - Jan 30) | sparse | Shea Center shows mixed in |
| NJ DEP State Parks events | statewide | State parks | https://dep.nj.gov/events/category/park-event/month | WP (dep.nj.gov) | tribe API 4xx; page returned stale spring content, no NNJ parks | ? | manual |
| Essex County Turtle Back Zoo | West Orange | Zoo | https://www.turtlebackzoo.com/events/ | WordPress (no tribe; ?ical=1 returns HTML) | manual | seasonal series pages posted a season ahead (winter 2026-27 series fully dated) | Hornblower registration |
| Essex County Parks (Dept of Parks, Rec & Cultural Affairs) | Essex | County parks | https://essexcountyparks.org/cultural/calendar ; /cultural/culture-calendar | custom (Lform) | manual; calendar page rendered empty | ? | JS calendar |
| Zoological Society of NJ | West Orange | Zoo friends group | https://zoologicalsocietyofnj.org/events-calendar/ | WordPress/Elementor | manual | fundraisers mostly | no winter events |
| Newark Museum of Art | Newark | Museum + planetarium | https://newarkmuseumart.org/events/ | WordPress custom (no tribe; ?ical=1 HTML) | manual | ~6 weeks ahead; Junior Museum classes Jan 23 | planetarium $10 |
| Morris Museum | Morristown | Museum/theater | https://morrismuseum.org/events | custom | manual | months ahead | 1 family concert in window |
| Mayo Performing Arts Center | Morristown | Theater | https://www.mayoarts.org/events/ | WordPress custom | manual (no feed links) | full season posted | many family shows |
| Bergen County Parks | Hackensack etc | County parks | https://bergencountynj.gov/events/ | WordPress | manual: tribe 4xx, events page renders empty | ? | |
| Liberty Science Center | Jersey City | Science museum | https://lsc.org/ | Concrete CMS | manual | | no dated family events found |
| NJ Audubon (Lorrimer Sanctuary) | Franklin Lakes | Nature center | https://njaudubon.org/calendar/category/lorrimer-sanctuary/list/ | WordPress The Events Calendar | ical https://njaudubon.org/calendar/category/lorrimer-sanctuary/list/?ical=1 tested 2026-12-13, 30 events (to Feb 21 2027); also tribe https://njaudubon.org (categories=lorrimer-sanctuary) JSON works. NOTE DTSTART carries TZID=UTC but values are local wall-clock times | ~10 weeks ahead | includes off-site walks (DeKorte) + adult workshops |
| NJ Audubon (Scherman Hoffman) | Bernardsville | Nature center | https://njaudubon.org/calendar/category/scherman-hoffman-wildlife-sanctuary/list/ | same | ical on same pattern returned a stale cached HTML page in fetch tool; should work like Lorrimer (retest) | ~4 weeks | |
| NJ Audubon whole calendar | statewide | | https://njaudubon.org/calendar/ | tribe | tribe origin https://njaudubon.org works, but statewide -> use category ical feeds | | |
| Highlands Nature Friends / New Weis Center | Ringwood | Nature center | https://www.highlandsnaturefriends.org/programs---events.html | Weebly | manual | posts a few weeks ahead; nothing dated past Dec 5 2026 on 12-13 | maple sugaring Feb/Mar undated |
| Tenafly Nature Center | Tenafly | Nature center | https://tenaflynaturecenter.org/seasonal-programs/ | WordPress + Qgiv registration | manual (no feed) | full winter posted | ages/costs only at Qgiv registration |
| Duke Farms | Hillsborough | Nature/estate | https://www.dukefarms.org/events/ | WordPress The Events Calendar | tribe https://www.dukefarms.org tested 2026-12-13: JSON events array works, first 27 are all hours rows (Campus Open / Farm Barn Cafe Open / Campus Closed) -> needs skip; ical /events/month/YYYY-MM/?ical=1 also returns VCALENDAR | | campus closed many Sun/Mon in winter |
| Trailside Nature & Science Center (Union County) | Mountainside | Nature center | https://ucnj.org/trailside-nature-and-science-center/events/ | WordPress | manual | February Festivities listed without dates on 12-13 | |
| Morristown NHP | Morristown | NPS | https://home.nps.gov/morr/planyourvisit/calendar.htm | NPS calendar (JS) | manual | | page renders empty in fetch |
| Friends of Great Swamp NWR | Basking Ridge | NWR friends group | https://friendsofgreatswamp.org/site/events-new/ | WordPress (custom events plugin, ?occurrence=) | manual | weekly walks only, through Jan 8 | FWS refuge page just points here |
| Great Swamp Watershed Association | Morristown | Conservation | https://www.greatswamp.org/events/ | WordPress The Events Calendar | ical works (tested /events/month/2026-02/?ical=1 -> VCALENDAR 4 events) but mostly adult/library talks; low family value | | not added |
| Trailside Museums and Zoo (Bear Mountain) | Bear Mountain NY | Zoo/museum | https://trailsidemuseumsandzoo.org/events/ | WordPress + Eventbrite | manual | few events | First Day Hike Jan 1 |
| Sterling Hill Mining Museum | Ogdensburg | Museum | https://sterlinghillminingmuseum.org/special-events | Squarespace | squarespace candidate https://sterlinghillminingmuseum.org/special-events (?format=json blocked to fetch tool by robots.txt; untested) | special events posted short-term; none Dec 13-Mar 13 | winter: weekend tours; Christmas vacation tours last year |
| Hudson River Museum | Yonkers NY | Museum + planetarium | https://www.hrm.org/calendar/ | WordPress (no tribe) | manual | ~7 weeks ahead | very rich family programming |
| Montclair Art Museum | Montclair | Art museum | https://www.montclairartmuseum.org/family-programs | Drupal | manual | Sunday Studio weekly; homeschool day monthly (no dates in fetch) | |
| Macculloch Hall | Morristown | Historic house | https://maccullochhall.org/upcoming-events/ | JS-loaded calendar | manual | | sensory-friendly tour 3rd Sat Feb-May, Sep-Dec |
| Thomas Edison NHP | West Orange | NPS | https://www.nps.gov/edis/ | NPS | manual | | no current events pages found |
| The Growing Stage | Netcong | Children's theater | https://growingstage.com/events/ | WordPress The Events Calendar | ical https://growingstage.com/events/?ical=1 tested 2026-12-13, 30 events (to May 23 2027) | whole season | includes class-registration all-day items -> skip regex |
| Paper Mill Playhouse | Millburn | Theater | https://papermill.org/26-27_season/ | WordPress + Tessitura (my.papermill.org) | manual | full season | Theater for Young Audiences page JS-only |
| bergenPAC | Englewood | Theater | https://www.bergenpac.org/events | custom | manual | to Mar 6+ | only student productions Dec 19 in window; family series not seen |
| Aviation Hall of Fame & Museum of NJ | Teterboro | Museum | https://njahof.org/events/ | WordPress | manual | Open Cockpit 2027 dates TBD | |
| Franklin Mineral Museum | Franklin | Museum | https://franklinmineralmuseum.com/calendar/ | WordPress The Events Calendar | stale (latest event 2020) | | |
| Paterson Great Falls NHP | Paterson | NPS | https://home.nps.gov/pagr/planyourvisit/park-tours-and-special-programs.htm | NPS | manual | daily orientation walks as staffing permits | |
| Mountain Creek Resort | Vernon | Ski resort | https://mountaincreek.com/activities-events/event-calendar/ | WordPress (posts as events) | manual | season posted in Oct/Nov | NYE Kid's Bash; races |
| Morris County 250 (Morris County Tourism Bureau) | Morristown | Visitor bureau calendar | https://morriscounty250.morristourism.org/events | WordPress Modern Events Calendar | ical https://morriscounty250.morristourism.org/?mec-ical-feed=1 tested 2026-12-13: VCALENDAR, 3 events (all copies of Morris Parks / Historical Society items) - aggregator, list only | thin | |
| Morris County Tourism Bureau main calendar | Morristown | Visitor bureau | https://www.morristourism.org/events-and-activities/ | WP (NitroPack) | manual; nothing after Dec 12 loaded | | aggregator: list only |
| NJ Fish & Wildlife / Pequest | Oxford | Hatchery/education center | Eventbrite organizer https://www.eventbrite.com/o/34051889281 | Eventbrite | manual | "Nothing planned right now" on 12-13 | dep page uses tribe shortcode that didn't render |
| Kinnelon Recreation | Kinnelon | Town rec | https://www.kinnelonboro.org/cn/webpage.cfm?tpid=18128 | "cn" ColdFusion municipal CMS (not CivicPlus) + Community Pass | manual, no feeds | | no winter events posted |
| Butler Borough | Butler | Town | https://www.butlerborough.com/cn/EventsCalendar/index.cfm?DID=2606 | same cn CMS | manual; calendar empty in fetch | | |
| West Milford Community Services & Rec | West Milford | Town rec | https://westmilford.org/cn/webpage.cfm?TPID=1783 ; calendar https://westmilford.org/cn/EventsCalendar/?tpid=1440 | cn CMS; PDF flyers | manual (PDFs) | Jan 2027 calendar PDF posted | classes mostly |
| Passaic County Parks & Rec (MyRec) | Passaic Co | County rec | https://passaiccountynj.myrec.com/info/calendar/list.aspx | MyRec | manual; no feed | | only seniors programs in window |
| Alstede Farms | Chester | Farm | https://www.alstedefarms.com/farm-events-calendar/ | WordPress The Events Calendar | tribe https://www.alstedefarms.com tested 2026-12-13: 10 events (all to Dec 20) | seasonal; winter quiet | brunch with Santa etc |
| Flat Rock Brook Nature Center | Englewood | Nature center | https://www.flatrockbrook.org/calendar-2 | Squarespace | squarespace candidate (fetch tool blocked by robots/client error; untested) | | manual check |
| Bergen County Zoo / Friends of Bergen County Zoo | Paramus | Zoo | https://friendsofbergencountyzoo.org/zoo-lights ; https://bergencountynj.gov/bergen-county-department-of-parks/bergen-county-zoo/ | | manual | | Zoo Lights to Jan 17 |
| Bergen County Winter Wonderland | Paramus (Van Saun) | Holiday attraction | http://www.bergencountywinterwonderland.com/ | | manual | from Nov 27 2026; end date not stated | skating, bumper cars |
| Essex County Environmental Center | Roseland | Nature center | https://essexcountyparks.org/facilities/environmental-center | custom (Lform) + Hornblower | manual | posts ~10 weeks ahead | |
| Essex County (essexcountynj.org) | Newark | County gov | https://essexcountynj.org/events/list | WordPress The Events Calendar | tribe works (2 events, job recruitment) - not useful | | |

### Other working feeds (need a new scanner type) and caveats

- **NJ Audubon ical caveat:** both NJ Audubon feeds stamp DTSTART with `TZID=UTC`, but the clock values are local New Jersey wall-clock times (e.g. Tiny Tots 10:00 shows as 20261217T100000 UTC, and the event page says 10:00 am). The scanner should treat these as America/New_York or the times will shift 5 hours. The tribe JSON (`https://njaudubon.org/wp-json/tribe/events/v1/events?categories=lorrimer-sanctuary`) also works and has the same UTC timezone label; its `cost` field is empty (cost is only in the description).
- **NJ Audubon whole-org:** tribe origin `https://njaudubon.org` works but is statewide (Cape May, etc.); use the two category ical feeds above instead.
- **See Passaic County (tribe):** tested, 4 events. It is Passaic County's Cultural & Historic Affairs site and mixes venues (Dey Mansion, Lambert Castle, Shea Center, Passaic County Arts Center). The single `at` in the feed entry will be wrong for non-Dey items; ideally the scanner would map `venue.venue` to place names (needs a small scanner change: per-event venue mapping).
- **Duke Farms (tribe):** works but the first ~27 items are all opening-hours rows; the skip regex removes them. Real programs may be sparse in winter.
- **NY State Parks RSS** `https://staffportal.parks.ny.gov/feeds/events.ashx` (linked from https://parks.ny.gov/feeds): RSS 2.0, ~100+ items statewide; event date is in the title, `pubDate` is sometimes the posting date. Would need an RSS scanner type plus a filter on park name (Bear Mountain, Harriman, Sterling Forest, Rockland Lake, Tallman, Stony Point, Trailside). The page offers per-park RSS via a dropdown but the URL parameter could not be read.
- **Morris County Park Commission** `https://www.morrisparks.net/wp-json/wp/v2/events?per_page=100`: WordPress REST works but carries no event-date fields (acf empty; dates live only in rendered HTML). Not usable without HTML parsing. This is the single most valuable family source in the region, so an HTML scraper of `/things-to-do/calendar/` (custom theme "planeteriaweb"; each card has date, time, park and /events/ link) would be worth building.
- **Great Swamp Watershed Association** ical `https://www.greatswamp.org/events/month/YYYY-MM/?ical=1` works (tested Feb 2026 month: 4 events) but content is mostly adult talks/webinars; not added.
- **Morris County 250 (Tourism Bureau, Modern Events Calendar)** ical `https://morriscounty250.morristourism.org/?mec-ical-feed=1` works (3 events) but only re-posts Morris Parks items; aggregator, not added.
- **Essex County government (tribe)** `https://essexcountynj.org` works (2 events, job fairs); not useful.
- **Squarespace candidates, untested** (the fetch tool is blocked by robots.txt on `?format=json`, the site scanner may not be): Sterling Hill Mining Museum `https://sterlinghillminingmuseum.org/special-events`, Flat Rock Brook Nature Center `https://www.flatrockbrook.org/calendar-2`. Test these from the scanner itself.

### New places needed

| Name (as used in `at`) | Town | Official URL | What it is |
|---|---|---|---|
| Essex County Turtle Back Zoo | West Orange | https://www.turtlebackzoo.com/ | County zoo next to South Mountain Reservation; strong winter programming (Holiday Lights, homeschool days, toddler classes). |
| Essex County Environmental Center | Roseland | https://essexcountyparks.org/facilities/environmental-center | County nature center on the Passaic River with trails, toddler hikes, campfires and break camps. |
| NJ Audubon Lorrimer Sanctuary | Franklin Lakes | https://njaudubon.org/calendar/category/lorrimer-sanctuary/list/ | Small NJ Audubon sanctuary and nature center with weekly toddler and family nature programs. |
| Mayo Performing Arts Center | Morristown | https://www.mayoarts.org/ | Large Morristown theater with many touring family shows and sensory-friendly performances. |
| The Growing Stage (Palace Theatre) | Netcong | https://growingstage.com/ | The Children's Theatre of New Jersey, in the historic Palace Theatre; full season of picture-book musicals. |
| Paper Mill Playhouse | Millburn | https://papermill.org/ | Regional musical theater; Mary Poppins runs through Jan 3, 2027. |
| bergenPAC | Englewood | https://www.bergenpac.org/ | Bergen Performing Arts Center; touring shows and student productions. |
| Alstede Farms | Chester | https://www.alstedefarms.com/ | Pick-your-own farm with seasonal weekend events (holiday weekends through Dec 20). |
| Bergen County Zoo | Paramus (Van Saun County Park) | https://bergencountynj.gov/bergen-county-department-of-parks/bergen-county-zoo/ | Free county zoo with train and carousel; Zoo Lights through Jan 17. |
| Mountain Creek Resort | Vernon | https://mountaincreek.com/ | Ski area with family New Year's Eve party and winter events. |
| First Night Morris County (Downtown Morristown) | Morristown | https://www.firstnightmorris.org/ | Annual alcohol-free New Year's Eve arts festival across ~20 downtown venues (an event-place rather than a single venue). |

Also worth adding as places (no events entered this round): Duke Farms is already listed; Passaic County Arts Center (Paterson); Willowwood Arboretum (Chester Twp, Morris Parks); William G. Mennen Sports Arena (Morris Parks public skating); Lord Stirling Park is listed.

### Gaps / manual checks

- **Morris County Park Commission January-March 2027 programs are not posted yet.** On 2026-12-13 the calendar (all 4 "pages") shows December only; individual pages for Jan-Mar (e.g. the March Maple Sugar Festival at Great Swamp) still show 2026 dates. Re-check around Dec 20-31. This is the biggest single gap: Morris Parks runs homeschool days, tot treks, maple sugaring and break camps at Great Swamp, Pyramid Mountain, Frelinghuysen, Fosterfields and Speedwell. Their WebTrac site also showed an alert that new account creation and some logins were failing.
- **NJ State Parks (Ringwood Manor, Skylands/NJ Botanical Garden, Long Pond, Wawayanda, High Point, Hopatcong, Stokes):** no usable calendar. dep.nj.gov's park-event calendar returned stale spring content and the tribe API refused; nj.gov/dep/parksandforests/firstdayhikes/ rendered empty, so the **2027 NJ First Day Hikes list is not confirmed** (it usually comes out mid-December; re-check). NJ Botanical Garden (njbg.org, The Events Calendar) showed "no results" for upcoming events.
- **Pequest Trout Hatchery:** NJ Fish & Wildlife Eventbrite says "Nothing planned right now"; DEP page's events shortcode did not render.
- **Weis / Highlands Nature Friends (Ringwood):** Weebly site; nothing dated after Dec 5; maple sugaring and break programs listed without dates. Facebook likely has more.
- **Trailside Nature & Science Center (Union Co.):** "February Festivities" listed with no date yet (in past years Presidents' Day weekend with maple sugaring).
- **Flat Rock Brook:** Squarespace calendar could not be read (client error / robots); manual.
- **Tenafly Nature Center:** dates and times confirmed, but ages and fees are only on the Qgiv registration pages, so events are entered without `ag`/`ct`.
- **Turtle Back Zoo:** Zoo Tots, Winter Storytime and Behind-the-Scenes series exist but their pages were not read in full; add after a check.
- **Newark Museum of Art:** events list stops at Jan 23 behind a "Show More" button; MLK/February family days not seen. Junior Museum 5-week courses (from Jan 23, ages 3-13) exist but costs not read.
- **Hudson River Museum:** calendar visible only to Jan 30; Lunar New Year festival (late Feb in past years) not yet posted. Ticket prices for planetarium shows not on the event page.
- **Bergen County Parks:** bergencountynj.gov/events renders empty in fetch; Campgaw ski area, Darlington, Wortendyke Barn, McFaul nature programs not confirmed. Bergen County Winter Wonderland (Van Saun) opened Nov 27 but hours, prices and end date were not on its home page.
- **Essex County Parks cultural calendar** (essexcountyparks.org/cultural/calendar) rendered empty; South Mountain/Branch Brook events not covered except via Turtle Back Zoo and the Environmental Center.
- **Liberty Science Center:** no dated family events found (Concrete CMS; golive.lsc.org not read because the shared fetch budget ran out).
- **Montclair Art Museum:** weekly Sunday Studio and a monthly Homeschool Day exist but no dates/times were on the pages read; Drupal site, manual.
- **Macculloch Hall:** events calendar is JS-loaded; sensory-friendly tour is 3rd Saturday Feb-May & Sep-Dec (9:30-11:30) per the children's programs page, not entered because no dated listing was seen.
- **Morristown NHP, Thomas Edison NHP, Paterson Great Falls NHP:** NPS calendars rendered empty; Edison's birthday (Feb 11) programming not confirmed. Paterson Great Falls offers orientation walks daily "as staffing permits" (not entered).
- **Sterling Hill Mining Museum / Franklin Mineral Museum / Aviation Hall of Fame / Stickley Museum:** nothing family-specific dated in the window (Stickley has Dec 19 pysanky workshops, ages/cost not read; Aviation Hall of Fame Open Cockpit 2027 dates TBD).
- **Shea Center (William Paterson), Wellmont Theater:** not read (budget). Wellmont is a concert venue; family shows are occasional.
- **Abma's Farm, Secor Farms, Demarest Farms:** not checked (budget); likely no winter events.
- **Town recreation (Kinnelon, Butler, Pequannock, Montville, West Milford):** these sites run a ColdFusion "cn" municipal CMS (not CivicPlus), no iCal found; Kinnelon/Butler calendars empty; West Milford posts PDF flyers and a January 2027 calendar PDF. Pequannock and Montville not reached (Montville search only returned Patch).
- **Bear Mountain First Day Hike:** NY State Parks lists it 10:00-2:00 from Bear Mountain Inn (entered); Trailside Museums & Zoo separately lists a Jan 1 "Hike to Perkins Tower via Major Welch Trail" 10:00-1:30 with Eventbrite registration. Probably the same hike; the NY Parks page says Perkins Tower itself will be closed.
- **Data oddities seen on host pages:** Morris Parks "Homeschool Days: The Science of Soil" shows 5:01 pm-3:00 pm; Morris Parks "Family Nature Walk" text mentions Pyramid Mountain but is listed at Great Swamp; MPAC pages show conflicting price ranges in page metadata vs the visible listing (visible listing used); First Night online sales cutoff stated as both 2 pm and 3 pm.
- **Fetch budget:** the shared web-fetch budget (400/hour) ran out near the end, which is why the last few sources above are unread rather than checked.

## Central Alberta: Red Deer area

### Source map

| Organisation | Town | Category | Calendar URL | Platform | Feed (type + URL + tested result) or "manual" | How often it posts / how far ahead | Notes |
|---|---|---|---|---|---|---|---|
| Red Deer Public Library (Downtown, Dawe, Timberlands, plus a Collicutt location) | Red Deer | Library | https://rdpl.bibliocommons.com/v2/events | BiblioCommons Events | No ical/RSS on the events page. Gateway JSON works: `https://gateway.bibliocommons.com/v2/libraries/rdpl/events/search?startDate=2026-12-13&endDate=2027-01-10&limit=200` returned 41 events (tested 2026-12-13); Jan 10 to Mar 13 returned 279. `q=` keyword filter works (q=family 42, q=craft 28); the `audience`/`audiences` param was ignored. | Jan to Mar already posted; adds one-off events a few weeks out | Needs a BiblioCommons scanner type (see section 3). Mixes many adult programs, so filter on audience ids or keywords. Some storytimes now also run at a "Collicutt" location, which is not in the place list. |
| Parkland Regional Library System (all member libraries: Blackfalds, Lacombe, Penhold, Innisfail, Ponoka, Camrose, Rocky Mountain House, Sundre, Eckville, Caroline, Cremona, Spruce View, Nordegg, etc.) | Region-wide | Library | https://prl.ab.ca/events | Sitecore site with its own JSON API | Works, needs a new scanner type: `https://prl.ab.ca/api/prl/eventcalendarapi/get?startDate=MM/DD/YYYY&view=list` (JSON `eventList`; tested 2026-12-13). Optional `&audience={GUID}` (Families 6FB4712C-370E-4363-837B-E02CA74E6BC9 returned 17 family events Dec 1–22) and `&libId={GUID}` (Innisfail EC54180A-3426-48F0-BBAB-8C0ECAA20808 returned Innisfail only). Returns about one week to a month per call. | About one month ahead. Nothing posted for Feb 2027 yet. | Each event has `eventUrl`, `requiresRegistration`, `eventAudienceList`, `eventDateList`. Some displayed times differ by an hour from the machine fields; use `eventDateStart`. Unfiltered calls are over 120 KB. |
| Sylvan Lake Municipal Library | Sylvan Lake | Library | https://www.sylvanlakelibrary.ca/events | Wix | manual (no feed) | About 3–4 weeks ahead | Calendar shows a "Noon Year' Eve" item Dec 31 11:00 that I could not open a detail page for. Homeschool Hub Dec 17 still listed. |
| Penhold & District Public Library | Penhold | Library | https://www.penholdlibrary.ca/events-calendar | Wix | manual | To early January only | Only chess club and STEM Explorers in view. |
| Stettler Public Library | Stettler | Library | https://www.stettlerpubliclibrary.ca/ | Wix | manual | n/a | Not re-checked this round (existing entries came from it). |
| Mary C. Moore Public Library | Lacombe | Library | https://www.lacombelibrary.com/ | Wix-style own site | manual | n/a | Not re-checked this round (PRL API also carries Lacombe). |
| Olds, Didsbury, Carstairs municipal libraries | Olds / Didsbury / Carstairs | Library | (not reached) | — | manual | — | Not part of PRL's feed (Marigold system). Fetch budget ran out before I reached their sites. |
| City of Red Deer — community events calendar | Red Deer | Municipal | https://reddeerevents.ca/ ; family filter: https://reddeerevents.ca/Events/Search?search=Family%2FChildren%20Activities%20%26%20Programs&searchByCategory=True | City IT custom app | manual (no feed found) | Sparse; mostly mirrors other hosts | Only 8 family listings, all of them Sports Hall of Fame duplicates plus the RDSO. |
| City of Red Deer — Red Deer Lights the Nights | Red Deer | Municipal | https://secure.reddeer.ca/whats-happening/event-information/red-deer-lights-the-nights | City site | manual | Seasonal | City Hall Park lights through January. Santa's Bus is not running in 2026. Lists the RDPL holiday storytimes. |
| City of Red Deer recreation (Collicutt, G.H. Dawe, Michener, Don Moore, Bower Ponds) | Red Deer | Recreation | https://www.reddeer.ca/whats-happening/holiday-hours/ ; drop-in: reddeer.ca/dropin | City site | manual | — | No special holiday or Family Day events posted. Holiday hours page only. |
| Tourism Red Deer (Visit Red Deer) | Red Deer region | Tourism listing | https://visitreddeer.com/events/ | WordPress The Events Calendar | tribe REST works: `https://visitreddeer.com/wp-json/tribe/events/v1/events?start_date=2026-12-13&end_date=2027-03-13` (tested 2026-12-13, JSON `events` array; about 5 KB per event). Month view is JS-only. | Months ahead | A lead source only. Many venues, many adult events. Also co-runs Frost Fest at the World Juniors. |
| Red Deer Museum + Art Gallery (MAG) | Red Deer | Museum | https://reddeermuseum.com/product-category/event ; calendar https://reddeermuseum.com/events-calendar/ | WordPress + WooCommerce (events are products) | WooCommerce Store API works: `https://reddeermuseum.com/wp-json/wc/store/v1/products?per_page=100&category=event` (JSON, tested 2026-12-13). No ical. | Jan to Mar posted | The Saturday drop-in is now titled "MAGSaturdays: [project]"; miniMAG for ages 5 and under; "Make Art: Feel Better" Saturday mornings $20–25. No winter-break or Family Day program posted. |
| Waskasoo Park — Kerry Wood Nature Centre, Fort Normandeau | Red Deer | Nature | https://www.waskasoopark.ca/kerry-wood-nature-centre/programs/public-programs ; https://www.waskasoopark.ca/historic-fort-normandeau/programs/public-programs | WordPress with a JS events widget (`displayiCal: no`); registration on ActiveNet https://ca.apm.activecommunities.com/waskasoo/Home | manual | — | Both pages came back as "Loading events" this round. Needs a browser or ActiveNet. |
| Alberta Sports Hall of Fame & Museum | Red Deer | Museum | https://www.albertasportshall.ca/events | Wix; bookings on Acuity | manual | About 6 weeks | Halliday Celebration, NYE Family Party and Jan 29 PD camp added below. |
| Westerner Park | Red Deer | Venue / ag society | https://www.westernerpark.ca/events ; month pages https://www.westernerpark.ca/upcoming-events/page/2/ (Jan), /page/3/ (Feb), /page/4/ (Mar) | WordPress (custom) | manual (no feed; tribe not present) | Full season | Rebels home games, PBR Jan 29–30, RV Show Feb 18–21, Skijoring Feb 26–27, WJC. |
| Hockey Alberta | Red Deer | Sport | https://www.hockeyalberta.ca/news/recent | Custom | manual | News posts 1–2 weeks out | Try Hockey, WJC family day and Frost Fest details came from here. |
| Red Deer Memorial Centre | Red Deer | Theatre | https://reddeermemorialcentre.ca/whats-on/ | WordPress + Showpass | manual (tribe API refused) | Full season | Elf screening Dec 19 added. Cinderella and Annie already listed. CAT plays this season are adult titles. |
| Red Deer Polytechnic Arts Centre | Red Deer | Theatre | (no own calendar found) | — | manual | — | Only the RDSO's Feb 6 concert found for this window. |
| Central Alberta Theatre | Red Deer | Theatre | https://central-alberta-theatre-4b4c.squarespace.com/current-shows | Squarespace | Squarespace JSON blocked by robots.txt (not tested) | Season | This season's Jan–Mar shows (Crossing Delancey, Senior Moments) are adult plays. |
| Red Deer Symphony Orchestra | Red Deer | Music | https://rdso.ca | Own site, Showpass/TicketWeb | manual | Season | No family series this window. Dec 20 "Runway 2 the Holidays" at Sky Wings Aviation Academy not checked for family suitability. |
| Canyon Ski Resort | Red Deer County | Recreation | (own site not reachable) | — | manual | — | Could not find or open the resort's own site. Ski with Santa ran Dec 20 last year. |
| Ellis Bird Farm / Ellis Nature Centre | Lacombe County | Nature | https://ellisnaturecentre.ca/category/events/ | WordPress | tribe API refused | — | Closed until May 22, 2027. |
| Medicine River Wildlife Centre | Spruce View | Wildlife | https://medicineriverwildlifecentre.ca/visit/events | Own site | manual | — | "No scheduled onsite events at this time." |
| Reynolds-Alberta Museum | Wetaskiwin | Museum | https://www.reynoldsmuseum.ca/events ; Family Day https://reynoldsmuseum.ca/events/family-day | Own site | manual | Late | Family Day page still shows Feb 16 (2026). Recheck mid-January for Feb 15, 2027. |
| Royal Tyrrell Museum | Drumheller | Museum | https://www.tyrrellmuseum.com/whats_on ; Family Day https://tyrrellmuseum.com/node/162 | Drupal | manual | Late | No 2027 winter programs posted; Family Day page is last year's. |
| Alberta Prairie Railway | Stettler | Excursion | https://www.absteamtrain.com/events/ | WordPress (events plugin, not The Events Calendar; `?ical=1` returns HTML) | manual | Season | Polar Express dates added below. |
| Rosebud Theatre | Rosebud | Theatre | https://www.rosebudtheatre.com/shows/season-2026 | Own site | manual | Season | Christmas show added. 2027 season titles are posted without dates. |
| Town of Sylvan Lake / Experience Sylvan Lake | Sylvan Lake | Municipal tourism | https://experiencesylvanlake.ca/event/ | WordPress (tribe API blocked by robots.txt) | manual | Months ahead | New Year's Day fireworks and Ice Dragon Boat Festival added. Old visitsylvanlake.ca pages redirect here. |
| City of Lacombe | Lacombe | Municipal | https://lacombe.ca/Calendar.aspx | CivicPlus | CivicPlus iCal works but empty: `https://lacombe.ca/common/modules/iCalendar/iCalendar.aspx?catID=14&feed=calendar` returned BEGIN:VCALENDAR with 0 VEVENTs (tested 2026-12-13) | City posts few events | Not usable yet (no events). RSS also at https://lacombe.ca/rss.aspx#calendar. |
| Town of Innisfail | Innisfail | Municipal | https://innisfail.ca/events-calendar/ ; https://innisfail.ca/community-events/ | WordPress (JS calendar) | manual | Short | Lists the CPKC Holiday Train. |
| Town of Olds | Olds | Municipal | https://events.olds.ca/ (linked from https://www.olds.ca/living-in-olds/community-event-calendar/) | Same hosted calendar product as calendar.camrose.ca | manual (site refused the fetcher) | — | Needs a browser check. |
| City of Camrose / Tourism Camrose | Camrose | Municipal | https://calendar.camrose.ca/default/Month ; https://www.tourismcamrose.com/activities/events-festivals | Hosted calendar / Wix | manual (calendar refused the fetcher) | — | Only the Calforex biathlon cup (Jan 9–10) listed by Tourism Camrose. |
| Town of Ponoka | Ponoka | Municipal | https://www.ponoka.ca/p/ponoka-events-and-activities ; https://www.ponoka.ca/p/Christmas-in-Ponoka | Own CMS | manual | Stale | Both pages show last season's dates (Holly Jolly Skate "Sunday Dec 21", Family Day Feb 16). Lions Centennial Park lights stay up to the end of February. |
| Town of Stettler | Stettler | Municipal | https://www.stettler.net/events-calendar | Loop municipal platform | ICS link `https://www.stettler.net/public/ics/7992` (webcal subscribe offered). The fetch tool saw only binary data, so I could not confirm the contents. Worth testing with curl. | About 4–6 weeks | Best small-town calendar found: museum Light the Night, Skate with Santa and Museum NYE added. |
| Town of Blackfalds | Blackfalds | Municipal | https://www.blackfalds.ca/events | Catalis (JS) | manual | — | No events rendered. Winter activity guide on Issuu. |
| Town of Rocky Mountain House / Parks Canada RMH NHS | Rocky Mountain House | Municipal / historic site | https://parks.canada.ca/lhn-nhs/ab/rockymountain/activ/calendrier-calendar | Parks Canada (JS) | manual | — | Calendar showed "0 upcoming events". Crimson Lake Winterfest (Alberta Parks) page shows only the 2026 event, with no day given. |
| CPKC Holiday Train | Innisfail, Olds, Didsbury | Seasonal | https://gis.cpkcr.com/arcgis/rest/directories/arcgisoutput/HolidayTrain/Canada_Holiday_Train_Route.pdf | PDF | manual | Annual | Blackfalds, Lacombe and Ponoka stops were Dec 12 (past). Dec 14 stops added. |
| Historic Markerville Creamery, Stephansson House, Alberta Central Railway Museum, Discovery Wildlife Park, Sunnybrook Farm Museum | various | Museums | — | — | manual | — | Not reached before the fetch budget ran out. Most are seasonal (May to Sept) and are not expected to have winter events. Sunnybrook's site returned an empty page. |

### Other working feeds (need a new scanner type)

1. **Red Deer Public Library, BiblioCommons gateway JSON.** `https://gateway.bibliocommons.com/v2/libraries/rdpl/events/search?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&limit=200` (add `&page=2` for more). Returns JSON with `entities.events` keyed by id (title, `definition.start`/`end`, `branchLocationId`, `audienceIds`, `registrationInfo`) plus a page count. Tested 2026-12-13: Dec 13 to Jan 10 gave 41 events; Jan 10 to Mar 13 gave 279. `q=` (keyword) filtering works. The audience filter param I tried was ignored, so filter client-side on audience ids. From the records: 600713435b24473a006d1523 = school-age kids, 6007136a25c2fc430bf34497 = preschoolers, 6007132a5b24473a006d1522 and 600713625b24473a006d153a = babies/toddlers, 5fd0ef5182e8c53b005b772d = all ages, 600713495b24473a006d1524 = teens, 6007131225c2fc430bf34494 and 600713180c78da240031df45 = adult groups. Branch ids are DOWNTOWN, DAWE, TIMBERLAND (and a Collicutt location). The event page is `https://rdpl.bibliocommons.com/v2/events/{id}`. What it would take: a `bibliocommons` type taking the library slug, a branch-to-place map and an audience allow-list. The same type would serve Edmonton (epl) and Calgary, which also run BiblioCommons.
2. **Parkland Regional Library System JSON API**, one source for all PRL member libraries in the region. `https://prl.ab.ca/api/prl/eventcalendarapi/get?startDate=MM/DD/YYYY&view=list`, optional `&libId={GUID}` (Innisfail = EC54180A-3426-48F0-BBAB-8C0ECAA20808) and `&audience={GUID}` (Families 6FB4712C-370E-4363-837B-E02CA74E6BC9; Kids 2–6 955133C3-E459-44DD-B427-903EBBC002C6; Kids 6–12 A689B597-2751-4C80-B26E-A2B5A986A380; Preteens 7D112D4B-BF74-44CF-9BB4-C4FE3139B538; Teens BEB58A31-4AD8-49D2-90CB-D343BB4C19E5; All Ages 54EAA149-81D7-47D4-AFA7-639A30D9EDCE). Returns `eventList` with `eventTitle`, `eventDescription` (HTML), `libraryList`, `eventAudienceList`, `requiresRegistration`, `isRepeatingEvent`, `eventDateList` (local and UTC), `eventUrl`, `eventTypeList` ("Free"). Tested 2026-12-13. Each call covers roughly one week to one month from the start date, so the scanner should step through the 90 days week by week. What it would take: a `prl` type with a libraryList-to-place map (Blackfalds Public Library, Mary C. Moore Public Library, Penhold & District Public Library, Innisfail Public Library, Ponoka Jubilee Library, Camrose Public Library, Rocky Mountain House Public Library, Sundre Municipal Library, Eckville Municipal Library, Caroline Municipal Library, Stettler Public Library, Sylvan Lake Municipal Library where listed). Use `eventDateStart`, not the display time, which is sometimes an hour off.
3. **Red Deer MAG, WooCommerce Store API.** `https://reddeermuseum.com/wp-json/wc/store/v1/products?per_page=100&category=event` gives JSON products (name, permalink, prices, short description). Tested 2026-12-13. The event date is not a structured field (it is in the name or description, and on the calendar page), so a scanner would need to parse dates out of each product page. Low priority.
4. **Tourism Red Deer, The Events Calendar REST** (a tribe type, but multi-venue). `https://visitreddeer.com/wp-json/tribe/events/v1/events?start_date=...&end_date=...&per_page=50` works, as does `&search=family`. Usable as a lead generator with a venue-to-place map and a family keyword filter, not as a source of record.
5. **Town of Stettler (Loop municipal platform) ICS.** `https://www.stettler.net/public/ics/7992` (also offered as webcal). The fetch tool received binary data, so I could not confirm that it parses. Worth one curl test from a machine with network access. If it parses, add it as `ical` with `at` mapped per event (museum, rec centre, Agriplex), since it is a town-wide calendar.

### New places needed

| Name | Town | Official URL | What it is |
|---|---|---|---|
| Westerner Park | Red Deer | https://www.westernerpark.ca/ | Exhibition grounds (Marchant Crane Centrium, Prairie Pavilion, racetrack). Home of the Rebels, the World Juniors in Red Deer, Skijoring and Agri-Trade. |
| Gary W. Harris Canada Games Centre | Red Deer | https://www.hockeyalberta.ca/ (Hockey Alberta's home, 120 College Circle on the Red Deer Polytechnic campus) | Twin-rink and fieldhouse complex, home of Hockey Alberta and the Alberta Hockey Hall of Fame. |
| CPKC Holiday Train – Innisfail stop | Innisfail | https://www.cpkcr.com/en/community/HolidayTrain | Holiday Train concert stop at the 50 Street railway crossing. |
| CPKC Holiday Train – Olds stop | Olds | https://www.cpkcr.com/en/community/HolidayTrain | Holiday Train concert stop at the 50 Street railway crossing. |
| CPKC Holiday Train – Didsbury stop | Didsbury | https://www.cpkcr.com/en/community/HolidayTrain | Holiday Train concert stop at 20 Street and 18 Avenue. |
| Stettler Recreation Centre | Stettler | https://www.stettler.net/ | Town arenas (Blue Arena) and pool. Hosts Skate with Santa and the Family Day winter carnival. |
| Stettler Agriplex | Stettler | https://www.stettler.net/events-calendar | Stettler Agricultural Society's event centre, 4516 52 Street. |
| Red Deer Public Library – Collicutt location | Red Deer | https://rdpl.bibliocommons.com/v2/events | RDPL programs held at the Collicutt Centre (Stories & More for Littles). Confirm with RDPL whether it is a branch or a program space before adding. |

### Gaps / manual checks

**Could not read (JS-only, blocked or not found):**
- Kerry Wood Nature Centre and Fort Normandeau public-program pages (JS widget, "Loading events"). Registration is on ActiveNet (`ca.apm.activecommunities.com/waskasoo`). Winter-break programs, owl prowls and Family Day here are the biggest Red Deer gap. Needs a browser check.
- Town of Olds community calendar (events.olds.ca) and City of Camrose calendar (calendar.camrose.ca): both run on the same hosted calendar product and refused the fetcher. Olds' calendar did show a Dec 13 children's Christmas drama and gift giveaway.
- Canyon Ski Resort: I couldn't find or reach the resort's own site. Last year it ran Ski with Santa on Dec 20.
- Town of Blackfalds events (Catalis, JS) and Innisfail events calendar (JS).
- Parks Canada Rocky Mountain House NHS calendar (JS, "0 upcoming events").
- Olds, Didsbury and Carstairs municipal libraries (Marigold system, so not in the PRL feed): the fetch budget ran out before I reached them.
- Historic Markerville Creamery, Stephansson House, Alberta Central Railway Museum, Sunnybrook Farm Museum: not checked this round (Sunnybrook's homepage came back empty). These are mainly summer-season sites.

**Posted only for last year, so recheck in mid-January for Family Day (Feb 15, 2027) and Teachers' Convention week:**
- Reynolds-Alberta Museum Family Day page (shows Feb 16, 2026: free admission, giant games, wind tunnel). https://reynoldsmuseum.ca/events/family-day
- Royal Tyrrell Museum Family Day page (shows 2026 schedule: fossil casting, Express Dig, Science on Stage). https://tyrrellmuseum.com/node/162
- Town of Ponoka events page (shows Family Day Feb 16 free swim and skate, Winter Day in the Park Feb 7, all apparently 2026). The Christmas page shows a "Sunday Dec 21" Holly Jolly Public Skate, which is the 2025 weekday. https://www.ponoka.ca/p/ponoka-events-and-activities
- Town of Stettler Family Day winter carnival (only the 2023 post found).
- Crimson Lake Winterfest (Alberta Parks): page shows a February event but no 2027 date.
- PRL member libraries: nothing posted yet for February.

**Leads seen on listings but not confirmed on a host page:**
- Sylvan Lake Municipal Library "Noon Year' Eve" Dec 31 at 11:00 (calendar cell only).
- Sylvan Lake: The Big Jig Ice Fishing Derby, Feb 13–15, 2027 (on the town's event list; details page not opened). Winter Village lights run nightly 5 to 9 pm with pier light shows at 6, 7 and 8 pm, but the season end date isn't posted.
- Red Deer Rebels Family Day home game, Feb 15, 2027 (Westerner Park list); not checked for family promotions.
- RDSO "Runway 2 the Holidays", Dec 20 at 4 pm, Sky Wings Aviation Academy; not checked for suitability or tickets.
- Tourism Red Deer listings: Winterlust Family Carnival & Movie Night (Bo's Bar and Stage, Dec 13); Parkland Garden Centre ice sculptures; downtown light displays through mid-January.

**Process notes:**
- The WebFetch service hit its shared hourly cap near the end, so a few planned checks (Olds/Didsbury libraries, Markerville, ACRM) were not done.
- Ordinary web search finds aggregator pages (allevents, todocanada, familyfuncanada) far more often than host pages for this region. The host pages above were found by going to each organisation directly, by Hockey Alberta's news feed, and through Tourism Red Deer's tribe API as a lead list.

## Central Alberta: Calgary, Edmonton and mountain parks

### Source map
| Organisation | Town | Category | Calendar URL | Platform | Feed | Posting horizon | Notes |
|---|---|---|---|---|---|---|---|
| TELUS Spark Science Centre | Calgary | Science centre | https://www.sparkscience.ca/events ; camps: https://www.sparkscience.ca/for-kids/camps/pd-day-camps | Prismic (headless) | manual – no feed | Camps posted to May 2027; events page thin | Home-ed admission $15 + GST per student, $13 + GST per adult, booked by phone a day ahead (kb.sparkscience.ca/home-education-bookings). No winter-break camp dates posted. Spark After Dark is 18+ (skip). |
| Wilder Institute/Calgary Zoo | Calgary | Zoo | https://www.calgaryzoo.com/events/ | WordPress (custom events, not The Events Calendar) | manual – /wp-json/tribe/… returns client error | Dec–Jan only (4 events) | ZOOLIGHTS Nov 13 2026 – Jan 3 2027, closed Dec 25. Winter day hours 10–5:30 to Feb 12. |
| Heritage Park Historical Village | Calgary | Living history | https://heritagepark.ca/events/ | WordPress + The Events Calendar | **tribe https://heritagepark.ca – tested 2026-12-13, 31 events in window** (?ical=1 gave client error to our fetcher) | ~3 months | Feed mixes adult programs (murder-mystery nights, Love, Sex & History tours, lectures, teas) – skip regex given. |
| Studio Bell (National Music Centre) | Calgary | Music museum | https://www.studiobell.ca/whats-on | Custom; tickets purchase.nmc.ca | manual – /events fails; no feed | Only adult concerts posted for window | Family Day (free admission, usually third Monday of Feb) page is undated – 2027 not announced. Winter Weekends (December Sunday choirs) page undated. |
| The Confluence Historic Site & Parkland (Fort Calgary) | Calgary | History site | https://www.theconfluence.ca/events | Squarespace | squarespace **untested** – ?format=json blocked by robots.txt to our fetcher; per-event ?format=ical links exist | To Dec 18 only | Site in winter closure after Dec 13. Test the squarespace feed from the scanner itself. |
| Inglewood Bird Sanctuary and Nature Centre | Calgary | Nature centre (City) | https://www.calgary.ca/parks-rec-programs/nature/free-nature-activities.html | calgary.ca (AEM) + City registration | manual | No winter dates posted | Only summer drop-ins listed. |
| Calgary Central Library / Calgary Public Library | Calgary | Library | https://www.calgarylibrary.ca/events-and-programs/events ; programs: /events-and-programs/programs | Silverstripe (own site); BiblioCommons only for catalogue | **No feed.** BiblioCommons gateway (libraries/calgary/events/search) tested 2026-12-13: valid JSON, 0 events – CPL does not use BiblioCommons Events | Program pages show no session dates | Session dates render client-side; needs browser. Illustrator-in-residence exhibit at Central Dec 3 – Jan 31 (year not stated). |
| The Hangar Flight Museum | Calgary | Aviation museum | https://thehangarmuseum.ca/upcoming-events | Drupal | manual | Next homeschool day only | Homeschool Day Jan 29 already listed (confirmed). Closed Dec 21–26 and Jan 1. Family Day 2027 not posted. |
| The Military Museums | Calgary | Museum | https://themilitarymuseums.ca/events | Custom | manual | to Feb 2027 | Family Day Feb 15 2027. Closed Dec 25–26, Jan 1. |
| Lougheed House | Calgary | Historic house | https://www.lougheedhouse.com/events | Squarespace + CiviCRM registration | not tested (no ics link found) | December only | Mostly adult programs (teas, wreaths, candlelight tours). |
| Glenbow Ranch Park Foundation | Cochrane | Provincial park | https://grpf.ca/events/ | WordPress + The Events Calendar | **tribe https://grpf.ca – tested 2026-12-13, 1 event; ical https://grpf.ca/events/month/?ical=1 also returns VCALENDAR (1 VEVENT)** | Sparse in winter | Only event (Park Talk Dec 16) is sold out. Summer camps/bike programs post here. |
| Friends of Fish Creek Provincial Park | Calgary | Provincial park | https://friendsoffishcreek.org/events/ | WordPress + The Events Calendar | **tribe https://friendsoffishcreek.org – tested 2026-12-13, 3 events** | Monthly | All 3 in window are adult-leaning soundwalks; "Get to Know Nature" family events appear in other seasons. Alberta Parks' own Fish Creek school programs are not public events. |
| Royal Alberta Museum | Edmonton | Museum | https://royalalbertamuseum.ca/whats-on (empty); events live on homepage + /node/NNNN pages | Drupal 11 | manual – no feed | ~2 months | Closed Mon & Tue except holiday Mondays. Family Day free admission confirmed (annual). The "family winter drop-in" page is from 2023 (stale). |
| TELUS World of Science – Edmonton | Edmonton | Science centre | https://telusworldofscienceedmonton.ca/events/ (client error) | Custom | manual | — | **Closed; homepage says it reopens January 23** (news coverage says the reopening was pushed to 2027). Home School Days: "Stay tuned for future dates." |
| Fort Edmonton Park | Edmonton | Living history | https://www.fortedmontonpark.ca/events/calendar | Custom | manual – no feed | Season to Apr 2027 | Winter: only the Indigenous Peoples Experience (weekends) and Winter Wagon Rides (Nov 15 – Feb 27; nights not listed; wagon page still shows 2025-26). |
| Muttart Conservatory | Edmonton | Conservatory (City) | https://www.edmonton.ca/attractions_events/muttart_conservatory/event-days | edmonton.ca (Drupal) | manual | Seasonal pyramid only | Wed 5–9 pm is adults only. Closed Dec 25. |
| Edmonton Valley Zoo / Valley Zoo Development Society | Edmonton | Zoo | https://www.edmonton.ca/attractions_events/edmonton_valley_zoo/event-days ; https://www.buildingourzoo.com/events/zoominescence/ | edmonton.ca; buildingourzoo.com WordPress | manual – buildingourzoo tribe endpoint client error | Through Jan 3 | Zoominescence tickets via City "move.learn.play" (not fetchable). |
| John Janzen Nature Centre | Edmonton | Nature centre (City) | https://www.edmonton.ca/attractions_events/john-janzen-nature-centre | edmonton.ca | manual | No dated events | Main page: open 9–4 daily, closed Dec 25 & Jan 1; drop-ins included with admission ($8 child). Several subpages still carry the 2025 flood-closure notice (stale). |
| Alberta Legislature & Visitor Centre | Edmonton | Government / heritage | https://www.assembly.ab.ca/visit/events | Custom | manual | Undated event pages | Family Day page is generic ("third Monday of February"); 2027 lineup not posted. Celebrate the Season (choirs in rotunda) undated. |
| Art Gallery of Alberta | Edmonton | Art gallery | https://www.youraga.ca/whats-on/calendar | Custom; tickets shop.youraga.ca | ics https://www.youraga.ca/public/ics/8567 – **returned binary to our fetcher, untested**; webcal link on calendar page | To Apr 2027 | Tours for Tots weekly; Free Entry Thursday already listed. |
| Stanley A. Milner Library (Edmonton Public Library) | Edmonton | Library | https://epl.bibliocommons.com/events | BiblioCommons Events | BiblioCommons gateway JSON works (branch code EPLMNA) – needs new scanner type | ~3 months | 347 events at Milner in window; mostly weekly storytimes. |
| Alberta Aviation Museum | Edmonton | Aviation museum | https://albertaaviationmuseum.com/events/ ; camps: /programs/camps/ | WordPress + Elementor + The Events Calendar | **tribe https://albertaaviationmuseum.com – tested 2026-12-13, valid JSON, 0 events in window** | Camps to Mar 2027 | Closed Mondays, Dec 25–26 and Jan 1; Dec 24 10–1. PD camps are on a static page, not in the feed. |
| Musée Héritage Museum / Art Gallery of St. Albert / Little White School (Arts and Heritage St. Albert) | St. Albert | Museum + gallery | https://www.artsandheritage.ca/ | Shopify | Shopify collection JSON works: https://www.artsandheritage.ca/collections/home-school-programs/products.json – needs new scanner type | To Mar 2027 | Both venues free admission; closed Dec 25 – Jan 1. Father Lacombe Chapel seasonal (closed). |
| Elk Island National Park | Fort Saskatchewan area | National park | https://parks.canada.ca/pn-np/ab/elkisland/activ/calendrier-calendar | Parks Canada (JS calendar) | manual – renders "0 upcoming events" without JS | — | Winter activity pages undated. |
| Ukrainian Cultural Heritage Village | Lamont County | Living history | — | — | manual | — | Seasonal site; no winter public events found. |
| Strathcona Wilderness Centre | Strathcona County | Nature centre | https://www.strathcona.ca/recreation-events/festivals-and-events/event-calendar/ | Trumba (county) | Trumba – webName not exposed in fetched HTML; would be ical at https://www.trumba.com/calendars/WEBNAME.ics once found | — | No dated winter events found on SWC page. |
| Canmore Nordic Centre Provincial Park | Canmore | Provincial park | https://albertaparks.ca/parks/kananaskis/canmore-nordic-centre-pp/events/events/ | Alberta Parks | manual | Updated Nov 3 2026 | Only races in window (AB Cup Dec 19–20, Ski for Light Jan 25–29, CalforEx Cup Feb 20–21); Spirit North festival is private. |
| Cave and Basin National Historic Site | Banff | National historic site | https://parks.canada.ca/lhn-nhs/ab/caveandbasin/activ | Parks Canada | manual | — | Calendar is JS-only. |
| Whyte Museum of the Canadian Rockies | Banff | Museum | https://www.whyte.org/events ; https://book.whyte.org/Events.aspx?display=events | Wix + separate booking site | manual – booking site client error | — | |
| Banff & Lake Louise Tourism – SnowDays | Banff / Lake Louise | Festival | https://www.banfflakelouise.com/events/snowdays | Custom | manual | Full 2027 schedule posted | SnowDays Jan 21 – Feb 7 2027. Banff & Lake Louise Tourism produces the festival, so its pages are the host pages. |
| Chinook Blast | Calgary | Festival | https://www.chinookblast.ca/ ; https://www.visitcalgary.com/chinook-blast | Custom | manual | 2027 schedule partly posted (some placeholder listings) | Jan 29 – Feb 15 2027 at Eau Claire Plaza; free. |
| Deep Freeze: A Byzantine Winter Festival (Arts on the Ave) | Edmonton | Festival | https://www.deepfreezefest.ca/ | Custom | manual | Dates posted | Jan 16–17 2027; hours not yet posted. |
| Silver Skate Festival | Edmonton | Festival | https://silverskatefestival.org/ | — | manual | Host site shows 2020 content; www. gives client error | 2027 dates not confirmable on host site. |
| Ice on Whyte → Activate Arts Alberta | Edmonton | Festival | https://activateartsab.ca/ | WordPress | RSS https://activateartsab.ca/feed/ (not tested, news only) | — | Ice on Whyte no longer runs under that name; its successor Chiseled is biannual and returns **January 2028** – no 2027 ice festival. |
| City of Edmonton festivals & attractions calendar | Edmonton | Civic calendar | https://www.edmonton.ca/attractions_events/schedule-festivals-events | Trumba embed | manual – robots.txt unreadable to fetcher; Trumba webName unknown | — | Family Day page on edmonton.ca still shows 2026. |
| Citadel Theatre | Edmonton | Theatre | https://citadeltheatre.com/ ; tickets secure.citadeltheatre.com | Custom (Tessitura-style) | manual | Full season | Annie (Jan 30 – Mar 7) matches existing entry; relaxed performance Sat Mar 6 1:30 pm, ASL Tue Mar 2 7:30 pm. |
| StoryBook Theatre | Calgary | Family theatre | https://www.storybooktheatre.org/ | Squarespace-style | not tested | Full season | |
| Winspear Centre (ESO) | Edmonton | Concert hall | https://www.winspearcentre.com/events | JS listings | manual | — | Listings failed to load; existing ESO kids entries not re-verified. |

### Other working feeds (need a new scanner type)
- **Edmonton Public Library – BiblioCommons gateway JSON.** `https://gateway.bibliocommons.com/v2/libraries/epl/events/search?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&locations=EPLMNA&limit=100` (Stanley A. Milner = EPLMNA). Returns JSON with `events.results` plus an `entities.events` map; tested 2026-12-13 (347 Milner events in window). A `bibliocommons` scanner type would take library slug + branch code and page through results; filter out storytimes and adult/ESL programs by title or audience id. The same type already serves Red Deer (rdpl). Calgary (slug `calgary`) returns 0 – CPL does not use it.
- **Arts and Heritage St. Albert – Shopify collection JSON.** `https://www.artsandheritage.ca/collections/home-school-programs/products.json` (also other collections, e.g. art-history-classes). Dates live inside product titles/body_html, not structured fields, so a scanner would need date parsing from text. Tested 2026-12-13, 6 products with Jan–Mar 2027 sessions.
- **Art Gallery of Alberta ics** `https://www.youraga.ca/public/ics/8567` – served as a binary download to our fetcher; likely a normal .ics. Add as `ical` once the scanner confirms BEGIN:VCALENDAR.
- **The Confluence (Squarespace)** `https://www.theconfluence.ca/events` – squarespace type; robots.txt blocked our fetcher, so untested. Site is in winter closure, so expect few events until spring.
- **Strathcona County / City of Edmonton – Trumba.** Both embed Trumba calendars. Trumba exposes `https://www.trumba.com/calendars/WEBNAME.ics` (ical) and RSS once the webName is read from the embed script in a browser.

### New places needed
- **Little White School** – St. Albert (2 Madonna Drive). https://www.artsandheritage.ca/ – A restored 1940s two-room schoolhouse run by Arts and Heritage St. Albert; hosts holiday drop-ins and school programs.
- **Deep Freeze Festival site (118 Avenue, Alberta Avenue District)** – Edmonton, 118 Ave between 90 and 95 St. https://www.deepfreezefest.ca/ – Street site of Deep Freeze: A Byzantine Winter Festival (Arts on the Ave), mid-January. Could instead be named "Deep Freeze: A Byzantine Winter Festival" as a seasonal place.
- **Eau Claire Plaza** – Calgary (downtown, by Prince's Island Park). https://www.chinookblast.ca/ – New home of Chinook Blast from 2026, with lagoon skating; markets at the Calgary Chinese Cultural Centre next door.
- **Banff Central Park** – Banff. https://www.banfflakelouise.com/events/snowdays/play-zone – Town park that hosts the free SnowDays Play Zone.
- **Bear Street, Banff** – Banff downtown. https://www.banfflakelouise.com/events/snowdays – Pedestrian street that hosts SnowDays snow sculptures, Weekend of Wonder and the Art of Ice carving competition.
- **Fairmont Chateau Lake Louise grounds** – Lake Louise. https://www.banfflakelouise.com/events/snowdays/ice-magic – Site of Ice Magic (ice sculpture display); access is limited to guests of participating Lake Louise hotels and local residents.

### Gaps / manual checks
**Closures and corrections that affect existing listings or trip planning**
- **TELUS World of Science – Edmonton is closed until January 23** (host homepage; news reports say the reopening slipped to 2027). Any place card or suggestion for Dec 13 – Jan 22 should say closed.
- **John Janzen Nature Centre**: main page says open daily 9–4, but its drop-in, programs and other subpages still show the 2025 flood-closure notice. Treat as open, but confirm before promoting events.
- **Ice on Whyte** no longer runs; successor Chiseled returns January 2028. Do not list an Ice on Whyte event for 2027.
- **The Confluence (Fort Calgary)** is in winter closure from Dec 14.
- **Royal Alberta Museum** is closed Mondays and Tuesdays except holiday Mondays (Family Day free admission confirmed; existing entry OK, but the 10:00–16:00 times are not shown on the hours page).
- Hangar Flight Museum closed Dec 21–26 and Jan 1; Military Museums closed Dec 25–26 and Jan 1; Alberta Aviation Museum closed Mondays, Dec 25–26, Jan 1.

**Existing events checked**
- Homeschool Day (Hangar, Jan 29): confirmed.
- Homeschool History (Musée Héritage, Jan 20): confirmed; the same series also runs **Feb 17 (Exploring Archaeology)** – added above – and Mar 17 (Butter + Biscuits, just outside the window). Consider merging into the existing entry.
- Homeschool Days (Alberta Aviation Museum, Mar 25): outside window, not rechecked.
- Annie (Citadel, Jan 30 – Mar 7): run confirmed.
- StoryBook Theatre: Frozen run (Nov 20 – Jan 16) confirmed. **Oliver! runs Feb 26 – Mar 21** (existing entry stops at Mar 20) and **The Little Mermaid runs May 21 – Jun 20** (existing entry stops at May 30) – worth re-checking performance dates.
- Military Museums Family Day: the listing carries an "18+ Only" tag that contradicts its own "all ages" description. Likely a template error; confirm with the museum (403-410-2340) before featuring for families. Ticket price not shown.
- Winspear Centre (ESO kids series, Musical Mornings) and Calgary Phil Sundays for Kids: listings did not load; not re-verified.

**Could not confirm (worth a manual look)**
- Studio Bell Family Day 2027 (annual free-admission day; 2027 date and lineup not posted) and Winter Weekends (December Sunday choirs; year not stated).
- Silver Skate Festival 2027 (Edmonton, usually around Family Day): host site shows only 2020 content; no 2027 dates confirmable.
- Fort Edmonton Park Winter Wagon Rides (Nov 15 – Feb 27; 6 and 7 pm; adults $27, youth 3–10 $12): which nights run is not listed, and the wagon page still shows 2025-26 dates.
- Alberta Legislature Family Day: page is undated and the performer lineup may be last year's; entry kept with no times. Celebrate the Season (holiday choirs) undated.
- TELUS Spark: no winter-break camps or Family Day event posted; homeschool admission by phone only.
- Calgary Zoo: no Family Day or homeschool programs posted; ZOOLIGHTS prices are dynamic.
- Calgary Public Library: program sessions load client-side (e.g., "Buggy, it's cold outside!" ages 6–12 has no dates in the HTML). Needs a browser pass; no feed.
- Edmonton Public Library: only winter-break specials at Milner were pulled; Family Day (Feb 15) and other branches not checked. The gateway JSON is the efficient route.
- Elk Island National Park and Cave and Basin: Parks Canada calendars are JavaScript-only; no winter programs could be read.
- Inglewood Bird Sanctuary: no winter public programs posted on calgary.ca.
- Whyte Museum: booking site would not load.
- Strathcona Wilderness Centre and City of Edmonton civic calendar: Trumba embeds; webName needed to test ics.
- Ukrainian Cultural Heritage Village: seasonal; nothing in window.
- Canmore Nordic Centre: only races; Banff SnowDays covers the mountain-parks family events.
- Muttart / Valley Zoo Family Day 2027: edmonton.ca Family Day page still shows 2026.
- Confluence "Elf (2003) | Season's Screenings" Dec 13 2 pm at Burnswest Theatre: price and venue relationship unclear; not added.
