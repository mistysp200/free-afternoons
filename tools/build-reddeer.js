/* Builds the Central Alberta sister site (reddeer/index.html) from the Maine page (index.html).
   Run from the project folder:  node tools/build-reddeer.js
   Every replacement must match exactly as many times as expected, or the build stops with an error,
   so a change to the Maine page can never slip through half-converted. Data lives in reddeer/places.js
   and reddeer/towns.js; images in reddeer/. Fonts are shared with the Maine site (../fonts/). */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");

/* ---- Red Deer settings ---- */
const RD = {
  /* the Red Deer Supabase project (Canada Central). Empty until it exists: the page then runs without trips. */
  sbUrl: "https://bktquiidgteefvvlroek.supabase.co",
  sbKey: "sb_publishable_ieZ6ldHK6m1dhqj6uU1zSw_pv6VVi_D",
  /* the local point person's first name, shown in the banner. Leave empty until launch. */
  contact: "",
  /* true once the site is announced: lets search engines list it */
  launched: true,
};

/* region switcher styles and behaviour (shared with the Maine page at launch) */
const switcherCSS = `.brand{position:relative}
.logob{all:unset;cursor:pointer;display:flex;align-items:center;gap:3px;border-radius:5px;flex:none}
.logob:focus-visible{outline:2px solid #fff;outline-offset:3px}
.sitem{position:absolute;top:calc(100% + 8px);left:0;z-index:60;background:var(--bg,#fff);color:var(--ink,#1d2b33);border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.22);padding:6px;min-width:200px;font:600 15px Inter,sans-serif;letter-spacing:0}
.sitem a{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:8px;color:inherit;text-decoration:none}
.sitem a:hover,.sitem a:focus-visible{background:var(--soft,#eef3f1)}
.sitem a[aria-current]{background:var(--soft,#eef3f1)}
.sitem a[aria-current]::after{content:"✓";margin-left:auto;color:var(--sea,#2b5c4a)}
.sitem img{width:36px;height:24px;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.12)}
`;
const switcherJS = `/* ---------- region switcher: tap the logo to change region ---------- */
{const b=document.getElementById("siteSw"),m=document.getElementById("siteMenu");
  const shut=()=>{m.hidden=true;b.setAttribute("aria-expanded","false")};
  b.addEventListener("click",e=>{e.stopPropagation();const o=m.hidden;m.hidden=!o;b.setAttribute("aria-expanded",String(o));if(o)m.querySelector("a").focus()});
  document.addEventListener("click",e=>{if(!m.hidden&&!e.target.closest("#siteMenu"))shut()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!m.hidden){shut();b.focus()}})}`;

const placesSrc =fs.readFileSync(path.join(ROOT, "reddeer/places.js"), "utf8");
const nPlaces = (() => { const c = {}; new Function(placesSrc + ";this.n=PLACES.filter(p=>!p.same).length").call(c); return c.n })();
const NP = (nPlaces >= 200 ? Math.floor(nPlaces / 100) * 100 : Math.floor(nPlaces / 10) * 10) + "+"; /* round hundreds, like Maine's 500+ */

/* Content-Security-Policy: the page's one inline script is allowed by its SHA-256 fingerprint, so any other
   inline script (say, one smuggled in through user text) won't run. The fingerprint changes with every edit,
   so this refreshes it in the Maine page here and in the Alberta page before it's written. Browsers hash the
   script with line endings as LF, hence the normalizing. If it's ever stale, the whole site stops working. */
