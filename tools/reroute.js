/* Recompute drive times to one place after its pin (ll) moved. Usage: node tools/reroute.js . "Place name"   or   node tools/reroute.js reddeer "Place name"   (nnj for North Jersey, nh for New Hampshire) */
const fs=require('fs'),path=require('path');const [dir,name]=process.argv.slice(2);
const load=(f,n)=>new Function(fs.readFileSync(f,'utf8')+`;return ${n}`)();
const places=load(path.join(dir,'places.js'),'PLACES'),{list:towns,key}=require('./drive-starts.js')(dir,dir.includes('reddeer')?'AB_TOWNS':dir.includes('nnj')?'NJ_TOWNS':/(^|[\/])nh$/.test(dir)?'NH_TOWNS':/(^|[\/])vt$/.test(dir)?'VT_TOWNS':'ME_TOWNS');
const pi=places.findIndex(p=>p.n===name);if(pi<0)throw 'no place';const ll=places[pi].ll;
(async()=>{for(let t=0;t<towns.length;t+=40){const b=towns.slice(t,t+40);
 const pts=b.map(x=>x[3].toFixed(5)+','+x[2].toFixed(5)).concat([ll[1].toFixed(5)+','+ll[0].toFixed(5)]).join(';');
 const j=await (await fetch(`https://router.project-osrm.org/table/v1/driving/${pts}?sources=${b.map((_,i)=>i).join(';')}&destinations=${b.length}&annotations=duration,distance`,{headers:{'User-Agent':'free-afternoons-drive-table'}})).json();
 if(j.code!=='Ok')throw j.code;b.forEach((_,i)=>{const f=path.join(dir,'drive',key(t+i)+'.json'),r=JSON.parse(fs.readFileSync(f,'utf8'));const s=j.durations[i][0],m=j.distances[i][0];
 r.m[pi]=s==null?null:Math.max(1,Math.round(s/60));r.k[pi]=m==null?null:Math.round(m/1000);fs.writeFileSync(f,JSON.stringify(r))});await new Promise(r=>setTimeout(r,1100))}
 console.log('rerouted',name,'index',pi,'for',towns.length,'towns');
 /* and its minutes to and from its neighbors */
 const N=require('./build-near.js');await N.build(Object.values(N.DIRS).find(d=>path.resolve(d)===path.resolve(dir)))})();
