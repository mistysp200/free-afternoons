// node tools/food-pick.js <regionDir> <osm.json> [K] [extraEats.json]  -> greedy cover using real OSM candidates
const fs=require("fs"),path=require("path");const [dir,osmf,K0,extra]=process.argv.slice(2);const K=+K0||60;
const mi=(a,b)=>{const r=Math.PI/180,dl=(b[0]-a[0])*r,dg=(b[1]-a[1])*r,x=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dg/2)**2;return 7917.6*Math.asin(Math.sqrt(x))};
const P=new Function(fs.readFileSync(path.join(dir,"places.js"),"utf8")+";return PLACES")().filter(p=>!p.same&&!p.gone&&Array.isArray(p.ll));
const F={};new Function("window",fs.readFileSync(path.join(dir,"eats.js"),"utf8"))(F);let E=F.EATS.slice();
if(extra&&fs.existsSync(extra))E=E.concat(JSON.parse(fs.readFileSync(extra,"utf8")));
const skipFile=path.join(path.dirname(osmf),"skip.txt");const SKIP=fs.existsSync(skipFile)?fs.readFileSync(skipFile,"utf8").split(/\r?\n/).filter(Boolean):[];
const BAD=/\b(bar|pub|tavern|lounge|saloon|brew|brewing|taproom|tap room|wine|cocktail|steakhouse|sushi|izakaya|bistro|grill & bar|nightclub|casino|hooters|bottle|liquor|cannabis|hookah|shisha)\b/i;
const GOODC=/diner|pizza|ice_cream|bakery|breakfast|pancake|burger|american|family|sandwich|deli|bagel|coffee|cafe|donut|doughnut|chicken|fish_and_chips|seafood|frozen_yogurt|regional|canadian|italian|hot_dog|dessert|ukrainian|crepe|waffle/i;
const C=JSON.parse(fs.readFileSync(osmf,"utf8")).elements.map(e=>{const t=e.tags||{};const ll=e.lat!=null?[e.lat,e.lon]:e.center?[e.center.lat,e.center.lon]:null;return{n:t.name,ll,t,id:e.type[0]+e.id}})
 .filter(c=>c.n&&c.ll&&!c.t.brand&&!c.t["brand:wikidata"]&&!BAD.test(c.n)&&!/bar|pub/.test(c.t.amenity)&&!SKIP.some(s=>c.n.toLowerCase().includes(s.toLowerCase())));
const kindScore=c=>{const s=(c.t.cuisine||"")+" "+c.t.amenity+" "+(c.t.shop||"")+" "+c.n;return GOODC.test(s)?2:c.t.amenity==="restaurant"&&!c.t.cuisine?1:0.5};
let U=P.filter(p=>!E.some(e=>mi(p.ll,e.ll)<=6));const tot=U.length;
for(let i=1;i<=K&&U.length;i++){
  let rows=C.map(c=>({c,cov:U.filter(q=>mi(c.ll,q.ll)<=6)})).filter(r=>r.cov.length).map(r=>({...r,sc:r.cov.length+kindScore(r.c)*0.3}));
  if(!rows.length)break;rows.sort((a,b)=>b.sc-a.sc);const top=rows[0].cov.length;
  const alts=rows.filter(r=>r.cov.length>=top).sort((a,b)=>kindScore(b.c)-kindScore(a.c)).slice(0,6);
  console.log(`\n#${i} covers ${top}: ${rows[0].cov.map(q=>q.n).slice(0,5).join("; ")}`);
  for(const r of alts){const t=r.c.t;console.log(`   - ${r.c.n} | ${t.cuisine||t.amenity}${t.shop?"/"+t.shop:""} | ${t.website} | ${[t["addr:housenumber"],t["addr:street"],t["addr:city"]].filter(Boolean).join(" ")} | ${r.c.ll.map(v=>v.toFixed(4))}`)}
  U=U.filter(q=>!rows[0].cov.includes(q));
}
console.log("\nuncoverable/left:",U.length,"of",tot,U.map(q=>q.n).join("; "));
