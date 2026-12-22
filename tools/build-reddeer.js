/* Builds the Central Alberta sister site (reddeer/index.html) from the Maine page (index.html).
   Run from the project folder:  node tools/build-reddeer.js
   Every replacement must match exactly as many times as expected, or the build stops with an error,
   so a change to the Maine page can never slip through half-converted. Data lives in reddeer/places.js
   and reddeer/towns.js; images in reddeer/. Fonts are shared with the Maine site (../fonts/). */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const { setCsp, switcherHTML, placeCount } = require("./build-lib");
/* regions in the logo menu on the Maine and Alberta pages; add "nj" when North Jersey launches */
const MENU = ["me", "ab", "nj", "nh"];

/* ---- Red Deer settings ---- */
const RD = {
  /* Maine's Supabase project, shared by all three sites since update 26 (supabase/026_alberta.sql): one sign-in everywhere,
     Alberta's trips, tips and trip notices are region "ab". (The old Red Deer project, bktquiidgteefvvlroek, is retired.)
     Empty: the page runs without accounts and trips. */
  sbUrl: "https://villxtnwlhzvkhsgepbm.supabase.co",
  sbKey: "sb_publishable_V08y8wjRmSHmPQwBmKUftA_gelYeSgf",
  /* the local point person's first name, shown in the banner. Leave empty until launch. */
  contact: "",
  /* true once the site is announced: lets search engines list it */
  launched: true,
};

const placesSrc =fs.readFileSync(path.join(ROOT, "reddeer/places.js"), "utf8");
const { n: nPlaces, label: NP0, free: NFREE } = placeCount(placesSrc, 50);
const NP = NP0; /* one counting rule for every site: tools/build-lib.js placeCount (live places, rounded down: Maine 100, others 50) */

