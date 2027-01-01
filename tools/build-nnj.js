/* Builds the North Jersey sister site (nnj/index.html) from the Maine page (index.html), the same way
   build-reddeer.js builds Alberta. Run from the project folder:  node tools/build-nnj.js  (check.js runs it).
   Every replacement must match exactly as many times as expected, or the build stops with an error.
   Data lives in nnj/places.js, nnj/towns.js, nnj/events.js and nnj/eats.js; images in nnj/.
   North Jersey has the same homeschool focus as Maine (wording, the Homeschool programs chip, program lines on listings).
   Units, time zone and weather match Maine (US, Eastern). Places may sit in New York or Pennsylvania:
   give those a state, st:"NY" or st:"PA" (default NJ), so maps and calendars find the right town. */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const { setCsp, switcherHTML, placeCount, replacer } = require("./build-lib");

/* ---- North Jersey settings ---- */
const NJ = {
  /* Maine's Supabase project, shared (decided 2026-12-11: the free plan allows two projects). Needs supabase/025_kinnelon.sql
     run there first. Empty: the page runs without accounts and trips. */
  sbUrl: "https://villxtnwlhzvkhsgepbm.supabase.co",
  sbKey: "sb_publishable_V08y8wjRmSHmPQwBmKUftA_gelYeSgf",
  /* true once the site is announced: lets search engines list it, and puts it in the other sites' logo menus */
  launched: true,
};

const { n: nPlaces, label: NP, free: NFREE } = placeCount(fs.readFileSync(path.join(ROOT, "nnj/places.js"), "utf8"), 50);
const { label: MENP, free: MEFREE } = placeCount(fs.readFileSync(path.join(ROOT, "places.js"), "utf8"), 100);

const box = { s: fs.readFileSync(path.join(ROOT, "index.html"), "utf8").replace(/\r\n/g, "\n") }; /* Windows checkouts may be CRLF */
const { rep, repRe } = replacer(box);

/* ---- head ---- */
rep(`Free Afternoons was built by a homeschooling father of twins who wanted a simple way for families to find new places and explore Maine with friends, without digging through Facebook and Yelp to get there.`, `Free Afternoons was made as a gift, a simple way for families to find new places and explore North Jersey with friends, without digging through Facebook and Yelp to get there.`);
/* privacy.html and terms.html here are this region's own pages (tools/build-legal.js) */
/* the Homeschool Resources page (homeschool.js) is Maine only until this region has its own homeschool.js */
if (!fs.existsSync(path.join(ROOT, "nnj/homeschool.js"))) repRe(/<script src="homeschool\.js(\?v=[0-9a-f]*)?"><\/script>\n/, "");
/* the reading column (reading.js) shows only where this region has its own reading.js */
if (!fs.existsSync(path.join(ROOT, "nnj/reading.js"))) repRe(/<script src="reading\.js(\?v=[0-9a-f]*)?"><\/script>\n/, "");
rep(`<title>Maine Family Adventures &amp; Homeschool Field Trips · Free Afternoons</title>`, `<title>North Jersey Family Adventures &amp; Homeschool Field Trips · Free Afternoons</title>` + (NJ.launched ? "" : `\n<meta name="robots" content="noindex">`));
rep(`content="${MENP} places across Maine for homeschool field trips and family adventures, free, indoor and outdoor. Plan a trip and bring friends old and new."`,
  `content="${NP} places around North Jersey for homeschool field trips and family adventures, free, indoor and outdoor. Plan a trip and bring friends old and new."`, 2);
