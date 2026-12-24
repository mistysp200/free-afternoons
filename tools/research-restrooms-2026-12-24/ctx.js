// Lines around each match: node ctx.js url regex before after [max]
const path=require("path");const {read}=require(path.join(__dirname,"..","read-page.js"));
(async()=>{const [u,re,b,a,max]=process.argv.slice(2);const r=await read(u);console.log("=== "+u,r.status,r.skipped||"");const L=r.text.split("\n").filter(x=>x.trim());const R=new RegExp(re,"i");let n=0;for(let i=0;i<L.length&&n<(+max||2);i++)if(R.test(L[i])){n++;console.log(L.slice(Math.max(0,i-(+b)),i+(+a)+1).join(" | ").slice(0,1100));i+=+a}})();
