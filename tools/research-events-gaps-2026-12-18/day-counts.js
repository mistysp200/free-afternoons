// usage: node count2.js dir home_lat home_lng [start] [days] [placesFile] [eventsFile]
const fs=require('fs'),vm=require('vm');
const [dir,la,lo,start='2026-12-19',days=42]=process.argv.slice(2);
const pf=process.argv[7]||dir+'/places.js', ef=process.argv[8]||dir+'/events.js';
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(pf,'utf8').replace(/^const PLACES=/m,'window.PLACES='),ctx);
vm.runInNewContext(fs.readFileSync(ef,'utf8'),ctx);
const P=ctx.window.PLACES,E=ctx.window.EVENTS;
function miles(a,b){const R=3958.8,r=Math.PI/180,dl=(b[0]-a[0])*r,dg=(b[1]-a[1])*r,x=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(x))}
const home=[+la,+lo];const dm=mi=>Math.max(3,Math.round(mi*1.3/32*60));
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const ymd=d=>d.toISOString().slice(0,10),nth=d=>Math.floor((d.getUTCDate()-1)/7)+1;
const last=d=>{const n=new Date(d);n.setUTCDate(n.getUTCDate()+7);return n.getUTCMonth()!==d.getUTCMonth()};
const inM=(m,mo)=>{if(!m||m==='all')return true;const[a,b]=m.split('-').map(Number);return a<=b?(mo>=a&&mo<=b):(mo>=a||mo<=b)};
function occ(e,d){const s=ymd(d);if(e.skip&&e.skip.includes(s))return false;if(e.from&&s<e.from)return false;if(e.until&&s>e.until)return false;if(!inM(e.m,d.getUTCMonth()+1))return false;
 if(e.d)return e.d.includes(s);if(e.r)return e.r.split(',').some(t=>{const m=t.trim().match(/^(-?\d)?([A-Za-z]{3})$/);if(!m||DOW[d.getUTCDay()]!==m[2])return false;if(!m[1])return true;return +m[1]===-1?last(d):nth(d)===+m[1]});return false}
let unmatched=0,games=0;const ok=[];
for(const e of E){const p=P.find(q=>q.n===e.at);if(!p||!p.ll){unmatched++;continue}if(p.ty==='game'){games++;continue}e.min=dm(miles(home,p.ll));ok.push(e)}
const hn=t=>{const[a,b]=t.split(':').map(Number);return a+(b||0)/60};
const pm=e=>!e.s||hn(e.s)<17&&(e.e?hn(e.e):hn(e.s)+1)>12;
let d=new Date(start+'T12:00:00Z');const rows=[];
for(let i=0;i<+days;i++){const L=ok.filter(e=>occ(e,d));rows.push({day:ymd(d),dow:DOW[d.getUTCDay()],all:E.filter(e=>occ(e,d)).length,shown:L.length,in60:L.filter(e=>e.min<=60).length,pm60:L.filter(e=>e.min<=60&&pm(e)).length});d.setUTCDate(d.getUTCDate()+1)}
if(process.argv[9]==='json'){console.log(JSON.stringify(rows));return}
console.log('events',E.length,'unmatched place',unmatched,'games(hidden by default)',games);
console.log('day        dow all shown in60 pm60');for(const r of rows)console.log(r.day,r.dow,String(r.all).padStart(3),String(r.shown).padStart(5),String(r.in60).padStart(5),String(r.pm60).padStart(5));
const s=k=>{const v=rows.map(r=>r[k]).sort((a,b)=>a-b);return `min ${v[0]} median ${v[v.length>>1]}`};
console.log('shown',s('shown'),'| in60',s('in60'),'| pm60',s('pm60'),'| days pm60<=2:',rows.filter(r=>r.pm60<=2).length);
