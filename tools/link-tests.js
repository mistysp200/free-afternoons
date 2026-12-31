/* Place-link tests: the PLNK block in each built page turns place names in listing, event and food text into links to that
   place's small card. Run by tools/check.js, or on its own:
     node tools/link-tests.js                 run the tests
     node tools/link-tests.js --show [me|ab|nj]   list every link found, by field, to review new matches
   Each case: [region, text, names that must be linked (in order), self (the place the text belongs to, never linked; its pin
   says where the text is), near (where the text is, when there's no self)] */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const REG = { me: ".", ab: "reddeer", nj: "nnj", vt: "vt" };

const CASES = [
  // full names, possessives, apostrophe styles and "and" for "&"
  ["me", "Pair it with Popham Beach State Park's long sand beach.", ["Popham Beach State Park"]],
  ["me", "Pair it with Popham Beach State Park’s long sand beach.", ["Popham Beach State Park"]],
  ["me", "Combine it with Fort Popham and Fort Baldwin up the road.", ["Fort Popham & Fort Baldwin"]],
  // short forms: without the (…) note, and the name inside the brackets
  ["me", "Start at Sand Beach, then walk the Ocean Path.", ["Sand Beach (Acadia)"], null, "Acadia National Park (Hulls Cove Visitor Center)"],
  ["me", "Fort William Henry stands over the harbor.", ["Colonial Pemaquid State Historic Site (Fort William Henry)"], null, "Pemaquid Point Lighthouse Park"],
  // short forms only near their place: Dodge Point's own Sand Beach, Bath's Waterfront Park; and a host venue in brackets isn't the place
  ["me", "Sand Beach and Pebble Beach are good for wading.", [], "Dodge Point Public Land"],
  ["me", "Stalls line Waterfront Park by the river.", [], "Bath Farmers' Market"],
  ["me", "Stalls line Waterfront Park by the river.", ["Waterfront Park (Bangor)"], null, "Bangor Public Library"],
  ["me", "Meets in the cafeteria at Edward Little High School.", [], "Portland Odyssey Club (Odyssey of the Mind)"],
  ["me", "A short form with no idea where the text is: Sand Beach.", []],
  // never itself, and each place only once per text
  ["me", "Reid State Park has two beaches; Reid State Park fills early.", [], "Reid State Park"],
  ["me", "Popham Beach State Park, then back to Popham Beach State Park.", ["Popham Beach State Park"]],
  // a town that shares its name with nothing listed stays plain, and part of a longer word never matches
  ["me", "Drive through Old Orchard Beach to get there.", []],
  ["me", "Lots of sandy beaches nearby.", []],
  ["ab", "Then walk over to Kerry Wood Nature Centre.", ["Kerry Wood Nature Centre"]],
  // short forms start with a capital ("central Alberta" is just words), a park in brackets is where the place is, not the place,
  // and a short form further than 15 miles off is someone else's ("its Hawk Watch" in Bridgewater)
  ["ab", "Families come from across central Alberta.", [], "Red Deer Polytechnic Arts Centre"],
  ["ab", "Park at Rotary Recreation Park and walk in.", [], "Red Deer Museum + Art Gallery (MAG)"],
  ["nj", "In autumn, its Hawk Watch is one of the best spots to see raptors.", [], "Washington Valley Park"],
];

function load(k) {
  const dir = REG[k], page = fs.readFileSync(path.join(ROOT, dir, "index.html"), "utf8").replace(/\r\n/g, "\n");
  const a = page.indexOf("const PLNK=(()=>{"), b = page.indexOf("\nlet PLX=", a);
  if (a < 0 || b < 0) throw new Error(dir + "/index.html: place-link block (const PLNK) not found");
  const PLNK = new Function(page.slice(a, b) + "\nreturn PLNK")();
  const P = new Function(fs.readFileSync(path.join(ROOT, dir, "places.js"), "utf8") + ";return PLACES")();
  P.forEach((p, i) => p.id = "p" + i);
  const live = P.filter(p => !p.same && !p.gone), byName = new Map(live.map(p => [p.n, p]));
  const same = P.filter(p => p.same && byName.has(p.same)).map(p => [p.n, byName.get(p.same).id]);
  const L = PLNK.make(live.map(p => [p.n, p.id, p.ll]).concat(same), live.map(p => p.t));
  const W = {}, F = {};
  new Function("window", fs.readFileSync(path.join(ROOT, dir, "events.js"), "utf8"))(W);
  new Function("window", fs.readFileSync(path.join(ROOT, dir, "eats.js"), "utf8"))(F);
  return { L, live, byName, ids: new Map(live.map(p => [p.id, p])), EV: W.EVENTS, EATS: F.EATS };
}

