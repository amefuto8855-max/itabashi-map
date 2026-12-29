# 1km四方ごとに、街区の境目から道をつくる（大山の試作と同じやり方）
import sys,json,pickle,gzip,math,collections,numpy as np,cv2,time
sys.path.insert(0,'/home/claude/drive'); from load import loc
from skimage.segmentation import watershed
from skimage.morphology import skeletonize
from scipy.ndimage import distance_transform_edt as edt
from sknw.sknw import build_sknw as build
from shapely.geometry import LineString,Polygon,Point,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
S=2.0; MG=180
O=pickle.load(open('b.pkl','rb')); GE=[g for k,g,h in O]; BT=STRtree(GE); MAIN=json.load(open('main.json')); RAIL=json.load(open('rail.json')); RIV=json.load(open('river.json'))
PA=[]
for l in gzip.open('/home/claude/addrsrc/addr.tsv.gz','rt',encoding='utf8'):
    w,t,k,la,lo=l.rstrip('\n').split('\t'); x,y=loc(float(la),float(lo))
    if -9000<x<3500 and -3500<y<7500: PA.append((w,t,k,x,y))
PX=np.array([[p[3],p[4]] for p in PA])
def smooth(p,sig):
    p=np.array(p,float); s=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; n=max(2,int(s[-1]/2)+1); t=np.linspace(0,s[-1],n); q=np.c_[np.interp(t,s,p[:,0]),np.interp(t,s,p[:,1])]; k=min(int(sig*1.2),n-1)
    if n<5 or k<2: return q
    w=np.exp(-0.5*((np.arange(-k,k+1)*2)/sig)**2); w/=w.sum(); pad=lambda a:np.r_[2*a[0]-a[k:0:-1],a,2*a[-1]-a[-2:-k-2:-1]]; r=np.c_[np.convolve(pad(q[:,0]),w,'valid'),np.convolve(pad(q[:,1]),w,'valid')]; r[0]=q[0]; r[-1]=q[-1]; return r
def join(R):
    R=[[list(map(tuple,q)),w,a,c] for q,w,a,c in R]
    while True:
        at=collections.defaultdict(list)
        for i,r in enumerate(R): at[r[2]].append(i); at[r[3]].append(i)
        ch=0
        for n,l in at.items():
            if len(l)!=2 or l[0]==l[1] or not R[l[0]] or not R[l[1]]: continue
            A,B=R[l[0]],R[l[1]]
            if n not in A[2:] or n not in B[2:] or abs(A[1]-B[1])>3.2: continue
            p=A[0] if A[3]==n else A[0][::-1]; a=A[2] if A[3]==n else A[3]; q=B[0] if B[2]==n else B[0][::-1]; c=B[3] if B[2]==n else B[2]; la,lb=LineString(p).length,LineString(q).length
            m=smooth(p+q[1:],7) if la+lb<900 else np.array(p+q[1:]); R[l[0]]=[list(LineString(m).simplify(.3).coords),round((A[1]*la+B[1]*lb)/(la+lb),1),a,c]; R[l[1]]=None; ch+=1
        R=[r for r in R if r]
        if not ch: return R
