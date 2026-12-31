import json,subprocess,math,re
E=json.loads(subprocess.check_output(['node','-e','const F={};new Function("window",require("fs").readFileSync("nh/eats.js","utf8"))(F);console.log(JSON.stringify(F.EATS.filter(e=>e.ll)))']))
S=json.load(open('/home/claude/w/food/standin.json'))
def D(a,b):
  k=math.pi/180;x=math.sin((b[0]-a[0])*k/2)**2+math.cos(a[0]*k)*math.cos(b[0]*k)*math.sin((b[1]-a[1])*k/2)**2;return 7918*math.asin(math.sqrt(x))
out=[]
for e in E:
  cov=[p[0]+' ('+p[1]+')' for p in S if D(p[4:],e['ll'])<=6]
  if cov:out.append(e);print(e['n'],'|',e['t'],e['ll'],e.get('pa'),'|',e['k'],'|',e.get('m'),'|',e['web'],'|',len(cov),cov[:3])
json.dump(out,open('/home/claude/w/food/nh-border.json','w'),indent=1)
