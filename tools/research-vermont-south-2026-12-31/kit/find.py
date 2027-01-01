#!/usr/bin/env python3
"""find.py n "words" [town|-] [more words]  : named map features (OpenStreetMap, Overture). find.py a "12 Main St" town : official addresses.
find.py near <id> [metres] : what is around a row. find.py id <id> : one row."""
import sqlite3,sys,re,math
c=sqlite3.connect('file:/home/claude/w/geo/vt.sqlite?mode=ro',uri=True)
SF={'st':'street','rd':'road','ave':'avenue','ln':'lane','dr':'drive','rte':'route','rt':'route','hwy':'highway','ct':'court','pl':'place','sq':'square','ter':'terrace','n':'north','s':'south','e':'east','w':'west','mt':'mount','mtn':'mountain','cir':'circle','blvd':'boulevard','pkwy':'parkway','ext':'extension'}
def nm(s):return ' '.join(SF.get(w,w) for w in re.sub(r"[^a-z0-9 ]+",' ',(s or '').lower().replace("'",'')).split())
c.create_function('nm',1,nm)
F='select rowid,src,name,sub,cls,town,county,lat,lon,wm,hm,extra from f';A='select rowid,num,street,town,pc,zip,lat,lon,county from a'
def pf(r):return f"f{r[0]} | {r[1]} | {r[2]} | {r[3]}/{r[4]} | {r[5]}, {r[6]} | {r[7]:.5f},{r[8]:.5f} | {r[9]}x{r[10]}m {r[11]}"
def pa(r):return f"a{r[0]} | {r[1]} {r[2]} | {r[3]} ({r[4]} {r[5]}), {r[8]} | {r[6]:.5f},{r[7]:.5f}"
def d(a,b,x,y):return math.hypot((a-x)*111200,(b-y)*111200*math.cos(math.radians(a)))
def row(i):
  t='f' if i[0]=='f' else 'a';r=c.execute((F if t=='f' else A)+' where rowid=?',(int(i[1:]),)).fetchone();return t,r,(r[7],r[8]) if t=='f' else (r[6],r[7])
def names(q,town=None,lim=25):
  w=[x for x in nm(q).split() if x not in('the','of','and','at')];sql=F+' where '+' and '.join("nm(name) like ?" for _ in w);a=['%'+x+'%' for x in w]
  if town and town!='-':sql+=' and nm(town) like ?';a.append('%'+nm(town)+'%')
  return sorted(c.execute(sql,a).fetchall(),key=lambda r:(len(r[2]),{'land_use':0,'building':1,'place':2,'infrastructure':3,'land':4,'water':5,'segment':6}[r[1]]))[:lim]
def addr(q,town=None,lim=12):
  m=re.match(r'\s*(\d+)\w?\s+(.*)',q);num=int(m[1]) if m else None;st=nm(m[2] if m else q);st=re.sub(r'\b(us|vt|vermont|state)\b ?','',st).strip()
  sql=A+" where nm(street) like ?";a=['%'+st+'%']
  if town and town!='-':sql+=' and (nm(town) like ? or nm(pc) like ?)';a+=['%'+nm(town)+'%']*2
  R=c.execute(sql,a).fetchall()
  def k(r):
    n=re.match(r'\d+',r[1] or '');return (abs(int(n[0])-num) if n and num else 0)
  return sorted(R,key=k)[:lim]
if __name__=='__main__':
  v=sys.argv[1:]
  if not v:print(__doc__)
  elif v[0]=='n':[print(pf(r)) for r in names(v[1],v[2] if len(v)>2 else None)]
  elif v[0]=='a':[print(pa(r)) for r in addr(v[1],v[2] if len(v)>2 else None)]
  elif v[0]=='id':
    t,r,p=row(v[1]);print((pf if t=='f' else pa)(r))
  elif v[0]=='near':
    t,r,(y,x)=row(v[1]);m=float(v[2]) if len(v)>2 else 250;dy=m/111200;dx=dy/math.cos(math.radians(y))
    R=[(d(y,x,q[7],q[8]),q) for q in c.execute(F+' where lat between ? and ? and lon between ? and ?',(y-dy,y+dy,x-dx,x+dx))];R=[q for q in sorted(R,key=lambda z:z[0]) if q[0]<=m][:30];[print('%dm'%a,pf(q)) for a,q in R]
    B=[(d(y,x,q[6],q[7]),q) for q in c.execute(A+' where lat between ? and ? and lon between ? and ?',(y-dy,y+dy,x-dx,x+dx))];[print('%dm'%a,pa(q)) for a,q in sorted(B,key=lambda z:z[0])[:3]]
