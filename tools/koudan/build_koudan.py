"""公的住宅（公団＝UR賃貸・都営・区営・改良・公社）-> koudan-v1.json（地図の「公」「都」「区」「社」のピン）

材料: koudan_list.json（一覧）、osm-dump.json（住所の場所と OpenStreetMap の名前の付いた建物・住宅地。
dump_osm.py が GitHub Actions で作る）、landuse-v1.json（PLATEAU の建物の形）、data-v2.json（総戸数のピン）
団地ごとに建物の形（sites）を決める。地図は sites の中にある総戸数のピンをその団地のピンにし（先に並ぶ団地が先）、
中にピンがない団地には c にピンを置く

建物の決め方
  UR（公団）: RULES（団地ごとに確かめたやり方）
  ほか: 1. OpenStreetMap の住宅地・建物で、名前に団地名が入っているもの（住所から 400 m まで。いちばん長い団地名に当たる
           団地のもの）。住宅地ならその中の PLATEAU の建物
        2. 1. がない（または戸数が足りない）とき: 住所の区画（車の通る道で囲まれた所）の中から
           120戸未満の団地: 総戸数が団地の戸数の 0.4〜2.5 倍の建物のうち、住所に近く戸数の近いもの1つ
           120戸以上の団地: 住所に近い総戸数のある建物を、総戸数の計が団地の戸数の 85% になるまで（150% は超えない）。
           足りなければ、取った建物のすぐ横の大きい建物。区画に総戸数のある建物がなければ、区画の大きい建物
        3. どれもないとき: 住所の場所の建物（総戸数が団地の戸数とかけ離れていなければ）。なければ住所の場所にピン
  区立高齢者住宅（けやき苑）: 住所（号まで）の場所の建物
  取りこぼし: 団地の戸数に足りない分を、団地の建物から 40 m までの総戸数のある住宅で足す（同じ区画か団地の棟らしい住宅。
  戸数の 95% になるまで、110% は超えない）。総戸数のピンが1本もない小さい団地は、住所から 40 m までの戸数の近い住宅1つ
  住所から決めた団地には est = 1、足した建物には se（その sites の番号）を付ける（地図に「建物は推定」と出す）。
  同じ街区で分けられない団地は MERGE で1つにする

usage: python3 tools/koudan/build_koudan.py   (リポジトリの中で。koudan-v1.json を書く)
"""
import json, math, os, re, unicodedata
from collections import Counter
from shapely.geometry import Polygon, Point, LineString
from shapely.ops import unary_union, polygonize
from shapely.strtree import STRtree

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
LIST = json.load(open(os.path.join(HERE, 'koudan_list.json'), encoding='utf-8'))
DUMP = json.load(open(os.path.join(HERE, 'osm-dump.json'), encoding='utf-8'))
LU = json.load(open(os.path.join(ROOT, 'landuse-v1.json'), encoding='utf-8'))
DATA = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))
G = DATA['geo']
MPU = G['R0'] * math.cos(math.radians(G['lat0']))
PINS = DATA['pins']
PIN_PTS = [Point(p[0], p[1]) for p in PINS]
PIN_TREE = STRtree(PIN_PTS)

