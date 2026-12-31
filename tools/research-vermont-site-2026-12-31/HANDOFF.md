# Vermont site: hand-off (UNFINISHED, paused Dec 31, 2026, 5:31 PM ET)

Branch: research/vermont-site-dec-31. Nothing here is live. Do not merge yet.

## Done
- vt/ builds with `node tools/build-vt.js`: 255 towns, colors, icons, invite, privacy, terms, homeschool, help (43 entries), 16 reading stories.
- It holds 5 places (the Vermont ones the New Hampshire site already lists) and no events or food yet.
- Hidden: `HIDDEN = ["vt"]` in tools/build-lib.js is the one switch. While "vt" is there: noindex, not in the sitemap, not in any region menu. check.js fails if a public page links to it.
- `node tools/check.js` said All clear on this branch (Dec 31).
- Maine, New Hampshire, North Jersey and Alberta index.html are byte for byte the same as main f7f14373e.
- Live files that do change: sw.js, nh/sw.js, nnj/sw.js, reddeer/sw.js, signed-in.html, 404.html (each only learns the /vt/ address).

## Not done
1. Banner: vt/hero.*, vt/preview.jpg and vt/invite/card.jpg are New Hampshire's pictures as STAND-INS. Must be replaced. Needs 6 to 10 open-license candidates, a contact sheet, banners.json, use-banner.js, and vt/hero.json (y, by, credit).
2. Reading photos: reading/images.json is a first list, pictures not yet looked at. No vt/read/ folder.
3. Second fact check of reading stories 1, 3, 5, 7, 8, 10, 11, 12 (index from 0), of the holidays in 1 V.S.A. 371, and of the open points in homeschool/NOTES.md. If factcheck/ is here, it is partial.
4. Settings: region-check.json names.vt, holiday-tests.js, local-pins/regions.js, event-feeds.json, town-rec.json.
5. Database SQL for region "vt": not written. It goes in the private project files, never on this public branch. Not run.
6. Place, event, food and sports files from the other Vermont branches; then build-drive.js, build-near.js.
7. Phone and desktop pictures of the page. The page has not been looked at in a browser yet.

## Other notes
- H.930 became Act 122 of 2026; it did not change 16 V.S.A. 166b. Details in homeschool/NOTES.md.
- Town list is made by make-towns.py from census/.
