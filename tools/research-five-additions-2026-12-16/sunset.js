// Sunset for a pin and a date, no network. NOAA's solar equations (General Solar Position Calculations).
// Returns a Date (UTC instant) or null in polar day/night. Good to about a minute at these latitudes.
function sunsetUTC(lat,lon,y,m,d){
  const rad=Math.PI/180,N=Math.floor((Date.UTC(y,m-1,d)-Date.UTC(y,0,0))/864e5);
  const g=2*Math.PI/365*(N-1+0.5);
  const eq=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
  const dec=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
  const c=(Math.cos(90.833*rad)-Math.sin(lat*rad)*Math.sin(dec))/(Math.cos(lat*rad)*Math.cos(dec));
  if(c<-1||c>1)return null;
  const ha=Math.acos(c)/rad;                  // degrees
  const min=720-4*(lon-ha)-eq;                // minutes after 00:00 UTC
  return new Date(Date.UTC(y,m-1,d)+min*6e4);
}
if(require.main===module){const f=(dt,tz)=>dt.toLocaleTimeString('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit'});
 for(const[n,la,lo,tz]of[['Portland ME',43.6591,-70.2568,'America/New_York'],['Kinnelon NJ',41.0018,-74.3671,'America/New_York'],['Red Deer AB',52.2681,-113.8112,'America/Edmonton']])
  console.log(n,'Dec 16:',f(sunsetUTC(la,lo,2026,12,16),tz),' Jun 21:',f(sunsetUTC(la,lo,2027,6,21),tz),' Mar 14 (after clocks change):',f(sunsetUTC(la,lo,2027,3,14),tz));}
module.exports={sunsetUTC};
