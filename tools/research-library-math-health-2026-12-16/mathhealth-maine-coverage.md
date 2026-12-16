# Math + Health Ed (Maine) coverage, checked 2026-12-16

Output: mathhealth-maine.json, 26 items: 19 math and 7 health.
- Kinds: 19 tag-existing, 7 program, 0 new-place.
- 15 items carry verify:true. The reasons are below.
- Budget used: about 40 WebSearch and about 80 WebFetch calls, so the budget is used up.

## Method
- LibCal calendars: the per-day list feed (`/ajax/calendar/list?...&date=YYYY-MM-DD`) on each library's own LibCal domain confirmed current December 2026 sessions. These libraries were checked this way: Curtis, Freeport, Patten, Bangor, Blue Hill and Gardiner.
- A direct curl to LibCal was blocked by the proxy, so all reading went through WebFetch.

## Math: what was found
Libraries:
- Freeport LEGO Club: confirmed for Dec 2026.
- Patten Free LEGO Club: weekly on Wednesdays, confirmed Dec 9 2026.
- Blue Hill Youth Chess Club: Thursdays, confirmed Dec 10 2026.
- Gardiner Chess Club: 1st and 3rd Wednesdays through Dec 2026. It is for all ages, not only kids.
- Bangor LEGO Club: confirmed Dec 1 and Dec 15 2026. It is unclear whether it runs weekly.
- Lithgow: monthly chess is confirmed into 2027. LEGO Time is listed only for Dec 21 and Dec 28.
- Topsham Drop-in Legos: on the Dec 2026 page.
- Belfast LEGO Club: monthly, Nov 2026 to Feb 2027. Community Science Explorers is a 4-H group that meets monthly.
- Auburn chess and LEGO: from a stored copy dated Apr 2026.
- Bailey (Winthrop) junior chess: from a stored copy dated Apr 2026.
- Portland Burbank Branch LEGO: from a copy dated Jan 2026.
- Waterville Curious Kids Hour: summer 2026 only.

Museums and centers:
- Maine Discovery Museum STEM Studio: coding and robotics clubs for 2026-27.
- 4-H Science and Engineering Learning Center: open house on Apr 17 2027.
- Southworth Planetarium: shows listed for Dec 2026.
- Children's Museum & Theatre of Maine: MakerSpace and Ramp Up exhibits.
- Owls Head Junior Inventors: spring 2026 only.
- STEM Coliseum Young LEGO Engineers: fall 2026 block.
- 4-H Science Fridays (Machias): new program entry.

## Health: what was found
- MaineHealth Lifestyle Medicine Brunswick, Babysitter / Home Alone Course: sessions Jan 18 and Feb 1 2027, $75.
- Safe Sitter at Stephens Hospital (Norway): 8 or more Saturdays in 2027, $50.
- UMaine Extension Kids Can Can (Falmouth): summer only. The 2027 dates are not posted.
- Merrymeeting Adult Ed Babysitter Training (Topsham): the only date listed is Oct 2026. Consider holding this one.
- Greater Portland Branch YMCA swim lessons: water safety and self-rescue. Membership is required.
- South Portland pool swim lessons.
- Maine Discovery Museum Doctor's Office exhibit.

## Checked, nothing current or usable
- Curtis Memorial: its kids chess club pages are from 2023. The Dec 2 and Dec 8 2026 day lists show no chess, LEGO club or STEM club, only KEVA planks as a self-serve activity, so it was not tagged.
- Lewiston: its LEGO Club pages are from 2022 and 2023. The April 2026 calendar has Maker Monday, with no details, and no LEGO, chess or STEM programs.
- Falmouth Memorial: its Dirigo Chess Club listing is an all-ages single date in a stored copy. Its upcoming events list from 2025-26 had nothing relevant.
- Prince Memorial (Cumberland): Drop In Chess is from 2025, and the 2026 calendar feed failed.
- Scarborough: its kids event page had no matches.
- Brunswick Parks and Rec, Winter 2027 brochure: only open swim. There is no babysitting, cooking or STEM.
- Bangor Parks and Rec: only afterschool care and camps.
- Cooking Matters Maine (Good Shepherd Food Bank): its classes are host-site based, with no public schedule.
- Maine Tasting Center (Wiscasset): it has a youth classes page but no classes are listed.
- Maine MILL: no math or STEM exhibit is described. It offers homeschool tours and vacation programs.
- Auburn Fire Department public education: in schools only.
- Lincoln Health and MaineGeneral CourseStorm: the pages came back empty or showed no kids' courses.
- Red Cross Maine babysitting page: lists formats only. The class finder runs on JavaScript and could not be read.
- Math circles: no university-run kids' math circle was found in Maine.

## Not reached or failed
- princememorial.libcal.com ajax feed
- mainehealth.coursestorm.com search
- The owlshead.org 2027 STEM calendar
- mainegeneralhealth.coursestorm.com pages, which came back empty
- Rockland, Camden, Merrill (Yarmouth), South Portland PL, Walker (Westbrook) and Windham library calendars were not individually reached, for lack of budget.
- The Kennebec Valley, Bangor and Bath YMCA lesson pages were not found by search.
- The Children's Discovery Museum (Waterville) and Northern Maine Museum of Science exhibit pages were not reached.

## Existing listings that probably already fit Math (not re-checked here; consider tagging)
- 4-H Lego Robotics Club (Falmouth)
- Cumberland County 4-H Maker Series
- USM STEM Outreach camps (Maine Robotics)
- Pond Cove Chess Tournament
- Maine Solar System Model
- Versant Power Astronomy Center
- Northern Maine Museum of Science (status: waiting)

## Leads left out
- 4-H Super Sitters: a virtual babysitting series for ages 11-18, Oct-Dec 2026. It is virtual, so it has no place.
- Maine 4-H App Challenge and AI Club: virtual or limited spring series.
- Lithgow Tween Holiday Iron Chef: an annual one-off.
- Bailey Library teen cooking class: a one-off.
- Patten teen Nutrition and Cooking: summer 2026 only.
- South Portland Rec STEAMworks camps and Young Chefs Challenge: camps.

## Doubts
- Cost: many library entries say "Free" because the program is a library drop-in where the page states no fee. Freeport, Blue Hill and Lithgow chess are stated as free on the page.
- Belfast Science Explorers: its times come from a Penobscot Bay Pilot article. The 4-H page has no dates.
- Southworth Planetarium is astronomy and Children's Museum & Theatre of Maine is engineering. They are tagged math as broad STEM.
- Health has only 7 items, short of the 10 target. Babysitting courses in Maine are mostly scattered one-off adult ed sessions.
