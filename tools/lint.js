/* Wording check for all four places files: exclamation marks, stock phrases, research notes, spelling for the region.
   Usage: node tools/lint.js   (run from anywhere) */
process.chdir(require("path").join(__dirname,".."));
const fs=require('fs');
for(const [f,ab] of [['places.js',0],['reddeer/places.js',1],['nnj/places.js',0],['nh/places.js',0],['vt/places.js',0]]){global.window={};
const P=new Function(fs.readFileSync(f,'utf8')+';return PLACES')();console.log('==',f);
const rules=[[/!/,'exclamation'],[/hidden gem|something for everyone|fun for the whole family|step back in time|stepping back in time|must-see|perfect for/i,'stock'],[/isn't posted|not posted|sources disagree|unverified|unclear|couldn't confirm|\bTODO\b|\?\?/i,'research note'],[/  |\s[,.]/,'spacing'],[/\bouting/i,'outing']];
if(ab)rules.push([/\brestroom|\bcenter\b|\bcolor\b|\btheater\b|\bfavorite/i,'US spelling']);else rules.push([/\bwashroom|\bcentre\b|\bcolour|\btheatre\b|\bfavourite/i,'CA spelling']);
P.forEach((p,i)=>{if(p.same||p.gone)return;for(const [k,v] of ['n','ed','tip','ct','hs','pk','hsp'].map(k=>[k,p[k]]).concat([['wg',(p.wg||[]).join(' ')],['wt',p.wt]],(p.dy||[]).map(d=>['dy',d[0]]))){if(typeof v!=='string')continue;for(const [re,lab] of rules){const m=v.match(re);if(m&&!(k==='n'&&lab.includes('spelling'))&&!(lab==='exclamation'&&k==='n'))console.log(i,p.n,'|',k,'|',lab,'|',v.slice(Math.max(0,m.index-40),m.index+40))}}
 if(!p.ed||!p.tip)console.log(i,p.n,'| missing ed/tip');});}
