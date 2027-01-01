/* Builds the New Hampshire sister site (nh/index.html) from the Maine page (index.html), the same way
   build-reddeer.js builds Alberta. Run from the project folder:  node tools/build-nh.js  (check.js runs it).
   Every replacement must match exactly as many times as expected, or the build stops with an error.
   Data lives in nh/places.js, nh/towns.js, nh/events.js and nh/eats.js; images in nh/.
   New Hampshire has the same homeschool focus as Maine (wording, the Homeschool programs chip, program lines on listings).
   Units, time zone and weather match Maine (US, Eastern). Places may sit in New York or Pennsylvania:
   give those a state, st:"NY" or st:"PA" (default NH), so maps and calendars find the right town. */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const { setCsp, switcherHTML, placeCount, replacer } = require("./build-lib");

/* ---- New Hampshire settings ---- */
const NH = {
  /* the shared Maine database (region "nh" since supabase/031_new_hampshire.sql) */
  sbUrl: "https://villxtnwlhzvkhsgepbm.supabase.co",
  sbKey: "sb_publishable_V08y8wjRmSHmPQwBmKUftA_gelYeSgf",
  /* true once the site is announced: lets search engines list it, and puts it in the other sites' logo menus */
  launched: true,
};

const { n: nPlaces, label: NP, free: NFREE } = placeCount(fs.readFileSync(path.join(ROOT, "nh/places.js"), "utf8"), 50);
const { label: MENP, free: MEFREE } = placeCount(fs.readFileSync(path.join(ROOT, "places.js"), "utf8"), 100);

const box = { s: fs.readFileSync(path.join(ROOT, "index.html"), "utf8").replace(/\r\n/g, "\n") }; /* Windows checkouts may be CRLF */
const { rep, repRe } = replacer(box);

/* ---- head ---- */
rep(`Free Afternoons was built by a homeschooling father of twins who wanted a simple way for families to find new places and explore Maine with friends, without digging through Facebook and Yelp to get there.`, `Free Afternoons was made as a gift, a simple way for families to find new places and explore New Hampshire with friends, without digging through Facebook and Yelp to get there.`);
/* privacy.html and terms.html here are this region's own pages (tools/build-legal.js) */
/* the Homeschool Resources page (homeschool.js) is Maine only until this region has its own homeschool.js */
if (!fs.existsSync(path.join(ROOT, "nh/homeschool.js"))) repRe(/<script src="homeschool\.js(\?v=[0-9a-f]*)?"><\/script>\n/, "");
/* the reading column (reading.js) shows only where this region has its own reading.js */
if (!fs.existsSync(path.join(ROOT, "nh/reading.js"))) repRe(/<script src="reading\.js(\?v=[0-9a-f]*)?"><\/script>\n/, "");
rep(`<title>Maine Family Adventures &amp; Homeschool Field Trips · Free Afternoons</title>`, `<title>New Hampshire Family Adventures &amp; Homeschool Field Trips · Free Afternoons</title>` + (NH.launched ? "" : `\n<meta name="robots" content="noindex">`));
rep(`content="${MENP} places across Maine for homeschool field trips and family adventures, free, indoor and outdoor. Plan a trip and bring friends old and new."`,
  `content="${NP} places around New Hampshire for homeschool field trips and family adventures, free, indoor and outdoor. Plan a trip and bring friends old and new."`, 2);
rep(`<meta name="theme-color" content="#0f5c3f"`, `<meta name="theme-color" content="#34526b"`);
rep(`<meta name="theme-color" content="#0b4330"`, `<meta name="theme-color" content="#223646"`);
rep(`<meta property="og:title" content="Free Afternoons">`, `<meta property="og:title" content="Free Afternoons · New Hampshire">`);
rep(`content="https://freeafternoons.org/"`, `content="https://freeafternoons.org/nh/"`);
rep(`content="https://freeafternoons.org/preview.jpg"`, `content="https://freeafternoons.org/nh/preview.jpg"`);
rep(`content="Two hikers at Chimney Pond below Katahdin, Baxter State Park, Maine"`, `content="Free Afternoons, New Hampshire"`);
rep(`a planner for family adventures across Maine, made for homeschool families. Pick a day and drive time to see ${MENP} places that are open, with cost, learning topics and homeschool programs.`,
  `a planner for family adventures across New Hampshire, from the Seacoast to the White Mountains, made for homeschool families. Pick a day and drive time to see ${NP} places that are open, with cost, learning topics and homeschool programs.`);
