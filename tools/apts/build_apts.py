"""共同住宅（アパート・マンション）の場所 -> apts-v1.json（地図の小さな点）

PLATEAU（国土交通省）の板橋区の建物のうち、用途が共同住宅（412）の建物の場所を集める。
総戸数のピンがある建物と、公的住宅（koudan-v1.json）の建物は、ピンが出ているので入れない。

用途が共同住宅でも、点を付けない建物（戸建てや小屋に点が付くのを防ぐ）
  1. 付属の建物: 調整フラグが「従属建築物」、説明注記（自転車置場・物置・ごみ小屋・車庫など）がある、壁のない建物
  2. 共同住宅の一部: 2倍以上大きい共同住宅とくっついている部分（階段・エレベーターの塔、つなぎの棟など。2〜3階建てで 50 m2
     以上のものは別の建物かもしれないので残す）
  3. 小さすぎる建物: 20 m2 未満、平屋で 100 m2 未満、4階以上で 30 m2 未満
  4. 戸建てと見分けがつかない2〜3階建て: 戸建て（411）と共同住宅（412）の全部の建物から、大きさ・階数・高さ・構造・形・
     周りの建物で「用途が共同住宅である割合」を見積もり、HOUSE_P 未満のもの
     （用途の登録にも間違いがあり、割合が低いほど、共同住宅と登録された戸建ての比率が高い）

GitHub Actions で動かす（apts.yml）。道路と建物のデータ（roads.yml）は作り直さない。

apts-v1.json: {v, src, q, n, p: [x0*q, y0*q, dx, dy, ...]（地図の座標。前の点との差）, f: [地上の階数（不明は0）, ...]}

usage: python3 tools/apts/build_apts.py apts-v1.json
"""
import json, math, os, sys, time
from collections import Counter

import numpy as np
from scipy.spatial import cKDTree
from shapely.geometry import Polygon, Point
from shapely.strtree import STRtree

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
DATA = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))
G = DATA['geo']
R = 6378137.0
MPU = G['R0'] * math.cos(math.radians(G['lat0']))
Q = 2
HOUSE_P = 0.05


