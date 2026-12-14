# Map pins to check by hand

From the OpenStreetMap pin audit (tools/pin-tiles.js, tools/pin-audit.js, tools/apply-pins.js). These pins were left as they were: no clear match in the same town, only a loose match, a move of more than 2 km, or a nearby car park that may not serve the place. For each, find the entrance or parking from the place's own site or trail map, add a row to research/pins/manual.json with its source, then rerun pin-audit.js and apply-pins.js.

## Maine: 146 to check

| Place | Town | Pin now | Suggested | Off by | Why not moved | Found as |
|---|---|---|---|---|---|---|
| Shaw Public Library (Mercer) | Mercer | 44.67536, -69.92862 | 44.50201, -69.98758 | 19.8 km | would move 19.8 km | feature 'Dr. Shaw Memorial Library' (centre) (openstreetmap.org/way/547852173) |
| Katahdin Woods and Waters National Monument | Patten | 45.9704, -68.6193 | 45.97653, -68.69149 | 5.6 km | would move 5.6 km | feature 'Katahdin Woods and Waters National Monument' (centre) (openstreetmap.org/relation/6535934) |
| Narrow Gauge Pathway | Carrabassett Valley | 45.07918, -70.21228 | 45.09011, -70.27944 | 5.4 km | only a loose match (search) | search 'Narrow Gauge Pathway, Carrabassett Valley, Franklin County, Maine, United States' (openstreetmap.org/way/1228714019) |
| Intervale Gateway Trail | Bethel | 44.4124, -70.73155 | 44.41409, -70.7867 | 4.4 km | would move 4.4 km | parking for 'Intervale Gateway' (openstreetmap.org/way/209798855) |
| Merritt Island (Bowdoin) | West Bath | 43.889, -69.879 | 43.85751, -69.87196 | 3.5 km | only a loose match (search) | search 'Merritt Island, West Bath, Sagadahoc County, Maine, United States' (openstreetmap.org/relation/18646978) |
| Green Street Playground | Waterville | 44.54585, -69.6337 | 44.56168, -69.63275 | 1.8 km | only a loose match (osm) | feature 'Kelsey Street Playground' (centre) (openstreetmap.org/way/1362434621) |
| THRIVE Homeschool Program (Study With ME KV) | Manchester | 44.3205, -69.853 | 44.32335, -69.87244 | 1.6 km | only a loose match (address) | address '964 Western Avenue, Manchester' (openstreetmap.org/way/990830721) |
| Buck's Ledge Community Forest | Woodstock | 44.39358, -70.66206 | 44.40344, -70.65703 | 1.2 km | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Buck's Ledge Community Forest' (centre) (openstreetmap.org/way/1315238653) |
| North Street Playground | Waterville | 44.56439, -69.64652 | 44.56168, -69.63275 | 1.1 km | only a loose match (osm) | feature 'Kelsey Street Playground' (centre) (openstreetmap.org/way/1362434621) |
| Mount Kineo State Park | Rockwood | 45.6997, -69.7339 | 45.70268, -69.7418 | 698 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Mount Kineo State Park' (centre) (openstreetmap.org/way/1374460241) |
| Big Moose Mountain | Greenville | 45.50403, -69.70727 | 45.49813, -69.70565 | 668 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Big Moose Mountain Ski Area' (centre) (openstreetmap.org/way/379478843) |
| Bates-Morse Mountain | Phippsburg | 43.7406, -69.8286 | 43.73865, -69.82173 | 593 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Bates-Morse Mountain Conservation Area' (centre) (openstreetmap.org/relation/12172050) |
| Trout Brook Preserve | Alna | 44.1051333, -69.616871 | 44.10388, -69.62386 | 575 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Trout Brook Preserve' (centre) (openstreetmap.org/relation/18615969) |
| Fort Popham & Fort Baldwin | Phippsburg | 43.756, -69.783 | 43.75298, -69.78868 | 567 m | only a loose match (search) | search 'Fort Baldwin Road, Fort Baldwin, Phippsburg, Sagadahoc County, Maine, 04562, Uni' (openstreetmap.org/way/11475307) |
| Skylite Drive-In | Madawaska | 47.3434, -68.33412 | 47.33998, -68.33963 | 563 m | nearest car park is 545 m from the place: may not serve it | parking for 'Skylite Drive-In' (openstreetmap.org/way/251936415) |
| Spruce Mountain Ski Slope | Jay | 44.47832, -70.20223 | 44.47905, -70.19525 | 560 m | nearest car park is 629 m from the place: may not serve it | parking for 'Spruce Mountain Ski Slope' (openstreetmap.org/way/1512300848) |
| Purinton Homestead Conservation Area | Bowdoin | 44.0495, -70.021 | 44.04773, -70.01514 | 508 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Purinton Homestead Conservation Area' (centre) (openstreetmap.org/way/609947798) |
| Bonney Park | Auburn | 44.09224, -70.22494 | 44.0934, -70.21981 | 429 m | nearest car park is 429 m from the place: may not serve it | parking for 'Bonney Park' (openstreetmap.org/way/1383386511) |
| Chapin Park | Bangor | 44.80764, -68.76249 | 44.80418, -68.76046 | 417 m | nearest car park is 417 m from the place: may not serve it | parking for 'Chapin Park' (openstreetmap.org/way/941195409) |
| Head of Tide Preserve | Belfast | 44.4463, -69.0482 | 44.44733, -69.04342 | 396 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Head of Tide Preserve' (centre) (openstreetmap.org/relation/18611834) |
| Chestnut Street Park | Auburn | 44.10316, -70.2316 | 44.10113, -70.2276 | 391 m | nearest car park is 391 m from the place: may not serve it | parking for 'Chestnut Street Park' (openstreetmap.org/way/1541089405) |
| Town Hall Park & Playground | Windham | 43.79098, -70.41056 | 43.79366, -70.40762 | 380 m | nearest car park is 380 m from the place: may not serve it | trailhead 'Black Brook' for 'Town Hall Park & Playground' (openstreetmap.org/node/8042695098) |
| Streaked Mountain Trail | Buckfield | 44.2477, -70.42683 | 44.25005, -70.42336 | 380 m | no car park or trailhead mapped: the centre of the area is not the way in | feature 'Streaked Mountain' (centre) (openstreetmap.org/node/358224802) |
| Williamsburg Forest | Brownville | 45.37236, -69.08638 | 45.37275, -69.08261 | 298 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Williamsburg Forest' (centre) (openstreetmap.org/way/1376976264) |
| Little City Park | Bangor | 44.81531, -68.77592 | 44.81514, -68.77239 | 279 m | nearest car park is 278 m from the place: may not serve it | parking for 'Little City Park' (openstreetmap.org/way/105958827) |
| Blue Hill Fairgrounds | Blue Hill | 44.4304, -68.5752 | 44.42923, -68.57288 | 225 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Blue Hill Fairgrounds' (centre) (openstreetmap.org/way/373712838) |
| Union Fairgrounds | Union | 44.2143, -69.2844 | 44.21381, -69.28703 | 217 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Union Fairgrounds' (centre) (openstreetmap.org/way/372657743) |
| Wiscasset Old Jail | Wiscasset | 44.0114, -69.6617 |  |  | not found in OpenStreetMap |  |
| Deering Oaks Park Playground | Portland | 43.661, -70.268 |  |  | not found in OpenStreetMap |  |
| Brunswick Mall Ice Rink | Brunswick | 43.911, -69.966 |  |  | not found in OpenStreetMap |  |
| Harpswell Heritage Land Trust work days | Harpswell | 43.8453, -69.9536 |  |  | not found in OpenStreetMap |  |
| Swan Island Wildlife Management Area | Richmond | 44.0862, -69.8048 |  |  | not found in OpenStreetMap |  |
| SailMaine | Portland | 43.6591, -70.2568 |  |  | not found in OpenStreetMap |  |
| Abbot Fletcher Sailing School | Harpswell | 43.766, -69.97 |  |  | not found in OpenStreetMap |  |
| Sailing Ships Maine | Freeport | 43.857, -70.1031 |  |  | not found in OpenStreetMap |  |
| International Cryptozoology Museum | Bangor | 44.8183, -68.7744 |  |  | not found in OpenStreetMap |  |
| Opera Maine | Portland | 43.6538, -70.2639 |  |  | not found in OpenStreetMap |  |
| Midcoast Youth Theater | Brunswick | 43.9109, -69.9653 |  |  | not found in OpenStreetMap |  |
| Maine MILL (Museum of Innovation, Learning and Labor) | Lewiston | 44.0933, -70.2212 |  |  | not found in OpenStreetMap |  |
| USM STEM Outreach camps (Maine Robotics) | Portland | 43.6618, -70.2788 |  |  | not found in OpenStreetMap |  |
| Astronomical Society of Northern New England | Kennebunk | 43.4526, -70.6049 |  |  | not found in OpenStreetMap |  |
| Maine Young Birders Club | Kennebunkport | 43.3603, -70.4753 |  |  | not found in OpenStreetMap |  |
| Merrymeeting Audubon | Brunswick | 43.9145, -69.9653 |  |  | not found in OpenStreetMap |  |
| Maine Mineralogical & Geological Society | Portland | 43.6618, -70.2788 |  |  | not found in OpenStreetMap |  |
| Portland Odyssey Club (Odyssey of the Mind) | Portland | 43.6591, -70.2568 |  |  | not found in OpenStreetMap |  |
| Pond Cove Chess Tournament | Cape Elizabeth | 43.5673, -70.2035 |  |  | not found in OpenStreetMap |  |
| Fort Kent Blockhouse | Fort Kent | 47.2511, -68.5961 |  |  | not found in OpenStreetMap |  |
| Petit Manan Point: Hollingsworth Trail (Maine Coastal Islands refuge) | Steuben | 44.4306, -67.8922 |  |  | not found in OpenStreetMap |  |
| Schoodic Peninsula (Acadia National Park) and Schoodic Institute | Winter Harbor | 44.4261, -68.0534 |  |  | not found in OpenStreetMap |  |
| Grindle Point Light and Sailor's Museum | Islesboro | 44.2814, -68.9431 |  |  | not found in OpenStreetMap |  |
| HAVEN Homeschool Collective (Woolwich "OG" campus) | Woolwich | 43.9187, -69.8011 |  |  | not found in OpenStreetMap |  |
| HAVEN SOUTH (HAVEN Homeschool Collective, Standish) | Standish | 43.7362, -70.5526 |  |  | not found in OpenStreetMap |  |
| HAVEN HIGH (teen program) | Topsham | 43.9276, -69.9759 |  |  | not found in OpenStreetMap |  |
| Gather: Southern Maine Homeschool Community | Gorham | 43.6795, -70.4442 |  |  | not found in OpenStreetMap |  |
| Winding Path Co-op (Winding Wednesdays) | Brunswick | 43.9145, -69.9653 |  |  | not found in OpenStreetMap |  |
| Root & Bloom Homeschool Co-op | Farmington | 44.6706, -70.1512 |  |  | not found in OpenStreetMap |  |
| Sweet Tomatoes Learning Center | Jay | 44.504, -70.217 |  |  | not found in OpenStreetMap |  |
| Otter Trails | Belfast | 44.4259, -69.0064 |  |  | not found in OpenStreetMap |  |
| White Ash Learning Cooperative | Monroe | 44.612, -69.017 |  |  | not found in OpenStreetMap |  |
| Comrades of the Cross Co-op | Ellsworth | 44.5434, -68.4195 |  |  | not found in OpenStreetMap |  |
| Northern Christian Co-op | Caribou | 46.8606, -68.012 |  |  | not found in OpenStreetMap |  |
| Friends of Acadia drop-in stewardship volunteers | Bar Harbor | 44.40848, -68.246 |  |  | not found in OpenStreetMap |  |
| Muscongus Pond Preserve | Bremen | 43.990585, -69.435375 |  |  | not found in OpenStreetMap |  |
| Schoodic Beach at Donnell Pond | Franklin | 44.57961, -68.13442 |  |  | not found in OpenStreetMap |  |
| Payson Park Playground & Splash Pad | Portland | 43.6801, -70.2656 |  |  | not found in OpenStreetMap |  |
| Camden Skate Park | Camden | 44.21017, -69.06997 |  |  | not found in OpenStreetMap |  |
| Fabbri Picnic Area (Acadia) | Bar Harbor | 44.3144, -68.19521 |  |  | not found in OpenStreetMap |  |
| Bear Brook Picnic Area (Acadia) | Bar Harbor | 44.36079, -68.19885 |  |  | not found in OpenStreetMap |  |
| Seawall Picnic Area (Acadia) | Southwest Harbor | 44.23801, -68.302 |  |  | not found in OpenStreetMap |  |
| Y Health Club & Spa (YMCA of Auburn-Lewiston) | Lewiston | 44.06419, -70.15578 |  |  | not found in OpenStreetMap |  |
| Orono Winter Farmers' Market | Orono | 44.8826, -68.6759 |  |  | not found in OpenStreetMap |  |
| Freeport Farmers Market | Freeport | 43.8563, -70.1008 |  |  | not found in OpenStreetMap |  |
| Camden Farmers' Market | Camden | 44.2154, -69.0769 |  |  | not found in OpenStreetMap |  |
| Orono Farmers' Market | Orono | 44.9051, -68.6748 |  |  | not found in OpenStreetMap |  |
| Bangor Farmers' Market | Bangor | 44.8045, -68.7717 |  |  | not found in OpenStreetMap |  |
| Blue Hill Farmers' Market | Blue Hill | 44.4292, -68.5729 |  |  | not found in OpenStreetMap |  |
| Eden Farmers' Market | Bar Harbor | 44.3831, -68.2042 |  |  | not found in OpenStreetMap |  |
| Northeast Harbor Farmers' Market | Mount Desert | 44.2949, -68.2864 |  |  | not found in OpenStreetMap |  |
| Norway Farmers' Market at the Alan Day Community Garden | Norway | 44.2164, -70.5441 |  |  | not found in OpenStreetMap |  |
| Windham Farmers' Market | Windham | 43.8283, -70.4338 |  |  | not found in OpenStreetMap |  |
| Kennebunk Farmers' Market | Kennebunk | 43.3875, -70.5415 |  |  | not found in OpenStreetMap |  |
| Falmouth Farmers' Market | Falmouth | 43.7205, -70.2368 |  |  | not found in OpenStreetMap |  |
| Sanford Farmers' Market | Sanford | 43.4381, -70.775 |  |  | not found in OpenStreetMap |  |
| Guild Fine Craft Show: Mount Desert Island | Bar Harbor | 44.3941, -68.22 |  |  | not found in OpenStreetMap |  |
| Waterford World's Fairgrounds | Waterford | 44.2296, -70.7709 |  |  | not found in OpenStreetMap |  |
| McIntyre Park & Playground | Portland | 43.64695, -70.26769 |  |  | not found in OpenStreetMap |  |
| East End School Playground | Portland | 43.6705, -70.25291 |  |  | not found in OpenStreetMap |  |
| Lyseth School Playground | Portland | 43.70799, -70.28577 |  |  | not found in OpenStreetMap |  |
| Wilkinson Community Park | South Portland | 43.61792, -70.31868 |  |  | not found in OpenStreetMap |  |
| DiPietro Memorial Park | South Portland | 43.63596, -70.23421 |  |  | not found in OpenStreetMap |  |
| Legion Field | Falmouth | 43.7244, -70.23482 |  |  | not found in OpenStreetMap |  |
| Harriet Beecher Stowe Elementary School Playground | Brunswick | 43.90848, -69.97274 |  |  | not found in OpenStreetMap |  |
| Jordan Acres School Playground | Brunswick | 43.91589, -69.95475 |  |  | not found in OpenStreetMap |  |
| Coffin School Playground | Brunswick | 43.90194, -69.97473 |  |  | not found in OpenStreetMap |  |
| Foreside Recreation Fields (Topsham) | Topsham | 43.92322, -69.93954 |  |  | not found in OpenStreetMap |  |
| Nan Jones Kimball "Shipyard" Playground | Yarmouth | 43.80951, -70.17669 |  |  | not found in OpenStreetMap |  |
| Yarmouth Elementary School Playground | Yarmouth | 43.79601, -70.19926 |  |  | not found in OpenStreetMap |  |
| Lowell Preserve Playground | Windham | 43.81947, -70.38562 |  |  | not found in OpenStreetMap |  |
| Pettengill Park | Auburn | 44.10728, -70.23528 |  |  | not found in OpenStreetMap |  |
| MacDougal Inclusive Playground | Rockland | 44.11249, -69.116 |  |  | not found in OpenStreetMap |  |
| Salmon Brook Historical Society: Wilder Farmstead & Aroostook Agricultural Museum | Washburn | 46.78886, -68.15581 |  |  | not found in OpenStreetMap |  |
| Gladys J. Craig Memorial Library (Ashland Community Library) | Ashland | 46.63068, -68.40073 |  |  | not found in OpenStreetMap |  |
| The Maple Moose | Easton | 46.64828, -67.82402 |  |  | not found in OpenStreetMap |  |
| Goughan's Berry Farm | Caribou | 46.83132, -67.93762 |  |  | not found in OpenStreetMap |  |
| John A. Millar Civic Center (ice rink) | Houlton | 46.1337, -67.82972 |  |  | not found in OpenStreetMap |  |
| Portage Lake Public Beach | Portage Lake | 46.75726, -68.48642 |  |  | not found in OpenStreetMap |  |
| Portage Lake Recreational Area | Portage Lake | 46.75932, -68.47371 |  |  | not found in OpenStreetMap |  |
| Faye O'Leary Hafford Library | Allagash | 47.08344, -69.0433 |  |  | not found in OpenStreetMap |  |
| Long Lake Public Library | St. Agatha | 47.24307, -68.31269 |  |  | not found in OpenStreetMap |  |
| Sherman Public Library | Sherman | 45.87266, -68.38492 |  |  | not found in OpenStreetMap |  |
| Oakfield Railroad Museum | Oakfield | 46.09758, -68.15566 |  |  | not found in OpenStreetMap |  |
| New Vineyard Public Library | New Vineyard | 44.80522, -70.12299 |  |  | not found in OpenStreetMap |  |
| Weld Public Library | Weld | 44.69982, -70.42221 |  |  | not found in OpenStreetMap |  |
| Cathedral Pines Pathways | Eustis | 45.18625, -70.46548 |  |  | not found in OpenStreetMap |  |
| Webster Free Library | Kingfield | 44.9578, -70.15697 |  |  | not found in OpenStreetMap |  |
| Jay-Niles Memorial Library | Jay | 44.54804, -70.23738 |  |  | not found in OpenStreetMap |  |
| Zadoc Long Free Library | Buckfield | 44.28935, -70.36496 |  |  | not found in OpenStreetMap |  |
| Bethel Library Association | Bethel | 44.40337, -70.78995 |  |  | not found in OpenStreetMap |  |
| Jackman Public Library | Jackman | 45.63789, -70.26264 |  |  | not found in OpenStreetMap |  |
| Coolidge Public Library | Solon | 44.94887, -69.85858 |  |  | not found in OpenStreetMap |  |
| Brownville Free Public Library | Brownville | 45.30667, -69.03317 |  |  | not found in OpenStreetMap |  |
| Milo Free Public Library | Milo | 45.25363, -68.98604 |  |  | not found in OpenStreetMap |  |
| Harvey Memorial Library | Parkman | 45.12841, -69.4384 |  |  | not found in OpenStreetMap |  |
| Stewart Public Library | Anson | 44.85539, -69.9004 |  |  | not found in OpenStreetMap |  |
| New Portland Community Library | New Portland | 44.90056, -70.03004 |  |  | not found in OpenStreetMap |  |
| Robbins Hill - Wes Baker Trails | Solon | 44.89451, -69.81071 |  |  | not found in OpenStreetMap |  |
| Guilford Memorial River Walk | Guilford | 45.16861, -69.37473 |  |  | not found in OpenStreetMap |  |
| Cole Memorial Library | Enfield | 45.24868, -68.5672 |  |  | not found in OpenStreetMap |  |
| Atkins Memorial Library | Corinth | 45.00031, -69.02143 |  |  | not found in OpenStreetMap |  |
| Millinocket Town Pool, Playground and Sliding Hill (Katahdin Pride Park) | Millinocket | 45.66106, -68.70587 |  |  | not found in OpenStreetMap |  |
| Newport Cultural Center (Newport Public Library and Historical Preservation Museum) | Newport | 44.83549, -69.27419 |  |  | not found in OpenStreetMap |  |
| Hampden Library (Edythe L. Dyer Community Library) | Hampden | 44.75087, -68.81944 |  |  | not found in OpenStreetMap |  |
| Simpson Memorial Library | Carmel | 44.79684, -69.05169 |  |  | not found in OpenStreetMap |  |
| Stetson Library | Stetson | 44.89312, -69.13703 |  |  | not found in OpenStreetMap |  |
| Milbridge Public Library | Milbridge | 44.53924, -67.88113 |  |  | not found in OpenStreetMap |  |
| Henry D. Moore Library | Steuben | 44.51086, -67.96137 |  |  | not found in OpenStreetMap |  |
| Mayhew Library | Addison | 44.61892, -67.74441 |  |  | not found in OpenStreetMap |  |
| Frenchman's Bay Library | Sullivan | 44.5305, -68.22461 |  |  | not found in OpenStreetMap |  |
| Woodland Public Library | Baileyville | 45.15804, -67.40796 |  |  | not found in OpenStreetMap |  |
| Lincoln Memorial Library (Dennysville) | Dennysville | 44.90419, -67.23016 |  |  | not found in OpenStreetMap |  |
| Escape Room at the Franco Center | Lewiston | 44.09156, -70.21917 |  |  | not found in OpenStreetMap |  |
| Wood Island Lighthouse tours | Biddeford | 43.44711, -70.35537 |  |  | not found in OpenStreetMap |  |
| Paul J. Schupf Art Center | Waterville | 44.54987, -69.62965 |  |  | not found in OpenStreetMap |  |
| Rollerama | Houlton | 46.15857, -67.84271 |  |  | not found in OpenStreetMap |  |
| Sammi's Family Entertainment Center | Waldoboro | 44.08505, -69.37423 |  |  | not found in OpenStreetMap |  |
| Merrymeeting Arts Center | Bowdoinham | 44.0088, -69.89532 |  |  | not found in OpenStreetMap |  |

