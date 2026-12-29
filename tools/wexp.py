# 500m四方ごとのファイルと、全体のファイル（base.json）を書き出す
import json,pickle,math,random,collections,os,glob,re,sys,numpy as np,time,shutil
sys.path.insert(0,'/home/claude/drive'); from load import loc
from shapely.geometry import LineString,Polygon,Point,box
from shapely.ops import unary_union
from shapely.prepared import prep
from shapely.strtree import STRtree
random.seed(7); T0=time.time(); OUT='/home/claude/drive/w/out'; shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT+'/w')
q1=lambda v:int(round(v*10)); CH=500
def enc(pts,ox=0,oy=0):
    o=[];px=py=0
    for x,y in pts: a,b=q1(x-ox),q1(y-oy); o+=[a-px,b-py]; px,py=a,b
    return o
def dec(a,i):
    o=[];x=y=0
    while i+1<len(a): x+=a[i];y+=a[i+1];o.append((x/10,y/10));i+=2
    return o
W=pickle.load(open('ward.pkl','rb')); B0=pickle.load(open('b.pkl','rb')); MAIN=json.load(open('main.json')); RAIL=json.load(open('rail.json')); RIV=json.load(open('river.json')); D0=json.load(open('../data.json'))
near=prep(W.buffer(420)); play=W.buffer(230)
# 道：大山の試作の範囲は、試作で直した道をそのまま使う
OB=box(-740,-640,740,640); R=[]
for f in glob.glob('c/*.pkl'):
    c=pickle.load(open(f,'rb'))
    for q,w in c['r']:
        g=LineString(q)
        if g.intersects(OB): g=g.difference(OB)
        for h in getattr(g,'geoms',[g]):
            if h.geom_type=='LineString' and h.length>1.5: R.append((h,w))
n1=len(R)
for r in D0['r']:
    g=LineString(dec(r,1)).intersection(OB)
    for h in getattr(g,'geoms',[g]):
        if h.geom_type=='LineString' and h.length>1: R.append((h,r[0]/10))
R=[r for r in R if r[0].intersects(play)]; print('道',len(R),'うち大山',len(R)-n1,'総延長km',round(sum(r[0].length for r in R)/1000))
CK=collections.defaultdict(lambda:dict(b=[],r=[],r2=[],o=[],e=[],t=[],L=[]))
ck=lambda x,y:(math.floor(x/CH),math.floor(y/CH))
def cells(g,m=0):
    a=g.bounds; return [(i,j) for i in range(math.floor((a[0]-m)/CH),math.floor((a[2]+m)/CH)+1) for j in range(math.floor((a[1]-m)/CH),math.floor((a[3]+m)/CH)+1)]
for g,w in R:
    for i,j in cells(g,25):
        bx=box(i*CH,j*CH,i*CH+CH,j*CH+CH); h=g.intersection(bx)
        for s in getattr(h,'geoms',[h]):
            if s.geom_type=='LineString' and s.length>.8: CK[i,j]['r'].append([q1(w)]+enc(s.coords,i*CH,j*CH))
        h=g.intersection(bx.buffer(25,join_style=2)).difference(bx)
        for s in getattr(h,'geoms',[h]):
            if s.geom_type=='LineString' and s.length>2: CK[i,j]['r2'].append([q1(w)]+enc(s.simplify(.8).coords,i*CH,j*CH))
# 建物
items=[]
for f in sorted(glob.glob('/home/claude/machi-wt/d/13119*.json')): items+=json.load(open(f))['items']
SH=[(p,) for p in items if isinstance(p.get('y'),(int,float)) and (int(p['c'])>=100 or p['c'] in('11','13','14','15','16'))]
G=[g for k,g,h in B0]; BT=STRtree(G); shop=set()
for (p,) in SH:
    q=Point(*loc(p['y'],p['x'])); c=[j for j in BT.query(q.buffer(14)) if G[j].distance(q)<14]
    if c: shop.add(min(c,key=lambda j:(G[j].distance(q),G[j].area)))
LMK=json.load(open('lmk.json')) if os.path.exists('lmk.json') else {'in':[]}; lmb={}
for n,l in enumerate(LMK['in']):
    if l[7]: q=Point(l[2],l[3]); c=[j for j in BT.query(q.buffer(60)) if G[j].distance(q)<l[7] and G[j].area>120]; 
    else: c=[]
    if c: lmb[max(c,key=lambda j:(G[j].contains(q)*1e6+B0[j][2]*G[j].area**.5))]=n
print('店の入る棟',len(shop),'目印の棟',len(lmb)); cnt=collections.Counter(); nb=0
from wdk import GATE
for n,(k,g,h) in enumerate(B0):
    a=g.area
    if k in GATE or a<5 or h<=1.2 or not near.intersects(g): continue
    far=not play.intersects(g); g2=g.simplify(.5 if far else .22); g2=g2 if g2.geom_type=='Polygon' and g2.is_valid and g2.area>0 else g; e=Polygon(g2.exterior); r=e.exterior; pts=list(r.coords)[:-1]
    if not r.is_ccw: pts=pts[::-1]
    mr=e.minimum_rotated_rectangle; mc=list(mr.exterior.coords) if mr.geom_type=='Polygon' else None
    if not mc: continue
    s1=math.dist(mc[0],mc[1]); s2=math.dist(mc[1],mc[2]); ratio=a/max(mr.area,.1)
    if k=='13119-bldg-10260': kind=4
    elif h<11.2 and a<190: kind=0
    elif a>=560 and h<16: kind=3
    elif h>=31: kind=2
    else: kind=1
    roof=0;rect=[]; c=g.centroid; i,j=ck(c.x,c.y); ox,oy=i*CH,j*CH
    if kind==0 and ratio>.8 and min(s1,s2)>3.2 and h>4.2:
        t=random.random(); roof=1 if t<.55 else 2 if t<.82 else 0
        if roof:
            cx=sum(q[0] for q in mc[:4])/4; cy=sum(q[1] for q in mc[:4])/4; an=math.atan2(mc[1][1]-mc[0][1],mc[1][0]-mc[0][0]) if s1>=s2 else math.atan2(mc[2][1]-mc[1][1],mc[2][0]-mc[1][0]); rect=[q1(cx-ox),q1(cy-oy),round(math.degrees(an)*10),q1(max(s1,s2)),q1(min(s1,s2))]
    sh=1 if n in shop else 0; cnt[(kind,roof,sh)]+=1; C=CK[i,j]
    if n in lmb: C['L'].append([lmb[n],len(C['b'])])
    C['b'].append([q1(h),kind+roof*10+sh*100]+rect+enc(pts,ox,oy)); nb+=1
