# Edge-case calls and calendars read, as each part was researched

Written before the second reading. Where a card changed after it, the data file is right.

## b1-evnotes

### b1 calendar notes

### Calendars read
| Calendar | How far it goes | Taken |
|---|---|---|
| sclsnj.libnet.info/events (Somerset County Library System) | January full, February full, March partly posted (to about Mar 13) | all branches that are places on the site |
| franklintwp.libnet.info/events | January only, February not posted; closed Jan 18, Mar 26 to 28 | main library and Franklin Park Branch |
| bernardslibrary.org/event-calendar/ | January, February and March all read, kids filter | 9 (see below) |
| edisonpubliclibrary.libnet.info/events | January read; February read for children and tweens only | 23 entries across three branches |
| nbfpl.org (Google Calendar) | read to Feb 6; Teens tab not read | 8 |
| www.keyportlibrary.org/events-1 | January only | 5 |

Per place counts are in b1-events.json.

### Merge notes
- Bernards: ea-events.json already has the first dates of Drop In Chess Club, Twilight Tales, S.T.E.M. After School and Book Buddies. My entries with the same names hold only the LATER dates. Join the dates to the ea entries, or keep both, since no date repeats. ea's weekly storytimes run to Mar 19, and the calendar shows no weekly storytimes Mar 22 to 27. They restart Mar 30.
- Bernards is closed Jan 1, Jan 18, Feb 15, Mar 26 to 28.
- North Edison Family Storytime and LEGO Club: lint says LIVE ALREADY. The live entries hold only Jan 12 and Jan 4. Mine hold the new dates (storytime Jan 19 to Feb 23, LEGO Feb 1 and Mar 1). Join them.
- Edison Main live entries stop in mid January. Further dates seen on the calendar: Toddler Tales Mon Jan 25 and Thu Jan 21, 28; Baby Bookworms Thu Jan 21, 28; Shake, Rattle and Read Mon Jan 25; Creating Comics Thu Jan 21, 28. Edison is closed Jan 18 and Feb 15.
- 9 events use "Franklin Township Public Library, Franklin Park Branch", which is the one card in b1-hosts.json. Add that card first. Lint calls it UNKNOWN PLACE because it does not read hosts files.
- "Art Explorers for Preschoolers" is the real title, so the wording line in lint stays.

### Not confirmed
- For these February Somerset County Library System items the calendar grid did not show whether sign-up is needed, so the entries do not say: Heart Rockets, Art in the Style of Alma Thomas, Kids in the Kitchen (Feb 22), Pokemon Notebook, Animal Craft, Small Motor Skills Academy, Northern Lights, Pokemon Escape Room, STEAM Stations, Murakami, Stitch's Valentine, Kids Craft Valentine, Lovely Lyrics, Kissing Hand, Local Author Storytime.
- Keyport shows no end times and says nothing about sign-up.

### Need a real browser
- All libnet.info calendars, the Bernards calendar (LocalHop), Keyport (Wix), New Brunswick (Google embed).
- Browser addresses that work: https://sclsnj.libnet.info/events?l=<Branch>+branch&a=Baby%2FToddler%2CPre-School%2CKids%2CFamilies&v=list&r=nextmonth and &v=grid&d=2027-02-15
- Edison uses other age names: Childrens, Tweens, Early Learning, Family, All Ages. In the month grid, resting the pointer on an event shows its branch, hours and text.
- Bernards kids filter by month: https://bernardslibrary.org/event-calendar/#/events/?view=month&jump=2027-04-01T00%3A00%3A00.000Z&keyword=&tag=&ageGroup=t6CVlW0P9v&organizations=vs20XMKDTh&pastEvents=n
- Feeds: libnet pages show an RSS button. Not tested, so no feed address is claimed.

### Still unread
- Edison February for early learning and family (the filtered page never finished loading, tried once for about two minutes).
- Metuchen (rate limited, see refusals): www.metuchenlibrary.org/event-calendar/ is a monthly page worth a slow read.
- Highland Park: its calendar sits on a refused host.
- New Brunswick Teens tab; Somerset March after about Mar 13; Franklin Township February.
- explorewarren.org/calendar/month/2027-01 as a possible Warren County source.

### Nothing to take
- Paterson Public Library: its events page says there are no upcoming events.
- Passaic Public Library: programs appear only as pictures in a slideshow, no dated text.
- Warren County Library, Hoboken, North Bergen: already live through the regular scan, so not reread.
- Watchung branch: no kids' events in January.