## Central Alberta: 109 to check

| Place | Town | Pin now | Suggested | Off by | Why not moved | Found as |
|---|---|---|---|---|---|---|
| Ellis Nature Centre (Ellis Bird Farm) | Lacombe County | 52.3586, -113.574 | 52.39039, -113.78237 | 14.6 km | only a loose match (address) | address '39502 Range Rd, Lacombe County' (openstreetmap.org/node/1557965311) |
| Ellis Nature Centre Volunteers | Lacombe County | 52.3586, -113.574 | 52.39039, -113.78237 | 14.6 km | only a loose match (address) | address '39502 Range Rd, Lacombe County' (openstreetmap.org/node/1557965311) |
| Okotoks Recreation Centre | Okotoks | 50.73111, -113.96484 | 50.72526, -113.97531 | 983 m | name only partly matches | entrance for 'Town of Okotoks' (openstreetmap.org/node/6790609353) |
| Innisfail Outdoor Rinks | Innisfail | 52.02915, -113.96881 | 52.02034, -113.96914 | 980 m | only a loose match (address) | address '5804 42 St, Innisfail' (openstreetmap.org/way/24297380) |
| Napoleon Lake Trail and Centennial Park | Innisfail | 52.02915, -113.96881 | 52.02034, -113.96914 | 980 m | only a loose match (address) | address '5804 42 St, Innisfail' (openstreetmap.org/way/24297380) |
| Mirror Lake Park & Bill Fowler Centre | Camrose | 53.0212, -112.8325 | 53.01799, -112.81915 | 962 m | only a loose match (address) | address '5402 48 Ave, Camrose' (openstreetmap.org/way/1104862159) |
| Mirror Lake Outdoor Skating | Camrose | 53.0215, -112.8318 | 53.01799, -112.81915 | 932 m | only a loose match (address) | address '5402 48 Ave, Camrose' (openstreetmap.org/way/1104862159) |
| Banff Park Museum National Historic Site | Banff | 51.1747, -115.5703 | 51.18218, -115.5657 | 891 m | only a loose match (address) | address '91 Banff Ave, Banff' (openstreetmap.org/way/236653677) |
| Manluk Centre | Wetaskiwin | 52.96655, -113.3729 | 52.96886, -113.36197 | 776 m | name only partly matches | parking for 'Manluk Center' (openstreetmap.org/way/439231076) |
| Ponoka Aquaplex | Ponoka | 52.6781, -113.5742 | 52.67358, -113.58221 | 737 m | only a loose match (address) | address '5315 46 Ave, Ponoka' (openstreetmap.org/node/1173237679) |
| Bleriot Ferry | Starland County | 51.56667, -112.88748 | 51.57306, -112.88584 | 720 m | no car park or trailhead mapped: the centre of the area is not the way in | feature 'Bleriot Ferry' (centre) (openstreetmap.org/node/360531994) |
| Battle River Lake & River Observation Program | Camrose | 53.02124, -112.83526 | 53.02063, -112.82466 | 712 m | only a loose match (address) | address '5415 49 Ave, Camrose' (openstreetmap.org/way/360055264) |
| Ponoka Jubilee Library | Ponoka | 52.6815, -113.5813 | 52.67601, -113.57614 | 702 m | only a loose match (address) | address '5604 50 St, Ponoka' (openstreetmap.org/way/31941246) |
| Mayer Aquatic Centre | Camrose | 53.0076, -112.8472 | 53.01104, -112.83842 | 701 m | only a loose match (address) | address '5600 44 Ave, Camrose' (openstreetmap.org/way/254884777) |
| Pioneer Acres of Alberta Museum | Irricana | 51.333, -113.617 | 51.33078, -113.60858 | 635 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Pioneer Acres of Alberta' (centre) (openstreetmap.org/way/1188510224) |
| Setters Place Ice Oval (Great Chief Park) | Red Deer | 52.26854, -113.83329 | 52.26358, -113.83776 | 630 m | only a loose match (address) | address '4707 Fountain Drive, Red Deer' (openstreetmap.org/way/31932211) |
| Canyon Ski Resort | Red Deer County | 52.30446, -113.68294 | 52.30526, -113.69181 | 610 m | nearest car park is 610 m from the place: may not serve it | parking for 'Canyon Ski Resort' (openstreetmap.org/way/1547560526) |
| River Bend Golf & Recreation Area (Nordic trails) | Red Deer | 52.31544, -113.77555 | 52.31605, -113.78438 | 604 m | the listing names a spot inside a bigger place; the lot found may be a different one | parking for 'River Bend Golf & Recreaction Area' (openstreetmap.org/way/503293174) |
| Flatiron Building Museum | Lacombe | 52.4679, -113.7346 | 52.46296, -113.73088 | 604 m | only a loose match (address) | address '5005 50 Ave, Lacombe' (openstreetmap.org/node/1556752594) |
| Fort Ostell Museum | Ponoka | 52.67985, -113.5859 | 52.68025, -113.57755 | 565 m | only a loose match (address) | address '5320 54 Ave, Ponoka' (openstreetmap.org/way/31950244) |
| Rocky Mountain House outdoor oval & rink | Rocky Mountain House | 52.377, -114.915 | 52.3803, -114.92069 | 533 m | only a loose match (address) | address '5332 50 Street, Rocky Mountain House' (openstreetmap.org/way/425436573) |
| Trochu Arboretum & Gardens | Trochu | 51.83094, -113.22646 | 51.83095, -113.23418 | 531 m | only a loose match (address) | address '622 North Rd, Trochu' (openstreetmap.org/way/32190819) |
| Lacombe Public Skating (Gary Moe Auto Group Sportsplex) | Lacombe | 52.47135, -113.7412 | 52.46992, -113.73393 | 518 m | only a loose match (address) | address '5429 53 St, Lacombe' (openstreetmap.org/way/819985601) |
| TELUS World of Science – Edmonton | Edmonton | 53.5592, -113.5576 | 53.56122, -113.56442 | 503 m | only a loose match (address) | address '11211 142 St, Edmonton' (openstreetmap.org/way/27697119) |
| Didsbury Aquatic Centre | Didsbury | 51.66195, -114.13427 | 51.66186, -114.14129 | 484 m | only a loose match (address) | address '1702 21 Ave, Didsbury' (openstreetmap.org/way/32095003) |
| Blacksmith Shop Museum | Lacombe | 52.4675, -113.7323 | 52.46374, -113.72936 | 463 m | only a loose match (address) | address '5020 49 St, Lacombe' (openstreetmap.org/way/142239293) |
| Harbour Pool | Fort Saskatchewan | 53.70251, -113.20916 | 53.69865, -113.20826 | 433 m | nearest car park is 431 m from the place: may not serve it | parking for 'Harbour Pool' (openstreetmap.org/way/264002881) |
| Optimist All Wheels Park & Bike Skills Park | Blackfalds | 52.38262, -113.80994 | 52.38333, -113.804 | 411 m | only a loose match (address) | address '4505 Womacks Road, Blackfalds' (openstreetmap.org/way/142439468) |
| Ponoka Multi-Use Skate Park | Ponoka | 52.67291, -113.57783 | 52.67601, -113.57614 | 363 m | only a loose match (address) | address '4515 50 Street, Ponoka' (openstreetmap.org/way/31941246) |
| Alberta Legislature & Visitor Centre | Edmonton | 53.5367, -113.507 | 53.5337, -113.50584 | 342 m | name only partly matches | entrance for 'Alberta Legislature Building' (openstreetmap.org/node/12580318044) |
| Maskepetoon Park | Red Deer | 52.27531, -113.86299 | 52.27728, -113.85934 | 331 m | no car park or trailhead mapped: the centre of the area is not the way in | feature 'Maskepetoon Park Lookout' (centre) (openstreetmap.org/way/119604671) |
| Strachan Provincial Recreation Area | Rocky Mountain House | 52.26217, -115.16935 | 52.26264, -115.17414 | 330 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Strachan Provincial Recreation Area' (centre) (openstreetmap.org/way/430130370) |
| Father Lacombe Chapel Provincial Historic Site | St. Albert | 53.63859, -113.63091 | 53.63939, -113.62721 | 260 m | only a loose match (address) | address '2 St. Vital Avenue, St. Albert' (openstreetmap.org/way/1054244083) |
| Sundre Aquaplex | Sundre | 51.7983, -114.6425 | 51.80057, -114.64276 | 253 m | only a loose match (address) | address '105 2 Avenue, Sundre' (openstreetmap.org/way/514369021) |
| Centennial Park Outdoor Rink | Olds | 51.78837, -114.10812 | 51.79049, -114.10822 | 235 m | only a loose match (address) | address '5037 52 St, Olds' (openstreetmap.org/way/539909909) |
| Government House | Edmonton | 53.5416, -113.54399 | 53.53959, -113.54416 | 224 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Government House Park' (centre) (openstreetmap.org/way/540267937) |
| Gaetz Lakes Sanctuary | Red Deer | 52.2846, -113.7938 | 52.28479, -113.79635 | 175 m | only a loose match (address) | address '6300 45 Ave, Red Deer' (openstreetmap.org/node/1559042397) |
| Blackfalds Public Library | Blackfalds | 52.38395, -113.79655 | 52.38238, -113.79641 | 175 m | name only partly matches | feature 'Servus Credit Union Public Library - Blackfalds Library' (centre) (openstreetmap.org/node/11108990187) |
| Homeschool Co-op at Blackfalds Public Library | Blackfalds | 52.38395, -113.79655 | 52.38238, -113.79641 | 175 m | name only partly matches | feature 'Servus Credit Union Public Library - Blackfalds Library' (centre) (openstreetmap.org/node/11108990187) |
| Action Sports Park (Four Seasons Park) | Sylvan Lake | 52.30582, -114.08353 | 52.30479, -114.08522 | 163 m | only a loose match (address) | address '4725 43 Street, Sylvan Lake' (openstreetmap.org/node/1562167972) |
| Historic Fort Normandeau | Red Deer | 52.2486, -113.8881 |  |  | not found in OpenStreetMap |  |
| Waskasoo Park trail system | Red Deer | 52.269, -113.815 |  |  | not found in OpenStreetMap |  |
| McKenzie Trails Recreation Area | Red Deer | 52.279, -113.7975 |  |  | not found in OpenStreetMap |  |
| Sunnybrook Farm Museum | Red Deer | 52.24614, -113.80822 |  |  | not found in OpenStreetMap |  |
| Michener Aquatic Centre | Red Deer | 52.26939, -113.78626 |  |  | not found in OpenStreetMap |  |
| Rotary Picnic Park | Red Deer | 52.262, -113.8085 |  |  | not found in OpenStreetMap |  |
| Red Deer Symphony Orchestra | Red Deer | 52.24416, -113.82851 |  |  | not found in OpenStreetMap |  |
| Mary C. Moore Public Library | Lacombe | 52.46905, -113.7386 |  |  | not found in OpenStreetMap |  |
| Big Valley Station, Roundhouse & Historical Society | Big Valley | 52.0323, -112.7651 |  |  | not found in OpenStreetMap |  |
| Sylvan Lake Beachfront & Pier | Sylvan Lake | 52.3108, -114.0954 |  |  | not found in OpenStreetMap |  |
| Skating on Sylvan Lake | Sylvan Lake | 52.312, -114.094 |  |  | not found in OpenStreetMap |  |
| Fensala Hall Concert Series | Markerville | 52.1233, -114.1718 |  |  | not found in OpenStreetMap |  |
| Medicine River Wildlife Centre | Spruce View | 52.043, -114.45 |  |  | not found in OpenStreetMap |  |
| Rocky Mountain House multi-use trail & Helen Hunley Park | Rocky Mountain House | 52.3798, -114.9138 |  |  | not found in OpenStreetMap |  |
| Caroline Municipal Library | Caroline | 52.0918, -114.7389 |  |  | not found in OpenStreetMap |  |
| Sundre & District Museum and Pioneer Village | Sundre | 51.796, -114.646 |  |  | not found in OpenStreetMap |  |
| Royal Tyrrell Museum of Palaeontology | Drumheller | 51.47935, -112.79006 |  |  | not found in OpenStreetMap |  |
| Innisfail Aquatic Centre | Innisfail | 52.01841, -113.95349 |  |  | not found in OpenStreetMap |  |
| Innisfail Public Library | Innisfail | 52.03134, -113.95853 |  |  | not found in OpenStreetMap |  |
| WISDOM Home Schooling – Camrose & Area | Camrose | 53.2502, -112.8652 |  |  | not found in OpenStreetMap |  |
| Trailblazer On The Farm | Sylvan Lake | 52.3102, -114.0974 |  |  | not found in OpenStreetMap |  |
| Homeschool Programs at Innisfail Public Library | Innisfail | 52.0275, -113.9502 |  |  | not found in OpenStreetMap |  |
| Homeschool Facebook groups around central Alberta | Central Alberta | 52.2686, -113.8103 |  |  | not found in OpenStreetMap |  |
| 4-H Alberta clubs (central Alberta) | Red Deer | 52.2686, -113.8103 |  |  | not found in OpenStreetMap |  |
| Nordegg Discovery Centre & Brazeau Collieries Mine Tours | Nordegg | 52.4722, -116.0714 |  |  | not found in OpenStreetMap |  |
| Crescent Falls & Bighorn Canyon | Nordegg | 52.38737, -116.35599 |  |  | not found in OpenStreetMap |  |
| Abraham Lake ice bubbles | Clearwater County | 52.2, -116.42 |  |  | not found in OpenStreetMap |  |
| Sylvan Lake Pitch-in Week | Sylvan Lake | 52.30694, -114.0984 |  |  | not found in OpenStreetMap |  |
| Lacombe Pitch In Week | Lacombe | 52.47109, -113.73777 |  |  | not found in OpenStreetMap |  |
| Strathcona County Pitch-In | Sherwood Park | 53.52697, -113.30437 |  |  | not found in OpenStreetMap |  |
| Kuhnen Park | Blackfalds | 52.405, -113.795 |  |  | not found in OpenStreetMap |  |
| Cranna Lake and Elizabeth Lake trails | Lacombe | 52.47422, -113.73985 |  |  | not found in OpenStreetMap |  |
| Tees Trout Pond | Tees | 52.47171, -113.31683 |  |  | not found in OpenStreetMap |  |
| Ray's Fishing Pond | Eckville | 52.32252, -114.29199 |  |  | not found in OpenStreetMap |  |
| Sandy Point Beach | Gull Lake | 52.503, -114.006 |  |  | not found in OpenStreetMap |  |
| Anderson Park | Gull Lake | 52.507, -113.94 |  |  | not found in OpenStreetMap |  |
| Chambers Creek Provincial Recreation Area | Rocky Mountain House | 52.45244, -115.3123 |  |  | not found in OpenStreetMap |  |
| Stoney Creek Park | Camrose | 53.00471, -112.83082 |  |  | not found in OpenStreetMap |  |
| Red Deer Skatepark | Red Deer | 52.26134, -113.80812 |  |  | not found in OpenStreetMap |  |
| Innisfail Skatepark | Innisfail | 52.01986, -113.95341 |  |  | not found in OpenStreetMap |  |
| Ponoka Splash Park | Ponoka | 52.67958, -113.58648 |  |  | not found in OpenStreetMap |  |
| Lincoln Street Splash Park & Critters Corner | Penhold | 52.13194, -113.86637 |  |  | not found in OpenStreetMap |  |
| Penhold Multi-Use All-Wheel Park (MAP) | Penhold | 52.1405, -113.8594 |  |  | not found in OpenStreetMap |  |
| Sylvan Lake Disc Golf Course | Sylvan Lake | 52.2971, -114.0875 |  |  | not found in OpenStreetMap |  |
| Pelican Point Park (Buffalo Lake) | Bashaw | 52.52281, -112.82721 |  |  | not found in OpenStreetMap |  |
| Medicine Lake Provincial Recreation Area | Rocky Mountain House | 52.75256, -114.74721 |  |  | not found in OpenStreetMap |  |
| Hillers Dam | Olds | 51.73954, -113.97914 |  |  | not found in OpenStreetMap |  |
| StoryBook Theatre (Beddington Theatre Arts Centre) | Calgary | 51.13168, -114.08512 |  |  | not found in OpenStreetMap |  |
| Marchant Crane Centrium at Westerner Park | Red Deer | 52.22822, -113.80587 |  |  | not found in OpenStreetMap |  |
| GFL Twin Arena | Devon | 53.36254, -113.72756 |  |  | not found in OpenStreetMap |  |
| SLS Centre (Jayman Built Aquatic Centre) | Cochrane | 51.1758, -114.45394 |  |  | not found in OpenStreetMap |  |
| Stettler Aquatic Centre (Stettler Recreation Centre) | Stettler | 52.31833, -112.72626 |  |  | not found in OpenStreetMap |  |
| Gasoline Alley Farmers' Market | Red Deer County | 52.2035, -113.8259 |  |  | not found in OpenStreetMap |  |
| Calgary Winter Market at Eau Claire Plaza | Calgary | 51.0531, -114.0698 |  |  | not found in OpenStreetMap |  |
| St. Albert Farmers' Market | St. Albert | 53.633, -113.6284 |  |  | not found in OpenStreetMap |  |
| Lacombe Farmers' Market | Lacombe | 52.4626, -113.754 |  |  | not found in OpenStreetMap |  |
| Sylvan Lake Farmers' Market | Sylvan Lake | 52.3101, -114.1002 |  |  | not found in OpenStreetMap |  |
| Ponoka Farmers' Market | Ponoka | 52.6796, -113.5865 |  |  | not found in OpenStreetMap |  |
| Ponoka Community Market | Ponoka | 52.6701, -113.5905 |  |  | not found in OpenStreetMap |  |
| Camrose Farmers' Market | Camrose | 53.0162, -112.8556 |  |  | not found in OpenStreetMap |  |
| Three Hills Farmers' Market | Three Hills | 51.7064, -113.2692 |  |  | not found in OpenStreetMap |  |
| Sundre Farmers' Market | Sundre | 51.8009, -114.6428 |  |  | not found in OpenStreetMap |  |
| Sundre Outdoor Market | Sundre | 51.7954, -114.6486 |  |  | not found in OpenStreetMap |  |
| Bergen Farmers' Market | Bergen | 51.7018, -114.6401 |  |  | not found in OpenStreetMap |  |
| Cochrane Farmers' Market by the Bow | Cochrane | 51.1758, -114.45394 |  |  | not found in OpenStreetMap |  |
| Farmers & Makers Market Marda Loop | Calgary | 51.0273, -114.1009 |  |  | not found in OpenStreetMap |  |
| Hillhurst Sunnyside Farmers' Market | Calgary | 51.0575, -114.0925 |  |  | not found in OpenStreetMap |  |
| Bridgeland Riverside Farmers' Market | Calgary | 51.052, -114.0407 |  |  | not found in OpenStreetMap |  |
| Little White School | St. Albert | 53.63739, -113.62935 |  |  | not found in OpenStreetMap |  |

