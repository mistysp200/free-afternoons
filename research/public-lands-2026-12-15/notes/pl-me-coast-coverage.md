# me-coast gap check: coverage

Method: for each organization, took its published preserve list (website list page or sitemap), grepped each name in existing-maine.txt and other pl-*-places.json, read the own page of each name not found, and added only road-reachable, family-suitable ones.

## Maine Coast Heritage Trust (all coastal counties)
- List source: https://www.mcht.org/preserve-sitemap.xml (86 preserve pages; the regional "explore" pages load more by script). MCHT says 165+ lands; the rest have no public preserve page.
- On list: 86. Many are boat-only islands (Ash, Battle, Big Babson, Black, Calderwood, Clapboard Island East, Elizabeth Noyce/Louds, Flat & Ned, Folly, Great Gott, Head Harbor, High, Hog, Jed's, Little Whaleboat, Whaleboat, The Goslings, Malaga, Marshall, Merchant Row, Monroe, Pond Island x2, Saddleback, Sheep, Shabbit, Stave, Thomas, Tinker, West Sister, Bear, Black & Little Black, Ram, Treat).
- Already in existing-maine.txt (mainland/ferry ones): Cousins River Fields & Marsh, Woodward Point, Aldermere Farm, Bamford, Clark Island, Erickson Fields, Harriman Point, Mount Waldo, Weskeag, Witherle Woods, Basin (Vinalhaven), Huber, Bailey's Mistake, Bog Brook Cove, Boot Head, Eastern Knubble, Frank E. Woodworth, Hamilton Cove, Lincoln Cove, Long Point, Loring Cove, Matthews Island, Meserve Head, Milbridge Commons, Rocky Lake, Seaduck Point, Sipp Bay, Babson Creek, Back Cove, Blue Horizons, Cranberry Shores, Forbes Pond, Frenchboro, Kelley Farm, Kittredge Brook Forest, Noah's Ballast, Old Pond, Preble Cove, Schoodic Forest, Stone Barn Farm, Buckle Island Harbor.
- Added (4): Lampson (Castine), Rene Henderson (Castine), Lookout Rock (Brooksville), Tills Point (Penobscot).
- Skipped: Lanes Island (boat only), Ned's Point (Friendship Long Island, boat only), Pilot Point (page says boat only), Mitchell Marsh (boat only), Hickey Island (boat only), Pinkham Island (boat/tide only, no trails). Morse Cove -> maybe (no trail described).

## Great Works Regional Land Trust (York County)
- List: https://gwrlt.org/conservation-areas/ (22 areas).
- Already listed (21): all except Tidal Waters Conservation Area.
- Added: 0. Skipped: Tidal Waters Conservation Area (no preserve page on the list).

## York Land Trust (York, Ogunquit)
- List: https://yorklandtrust.org/?p=6781 (8 public-access preserves).
- Already listed (6): Fuller Forest, Highland Farm, Hilton-Winn, Lafcadio's Woods, Near Point, Smelt Brook. (Mount Agamenticus summit also live.)
- Added (1): McFeely Preserve (Ogunquit), pin from page.
- Skipped: McIntire Highlands (page says parking currently unavailable; walk/bike in only) -> maybe.

## Kennebunk Land Trust
- List: https://kennebunklandtrust.org/trails/ (14 public trail preserves).
- Already listed: all 14 (Kennebunk Plains WMA, Alewive Woods, Clark, Mousam River Wildlife Sanctuary, Sea Road, Wonder Brook, Secret Garden, Butler, Madelyn Marx, Oxbow, For All Forever, Hope Woods, Strawberry Island, Tributary).
- Added: 0.

## Kennebunkport Conservation Trust
- List: https://www.kporttrust.org/explore (11 places + Todd's Trail in menu).
- Already listed: Emmons Preserve, Edwin L. Smith, Tyler Brook, Meadow Woods, Goose Rocks Beach, Grist Mill Property, James Woods.
- Added: 0.
- Skipped: Goat Island Light (boat only); Cape Porpoise Islands (boat, or Vaughn Island by wading at low tide -> maybe); Labyrinth and Todd's Trail (part of Emmons Preserve, already live); Ganny's Garden (memorial garden, not a preserve).

## Saco Valley Land Trust (Saco, Biddeford, Buxton)
- List: https://www.sacovalleylandtrust.org/properties-3/ (18 shown on page 1; mostly easements/donated lots with no trail info: Apple Ridge, Boston Lot, Carll Easement, Chappell Easement, Chretien x2, Cranberry Marsh North (farmed easement), Davis Farm, Gannon, Garnache, Great Cranberry Marsh, Hamm Farm, Heath, Hidden Fields, Huff, Hutchins, Land Stewards, Libby Farm). Page 2 not reached.
- Already listed: Saco Heath Preserve (TNC), Saco Bay Trails system (Horton Woods, Cascade Falls, Mary Merrill, etc.).
- Added (1): Moses Woodman Preserve (Buxton).
- Skipped: the easement/lot entries above (no public trail described).

## Scarborough Land Trust (+ Scarborough town trails page)
- Lists: https://scarboroughlandtrust.org/about/slt-conserved-lands (9 trail preserves + lots/easements) and https://www.scarboroughmaine.org/departments/community-services/beaches-parks-trails/trails (12).
- Already listed: Blue Point, Broadturn Farm, Fuller Farm, Blue Heron, Hemlock Grove, Libby River, Pleasant Hill, Sewell Woods, Warren Woods, Scarborough River Wildlife Sanctuary, Scarborough Marsh Audubon Center.
- Added (1): Eastern Trail across Scarborough Marsh (pin unconfirmed).
- Skipped: SLT lots/easements with no trail info (Cumberland Way, Gorham Road, Joss Hill Road, Kirkwood Road, Old Colony Lane, Pin Tail Point, Trapper John, Marion Jordan Road, Stoney Creek, Winslow Homer Studio, partner farms). Not reached (town parks with trails, lower priority): Hunnewell Hill, Willey Recreation Area, Springbrook Park.

## Cape Elizabeth Land Trust
- List: https://capelandtrust.org/properties-trails (13 trail properties + 2 farm easements).
- Already listed: Robinson Woods, Dyer-Hutchinson, Great Pond, Runaway Farm, Stonegate, Trundy Point, Winnick Woods & Cross Hill, Spurwink Trail/Town Farm (as Town Farm and Pollack Brook Trails), Gull Crest, Old Farm Christmas Place.
- Added: 0.
- Skipped: Chapel Woods (0.23-mile connector on church land, part of Cross Town Trail); Cross Town Trail (8-mile link between places already listed: Fort Williams, Robinson Woods, Gull Crest, Great Pond, Kettle Cove); Willow Brook (0.2-mile path linking to Gull Crest -> maybe); Davis Parcel (not fetched; small parcel on the Cross Town Trail); Maxwell Farm/Dyer Field (farm easement).

## South Portland Land Trust
- List: https://www.southportlandlandtrust.org/trails (15 trails + 2 maps).
- Already listed: Clark's Pond Trail, Greenbelt Walkway, Hinckley Park, Long Creek Trail, Spring Point Shoreway, Thomas Knight Park (+ Petrlik Conservation Area, Mill Creek Park, Bug Light).
- Added (3): Trout Brook Nature Preserve (pin from Maine Trail Finder), Dow's Woods Nature Preserve, Mill Cove Boardwalk.
- Skipped: Red Brook Trail (short spur of Clark's Pond Trail); Armory Trail, Casco Bay Bridge path, Veterans Memorial Bridge/Main St paths, Mt Vernon Street Trail, South Branch Trail (urban connectors/bridge paths, not destinations; not fetched).

## Portland Trails (Portland)
- List: https://www.trails.org/our-trails/trail-list/ loads by script and could not be read; checked known Portland Trails destinations by name instead.
- Already listed: Back Cove, Baxter Woods, Capisic Pond Park, Fore River Sanctuary/Jewell Falls, Fore River Trail, Stroudwater Trail, Presumpscot River Preserve (incl. Oat Nuts Park per Maine Trail Finder), Mill Brook, Pride Preserve, Riverton Rail Trail, Riverton Trolley Park, Eastern Promenade, Peaks Island Back Shore, Rivermeadow.
- Added (1): Evergreen Cemetery Woods and Ponds (pin from Maine Trail Finder).
- Not reached: full Portland Trails list (Bayside Trail, Canco Woods, University Park and other neighborhood trails were not checked against an official list).

## Falmouth Land Trust (Falmouth)
- List: https://falmouthlandtrust.org/explore (property list is in a script map, not readable); used the Cross Falmouth Trail page and known property pages.
- Already listed: Blackstrap Hill, Falmouth Nature Preserve, Hadlock Community Forest, North Falmouth Community Forest, Pine Grove, Pleasant Hill Woods, River Point, Suckfish Brook, Tidewater Farm, Underwood Springs, Woods Road Community Forest, Falmouth Community Park, Morrill-Stillings, Gilsland Farm (Audubon), Presumpscot Falls/Walton Park, Mackworth Island.
- Added (1): Falmouth Town Forest (Winn Road).

## Presumpscot Regional Land Trust (Gorham, Windham, Westbrook, Standish)
- List: https://www.prlt.org/preserves-trails (18).
- Already listed: Black Brook, Cummings, Deer Woods, Frazier, Gambo, Hawkes, Little River, Lowell Preserve and East Windham CA (both now Windham Community Forest; listed as Lowell Farm and Atherton Hill trailheads; Lowell pin matches exactly), Mill Brook Preserve, Nelson, Pride, Randall Orchards, Rivermeadow, Steep Falls Village.
- Added (1): Mill Brook Preserve South (Westbrook; separate downtown trailhead, pin from page).
- Skipped: Meadowland Preserve (0.1-mile connector at end of Joseph Drive, 3 acres).

## Royal River Conservation Trust (Yarmouth, North Yarmouth, Pownal, New Gloucester, Cumberland)
- List: https://www.rrct.org/explore (11 featured).
- Already listed: Riverfront Woods, Rines Forest, Elmwood Trails, Littlejohn Island, Dunn's Depot, Tryon Mountain (Bradbury-Pineland Corridor), LongWoods, Mèmak, Knight's Pond, Intervale Preserve (+ Pisgah Hill, Pineland Public Land, Chandler Brook).
- Added: 0. Skipped: Carley-Grant (CCLT page: no maintained trails, no parking).

## Chebeague & Cumberland Land Trust / Cumberland town lands
- List: https://www.ccltmaine.org/all-properties (33).
- Already listed: Broad Cove Reserve, Bruce Hill, Deer Point, Farwell Forest, Gray Path, Greely Woods, Higgins Farm Beach, The Hook, Knight's Pond, Littlefield Woods, LongWoods, Rines Forest, Rock Ridge, Sanford's Pond, Waterfall Trail; town lands Cumberland Town Forest, Twin Brook Recreation Area.
- Added: 0.
- Skipped: Carley-Grant (no trails); Watson Woods (trails under construction -> maybe); islands Basket, Ministerial, Stockman (boat only); easements/farms Read Family Farm, Spring Brook Farm, Meetinghouse Farm, Jessie Bullens-Crewe, Berkovich.
- Not reached (fetch budget hit a shared rate limit): Frog Pond & Salamander Swamp (Cumberland), Chandler Preserve, Curit, Belvin, Hamilton Durgin Woods, Hayden Hill, Rose's Point, The Sheep Pasture (Chebeague Island).

## Freeport Conservation Trust (Freeport)
- List: https://freeportconservationtrust.org/all-trails (22 FCT trails, 10 other trails, 2 networks).
- Already listed: East Freeport Trail Network (Mitchell Ledge, Kelsey Brook, Brimstone, Moose Crossing, Gibby's, Jackman), South Freeport network (Bliss Woods, Stonewood, Sayles Field, Ridge Trail), Field Estuary, Powell Point, River's Edge (Cousins River Trail), Walsh, Mast Landing, Florida Lake, Hedgehog Mountain, Hidden Pond, Pettengill Farm, Quarry Woods, Wolfe's Neck Woods SP, Wolfe's Neck Center, Winslow Park.
- Added (5): Leon Gorman Park (pin from page), Frost Gully Woods (pin from page), Calderwood Preserve (accessible coastal trail), Harvey Brook, Rachel's Cove.
- Skipped: Whippoorwill Woods (connector between Brewer Woods and Wolfe's Neck Center trails, no trailhead parking given).
- Not reached (fetch limit): Brewer Woods, Simpson Woods, Mill Stream Landing.

## Harpswell Heritage Land Trust (Harpswell)
- List: https://hhltmaine.org/get-outdoors/ (27).
- Already listed: Tondreau, Cliff Trail, Curtis Farm, Devil's Back, Giant's Stairs, Hackett & Minot, Houghton Graves, Johnson Field, Little Ponds, Long Reach, Mitchell Field, Otter Brook, Potts Point, Schiller Coastal Studies Center, Skolfield Shores, Stover's Point, Widgeon Cove, Wilson's Cove.
- Added: 0.
- Skipped: Strawberry Creek (page: boat only), Doughty Point and Island (page: no land access); Crow Island, Little Yarmouth Island, White Island, The Goslings, Whaleboat Island (islands, boat only); Birch Island South and Norton Preserve on Birch Island (not read; Birch Island preserves - access not confirmed).

## Brunswick-Topsham Land Trust (Brunswick, Topsham)
- List: https://www.btlt.org/conserved-properties/ (45 properties; 19 with public access).
- Already listed: Chase Reserve, Crystal Spring Farm, Maquoit Bay Conservation Land, Neptune Woods, Skolfield Preserve, Woodward Cove, Woodward Point, Androscoggin Woods, Bradley Pond Farm, Cathance River Nature Preserve (incl. Rogers Property), Head of Tide Park, Hideaway Farm, Tarbox, Town Landing Trail (Smart Property). Also live/waiting: Kate Furbish, Cox Pinnacle, Coffin's Ice Pond, Fitzgerald Rec & Conservation Area, Brunswick Landing trails.
- Added: 0.
- Skipped: 250th Park (small in-town park with paths -> maybe); Little River Preserve, Topsham (footpath; no page -> maybe); Cow Island and Muddy River Property (canoe/water access only); the rest are private easements/farms with no public access.

## Kennebec Estuary Land Trust (Bath, Bowdoinham, Georgetown, West Bath, Westport Island, Woolwich)
- List: https://kennebecestuary.org/land (14).
- Already listed: all 14 (Thorne Head, Sewall Woods, Lilly Pond, Whiskeag Trail, Red Rose, Center Point, Higgins Mtn, Morse Pond, Weber Kelly, Green Point, Beaver Pond, Bonyun, Segerstrom, Merrymeeting Fields).
- Added: 0.

## Boothbay Region Land Trust (Boothbay, Boothbay Harbor, Southport, Edgecomb)
- List: https://www.bbrlt.org "Preserves to Explore" (21).
- Already listed: Colby, Cross River, Gregory Trail, Hendricks Head, Linekin & Burley, Lobster Cove Meadow, Autumn View & Appalachee, Oak Point Farm, Ocean Point, Ovens Mouth, Penny Lake, Pine Tree, Porter, River~Link, Saunders, Schoolhouse Pond, Singing Meadows, Zak (+ Knickercane Island Park, Grimes Cove).
- Added: 0.
- Skipped: Damariscove Island, Indiantown Island, Spectacle Island (islands reached by boat); Roberts Wharf (listed with Porter; not a separate trail destination).

## Coastal Rivers Conservation Trust (Damariscotta, Newcastle, Bristol, South Bristol, Bremen, Waldoboro, Edgecomb)
- List: https://www.coastalrivers.org/trails/ (30).
- Already listed: 28 of 30 (all but the two below).
- Added: 0.
- Skipped: Stratton Island (island); Library Park, South Bristol (small village park listed as a trail; not read -> maybe).

## Midcoast Conservancy (Lincoln, Knox, Waldo)
- List: https://www.midcoastconservancy.org/preserves (5 groups). Read: Sheepscot Headwaters (3) and Medomak Valley (9).
- Already listed: Hills to Sea Trail (3 sections), Sheepscot Headwaters Preserve, Burkett Mill, Clarry Hill, Geele Farm, Goose River Peace Corps, Martin Point, MVLT Founders, Peters Pond, Riverbrook, Hidden Valley Nature Center (+ Bog Brook Trails, Maguire, Marr's Ridge, Stetser, West Branch, Davis Stream, Whitefield Salmon, Trout Brook, Bass Falls, Happy Farm).
- Added: 0.
- Not reached (fetch limit): Bolen Hill trails and Berger Preserve pages (both not in existing -> maybe); Sheepscot Valley and Damariscotta Lake group pages (existing list already has many Whitefield, Alna, Jefferson preserves).

## Georges River Land Trust (Knox, west Waldo, Waldoboro)
- List: https://www.georgesriver.org/trails-and-preserves (40 incl. town trails and Georges Highland Path).
- Already listed: Appleton Preserve/Magog Falls, Cross Cushing, Ash Point, Gibson, Haystack Mountain, Jack Baker Woods, Langlais Art Preserve, Olson Field, Pleasant Point, Pool, Riverview Hayfields, Rockland Bog Preserve and Overlook, Weskeag Headlands, Trolley Marsh, Fort Point and Robinson Trails, Meadow Brook, Plaisted, St. George Town Forest, Thomaston Town Forest, Pleasant Mountain, Ragged Mountain, Spruce Mountain, Bald Mountain (Camden), Clarry Hill; Frye Mountain is in pl-me-state.
- Added: 0.
- Skipped: Sennebec Hill (page: no trails), Alford Brook (page: no official trails yet), Riverbend (page: no trails, river access only), Roaring Spout (no public parking -> maybe), Tommy's Island, Quigg Island, 100 Acre Island (islands).
- Not reached (fetch limit): Brown Family Preserve (no page link), Eagles Way (Warren), Hall Preserve (Appleton), Stickney Preserve (Union), Frye Headwaters Trail (Montville), Porter Preserve (Union/Searsmont).

## Coastal Mountains Land Trust (Camden, Rockport, Hope, Lincolnville, Northport, Belfast, Swanville, Searsport, Stockton Springs, Prospect)
- List: https://www.coastalmountains.org/?p=15 (25).
- Already listed: Beech Hill, Sides, Harkness, Simonton Quarry, Ragged Mountain, Bald Mountain, Hodson, Hatchet Mountain, Fernald's Neck, Murray (Ducktrap Park), Ducktrap River, St. Clair, Newman, Mount Percival, McLellan-Poor, Stephenson, Stover, Head of Tide, Meadow Brook, Long Cove Headwaters, Main Stream, Penobscot Shore.
- Added: 0.
- Skipped: Beauchamp Point (page: water access only, no parking), McPheters (page: no trail; 500-ft walk from Bog Bridge boat access lot -> maybe).
- Not reached: Littlefield (Belfast; link is a bit.ly redirect), Young's Neck (named only in hunting section).

## Blue Hill Heritage Trust (Blue Hill, Brooklin, Brooksville, Castine, Penobscot, Sedgwick, Surry)
- List: trail-map list of 18 (via a directory page, used as a lead; official site bluehillheritagetrust.org not reached).
- Already listed: Blue Hill Mountain, Carter, Cooper Farm at Caterpillar Hill, Ferry Landing, Furth/Talalay, Greenbie, Hatch Cove, Hundred Acre Wood, John B. Mountain, Kingdom Woods, Patten Stream, Peters Brook & Penny's, Snow Natural Area, Snow's Cove, Weinland, Heart of Blue Hill Trails (South Street to Parker Point is part of this network per Maine Trail Finder title), plus Wallamatogus Mt, Meadow Brook-Mill Stream, Surry Forest, Meadowbrook Forest, Bluff Head.
- Added: 0.
- Skipped: Bagaduce River Access and Salt Pond Access (water access points -> maybe).

## Frenchman Bay Conservancy (Hancock, Sullivan, Sorrento, Gouldsboro, Ellsworth, Lamoine, Franklin)
- Official list not read (fetch limit). Checked by name: Corea Heath, Day Ridges, Frances B. Wood, Baker Hill, Little Tunk Pond, Long Ledges, Schoodic Bog, Schoodic Connector, Tidal Falls, Taft Point, Jordan Homestead, Sojourn Point, Frenchman Bay Community Forest, Salt Pond (Hancock Point), Old Pond/Kilkenny Cove, Simon Trail are all already in existing-maine.txt.
- Added: 0. Not reached: FBC's full list (frenchmanbay.org) to confirm nothing else is missing.

## Island Heritage Trust (Deer Isle, Stonington)
- Not fetched (fetch limit). By name, existing already has Barred Island, Carrying Place, Church Land, Crockett Cove Woods, Crystal Cove, Edgar Tennis, Lily Pond Park, Lisa Tolman Wotton, Pine Hill, Reach Beach, Scott's Landing, Settlement Quarry, Shore Acres, Causeway Beach.

## Downeast Coastal Conservancy, Cobscook Bay and Quoddy region trusts (Washington County coast)
- Not reached (fetch limit). MCHT's Washington County preserves were checked (all mainland ones already listed). Existing list already has many DCC/Quoddy places (Addison Marsh, Ingersoll Point, Pigeon Hill, Redmond's Creek, Spragues Falls, Tide Mill Creek, Pleasant River Community Forest, Sipayik Trail, etc.). A full DCC preserve-list check is still owed.

## Not reached overall
- Loon Echo Land Trust (Bridgton/Sebago area, Cumberland inland): not checked this pass.
- Midcoast Conservancy Sheepscot Valley and Damariscotta Lake group pages; GRLT small preserves (Eagles Way, Hall, Stickney, Porter, Frye Headwaters); CCLT Chebeague small preserves; FCT Brewer Woods, Simpson Woods, Mill Stream Landing.
- Reason: the shared WebFetch proxy budget (400/hour across all agents) was exhausted twice; I paced calls and stopped at about 105 fetches.
