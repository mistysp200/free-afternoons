import json,glob,re,sys,collections
sys.path.insert(0,'/home/claude/w');import find
V={};
for k in range(1,9):
  for x in json.load(open(f'/home/claude/w/check/V{k}.json')):V[x['n']]=x
A=[]
for f in sorted(glob.glob('/home/claude/w/out/*-new.json')):
  for p in json.load(open(f)):p['_batch']=f.split('/')[-1][:2];A.append(p)
ren={}
for p in A:
  x=V.get(p['n']);
  if not x:print('NO VERDICT',p['n']);continue
  p['_v']=x['v'];p['_why']=x.get('why')
  for a,b in (x.get('fix') or {}).items():
    if a=='ll':print('ll fix?',p['n'],b);continue
    if a=='n':ren[p['n']]=b
    if b is None:p.pop(a,None)
    else:p[a]=b
json.dump(A,open('/home/claude/w/merged.json','w'),ensure_ascii=False,indent=0)
print(len(A),collections.Counter(p['_v'] for p in A),'renamed',ren)
fk=collections.Counter(a for x in V.values() for a in (x.get('fix') or {}));print(fk)
