# Map pins to check by hand

From the OpenStreetMap pin audit (tools/pin-tiles.js, tools/pin-audit.js, tools/apply-pins.js). These pins were left as they were: no clear match in the same town, only a loose match, a move of more than 2 km, or a nearby car park that may not serve the place. For each, find the entrance or parking from the place's own site or trail map, add a row to research/pins/manual.json with its source, then rerun pin-audit.js and apply-pins.js.

## Maine: 217 to check

| Place | Town | Pin now | Suggested | Off by | Why not moved | Found as |
|---|---|---|---|---|---|---|
| Baxter State Park | Millinocket | 46.033, -68.933 | 45.65885, -68.68438 | 45.8 km | would move 45.8 km | parking for 'Baxter Park Inn' (openstreetmap.org/way/498135113) |
| Midcoast Symphony Orchestra | Topsham | 43.9472, -69.9648 | 44.09409, -70.23474 | 27.1 km | only a loose match (address) | address '77 Harris St, Auburn' (openstreetmap.org/way/1339339624) |
| Acadia National Park (Hulls Cove Visitor Center) | Bar Harbor | 44.4085, -68.2461 | 44.21641, -68.34548 | 22.8 km | would move 22.8 km | feature 'Acadia National Park' (centre) (openstreetmap.org/relation/2176999) |
| Saco Farmers' Market | Saco | 43.5003, -70.4474 | 43.6555, -70.26932 | 22.4 km | would move 22.4 km | parking for 'Portland Farmer's Market' (openstreetmap.org/way/1511751896) |
| Isle au Haut, Acadia National Park (Duck Harbor) | Isle au Haut | 44.0293, -68.6529 | 44.15449, -68.66067 | 13.9 km | only a loose match (address) | address '27 Seabreeze Ave, Stonington' (openstreetmap.org/way/423232921) |
| Orono Bog Boardwalk | Bangor | 44.8012, -68.7778 | 44.87507, -68.7288 | 9.1 km | would move 9.1 km | feature 'Orono Bog Boardwalk' (centre) (openstreetmap.org/way/1377903206) |
| Moosehorn National Wildlife Refuge | Baring | 45.0334, -67.2994 | 45.11295, -67.324 | 9.1 km | would move 9.1 km | trailhead for 'Moosehorn National Wildlife Refuge: Bering Unit' (openstreetmap.org/node/3257571125) |
| Cobscook Shores (Race Point and sister parks) | Lubec area | 44.872, -67.118 | 44.84447, -67.01792 | 8.5 km | would move 8.5 km | parking for 'Cobscook Shores Information' (openstreetmap.org/way/1316072529) |
| Hidden Valley Nature Center | Jefferson | 44.17, -69.48 | 44.14588, -69.56925 | 7.6 km | would move 7.6 km | parking for 'Hidden Valley Nature Center' (openstreetmap.org/node/4846014721) |
| Rangeley Lakes Trails Center | Rangeley | 44.9564, -70.5657 | 44.97221, -70.65248 | 7.0 km | would move 7.0 km | feature 'Rangeley Lakes Regional School' (centre) (openstreetmap.org/way/1318264212) |
| Blue Horizons Preserve | Bar Harbor | 44.3975, -68.2638 | 44.3981, -68.35 | 6.8 km | would move 6.8 km | feature 'Blue Horizons Preserve' (centre) (openstreetmap.org/way/1365122303) |
| Stone Barn Farm | Bar Harbor | 44.3975, -68.2638 | 44.3981, -68.35 | 6.8 km | would move 6.8 km | feature 'Blue Horizons Preserve' (centre) (openstreetmap.org/way/1365122303) |
| Acadian Village | Van Buren | 47.2047, -67.9906 | 47.15771, -67.93627 | 6.6 km | only a loose match (address) | address '859 Main Street, Van Buren' (openstreetmap.org/way/1456825924) |
| Sunday River | Newry | 44.4884, -70.7889 | 44.46999, -70.86034 | 6.0 km | would move 6.0 km | parking for 'Sunday River' (openstreetmap.org/way/255119270) |
| Aroostook National Wildlife Refuge | Limestone | 46.954, -67.859 | 46.92738, -67.92775 | 6.0 km | would move 6.0 km | parking 'Sawyer Road Parking' for 'Aroostook National Wildlife Refuge' (openstreetmap.org/way/1306696531) |
| Katahdin Woods and Waters National Monument | Patten | 45.9704, -68.6193 | 45.97653, -68.69149 | 5.6 km | would move 5.6 km | feature 'Katahdin Woods and Waters National Monument' (centre) (openstreetmap.org/relation/6535934) |
| Kennebec Estuary Land Trust events | Bath | 43.9152, -69.8164 | 43.87303, -69.78632 | 5.3 km | only a loose match (osm) | feature 'Kennebec River Estuary Wildlife Management Area' (centre) (openstreetmap.org/relation/18565840) |
| Rachel Carson National Wildlife Refuge | Wells | 43.3476, -70.5502 | 43.33943, -70.48648 | 5.2 km | would move 5.2 km | feature 'Rachel Carson National Wildlife Refuge' (centre) (openstreetmap.org/relation/6680037) |
| Midcoast Recreation Center | Rockport | 44.1838, -69.1259 | 44.14644, -69.08867 | 5.1 km | would move 5.1 km | parking for 'Midcoast Music Academy' (openstreetmap.org/way/407874188) |
| Penobscot River Trails | Grindstone (near Medway) | 45.8108, -68.5839 | 45.77367, -68.57596 | 4.2 km | would move 4.2 km | parking for 'Penobscot River Trails' (openstreetmap.org/way/1308594263) |
| Mid Coast Hunger Prevention Program | Brunswick | 43.8924, -69.9235 | 43.91159, -69.96819 | 4.2 km | only a loose match (osm) | feature 'Midcoast Hunger Prevention Program' (centre) (openstreetmap.org/node/2832895337) |
| Southern Maine Astronomers | Brunswick | 43.8924, -69.9235 | 43.91159, -69.96819 | 4.2 km | only a loose match (osm) | feature 'Midcoast Hunger Prevention Program' (centre) (openstreetmap.org/node/2832895337) |
| Skowhegan Community Center (Homeschool Meet & Greet) | Skowhegan | 44.7682, -69.6776 | 44.75512, -69.72677 | 4.1 km | would move 4.1 km | parking for 'Skowhegan Community Center' (openstreetmap.org/way/1249265896) |
| Pleasant Mountain | Bridgton | 44.0592, -70.8151 | 44.02441, -70.79726 | 4.1 km | would move 4.1 km | parking 'Ledges Trail Trailhead Parking' for 'Pleasant Mountain Preserve' (openstreetmap.org/way/1090831155) |
| Portland Skatepark (Dougherty Field) | Portland | 43.65807, -70.28453 | 43.62264, -70.27057 | 4.1 km | would move 4.1 km | parking for 'South Portland Skatepark' (openstreetmap.org/way/468422550) |
| Green Point Preserve | West Bath | 43.8722, -69.8587 | 43.83631, -69.85381 | 4.0 km | would move 4.0 km | feature 'Green Point Preserve' (centre) (openstreetmap.org/way/621797557) |
| Quarry Road Trails | Waterville | 44.552, -69.6317 | 44.58111, -69.6564 | 3.8 km | would move 3.8 km | parking for 'Quarry Road Trails' (openstreetmap.org/node/12614276592) |
| Mount Apatite | Auburn | 44.07, -70.27 | 44.09661, -70.29861 | 3.7 km | would move 3.7 km | trailhead 'Mount Apatite Trailhead' for 'Mount Apatite Park' (openstreetmap.org/node/14256798812) |
| Merritt Island (Bowdoin) | West Bath | 43.889, -69.879 | 43.85751, -69.87196 | 3.5 km | only a loose match (search) | search 'Merritt Island, West Bath, Sagadahoc County, Maine, United States' (openstreetmap.org/relation/18646978) |
| L.C. Bates Museum | Hinckley | 44.6929, -69.6291 | 44.6627, -69.62696 | 3.4 km | would move 3.4 km | feature 'L C Bates Museum' (centre) (openstreetmap.org/node/367795400) |
| Downeast Scenic Railroad | Hancock (Ellsworth) | 44.5426, -68.418 | 44.55386, -68.38005 | 3.3 km | would move 3.3 km | parking for 'Downeast Scenic Railroad' (openstreetmap.org/way/1362424448) |
| Portland Winter Farmers' Market | Portland | 43.68, -70.2937 | 43.65754, -70.27017 | 3.1 km | would move 3.1 km | feature 'Portland Farmer's Market' (centre) (openstreetmap.org/node/14116382857) |
| Calvary Co-op | Orrington | 44.747, -68.825 | 44.75641, -68.79185 | 2.8 km | only a loose match (address) | address '154 River Road, Orrington' (openstreetmap.org/way/1281900339) |
| Portland Public Library | Portland | 43.6574, -70.2584 | 43.63542, -70.24833 | 2.6 km | would move 2.6 km | feature 'South Portland Public Library' (centre) (openstreetmap.org/way/449765971) |
| Androscoggin Riverlands State Park | Turner | 44.2612, -70.1874 | 44.24384, -70.20854 | 2.6 km | would move 2.6 km | feature 'Androscoggin Riverlands State Park' (centre) (openstreetmap.org/way/605749028) |
| Seashore Trolley Museum | Kennebunkport | 43.407, -70.4896 | 43.42963, -70.486 | 2.5 km | would move 2.5 km | feature 'Seashore Trolley Museum' (centre) (openstreetmap.org/relation/21270209) |
| Blue Hill Mountain | Blue Hill | 44.429, -68.5835 | 44.44895, -68.57769 | 2.3 km | would move 2.3 km | parking for 'Blue Hill Mountain' (openstreetmap.org/way/1214709241) |
| Popham Beach State Park | Phippsburg | 43.737, -69.797 | 43.75303, -69.78408 | 2.1 km | would move 2.1 km | parking for 'Popham Beach' (openstreetmap.org/way/1429875101) |
| Ready Set Go Outside (Raven Rangers homeschool program) | Freeport | 43.87, -70.13 | 43.88637, -70.13378 | 1.8 km | only a loose match (address) | address '86 Beech Hill Road, Freeport' (openstreetmap.org/node/7383246592) |
| Brunswick Landing Trails | Brunswick | 43.892, -69.94 | 43.90682, -69.94834 | 1.8 km | name only partly matches | trailhead 'Brunswick Landing Perimeter Trail Trailhead' for 'Brunswick Landing Perimeter Trail Trailhead' (openstreetmap.org/node/13166775437) |
| Belfast Winter Farmers' Market | Belfast | 44.4192, -69.0297 | 44.42979, -69.01378 | 1.7 km | name only partly matches | feature 'Belfast Farmers' Market' (centre) (openstreetmap.org/node/13074831810) |
| Maine Huts & Trails volunteer work days | Kingfield | 44.9728, -70.16708 | 44.95922, -70.15648 | 1.7 km | only a loose match (address) | address '496C Main St, Kingfield' (openstreetmap.org/way/11426765) |
| THRIVE Homeschool Program (Study With ME KV) | Manchester | 44.3205, -69.853 | 44.32335, -69.87244 | 1.6 km | only a loose match (address) | address '964 Western Avenue, Manchester' (openstreetmap.org/way/990830721) |
| Portland Paddle | Portland | 43.6591, -70.2568 | 43.66899, -70.24297 | 1.6 km | only a loose match (address) | address '1 Cutter Street, Portland' (openstreetmap.org/way/11405675) |
| Calvary Chapel Greater Portland Homeschool Co-op | Westbrook | 43.664, -70.358 | 43.65053, -70.35683 | 1.5 km | only a loose match (address) | address '860 Spring Street, Westbrook' (openstreetmap.org/node/7149533457) |
| Belfast Rail Trail | Belfast | 44.43177, -69.01134 | 44.44107, -69.02289 | 1.4 km | only a loose match (search) | search 'Belfast Rail Trail, City Point, Belfast, Waldo County, Maine, 04915, United Stat' (openstreetmap.org/way/318877569) |
| Alewive Woods Preserve | Kennebunk | 43.4306, -70.6219 | 43.43633, -70.60753 | 1.3 km | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Alewive Woods Preserve' (centre) (openstreetmap.org/way/1270047550) |
| The Rock Homeschool | Bangor | 44.832, -68.799 | 44.82919, -68.81432 | 1.2 km | only a loose match (address) | address '1195 Ohio Street, Bangor' (openstreetmap.org/node/7185043203) |
| SEEK Homeschool Co-op | North Berwick | 43.301, -70.737 | 43.29952, -70.7221 | 1.2 km | only a loose match (address) | address '129 Lower Main Street, North Berwick' (openstreetmap.org/node/7172586172) |
| Saint Croix Island International Historic Site | Calais | 45.1283, -67.1331 | 45.12319, -67.14618 | 1.2 km | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Saint Croix Island International Historic Site' (centre) (openstreetmap.org/relation/16785774) |
| Bass Falls Preserve | Alna | 44.0974, -69.6159 | 44.09335, -69.60265 | 1.1 km | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Bass Falls Preserve' (centre) (openstreetmap.org/relation/18615753) |
| Moxie Falls | The Forks | 45.3639, -69.9375 | 45.35393, -69.94039 | 1.1 km | name only partly matches | parking 'Moxie Falls Parking' for 'Moxie Falls Scenic Area' (openstreetmap.org/way/959812194) |
| Augusta Farmers' Market at Mill Park | Augusta | 44.3243, -69.7719 | 44.31466, -69.77455 | 1.1 km | only a loose match (address) | address '1 Water St, Augusta' (openstreetmap.org/way/967299917) |
| Lewiston Farmers' Market Winter Market (Edward Little High School) | Auburn | 44.0941, -70.2347 | 44.09493, -70.22127 | 1.1 km | name only partly matches | feature 'Lewiston Farmer's Market' (centre) (openstreetmap.org/node/14116382855) |
| Monhegan Island Trails (Cathedral Woods and the Headlands) | Monhegan | 43.7669, -69.3095 | 43.76518, -69.32174 | 1.0 km | the listing names a spot inside a bigger place; the lot found may be a different one | feature 'Monhegan Island' (centre) (openstreetmap.org/node/2985352646) |
| Maine Adaptive Sports & Recreation | Newry | 44.5128, -70.8821 | 44.50549, -70.87584 | 953 m | only a loose match (address) | address '125 Outward Bound Rd, Newry' (openstreetmap.org/node/7172769103) |
| Memorial Gym (The Pit) | Orono | 44.90369, -68.66989 | 44.89535, -68.6723 | 946 m | name only partly matches | feature 'Lengyel Gym' (centre) (openstreetmap.org/way/143497168) |
| Birdsacre (Stanwood Wildlife Sanctuary) | Ellsworth | 44.5371, -68.4135 | 44.53013, -68.40683 | 938 m | name only partly matches | parking for 'Birdsacre Sanctuary' (openstreetmap.org/way/777648768) |
| Butler Preserve | Kennebunk | 43.3705414, -70.4930632 | 43.37755, -70.4874 | 904 m | nearest car park is 634 m from the place: may not serve it | parking for 'Butler Preserve' (openstreetmap.org/way/786554543) |
| Potts Point Preserve | Harpswell | 43.7386, -70.0204 | 43.7314, -70.02509 | 885 m | no car park or trailhead mapped: the centre of the area is not the way in | feature 'Pott's Point Preserve' (centre) (openstreetmap.org/way/835161873) |
| Woodlawn (Black House) | Ellsworth | 44.5347, -68.4317 | 44.53466, -68.44281 | 881 m | the listing names a spot inside a bigger place; the lot found may be a different one | feature 'Woodlawn' (centre) (openstreetmap.org/way/544779759) |
| Fort Knox State Historic Site & Penobscot Narrows Observatory | Prospect | 44.5668, -68.8047 | 44.56054, -68.8037 | 701 m | only a loose match (osm) | feature 'Penobscot Narrows Bridge Observatory' (centre) (openstreetmap.org/way/1361553641) |
| Mount Kineo State Park | Rockwood | 45.6997, -69.7339 | 45.70268, -69.7418 | 698 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Mount Kineo State Park' (centre) (openstreetmap.org/way/1374460241) |
| Kineowatha Park | Wilton | 44.5926, -70.234 | 44.59802, -70.23785 | 676 m | nearest car park is 607 m from the place: may not serve it | parking for 'Kineowatha Park' (openstreetmap.org/way/604744083) |
| Sandy River & Rangeley Lakes Railroad | Phillips | 44.8314, -70.3401 | 44.82561, -70.34072 | 646 m | nearest car park is 664 m from the place: may not serve it | trailhead for 'Sandy River and Rangeley Lakes Railroad' (openstreetmap.org/node/101799547) |
| Dodge Point Public Land | Newcastle | 43.9904, -69.5635 | 43.99493, -69.56746 | 595 m | name only partly matches | parking 'Dodge Point Preserve Parking Lot' for 'Dodge Point Preserve' (openstreetmap.org/node/3864393601) |
| Bates-Morse Mountain | Phippsburg | 43.7406, -69.8286 | 43.73865, -69.82173 | 593 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Bates-Morse Mountain Conservation Area' (centre) (openstreetmap.org/relation/12172050) |
| Skowhegan Winter Farmers' Market | Skowhegan | 44.771, -69.7232 | 44.76692, -69.71855 | 583 m | name only partly matches | feature 'Skowhegan Farmers' Market' (centre) (openstreetmap.org/node/2825557937) |
| Trout Brook Preserve | Alna | 44.1051333, -69.616871 | 44.10388, -69.62386 | 575 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Trout Brook Preserve' (centre) (openstreetmap.org/relation/18615969) |
| Fort Popham & Fort Baldwin | Phippsburg | 43.756, -69.783 | 43.75298, -69.78868 | 567 m | only a loose match (search) | search 'Fort Baldwin Road, Fort Baldwin, Phippsburg, Sagadahoc County, Maine, 04562, Uni' (openstreetmap.org/way/11475307) |
| Bonyun Preserve | Westport Island | 43.8764, -69.7164 | 43.87288, -69.72143 | 562 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Bonyun Preserve' (centre) (openstreetmap.org/relation/18558208) |
| Mitchell Field | Harpswell | 43.7718, -70.0078 | 43.77467, -70.01343 | 554 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Mitchell Field' (centre) (openstreetmap.org/way/1348630745) |
| Maine Maritime Museum | Bath | 43.8985, -69.8139 | 43.89403, -69.81591 | 522 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Maine Maritime Museum Park' (centre) (openstreetmap.org/way/604084638) |
| Fairfield Family Homeschool Co-op | Fairfield | 44.588, -69.599 | 44.58345, -69.6004 | 517 m | only a loose match (address) | address '81 Main Street, Fairfield' (openstreetmap.org/node/7289268419) |
| STEM Coliseum | South Portland | 43.6381, -70.3348 | 43.63352, -70.33497 | 509 m | only a loose match (address) | address '364 Maine Mall Road, South Portland' (openstreetmap.org/node/7197673566) |
| Purinton Homestead Conservation Area | Bowdoin | 44.0495, -70.021 | 44.04773, -70.01514 | 508 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Purinton Homestead Conservation Area' (centre) (openstreetmap.org/way/609947798) |
| Poland Spring Preservation Park | Poland Spring | 44.0267, -70.3618 | 44.03106, -70.35994 | 507 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Poland Spring Preservation Park' (centre) (openstreetmap.org/way/1350588530) |
| Langlais Art Preserve | Cushing | 44.0416, -69.2108 | 44.04216, -69.21694 | 495 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Langlais Art Preserve' (centre) (openstreetmap.org/relation/18639412) |
| York County 4-H | Alfred | 43.4717, -70.7102 | 43.47442, -70.71455 | 463 m | only a loose match (address) | address '45 Kennebunk Road, Alfred' (openstreetmap.org/way/746355961) |
| Moosehead Marine Museum and Steamboat Katahdin | Greenville | 45.4599, -69.5914 | 45.4631, -69.59367 | 397 m | only a loose match (address) | address '12 Lily Bay Road, Greenville' (openstreetmap.org/node/367795509) |
| Head of Tide Preserve | Belfast | 44.4463, -69.0482 | 44.44733, -69.04342 | 396 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Head of Tide Preserve' (centre) (openstreetmap.org/relation/18611834) |
| Marrett House | Standish | 43.7357, -70.5547 | 43.7352, -70.54982 | 396 m | name only partly matches | feature 'Daniel Marrett House Museum' (centre) (openstreetmap.org/node/367795467) |
| Titcomb Mountain | Farmington | 44.6537, -70.1715 | 44.65031, -70.17077 | 381 m | nearest car park is 570 m from the place: may not serve it | parking for 'Titcomb Mountain' (openstreetmap.org/way/1160157870) |
| Kennedy Park skate park & splash pad | Lewiston | 44.09478, -70.21401 | 44.09143, -70.21297 | 381 m | only a loose match (address) | address '120 Park Street, Lewiston' (openstreetmap.org/way/401320641) |
| Penobscot County 4-H | Bangor | 44.8044, -68.8089 | 44.80726, -68.8063 | 379 m | only a loose match (address) | address '307 Maine Avenue, Bangor' (openstreetmap.org/way/1164120270) |
| Fryeburg Fairgrounds | Fryeburg | 44.0327, -70.9679 | 44.0343, -70.97209 | 379 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Fryeburg Fairgrounds' (centre) (openstreetmap.org/way/291410528) |
| Pownalborough Court House | Dresden | 44.1055, -69.7657 | 44.10336, -69.76241 | 354 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Pownalborough Court House Trails' (centre) (openstreetmap.org/way/1354518827) |
| Maine State Society for the Protection of Animals | Windham | 43.7344, -70.4143 | 43.73224, -70.41118 | 347 m | only a loose match (address) | address '279 River Road, Windham' (openstreetmap.org/node/7223561408) |
| Forever Wild Yoga & Wellness (kids aerial) | Brunswick | 43.9164, -69.9659 | 43.91937, -69.96659 | 335 m | only a loose match (address) | address '98 Maine Street, Brunswick' (openstreetmap.org/way/1458709922) |
| Otter Brook Preserve | Harpswell | 43.8295, -69.9604 | 43.83056, -69.95687 | 307 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Otter Brook Preserve' (centre) (openstreetmap.org/way/1348632686) |
| WPCC School (parent co-op) | Bethel | 44.404, -70.79 | 44.406, -70.79263 | 305 m | only a loose match (address) | address '32 Church Street, Bethel' (openstreetmap.org/way/1137961914) |
| Aldermere Farm | Rockport | 44.19, -69.0604 | 44.18815, -69.06266 | 274 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Aldermere Farm' (centre) (openstreetmap.org/relation/11779594) |
| Salt Pump Climbing Co. | Scarborough | 43.5949, -70.3617 | 43.59248, -70.36221 | 273 m | only a loose match (address) | address '36 Haigis Pkwy, Scarborough' (openstreetmap.org/way/862155827) |
| White's Beach & Campground | Brunswick | 43.9287, -70.0493 | 43.93088, -70.04802 | 264 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'White's Beach & Campground' (centre) (openstreetmap.org/way/1126703789) |
| Johnson Field Preserve at Mackerel Cove | Harpswell | 43.7306, -69.9997 | 43.73123, -69.99661 | 258 m | only a loose match (address) | address '13 Abner Point Rd, Harpswell' (openstreetmap.org/node/7179448634) |
| Sebago Lake State Park | Casco | 43.9323, -70.5703 | 43.9303, -70.57174 | 250 m | nearest car park is 457 m from the place: may not serve it | parking for 'Sebago Lake State Park' (openstreetmap.org/way/517774596) |
| The Homeschool Enrichment Hub | Waterville | 44.552, -69.63 | 44.55151, -69.63291 | 237 m | only a loose match (address) | address '1 Park Street, Waterville' (openstreetmap.org/way/851564332) |
| Thomas College Ice Vault | Hallowell | 44.3023, -69.8086 | 44.30378, -69.81062 | 230 m | only a loose match (address) | address '203 Whitten Road, Hallowell' (openstreetmap.org/way/411697800) |
| Blue Hill Fairgrounds | Blue Hill | 44.4304, -68.5752 | 44.42923, -68.57288 | 225 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Blue Hill Fairgrounds' (centre) (openstreetmap.org/way/373712838) |
| Apprenticeshop Youth Sailing | Rockland | 44.1088, -69.1097 | 44.11057, -69.10852 | 218 m | only a loose match (address) | address '655 Main Street, Rockland' (openstreetmap.org/way/403543678) |
| The Apprenticeshop (youth boatbuilding) | Rockland | 44.1088, -69.1097 | 44.11057, -69.10852 | 218 m | only a loose match (address) | address '655 Main Street, Rockland' (openstreetmap.org/way/403543678) |
| Union Fairgrounds | Union | 44.2143, -69.2844 | 44.21381, -69.28703 | 217 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Union Fairgrounds' (centre) (openstreetmap.org/way/372657743) |
| Emmons Preserve | Kennebunkport | 43.40152, -70.45373 | 43.40153, -70.45637 | 213 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Emmons Preserve' (centre) (openstreetmap.org/way/1273468518) |
| Heartwood Regional Theater Company | Newcastle | 44.0369, -69.5394 | 44.0387, -69.53864 | 209 m | only a loose match (address) | address '81 Academy Hill Rd, Newcastle' (openstreetmap.org/relation/20586418) |
| Calvary Belfast Academy | Morrill | 44.4429, -69.1489 | 44.44138, -69.14746 | 204 m | only a loose match (address) | address '25 South Main Street, Morrill' (openstreetmap.org/node/7157287525) |
| Interstate Bowling Center | Hallowell | 44.3018, -69.8086 | 44.30288, -69.81046 | 190 m | only a loose match (address) | address '215 Whitten Road, Hallowell' (openstreetmap.org/way/411697798) |
| Pumpkin Vine Family Farm | Somerville | 44.2735, -69.4599 | 44.27509, -69.45912 | 188 m | only a loose match (address) | address '217 Hewett Rd, Somerville' (openstreetmap.org/node/7365528636) |
| Midcoast Humane | Brunswick | 43.9074, -69.9971 | 43.90826, -69.99908 | 185 m | only a loose match (address) | address '5 Industrial Pkwy, Brunswick' (openstreetmap.org/node/7363777226) |
| Higgins Mountain Preserve | Georgetown | 43.8151, -69.7581 | 43.81611, -69.7598 | 176 m | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Higgins Mountain Preserve' (centre) (openstreetmap.org/way/1351608321) |
| Growing to Give | Brunswick | 43.944, -70.0526 | 43.94552, -70.05201 | 175 m | only a loose match (address) | address '30 East Coxon Rd, Brunswick' (openstreetmap.org/node/7363776488) |
| Challenger Learning Center of Maine | Bangor | 44.8038, -68.8057 | 44.80406, -68.80786 | 173 m | only a loose match (address) | address '30 Venture Way, Bangor' (openstreetmap.org/node/7185041757) |
| Museums of Old York | York | 43.1429, -70.6536 | 43.14437, -70.65298 | 171 m | only a loose match (address) | address '3 Lindsay Rd, York Village' (openstreetmap.org/way/677328309) |
| Bangor Region YMCA | Bangor | 44.79947, -68.77544 | 44.80032, -68.7737 | 166 m | nearest car park is 291 m from the place: may not serve it | parking for 'Bangor Region Chamber of Commerce' (openstreetmap.org/way/941195427) |
| Treworgy Family Orchards | Levant | 44.88, -68.9656 | 44.87853, -68.96539 | 164 m | only a loose match (osm) | feature 'Treworgy Orchards' (centre) (openstreetmap.org/way/240891506) |
| Penobscot Bay YMCA | Rockport | 44.1974, -69.071 | 44.19668, -69.06935 | 154 m | only a loose match (address) | address '116 Union St, Rockport' (openstreetmap.org/node/7214968500) |
| Carter's XC Ski Center | Bethel | 44.465, -70.7863 | 44.46635, -70.78619 | 151 m | only a loose match (osm) | feature 'Carter's X-C Ski Center' (centre) (openstreetmap.org/way/261756781) |
| Pejepscot Museum & Research Center | Brunswick | 43.9128, -69.9636 |  |  | not found in OpenStreetMap |  |
| Wiscasset Old Jail | Wiscasset | 44.0114, -69.6617 |  |  | not found in OpenStreetMap |  |
| Southworth Planetarium | Portland | 43.6617, -70.2763 |  |  | not found in OpenStreetMap |  |
| Sabattus Disc Golf (Owl course) | Sabattus | 44.0555, -70.0334 |  |  | not found in OpenStreetMap |  |
| Deering Oaks Park Playground | Portland | 43.661, -70.268 |  |  | not found in OpenStreetMap |  |
| Brunswick Mall Ice Rink | Brunswick | 43.911, -69.966 |  |  | not found in OpenStreetMap |  |
| Lishness Hockey Rink | Brunswick | 43.902, -69.95 |  |  | not found in OpenStreetMap |  |
| Orland H. Blake Skating Pond | Yarmouth | 43.8, -70.188 |  |  | not found in OpenStreetMap |  |
| Harpswell Heritage Land Trust work days | Harpswell | 43.8453, -69.9536 |  |  | not found in OpenStreetMap |  |
| Firehouse Tumbling & Cheer | Topsham | 43.9509, -69.993 |  |  | not found in OpenStreetMap |  |
| Swan Island Wildlife Management Area | Richmond | 44.0862, -69.8048 |  |  | not found in OpenStreetMap |  |
| Smiling Hill Farm Barnyard | Westbrook | 43.6475, -70.3772 |  |  | not found in OpenStreetMap |  |
| SailMaine | Portland | 43.6591, -70.2568 |  |  | not found in OpenStreetMap |  |
| Abbot Fletcher Sailing School | Harpswell | 43.766, -69.97 |  |  | not found in OpenStreetMap |  |
| Sailing Ships Maine | Freeport | 43.857, -70.1031 |  |  | not found in OpenStreetMap |  |
| International Cryptozoology Museum | Bangor | 44.8183, -68.7744 |  |  | not found in OpenStreetMap |  |
| Children's Discovery Museum | Waterville | 44.5624, -69.6361 |  |  | not found in OpenStreetMap |  |
| Hardy Boat Puffin & Seal Cruises | New Harbor | 43.8755, -69.4917 |  |  | not found in OpenStreetMap |  |
| 317 Main Community Music Center | Yarmouth | 43.8026, -70.1915 |  |  | not found in OpenStreetMap |  |
| Portland Youth Symphony & Youth Ensembles (USM) | Portland | 43.6616, -70.2759 |  |  | not found in OpenStreetMap |  |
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
| USM Ice Arena | Gorham | 43.7014, -70.463 |  |  | not found in OpenStreetMap |  |
| Maine Solar System Model | Presque Isle | 46.6723, -68.0172 |  |  | not found in OpenStreetMap |  |
| Acadian Landing Site & Tante Blanche Museum | Madawaska | 47.3528, -68.2731 |  |  | not found in OpenStreetMap |  |
| Fort Kent Blockhouse | Fort Kent | 47.2511, -68.5961 |  |  | not found in OpenStreetMap |  |
| Petit Manan Point: Hollingsworth Trail (Maine Coastal Islands refuge) | Steuben | 44.4306, -67.8922 |  |  | not found in OpenStreetMap |  |
| Waponahki Museum and Resource Center | Perry (Sipayik) | 44.96, -67.04 |  |  | not found in OpenStreetMap |  |
| Schoodic Peninsula (Acadia National Park) and Schoodic Institute | Winter Harbor | 44.4261, -68.0534 |  |  | not found in OpenStreetMap |  |
| Monhegan Museum and Lighthouse | Monhegan | 43.7648, -69.3158 |  |  | not found in OpenStreetMap |  |
| Burnt Coat Harbor Light and Hockamock Head | Swan's Island | 44.1342, -68.4473 |  |  | not found in OpenStreetMap |  |
| Grindle Point Light and Sailor's Museum | Islesboro | 44.2814, -68.9431 |  |  | not found in OpenStreetMap |  |
| Lane's Island Preserve and Armbrust Hill | Vinalhaven | 44.0381, -68.8336 |  |  | not found in OpenStreetMap |  |
| HAVEN Homeschool Collective (Woolwich "OG" campus) | Woolwich | 43.9187, -69.8011 |  |  | not found in OpenStreetMap |  |
| HAVEN SOUTH (HAVEN Homeschool Collective, Standish) | Standish | 43.7362, -70.5526 |  |  | not found in OpenStreetMap |  |
| HAVEN HIGH (teen program) | Topsham | 43.9276, -69.9759 |  |  | not found in OpenStreetMap |  |
| Gather: Southern Maine Homeschool Community | Gorham | 43.6795, -70.4442 |  |  | not found in OpenStreetMap |  |
| Winding Path Co-op (Winding Wednesdays) | Brunswick | 43.9145, -69.9653 |  |  | not found in OpenStreetMap |  |
| Root & Bloom Homeschool Co-op | Farmington | 44.6706, -70.1512 |  |  | not found in OpenStreetMap |  |
| Sweet Tomatoes Learning Center | Jay | 44.504, -70.217 |  |  | not found in OpenStreetMap |  |
| Sacramentum Conservatory | Belfast | 44.4259, -69.0064 |  |  | not found in OpenStreetMap |  |
| Otter Trails | Belfast | 44.4259, -69.0064 |  |  | not found in OpenStreetMap |  |
| White Ash Learning Cooperative | Monroe | 44.612, -69.017 |  |  | not found in OpenStreetMap |  |
| Comrades of the Cross Co-op | Ellsworth | 44.5434, -68.4195 |  |  | not found in OpenStreetMap |  |
| Northern Christian Co-op | Caribou | 46.8606, -68.012 |  |  | not found in OpenStreetMap |  |
| Friends of Acadia drop-in stewardship volunteers | Bar Harbor | 44.40848, -68.246 |  |  | not found in OpenStreetMap |  |
| Hendricks Head Hiking Trail | Southport | 43.82473, -69.68579 |  |  | not found in OpenStreetMap |  |
| Muscongus Pond Preserve | Bremen | 43.990585, -69.435375 |  |  | not found in OpenStreetMap |  |
| Old Pond Railway Trail & Kilkenny Cove | Hancock | 44.5319898, -68.2843533 |  |  | not found in OpenStreetMap |  |
| Pretty Marsh Picnic Area | Mount Desert | 44.33237, -68.40361 |  |  | not found in OpenStreetMap |  |
| Schoodic Beach at Donnell Pond | Franklin | 44.57961, -68.13442 |  |  | not found in OpenStreetMap |  |
| Brunswick Rec Center & MARC | Brunswick | 43.8936, -69.92783 |  |  | not found in OpenStreetMap |  |
| Payson Park Playground & Splash Pad | Portland | 43.6801, -70.2656 |  |  | not found in OpenStreetMap |  |
| Camden Skate Park | Camden | 44.21017, -69.06997 |  |  | not found in OpenStreetMap |  |
| Williams Park & Skate Park | Augusta | 44.3211, -69.76383 |  |  | not found in OpenStreetMap |  |
| Fabbri Picnic Area (Acadia) | Bar Harbor | 44.3144, -68.19521 |  |  | not found in OpenStreetMap |  |
| Bear Brook Picnic Area (Acadia) | Bar Harbor | 44.36079, -68.19885 |  |  | not found in OpenStreetMap |  |
| Seawall Picnic Area (Acadia) | Southwest Harbor | 44.23801, -68.302 |  |  | not found in OpenStreetMap |  |
| Delta Dental Park at Hadlock Field | Portland | 43.65678, -70.27823 |  |  | not found in OpenStreetMap |  |
| Harold Alfond Sports Arena | Orono | 44.90433, -68.67343 |  |  | not found in OpenStreetMap |  |
| USM Ice Arena (Huskies hockey) | Gorham | 43.7014, -70.463 |  |  | not found in OpenStreetMap |  |
| Harold Alfond Athletics and Recreation Center | Waterville | 44.52537, -69.66346 |  |  | not found in OpenStreetMap |  |
| William P. Newman Gymnasium | Bangor | 44.82533, -68.79543 |  |  | not found in OpenStreetMap |  |
| Reiche Community Pool (Hap Frank Pool) | Portland | 43.65019, -70.26692 |  |  | not found in OpenStreetMap |  |
| Richards Community Pool | Cape Elizabeth | 43.59136, -70.23033 |  |  | not found in OpenStreetMap |  |
| Y Health Club & Spa (YMCA of Auburn-Lewiston) | Lewiston | 44.06419, -70.15578 |  |  | not found in OpenStreetMap |  |
| Down East Family YMCA, Lawrence Center | Blue Hill | 44.40615, -68.59883 |  |  | not found in OpenStreetMap |  |
| Gentile Hall Pool, University of Maine at Presque Isle | Presque Isle | 46.67163, -68.01891 |  |  | not found in OpenStreetMap |  |
| Orono Winter Farmers' Market | Orono | 44.8826, -68.6759 |  |  | not found in OpenStreetMap |  |
| Freeport Farmers Market | Freeport | 43.8563, -70.1008 |  |  | not found in OpenStreetMap |  |
| Camden Farmers' Market | Camden | 44.2154, -69.0769 |  |  | not found in OpenStreetMap |  |
| Orono Farmers' Market | Orono | 44.9051, -68.6748 |  |  | not found in OpenStreetMap |  |
| Bangor Farmers' Market | Bangor | 44.8045, -68.7717 |  |  | not found in OpenStreetMap |  |
| Blue Hill Farmers' Market | Blue Hill | 44.4292, -68.5729 |  |  | not found in OpenStreetMap |  |
| Kittery Community Market | Kittery | 43.0904, -70.7355 |  |  | not found in OpenStreetMap |  |
| Eden Farmers' Market | Bar Harbor | 44.3831, -68.2042 |  |  | not found in OpenStreetMap |  |
| Northeast Harbor Farmers' Market | Mount Desert | 44.2949, -68.2864 |  |  | not found in OpenStreetMap |  |
| Norway Farmers' Market at the Alan Day Community Garden | Norway | 44.2164, -70.5441 |  |  | not found in OpenStreetMap |  |
| Windham Farmers' Market | Windham | 43.8283, -70.4338 |  |  | not found in OpenStreetMap |  |
| Houlton Community Market | Houlton | 46.1258, -67.8405 |  |  | not found in OpenStreetMap |  |
| Kennebunk Farmers' Market | Kennebunk | 43.3875, -70.5415 |  |  | not found in OpenStreetMap |  |
| Cumberland Farmers' Market | Cumberland | 43.7893, -70.2452 |  |  | not found in OpenStreetMap |  |
| Falmouth Farmers' Market | Falmouth | 43.7205, -70.2368 |  |  | not found in OpenStreetMap |  |
| Sanford Farmers' Market | Sanford | 43.4381, -70.775 |  |  | not found in OpenStreetMap |  |
| Portland Fine Craft Show | Portland | 43.6599, -70.2545 |  |  | not found in OpenStreetMap |  |
| Guild Fine Craft Show: Mount Desert Island | Bar Harbor | 44.3941, -68.22 |  |  | not found in OpenStreetMap |  |
| Guild Fine Craft Show: Brunswick | Brunswick | 43.9193, -69.9676 |  |  | not found in OpenStreetMap |  |
| Cumberland Fairgrounds | Cumberland | 43.8114, -70.2892 |  |  | not found in OpenStreetMap |  |
| Common Ground Education Center (Common Ground Country Fair) | Unity | 44.5899, -69.2893 |  |  | not found in OpenStreetMap |  |
| Litchfield Fairgrounds | Litchfield | 44.1532, -69.9426 |  |  | not found in OpenStreetMap |  |
| Piscataquis Valley Fairgrounds | Dover-Foxcroft | 45.189, -69.2165 |  |  | not found in OpenStreetMap |  |
| Waterford World's Fairgrounds | Waterford | 44.2296, -70.7709 |  |  | not found in OpenStreetMap |  |
| Pittston Fairgrounds | Pittston | 44.181, -69.6801 |  |  | not found in OpenStreetMap |  |

