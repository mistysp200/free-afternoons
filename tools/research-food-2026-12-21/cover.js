// node tools/research-food-2026-12-21/cover.js <regionDir> <pinned.json> : after food-geo.js, checks each new pin and recounts food coverage.
// "near" is a rough position (town centre or a Census street match) for this check only: never publish it as a pin.
const fs=require("fs"),path=require("path");const [dir,f]=process.argv.slice(2);
const mi=(a,b)=>{const r=Math.PI/180,dl=(b[0]-a[0])*r,dg=(b[1]-a[1])*r,x=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dg/2)**2;return 7917.6*Math.asin(Math.sqrt(x))};
const N=JSON.parse(fs.readFileSync(f,"utf8"));
const P=new Function(fs.readFileSync(path.join(dir,"places.js"),"utf8")+";return PLACES")().filter(p=>!p.same&&!p.gone&&Array.isArray(p.ll));
const F={};new Function("window",fs.readFileSync(path.join(dir,"eats.js"),"utf8"))(F);const have=new Set(F.EATS.map(e=>e.n+"|"+e.t));
const E=F.EATS.filter(e=>e.ll&&!N.some(n=>n.n===e.n&&n.t===e.t));
for(const e of N){
  if(!e.ll){console.log("NO PIN   ",e.n,"|",e.t,"|",e.addr);continue}
  const off=e.near?mi(e.ll,e.near):0,c=P.map(p=>[p.n,mi(p.ll,e.ll)]).filter(x=>x[1]<=8&&!E.some(o=>mi(o.ll,P.find(p=>p.n===x[0]).ll)<=6)).sort((a,b)=>a[1]-b[1]);
  console.log((off>1.5?"LOOK "+off.toFixed(1)+"mi ":e.prec==="street"?"STREET   ":"ok       ")+e.n,"|",e.t,have.has(e.n+"|"+e.t)?"(already in eats.js)":"","|",c.map(x=>x[0]+" "+x[1].toFixed(1)).join("; ")||"serves nothing new within 8 mi");
}
const none=l=>P.filter(p=>!l.some(e=>mi(p.ll,e.ll)<=8)).length;
console.log(`\n${dir}: cards with no food within 8 mi: ${none(E)} before, ${none(E.concat(N.filter(e=>e.ll&&!e.drop)))} with these picks`);
