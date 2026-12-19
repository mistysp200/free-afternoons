/* Set the gp (Homeschool Resources Groups tab) field on existing places, matched by name and town.
   Usage: node tools/set-gp.js <dir> gp.json   gp.json: [{"n":"Place name","t":"Town","gp":{…}|null}, …]
   Writes gp in the page's object style (unquoted keys) just before web: (or src:), replacing any gp already there. Then run check.js. */
const fs=require('fs'),path=require('path');const[dir,vf]=process.argv.slice(2);
const file=path.join(dir,'places.js');let lines=fs.readFileSync(file,'utf8').split('\n');const vals=JSON.parse(fs.readFileSync(vf,'utf8'));
const lit=o=>'{'+Object.entries(o).map(([k,v])=>k+':'+JSON.stringify(v)).join(',')+'}';let miss=[];
for(const r of vals){const i=lines.findIndex(l=>l.startsWith('{n:'+JSON.stringify(r.n)+',')&&l.includes(',t:'+JSON.stringify(r.t)+','));if(i<0){miss.push(r.n);continue}
  let l=lines[i].replace(/,gp:\{[^{}]*\}/,'');if(r.gp){const at=l.indexOf(',web:')>=0?l.indexOf(',web:'):l.indexOf(',src:');if(at<0)throw 'no web/src on '+r.n;l=l.slice(0,at)+',gp:'+lit(r.gp)+l.slice(at)}lines[i]=l}
if(miss.length)throw 'not found: '+miss.join('; ');
fs.writeFileSync(file,lines.join('\n'));const P=new Function(fs.readFileSync(file,'utf8')+';return PLACES')();
console.log('gp now on',P.filter(p=>p.gp).length,'places in',dir);