function setCsp(html, label) {
  const m = html.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/);
  const h = "sha256-" + require("crypto").createHash("sha256").update(m[1].replace(/\r\n?/g, "\n"), "utf8").digest("base64");
  const re = /(script-src 'self' )'sha256-[A-Za-z0-9+/=]*'/g;
  if ((html.match(re) || []).length !== 1) throw new Error(`${label}: expected one script-src fingerprint in the Content-Security-Policy`);
  return html.replace(re, `$1'${h}'`);
}
/* Maine's place count ("500+") in the page's six spots follows places.js, rounded down to the hundred */
const meSrc = fs.readFileSync(path.join(ROOT, "places.js"), "utf8");
const meN = (() => { const c = {}; new Function(meSrc + ";this.n=PLACES.filter(p=>!p.same&&!p.gone).length").call(c); return c.n })();
const MENP = Math.floor(meN / 100) * 100 + "+";
const ME_COUNT = [/(content="|see |<span class="nplaces">|Free Afternoons: )\d+\+((?:<\/span>)? places)/g, 6];
{
  const f = path.join(ROOT, "index.html"), orig = fs.readFileSync(f, "utf8");
  const hits = (orig.match(ME_COUNT[0]) || []).length;
  if (hits !== ME_COUNT[1]) throw new Error(`index.html: expected ${ME_COUNT[1]} Maine place counts, found ${hits}`);
  const was = orig.replace(ME_COUNT[0], `$1${MENP}$2`);
  if (was !== orig) console.log(`index.html: Maine place count set to ${MENP} (${meN} places)`);
  const now = setCsp(was, "index.html");
  if (now !== orig) fs.writeFileSync(f, now);
  if (now !== was) console.log("index.html: script fingerprint refreshed");
}

let s = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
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
// Food nearby distances in km
rep(`const fdist=mi=>mi<0.25?"steps away":(mi<9.95?mi.toFixed(1):Math.round(mi))+" mi";`, `const fdist=mi=>mi<0.25?"steps away":(mi*1.609<9.95?(mi*1.609).toFixed(1):Math.round(mi*1.609))+" km";`);
// The About note is Maine only
repRe(/<dialog id="about"[\s\S]*?<\/dialog>\n/, "");
rep(`<a href="#" id="footAbout">About</a> · `, `<a href="#" id="footContact">Contact us</a> · `);
rep(`<title>Free Afternoons</title>`, `<title>Free Afternoons · Central Alberta</title>` + (RD.launched ? "" : `\n<meta name="robots" content="noindex">`));
rep(`content="${MENP} places across Maine for homeschool field trips and family adventures, free, indoor and outdoor. Plan a trip and bring friends old and new."`, `content="${NP} places around central Alberta for home-ed field trips and family adventures, free, indoor and outdoor. Plan a trip and bring friends old and new."`, 2);
rep(`<meta property="og:title" content="Free Afternoons">`, `<meta property="og:title" content="Free Afternoons · Central Alberta">`);
rep(`content="https://freeafternoons.org/"`, `content="https://freeafternoons.org/reddeer/"`);
rep(`content="https://freeafternoons.org/preview.jpg"`, `content="https://freeafternoons.org/reddeer/preview.jpg"`);
rep(`content="Jordan Pond and the Bubbles in Acadia National Park, Maine"`, `content="Snow-capped Rockies above Abraham Lake, Alberta"`);
rep(`a planner for family adventures across Maine, made for homeschool families. Pick a day, time and drive time to see ${MENP} places`, `a planner for family adventures in central Alberta, around Red Deer, made for home-educating families. Pick a day, time and drive time to see ${NP} places`);
rep(`href="fonts/`, `href="../fonts/`, 2);
rep(`src:url(fonts/`, `src:url(../fonts/`, 2);
/* the faith symbols in the footer stay on the Maine page only, along with the font that draws one of them */
repRe(/<link href="https:\/\/fonts\.googleapis\.com\/css2\?family=Noto\+Sans\+Devanagari[^>]*>\n/, "");
repRe(/<div class="faiths"[\s\S]*?<\/svg>\n\s*<\/div><\/footer>/, "</footer>");
rep(`url(jordan-pond.jpg) center 15%/cover`, `url(hero.jpg) center 45%/cover`);
/* a lighter wash over the photo, so the Rockies show through */
rep(`.hero{background:linear-gradient(color-mix(in srgb,var(--sea) 80%,transparent),color-mix(in srgb,var(--sea) 80%,transparent))`, `.hero{background:linear-gradient(color-mix(in srgb,var(--sea) 72%,transparent),color-mix(in srgb,var(--sea) 52%,transparent))`);
/* pink-lilac palette, light and dark */
repRe(/:root{color-scheme:light dark;[^}]*}/, `:root{color-scheme:light dark;--bg:light-dark(#fffbfd,#160f1a);--ink:light-dark(#2b1830,#f3e7f2);--mute:light-dark(#6f5876,#c0a9c3);--line:light-dark(#eedaec,#3a2840);--soft:light-dark(#fbf0f7,#221829);--card:light-dark(#ffffff,#1b1320);--sea:light-dark(#5e3a6e,#2e1c38);--sea2:light-dark(#a8448c,#f2a2d4);--spruce:light-dark(#2b5c4a,#86c6ac);--buoy:light-dark(#8a3a75,#f0b3dc);--buoyBg:light-dark(#fbe8f3,#2e1726);--gold:#f5aed3;--onGold:#3b1230}`);

/* ---- words on the page ---- */
rep(`<p class="maplegend">Gold: open then · Hollow: check ahead<span id="mltrips"></span></p>`, `<p class="maplegend">Pink: open then · Hollow: check ahead<span id="mltrips"></span></p>`);
rep(`Trails, ledges, tidal bars, fire towers and swimming spots carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the tide and weather,`, `Trails, riverbanks, lake ice and swimming spots carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the weather and any posted advisories,`);
rep(`<span class="nplaces">${MENP}</span> places in Maine for homeschool adventures.`, `<span class="nplaces">${NP}</span> places in central Alberta for home-ed adventures.`, 2);
rep(`<b>Open: meet other homeschool families</b>`, `<b>Open: meet other home-ed families</b>`);
rep(`run classes and days for homeschoolers.`, `run classes and days for home-ed families.`);
rep(`<h1>Plan your Maine adventure(s)</h1>`, `<h1>Plan your Alberta adventure(s)</h1>`);
rep(`the site keeps only your nearest Maine town.`, `the site keeps only your nearest Alberta town.`);
rep(`<b>Weather, tides, the map,`, `<b>Weather, the map,`);
rep(`from Open-Meteo, NOAA, OpenStreetMap,`, `from Open-Meteo, OpenStreetMap,`);
repRe(/ Tides by <a href="https:\/\/tidesandcurrents\.noaa\.gov\/" rel="noopener">NOAA<\/a>\. Logo: Maine's 1901 flag[\s\S]*?\(public domain\)\.<\/p>/,
  ` Logo: a prickly wild rose, Alberta's floral emblem, photographed by Jacob W. Frank for the U.S. National Park Service (<a href="https://commons.wikimedia.org/wiki/File:File-Rosa_acicularis-NPS_Jacob_W._Frank_(fe68d63b-1dd8-b71c-07dd-c34e31188901).jpg" rel="noopener">public domain</a>). Photo: Abraham Lake, by Joli Rumi (<a href="https://commons.wikimedia.org/wiki/File:Abraham_Lake_in_Alberta.jpg" rel="noopener">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener">CC BY-SA 4.0</a>, cropped).</p>`);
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
rep(`shareLink("Free Afternoons: adventures around Maine","Free Afternoons: ${MENP} places in Maine for homeschool field trips and family adventures,`,
  `shareLink("Free Afternoons: adventures around central Alberta","Free Afternoons: ${NP} places around Red Deer for home-ed field trips and family adventures,`);
rep(`Free Afternoons is brand new and will get better with more users. Please share it with everyone you know!`,
  `Free Afternoons is brand new to central Alberta and will get better with more families using it. Please share it with everyone you know!` + (RD.contact ? ` Thanks, ${RD.contact}` : ""));
rep(`subject:"Free Afternoons suggestion: "`, `subject:"Free Afternoons (Central Alberta) suggestion: "`);

/* ---- units, time zone, tides ---- */
rep(`const driveMin=mi=>Math.max(3,Math.round(mi*1.3/38*60));`, `const driveMin=mi=>Math.max(3,Math.round(mi*1.25/48*60));`);
rep('(about ${Math.round(roadMiles(p))} road mile${Math.round(roadMiles(p))===1?"":"s"})', '(about ${Math.round(roadMiles(p)*1.609)} km by road)');
rep(`&temperature_unit=fahrenheit&timezone=America%2FNew_York`, `&temperature_unit=celsius&timezone=America%2FEdmonton`, 2);
rep(`+", Maine")`, `+", Alberta")`, 3);
rep(`p.t+", Maine",details:`, `p.t+", Alberta",details:`);
rep(`const CAL_TZ="America/New_York";`, `const CAL_TZ="America/Edmonton";`);
rep(`render();renderSocial();loadWx();loadTides();renderAuthBtn();`, `render();renderSocial();loadWx();renderAuthBtn();`);
rep(`ll:[44.7,-69.4],unset:true}`, `ll:[52.27,-113.81],unset:true}`);

/* ---- this browser: keep Red Deer's saved settings apart from Maine's (same web address) ---- */
rep(`const store={get(k,d){try{const v=localStorage.getItem(k);`, `const store={get(k,d){try{const v=localStorage.getItem("rd."+k);`);
rep(`set(k,v){try{localStorage.setItem(k,JSON.stringify(v))`, `set(k,v){try{localStorage.setItem("rd."+k,JSON.stringify(v))`);

/* ---- database ---- */
rep(`const SB_URL="https://villxtnwlhzvkhsgepbm.supabase.co",SB_KEY="sb_publishable_V08y8wjRmSHmPQwBmKUftA_gelYeSgf";
const sb=window.supabase?`, `const SB_URL=${JSON.stringify(RD.sbUrl)},SB_KEY=${JSON.stringify(RD.sbKey)};
const sb=SB_URL&&window.supabase?`);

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
rep(switcherHTML("me"), switcherHTML("ab"));
/* Alberta highways are faster than Maine back roads: about 90 km/h average, 1.2x road detour */
rep(`const driveMin=mi=>Math.max(3,Math.round(mi*1.25/48*60));`, `const driveMin=mi=>Math.max(3,Math.round(mi*1.2/56*60));`);
rep(`<link rel="icon" href="logo.svg" type="image/svg+xml">`, `<link rel="icon" href="icon.png" type="image/png">`);

/* ---- check: nothing Maine-specific left ---- */
{
  const t = s.replace(/>Maine<\/a>|aria-label="[^"]*Maine[^"]*"/g, "");
  const hits = [/Maine/g, /New_York/g, /fahrenheit/g, /ME_TOWNS|ME_ZIPS/g, /villxtnwlhzvkhsgepbm/g, /jordan-pond/g]
    .flatMap(re => [...t.matchAll(re)].map(m => "  ..." + t.slice(Math.max(0, m.index - 70), m.index + 40).replace(/\n/g, " ") + "..."));
  if (hits.length) throw new Error("Still Maine-specific:\n" + hits.join("\n"));
}
new Function(s.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)[1]); // parse check

s = setCsp(s, "reddeer/index.html");
fs.writeFileSync(path.join(ROOT, "reddeer/index.html"), s);
console.log(`reddeer/index.html built: ${nPlaces} places (${NP}), database ${RD.sbUrl ? "set" : "not set yet"}, ${RD.launched ? "launched" : "hidden from search"}.`);

/* the menu under the logo; `here` is "me" or "ab". Shared with the Maine page at launch. */
function switcherHTML(here) {
  const me = here === "me", base = me ? "" : "../";
  return `<button type="button" class="logob" id="siteSw" aria-haspopup="true" aria-expanded="false" aria-controls="siteMenu" aria-label="Switch region (now ${me ? "Maine" : "Central Alberta"})"><img class="logo" src="${me ? "logo.svg" : "logo.jpg"}" alt="" width="54" height="36"></button><div class="sitem" id="siteMenu" hidden><a href="${base}"${me ? ' aria-current="page"' : ""}><img src="${base}logo.svg" alt="" width="36" height="24">Maine</a><a href="${base}reddeer/"${me ? "" : ' aria-current="page"'}><img src="${base}reddeer/logo.jpg" alt="" width="36" height="24">Central Alberta</a></div>`;
}

/* remind whoever publishes to refresh the road drive times when places were added */
for (const [dir, label] of [[ROOT, "Maine"], [path.join(ROOT, "reddeer"), "Alberta"]]) {
  const n = new Function(fs.readFileSync(path.join(dir, "places.js"), "utf8") + ";return PLACES.length")();
  const f = path.join(dir, "drive", "0.json");
  const have = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")).m.length : 0;
  if (have < n) console.warn(`Note: ${label} road drive times cover ${have} of ${n} places. Run: node tools/build-drive.js`);
}
