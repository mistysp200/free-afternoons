# Sites that refused, and reading limits

## Cheshire County refusals (Dec 24, 2026)
- No site refused so far. The shared page-reading limit (400 an hour across all helpers) ran out several times; that is our own limit, not a site's.
- Not fetched because already on the refused list: www.walpolenh.us (Walpole town), marlownh.gov (Marlow town), nhdfl.dncr.nh.gov (state forests).
- www.monadnockconservancy.org/fileadmin/.../John___Rosemarie_Calhoun_Family_Forest_Trail_Guide.pdf and .../trail_map.pdf (Allen Family Forest): opened, but no readable text (scanned maps).

- errolnh.org, 2026-12-24: robots.txt could not be read (not a clear refusal; the town now uses errolnh.gov). Town forest commission page not read.
- blog.nhstateparks.org, 2026-12-24: redirects to the nhstateparks.org home page, so the old waterfall posts are gone. Not a refusal.
- nhdfl.dncr.nh.gov, fs.usda.gov, visitnh.gov: not fetched (known refusals), so Nash Stream Forest's own state page was not read.
- No site gave a 403 or bot check. Several "limited" errors on Dec 24 came from the shared fetch limit, not from the sites.

- fs.usda.gov, visitnh.gov, omnihotels.com, nhdfl.dncr.nh.gov: not tried, already on the refused list.
- www.randolphmountainclub.org/trailsinfo/recommendedhikes.html, 2026-12-24: client error (old page). Not a refusal; the club's PDF at randolphmountainclub.org opened fine.
- No new site refused. The shared WebFetch hourly budget ran out at 16:59, 17:08 and 18:02 UTC on 2026-12-24.

## Events, Coos and Sullivan: refusals (Dec 24, 2026)
- No new site refused.
- Not opened because they're already on the refused list: sunapeenh.gov (Sunapee recreation), canva.com (the Shedd Free Library's full schedule is a Canva link), locable.com (Claremont chamber calendar), visitnh.gov, omnihotels.com.
- Our own shared page-reading limit (400 an hour across all helpers) ran out twice between 21:20 and 23:00 UTC.
- Pages that errored, not refusals: berlinnh.gov DocumentCenter files 4187 (January newsletter) and 4188 (spring library programs), server error on several tries; brettonwoods.com/events/ (old address, use /experiences/events/).
- townofcolebrook.org is Colebrook, Connecticut. Don't use it for our Colebrook.

## Events south: refusals and blocks (Dec 24, 2026)
- winnipesaukeeplayhouse.ludus.com, Dec 24: ticket site returned a client error, nothing read. No price for Peter Panto because of it.
- barringtonnh.myrec.com, Dec 24: program pages hit the fetch service's own cap several times (not a refusal by the town).
- ticketsignup.io (Stonewall Farm tickets), Dec 24: page loads by script, no events readable.
- Known refusers left alone, not fetched: rochesternh.gov (and its news subdomain), somersworthnh.gov, walpolenh.us, woodmanmuseum.org, miltonnh-us.com.
- keene.finnlyconnect.com (Keene ice schedule), Dec 24: robots rules bar it. No Keene skating dates.
- oscarfoss.org story time page, Dec 24: its robots file could not be read, twice. Home page opened fine; no dates there.
- www.visitnh.gov, Dec 24: one address was requested by mistake (it is on the refused list). The fetch service stopped it before the site answered; nothing read, not tried again.
- WebFetch hourly limit reached three times; waited each time.

## Refusals and failures (kinds)
- www.bcfairnh.org (Belknap County 4-H Fair), 2026-12-24: robots_disallowed, nothing retrieved. Stopped.
- WebFetch shared budget (400 an hour for all helpers) ran out repeatedly from 16:59 UTC on 2026-12-24.
- www.visitnh.gov, 2026-12-24: opened its farmers' market page once by my mistake (the host is on refused.txt). It loaded but named no markets; nothing from it is used. Not opened again.

## Coos and Sullivan, last round: refusals (Dec 25, 2026)
- No site refused.
- Limits on our side, not the sites': the shared page-reading budget ran out about 02:35 and 03:10 UTC. The fetch service also caps some sites across all its users: berlinnh.gov (walking tour PDF), androscogginvalleychamber.com, sunapeehistoricalsociety.org (collections page), washington.nh.gov and newportnh.gov had pages I couldn't open.
- washingtonnh.org is the old address of washington.nh.gov; some old links on it are dead.
- Left alone, already on the refused list: sunapeenh.gov (Ledge Pond, Wendell Marsh and Webb maps, beaches), fs.usda.gov, visitnh.gov, omnihotels.com, nhdfl.dncr.nh.gov.
- Map PDFs that opened but are pictures with no text: Great River Hydro's Moore map, Ausbon Sargent's Woods Without Gile and Star Lake Farm maps, Lempster's two trail maps.

## South, last round: refusals (Dec 25, 2026)
- horatiocolonymuseum.org: robots file unreachable on two inner pages (home page came from a stored copy). A fault more than a refusal; not pushed.
- Not fetched, on the refused list: rochesternh.gov, somersworthnh.gov, miltonnh-us.com, marlownh.gov, walpolenh.us.

## Strafford County: refusals, Dec 24
- rochesternh.gov, somersworthnh.gov, miltonnh-us.com, woodmanmuseum.org, churchillrink.org: on the refused list, not fetched. news.rochesternh.gov is part of the same city site, so left alone too.
- No new host refused. The WebFetch service itself ran out of its shared hourly allowance several times (our side, not the sites').

## Sullivan County refusals and limits
- sunapeenh.gov: already on refused.txt, so not fetched. town.sunapee.nh.us holds the same town site, so I left that alone too. This blocks Sunapee's beaches, parks and three trail maps.
- visitnh.gov, irp.cdn-website.com (Cornish Fair PDFs), des.nh.gov: already on refused.txt, not used.
- sites.google.com/site/beaverpondfarm (Dec 24, 2026): sends visitors to a Google sign-in. Not followed.
- firstadventistchurch.org (Dec 24, 2026): not a refusal, but it now shows a gambling site. Never link it.
- No new site refused us. Our own shared fetch limit ran out around 16:57, 17:01 and 18:03 UTC on Dec 24.
