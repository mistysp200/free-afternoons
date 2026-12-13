# Family-friendly breweries, cideries and farm taprooms: pass 3 report (2026-12-13)

Rule used: a place goes in the JSON only where its OWN website says kids or families are welcome (kids' menu, play area, games, "family friendly", "kids welcome"). Places whose sites say nothing about kids are on the Maybe list.

**The run stopped early.** The shared WebFetch limit ran out (the proxy said "web-fetch budget for this session is exhausted", shared by every agent) after about 48 fetches and 15 searches. Maine is partly covered, Central Alberta has only a start, and North Jersey was not reached. breweries-nnj.json is an empty array.

## Maine: 7 added (breweries-maine.json)

| Place | Town | Kids' wording on its own site | URL |
|---|---|---|---|
| Maine Beer Company | Freeport | "Guests must be over 21 and present a valid ID unless in the company of parent/guardian." The game-day event page also says "Bring the whole family and pick your favorite board game..." | https://mainebeercompany.com/visit-us/policies ; https://mainebeercompany.com/visit-us/calendar/game-day-with-island-treasure-toys |
| Allagash Brewing Company | Portland | "Fun for the Whole Family"; "This welcoming area was designed for families to enjoy."; "any children remain under the supervision of your party at all times." Also has a nursing nook. | https://www.allagash.com/visit/portland-brewery/port-now-pouring/ |
| Brickyard Hollow New Gloucester | New Gloucester | "the perfect spot for a family gathering"; "Our kids' options" (fire pits, yard games, 9-hole disc golf with discs to borrow) | https://brickyardhollow.com/new-gloucester-brewpub-brewery/ |
| Flight Deck Brewing | Brunswick | "Flight Deck is a family friendly brewery." "Laughing and playing are encouraged, but please make sure to have eyes on your child." The FAQ also lists a kids' menu, high chairs, booster seats, a changing table and colouring pages. | https://www.flightdeckbrewing.com/faqs |
| Ricker Hill Orchards Hard Cider Shop | Turner | "We have something for the whole family to enjoy."; "Perfect for family day trips" (this is about the whole farm, not the cider room) | https://www.rickerhill.com/ |
| Definitive Brewing Company | Portland | "We also offer free juice boxes for kids!"; "Many of our events are all ages and family-friendly." | https://www.definitivebrewing.com/faqs ; https://www.definitivebrewing.com/ |
| Orono Brewing Company | Orono (Bangor area) | A "KIDDOS" menu ($8 cheeseburger, chicken tenders, grilled cheese); "FOOD AVAILABLE ONLY AT ORONO LOCATION." | https://www.oronobrewing.com/ |

Notes for the owner:
- **Maine Beer Company**, the example you named: the site has no kids' menu, play area or "kids welcome" line. It only allows under-21s who are with a parent or guardian, and one event page says "Bring the whole family". It is included with the age rule first in tip and a flag in _note, so you can decide.
- **Ricker Hill** may fit better as a farm listing (pick-your-own, maple shack, farm store) than as a brewery. Its winter hours conflict on the site (Nov-Dec 8-5 in the FAQ, daily 8-6 in the hours box), so it is marked verify.
- **Orono Brewing** is in because of the kids' menu, but the site has no "kids welcome" sentence.
- **Allagash**: the page was a stored copy with an unknown date, so the hours may be seasonal.

### Maine Maybe list
- Brickyard Hollow, Freeport (20 Bow St) and its other locations (Yarmouth, Portland, Biddeford, Ogunquit, Brunswick, Skowhegan, Augusta): brickyardhollow.com. The location pages don't mention kids. Only a 2025 blog post on its own site claims high chairs, kids' menus and "kids eat free Tuesdays" at every location, and the Freeport page doesn't confirm that.
- Funky Bow Brewery, Lyman (York County): funkybowbeer.com wouldn't load (robots error). The Maine Brewers Guild directory marks it "Family Friendly? Yes", but that is not its own site.
- Nonesuch River Brewing, Scarborough: no official site found, only an online-ordering page.
- Fogtown Brewing, Ellsworth (Bar Harbor area): fogtownbrewing.com mentions board games, a dog-friendly beer garden and "the Fogtown Family", but nothing about kids.
- Sea Dog Brewing, Bangor (and other locations): seadogbrewing.com. Its only family wording is "a family dinner". It is a chain restaurant.
- Oxbow Brewing, Newcastle / Oxford / Portland: oxbowbeer.com says nothing about kids, and Newcastle shows closed every day (likely for winter).
- SoMe Brewing, York: somebrewingco.com home page says nothing about kids. Its FAQ page wasn't read.
- Lone Pine Brewing, Portland / Old Orchard Beach: lonepinebrewery.com says nothing about kids.
- Leads from a newspaper list, not checked on their own sites: Austin Street (Portland), Woodland Farms (Kittery, site wouldn't load), Tributary (Kittery), Bissell Brothers, Foulmouthed (South Portland), Island Dog, Corner Point, Birchwood, Goodfire, Gneiss, Rising Tide, Urban Farm Fermentory, York Beach Beer Co., Sebago Brewing (restaurants), Moderation Brewing (Brunswick; its domain shows only a parked placeholder).

### Maine: skipped
- Odd Alewives Farm Brewery, Waldoboro: its site says it closed for good on September 20, 2026.
- Geaghan's Pub, Bangor: a pub, and no official site was found.
- Atlantic Brewing, Bar Harbor: the site returned an empty page.

### Maine areas not reached
Lewiston-Auburn breweries (Side By Each's site wouldn't load; Bear Bones and others not tried), Augusta (Cushnoc: no official site found; Absolem Cider not tried), the Midcoast beyond Brunswick (Sheepscot Valley, Sasanoa, Rock Harbor, Lake St. George), most of York County (Banded, Hidden Cove, Tributary), and Bar Harbor proper.

## Central Alberta: 2 added (breweries-reddeer.json)

| Place | Town | Kids' wording on its own site | URL |
|---|---|---|---|
| Troubled Monk Brewery | Red Deer | "ALWAYS FAMILY FRIENDLY"; "Soda available for kids as well as games and colouring activities." | https://troubledmonk.com/visit-the-brewery/ |
| Establishment Brewing Company | Calgary | "Well-behaved children are welcome if accompanied by well-behaved adults." | https://establishmentbrewing.ca/taproom |

Establishment's site gives two different hour schedules, so it is marked verify and h is null.

### Alberta Maybe list
- Blindman Brewing, Lacombe: blindmanbrewing.com. The home page says nothing about kids. Its taproom menu (PDF) has one item, a cheese plate, described as "Perfect for little ones." That isn't a clear welcome.
- Snake Lake Brewing, Sylvan Lake, and Red Hart Brewing, Red Deer County: their sites wouldn't load (robots errors).
- Calgary leads from a 2021 Family Fun Canada list, not checked because the fetch limit ran out: Annex Ale Project (makes its own soda), Minhas Brewing, Cabin Brewing, Cold Garden, The Dandy Brewing Company, Revival Brewcade, Paddy's BBQ and Brewery, Railyard Brewing, Citizen Brewing.
- Red Deer-area leads from Travel Alberta, not checked: Belly Hop (Red Deer), Sawback (Red Deer), Field & Forge and Dark Woods (Innisfail area), Hawk Tail (Rimbey).

### Alberta areas not reached
Edmonton (none checked), Olds, most of Sylvan Lake and Lacombe, and most of Calgary.

## North Jersey: 0 added (breweries-nnj.json is empty)
Not reached: the fetch limit ran out before this region started. Morris, Passaic, Sussex and northern Bergen and Essex counties all still need the full walk.


Maine Beer Company: removed from breweries-maine.json. Ryan chose to leave it off (Dec 13), since its site only says under-21s are welcome with a parent.