rep(`href="fonts/`, `href="../fonts/`, 2);
rep(`src:url(fonts/`, `src:url(../fonts/`, 2);
/* the faith symbols in the footer stay on the Maine page only, along with the font that draws one of them */
repRe(/<div class="faiths"[\s\S]*?<\/svg>\n\s*<\/div><\/footer>/, "</footer>");
/* New Hampshire keeps Maine's light wash and text shadow; no About photo */
repRe(/<img src="about-maine\.jpg"[^>]*>/, "");
/* Alberta and New Hampshire: a quiet email line at the bottom of About (no Contact-us footer link) */
rep(`<div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn" type="button" id="aboutContact">`, `<p class="note">Spot something wrong? Email <a href="mailto:freeafternoonsapp@gmail.com">freeafternoonsapp@gmail.com</a>.</p>\n    <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn" type="button" id="aboutContact">`);

/* hero: White Mountains ridges from a summit, Sept 2026 (hero.jpg, 2400x1200, the owner's own photo, cropped to leave out the hikers) */
rep(`hero-maine`, `hero`, 4); /* the banner files: hero.webp and hero-m.webp, twice each (preload, style) */
rep(`var(--hi) center 70%/cover`, `var(--hi) center 55%/cover`);
/* Granite slate, light and dark (New Hampshire is the Granite State) */
repRe(/:root{color-scheme:light dark;[^}]*}/, `:root{color-scheme:light dark;--bg:light-dark(#f8f9f9,#0e1418);--ink:light-dark(#1b2a33,#e8eef2);--mute:light-dark(#566670,#a6b4bd);--line:light-dark(#dfe4e6,#33434d);--soft:light-dark(#eef1f2,#141d23);--card:light-dark(#ffffff,#111a20);--sea:light-dark(#34526b,#223646);--sea2:light-dark(#3f6a8c,#a9cbe6);--spruce:var(--sea2);--buoy:var(--sea2);--buoyBg:light-dark(#e6eef4,#16262f);--gold:light-dark(#3f6a8c,#46708f);--onGold:#fff;--mapb:var(--gold);--onMap:#fff;--hlB:#cfe3f3;--cntc:var(--gold)}`);

/* ---- words on the page ---- */
rep(`Trails, ledges, tidal bars, fire towers and swimming spots carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the tide and weather,`,
  `Trails, ledges, fire towers, lakes and swimming spots carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the weather and any posted advisories,`);

rep('const FAVSHAPE="M6.1 23.0L5.2 21.6L4.7 11.8L6.3 11.1L6.0 10.7L7.2 9.6L8.6 4.8L11.3 1.0L12.0 1.2L12.0 2.1L12.5 2.4L14.8 1.5L16.4 3.0L16.3 9.9L17.6 10.3L17.5 11.9L18.0 12.7L18.6 12.5L19.3 14.3L18.5 15.1L18.1 14.8L17.7 15.3L17.2 15.2L17.2 15.6L16.5 15.6L15.5 16.7L15.2 15.9L14.9 15.9L15.0 16.7L14.2 17.0L14.0 16.4L13.6 16.7L12.7 16.7L12.7 16.0L12.2 16.2L11.9 18.1L11.2 18.7L10.5 18.5L9.2 19.7L8.6 19.6L8.5 19.0L7.7 19.9L7.9 20.5L7.3 20.6Z";', 'const FAVSHAPE="M15.3 1.4L15.8 3.9L15.8 8.9L16.1 13.0L16.1 15.5L17.5 19.8L16.8 21.6L14.3 23.0L7.0 23.0L7.2 19.7L7.5 16.4L7.9 14.3L9.1 11.8L11.8 8.9L12.3 6.0L12.8 3.9L12.8 1.4Z";');
rep(`const LANGS=["pt","es","so","ar","fr"];`, `const LANGS=["es","fr","pt","ar","zh"];`);
rep(`<span class="nplaces">${MENP}</span> places, <span class="nplaces">${MEFREE}</span> of them free</p>`, `<span class="nplaces">${NP}</span> places, <span class="nplaces">${NFREE}</span> of them free</p>`);
rep(`<span class="nplaces">${MENP}</span> places for Maine adventures, <span class="nplaces">${MEFREE}</span> of them free.`, `<span class="nplaces">${NP}</span> places for New Hampshire adventures, <span class="nplaces">${NFREE}</span> of them free.`, 2);
rep(`<h1>Plan your<br class="hbr"> <span class="hplace">Maine</span> adventures</h1>`, `<h1>Plan your<br class="hbr"> <span class="hplace">New Hampshire</span> adventures</h1>`);
rep(`the site keeps only your nearest Maine town.`, `the site keeps only your nearest New Hampshire town.`);
/* data credits: whose address points and outlines placed pins on this site (tools/local-pins/regions.js) */
rep(` Some pins use address points from the Maine Emergency Services Communication Bureau, Maine municipalities and Maine counties, and land outlines from the Maine Department of Agriculture, Conservation and Forestry and its partners. Some come from the National Address Database (NAD) from the U.S. Department of Transportation and the individual states that contribute to the database.`, ``);
repRe(/ Tides by <a href="https:\/\/tidesandcurrents\.noaa\.gov\/" rel="noopener">NOAA<\/a>\. Logo: Maine's 1901 flag[\s\S]*?Wikimedia Commons<\/a>\)\.<\/p>/,
  ` Tides by <a href="https://tidesandcurrents.noaa.gov/" rel="noopener">NOAA</a>.</p>`);