# ---- UR（公団）: 団地ごとに確かめたやり方 ----
#  near:    the PLATEAU home building with the spot (the address, or `at`) in it, else the nearest one of at least m2
#           within d metres; join: also the home buildings joined to it (a building in parts); hull: its outline with
#           the courtyard
#  in_area: the PLATEAU buildings of at least m2 inside the OpenStreetMap area of that name that are homes of at least
#           big m2 or have a 総戸数 pin of at least pin 戸 (a 号棟 with shops below is not a home in PLATEAU)
#  osm_re:  the OpenStreetMap buildings whose names match
#  at_pins: the PLATEAU buildings under the 総戸数 pins of these 戸数 within d metres of the address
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
NAME_D_M = 400     # an OpenStreetMap feature named for a 団地 counts within this of its address
NEAR_D_M = 30      # 2.: the nearest home building within this
EXP_MIN = 120      # 3.: for 団地 of at least this many 戸
MERGE = {          # 団地 at the same 街区 that cannot be told apart: drawn as one
    'kosha04': ['kosha05'],        # コーシャハイム向原・コーシャハイム向原ガーデンコート（向原3-7）
    'toei05': ['toei04'],          # 板橋幸町アパート・幸町アパート（幸町45）
}
MERGE_NAME = {'kosha04': 'コーシャハイム向原・ガーデンコート', 'toei05': '板橋幸町アパート・幸町アパート'}
ALIAS = {'toei07': ['西台団地']}   # OpenStreetMap の「都営西台団地」
ADDR = {           # the address shown for UR (as on the UR pages)
    'takashimadaira': '高島平2ほか', 'shinhasune': '蓮根2-30ほか', 'yurinoki_kita': '赤塚新町3',
    'yurinoki_higashi': '赤塚新町3-34（一部は練馬区田柄2-42）', 'yurinoki_33': '赤塚新町3-33', 'sakashita_keyakidai': '坂下2-1',
}

# ---- PLATEAU buildings (class 0 = home, 1 = not a home; class 2 is land that is not lived on, not a building) ----
q = LU['q']
B_POLY, B_CLS = [], []
for r in LU['b']:
    if r[0] == 2:
        continue
    x, y = r[1], r[2]
    pts = [(x / q, y / q)]
    for j in range(3, len(r), 2):
        x += r[j]; y += r[j + 1]
        pts.append((x / q, y / q))
    if len(pts) >= 3:
        p = Polygon(pts)
        if not p.is_valid:
            p = p.buffer(0)
        if not p.is_empty and p.area > 0:
            B_POLY.append(p); B_CLS.append(r[0])
B_TREE = STRtree(B_POLY)


def m2(g):
    return g.area * MPU * MPU


def blds_near(g, d_m, home=None):
    idx = B_TREE.query(g.buffer(max(d_m, 0.01) / MPU))
    return [int(i) for i in idx if (home is None or (B_CLS[int(i)] == 0) == home) and B_POLY[int(i)].distance(g) * MPU <= d_m]


def pins_in(g):
    return [int(i) for i in PIN_TREE.query(g) if g.contains(PIN_PTS[int(i)])]


def ring_of(p):
    p = p.buffer(BUF_M / MPU, join_style=2).simplify(0.3)
    if p.geom_type != 'Polygon':
        p = max(p.geoms, key=lambda g: g.area)
    out = []
    for x, y in list(p.exterior.coords)[:-1]:
        out += [round(x, 1), round(y, 1)]
    return out


KAN = {'一': '1', '二': '2', '三': '3', '四': '4', '五': '5', '六': '6', '七': '7', '八': '8', '九': '9'}


def norm(s):
    s = unicodedata.normalize('NFKC', s or '')
    s = re.sub(r'[\s・]', '', s)
    s = re.sub(r'([一二三四五六七八九])丁目', lambda m: KAN[m.group(1)] + '丁目', s)
    s = re.sub(r'第([一二三四五六七八九])', lambda m: '第' + KAN[m.group(1)], s)
    s = re.sub(r'^(東京都)?(板橋区)?(都営住宅|都営|東京都営|板橋区営|区営住宅|区営|東京都住宅供給公社|公社|JKK)', '', s)
    s = re.sub(r'^第(\d)(.+?)(アパート|住宅)$', lambda m: m.group(2) + '第' + m.group(1) + m.group(3), s)
    return s


def variants(c):
    n = norm(c['name'])
    v = {n} | {norm(a) for a in ALIAS.get(c['id'], [])}
    if n.startswith('板橋') and len(n) > 4:
        v.add(n[2:])
    return v


dump = {c['id']: c for c in DUMP['complexes']}
CPLX = LIST['list']
for c in CPLX:
    c['P'] = [Point(p['x'], p['y']) for p in dump[c['id']]['pts']]
