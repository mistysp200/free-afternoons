/* Builds the Vermont sister site (vt/index.html) from the Maine page (index.html), the same way build-nh.js builds New Hampshire.
   Run from the project folder:  node tools/build-vt.js  (check.js runs it).
   KEPT OUT OF VIEW until HIDDEN in tools/build-lib.js no longer names "vt": that one line is the switch for every Vermont page.
   Every replacement must match exactly as many times as expected, or the build stops with an error.
   Data lives in vt/places.js, vt/towns.js, vt/events.js and vt/eats.js; images in vt/.
   Vermont has the same homeschool focus as Maine (wording, the Homeschool programs chip, program lines on listings).
   Units, time zone and weather match Maine (US, Eastern); no tides. A place across the line in Vermont or New York
   needs a state, st:"NH" or st:"NY" (default VT), so maps and calendars find the right town. */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const { setCsp, switcherHTML, placeCount, replacer, menu, hidden } = require("./build-lib");

/* ---- Vermont settings ---- */
const VT = {
  /* the shared Maine database. Region "vt" works once the Vermont SQL has been run there; until then the page shows, and
     trips and tips can't be saved */
  sbUrl: "https://villxtnwlhzvkhsgepbm.supabase.co",
  sbKey: "sb_publishable_V08y8wjRmSHmPQwBmKUftA_gelYeSgf",
  launched: !hidden("vt"),
};

const { n: nPlaces, label: NP, free: VFREE } = placeCount(fs.readFileSync(path.join(ROOT, "vt/places.js"), "utf8"), 50);
const { label: MENP, free: MEFREE } = placeCount(fs.readFileSync(path.join(ROOT, "places.js"), "utf8"), 100);

const box = { s: fs.readFileSync(path.join(ROOT, "index.html"), "utf8").replace(/\r\n/g, "\n") }; /* Windows checkouts may be CRLF */
const { rep, repRe } = replacer(box);

/* ---- head ---- */
rep(`Free Afternoons was built by a homeschooling father of twins who wanted a simple way for families to find new places and explore Maine with friends, without digging through Facebook and Yelp to get there.`, `Free Afternoons was made as a gift, a simple way for families to find new places and explore Vermont with friends, without digging through Facebook and Yelp to get there.`);
/* privacy.html and terms.html here are this region's own pages (tools/build-legal.js) */
/* the Homeschool Resources page (homeschool.js) is Maine only until this region has its own homeschool.js */
if (!fs.existsSync(path.join(ROOT, "vt/homeschool.js"))) repRe(/<script src="homeschool\.js(\?v=[0-9a-f]*)?"><\/script>\n/, "");
/* the reading column (reading.js) shows only where this region has its own reading.js */
if (!fs.existsSync(path.join(ROOT, "vt/reading.js"))) repRe(/<script src="reading\.js(\?v=[0-9a-f]*)?"><\/script>\n/, "");
rep(`<title>Maine Family Adventures &amp; Homeschool Field Trips · Free Afternoons</title>`, `<title>Vermont Family Adventures &amp; Homeschool Field Trips · Free Afternoons</title>` + (VT.launched ? "" : `\n<meta name="robots" content="noindex">`));
rep(`content="${MENP} places across Maine for homeschool field trips and family adventures, free, indoor and outdoor. Plan a trip and bring friends old and new."`,
  `content="${NP} places around Vermont for homeschool field trips and family adventures, free, indoor and outdoor. Plan a trip and bring friends old and new."`, 2);
rep(`<meta name="theme-color" content="#0f5c3f"`, `<meta name="theme-color" content="#863618"`);
rep(`<meta name="theme-color" content="#0b4330"`, `<meta name="theme-color" content="#4a2010"`);
rep(`<meta property="og:title" content="Free Afternoons">`, `<meta property="og:title" content="Free Afternoons · Vermont">`);
rep(`content="https://freeafternoons.org/"`, `content="https://freeafternoons.org/vt/"`);
rep(`content="https://freeafternoons.org/preview.jpg"`, `content="https://freeafternoons.org/vt/preview.jpg"`);
rep(`content="Two hikers at Chimney Pond below Katahdin, Baxter State Park, Maine"`, `content="Free Afternoons, Vermont"`);
rep(`a planner for family adventures across Maine, made for homeschool families. Pick a day and drive time to see ${MENP} places that are open, with cost, learning topics and homeschool programs.`,
  `a planner for family adventures across Vermont, from the Champlain Islands to the Connecticut River, made for homeschool families. Pick a day and drive time to see ${NP} places that are open, with cost, learning topics and homeschool programs.`);
