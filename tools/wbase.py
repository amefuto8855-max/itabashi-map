# 全体のファイル：大通り・線路・高架・川・区の境・目印
import json,pickle,math,sys,numpy as np
from shapely.geometry import LineString,Point,Polygon
from shapely.strtree import STRtree
sys.path.insert(0,'/home/claude/drive/w')
W=pickle.load(open('ward.pkl','rb')); MAIN=json.load(open('main.json')); RAIL=json.load(open('rail.json')); RIV=json.load(open('river.json')); D0=json.load(open('../data.json')); LMK=json.load(open('lmk.json')); RS=json.load(open('rs.json')); ST=json.load(open('st.json')); keys=json.load(open('keys.json')); B0=pickle.load(open('b.pkl','rb'))
def enc(p,k=10):
    o=[];a=b=0
    for x,y in p: X,Y=round(x*k),round(y*k); o+=[X-a,Y-b]; a,b=X,Y
    return o
def smooth(p,sig,st=4):
    p=np.array(p,float); L=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; n=int(L[-1]/st)+2; t=np.linspace(0,L[-1],n); q=np.c_[np.interp(t,L,p[:,0]),np.interp(t,L,p[:,1])]; k=int(sig*3/st); w=np.exp(-.5*(np.arange(-k,k+1)*st/sig)**2); w/=w.sum(); pad=lambda a:np.r_[2*a[0]-a[k:0:-1],a,2*a[-1]-a[-2:-k-2:-1]]; r=np.c_[np.convolve(pad(q[:,0]),w,'valid'),np.convolve(pad(q[:,1]),w,'valid')]; r[0]=q[0]; r[-1]=q[-1]; return r
M={(o[0] or o[1]):[tuple(p) for p in o[7]] for o in MAIN}
def part(n,a,b): # a から b まで（どちらも近い点）
    L=LineString(M[n]); s0,s1=L.project(Point(a)),L.project(Point(b)); k=max(2,int(abs(s1-s0)/5)); return [L.interpolate(s0+(s1-s0)*i/k).coords[0] for i in range(k+1)]
import wdk
DK=[q for n,m,q in wdk.DK]; DN=[[n,m] for n,m,q in wdk.DK]
# 三田線の高架
mt=LineString(RAIL['都営三田線']); s0=mt.project(Point(-1450,3165)); s1=mt.project(Point(-5570,4675)); m2=smooth([mt.interpolate(s0+(s1-s0)*i/900).coords[0] for i in range(901)],12); Lm=LineString(m2); MT=[]
for i in range(int(Lm.length/8)+1): p=Lm.interpolate(i*8); MT.append((p.x,p.y,.3+8.3*(lambda k:k*k*(3-2*k))(min(1,i*8/230)),4.7))
print('三田線の高架',round(Lm.length))
# 柱
G=[g for k,g,h in B0]; T=STRtree(G); ML=[(o,LineString(o[7])) for o in MAIN]; RL=[LineString(RAIL['東武東上線']),LineString(RAIL['JR埼京線'])]; PI=[]
def free(x,y,r): p=Point(x,y); return not any(G[j].distance(p)<r for j in T.query(p.buffer(r)))
def ok(p,r=1.7): return free(p.x,p.y,r) and not any(l.distance(p)<9 for l in RL) and not any(3.2<l.distance(p)<o[4]+2.5 for o,l in ML)
LD=[LineString(q[:,:2]) for q in DK]; SG=lambda q:np.r_[0,np.cumsum(np.hypot(*np.diff(q[:,:2],axis=0).T))]
def at(i,s): q=DK[i]; L=SG(q); k=min(len(q)-2,max(0,int(np.searchsorted(L,s))-1)); t=(s-L[k])/(L[k+1]-L[k]); return q[k]+(q[k+1]-q[k])*t,math.atan2(q[k+1][1]-q[k][1],q[k+1][0]-q[k][0])
def put(x,y,a,kind,W,h0,h1,c=0,sg=1): PI.append([round(x*10),round(y*10),round(math.degrees(a)),kind,round(W*10),round(h0*10),round(h1*10),round(c*10),sg])
# 柱の足を置く所：真ん中が車道に掛かるときは、道の真ん中（中央分離帯）へずらす
def foot(x,y,a,W):
    p=Point(x,y)
    if ok(p): return 0
    n=(-math.sin(a),math.cos(a)); B=[]
    for d in np.arange(-W*.42,W*.42,.5):
        if ok(Point(x+n[0]*d,y+n[1]*d)): B.append((abs(d),d))
    return min(B)[1] if B else None
