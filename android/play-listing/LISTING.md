# Google Play listing draft: Free Afternoons (org.freeafternoons.app)

Drafted Dec 20, 2026. Paste into Play Console. Facts checked against the live site and privacy.html.

## Main store listing

**App name** (30 max): `Free Afternoons`

**Short description** (80 max, 68 used):
`Family adventures in Maine, New Hampshire, North Jersey and Alberta.`

(Play's metadata policy frowns on promotional words like "free" in the title and short description. "Free Afternoons" is the brand name, so it should pass. If a reviewer objects, say it is the site's name, freeafternoons.org.)

**Full description** (4000 max, about 1,570 used):

```
Free Afternoons helps you find somewhere good to go today. Pick a day and how far you'll drive, and see what's open across Maine: more than 2,300 places, over 1,400 of them free.

It was built by a homeschooling dad for families like his, and it's for anyone with kids and an afternoon to fill.

WHAT YOU'LL FIND
• Places open on the day you pick, with hours, cost, parking and drive times from your town
• Nature preserves, beaches, museums, farms, libraries, playgrounds, trails, lighthouses and more
• Events at libraries, museums, parks and farms
• Filters for free, indoor or outdoor, dog-friendly, stroller-friendly, restrooms and pick-your-own
• Family deals: library passes, Museums for All, free days and kids-free admission
• Homeschool programs, and the subjects each place fits, from science and math to Maine Studies
• Weather for each day, daylight left, and tides on the coast
• A map of everything nearby
• Homeschool Resources: Maine's homeschool law in plain words, advice, and local co-ops and groups
• Free help for families: food, health, housing, heat and legal help, from official sources

PLAN ADVENTURES TOGETHER (optional free account)
• Post a trip and invite friends, or open it to other families
• Chat with the families who are going
• Share tips about places and keep a Want to go list

Every listing is checked against official pages, usually the place's own website. There are no ads and no trackers, and nothing about you is ever sold. Browsing needs no account.

Also inside: Central Alberta, North Jersey and New Hampshire, a tap away in the region menu.
```

**Graphics** (all in this folder):
- App icon: `app-icon-512.png` (512×512, 32-bit PNG)
- Feature graphic: `feature-graphic.png` (1024×500; banner photo, the owner's own)
- Phone screenshots: `screenshots/phone-1-cover.png` … `phone-7-homeschool.png` (1080×1920, in this order). Taken from the live site on Dec 20 (Brunswick as the starting town).

**Category:** Travel & Local. **Tags:** pick up to five Play suggests near "Travel guide", "Family", "Outdoors", "Parenting", "Education".
**Contact details:** the site's contact address (the one on privacy.html), and website `https://freeafternoons.org`.
**Privacy policy:** `https://freeafternoons.org/privacy.html` (it already says it covers "the Free Afternoons app").

## App content (Policy › App content)

**Privacy policy:** as above.

**Ads:** No, the app has no ads.

**App access:** "All or some functionality is restricted". Instructions for reviewers:
> Everything about places, events, the map, Homeschool Resources and Free help works without an account. Trips, chat, tips and saved lists need a free account: tap Sign in, then "Continue with Google" (use any Google account) or enter an email address to get a one-time code.

**Content rating** (IARC questionnaire): category "Reference, News, or Educational".
- Violence, fear, sexuality, language, crude humor, controlled substances, gambling: all **No**.
- Users can interact or exchange content (text chat, messages, tips): **Yes**.
- Shares the user's current physical location with other users: **No** (trips name a place and time a family chooses; the device's location never leaves the phone).
- Digital purchases: **No**. Unrestricted web browsing: **No**.
- Expected result: Everyone / PEGI 3, with "Users Interact".

**Target audience:** **18 and over** only. Accounts are for adults (the member rules and privacy page say so), and the app is a planning tool for parents. Answer **No** to "could your store listing unintentionally appeal to children". Choosing 18+ keeps the app out of the Designed for Families program.

**News app:** No. **Government app:** No. **Financial features:** None. **Health:** None.

**Data safety:**
- Collects or shares required user data: **Yes**.
- Encrypted in transit: **Yes** (HTTPS only).
- Account creation: **Other** (one-time code by email) and **OAuth** (Sign in with Google).
- Delete account URL: `https://freeafternoons.org/privacy.html#choices` (Account › Delete my account, or email).
- Users can ask for some data to be deleted without deleting the account: **Yes** (delete their own messages and tips; email for anything else).
- Data **shared** with third parties: **None.** Supabase, Resend, Google sign-in, Cloudflare Turnstile and the push services act for the site as service providers, which Play doesn't count as sharing.

| Data type (Play's names) | Collected | Optional? | Purposes |
|---|---|---|---|
| Personal info › Name (family name the member picks; Google's name if they use Google sign-in) | Yes | Optional | App functionality, Account management |
| Personal info › Email address | Yes | Optional | App functionality, Account management |
| Personal info › User IDs (account ID) | Yes | Optional | App functionality, Account management |
| Photos and videos › Photos (Google profile photo link, only with Google sign-in; stored, never shown) | Yes | Optional | Account management |
| Messages › Other in-app messages (trip chat, messages between friends) | Yes | Optional | App functionality |
| App activity › Other user-generated content (trips, notes, tips, Want to go list, favorites) | Yes | Optional | App functionality |
| App activity › Other actions ("still true?" votes, friend requests, blocks, reports) | Yes | Optional | App functionality, Fraud prevention, security, and compliance |
| Device or other IDs (push notification address, only if notifications are turned on) | Yes | Optional | App functionality |

Not collected: location (the location button finds the nearest town on the phone and keeps only that town on the phone; weather is fetched for the town), financial info, health, contacts, calendar, files, audio, web history, diagnostics and crash logs (there's no analytics).
"Optional" because every account feature is opt-in; browsing needs nothing.

## Android permissions the app asks for, and why
- Notifications (Android 13+): trip and friend notices, only if the member turns them on.
- Location (only when the member taps the location button): passed to the page to pick the nearest town. Foreground only, so no Play location declaration is needed.
