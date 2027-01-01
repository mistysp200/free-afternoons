# Brief: second reading of Vermont food picks (research only)
Read BRIEF.md in this folder first for what the picks are and the source rules (official pages only; never go around a refusal; no mcp__hearthbot__ tool; no other agents; public repo, no private names). You did NOT write these picks. Your job is to catch mistakes before they go on a public family website.

For every pick in /home/claude/w/food/out/<County>.json, open its page (web, or the first src) fresh with WebFetch and check:
1. Is it open now, and is the page really this business in this town in Vermont? A new owner, closing, sale or move?
2. MONTHS: does "m" hold? "all" needs a sign of winter running or no sign of a season. A seasonal stand must end in a month the source supports. If the page shows more open months than we have, widen it.
3. "w": is every word supported by the page (dishes, kids' menu, family wording)? Under 90 characters, warm and plain, no closing full stop, no exclamation mark, no prices, hours or brochure words, nothing a Vermonter would find obvious.
4. Address (street, town, ZIP), town label, "k" kind, and that "web" opens the right page (give the better page if the link is wrong). Never keep a link that leads to a gambling or parked page.
5. Suits families; no bar; kitchen or prepared food is real.
Also settle what the pick's "note" says is unsure, when one more read or search can. At most 2 reads per pick, 3 for a weak one. Reads are limited by the hour and shared: on a limit error, save, `sleep 590` up to 6 times, go on.

Write /home/claude/w/food/check/<County>.json as you go (save every 5 picks), and copy it to check/ in this folder: a list with one entry for EVERY pick:
{"n":name,"t":town,"v":"ok"|"fix"|"drop"|"unread","set":{only the fields to change, with the new value},"why":"short reason, with what the page says","url":"page read"}
"unread" = could not be read this time; say what was seen and whether you would keep it. Use "drop" when it is closed, not for families, or nothing official supports it.
Final message, 6 lines at most: counts by county and verdict, each drop with the reason, anything still unsure.
