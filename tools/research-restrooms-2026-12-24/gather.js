// Reads each listed place's own pages (through tools/read-page.js) and keeps only the sentences about
// restrooms, hours, price and parking. Usage: node gather.js batch.json out.txt
// batch.json: ["Place name", …] (Maine places.js)
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..", "..");
const { read } = require(path.join(ROOT, "tools/read-page.js"));
const P = new Function("window", fs.readFileSync(path.join(ROOT, "places.js"), "utf8") + ";return PLACES")({});
const [names, out] = [JSON.parse(fs.readFileSync(process.argv[2], "utf8")), process.argv[3]];
const REST = /rest ?rooms?\b|toilets?\b|bath ?rooms?\b|out-?houses?\b|privy|privies|porta[- ]?(potty|potties|john|let)|comfort station|bath ?house|wash ?rooms?\b|\[icon:/i;
const MORE = /\$ ?\d|admission|\bhours\b|open (daily|from|year|dawn|sunrise|may|june)|dawn|dusk|sunrise|sunset|parking|\bclosed\b/i;
const LINK = /facilit|amenit|visit|faq|plan|park|beach|rules|info|hours|direction|pool|trail|admission/i;
const bare = h => h.replace(/^www\./, "");
const lines = t => t.split(/\n|(?<=[.!?])\s+(?=[A-Z])/).map(s => s.trim()).filter(Boolean);
const clip = (s, re) => { if (s.length <= 220) return s; const i = Math.max(0, s.search(re) - 90); return s.slice(i, i + 220); };
async function one(name) {
  const p = P.find(x => x.n === name && !x.same && !x.gone); if (!p) return `## ${name}\n  NOT IN LIST`;
  const urls = [...new Set([p.web && "https://" + p.web.split(" ")[0], ...(p.src || [])].filter(Boolean).map(u => u.replace(/\/$/, "")))].slice(0, 4);
  const rest = [], more = [], seen = new Set(), fail = []; let read_ = 0, links = [];
  async function page(u) {
    const r = await read(u);
    if (r.skipped || r.status >= 400) { fail.push(`${u} → ${r.skipped ? r.skipped + " " + r.why : r.status}`); return; }
    read_++;
    for (const l of lines(r.text)) {
      const k = l.slice(0, 160); if (seen.has(k)) continue;
      if (REST.test(l)) { seen.add(k); if (rest.length < 6) rest.push(`  R ${clip(l, REST)}  <${u}>`); }
      else if (MORE.test(l) && more.length < 5 && l.length > 8) { seen.add(k); more.push(`  · ${clip(l, MORE)}`); }
    }
    links = links.concat(r.links);
  }
  for (const u of urls) await page(u);
  if (!rest.length && urls.length) {
    const host = bare(new URL(urls[0]).hostname), words = name.toLowerCase().split(/\W+/).filter(w => w.length > 3);
    const cand = [...new Map(links.map(([t, u]) => [u.replace(/\/$/, ""), t]))].filter(([u, t]) => { try { return bare(new URL(u).hostname) === host && !urls.includes(u) && (LINK.test(t + " " + new URL(u).pathname) || words.some(w => t.toLowerCase().includes(w))); } catch (e) { return false; } })
      .map(([u, t]) => [u, words.filter(w => (t + u).toLowerCase().includes(w)).length * 3 + (/facilit|amenit|faq|visit/i.test(t + u) ? 2 : 0)]).sort((a, b) => b[1] - a[1]).slice(0, 3);
    for (const [u] of cand) { await page(u); if (rest.length) break; }
  }
  return `## ${p.n} (${p.t}; ${p.ty}) pages:${read_}\n  CARD hs: ${p.hs || ""}\n  CARD ct: ${p.ct || ""} | pk: ${p.pk || ""}${p.hu ? " | hu: " + p.hu.join(" / ") : ""}\n` +
    (rest.join("\n") || "  R none") + (more.length ? "\n" + more.join("\n") : "") + (fail.length ? "\n  FAIL " + fail.join(" ; ") : "");
}
(async () => {
  const res = Array(names.length); let i = 0;
  await Promise.all(Array.from({ length: 14 }, async () => { while (i < names.length) { const k = i++; try { res[k] = await one(names[k]); } catch (e) { res[k] = `## ${names[k]}\n  ERROR ${e.message}`; } } }));
  fs.writeFileSync(out, res.join("\n") + "\n");
  console.log("places " + names.length + ", with restroom words " + res.filter(r => /\n  R (?!none)/.test(r)).length);
})();