/* Maine's place count ("500+") in the page's five spots follows places.js, rounded down to the hundred */
const meSrc = fs.readFileSync(path.join(ROOT, "places.js"), "utf8");
const { n: meN, label: MENP0, nf: meNF, free: MEFREE } = placeCount(meSrc, 100);
const MENP = MENP0;
/* and its free count in the tagline's two spots ("1200+ of them free") */
const ME_FREE = [/(<span class="nplaces">)\d+\+(<\/span> of them free)/g, 3];
const ME_COUNT = [/(content="|see |<span class="nplaces">|Free Afternoons: )\d+\+((?:<\/span>)? (?:places|options))/g, 6];
{
  const f = path.join(ROOT, "index.html"), orig = fs.readFileSync(f, "utf8");
  const hits = (orig.match(ME_COUNT[0]) || []).length;
  if (hits !== ME_COUNT[1]) throw new Error(`index.html: expected ${ME_COUNT[1]} Maine place counts, found ${hits}`);
  const fh = (orig.match(ME_FREE[0]) || []).length;
  if (fh !== ME_FREE[1]) throw new Error(`index.html: expected ${ME_FREE[1]} Maine free counts, found ${fh}`);
  const was = orig.replace(ME_COUNT[0], `$1${MENP}$2`).replace(ME_FREE[0], `$1${MEFREE}$2`);
  if (was !== orig) console.log(`index.html: Maine counts set to ${MENP} (${meN} places), ${MEFREE} free (${meNF})`);
  /* Maine's logo menu follows MENU, so switching a region on never means hand-editing index.html */
  const menuRe = /<button type="button" class="logob" id="siteSw"[\s\S]*?<div class="sitem" id="siteMenu" hidden>[\s\S]*?<\/div>/g;
  if ((was.match(menuRe) || []).length !== 1) throw new Error("index.html: expected one logo menu");
  const now = setCsp(was.replace(menuRe, () => switcherHTML("me", MENU)), "index.html");
  if (now !== orig) fs.writeFileSync(f, now);
  if (now !== was) console.log("index.html: script fingerprint refreshed");
}

let s = fs.readFileSync(path.join(ROOT, "index.html"), "utf8").replace(/\r\n/g, "\n"); /* Windows checkouts may be CRLF */
function rep(a, b, n = 1) {
  const got = s.split(a).length - 1;
  if (got !== n) throw new Error(`Expected ${n} match(es), found ${got}:\n  ${a.slice(0, 160)}`);
  s = s.split(a).join(b);
}
function repRe(re, b, n = 1) {
  const got = (s.match(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g")) || []).length;
  if (got !== n) throw new Error(`Expected ${n} match(es) of ${re}, found ${got}`);
  s = s.replace(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g"), b);
}

/* ---- head ---- */
/* example searches in the search box: only ones this region's data supports (no tide pools) */
rep(`const QEX=["sledding:12-3","ice skating:12-3","cross country skiing:12-3","snowshoeing:12-3","Christmas trees:11-12","maple sugaring:3-4","waterfalls:4-11","bird watching:4-10","hiking:4-11","disc golf:4-11","sea kayaking:5-9","boat tours:5-10","tide pools:6-9","splash pads:6-8","beaches:6-9","pick your own:6-10","blueberries:7-8","apple picking:9-10","pumpkins:9-10","corn maze:9-10","lighthouses","planetarium","farm animals","trains","museums","story time"];`, `const QEX=["sledding:11-3","tobogganing:11-3","ice skating:11-3","cross country skiing:11-3","wave pool","dinosaurs","fossils","trains","trampoline","climbing","museums","story time","hiking:5-10","waterfalls:5-10","bison:5-10","horseback riding:5-9","canoe:5-9","disc golf:5-10","splash pads:6-8","strawberries:6-7","pick your own:7-9","pumpkins:9-10"];`);
/* the Homeschool Resources page (homeschool.js) is Maine only until this region has its own homeschool.js */
if (!fs.existsSync(path.join(ROOT, "reddeer/homeschool.js"))) repRe(/<script src="homeschool\.js(\?v=[0-9a-f]*)?"><\/script>\n/, "");
/* the reading column (reading.js) shows only where this region has its own reading.js */
if (!fs.existsSync(path.join(ROOT, "reddeer/reading.js"))) repRe(/<script src="reading\.js(\?v=[0-9a-f]*)?"><\/script>\n/, "");
/* Maine-only banner treatment and photo credit */
repRe(/\/\*MAINE-BANNER\*\/[\s\S]*?\/\*END-MAINE-BANNER\*\/\n/, "");
rep(`  <span class="phcred by">Photo: Ryan Knaus</span>\n`, "");
// Food nearby distances in km
rep(`const fdist=mi=>mi<0.25?"steps away":(mi<9.95?mi.toFixed(1):Math.round(mi))+" mi";`, `const fdist=mi=>mi<0.25?"steps away":(mi*1.609<9.95?(mi*1.609).toFixed(1):Math.round(mi*1.609))+" km";`);
// About dialog stays, with its own opening paragraph per region
rep(`Free Afternoons was built by a homeschooling father of twins who wanted a simple way for families to find new places and explore Maine with friends, without digging through Facebook and Yelp to get there.`, `Free Afternoons was made as a gift, a simple way for families to find new places and explore central Alberta with friends, without digging through Facebook and Yelp to get there.`);
/* privacy.html and terms.html here are this region's own pages (tools/build-legal.js) */
rep(`<title>Maine Family Adventures &amp; Homeschool Field Trips · Free Afternoons</title>`, `<title>Central Alberta Family Adventures &amp; Home-Ed Field Trips · Free Afternoons</title>` + (RD.launched ? "" : `\n<meta name="robots" content="noindex">`));
rep(`content="${MENP} places across Maine for homeschool field trips and family adventures, free, indoor and outdoor. Plan a trip and bring friends old and new."`, `content="${NP} places around central Alberta for home-ed field trips and family adventures, free, indoor and outdoor. Plan a trip and bring friends old and new."`, 2);
rep(`<meta property="og:title" content="Free Afternoons">`, `<meta property="og:title" content="Free Afternoons · Central Alberta">`);
rep(`content="https://freeafternoons.org/"`, `content="https://freeafternoons.org/reddeer/"`);
rep(`content="https://freeafternoons.org/preview.jpg"`, `content="https://freeafternoons.org/reddeer/preview.jpg"`);
rep(`content="Two hikers at Chimney Pond below Katahdin, Baxter State Park, Maine"`, `content="Snow-capped Rockies above Abraham Lake, Alberta"`);
rep(`a planner for family adventures across Maine, made for homeschool families. Pick a day and drive time to see ${MENP} places`, `a planner for family adventures in central Alberta, around Red Deer, made for home-educating families. Pick a day and drive time to see ${NP} places`);
rep(`href="fonts/`, `href="../fonts/`, 2);
rep(`src:url(fonts/`, `src:url(../fonts/`, 2);
/* the faith symbols in the footer stay on the Maine page only, along with the font that draws one of them */
repRe(/<div class="faiths"[\s\S]*?<\/svg>\n\s*<\/div><\/footer>/, "</footer>");
/* Alberta: the day cards get a firmer tint, so their text reads over the bright mountains */
rep(`color-mix(in srgb,var(--sea) 60%,#000) 32%,transparent)`, `color-mix(in srgb,var(--sea) 60%,#000) 46%,transparent)`);
rep(`color-mix(in srgb,var(--sea) 60%,#000) 44%,transparent)`, `color-mix(in srgb,var(--sea) 60%,#000) 58%,transparent)`);
rep(`hero-maine`, `hero`, 4); /* the banner files: hero.webp and hero-m.webp, twice each (preload, style) */
rep(`var(--hi) center 70%/cover`, `var(--hi) 21% 0%/cover`);
/* a lighter wash over the photo, so the Rockies show through */
rep(`.hero{background:linear-gradient(color-mix(in srgb,var(--sea) 40%,transparent),color-mix(in srgb,var(--sea) 20%,transparent))`, `.hero{background:linear-gradient(color-mix(in srgb,var(--sea) 72%,transparent),color-mix(in srgb,var(--sea) 52%,transparent))`);
/* Maine-only extras: the hero text shadow and the About photo */
rep(`.hero h1,.hero .hsub,.hero .mtag{text-shadow:0 1px 3px rgb(0 0 0/.35)}\n`, ``);
repRe(/<img src="about-maine\.jpg"[^>]*>/, "");
/* Alberta and North Jersey: a quiet email line at the bottom of About (no Contact-us footer link) */
rep(`<div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn" type="button" id="aboutContact">`, `<p class="note">Spot something wrong? Email <a href="mailto:freeafternoonsapp@gmail.com">freeafternoonsapp@gmail.com</a>.</p>\n    <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn" type="button" id="aboutContact">`);
/* pink-lilac palette, light and dark */
rep(`<meta name="theme-color" content="#0f5c3f"`, `<meta name="theme-color" content="#7a3b8f"`);
rep(`<meta name="theme-color" content="#0b4330"`, `<meta name="theme-color" content="#3d2049"`);
repRe(/:root{color-scheme:light dark;[^}]*}/, `:root{color-scheme:light dark;--bg:light-dark(#fdfafe,#171220);--ink:light-dark(#2b2233,#f2edf6);--mute:light-dark(#685a72,#bdafc8);--line:light-dark(#e9dcee,#4a3759);--soft:light-dark(#f7eefa,#221a2e);--card:light-dark(#ffffff,#1d1628);--sea:light-dark(#7a3b8f,#3d2049);--sea2:light-dark(#8b3fa3,#cf93de);--spruce:light-dark(#2a68a3,#a9cdf5);--buoy:light-dark(#446e2c,#b2dc9e);--buoyBg:light-dark(#eef7e8,#1d2a18);--gold:#a9d693;--onGold:#152a0b;--mapb:#cf93de;--c2:light-dark(#4f7f35,#8fbf70)}`);

/* ---- words on the page ---- */
rep(`<p class="maplegend">Gold: open then · Outline: hours not posted, check first · Grey: closed then<span id="mltrips"></span></p>`, `<p class="maplegend">Pink: open then · Outline: hours not posted, check first · Grey: closed then<span id="mltrips"></span></p>`);
rep(`Trails, ledges, tidal bars, fire towers and swimming spots carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the tide and weather,`, `Trails, riverbanks, lake ice and swimming spots carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the weather and any posted advisories,`);
/* language help: French, plus Tagalog and Spanish, the most common other languages in central Alberta */
rep('const FAVSHAPE="M6.1 23.0L5.2 21.6L4.7 11.8L6.3 11.1L6.0 10.7L7.2 9.6L8.6 4.8L11.3 1.0L12.0 1.2L12.0 2.1L12.5 2.4L14.8 1.5L16.4 3.0L16.3 9.9L17.6 10.3L17.5 11.9L18.0 12.7L18.6 12.5L19.3 14.3L18.5 15.1L18.1 14.8L17.7 15.3L17.2 15.2L17.2 15.6L16.5 15.6L15.5 16.7L15.2 15.9L14.9 15.9L15.0 16.7L14.2 17.0L14.0 16.4L13.6 16.7L12.7 16.7L12.7 16.0L12.2 16.2L11.9 18.1L11.2 18.7L10.5 18.5L9.2 19.7L8.6 19.6L8.5 19.0L7.7 19.9L7.9 20.5L7.3 20.6Z";', 'const FAVSHAPE="M13.2 23.0L13.0 22.7L12.8 22.6L12.5 22.2L12.5 21.9L12.4 21.9L12.3 21.8L12.4 21.5L12.4 20.9L12.3 20.3L12.0 19.8L11.7 19.9L11.6 19.5L11.2 19.3L11.3 19.2L11.2 19.1L11.0 18.9L10.8 18.8L10.7 18.5L10.4 18.4L10.4 18.1L10.0 17.7L10.0 17.4L9.6 17.6L9.5 17.2L9.2 16.9L9.1 16.6L8.8 16.7L8.6 16.6L8.5 16.5L8.6 16.2L8.3 16.0L8.2 16.2L8.0 16.3L7.9 15.5L7.7 15.2L7.5 15.2L7.4 14.7L7.1 14.5L7.0 14.7L6.7 14.6L6.6 14.3L6.2 14.2L6.0 14.0L5.9 13.8L6.2 13.7L5.8 13.4L5.9 1.0L18.2 1.0L18.2 23.0Z";');
rep(`const LANGS=["pt","es","so","ar","fr"];`, `const LANGS=["fr","tl","es"];`);
rep(`<span class="nplaces">${MENP}</span> places, <span class="nplaces">${MEFREE}</span> of them free</p>`, `<span class="nplaces">${NP}</span> places, <span class="nplaces">${NFREE}</span> of them free</p>`);
rep(`<span class="nplaces">${MENP}</span> places for Maine adventures, <span class="nplaces">${MEFREE}</span> of them free.`, `<span class="nplaces">${NP}</span> places for central Alberta adventures, <span class="nplaces">${NFREE}</span> of them free.`, 2);
rep(`<h1>Plan your<br class="hbr"> <span class="hplace">Maine</span> adventures</h1>`, `<h1>Plan your<br class="hbr"> <span class="hplace">Alberta</span> adventures</h1>`);
/* the Homeschool programs chip goes last in Show only */
rep(`const HSLAST=false;`, `const HSLAST=true;`);
rep(`all:"Meet other homeschool families.`, `all:"Meet other home-ed families.`);
rep(`for places with free days, library passes or EBT discounts.`, `for places with free days, admission by donation or kids-free entry.`);
rep(`the site keeps only your nearest Maine town.`, `the site keeps only your nearest Alberta town.`);
rep(`<b>Weather, tides and the map</b>`, `<b>Weather and the map</b>`);
rep(`from Open-Meteo, NOAA and OpenStreetMap,`, `from Open-Meteo and OpenStreetMap,`);
/* data credits: whose address points and outlines placed pins on this site (tools/local-pins/regions.js) */
rep(` Some pins use address points from the Maine Emergency Services Communication Bureau, Maine municipalities and Maine counties, and land outlines from the Maine Department of Agriculture, Conservation and Forestry and its partners.`, ` Adapted from Statistics Canada, National Address Register, December 2026. This does not constitute an endorsement by Statistics Canada of this product.`);
repRe(/ Tides by <a href="https:\/\/tidesandcurrents\.noaa\.gov\/" rel="noopener">NOAA<\/a>\. Logo: Maine's 1901 flag[\s\S]*?Wikimedia Commons<\/a>\)\.<\/p>/,
  ` Photos: Three Sisters from Policeman Creek, Canmore, by Jakub Fryš (<a href="https://commons.wikimedia.org/wiki/File:Three_Sisters_from_Police_Creek.jpg" rel="noopener">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener">CC BY-SA 4.0</a>, cropped); link preview: Abraham Lake, by Joli Rumi (<a href="https://commons.wikimedia.org/wiki/File:Abraham_Lake_in_Alberta.jpg" rel="noopener">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener">CC BY-SA 4.0</a>, cropped).</p>`);
rep(`Drive times are by road from the center of your town, so allow extra for traffic, weather and stops.`, `Drive times are by road from the centre of your town, so allow extra for traffic, weather and stops. Prices are in Canadian dollars.`);
rep(`const roadMiles=p=>p.rk!=null?p.rk/1.609:p.mi*1.3;`, `const roadMiles=p=>p.rk!=null?p.rk/1.609:p.mi*1.2;`);
rep(`"Nothing in Maine matches that.`, `"Nothing nearby matches that.`);
rep(`Showing all of Maine.`, `Showing all of central Alberta.`);
rep(`HOME.unset?"in Maine":`, `HOME.unset?"in central Alberta":`);
rep(`" within "+TRIP_RADIUS+" mi"`, `" within 160 km"`);
rep(`for planning adventures around Maine:`, `for planning adventures around central Alberta:`);
rep(`url="https://freeafternoons.org/",text="Free Afternoons: adventures waiting all over Maine, and friends to go with.";
  shareLink("Free Afternoons: adventures around Maine"`,
  `url="https://freeafternoons.org/reddeer/",text="Free Afternoons: adventures waiting all around Red Deer, and friends to go with.";
  shareLink("Free Afternoons: adventures around central Alberta"`);
rep(`subject:"Free Afternoons suggestion: "`, `subject:"Free Afternoons (Central Alberta) suggestion: "`);

/* ---- units, time zone, tides ---- */
rep(`const driveMin=mi=>Math.max(3,Math.round(mi*1.3/38*60));`, `const driveMin=mi=>Math.max(3,Math.round(mi*1.25/48*60));`);
rep(`&temperature_unit=fahrenheit&timezone=America%2FNew_York`, `&temperature_unit=celsius&timezone=America%2FEdmonton`, 2);
rep(`+", Maine")`, `+", Alberta")`, 1);
rep(`p.t+", Maine",details:`, `p.t+", Alberta",details:`);
/* sunset: Alberta Time is UTC-6 all year since Nov 2026; Regina is the same offset with no clock changes, so phones with older time-zone data still get it right */
rep(`const CAL_TZ="America/New_York",SUN_TZ=CAL_TZ;`, `const CAL_TZ="America/Edmonton",SUN_TZ="America/Regina";`);
rep(`ll:[44.7,-69.4],unset:true}`, `ll:[52.27,-113.81],unset:true}`);

/* ---- this browser: keep Red Deer's saved settings apart from Maine's (same web address) ---- */
rep(`const store={get(k,d){try{const v=localStorage.getItem(k);`, `const store={get(k,d){try{const v=localStorage.getItem("rd."+k);`);
rep(`set(k,v){try{localStorage.setItem(k,JSON.stringify(v))`, `set(k,v){try{localStorage.setItem("rd."+k,JSON.stringify(v))`);

/* ---- database ---- */
rep(`const SB_URL="https://villxtnwlhzvkhsgepbm.supabase.co",SB_KEY="sb_publishable_V08y8wjRmSHmPQwBmKUftA_gelYeSgf";`, `const SB_URL=${JSON.stringify(RD.sbUrl)},SB_KEY=${JSON.stringify(RD.sbKey)};`);
/* Maine's database, shared (supabase/026_alberta.sql): Alberta's trips, tips and trip notices are region "ab" */
rep(`const REGION="me";`, `const REGION="ab";`);

/* ---- starting point: Alberta towns, no ZIP codes ---- */
rep(`/* ---------- starting point: any Maine town or ZIP (Census list in towns.js) ---------- */`, `/* ---------- starting point: any central Alberta town (list in towns.js) ---------- */`);
rep(`const MT=typeof ME_TOWNS!=="undefined"?ME_TOWNS:[],MZ=typeof ME_ZIPS!=="undefined"?ME_ZIPS:[];`, `const MT=typeof AB_TOWNS!=="undefined"?AB_TOWNS:[],MZ=[];`);
rep(`const COMMON=["Augusta","Bangor","Bath","Belfast","Biddeford","Boothbay Harbor","Brunswick","Camden","Damariscotta","Ellsworth","Falmouth","Freeport","Gardiner","Harpswell","Lewiston","Phippsburg","Portland","Richmond","Rockland","Topsham","Waldoboro","Waterville","Wiscasset","Yarmouth"];`,
  `const COMMON=["Blackfalds","Calgary","Camrose","Didsbury","Drumheller","Eckville","Edmonton","Innisfail","Lacombe","Olds","Penhold","Ponoka","Red Deer","Rocky Mountain House","Stettler","Sundre","Sylvan Lake","Three Hills","Wetaskiwin"];`);
rep(`sub:t[1]+" County"`, `sub:t[1]`);
rep(`No Maine town or ZIP matches`, `No central Alberta town matches`);
rep(`Not listed? Type any Maine town or ZIP.`, `Not listed? Type any town near you.`);
rep(`/* snaps to the nearest Maine town,`, `/* snaps to the nearest Alberta town,`);
rep(`if(!best||bd>50){toast("That looks outside Maine. Type a Maine town or ZIP instead.");return}`, `if(!best||bd>50){toast("That looks outside central Alberta. Type a town near you instead.");return}`);
rep(`toast("Couldn't get your location. Type your town or ZIP instead.")`, `toast("Couldn't get your location. Type your town instead.")`);
rep(`HOME.unset means show all of Maine,`, `HOME.unset means show all of central Alberta,`);
rep(`(Mainers drive)`, `(Albertans drive)`);

/* ---- region switcher: tap the logo ---- */
rep(switcherHTML("me", MENU), switcherHTML("ab", MENU));
/* Alberta highways are faster than Maine back roads: about 90 km/h average, 1.2x road detour */
rep(`const driveMin=mi=>Math.max(3,Math.round(mi*1.25/48*60));`, `const driveMin=mi=>Math.max(3,Math.round(mi*1.2/56*60));`);
rep(`<link rel="icon" href="logo.svg" type="image/svg+xml">`, `<link rel="icon" href="icon.png" type="image/png">`);
/* Maine's PNG icon and its WebSite/Organization data are Maine only */
rep(`<link rel="icon" href="icon-192.png" sizes="192x192" type="image/png">\n`, ``);
repRe(/<script type="application\/ld\+json">[^\n]*<\/script>\n/, "");
rep(`<link rel="canonical" href="https://freeafternoons.org/">`, `<link rel="canonical" href="https://freeafternoons.org/reddeer/">`);

/* ---- check: nothing Maine-specific left ---- */
{
  const t = s.replace(/>Maine<\/a>|aria-label="[^"]*Maine[^"]*"/g, "");
  const hits = [/Maine/g, /New_York/g, /fahrenheit/g, /ME_TOWNS|ME_ZIPS/g, /REGION="me"/g, /hero-maine/g] /* Maine's database is shared (region "ab"), so its address may stay */
    .flatMap(re => [...t.matchAll(re)].map(m => "  ..." + t.slice(Math.max(0, m.index - 70), m.index + 40).replace(/\n/g, " ") + "..."));
  if (hits.length) throw new Error("Still Maine-specific:\n" + hits.join("\n"));
}
/* Canadian spelling of Favorites everywhere it's shown (the search synonym line already holds both spellings) */
{ const SYNF = "favorite|favourite", parts = s.split(SYNF);
  if (parts.length !== 2) throw new Error("search synonym favorite|favourite moved");
  s = parts.map(p => p.replace(/avorite/g, "avourite")).join(SYNF); }
new Function(s.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)[1]); // parse check

s = setCsp(s, "reddeer/index.html");
fs.writeFileSync(path.join(ROOT, "reddeer/index.html"), s);
console.log(`reddeer/index.html built: ${nPlaces} places (${NP}), database ${RD.sbUrl ? "set" : "not set yet"}, ${RD.launched ? "launched" : "hidden from search"}.`);


/* remind whoever publishes to refresh the road drive times when places were added */
for (const [dir, label] of [[ROOT, "Maine"], [path.join(ROOT, "reddeer"), "Alberta"]]) {
  const n = new Function(fs.readFileSync(path.join(dir, "places.js"), "utf8") + ";return PLACES.length")();
  const f = path.join(dir, "drive", "0.json");
  const have = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")).m.length : 0;
  if (have < n) console.warn(`Note: ${label} road drive times cover ${have} of ${n} places. Run: node tools/build-drive.js`);
}
