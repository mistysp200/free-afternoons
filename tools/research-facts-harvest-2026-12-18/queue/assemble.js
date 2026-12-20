const fs=require('fs');const R='/home/claude/free-afternoons/tools/research-facts-harvest-2026-12-18';fs.mkdirSync(R,{recursive:true});
const files={me:'places.js',nj:'nnj/places.js',ab:'reddeer/places.js'};const sum={};
for(const reg of ['me','nj','ab']){const all=JSON.parse(fs.readFileSync(reg+'.json'));const out=[];
 const bf=fs.readdirSync('batches').filter(f=>f.startsWith(reg+'-')&&!/-[rq]/.test(f)).length;let done=0;
 const M=new Map();for(const f of fs.readdirSync('out').filter(f=>f.startsWith(reg+'-')).sort((a,b)=>(/-[rq]/.test(a)-/-[rq]/.test(b))||a.localeCompare(b))){let d;try{d=JSON.parse(fs.readFileSync('out/'+f))}catch(e){console.log('BAD',f);continue}done++;
  for(const e of d){const p=all[e.i];if(!p||p.n!==e.n){console.log('MISMATCH',reg,e.i,e.n);continue}
   const nr=x=>x.action=='keep'&&/not research|limit|budget|not reached|ran out|rerun/i.test(x.note||'');if(M.has(e.i)&&nr(e)&&!nr(M.get(e.i)))continue;M.set(e.i,{i:e.i,n:e.n,t:e.t,verdict:e.verdict,action:e.action,current:p.dy,facts:e.facts,note:e.note||'',batch:f.replace('.json','')});}}out.push(...M.values());out.forEach(e=>{if(reg==='me'&&e.n==="Children's Museum of Aroostook County"&&e.action!=='keep'){e.held_action=e.action;e.action='hold';e.note+=' | HELD: town unconfirmed (Caribou vs Presque Isle); add-facts skips action hold'}});
 out.sort((a,b)=>a.i-b.i);fs.writeFileSync(`${R}/${reg}-facts.json`,JSON.stringify(out,null,1));
 const c={batches_done:done,batches_total:bf,places:out.length,replace:0,add:0,keep:0,hold:0,clear:0,new_facts:0};out.forEach(e=>{c[e.action]++;c.new_facts+=e.facts.length});sum[reg]=c;}
fs.writeFileSync(`${R}/summary.json`,JSON.stringify(sum,null,1));console.log(sum);
