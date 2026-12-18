# "Did you know?" facts: how to write them

The open listing shows one "Did you know?" fact, a new one every 3 days per place (field `dy`, see CLAUDE.md). Each browser rests a fact it has shown for six months, showing facts it has never shown first, so the more facts a place has, the longer each one rests: 6 facts give a daily visitor about 16 days between repeats, and anyone opening the place monthly a full six months. Add facts with `node tools/add-facts.js <dir> facts.json` (it refuses repeats). This is the house voice for them. Read it before writing any.

## What goes in
- **The bar (the owner's words): related, interesting, pertinent, family-friendly, often quirky and fun.** If it reads like a plaque or an annual report, find the odd detail or cut it.
- **Facts, never advice.** How to visit, when to go and what to bring belong in Local tip (`tip`) or Heads up (`hu`). "Cross to the island at low tide" is a tip. "The island was a summer camp for 60 years" is a fact.
- **Named for someone? Say who.** Any place named after a person gets a one-line "who was this" fact, as long as a source actually says who they were. If nobody knows, skip it. Never guess.
- **Otherwise only when it's genuinely interesting.** Quality over count.
- **The place doesn't need a story of its own.** A cool fact about what's there works too: strawberries at a pick-your-own farm, beavers on a pond trail, the physics of a sled on a sledding hill. Think expansively, from anything in the listing, even a word in its name. A library can take any wonderful fact about almost anything, since there's a book on it. Sideways is good: a weird Barnum & Bailey fact for a traveling circus, a dog breed at a dog park, the Zamboni at a rink. The listing or the place's own page has to show the thing is really there (never guess a species), and the fact is worded about the thing, so it never claims something about this place. A place's own story comes first.
- **No repeats, ever.** One fact belongs to one listing, across all three sites. If a subject runs out, research more facts. A reworded twin of another fact is a repeat.
- **4 to 6 facts a place** where there's material (more is fine). One is fine when that's all there is.

## The voice
- **Like a person talking, not a plaque.** Casual, warm, quick. Plain words.
- **One surprising, specific detail, then stop.** A number, a name, a date that means something. No wind-up.
- **1 or 2 sentences, about 35 words at most.**
- **Wry is welcome, corny is not.** Dry understatement and a light twist at the end are good. No puns, no "fun fact", no "believe it or not", no exclamation marks.
- **Start with the subject.** The heading already says "Did you know?", so never begin "Did you know that…".
- **Never obvious.** "This beach has sand" fails. If an adult would shrug, cut it.
- **Family-friendly.** Wars, shipwrecks and hard history can be stated plainly, without gore or anything a parent of a seven-year-old would wince at reading aloud.
- **No research notes, no hedging** ("reportedly", "sources say"). If it isn't solid, leave it out.
- Spelling: American for Maine and North Jersey, Canadian for Alberta.

## Sources
- **Always our own words.** Never copy or closely echo a source's phrasing, and never quote it. Quote marks only around names (a poem title, a nickname).
- Each fact keeps one source link: `["The fact.","https://source"]`.
- Good sources: the place's own site, state and federal agencies (parks, NOAA, USGS, NPS, Parks Canada), land trusts, town and county pages, historical societies, museums, universities. For facts about what's there: extension services, science agencies, natural history and science museums, national libraries, a sport's governing body.
- Wikipedia only to find leads. Confirm the fact on a source above and link that one.
- maine.gov blocks scripted fetches but loads in a real browser.

## Examples of the tone (invented, for style only)
- Good: "Every granite block in the seawall was cut here and floated over on a raft. The raft sank twice."
- Good: "Named for Ada Burns, who taught at the one-room school across the road for 41 years and walked to it every one of them."
- Too corny: "Fun fact: this park is a real 'shore' thing!"
- Too flat: "This park was established in 1974 and is maintained by the town."
- Advice, not a fact: "Bring binoculars for the osprey nest."
