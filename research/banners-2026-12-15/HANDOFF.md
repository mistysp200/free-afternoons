# Banner swap (Maine + Alberta), Dec 15

The owner picked these on Dec 14 (evening). North Jersey is untouched: its hero, preview and wash stay as they are.

## Files on this branch (already sized and compressed, EXIF stripped)

| Path | Size | What |
|---|---|---|
| `hero-maine.jpg` | 2400x800, 176 KB | Maine banner: the owner's own photo from the Cathedral Trail on Katahdin (sky up top, ridge and distant hills below). Replaces the summit-clouds photo. |
| `reddeer/hero.jpg` | 1800x600, 266 KB | Alberta banner: Three Sisters from Policeman Creek, Canmore. Replaces Abraham Lake. |
| `preview.jpg` | 1200x630, 141 KB | Maine link preview: the owner's own photo of two hikers at Chimney Pond below Katahdin's wall. Replaces Jordan Pond. |
| `about-maine.jpg` | 480x600, 50 KB | Maine About panel: the owner's own photo of a hiker on the Knife Edge (seen from behind). New file. |

Bring them over with:

```
git fetch origin research/banners-dec-15
git checkout origin/research/banners-dec-15 -- hero-maine.jpg reddeer/hero.jpg preview.jpg about-maine.jpg
```

Don't merge the branch itself. `research/` is git-ignored on main. The mockups in this folder (`mock-me-desktop.jpg`, `mock-me-phone.jpg`) are only for reference.

## Code changes (index.html is the Maine page; the build scripts make the other two)

1. **Maine wash, lighter.** In `index.html`, change the start of the `.hero` rule from
   `linear-gradient(color-mix(in srgb,var(--sea) 80%,transparent),color-mix(in srgb,var(--sea) 80%,transparent))`
   to
   `linear-gradient(color-mix(in srgb,var(--sea) 40%,transparent),color-mix(in srgb,var(--sea) 20%,transparent))`
   That's 40% at the top, behind the headline, fading to 20% at the bottom, against today's flat 80%. Keep `url(hero-maine.jpg) center 70%/cover` as it is.
   Also add `.hero h1,.hero>p{text-shadow:0 1px 3px rgb(0 0 0/.35)}` (use the hero's real selectors) so the subtitle stays readable over the bright clouds.
2. **Keep North Jersey's 80% wash.** `tools/build-nnj.js` doesn't touch the gradient today, so it would inherit Maine's lighter one. Add a `rep` that turns the new Maine gradient string back into the old 80%/80% one, and a `rep` that removes the new text-shadow rule.
3. **Alberta's wash rep.** `tools/build-reddeer.js` line ~76 matches the old 80%/80% string. Change its first argument to the new Maine string (40%/20%), and keep its output (72%/52%) as it is. Also add a `rep` that removes the text-shadow rule, or keep it if it looks fine there (it's harmless).
4. **Maine preview alt text.** In `index.html`, change `og:image:alt` to `Two hikers at Chimney Pond below Katahdin, Baxter State Park, Maine`. Update the first argument of the matching `rep` in **both** `tools/build-reddeer.js` (line ~68) and `tools/build-nnj.js` (line ~39), so each still swaps in its own alt text.
5. **About photo (Maine only).** In the `#about` dialog in `index.html`, right after the `<h3 id="aboutTitle">`, add something like:
   `<img src="about-maine.jpg" width="480" height="600" alt="A hiker on the Knife Edge of Katahdin, Baxter State Park" loading="lazy" style="float:right;width:min(34%,140px);height:auto;border-radius:10px;margin:2px 0 8px 14px">`
   Then add a `rep` in both build scripts that removes that exact `<img ...>` line, so Alberta and North Jersey don't get it. Check that `about-maine.jpg` doesn't appear in `reddeer/index.html` or `nnj/index.html`.
6. **Alberta photo credit.** In `tools/build-reddeer.js` (line ~92), replace `Photo: Abraham Lake, by Joli Rumi (...)` with:
   `Photos: Three Sisters from Policeman Creek, Canmore, by Jakub Fryš (<a href="https://commons.wikimedia.org/wiki/File:Three_Sisters_from_Police_Creek.jpg" rel="noopener">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener">CC BY-SA 4.0</a>, cropped); link preview: Abraham Lake, by Joli Rumi (<a href="https://commons.wikimedia.org/wiki/File:Abraham_Lake_in_Alberta.jpg" rel="noopener">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener">CC BY-SA 4.0</a>, cropped).`
   Alberta keeps its own Abraham Lake `reddeer/preview.jpg`, so both credits stay. Also update the `/* hero: ... */` comment if there is one.
   The license is CC BY-SA 4.0 (author Jakub Fryš, original 4928x2772, cropped to 3:1).
7. The Maine photos are the owner's own, so they need no credit line.

## Then

- Rebuild with `node tools/build-reddeer.js` and `node tools/build-nnj.js`, then run `node tools/check.js` and publish only on All clear.
- Check the Maine hero on desktop and at phone width. The headline and subtitle should read clearly and the yellow Filters button should stand out.
- `jordan-pond.jpg` isn't referenced anywhere on main; leave it unless you want to tidy.
