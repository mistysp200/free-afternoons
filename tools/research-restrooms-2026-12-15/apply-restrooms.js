// Adds the "bath" (restroom) flag from tag.json and libraries.json to the three places files.
// Usage from the repo root: node tools/research-restrooms-2026-12-15/apply-restrooms.js [--dry]
// Matches each place by exact name (and town). Adds the source URL to src when missing,
// and appends add_pk (seasonal notes) to pk when the listing doesn't already mention restrooms.
const fs=require('fs'),path=require('path');
const dir=__dirname,root=path.join(dir,'..','..'),dry=process.argv.includes('--dry');
const FILES={me:'places.js',nj:'nnj/places.js',ab:'reddeer/places.js'};
const tag=JSON.parse(fs.readFileSync(path.join(dir,'tag.json'))),libs=JSON.parse(fs.readFileSync(path.join(dir,'libraries.json')));
const RE=/restroom|bathroom|washroom|toilet|outhouse|privy|privies|porta/i;
let miss=[],done={};
for(const site of Object.keys(FILES)){
 const file=path.join(root,FILES[site]);const lines=fs.readFileSync(file,'utf8').split('\n');let n=0;
 const items=[...tag.filter(t=>t.site===site),...libs.filter(l=>l.site===site)];
 for(const it of items){
  const head='{n:'+JSON.stringify(it.n)+(it.town?',t:'+JSON.stringify(it.town):'');
  const idx=lines.map((l,i)=>l.startsWith(head)?i:-1).filter(i=>i>=0);
  if(idx.length!==1){miss.push(site+': '+it.n+' ('+idx.length+' matches)');continue}
  let L=lines[idx[0]];
  const fm=L.match(/,f:"([^"]*)"/);
  if(fm){const fl=fm[1].split(/\s+/).filter(Boolean);if(!fl.includes('bath')){fl.push('bath');L=L.replace(fm[0],',f:"'+fl.join(' ')+'"')}}
  else{const sm=L.match(/,s:"[^"]*"/);if(!sm){miss.push(site+': '+it.n+' (no s: field)');continue}L=L.replace(sm[0],sm[0]+',f:"bath"')}
  if(it.url&&!L.includes(JSON.stringify(it.url))){const sm=L.match(/,src:\[([^\]]*)\]/);if(sm)L=L.replace(sm[0],',src:['+(sm[1]?sm[1]+',':'')+JSON.stringify(it.url)+']')}
  if(it.add_pk&&!RE.test(L)){const pm=L.match(/,pk:("(?:[^"\\]|\\.)*")/);
   if(pm){const v=JSON.parse(pm[1]);L=L.replace(pm[0],',pk:'+JSON.stringify(v.replace(/\s*$/,'')+' '+it.add_pk))}
   else{const fm2=L.match(/,f:"[^"]*"/);L=L.replace(fm2[0],fm2[0]+',pk:'+JSON.stringify(it.add_pk))}}
  if(L!==lines[idx[0]]){lines[idx[0]]=L;n++}
 }
 if(!dry)fs.writeFileSync(file,lines.join('\n'));done[site]=n;
}
console.log('changed lines',done);if(miss.length){console.log('NOT APPLIED (fix by hand):\n'+miss.join('\n'));process.exitCode=1}
