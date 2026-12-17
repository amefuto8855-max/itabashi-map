"""公団（UR賃貸）・都営・区営・公社の住宅の場所を調べるための材料 -> tools/koudan/osm-dump.json

1. koudan_list.json の住所を国土地理院の住所検索で緯度・経度にする
2. OpenStreetMap から、UR の団地の近く（NEAR_M 以内）の建物と住宅地、住所の点を含む住宅地と、
   名前や管理者が UR・公団・都営・区営・公社・団地名などに当たるもの（区のまわり全体。形も）を取り出す

usage: python3 tools/koudan/dump_osm.py <koudan.osm.pbf> tools/koudan/osm-dump.json
"""
import json, math, os, re, sys, time, urllib.parse, urllib.request
from collections import Counter

import osmium
from shapely.geometry import Polygon, Point
from shapely.prepared import prep

SRC, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
DATA = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))
LIST = json.load(open(os.path.join(HERE, 'koudan_list.json'), encoding='utf-8'))['list']
G = DATA['geo']
R = 6378137.0
MPU = G['R0'] * math.cos(math.radians(G['lat0']))
NEAR_M = 260
WARD = Polygon([tuple(p) for p in DATA['outline']])
if not WARD.is_valid:
    WARD = WARD.buffer(0)
WARD_NEAR = prep(WARD.buffer(300 / MPU))
PAT = re.compile(r'UR|ＵＲ|都市再生機構|都市機構|住宅公団|公団|住宅・都市整備|団地|パークタウン|ゆりの木|けやき台|グリーンプラザ|アンサンブル|アミティ|'
                 r'アーバンライフ|ビュータワー|エステート|蓮根|高島平|都営|区営|公社|住宅供給|ＪＫＫ|JKK|コーシャ|トミンハイム|アパート|住宅|号棟|号館|けやき苑|ハイツ')
KEEP = ('name', 'name:ja', 'operator', 'owner', 'building', 'building:levels', 'landuse', 'residential', 'amenity', 'shop', 'office',
        'addr:full', 'addr:housenumber', 'addr:block_number', 'addr:quarter', 'addr:neighbourhood', 'ref', 'note', 'description', 'source')


