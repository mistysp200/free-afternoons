# fast lookups over the Vermont map data: everything normalised once into dicts
import sqlite3,re,math,pickle,os
from collections import defaultdict
SF={'st':'street','rd':'road','ave':'avenue','ln':'lane','dr':'drive','rte':'route','rt':'route','hwy':'highway','ct':'court','pl':'place','sq':'square','ter':'terrace','n':'north','s':'south','e':'east','w':'west','mt':'mount','mtn':'mountain','cir':'circle','blvd':'boulevard','pkwy':'parkway','ext':'extension'}
def nm(s):
  s=re.sub(r'^St\.? (?=[JAG])','Saint ',s or '')
  return ' '.join(SF.get(w,w) for w in re.sub(r"[^a-z0-9 ]+",' ',(s or '').lower().replace("'",'').replace('’','').replace('é','e')).split())
def sk(s):
  s=re.sub(r'\b(us|vt|vermont|state|route|highway|road)\b ?','',nm(s)).strip()
  return s
C='/home/claude/w/geo/fast.pkl'
if os.path.exists(C):A,F,TC=pickle.load(open(C,'rb'))
else:
  c=sqlite3.connect('file:/home/claude/w/geo/vt.sqlite?mode=ro',uri=True)
  A=defaultdict(list);S=defaultdict(lambda:[0,0,0]);F=[]
  for i,n,s,t,pc,z,la,lo in c.execute("select rowid,num,street,town,pc,zip,lat,lon from a"):
    m=re.match(r'\d+',n or '');k=int(m[0]) if m else 0
    A[k].append((i,n,s,sk(s),t,pc,z,la,lo))
    for q in {nm(t),nm(pc)}:
      x=S[q];x[0]+=1;x[1]+=la;x[2]+=lo
  TC={k:(v[1]/v[0],v[2]/v[0]) for k,v in S.items() if v[0]}
  for r in c.execute("select rowid,src,name,sub,cls,town,county,lat,lon,wm,hm,extra from f"):F.append((nm(r[2]),)+r)
  A=dict(A);pickle.dump((A,F,TC),open(C,'wb'))
def addr(num,street,town=None,z=None):
  r=_addr(num,street,town,z)
  if not r and town in ALI:r=_addr(num,street,ALI[town],z)
  return r
def _addr(num,street,town=None,z=None):
  k=sk(street);r=[x for x in A.get(int(num),[]) if x[3]==k]
  if not r:r=[x for x in A.get(int(num),[]) if k and (k in x[3] or (x[3] and x[3] in k))]
  if town:
    t=nm(town);q=[x for x in r if t and (t in nm(x[4]) or t in nm(x[5]) or nm(x[4]) in t or nm(x[5])in t)];r=q or ([x for x in r if x[6]==z] if z else [])
  return r
def names(q,town=None):
  r=_names(q,town)
  if not r and town in ALI:r=_names(q,ALI[town])
  return r
def _names(q,town=None):
  w=[x for x in nm(q).split() if x not in('the','of','and','at')]
  r=[f for f in F if all(x in f[0] for x in w)]
  if town:
    t=nm(town);r=[f for f in r if t in nm(f[6]) or nm(f[6]) in t]
  return sorted(r,key=lambda f:len(f[0]))
def D(a,b):
  k=math.pi/180;x=math.sin((b[0]-a[0])*k/2)**2+math.cos(a[0]*k)*math.cos(b[0]*k)*math.sin((b[1]-a[1])*k/2)**2;return 7918*math.asin(math.sqrt(x))

ALI={'Lyndonville':'Lyndon','East Burke':'Burke','West Burke':'Burke','West Danville':'Danville','Island Pond':'Brighton','St. Albans':'Saint Albans City','Enosburg Falls':'Enosburgh','Jeffersonville':'Cambridge','Morrisville':'Morristown','Greensboro Bend':'Greensboro','East Barre':'Barre Town','Quechee':'Hartford','White River Junction':'Hartford','Wilder':'Hartford','Bellows Falls':'Rockingham','Saxtons River':'Rockingham','Brownsville':'West Windsor','Ascutney':'Weathersfield','Proctorsville':'Cavendish','South Royalton':'Royalton','Bondville':'Winhall','West Dover':'Dover','Wells River':'Newbury','Orleans':'Barton','Waterbury Center':'Waterbury','Essex Junction':'Essex','Wilder':'Hartford','North Bennington':'Bennington','South Londonderry':'Londonderry'}
