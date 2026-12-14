/* Named features near a point (Overpass mirror), for hand-picking a pin. Usage: node tools/ab-near.js "label" lat lon [radius_m] */
"use strict";
const https=require("https");
const [,, label, lat, lon, rad]=process.argv;const R=rad||700;
const q=`[out:json][timeout:40];(nwr(around:${R},${lat},${lon})["name"]["leisure"~"park|playground|pitch|skate_park|water_park|common|picnic_site|nature_reserve|track|ice_rink|swimming_pool|sports_centre|stadium|recreation_ground"];nwr(around:${R},${lat},${lon})["name"]["amenity"~"library|community_centre|marketplace|theatre|arts_centre|parking|place_of_worship|school|townhall"];nwr(around:${R},${lat},${lon})["name"]["tourism"~"museum|attraction|picnic_site|information|gallery"];nwr(around:${R},${lat},${lon})["leisure"="playground"];nwr(around:${R},${lat},${lon})["amenity"="parking"]["name"~"."];nwr(around:${R},${lat},${lon})["amenity"="marketplace"];);out tags center 60;`;
const km=(a,b)=>{const d=Math.PI/180,x=(b[0]-a[0])*d,y=(b[1]-a[1])*d*Math.cos(a[0]*d);return Math.sqrt(x*x+y*y)*6371};
const body="data="+encodeURIComponent(q);
const req=https.request("https://maps.mail.ru/osm/tools/overpass/api/interpreter",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded","Content-Length":Buffer.byteLength(body),"User-Agent":"freeafternoons-pin-lookup/1.0"}},r=>{let b="";r.on("data",d=>b+=d);r.on("end",()=>{try{const j=JSON.parse(b);console.log("== "+label+" ("+lat+","+lon+") "+j.elements.length);
 for(const e of j.elements){const c=e.center||{lat:e.lat,lon:e.lon};if(!c)continue;const t=e.tags;console.log("  "+e.type[0]+"/"+e.id+" "+(t.leisure||t.amenity||t.tourism)+" \""+(t.name||"")+"\" "+(+c.lat).toFixed(5)+","+(+c.lon).toFixed(5)+" "+(km([+lat,+lon],[c.lat,c.lon])*1000).toFixed(0)+"m"+(t["addr:housenumber"]?" #"+t["addr:housenumber"]+" "+(t["addr:street"]||""):""))}}catch(e){console.log("ERR "+label+" "+b.slice(0,120))}})});
req.on("error",e=>console.log("ERR",e.message));req.write(body);req.end();
