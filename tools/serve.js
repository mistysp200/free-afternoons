// tiny static server for the local preview: node tools/serve.js . 8766  (stop it when done)
const http=require("http"),fs=require("fs"),path=require("path");const root=path.resolve(process.argv[2]),port=+process.argv[3]||8766;
const T={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css",".svg":"image/svg+xml",".jpg":"image/jpeg",".png":"image/png",".webp":"image/webp",".webmanifest":"application/manifest+json",".json":"application/json",".woff2":"font/woff2"};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split("?")[0]);if(p.endsWith("/"))p+="index.html";let f=path.join(root,p);if(!path.extname(f)&&fs.existsSync(f+".html"))f+=".html"; /* like GitHub Pages: /homeschool serves homeschool.html */
 if(!f.startsWith(root)||/[\\/](supabase|\.git)([\\/]|$)/.test(f)){r.writeHead(403);return r.end()}
 fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end("not found")}r.writeHead(200,{"Content-Type":T[path.extname(f)]||"application/octet-stream","Cache-Control":"no-store"});r.end(b)})}).listen(port,"127.0.0.1",()=>console.log("serving on "+port));