## b2-calls

### b2 judgment calls
- Sussex-Wantage Little League: the site gives ages 4 to 15 in one place and 4 to 16 in another; used 4 to 15.
- Skylands Soccer: two different times are given for the age 3 group, so none is on the card. The live Frankford Township Sports card also mentions this club.
- Wallkill Valley Recreation Soccer: news says sign-up is open but the public list is empty.
- High Point Youth Softball: active for spring 2027 travel tryouts, but its recreation dates are from 2023, and the card says so. No ages for Rookies.
- Hopatcong Youth Wrestling: newest dated text is November 2025; ages come from the borough's sports chart.
- Hopatcong Hawks Soccer: undated price page; newest news is March 2025.
- Newton United Soccer: price and dates are fall 2026.
- Hackettstown Soccer Club: players need the club's approval, which the card says.
- Jr. Lions Lacrosse: February 15 is the name-on-jersey date, not a closing date.
- Jr. Lions, Hunterdon Lions Track, Warren Youth Basketball, Metuchen Grapplers: pinned at the school by name; no street address was on their pages.
- Hunterdon Lions Track: the page says "the high school"; read as North Hunterdon.
- Central Jersey Flag: spring sign-up "opens in January", entered as January 1. No youngest age or price.
- Ridge Youth Softball: softball only. The page never says "girls" outright but speaks of daughters. Pinned at the club office.
- Warren Youth Basketball: the home page says Warren and Watchung only, the program page adds Green Brook; used the program page.
- Aberdeen Matawan Youth Athletic Association: no season months are given; months left as all year for softball plus basketball.
- Hoboken United Juniors: the club is mostly travel teams; carded only for its grade 1 and 2 group.
- Piscataway Soccer: spring opening is "in January", entered as January 15 after last year's mid January. Winter closes January 3, so that line lapses fast.
- Edison Jets, Watchung Hills Pop Warner, Metuchen Football and Cheer: 2026 prices, labelled as 2026.
- Metuchen Soccer and Sayreville Soccer: newest prices or text are from 2026 and spring 2025.
- Edison Boys Baseball: the early price ends December 31, 2026, so that line lapses within a day.
- Clifton Stallions: January 11 to 31 is the club's late sign-up window.
- Franklin Township Soccer: April 2 is the late-fee date.
- SBU Jr. Pioneers: grades come from a camp notice.
- Edison United: dates repeat each year and carry no year.
- Edison Midtown Softball: restrooms may be open on game days only.
- West Milford Little League: the web address is the club's page on its sign-up service. Swap in its own address if it has one.

## ea-evnotes

