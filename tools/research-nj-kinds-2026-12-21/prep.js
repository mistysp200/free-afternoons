// Geocode addr of out/*-new.json (Nominatim, 1/s, cached), validate, write ready.json for tools/add-places.js
const fs=require('fs'),vm=require('vm');const O=__dirname+'/out/',C=__dirname+'/geo-cache.json';
const cache=fs.existsSync(C)?JSON.parse(fs.readFileSync(C)):{};
const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(__dirname+'/../../nnj/places.js','utf8')+';this.P=PLACES',c);
const towns=new Set(); try{const t=fs.readFileSync(__dirname+'/../../nnj/towns.js','utf8');for(const m of t.matchAll(/\["([^"]+)","[^"]*",[\d.-]+,[\d.-]+\]/g))towns.add(m[1])}catch(e){}
const recs=[];for(const f of fs.readdirSync(O).filter(f=>/-new\.json$/.test(f)))for(const e of JSON.parse(fs.readFileSync(O+f)))recs.push(e);
const V=ad=>{const v=[ad];const p=ad.split(',').map(s=>s.trim());const i=p.findIndex(s=>/^\d/.test(s));if(i>0)v.push(p.slice(i).join(', '));const n=ad.replace(/,\s*(Suite|Unit|Ste\.?|Bldg\.?)\s*[\w-]+/i,'');if(n!==ad)v.push(n);return [...new Set(v)]};
(async()=>{const out=[],notes=[];
 for(const e of recs){
  if(c.P.some(p=>p.n.toLowerCase()===e.n.toLowerCase())){notes.push('DUP name '+e.n);continue}
  const dom=(e.web||'').replace(/^www\./,'').split('/')[0];
  const dd=dom&&c.P.find(p=>(p.web||'').replace(/^www\./,'').split('/')[0]===dom&&dom.split('.').length>1&&p.t===e.t&&p.ty===e.ty);if(dd)notes.push('SAME-DOMAIN '+e.n+' ~ '+dd.n);
  if(!e.ll&&e.addr){const k=e.addr;if(cache[k]===undefined){let hit=null;for(const q of V(k)){const r=await (await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=us&q='+encodeURIComponent(q),{headers:{'User-Agent':'place-pin-check/1.0'}})).json();await new Promise(z=>setTimeout(z,1100));if(r[0]){hit={ll:[+(+r[0].lat).toFixed(5),+(+r[0].lon).toFixed(5)],type:r[0].addresstype||r[0].type,cls:r[0].class,name:r[0].display_name.slice(0,110),q};break}}cache[k]=hit;fs.writeFileSync(C,JSON.stringify(cache,null,1))}
   const h=cache[k];if(h){e.ll=h.ll;if(e._approx||!/^(house|building|amenity|leisure|tourism|shop|place|commercial|retail)$/.test(h.type)&&!/house|building|amenity|leisure|tourism|shop/.test(h.cls||h.type))e.pa=1;if(e._approx)e.pa=1;e._geo=h.type+' | '+h.name}else{notes.push('NO GEO '+e.n+' | '+e.addr);continue}}
  else if(e.ll){e.ll=e.ll.map(x=>+(+x).toFixed(5));if(e._approx)e.pa=1}
  if(!e.ll){notes.push('NO LL '+e.n);continue}
  if(!e.pk||!e.pk.trim())e.pk=(e.addr||'').replace(/,\s*(NJ|NY|PA)\b.*$/,'')+". We've checked but nowhere official lists this information.";
  if(!/^(all|\d{1,2}-\d{1,2})$/.test(e.m||'')){notes.push('BAD m '+e.n+' '+e.m)}
  if(/!/.test(JSON.stringify([e.ed,e.tip,e.ct,e.hs,e.pk])))notes.push('EXCL '+e.n);
  if(towns.size&&!towns.has(e.t))notes.push('TOWN? '+e.n+' '+e.t);
  out.push(e)}
 fs.writeFileSync(__dirname+'/ready.json',JSON.stringify(out.map(e=>{const x={...e};delete x.addr;for(const k of Object.keys(x))if(k[0]==='_')delete x[k];return x}),null,1));
 console.log('ready',out.length,'of',recs.length);console.log(notes.join('\n'));
 // pin review list
 console.log(out.map(e=>e.n+' | '+e.t+' | '+e.ll+' | pa='+(e.pa||0)+' | '+(e._geo||'')).join('\n'))})();
