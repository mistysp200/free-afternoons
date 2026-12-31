# Sites that refused, and reading limits

## b1-evrefusals

- www.metuchenlibrary.org | Dec 30, "Rate limit exceeded. Please retry later." on the second page in the browser. Stopped there. The first page (event calendar) opened fine and showed December only.
- hpplnj.org/events | forwards to hpplnj.events.mylibrary.digital, a host already on the refused list (client error). Not opened again.
- sclsnj.libnet.info/eeventcaldata | the data address behind the calendar gave a client error to WebFetch. Tried once. The normal calendar pages work in the browser.

## b2-refusals

### b2 refusals
host | date | words
www.ebbl.org | 2026-12-30 | "Sorry, you have been blocked. You are unable to access sportngin.com" (403, cloud browser)
www.metuchenbbsb.com | 2026-12-30 | same
www.hunterdonhuskies.com | 2026-12-30 | same
www.nhyb.us | 2026-12-30 | same
www.kittatinnylax.com | 2026-12-30 | same
www.branchburgbasketball.com | 2026-12-30 | same

All six run on SportsEngine (sportngin.com), which turns this cloud browser away. No check was worked and nothing was retried. They may open on the PC or by hand.
Not opened because already logged as refusing: ltaanj.org, nhys.us, twinriverssoccer.com.

## ea-evrefusals

host | answer
sclsnj.libnet.info | event list data address answered client error; pages open but the list needs scripts
(no 403 or bot check from any site; gscfvineland.com and terhuneorchards.com/wassail-festival/ were not read because of the fetch service cap, not the site)

## eb-evrefusals

### Refusals, helper eb (Dec 30, 2026)
- No site refused.
- Not opened because already on the refused list: showpass.com, events.mylibrary.digital, middlesexcountynj.gov.

## ec-evrefusals

host | answer
clarkpl.librarycalendar.com | robots.txt could not be read, three tries across two hours; one old copy opened
www.thenewtontheatre.com/events | client error; the short address redirects to skypac.org, which opens
(no 403 or bot check. events.mylibrary.digital, eventbrite tickets and vbotickets were not opened)

## hd-refusals

- app.amilia.com (Mile Square Theatre's class listings) | 2026-12-30 | "robots_disallowed" on /store/en/milesquaretheatre/shop/programs/120633. Not tried again.

## hm-refusals

None. Not refusals: nnjbsa.org, creationimagination.com, eimdanceschool.dance and kearnythistle.com, robots file could not be read (2026-12-30); hazlettwp.org/521, jcartschool.com and leagues.bluesombrero.com/bayonnell, page error. The fetch service's own hourly limit was reached twice.

## ma-refusals

- operations.daxko.com (YMCA class sign-up), 2026-12-30, robots_disallowed. Class ages, days and prices for the YMCAs in these counties sit there.

## mo-refusals

None. Not refusals: middletowneagles.com and monmouthunited.com, robots file could not be read (2026-12-30); lincroftsoccer.com, bsarec.com and middletownnj.org/454, page error.

## ms-refusals

None. No site refused. Client errors (not refusals): edisonmidtownsoftball.com, ridgeyouthsports.com, sbujrpioneers.org, franklinsoccer.com, centraljerseyflag.com. The helpers' shared fetch limit ran out three times.

## nw-refusals

None. (Limits hit today were the fetch service's own, not a site's.)

## sp-refusals

None. Pages that failed gave errors, no answer, or the fetch service's own hourly cap, not a refusal.

## ua-refusals

### ua refusals
None on 2026-12-30. Not refusals: njwa.org, njworkshopforthearts.org, nnjbsa.org, bgcpp.org (robots file unreachable or no such address).

## ue-refusals

- uniontownship.com | 2026-12-30 | "Access Denied: error code 9e4edb5b6b850c41" (Union Township league contacts page)
- twp.millburn.nj.us | 2026-12-30 | "Access Denied: error code 9e4edb5b6b850c41" (Recreation Programs page)
- westfieldsoftball.org | 2026-12-30 | robots_disallowed

## wh-refusals

- ltaanj.org | 2026-12-30 | robots_disallowed
- nhys.us | 2026-12-30 | robots_disallowed
- twinriverssoccer.com | 2026-12-30 | robots_disallowed

## wx-refusals

- westysgym.us (Westy's Gymnastics, Sparta) | 2026-12-30 | robots_disallowed
- wtyanj.sportngin.com (Washington Township Youth Association, likely Morris) | 2026-12-30 | robots_disallowed
- nhyb.us (North Hunterdon Youth Baseball), /signup | 2026-12-30 | robots_disallowed
- nbyfl.com (Newton Braves football), sends on to a sportsengine address | 2026-12-30 | robots_disallowed
Not refusals: whyba.net and three bluesombrero pages gave client errors; the fetch service's hourly cap ran out three times.
