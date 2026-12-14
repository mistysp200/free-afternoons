// node tools/food-near.js osm.json lat lng [radiusMi] : family-kind candidates near a point
const fs=require("fs");const [f,la,ln,r0]=process.argv.slice(2);const R=+r0||4;
const mi=(a,b)=>{const r=Math.PI/180,dl=(b[0]-a[0])*r,dg=(b[1]-a[1])*r,x=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dg/2)**2;return 7917.6*Math.asin(Math.sqrt(x))};
const BAD=/\b(bar|pub|tavern|lounge|saloon|brew|brewing|taproom|wine|cocktail|steakhouse|sushi|bistro|casino|liquor|cannabis|hookah)\b/i;
JSON.parse(fs.readFileSync(f,"utf8")).elements.map(e=>{const t=e.tags||{};return{t,ll:e.lat!=null?[e.lat,e.lon]:e.center?[e.center.lat,e.center.lon]:null}})
.filter(c=>c.t.name&&c.ll&&!c.t.brand&&!BAD.test(c.t.name)).map(c=>({...c,d:mi([+la,+ln],c.ll)})).filter(c=>c.d<=R).sort((a,b)=>a.d-b.d).slice(0,14)
.forEach(c=>console.log(c.d.toFixed(1),"|",c.t.name,"|",c.t.cuisine||c.t.amenity||c.t.shop,"|",c.t.website,"|",[c.t["addr:housenumber"],c.t["addr:street"],c.t["addr:city"]].filter(Boolean).join(" ")));
