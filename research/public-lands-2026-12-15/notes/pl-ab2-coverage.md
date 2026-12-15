# pl-ab2 coverage (Central Alberta follow-up sweep, Dec 15)

Checked against existing-reddeer.txt, pl-ab-north-places.json and pl-ab-south-places.json by name and pin.
Constraints: WebSearch budget was already used up for the turn (0 searches possible); only fetches of known/linked pages.
Fresh fetches of albertaparks.ca failed ("robots unreachable"); only previously cached Alberta Parks pages could be read.
The shared web-fetch budget ran out repeatedly (proxy 403, then an hourly rate limit at 05:43 UTC).

## Brazeau County / Drayton Valley
- Sources: epbrparkscouncil.org activities page (?p=738), Getting Here, Explore, Hilltop-Hillside trail map PDF; albertaparks.ca Eagle Point PP (cached).
- Added: Eagle Point Provincial Park: Hilltop, Hillside and Riverwalk Trails (pin = Willey West Campground from council's Google Maps link).
- Skipped: Blue Rapids PRA (council describes it as OHV trails and informal fishing access; no walking destination).
- Not reached: Brazeau Reservoir day-use (Alberta Parks pages not fetchable).

## Parkland County
- Wagner Natural Area: re-checked society site (home, Marl Pond Trail page, 2023 trail guide PDF) and Alberta Parks page. Still no parking statement -> maybe.

## Red Deer County
- Sources: rdcounty.ca home, Facilities directory, Conservation page, site map, Community Facilities page; /718/Campgrounds-and-Day-Use-Areas blocked (robots disallowed).
- Found only A-Soo-Wuh-Um Day Use Area (picnic shelters, no trail described) -> maybe.

## City of Red Deer
- Sources: reddeer.ca home and site map (first 100k characters). Natural-area list matches what's already live (Gaetz Lakes, Heritage Ranch, Maskepetoon, McKenzie Trails, River Bend, Three Mile Bend, Bower Ponds, Great Chief). No pages for Hazlett Lake, Riverlands or Bower Woods. Nothing added.

## Ducks Unlimited Canada (Alberta)
- Sources: ducks.ca/places/alberta and "Explore Wetlands in Alberta" list (9 sites).
- In region: Caine (Stettler) -> maybe (no parking stated, no DUC page); John E. Poole wetland = Lois Hole PP (already live); Clifford E. Lee (pl-ab-north has it); Bow Habitat Station (live); Frank Lake -> maybe (still). Others outside region (Brooks, Grande Prairie, Cypress County, Mossleigh).

## St. Albert
- Sources: stalbert.ca home, /rec/, /rec/parks/, /rec/parks/trails/.
- Red Willow Park / trail system: urban trail network with no trailhead or parking info -> maybe.

## Canmore
- Sources: canmore.ca home, outdoor recreation page. Quarry Lake and Policeman's Creek not mentioned on those pages; parks sub-page not reached (rate limit).
- Added after 06:00 UTC: Quarry Lake Park (swim + 1.25 km loop) and Policeman's Creek Boardwalk Loop (1.24 km), both from Town of Canmore pages (Parks/Playgrounds, Walking Trails, Find Parking). No pins on Town pages.

## Sundre / Mountain View County
- Sources: sundre.com home and Trails and Maps page. Only Snake Hill (already live) is described; 50+ km of pathways but no other named natural area or trailhead. Nothing added. Sundre natural areas (Alberta Parks) not fetchable.

## Drumheller / Kneehill County
- Sources: drumheller.ca home and Trails page; kneehillcounty.com home, Parks & Campgrounds, Horseshoe Canyon page.
- Michichi Creek boardwalk: not on Town page -> not added. Orkney Viewpoint: county says closed (seasonal) -> maybe. Horsethief Canyon: not on county pages.
- Flag for main session: Kneehill County says Horseshoe Canyon (already live) is "CLOSED for the season" with reopening expected next year.

## Sylvan Lake / Lacombe / Ponoka / Stettler / Wetaskiwin / Brazeau county sites
- sylvanlake.ca Parks, Playgrounds and Trails page: town parks only (all playgrounds/lakefront already listed or waiting); no natural areas. Nothing added.
- ponokacounty.com, stettlercounty.ca, county.wetaskiwin.ab.ca, brazeau.ab.ca home/live-and-play pages: no parks/natural-area listings found. Nothing added.

## Calgary / Kananaskis (Alberta Parks)
- Fish Creek PP (cached page): day-use areas listed only with construction and bear advisories -> maybe.
- Not reached (albertaparks.ca robots unreachable for uncached pages): Ma-Me-O Beach PP, Westward Ho PRA, Barrier Lake, Kananaskis Village trails, Brazeau Reservoir, Sundre natural areas. West Bragg Creek PRA: cached day-use page re-read, still no trail lengths -> stays in pl-ab-south maybe.

## Budget
- 0 WebSearch calls (turn search budget already used up); about 44 WebFetch calls. Fetch budget hit 403 several times and an hourly limit at 05:43 UTC; resumed at 06:00 UTC.
