# Food help research: mobile markets, produce and similar (checked 2026-12-18)

The request was for "YMCA veggie van and similar". Everything in food-help.json comes from the operator's own page, read with WebFetch on Dec 18, 2026. The `schedule` field is for research only and shouldn't go on the site as-is. The site's text is `d` and `who`.

Counts: Maine 5, North Jersey 5, Central Alberta 2.

## YMCA veggie vans
- **Maine:** I found no YMCA mobile market or veggie van. The one Y link is the Bath Area Family YMCA, which hosts an MCHPP sharing table on Thursday mornings. That table is included under Merrymeeting Gleaners.
- **NJ:** The NJ YMCA State Alliance ran a SNAP-Ed "Veggie Van" training in Aug 2025 (njymca.org newsletter). The page names no Y that runs a van, and it gives no stops or schedule, so I left it out. The closest real thing in our counties is City Green's Veggie Mobile in Clifton/Paterson, which is included.
- **Alberta:** I found no Y program.

## Included (and caveats)
### Maine
- **MCHPP food pantry** (Brunswick, Topsham pickup, Harpswell): open to anyone with no proof needed, includes fresh produce, and you can visit as often as you need. The schedule comes from /find-food and the eligibility from /groceries. Neither page mentions holiday closures.
- **MCHPP school pantries** (Coffin School, Mt. Ararat MS): for families with a child in that district.
- **Merrymeeting Gleaners sharing tables:** free produce for anyone. The page is still headed "Fall 2026 Schedule" and doesn't say whether the tables run through winter. Recheck in early January before showing them. Curtis, Patten and Topsham libraries and the Bath Y are probably already in the places list.
- **MaineHealth food pantries:** I read both the overview page and the Brunswick page. The overview has "All are welcome!" and the 2025 produce numbers. The Brunswick page gives Mon and Wed 10-2 or by appointment, and phone 207-373-4513. The `src` field holds only the Brunswick page. I didn't read the hours for Portland, Farmington and Norway.
- **Wayside mobile food pantries** (Portland/South Portland): the page says "Services paused in December" and doesn't mention January. Eligibility isn't stated; the program targets residents of those neighborhoods. The day for the Front Street stop is inferred from the page layout.

### North Jersey
- **CUMAC mobile pantry** (Passaic County): income or benefit rules apply, and you register online. The events page lists four stops on Dec 22-23. January isn't posted yet, so the stops need refreshing monthly. The page doesn't say whether produce is included. The CUMAC Marketplace itself offers fresh produce, but a household can't use both in the same month.
- **IFPN free farmers market** (Morris Plains): only for enrolled clients. There's no income limit, but you need proof of Morris County residency. The market is on the first four Fridays and you sign up for a time slot. The nj.json file already has the general IFPN entry, and this one is specifically the produce market.
- **City Green Veggie Mobile and winter markets** (Clifton): **not free**. It's discounted produce for sale, and SNAP and WIC FMNP shoppers get their benefits doubled through Good Food Bucks. I kept it because it's the direct "veggie van" equivalent in the region. The Veggie Mobile season has ended, and the two winter markets are Dec 16 (already past) and Jan 13, 2-5pm. Drop the entry or hide it until spring if the page should list free things only.
- **Project Self-Sufficiency food pantry** (Newton): for Sussex and Warren County residents. The pre-bagged groceries include produce.
- **PSS Journey mobile van:** I read the December 2026 schedule PDF. It names towns by week, but the grid doesn't tie each town clearly to a day. January isn't posted, and the page says to call for the exact parking spot. It's described as bringing "free food and essential resources", but it doesn't say whether produce is included.

### Central Alberta
- **Red Deer Food Bank Pantry Program:** a walk-in pantry, open to everyone, with surplus food that changes daily (bread and produce). The ab.json file already has the general Red Deer Food Bank entry, and this one is the no-appointment option specifically. Holiday hours come from the home page.
- **Blackfalds Lunch Box Program** (Beyond Food Community Hub): a weekly box of breakfasts and lunches for families with kids aged 0-18, and the Hub has no financial threshold. The Town's FCSS page gives no day, time or address, so the schedule is "see page" and families call the number. I found no website of the Hub's own.

## Checked and left out
- **Good Shepherd Food Bank "Food Mobile":** the only page is a 2012 blog post with no current schedule. The statewide pantry finder is already in me.json.
- **Good Food Bus** (St. Mary's, Lewiston): goodfoodbus.org wouldn't load (site error). The St. Mary's page gives no schedule or eligibility, and the bus appears to be seasonal.
- **Augusta Food Bank** "surplus distribution, anyone welcome": I saw this only on the state's TEFAP by-town list and found no page from the food bank itself.
- **Bath Area Food Bank:** I found no website of its own, only the state list and directories.
- **Bangor YMCA food pantry:** only directory pages, with nothing from the Y itself.
- **Maine TEFAP "Food Assistance Programs Listed by Town"** (maine.gov): this is an official state list and a useful lead, but it's a directory rather than a program. It could become one Free help "start" entry if wanted.
- **Community FoodBank of NJ mobile pantries:** all are in South Jersey (Atlantic, Cape May, Cumberland). The CFBNJ **Garfield Unity Pantry** (Bergen, by appointment through PlentifulApp, Mon/Tue/Fri 9:30-2:30) is a fixed pantry. The page doesn't clearly say whether its "any NJ resident" line covers Garfield, and it gives two different phone numbers, so I held it back. It's a candidate if fixed pantries are wanted.
- **Center for Food Action mobile pantry:** only for older adults and homebound people. CFA's general entry is already in nj.json.
- **Table of Hope** (Morristown/Parsippany mobile pantry): the state "Get Food This Week" page and county Hope One pages mention it, but I found no website of its own with a current schedule.
- **Embrace Relief Mobile Farmers Market** (Fairfield): the page gives no stops, schedule or eligibility.
- **Toni's Kitchen mobile market** (Montclair): I found only Patch and directory listings, and no page of its own.
- **Hackensack Meridian Fresh Match:** SNAP produce match at stores. The page doesn't say whether it's running now, and the only participating stores in our counties are in Hackensack, Passaic and Paterson. Left out pending confirmation. HMH's food pantry page is just a list of other groups' pantries.
- **Human Needs Food Pantry** (Montclair) and **MEND** (Essex): I found no usable page of their own.
- **Grow It Green Morristown winter market:** this is a farmers market rather than food help, and my only source was a tourism page.
- **Sylvan Lake library Little Free Pantry:** the 2024 flyer says it's free during library hours, but the library's own pantry page now returns 404. Left out as possibly ended.
- **Lacombe, Sylvan Lake and Innisfail food banks:** I found only news articles and directories, and no websites of their own.
- **Red Deer community food forests:** the city page wouldn't load (robots error). It's summer/fall picking only anyway.
- **Kitchen 49, Garden 49 and the partners page** (Red Deer Food Bank): subpages returned site errors.

## Leads for later
- Ask CUMAC, PSS and Wayside for their January 2027 dates once they're posted. All three change monthly.
- Essex County has no mobile or produce program from an operator page yet. MEND's network spreadsheet (linked from the NJ state page) is a lead only.
- Alberta is thin. Central Alberta FCSS offices (Lacombe, Sylvan Lake, Innisfail, Penhold) are the likeliest official sources for Good Food Box or community fridge programs.