/* every text the page links: [where, text, self id, ll] */
function texts(D) {
  const out = [];
  for (const p of D.live) {
    for (const f of ["ed", "hs", "tip", "wg", "wt", "hsp", "pk"]) { const v = Array.isArray(p[f]) ? p[f].join(" ") : p[f]; if (typeof v === "string") out.push([p.n + " · " + f, v, p.id]); }
    if (p.hu && p.hu.length) out.push([p.n + " · hu", p.hu.join(" · "), p.id]);
  }
  for (const e of D.EV) if (e.ed) { const h = D.byName.get(e.at); out.push([e.n + " (event) · ed", e.ed, h && h.id]); }
  for (const e of D.EATS) if (e.w) out.push([e.n + " (food) · w", e.w, null, e.ll]);
  return out;
}

/* "see the rates page" phrases (RLNK): each built page links them to the matching official page */
for (const dir of Object.values(REG)) {
  const page = fs.readFileSync(path.join(ROOT, dir, "index.html"), "utf8").replace(/\r\n/g, "\n");
  const a = page.indexOf("const RLNK=(()=>{"), b = page.indexOf('/* "Did you know?": one fact', a);
  if (a < 0 || b < 0) throw new Error(dir + "/index.html: rates-page link block (const RLNK) not found");
  const R = new Function(page.slice(a, b) + "\nreturn RLNK")();
  const p = { web: "studio.org/", src: ["https://studio.org/", "https://studio.org/class-rates", "https://other.com/rates"] };
  const is = (text, field, phrase, url) => { const m = R.html(text, p, field).match(/<a class="rlink" href="([^"]*)"[^>]*>([^<]*)<\/a>/);
    if ((m ? m[2] + " " + m[1] : "") !== (phrase ? phrase + " " + url : "")) throw new Error(dir + " rates-page link: " + JSON.stringify(text) + " gave " + (m ? m[2] + " " + m[1] : "no link")); };
  is("Class rates are on the studio&#39;s rates page.", "ct", "the studio&#39;s rates page", "https://studio.org/class-rates");
  is("Contact the studio through its website for dates.", "hsp", "its website", "https://studio.org/");
  is("A library with a full calendar of kids' programs.", "ed", "");
  is("The original logs you can page through.", "tip", "");
}

const regs = Object.keys(REG), show = process.argv.indexOf("--show");
if (show >= 0) {
  const k = process.argv[show + 1] || "me", D = load(k);
  let n = 0;
  for (const [where, t, self, ll] of texts(D)) {
    const f = D.L.find(t, self, ll); if (!f.length) continue;
    n += f.length; console.log(where + ": " + f.map(m => `"${m.s}" → ${D.ids.get(m.id).n}`).join("; "));
  }
  console.log(`\n${n} links in ${k}`); process.exit(0);
}

let bad = 0; const loaded = {};
for (const k of regs) loaded[k] = load(k);
for (const [k, text, want, selfName, nearName] of CASES) {
  const D = loaded[k], sp = selfName && D.byName.get(selfName), np = nearName && D.byName.get(nearName), self = sp ? sp.id : null, ll = np ? np.ll : null;
  if ((selfName && !self) || (nearName && !ll)) { bad++; console.log(`✗ link test place not found: ${selfName || nearName}`); continue; }
  for (const w of want) if (!D.byName.has(w)) { bad++; console.log(`✗ link test names "${w}", which isn't a listed place in ${k}`); }
  const got = D.L.find(text, self, ll).map(m => D.ids.get(m.id).n);
  if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.log(`✗ ${k} "${text}": linked [${got.join(", ")}], expected [${want.join(", ")}]`); }
  const h = D.L.html(text, self, ll);
  if (h.replace(/<a class="plink"[^>]*>|<\/a>/g, "") !== text.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])))
    { bad++; console.log(`✗ ${k} "${text}": linked text doesn't match the original`); }
}
const counts = regs.map(k => { const D = loaded[k]; return k + " " + texts(D).reduce((a, [, t, s, ll]) => a + D.L.find(t, s, ll).length, 0); });
if (bad) { console.log(`✗ ${bad} place-link test${bad === 1 ? "" : "s"} failed`); process.exit(1); }
console.log(`✓ ${CASES.length} place-link tests pass (links found: ${counts.join(", ")})`);
