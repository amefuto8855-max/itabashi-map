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
J0,J1=(80,-960),(215,300)
v5=part('川越街道',(870,-1700),(150,-1020))+part('山手通り',(120,-900),(212,232))+part('中山道',(192,395),(-228,1775))+part('B',(-330,1866),(-5470,4010))+part('新大宮バイパス',(-5655,4150),(-5470,5640))
c2=part('山手通り',(200,-330),(204,-150))+part('A',(260,-55),(505,-28))+part('中山道',(620,-62),(1890,-540))
v5=smooth(v5,34); c2=smooth(c2,34)
def deck(p,two,wide):
    # 点ごとに [x, y, 高さ, 幅の半分]。two = 2階建て、wide(y) = 幅。2階建てが終わったら、2本を横に並べる
    q=np.array(p); L=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]; t=np.arange(0,L[-1],8.); x=np.interp(t,L,q[:,0]); y=np.interp(t,L,q[:,1]); dx=np.gradient(x); dy=np.gradient(y); l=np.hypot(dx,dy); dx/=l; dy/=l; up=[];lo=[]
    for i in range(len(t)):
        k=two(t[i],x[i],y[i]); k=k*k*(3-2*k); w=wide(t[i],x[i],y[i])
        for o,h,D in((1,21,up),(-1,13.6,lo)): s=o*4.95*(1-k); D.append((x[i]-dy[i]*s,y[i]+dx[i]*s,h*k+12.4*(1-k),w*k+4.9*(1-k)))
    return up,lo,(x,y,dx,dy,t)
Lv=LineString(v5); sB=Lv.project(Point(-300,1860)); JY=-62; sj=Lv.project(Point(208,JY)); s8=Lv.project(Point(150,-880))
two=lambda t,x,y:min(max((sB+420-t)/420,0),1)
wide=lambda t,x,y:4.8+3.8*min(max((t-s8)/90+.5,0),1)*min(max((sj-t)/80+.5,0),1)
U5,L5,A5=deck(v5,two,wide); U2,L2,A2=deck(c2,lambda t,x,y:1,lambda t,x,y:4.8); DK=[U5,L5,U2,L2]; print('5号線',round(Lv.length),'中央環状線',round(LineString(c2).length),'2階建てが終わる所',round(sB))
# 三田線の高架
mt=LineString(RAIL['都営三田線']); s0=mt.project(Point(-1450,3165)); s1=mt.project(Point(-5570,4675)); m2=smooth([mt.interpolate(s0+(s1-s0)*i/900).coords[0] for i in range(901)],12); Lm=LineString(m2); MT=[]
for i in range(int(Lm.length/8)+1): p=Lm.interpolate(i*8); MT.append((p.x,p.y,.3+8.3*(lambda k:k*k*(3-2*k))(min(1,i*8/230)),4.7))
print('三田線の高架',round(Lm.length))
# 柱
G=[g for k,g,h in B0]; T=STRtree(G); ML=[(o,LineString(o[7])) for o in MAIN]; RL=[LineString(RAIL['東武東上線']),LineString(RAIL['JR埼京線'])]; PI=[]
def free(x,y,r): p=Point(x,y); return not any(G[j].distance(p)<r for j in T.query(p.buffer(r)))
def pil(A,DS,step,own,kind):
    last=-99; x,y,dx,dy,t=A
    for i in range(3,len(t)-3):
        if t[i]-last<step: continue
        p=Point(x[i],y[i])
        if not free(x[i],y[i],1.7) or any(r.distance(p)<9 for r in RL): continue
        if any(l.distance(p)<o[4]+3 and l.distance(p)>3.2 for o,l in ML): continue
        last=t[i]; h=[D[i][2] for D in DS]; PI.append([round(x[i]*10),round(y[i]*10),round(math.degrees(math.atan2(dy[i],dx[i]))),kind,round(max(D[i][3] for D in DS)*10),round(min(h)*10),round(max(h)*10)])
pil(A5,(U5,L5),34,None,0); pil(A2,(U2,L2),34,None,0)
q=np.array([m[:2] for m in MT]); dx=np.gradient(q[:,0]); dy=np.gradient(q[:,1]); l=np.hypot(dx,dy); last=-99
for i in range(6,len(MT)-1):
    if (i-last)*8<18 or MT[i][2]<3.4: continue
    p=Point(q[i])
    if any(l2.distance(p)<o[4]+1.5 for o,l2 in ML) or not free(q[i][0],q[i][1],1.3): continue
    last=i; PI.append([round(q[i][0]*10),round(q[i][1]*10),round(math.degrees(math.atan2(dy[i],dx[i]))),1,47,round(MT[i][2]*10),round(MT[i][2]*10)])
print('柱',len(PI))
def e4(D):
    o=[];a=[0]*4
    for p in D:
        for k in range(4): v=round(p[k]*10); o.append(v-a[k]); a[k]=v
    return o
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
base=dict(v=1,ug=UG,un=UN,se=SE,ward=enc(W.exterior.simplify(2).coords,1),keys=[c for k in keys for c in k],main=[[o[0],o[1],o[2],round(o[3]*10),round(o[4]*10),o[5],o[6]]+enc(o[7]) for o in MAIN],tj=enc(TJ),mt=e4(MT),dk=[e4(D) for D in DK],pi=PI,riv=[[w]+enc(p,1) for w,p in RIV],x=D0['x'],t=t,s=s,lm=LMK)
b=json.dumps(base,ensure_ascii=False,separators=(',',':')); open('out/base.json','w').write(b); print('base KB',len(b.encode())//1024,{k:len(json.dumps(v,ensure_ascii=False,separators=(',',':')))//1024 for k,v in base.items()})
