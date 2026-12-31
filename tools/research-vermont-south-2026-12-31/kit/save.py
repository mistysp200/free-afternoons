import sys,json,glob,collections,re
sys.path.insert(0,'/home/claude/w');import find
D='/home/claude/free-afternoons/tools/research-vermont-south-2026-12-31/';C=collections.defaultdict(list);far=[];st=collections.Counter()
for f in sorted(glob.glob('/home/claude/w/out/*-new.json')):
  for p in json.load(open(f)):
    p['_batch']=f.split('/')[-1][:-9];p['_checked2']='NOT YET: read once only'
    src=None
    if p.get('_coords'):ll=p['_coords'];src='official page'
    elif re.match(r'^[fa]\d+$',p.get('_pin_id') or ''):
      t,r,ll=find.row(p['_pin_id']);src=('OpenStreetMap/Overture row "%s" (%s)'%(r[2],r[1])) if t=='f' else 'official address %s %s, %s'%(r[1],r[2],r[3]);tw=r[5] if t=='f' else r[3]
      if tw!=p['_muni']:far.append((p['n'],'pin row is in '+tw+', card says '+p['_muni']))
    else:ll=None
    if ll:p['ll']=[round(float(ll[0]),5),round(float(ll[1]),5)];p['_pin_src']=src
    if p.get('_approx'):p['pa']=1
    st['approx' if p.get('_approx') else 'exact' if ll else 'none']+=1;C[p['_county']].append(p)
for c,a in C.items():
  a.sort(key=lambda p:(-(p.get('_strength') or 0),p['n']));open(D+c.lower()+'.json','w').write('[\n'+',\n'.join(json.dumps(p,ensure_ascii=False) for p in a)+'\n]\n')
print({c:(len(a),collections.Counter(p['ty'] for p in a).most_common()) for c,a in C.items()},st);print(*far,sep='\n')
