/* The member text check (no links or web addresses, no curse or sexual words), shared by
     tools/check.js           tests it in every built page
     tools/build-filter-sql.js writes supabase/023_content_filter.sql from it
   The rules live in one place: the TXT block in index.html (the other pages are built from it). */
const fs = require("fs"), crypto = require("crypto");

/* rot13, so the bad-word lists and tests don't sit in plain text */
const r13 = s => s.replace(/[a-zA-Z]/g, c => { const b = c < "a" ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + 13) % 26 + b); });

/* pull the TXT block out of a page and run it (it only touches the page when a note is shown) */
function load(file) {
  const s = fs.readFileSync(file, "utf8"), a = s.indexOf("const TXT=(()=>{"), b = s.indexOf("}})();", a);
  if (a < 0 || b < 0) throw new Error(file + ": member text check (const TXT) not found");
  return new Function(s.slice(a, b + 6) + "\nreturn TXT")();
}

/* the rules in plain form, and a fingerprint so check.js can tell whether the SQL was built from the current page */
function rules(T) {
  const words = r13(T.WORDS).split(" "), phrase = r13(T.PHRASE), except = r13(T.EXCEPT);
  const print = crypto.createHash("sha256").update([T.LINK, T.WORDS, T.PHRASE, T.EXCEPT].join("\n")).digest("hex").slice(0, 16);
  return { link: T.LINK, word: "^(" + words.join("|") + ")$", words, phrase, except, print };
}

/* must pass: real names that hide a bad word or look like a web address, and everyday tip wording */
const PASS = ["Scunthorpe", "Middlesex", "Cockburn", "Dickey", "Shitake mushrooms", "shiitake", "Essex", "Sussex", "Hancock", "Penistone",
  "Clitheroe", "Assateague", "Passaic", "Cumberland", "Dickens", "Titusville", "Arsenal", "Sextant", "Analysis", "The therapist", "Grapes",
  "class trip", "Bass fishing", "Pussy willows bloom in April", "Bring snacks. Net fishing is fun", "We got there at 10 a.m. and left at 2 p.m.",
  "St. Albert", "Ste. Anne", "Mt. Desert Island", "U.S. Route 1", "Done.Come early", "Bring $5 for parking", "Room 455", "1st and 2nd graders",
  "The dam is open", "Crappie fishing", "A peacock", "A cock pheasant ran by", "Moby Dick", "Dick's Sporting Goods", "Ph.D.", "e.g. the 3.5 km loop",
  "Spick and span", "Niger", "Fire retardant", "Unisex washrooms", "Tufted titmouse", "The dik-dik", "Shuttlecock", "Cocktail sauce", "We loved it!",
  "Wow!!! So fun", "Info at the desk", "Net zero", "Dot to dot puzzle", "Polka dot dress", "Plan A or B, then C", "Sault Ste. Marie",
  "Free Afternoons", "Grab a map at the office", "Visitor centre", "Ask at the front desk.", "Lake St. George", "Snow & ice", "Hidden Valley",
  "Ages 3-5", "$2.50 a cone", "Open 9-5. Closed Mon.", "Tip: go early", "It's a must", "Assessment day", "Assets", "Hello there", "Cockermouth",
  "Scuttle"];
const LINKS = ["example.com", "www.example", "visit www dot example", "example dot com", "example (dot) com", "example[.]com", "example . com",
  "example. com", "https://x", "http colon slash slash", "h t t p s : / /", "WWW.EXAMPLE.ORG", "find us on example.ca", "bit.ly/abc",
  "mysite.shop/kids", "email me at name@gmail.com", "192.168.0.1", "freeafternoons.org", "example\uff0ecom", "exam\u200bple.com",
  "example dotcom", "go to example dot org", "ftp://x", "see example.net", "ab.ca/parks", "example.co/x", "EXAMPLE . NET", "Kids.io rocks"];
const WORDS = ["jung gur shpx", "s*px guvf", "shhhpx", "fu!g", "ohyyfuvg", "n$$ubyr", "lbh nff", "ovgpu", "o1gpu", "s h p x", "f.r.k", "cbea",
  "frkl cvpf", "qhzonff", "zbgures***re", "qnza vg", "tbqqnza", "cvffrq bss", "qvpx", "p0px", "phag", "fyhg", "ahqrf", "oybj wbo", "wrex bss",
  "gvgf", "avttre", "ergneq", "Onq Nff Snzvyl", "5u1g", "JGS", "spx", "Fuvggl cnexvat", "SHPX", "*shpx*", "fu*g"].map(r13);

module.exports = { r13, load, rules, PASS, LINKS, WORDS };
