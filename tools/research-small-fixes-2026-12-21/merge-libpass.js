/* node tools/research-small-fixes-2026-12-21/merge-libpass.js nnj <rows.json> <out.json> : adds library rows to the live LPASS list and writes the whole list for tools/apply-libpass.js.
   A library already on a place's list is left as it is. */
const fs=require('fs'),path=require('path');const [dir,f,out]=process.argv.slice(2);
const L=new Function(fs.readFileSync(path.join(dir,'places.js'),'utf8')+';return LPASS')();let add=0,skip=0;
for(const r of JSON.parse(fs.readFileSync(f,'utf8'))){let a=L.find(x=>x.at.length===1&&x.at[0]===r.at[0]);if(!a){a={at:r.at,l:r.l,libs:[]};L.push(a)}
  for(const l of r.libs)if(a.libs.some(x=>x[0]===l[0]))skip++;else{a.libs.push(l);add++}
  a.libs.sort((x,y)=>x[0].localeCompare(y[0]))}
fs.writeFileSync(out,JSON.stringify(L));console.log('rows added',add,'already there',skip,'places',L.length);