rep(`href="fonts/`, `href="../fonts/`, 2);
rep(`src:url(fonts/`, `src:url(../fonts/`, 2);
/* the faith symbols in the footer stay on the Maine page only, along with the font that draws one of them */
repRe(/<div class="faiths"[\s\S]*?<\/svg>\n\s*<\/div><\/footer>/, "</footer>");
/* Vermont keeps Maine's soft band behind the headline and its text shadow; no About photo */
repRe(/<img src="about-maine\.jpg"[^>]*>/, "");
/* A quiet email line at the bottom of About (no Contact-us footer link) */
rep(`<div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn" type="button" id="aboutContact">`, `<p class="note">Spot something wrong? Email <a href="mailto:freeafternoonsapp@gmail.com">freeafternoonsapp@gmail.com</a>.</p>\n    <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn" type="button" id="aboutContact">`);

/* hero: vt/hero.jpg, the working choice from the shortlist in tools/research-vermont-site-2026-12-31/banners.json. To swap it: node
   tools/research-vermont-site-2026-12-31/use-banner.js <number>, which sets the photo, its credit line and its place in the crop. */
const HERO = JSON.parse(fs.readFileSync(path.join(ROOT, "vt/hero.json"), "utf8"));
rep(`hero-maine`, `hero`, 4); /* the banner files: hero.webp and hero-m.webp, twice each (preload, style) */
rep(`var(--hi) center 70%/cover`, `var(--hi) center ${HERO.y}%/cover`);
/* the wash over the photo is a neutral dusk blue: this site's own maple red would muddy it */
rep(`linear-gradient(color-mix(in srgb,var(--sea) 40%,transparent),color-mix(in srgb,var(--sea) 20%,transparent)),var(--hi)`, `linear-gradient(rgba(16,26,34,.34),rgba(16,26,34,.12)),var(--hi)`);
/* the photographer's name on the banner, as the license asks; the full credit is in About */
rep(`Photo: Ryan Knaus</span>`, `<a href="${HERO.page}" rel="noopener" style="color:inherit;text-decoration:none">Photo: ${HERO.by}${HERO.lic ? ", " + HERO.lic : ""}</a></span>`);
/* Sugar maple in October, light and dark */
repRe(/:root{color-scheme:light dark;[^}]*}/, `:root{color-scheme:light dark;--bg:light-dark(#fcfaf6,#17110d);--ink:light-dark(#2c211b,#f3ebe4);--mute:light-dark(#6b5a50,#bfaea2);--line:light-dark(#e8ddd2,#48382e);--soft:light-dark(#f7efe7,#221914);--card:light-dark(#ffffff,#1d1511);--sea:light-dark(#863618,#4a2010);--sea2:light-dark(#9c421d,#f0b08c);--spruce:var(--sea2);--buoy:var(--sea2);--buoyBg:light-dark(#fbece2,#2e1c13);--gold:light-dark(#9c421d,#b0562f);--onGold:#fff;--mapb:var(--gold);--onMap:#fff;--hlB:#ffd9a8;--cntc:var(--gold)}`);

/* ---- words on the page ---- */
rep(`Trails, ledges, tidal bars, fire towers and swimming spots carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the tide and weather,`,
  `Trails, ledges, gorges, fire towers, lakes and swimming holes carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the weather and any posted advisories,`);

