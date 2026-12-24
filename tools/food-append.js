// node tools/food-append.js eats.js new.json : appends verified picks (with ll) before the closing ]; in the region's eats.js
const fs=require("fs");const [f,nf]=process.argv.slice(2);const L=JSON.parse(fs.readFileSync(nf,"utf8")).filter(e=>e.ll&&!e.drop);
let s=fs.readFileSync(f,"utf8");const W={};new Function("window",s)(W);const have=new Set(W.EATS.map(e=>e.n+"|"+e.t));
const q=v=>JSON.stringify(v);const rows=L.filter(e=>!have.has(e.n+"|"+e.t)).map(e=>`{n:${q(e.n)},t:${q(e.t)},ll:[${e.ll[0]},${e.ll[1]}],${e.pa?"pa:1,":""}k:${q(e.k)},w:${q(e.w)}${e.m?`,m:${q(e.m)}`:""},web:${q(e.web)}}`);
/* append after the last row, or into an empty list; stop if neither shape is there */
const t=W.EATS.length?s.replace(/\}\s*\n\];\s*$/,"},\n"+rows.join(",\n")+"\n];\n"):s.replace(/\[\s*\];\s*$/,"[\n"+rows.join(",\n")+"\n];\n");
if(rows.length&&t===s)throw new Error("could not find the end of the EATS list in "+f);s=t;fs.writeFileSync(f,s);console.log("added",rows.length,"to",f);