### ea calendars read
| page | reaches | taken |
|---|---|---|
| bernardslibrary.org (home page list) | Jan 15, a few teen dates to Feb 22 | 7 |
| bernardslibrary.org/kids/early-literacy-storytime/ | Jan 5 to Mar 19 | 5 series |
| www.franklintwp.org posts (Bitty Babies, chess, Skip to My Lou) | Jan 27 | 4 |
| www.terhuneorchards.com/read-explore-program/ | Apr 10 | 6. Official name is "Read & Explore"; retitled because the word is barred by the lint |
| hhnaturecenter.org/mst | Mar 14 | 1 series |
| hhnaturecenter.org/specialevents | Mar 14 | 4 |
| www.groundsforsculpture.org/calendar/?fwp_event_type=family | Apr 10 | 8 |
| www.peec.org event pages | Feb 6 | 3 (host is in the scan, but none were live; retitled Ecozone Discovery Room because of a barred word) |
| cliftonpl.libcal.com feed | read to Jan 23, last sixth unread | held, needs a place |
| www.franklintwp.org/category/childrens-programs/ (page 1 of 5) | Jan 27 | same 4 |
| petersvalley.org, newtontownhall.com/296/Events, harnessmuseum.com/calendar, nps.gov/pagr calendar, yogiberramuseum.org | | 0, no dated family events |
| seepassaiccounty.org/events/ | Jan 30 | 0, Twelfth Night Party already live, Waistcoat Workshop is adult |
| patersonmuseum.com/calendar-of-events/ | June | 0, adult |
| mountaincreek.com/activities-events/event-calendar/ | Sept | 0, no times |
| sussexcountyfairgrounds.org/html/calendar.cfm | Dec 2027 | 0 |
| www.raritanval.edu/?p=16437 | Apr 17 | held, needs a place |
| themeadowsfoundation.org | 2026 only | 0 |
| labormuseum.net, raritanlibrary.org | old copies (2011, 2015) | 0 |
### Needs a real browser
- sclsnj.libnet.info/events (Somerset County Library System, all branches): list loads by script. Single event pages can be read, but have to be found by number. Biggest gap in Somerset.
- franklintwp.libnet.info/events (Franklin Township library): same calendar software.
- sheacenter.vbotickets.com/events (William Paterson's Shea Center, family shows; also needs a place).
- Bernards library full calendar (events.getlocalhop.com widget).
### Feeds worth trying for the scan
- https://cliftonpl.libcal.com/ical_subscribe.php?src=p&cid=21195 (Clifton; TESTED, works, long; the library needs a place card first).
- https://seepassaiccounty.org/?post_type=tribe_events&ical=1&eventDisplay=list (Passaic County, already covered through Dey Mansion).
### Live events to fix
- none found

Worth a direct read each month: Franklin Township library posts, Grounds For Sculpture family list, Hudson Highlands specialevents.
Somerset for Grounds For Sculpture and Terhune, Passaic for Hudson Highlands, and Sussex for Pocono follow the county labels in all.txt.
Pocono: prices $5 per person; Medicinal Teas Jan 30 left out as adult.

## eb-evnotes

### Calendars read, helper eb (Dec 30, 2026)
| Calendar | Goes to | Took |
|---|---|---|
| stnj.org/events-tickets/family-series plus each show page | May 2027 | 9 |
| monmouthcountyparks.com/page.aspx?ID=2488 (races and special events) | Dec 2027 | 2 |
| monmouthcountyparks.com/eventcalendar.aspx | Jan 2027 | 0, northern ones already live |
| monmouthmuseum.org/event-calendar | Jan 9, 2027 | 2 (Dunellen) |
| phantomshockey.com/schedule/home-games | Apr 9, 2027 | 4 kid-friendly theme games |
| davincisciencecenter.org home page and event pages | Feb 5, 2027 | 3 |
| zimmerli.rutgers.edu/events | Feb 21, 2027 ("Load more" not read) | 1 |
| oldbridgelibrary.org home page | Jan 4, 2027 | 2 |
| howellfarm.org/calendar | Dec 2027 | held, no hours |
| musicmountaintheatre.org/young-audience-schedule-2027 | Dec 2027 | held, no times |
| theredmill.org/events | June 2027 | held, no times |
| centenarystageco.org/2026-27-upcoming-events | May 2027 | 0 |
| merrillcreek.com/public-programs, rutherfurdhall.org, blackriverrailroad.com, geologymuseum.rutgers.edu | nothing for 2027 yet | 0 |

### Needs a real browser (calendar is a widget)
mapl.org (Matawan-Aberdeen), oldbridgelibrary and carteretlibrary calendars (all three on events.mylibrary.digital, which refuses), nbfpl.org (Google Calendar embed, nbfplibrary@gmail.com), hpplnj.org/calendar, northbrunswicklibrary.org (page read is from 2016), metuchenlibrary.org, edisonpubliclibrary.libnet.info/events, plainsboronj.com/calendar.aspx?CID=38, crayolaexperience.com/easton.

### Worth adding to the scan (not tested as a feed)
- stnj.org/events-tickets/family-series: steady list, dates on one page, times on each show page.
- phantomshockey.com/schedule/home-games.

### Not opened, best next reads (65-page limit reached)
- https://www.explorewarren.org/calendar/month/2027-01 (county tourism calendar for all of Warren County; the plain /calendar address shows only December). Try months 02 and 03 too. Likely the best single source for Warren, and worth a scan test.
- Keyport Free Public Library January calendar PDF: https://www.keyportlibrary.org/_files/ugd/aaf79c_9e69608d25b84baf92098bab1cf28937.pdf
- https://www.active.com/cranbury-nj/classes/new-bald-eagles-in-plainsboro-2027
- East Brunswick Public Library kids calendar (ebpl.org/kids/events/month/...): readable by month, but the text does not tie events to dates, and the library is not a place on the site yet.

## ec-evnotes

### Calendars read, helper ec (Dec 30, 2026)
| Calendar | Goes to | Took |
|---|---|---|
| cliftonpl.libcal.com feed, whole library (two parts) | Jan 30, then cut off | see next |
| same feed with &cat=78435 (Children's Programs only) | Mar 16 | 15 entries |
| ucpac.org/Events/ and seven show pages | May 1, 2027 | 8 |
| explorewarren.org calendar, Jan, Feb, Mar 2027 | Mar 14 | 3 hikes; February and March hold only kids' painting classes at a studio and adult nights |
| raritanval.edu/?p=16437 | Apr 17 | see hosts file |
| centenarystageco.org/2026-27-upcoming-events | May 22 | see hosts file |
| keanstage.com, /event/upcoming-events/, /vitaly/ | Apr 23 | 0. No children's series this season. Vitaly (magic, Jan 24, 4 pm, $53 to $73) is for ages 12 and up |
| ucnj.org/trailside-nature-and-science-center/events/ | 2026 only | 0, February Festivities has no 2027 dates yet |
| ucnj.org/calendar | Mar 2027 | 0 family events with 2027 dates |
| cranfordlibrary.org home and calendar | old copy (2025) | 0 |
| clarkpl.librarycalendar.com/events/list | old copy (Feb 2026) | 0 |
| warrenparks.com/events | 2026 | 0 |
| theater.guide page for Newton Theatre (a lead only) | Feb 26 | 0, both listings are adult comedy; thenewtontheatre.com did not open |
### Feeds worth adding to the scan
- Clifton Public Library, children only: https://cliftonpl.libcal.com/ical_subscribe.php?src=p&cid=21195&cat=78435 (TESTED, reaches mid March; the feed without cat is longer than one read and stops in January).
- Westfield Memorial Library, children only: https://events.wmlnj.org/ical_subscribe.php?src=p&cid=15909&cat=57001 (TESTED, reaches Aug 2027, 100+ rows; the library is live and not in the scan). Best find of the round. Its Ages 0-23 Months (cat 56895) and Ages 2-5 (cat 56901) lists were not read; Seedlings and Super Sing-a-Long may sit there.
- Garwood Free Public Library: https://garwoodpl.libcal.com/ical_subscribe.php?src=p&cid=17415 (TESTED, short, reaches Jan 28).
### More pages read
| Calendar | Goes to | Took |
|---|---|---|
| Westfield feed above | Aug 2027 | 27 (7 add dates to live entries; each has a _note) |
| garwoodpl.libcal.com feed | Jan 28 | 6 |
| kenilworthlibrary.org home page | Jan 19 | 12, start times only |
| mountainsidelibrary.org home page | Jan 15 | 7 |
| sfplnj.org kids calendar, January 2027 | Jan 31 | 5. February: change the date in the address to 2027/02/15. Most Springfield programs need sign-up; only Sensory Play was confirmed |
| fanwoodlibrary.org children's page | Jan 12 | 3 |
| uplnj.org home page | Jan 6 | 2 |
| rvccarts.org, two show pages | Apr 17 | 2 |
| centenarystageco.org show pages | Jan 30 | 1 |
| rahwaylibrary.org (three pages), elizpl.org, scotchplainslibrary.org, clarklibrary.org | no dates | 0 |
| libertyhall.kean.edu, ucnj.org model trains, passaiccountyhistoricalsociety.org, skypac.org | | 0 |
### Needs a real browser
clarkpl.librarycalendar.com (month pages time out, only an old copy opens). Clark, Rahway, Scotch Plains, Fanwood, Kenilworth and Union now use events.mylibrary.digital, which refuses: read their home pages instead.
mountainsidelibrary.org/programs/youth-calendar?month=1&year=2027 is linked and may read plainly.
### Not reached (limit used up)
Paterson, Totowa, Wanaque, Woodland Park and Phillipsburg libraries (search gave no page of their own with 2027 dates; Phillipsburg has a newsletter on libraryaware.com), Cranford (only a 2025 copy opens), Hillside library, Hawthorne (already in the scan), Elizabeth newsletters (elizpl.org/newsandnewsletters.html), Sussex County YMCA, Sussex County Community College (search showed only past seasons), Miller-Cory House, themodelrailroadclub.org.
### Hosts file
ec-hosts.json: Clifton Public Library (strong), Theatre at Raritan Valley Community College (two spring shows), Centenary Stage Company at the Lackland Center (one show; weakest). The lint calls these three UNKNOWN PLACE until the cards go in. None has a parking line on its own pages.

## hd-calls

- Jersey City Soccer Association: rec league card, its travel side left off. Spring 2027 dates are the club's own "expected" dates.
- Hoboken Little League: newest season on its site is spring 2026; the card gives last year's sign-up window as last year's.
- Boys & Girls Clubs of Hudson County: two cards, one per clubhouse building. Grades and hours come from the shared after-school page.
- Hudson County 4-H: pinned at the main library, where one club meets; no county office address was read. Month-only application openings are entered as the 1st.
- The Kennedy Dancers: the 2026-27 schedule and prices are pictures. Class days could be added by someone who looks at them.
- Team Wilderness: two of its pages give different days for the after-school club, so the card gives none.
- Kids' ages for Hoboken Boys & Girls Club teens are left off; the teen page was not read.
- Skyline Arts: only 2026 dates and one 2026 price could be read, so the card says 2026 each time. Its own site is mostly pictures.
- Evidence quotes come through the page reader. Two (Hoboken Clubhouse address, Team Walker grades) were pieced together from its table or list, so they may not match the page word for word.
- Guessed web addresses were tried for about ten groups; the ones that didn't answer are in the held file, not counted as refusals.

## hm-calls

- Monmouth County Park System: one card for the Thompson Park classes, plus tags on Tatum Park (dance) and Huber Woods (nature) instead of three more cards.
- Holmdel Swim Club card carries the town's swim team, lessons and day camp together, since Holmdel recreation has no live card. All its prices and dates are 2026 and say so.
- Operation Optimist: a sailing school's kids' program, kept because it posts ages, 2027 weeks, price and aid.
- St. Columcille: town pin only. The club it meets at is named, but the page has no street address.
- Holmdel Theatre Company: summer show dates carry no year. Kept as a plain "early August".
- Kelly's Dance Loft and Lincroft Music are small businesses; both post ages, class times and prices.
- Axelrod Academy: part of a larger arts center; the only class address it gives is Bell Works, Holmdel.

## ma-calls

- YMCA tag note: the Metuchen, Piscataway and South Amboy Y cards (ms) say swim and sports, but the same Y also runs music, theater, fine arts and dance, and academics with STEM and chess. https://ymcaofmewsa.org/programs/recreation : "The YMCA's Academic programming includes STEM, chess, and more!" Worth a line on each card.
- YMCA tag note: the Greater Somerset County YMCA card (ms) is pinned to Basking Ridge, where the Y also has a School of Performing Arts with school-year dance (September to June) and Studio 140 competitive teams at 140 Mt. Airy Road. https://www.gscymca.org/programs/sports/dance/
- Somerville and Hillsborough YMCAs got their own cards: own buildings, own camps. Bridgewater YMCA (601 Garretson Road) left without one; its page only details the camp (Camp Timber, kindergarten to grade 10).
- Edison YMCA shares 1775 Oak Tree Road with the JCC of Middlesex County; still no class told apart, so no card for either.
- Girl Scouts Heart of New Jersey also covers Somerset and parts of Middlesex; another helper carded it at Newark (ua), so none here. Its North Branch center closed for good October 1, 2026.
- Center for Contemporary Art: site still shows 2026 dates and an empty sign-up system; carded because it is a standing nonprofit school. Reread in January.
- Princeton Ballet School is pinned to its New Brunswick studio; its other studio is in Princeton, outside our towns.
- Storming Robots is a business; kept because it is kids only, at a fixed address, with terms open for sign-up. Dean of Chess is online only, so left out.
- Raritan Bay Area YMCA: no class ages on the pages read, so "toddlers to teens" is from class names.
- Villagers Theatre: teen show auditions are posted with no date.
- NextGen Acting is a teaching program inside Playhouse 22, carded under its own name.

## mo-calls

- Middletown is spelled plainly, as on the live Monmouth Museum card. Leonardo, Port Monmouth, Lincroft and Belford programs go under it.
- Monmouth County 4-H: most clubs meet in Freehold, outside the area. Kept because the county's list puts the Kindness Club in Middletown.
- New Jersey Sea Grant Consortium: town set to Highlands, like the live Sandy Hook card. Camp dates and prices are 2026's and say so.
- Atlantic Highlands Sailing: its fees page still shows 2021, so no price or session dates are printed.
- Middletown Griffins Lacrosse and MYAA Basketball: months are inferred from their sign-up pages.
- Goldfish Swim School Middletown: a chain, but five others are already live and it is the only indoor pool found in these towns.
- Poricy Park tag: "every summer" rests on the 2026 page only.
- Live card Bayshore Lancers: the stored copy of its site shows Keyport High School's football field in the footer, while the live card pins St. John Vianney in Holmdel. No fix written, since the copy has no date.
- Hazlet United Soccer: the township says spring 2027 sign-up is open, but the club fee sheet calls recreation "fall only". The card says both and tells parents to ask.

## ms-calls

- Many club pages came back as stored copies, some undated. Where the year mattered it is in the card's _note.
- North Edison: the early-bird discount ends December 31, 2026; that line lapses January 1 by itself.
- Watchung Hills Lacrosse: "Until February 15th" has no year on the page; read as 2027.
- Watchung Hills Baseball (February 28) and Ridge Baseball (January 31) dates are standing yearly rules, so they are in words only, not in _su.
- East Brunswick Soccer: spring sign-up is open with no closing date; that line lapses April 1, my own cutoff.
- Three YMCA branches got their own cards (own building, own classes). Class ages come from the Y's fall 2025 guide.
- Greater Somerset County YMCA is one card for the swim program at several branches, because only one street address was read. If branch cards come later, split it.
- Somerset Hills Ball Club uses the borough's news page as its web address; the club's own site was not found.
- Junior Warriors hockey: rink not named on its page; pinned to Warren's center as approximate. Winter months are assumed.
- Montgomery Wrestling rests on the township page alone.
- Old Bridge Junior Knights play at the rink that has its own waiting card (public skating); separate organization, separate card.
- Parking was posted by none of them, so all carry the fixed line.
- Hillsborough football page is undated; it plainly runs, but a second look is wise.

## nw-calls

### nw calls
- Deer Path YMCA: one card for the whole Y, swim included. xc club.
- Hunterdon Academy of the Arts and Dance Expression are for-profit; kept because each has a fixed address, a free trial and real 2027 dates. Neither posts prices.
- ShowKids: pinned at the school where it performs; the group is based in High Bridge. Its join contact is a person's own mail and phone, so the card says to send a note without giving it.
- Lebanon Township Theater: January 15 camp sign-up sits under the Summer 2027 heading with no year next to it.
- Rising Stars: $575 is the fall 2026 fee; spring 2027 fee not shown.
- Firth: hours shown are fall 2026, said so on the card.
- Peters Valley tag is teens only (13-17).

## sp-calls

- Sparta Youth Lacrosse: the club's sign-up dates carry no year (opens November 1, closes January 15). Taken as every year, so January 15, 2027.
- Vernon Township Little League: no ages on the home page, so the card says "school-age kids".
- Kittatinny Little League and Stillwater Fredon Wrestling: facts come from Stillwater Township's page, which is also the web address on the card, so the lint warns that it matches the Stillwater Recreation card. Swap in the leagues' own sites if they open on a PC.
- Hopatcong Warriors: grades and sign-up months come from the borough's rec sports chart, already a source on the live Hopatcong card.
- Baseball cards for Vernon, Hawthorne, Clifton and Kittatinny use April to June as the usual spring season; the pages don't print playing months.
- Furlyn Farm: a business, kept because Kids Saturdays has ages, schedule, price and a fixed address.
- Clifton Seahawks: serves competitive swimmers but takes ages 6 and up with a junior group, so not treated as an elite team.
- Newton Roller Hockey: price and dates are spring 2026. 2027 is not posted yet; last year's sign-up opened February 9.
- Ringwood Hawks ice hockey: run by Ringwood Recreation, so a tag on that card, not its own card.

## ua-calls

### ua calls
- South Mountain YMCA and West Essex YMCA: the ue helper noted both too; carded here because Ys as a whole are this key's.
- Gateway Family YMCA: three branch cards. Ages come from association pages that cover every branch.
- Wharton Arts: three cards (Youth Symphony in New Providence, Performing Arts School in Berkeley Heights, Paterson Music Project in Paterson). Different buildings and audiences.
- Paterson Music Project runs inside city schools but is a nonprofit's program with its own application, so it stays.
- Montclair Y "Winter Session 2, January 4 to February 28" and JCC MetroWest show dates carry no year; weekdays fit 2027.
- Fanwood-Scotch Plains Y's free week ends January 3: the line lapses January 4.
- Westfield and Summit Y cards are live under Swimming; the Westfield card's cost line says "Check the website", worth rewriting.
- NJPAC and Paper Mill: tags, not second cards. Both have a proposed xt so the 2027 dates lapse.
- duCret: stored copy with no date, tier 3.
- SMAPA dance school: prices from a stored 2024-25 page, activity from its September 2026 open house page. Worded as last posted price.
- Girl Scouts Heart of New Jersey: pinned at its Newark leadership center; counties not named on the pages read.
- New Jersey Symphony Youth Orchestra: auditioned but with a training group, a free Newark shuttle and cheap rentals, so kept.
- Boys & Girls Clubs of Newark: one card for the clubhouse; the five school sites are only mentioned.

## ue-calls

- South Mountain and West Essex YMCA: another helper (ua) already has cards, so mine were dropped. Worth adding to theirs: South Mountain Friday Night Hoops, ages 7.5-13, 7-9:30pm January 8 and 22, February 5 and 19 at St. Joseph's Gym, $20 for members; West Essex swim team, 30-minute private swim lessons at any age, Preschool Family Swim January 9, 3:45-5:30pm.
- Montclair, Fanwood-Scotch Plains and Rahway Ys: ua has cards, so mine were dropped too. Worth adding if theirs lack it: Montclair group swim lessons from 6 months, inclusion class for ages 6 and up with disabilities, winter session 2 January 4 to February 28 (https://www.montclairymca.org/group-swim-lessons/); Fanwood-Scotch Plains winter session starts January 4 with sign-up open now, swim lessons now sold by the session, swim team, middle school girls' volleyball (https://www.fspymca.org/); Rahway 25-yard, six-lane indoor pool.
- East Orange YMCA: ua had none when I finished, so mine stays.
- New Jersey Fencing Alliance and Community First Soccer look like private businesses. Kept for real class times and seasons; Community First is about $600 a season.
- Devils Youth and Dare Devils share Codey Arena with its live card. Separate groups, separate cards.
- First Tee, Mudturtles, Dare Devils, SOM Baseball, New Providence PAL: some months are inferred from the sport, said in each _note.
- Linden Pop Warner is run with the city, which has a live umbrella card. Own card because that card says nothing of football.
- Union County swimming lessons are for families who meet income rules. Said plainly as a heads-up.
- North Newark Little League early codes end December 31; those lines lapse January 1.
- Summit Lacrosse: the K and grade 1 closing day was cut off, so the end of March is used.

## wh-calls

- Delaware Township Athletic Association: Delaware Township (Hunterdon) isn't on the town list, and "Delaware" there is the Warren one, so it's filed under Stockton. Its baseball prices sit on an older, undated page; the soccer dates are for spring 2027.
- Hunterdon Hoops and Central Jersey Volleyball Academy also run travel teams. The cards cover only their open beginner programs.
- Greater Flemington Soccer Club: only fall 2026 is posted, so the card shows fall. "$20 off for each session passed" is read as a late sign-up reduction.
- Mane Stream: Paddock Pals details are fall 2026. Its camp page is from 2017, so no camp is mentioned.
- Easton Phillipsburg YMCA is in Easton, PA, but serves Phillipsburg by name.
- Flemington Raritan Youth Basketball and North Hunterdon Junior Lions: months are inferred from the sport's season, since neither posts dates.
- Belvidere Barracudas: swimmers must join the town pool, whose own site refuses readers, so the pool fee is left out and no street address is given.
- Deer Path YMCA: another helper made the card. Facts it could add: 25-meter six-lane pool, home of the Hunterdon County Swim Team (2026-27 tryouts were July and August), membership $40 a month for one child to 12, $61 teen, free swim evaluations.

## wx-calls

- Warren Hills Youth Baseball: built from the league's own 2026 flyer on the township school district's site, because whyba.net would not load. Pin is the town only.
- The Artsy Palette: a studio with prices and hours but no fixed class timetable. Drop it if the owner wants posted class times only.
- Njswim Sparta: one branch of a New Jersey chain; kept because it has its own pool, ages, hours and prices.
- Skylands hockey and Mountain Creek ski programs: tags on the live cards, since the rink and the resort run them.
- Strand Studios and Golden Rule Karate are businesses, kept for posted ages, times and prices.