# 区立高齢者住宅（けやき苑）: 板橋区のページ（区立高齢者住宅のご案内）の3苑。民間の建物の一部を区が借りている。戸数は3苑で81戸
# （苑ごとの戸数は出ていない）。場所は国土地理院の住所検索で調べた住所の点（号まで）
KEYAKI = [('keyaki1', '成増けやき苑', '成増4-37-1', 35.786007, 139.637726),
          ('keyaki2', '小豆沢けやき苑', '小豆沢4-19-18', 35.781033, 139.69783),
          ('keyaki3', '大谷口上町けやき苑', '大谷口上町84-5', 35.746517, 139.687866)]
for kid, nm, show, lat, lon in KEYAKI:
    wx = (6378137.0 * math.radians(lon) - G['X0']) / G['R0']
    wy = (G['Y0'] - 6378137.0 * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0']
    CPLX.append({'id': kid, 'type': 'keyaki', 'name': nm, 'units': 0, 'show': show, 'P': [Point(wx, wy)]})

# ---- 1. OpenStreetMap features named for a 団地: each goes to the 団地 with the longest name in it, then the nearest ----
for f in DUMP['named_anywhere']:
    nm = norm(f['tags'].get('name', ''))
    if not nm or not f.get('ext') or len(f['ext']) < 3:
        continue
    poly = Polygon(f['ext'], f.get('holes') or [])
    if not poly.is_valid:
        poly = poly.buffer(0)
    best = None
    for c in CPLX:
        if c['type'] == 'ur' or not c['P']:
            continue
        hit = max((len(v) for v in variants(c) if v and v in nm), default=0)
        if not hit:
            continue
        d = min(poly.distance(p) for p in c['P']) * MPU
        if d > NAME_D_M:
            continue
        key = (hit, -d)
        if best is None or key > best[0]:
            best = (key, c)
    if best:
        best[1].setdefault('osm', []).append((f['kind'], f['tags'].get('name', ''), poly))

out = []


def item_of(c, shapes, method, extra_rings=()):
    sites = [ring_of(s) for s in shapes] + list(extra_rings)
    if shapes:
        cp = max(shapes, key=lambda g: g.area).representative_point()
        cxy = [round(cp.x, 1), round(cp.y, 1)]
    elif c['P']:
        cxy = [round(c['P'][0].x, 1), round(c['P'][0].y, 1)]
    else:
        return None
    it = {'type': c['type'], 'name': c['name'], 'units': c['units'], 'addr': c.get('show') or ADDR.get(c['id'], ''), 'sites': sites, 'c': cxy}
    if c.get('year'):
        it['year'] = c['year']
    if c.get('ur'):
        it['url'] = 'https://www.ur-net.go.jp/chintai/kanto/tokyo/' + c['ur'] + '.html'
    it['_method'] = method
    it['_shapes'] = list(shapes)
    it['_id'] = c['id']
    it['_P'] = c['P']
    return it


# ---- UR ----
for c in CPLX:
    if c['type'] != 'ur':
        continue
    d = dump[c['id']]
    rule = RULES[c['id']]
    pts = c['P']
    shapes = []
    if 'near' in rule:
        rn = rule['near']
        pt = Point(*rn['at']) if 'at' in rn else pts[0]
        homes = [B_POLY[i] for i in blds_near(pt, 200, True)]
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
        for i in B_TREE.query(area):
            p, k = B_POLY[int(i)], B_CLS[int(i)]
            if m2(p) < ra['m2'] or not area.contains(p.representative_point()):
                continue
            if (k == 0 and m2(p) >= ra['big']) or any(PINS[j][2] >= ra['pin'] for j in pins_in(p)):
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
            for j, pn in enumerate(PINS):
                if pn[2] == n and PIN_PTS[j].distance(pt) * MPU <= rule['at_pins']['d']:
                    under = [B_POLY[i] for i in blds_near(PIN_PTS[j], 0.01) if B_POLY[i].contains(PIN_PTS[j])]
                    if under:
                        shapes.append(max(under, key=lambda g: g.area))
    extra = []
    if shapes and 'near_pin' in rule:
        U = unary_union(shapes)
        for j, pn in enumerate(PINS):
            pt = PIN_PTS[j]
            if pn[2] >= rule['near_pin']['min'] and not U.buffer(BUF_M / MPU).contains(pt) and U.distance(pt) * MPU <= rule['near_pin']['d']:
                extra.append(ring_of(pt.buffer(3 / MPU, 2)))
    out.append(item_of(c, shapes, 'ur', extra))

# ---- 都営・区営・改良・公社 ----
# road blocks: the faces of the roads that cars use (an approximate 街区; a 都営 団地 is often a whole 街区)
def road_faces():
    d = json.load(open(os.path.join(ROOT, 'roads-graph-v1.json'), encoding='utf-8'))
    qq, n = d['q'], d['n']
    vx, vy, x, y = [], [], 0, 0
    for i in range(0, len(n), 2):
        x += n[i]; y += n[i + 1]
        vx.append(x); vy.append(y)
    lines, a = [], 0
    for r in d['e']:
        a += r[0]
        b = a + r[1]
        if (r[2] & 3) > 1:
            continue
        lx, ly = vx[a], vy[a]
        pts = [(lx / qq, ly / qq)]
        for j in range(3, len(r) - 1, 2):
            lx += r[j]; ly += r[j + 1]
            pts.append((lx / qq, ly / qq))
        pts.append((vx[b] / qq, vy[b] / qq))
        lines.append(LineString(pts))
    F = list(polygonize(unary_union(lines)))
    return F, STRtree(F)


FACES, FTREE = road_faces()


def face_at(pt):
    i = face_idx(pt)
    return FACES[i] if i is not None else None


def face_idx(pt):
    for i in FTREE.query(pt):
        if FACES[int(i)].contains(pt):
            return int(i)
    return None


bown, pown = {}, {}     # PLATEAU building / 総戸数 pin -> the 団地 that has it
for it in out:
    for sh in it['_shapes']:
        for i in B_TREE.query(sh):
            if B_POLY[int(i)].intersects(sh) and B_POLY[int(i)].intersection(sh).area > 0.5 * B_POLY[int(i)].area:
                bown.setdefault(int(i), it['_id'])
        for j in pins_in(sh.buffer(BUF_M / MPU)):
            pown.setdefault(j, it['_id'])
    for r in it['sites']:
        for j in pins_in(Polygon([(r[k], r[k + 1]) for k in range(0, len(r), 2)])):
            pown.setdefault(j, it['_id'])

# each 総戸数 pin belongs to the building it is in; a pin put just beside its building (up to 12 m) to the nearest
# building large enough for its 戸数 (a home first)
PB = {}
for j, pt in enumerate(PIN_PTS):
    inside = [int(i) for i in B_TREE.query(pt) if B_POLY[int(i)].contains(pt)]
    if inside:
        b = min(inside, key=lambda i: B_POLY[i].area)
    else:
        need = min(600, 5 * PINS[j][2])
        near = sorted((B_POLY[int(i)].distance(pt) * MPU, int(i)) for i in B_TREE.query(pt.buffer(12 / MPU)))
        near = [(d, i) for d, i in near if d <= 12 and m2(B_POLY[i]) >= need]
        home = [x for x in near if B_CLS[x[1]] == 0]
        b = (home or near or [(0, None)])[0][1]
    if b is not None:
        PB.setdefault(b, []).append(j)

for c in CPLX:
    for m in MERGE.get(c['id'], []):
        o = next(x for x in CPLX if x['id'] == m)
        o['merged'] = c['id']
        c['units'] += o['units']
        c['osm'] = c.get('osm', []) + o.get('osm', [])
        c['P'] = c['P'] + o['P']
        if o.get('show') and o['show'] != c.get('show'):
            c['show'] = c['show'] + '・' + o['show']
    if c['id'] in MERGE:
        c['name'] = MERGE_NAME[c['id']]


class Pick:
    def __init__(self, c):
        self.c, self.shapes, self.pins, self.how, self.extra = c, [], [], [], []

    def have(self):
        return sum(PINS[j][2] for j in self.pins)

    def take(self, i, poly=None):
        if i is not None:
            bown[i] = self.c['id']
            poly = B_POLY[i]
            js = PB.get(i, [])
        else:
            js = pins_in(poly.buffer(BUF_M / MPU))
        self.shapes.append(poly)
        near = poly.buffer(BUF_M / MPU)
        for j in js:
            if j not in pown:
                pown[j] = self.c['id']; self.pins.append(j)
                if not near.contains(PIN_PTS[j]):
                    self.extra.append(ring_of(PIN_PTS[j].buffer(1 / MPU, 2)))


def cands(region, anchors, home_only=True):
    """(distance m, building, pin units not yet had) for the buildings with their middle in region, nearest first"""
    res = []
    for i in B_TREE.query(region):
        i = int(i)
        if i in bown or m2(B_POLY[i]) < 60:
            continue
        p = B_POLY[i]
        if not region.contains(p.representative_point()):
            continue
        u = sum(PINS[j][2] for j in PB.get(i, []) if j not in pown)
        if home_only and B_CLS[i] != 0 and not u:
            continue
        res.append((min(p.distance(a) for a in anchors) * MPU, i, u))
    res.sort()
    return res


def fill(pk, anchors):
    """the buildings of a 団地 found from its address, inside the road block of the address (a 都営 団地 is usually a
    whole 街区): a small 団地 gets the building whose 総戸数 is nearest its 戸数 (0.4 to 2.5 times); a large one the
    buildings with 総戸数 nearest the address until they add up to its 戸数 (then also the large buildings with 総戸数
    right beside them), or, when the block has no 総戸数 at all, its large buildings"""
    c = pk.c
    U = c['units']
    blocks = []
    for a in anchors:
        f = face_at(a)
        if f is not None and m2(f) <= 80000 and not any(f.equals(g) for g in blocks):
            blocks.append(f)
    region = unary_union(blocks) if blocks else unary_union([a.buffer(40 / MPU) for a in anchors])
    cs = cands(region, anchors)
    if U < 120:
        if pk.shapes:
            return
        best = None
        for d, i, u in cs:
            r = abs(math.log(u / U)) if u else 9
            if r <= 0.92 and d <= 80 and (best is None or r + d / 60 < best[0]):
                best = (r + d / 60, i)
        if best:
            pk.take(best[1]); pk.how.append('block-match')
        return
    for d, i, u in cs:
        if pk.have() >= 0.85 * U:
            break
        if u and pk.have() + u <= 1.5 * U:
            pk.take(i); pk.how.append('block')
    if not pk.pins and not pk.shapes:
        for d, i, u in cands(region, anchors, home_only=False):
            if m2(B_POLY[i]) >= 300:
                pk.take(i); pk.how.append('block-buildings')
    elif pk.have() < 0.6 * U and pk.shapes:
        got = unary_union(pk.shapes)
        R = (20 + 1.5 * math.sqrt(U)) / MPU
        for d, i, u in cands(got.buffer(R), [got]):
            if pk.have() >= 0.85 * U:
                break
            if u >= 20 and m2(B_POLY[i]) >= 400 and pk.have() + u <= 1.5 * U:
                pk.take(i); pk.how.append('beside')


def evidence(c):
    if any(k in ('r', 'n') for k, n, p in c.get('osm', [])):
        return 0
    if c.get('osm'):
        return 1
    return 2


picks = []
for c in CPLX:
    if c['type'] != 'keyaki':
        continue
    pk = Pick(c)
    a = c['P'][0]
    inside = [int(i) for i in B_TREE.query(a) if int(i) not in bown and B_POLY[int(i)].contains(a)]
    near = inside or [i for i in blds_near(a, 12, True) if i not in bown]
    if near:
        pk.take(min(near, key=lambda i: B_POLY[i].distance(a))); pk.how.append('address')
    picks.append(pk)
order = [c for c in CPLX if c['type'] not in ('ur', 'keyaki') and not c.get('merged')]
order.sort(key=lambda c: (evidence(c), c['units']))
for c in order:
    pk = Pick(c)
    osm = c.get('osm', [])
    for k, n, a in osm:
        if k in ('r', 'n') and m2(a) <= 150000:
            for d, i, u in cands(a, [a.representative_point()], home_only=True):
                if m2(B_POLY[i]) >= 100:
                    pk.take(i)
            pk.how.append('osm-area')
    for k, n, ob in osm:
        if k == 'b':
            got = False
            for i in B_TREE.query(ob):
                i = int(i)
                if i not in bown and B_POLY[i].intersects(ob) and B_POLY[i].intersection(ob).area >= 0.4 * min(B_POLY[i].area, ob.area):
                    pk.take(i); got = True
            if not got:
                pk.take(None, ob)
            pk.how.append('osm-building')
    if not osm or pk.have() < 0.6 * c['units']:
        anchors = [s.representative_point() for s in pk.shapes] + c['P']
        fill(pk, anchors)
    if not pk.shapes:
        # none found from 総戸数: the building at the address, unless its 総戸数 is far from the 団地's 戸数
        # (else the pin is drawn at the address)
        for a in c['P']:
            inside = [int(i) for i in B_TREE.query(a) if int(i) not in bown and B_POLY[int(i)].contains(a)]
            if inside:
                i = max(inside, key=lambda i: B_POLY[i].area)
                u = sum(PINS[j][2] for j in PB.get(i, []) if j not in pown)
                if not u or 0.4 * c['units'] <= u <= 2.5 * c['units']:
                    pk.take(i); pk.how.append('address')
                break
    picks.append(pk)

# 名前（OpenStreetMap）で見つけた団地を先に、住所から推した団地を後に（地図は先の団地にピンを渡す）
for pk in picks:
    c = pk.c
    how = '+'.join(sorted(set(pk.how))) or 'none'
    it = item_of(c, pk.shapes, how, pk.extra)
    if it is None:
        continue
    it['_areas'] = [a for k, n, a in c.get('osm', []) if k in ('r', 'n') and m2(a) <= 150000]
    if not any(h.startswith('osm') for h in pk.how) and c['type'] != 'keyaki':
        it['est'] = 1
    out.append(it)

# ---- 取りこぼし: 団地の戸数に足りない分を、団地の建物のすぐ近くの総戸数のある住宅で足す ----
# 足した建物は推定（se に、その sites の番号を書く。地図はそのピンに「建物は推定」と出す）
TOP_D = 40          # 団地の建物から 40 m まで
TOP_TO, TOP_CAP = 0.95, 1.10   # 戸数の 95% になるまで足す。110% は超えない


def add_site(it, i, js):
    bown[i] = it['_id']
    poly = B_POLY[i]
    it['_shapes'].append(poly)
    it.setdefault('se', []).append(len(it['sites']))
    it['sites'].append(ring_of(poly))
    near = poly.buffer(BUF_M / MPU)
    for j in js:
        pown[j] = it['_id']
        if not near.contains(PIN_PTS[j]):
            it['se'].append(len(it['sites']))
            it['sites'].append(ring_of(PIN_PTS[j].buffer(1 / MPU, 2)))
    it['_how'] = it.get('_how', 0) + 1


def have_of(it):
    return sum(PINS[j][2] for j, o in pown.items() if o == it['_id'])


def free_u(i):
    js = [j for j in PB.get(i, []) if j not in pown]
    return js, sum(PINS[j][2] for j in js)


# 総戸数のピンを1本も持たない小さい団地（住所から推した団地）: 住所から 40 m までの、総戸数が団地の戸数の 0.5〜2 倍の住宅1つ
for it in out:
    U = it['units']
    if not U or U >= 120 or not it.get('est') or have_of(it):
        continue
    best = None
    for a in it['_P']:
        for i in B_TREE.query(a.buffer(TOP_D / MPU)):
            i = int(i)
            if i in bown or B_CLS[i] != 0:
                continue
            js, u = free_u(i)
            d = B_POLY[i].distance(a) * MPU
            if u and d <= TOP_D and 0.5 <= u / U <= 2.0:
                sc = abs(math.log(u / U)) + d / 50
                if best is None or sc < best[0]:
                    best = (sc, i, js)
    if best:
        add_site(it, best[1], best[2])

# 戸数に足りない団地: 団地の建物に近い住宅から順に（団地どうしで近い方が先）
need = {}
for it in out:
    U = it['units']
    if U and it['_shapes']:
        h = have_of(it)
        if 0 < h < TOP_TO * U:
            need[it['_id']] = it
# 足すのは、団地の建物と同じ区画（車の通る道で囲まれた所）の住宅か、団地の棟らしい住宅（面積 300 m2 以上で総戸数 20戸以上、
# または団地のいちばん小さい棟の6割以上の面積と総戸数）。OpenStreetMap に団地の敷地があれば、その中だけ
pairs = []
for cid, it in need.items():
    Gs = unary_union(it['_shapes'])
    fb = {face_idx(sh.representative_point()) for sh in it['_shapes']} - {None}
    areas = it.get('_areas')
    inA = unary_union(areas).buffer(5 / MPU) if areas else None
    own_b = [(sum(PINS[j][2] for j in pins_in(sh.buffer(BUF_M / MPU)) if pown.get(j) == cid), m2(sh)) for sh in it['_shapes']]
    own_b = sorted(x for x in own_b if x[0])
    small = own_b[0] if own_b else (10 ** 9, 10 ** 9)
    for i in B_TREE.query(Gs.buffer(TOP_D / MPU)):
        i = int(i)
        if i in bown or B_CLS[i] != 0:
            continue
        d = B_POLY[i].distance(Gs) * MPU
        js, u = free_u(i)
        if d > TOP_D or not u:
            continue
        rp = B_POLY[i].representative_point()
        if inA is not None and not inA.contains(rp):
            continue
        if face_idx(rp) not in fb and not (m2(B_POLY[i]) >= 300 and u >= 20) \
                and not (u >= 0.6 * small[0] and m2(B_POLY[i]) >= 0.6 * small[1]):
            continue
        pairs.append((d, cid, i))
pairs.sort()
got_u = {cid: have_of(it) for cid, it in need.items()}
for d, cid, i in pairs:
    it = need[cid]
    U = it['units']
    if i in bown or got_u[cid] >= TOP_TO * U:
        continue
    js, u = free_u(i)
    if not u or got_u[cid] + u > TOP_CAP * U:
        continue
    add_site(it, i, js)
    got_u[cid] += u

# ---- report (the pins each 団地 gets, as the map works it out: the first 団地 in the list wins) ----
got = Counter(); gsum = Counter(); seenp = set()
for n, it in enumerate(out):
    for r in it['sites']:
        s = Polygon([(r[i], r[i + 1]) for i in range(0, len(r), 2)]).buffer(0)
        for j in pins_in(s):
            if j in seenp:
                continue
            seenp.add(j); got[n] += 1; gsum[n] += PINS[j][2]
REPORT = []
for n, it in enumerate(out):
    REPORT.append((it['type'], it['name'], it['units'], it['_method'] + ('（推定）' if it.get('est') else '') + ('＋近く%d' % it['_how'] if it.get('_how') else ''), len(it['sites']), got[n], gsum[n], it['_id']))
for it in out:
    for k in ('_method', '_shapes', '_id', '_P', '_how', '_areas'):
        it.pop(k, None)
res = {'v': 2, 'src': LIST['src'] + '。建物の形は PLATEAU（国土交通省）と OpenStreetMap', 'k': out}
with open(os.path.join(ROOT, 'koudan-v1.json'), 'w', encoding='utf-8') as f:
    json.dump(res, f, ensure_ascii=False, separators=(',', ':'))
if __name__ == '__main__':
    print('種類 | 団地 | 戸数 | 決め方 | 建物 | ピン | ピンの戸数の計')
    for r in REPORT:
        print(' | '.join(str(v) for v in r[:7]))
    print('種類ごと', dict(Counter(r[0] for r in REPORT)), '| 決め方', dict(Counter(r[3] for r in REPORT)))
    print('ピン', sum(got.values()), '本 | ピンのない団地', sum(1 for r in REPORT if not r[5]))
    print('bytes', os.path.getsize(os.path.join(ROOT, 'koudan-v1.json')))
