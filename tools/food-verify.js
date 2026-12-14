// node tools/food-verify.js url [url...] : prints title, description, address/hours/family snippets from each site's own pages
const urls=process.argv.slice(2);
const strip=h=>h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi," ").replace(/<br\s*\/?>|<\/(p|div|li|h\d|tr|td|span)>/gi,"\n").replace(/<[^>]+>/g," ").replace(/&nbsp;|&#160;/g," ").replace(/&amp;/g,"&").replace(/&#8217;|&rsquo;/g,"'").replace(/&#\d+;/g," ").replace(/[ \t]+/g," ");
const RX=/(\b\d{2,6}\s+[\w .'-]{2,40}\b(street|st\b|avenue|ave\b|road|rd\b|drive|dr\b|trail|way|highway|hwy|route|rte|blvd|boulevard|lane|ln\b|crescent|plaza|place|main))|hours|open\b|closed|mon(day)?\b|tue|wed|thu|fri|sat|sun(day)?\b|a\.?m\.?\b|p\.?m\.?\b|family|kids|children|since|season|summer|winter|permanently|alberta|\bAB\b|T\d[A-Z]\s?\d[A-Z]\d|\bNJ\b|\bNY\b|\bPA\b|maine|\bME\b/i;
(async()=>{for(const u0 of urls){const u=/^https?:/.test(u0)?u0:"https://"+u0;
 try{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),20000);
  const r=await fetch(u,{signal:ac.signal,redirect:"follow",headers:{"user-agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36","accept-language":"en"}});clearTimeout(tm);
  const h=await r.text();const title=(h.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]||"";const desc=(h.match(/name=["']description["'][^>]*content=["']([^"']*)/i)||h.match(/property=["']og:description["'][^>]*content=["']([^"']*)/i)||[])[1]||"";
  const ld=[...h.matchAll(/"(streetAddress|addressLocality|openingHours|telephone)"\s*:\s*("[^"]*"|\[[^\]]*\])/g)].map(m=>m[1]+"="+m[2]).slice(0,8).join(" ");
  const lines=[...new Set(strip(h).split(/\n/).map(s=>s.trim()).filter(s=>s.length>3&&s.length<160&&RX.test(s)))].slice(0,22);
  console.log(`\n=== ${u0} -> ${r.status} ${r.url}\nT: ${title.trim().slice(0,120)}\nD: ${desc.slice(0,220)}${ld?"\nLD: "+ld:""}\n  `+lines.join("\n  ").slice(0,1500));
 }catch(e){console.log(`\n=== ${u0} -> ERROR ${e.name} ${e.message}`)}}})();
