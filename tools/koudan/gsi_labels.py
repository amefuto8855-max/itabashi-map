"""国土地理院の地図の文字（注記）から、団地・アパートの名前と場所を取り出す -> tools/koudan/gsi-labels.json

地理院地図のベクトルタイル（experimental_bvmap と optimal_bvmap-v1）の z16 のタイルを板橋区まわりで読み、
名前に住宅・アパート・団地などが入った文字の場所を集める（公的住宅のピンの材料。build_koudan.py が使う）。
GitHub Actions で動かす（koudan-labels.yml）。

usage: python3 tools/koudan/gsi_labels.py tools/koudan/gsi-labels.json
"""
import gzip, json, math, os, re, sys, time, urllib.request
from collections import Counter
import mapbox_vector_tile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
G = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))['geo']
R = 6378137.0
BBOX = (139.6170, 35.7300, 139.7300, 35.8060)
Z = 16
SOURCES = ['experimental_bvmap', 'optimal_bvmap-v1']
UA = 'itabashi-map (https://github.com/amefuto8855-max/itabashi-map)'
PAT = re.compile(r'都営|区営|公社|コーシャ|トミン|住宅|アパート|団地|ハイム|ハイツ|コーポ|マンション|レジデンス|ガーデン|宿舎|寮|荘|号棟|号館|タワー|パーク|苑|UR|JKK')
JP = re.compile(r'[\u3040-\u30ff\u3400-\u9fff]')


def world(lat, lon):
    x = (R * math.radians(lon) - G['X0']) / G['R0']
    y = (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0']
    return round(x, 1), round(y, 1)


def tile_xy(lon, lat):
    n = 2 ** Z
    x = int((lon + 180) / 360 * n)
    y = int((1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n)
    return x, y


def lonlat(tx, ty, px, py, ext):
    n = 2 ** Z
    lon = (tx + px / ext) / n * 360 - 180
    lat = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (ty + py / ext) / n))))
    return lon, lat


def fetch(url):
    for i in range(3):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                b = r.read()
            if b[:2] == b'\x1f\x8b':
                b = gzip.decompress(b)
            return b
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return b''
            time.sleep(2 + 3 * i)
        except Exception:
            time.sleep(2 + 3 * i)
    return None


def decode(b):
    try:
        return mapbox_vector_tile.decode(b, default_options={'y_coord_down': True}), True
    except TypeError:
        return mapbox_vector_tile.decode(b), False


def first_point(geom):
    t, c = geom['type'], geom['coordinates']
    if t == 'Point':
        return c
    if t in ('MultiPoint', 'LineString'):
        return c[len(c) // 2]
    if t == 'MultiLineString':
        return c[0][len(c[0]) // 2]
    if t == 'Polygon':
        ring = c[0]
        return [sum(p[0] for p in ring) / len(ring), sum(p[1] for p in ring) / len(ring)]
    if t == 'MultiPolygon':
        ring = c[0][0]
        return [sum(p[0] for p in ring) / len(ring), sum(p[1] for p in ring) / len(ring)]
    return None


def main(out):
    x0, y1 = tile_xy(BBOX[0], BBOX[1])
    x1, y0 = tile_xy(BBOX[2], BBOX[3])
    tiles = [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]
    print('tiles', len(tiles), 'x', x0, x1, 'y', y0, y1)
    labels, seen = [], set()
    stats = {}
    for src in SOURCES:
        st = Counter(); keys = Counter(); layer_n = Counter(); names = Counter()
        for tx, ty in tiles:
            b = fetch('https://cyberjapandata.gsi.go.jp/xyz/%s/%d/%d/%d.pbf' % (src, Z, tx, ty))
            time.sleep(0.05)
            if b is None:
                st['failed'] += 1
                if st['failed'] > 40 and not st['ok']:
                    break
                continue
            if not b:
                st['empty'] += 1
                continue
            st['ok'] += 1
            try:
                d, down = decode(b)
            except Exception as e:
                st['bad'] += 1
                continue
            for lname, layer in d.items():
                ext = layer.get('extent', 4096)
                for f in layer.get('features', []):
                    props = f.get('properties') or {}
                    nm = None
                    for k, v in props.items():
                        if isinstance(v, str) and JP.search(v) and k not in ('ftCode',):
                            keys[lname + '.' + k] += 1
                            if nm is None or k in ('knj', 'name', 'vt_text', 'text'):
                                nm = v
                    if not nm:
                        continue
                    layer_n[lname] += 1
                    names[nm] += 1
                    if not PAT.search(nm):
                        continue
                    p = first_point(f['geometry'])
                    if p is None:
                        continue
                    px, py = p[0], p[1] if down else ext - p[1]
                    lon, lat = lonlat(tx, ty, px, py, ext)
                    if not (BBOX[0] <= lon <= BBOX[2] and BBOX[1] <= lat <= BBOX[3]):
                        continue
                    key = (src, nm, round(lon, 5), round(lat, 5))
                    if key in seen:
                        continue
                    seen.add(key)
                    x, y = world(lat, lon)
                    labels.append({'name': nm, 'x': x, 'y': y, 'lat': round(lat, 6), 'lon': round(lon, 6), 'src': src, 'layer': lname,
                                   'p': {k: v for k, v in props.items() if not isinstance(v, (dict, list))}})
        stats[src] = {'tiles': dict(st), 'layers_with_names': dict(layer_n.most_common()), 'name_keys': dict(keys.most_common(20)),
                      'some_names': [n for n, c in names.most_common(60)]}
        print(src, json.dumps(stats[src], ensure_ascii=False))
    labels.sort(key=lambda r: (r['src'], r['name']))
    json.dump({'v': 1, 'src': '国土地理院 ベクトルタイル（地図の注記）', 'stats': stats, 'labels': labels},
              open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('labels', len(labels))
    for r in labels:
        print(r['src'][:12], r['layer'], r['name'], r['x'], r['y'], {k: v for k, v in r['p'].items() if k not in ('knj', 'name')})


if __name__ == '__main__':
    main(sys.argv[1])
