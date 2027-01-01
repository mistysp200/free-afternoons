import json,re,sys,collections,subprocess,glob
sys.path.insert(0,'/home/claude/w');import find
D='/home/claude/free-afternoons/tools/research-vermont-south-2026-12-31/'
A=json.load(open('merged.json'));G={p['n']:p for p in A};log=[]
def g(n):
  if n not in G:raise SystemExit('no '+n)
  return G[n]
HOLD={'Tunbridge Public Library':'Three official pages give three sets of hours. Call 802-889-9404, then the card can go in.'}
# --- state parks: 2027 schedule and off-season page, read in a browser Jan 1, 2027
SCH='https://www.vtstateparks.com/sites/stateparks/files/documents/2027-Operating-Schedule-Vermont-State-Parks-v3.pdf';WIN='https://www.vtstateparks.com/winter-activities'
L='September 6';C='October 11';O='October 17'
SP={'Wilgus State Park':('May 14',C),'Silver Lake State Park, Barnard':('May 28',L),'Camp Plymouth State Park':('May 28','September 12'),'Coolidge State Park':('May 28',C),'Lowell Lake State Park':('May 28',C),'Jamaica State Park':('May 21',C),'Fort Dummer State Park':('May 28',L),'Molly Stark State Park':('May 28',C),'Bomoseen State Park':('May 28',L),'Branbury State Park':('May 14',O),'Button Bay State Park':('May 28',C),'Kingsland Bay State Park':('May 28',C),'Lake Shaftsbury State Park':('May 28',C),'Woodford State Park':('May 28',C),'Emerald Lake State Park':('May 28',C),'Gifford Woods State Park':('May 28',O),'Lake St. Catherine State Park':('May 28',C),'Allis State Park':('May 28',L),'Mount Ascutney State Park':('May 21',O),'D.A.R. State Park':('May 28',L)}
OFF=' The rest of the year you can walk in for free, with the restrooms and water shut off.'
for n,(a,b) in SP.items():
  p=g(n);st='9' if n.startswith('Lowell') else '10';p['hs']=f'Staffed season: {a} to {b}, 2027, {st} am to sunset.'+OFF
  p['h']={'6-8' if b.startswith('Sep') else '6-9':f'* {st}-dusk',('9-5' if b.startswith('Sep') else '10-5'):'* dawn-dusk'};p['m']='all'
  p['src']=list(dict.fromkeys(p['src']+[SCH,WIN]));p['_ev']=[e for e in p['_ev'] if e['f']!='hs']+[{'f':'hs','u':SCH,'q':f'{n.split(" State")[0]}: opening {a}, 2027; closing {b}, 2027','para':True},{'f':'hs','u':WIN,'q':'Vermont State Parks are open all year, even in winter.'}]
  hu=p.get('hu') or []
  if not re.search('hunt',json.dumps(hu),re.I):hu.append('Hunting is allowed on most state park land in the off-season')
  p['hu']=hu;p['checked']='2027-01-01';p['_note']=re.sub(r'Trail Finder says no fee; the 2025 state.*Recheck\.','',p.get('_note') or '')
g('Mount Ascutney State Park')['cx']=[['2027-05-21','2027-05-23','Closed for a park event'],['2027-09-10','2027-09-12','Closed for a park event']]
q=g('Quechee State Park and Quechee Gorge');q['hs']='Gorge trail: no hours posted, so plan a daylight visit. State park: staffed May 28 to October 17, 2027, 10 am to sunset.';q['src']=list(dict.fromkeys(q['src']+[SCH,WIN]))
def sub(n,k,a,b):
  p=g(n);assert a in p[k],(n,k,a,p[k]);p[k]=p[k].replace(a,b)
sub('Bomoseen State Park','pk','In winter only the fishing access lot is plowed.','Plowed in winter, with portable toilets.')
g('Button Bay State Park')['pk']+='. Plowed in winter.'
g('Lake St. Catherine State Park')['pk']+='. Plowed in winter, with portable toilets.'
sub('Gifford Woods State Park','pk','Off season: plowed pull-off at 515 Route 100.','In winter there is plowed parking through the main gate.')
sub('Coolidge State Park','pk','No plowed lot in winter.',"In winter, use the plowed snowmobile trail lot on Ranger's Road, 0.4 miles from the corner of Coolidge State Park Road and Route 100A.")
sub('Jamaica State Park','pk','is plowed in winter.','is plowed in winter, with a portable toilet.')
sub('Lowell Lake State Park','tip',' There is a portable toilet in summer only.','')
p=g('Lowell Lake State Park');p['pk']+=' Plowed in winter, with a portable toilet.';p['f']='bath '+p['f']
p=g('Silver Lake State Park, Barnard');p['wg'][-1]='One of the state parks picked for winter ice skating'
p=g('Lake St. Catherine State Park');p['wg'][1]='Ice skating and ice fishing in winter'
p=g('Mount Ascutney State Park');p['wg'][2]='Snowshoeing and sledding in winter'
# --- read in a browser Jan 1, 2027
p=g('Bradford Public Library');p['cx']=[['2027-01-12','2027-01-18','Closed for new carpet']];p['tip']='Story hour is listed for Fridays at 10 am, when the doors open. Passes to VINS, ECHO and the Fairbanks go out with a card.';p['wt']='Story hour is Fridays at 10 am.';p['wg']=['A grand old brick library downtown','A bulletin board kids help decorate','Open until 8 on Thursdays'];p['_note']+=' Hours and the January 12-18 carpet closing read on the home page in a browser, January 1, 2027.'
p=g('Rutland Bowlerama');p['_v']='ok';p['_note']+=' Hours and prices read on its pricing page in a browser, January 1, 2027.'
# --- pins
g('Lake Morey Skating Trail')['_pin_id']='f45167'
p=g('Elfin Lake Beach');p['_pin_id']='f101136';p['_approx']=True
# --- dated lines
def X(n,k,t,d,r=''):
  p=g(n);v=p[k];assert t in (v if isinstance(v,str) else '\n'.join(v)),(n,k,t,v);p.setdefault('xt',[]).append([d,k,t,r])
