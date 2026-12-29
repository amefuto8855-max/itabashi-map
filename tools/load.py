import mapbox_vector_tile as mvt, math, json, glob, os
from shapely.geometry import shape, Polygon, MultiPolygon, box
from shapely.ops import unary_union
import collections
B='/home/claude/indigo-lab/plateau-tokyo23ku-building-mvt-2020/16/'
LA0,LO0=35.7500,139.7060
KX=math.cos(math.radians(LA0))*111319.49; KY=110940.0
def tl(x,y,z=16):
    n=2**z; return math.degrees(math.atan(math.sinh(math.pi*(1-2*y/n)))), x/n*360-180
def loc(la,lo): return (lo-LO0)*KX,(la-LA0)*KY
def load():
    out=collections.defaultdict(list); pr={}
    for f in glob.glob(B+'*/*.pbf'):
        x=int(f.split('/')[-2]); y=int(f.split('/')[-1][:-4]); d=mvt.decode(open(f,'rb').read(),default_options={'y_coord_down':True}); L=d['bldg']; E=L['extent']
        for ft in L['features']:
            g=ft['geometry']; ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
            for p in ps:
                rs=[]
                for r in p:
                    q=[]
                    for a,b in r:
                        la,lo=tl(x+a/E,y+b/E); q.append(loc(la,lo))
                    rs.append(q)
                if len(rs[0])>=4:
                    P=Polygon(rs[0],rs[1:]).buffer(0)
                    if P.area>0: out[ft['properties'].get('建物ID') or ft['properties'].get('gml_id') or id(ft)].append(P); pr[ft['properties'].get('建物ID') or ft['properties'].get('gml_id') or id(ft)]=ft['properties']
    return {k:(unary_union(v),pr[k]) for k,v in out.items()}
if __name__=='__main__':
    U=load(); print(len(U)); k=next(iter(U)); print(U[k][1])
    hs=sorted(float(p.get('measuredHeight') or 0) for g,p in U.values()); print(hs[:3],hs[len(hs)//2],hs[-5:]); print(collections.Counter(k for g,p in U.values() for k in p).most_common(40))
