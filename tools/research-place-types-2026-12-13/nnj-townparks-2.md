# North Jersey town and county parks, pass 2 (2026-12-13)

Source rule: each town's own parks and recreation pages, plus the Morris County Park Commission and Passaic County parks sites. Records are in nnj-townparks-2.json (59 places). Places already on existing-nnj.txt were skipped.

Pavilions tagged with `_party: "pavilion"` (the town's page says they can be reserved): Veterans Memorial Park and Gardner Field (Denville), Montville Community Park and Camp Dawson (Montville; Camp Dawson's is a gazebo for 50), Bubbling Springs Park and Lake (West Milford).

| Town | Added | Already listed / skipped | Not reached or left open |
|---|---|---|---|
| Rockaway Borough | Park Lake (Lombardo Park), Memorial Park (Heady Field), Donatoni Park, Centennial Park, Smith Field, Jackson Ave River Park | Friendship Field (soccer and picnic tables only) | Facility use form (PDF) not read, so no pavilion tags. Park Lake beach is members-only in summer |
| Rockaway Township | Mount Hope Pond Beach (residents only, verify), Egberts Lake Park (verify), Brown Property (verify) | Park Lake counted under Rockaway Borough (shared park). Mount Hope Historical County Park and Wildcat Ridge already listed. Craigmeur Recreation Complex is by permit only | Facilities directory pages 2 and on (Lake Ames, Telemark Park, Peterson Field, Splitrock Reservoir detail pages) |
| Denville | Cook's Pond (James F. Dyer Park), Veterans Memorial Park, Gardner Field, Muriel Hepner Park, Holstein Lake Preserve, Den Brook Park, Kwiatkowski Park | Tourne County Park already listed. Small neighborhood playgrounds not added: Fox Hill, South Shore (53 Delaware Trail), Michael St, Riverside Dr (72 Riverside Dr) | Fee schedule for pavilions; Cook's Pond swim membership page |
| Boonton | Grace Lord Park, Kanouse Pocket Park, Mayor's Park | Canal Side Park (courts only), Pepe Field (ballfield) | Facilities directory page 2 |
| Boonton Township | none | Township recreation page lists no parks of its own | Grace Lord Park (sometimes placed in Boonton Township on other sites) is under Boonton |
| Montville | Montville Community Park, Camp Dawson, Masar Park, Reilly Field | Pyramid Mountain already listed. Ballfields-only sites skipped | Open Space trails page not read |
| Lincoln Park | Lincoln Park Beach Club (verify), Centennial Park and Playground (verify) | | Eight small park pages (Aqueduct, Davit St, Elm St, John St, Lanes Field, Lynne Park, Municipal Field, Willow St) not opened; facility use policy (pavilions) not read |
| Riverdale | none | Walked last pass: borough recreation page lists programs, no parks | |
| Bloomingdale | none new | Walked last pass (Bogue Pond Park Playground already listed) | |
| Butler | none new | Walked last pass (Stonybrook Swim Club already listed) | |
| Pompton Lakes | Rotary Park (verify) | | Borough parks page names only Rotary Park; site map and borough GIS map not read |
| Wanaque | Back Beach Park, Rainbow Valley Lake Playground, Addice Park, Tremont (Jaycee) Park, Memorial Field, Theoharous Park | Ballfields-only (Hagstrom, Laurie), school playgrounds | Pavilion rental at Back Beach Park not stated |
| Ringwood | Stonetown Recreation Complex, Pioneer Park, Jenkins Park, Upper Ringwood Playground, Major and Senior Fields Playground, DeSimone Field Skate Park (verify) | Ringwood State Park, Skylands, Ringwood Manor already listed. Dog park, Martini Field, Hewitt School fields | |
| West Milford | Bubbling Springs Park and Lake | Belcher's Creek kayak rental already listed | Westbrook Park and Wallisch Homestead have permit forms but no park pages; membership flyer for Bubbling Springs prices not read |
| Wayne | Captain Kilroy Park (Toms Lake, verify), James W. Roe Memorial Family Aquatic Center (residents only, verify), Dave Waks Memorial Park, Friends and Family Park, High Mountain Reserve Park, Sunnybank-Terhune Park, Lieutenant Carey Arthur Memorial Park, Joe D Memorial Park, Everett J. Faber Memorial Park | Laurelwood Arboretum, Dey Mansion already listed. North Cove Park closed to the public. Neighborhood playgrounds not added: Boulevard, Glenn McCoog, Kaywin, Valt (Hamilton), Minnisink, Roe Park, Rumana, Deppa (Riverview), Shai Shacknai | Pool and lake membership page; park application pages (pavilion rentals) |
| Jefferson | Liffy Island Preserve (James Leach Walking Trail, verify), Creative Playground at the Municipal Complex (verify) | Mahlon Dickerson already listed. Camp Jefferson is the township day camp (only its lodge is rentable), not added | Source is the spring 2024 recreation directory; many parks there list no features (Children's Park, Longwood Lake Park, Water's Edge Tot Lot, Berkshire Valley Park) |
| Mountain Lakes | Birchwood Lake and Island Beach (residents only, verify), Halsey Frederick Park, Maple Way Woodlands | Tourne County Park already listed (the borough page also covers Wilcox Park and Tower Hill sled run inside it) | Recreation facilities and facility use pages not read |
| Parsippany | Lake Hiawatha Park, Smith Field Park (verify), Park Road Complex (verify), Lake Parsippany Park (verify), Central Park of Morris County (county park) | Craftsman Farms (Stickley Museum) already listed. About 25 other township parks are named with no features | Township recreation page failed to load; no pavilion or pool info read |
| Morris County Park Commission | Central Park of Morris County (filed under Parsippany) | Most county parks already listed. Craigmeur is by permit only | Directory has 31 pages; only page 1 read. Cooper Gristmill page returned no content. Not checked: Old Troy Park, Pinch Brook, Patriots' Path, Mennen Arena public skating, Seaton Hackney Stables, Bamboo Brook, James Andrews Memorial County Park, Jonathan's Woods |
| Passaic County parks | Goffle Brook Park (Hawthorne) | Garret Mountain already listed | Rifle Camp Park page failed to load twice (it is a strong candidate: playground, trails). Not opened: Camp Hope (West Milford), Highlands Preserve (Hewitt), Weasel Brook Park (Clifton), Dundee Island Park (Passaic) |

Notes for the owner
- Several town pages give only a street name, not a number; `_addr` then uses the street and town, and `_note` says so. Geocoding may need a hand check.
- Resident-only swim spots (Mount Hope Pond, James Roe pool, Mountain Lakes beaches) are included because they matter to local families; each says "residents only" first in tip or ct. Drop them if the site should list only places open to everyone.
- Rockaway Borough and Rockaway Township share Park Lake; it is one record under Rockaway Borough with both towns' details.

Budget used for Part 1: 22 searches, 47 fetches.
