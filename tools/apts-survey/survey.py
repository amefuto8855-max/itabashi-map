"""共同住宅の点が戸建てや物置に付いていないかを確かめる材料を集める -> tools/apts-survey/survey.json（調べ終わったら消す）

1. PLATEAU の板橋区の建物のうち用途が共同住宅（412）の建物: 場所・建築面積・階数・高さ・耐火の区分・文字の属性（物置など）
   と、用途ごとの大きさの分布
2. OpenStreetMap の建物のうち、種類（house / apartments など）か名前のある建物: 場所・面積・種類・名前
道路と建物のデータ（roads.yml）は作り直さない。

usage: python3 tools/apts-survey/survey.py tools/apts-survey/survey.json
"""
import json, math, os, re, sys, time, urllib.parse, urllib.request
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'roads'))
import plateau as P   # noqa: E402
from shapely.geometry import Polygon   # noqa: E402

G = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))['geo']
R = 6378137.0
MPU = G['R0'] * math.cos(math.radians(G['lat0']))
BBOX = '35.7300,139.6170,35.8060,139.7300'
OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter',
            'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter']
GEOM = {'posList', 'pos', 'lowerCorner', 'upperCorner', 'creationDate', 'buildingID', 'measuredHeight', 'CountryName'}


def world(lat, lon):
    return ((R * math.radians(lon) - G['X0']) / G['R0'],
            (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0'])


def plateau():
    P.CACHE = 'plateau-cache'
    os.makedirs(P.CACHE, exist_ok=True)
    cat = P.catalog('13119')
    files = [f['url'] for f in cat['files'].get('bldg', [])]
    t0 = time.time()
    rows, seen = [], set()
    tags = defaultdict(Counter)
    size = defaultdict(Counter)
    for k, url in enumerate(files):
        for src in P.documents(P.fetch(url)):
            for el, dim in P.each(src, 'Building'):
                use = P.usage_of(el)
                loc = bid = hgt = flo = fire = ''
                vals = []
                for e in el.iter():
                    n = P.local(e.tag)
                    t = (e.text or '').strip()
                    if not n or not t or len(e):
                        continue
                    if n == 'LocalityName':
                        loc = loc or t
                    elif n == 'buildingID':
                        bid = bid or t
                    elif n == 'measuredHeight':
                        hgt = hgt or t
                    elif n == 'storeysAboveGround':
                        flo = flo or t
                    elif n == 'fireproofStructureType':
                        fire = fire or t
                    if n == 'value':
                        nm = e.getparent().get('name') or ''
                        vals.append([nm, t])
                        n = 'value:' + nm
                    if use == '412' and n not in GEOM:
                        tags[n][t[:40]] += 1
                if '板橋区' not in loc or bid in seen:
                    continue
                seen.add(bid)
                foot = P.footprints(el, dim, Counter())
                if not foot:
                    continue
                g = Polygon([world(p[0], p[1]) for p in max(foot, key=len)]).buffer(0)
                if g.is_empty:
                    continue
                m2 = g.area * MPU * MPU
                fl = int(float(flo)) if re.match(r'^\d+(\.0*)?$', flo) else 0
                size[use]['%d|%d' % (min(int(m2 // 10) * 10, 300), min(fl, 6))] += 1
                if use == '412':
                    c = g.centroid if g.contains(g.centroid) else g.representative_point()
                    rows.append([round(c.x, 1), round(c.y, 1), round(m2, 1), fl, float(hgt or 0), fire, vals])
        print('file', k + 1, '/', len(files), len(rows), round(time.time() - t0), 's', flush=True)
    print('tags on 412 buildings:')
    for n, c in sorted(tags.items(), key=lambda x: -sum(x[1].values())):
        print('  %s  n=%d kinds=%d  %s' % (n, sum(c.values()), len(c), c.most_common(14)))
    return rows, {u: dict(c) for u, c in size.items()}


def osm():
    q = '[out:json][timeout:170];(way["building"]["building"!="yes"](%s);way["building"]["name"](%s););out tags geom;' % (BBOX, BBOX)
    for u in OVERPASS:
        for i in range(2):
            try:
                req = urllib.request.Request(u, data=urllib.parse.urlencode({'data': q}).encode(),
                                             headers={'User-Agent': 'itabashi-map (https://github.com/amefuto8855-max/itabashi-map)'})
                with urllib.request.urlopen(req, timeout=200) as r:
                    d = json.loads(r.read().decode('utf-8'))
                if d.get('elements'):
                    print('overpass', u, len(d['elements']), flush=True)
                    out, kinds = [], Counter()
                    for e in d['elements']:
                        g = e.get('geometry') or []
                        if len(g) < 4:
                            continue
                        p = Polygon([world(a['lat'], a['lon']) for a in g]).buffer(0)
                        if p.is_empty:
                            continue
                        c = p.representative_point()
                        t = e.get('tags', {})
                        kinds[t['building']] += 1
                        out.append([round(c.x, 1), round(c.y, 1), round(p.area * MPU * MPU, 1), t['building'], t.get('name', ''), t.get('building:levels', '')])
                    print('kinds', kinds.most_common(40))
                    return out
                print('overpass empty', u, str(d)[:200], flush=True)
            except Exception as ex:
                print('overpass failed', u, repr(ex)[:200], flush=True)
            time.sleep(8)
    return []


if __name__ == '__main__':
    o = osm()
    rows, size = plateau()
    json.dump({'apts': rows, 'size': size, 'osm': o}, open(sys.argv[1], 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('apts', len(rows), 'osm', len(o), 'bytes', os.path.getsize(sys.argv[1]))
