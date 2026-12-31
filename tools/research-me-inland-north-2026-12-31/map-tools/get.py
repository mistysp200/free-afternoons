import io,requests,re,sys,time,pyarrow.parquet as pq,pyarrow as pa,pyarrow.compute as pc
from concurrent.futures import ThreadPoolExecutor as T
B="https://overturemaps-us-west-2.s3.amazonaws.com/";R="release/2026-12-16.0/"
X0,X1,Y0,Y1=-71.1,-66.9,43.0,47.5
t=time.time()
class H(io.RawIOBase):
  def __init__(s,u):s.u=u;s.S=requests.Session();s.n=int(s.S.head(u,timeout=30).headers['content-length']);s.p=0
  def seekable(s):return True
  def readable(s):return True
  def tell(s):return s.p
  def seek(s,o,w=0):s.p=o if w==0 else s.p+o if w==1 else s.n+o;return s.p
  def read(s,k=-1):
    if k<0:k=s.n-s.p
    if k<=0 or s.p>=s.n:return b""
    for i in range(4):
      try:
        r=s.S.get(s.u,headers={"Range":f"bytes={s.p}-{min(s.p+k,s.n)-1}"},timeout=60);r.raise_for_status();break
      except Exception:
        if i==3:raise
    s.p+=len(r.content);return r.content
  def readinto(s,b):d=s.read(len(b));b[:len(d)]=d;return len(d)
def keys(p):
  o=[];tok=None
  while 1:
    x=requests.get(B,params={"list-type":2,"prefix":p,**({"continuation-token":tok} if tok else {})},timeout=30).text
    o+=re.findall(r"<Key>(.*?\.parquet)</Key>",x);m=re.search(r"<NextContinuationToken>(.*?)<",x)
    if not m:return o
    tok=m[1]
def one(a):
  k,cols=a
  f=pq.ParquetFile(H(B+k),pre_buffer=True);md=f.metadata;idx={md.schema.column(i).path:i for i in range(md.num_columns)};g=[]
  for i in range(md.num_row_groups):
    r=md.row_group(i);q=lambda c:r.column(idx['bbox.'+c]).statistics
    a,b=q('xmin'),q('ymin')
    if a.max>=X0 and a.min<=X1 and b.max>=Y0 and b.min<=Y1:g.append(i)
  if not g:return None
  have=set(f.schema_arrow.names)
  tb=f.read_row_groups(g,columns=[c for c in cols if c in have])
  bb=tb["bbox"].combine_chunks();x,y=bb.field("xmin"),bb.field("ymin")
  return tb.filter(pc.and_(pc.and_(pc.greater(x,X0),pc.less(x,X1)),pc.and_(pc.greater(y,Y0),pc.less(y,Y1))))
J={"pl":("places","place",["id","names","categories","taxonomy","basic_category","operating_status","confidence","addresses","websites","phones","sources","bbox"]),
"ad":("addresses","address",["number","street","postal_city","postcode","address_levels","sources","bbox"]),
"lu":("base","land_use",["id","names","subtype","class","sources","bbox","source_tags"]),
"inf":("base","infrastructure",["id","names","subtype","class","sources","bbox","source_tags"]),
"land":("base","land",["id","names","subtype","class","sources","bbox"]),
"wat":("base","water",["id","names","subtype","class","sources","bbox"])}
for nm in sys.argv[1:]:
  th,ty,cols=J[nm];ks=keys(f"{R}theme={th}/type={ty}/")
  with T(10) as e:ts=[x for x in e.map(one,[(k,cols) for k in ks]) if x is not None]
  tb=pa.concat_tables(ts,promote_options="default");pq.write_table(tb,f"/home/user/w/ov/{nm}.parquet");print(nm,len(ks),tb.num_rows,round(time.time()-t),tb.schema.names,flush=True)
