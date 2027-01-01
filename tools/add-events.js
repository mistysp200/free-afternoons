/* Append events. Usage: node tools/add-events.js events.js places.js new.json [more.json ...]   (DRY=1 to preview)
   Checks each "at" against live place names, the repeat and date formats, and skips duplicates (same name, place and dates) and past-only dates. */
const fs=require('fs');const [F,PF,...J]=process.argv.slice(2);
const P=new Function(fs.readFileSync(PF,'utf8')+';return PLACES')().filter(p=>!p.same&&!p.gone);
const names=new Set(P.map(p=>p.n));
let src=fs.readFileSync(F,'utf8');const W={};new Function('window',src)(W);const key=e=>e.n+'|'+e.at+'|'+(e.r||(e.d||[]).join(','));const have=new Set(W.EVENTS.map(key));
const order=['n','at','r','d','s','e','ad','from','until','skip','m','ag','ct','hs','lt','reg','ed','web','src','checked'];
const fmt=o=>'{'+order.filter(k=>o[k]!==undefined&&o[k]!==''&&o[k]!==null&&!(Array.isArray(o[k])&&!o[k].length&&k!=='src')).map(k=>k+':'+JSON.stringify(o[k])).join(',')+'}';
const bad=[],add=[];
for(const f of J)for(const e of JSON.parse(fs.readFileSync(f,'utf8'))){
  const why=[];if(!names.has(e.at))why.push('unknown place '+e.at);
  if(!e.r&&!(e.d&&e.d.length))why.push('no dates');
  if(e.r&&!e.r.split(',').every(t=>/^(-?\d)?(Sun|Mon|Tue|Wed|Thu|Fri|Sat)$/.test(t.trim())))why.push('bad r '+e.r);
  if(e.d&&!e.d.every(d=>/^\d{4}-\d\d-\d\d$/.test(d)))why.push('bad d');
  for(const k of ['s','e'])if(e[k]&&!/^\d\d:\d\d$/.test(e[k]))why.push('bad '+k);
  if(e.m&&!/^(all|\d{1,2}-\d{1,2})$/.test(e.m))why.push('bad m');
  if(/!/.test(e.ed||''))why.push('exclamation');
  if(e.web)e.web=e.web.replace(/^https?:\/\//,'');
  if(e.d)e.d=e.d.filter(d=>d>=new Date().toLocaleDateString('en-CA')).sort();
  if(e.d&&!e.d.length)why.push('all dates past');
  if(have.has(key(e)))why.push('duplicate');
  if(why.length)bad.push(e.n+' @ '+e.at+': '+why.join('; '));else{add.push(fmt(e));have.add(key(e))}
}
if(process.env.DRY){console.log('would add',add.length);console.log(bad.join('\n'));process.exit(0)}
if(!add.length){console.log('added 0');if(bad.length)console.log('skipped:\n'+bad.join('\n'));process.exit(0)} /* nothing new: leave the file alone */
src=src.replace(/(\[)?\r?\n\];\s*$/,(m,open)=>(open?'[\n':',\n')+add.join(',\n')+'\n];\n');
if(!src.includes(add[0]||''))throw new Error('append failed');
fs.writeFileSync(F,src);console.log('added',add.length);if(bad.length)console.log('skipped:\n'+bad.join('\n'));