rep(`<meta name="theme-color" content="#0f5c3f"`, `<meta name="theme-color" content="#1b2a8a"`);
rep(`<meta name="theme-color" content="#0b4330"`, `<meta name="theme-color" content="#152068"`);
rep(`<meta property="og:title" content="Free Afternoons">`, `<meta property="og:title" content="Free Afternoons · North Jersey">`);
rep(`content="https://freeafternoons.org/"`, `content="https://freeafternoons.org/nnj/"`);
rep(`content="https://freeafternoons.org/preview.jpg"`, `content="https://freeafternoons.org/nnj/preview.jpg"`);
rep(`content="Two hikers at Chimney Pond below Katahdin, Baxter State Park, Maine"`, `content="The swim dock at Fayson Lakes in Kinnelon, New Jersey"`);
rep(`a planner for family adventures across Maine, made for homeschool families. Pick a day and drive time to see ${MENP} places that are open, with cost, learning topics and homeschool programs.`,
  `a planner for family adventures across North Jersey, around Morris, Passaic, Sussex and Bergen counties, made for homeschool families. Pick a day and drive time to see ${NP} places that are open, with cost, learning topics and homeschool programs.`);
rep(`href="fonts/`, `href="../fonts/`, 2);
rep(`src:url(fonts/`, `src:url(../fonts/`, 2);
/* the faith symbols in the footer stay on the Maine page only, along with the font that draws one of them */
repRe(/<div class="faiths"[\s\S]*?<\/svg>\n\s*<\/div><\/footer>/, "</footer>");
/* North Jersey keeps Maine's light wash and text shadow; no About photo */
repRe(/<img src="about-maine\.jpg"[^>]*>/, "");
/* Alberta and North Jersey: a quiet email line at the bottom of About (no Contact-us footer link) */
rep(`<div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn" type="button" id="aboutContact">`, `<p class="note">Spot something wrong? Email <a href="mailto:freeafternoonsapp@gmail.com">freeafternoonsapp@gmail.com</a>.</p>\n    <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn" type="button" id="aboutContact">`);
/* phones: a taller banner so the dock sits below the search and day controls, centred on the dock; the reflection is mostly cut */
rep(` .hero{padding:10px 14px 16px;background-position:center 62%}`, ` .hero{padding:10px 14px 16px;min-height:245px;background-size:auto,auto 130%;background-position:0 0,68% 35%}`);
/* wide screens: the photo fills the width (it is 2:1) and the banner shows its top 8% down to just below the braces: hill tops, the whole dock and its posts, a strip of water; most of the reflection and some sky are cut */
rep(`.hero{position:relative;overflow-x:clip}`, `.hero{position:relative;overflow-x:clip}\n@media(min-width:601px){.hero{background-size:auto,auto max(100%,50vw);background-position:0 0,center -13.8vw}}`);
/* hero: the dry dock at Fayson Lakes, Kinnelon (hero.jpg, 2400x1200, the owner's own photo; anchored near the top of the deck so wide screens show the deck top, treeline and sky) */
rep(`hero-maine`, `hero`, 4); /* the banner files: hero.webp and hero-m.webp, twice each (preload, style) */
rep(`linear-gradient(color-mix(in srgb,var(--sea) 40%,transparent),color-mix(in srgb,var(--sea) 20%,transparent)),var(--hi) center 70%/cover`, `linear-gradient(color-mix(in srgb,var(--sea) 62%,transparent) 0,color-mix(in srgb,var(--sea) 42%,transparent) 30%,color-mix(in srgb,var(--sea) 18%,transparent) 55%,transparent 72%),var(--hi) center 80%/cover`);
/* Jersey blue and buff (the state flag's colours), light and dark */
repRe(/:root{color-scheme:light dark;[^}]*}/, `:root{color-scheme:light dark;--bg:light-dark(#fbfaf5,#0c1322);--ink:light-dark(#16233d,#e9eef7);--mute:light-dark(#56627a,#a8b3c7);--line:light-dark(#e6e0cc,#354568);--soft:light-dark(#f7f1dd,#141e33);--card:light-dark(#ffffff,#111a2d);--sea:light-dark(#1b2a8a,#152068);--sea2:light-dark(#2438b0,#9db1ff);--spruce:var(--sea2);--buoy:var(--sea2);--buoyBg:light-dark(#e9edfb,#18224a);--gold:light-dark(#2438b0,#3d52c4);--onGold:#fff;--mapb:var(--gold);--onMap:#fff;--hlB:#c3cdff;--cntc:var(--gold)}`);

