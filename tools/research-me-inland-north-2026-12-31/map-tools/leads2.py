import duckdb,json,re,subprocess,math,os
c=duckdb.connect();P='/home/user/w/ov/'
live=json.loads(subprocess.check_output(['node','-e',"const r=require('/home/user/w/ref.js');console.log(JSON.stringify({P:r.P.map(p=>[p.n,p.t,p.ll,p.web||'']),T:r.T}))"]))
T=live['T'];L=live['P']
def D(a,b):
  k=math.pi/180;x=math.sin((b[0]-a[0])*k/2)**2+math.cos(a[0]*k)*math.cos(b[0]*k)*math.sin((b[1]-a[1])*k/2)**2;return 7918*math.asin(math.sqrt(x))
def near(ll):return min(T,key=lambda t:(t[2]-ll[0])**2+((t[3]-ll[1])*0.7)**2)
STOP=set("the of and at in a town maine park trail trails preserve area conservation community center library public memorial recreation".split())
def tok(s):return {w for w in re.sub(r"[^a-z0-9 ]"," ",s.lower().replace("'","")).split() if w not in STOP}
rows=[]
q=lambda f,w,x:c.execute(f"select names.primary,{x},(bbox.ymin+bbox.ymax)/2,(bbox.xmin+bbox.xmax)/2 from '{P}{f}.parquet' where {w}").fetchall()
for n,k,la,lo in q('lu',"names.primary is not null and class in ('nature_reserve','park','recreation_ground','playground','camp_site','winter_sports','stadium','garden','orchard','resort','theme_park','state_park','protected_landscape_seascape','track','hike','snow_park','marina')","class"):rows.append(('OSM '+k,n,la,lo,''))
for n,k,la,lo in q('inf',"names.primary is not null and class in ('viewpoint','boardwalk','observation','covered','camp_site','artwork','toilets')","class"):rows.append(('OSM '+k,n,la,lo,''))
for n,k,la,lo in q('land',"names.primary is not null and class in ('beach','cave_entrance')","class"):rows.append(('OSM '+k,n,la,lo,''))
KEEP="park historic_site museum library beach recreational_trail_or_path nature_reserve community_center sport_field campground fairgrounds skating_rink skate_park playground swimming_pool amusement_park amusement_attraction arcade waterfall dog_park movie_theater theatre_venue performing_arts_venue animal_attraction gaming_venue cultural_center zoo farmers_market lighthouse aquarium science_attraction planetarium garden fort monument public_plaza rural_attraction recreational_equipment_rental sports_and_recreation arts_and_crafts_space youth_organization sport_or_recreation_club stadium_arena national_park government_office farm".split()
for n,k,la,lo,w,a,cf,s in c.execute(f"select names.primary,basic_category,bbox.ymin,bbox.xmin,websites[1],addresses[1].freeform||', '||coalesce(addresses[1].locality,''),confidence,operating_status from '{P}pl.parquet' where names.primary is not null and coalesce(operating_status,'')<>'permanently_closed' and list_contains({KEEP},basic_category) and confidence>0.3").fetchall():
  if k=='farm' and not re.search(r'orchard|berr|pumpkin|maple|sugar|alpaca|goat|petting|corn|visit|tree farm|christmas|u-?pick',n,re.I):continue
  if k=='government_office' and not re.search(r'town of|city of|town office|recreation|municipal|parks',n,re.I):continue
  rows.append((k,n,la,lo,(w or '')+' | '+(a or '')))
out={}
for k,n,la,lo,x in rows:
  t=near((la,lo));m=''
  tk=tok(n)
  for p in L:
    if not p[2]:continue
    if abs(p[2][0]-la)>.06 or abs(p[2][1]-lo)>.08:continue
    d=D(p[2],(la,lo));pt=tok(p[0])
    if (tk and pt and len(tk&pt)>=min(len(tk),len(pt),2) and d<2.5):m='LIVE: '+p[0];break
    if d<.06:m='same spot as '+p[0]
  out.setdefault(t[1],{}).setdefault(t[0],{}).setdefault(re.sub(r'[^a-z0-9]','',n.lower()),(n,k,x,m,round(la,4),round(lo,4)))
os.makedirs('/home/user/w/leads',exist_ok=True)
for cty,ts in out.items():
  f=open(f'/home/user/w/leads/{cty}.md','w');n=0
  for t in sorted(ts):
    v=[z for z in ts[t].values() if not z[3].startswith('LIVE')]
    if not v:continue
    f.write(f'\n## {t}\n')
    for z in sorted(v,key=lambda z:z[1]):n+=1;f.write(f'- {z[0]} | {z[1]} | {z[2]} | {z[3]}\n')
  print(cty,n)
