# Season check: places marked open or closed at the wrong time of year

> **Run this through `tools/research-prelaunch-fixes-2026-12-25/HANDOFF.md` instead.** That job holds the current steps and counts for all four sets. What follows is still right on reasons, sources and open items.

Made December 25, 2026 in the cloud from `main` at `2351b7195`, on branch `research/season-check-dec-25`. Nothing here is live and `main` was not touched.

A script compared every card's season with its own hours on Maine (2,607 cards), North Jersey (1,101, plus 157 waiting to publish) and Alberta (984, plus 274 waiting). About 70 official pages settled the doubtful ones.

| Site | Cards to fix | Say Open while closed | Say closed or "Out of season" while open | Say "Check ahead" on a place that is simply outdoors | Seasonal hours never filled in |
|---|---|---|---|---|---|
| Maine | 58 | 8 | 14 | 14 | 22 |
| North Jersey | 53 (6 not live yet) | 10 | 11 | 0 | 32 |
| Alberta | 46 | 37 | 0 | 4 | 5 |

`B` stands for `tools/research-season-check-2026-12-25`. Type the full path. The three parts don't depend on each other. Every row in `B/fixes-me.json`, `B/fixes-nj.json` and `B/fixes-ab.json` has a `why` and the old and new value.

## Part 1: Maine, live before Monday, December 28

Same PC card as the other Maine and New Hampshire fixes.

1. Finish and publish North Jersey first. Read `CLAUDE.md`, then `git pull`, `git status`, `node tools/agenda-backup.js`. Change `AGENDA.md` only by adding at the end or replacing exact text.
2. Do the apply steps of `tools/research-me-launch-week-2026-12-25/HANDOFF.md` (it covers the Maine live check too) and of `tools/research-nh-live-check-2026-12-25/HANDOFF.md`.
3. `git fetch origin research/season-check-dec-25`, then `git checkout origin/research/season-check-dec-25 -- tools/research-season-check-2026-12-25 tools/season-check.js tools/season-check-ok.json`.
4. Read these again with `tools/read-page.js`. If one has opened, change or drop its row in `B/fixes-me.json` first.
   - penobscotrivertrails.org ("closed until the snow flies" on Dec 25)
   - rangeleylakestrailscenter.org
5. `node B/apply.js me` (expect `fields changed: 74 skipped: 0`). A field changes only if it still holds the value this was written against. Safe to run twice.
6. `node tools/check.js`. On "All clear", preview, publish, `node tools/verify-live.js`.
7. In the preview, look at: North Star Orchards, Madison (was Closed every day of the year), Ocean Path, Acadia (was Out of season), Penobscot River Trails (should say it depends on the snow), Goose Rocks Beach (should say Open in daylight).

## Part 2: North Jersey, once its own work is published

1. Read skicampgaw.com again. If the hill has opened, drop its row from `B/fixes-nj.json`.
2. `node B/apply.js nj`. With all of the North Jersey counties in, expect `fields changed: 70 skipped: 0`. Libraries or a museum from a county that isn't in yet print `not listed yet`; that is fine, run it again after the next county.
3. Mountainside, Nishuane and Essex parks in Montclair are also in North Jersey's own `live-card-fixes.md`. If that session changed them already, they print as SKIP or already right. Leave them.
4. `node tools/check.js`, preview, publish.

## Part 3: Alberta, with or without its waiting batch

1. Look at Edmonton's toboggan hill status again (data.edmonton.ca, "Toboggan Hills"). On December 25 Gallagher, Queen Elizabeth, Emily Murphy and Whitemud were closed for lack of snow until further notice. If one has opened, take the first of its three `cx` entries out of `B/fixes-ab.json` and keep the other two.
2. `node B/apply.js ab` (expect `fields changed: 47 skipped: 0`), `node tools/check.js`, preview, publish.

## Optional: keep the check

`node B/apply-check.js` adds the comparison to `tools/check.js`, so every publish looks for new disagreements. It takes under a second.
- A new disagreement is a reminder and doesn't stop a publish. `node tools/season-check.js --list` shows it; `--accept` files it once it is fixed or fine.
- A backwards day range such as `5-0` does stop a publish, because the card then reads Closed every day.
- 144 cards are already filed as looked at (`tools/season-check-ok.json`). Most are a museum closed for winter whose grounds stay open.
- If only Maine's part is in, it names 6 North Jersey and Alberta cards. Parts 2 and 3 clear them.