/* ---- words on the page ---- */
rep(`Trails, ledges, tidal bars, fire towers and swimming spots carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the tide and weather,`,
  `Trails, ledges, fire towers, lakes and swimming spots carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the weather and any posted advisories,`);
/* language help: the most common languages after English in Bergen and Passaic counties */
rep('const FAVSHAPE="M6.1 23.0L5.2 21.6L4.7 11.8L6.3 11.1L6.0 10.7L7.2 9.6L8.6 4.8L11.3 1.0L12.0 1.2L12.0 2.1L12.5 2.4L14.8 1.5L16.4 3.0L16.3 9.9L17.6 10.3L17.5 11.9L18.0 12.7L18.6 12.5L19.3 14.3L18.5 15.1L18.1 14.8L17.7 15.3L17.2 15.2L17.2 15.6L16.5 15.6L15.5 16.7L15.2 15.9L14.9 15.9L15.0 16.7L14.2 17.0L14.0 16.4L13.6 16.7L12.7 16.7L12.7 16.0L12.2 16.2L11.9 18.1L11.2 18.7L10.5 18.5L9.2 19.7L8.6 19.6L8.5 19.0L7.7 19.9L7.9 20.5L7.3 20.6Z";', 'const FAVSHAPE="M15.5 3.0L17.9 4.4L17.0 7.1L15.9 7.7L15.2 9.1L17.2 9.8L17.3 10.9L16.5 15.9L14.3 19.6L12.8 20.7L11.6 23.0L10.9 21.5L8.8 20.7L6.3 18.7L6.1 17.1L7.2 15.5L9.1 14.7L9.2 14.0L11.4 12.5L11.7 11.6L9.7 9.8L9.6 8.6L8.7 8.3L8.6 7.2L9.7 5.6L9.1 4.6L10.9 2.7L11.3 1.7L12.3 1.0Z";');
rep(`const LANGS=["pt","es","so","ar","fr"];`, `const LANGS=["es","ko","ar","pl","zh"];`);
rep(`<span class="nplaces">${MENP}</span> places, <span class="nplaces">${MEFREE}</span> of them free</p>`, `<span class="nplaces">${NP}</span> places, <span class="nplaces">${NFREE}</span> of them free</p>`);
rep(`<span class="nplaces">${MENP}</span> places for Maine adventures, <span class="nplaces">${MEFREE}</span> of them free.`, `<span class="nplaces">${NP}</span> places for North Jersey adventures, <span class="nplaces">${NFREE}</span> of them free.`, 2);
rep(`<h1>Plan your<br class="hbr"> <span class="hplace">Maine</span> adventures</h1>`, `<h1>Plan your<br class="hbr"> <span class="hplace">North Jersey</span> adventures</h1>`);
rep(`the site keeps only your nearest Maine town.`, `the site keeps only your nearest New Jersey town.`);
/* data credits: whose address points and outlines placed pins on this site (tools/local-pins/regions.js) */
rep(` Some pins use address points from the Maine Emergency Services Communication Bureau, Maine municipalities and Maine counties, and land outlines from the Maine Department of Agriculture, Conservation and Forestry and its partners. Some come from the National Address Database (NAD) from the U.S. Department of Transportation and the individual states that contribute to the database.`, ` Some pins use address points from the NJ Office of Information Technology, Office of GIS. Some come from the National Address Database (NAD) from the U.S. Department of Transportation and the individual states that contribute to the database.`);
repRe(/ Tides by <a href="https:\/\/tidesandcurrents\.noaa\.gov\/" rel="noopener">NOAA<\/a>\. Logo: Maine's 1901 flag[\s\S]*?Wikimedia Commons<\/a>\)\.<\/p>/,
  ` Tides by <a href="https://tidesandcurrents.noaa.gov/" rel="noopener">NOAA</a>.</p>`);
