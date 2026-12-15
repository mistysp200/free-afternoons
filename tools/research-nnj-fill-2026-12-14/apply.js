/* node tools/research-nnj-fill-2026-12-14/apply.js [--dry] batch.json ...  Fills ct/kc/ac/hs/h/pk in nnj/places.js by name.
   Only sets a field that is missing (hs/pk/ct), or replaces hs with force. Adds new source URLs to src. */
const fs=require("fs"),path=require("path");const F=path.join(process.cwd(),"nnj/places.js");
const dry=process.argv.includes("--dry"),files=process.argv.slice(2).filter(a=>!a.startsWith("--"));
const lines=fs.readFileSync(F,"utf8").split("\n");const by=new Map();
lines.forEach((l,i)=>{if(!l.startsWith("{"))return;const o=Function("return ("+l.replace(/,\s*$/,"")+")")();by.set(o.n,{i,o})});
let n=0;
for(const f of files)for(const p of JSON.parse(fs.readFileSync(f,"utf8"))){
  const h=by.get(p.n);if(!h){console.log("not found: "+p.n);continue}
  let l=lines[h.i];const o=h.o,was=l;
  const add=(k,v)=>{l=l.replace(/}(,?\s*)$/,(m,t)=>`,${k}:${JSON.stringify(v)}}${t}`)};
  const setf=(k,v)=>{if(o[k]===undefined||o[k]===null||o[k]===""){ if(new RegExp("[,{]"+k+":null").test(l))l=l.replace(new RegExp("([,{])"+k+":null"),(m,a)=>a+k+":"+JSON.stringify(v));else add(k,v)}else if(p.force&&o[k]!==v){l=l.replace(k+":"+JSON.stringify(o[k]),()=>k+":"+JSON.stringify(v))}};
  if(p.ct)setf("ct",p.ct);if(p.kc!==undefined)setf("kc",p.kc);if(p.ac!==undefined)setf("ac",p.ac);
  if(p.hs)setf("hs",p.hs);if(p.h)setf("h",p.h);if(p.pk)setf("pk",p.pk);
  if(l!==was&&p.src){const have=new Set(o.src||[]);const nw=p.src.filter(u=>!have.has(u));if(nw.length&&o.src){const old="src:"+JSON.stringify(o.src);if(l.includes(old))l=l.replace(old,()=>"src:"+JSON.stringify([...o.src,...nw]));}else if(nw.length)add("src",nw)}
  if(l!==was){const c=Function("return ("+l.replace(/,\s*$/,"")+")")();if(c.n!==o.n)throw new Error("broke "+p.n);lines[h.i]=l;n++;console.log("updated: "+p.n)}
}
if(!dry)fs.writeFileSync(F,lines.join("\n"));console.log((dry?"would update ":"updated ")+n);
