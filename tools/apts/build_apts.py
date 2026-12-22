"""共同住宅（アパート・マンション）の場所 -> apts-v1.json（地図の小さな点）

PLATEAU（国土交通省）の板橋区の建物のうち、用途が共同住宅（412）の建物の場所を集める。
総戸数のピンがある建物と、公的住宅（koudan-v1.json）の建物は、ピンが出ているので入れない。
GitHub Actions で動かす（apts.yml）。道路と建物のデータ（roads.yml）は作り直さない。

apts-v1.json: {v, src, q, n, p: [x0*q, y0*q, dx, dy, ...]（地図の座標。前の点との差）, f: [地上の階数（不明は0）, ...]}

usage: python3 tools/apts/build_apts.py apts-v1.json
"""
import json, math, os, sys, time
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'roads'))
import plateau as P   # noqa: E402  (only its functions; tools/roads is not changed)
from shapely.geometry import Polygon, Point   # noqa: E402
from shapely.strtree import STRtree   # noqa: E402

DATA = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))
G = DATA['geo']
R = 6378137.0
MPU = G['R0'] * math.cos(math.radians(G['lat0']))
Q = 2
ATTR = ('storeysAboveGround', 'buildingStructureType', 'buildingStructureOrgType', 'fireproofStructureType',
        'detailedUsage', 'LocalityName', 'buildingID')


def world(lat, lon):
    x = (R * math.radians(lon) - G['X0']) / G['R0']
    y = (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0']
    return x, y


def main(out):
    ward = Polygon([(x, y) for x, y in DATA['outline']]).buffer(0)
    pins = [Point(p[0], p[1]) for p in DATA['pins']]
    ptree = STRtree(pins)
    K = json.load(open(os.path.join(ROOT, 'koudan-v1.json'), encoding='utf-8'))['k']
    sites = []
    for d in K:
        for r in d['sites']:
            sites.append(Polygon([(r[i], r[i + 1]) for i in range(0, len(r), 2)]).buffer(0))
    stree = STRtree(sites)

    P.CACHE = 'plateau-cache'
    os.makedirs(P.CACHE, exist_ok=True)
    cat = P.catalog('13119')
    files = [f['url'] for f in cat['files'].get('bldg', [])]
    print('PLATEAU', cat.get('cityName'), cat.get('year'), 'bldg files', len(files), flush=True)
    t0 = time.time()
    st, uses, floors, struct, org, fire = Counter(), Counter(), Counter(), Counter(), Counter(), Counter()
    seen, rows = set(), []
    for k, url in enumerate(files):
        path = P.fetch(url)
        for src in P.documents(path):
            for el, dim in P.each(src, 'Building'):
                st['buildings'] += 1
                use = P.usage_of(el)
                uses[use] += 1
                if use != '412':
                    continue
                a = {}
                for e in el.iter():
                    n = P.local(e.tag)
                    if n in ATTR and e.text and e.text.strip() and n not in a:
                        a[n] = e.text.strip()
                bid = a.get('buildingID')
                if bid and bid in seen:
                    st['twice'] += 1
                    continue
                if bid:
                    seen.add(bid)
                loc = a.get('LocalityName', '')
                foot = P.footprints(el, dim, Counter())
                if not foot:
                    st['no shape'] += 1
                    continue
                ring = max(foot, key=len)
                poly = Polygon([world(p[0], p[1]) for p in ring]).buffer(0)
                if poly.is_empty:
                    st['no shape'] += 1
                    continue
                c = poly.centroid if poly.contains(poly.centroid) else poly.representative_point()
                if loc:
                    if '板橋区' not in loc:
                        st['other ward'] += 1
                        continue
                elif not ward.contains(c):
                    st['outside'] += 1
                    continue
                st['412 in 板橋区'] += 1
                near = poly.buffer(3 / MPU)
                if any(near.contains(pins[int(i)]) for i in ptree.query(near)):
                    st['has a 総戸数 pin'] += 1
                    continue
                if any(sites[int(i)].contains(c) for i in stree.query(c)):
                    st['公的住宅'] += 1
                    continue
                f = a.get('storeysAboveGround', '')
                fl = int(float(f)) if f.replace('.', '', 1).isdigit() else 0
                floors[fl] += 1
                struct[a.get('buildingStructureType', '-')] += 1
                org[a.get('buildingStructureOrgType', '-')] += 1
                fire[a.get('fireproofStructureType', '-')] += 1
                rows.append((c.x, c.y, fl))
        print('file', k + 1, '/', len(files), dict(st), round(time.time() - t0), 's', flush=True)
    print('usage', dict(uses.most_common()))
    print('stats', json.dumps(dict(st), ensure_ascii=False))
    print('floors', sorted(floors.items()))
    print('buildingStructureType', dict(struct.most_common()))
    print('buildingStructureOrgType', dict(org.most_common()))
    print('fireproofStructureType', dict(fire.most_common()))
    # nearby points next to each other (bands of 50 units, then x): small differences
    rows.sort(key=lambda r: (int(r[1] // 50), r[0]))
    p, f, lx, ly = [], [], 0, 0
    for x, y, fl in rows:
        ix, iy = int(round(x * Q)), int(round(y * Q))
        p += [ix - lx, iy - ly]
        lx, ly = ix, iy
        f.append(fl)
    res = {'v': 1, 'src': 'PLATEAU（国土交通省）板橋区 %s の共同住宅' % cat.get('year'), 'q': Q, 'n': len(rows), 'p': p, 'f': f}
    with open(out, 'w', encoding='utf-8') as fo:
        json.dump(res, fo, ensure_ascii=False, separators=(',', ':'))
    print('kept', len(rows), 'bytes', os.path.getsize(out))


if __name__ == '__main__':
    main(sys.argv[1])