print('建物',nb,dict(cnt.most_common(8)),round(time.time()-T0),'秒')
# 空き地・番地
PA=pickle.load(open('pa.pkl','rb'))
for f in glob.glob('c/*.pkl'):
    a,b=map(int,os.path.basename(f)[:-4].split('_')); c=pickle.load(open(f,'rb'))
    for p in c['o']:
        g=Polygon(p).buffer(0)
        for i,j in cells(g):
            h=g.intersection(box(i*CH,j*CH,i*CH+CH,j*CH+CH))
            for s in getattr(h,'geoms',[h]):
                if s.geom_type=='Polygon' and s.area>200: CK[i,j]['o'].append([1 if g.area>5200 else 0]+enc(list(s.exterior.coords)[:-1],i*CH,j*CH))
    A=c['a']
    for si in(0,1):
        for sj in(0,1):
            i,j=a*2+si,b*2+sj; q=A[(1-sj)*125:(1-sj)*125+125,si*125:si*125+125].ravel(); names={}; rl=[]
            for v in q:
                t=-1
                if v>=0: p=PA[v]; t=names.setdefault(p[1]+'|'+p[2]+('|'+p[0] if p[0]!='板橋区' else ''),len(names))
                if rl and rl[-2]==t: rl[-1]+=1
                else: rl+=[t,1]
            CK[i,j]['an']=list(names); CK[i,j]['ag']=rl
# 電柱と街路樹
RL=[LineString(RAIL['東武東上線']),LineString(RAIL['JR埼京線'])]; RS=[r[0] for r in R]; RT=STRtree(RS); ML=[(o,LineString(o[7])) for o in MAIN]; npo=ntr=0
def inb(p,m): return any(G[k].distance(p)<m for k in BT.query(p.buffer(m)))
for q,(l,w) in enumerate(R):
    if l.length<22 or w<3.4: continue
    sd=random.choice((-1,1)); s=6; prev=None
    while s<l.length-5:
        a1=l.interpolate(s); b1=l.interpolate(min(l.length,s+1)); a0=l.interpolate(max(0,s-1)); ux,uy=b1.x-a0.x,b1.y-a0.y; L=math.hypot(ux,uy) or 1; ux/=L;uy/=L; ok=False; s+=27
        for off in(w/2-.35,w/2+.1,w/2-.7):
            x,y=a1.x-uy*off*sd,a1.y+ux*off*sd; pt=Point(x,y)
            if inb(pt,.15) or any(t.distance(pt)<5 for t in RL) or any(RS[k].distance(pt)<R[k][1]/2-.75 for k in RT.query(pt.buffer(6)) if k!=q) or any(m.distance(pt)<o[4]+.5 for o,m in ML): continue
            ok=True;break
        if not ok: prev=None; continue
        i,j=ck(x,y); C=CK[i,j]; C['e'].append([q1(x-i*CH),q1(y-j*CH),round(math.degrees(math.atan2(uy,ux))),prev[1] if prev and prev[0]==(i,j) else -1]); prev=((i,j),len(C['e'])-1); npo+=1
for o,l in ML:
    for sd in(-1,1):
        s=8
        while s<l.length-6:
            a=l.interpolate(s); b=l.interpolate(s+1); ux,uy=b.x-a.x,b.y-a.y; off=o[4]+1.3; x,y=a.x-uy*off*sd,a.y+ux*off*sd; s+=13; q=Point(x,y)
            if y>{'新大宮バイパス':4870,'中山道':5130}.get(o[0],1e9): continue # 笹目橋と戸田橋の上
            if not play.contains(q) or inb(q,1.6) or any(m is not l and m.distance(q)<p[4]+2 for p,m in ML) or any(RS[k].distance(q)<R[k][1]/2+1.5 for k in RT.query(q.buffer(8))) or any(t.distance(q)<7 for t in RL): continue
            i,j=ck(x,y); CK[i,j]['t'].append([q1(x-i*CH),q1(y-j*CH),q1(random.uniform(5.5,8))]); ntr+=1
print('電柱',npo,'街路樹',ntr,round(time.time()-T0),'秒')
sz=[]; keys=[]
for (i,j),C in sorted(CK.items()):
    if not C['b'] and not C['r'] and not box(i*CH,j*CH,i*CH+CH,j*CH+CH).intersects(play): continue
    s=json.dumps({k:v for k,v in C.items() if v},ensure_ascii=False,separators=(',',':')); open(OUT+'/w/%d_%d.json'%(i,j),'w').write(s); sz.append(len(s.encode())); keys.append([i,j])
print('ファイル',len(sz),'合計MB',round(sum(sz)/1e6,2),'最大KB',max(sz)//1024,'中央KB',sorted(sz)[len(sz)//2]//1024)
json.dump(keys,open('keys.json','w'))