def cell(cx,cy):
    x0,y0=cx*1000,cy*1000; X0,Y1=x0-MG,y0+1000+MG; N=int((1000+2*MG)*S); win=box(X0,Y1-N/S,X0+N/S,Y1); core=box(x0,y0,x0+1000,y0+1000)
    px=lambda r:np.array([[(x-X0)*S,(Y1-y)*S] for x,y in r],np.int32); b=np.zeros((N,N),np.uint8); near=BT.query(win)
    for i in near: cv2.fillPoly(b,[px(GE[i].exterior.coords)]+[px(t.coords) for t in GE[i].interiors],255)
    b=b>0; cor=np.zeros((N,N),np.uint8); main=[]
    for o in MAIN:
        l=LineString(o[7])
        if l.intersects(win): cv2.polylines(cor,[px(o[7])],False,1,int(o[3]*2*S)+8); main.append((l,o[3]))
    cor=cor>0; rl=np.zeros((N,N),np.uint8)
    for k,w in (('東武東上線',9),('JR埼京線',20)): cv2.polylines(rl,[px(RAIL[k])],False,1,int(w*S))
    rl=rl>0; rv=np.zeros((N,N),np.uint8)
    for w,p in RIV: cv2.polylines(rv,[px(p)],False,1,int(w*S))
    rv=(rv>0)&~b&~cor; free=~b; fr=free&~cor&~rl&~rv; core0=edt(fr)/S>=10.5; op=(edt(~core0)/S<=10.5)&fr if core0.any() else np.zeros_like(fr); sol=edt(op)/S>=3.6 if op.any() else op.copy(); n,lab,st,_=cv2.connectedComponentsWithStats(sol.astype(np.uint8))
    sm=np.zeros(n,bool); sm[1:]=st[1:,4]<600*S*S; sol[sm[lab]]=False
    blk=b|sol|rl|rv; d=(edt(~blk)/S).astype(np.float32); mk=np.zeros((N,N),np.int32); I=np.nonzero((PX[:,0]>X0)&(PX[:,0]<X0+N/S)&(PX[:,1]>Y1-N/S)&(PX[:,1]<Y1))[0]
    if len(I)<2: return None
    for j,i in enumerate(I): cv2.circle(mk,(int((PX[i,0]-X0)*S),int((Y1-PX[i,1])*S)),3,j+1,-1)
    mk[rl]=len(I)+1; mk[rv]=len(I)+2; L=watershed(np.clip(d*10,0,400).astype(np.int32),mk)
    bd=np.zeros((N,N),bool); bd[:,1:]|=L[:,1:]!=L[:,:-1]; bd[1:]|=L[1:]!=L[:-1]; G=build(skeletonize(bd).astype(np.uint16),multi=True); E=[]
    for a,c,k in G.edges(keys=True):
        p=[tuple(G.nodes[a]['o'])]+[tuple(t) for t in G[a][c][k]['pts']]+[tuple(G.nodes[c]['o'])]; q=np.array(p).astype(int); dd=d[q[:,0],q[:,1]]; bb=blk[q[:,0],q[:,1]]; ln=len(p)/S
        if bb.mean()>0.12 or np.percentile(dd,30)<1.3 or (ln<3 and (G.degree(a)==1 or G.degree(c)==1)): continue
        E.append((a,c,p))
    deg=collections.Counter(); R=[]
    for a,c,p in E: deg[a]+=1; deg[c]+=1
    ds=lambda x,y:d[min(max(int((Y1-y)*S),0),N-1),min(max(int((x-X0)*S),0),N-1)]
    for a,c,p in E:
        q=[(cc/S+X0,Y1-rr/S) for rr,cc in p]; ls=LineString(q); ln=ls.length
        if (a==c and ln<40) or ((deg[a]==1 or deg[c]==1) and ln<9): continue
        if main and np.mean([min(m[0].distance(Point(t))/m[1] for m in main)<0.8 for t in q[::4]])>0.75: continue
        s=smooth(q,9 if ln>30 else 5); dv=np.array([ds(x,y) for x,y in s]); mid=dv[len(dv)//6:len(dv)-len(dv)//6] if len(dv)>8 else dv; w=2*np.percentile(mid,30)-1.0; w=min(w,2*np.percentile(mid,12)+0.4); w=float(min(max(w,3.0),8.5)); R.append([list(LineString(s).simplify(0.35).coords),round(w,1),a,c])
    F=[Polygon(GE[i].exterior) for i in near if GE[i].area>5]; FT=STRtree(F)
    def inb(q):
        l=LineString(q); u=[F[i] for i in FT.query(l) if F[i].intersects(l)]; return l.intersection(unary_union(u)).length/max(l.length,.1) if u else 0
    R=join([r for r in R if inb(r[0])<.3]); out=[]
    # 団地などの広い空き地の中で、1棟のまわりをぐるりと回るだけの線を捨てる
    def ring(q,w):
        l=LineString(q); n=max(3,int(l.length/4)); o=[0,0]
        for i in range(n):
            s=l.length*(i+.5)/n; a,b=l.interpolate(max(0,s-2)),l.interpolate(min(l.length,s+2)); L=a.distance(b) or 1; p=l.interpolate(s); nx,ny=-(b.y-a.y)/L,(b.x-a.x)/L
            for k,e in enumerate((1,-1)):
                x,y=p.x+nx*e*(w/2+6),p.y+ny*e*(w/2+6); r,c=int((Y1-y)*S),int((x-X0)*S); o[k]+=0<=r<N and 0<=c<N and sol[r,c]
        k=0 if o[0]>=o[1] else 1
        if o[k]/n<.5: return False
        if min(o)/n>.5: return True
        side=l.buffer((w/2+16)*(-1 if k==0 else 1),single_sided=True); m=sum(1 for i in FT.query(side) if F[i].intersects(side)); return m/max(l.length,1)*100<3.2
    R=[r for r in R if not ring(r[0],r[1])]; at=collections.Counter(); [at.update((r[2],r[3])) for r in R]; R=[r for r in R if not (at[r[2]]==1 and at[r[3]]==1 and LineString(r[0]).length<70)]
    for q,w,a,c in R: # 1kmの中だけにして、切った端に印をつける
        g=LineString(q).intersection(core)
        for h in getattr(g,'geoms',[g]):
            if h.geom_type=='LineString' and h.length>1.5: out.append([[(round(x,2),round(y,2)) for x,y in h.coords],w])
    # 空き地
    o8=op.astype(np.uint8); cs,_=cv2.findContours(o8,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); OP=[]
    for c in cs:
        if len(c)<20: continue
        g=Polygon([(q[0][0]/S+X0,Y1-q[0][1]/S) for q in c]).buffer(0).buffer(1.2).buffer(-1.2).simplify(.8).intersection(core)
        for h in getattr(g,'geoms',[g]):
            if h.geom_type=='Polygon' and h.area>300: OP.append(list(h.exterior.coords)[:-1])
    # 番地（4mの升目）
    A=np.full((250,250),-1,np.int32)
    for r in range(250):
        yy=y0+1000-2-4*r; rr=int((Y1-yy)*S); cc=((x0+2+4*np.arange(250)-X0)*S).astype(int); v=L[rr,cc]; ok=(v>0)&(v<=len(I)); A[r,ok]=I[v[ok]-1]
    return dict(r=out,o=OP,a=A)
if __name__=='__main__':
    W=pickle.load(open('ward.pkl','rb')); near=W.buffer(420); k,n=int(sys.argv[1]),int(sys.argv[2]); C=[(a,c) for a in range(-9,3) for c in range(-3,7) if box(a*1000,c*1000,a*1000+1000,c*1000+1000).intersects(near)]
    for i,(a,c) in enumerate(C):
        if i%n!=k: continue
        t=time.time(); o=cell(a,c)
        if o: pickle.dump(o,open('c/%d_%d.pkl'%(a,c),'wb'))
        print(i,'/',len(C),(a,c),len(o['r']) if o else None,round(time.time()-t,1),flush=True)
