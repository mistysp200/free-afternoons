# Gaps log

Gaps in the listings or the way we work, why each happened, and the standing fix so it doesn't happen again. Add every new gap here as it's found.

`node tools/check.js` warns (without blocking) about two of these on all three sites: pins under 4 decimals, and places named in a listing's text that have no listing of their own. `node tools/check.js --gaps` prints the lists.

| Found | Gap | Why it happened | Standing fix |
|---|---|---|---|
| Dec 13 | Mini golf barely listed | No kind-of-place checklist | 60-kind checklist per region; family businesses included, not shops |
| Dec 13 | Places named inside a listing but not listed (Stoddard Shell Museum, Fitzgerald rec area) | No check that mentioned places exist | Sweep listing text; check.js warns |
| Dec 13 | Town parks mostly missing | Research went by attraction, not by town | Town-by-town parks and rec sweep in every region |
| Dec 13 | Map pins in wrong spots | Coordinates typed or estimated by hand, never looked up (the map code is fine) | Pins at entrance or parking, 4-5 decimals; check.js warns; OpenStreetMap audit (pin-tiles.js, pin-audit.js, apply-pins.js); held pins in tools/pin-review.md |
| Dec 13 | No family discounts | Never researched | Dec 14: official-source sweep of every paying place (Museums for All, library passes, free days, by donation, kids free, reading programs, low-income rec passes); `dl` field per place, "Family deals" filter chip. Recheck dated deals yearly |
| Dec 13 | No birthday party info | Never researched | Hosts parties and Pavilion rental tags from each place's own site |
| Dec 13 | Two sessions ran in one folder | Overlapping starts | One PC session per folder at a time |
| Dec 13 | Big places pinned at the wrong way in: the middle of a park, a different car park, or the park instead of the spot in brackets ("Harriman State Park (Lake Welch Beach)") | One pin per listing, picked without the trail map | New listings: pin the lot the `pk` text names, from the place's own map; a spot in brackets gets that spot's own lot; never a park's centre |
| Dec 13 | Search was loose: any word anywhere, labels gave every beach "park", no plurals, pairs, synonyms or typos; browsing bonuses outweighed distance (Wiscasset buried nearby parks) | Substring matching on raw text and full labels; bonuses were points, not minutes | `SRCH` block (whole words, pairs, synonyms, typos, sound-alikes last), clean kind words, bonuses capped at a fifth of the drive; 200+ search tests in check.js |
| Dec 13 | Places named in text weren't linked, and the named-but-unlisted check read only listings (it missed events, food picks and hours text, so Fitzgerald Conservation Area slipped by) | Names were plain text; the check's pattern needs 3+ words ending in a kind of place | Every listed place named in listing, event or food text links to its small card (`PLNK`, tested by tools/link-tests.js in check.js); `--gaps` reads events, food and hours too; names the pattern can't catch go in its `ALLOW` list |
| Dec 15 | Cheap public-open campus, museum and culinary-school cafés missing from food picks (owner's Bowdoin Smith Union tip) | Food picks came from OpenStreetMap restaurant tags and tourism lists, which skip spots inside colleges and museums | New "campuscafe" row in the 60-kind checklist; walk every college, museum and culinary program per region; own-site proof of public access and hours |
| Dec 15 | ~1,100 researched places sat unapplied for two days | Apply step skipped; nothing checked that research had landed | Each research folder gets a status line in AGENDA.md (waiting / applied with commit), and the next hand-off lists anything still waiting first |
| Dec 18 | Sports & clubs tab thin outside Greater Portland | The tab started from places already listed; leagues, rec departments and studios weren't a listing kind before Dec 17 | Region-by-region research of town rec, leagues, studios and clubs from their own sites; held lists carry the rest into the next pass |
| Dec 18 | New club listings outranked places to visit in general searches ("swimming" put swim clubs over pools) | A club's name matches the search word as strongly as a pool's | SRCH `org`: Sports & clubs teams, clubs, camps and rec programs on set dates match at half strength; classes keep full strength |
