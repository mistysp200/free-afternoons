/* Tests the "Did you know?" picker (dykPick in index.html) over the next 12 months. check.js runs it; --show prints the numbers.
   Checks: a fact holds for its 3-day beat; a fact never comes back while another of the place's facts has rested longer;
   facts don't return within six months when a visitor opens a place less often than the place has facts to cover;
   first-time visitors see the same fact; and places don't all change on the same day. */
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'),line=html.split('\n').find(l=>l.startsWith('const dykPick='));
if(!line)throw 'dykPick not found in index.html';
const dykPick=new Function(line+';return dykPick')(),show=process.argv.includes('--show'),D=864e5,start=Date.UTC(2026,11,18,15);
const fails=[],ok=(c,m)=>{if(!c)fails.push(m)};
const facts=n=>Array.from({length:n},(_,i)=>['Fact number '+i+' about this place.','https://example.org/'+i]);
/* One visitor opening one place every `every` days for a year; storage round-trips through JSON as localStorage does. */
function run(n,every,name='Test Place'){const a=facts(n);let mem={};const seen=[];
  for(let d=0;d<366;d+=every){const m=JSON.parse(JSON.stringify(mem)),f=dykPick(a,name,start+d*D,m);mem=m;seen.push([d,a.indexOf(f)])}return seen}
for(const n of[1,2,3,4,5,6,8,12])for(const every of[1,2,3,7,30,45]){const s=run(n,every),last={};let minGap=Infinity;
  s.forEach(([d,i],k)=>{
    if(i in last&&s[k-1][1]!==i){const g=d-last[i];minGap=Math.min(minGap,g);
      /* graceful: when a fact returns, every other fact must have shown since it did (oldest first) */
      const others=new Set(s.filter(([dd])=>dd>last[i]&&dd<d).map(x=>x[1]));if(n>1)ok(others.size>=Math.min(n-1,s.filter(([dd])=>dd>last[i]&&dd<d).length),`n=${n} every=${every}: fact ${i} back on day ${d} before the others`)}
    last[i]=d});
  if(n>1&&every*n>183)ok(minGap>=183,`n=${n} every=${every}: a fact came back after ${minGap} days (want 183+)`);
  if(n>1)ok(new Set(s.map(x=>x[1])).size===Math.min(n,s.length),`n=${n} every=${every}: not every fact shown`);
  if(show&&(every===1||every===30))console.log(`facts ${n}, opened every ${every} day(s): shortest return ${minGap===Infinity?'never':minGap+' days'}`)}
/* Stable inside a beat: open the same place many times a day for 30 days; it changes at most once every 3 days. */
{const a=facts(5);let m={},prev=null,changes=[];for(let hr=0;hr<30*24;hr+=5){const f=dykPick(a,'Stable Place',start+hr*36e5,m);if(prev&&f!==prev)changes.push(hr/24);prev=f}
  for(let k=1;k<changes.length;k++)ok(changes[k]-changes[k-1]>=2.9,'changed twice within 3 days at day '+changes[k].toFixed(1));
  ok(changes.length>=8&&changes.length<=11,'30 days should bring about 10 changes, got '+changes.length)}
/* First-time visitors agree; a third of places (roughly) change on any one day. */
{const names=Array.from({length:600},(_,i)=>'Place '+i),a=facts(4);
  for(const nm of names.slice(0,50))ok(dykPick(a,nm,start,{})===dykPick(a,nm,start+36e5,{}),'two new visitors saw different facts at '+nm);
  for(let d=0;d<6;d++){const ch=names.filter(nm=>dykPick(a,nm,start+d*D,{})!==dykPick(a,nm,start+(d+1)*D,{})).length/names.length;
    ok(ch>0.2&&ch<0.5,`day ${d}: ${Math.round(ch*100)}% of places changed`);if(show)console.log(`day ${d}: ${Math.round(ch*100)}% of places change`)}}
/* One fact, or none stored yet: always that fact, nothing remembered. */
{const m={};ok(dykPick(facts(1),'Solo',start,m)[0].startsWith('Fact number 0')&&!m.f,'single fact')}
/* Own facts lead: a fact marked "g" (general, about the kind of place) waits until every own fact has been shown; then all rotate. */
{const a=facts(5).map((f,i)=>i<2?f:[f[0],f[1],"g"]);let m={};const seen=[];
  for(let k=0;k<7;k++)seen.push(a.indexOf(dykPick(a,"Lead Place",start+k*3*D,m)));
  ok(new Set(seen.slice(0,2)).size===2&&seen[0]<2&&seen[1]<2,"own facts should come first, got "+seen.slice(0,2));
  ok(seen.slice(2,5).every(i=>i>=2)||new Set(seen.slice(0,5)).size===5,"after the own facts, general ones follow: "+seen.join(","));
  ok(new Set(seen.slice(0,5)).size===5,"every fact shown once before any repeat: "+seen.join(","));
  const one=[["Own.","https://example.org/o"],["General.","https://example.org/g","g"]];ok(dykPick(one,"Two",start,{})[0]==="Own.","own fact leads a pair")}
/* Storage stays small: a heavy user opening 2,000 places once a week for a year. */
{let m={};const a=facts(5);for(let d=0;d<366;d+=7)for(let k=0;k<2000;k++)dykPick(a,'P'+k,start+d*D,m);const kb=JSON.stringify(m).length/1024;
  ok(kb<400,'storage grew to '+kb.toFixed(0)+' KB');if(show)console.log('heavy user storage: '+kb.toFixed(0)+' KB')}
if(fails.length){console.error('Did you know picker: '+fails.length+' failed\n  '+fails.slice(0,15).join('\n  '));process.exit(1)}
console.log('Did you know picker: all passed');
