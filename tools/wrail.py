# 線路の位置を、国土数値情報の線から始めて、建物のすき間の真ん中へ寄せる
import json,numpy as np,math
from shapely.geometry import LineString,Point
from shapely.ops import linemerge
X0,Y1=-8400,6700; d=np.load('gap.npz')['d'].astype(np.float32); RS=json.load(open('rs.json')); ST=json.load(open('st.json'))
def one(name):
    m=linemerge([LineString(p) for p in RS[name]]); m=max(getattr(m,'geoms',[m]),key=lambda l:l.length); return m
def adj(L,cap,rng,lam):
    n=int(L.length/4); P=[]; N=[]
    for i in range(n+1):
        s=L.length*i/n; a,b=L.interpolate(max(0,s-15)),L.interpolate(min(L.length,s+15)); l=a.distance(b) or 1; p=L.interpolate(s); P.append((p.x,p.y)); N.append((-(b.y-a.y)/l,(b.x-a.x)/l))
    P=np.array(P);N=np.array(N); O=np.arange(-rng,rng+.1,.5); g=np.zeros((n+1,len(O)))
    for j,o in enumerate(O):
        x=P[:,0]+N[:,0]*o; y=P[:,1]+N[:,1]*o; r=np.clip(np.round(Y1-y).astype(int),0,d.shape[0]-1); c=np.clip(np.round(x-X0).astype(int),0,d.shape[1]-1); g[:,j]=np.minimum(d[r,c],cap)-0.05*abs(o)
    # 前後でなめらかに
    best=g[0].copy(); bk=[]; D=lam*(O[:,None]-O[None,:])**2
    for i in range(1,n+1):
        t=best[None,:]-D; k=t.argmax(1); bk.append(k); best=t[np.arange(len(O)),k]+g[i]
    j=int(best.argmax()); path=[j]
    for k in bk[::-1]: j=int(k[j]); path.append(j)
    o=O[np.array(path[::-1])]; w=np.exp(-.5*(np.arange(-15,16)/7)**2); w/=w.sum(); o=np.convolve(np.pad(o,15,'edge'),w,'valid'); q=P+N*o[:,None]
    r=np.clip(np.round(Y1-q[:,1]).astype(int),0,d.shape[0]-1); c=np.clip(np.round(q[:,0]-X0).astype(int),0,d.shape[1]-1); return LineString(q).simplify(.25),o,d[r,c]
out={}
for name,cap,rng,lam in(('東武東上線',6,13,8),('都営三田線',5,8,12),('JR埼京線',8,14,8)):
    L=one(name); C=list(L.coords)
    if C[0][0]<C[-1][0]: C=C[::-1]
    L=LineString([c[:2] for c in C]); q,o,w=adj(L,cap,rng,lam); print(name,'長さ',round(L.length),'ずらした量 中央',round(float(np.median(o)),1),'最大',round(float(abs(o).max()),1),'すき間の半分 10/50%',np.round(np.percentile(w,[10,50]),1),'点',len(q.coords)); out[name]=[[round(x,1),round(y,1)] for x,y in q.coords]
R0=LineString(json.load(open('../rail2.json'))); A=LineString(out['東武東上線']); print('大山の線路との差 m',[round(A.distance(Point(p)),1) for p in list(R0.coords)[::12]])
json.dump(out,open('rail.json','w'))