rep(`"Nothing in Maine matches that.`, `"Nothing nearby matches that.`);
rep(`Showing all of Maine.`, `Showing all of New Hampshire.`);
rep(`HOME.unset?"in Maine":`, `HOME.unset?"in New Hampshire":`);
rep(`for planning adventures around Maine:`, `for planning adventures around New Hampshire:`);
rep(`url="https://freeafternoons.org/",text="Free Afternoons: adventures waiting all over Maine, and friends to go with.";
  shareLink("Free Afternoons: adventures around Maine"`,
  `url="https://freeafternoons.org/nh/",text="Free Afternoons: adventures waiting all over New Hampshire, and friends to go with.";
  shareLink("Free Afternoons: adventures around New Hampshire"`);
rep(`subject:"Free Afternoons suggestion: "`, `subject:"Free Afternoons (New Hampshire) suggestion: "`);

/* example searches in the search box: only ones this region's data supports (no tide pools) */
rep(`const QEX=["sledding:12-3","ice skating:12-3","cross country skiing:12-3","snowshoeing:12-3","Christmas trees:11-12","maple sugaring:3-4","waterfalls:4-11","bird watching:4-10","hiking:4-11","disc golf:4-11","sea kayaking:5-9","boat tours:5-10","tide pools:6-9","splash pads:6-8","beaches:6-9","pick your own:6-10","blueberries:7-8","apple picking:9-10","pumpkins:9-10","corn maze:9-10","lighthouses","planetarium","farm animals","trains","museums","story time"];`, `const QEX=["sledding:12-3","ice skating:12-3","cross country skiing:12-3","snowshoeing:12-3","snow tubing:12-3","Christmas trees:11-12","maple sugaring:3-4","waterfalls:4-11","hiking:4-11","bird watching:4-10","kayaking:5-9","boat tours:5-10","splash pads:6-8","beaches:6-9","pick your own:6-10","apple picking:9-10","pumpkins:9-10","corn maze:9-10","fire tower","covered bridge","museums","zoo","fossils","story time"];`);
/* banner treatment: kept, with the band behind the headline in navy instead of Maine's green */
rep(`rgba(10,26,20,`, `rgba(10,20,44,`, 8);
rep(`Maine's banner photo (Cathedral Trail) has bright clouds behind the headline`, `The banner has bright clouds behind the headline`);
rep(`The Alberta and North Jersey builds drop this block.`, `The Alberta build drops this block.`);
/* ---- places across state lines, drive speeds, no tides ---- */
rep(`+", Maine")`, `+", "+(p.st||"NH"))`, 1);
rep(`p.t+", Maine",details:`, `p.t+", "+(p.st||"NH"),details:`);
/* denser roads and traffic than Maine: about 32 mph average on a 1.3x detour */
rep(`const driveMin=mi=>Math.max(3,Math.round(mi*1.3/38*60));`, `const driveMin=mi=>Math.max(3,Math.round(mi*1.3/32*60));`);
rep(`ll:[44.7,-69.4],unset:true}`, `ll:[43.21,-71.54],unset:true}`); /* Concord */
rep(`(Mainers drive)`, `(a New Hampshire hour)`);
rep(`const TRIP_RADIUS=100;`, `const TRIP_RADIUS=50;`);

/* ---- this browser: keep New Hampshire's saved settings apart from Maine's (same web address) ---- */
rep(`const store={get(k,d){try{const v=localStorage.getItem(k);`, `const store={get(k,d){try{const v=localStorage.getItem("nh."+k);`);
rep(`set(k,v){try{localStorage.setItem(k,JSON.stringify(v))`, `set(k,v){try{localStorage.setItem("nh."+k,JSON.stringify(v))`);

