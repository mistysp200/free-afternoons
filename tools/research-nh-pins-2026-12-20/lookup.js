/* Candidate OSM pins for NH places that still carry pa:1. Output: out.json (review before applying). */
const fs=require("fs");
const PL=new Function(fs.readFileSync("nh/places.js","utf8")+";return PLACES")();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const km=(a,b)=>{const R=Math.PI/180,x=Math.sin((b[0]-a[0])*R/2)**2+Math.cos(a[0]*R)*Math.cos(b[0]*R)*Math.sin((b[1]-a[1])*R/2)**2;return 12742*Math.asin(Math.sqrt(x));};
(async()=>{const out=[];
for(let i=0;i<PL.length;i++){const p=PL[i];if(!p.pa)continue;
 const names=[p.n.replace(/\s*\(.*?\)/,""),p.n.replace(/\s*\(.*?\)/,"").replace(/^The /,"")];
 let res=[];
 for(const q of [...new Set(names)]){await sleep(1100);
  try{res=await (await fetch("https://nominatim.openstreetmap.org/search?"+new URLSearchParams({format:"jsonv2",limit:"5",q:q+", "+p.t+", New Hampshire",countrycodes:"us"}),{headers:{"User-Agent":"free-afternoons-pin-check/1.0"}})).json();}catch(e){res=[];}
  if(res.length)break;}
 const c=res.map(r=>({cls:r.category+"/"+r.type,name:r.name,ll:[+(+r.lat).toFixed(5),+(+r.lon).toFixed(5)],d:+km(p.ll,[+r.lat,+r.lon]).toFixed(2),osm:r.osm_type+r.osm_id,disp:r.display_name.slice(0,90)}));
 out.push({i,n:p.n,t:p.t,ty:p.ty,ll:p.ll,c});console.log(i,p.n,"=>",c.map(x=>x.cls+" "+x.d+"km").join("; "));}
fs.writeFileSync("tools/research-nh-pins-2026-12-20/out.json",JSON.stringify(out,null,1));})();
