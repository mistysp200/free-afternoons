// node coverage.js <repo dir> : coverage per county (Maine, NJ) and towns with nothing near, counting live + pending research.
const fs=require("fs"),path=require("path"),R=process.argv[2],F="/mnt/project-files/free-afternoons/";
const mi=(a,b)=>{const r=Math.PI/180,dl=(b[0]-a[0])*r,dg=(b[1]-a[1])*r,x=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dg/2)**2;return 7917.6*Math.asin(Math.sqrt(x));};
const load=(f,v)=>new Function(fs.readFileSync(f,"utf8")+";return "+v)();
const pend={".":[],"nnj":[],"reddeer":[]};
const add=(r,f)=>{try{for(const e of JSON.parse(fs.readFileSync(f,"utf8")))if(e&&e.n)pend[r].push(e)}catch(x){}};
const PT=F+"place-types-2026-12-13/",OC=F+"outdoor-maine-coast/",NP=F+"new-places-2026-12-14/";
for(const f of fs.readdirSync(PT)){if(!/\.json$/.test(f)||/^(discounts|party-tags)/.test(f))continue;const r=/nnj/.test(f)?"nnj":/reddeer/.test(f)?"reddeer":".";add(r,PT+f)}
for(const f of fs.readdirSync(OC))if(/-places(-2)?\.json$/.test(f))add(".",OC+f);
if(fs.existsSync(NP))for(const f of fs.readdirSync(NP))if(/\.json$/.test(f)&&/places/.test(f)){const r=/^nnj/.test(f)?"nnj":/^ab|reddeer/.test(f)?"reddeer":".";add(r,NP+f)}
const out=[];
for(const [dir,tv,st] of [[".","ME_TOWNS","ME"],["nnj","NJ_TOWNS","NJ"],["reddeer","AB_TOWNS","AB"]]){
  const TW=load(path.join(R,dir,"towns.js"),tv);const live=load(path.join(R,dir,"places.js"),"PLACES").filter(p=>!p.same&&!p.gone);
  const seen=new Set(live.map(p=>p.n));const pen=pend[dir].filter(p=>!seen.has(p.n)&&(seen.add(p.n),true));
  const pos=p=>Array.isArray(p.ll)?p.ll:(t=>t?[t[2],t[3]]:null)(TW.find(t=>t[0]===p.t));
  const cty=p=>{if(st==="AB")return null;const t=TW.find(t=>t[0]===p.t);if(t)return t[1];const l=pos(p);if(!l)return "?";let b=null,bd=1e9;for(const t of TW){const d=mi(l,[t[2],t[3]]);if(d<bd){bd=d;b=t[1]}}return bd<15?b:"(out of state)"};
  const all=[...live.map(p=>[p,1]),...pen.map(p=>[p,0])];
  out.push(`\n## ${st}: ${live.length} live, ${pen.length} researched and waiting\n`);
  if(st!=="AB"){const by={};for(const [p,l] of all){const c=cty(p);by[c]=by[c]||[0,0];by[c][l?0:1]++}
    out.push("| County | Live | Waiting | Total |\n|---|---|---|---|");
    for(const [c,[a,b]] of Object.entries(by).sort((x,y)=>(x[1][0]+x[1][1])-(y[1][0]+y[1][1])))out.push(`| ${c} | ${a} | ${b} | ${a+b} |`);}
  // towns with nothing within 8 miles (about 15 min), and within 4
  const pts=all.map(([p])=>pos(p)).filter(Boolean);
  const towns=st==="AB"?TW.filter(t=>/City|Town|Village/.test(t[1])):TW;
  const empty=towns.map(t=>[t[0],t[1],Math.min(...pts.map(q=>mi([t[2],t[3]],q)))]).filter(x=>x[2]>8).sort((a,b)=>b[2]-a[2]);
  out.push(`\nTowns with nothing within 8 miles (about 15 min), live or waiting: ${empty.length} of ${towns.length}`);
  out.push(empty.map(x=>`${x[0]} (${x[1]}, ${x[2].toFixed(0)} mi)`).join("; "));
}
console.log(out.join("\n"));
