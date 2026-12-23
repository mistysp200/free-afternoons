"use strict";
/* Finds the exact words on a page that back up a fact on a card. Pure (no network, no files), so tools/recheck/tests.js can test it.
   It is strict on purpose: when a page could be read two ways it returns null and the fact is left for a person. */
const flat = s => String(s || "").replace(/[\u2010-\u2015\u2212]/g, "-").replace(/[\u2018\u2019\u02bc]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u200b-\u200d\ufeff]/g, "").replace(/&apos;/g, "'").replace(/\s+/g, " ").trim();
const DN = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
const DAY = "(?:sun(?:day)?s?|mon(?:day)?s?|tue(?:s(?:day)?s?)?|wed(?:s|nesday|nesdays)?|thu(?:r(?:s(?:day)?s?)?)?|fri(?:day)?s?|sat(?:urday)?s?)(?![a-z])\\.?";
const DAYS = `(?:${DAY}(?:\\s*(?:,\\s*and|,\\s*&|,|&|and|/|\\+|-|to|through|thru)\\s*${DAY})*|weekdays|weekends|daily|every ?day|(?:7|seven) days(?: a week|/week)?)`;
const TIME = "(?:12 ?noon|noon|midnight|\\d{1,2}(?::[0-5]\\d)?\\s*(?:a\\.?m\\b\\.?|p\\.?m\\b\\.?)?)";
const RANGE = `(?:from )?${TIME}\\s*(?:-|to|until|till)\\s*${TIME}(?![\\d/:$%])`;
const TOK = new RegExp(`(?<![a-z\\d])(${DAYS})(?![a-z])\\s*:?|(?<![\\d$/:.,-])(${RANGE})|\\b(closed)\\b|\\b(open 24 hours|24 hours(?: a day)?)\\b`, "gi");