def R(n,k,pat,d,r=''):
  p=g(n);m=re.search(pat,p[k]);assert m,(n,k,pat,p[k]);X(n,k,m[0],d,r)
R('Norwich Farmers Market','hs',r' Next: January 2.*2027','2027-04-17')
R('Hartland Farmers Market','hs',r'; next: February 12, 2027','2027-02-12')
R('Wendell A. Barwood Arena','tip',r'Vacation skates in 2027: .*?1-3pm\.$','2027-03-02','Most school breaks have extra afternoon skates.') if re.search(r'1-3pm\.$',g('Wendell A. Barwood Arena')['tip']) else None
R('Union Arena','hs',r'\.? Theme skate January 29, 7-8:15pm','2027-01-29')
p=g('Springfield Town Library');p['wg'][0]='Rockets, slime and other hands-on STEM afternoons'
p=g('Fletcher Memorial Library');p['wg'][2]='Some Monday night story times, for ages 3 and up'
R('Fletcher Memorial Library','tip',r', and winter story time.*?March 31','2027-03-31')
R('Rochester Public Library (Vermont)','tip',r'^.*$','2027-01-22',"Movie nights and family parties are free and for all ages, and there's a free snack program too.")
R('Rochester Public Library (Vermont)','wt',r'; the next is Friday, January 22 at 5','2027-01-22')
R('Ainsworth Public Library','tip',r"January's youth craft giveaway starts Monday, January 4\. ",'2027-01-31')
R('Orwell Free Library','tip',r' LEGO Club runs Tuesdays.*?online\.','2027-02-16')
R('Rockingham Free Public Library','tip',r'The winter programs run from January 25 to March 12\. ','2027-03-12')
R('Middletown Springs Public Library','tip',r' January 2027 has them.*?8th\.','2027-01-14')
R('Stamford Community Library','tip',r'In January 2027, Magic runs.*?welcome\.','2027-01-31','Magic runs after school on some Tuesdays.')
R('Vernon Free Library','tip',r' Through March 5, 2027,.*?fee\.','2027-03-05')
R('Dover Free Library','tip',r'My First Book Club meets Wednesday, January 20.*?pm\. ','2027-01-20')
R('Brattleboro Museum & Art Center','ed',r' Artist-built ice shanties.*?2027\.','2027-02-21')
R('Sandglass Theater','hs',r'Winter Sunshine.*?2 pm\. ','2027-02-27');R('Sandglass Theater','ed',r" For 2027 that's.*?\.$",'2027-02-27')
R('New England Center for Circus Arts','hs',r' Winter session: Jan 4-Feb 21, 2027\.','2027-02-21');R('New England Center for Circus Arts','hs',r' Spring session: Mar 1-Apr 18, 2027\.','2027-04-18')
R('New England Youth Theatre','hs',r' Sherlock Holmes: Feb 19-21, 2027\.','2027-02-21');R('New England Youth Theatre','hs',r' Saint Joan: Apr 9-11, 2027\.','2027-04-11')
R('Northern Stage','hs',r' February vacation camp: Feb 22-26, 2027\.','2027-02-26');R('Northern Stage','hs',r' April vacation camp: Apr 19-23, 2027\.','2027-04-23')
R('Bristol Pottery Studio','hs',r' New sessions start February 9.*?2027\.','2027-03-25')
R('Brattleboro Ski Hill','tip',r' Lessons are for ages 7-14, run from January 7.*?ticket\.','2027-02-11')
R('Saskadena Six','hs',r' \(through January 3.*?2027\)','2027-02-21')
R('Ski Quechee','hs',r" This season's planned opening is January 8\.",'2027-01-10')
R('Stratton Mountain','hs',r' Gondola and other summit lifts stop at 3:30 through January 15\.','2027-01-15')
R('Memorial Sports Center','hs',r' In January 2027: .*$','2027-01-31')
R('Baird Farm','tip',r' Maple Open House Weekend is March 20.*?open up\.','2027-03-21')
p=g('Middlebury College Museum of Art');p['hu']=[h for h in p['hu'] if 'winter break' not in h];p['cx']=[c for c in p.get('cx') or [] if c[0]>'2027-01-01' or len(c[0])<8]+[['2026-12-21','2027-01-04']]
g('Henry Sheldon Museum')['cx']=[['07-04'],['2027-11-24','2027-11-25'],['12-24'],['12-25'],['12-31'],['2027-01-01']]
# --- finish
from shapely import wkb,STRtree,Point
import pyarrow.parquet as pq,pyarrow.compute as pc
W=pq.read_table('geo/water.parquet',columns=['geometry','class']);W=[wkb.loads(x) for x in W['geometry'].to_pylist()];W=[x for x in W if 'Polygon' in x.geom_type];T=STRtree(W)
north=set()
for f in subprocess.run(['git','-C',D,'ls-tree','-r','--name-only','--full-tree','origin/research/vermont-north-dec-31'],capture_output=True,text=True).stdout.split():
  if 'research-vermont-north' in f and re.search(r'(chittenden|washington|franklin|grand-isle|lamoille|orleans|essex|caledonia)\.json$',f):
    for x in json.loads(subprocess.run(['git','-C',D,'show','origin/research/vermont-north-dec-31:'+f],capture_output=True,text=True).stdout):north.add(x['n'].lower())
