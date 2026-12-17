"""公団（UR賃貸）の団地 -> koudan-v1.json（地図の公団のピン）

材料: koudan_list.json（URの一覧の板橋区15団地）、osm-dump.json（住所の場所と OpenStreetMap の建物・住宅地。
dump_osm.py が GitHub Actions で作る）、landuse-v1.json（PLATEAU の建物の形）
団地ごとに RULES のやり方で団地の建物の形（sites）を決める。地図は sites の中にある総戸数のピンを公団のピンにし、
中にピンがない団地には c（いちばん大きい建物の真ん中、建物が分からない団地は住所の場所）にピンを置く

usage: python3 tools/koudan/build_koudan.py   (リポジトリの中で。koudan-v1.json を書く)
"""
import json, math, os, re
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
LIST = json.load(open(os.path.join(HERE, 'koudan_list.json'), encoding='utf-8'))
DUMP = json.load(open(os.path.join(HERE, 'osm-dump.json'), encoding='utf-8'))
LU = json.load(open(os.path.join(ROOT, 'landuse-v1.json'), encoding='utf-8'))
DATA = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))
G = DATA['geo']
MPU = G['R0'] * math.cos(math.radians(G['lat0']))
PINS = DATA['pins']

# how the buildings of each 団地 are found
#  near:    the PLATEAU home building with the spot (the address, or `at`) in it, else the nearest one of at least m2
#           within d metres; join: also the home buildings joined to it (a building in parts); hull: its outline with
#           the courtyard
#  in_area: the PLATEAU buildings of at least m2 inside the OpenStreetMap area of that name that are homes of at least
#           big m2 or have a 総戸数 pin of at least pin 戸 (a 号棟 with shops below is not a home in PLATEAU)
#  osm_re:  the OpenStreetMap buildings whose names match
#  at_pins: the PLATEAU buildings under the 総戸数 pins of these 戸数 within d metres of the address
#  point:   no building known: a pin at the address
#  near_pin: also a 総戸数 pin of at least min 戸 within d metres of those buildings (a pin put beside its building)
# `at` = the HELLO CYCLING port named 「UR賃貸住宅 （団地名）」 in OpenStreetMap, on the 団地's ground
RULES = {
    'shimura1': {'near': {'d': 30, 'm2': 200}},
    'takashimadaira': {'in_area': {'name': '高島平二丁目', 'm2': 600, 'big': 900, 'pin': 100}, 'near_pin': {'d': 20, 'min': 100}},
    'narimasu2': {'near': {'d': 25, 'm2': 300}},
    'funado2': {'near': {'d': 40, 'm2': 250}},
    'yurinoki_kita': {'osm_re': r'^ゆりの木通り北\d+号棟$'},
    'estate_nishidai': {'near': {'d': 20, 'm2': 200, 'at': [-1867.5, -356.7]}},
    'sakashita_keyakidai': {'at_pins': {'n': [177, 164], 'd': 150}},
    'greenplaza_kaga': {'near': {'d': 40, 'm2': 150, 'join': True}},
    'ensemble_oyamanishi': {'near': {'d': 15, 'm2': 100}},
    'estate_maeno': {'near': {'d': 15, 'm2': 500, 'join': True, 'hull': True}},
    'yurinoki_higashi': {'osm_re': r'^URアーバンライフゆりの木通り東\d+号棟$'},
    'shinhasune': {'in_area': {'name': '新蓮根団地', 'm2': 300, 'big': 300, 'pin': 10}},
    'amity_oyamanishi': {'at_pins': {'n': [33, 41], 'd': 60}},
    'itabashi_viewtower': {'osm_re': r'^板橋ビュータワー$'},
    'yurinoki_33': {'osm_re': r'^ゆりの木通り33番街\d+号棟$'},
}
BUF_M = 3          # a site is the building's shape and this much around it
ADDR = {           # the address shown (as on the UR pages)
    'takashimadaira': '板橋区高島平2ほか', 'shinhasune': '板橋区蓮根2-30ほか', 'yurinoki_kita': '板橋区赤塚新町3',
    'yurinoki_higashi': '練馬区田柄2-42、板橋区赤塚新町3-34', 'yurinoki_33': '板橋区赤塚新町3-33', 'sakashita_keyakidai': '板橋区坂下2-1',
}

# PLATEAU buildings (class 0 = home)
q = LU['q']
blds = []
for r in LU['b']:
    x, y = r[1], r[2]
    pts = [(x / q, y / q)]
    for j in range(3, len(r), 2):
        x += r[j]; y += r[j + 1]
        pts.append((x / q, y / q))
    if len(pts) >= 3:
        p = Polygon(pts)
        if not p.is_valid:
            p = p.buffer(0)
        if not p.is_empty:
            blds.append((r[0], p))


def m2(g):
    return g.area * MPU * MPU


def ring_of(p):
    p = p.buffer(BUF_M / MPU, join_style=2).simplify(0.3)
    if p.geom_type != 'Polygon':
        p = max(p.geoms, key=lambda g: g.area)
    out = []
    for x, y in list(p.exterior.coords)[:-1]:
        out += [round(x, 1), round(y, 1)]
    return out


