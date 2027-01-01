/* Builds the privacy page and the member rules page for each region from one template:
     privacy.html, terms.html                 (Maine, at the site root)
     reddeer/privacy.html, reddeer/terms.html (Central Alberta, Canadian spelling; data in the US since update 26)
     nnj/privacy.html, nnj/terms.html         (North Jersey, hidden from search until it launches)
   Run from the project folder:  node tools/build-legal.js   (check.js runs it).
   Edit the words here, never in the built pages, or the next build puts them back.
   When the rules change in a way members should see, move EFFECTIVE forward and set TERMS_V in
   index.html to the same day: members are then asked to agree again before they next post. */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");

/* the day these pages take effect: set it to the day they're published */
const EFFECTIVE = "2026-12-12";
const OWNER = "Ryan Knaus";
const EMAIL = "freeafternoonsapp@gmail.com";

const REGIONS = {
  me: {
    dir: "", place: "Maine", where: "across Maine", ca: false, accounts: true, noindex: false,
    db: "Supabase, on servers in Oregon, in the United States",
    tides: true, emergency: "911", effective: "2026-12-17",
  },
  ab: {
    dir: "reddeer/", place: "Central Alberta", where: "around Red Deer and central Alberta", ca: true, accounts: true, noindex: false,
    db: "Supabase, on servers in Oregon, in the United States", effective: "2026-12-17",
    tides: false, emergency: "911",
  },
  nj: {
    dir: "nnj/", place: "North Jersey", where: "across North Jersey", ca: false, accounts: true, noindex: false,
    db: "Supabase, on servers in Oregon, in the United States", effective: "2026-12-17",
    tides: true, shared: true, emergency: "911",
  },
  nh: {
    dir: "nh/", place: "New Hampshire", where: "across New Hampshire", ca: false, accounts: true, noindex: false,
    db: "Supabase, on servers in Oregon, in the United States", effective: "2026-12-17",
    tides: true, shared: true, emergency: "911",
  },
  vt: {
    dir: "vt/", place: "Vermont", where: "across Vermont", ca: false, accounts: true, noindex: require("./build-lib").hidden("vt"),
    db: "Supabase, on servers in Oregon, in the United States", effective: "2026-12-17",
    tides: false, shared: true, emergency: "911",
  },
};

const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const longDate = ymd => { const [y, m, d] = ymd.split("-").map(Number); return `${MON[m - 1]} ${d}, ${y}`; };

/* American and Canadian spellings of the few words these pages use */
const CA = [["neighbor", "neighbour"], ["center", "centre"], ["color", "colour"], ["favorite", "favourite"], ["behavior", "behaviour"]];
const spell = (s, r) => r.ca ? CA.reduce((t, [us, ca]) => t.split(us).join(ca), s) : s;

