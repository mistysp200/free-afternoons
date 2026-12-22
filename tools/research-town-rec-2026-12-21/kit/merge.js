const fs=require('fs');const {load}=require('./load.js');const rd=f=>{try{return JSON.parse(fs.readFileSync(f))}catch(e){if(fs.existsSync(f)){console.log('BAD',f,e.message);process.exit(3)}return[]}};
const O='/home/claude/free-afternoons/tools/research-town-rec-2026-12-21/';fs.mkdirSync(O,{recursive:true});
const plan={me:{batch:[1,2,3,4,5,6].map(i=>`me-${i}`),res:[1,2,3,4,5,6].map(i=>`me-${i}`).concat('me-g1','me-g2','x-gaps-me')},
 nh:{batch:[1,2,3,4].map(i=>`nh-${i}`),res:['nh-1','nh-2','nh-3','nh-4','nh-r1','nh-r2','nh-r3','nh-r4','x-nh-1','x-nh-2','x-nh-3','x-nh-4','x-gaps-nh']},
 nnj:{batch:['nj-morris-1','nj-passaic-sussex-1','nj-bergen-1','nj-bergen-2','nj-essex-hudson-1','nj-union-west-1','nj-south-1'],res:['nj-morris-1','nj-passaic-sussex-1','x-morris-1','x-morris-2','x-bergen-1','x-bergen-2','x-bergen-3','x-esshud-1','x-esshud-2','x-uwh-1','x-uwh-2','x-south-1','x-south-2','x-gaps-nnj']},
 reddeer:{batch:['ab-1','ab-2'],res:['ab-1','ab-2','x-ab-1','x-gaps-reddeer']}};