rep(`"Nothing in Maine matches that.`, `"Nothing nearby matches that.`);
rep(`Showing all of Maine.`, `Showing all of North Jersey.`);
rep(`HOME.unset?"in Maine":`, `HOME.unset?"in North Jersey":`);
rep(`for planning adventures around Maine:`, `for planning adventures around North Jersey:`);
rep(`url="https://freeafternoons.org/",text="Free Afternoons: adventures waiting all over Maine, and friends to go with.";
  shareLink("Free Afternoons: adventures around Maine"`,
  `url="https://freeafternoons.org/nnj/",text="Free Afternoons: adventures waiting all over North Jersey, and friends to go with.";
  shareLink("Free Afternoons: adventures around North Jersey"`);
rep(`subject:"Free Afternoons suggestion: "`, `subject:"Free Afternoons (North Jersey) suggestion: "`);

/* example searches in the search box: only ones this region's data supports (no tide pools) */
rep(`const QEX=["sledding:12-3","ice skating:12-3","cross country skiing:12-3","snowshoeing:12-3","Christmas trees:11-12","maple sugaring:3-4","waterfalls:4-11","bird watching:4-10","hiking:4-11","disc golf:4-11","sea kayaking:5-9","boat tours:5-10","tide pools:6-9","splash pads:6-8","beaches:6-9","pick your own:6-10","blueberries:7-8","apple picking:9-10","pumpkins:9-10","corn maze:9-10","lighthouses","planetarium","farm animals","trains","museums","story time"];`, `const QEX=["sledding:12-3","ice skating:11-3","tubing:12-2","ski:12-3","maple sugaring:2-3","Christmas trees:11-12","waterfalls:3-11","hiking:3-11","bird watching:4-10","strawberries:5-6","kayaking:5-9","boat tours:5-10","splash pads:6-8","beaches:6-9","pick your own:5-10","apple picking:9-10","pumpkins:9-10","corn maze:9-10","zoo","farm animals","fossils","museums","story time"];`);
/* banner treatment and photo credit: kept, with the band behind the headline in navy instead of Maine's green */
rep(`rgba(10,26,20,`, `rgba(10,20,44,`, 8);
rep(`Maine's banner photo (Cathedral Trail) has bright clouds behind the headline`, `The banner photo (Fayson Lakes) has bright clouds behind the headline`);
rep(`The Alberta and North Jersey builds drop this block.`, `The Alberta build drops this block.`);
/* ---- places across state lines, drive speeds, no tides ---- */
rep(`+", Maine")`, `+", "+(p.st||"NJ"))`, 1);
rep(`p.t+", Maine",details:`, `p.t+", "+(p.st||"NJ"),details:`);
/* denser roads and traffic than Maine: about 32 mph average on a 1.3x detour */
rep(`const driveMin=mi=>Math.max(3,Math.round(mi*1.3/38*60));`, `const driveMin=mi=>Math.max(3,Math.round(mi*1.3/32*60));`);
rep(`ll:[44.7,-69.4],unset:true}`, `ll:[40.98,-74.37],unset:true}`); /* Kinnelon */
rep(`(Mainers drive)`, `(a North Jersey hour)`);
rep(`const TRIP_RADIUS=100;`, `const TRIP_RADIUS=50;`);

/* ---- this browser: keep North Jersey's saved settings apart from Maine's (same web address) ---- */
rep(`const store={get(k,d){try{const v=localStorage.getItem(k);`, `const store={get(k,d){try{const v=localStorage.getItem("nj."+k);`);
rep(`set(k,v){try{localStorage.setItem(k,JSON.stringify(v))`, `set(k,v){try{localStorage.setItem("nj."+k,JSON.stringify(v))`);

/* ---- database ---- */
rep(`const SB_URL="https://villxtnwlhzvkhsgepbm.supabase.co",SB_KEY="sb_publishable_V08y8wjRmSHmPQwBmKUftA_gelYeSgf";`, `const SB_URL=${JSON.stringify(NJ.sbUrl)},SB_KEY=${JSON.stringify(NJ.sbKey)};`);
/* Maine's database, shared (supabase/025_kinnelon.sql): North Jersey's trips, tips and trip notices are region "nj" */
rep(`const REGION="me";`, `const REGION="nj";`);