function days(s) {
  s = s.toLowerCase().replace(/\./g, "").trim();
  if (/^(daily|every ?day|7|seven)/.test(s)) return [0, 1, 2, 3, 4, 5, 6]; if (s === "weekdays") return [1, 2, 3, 4, 5]; if (s === "weekends") return [6, 0];
  const out = [], parts = s.split(/(\s*(?:,\s*and|,\s*&|,|&|\band\b|\/|\+|-|\bto\b|\bthrough\b|\bthru\b)\s*)/); let prev = null, thru = false;
  for (const x of parts) { const d = DN[x.trim().slice(0, 3)]; if (d == null || !/^(sun|mon|tue|wed|thu|fri|sat)/.test(x.trim())) { thru = /-|to|thr/.test(x); continue; }
    if (thru && prev != null) for (let i = (prev + 1) % 7; ; i = (i + 1) % 7) { out.push(i); if (i === d) break; } else out.push(d); prev = d; thru = false; }
  return [...new Set(out)];
}
/* "9:30 am - 5", "10-8", "1-5 pm" to [9.5, 17]; null when it is not a sensible opening time */
function range(s) {
  const m = new RegExp(`^(?:from )?(${TIME})\\s*(?:-|to|until|till)\\s*(${TIME})$`, "i").exec(s.trim()); if (!m) return null;
  const one = t => { t = t.toLowerCase().replace(/\./g, ""); if (/noon/.test(t)) return { h: 12, x: 1 }; if (/midnight/.test(t)) return { h: 24, x: 1 };
    const k = /^(\d{1,2})(?::(\d\d))?\s*(am|pm)?$/.exec(t.trim()); if (!k || +k[1] > 24) return null; const h = +k[1] + (+k[2] || 0) / 60; return k[3] ? +k[1] > 12 ? null : { h: (h % 12 >= 0 ? h - (+k[1] === 12 ? 12 : 0) : h) + (k[3] === "pm" ? 12 : 0), x: 1 } : { h, x: 0 }; };
  let a = one(m[1]), b = one(m[2]); if (!a || !b) return null;
  if (!a.x && !b.x) { if (a.h > 12 || b.h > 12) return a.h < b.h && b.h > 12 ? [a.h, b.h] : null; let p = a.h < 7 || a.h === 12 ? (a.h % 12) + 12 : a.h, q = b.h; while (q <= p) q += 12; return q - p <= 15 ? [p, q] : null; }
  if (!a.x && a.h % 12 && a.h % 12 < b.h % 12) a = { h: a.h % 12 + (b.h > 12 ? 12 : 0) };
  else if (!a.x) { const p = [a.h % 12, a.h % 12 + 12].filter(v => v < b.h && b.h - v <= 14); if (!p.length) return null; const day = p.filter(v => v >= 6); a = { h: day.length === 2 ? (b.h > 12 && a.h % 12 >= 7 ? day[0] : day[1]) : (day[0] ?? p[0]) }; }
  if (!b.x) { let q = b.h % 12; while (q <= a.h) q += 12; b = { h: q }; }
  if (b.h <= a.h) b = { h: b.h + 24 };
  return b.h - a.h <= 18 ? [a.h, b.h] : null;
}
/* every run of days and times in the text: [{from, to, week: {day: [[a,b]…] | []}, split}] */
function blocks(t) {
  const tk = []; for (const m of t.matchAll(TOK)) { const at = m.index, end = at + m[0].length; if (m[1]) tk.push({ k: "d", v: days(m[1]), at, end }); else if (m[2]) { const r = range(m[2]); if (r) tk.push({ k: "r", v: r, at, end }); } else tk.push({ k: m[3] ? "c" : "r", v: [0, 24], at, end }); }
  const runs = []; for (const x of tk) { const r = runs[runs.length - 1]; if (r && x.at - r[r.length - 1].end <= 42) r.push(x); else runs.push([x]); }
  return runs.map(r => {
    const week = {}, put = (ds, x) => { for (const d of ds) { week[d] = week[d] || []; if (x.k === "r" && !week[d].some(v => v[0] === x.v[0] && v[1] === x.v[1])) week[d].push(x.v); } }; let clash = false;
    if (r[0].k === "d") { let ds = null, used = false; for (const x of r) if (x.k === "d") { ds = ds && !used ? [...ds, ...x.v] : x.v; used = false; } else { if (!used && ds.some(d => week[d] && !(x.k === "r" && week[d].some(v => v[0] === x.v[0] && v[1] === x.v[1])))) clash = true; put(ds, x); used = true; } }
    else { let v = null, n = 0; for (const x of r) if (x.k !== "d") { if (v && !n) clash = true; v = x; n = 0; } else if (v) { if (x.v.some(d => week[d] && !week[d].some(z => z[0] === v.v[0] && z[1] === v.v[1]))) clash = true; put(x.v, v); n++; } }
    return { from: r[0].at, to: r[r.length - 1].end, week, clash };
  }).filter(b => Object.keys(b.week).length);
}
/* the card's machine hours ("1-4 10-20;5-6 10-17") as a week; null for seasons, dawn to dusk and none */
function cardWeek(h) {
  if (typeof h !== "string" || /dawn|dusk/.test(h)) return null; const w = {};
  for (const seg of h.split(";")) { const [ds, ts] = seg.trim().split(" "); if (!ts) return null; const [a, b] = ts.split("-").map(Number);
    for (const p of ds === "*" ? ["0-6"] : ds.split(",")) { const [x, y] = p.split("-").map(Number); for (let i = x; i <= (isNaN(y) ? x : y); i++) { if (w[i] || !(b > a)) return null; w[i] = [a, b]; } } }
  return w;
}
const openOf = week => Object.keys(week).filter(d => week[d].length).map(Number).sort();
const sig = week => openOf(week).map(d => d + ":" + week[d].map(r => r.map(x => x.toFixed(2)).join("-")).join("+")).join(" ");
const cardSig = w => Object.keys(w).map(Number).sort().map(d => d + ":" + w[d].map(x => x.toFixed(2)).join("-")).join(" ");
/* does the card's hours text say the weekly hours and nothing the page's words nearby don't say too? */
function plainHours(hs, w, around) {
  const t = flat(hs), b = blocks(t), W = b[0] && b[0].week, clock = v => (v % 12).toFixed(2);
  if (b.length !== 1 || b[0].clash || openOf(W).join() !== Object.keys(w).map(Number).sort().join() || !openOf(W).every(d => W[d].length === 1 && clock(W[d][0][0]) === clock(w[d][0]) && clock(W[d][0][1]) === clock(w[d][1]))) return false;
  return covered(t.replace(TOK, " "), around);
}
const COMMON = /^(open|hours|and|on|the|most|federal|major|statutory|all|legal|holidays?|year|round|am|pm|a|p|m|from|is|are|also|to|or|of|with|ages?|years?|old|up|over|free|per|person|each|an|for|general|admission|adults?|child|children|kids?|youths?|seniors?|students?|famil(?:y|ies)|military|veterans?|members?|car|vehicle)$/;
/* every number, and every telling word, of this leftover card text also stands in the page text around the match */
function covered(rest, around) { const Q = new Set(words(around)), same = x => Q.has(x) || Q.has(x + "s") || Q.has(x.replace(/s$/, "")); return words(rest).every(x => /^(open|hours|and|on|the|holidays?|year|round|am|pm|a|p|m|from|is|are|to|or|of|with|per|each|an|for|most|also)$/.test(x) || (COMMON.test(x) && !/^(free|under|over|members?|veterans?|military|famil)/.test(x) ? true : same(x))); }
const LITTLE = new Set("the a an of and at in on for to by with library public museum park center centre memorial town city village community free recreation school farm trail preserve state county municipal department parks club association inc society historical branch street".split(" "));
const words = s => flat(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/'s\b/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean);
/* is the listing itself named in this text? Every telling word of its name must be there */
function named(name, text) { const w = words(name.replace(/\([^)]*\)/g, " ")), key = w.filter(x => !LITTLE.has(x) && x.length > 1), T = new Set(words(text)); return key.length ? key.every(x => T.has(x)) : w.every(x => T.has(x)); }

