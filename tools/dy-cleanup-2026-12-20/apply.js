/* Applies decisions.json to all three places.js files (through set-field.js) and logs the dropped facts in tools/dy-dropped.json.
   node tools/dy-cleanup-2026-12-20/apply.js [--dry]
   - a general fact not marked keep is removed (logged);
   - a kept general fact gets a third element "g" (dykPick shows a place's own facts first, general ones after);
   - own facts keep their order and come first; a place left with no facts loses its dy (the panel hides);
   - Brunswick Rec Center & MARC leads with its own fact about the new basketball courts. */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..','..'),dry=process.argv.includes('--dry');
const D=JSON.parse(fs.readFileSync(path.join(__dirname,'decisions.json'),'utf8')).general;
const load=d=>new Function(fs.readFileSync(path.join(root,d,'places.js'),'utf8')+';return PLACES')();
const DIRS={me:'.',nj:'nnj',ab:'reddeer'};
const byText=new Map(D.map(x=>[x.rg+'|'+x.t,x]));
const MARC=['The two lit basketball courts are the MARC\'s newest stage. The pickleball courts and skatepark opened first, in June 2024, then the playground for ages 0–5 in June 2025.','https://www.brunswickme.gov/AgendaCenter/ViewFile/Item/4455?fileID=37489'];
const stat={};const dropped=[];
for(const rg of Object.keys(DIRS)){
  const P=load(DIRS[rg]),s=stat[rg]={before:0,after:0,placesBefore:0,placesAfter:0,hidden:0,general:0,keptGeneral:0,droppedFacts:0,ownLead:0};
  const sets=[];
  P.forEach(p=>{if(p.same||p.gone)return;const dy=p.dy||[];if(!dy.length)return;
    s.before+=dy.length;s.placesBefore++;
    const own=[],gen=[];
    for(const f of dy){const d=byText.get(rg+'|'+f[0]);
      if(!d){own.push(f);continue}
      s.general++;
      if(d.keep){gen.push([f[0],f[1],'g']);s.keptGeneral++}else{dropped.push({rg,n:p.n,k:d.k,t:f[0],why:'Dec 20 cleanup: not on-topic for this kind of place, or short of the bar'});s.droppedFacts++}}
    let nv=own.concat(gen);
    if(rg==='me'&&p.n==='Brunswick Rec Center & MARC')nv=[MARC];
    if(own.length&&gen.length)s.ownLead++;
    if(JSON.stringify(nv)===JSON.stringify(dy))return;
    s.after+=0;sets.push({n:p.n,t:p.t,v:nv.length?nv:null})});
  P.forEach(p=>{if(p.same||p.gone)return;});
  /* after counts, worked out from the planned values */
  const planned=new Map(sets.map(x=>[x.n+'|'+x.t,x.v]));
  P.forEach(p=>{if(p.same||p.gone)return;const k=p.n+'|'+p.t;const v=planned.has(k)?planned.get(k):(p.dy||[]);const n=(v||[]).length;s.after+=n;if(n)s.placesAfter++;else if((p.dy||[]).length)s.hidden++});
  console.log(rg,JSON.stringify(s));
  if(!dry&&sets.length){const tmp=path.join(require('os').tmpdir(),'dy-clean-'+rg+'.json');fs.writeFileSync(tmp,JSON.stringify(sets));
    execFileSync(process.execPath,[path.join(root,'tools','set-field.js'),DIRS[rg],'dy',tmp],{stdio:'inherit',cwd:root});fs.unlinkSync(tmp)}}
if(!dry){const f=path.join(root,'tools','dy-dropped.json'),j=JSON.parse(fs.readFileSync(f,'utf8'));const have=new Set(j.facts.map(x=>x.t));
  j.facts.push(...dropped.filter(x=>!have.has(x.t)));j.note=(j.note||'')+' Dec 20, 2026: the rest of the subject-bank facts (about 700) that were not on-topic for their kind of place or short of the bar were taken off too.';
  fs.writeFileSync(f,JSON.stringify(j,null,1));console.log('dropped log now',j.facts.length)}
