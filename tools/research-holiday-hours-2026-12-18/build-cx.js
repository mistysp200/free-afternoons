/* node build-cx.js A B C D -> writes cx-<dir>.json files for tools/set-field.js (one per site dir) from out/*.json. */
const fs=require('fs'),path=require('path'),here=__dirname;
const by={};
for(const b of process.argv.slice(2)){
  for(const x of JSON.parse(fs.readFileSync(path.join(here,'out',b+'.json'),'utf8'))){
    if(x.status!=='confirmed')continue;
    const list=[];
    (x.cx||[]).forEach(r=>list.push(r.length>1&&r[1]===r[0]?[r[0]]:r.slice(0,2)));
    (x.part||[]).forEach(([d,note])=>list.push([d,d,note]));
    if(!list.length)continue;
    list.sort((a,b)=>a[0]<b[0]?-1:1);
    (by[x.dir]=by[x.dir]||[]).push({n:x.n,t:x.t,v:list});
  }
}
for(const [d,rows] of Object.entries(by)){const f=path.join(here,'cx-'+(d==='.'?'me':d)+'.json');fs.writeFileSync(f,JSON.stringify(rows,null,1));console.log(f,rows.length)}
