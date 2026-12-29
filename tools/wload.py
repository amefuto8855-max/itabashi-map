# 板橋区とまわりの建物を、1棟ずつにまとめる
import sys,json,pickle,time,collections; sys.path.insert(0,'/home/claude/drive')
from load import load,loc
from shapely.geometry import Polygon,MultiPolygon
from shapely.prepared import prep
t=time.time(); a=json.load(open('/home/claude/machi-wt/area.json'))['a']['板橋区']
def ring(r):
    y,x=r[0],r[1]; o=[loc(y/1e4,x/1e4)]
    for i in range(2,len(r)-1,2): y+=r[i]; x+=r[i+1]; o.append(loc(y/1e4,x/1e4))
    return o
WP=[Polygon(ring(r)).buffer(0) for r in a['r']]; W=max(WP,key=lambda p:p.area); print('区の広さkm2',round(W.area/1e6,2),'範囲',[round(v) for v in W.bounds],len(WP))
pickle.dump(W,open('ward.pkl','wb'))
U=load(); print('読んだ棟',len(U),round(time.time()-t)); near=prep(W.buffer(900)); O=[]; big=0
for k,(g,p) in U.items():
    h=float(p.get('measuredHeight') or 0)
    for q in (g.geoms if g.geom_type=='MultiPolygon' else [g]):
        if q.geom_type!='Polygon' or q.area<2: continue
        if near.intersects(q): O.append((k,q,h))
print('使う棟',len(O),collections.Counter(int(h//10)*10 for _,_,h in O).most_common(8)); pickle.dump(O,open('b.pkl','wb')); print(round(time.time()-t),'秒')
