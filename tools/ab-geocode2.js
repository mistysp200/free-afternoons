/* Second pass: explicit queries per place index (see research/ab-pins/targets.json). Usage: node tools/ab-geocode2.js queries.json > out.txt */
"use strict";
const fs=require("fs"),https=require("https");
const Q=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));const T=require("../research/ab-pins/targets.json");
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function get(u){return new Promise((res,rej)=>{https.get(u,{headers:{"User-Agent":"freeafternoons-pin-lookup/1.0"}},r=>{let b="";r.on("data",d=>b+=d);r.on("end",()=>{try{res(JSON.parse(b))}catch(e){rej(new Error("bad json"))}})}).on("error",rej)})}
const km=(a,b)=>{const R=6371,d=Math.PI/180,x=(b[0]-a[0])*d,y=(b[1]-a[1])*d*Math.cos(a[0]*d);return Math.sqrt(x*x+y*y)*R};
(async()=>{for(const [i,qs] of Object.entries(Q)){const p=T[i];console.log(i+" "+p.n+" ["+p.t+"] old "+p.ll.join(","));
 for(const q of qs){try{const r=await get("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=3&countrycodes=ca&viewbox="+(p.ll[1]-0.6)+","+(p.ll[0]+0.4)+","+(p.ll[1]+0.6)+","+(p.ll[0]-0.4)+"&q="+encodeURIComponent(q));
  for(const x of r)console.log("   ["+q+"] "+x.osm_type[0]+"/"+x.osm_id+" "+x.category+"/"+x.type+" \""+(x.name||"").slice(0,40)+"\" "+(+x.lat).toFixed(5)+","+(+x.lon).toFixed(5)+" "+km(p.ll,[+x.lat,+x.lon]).toFixed(2)+"km | "+x.display_name.slice(0,70));
  if(!r.length)console.log("   ["+q+"] -")}catch(e){console.log("   ERR "+e.message)}await sleep(1100)}}})();