function page(r, kind, title, description, body) {
  const home = "./", other = kind === "privacy" ? "terms.html" : "privacy.html";
  const canon = `https://freeafternoons.org/${r.dir}${kind}.html`;
  const icon = r.dir ? `<link rel="icon" href="icon.png" type="image/png">` : `<link rel="icon" href="logo.svg" type="image/svg+xml">`;
  const logo = r.dir ? `<img src="logo.jpg" alt="" width="42" height="28">` : `<img src="logo.svg" alt="" width="42" height="28">`;
  return `<!DOCTYPE html>
<html lang="${r.ca ? "en-CA" : "en"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self'; script-src 'none'; object-src 'none'; base-uri 'self'">
<title>${title} · Free Afternoons${r.dir ? " · " + r.place : ""}</title>
<meta name="description" content="${description}">${r.noindex ? `\n<meta name="robots" content="noindex">` : ""}
<link rel="canonical" href="${canon}">
${icon}
<link rel="stylesheet" href="/fonts/fonts.css">
<style>
${r.dir===""?`:root{color-scheme:light dark;--bg:light-dark(#fbf8ee,#0f1a14);--ink:light-dark(#18291f,#e6efe8);--mute:light-dark(#566a5c,#a6b8ac);--line:light-dark(#e2dcc2,#25382d);--soft:light-dark(#f3efdc,#15241b);--sea:light-dark(#0f5c3f,#0b4330);--link:light-dark(#0c7a52,#4fd39a);--gold:#f2b33d}`:r.dir==="vt/"?`:root{color-scheme:light dark;--bg:light-dark(#fcfaf6,#17110d);--ink:light-dark(#2c211b,#f3ebe4);--mute:light-dark(#6b5a50,#bfaea2);--line:light-dark(#e8ddd2,#48382e);--soft:light-dark(#f7efe7,#221914);--sea:light-dark(#863618,#4a2010);--link:light-dark(#9c421d,#f0b08c);--gold:#ffc98a}`:r.dir.startsWith("nh")?`:root{color-scheme:light dark;--bg:light-dark(#f8f9f9,#0e1418);--ink:light-dark(#1b2a33,#e8eef2);--mute:light-dark(#566670,#a6b4bd);--line:light-dark(#dfe4e6,#33434d);--soft:light-dark(#eef1f2,#141d23);--sea:light-dark(#34526b,#223646);--link:light-dark(#2f5f84,#a9cbe6);--gold:#e8c46a}`:r.dir.startsWith("nnj")?`:root{color-scheme:light dark;--bg:light-dark(#ffffff,#0c1322);--ink:light-dark(#16233d,#e9eef7);--mute:light-dark(#56627a,#a8b3c7);--line:light-dark(#e6e0cc,#354568);--soft:light-dark(#f7f1dd,#141e33);--sea:light-dark(#1b2a8a,#152068);--link:light-dark(#2438b0,#9db1ff);--gold:#ffc61a}`:`:root{color-scheme:light dark;--bg:light-dark(#ffffff,#100f1b);--ink:light-dark(#1d1b33,#e7e5f3);--mute:light-dark(#5d5a78,#a9a5c4);--line:light-dark(#dedbeb,#29263f);--soft:light-dark(#f4f3fa,#17152a);--sea:light-dark(#7a3b8f,#3d2049);--link:light-dark(#8b3fa3,#cf93de);--gold:#f2b33d}`}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,sans-serif}
header{background:var(--sea);padding:14px max(4vw,18px)}
@font-face{font-family:"FA Wordmark";font-style:normal;font-weight:800;font-display:swap;src:url(${r.dir?"../":""}fonts/fraunces-wordmark.woff2) format("woff2")}
@font-face{font-family:"FA Wordmark";font-style:italic;font-weight:700;font-display:swap;src:url(${r.dir?"../":""}fonts/fraunces-wordmark-italic.woff2) format("woff2")}
header a{display:inline-flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font:800 24px/1.05 "FA Wordmark",Georgia,serif;letter-spacing:-.01em}
header img{width:42px;height:28px;border-radius:4px;object-fit:cover}
header i{font-style:italic;font-weight:700;color:#f5c04a}
main{max-width:680px;margin:0 auto;padding:28px max(4vw,18px) 48px}
h1{font:800 30px/1.2 Archivo,sans-serif;margin:0 0 6px}
h2{font:700 20px/1.3 Archivo,sans-serif;margin:32px 0 8px}
.date{color:var(--mute);margin:0 0 20px}
a{color:var(--link)}
ul{padding-left:1.2em}
li{margin:0 0 10px}
.box{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:14px 16px}
.box p{margin:0 0 8px}.box p:last-child{margin:0}
footer{border-top:1px solid var(--line);color:var(--mute);font-size:14px;padding:18px max(4vw,18px);text-align:center}
</style>
</head>
<body>
<header><a href="${home}">${logo}<span><i>Free</i> Afternoons</span></a></header>
<main>
<h1>${title}</h1>
<p class="date">Effective ${longDate(kind === "privacy" && r.effective || EFFECTIVE)}</p>
${spell(body, r).trim()}
</main>
<footer><a href="${home}">Back to Free Afternoons</a> · <a href="${other}">${kind === "privacy" ? "Member rules" : "Privacy"}</a></footer>
</body>
</html>
`;
}

const intro = r => `<div class="box">
  <p>This page covers Free Afternoons${r.dir ? " for " + r.place : ""} at <a href="./">freeafternoons.org${r.dir ? "/" + r.dir.slice(0, -1) : ""}</a> and the Free Afternoons app, which opens the same site.</p>
  <p><b>Who runs it.</b> Free Afternoons is run by ${OWNER}.</p>
  <p><b>Contact.</b> Questions, worries and requests are all welcome. Email <a href="mailto:${EMAIL}">${EMAIL}</a>, or <a href="./#contact">send a message</a> through the site's contact form.</p>
</div>`;

function privacy(r) {
  const acct = r.accounts;
  const stored = r.ca
    ? `<p>Your account, trips, chat and tips are stored with ${r.db}, together with the other Free Afternoons sites, so one account works on all of them. Free Afternoons and the services it uses are based in the United States, so your information is stored and handled there, outside Canada, and the laws of the United States apply to it.</p>`
    : `<p>Your account, trips, chat and tips are stored with ${r.db}${r.shared ? ", together with the other Free Afternoons sites, so one account works on all of them" : ""}. Free Afternoons and the services it uses are based in the United States, so your information is stored and handled there.</p>`;
  return `
${intro(r)}

<h2>The short version</h2>
<p>Free Afternoons is a free guide to family adventures ${r.where}. There are no ads and no tracking, and nothing about you is ever sold. You can browse every place and event without an account. The site keeps only what an account needs to work, and you can delete your account, and everything posted with it, whenever you like.</p>
${acct ? `
<h2>What the site keeps, and why</h2>
<ul>
  <li><b>Your account.</b> Your email address, used only to sign you in and never shown to other members. The name you choose for your family, which others see. Whether members can find you by name. When you joined, and that you agreed to the <a href="terms.html">member rules</a> and said you're an adult. If you sign in with Google, Google shares your email address, name and photo with the site's database; the site never shows your Google name or photo.</li>
  <li><b>Trips.</b> The place, date, time, your note, who the trip is for, and who's going. A host can add the age ranges of the children coming (like 5 to 8), never their names.</li>
  <li><b>Trip chat.</b> The messages people going on a trip send each other.</li>
  <li><b>Messages between friends.</b> The notes you and a friend send each other.</li>
  <li><b>Tips.</b> Tips you share about a place, when you were there if you say, and "still true?" votes on other families' tips.</li>
  <li><b>Friends.</b> Friend requests and your friends list, the private friend link you can share (you can reset it any time), friend groups (labels on your own friends list that only you see), trip invites and whether you said you can't make it, families you've hidden from your suggestions, and repeating trips you follow.</li>
  <li><b>Saved lists.</b> The places and events on your Want to go list and your favorites, so they're on every device you sign in on.</li>
  <li><b>Reports and blocks.</b> Reports you send about a tip or a chat message, families you've blocked, and short-lived records that stop people from sending too many requests at once.</li>
  <li><b>Notifications.</b> Your notices about friends and trips. If you turn on phone notifications, the address your browser gives the site for sending them.</li>
</ul>

<h2>Who can see what</h2>
<ul>
  <li><b>Open trips.</b> Anyone signed in can see open trips and how many are going. Visitors who aren't signed in see where and when open trips are coming up nearby and how many are going, but never names.</li>
  <li><b>Names on trips.</b> Names, including the host's, show only to people going and to their friends. Friends-only trips are seen only by the host's friends and the people going. A host can switch a trip to friends-only, or remove someone, at any time.</li>
  <li><b>Chat.</b> Only people going on a trip can read its chat, along with the site's moderators, who can read any chat to look into a report.</li>
  <li><b>Messages between friends.</b> Only the two of you can read them. Moderators can read a message only if one of you reports it, and then only that message.</li>
  <li><b>Invites.</b> Invite-only trips are seen only by the host, the people going and the families invited. The host and the people going see who was invited and whether they said they can't make it. Nobody is sent a notice when you say no.</li>
  <li><b>Tips.</b> Anyone signed in can read tips, with the family name that posted them.</li>
  <li><b>Friends.</b> Your friends list and friend groups are visible only to you. Find friends searches by exact email address, or by name only for members who have that setting on (check or change yours any time in Account), and shows only names. Families you've met on trips are suggested only to you, from trips you both went on; they aren't told, and you can hide any of them.</li>
  <li><b>Saved lists.</b> Only you can see your Want to go list and favorites.</li>
  <li><b>Blocks and reports.</b> The family you block or report isn't told. Moderators see reports, including who sent them.</li>
  <li><b>Phone notifications</b> show a family's name and the place, never what was written in a chat or a message.</li>
</ul>

<h2>Children</h2>
<p>Accounts are for parents, guardians and other adults, 18 or older. The site doesn't ask for children's names, birthdays or photos, and trips only ever hold age ranges. Please keep children's full names, photos, schools and other details out of chat and tips. If you think a child has made an account, email us and we'll remove it.</p>
` : `
<h2>Accounts</h2>
<p>Accounts, trips, chat and tips aren't open on the ${r.place} site yet, so it keeps nothing about you. When they open, this page will be updated first to say what's kept and where.</p>
`}
<h2>Where your information goes</h2>
${acct ? stored : ""}
<p>These services help run the site. Each sees only what it needs:</p>
<ul>
${acct ? `  <li><b>Supabase</b> stores accounts, trips, chat, tips, friends and saved lists, and runs the sign-in.</li>
  <li><b>Resend</b> delivers the one-time sign-in codes you ask for by email. Those are the only emails the site sends.</li>
  <li><b>Google</b> handles Sign in with Google, if you choose it. Choosing it takes you to Google's own page and back. Nothing loads from Google before that.</li>
  <li><b>Cloudflare Turnstile</b> is the quick check in the sign-in box that keeps bots out. It looks at your browser's request and a few technical signals to tell people from bots.</li>
  <li><b>Your browser's push service</b> (from Google, Apple or Mozilla) delivers phone notifications, if you turn them on.</li>
` : ""}  <li><b>Web3Forms</b> emails suggestions and contact messages to the person who runs the site. Your name and email address are optional and only used to reply to you.</li>
  <li><b>GitHub Pages</b> hosts the site and keeps standard server logs, such as your IP address, for a short time.</li>
  <li><b>jsDelivr and unpkg</b> are backups for the map code, used only if the site's own copy doesn't load. <b>Open-Meteo</b> provides the weather${r.tides ? ", <b>NOAA</b> the tides" : ""}, and <b>OpenStreetMap</b> the map. These see an ordinary web request, as with any website.</li>
</ul>
<p>Each of these services keeps its own records under its own privacy policy.</p>

<h2>On your device</h2>
<p>${acct ? "My location is saved only in this browser, along with what keeps you signed in. Your Want to go list and favorites are saved here too. Signed in, they're also kept with your account, so they show on all your devices, and signing out takes them off this browser. Clearing your browser data removes what's saved in it." : "My location, your Want to go list and your favorites are saved only in this browser. Clearing your browser data removes them."} If you use the location button, your browser asks first, and the site keeps only your nearest town. The site also keeps a copy of its own pages in your browser so it can open without a connection.</p>
${acct ? `
<h2>How long things are kept</h2>
<ul>
  <li><b>Trips and their chat</b> are deleted automatically 90 days after the trip date, along with who was going and the notices about them. A cleanup runs every night.</li>
  <li><b>Other notices</b>, like friend requests, stay until you clear them.</li>
  <li><b>Tips, votes, friends, messages between friends, friend groups, blocks and saved lists</b> stay until you delete them or your account.</li>
  <li><b>Reports</b> stay until a moderator deals with them, and go when the tip or message does.</li>
  <li><b>Records that stop too many requests at once</b> hold only account IDs and are cleared within about a week.</li>
  <li><b>Backups.</b> The database doesn't keep backup copies today. If that changes, backups will be kept for no more than 7 days, so anything you delete is gone from them within a week.</li>
</ul>

<h2 id="choices">Your choices</h2>
<ul>
  <li>Change your family name, turn Find friends by name on or off, or make a new friend link, in Account.</li>
  <li>Delete your own chat messages, messages to friends and tips, or leave a trip, at any time.</li>
  <li>Block a family, or report a message or tip, from where you see it.</li>
  <li>Turn phone notifications on or off in Account.</li>
  <li><b>Delete your account</b> in Account with Delete my account. It takes effect straight away: your account, the trips you host (the people going are told it was cancelled, without your name), your messages, tips, votes, friends, saved lists and notices are all removed.</li>
  <li>For a copy of what the site holds about you, or to fix something, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</li>
</ul>
` : ""}
<h2>Changes</h2>
<p>When this page changes, the date at the top changes too. If something important changes, the site will say so${acct ? ", and you'll be asked to look at the member rules again before you next post" : ""}.</p>

<p>The <a href="terms.html">member rules</a> cover how families treat each other, meetups, and what you post.</p>
`;
}

function terms(r) {
  return `
${intro(r)}

<p>Free Afternoons helps families find places to go and other families to go with. These rules keep it friendly. ${r.accounts ? "You agree to them before you first post a trip, a chat message or a tip, and they apply whenever you use the site or app." : "They apply whenever you use the site or app, and to trips, chat and tips once those open here."}</p>

<h2>Who can join</h2>
<p>Accounts are for parents, guardians and other adults, 18 or older. Please use a name other families will recognize, like "The Rivera family". One person shouldn't pretend to be another.</p>

<h2>Be kind</h2>
<ul>
  <li>No harassment, bullying, threats or hateful content, toward anyone.</li>
  <li>No spam, selling or advertising, and no recruiting for paid services.</li>
  <li>Nothing sexual, violent or illegal.</li>
  <li><b>Keep children's details private.</b> Please don't post children's full names, photos, schools, or anything that would help a stranger find them.</li>
  <li>Keep phone numbers and home addresses out of trip chat until you know the family. Meeting at the place is easiest.</li>
  <li>Tips should be things you've seen yourself, and honest.</li>
</ul>

<h2>Meeting up</h2>
<p>Trips are families getting together, and most of the fun is meeting new people. Free Afternoons doesn't screen members or check who anyone is, so please use the same care you would at any public meetup:</p>
<ul>
  <li>Trips meet at a place listed on Free Afternoons, never at a home. Get to know a family there before you meet anywhere more private.</li>
  <li>New accounts can host trips 3 days after joining, and can join open trips right away.</li>
  <li>Let someone know where you're going.</li>
  <li>Each family looks after its own children the whole time.</li>
  <li>If something feels off, trust that, and leave. You can leave a trip, block a family, or report a message at any time.</li>
  <li>If anyone is in danger, call ${r.emergency} first.</li>
</ul>

<h2>Places and the outdoors</h2>
<ul>
  <li><b>Check before you go.</b> Listings come from each place's own website and other official sources, and some are marked as still being confirmed. Hours, prices, trails and conditions change, so confirm with the place, especially before a group trip.</li>
  <li><b>Outdoors, you're the judge.</b> Trails, water, ice, ledges and swimming spots carry real risks, and most have no lifeguard or staff. Decide what suits your family, watch the weather and any posted advisories, and keep an eye on your own children.</li>
  <li><b>An independent guide.</b> Free Afternoons isn't connected to the places it lists. It's free, offered as is, and can't promise that a listing is right or that a place is safe. It isn't responsible for what happens on trips or at the places you visit.</li>
</ul>

<h2>What you post</h2>
<ul>
  <li><b>It's yours.</b> You own the tips and messages you write.</li>
  <li><b>What the site does with it.</b> By posting, you let Free Afternoons store your post, show it to the people it's meant for (a trip's chat to the people going, tips to members signed in), and keep it or delete it as the <a href="privacy.html">privacy page</a> describes. The site won't sell your posts or use them in ads.</li>
  <li><b>Only post what's yours to share.</b> Don't copy someone else's writing or photos, or share another person's private details.</li>
  <li><b>Deleting.</b> You can delete your own messages and tips at any time, and they all go when you delete your account.</li>
</ul>

<h2>Reports, blocking and removal</h2>
<ul>
  <li><b>Report</b> a chat message or a tip that breaks these rules. A chat report goes straight to the moderators, and a tip that two families report is hidden until a moderator checks it.</li>
  <li><b>Block</b> a family to stop seeing their chat messages, and to stop them sending you friend requests and invites. They aren't told.</li>
  <li>Hosts can delete any message in their trip's chat and remove anyone from their trip.</li>
  <li>Moderators may hide or delete posts and trips, and may close accounts that break these rules or put anyone at risk. Moderators can't watch everything, so reports really help. If you think a moderator got it wrong, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</li>
</ul>

<h2>Copyright</h2>
<p>Our write-ups and our own photos can't be copied or republished without permission; photos credited to others keep their own licenses, and OpenStreetMap's map data and official facts aren't ours to claim.</p>
<p>If something on Free Afternoons copies your work without permission, email <a href="mailto:${EMAIL}">${EMAIL}</a> with what the work is, where it appears on the site, and how to reach you. It will be looked at and taken down if it shouldn't be there.</p>

<h2>Changes to these rules</h2>
<p>When these rules change, the date at the top changes too. If the change matters for how you use the site, you'll be asked to agree again before you next post.</p>
`;
}

const outputs = [];
for (const [key, r] of Object.entries(REGIONS)) {
  outputs.push([r.dir + "privacy.html", page(r, "privacy", "Privacy", "How Free Afternoons handles your information: what it keeps, who sees it, where it goes and how long it stays.", privacy(r))]);
  outputs.push([r.dir + "terms.html", page(r, "terms", "Member rules", "The rules for families using Free Afternoons: being kind, meeting up safely, what you post, and how reports and blocking work.", terms(r))]);
}
for (const [f, html] of outputs) {
  /* a wording slip that would mean the wrong region gets caught here */
  if (f.startsWith("reddeer/") && /\b(center|neighbor|color|favorite|behavior)/.test(html.split("<main>")[1])) throw new Error(f + ": American spelling left in");
  const p = path.join(ROOT, f), old = fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
  if (old !== html) { fs.writeFileSync(p, html); console.log(f + " written"); }
}
console.log(`Legal pages built for ${Object.keys(REGIONS).length} regions, effective ${longDate(EFFECTIVE)}.`);
module.exports = { EFFECTIVE };
