/* Set one field on existing places, matched by name and town. Usage: node tools/set-field.js <dir> <field> values.json
   values.json: [{"n":"Place name","t":"Town","v":value}, ...]; v null removes the field. The field goes in its place in the key order
   (the same order as add-places.js). Refuses names it can't find, and checks that nothing else on any line changed. Then run check.js. */
const fs=require('fs'),path=require('path');const[dir,field,vf]=process.argv.slice(2);
const K=['n','t','st','ll','pa','ty','tp','cs','kc','ac','ct','hs','h','cx','m','hy','s','f','cr','pk','pkm','ed','tip','wg','wt','dy','hu','ag','vt','ts','surf','hsp','sp','xc','xv','rec','xt','res','dl','dg','web','src','checked'];
if(!K.includes(field))throw 'unknown field '+field;
const file=path.join(dir,'places.js'),load=s=>new Function(s+';return PLACES')();let s=fs.readFileSync(file,'utf8');const before=load(s);
const vals=JSON.parse(fs.readFileSync(vf,'utf8'));let lines=s.split('\n'),done=0,miss=[];
/* The field's current ",key:value" text on a line, with nested lists measured bracket by bracket (strings skipped). */
const curVal=(l,f)=>{const st=l.indexOf(','+f+':');if(st<0)return null;let i=st+f.length+2;const c=l[i];
  if(c==='"'){i++;while(l[i]!=='"')i+=l[i]==='\\'?2:1;return [l.slice(st,i+1)]}
  if(c==='['){let d=0;for(;i<l.length;i++){const ch=l[i];if(ch==='"'){i++;while(l[i]!=='"')i+=l[i]==='\\'?2:1}else if(ch==='[')d++;else if(ch===']'&&!--d)return [l.slice(st,i+1)]}throw 'unclosed '+f}
  const m=l.slice(i).match(/^-?[\d.]+/);return m?[l.slice(st,i+m[0].length)]:null};
const after=K.slice(K.indexOf(field)+1);
for(const r of vals){const idx=before.findIndex(p=>p.n===r.n&&p.t===r.t&&!p.same&&!p.gone);if(idx<0){miss.push(r.n+' ('+r.t+')');continue}
  const li=lines.findIndex(l=>l.startsWith('{n:'+JSON.stringify(r.n)+',')&&l.includes(',t:'+JSON.stringify(r.t)+','));if(li<0){miss.push(r.n+' (line)');continue}
  let l=lines[li];const kv=field+':'+JSON.stringify(r.v);
  const cur=curVal(l,field);
  if(cur)l=r.v==null?l.replace(cur[0],''):l.replace(cur[0],()=>','+kv);
  else if(r.v!=null){let pos=-1;for(const k of after){const m=l.indexOf(','+k+':');if(m>=0&&(pos<0||m<pos))pos=m}
    l=pos<0?l.replace(/\}(,?)\s*$/,(_,c)=>','+kv+'}'+c):l.slice(0,pos)+','+kv+l.slice(pos)}
  lines[li]=l;done++}
if(miss.length){console.error('not found:\n'+miss.join('\n'));process.exit(1)}
const out=lines.join('\n'),aft=load(out);if(aft.length!==before.length)throw 'count changed';
const want=new Map(vals.map(r=>[r.n+'|'+r.t,r.v]));
aft.forEach((p,i)=>{const o={...before[i]},k=p.n+'|'+p.t;if(want.has(k)&&!o.same&&!o.gone){const v=want.get(k);if(v==null)delete o[field];else o[field]=v}
  if(JSON.stringify(Object.keys(o).sort().map(x=>[x,o[x]]))!==JSON.stringify(Object.keys(p).sort().map(x=>[x,p[x]])))throw 'line changed unexpectedly: '+p.n});
fs.writeFileSync(file,out);console.log(dir+': '+field+' set on '+done);
