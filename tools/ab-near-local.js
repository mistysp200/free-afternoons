/* Named features and car parks near a point, from the cached OSM tiles (research/pins/tiles). Usage: node tools/ab-near-local.js lat lon [radius_m] [keyword] ... (repeat groups with --) */
"use strict";
const fs=require("fs"),path=require("path");
const dir=path.join(__dirname,"..","research","pins","tiles");const seen=new Map();
for(const f of fs.readdirSync(dir).filter(f=>f.startsWith("rd_")))for(const e of JSON.parse(fs.readFileSync(path.join(dir,f),"utf8")))seen.set(e.type+e.id,e);
const at=e=>e.center?[e.center.lat,e.center.lon]:e.lat!=null?[e.lat,e.lon]:null;
const m=(a,b)=>{const d=Math.PI/180,x=(b[0]-a[0])*d,y=(b[1]-a[1])*d*Math.cos(a[0]*d);return Math.sqrt(x*x+y*y)*6371000};
const [lat,lon,rad,kw]=[+process.argv[2],+process.argv[3],+(process.argv[4]||600),process.argv[5]];
const out=[];for(const e of seen.values()){const p=at(e);if(!p)continue;const d=m([lat,lon],p);if(d>rad)continue;const t=e.tags||{};
 const kind=t.leisure||t.amenity||t.tourism||t.highway||t.building||t.natural||t.landuse||"";
 if(!t.name&&t.amenity!=="parking"&&!t.entrance)continue;
 if(kw&&!(new RegExp(kw,"i").test(JSON.stringify(t))))continue;
 out.push([d,e.type[0]+"/"+e.id+" "+kind+" \""+(t.name||"")+"\" "+p[0].toFixed(5)+","+p[1].toFixed(5)+" "+d.toFixed(0)+"m"+(t["addr:housenumber"]?" #"+t["addr:housenumber"]+" "+(t["addr:street"]||""):"")])}
out.sort((a,b)=>a[0]-b[0]);console.log(out.length+" features");out.slice(0,40).forEach(x=>console.log("  "+x[1]));
