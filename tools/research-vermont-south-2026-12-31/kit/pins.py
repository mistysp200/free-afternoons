import json,glob,re,sys
sys.path.insert(0,'/home/claude/w');import find
n=0;out=[]
for f in sorted(glob.glob('/home/claude/w/out/*-new.json')):
  for p in json.load(open(f)):
    ad=p.get('_address') or '';m=re.search(r'\b(\d{1,5})\s+((?:[A-Z0-9][\w\'.]*\s?){1,5})',ad)
    if p.get('_coords'):ll=p['_coords']
    elif re.match(r'^[fa]\d+$',p.get('_pin_id') or ''):ll=find.row(p['_pin_id'])[2]
    else:out.append((9e9,p['n'],f[-11:],'NO PIN'));continue
    if not m:continue
    st=re.split(r',',ad[m.start():])[0];R=find.addr(st,p['_muni'],3)
    if not R:
      w=st.split();R=find.addr(' '.join(w[:3]),p['_muni'],3)
    if not R:continue
    r=R[0];num=int(re.match(r'\d+',st)[0]);rn=int(re.match(r'\d+',r[1] or '0')[0]);n+=1
    d=find.d(ll[0],ll[1],r[6],r[7])
    if d>250:out.append((round(d),p['n'],p['_batch'] if '_batch' in p else f.split('/')[-1][:2],p['_pin_id'],'approx' if p.get('_approx') else '',ad[:80],'-> nearest address a%d %s %s (%s)'%(r[0],r[1],r[2],'same number' if rn==num else 'number off')))
print('compared',n)
for o in sorted(out,key=lambda o:-o[0]):print(*o,sep=' | ')
