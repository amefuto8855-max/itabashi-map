"""PLATEAU（国土交通省）の板橋区の建物から、名前の付いた建物を集める -> tools/koudan/plateau-names.json

公的住宅（都営・区営・公社・UR）の建物を、団地名と号棟の名前で確かめる材料（build_koudan.py が使う）。
GitHub Actions で動かす（koudan-plateau.yml）。道路と建物のデータ（roads.yml）は作り直さない。
建物ごとに gml:name と、名前らしい属性（タグ名に name / Name が入るもの）を読み、地面の形の真ん中と用途を書く。
ほかの属性の種類も数えて、ログに出す（名前がどこに入っているかを確かめるため）。

usage: python3 tools/koudan/plateau_names.py tools/koudan/plateau-names.json
"""
import json, math, os, re, sys, time
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'roads'))
import plateau as P   # noqa: E402  (only its functions; tools/roads is not changed)

G = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))['geo']
R = 6378137.0
PAT = re.compile(r'都営|区営|区立|公社|コーシャ|トミン|都民|住宅|アパート|団地|ハイム|ハイツ|号棟|号館|UR|JKK|公団|けやき苑|シルバーピア|宿舎|寮|官舎')


def world(lat, lon):
    x = (R * math.radians(lon) - G['X0']) / G['R0']
    y = (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0']
    return round(x, 1), round(y, 1)


def main(out):
    P.CACHE = 'plateau-cache'
    os.makedirs(P.CACHE, exist_ok=True)
    cat = P.catalog('13119')
    files = [f['url'] for f in cat['files'].get('bldg', [])]
    print('PLATEAU', cat.get('cityName'), cat.get('year'), 'bldg files', len(files), flush=True)
    t0 = time.time()
    tags, samples, stats = Counter(), {}, Counter()
    rows = []
    for k, url in enumerate(files):
        path = P.fetch(url)
        for src in P.documents(path):
            for el, dim in P.each(src, 'Building'):
                stats['buildings'] += 1
                names = []
                for e in el.iter():
                    n = P.local(e.tag)
                    txt = (e.text or '').strip() if isinstance(e.tag, str) else ''
                    if not txt or len(e) > 0:
                        continue
                    if not re.match(r'^[-+0-9. eE]+$', txt):
                        tags[n] += 1
                        if n not in samples or len(samples[n]) < 6:
                            samples.setdefault(n, [])
                            if txt[:60] not in samples[n]:
                                samples[n].append(txt[:60])
                    if n == 'name' or 'name' in n.lower():
                        names.append((n, txt))
                if not names:
                    continue
                stats['named'] += 1
                foot = P.footprints(el, dim, Counter())
                if not foot:
                    continue
                ring = max(foot, key=len)
                lat = sum(p[0] for p in ring) / len(ring)
                lon = sum(p[1] for p in ring) / len(ring)
                x, y = world(lat, lon)
                ext = [world(p[0], p[1]) for p in ring]
                rows.append({'names': names, 'x': x, 'y': y, 'usage': P.usage_of(el),
                             'ext': [c for xy in ext for c in xy]})
        print('file', k + 1, '/', len(files), 'buildings', stats['buildings'], 'named', stats['named'], round(time.time() - t0), 's', flush=True)
    print(json.dumps(dict(stats), ensure_ascii=False))
    print('tags with text (top 80):')
    for n, c in tags.most_common(80):
        print(' ', n, c, samples.get(n, [])[:6])
    hit = [r for r in rows if any(PAT.search(t) for n, t in r['names'])]
    print('named', len(rows), '| housing-like names', len(hit))
    for r in sorted(hit, key=lambda r: r['names'][0][1]):
        print(' ', r['names'], r['usage'], r['x'], r['y'])
    json.dump({'v': 1, 'src': 'PLATEAU（国土交通省）板橋区 %s' % cat.get('year'), 'named': len(rows), 'rows': hit},
              open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))


if __name__ == '__main__':
    main(sys.argv[1])
