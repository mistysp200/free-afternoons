import json,glob,math,sys,re
W='/home/claude/w/food/'
P=json.load(open(W+'places.json'))
def D(a,b):
  k=math.pi/180;x=math.sin((b[0]-a[0])*k/2)**2+math.cos(a[0]*k)*math.cos(b[0]*k)*math.sin((b[1]-a[1])*k/2)**2;return 7918*math.asin(math.sqrt(x))
def op(m,M):
  if not m or m=='all' or not M:return True
  q=re.match(r'(\d+)-(\d+)',m)
  if not q:return True
  a,b=map(int,q.groups());return a<=M<=b if a<=b else M>=a or M<=b
F=[[e['n'],e['ll'],e.get('m')] for e in json.load(open(W+'nh-border.json'))]
for f in glob.glob(W+'out/*.json'):
  for e in json.load(open(f))['picks']:
    if e.get('near'):F.append([e['n'],e.get('ll') or e['near'],e.get('m')])
if __name__=='__main__':
  from collections import Counter,defaultdict
  print('picks',len(F))
  for M in (0,1,7):
    for r in (6,8):
      b=[p for p in P if (not M or op(p[6],M)) and not any(op(f[2],M) and D(p[4:6],f[1])<=r for f in F)]
      print('month',M,'within',r,':',len(b),dict(Counter(p[2] for p in b)))
  for co in sys.argv[1:]:
    for M in (1,7):
      g=defaultdict(list)
      for p in P:
        if p[2]==co and op(p[6],M) and not any(op(f[2],M) and D(p[4:6],f[1])<=6 for f in F):g[p[1]].append(p[0])
      print(co,'January' if M==1 else 'July',dict(g))
