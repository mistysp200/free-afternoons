/* Library passes: node tools/apply-libpass.js <dir> passes.json [region key]
   An entry that covers many places (a state parks pass) also carries nm, its name on library cards.
   passes.json: [{nm (optional), at:["Place name",...], l:"free"|"reduced"|"mixed"|"", libs:[["Library","Town","Library's place name or ''","terms","https://library's own pass page"],...]}]
   (or {maine:[…],nnj:[…],reddeer:[…]} with the region key). Writes it as LPASS in <dir>/places.js (one line, replaced on rerun)
   and sets the libpass flag on every place named in "at". Each library row must come from that library's own pass page
   (never a museum's page, a news story or a shared catalog). The page shows the list on the place and, on a listed library,
   the passes it lends. Then run check.js. */
const fs=require('fs'),path=require('path');const[dir,f,key]=process.argv.slice(2);
let data=JSON.parse(fs.readFileSync(f,'utf8'));if(key)data=data[key];if(!Array.isArray(data))throw 'need an array';
const file=path.join(dir,'places.js');let s=fs.readFileSync(file,'utf8');
const P=new Function(s+';return PLACES')().filter(p=>!p.same&&!p.gone),names=new Set(P.map(p=>p.n));
for(const a of data){for(const n of a.at)if(!names.has(n))throw 'not a live place: '+n;
  for(const l of a.libs){if(l[2]&&!names.has(l[2]))throw 'library not a live place: '+l[2];if(!/^https:\/\//.test(l[4]))throw 'no https source: '+l[0]}}
const line='const LPASS='+JSON.stringify(data)+';';
s=/^const LPASS=.*$/m.test(s)?s.replace(/^const LPASS=.*$/m,line):s.replace(/^const TOP=/m,line+'\nconst TOP=');
const want=new Set(data.flatMap(a=>a.at));let flagged=0;
s=s.split('\n').map(l=>{const m=l.match(/^\{n:("(?:[^"\\]|\\.)*")/);if(!m||!want.has(JSON.parse(m[1])))return l;
  const fm=l.match(/,f:"([^"]*)"/);if(fm){if(fm[1].split(' ').includes('libpass'))return l;flagged++;return l.replace(fm[0],',f:"'+(fm[1]?fm[1]+' ':'')+'libpass"')}
  flagged++;return l.replace(/(,s:"[^"]*")/,'$1,f:"libpass"')}).join('\n');
fs.writeFileSync(file,s);console.log(dir+': LPASS '+data.length+' passes, '+want.size+' places, libpass flag added on '+flagged);