def world(lat, lon):
    x = (R * math.radians(lon) - G['X0']) / G['R0']
    y = (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0']
    return x, y


def mid(g):
    c = g.centroid
    return c if g.contains(c) else g.representative_point()


def chances(B, T):
    """for the 戸建て / 共同住宅 (not the ones that go with another building): how often a building like it is a 共同住宅,
    worked out from the other buildings (5 parts, each from the other 4)"""
    from sklearn.ensemble import HistGradientBoostingClassifier
    from sklearn.metrics import roc_auc_score
    from sklearn.model_selection import StratifiedKFold
    H = [i for i, b in enumerate(B) if b['use'] in ('411', '412') and b['ward']]
    XY = np.array([(B[i]['c'].x, B[i]['c'].y) for i in H]) * MPU
    KT = cKDTree(XY)
    M = [k for k, i in enumerate(H) if not B[i]['acc']]
    X, Y = [], []
    for k in M:
        b = B[H[k]]
        g, m2 = b['g'], b['m2']
        asp = fill = 1.0
        wide = lng = math.sqrt(m2)
        r = g.minimum_rotated_rectangle
        if r.geom_type == 'Polygon':
            c = list(r.exterior.coords)
            p, q = math.dist(c[0], c[1]) * MPU, math.dist(c[1], c[2]) * MPU
            if min(p, q) > 0:
                wide, lng, asp, fill = min(p, q), max(p, q), max(p, q) / min(p, q), g.area / r.area
        ds = sorted(B[int(j)]['g'].distance(g) * MPU for j in T.query(g.buffer(8 / MPU)) if int(j) != H[k])
        near = [j for j in KT.query_ball_point(XY[k], 25) if j != k]
        nm = [B[H[j]] for j in near if not B[H[j]]['acc']]
        sheds = sum(1 for j in near if B[H[j]]['acc'] and B[H[j]]['use'] == '412' and math.dist(XY[k], XY[j]) < 15 + math.sqrt(m2) / 2)
        alike = sum(1 for o in nm if o['use'] == '411' and o['fl'] == b['fl'] and abs(math.log(o['m2'] / m2)) < 0.12)
        med = float(np.median([o['m2'] for o in nm])) if nm else m2
        X.append([math.log(max(m2, 1)), b['fl'], b['h'], {'11': 0, '12': 1, '21': 2, '22': 3}.get(b['st'], 4), int(b['sh'] or 0), 1 if b['hard'] else 0,
                  asp, fill, len(g.exterior.coords) - 1, wide, lng, ds[0] if ds else 9.0, ds[1] if len(ds) > 1 else 9.0,
                  sum(1 for d in ds if d < 0.3), len(ds), len(nm), sheds, alike, math.log(max(m2, 1) / max(med, 1)),
                  1 if b['ch'] == '2' else 0, int(b['kd'] or 0), 1 if b['fz'] == '10' else 0])
        Y.append(1 if b['use'] == '412' else 0)
    X, Y = np.array(X, dtype=float), np.array(Y)
    p = np.zeros(len(Y))
    for tr, te in StratifiedKFold(5, shuffle=True, random_state=1).split(X, Y):
        m = HistGradientBoostingClassifier(max_iter=350, learning_rate=0.05, max_leaf_nodes=24, min_samples_leaf=60, l2_regularization=1.0,
                                           categorical_features=[3], random_state=1)
        m.fit(X[tr], Y[tr])
        p[te] = m.predict_proba(X[te])[:, 1]
    print('戸建て', int((Y == 0).sum()), '共同住宅', int((Y == 1).sum()), 'AUC', round(float(roc_auc_score(Y, p)), 3), flush=True)
    return {H[k]: float(v) for k, v in zip(M, p)}


def choose(B, pins, sites):
    """B: [{use, g (Polygon, map units), c (its middle), m2, fl, h, st, sh, ch, kd, fz, hard, acc, ward}] -> [(x, y, floors)]"""
    T = STRtree([b['g'] for b in B])
    pt = [Point(p[0], p[1]) for p in pins]
    PT, ST = STRtree(pt), STRtree(sites)
    P = chances(B, T)
    st, rows, why = Counter(), [], {}
    for i, b in enumerate(B):
        if b['use'] != '412' or not b['ward']:
            continue
        st['共同住宅'] += 1
        near = b['g'].buffer(3 / MPU)
        if any(near.contains(pt[int(j)]) for j in PT.query(near)):
            w = '総戸数のピンあり'
        elif any(sites[int(j)].contains(b['c']) for j in ST.query(b['c'])):
            w = '公的住宅'
        elif b['acc']:
            w = '付属の建物'
        elif not (b['fl'] in (2, 3) and b['m2'] >= 50) and \
                any(int(j) != i and B[int(j)]['use'] == '412' and not B[int(j)]['acc'] and B[int(j)]['m2'] >= 2 * b['m2'] and
                    B[int(j)]['g'].distance(b['g']) * MPU < 0.3 for j in T.query(b['g'].buffer(0.5 / MPU))):
            w = '共同住宅の一部'
        elif b['m2'] < 20 or (b['fl'] == 1 and b['m2'] < 100) or (b['fl'] >= 4 and b['m2'] < 30):
            w = '小さすぎる'
        elif b['fl'] in (2, 3) and P.get(i, 1) < HOUSE_P:
            w = '戸建てと見分けがつかない'
        else:
            w = ''
            rows.append((b['c'].x, b['c'].y, b['fl']))
        st[w or '点を付ける'] += 1
        why[i] = w
    print(json.dumps(dict(st), ensure_ascii=False))
    print('点の階数', sorted(Counter(r[2] for r in rows).items()))
    return rows, why, P


def write(rows, year, out):
    # nearby points next to each other (bands of 50 units, then x): small differences
    rows = sorted(rows, key=lambda r: (int(r[1] // 50), r[0]))
    p, f, lx, ly = [], [], 0, 0
    for x, y, fl in rows:
        ix, iy = int(round(x * Q)), int(round(y * Q))
        p += [ix - lx, iy - ly]
        lx, ly = ix, iy
        f.append(fl)
    res = {'v': 2, 'src': 'PLATEAU（国土交通省）板橋区 %s の共同住宅' % year, 'q': Q, 'n': len(rows), 'p': p, 'f': f}
    with open(out, 'w', encoding='utf-8') as fo:
        json.dump(res, fo, ensure_ascii=False, separators=(',', ':'))
    print('点', len(rows), 'bytes', os.path.getsize(out))


def site_polys():
    K = json.load(open(os.path.join(ROOT, 'koudan-v1.json'), encoding='utf-8'))['k']
    return [Polygon([(r[i], r[i + 1]) for i in range(0, len(r), 2)]).buffer(0) for d in K for r in d['sites']]


def read_plateau():
    sys.path.insert(0, os.path.join(ROOT, 'tools', 'roads'))
    import plateau as P   # only its functions; tools/roads is not changed
    P.CACHE = 'plateau-cache'
    os.makedirs(P.CACHE, exist_ok=True)
    ward = Polygon([(x, y) for x, y in DATA['outline']]).buffer(0)
    cat = P.catalog('13119')
    files = [f['url'] for f in cat['files'].get('bldg', [])]
    print('PLATEAU', cat.get('cityName'), cat.get('year'), 'bldg files', len(files), flush=True)
    B, seen, t0 = [], set(), time.time()
    for k, url in enumerate(files):
        for src in P.documents(P.fetch(url)):
            for el, dim in P.each(src, 'Building'):
                v, keys, key, note = {}, {}, None, ''
                for e in el.iter():
                    n, t = P.local(e.tag), (e.text or '').strip()
                    if not n or not t or len(e):
                        continue
                    if n == 'key':
                        key = t
                    elif n == 'codeValue':
                        keys[key] = t
                    elif n == 'value':
                        if e.getparent().get('name') == '説明注記':
                            note = t
                    elif n not in v:
                        v[n] = t
                bid = v.get('buildingID')
                if bid and bid in seen:
                    continue
                if bid:
                    seen.add(bid)
                foot = P.footprints(el, dim, Counter())
                if not foot:
                    continue
                g = Polygon([world(p[0], p[1]) for p in max(foot, key=len)])
                if not g.is_valid:
                    g = g.buffer(0)
                if g.geom_type != 'Polygon' and not g.is_empty:
                    g = max(g.geoms, key=lambda a: a.area)
                if g.is_empty:
                    continue
                f = v.get('storeysAboveGround', '')
                loc, c = v.get('LocalityName', ''), mid(g)
                B.append({'use': P.usage_of(el), 'g': g, 'c': c, 'm2': g.area * MPU * MPU,
                          'fl': int(float(f)) if f.replace('.', '', 1).isdigit() else 0, 'h': float(v.get('measuredHeight') or 0),
                          'st': keys.get('100', ''), 'sh': keys.get('101', ''), 'ch': keys.get('102', ''), 'kd': keys.get('105', ''), 'fz': keys.get('106', ''),
                          'hard': v.get('class') == '3002', 'acc': keys.get('104', '0') != '0' or bool(note) or v.get('class') in ('3003', '3004'),
                          'ward': '板橋区' in loc if loc else ward.contains(c)})
        print('file', k + 1, '/', len(files), len(B), round(time.time() - t0), 's', flush=True)
    return B, cat.get('year')


if __name__ == '__main__':
    BLD, YEAR = read_plateau()
    ROWS, _, _ = choose(BLD, DATA['pins'], site_polys())
    write(ROWS, YEAR, sys.argv[1])