site5={'montshire museum of science','vins nature center','jay peak pump house indoor waterpark','upper valley aquatic center splash park','billings farm & museum'}
out=collections.defaultdict(list);held=[];st=collections.Counter()
for p in A:
  if p['_v']=='drop' or p['n'] in HOLD:held.append({**p,'_held':HOLD.get(p['n'],p['_why'])});continue
  for k in list(p):
    if p[k] is None or p[k]==[] or p[k]=='':del p[k]
  if p.get('_coords'):ll=p['_coords'];src='printed on the official page'
  else:
    t,r,ll=find.row(p['_pin_id']);src=('%s "%s"'%({'place':'Overture place'}.get(r[1],'OpenStreetMap '+r[1]),r[2])) if t=='f' else 'National Address Database, %s %s, %s'%(r[1],r[2],r[3])
  p['ll']=[round(float(ll[0]),5),round(float(ll[1]),5)];p['_pin_src']=src
  p.pop('pa',None)
  if p.get('_approx'):p['pa']=1
  pt=Point(p['ll'][1],p['ll'][0]);i=T.query(pt,predicate='within')
  if len(i):print('IN WATER',p['n'],p['ll'],'approx' if p.get('pa') else '')
  if p['n'].lower() in north or p['n'].lower() in site5:print('NAME ALSO IN NORTH/SITE',p['n'])
  p['_second']={'ok':'read twice, no change','fixed':'read twice, corrected'}[p['_v']]+('' if not p.get('_why') else ': '+p['_why'])
  for k in('_v','_why','_checked2','_batch','st'):p.pop(k,None)
  st['approx' if p.get('pa') else 'exact']+=1;st[src.split(' "')[0].split(',')[0]]+=1;out[p['_county']].append(p)
N=[p['n'] for a in out.values() for p in a];assert len(N)==len(set(N)),[n for n,c in collections.Counter(N).items() if c>1]
import os
for f in glob.glob(D+'*.json'):os.remove(f)
ev=[];hand=[]
for c,a in out.items():
  a.sort(key=lambda p:(-(p.get('_strength') or 0),p['n']));
  for p in a:
    for e in p.get('_ev',[]):
      if e.get('q'):(hand if e.get('para') or 'fixed' in p['_second'][:20] or 'corrected' in p['_second'][:30] or e['f'] not in('hs','ct','pk') else ev).append({'site':'vt','n':p['n'],'t':p['t'],'f':e['f'],'u':e['u'],'q':e['q']})
  open(D+'places-'+c.lower()+'.json','w').write('[\n'+',\n'.join(json.dumps({k:v for k,v in p.items() if k!='_ev'},ensure_ascii=False) for p in a)+'\n]\n')
J=lambda x:'[\n'+',\n'.join(json.dumps(y,ensure_ascii=False) for y in x)+'\n]\n'
open(D+'evidence.json','w').write(J(ev));open(D+'evidence-by-hand.json','w').write(J(hand));open(D+'held-with-cards.json','w').write(J(held))
lp=collections.defaultdict(list)
for a in out.values():
  for p in a:
    for x in p.get('_passes',[]):lp[x[0]].append([p['n'],p['t'],p['n'],x[1] if len(x)>1 else '',x[2] if len(x)>2 else ''])
open(D+'library-passes.json','w').write(json.dumps([{'at':k,'libs':v} for k,v in sorted(lp.items())],ensure_ascii=False,indent=1))
for c,a in out.items():print(c,len(a),'libraries',sum(p['ty']=='library' for p in a),'approx',sum('pa' in p for p in a),collections.Counter(p['ty'] for p in a).most_common(6))
print(len(N),st,'held',len(held),'ev',len(ev),len(hand),'passes',len(lp),sum(len(v) for v in lp.values()))