out, report = [], []
dump = {c['id']: c for c in DUMP['complexes']}
for c in LIST['list']:
    d = dump[c['id']]
    rule = RULES[c['id']]
    pts = [Point(p['x'], p['y']) for p in d['pts']]
    shapes = []
    if 'near' in rule:
        rn = rule['near']
        pt = Point(*rn['at']) if 'at' in rn else pts[0]
        homes = [p for k, p in blds if k == 0 and p.distance(pt) * MPU <= 200]
        inside = [p for p in homes if p.contains(pt)]
        if inside:
            shapes = [max(inside, key=lambda g: g.area)]
        else:
            cand = [p for p in homes if m2(p) >= rn['m2'] and p.distance(pt) * MPU <= rn['d']]
            if cand:
                shapes = [min(cand, key=lambda g: g.distance(pt))]
        if shapes and rn.get('join'):
            for _ in range(4):
                more = [p for p in homes if p not in shapes and m2(p) >= 150 and any(p.distance(s) * MPU < 1.5 for s in shapes)]
                if not more:
                    break
                shapes += more
        if shapes and rn.get('hull'):
            shapes = [unary_union(shapes).convex_hull]
    elif 'in_area' in rule:
        ra = rule['in_area']
        area = next(Polygon(r['ext'], r['holes']) for r in d['cands'] if r['tags'].get('name') == ra['name'] and r['kind'] in ('n', 'r'))
        for k, p in blds:
            if m2(p) < ra['m2'] or not area.contains(p.representative_point()):
                continue
            if (k == 0 and m2(p) >= ra['big']) or any(pn[2] >= ra['pin'] and p.contains(Point(pn[0], pn[1])) for pn in PINS):
                shapes.append(p)
    elif 'osm_re' in rule:
        rx = re.compile(rule['osm_re'])
        seen = set()
        for r in d['cands']:
            if r['kind'] == 'b' and rx.search(r['tags'].get('name', '')) and r['id'] not in seen:
                seen.add(r['id'])
                shapes.append(Polygon(r['ext'], r['holes']))
    elif 'at_pins' in rule:
        pt = pts[0]
        for n in rule['at_pins']['n']:
            pp = [Point(p[0], p[1]) for p in PINS if p[2] == n and Point(p[0], p[1]).distance(pt) * MPU <= rule['at_pins']['d']]
            for q_ in pp:
                under = [p for k, p in blds if p.contains(q_)]
                if under:
                    shapes.append(max(under, key=lambda g: g.area))
    sites = [ring_of(s) for s in shapes]
    if shapes and 'near_pin' in rule:
        U = unary_union(shapes)
        for pn in PINS:
            pt = Point(pn[0], pn[1])
            if pn[2] >= rule['near_pin']['min'] and not U.buffer(BUF_M / MPU).contains(pt) and U.distance(pt) * MPU <= rule['near_pin']['d']:
                sites.append(ring_of(pt.buffer(3 / MPU, 2)))
    if shapes:
        big = max(shapes, key=lambda g: g.area)
        cp = big.representative_point()
        cxy = [round(cp.x, 1), round(cp.y, 1)]
    else:
        cxy = [d['pts'][0]['x'], d['pts'][0]['y']]
    # the 総戸数 pins inside (for the report; the map works it out again)
    S = [Polygon([(r[i], r[i + 1]) for i in range(0, len(r), 2)]) for r in sites]
    inpins = [p for p in PINS if any(s.contains(Point(p[0], p[1])) for s in S)]
    addr = ADDR.get(c['id'], c['addr'][0].replace('東京都', '').replace('一丁目', '1-').replace('二丁目', '2-').replace('三丁目', '3-').replace('四丁目', '4-'))
    item = {'name': c['name'], 'units': c['units'], 'year': c['year'], 'addr': addr, 'sites': sites, 'c': cxy}
    if c.get('ur'):
        item['url'] = 'https://www.ur-net.go.jp/chintai/kanto/tokyo/' + c['ur'] + '.html'
    out.append(item)
    report.append((c['name'], c['units'], len(shapes), int(sum(m2(s) for s in shapes)), len(inpins), sum(p[2] for p in inpins)))

res = {'v': 1, 'src': 'UR都市機構「UR賃貸住宅ストック 個別団地類型（案）一覧」の板橋区の団地（管理戸数はR8.3末）。建物の形は PLATEAU（国土交通省）と OpenStreetMap',
       'k': out}
with open(os.path.join(ROOT, 'koudan-v1.json'), 'w', encoding='utf-8') as f:
    json.dump(res, f, ensure_ascii=False, separators=(',', ':'))
print('団地 | 戸数 | 建物 | 建物の面積m2 | 中のピン | ピンの戸数の計')
for r in report:
    print(' | '.join(str(v) for v in r))
print('bytes', os.path.getsize(os.path.join(ROOT, 'koudan-v1.json')))