rep('const FAVSHAPE="M6.1 23.0L5.2 21.6L4.7 11.8L6.3 11.1L6.0 10.7L7.2 9.6L8.6 4.8L11.3 1.0L12.0 1.2L12.0 2.1L12.5 2.4L14.8 1.5L16.4 3.0L16.3 9.9L17.6 10.3L17.5 11.9L18.0 12.7L18.6 12.5L19.3 14.3L18.5 15.1L18.1 14.8L17.7 15.3L17.2 15.2L17.2 15.6L16.5 15.6L15.5 16.7L15.2 15.9L14.9 15.9L15.0 16.7L14.2 17.0L14.0 16.4L13.6 16.7L12.7 16.7L12.7 16.0L12.2 16.2L11.9 18.1L11.2 18.7L10.5 18.5L9.2 19.7L8.6 19.6L8.5 19.0L7.7 19.9L7.9 20.5L7.3 20.6Z";', 'const FAVSHAPE="M18.6 1.4L17.7 4.0L18.0 5.9L17.3 7.1L14.9 8.2L14.4 11.6L12.4 15.4L12.1 19.9L11.3 21.8L11.9 23.0L6.5 22.9L6.5 15.4L5.4 15.0L5.7 13.5L5.4 10.5L6.4 6.7L5.8 5.2L5.9 1.4Z";');
rep(`const LANGS=["pt","es","so","ar","fr"];`, `const LANGS=["fr","es","so","ar","zh"];`);
rep(`<span class="nplaces">${MENP}</span> places, <span class="nplaces">${MEFREE}</span> of them free</p>`, `<span class="nplaces">${NP}</span> places, <span class="nplaces">${VFREE}</span> of them free</p>`);
rep(`<span class="nplaces">${MENP}</span> places for Maine adventures, <span class="nplaces">${MEFREE}</span> of them free.`, `<span class="nplaces">${NP}</span> places for Vermont adventures, <span class="nplaces">${VFREE}</span> of them free.`, 2);
rep(`<h1>Plan your<br class="hbr"> <span class="hplace">Maine</span> adventures</h1>`, `<h1>Plan your<br class="hbr"> <span class="hplace">Vermont</span> adventures</h1>`);
rep(`the site keeps only your nearest Maine town.`, `the site keeps only your nearest Vermont town.`);
/* data credits: whose address points placed pins on this site (tools/local-pins/regions.js) */
rep(` Some pins use address points from the Maine Emergency Services Communication Bureau, Maine municipalities and Maine counties, and land outlines from the Maine Department of Agriculture, Conservation and Forestry and its partners.`, ` Some pins use addresses from the National Address Database, from the U.S. Department of Transportation and the individual states that contribute to the database, and places from the Overture Maps Foundation (CDLA Permissive 2.0, and Apache 2.0 for Foursquare).`);
repRe(/ Tides by <a href="https:\/\/tidesandcurrents\.noaa\.gov\/" rel="noopener">NOAA<\/a>\. Logo: Maine's 1901 flag[\s\S]*?Wikimedia Commons<\/a>\)\.<\/p>/,
  ` Banner photo: ${HERO.credit}</p>`);
rep(`<b>Weather, tides and the map</b>`, `<b>Weather and the map</b>`);
rep(`from Open-Meteo, NOAA and OpenStreetMap,`, `from Open-Meteo and OpenStreetMap,`);
/* Vermont's own state holidays (1 V.S.A. 371): Town Meeting Day and Bennington Battle Day; Indigenous Peoples' Day in October */
rep(`nh:[...US,["10-2Mon","Columbus Day"]],`, `vt:[...US,["3-1Tue","Town Meeting Day"],["08-16","Bennington Battle Day"],["10-2Mon","Indigenous Peoples' Day"]],`);
/* "playground" searches read a park with a playground as one, as on the Maine and New Hampshire pages */
rep(`(REGION==="me"||REGION==="nh")`, `REGION==="vt"`);
/* a county with a space in its name (Grand Isle) finds its area on the Groups tab */
rep(`:a[1].split(" ").includes(c))`, `:(" "+a[1]+" ").includes(" "+c+" "))`);
rep(`"Nothing in Maine matches that.`, `"Nothing nearby matches that.`);
rep(`Showing all of Maine.`, `Showing all of Vermont.`);
rep(`HOME.unset?"in Maine":`, `HOME.unset?"in Vermont":`);
rep(`for planning adventures around Maine:`, `for planning adventures around Vermont:`);
rep(`url="https://freeafternoons.org/",text="Free Afternoons: adventures waiting all over Maine, and friends to go with.";
  shareLink("Free Afternoons: adventures around Maine"`,
  `url="https://freeafternoons.org/vt/",text="Free Afternoons: adventures waiting all over Vermont, and friends to go with.";
  shareLink("Free Afternoons: adventures around Vermont"`);