## Central Alberta: 133 to check

| Place | Town | Pin now | Suggested | Off by | Why not moved | Found as |
|---|---|---|---|---|---|---|
| Ellis Nature Centre (Ellis Bird Farm) | Lacombe County | 52.3586, -113.574 | 52.39039, -113.78237 | 14.6 km | only a loose match (address) | address '39502 Range Rd, Lacombe County' (openstreetmap.org/node/1557965311) |
| Ellis Nature Centre Volunteers | Lacombe County | 52.3586, -113.574 | 52.39039, -113.78237 | 14.6 km | only a loose match (address) | address '39502 Range Rd, Lacombe County' (openstreetmap.org/node/1557965311) |
| Lois Hole Centennial Provincial Park (Big Lake) | St. Albert | 53.60829, -113.65148 | 53.60987, -113.7842 | 8.8 km | would move 8.8 km | parking for 'Lois Hole Centennial Provincial Park' (openstreetmap.org/way/1283373803) |
| Ann & Sandy Cross Conservation Area | Foothills County | 50.8958, -114.1394 | 50.8776, -114.2334 | 6.9 km | would move 6.9 km | parking for 'Ann & Sandy Cross Conservation Area' (openstreetmap.org/way/505199035) |
| Dickson Store Museum | Dickson | 52.0503, -114.2167 | 52.05944, -114.30995 | 6.5 km | only a loose match (address) | address '1928 2 Avenue, Dickson' (openstreetmap.org/way/31920870) |
| Elk Island National Park | Strathcona County | 53.578, -112.8355 | 53.6183, -112.87495 | 5.2 km | would move 5.2 km | parking for 'Elk Island National Park' (openstreetmap.org/way/115582417) |
| Woody's Spray Park | Red Deer | 52.2868, -113.832 | 52.28839, -113.76242 | 4.7 km | only a loose match (address) | address '6175 67 Street, Red Deer' (openstreetmap.org/way/478038120) |
| Rocky Mountain House Museum | Rocky Mountain House | 52.3793, -114.9145 | 52.36144, -114.97051 | 4.3 km | would move 4.3 km | feature 'Rocky Mountain House National Historic Site Visitor Centre' (centre) (openstreetmap.org/way/222815530) |
| Alberta Central Railway Museum | Wetaskiwin | 52.92, -113.29 | 52.88203, -113.29718 | 4.3 km | would move 4.3 km | feature 'Alberta Central Railway Museum' (centre) (openstreetmap.org/way/441092441) |
| Stephansson House Provincial Historic Site | Markerville | 52.1446, -114.1928 | 52.12273, -114.14336 | 4.2 km | only a loose match (address) | address '2230 Twp Rd, Markerville' (openstreetmap.org/way/26987552) |
| Gleniffer Reservoir Provincial Recreation Area | Dickson | 52.02, -114.215 | 52.05481, -114.21151 | 3.9 km | would move 3.9 km | parking for 'Gleniffer Reservoir Provincial Recreation Area' (openstreetmap.org/way/1535024070) |
| Co-Operators Play Zone Spray Park (Pogadl Park) | Sylvan Lake | 52.28772, -114.1306 | 52.29012, -114.08698 | 3.0 km | only a loose match (address) | address '6301 Memorial Trail, Sylvan Lake' (openstreetmap.org/way/299123639) |
| Siffleur Falls Trail (Kootenay Plains Ecological Reserve) | Clearwater County | 52.05161, -116.4124 | 52.03821, -116.37872 | 2.7 km | would move 2.7 km | feature 'Siffleur Falls' (centre) (openstreetmap.org/node/2861235211) |
| ACA At-Home Red Deer (Airdrie Christian Academy) | Red Deer | 52.2668, -113.8271 | 52.28935, -113.83297 | 2.5 km | only a loose match (osm) | feature 'Red Deer Funeral Home' (centre) (openstreetmap.org/node/9699430013) |
| Stettler Town & Country Museum | Stettler | 52.31975, -112.7301 | 52.31803, -112.69501 | 2.4 km | only a loose match (address) | address '6502 44 Ave, Stettler' (openstreetmap.org/way/45823567) |
| Rotary Park Inclusive Playground & Toboggan Hill | Olds | 51.80162, -114.13946 | 51.78416, -114.14344 | 2.0 km | only a loose match (address) | address '3901 70 Ave, Olds' (openstreetmap.org/way/4768538) |
| Ukrainian Cultural Heritage Village | Lamont County | 53.5779, -112.7796 | 53.56565, -112.79762 | 1.8 km | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Ukrainian Cultural Heritage Village' (centre) (openstreetmap.org/way/295733706) |
| Danish Canadian National Museum | Dickson | 52.03512, -114.31115 | 52.05022, -114.3121 | 1.7 km | only a loose match (address) | address '35544 Range Rd, Dickson' (openstreetmap.org/node/8807836985) |
| Leduc Recreation Centre (Woodbend Dental Aquatic Centre) | Leduc | 53.25708, -113.52714 | 53.26187, -113.55062 | 1.6 km | name only partly matches | parking for 'Leduc Public Library' (openstreetmap.org/way/660722207) |
| Star Mine Suspension Bridge | Rosedale | 51.429, -112.629 | 51.42005, -112.6145 | 1.4 km | only a loose match (search) | search 'Star Mine Suspension Bridge, Rosedale, Drumheller, Alberta, T0J 0Y9, Canada' (openstreetmap.org/way/68675030) |
| Fish Creek Provincial Park – Bow Valley Ranch | Calgary | 50.9218, -114.0128 | 50.91036, -114.02148 | 1.4 km | only a loose match (address) | address '15979 Bow Bottom Trail, Calgary' (openstreetmap.org/way/147576628) |
| Red Deer Memorial Centre | Red Deer | 52.27769, -113.79626 | 52.26825, -113.80987 | 1.4 km | name only partly matches | feature 'Red Deer Public Library' (centre) (openstreetmap.org/way/474086890) |
| Okotoks Erratic – Big Rock | Okotoks | 50.693, -114.073 | 50.70366, -114.07772 | 1.2 km | nearest car park is 279 m from the place: may not serve it | parking for 'Okotoks Erratic' (openstreetmap.org/way/182118791) |
| Abbey Centre Indoor Play Space | Blackfalds | 52.37908, -113.7759 | 52.38296, -113.79202 | 1.2 km | only a loose match (address) | address '4500 Womacks Rd, Blackfalds' (openstreetmap.org/way/142439259) |
| Camrose Heritage Railway Station & Park | Camrose | 53.0085, -112.8258 | 53.01546, -112.81549 | 1.0 km | only a loose match (address) | address '4407 47 Ave, Camrose' (openstreetmap.org/way/1024841721) |
| Camrose Christmas Bird Count (Battle River Watershed Alliance) | Camrose | 53.0085, -112.8258 | 53.01546, -112.81549 | 1.0 km | only a loose match (address) | address '4407 47 Ave, Camrose' (openstreetmap.org/way/1024841721) |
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