## Test result

On a copy of `main` with the Maine live check, Maine launch week and New Hampshire fixes already in:
- Maine's part alone, and all three parts together, each ended `All clear. Preview, then publish.` with all 914 search tests passing, the optional check included.
- All three parts also applied to plain `main`, with nothing skipped, and a second run changed nothing.
- North Jersey's part was applied with all 157 waiting places added (stand-in map pins): 70 changed, 0 skipped.
- A deliberately backwards day range was caught.

Not run: anything in a browser. `check.js` prints two "Why go" notes; neither place is touched by these fixes.

## The worst ones

- **North Star Orchards, Madison, Maine:** Closed every day of the year, because its days were typed backwards.
- **Four Edmonton toboggan hills:** Open, while the city lists them closed for lack of snow. Another 25 Alberta hills said Open with or without snow, and now say it depends on the snow.
- **Penobscot River Trails, Maine:** Open, while its page says closed until the snow flies.
- **Campgaw Mountain, New Jersey:** Open from December, while its page says "Not yet open".
- **Stony Hill Farms, New Jersey:** Open, while its market is closed December 24 to June 1.
- **Lake Welch, New York:** Open on weekends and holidays, when that part of the park is closed in winter.
- **Ocean Path, Acadia:** Out of season all winter, though the park keeps that stretch of road open.
- **Eight New Jersey town and county parks and eight Maine ones:** Out of season for part of the year, though they are open all year.

Black Mountain, Bigrock and Spruce Mountain in Maine had the same trouble. The launch-week hand-off already fixes them, so they aren't here.

## Edge cases and calls made

- **"No hours posted, so plan a daylight visit"** is used for beaches and parks with nothing posted, the site's usual wording.
- **Eight Maine and eight New Jersey parks** became year-round because no closing is posted, not because a page says so.
- **McClellan Park (Milbridge) and the Elnora museum:** "seasonal" with no months posted. The months are a guess, so the cards say check ahead instead of closed.
- **Library summer hours** are treated as June to August unless the library gives months.
- **Rangeley Lakes Trails Center:** closed Dec 24 and 25 for wind and rain; the snow label is for the whole winter.
- **Hiking-only trails** listed as warm-season (Haystack, Hedgehog, Scopan, Little Wilson and others) were left alone unless an official page lists winter use.
- **B-52 Memorial, Greenville:** snowshoeing is listed, but the roads are rutted logging roads. Left out of season.
- **Casco Village Park, Acadian Landing, New Sweden museum, Breton museum:** the pages give no dates. Left as they are.
- **Alstede Farms:** 10 to 5 starts January 2; the end of winter hours (March) is a guess.
- **Fort Kent and Quarry Road trails:** their snow reports couldn't be read here. Fort Kent stays Open since its trails are open all year. Quarry Road is in the launch-week hand-off.
- **Discovery Wildlife Park, Innisfail:** its Light the Night evenings run while the card says out of season. Left as is.

## Look again in January

- About January 8: Campgaw and the four Edmonton hills. Their labels end January 10.
- After January 17: University of Maine at Farmington fitness center, whose card holds winter-break hours.
- When students leave: Maine Bound (Orono) may close over the break; its page doesn't say.
- Big SNOW, New Jersey, posts no hours for January 1 to 3.

## Pages that couldn't be read

None of these was a refusal aimed at this work; the PC may read them fine.
- middlesexcountynj.gov skating page (Roosevelt Park rink) and the dep.nj.gov Round Valley page: errors
- edmonton.ca tobogganing and outdoor rink pages: errors. The city's open data answered instead
- maineswedishcolony.info: no answer
- ponoka.ca/p/outdoor-winter-recreation: gone (404). It is the source link on the Ponoka Arena rink card, so that link needs replacing
- Fort Kent's and Quarry Road's live snow reports: drawn by outside widgets
- `refused-hosts.json` is unchanged, since these reads didn't come from the PC.

## Noticed, not changed

Seven rows hold the hours field twice (`h:null,h:"..."`): five in Maine, two in Alberta. The page reads the second one, so they show correctly.