const SEASON = /\b(summer|winter|fall|autumn|spring|seasonal|season|columbus day|labor day|labour day|memorial day|holiday hours|holiday schedule|school year|vacation|break|january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec)\b/i;
const OTHER = /\b(office|desk|staff|phone|passports?|curbside|pool|gym|swim|caf[eé]|restaurant|gift shop|shop|store|children's room|youth|teen|study room|meeting room|makerspace|archives?|drive-?thr\w+|pick-?up|camps?|lessons?|class(?:es)?|story ?time|program|skat\w+|tours?|rentals?|by appointment|transfer station|clerk|temporar\w+|branch|kitchen|tax)\b/i;
const OLD = y => new RegExp("\\b20(?:" + Array.from({ length: 16 }, (_, i) => String(10 + i)).filter(v => 2000 + +v < y).join("|") + ")\\b");
/* a word in the text near the hours that says they are for something else, unless the card says that word too */
const strange = (ctx, card) => { for (const re of [SEASON, OTHER]) for (const m of ctx.matchAll(new RegExp(re.source, "gi"))) if (!card.toLowerCase().includes(m[0].toLowerCase())) return m[0]; return ""; };

/* right after the hours the page adds an exception (closed Saturdays in July, summer hours) the card doesn't mention */
const exception = (after, card) => { const c = card.toLowerCase(), m = /\bclosed (?:on )?(?:(?:sun|mon|tues|wednes|thurs|fri|satur)days\b|during|in (?:the )?(?:summer|winter|july|august))|\b(?:summer|winter|july|august|memorial day|labor day|labour day)\b/i.exec(after); if (!m) return false; const w = m[0].toLowerCase(), day = /(sun|mon|tue|wed|thu|fri|sat)[a-z]*days/.exec(w); if (day && new RegExp("closed[^;]*\\b" + day[1]).test(c)) return false; return !c.includes(w.split(" ").pop()); };

/* p: {n, hs, h, ct, ty}; o: {shared: the page is a source for other listings too, year} ; returns {q, whole} or {why} */
function hours(p, text, o) {
  const t = flat(text), hs = flat(p.hs);
  if (p.h === "* dawn-dusk") {
    const D = /(?:dawn|sunrise) ?(?:to|until|till|through|-) ?(?:dusk|sunset)/i, rest = hs.replace(D, " "); if (!D.test(hs) || /\d/.test(rest)) return { why: "the card says more than dawn to dusk" };
    for (const m of t.matchAll(/(dawn|sunrise) ?(to|until|till|through|-) ?(dusk|sunset)/gi)) { const c = t.slice(Math.max(0, m.index - 300), m.index + 60); if (o.shared && !named(p.n, c)) continue; if (/hunt|parking lot|gate|except|closed|no |boat|dog/i.test(t.slice(Math.max(0, m.index - 60), m.index + 70))) continue; return { q: sentence(t, m.index, m.index + m[0].length), whole: covered(rest.replace(/\b(daily|every day|all year)\b/gi, " "), t.slice(Math.max(0, m.index - 250), m.index + 250)) }; }
    return { why: "no dawn to dusk line" };
  }
  const w = cardWeek(p.h); if (!w) return { why: "no plain weekly hours on the card" };
  const want = cardSig(w), all = blocks(t), hit = all.filter(b => !b.clash && sig(b.week) === want); if (!hit.length) return { why: all.some(b => openOf(b.week).length >= 3) ? "hours on the page read differently" : "no weekly hours on the page" };
  const rivals = new Set(all.filter(b => openOf(b.week).length >= Math.min(3, Object.keys(w).length) && sig(b.week) !== want).map(b => sig(b.week)));
  let why = "";
  for (const b of hit) {
    const before = t.slice(Math.max(0, b.from - 90), b.from), wide = t.slice(Math.max(0, b.from - 320), b.from), odd = strange(before + " " + t.slice(b.from, b.to + 25), p.n + " " + hs);
    if (OLD(o.year).test(before + t.slice(b.from, b.to + 40))) { why = "an old year beside the hours"; continue; }
    if (odd) { why = `"${odd}" beside the hours`; continue; }
    if ((rivals.size || o.shared) && !named(p.n, wide)) { why = rivals.size ? "other hours on the same page" : "a page shared by several listings"; continue; }
    return { q: t.slice(b.from, b.to).trim(), whole: !exception(t.slice(Math.max(b.from, b.to - 20), b.to + 90), hs) && plainHours(p.hs, w, t.slice(Math.max(0, b.from - 200), b.to + 250)) };
  }
  return { why };
}
function sentence(t, a, b) { let s = a, e = b; while (s > 0 && a - s < 130 && !/[.!?|•] $/.test(t.slice(s - 2, s))) s--; while (s > 0 && s < a && /\S/.test(t[s - 1])) s++; while (e < t.length && e - b < 110 && !/[.!?|•]/.test(t[e - 1])) e++; while (e < t.length && e > b && /\S/.test(t[e])) e--; return t.slice(s, e).trim(); }

const FREE = /\b(?:(?:admission|entry|entrance) (?:to the \w+ )?is (?:always |completely )?free|free (?:general )?admission|no (?:admission|entrance|entry) (?:fee|charge)|free and open to (?:the public|all|everyone)|open to the public,? (?:and )?free of charge|there (?:is|are) no (?:fees?|charge|cost)s? (?:to (?:visit|enter|use))|free to the public|free (?:for|to) (?:all|everyone)|(?:admission|entry|entrance fee|cost|fees?) ?[:-] ?(?:free|none|no charge)|(?:trails?|parks?|preserves?|gallery|museum|grounds) (?:is|are) (?:always )?free|free of admission)\b/gi;
const GROUP = { adult: /\badults?\b|\bgeneral admission\b/, child: /\bchild(?:ren)?\b|\bkids?\b|\byouths?\b|\bjuniors?\b/, senior: /\bseniors?\b/, student: /\bstudents?\b/, family: /\bfamil(?:y|ies)\b|\bhousehold\b/, military: /\bmilitary\b|\bveterans?\b/, member: /\bmembers?\b/, car: /\bcar\b|\bvehicle\b/, resident: /\bresidents?\b/, person: /\bper person\b|\beach\b/ };
const groups = s => Object.keys(GROUP).filter(k => GROUP[k].test(s.toLowerCase()));
function price(p, text, o) {
  const t = flat(text), ct = flat(p.ct);
  if (/^free\.?$/i.test(ct)) {
    for (const m of t.matchAll(FREE)) { const c = t.slice(Math.max(0, m.index - 70), m.index + m[0].length + 60), after = t.slice(m.index + m[0].length, m.index + m[0].length + 45);
      if (/^\s*(for|with|to|on|when|if|during|day|days|night|under|passes|pass)\b/i.test(after) || /\$|member|museums? for all|ebt|librar|event|concert|program|class|ages|under|parking|donat|pass(es)?\b|first (sat|sun|fri|thu)|day\b/i.test(c)) continue;
      if (o.shared && !named(p.n, t.slice(Math.max(0, m.index - 300), m.index + 120))) continue; return { q: sentence(t, m.index, m.index + m[0].length), whole: true }; }
    return { why: "no line saying it is free" };
  }
  const am = [...ct.matchAll(/\$\s?((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d\d)?)/g)]; if (!am.length) return { why: "no price on the card to match" };
  const num = s => +s.replace(/,/g, ""), at = [...t.matchAll(/\$\s?((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d\d)?)/g)].map(m => ({ v: num(m[1]), i: m.index, e: m.index + m[0].length }));
  /* each amount needs the same amount on the page with the same kind of person or thing beside it */
  const parts = am.map((m, i) => { const a = i ? am[i - 1].index + am[i - 1][0].length : 0, b = am[i + 1] ? am[i + 1].index : ct.length, pre = ct.slice(a, m.index).split(/[;,.](?=\s)/).pop(), post = ct.slice(m.index + m[0].length, b).split(/[;,.](?=\s|$)/)[0]; return { v: num(m[1]), ctx: pre + " " + post }; });
  const near = (x, ctx) => { const i = at.indexOf(x), l = t.slice(Math.max(x.i - 60, i ? at[i - 1].e : 0), x.i), r = t.slice(x.e, Math.min(x.e + 45, at[i + 1] ? at[i + 1].i : t.length)), g = groups(ctx), both = l + " " + r;
    if (g.length) return g.every(k => GROUP[k].test(both.toLowerCase())); const k = words(ctx).filter(w => w.length > 3 && !/^(about|from|with|each|most|plus|free|price|cost|fees?|class|session|week|month|year)$/.test(w)); return k.length > 0 && k.some(w => words(both).includes(w)); };
  const opts = parts.map(x => at.filter(y => Math.abs(y.v - x.v) < .005 && near(y, x.ctx))); if (opts.some(l => !l.length)) return { why: "not every price is on the page beside its label" };
  let best = null; for (const s of opts[0]) { const pick = opts.map(l => l.reduce((a, b) => Math.abs(b.i - s.i) < Math.abs(a.i - s.i) ? b : a)), a = Math.min(...pick.map(x => x.i)), b = Math.max(...pick.map(x => x.e)); if (b - a <= 600 && (!best || b - a < best[1] - best[0])) best = [a, b]; }
  if (!best) return { why: "the prices are far apart on the page" };
  const a = Math.max(0, best[0] - 60), q = t.slice(t.indexOf(" ", a) + 1 || a, Math.min(t.length, best[1] + 45)).replace(/ \S*$/, "");
  if (OLD(o.year).test(q)) return { why: "an old year beside the prices" };
  if (o.shared && !named(p.n, t.slice(Math.max(0, a - 300), best[1] + 100))) return { why: "a page shared by several listings" };
  /* words on the card beyond the prices (free under 5, a season, a deposit) must stand near them too, or it is only partly backed */
  return { q, whole: covered(ct.replace(/\$\s?[\d,]+(?:\.\d+)?/g, " "), t.slice(Math.max(0, best[0] - 200), best[1] + 200)) };
}
/* lines that could overturn a fact without touching its sentence: a closing, a move, new hours */
const ALERT = /[^.!?|•]{0,90}\b(?:temporar\w+ clos\w+|clos\w+ (?:temporar\w+|permanently|for (?:the season|renovation\w*|construction|repairs?)|until further notice|indefinitely)|permanently closed|no longer (?:open|offer\w*|available)|(?:has|have|is|are|we're) mov(?:ed|ing) to|(?:new|updated|revised|changed?) (?:winter |summer |fall |spring |library )?(?:hours|prices|rates|admission)|price increase|out of business)\b[^.!?|•]{0,90}/gi;
const alerts = text => [...new Set([...flat(text).matchAll(ALERT)].map(m => m[0].trim()))].slice(0, 12);
const has = (text, q) => flat(text).toLowerCase().includes(flat(q).toLowerCase());
module.exports = { flat, days, range, blocks, cardWeek, sig, cardSig, plainHours, named, hours, price, alerts, has };