/* ---- starting point: New Jersey towns and ZIPs ---- */
rep(`/* ---------- starting point: any Maine town or ZIP (Census list in towns.js) ---------- */`, `/* ---------- starting point: any North Jersey town or ZIP (list in towns.js) ---------- */`);
rep(`const MT=typeof ME_TOWNS!=="undefined"?ME_TOWNS:[],MZ=typeof ME_ZIPS!=="undefined"?ME_ZIPS:[];`, `const MT=typeof NJ_TOWNS!=="undefined"?NJ_TOWNS:[],MZ=typeof NJ_ZIPS!=="undefined"?NJ_ZIPS:[];`);
repRe(/const COMMON=\["Augusta",[^\]]*\];/, `const COMMON=${JSON.stringify(njCommon())};`);
rep(`No Maine town or ZIP matches`, `No North Jersey town or ZIP matches`);
rep(`Not listed? Type any Maine town or ZIP.`, `Not listed? Type any New Jersey town or ZIP.`);
rep(`/* snaps to the nearest Maine town,`, `/* snaps to the nearest North Jersey town,`);
rep(`if(!best||bd>50){toast("That looks outside Maine. Type a Maine town or ZIP instead.");return}`, `if(!best||bd>50){toast("That looks outside North Jersey. Type a New Jersey town or ZIP instead.");return}`);
rep(`HOME.unset means show all of Maine,`, `HOME.unset means show all of North Jersey,`);

/* ---- region switcher: tap the logo (this page lists every region; the others add North Jersey at launch) ---- */
rep(switcherHTML("me", ["me", "ab", "nj", "nh"]), switcherHTML("nj", ["me", "ab", "nj", "nh"]));
rep(`<link rel="icon" href="logo.svg" type="image/svg+xml">`, `<link rel="icon" href="icon.png" type="image/png">`);
/* Maine's PNG icon and its WebSite/Organization data are Maine only */
rep(`<link rel="icon" href="icon-192.png" sizes="192x192" type="image/png">\n`, ``);
repRe(/<script type="application\/ld\+json">[^\n]*<\/script>\n/, "");
rep(`<link rel="canonical" href="https://freeafternoons.org/">`, `<link rel="canonical" href="https://freeafternoons.org/nnj/">`);

/* ---- check: nothing Maine-specific left ---- */
{
  const t = box.s.replace(/>Maine<\/a>|aria-label="[^"]*Maine[^"]*"/g, "").replace(/\/\*[\s\S]*?\*\//g, "");
  const hits = [/Maine/g, /ME_TOWNS|ME_ZIPS/g,/hero-maine/g]
    .flatMap(re => [...t.matchAll(re)].map(m => "  ..." + t.slice(Math.max(0, m.index - 70), m.index + 40).replace(/\n/g, " ") + "..."));
  if (hits.length) throw new Error("Still Maine-specific:\n" + hits.join("\n"));
}
new Function(box.s.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)[1]); // parse check

box.s = setCsp(box.s, "nnj/index.html");
fs.writeFileSync(path.join(ROOT, "nnj/index.html"), box.s);
console.log(`nnj/index.html built: ${nPlaces} places (${NP}), database ${NJ.sbUrl ? "set" : "not set yet"}, ${NJ.launched ? "launched" : "hidden from search"}.`);

/* the quick-pick towns: the most populous towns in nnj/towns.js, or the ones it names in NJ_COMMON */
function njCommon() {
  const src = fs.readFileSync(path.join(ROOT, "nnj/towns.js"), "utf8");
  return new Function(src + ";return typeof NJ_COMMON!=='undefined'?NJ_COMMON:NJ_TOWNS.map(t=>t[0]).slice(0,24)")().slice().sort();
}

{
  const n = new Function(fs.readFileSync(path.join(ROOT, "nnj/places.js"), "utf8") + ";return PLACES.length")();
  const f = path.join(ROOT, "nnj", "drive", "0.json");
  const have = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")).m.length : 0;
  if (have < n) console.warn(`Note: North Jersey road drive times cover ${have} of ${n} places. Run: node tools/build-drive.js`);
}
