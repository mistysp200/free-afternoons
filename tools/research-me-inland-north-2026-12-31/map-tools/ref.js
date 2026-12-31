const fs=require("fs");const R="/home/claude/free-afternoons/";
const load=(f,n)=>new Function("window",fs.readFileSync(R+f,"utf8")+";return "+n)({});
const win=(f,n)=>{const W={};new Function("window",fs.readFileSync(R+f,"utf8"))(W);return W[n]};
const P=load("places.js","PLACES").filter(p=>!p.gone),T=load("towns.js","ME_TOWNS"),E=win("events.js","EVENTS"),F=win("eats.js","EATS");
const k=Math.PI/180,D=(a,b)=>{const x=Math.sin((b[0]-a[0])*k/2)**2+Math.cos(a[0]*k)*Math.cos(b[0]*k)*Math.sin((b[1]-a[1])*k/2)**2;return 7918*Math.asin(Math.sqrt(x))};
module.exports={P,T,E,F,D};
const cty=p=>{const c=T.filter(t=>t[0]===p.t);let b=null,m=1e9;for(const t of c.length?c:T){const d=p.ll?D(p.ll,[t[2],t[3]]):0;if(d<m){m=d;b=t[1]}}return b};
module.exports.cty=cty;
if(require.main===module){fs.mkdirSync("/home/user/w/live",{recursive:true});
for(const c of [...new Set(T.map(t=>t[1]))]){const L=P.filter(p=>cty(p)===c);let o="# "+c+": live places by town (name | kind | web)\n";
const by={};L.forEach(p=>(by[p.t]=by[p.t]||[]).push(p));
for(const t of Object.keys(by).sort())o+="\n## "+t+"\n"+by[t].map(p=>`- ${p.n} | ${p.ty}${p.same?" (duplicate entry)":""} | ${p.web||""}`).join("\n")+"\n";
const none=T.filter(t=>t[1]===c&&!by[t[0]]).map(t=>t[0]);o+="\n## Towns with nothing\n"+none.join(", ")+"\n";
fs.writeFileSync(`/home/user/w/live/places-${c}.md`,o);
const N=new Set(L.map(p=>p.n));fs.writeFileSync(`/home/user/w/live/events-${c}.md`,E.filter(e=>N.has(e.at)).map(e=>`- ${e.n} | at ${e.at} | ${e.d?e.d.join(","):e.r+" "+(e.from||"")+"-"+(e.until||"")} | ${e.url||e.web||e.u||""}`).join("\n"));
const far=L.filter(p=>p.ll&&Math.min(...F.filter(f=>f.ll).map(f=>D(p.ll,f.ll)))>6);
fs.writeFileSync(`/home/user/w/live/nofood-${c}.md`,far.map(p=>{const q=F.filter(f=>f.ll).map(f=>[D(p.ll,f.ll),f.n,f.t]).sort((a,b)=>a[0]-b[0])[0];return `- ${p.n} (${p.t}) | nearest pick ${q[0].toFixed(1)} mi ${q[1]}, ${q[2]||""}`}).join("\n"));
console.log(c,L.length,"none:",none.length,"nofood:",far.length)}}
