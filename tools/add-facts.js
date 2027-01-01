/* Add "Did you know?" facts to existing places. Usage: node tools/add-facts.js <dir> facts.json [--dry]
   <dir> is . (Maine), nnj, reddeer, nh or vt. facts.json is a list of
     {"n":"Place name","t":"Town","facts":[["One fact, in our own words.","https://source"],…],"mode":"add"}
   mode "add" (default) appends to the place's dy; "replace" swaps out the current dy (for generic facts a harvest replaces).
   Harvest files (tools/research-facts-harvest-DATE/xx-facts.json) work as they are: action add/replace is the mode, keep is skipped,
   and an entry whose `current` no longer matches the live dy is skipped and listed for a hand merge (someone changed it since).
   Repeats are refused: a fact whose wording matches or closely echoes one already on any listing (all four sites) or earlier
   in the file is dropped and reported. Each fact needs an https source. Merged and closed slots (same/gone) are skipped.
   Writes through set-field.js, so nothing else on a line can change. Then run node tools/check.js. Voice: tools/did-you-know.md. */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const args=process.argv.slice(2),dry=args.includes('--dry'),[dir,file]=args.filter(a=>!a.startsWith('--'));
if(!dir||!file){console.error('usage: node tools/add-facts.js <dir> facts.json [--dry]');process.exit(1)}
const root=path.join(__dirname,'..'),load=d=>new Function(fs.readFileSync(path.join(root,d,'places.js'),'utf8')+';return PLACES')();
const P=load(dir),J=x=>JSON.stringify(x||[]);
/* Near-repeat test: content words (4+ letters, crude plural fold); a match is the same words or most of the shorter fact's words. */
const words=s=>new Set(s.toLowerCase().replace(/[’']/g,'').match(/[a-z0-9]+/g).filter(w=>w.length>3||/\d/.test(w)).map(w=>w.replace(/(ies|es|s)$/,'')));
const close=(a,b)=>{let n=0;for(const w of a)if(b.has(w))n++;const small=Math.min(a.size,b.size);return small>=4&&(n/small>=0.8||n/(a.size+b.size-n)>=0.6)};
/* facts taken off because they didn't connect to their place (Dec 19): never add them again */
const BANNED=new Set((JSON.parse(fs.readFileSync(path.join(__dirname,'dy-dropped.json'),'utf8')).facts||[]).map(f=>f.t));
const seen=[];/* [words, text, where] for every fact live on any of the four sites */
for(const d of['.','nnj','reddeer','nh','vt'])load(d).forEach(p=>{if(p.same||p.gone)return;(p.dy||[]).forEach(f=>seen.push([words(f[0]),f[0],d+': '+p.n]))});
const rows=JSON.parse(fs.readFileSync(file,'utf8')),out=[],rep={places:0,facts:0,dropped:[],handMerge:[],skipped:[],missing:[]};
for(const e of rows){const mode=e.mode||(e.action==='replace'?'replace':e.action==='add'?'add':e.action?null:'add');
  if(!mode||!e.facts||!e.facts.length)continue;
  let i=Number.isInteger(e.i)&&P[e.i]&&P[e.i].n===e.n&&P[e.i].t===e.t?e.i:P.findIndex(p=>p.n===e.n&&p.t===e.t);
  if(i<0){rep.missing.push(e.n+' ('+e.t+')');continue}
  const p=P[i];if(p.same||p.gone){rep.skipped.push(e.n+' (merged or closed slot)');continue}
  const live=p.dy||[],liveT=new Set(live.map(f=>f[0]));
  if(e.facts.every(f=>liveT.has(f[0])))continue;/* already applied */
  if('current' in e&&J(live)!==J(e.current)){rep.handMerge.push(e.n+' ('+e.t+')');continue}
  const keep=mode==='replace'?[]:live.slice(),gone=new Set(mode==='replace'?live.map(f=>f[0]):[]),add=[];
  for(const f of e.facts){
    if(!Array.isArray(f)||typeof f[0]!=='string'||!/^https:\/\/\S+$/.test(f[1]||'')){rep.dropped.push(e.n+': no https source: '+String(f[0]).slice(0,60));continue}
    if(BANNED.has(f[0])){rep.dropped.push(e.n+': "'+f[0].slice(0,70)+'…" was taken off on purpose (tools/dy-dropped.json)');continue}
    const w=words(f[0]),hit=seen.find(s=>!gone.has(s[1])&&(s[1]===f[0]||close(w,s[0])));
    if(hit){rep.dropped.push(e.n+': "'+f[0].slice(0,70)+'…" repeats '+hit[2]+': "'+hit[1].slice(0,70)+'…"');continue}
    add.push(f);seen.push([w,f[0],dir+': '+p.n])}
  if(!add.length)continue;
  out.push({n:p.n,t:p.t,v:keep.concat(add)});rep.places++;rep.facts+=add.length}
console.log(`${dir}: ${rep.places} places, ${rep.facts} facts${dry?' (dry run, nothing written)':''}`);
for(const k of['dropped','handMerge','skipped','missing'])if(rep[k].length)console.log(`\n${k} (${rep[k].length}):\n  `+rep[k].join('\n  '));
if(!dry&&out.length){const tmp=path.join(require('os').tmpdir(),'add-facts-'+process.pid+'.json');fs.writeFileSync(tmp,JSON.stringify(out));
  try{execFileSync(process.execPath,[path.join(__dirname,'set-field.js'),dir,'dy',tmp],{stdio:'inherit'})}finally{fs.unlinkSync(tmp)}}
