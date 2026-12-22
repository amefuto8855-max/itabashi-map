"""共同住宅の点が戸建てに付いていないかを確かめる材料 その2 -> tools/apts-survey/survey2.json（調べ終わったら消す）

1. PLATEAU の板橋区の戸建て（411）と共同住宅（412）の建物ごとの属性（大きさ・階数・高さ・耐火・建物の種別・延べ面積換算係数・独自の7項目）
2. 独自の7項目（KeyValuePairAttribute の 100〜106）の意味
3. 詳しい航空写真のタイルが読めるか
道路と建物のデータ（roads.yml）は作り直さない。

usage: python3 tools/apts-survey/survey.py tools/apts-survey/survey2.json
"""
import json, math, os, re, sys, time, urllib.request
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'roads'))
import plateau as P   # noqa: E402
from shapely.geometry import Polygon   # noqa: E402

G = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))['geo']
R = 6378137.0
MPU = G['R0'] * math.cos(math.radians(G['lat0']))
UA = {'User-Agent': 'itabashi-map (https://github.com/amefuto8855-max/itabashi-map)'}


def world(lat, lon):
    return ((R * math.radians(lon) - G['X0']) / G['R0'],
            (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0'])


def get(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, b''
    except Exception as e:
        return repr(e)[:80], b''


def tiles():
    lat, lon = 35.7560, 139.6990
    os.makedirs(os.path.join(HERE, 'tiles'), exist_ok=True)
    for nm, u in (('plateau2024', 'https://api.plateauview.mlit.go.jp/tiles/plateau-ortho-2024/{z}/{x}/{y}.png'),
                  ('plateau2023', 'https://api.plateauview.mlit.go.jp/tiles/plateau-ortho-2023/{z}/{x}/{y}.png'),
                  ('gic2020', 'https://gic-plateau.s3.ap-northeast-1.amazonaws.com/2020/ortho/tiles/{z}/{x}/{y}.png'),
                  ('gsi', 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg')):
        for z in (17, 18, 19, 20):
            n = 2 ** z
            x = int((lon + 180) / 360 * n)
            y = int((1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n)
            s, b = get(u.format(z=z, x=x, y=y))
            print('tile', nm, z, s, len(b), b[:4], flush=True)
            if b and z >= 18:
                open(os.path.join(HERE, 'tiles', '%s_%d.%s' % (nm, z, 'jpg' if nm == 'gsi' else 'png')), 'wb').write(b)


def main(out):
    tiles()
    P.CACHE = 'plateau-cache'
    os.makedirs(P.CACHE, exist_ok=True)
    cat = P.catalog('13119')
    files = [f['url'] for f in cat['files'].get('bldg', [])]
    print('first file', files[0])
    base = files[0].split('/udx/')[0]
    for f in ('KeyValuePairAttribute_key.xml', 'KeyValuePairAttribute_key100.xml', 'KeyValuePairAttribute_key101.xml', 'KeyValuePairAttribute_key102.xml',
              'KeyValuePairAttribute_key103.xml', 'KeyValuePairAttribute_key104.xml', 'KeyValuePairAttribute_key105.xml', 'KeyValuePairAttribute_key106.xml'):
        s, b = get(base + '/codelists/' + f)
        t = b.decode('utf-8', 'replace')
        d = re.findall(r'<gml:description>(.*?)</gml:description>\s*<gml:name>(.*?)</gml:name>', t, re.S)
        print('codelist', f, s, len(b), [(n, x) for x, n in d][:60] or t[:300], flush=True)
    rows, seen, kv, t0 = [], set(), {}, time.time()
    spaces = Counter()
    for k, url in enumerate(files):
        for src in P.documents(P.fetch(url)):
            for el, dim in P.each(src, 'Building'):
                use = P.usage_of(el)
                if use not in ('411', '412'):
                    continue
                v = {}
                keys = {}
                key = None
                note = coef = ''
                for e in el.iter():
                    n = P.local(e.tag)
                    t = (e.text or '').strip()
                    if not n or not t or len(e):
                        continue
                    if n == 'key':
                        key = t
                    elif n == 'codeValue':
                        keys[key] = t
                        spaces[(key, e.get('codeSpace') or '')] += 1
                    elif n == 'value':
                        a = e.getparent().get('name') or ''
                        if a == '説明注記':
                            note = t
                        elif a == '延べ面積換算係数':
                            coef = t
                    elif n not in v:
                        v[n] = t
                if '板橋区' not in v.get('LocalityName', '') or v.get('buildingID') in seen:
                    continue
                seen.add(v.get('buildingID'))
                foot = P.footprints(el, dim, Counter())
                if not foot:
                    continue
                g = Polygon([world(p[0], p[1]) for p in max(foot, key=len)]).buffer(0)
                if g.is_empty:
                    continue
                c = g.centroid if g.contains(g.centroid) else g.representative_point()
                rows.append([int(use), round(c.x, 1), round(c.y, 1), round(g.area * MPU * MPU, 1), int(float(v.get('storeysAboveGround', '0') or 0)),
                             float(v.get('measuredHeight', '0') or 0), v.get('fireproofStructureType', ''), v.get('class', ''), coef,
                             ''.join('|' + keys.get(str(q), '') for q in range(100, 107)), note])
        print('file', k + 1, '/', len(files), len(rows), round(time.time() - t0), 's', flush=True)
    print('codeSpaces', spaces.most_common(12))
    json.dump(rows, open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('rows', len(rows), 'bytes', os.path.getsize(out))


if __name__ == '__main__':
    main(sys.argv[1])
