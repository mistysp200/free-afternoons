/* Builds each region's "Free help" page (family services) from tools/help-data/<me|ab|nj>.json and that region's places.js:
     help.html, reddeer/help.html, nnj/help.html
   Run from the project folder:  node tools/build-help.js   (check.js runs it, after build-legal.js).
   Edit the words in the data files, never in the built pages. Official sources only; every entry keeps the page it was
   checked against (src) and the day (checked). Admission deals are not typed here: they come from places.js `dl`.
   A dated entry takes "until" and/or "from" ("YYYY-MM-DD"). The page shows and hides it on those days by itself, with no rebuild.
   The file's "checked" day covers every entry that has none of its own. Write phone numbers in digits. */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const https = (u, who) => { if (!/^https:\/\/[^\s"<>]+$/.test(u || "")) throw new Error(who + ": needs an https link, got " + u); return esc(u); };
const SCRIPT = `(function(){var n=new Date(),z=function(v){return(v<10?"0":"")+v},t=n.getFullYear()+"-"+z(n.getMonth()+1)+"-"+z(n.getDate());document.querySelectorAll("[data-from],[data-until]").forEach(function(e){var f=e.getAttribute("data-from"),u=e.getAttribute("data-until");e.hidden=!!(f&&t<f||u&&t>u)});document.querySelectorAll("main section").forEach(function(s){if(s.querySelector("details")||s.querySelector(".cards>li:not([hidden])"))return;s.hidden=true;var a=document.querySelector('.jump a[href="#'+s.id+'"]');if(a)a.parentNode.hidden=true})})();`;
const SHA = require("crypto").createHash("sha256").update(SCRIPT).digest("base64");
const CATS = { start: "Start here", food: "Food", money: "Money, health and child care", home: "Housing and heat", legal: "Free legal help", kids: "Children's extra needs", safety: "Safety", holiday: "Holiday help", outings: "Free and cheaper outings" };
const REGIONS = [
  { key: "me", dir: "", place: "Maine", lang: "en" },
  { key: "ab", dir: "reddeer/", place: "Central Alberta", lang: "en-CA" },
  { key: "nj", dir: "nnj/", place: "North Jersey", lang: "en" },
];
/* whole words, so "Brunswick" never reads as WIC */
const BENEFIT = /\b(EBT|SNAP|WIC|SUN Bucks|MaineCare|Medicaid|Museums for All|Aquariums for All|Fair Entry|Fair Access|Leisure Access|Fee Assistance|low[- ]income|income[- ](?:based|qualified)|Canoo|AISH|Families First|Financial Assistance|Recreation Access|Connect Card|Cultural Access)\b/i;
/* every phone number in the text becomes its own link */
const tel = t => `<span class="tel">${esc(t).replace(/(?<![-\d])(?:(?:1[-. ])?\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}|310[-. ]\d{4}|[2-9]11|988)(?![-\d])/g, m => `<a href="tel:${m.replace(/\D/g, "")}">${m}</a>`)}</span>`;

for (const r of REGIONS) {
  const D = JSON.parse(fs.readFileSync(path.join(__dirname, "help-data", r.key + ".json"), "utf8"));
  const live = D.services.map(x => ({ checked: D.checked, ...x }));
  for (const x of live) for (const k of ["from", "until"]) if (x[k] && !/^20\d\d-\d\d-\d\d$/.test(x[k])) throw new Error(`${r.key} help "${x.n}": ${k} must be YYYY-MM-DD`);
  for (const x of live) if (!CATS[x.cat] || !x.n || !x.d || !x.src || !x.checked) throw new Error(`${r.key} help "${x.n}": needs cat, n, d, src and checked`);
  const P = new Function(fs.readFileSync(path.join(ROOT, r.dir, "places.js"), "utf8") + ";return PLACES")().filter(p => !p.same && !p.gone);
  const deals = P.map(p => [p, (p.dl || []).filter(d => BENEFIT.test(d[0]))]).filter(x => x[1].length).sort((a, b) => a[0].n.localeCompare(b[0].n));
  const cats = Object.keys(CATS).filter(c => live.some(x => x.cat === c) || (c === "outings" && deals.length));
  const card = x => `<li${x.from ? ` data-from="${x.from}" hidden` : ""}${x.until ? ` data-until="${x.until}"` : ""}><a class="nm" href="${https(x.url, x.n)}" target="_blank" rel="noopener">${esc(x.n)}</a><p>${esc(x.d)}</p>${x.who ? `<p class="who">${esc(x.who)}</p>` : ""}${x.tel ? tel(x.tel) : ""}</li>`;
  const dealList = !deals.length ? "" : `<details class="deals"><summary>${deals.length} ${deals.length === 1 ? "place" : "places"} on Free Afternoons with a benefits discount</summary><ul>${deals.map(([p, L]) => `<li><b>${esc(p.n)}</b> <span class="who">${esc(p.t)}</span>${L.map(d => `<p>${/^https:\/\//.test(d[1] || "") ? `<a href="${https(d[1], p.n)}" target="_blank" rel="noopener">${esc(d[0])}</a>` : esc(d[0])}</p>`).join("")}</li>`).join("")}</ul></details>
<p class="who">For library passes and free days, turn on Family deals under Filters on the <a href="./">main page</a>.</p>`;
  const style = fs.readFileSync(path.join(ROOT, r.dir, "privacy.html"), "utf8").replace(/\r\n/g, "\n").match(/<style>([\s\S]*?)<\/style>/)[1];
  const hidden = r.key === "nj" && !/launched: true,/.test(fs.readFileSync(path.join(__dirname, "build-nnj.js"), "utf8"));
  const desc = `Free help for families in ${r.place}: food, health, housing, heat, legal help and cheaper outings, linked to official sources.`;
  const html = `<!DOCTYPE html>
<html lang="${r.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self'; script-src 'sha256-${SHA}'; object-src 'none'; base-uri 'self'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<title>Free help for families · Free Afternoons${r.dir ? " · " + r.place : ""}</title>
<meta name="description" content="${esc(desc)}">${hidden ? `\n<meta name="robots" content="noindex">` : ""}
<link rel="canonical" href="https://freeafternoons.org/${r.dir}help.html">
<link rel="icon" href="${r.dir ? "icon.png" : "logo.svg"}" type="${r.dir ? "image/png" : "image/svg+xml"}">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>${style}
[hidden]{display:none!important}
p{margin:0 0 8px}
.who{color:var(--mute);font-size:14px}
.urgent{margin:18px 0}
.urgent ul,.cards,.deals ul,.jump{list-style:none;padding:0}
.urgent li{margin:6px 0 0}
.jump{display:flex;flex-wrap:wrap;gap:8px;margin:0}
.jump a{display:inline-block;padding:7px 12px;border:1px solid var(--line);border-radius:999px;text-decoration:none;font-size:14px;font-weight:600}
.jump li{margin:0}
section{scroll-margin-top:12px}
.cards>li{border:1px solid var(--line);border-radius:12px;padding:12px 14px}
.nm{display:block;font-weight:600;margin-bottom:2px}
.cards p{margin:0 0 4px}
.tel{display:inline-block;padding:6px 0;font-weight:600;white-space:normal}
.deals{border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:0 0 10px}
.deals summary{cursor:pointer;font-weight:600}
.deals li{margin:12px 0 0}
.deals p{margin:0}
a{overflow-wrap:anywhere}
</style>
</head>
<body>
<header><a href="./"><img src="${r.dir ? "logo.jpg" : "logo.svg"}" alt="" width="42" height="28"><span><i>Free</i> Afternoons</span></a></header>
<main>
<h1>Free help for families</h1>
<p>Free adventures are a good start. Here's where families in ${esc(r.place)} can find help with food, bills, housing and more.</p>
<div class="box urgent"><b>Need help right now?</b>
<ul>${D.urgent.map(([label, num]) => `<li>${esc(label)}: ${tel(num)}</li>`).join("")}</ul></div>
<ul class="jump">${cats.map(c => `<li><a href="#${c}">${esc(CATS[c])}</a></li>`).join("")}</ul>
${cats.map(c => `<section id="${c}"><h2>${esc(CATS[c])}</h2>
<ul class="cards">${live.filter(x => x.cat === c).map(card).join("\n")}</ul>
${c === "outings" ? dealList : ""}</section>`).join("\n")}
<p class="who">Each program decides who qualifies, and rules change, so check with them before you count on it. Free Afternoons isn't connected to these programs and doesn't record what you open here. Something missing or out of date? <a href="./#contact">Tell us</a>.</p>
</main>
<footer><a href="./">Back to Free Afternoons</a> · <a href="privacy.html">Privacy</a></footer>
<script>${SCRIPT}</script>
</body>
</html>
`;
  const f = path.join(ROOT, r.dir, "help.html"), old = fs.existsSync(f) ? fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n") : "";
  if (old !== html) fs.writeFileSync(f, html);
  console.log(`${r.dir}help.html built: ${live.length} services, ${deals.length} places with a benefits deal${hidden ? ", hidden from search" : ""}.`);
}