/* ---- database ---- */
rep(`const SB_URL="https://villxtnwlhzvkhsgepbm.supabase.co",SB_KEY="sb_publishable_V08y8wjRmSHmPQwBmKUftA_gelYeSgf";`, `const SB_URL=${JSON.stringify(NH.sbUrl)},SB_KEY=${JSON.stringify(NH.sbKey)};`);
/* Maine's database, shared: New Hampshire's trips, tips and trip notices are region "nh" (needs the SQL in supabase/ run first) */
rep(`const REGION="me";`, `const REGION="nh";`);

/* ---- starting point: New Hampshire towns and ZIPs ---- */
rep(`/* ---------- starting point: any Maine town or ZIP (Census list in towns.js) ---------- */`, `/* ---------- starting point: any New Hampshire town or ZIP (list in towns.js) ---------- */`);
rep(`const MT=typeof ME_TOWNS!=="undefined"?ME_TOWNS:[],MZ=typeof ME_ZIPS!=="undefined"?ME_ZIPS:[];`, `const MT=typeof NH_TOWNS!=="undefined"?NH_TOWNS:[],MZ=typeof NH_ZIPS!=="undefined"?NH_ZIPS:[];`);
repRe(/const COMMON=\["Augusta",[^\]]*\];/, `const COMMON=${JSON.stringify(njCommon())};`);
rep(`No Maine town or ZIP matches`, `No New Hampshire town or ZIP matches`);
rep(`Not listed? Type any Maine town or ZIP.`, `Not listed? Type any New Hampshire town or ZIP.`);
rep(`/* snaps to the nearest Maine town,`, `/* snaps to the nearest New Hampshire town,`);
rep(`if(!best||bd>50){toast("That looks outside Maine. Type a Maine town or ZIP instead.");return}`, `if(!best||bd>50){toast("That looks outside New Hampshire. Type a New Hampshire town or ZIP instead.");return}`);
rep(`HOME.unset means show all of Maine,`, `HOME.unset means show all of New Hampshire,`);

/* ---- region switcher: tap the logo (this page lists every region; the others add New Hampshire at launch) ---- */
rep(switcherHTML("me", ["me", "ab", "nj", "nh"]), switcherHTML("nh", ["me", "ab", "nj", "nh"]));
rep(`<link rel="icon" href="logo.svg" type="image/svg+xml">`, `<link rel="icon" href="icon.png" type="image/png">`);
/* Maine's PNG icon and its WebSite/Organization data are Maine only */
rep(`<link rel="icon" href="icon-192.png" sizes="192x192" type="image/png">\n`, ``);
repRe(/<script type="application\/ld\+json">[^\n]*<\/script>\n/, "");
rep(`<link rel="canonical" href="https://freeafternoons.org/">`, `<link rel="canonical" href="https://freeafternoons.org/nh/">`);

/* ---- check: nothing Maine-specific left ---- */
{
  const t = box.s.replace(/>Maine<\/a>|aria-label="[^"]*Maine[^"]*"/g, "").replace(/\/\*[\s\S]*?\*\//g, "");
  const hits = [/Maine/g, /ME_TOWNS|ME_ZIPS/g,/hero-maine/g]
    .flatMap(re => [...t.matchAll(re)].map(m => "  ..." + t.slice(Math.max(0, m.index - 70), m.index + 40).replace(/\n/g, " ") + "..."));
  if (hits.length) throw new Error("Still Maine-specific:\n" + hits.join("\n"));
}
new Function(box.s.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)[1]); // parse check

box.s = setCsp(box.s, "nh/index.html");
fs.writeFileSync(path.join(ROOT, "nh/index.html"), box.s);
console.log(`nh/index.html built: ${nPlaces} places (${NP}), database ${NH.sbUrl ? "set" : "not set yet"}, ${NH.launched ? "launched" : "hidden from search"}.`);

/* the quick-pick towns: the most populous towns in nh/towns.js, or the ones it names in NH_COMMON */
function njCommon() {
  const src = fs.readFileSync(path.join(ROOT, "nh/towns.js"), "utf8");
  return new Function(src + ";return typeof NH_COMMON!=='undefined'?NH_COMMON:NH_TOWNS.map(t=>t[0]).slice(0,24)")().slice().sort();
}

{
  const n = new Function(fs.readFileSync(path.join(ROOT, "nh/places.js"), "utf8") + ";return PLACES.length")();
  const f = path.join(ROOT, "nh", "drive", "0.json");
  const have = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")).m.length : 0;
  if (have < n) console.warn(`Note: New Hampshire road drive times cover ${have} of ${n} places. Run: node tools/build-drive.js`);
}