rep(`subject:"Free Afternoons suggestion: "`, `subject:"Free Afternoons (Vermont) suggestion: "`);

/* example searches in the search box: only ones this region's data supports (no tide pools) */
rep(`const QEX=["sledding:12-3","ice skating:12-3","cross country skiing:12-3","snowshoeing:12-3","Christmas trees:11-12","maple sugaring:3-4","waterfalls:4-11","bird watching:4-10","hiking:4-11","disc golf:4-11","sea kayaking:5-9","boat tours:5-10","tide pools:6-9","splash pads:6-8","beaches:6-9","pick your own:6-10","blueberries:7-8","apple picking:9-10","pumpkins:9-10","corn maze:9-10","lighthouses","planetarium","farm animals","trains","museums","story time"];`, `const QEX=["sledding:12-3","ice skating:12-3","cross country skiing:12-3","snowshoeing:12-3","downhill skiing:12-3","Christmas trees:11-12","maple sugaring:2-4","waterfalls:4-11","swimming holes:6-9","bird watching:4-10","hiking:5-11","kayaking:5-9","splash pads:6-8","beaches:6-9","pick your own:6-10","blueberries:7-8","apple picking:9-10","pumpkins:9-10","corn maze:9-10","covered bridge","rail trail","farm animals","planetarium","museums","story time"];`);
/* banner treatment: kept, with the band behind the headline in dusk blue instead of Maine's green */
rep(`rgba(10,26,20,`, `rgba(14,24,32,`, 8);
rep(`Maine's banner photo (Cathedral Trail) has bright clouds behind the headline`, `The banner has bright clouds behind the headline`);
rep(`The Alberta and North Jersey builds drop this block.`, `The Alberta build drops this block.`);
/* ---- places across state lines, drive speeds, no tides ---- */
rep(`+", Maine")`, `+", "+(p.st||"VT"))`, 1);
rep(`p.t+", Maine",details:`, `p.t+", "+(p.st||"VT"),details:`);
/* hill roads and few straight lines over the mountains: about 32 mph on a 1.3x detour until road times are built */
rep(`const driveMin=mi=>Math.max(3,Math.round(mi*1.3/38*60));`, `const driveMin=mi=>Math.max(3,Math.round(mi*1.3/32*60));`);
rep(`ll:[44.7,-69.4],unset:true}`, `ll:[44.26,-72.58],unset:true}`); /* Montpelier */
rep(`(Mainers drive)`, `(a Vermont hour)`);
rep(`const TRIP_RADIUS=100;`, `const TRIP_RADIUS=50;`);

/* ---- this browser: keep Vermont's saved settings apart from Maine's (same web address) ---- */
rep(`const store={get(k,d){try{const v=localStorage.getItem(k);`, `const store={get(k,d){try{const v=localStorage.getItem("vt."+k);`);
rep(`set(k,v){try{localStorage.setItem(k,JSON.stringify(v))`, `set(k,v){try{localStorage.setItem("vt."+k,JSON.stringify(v))`);

/* ---- database ---- */
rep(`const SB_URL="https://villxtnwlhzvkhsgepbm.supabase.co",SB_KEY="sb_publishable_V08y8wjRmSHmPQwBmKUftA_gelYeSgf";`, `const SB_URL=${JSON.stringify(VT.sbUrl)},SB_KEY=${JSON.stringify(VT.sbKey)};`);
/* Maine's database, shared: Vermont's trips, tips and trip notices are region "vt" (needs the SQL in supabase/ run first) */
rep(`const REGION="me";`, `const REGION="vt";`);