def row(i,j,step=34): # i の高架にそって、j の高架と組にして柱を置く。j が無いか離れていれば1本ずつ
    last=-99; T=LD[i].length
    for s in np.arange(10,T-10,4.):
        if s-last<step: continue
        p,a=at(i,s); P=Point(p[0],p[1])
        if j is not None:
            u=LD[j].project(P); q,_=at(j,u); d=math.hypot(q[0]-p[0],q[1]-p[1]); dh=p[2]-q[2]; end=u<2 or u>LD[j].length-2
            if not end and dh>3 and d<3:
                x,y=(p[0]+q[0])/2,(p[1]+q[1])/2
                if ok(Point(x,y)): put(x,y,a,0,max(p[3],q[3]),q[2],p[2]); last=s
                continue
            if not end and abs(dh)<=3 and d<24:
                x,y=(p[0]+q[0])/2,(p[1]+q[1])/2; W=(d+p[3]+q[3])*.92; c=foot(x,y,a,W)
                hi=p if p[2]>=q[2] else q; sg=1 if (hi[0]-x)*-math.sin(a)+(hi[1]-y)*math.cos(a)>=0 else -1
                if c is not None: put(x,y,a,2,W,min(p[2],q[2]),max(p[2],q[2]),c,sg); last=s
                continue
        if p[2]<4: continue
        if any(k!=i and k!=j and l.distance(P)<4 and at(k,l.project(P))[0][2]<p[2]-3 for k,l in enumerate(LD)): continue # 下に別の高架がある
        W=p[3]*1.6; c=foot(p[0],p[1],a,W)
        if c is not None: put(p[0],p[1],a,2,W,p[2],p[2],c); last=s
row(0,1); row(2,3); row(4,5); row(6,7); row(8,None,40); row(9,None,40)
q=np.array([m[:2] for m in MT]); dx=np.gradient(q[:,0]); dy=np.gradient(q[:,1]); l=np.hypot(dx,dy); last=-99
for i in range(6,len(MT)-1):
    if (i-last)*8<18 or MT[i][2]<3.4: continue
    p=Point(q[i])
    if any(l2.distance(p)<o[4]+1.5 for o,l2 in ML) or not free(q[i][0],q[i][1],1.3): continue
    last=i; PI.append([round(q[i][0]*10),round(q[i][1]*10),round(math.degrees(math.atan2(dy[i],dx[i]))),1,47,round(MT[i][2]*10),round(MT[i][2]*10),0,1])
print('柱',len(PI))
def e4(D):
    o=[];a=[0]*4
    for p in D:
        for k in range(4): v=round(p[k]*10); o.append(v-a[k]); a[k]=v
    return o