## North Jersey: 62 to check

| Place | Town | Pin now | Suggested | Off by | Why not moved | Found as |
|---|---|---|---|---|---|---|
| Goldfish Swim School Wayne | Wayne | 40.93872, -74.27 | 41.01195, -74.16725 | 11.9 km | would move 11.9 km | parking for 'Goldfish Swim School' (openstreetmap.org/way/731905568) |
| Palisades Interstate Park (State Line Lookout) | Alpine | 40.98875, -73.907 | 40.93087, -73.92692 | 6.7 km | would move 6.7 km | parking for 'Palisades Interstate Park' (openstreetmap.org/way/292745600) |
| Warwick Valley Farmers Market | Warwick | 41.2577, -74.3585 | 41.23174, -74.42225 | 6.1 km | only a loose match (address) | address 'NY, Warwick' (openstreetmap.org/way/1210835089) |
| Wallkill River National Wildlife Refuge | Vernon | 41.20084, -74.5652 | 41.21891, -74.60981 | 4.2 km | would move 4.2 km | feature 'Wallkill River National Wildlife Refuge' (centre) (openstreetmap.org/relation/11015287) |
| High Point State Park | Wantage | 41.3056, -74.67144 | 41.27305, -74.67732 | 3.7 km | would move 3.7 km | feature 'High Point State Park' (centre) (openstreetmap.org/relation/144422) |
| Jenny Jump State Forest | Hope | 40.91336, -74.92215 | 40.88597, -74.93752 | 3.3 km | would move 3.3 km | feature 'Jenny Jump State Forest' (centre) (openstreetmap.org/relation/8526989) |
| Sterling Forest State Park | Tuxedo | 41.19834, -74.25616 | 41.21829, -74.2375 | 2.7 km | would move 2.7 km | feature 'Sterling Forest State Park' (centre) (openstreetmap.org/relation/6437484) |
| Tenafly Nature Center | Tenafly | 40.92196, -73.94035 | 40.92856, -73.97074 | 2.7 km | would move 2.7 km | parking for 'Tenafly Public Library' (openstreetmap.org/way/1152231984) |
| Fosterfields Living Historical Farm | Morristown | 40.7787, -74.5008 | 40.80231, -74.5051 | 2.7 km | would move 2.7 km | parking for 'Fosterfields Living Historical Farm' (openstreetmap.org/way/1358288568) |
| Bedminster Farmers Market | Bedminster | 40.6648, -74.6459 | 40.65424, -74.6634 | 1.9 km | only a loose match (address) | address '3055 River Road, Bedminster' (openstreetmap.org/way/271366895) |
| Palisades Interstate Park (Alpine Picnic Area) | Alpine | 40.94512, -73.91901 | 40.93087, -73.92692 | 1.7 km | the listing names a spot inside a bigger place; the lot found may be a different one | parking for 'Palisades Interstate Park' (openstreetmap.org/way/292745600) |
| Stickley Museum at Craftsman Farms | Morris Plains | 40.8509, -74.4659 | 40.85722, -74.48098 | 1.4 km | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'The Stickley Museum at Craftsman Farms' (centre) (openstreetmap.org/way/39848900) |
| Long Pond Ironworks State Park | Hewitt | 41.14102, -74.309 | 41.14447, -74.3247 | 1.4 km | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Long Pond Ironworks State Park' (centre) (openstreetmap.org/relation/8472098) |
| Pyramid Mountain Natural Historic Area | Montville | 40.94673, -74.38828 | 40.95082, -74.37409 | 1.3 km | no car park, trailhead or entrance mapped, and the place is too big to pin at its centre | feature 'Pyramid Mountain Natural Historic Area' (centre) (openstreetmap.org/relation/12488169) |
| Columbia Trail (Long Valley) | Long Valley | 40.79477, -74.77027 | 40.78676, -74.78109 | 1.3 km | the listing names a spot inside a bigger place; the lot found may be a different one | parking 'Columbia Trail Parking' for 'Columbia Trail Parking' (openstreetmap.org/way/675483218) |
| Harriman State Park (Lake Welch Beach) | Stony Point | 41.23079, -74.08594 | 41.22298, -74.09291 | 1.0 km | the listing names a spot inside a bigger place; the lot found may be a different one | parking for 'Harriman State Park' (openstreetmap.org/node/774754953) |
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
