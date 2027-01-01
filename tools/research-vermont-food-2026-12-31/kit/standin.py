import sqlite3,json,math,re
from collections import Counter,defaultdict
c=sqlite3.connect('file:/home/claude/w/geo/vt.sqlite?mode=ro',uri=True)
def D(a,b):
  k=math.pi/180;x=math.sin((b[0]-a[0])*k/2)**2+math.cos(a[0]*k)*math.cos(b[0]*k)*math.sin((b[1]-a[1])*k/2)**2;return 7918*math.asin(math.sqrt(x))
R=c.execute("select src,name,sub,cls,town,county,lat,lon,extra from f where name is not null").fetchall()
P=[]
KIND={'library':'library','museum':'museum','amusement_park':'fun','animal_attraction':'fun','science_attraction':'museum','skating_rink':'rink','swimming_pool':'pool','movie_theater':'theater','amusement_attraction':'fun'}
for s,n,sub,cls,t,co,la,lo,ex in R:
  k=None
  if s=='place' and sub in KIND and float(cls)>=.75:k=KIND[sub]
  elif s=='building' and cls=='library':k='library'
  elif 'State Park' in n and s in('land_use',) and 'Camping Area' not in n:k='state park'
  elif s=='land_use' and cls=='winter_sports':k='ski'
  elif s=='land_use' and cls=='playground':k='playground'
  elif s=='land_use' and cls=='nature_reserve' and re.search(r'Town Forest|Nature|Audubon|Wildlife|Preserve|Natural Area',n):k='preserve'
  elif s=='land_use' and cls=='park' and re.search(r'Park|Green|Common|Beach',n):k='park'
  elif s=='land' and cls=='beach':k='beach'
  if k:P.append([n,t,co,k,round(la,5),round(lo,5)])
# landmark names families go to, looked up by name
W="""Shelburne Museum|Shelburne Farms|Ben & Jerry|ECHO, Leahy|Montshire|VINS|Vermont Institute of Natural Science|Billings Farm|Simon Pearce|Quechee Gorge|Fairbanks Museum|Vermont Teddy Bear|Santa's Land|Rock of Ages|Hope Cemetery|Morse Farm|Cabot|King Arthur|Lake Champlain Maritime|Morgan Horse|Killington|Pico Mountain|Okemo|Mount Snow|Stratton Mountain|Bromley|Magic Mountain|Smugglers|Jay Peak|Burke Mountain|Bolton Valley|Sugarbush|Mad River Glen|Saskadena|Middlebury Snow|Cochran|Northeast Slopes|Harrington Hill|Lyndon Outing|Hildene|Bread and Puppet|Dog Mountain|Dog Chapel|Great Vermont Corn Maze|Spirit in Motion|Von Trapp|Trapp Family|Texas Falls|Warren Falls|Bingham Falls|Moss Glen|Quechee|Lake Willoughby|Willoughby|Retreat Farm|Grafton Trails|Grafton Village|Nature Museum|Southern Vermont Natural|Emerald Lake|Merck Forest|Wilburton|New England Maple Museum|Vermont Marble|Wilson Castle|President Calvin Coolidge|Hubbardton Battlefield|Chimney Point|Justin Morrill|Old Stone House|Ethan Allen Homestead|Audubon|Adams Turkey|Craftsbury Outdoor|Kingdom Trails|Catamount|Rikert|Blueberry Hill|Mountain Top|Rochester|Living Memorial"""
rx=re.compile('|'.join(W.split('|')),re.I)
OKs={'place'};SUB={'museum','historic_site','park','amusement_park','farm','sport_or_fitness_facility','sports_and_recreation','ski_resort','resort','art_gallery','nature_reserve','animal_attraction','science_attraction','library'}
for s,n,sub,cls,t,co,la,lo,ex in R:
  if rx.search(n) and s=='place' and (sub in SUB) and float(cls)>=.8:P.append([n,t,co,'landmark',round(la,5),round(lo,5)])
out=[]
for p in P:
  if re.search(r'Ski Trail|Prison|Correction|Law Lib|Medical|School|Elementary|Hotel|Inn\b|LLC|Condo',p[0]):continue
  if any(o[0]==p[0] and D(o[4:],p[4:])<3 or D(o[4:],p[4:])<.12 for o in out if abs(o[4]-p[4])<.05):continue
  out.append(p)
json.dump(out,open('/home/claude/w/food/standin.json','w'))
print(len(out),Counter(p[2] for p in out),Counter(p[3] for p in out))
# eateries
ES={'restaurant','casual_eatery','coffee_shop','cafe','food_truck_stand','bakery','food_and_beverage_store','food_service','food_and_drink','fast_food_restaurant','convenience_store','farmers_market'}
print(Counter(r[2] for r in R if r[0]=='place' and re.search(r'cafe|bak|diner|creemee|deli|ice cream|pizza|general store|country store|market',r[1],re.I)).most_common(20))
BAD=re.compile(r"\b(bar|pub|tavern|lounge|brew|brewery|brewing|taproom|wine|vineyard|winery|cocktail|sushi|distill|cannabis|liquor|mcdonald|burger king|subway|dunkin|domino|wendy|taco bell|kfc|applebee|starbucks|panera|five guys|chipotle|ihop|denny|99 rest|texas road|olive g|pizza hut|papa john|little caesar|jersey mike|jiffy|maplefields|circle k|cumberland|stewart's|dollar|hannaford|shaw|price chopper|aldi|catering|vending|hospital|smoke|vape|sandri|mobil|irving|sunoco|shell|citgo)\b",re.I)
G=defaultdict(list)
for s,n,sub,cls,t,co,la,lo,ex in R:
  if s!='place' or sub not in ES|{'farm','specialty_store'} :continue
  if sub in('farm','specialty_store','convenience_store','food_and_beverage_store','farmers_market') and not re.search(r'cafe|café|bak|diner|creemee|deli\b|ice cream|pizza|general|country store|store|kitchen|market|farm stand|co-op|coop|maple|sugar|dairy|bagel|donut|doughnut',n,re.I):continue
  if BAD.search(n) or float(cls)<.6:continue
  e=json.loads(ex)
  cov=[p for p in out if D(p[4:],(la,lo))<=6]
  G[co].append((len(cov),n,sub,t,e[0],e[2] if e[2] else '',float(cls),la,lo))
for co,v in G.items():
  byt=defaultdict(list)
  for x in v:byt[x[3]].append(x)
  with open('/home/claude/w/food/leads-%s.md'%co.replace(' ','-'),'w') as o:
    o.write(f"# {co} County: likely family places by town, then eateries on open map data (LEADS ONLY)\n\n## Likely family places\n")
    pt=defaultdict(list)
    for p in out:
      if p[2]==co:pt[p[1]].append(p)
    for t,ps in sorted(pt.items(),key=lambda z:-len(z[1])):o.write(f"- {t}: "+'; '.join(f"{p[0]} ({p[3]})" for p in ps[:22])+'\n')
    for t,xs in sorted(byt.items(),key=lambda z:-max(x[0] for x in z[1])):
      o.write(f"\n## {t} (up to {max(x[0] for x in xs)} places within 6 mi)\n")
      seen=set()
      for x in sorted(xs,key=lambda x:-x[6]):
        if x[1].lower() in seen:continue
        seen.add(x[1].lower());o.write(f"- {x[1]} | {x[2]} | {x[4]} | {x[5]} | {x[7]:.4f},{x[8]:.4f}\n")
        if len(seen)>=28:break
