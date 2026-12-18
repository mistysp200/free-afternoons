/* Usage: node grab.js <url> [--all]. Fetches a page, strips markup, prints only the sentences about holidays, Dec 24/25/31, Jan 1,
   closures and hours, plus links whose text or address mentions holiday/hours/closure/schedule. --all prints the whole text (first 6000 chars). */
const [url,flag]=process.argv.slice(2);
const KW=/holiday|christmas|new year|boxing|dec(ember|\.)?\s*(2[0-9]|3[01])|jan(uary|\.)?\s*[1-3]\b|statutory|stat\b|closed|closure|early close|reduced hours|special hours|hours of operation/i;
(async()=>{
  let html;
  try{const r=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0 (compatible; FreeAfternoonsHoursCheck)'},redirect:'follow',signal:AbortSignal.timeout(25000)});
    console.log('STATUS',r.status,r.url);const ct=r.headers.get('content-type')||'';
    if(/pdf/.test(ct)){const b=Buffer.from(await r.arrayBuffer()),f=require('os').tmpdir()+'/grab-'+Date.now()+'.pdf';require('fs').writeFileSync(f,b);
      const t=require('child_process').spawnSync('C:/Program Files/Git/ucrt64/bin/pdftotext.exe',[f,'-']).stdout.toString();html=t}
    else html=await r.text();
    if(!r.ok&&r.status!==200){console.log('FETCH_FAILED_STATUS',r.status);}}
  catch(e){console.log('FETCH_ERROR',e.message);process.exit(0)}
  const links=[...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(m=>[m[1],m[2].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()])
    .filter(([h,t])=>/holiday|hours|closure|schedule|calendar|visit/i.test(h+' '+t)).slice(0,25);
  const text=html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi,' ').replace(/<br\s*\/?>|<\/(p|li|div|h\d|tr|td)>/gi,'\n').replace(/<[^>]+>/g,' ')
    .replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#8211;|&ndash;/g,'–').replace(/&#8217;|&rsquo;/g,"'").replace(/[ \t]+/g,' ');
  if(flag==='--all'){console.log(text.replace(/\n\s*\n+/g,'\n').slice(0,6000));}
  else{const seen=new Set();for(const line of text.split(/\n+|(?<=[.!?])\s+/)){const l=line.trim();if(l.length<6||l.length>400||!KW.test(l)||seen.has(l))continue;seen.add(l);console.log('•',l)}}
  console.log('--LINKS');links.forEach(([h,t])=>console.log(t.slice(0,60),'=>',h.slice(0,160)));
})();
