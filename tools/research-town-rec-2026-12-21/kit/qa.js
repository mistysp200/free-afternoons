const fs=require('fs');const {load}=require('./load.js');const O='/home/claude/free-afternoons/tools/research-town-rec-2026-12-21/';const rd=f=>JSON.parse(fs.readFileSync(O+f));
const host=u=>(u||'').replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[\/?#]/)[0].toLowerCase();
const gen=/bluesombrero|sportngin|myrec|recdesk|rec1\.com|google|communitypass|activecomm|amilia|leagueapps|teamsnap|squadfusion|usalacrosse|clubs\.bluesombrero|perfectmind/;
for(const s of ['me','nh','nnj','reddeer']){const {P}=load(s==='me'?'':s);const n=rd(s+'-new-listings.json'),t=rd(s+'-towns.json');
 console.log('\n##',s,'new',n.length,'verify',n.filter(x=>/verify/.test(x.f)).length,'noaddr',n.filter(x=>!/\d/.test(x.addr||'')).length,'no xc',n.filter(x=>!x.xc).length);
 for(const x of n){const h=host(x.web);const hit=P.filter(p=>p.xc&&!p.gone&&p.web&&((!gen.test(h)&&host(p.web)===h)||p.web.replace(/^www\./,'').replace(/\/$/,'')===String(x.web).replace(/^www\./,'').replace(/\/$/,'')));if(hit.length)console.log('  same site:',x.n,'('+x.t+') ~',hit.map(p=>p.n+' ('+p.t+')').join('; ').slice(0,200));
  const bad=[];for(const k of ['n','t','ty','ct','hs','pk','ed','tip','web','src','checked'])if(!x[k]||!x[k].length)bad.push(k);if(!/^\d{4}-/.test(x.checked||''))bad.push('checked fmt');if(/^https?:/.test(x.web||''))bad.push('web https');if(bad.length)console.log('  missing',x.n,bad.join(','));
  const w=[x.ed,x.tip,x.ct,x.hs,x.pk].join(' | ');const m=w.match(/!|—|–(?=\s)|outing|unclear|unconfirmed|something for everyone|perfect for|vibrant|the reader|not read|could not|couldn't/i);if(m)console.log('  wording',x.n,'>',w.slice(Math.max(0,m.index-50),m.index+50))}
 const dn={};n.forEach(x=>dn[x.n]=(dn[x.n]||0)+1);const d=Object.keys(dn).filter(k=>dn[k]>1);if(d.length)console.log('  repeated names',d);
 const newN=t.filter(r=>r.listing==='new'&&!n.some(x=>x.t===r.town||(x._serves||[]).includes(r.town)));console.log('  row says new, none found:',newN.map(r=>r.town+' <- '+r.run_by).join('; '));
 console.log('  no url:',t.filter(r=>!r.url).map(r=>r.town).join(', '));}
