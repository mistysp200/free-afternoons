/* Shared by the sister-site builds (build-reddeer.js, build-nnj.js). */
const crypto = require("crypto");

/* Content-Security-Policy: the page's one inline script is allowed by its SHA-256 fingerprint, so any other
   inline script (say, one smuggled in through user text) won't run. The fingerprint changes with every edit,
   so the builds refresh it before writing. Browsers hash the script with line endings as LF, hence the
   normalizing. If it's ever stale, the whole site stops working. */
function setCsp(html, label) {
  const m = html.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/);
  const h = "sha256-" + crypto.createHash("sha256").update(m[1].replace(/\r\n?/g, "\n"), "utf8").digest("base64");
  const re = /(script-src 'self' )'sha256-[A-Za-z0-9+/=]*'/g;
  if ((html.match(re) || []).length !== 1) throw new Error(`${label}: expected one script-src fingerprint in the Content-Security-Policy`);
  return html.replace(re, `$1'${h}'`);
}

/* The regions in the menu under the logo. `dir` is the folder under the site root ("" for Maine). */
const REGIONS = {
  me: { label: "Maine", dir: "", logo: "logo.svg" },
  ab: { label: "Central Alberta", dir: "reddeer/", logo: "reddeer/logo.jpg" },
  nj: { label: "North Jersey", dir: "nnj/", logo: "nnj/logo.jpg" },
  nh: { label: "New Hampshire", dir: "nh/", logo: "nh/logo.jpg" },
  vt: { label: "Vermont", dir: "vt/", logo: "vt/logo.jpg" },
};
/* THE SWITCH. A region named here is built and tested but kept out of public view: every one of its pages is marked noindex, it is left
   out of the sitemap and the 404 page, and no other site's logo menu names it (only its own pages do). Anyone with the address can still
   open it. To launch Vermont: take "vt" out of this list, run node tools/check.js, publish on All clear. To hide it again: put it back. */
const HIDDEN = ["vt"];
const hidden = k => HIDDEN.includes(k);
/* the regions in the logo menu on region `here`, in order: all that are launched, plus itself */
const menu = here => ["me", "ab", "nj", "nh", "vt"].filter(k => !hidden(k) || k === here);
/* the menu under the logo on region `here`, listing `list` (region keys, in order) */
function switcherHTML(here, list) {
  const R = REGIONS[here], base = R.dir ? "../" : "";
  return `<button type="button" class="logob" id="siteSw" aria-haspopup="true" aria-expanded="false" aria-controls="siteMenu" aria-label="Switch region (now ${R.label})"><img class="logo" src="${R.logo.slice(R.dir.length)}" alt="" width="54" height="36"></button><div class="sitem" id="siteMenu" hidden>`
    + list.map(k => `<a href="${base}${REGIONS[k].dir}"${k === here ? ' aria-current="page"' : ""}><img src="${base}${REGIONS[k].logo}" alt="" width="36" height="24">${REGIONS[k].label}</a>`).join("") + `</div>`;
}

/* count of live places in a places.js source, rounded down to `step`, as "300+" */
function placeCount(src, step) {
  const L = new Function(src + ";return PLACES.filter(p=>!p.same&&!p.gone)")(), n = L.length;
  /* free for everyone (kid and adult cost both 0), for the tagline's "1200+ of them free" */
  const nf = L.filter(p => p.kc === 0 && p.ac === 0).length;
  return { n, label: Math.floor(n / step) * step + "+", nf, free: Math.floor(nf / step) * step + "+" };
}

/* exact-count replacement on a string held in a box ({s}) */
function replacer(box) {
  const rep = (a, b, n = 1) => {
    const got = box.s.split(a).length - 1;
    if (got !== n) throw new Error(`Expected ${n} match(es), found ${got}:\n  ${a.slice(0, 160)}`);
    box.s = box.s.split(a).join(b);
  };
  const repRe = (re, b, n = 1) => {
    const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    const got = (box.s.match(g) || []).length;
    if (got !== n) throw new Error(`Expected ${n} match(es) of ${re}, found ${got}`);
    box.s = box.s.replace(g, b);
  };
  return { rep, repRe };
}

module.exports = { setCsp, REGIONS, hidden, menu, switcherHTML, placeCount, replacer };
