/* Finds unused functions, style rules and element ids in a page. Usage: node tools/dead-code.js index.html */
const fs=require('fs');const H=fs.readFileSync(process.argv[2],'utf8');
const S=H.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)[1];
const css=H.match(/<style>([\s\S]*?)<\/style>/)[1];
const markup=H.replace(/<style>[\s\S]*?<\/style>/,'').replace(/<script>[\s\S]*?<\/script>\s*<\/body>/,'');
const esc=s=>s.replace(/[$]/g,'\\$');
const count=(txt,n)=>(txt.match(new RegExp('(?<![\\w$.])'+esc(n)+'(?![\\w$])','g'))||[]).length;
const names=[...new Set([...S.matchAll(/function\s+([A-Za-z_$][\w$]*)\s*\(/g)].map(m=>m[1])
  .concat([...S.matchAll(/(?:const|let)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[\w$]+)\s*=>/g)].map(m=>m[1])))];
console.log('functions used only where declared:',names.filter(n=>count(S,n)+count(markup,n)<2).join(', ')||'none');
const all=markup+S;
const cls=[...new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m=>m[1]))].filter(c=>!/^leaflet/.test(c)&&!/^\d/.test(c));
const used=c=>new RegExp('(^|[^\\w-])'+c+'($|[^\\w-])').test(all);
const dyn=c=>/^st-|^pt-/.test(c);
console.log('css classes never used:',cls.filter(c=>!used(c)&&!dyn(c)).join(', ')||'none');
const ids=[...markup.matchAll(/\bid="([\w-]+)"/g)].map(m=>m[1]);
console.log('ids never referenced:',ids.filter(i=>!S.includes('#'+i)&&!S.includes('"'+i+'"')&&!S.includes("'"+i+"'")&&!css.includes('#'+i)&&(markup.split(i).length-1)<2).join(', ')||'none');
