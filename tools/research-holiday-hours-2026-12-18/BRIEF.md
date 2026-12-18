# Holiday-hours check (Dec 18, 2026): brief for helpers

Free Afternoons lists places for families. About 50 listings say only "closed major holidays" (or similar). For each place in your batch file
(`batch-X.json`: dir, name, town, current hours text `hs`, website `web`, any saved links `res`), find on the PLACE'S OWN OFFICIAL PAGE
whether it is closed or has changed hours on **Thu Dec 24 2026, Fri Dec 25 2026, Thu Dec 31 2026 and Fri Jan 1 2027** (Alberta also: Dec 26 Boxing Day is a Saturday, note it if posted).

## Rules
- Official sources only: the place's own website, its parent organisation's site (city, county, state, national park/refuge service, university), or its current Facebook page for small out-of-the-way places. NO Yelp, Google Maps/business data, TripAdvisor, aggregators, news stories.
- Only record what the page actually says about those four dates (or a standing rule that names them, e.g. "closed Christmas Day and New Year's Day"). Do not infer from "major holidays" alone: that is exactly the loose wording we are trying to replace. If the page says "closed on all statutory holidays" and the city/province page names which days are statutory, you may use that: Dec 25 and Jan 1 are statutory in Alberta, Dec 26 (Boxing Day) is NOT a general statutory holiday; federal holidays in the US include Dec 25 and Jan 1 only (Dec 24 and 31 are not). Say which page names the days.
- Early closings count (e.g. "closes at 2 pm Dec 24"): record them as a partial closure with a short note.
- Never invent. If no official page gives the dates, status is "none" and the place keeps its wording.
- A tool failure, timeout, 403, or bot block is NOT "none". Use status "retry" with the error. maine.gov, dep.nj.gov and some other sites block scripts; for those try Facebook or the parent organisation, and otherwise return "retry". Do not hammer a site that refuses you: after a refusal, no more requests to it or its subdomains.
- Don't use WebFetch. Use the shell script: `node tools/research-holiday-hours-2026-12-18/grab.js <url>` prints only the holiday/closure/hours sentences plus useful links; add `--all` to print the page text (first 6000 chars) when the filtered output is thin. It also reads PDFs. Follow the links it lists (holiday schedule, hours, closures, news/alerts pages, calendar). Pages are often hours-by-season: make sure the dates you record are for THIS holiday season (2026–27), not last year's posting. If the page shows last year's schedule only, status is "none" (say so in notes).
- Be polite: at most one request a second, and stop after about 8 page fetches per place.
- American spelling for Maine and NJ; Canadian for Alberta ("centre", "Boxing Day").

## Output
Write a JSON array to `tools/research-holiday-hours-2026-12-18/out/<batch>.json`, one object per place, same order as the batch file:
```
{"dir":".","n":"Name","t":"Town","status":"confirmed"|"none"|"retry",
 "cx":[["2026-12-24","2026-12-25"],["2026-12-31"],["2027-01-01"]],   // closed whole days; dates as YYYY-MM-DD; a one-day closure is a one-element list; consecutive days can be a range
 "part":[["2026-12-24","Closes at 2 pm"],["2026-12-31","Closes at 4 pm"]],  // partial days: date and short note (what the page says)
 "open":["2026-12-26"],      // optional: dates the page confirms are OPEN as normal (so we know they were checked)
 "url":"https://page that says it", "quote":"short paraphrase of what the page says (own words, not copied text)", "notes":"anything odd: last year's schedule only, page undated, etc."}
```
Only include in `cx` days the page says are CLOSED. Leave arrays empty if none. Finish by returning a 3-line summary: counts of confirmed / none / retry and any place that needs a closer look.
