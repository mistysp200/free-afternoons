/* Alberta pin lookups (Nominatim, 1 request/second). Reads research/ab-pins/targets.json, writes research/ab-pins/cands.json.
   For each place: a street address pulled from its parking text (if any) and its name + town. Candidates are for a person to judge. */
"use strict";
const fs=require("fs"),path=require("path"),https=require("https");
const DIR=path.join(__dirname,"..","research","ab-pins");
const T=JSON.parse(fs.readFileSync(path.join(DIR,"targets.json"),"utf8"));
const OUT=path.join(DIR,"cands.json");let done={};try{done=JSON.parse(fs.readFileSync(OUT,"utf8"))}catch(e){}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function get(u){return new Promise((res,rej)=>{https.get(u,{headers:{"User-Agent":"freeafternoons-pin-lookup/1.0"}},r=>{let b="";r.on("data",d=>b+=d);r.on("end",()=>{try{res(JSON.parse(b))}catch(e){rej(new Error("bad json "+r.statusCode))}})}).on("error",rej)})}
const km=(a,b)=>{const R=6371,d=Math.PI/180,x=(b[0]-a[0])*d,y=(b[1]-a[1])*d*Math.cos(a[0]*d);return Math.sqrt(x*x+y*y)*R};
const ADDR=/\b\d{1,6}[A-Za-z]?\s+(?:[A-Z0-9][\w.'-]*\s+){0,3}(?:St|Street|Ave|Avenue|Dr|Drive|Rd|Road|Blvd|Way|Trail|Cres|Crescent|Close|Lane)\b\.?(?:\s+(?:NW|NE|SW|SE|W|E|N|S)\b)?/;
(async()=>{
  const only=process.argv[2];
  for(const p of T){
    if(only&&!p.n.includes(only))continue; if(done[p.n]&&!only)continue;
    const qs=[];const m=ADDR.exec(p.pk);
    if(m)qs.push({k:"addr",q:m[0].replace(/\.$/,"")+", "+p.t+", Alberta"});
    qs.push({k:"name",q:p.n.replace(/\s*\([^)]*\)/g,"")+", "+p.t+", Alberta"});
    const c=[];
    for(const q of qs){
      try{const r=await get("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=4&countrycodes=ca&q="+encodeURIComponent(q.q));
        for(const x of r)c.push({how:q.k,q:q.q,osm:x.osm_type+"/"+x.osm_id,cls:x.category+"/"+x.type,name:x.name||"",disp:x.display_name.slice(0,90),ll:[+(+x.lat).toFixed(5),+(+x.lon).toFixed(5)],km:+km(p.ll,[+x.lat,+x.lon]).toFixed(2)});
      }catch(e){c.push({how:q.k,err:e.message})}
      await sleep(1100);
    }
    done[p.n]=c;fs.writeFileSync(OUT,JSON.stringify(done,null,1));
  }
  console.log("done",Object.keys(done).length);
})();
