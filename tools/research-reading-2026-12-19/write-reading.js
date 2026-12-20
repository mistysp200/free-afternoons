// Writes <dir>/reading.js from a reviewed research file. Usage: node write-reading.js <region json> <site dir> "<column title>"
// Drops research-only fields (id, ev). Checks that every go/li place is a live listing.
const fs=require("fs"),path=require("path"),vm=require("vm");
const [src,dir,title]=process.argv.slice(2);
const items=JSON.parse(fs.readFileSync(src,"utf8"));
const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(dir,"places.js"),"utf8")+";window.P=PLACES",c);
const names=new Set(c.window.P.filter(p=>!p.gone&&!p.same).map(p=>p.n));
const bad=[];const keep=["k","t","m","art","img","now","b","li","nums","go","src"];
const out=items.map(r=>{const o={};for(const k of keep)if(r[k]!=null&&!(Array.isArray(r[k])&&!r[k].length))o[k]=r[k];
  for(const n of o.go||[])if(!names.has(n))bad.push(r.t+": "+n);
  for(const x of o.li||[])if(x[2]&&!names.has(x[2]))bad.push(r.t+": "+x[2]);
  if(!o.b&&!o.li&&!o.nums)bad.push(r.t+": no body");return o});
if(bad.length)throw new Error("Not live listings:\n"+bad.join("\n"));
const head=`/* The "${title}" reading column (desktop, beside Places). Drawn by index.html; written by
   tools/research-reading-2026-12-19/write-reading.js from the reviewed research file (sources checked on each page).
   items: {k kicker, t title, m months shown ("10-3", seasonal only), art scene (sun peak wave leaf snow stars bird flower),
   now (a line shown while m is current), b paragraphs, li [[name, rest of sentence, listed place or "", source]],
   nums [[number, label, source]], go [listed place names], src [sources for b]}. Facts only from official sources, in our own words. */\n`;
fs.writeFileSync(path.join(dir,"reading.js"),head+"window.READ="+JSON.stringify({title,items:out}).replace(/\},\{"k"/g,'},\n{"k"')+";\n");
console.log(`${dir}/reading.js: ${out.length} pieces`);