## North Jersey: 46 to check

| Place | Town | Pin now | Suggested | Off by | Why not moved | Found as |
|---|---|---|---|---|---|---|
| Natirar | Peapack-Gladstone | 40.70027, -74.65449 | 40.7022, -74.64627 | 725 m | name only partly matches | parking for 'Natirar Park' (openstreetmap.org/way/542996826) |
| Kittatinny Valley State Park | Andover | 41.01793, -74.73698 | 41.01733, -74.74405 | 597 m | only a loose match (address) | address '199 Goodale Road, Andover' (openstreetmap.org/way/240056313) |
| Alstede Farms | Chester | 40.7789, -74.71384 | 40.78218, -74.71097 | 438 m | nearest car park is 437 m from the place: may not serve it | parking for 'Alstede Farms' (openstreetmap.org/way/1058242057) |
| Historic Speedwell | Morristown | 40.80941, -74.48138 | 40.81232, -74.48071 | 329 m | name only partly matches | feature 'Speedwell Park' (centre) (openstreetmap.org/node/357730375) |
| Grey Towers National Historic Site | Milford | 41.32714, -74.81775 | 41.33002, -74.81841 | 325 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Grey Towers National Historic Site' (centre) (openstreetmap.org/relation/21596546) |
| Thomas Edison National Historical Park | West Orange | 40.78513, -74.23333 | 40.78537, -74.23697 | 307 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Thomas Edison National Historical Park' (centre) (openstreetmap.org/relation/6360118) |
| Newark Museum of Art | Newark | 40.74316, -74.17176 | 40.74052, -74.17163 | 294 m | only a loose match (address) | address '25 New St, Newark' (openstreetmap.org/way/11620045) |
| Appalachian Trail Pochuck Boardwalk | Vernon | 41.23499, -74.48076 | 41.23509, -74.47744 | 278 m | only a loose match (search) | search 'Appalachian Trail/Pochuck Boardwalk, Vernon Valley, Vernon Township, Sussex Coun' (openstreetmap.org/way/491217746) |
| George W. Childs Park | Dingmans Ferry | 41.2392, -74.9196 | 41.23729, -74.91936 | 213 m | no car park or trailhead mapped: the centre of the area is not the way in | feature 'George W. Childs Park' (centre) (openstreetmap.org/node/4740415491) |
| Tallman Mountain State Park | Sparkill | 41.02882, -73.91825 | 41.02918, -73.91613 | 182 m | nearest car park is 352 m from the place: may not serve it | parking for 'Tallman Mountain State Park' (openstreetmap.org/node/1643617131) |
| Wawayanda State Park | Hewitt | 41.19035, -74.42862 |  |  | not found in OpenStreetMap |  |
| New Jersey Botanical Garden at Skylands | Ringwood | 41.12721, -74.23813 |  |  | not found in OpenStreetMap |  |
| Tillman Ravine Natural Area (Stokes State Forest) | Walpack | 41.15685, -74.86218 |  |  | not found in OpenStreetMap |  |
| Millbrook Village (Delaware Water Gap National Recreation Area) | Hardwick | 41.07391, -74.96321 |  |  | not found in OpenStreetMap |  |
| Pequest Trout Hatchery and Natural Resource Education Center | Oxford | 40.83632, -74.94486 |  |  | not found in OpenStreetMap |  |
| Washington's Headquarters Museum and Ford Mansion | Morristown | 40.79662, -74.47289 |  |  | not found in OpenStreetMap |  |
| Lambert Castle Museum | Paterson | 40.90051, -74.16896 |  |  | not found in OpenStreetMap |  |
| Zimmerli Art Museum at Rutgers | New Brunswick | 40.50008, -74.44579 |  |  | not found in OpenStreetMap |  |
| Trailside Museums and Zoo at Bear Mountain | Bear Mountain | 41.31075, -73.98878 |  |  | not found in OpenStreetMap |  |
| Panzer Athletic Center, Montclair State | Montclair | 40.85831, -74.20037 |  |  | not found in OpenStreetMap |  |
| Bradley Center, Ramapo College | Mahwah | 41.08202, -74.17752 |  |  | not found in OpenStreetMap |  |
| Baldwin Gym, Drew University | Madison | 40.76056, -74.42922 |  |  | not found in OpenStreetMap |  |
| Job Gymnasium, Felician University | Rutherford | 40.83051, -74.11228 |  |  | not found in OpenStreetMap |  |
| Bogota Savings Bank Center, FDU | Hackensack | 40.89789, -74.03389 |  |  | not found in OpenStreetMap |  |
| Run Baby Run Arena, Yanitelli Center | Jersey City | 40.72772, -74.07315 |  |  | not found in OpenStreetMap |  |
| Jersey Mike's Arena, Rutgers | Piscataway | 40.5252, -74.44136 |  |  | not found in OpenStreetMap |  |
| DreamWorks Water Park at American Dream | East Rutherford | 40.80851, -74.07021 |  |  | not found in OpenStreetMap |  |
| Five Star Swim School Oakland | Oakland | 41.02392, -74.24071 |  |  | not found in OpenStreetMap |  |
| Five Star Swim School East Hanover | East Hanover | 40.80855, -74.37781 |  |  | not found in OpenStreetMap |  |
| Goldfish Swim School Livingston | Livingston | 40.79849, -74.34398 |  |  | not found in OpenStreetMap |  |
| Goldfish Swim School Springfield | Springfield | 40.68497, -74.32653 |  |  | not found in OpenStreetMap |  |
| Goldfish Swim School Closter | Closter | 40.97442, -73.95526 |  |  | not found in OpenStreetMap |  |
| The Connection Recreational Swim | Summit | 40.71418, -74.36069 |  |  | not found in OpenStreetMap |  |
| Morristown Winter Farmers Market (Grow It Green) | Morristown | 40.7795, -74.4443 |  |  | not found in OpenStreetMap |  |
| Ramsey Farmers Market | Ramsey | 41.0575, -74.1426 |  |  | not found in OpenStreetMap |  |
| Madison Farm & Artisan Market | Madison | 40.7569, -74.4135 |  |  | not found in OpenStreetMap |  |
| Chatham Borough Farmers Market | Chatham | 40.7401, -74.3851 |  |  | not found in OpenStreetMap |  |
| Sussex County Farmers Market (Fairgrounds) | Augusta | 41.1336, -74.7149 |  |  | not found in OpenStreetMap |  |
| Warren County Farmers' Fair | Harmony | 40.7236, -75.1436 |  |  | not found in OpenStreetMap |  |
| Rockaway Township Free Public Library | Rockaway | 40.91212, -74.53158 |  |  | not found in OpenStreetMap |  |
| Bloomingdale Free Public Library | Bloomingdale | 41.00816, -74.33856 |  |  | not found in OpenStreetMap |  |
| Essex County Turtle Back Zoo | West Orange | 40.76735, -74.2801 |  |  | not found in OpenStreetMap |  |
| The Growing Stage (Palace Theatre) | Netcong | 40.90055, -74.70426 |  |  | not found in OpenStreetMap |  |
| Mountain Creek Resort | Vernon | 41.1765, -74.5105 |  |  | not found in OpenStreetMap |  |
| Great Wolf Lodge Poconos | Scotrun | 41.05911, -75.32152 |  |  | not found in OpenStreetMap |  |
| Lehigh Valley Phantoms (PPL Center) | Allentown | 40.60197, -75.47323 |  |  | not found in OpenStreetMap |  |
