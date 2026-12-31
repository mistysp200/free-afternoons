/* Append researched places to a places file. Usage: node tools/add-places.js places.js new.json [fixes.json]
   new.json is an array of listings (fields as in CLAUDE.md). Refuses duplicates, exclamation marks and research notes.
   Afterwards run node tools/build-drive.js, then node tools/check.js. */
// node picadd.js <places.js> <research.json> [fixes.json] : append researched places (notes stripped) before the closing "];"
const fs=require('fs');const [file,res,fx]=process.argv.slice(2);let a=require(require('path').resolve(res));const fix=fx?JSON.parse(fs.readFileSync(fx,'utf8')):{};
const K=['n','t','st','ll','bo','pa','ty','tp','cs','kc','ac','ct','hs','h','cx','m','hy','s','f','cr','pk','pkm','ed','tip','wg','wt','dy','hu','ag','vt','ts','surf','hsp','sp','gp','xc','xv','rec','xt','res','cm','dl','dg','web','src','checked'];
const P=new Function(fs.readFileSync(file,'utf8')+';return PLACES')();
const lines=a.filter(e=>!(fix[e.n]&&fix[e.n].drop)).map(e=>{Object.assign(e,fix[e.n]||{});if(P.some(p=>p.n===e.n))throw 'dupe '+e.n;
 for(const k of ['ed','tip','ct','hs','pk'])if(e[k]&&/!|isn't posted|sources disagree|unclear|unconfirmed/i.test(e[k]))throw e.n+' '+k+': '+e[k];
 if(e.web)e.web=e.web.replace(/^https?:\/\//,'').replace(/\/$/,'');
 if(e.f)e.f=String(e.f).split(/[\s,]+/).filter(Boolean).join(' '); // flags are space-separated
 return '{'+K.filter(k=>e[k]!==undefined&&!(k==='hu'&&!e[k].length)).map(k=>k+':'+JSON.stringify(e[k])).join(',')+'}'});
let s=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n'); /* git can leave Windows line endings after a merge */const i=s.indexOf('\n];\n',s.indexOf('const PLACES=['));if(i<0)throw 'end';
const before=s.slice(0,i).replace(/,?\s*$/,'');s=before+(before.endsWith('[')?'\n':',\n')+lines.join(',\n')+s.slice(i);fs.writeFileSync(file,s);
console.log('added',lines.length,'now',new Function(s+';return PLACES')().length);
