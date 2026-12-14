// node tools/food-geo.js in.json out.json : geocode addr with Nominatim (1 req/s), 5 decimals. If the address only reaches a street,
// try "name, town" and take it when within 0.5 km of the street hit. Marks e.prec = "street" when only the street was found.
const fs=require("fs");const [inf,outf]=process.argv.slice(2);const L=JSON.parse(fs.readFileSync(inf,"utf8"));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const mi=(a,b)=>{const r=Math.PI/180,dl=(b[0]-a[0])*r,dg=(b[1]-a[1])*r,x=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dg/2)**2;return 7917.6*Math.asin(Math.sqrt(x))};
const STREET=/^(road|residential|street|highway|primary|secondary|tertiary|unclassified|suburb|neighbourhood|quarter|city|town|village|hamlet|postcode|county|municipality)$/;
async function q(s){await sleep(1100);const r=await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=3&q="+encodeURIComponent(s),{headers:{"user-agent":"free-afternoons-food-geocode/1.0"}});return r.json()}
(async()=>{for(const e of L){if(e.ll||!e.addr)continue;
 let hit=null;for(const s of [e.addr,e.addr.replace(/^#?[\w-]+\s*[-–]\s*(?=\d)/,""),e.addr.replace(/\b(SE|SW|NE|NW)\b/,"").replace(/\s+,/,",")]){const j=await q(s);if(j[0]){hit=j[0];break}}
 if(!hit||STREET.test(hit.addresstype)){const j=await q(e.n.replace(/\s*\(.*\)/,"")+", "+(e.city||e.t));
   const good=j.find(r=>!STREET.test(r.addresstype)&&(!hit||mi([+hit.lat,+hit.lon],[+r.lat,+r.lon])<0.31));if(good)hit=good;}
 if(hit){e.ll=[+(+hit.lat).toFixed(5),+(+hit.lon).toFixed(5)];e.geo=hit.display_name.slice(0,90)+" ["+hit.addresstype+"]";if(STREET.test(hit.addresstype))e.prec="street";}
 console.log(e.n,"|",e.t,"|",e.ll||"NOT FOUND","|",e.geo||"")}
 fs.writeFileSync(outf,JSON.stringify(L,null,1));})();
