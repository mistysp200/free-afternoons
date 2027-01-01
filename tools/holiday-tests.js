"use strict";
/* The public holidays the pages know (holOn in index.html), checked against dates from the official lists. Run by check.js. */
const fs = require("fs"), path = require("path"), s = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
const a = s.indexOf("const HOLN="), b = s.indexOf("const holDay="); if (a < 0 || b < a) { console.log("holiday block not found in index.html"); process.exit(1); }
const holOn = new Function("REGION", `const pad=n=>String(n).padStart(2,"0"),ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()),addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};${s.slice(a, b)};return holOn`)("me");
/* Vermont keeps its own list in its own page (tools/build-vt.js), so it is read from there */
const sv = fs.readFileSync(path.join(__dirname, "../vt/index.html"), "utf8"), va = sv.indexOf("const HOLN="), vb = sv.indexOf("const holDay=");
const holVt = new Function("REGION", `const pad=n=>String(n).padStart(2,"0"),ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()),addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};${sv.slice(va, vb)};return holOn`)("vt");
const US27 = "01-01 01-18 02-15 05-31 06-18 06-19 07-04 07-05 09-06 10-11 11-11 11-25 12-24 12-25 12-31".split(" ");
const WANT = { me: [...US27, "04-19"], nh: US27, vt: [...US27, "03-02", "08-16"], nj: [...US27, "03-26"], ab: "01-01 02-15 03-26 03-29 05-24 07-01 08-02 09-06 09-30 10-11 11-11 12-25 12-26 12-27".split(" ") };
let bad = 0, n = 0;
for (const r in WANT) { const got = []; for (let d = new Date(2027, 0, 1); d.getFullYear() === 2027; d.setDate(d.getDate() + 1)) if ((r === "vt" ? holVt : holOn)(d, r)) got.push(String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"));
  const w = WANT[r].sort().join(" "); n++; if (got.join(" ") !== w) { bad++; console.log(`${r} 2027\n  want ${w}\n  got  ${got.join(" ")}`); } }
for (const [r, y, m, d, name] of [["ab", 2026, 5, 18, "Victoria Day"], ["ab", 2026, 4, 3, "Good Friday"], ["ab", 2028, 4, 14, "Good Friday"], ["ab", 2028, 2, 21, "Family Day"], ["me", 2026, 1, 19, "Martin Luther King Jr. Day"], ["me", 2028, 1, 18, null], ["nh", 2026, 7, 3, "Independence Day (observed)"], ["ab", 2026, 7, 4, null], ["me", 2026, 12, 26, null], ["ab", 2026, 12, 26, "Boxing Day"]]) {
  n++; const g = (holOn(new Date(y, m - 1, d), r) || [null])[0]; if (g !== name) { bad++; console.log(`${r} ${y}-${m}-${d}: want ${name}, got ${g}`); } }
console.log(bad ? `${bad} of ${n} holiday checks failed` : `${n} holiday checks passed`); process.exit(bad ? 1 : 0);