# 料金所の屋根：[上の面の高さ, 路面の高さ, 形]
TG=[]
for k,g,h in B0:
    if k in wdk.GATE:
        z=max(at(i,l.project(g.centroid))[0][2] for i,l in enumerate(LD) if l.distance(g.centroid)<14); TG.append([round(h*10),round(z*10)]+enc(list(g.simplify(.6).exterior.coords)[:-1])); print('料金所',k,'屋根',round(h,1),'路面',round(z,1),'角',len(TG[-1])//2-1)
# 小さい地図の線
COL={l[0]:l[1:] for l in json.load(open('/home/claude/machi-wt/tr/i.json'))['L']}; NM=[('東武東上線','東上線'),('都営三田線','三田線'),('JR埼京線','埼京線'),('東京メトロ有楽町線','有楽町線'),('東京メトロ副都心線','副都心線'),('JR京浜東北線','京浜東北線'),('西武池袋線','西武池袋線'),('西武有楽町線','西武有楽町線'),('都営大江戸線','大江戸線')]
near=W.buffer(2200); rd=[l for o,l in ML if o[2]<2]; t=[]
from shapely.ops import linemerge
for full,n in NM:
    if full in RAIL: P=[[tuple(p) for p in RAIL[full]]]
    else:
        m=linemerge([LineString(p) for p in RS[full]]); P=[list(l.coords) for l in getattr(m,'geoms',[m])]
    out=[]
    for p in P:
        g=LineString(p).intersection(near)
        for h in getattr(g,'geoms',[g]):
            if h.geom_type!='LineString' or h.length<60: continue
            k=int(h.length/60)+1; pts=[h.interpolate(h.length*i/k) for i in range(k+1)]; sh=[]
            for q in pts: d=min(l.distance(q) for l in rd); sh.append(max(0,min(1,(75-d)/45)))
            # 線の形（1mの単位）と、大通りと重なる度合い（0〜9）、地下か
            sub=COL[full][1]; und=[]
            for q in pts: und.append(1 if sub and not (full=='都営三田線' and mt.project(q)>s0) else 0)
            out.append([enc([(q.x,q.y) for q in pts],1),''.join(str(round(v*9)) for v in sh) if sub else '',''.join(map(str,und)) if sub else ''])
    t.append([n,COL[full][0],COL[full][1],out])
ti={full:i for i,(full,n) in enumerate(NM)}; s=[[n,[[ti[a],x,y] for a,x,y in v if a in ti]] for n,v in ST.items()]; s=[q for q in s if q[1] and near.contains(Point(q[1][0][1:]))]
# 地下鉄が通る所の、街の地面に描く線（大通りの下では、大通りの線にそわせる）
zone=W.buffer(350); UG=[]
for full,nm,off in(('都営三田線','都営三田線',0),('東京メトロ有楽町線','東京メトロ有楽町線',2.6),('東京メトロ副都心線','東京メトロ副都心線',-2.6)):
    if full in RAIL: P=[[mt.interpolate(q).coords[0] for q in np.arange(0,s0+1,12)]]
    else:
        m=linemerge([LineString(p) for p in RS[full]]); P=[[l.interpolate(q).coords[0] for q in np.arange(0,l.length,12)] for l in getattr(m,'geoms',[m])]
    for p in P:
        q=[]
        for x,y in p:
            P0=Point(x,y); l=min(rd,key=lambda l:l.distance(P0)); d=l.distance(P0); k=max(0,min(1,(60-d)/25)); a=l.interpolate(l.project(P0)); q.append((x+(a.x-x)*k,y+(a.y-y)*k))
        g=LineString(smooth(q,20)).intersection(zone)
        for h in getattr(g,'geoms',[g]):
            if h.geom_type=='LineString' and h.length>80: UG.append([nm,COL[full][0],off]+enc(h.simplify(.6).coords))
print('地下の線',[(u[0],len(u)//2) for u in UG])
# 高架の下になる大通りの範囲
dkL=[LineString([q[:2] for q in D]) for D in DK]; UN=[]
for i,(o,l) in enumerate(ML):
    on=[q for q in np.arange(0,l.length,10) if any(d.distance(l.interpolate(q))<13 for d in dkL)]; run=[]
    for q in on:
        if run and q-run[-1]<=30: run[-1]=q if len(run)>1 else run.append(q) or q
        else:
            if len(run)>1: UN.append([i,round(run[0]),round(run[-1])])
            run=[q]
    if len(run)>1: UN.append([i,round(run[0]),round(run[-1])])
print('高架の下',UN); tz=W.buffer(1300); g=LineString(RAIL['東武東上線']).intersection(tz); g=max(getattr(g,'geoms',[g]),key=lambda l:l.length); TJ=list(g.coords); print('東上線',round(g.length),TJ[0],TJ[-1]); g=LineString(RAIL['JR埼京線']).intersection(zone); SE=[enc(h.coords) for h in getattr(g,'geoms',[g]) if h.length>80]
base=dict(v=1,ug=UG,un=UN,se=SE,ward=enc(W.exterior.simplify(2).coords,1),keys=[c for k in keys for c in k],main=[[o[0],o[1],o[2],round(o[3]*10),round(o[4]*10),o[5],o[6]]+enc(o[7]) for o in MAIN],tj=enc(TJ),mt=e4(MT),dk=[e4(D) for D in DK],dn=DN,tg=TG,pi=PI,riv=[[w]+enc(p,1) for w,p in RIV],x=D0['x'],t=t,s=s,lm=LMK)
b=json.dumps(base,ensure_ascii=False,separators=(',',':')); open('out/base.json','w').write(b); print('base KB',len(b.encode())//1024,{k:len(json.dumps(v,ensure_ascii=False,separators=(',',':')))//1024 for k,v in base.items()})
