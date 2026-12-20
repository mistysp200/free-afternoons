const fs=require('fs'),path=require('path');
const root='C:/Users/ryank/OneDrive/Desktop/Project Free Afternoons';
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const load=d=>new Function(fs.readFileSync(path.join(root,d,'places.js'),'utf8')+';return PLACES')();
const R={me:load('.'),nj:load('nnj'),ab:load('reddeer')};
const D=path.join(root,'tools/research-did-you-know-2026-12-17');
// general-subject files: records with s (subject) where s is not a place name
const GEN=new Map(),OWN=new Set();
const GFILES=/^(bank|hooks|activities2?|anything|sideways|nature|play|water|woods|gaps-indoor|gaps-outdoors|review-|wave[2-5]-|bank-wave)/;
for(const f of fs.readdirSync(D)){if(!/\.json$/.test(f))continue;let j;try{j=JSON.parse(fs.readFileSync(path.join(D,f),'utf8'))}catch(e){continue}
  const gen=GFILES.test(f);
  const visit=o=>{if(Array.isArray(o)){o.forEach(visit);return}if(!o||typeof o!=='object')return;
    const s=o.s,isSubj=typeof s==='string'&&s&&s!==o.n&&!/^\w.* .*$/.test(s)||(typeof s==='string'&&/^hook:|^[a-z-]+$/.test(s));
    const txts=[];for(const k of['f','f_ab'])if(typeof o[k]==='string')txts.push(o[k]);if(Array.isArray(o.v))o.v.forEach(x=>Array.isArray(x)&&typeof x[0]==='string'&&txts.push(x[0]));
    for(const t of txts){const k=norm(t);if(gen&&isSubj&&/^[a-z0-9:-]+$/.test(s))GEN.set(k,s);else if(!gen||!isSubj)OWN.add(k)}
    for(const k in o)if(o[k]&&typeof o[k]==='object')visit(o[k])};visit(j)}
const out={};let rows=[];
for(const rg in R)R[rg].forEach((p,i)=>{if(p.same||p.gone)return;(p.dy||[]).forEach((f,j)=>{const k=norm(f[0]);const g=GEN.get(k);rows.push({rg,i,j,n:p.n,ty:p.ty,s:g||null,own:!g&&OWN.has(k),t:f[0]})})});
const tot={};rows.forEach(r=>{const c=r.s?'general':r.own?'own-researched':'other';tot[r.rg+' '+c]=(tot[r.rg+' '+c]||0)+1});console.log(tot);
const bySubj={};rows.filter(r=>r.s).forEach(r=>bySubj[r.s]=(bySubj[r.s]||0)+1);console.log(Object.entries(bySubj).sort((a,b)=>b[1]-a[1]).slice(0,60).map(x=>x.join(':')).join(' '));
fs.writeFileSync(process.env.TEMP+'/hs/rows.json',JSON.stringify(rows));
