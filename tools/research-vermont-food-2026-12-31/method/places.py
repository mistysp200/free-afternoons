import json,subprocess,re,sys,sqlite3,math
sys.path.insert(0,'/home/claude/w/food');from fast import *
G=lambda b,p:json.loads(subprocess.check_output(['git','-C','/home/claude/free-afternoons','show',f'origin/research/{b}-dec-31:{p}']))
out=[];miss=[]
def add(p,co):
  ll=p.get('ll');how='pin'
  if not ll:
    ad=p.get('_address') or '';m=re.match(r'\s*(\d+)\w?\s+([^,]+)',ad);how=None
    if m:
      r=addr(m[1],m[2],p['t'])
      if r:ll=(r[0][7],r[0][8]);how='addr'
    if not ll:
      w=re.sub(r'\(.*?\)','',p['n']);r=names(w,p['t'])
      if r:ll=(r[0][8],r[0][9]);how='name'
    if not ll:ll=TC.get(nm(p['t'])) or TC.get(nm(ALI.get(p['t'],'')));how='town'
  if not ll:miss.append((p['n'],p['t']));return
  out.append([p['n'],p['t'],co,p.get('ty'),round(ll[0],5),round(ll[1],5),p.get('m','all'),how])
for co in 'addison bennington orange rutland windham windsor'.split():
  for p in G('vermont-south',f'tools/research-vermont-south-2026-12-31/{co}.json'):add(p,co.title())
for co in 'caledonia chittenden essex franklin grand-isle lamoille orleans washington'.split():
  for p in G('vermont-north',f'tools/research-vermont-north-2026-12-31/unchecked-{co}.json'):add(p,co.replace('-',' ').title())
from collections import Counter
print(len(out),Counter(o[2] for o in out),Counter(o[7] for o in out),miss)
json.dump(out,open('/home/claude/w/food/places.json','w'),ensure_ascii=False)
