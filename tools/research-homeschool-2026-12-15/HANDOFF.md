# Hand-off: build the Homeschool Resources button and page (Maine site only)

Ryan asked for a "Homeschool Resources" button that leads to a page with tabs: FAQ, Maine's laws spelled out simply,
how to reach someone reliable and qualified for advice, a fact-only list of co-ops (secular page, but groups of any
faith are listed), and anything else a parent thinking about homeschooling would want. One-stop shop.

Research is done. This folder holds it:
- content.md: all page copy, tab by tab, with a source for every fact.
- coops.json: the group list (see "Groups data" below).
- This file.

## Before you start
1. Read CLAUDE.md first and follow it.
2. Maine site only (the root index.html). Don't touch nnj/ or reddeer/.
3. Facts only from content.md and coops.json; they're sourced. Don't add facts from memory. Wording can be tightened,
   warm and plain (not cozy, not corny), American spelling, no dashes in prose where the site avoids them.
4. No private people's names anywhere.

## The button
- Put a **Homeschool Resources** button in the header row with the existing .mybtn buttons (Sign in, My trips, Friends),
  styled the same. On a 390px phone the header is tight: use a short visible label ("Homeschool") with
  aria-label "Homeschool Resources", or put it where the header layout already makes room. Check it at 390px and on
  desktop; nothing should wrap or crowd the bell.
- Also add a link in the footer (near Privacy / About) and, if it fits naturally, a line in the About text.
- Deep link: #homeschool opens the page (and #homeschool=law, =advice, =groups, =resources open a tab), so the
  launch posts and the homeschool note can link straight to it.

## The page
- Build it inside index.html as its own view or full-screen dialog, not a separate HTML file, so every place name can
  open the site's existing place card (Ryan's rule: any place mentioned is linked and opens as a small card). If you
  find a cleaner pattern in the code for this, use it and say why in the hand-off note.
- Mobile first at 390px. Five tabs: Start here, The law, Advice, Groups, Resources. A tab strip that scrolls
  sideways if the labels don't fit. Tabs are buttons with aria-selected; arrow keys move between them.
- Start here: the FAQ as tap-to-open questions (details/summary is fine), one short answer each, with a small
  "Source" link.
- The law: numbered sections as in content.md, the subject list and the five assessment options as lists. Links to the
  statute and DOE pages at the bottom.
- Advice: one card per source of help (DOE, superintendent, special education, Homeschoolers of Maine, certified
  teacher, lawyer, other families). Show the DOE email as a mailto link. HOME's phone as a tel link.
- Groups: render from data, not hand-typed HTML (see below). Card per group: name (opens its place card when it has
  one), kind · town (county), meets, ages, cost, faith only when stated, joining, website. Chips to filter by area and
  kind; sort by distance from the chosen town when one is set. End with the "Don't see your area?" line, the
  existing "Homeschool Facebook groups around Maine" card, and a button that opens the existing suggestion dialog with
  "Homeschool program" picked.
- Resources: the "On Free Afternoons" block is live from places.js/events.js (count of hsprog places with a button
  that turns on the Homeschool programs filter; next few hs:1 events; library homeschool meetups, each opening its
  place card). Then the library, parks, museums, planning, clubs and high school lists from content.md.
- Footer line on every tab: "This page explains Maine's rules in plain words. It isn't legal advice."
- At-a-glance touch (Ryan likes these): on The law tab, a small 3-step strip at the top: "File a notice" →
  "Teach 175 days" → "Send an assessment by Sept 1". Keep it simple and readable.

## Groups data (single source, no duplication)
- 22 homeschool groups already live in places.js as ty:"group". Those stay the single source. The Groups tab reads
  them from places.js.
- From coops.json:
  - `groups` with status "list" or "list_borderline" are shown. For each one that has `site_place`, update that
    places.js entry's facts to match coops.json where they differ (meets, ages, cost, faith, joining), and strip
    any opinion words from its ed/tip (Ryan asked for zero editorializing in this list), e.g. "supportive", "one of
    the biggest". Keep the facts.
  - New groups not yet on the site: Scarborough Homeschool Co-op (Scarborough), Wild Ones Collective (Augusta
    area), Mercy Chapel Homeschool Cooperative (Sanford), Giving Tree Learning Center (Camden) and the
    Homeschooling Coop at Gardiner Public Library (Gardiner; this one can be an hsp line on Gardiner Public
    Library's place instead if that library is already on the site). Add them as ty:"group" places with town-level pins like the other groups whose meeting places are shared
    only with members, and the same fields. Penobscot Valley Homeschool Adventurers can sit under Penobscot County
    4-H as a line in that place's hsp, or as its own group entry; pick whichever matches the code better.
  - Winding Path Co-op: a directory lists it in Cumberland; the site has it under Brunswick. Use a town-level
    pin and say "Cumberland County" unless its own page says otherwise.
  - Sweet Tomatoes: its program page and a June 2026 headline disagree on format and ages; show the program-page
    facts with the note in coops.json, don't guess.
  - `library_museum_programs_to_add` (6): library and museum homeschool programs. Add each as an hsp line on its
    place (or an event where it has dates ahead); Woodlawn, Auburn PL and Penobscot Marine Museum are already places.
    These go on the Resources tab, not the Groups tab.
  - `on_site_pending` (9, down from 12 after the second pass): already on the site, couldn't be re-confirmed this pass. Leave them on the map, but
    keep them OFF the Groups tab until Ryan decides (see open question in the report). Add a flag in the data
    (e.g. f:"... hsrecheck") rather than deleting anything.
  - `unverified`: leads only. Don't add them.
- Faith text: only what the group states, short, in its own terms. Otherwise show nothing.

## Checks and publish
- node tools/check.js. Publish only on All clear (Ryan's standing rule for work he asked for). Run the search tests
  too if you touch places.js text that search indexes.
- Look at it at 390px and desktop, light and dark, before publishing: header, tab strip, a long group card, the
  law tab's lists.
- Write the usual hand-off note: what shipped, the commit, anything you changed from this brief and why.

## Update Dec 18
- The Dec 16 PC session published the Maine legend icon fix (574d86c2) and stopped at the usage limit while still reading code for this page. Nothing for this page was changed on main. Start the build fresh from current main: index.html has changed a lot since Dec 15 (Sports & clubs tab, new Filters panel, home pin picker), so re-read it rather than trusting line numbers anywhere.
- Gardiner Public Library's Homeschooling Coop is confirmed current: weekly Mondays 11–1, Dec 21, 2026 through Apr 5, 2027 (coops.json updated).
- Still open with Ryan: whether the 9 `on_site_pending` groups stay off the Groups tab. Default if he hasn't answered: keep them on the map, off the Groups tab.