const S={};
for(const s in plan){const all=plan[s].batch.flatMap(b=>rd(`in/${b}.json`));const cty=x=>s==='nnj'?(x.county||'').replace(/ County$/,''):'';const key=x=>x.town+'|'+cty(x);
 const M=new Map();for(const f of plan[s].res)for(const r of rd(`out/${f}-towns.json`)){const unread=/NOT REACHED|NOT FINISHED/.test(r.note||'')||r.kind==='notreached';const row={...r};if(unread)row.kind='notreached';const k=key(r),old=M.get(k);if(old&&old.kind!=='notreached'&&unread)continue;M.set(k,row)}
 const rows=all.map(b=>{const r=M.get(key(b));M.delete(key(b));return{site:s,town:b.town,county:b.county||undefined,town_page:b.town_page||undefined,pop:b.pop||undefined,...(r||{kind:'notreached',run_by:null,serves:[],sports:[],url:null,listing:(b.have[0]||{}).id||null,note:b.lead?'Lead: '+b.lead:'Not looked at yet.'}),site:s}});
 for(const r of M.values()){rows.push({...r,site:s});console.log(s,'extra row',r.town)}
 const news=new Map();for(const f of plan[s].res)for(const n of rd(`out/${f}-new.json`))news.set(n.n+'|'+n.t,n);
 const LP=load(s==='me'?'':s).P;for(const [k,n] of [...news])if(LP.some(p=>p.n===n.n&&p.t===n.t&&!p.gone)){news.delete(k);const i=LP.findIndex(p=>p.n===n.n&&p.t===n.t);rows.forEach(r=>{if(r.listing==='new'&&r.town===n.t)r.listing='p'+i});console.log('  already listed',n.n)}
 // hand fixes
 const DROP=[['Vernon PAL (youth programs)','Vernon','Vernon PAL (Police Athletic League)'],['Parsippany PAL (youth programs)','Parsippany-Troy Hills','Parsippany Police Athletic League'],['Pines Community Center (youth programs)','Northfield','new'],['Timberlane Youth Soccer League','Hampstead','new']];
 {const LP=load(s==='me'?'':s).P;for(const [n,t,to] of DROP)if(news.delete(n+'|'+t)){const i=LP.findIndex(p=>p.n===to);rows.forEach(r=>{if(r.town===t&&r.listing==='new'&&i>=0)r.listing='p'+i})}
 for(const n of news.values()){if(!n.pk)n.pk=`${n.t}. We've checked but nowhere official lists this information.`;if(/call the office if something is unclear/.test(n.tip||''))n.tip=n.tip.replace('call the office if something is unclear','call the office with questions')}
 const nw=w=>String(w||'').replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/$/,'').toLowerCase();
 for(const r of rows){if(/^p\d+$/.test(r.listing||'')){const p=LP[+r.listing.slice(1)];r.listing_name=p&&p.n}else if(r.listing==='new'){const L=[...news.values()];const c=L.filter(n=>n.t===r.town||(n._serves||[]).includes(r.town)||nw(n.web)===nw(r.url));const best=c.find(n=>nw(n.web)===nw(r.url)&&n.t===r.town)||c.find(n=>nw(n.web)===nw(r.url))||c.find(n=>n.t===r.town)||c[0]||L.find(n=>n.n.replace(/ \(.*/,'').toLowerCase()===(r.run_by||'').toLowerCase());if(best)r.listing_name=best.n;else console.log('  no listing for',r.town,'<-',r.run_by)}}}
 // second read: corrections and drops
 const held=[];for(let i=1;i<=12;i++)for(const c of rd(`out/check-${i}.json`))if(c.site===s){const k=c.n+'|'+c.t,n=news.get(k);if(!n)continue;if(c.verdict==='drop'){held.push({...n,_why:(c.problems||[]).join(' ')});news.delete(k);rows.forEach(r=>{if(r.listing==='new'&&r.listing_name===n.n){r.listing=null;delete r.listing_name;r.note=((r.note||'')+' Listing held: no sign of a current season.').trim()}});continue}
  for(const f of ['ct','hs','ed','tip','ag','pk','addr','web','f','m'])if(c.fix&&typeof c.fix[f]==='string'&&c.fix[f])n[f]=c.fix[f].replace(f==='web'?/^https?:\/\//:/$^/,'');
  n._second_read=c.verdict;if(c.unread)n._unread=c.unread;if((c.problems||[]).length&&c.verdict!=='ok')n._corrected=c.problems.join(' ')}
 if(fs.existsSync('hand.json'))for(const h of rd('hand.json'))if(h.site===s){const n=news.get(h.n+'|'+h.t);if(n)Object.assign(n,h.fix);else console.log('  hand fix missed',h.n)}
 for(const n of news.values())for(const f of ['ct','hs','ed','tip'])if(n[f])n[f]=n[f].replace(/\b(See|Check) the page for (?=basketball|other)/g,'$1 the website for ').replace(/\bThis page\b(?! for)/g,'The website').replace(/\b(on )?this page\b(?! for)/g,(m,a)=>(a||'')+'the website').replace(/\bThe page\b(?! for)/g,'The website').replace(/(?<!programs )\bthe page\b(?! for)/g,'the website');
 if(held.length)fs.writeFileSync(O+`${s}-held.json`,JSON.stringify(held,null,1));
 const links=new Map();for(const f of plan[s].res)for(const l of rd(`out/${f}-links.json`)){const o=links.get(l.id);if(!o||l.opens!=null||l.better)links.set(l.id,{...(o||{}),...l})}
 fs.writeFileSync(O+`${s}-towns.json`,JSON.stringify(rows,null,1));fs.writeFileSync(O+`${s}-new-listings.json`,JSON.stringify([...news.values()],null,1));fs.writeFileSync(O+`${s}-links.json`,JSON.stringify([...links.values()],null,1));
 const c={};rows.forEach(r=>c[r.kind]=(c[r.kind]||0)+1);S[s]={towns:rows.length,...c,new:news.size,links:links.size,better:[...links.values()].filter(l=>l.better).length};
 console.log(s,JSON.stringify(S[s]));console.log('  notfound:',rows.filter(r=>r.kind==='notfound').map(r=>r.town).join(', '));console.log('  left:',rows.filter(r=>r.kind==='notreached').map(r=>r.town).join(', '));
 // checks
 const {P,T}=load(s==='me'?'':s);const TT=new Set(T.map(t=>t[0]));const N=new Set(P.map(p=>p.n));for(const n of news.values()){const e=[];if(!TT.has(n.t))e.push('town '+n.t);if(N.has(n.n))e.push('dupe');if(!n.addr)e.push('noaddr');if(!n.pk)e.push('nopk');for(const k of['ed','tip','ct','hs','pk'])if(/!|—|outing|unclear|unconfirmed/i.test(n[k]||''))e.push(k+' wording');if(n.ll)e.push('ll set');if(e.length)console.log('  chk',n.n,'|',e.join('; '))}
}
const txt=fs.readdirSync(O).filter(f=>f.endsWith('.json')).map(f=>[f,fs.readFileSync(O+f,'utf8')]);for(const [f,t] of txt){const m=t.match(/[\w.+-]+@[\w-]+\.\w+|\(?\b[2-9]\d{2}\)?[ .-]\d{3}[.-]\d{4}\b/g);if(m)console.log('PII',f,[...new Set(m)].join(' '))}