/* ---- starting point: Vermont towns and ZIPs ---- */
rep(`/* ---------- starting point: any Maine town or ZIP (Census list in towns.js) ---------- */`, `/* ---------- starting point: any Vermont town or ZIP (list in towns.js) ---------- */`);
rep(`const MT=typeof ME_TOWNS!=="undefined"?ME_TOWNS:[],MZ=typeof ME_ZIPS!=="undefined"?ME_ZIPS:[];`, `const MT=typeof VT_TOWNS!=="undefined"?VT_TOWNS:[],MZ=typeof VT_ZIPS!=="undefined"?VT_ZIPS:[];`);
repRe(/const COMMON=\["Augusta",[^\]]*\];/, `const COMMON=${JSON.stringify(vtCommon())};`);
rep(`No Maine town or ZIP matches`, `No Vermont town or ZIP matches`);
rep(`Not listed? Type any Maine town or ZIP.`, `Not listed? Type any Vermont town or ZIP.`);
rep(`/* snaps to the nearest Maine town,`, `/* snaps to the nearest Vermont town,`);
rep(`if(!best||bd>50){toast("That looks outside Maine. Type a Maine town or ZIP instead.");return}`, `if(!best||bd>50){toast("That looks outside Vermont. Type a Vermont town or ZIP instead.");return}`);
rep(`HOME.unset means show all of Maine,`, `HOME.unset means show all of Vermont,`);

/* ---- region switcher: tap the logo (this page lists every region; the others add Vermont once it is launched) ---- */
rep(switcherHTML("me", menu("me")), switcherHTML("vt", menu("vt")));
rep(`<link rel="icon" href="logo.svg" type="image/svg+xml">`, `<link rel="icon" href="icon.png" type="image/png">`);
/* Maine's PNG icon and its WebSite/Organization data are Maine only */
rep(`<link rel="icon" href="icon-192.png" sizes="192x192" type="image/png">\n`, ``);
repRe(/<script type="application\/ld\+json">[^\n]*<\/script>\n/, "");
rep(`<link rel="canonical" href="https://freeafternoons.org/">`, `<link rel="canonical" href="https://freeafternoons.org/vt/">`);

/* ---- check: nothing Maine-specific left ---- */
{
  const t = box.s.replace(/>Maine<\/a>|aria-label="[^"]*Maine[^"]*"/g, "").replace(/\/\*[\s\S]*?\*\//g, "");
  const hits = [/Maine/g, /ME_TOWNS|ME_ZIPS/g,/hero-maine/g]
    .flatMap(re => [...t.matchAll(re)].map(m => "  ..." + t.slice(Math.max(0, m.index - 70), m.index + 40).replace(/\n/g, " ") + "..."));
  if (hits.length) throw new Error("Still Maine-specific:\n" + hits.join("\n"));
}
new Function(box.s.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)[1]); // parse check

box.s = setCsp(box.s, "vt/index.html");
fs.writeFileSync(path.join(ROOT, "vt/index.html"), box.s);
console.log(`vt/index.html built: ${nPlaces} places (${NP}), database ${VT.sbUrl ? "set" : "not set yet"}, ${VT.launched ? "launched" : "kept out of view (HIDDEN in tools/build-lib.js)"}.`);

/* the quick-pick towns: the most populous towns in vt/towns.js, or the ones it names in VT_COMMON */
function vtCommon() {
  const src = fs.readFileSync(path.join(ROOT, "vt/towns.js"), "utf8");
  return new Function(src + ";return typeof VT_COMMON!=='undefined'?VT_COMMON:VT_TOWNS.map(t=>t[0]).slice(0,24)")().slice().sort();
}

{
  const n = new Function(fs.readFileSync(path.join(ROOT, "vt/places.js"), "utf8") + ";return PLACES.length")();
  const f = path.join(ROOT, "vt", "drive", "0.json");
  const have = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")).m.length : 0;
  if (have < n) console.warn(`Note: Vermont road drive times cover ${have} of ${n} places. Run: node tools/build-drive.js`);
}
