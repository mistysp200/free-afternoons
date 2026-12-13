# Legal clean-up: hand-off for the PC session

Branch: `research/legal-fixes`. Delete this folder (`tools/legal-research-2026-12-13/`) before merging to main.

## What's on the branch
- `tools/build-legal.js` (new): writes `privacy.html` and `terms.html` (member rules) for all three sites from one template:
  root (Maine), `reddeer/` (Canadian spelling, data stored in Canada with a note on US services), `nnj/` (accounts not open yet, noindex).
  `node tools/check.js` now runs it, so the six pages are always rebuilt. Edit the wording in build-legal.js, never in the generated pages.
- `index.html`:
  - "Before you post" box: a member agrees to the member rules once, before their first trip, chat message or tip.
    Saved on their account as `terms` (and `terms_at`) in Supabase user metadata. `TERMS_V` must equal `EFFECTIVE` in build-legal.js; check.js fails if they differ.
  - Trip chat: Report and Block on other families' messages; moderators see report reasons with a Clear button; Account lists blocked families with Unblock.
    These stay hidden until the chat-safety SQL is applied (same degrade pattern as friend groups).
  - A reported message sends moderators a "chat_report" notice.
  - Privacy pop-up names unpkg, Turnstile (Cloudflare) and Resend, mentions report and block, links both pages, and gives the contact email.
  - About and tour wording softened: no more "Every listing is checked against the place's own website".
  - Footer on all three sites: Privacy · Member rules (each region links its own pages).
- Trip safety (all three sites):
  - Every trip shows "Meet at the listed place, tell someone where you're going, and report anything that feels off." The chat note and the Plan form say the same.
  - New accounts can host trips 3 days after joining (joining works right away). The Plan button explains the wait using the `my_host_wait` database function; with no such function it does nothing.
  - The database refuses a trip whose place isn't on the site's list, and a trip from an account under 3 days old. Moderators can let a family host early in the SQL editor or console: `select approve_host('their email');`
  - "Safe" wording softened in the rules box, the pop-up, the privacy page and the member rules.
- `tools/listed-places-sql.js` (new): writes `supabase/listed-places-<region>.sql` (private folder, not in the repo) from places.js.
  **After adding or renaming places, run it and paste the file into that region's Supabase SQL editor**, or trips at the new place will be refused.
- `tools/build-reddeer.js`, `tools/build-nnj.js`: dropped the lines that swapped the privacy links for the pop-up.

## Before publishing
1. `node tools/check.js` must print All clear.
2. Set `EFFECTIVE` (tools/build-legal.js) and `TERMS_V` (index.html) to the publish date, run check.js again.
3. Confirm in Supabase (Authentication > Emails > SMTP) that both projects send sign-in codes through Resend, since the privacy page says so.
4. The chat-safety SQL and the push-function change are applied from the cloud, only after the owner's yes. They are not in this repo on purpose (the repo is public).
   Publish the site after the SQL is live, so the pages and the buttons match.
5. Preview all three sites: sign in, post a tip or a chat message (the rules box shows once), Report and Block on another account's message, Account > Families you blocked.
6. After publishing, open /terms.html, /reddeer/privacy.html, /reddeer/terms.html, /nnj/privacy.html and /nnj/terms.html live.
