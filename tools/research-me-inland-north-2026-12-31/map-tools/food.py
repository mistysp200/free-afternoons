import duckdb,json,subprocess,math
c=duckdb.connect();P='/home/user/w/ov/'
r=json.loads(subprocess.check_output(['node','-e',"const r=require('/home/user/w/ref.js');console.log(JSON.stringify({P:r.P.filter(p=>p.ll&&!p.same).map(p=>[p.n,p.t,p.ll,r.cty(p),p.m]),F:r.F.filter(f=>f.ll).map(f=>[f.n,f.ll,f.m])}))"]))
def D(a,b):
  k=math.pi/180;x=math.sin((b[0]-a[0])*k/2)**2+math.cos(a[0]*k)*math.cos(b[0]*k)*math.sin((b[1]-a[1])*k/2)**2;return 7918*math.asin(math.sqrt(x))
far=[p for p in r['P'] if min(D(p[2],f[1]) for f in r['F'])>6]
E=c.execute(f"""select names.primary,basic_category,bbox.ymin,bbox.xmin,websites[1],addresses[1].freeform||', '||coalesce(addresses[1].locality,''),confidence,operating_status,phones[1] from '{P}pl.parquet' where basic_category in ('restaurant','casual_eatery','coffee_shop','cafe','fast_food_restaurant','food_truck_stand','smoothie_juice_bar','bakery','convenience_store','food_and_beverage_store','food_service','food_and_drink','bar') and coalesce(operating_status,'')<>'permanently_closed' and names.primary is not null and confidence>0.4""").fetchall()
near=[]
for e in E:
  cov=[p for p in far if D(p[2],(e[2],e[3]))<=6]
  if cov:near.append((len(cov),e,cov))
near.sort(key=lambda z:-z[0])
o=open('/home/user/w/inv/food-leads.md','w')
from collections import defaultdict
G=defaultdict(list)
for n,e,cov in near:
  t=(e[5] or '?').split(',')[-1].strip() or '?'
  G[t].append((n,e,cov))
for t,v in sorted(G.items(),key=lambda z:-max(x[0] for x in z[1])):
  o.write(f"\n## {t}: could cover {', '.join(sorted({p[0]+' ('+p[3]+', '+p[4]+')' for _,_,c2 in v for p in c2}))}\n")
  for n,e,_ in v[:25]:o.write(f"- {e[0]} | {e[1]} | {e[5]} | {e[4] or ''} | {e[8] or ''} | covers {n} | conf {e[6]:.2f} {e[7] or ''}\n")
bare=[p for p in far if not any(p in cov for _,_,cov in near)]
print(len(far),len(near),len(bare));from collections import Counter;print(Counter(p[3] for p in far));print(Counter(p[3] for p in bare))
o.write('\n## Nothing mapped within 6 miles\n'+'\n'.join(f"- {p[0]} ({p[1]}, {p[3]})" for p in bare))