def world(lat, lon):
    x = (R * math.radians(lon) - G['X0']) / G['R0']
    y = (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0']
    return x, y


# ---- 1. 住所 -> 緯度・経度（国土地理院の住所検索）----
geo = {}
for c in LIST:
    pts = []
    for a in c['addr']:
        url = 'https://msearch.gsi.go.jp/address-search/AddressSearch?q=' + urllib.parse.quote(a)
        got = None
        for attempt in range(3):
            try:
                req = urllib.request.Request(url, headers={'User-Agent': 'itabashi-map (https://github.com/amefuto8855-max/itabashi-map)'})
                with urllib.request.urlopen(req, timeout=20) as r:
                    res = json.loads(r.read().decode('utf-8'))
                if res:
                    f = res[0]
                    lon, lat = f['geometry']['coordinates']
                    got = {'q': a, 'title': f['properties'].get('title', ''), 'lat': lat, 'lon': lon, 'n': len(res)}
                break
            except Exception as e:
                got = {'q': a, 'error': str(e)}
                time.sleep(2)
        time.sleep(0.4)
        if got and 'lat' in got:
            x, y = world(got['lat'], got['lon'])
            got['x'], got['y'] = round(x, 1), round(y, 1)
            pts.append(got)
        geo.setdefault(c['id'], []).append(got)
    c['pts'] = pts

near_r = NEAR_M / MPU


def tags_of(o):
    return {t.k: t.v for t in o.tags if t.k in KEEP or t.k.startswith('name') or t.k.startswith('addr')}


class H(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.areas, self.nodes, self.stats = [], [], Counter()

    def area(self, a):
        t = tags_of(a)
        isb = 'building' in t
        isr = t.get('landuse') == 'residential'
        named = any(PAT.search(t.get(k, '')) for k in ('name', 'name:ja', 'operator', 'owner'))
        if not (isb or isr or named):
            return
        try:
            for outer in a.outer_rings():
                ring = [world(n.lat, n.lon) for n in outer]
                if len(ring) < 4:
                    continue
                holes = [[world(n.lat, n.lon) for n in inner] for inner in a.inner_rings(outer)]
                poly = Polygon(ring, [h for h in holes if len(h) >= 4])
                if not poly.is_valid:
                    poly = poly.buffer(0)
                if poly.is_empty or not WARD_NEAR.intersects(poly):
                    continue
                self.areas.append((a.orig_id(), 'w' if a.from_way() else 'r', t, poly, isb, isr, named))
                self.stats['building' if isb else 'residential' if isr else 'named'] += 1
        except Exception:
            self.stats['bad'] += 1

    def node(self, n):
        t = tags_of(n)
        if any(PAT.search(t.get(k, '')) for k in ('name', 'name:ja', 'operator', 'owner')):
            x, y = world(n.location.lat, n.location.lon)
            if WARD_NEAR.contains(Point(x, y)):
                self.nodes.append({'id': n.id, 'tags': t, 'x': round(x, 1), 'y': round(y, 1)})


h = H()
h.apply_file(SRC, locations=True)


def poly_out(p):
    p = p.simplify(0.4, preserve_topology=True)
    if p.geom_type != 'Polygon':
        p = max(p.geoms, key=lambda g: g.area)
    return {'ext': [[round(x, 1), round(y, 1)] for x, y in p.exterior.coords][:-1],
            'holes': [[[round(x, 1), round(y, 1)] for x, y in r.coords][:-1] for r in p.interiors]}


out = {'geo': geo, 'complexes': [], 'named_anywhere': [], 'named_nodes': h.nodes}
for c in LIST:
    P = [Point(p['x'], p['y']) for p in c['pts']]
    cands = []
    for oid, typ, t, poly, isb, isr, named in h.areas:
        if not P or c.get('type', 'ur') != 'ur':
            break
        d = min(poly.distance(q) for q in P)
        contains = any(poly.contains(q) for q in P)
        if d <= near_r or (isr and contains):
            cands.append({'id': typ + str(oid), 'kind': 'b' if isb else 'r' if isr else 'n', 'tags': t,
                          'm2': int(poly.area * MPU * MPU), 'd': int(d * MPU), 'in': contains,
                          'c': [round(poly.centroid.x, 1), round(poly.centroid.y, 1)], **poly_out(poly)})
    cands.sort(key=lambda r: (r['d'], -r['m2']))
    out['complexes'].append({'id': c['id'], 'type': c.get('type', 'ur'), 'name': c['name'], 'units': c['units'], 'pts': c['pts'], 'cands': cands})
for oid, typ, t, poly, isb, isr, named in h.areas:
    if named:
        out['named_anywhere'].append({'id': typ + str(oid), 'kind': 'b' if isb else 'r' if isr else 'n', 'tags': t,
                                      'm2': int(poly.area * MPU * MPU), 'c': [round(poly.centroid.x, 1), round(poly.centroid.y, 1)], **poly_out(poly)})

with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))

print(json.dumps(dict(h.stats), ensure_ascii=False))
for g in out['complexes']:
    kinds = Counter(r['kind'] for r in g['cands'])
    named = [r['tags'].get('name', '') for r in g['cands'] if r['tags'].get('name')]
    print(g['name'], g['units'], '| points', [(p.get('title'), p.get('lat'), p.get('lon')) for p in g['pts']],
          '| cands', dict(kinds), '| names', named[:25])
print('named anywhere', len(out['named_anywhere']), [r['tags'].get('name') for r in out['named_anywhere'] if re.search(r'都営|区営|公社|コーシャ|トミンハイム', r['tags'].get('name', ''))][:400])
print('named nodes', len(h.nodes), [n['tags'].get('name') for n in h.nodes][:120])
print('bytes', os.path.getsize(OUT))
