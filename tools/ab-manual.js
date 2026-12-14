/* Build Alberta manual pin rows from OSM ids (Nominatim /lookup, 1 request per batch), append to research/pins/manual.json.
   Usage: node tools/ab-manual.js picks.json [--write]   picks: [{"i":index in research/ab-pins/targets.json,"id":"W123","what":"...","src":"..."}] */
"use strict";
const fs=require("fs"),https=require("https"),path=require("path");
const T=require("../research/ab-pins/targets.json"),P=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
const MAN=path.join(__dirname,"..","research","pins","manual.json");
const km=(a,b)=>{const d=Math.PI/180,x=(b[0]-a[0])*d,y=(b[1]-a[1])*d*Math.cos(a[0]*d);return Math.sqrt(x*x+y*y)*6371000};
function get(u){return new Promise((res,rej)=>{https.get(u,{headers:{"User-Agent":"freeafternoons-pin-lookup/1.0"}},r=>{let b="";r.on("data",d=>b+=d);r.on("end",()=>{try{res(JSON.parse(b))}catch(e){rej(e)}})}).on("error",rej)})}
(async()=>{const ids=[...new Set(P.map(p=>p.id))];const rows=[];const got={};
 for(let k=0;k<ids.length;k+=40){const r=await get("https://nominatim.openstreetmap.org/lookup?format=jsonv2&osm_ids="+ids.slice(k,k+40).join(","));for(const x of r)got[x.osm_type[0].toUpperCase()+x.osm_id]=x;await new Promise(r=>setTimeout(r,1100))}
 for(const p of P){const x=got[p.id];if(!x){console.log("NOT FOUND",p.id,T[p.i].n);continue}const t=T[p.i];const ll=[+(+x.lat).toFixed(5),+(+x.lon).toFixed(5)];
  console.log(t.n+" | "+t.ll.join(",")+" -> "+ll.join(",")+" ("+km(t.ll,ll).toFixed(0)+" m) | "+(x.category+"/"+x.type)+" \""+(x.name||"")+"\"");
  rows.push({site:"rd",n:t.n,ll,what:p.what,src:"OpenStreetMap "+({N:"node",W:"way",R:"relation"}[p.id[0]])+"/"+p.id.slice(1)+" ("+p.src+")",note:"looked up Dec 14 2026 (Nominatim /lookup)"})}
 if(process.argv.includes("--write")){let s=fs.readFileSync(MAN,"utf8").replace(/\s*\]\s*$/,"");const have=new Set(JSON.parse(fs.readFileSync(MAN,"utf8")).filter(r=>r.site==="rd").map(r=>r.n));
  for(const r of rows){if(have.has(r.n)){console.log("already manual:",r.n);continue}s+=",\n "+JSON.stringify(r)}
  fs.writeFileSync(MAN,s+"\n]\n");console.log("written")}})();
