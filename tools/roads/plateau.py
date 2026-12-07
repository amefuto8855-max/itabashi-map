"""PLATEAU（国土交通省の3D都市モデル）の板橋区の建物と土地利用 -> plateau.json（build_landuse.py が使う）

建物：すべての建物の足もとの形と用途（bldg:usage）
  住居 = 411 住宅, 412 共同住宅, 413 店舗等併用住宅, 414 店舗等併用共同住宅, 415 作業所併用住宅
  用途不明 = 461 不明、または用途なし
  それ以外 = 住居ではない（業務・商業・宿泊・官公庁・文教厚生・運輸倉庫・工場など）
土地利用：luse:class（都市計画基礎調査の土地利用現況）の区分ごとの形

  b: [[種類, lat0, lon0, lat1, lon1, ...], ...]       種類 0 = 住居, 1 = 住居ではない, 3 = 用途不明
  l: [[区分コード, [lat0, lon0, ...], [穴の lat0, lon0, ...], ...], ...]

usage: python3 tools/roads/plateau.py plateau.json [cache-dir]
"""
import hashlib, json, os, shutil, sys, time, urllib.request, zipfile
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from lxml import etree

CACHE = 'plateau-cache'
CODE = '13119'                                    # 板橋区
API = 'https://api.plateauview.mlit.go.jp/datacatalog/citygml/' + CODE
RES = {'411', '412', '413', '414', '415'}
UNKNOWN = {'461', ''}
UA = {'User-Agent': 'itabashi-map (https://github.com/amefuto8855-max/itabashi-map)'}


def get(url, path=None, tries=4):
    for k in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=600) as r:
                if path is None:
                    return r.read()
                with open(path + '.part', 'wb') as f:
                    shutil.copyfileobj(r, f, 1 << 20)
                os.replace(path + '.part', path)
                return path
        except Exception as e:
            print('retry', url, e, flush=True)
            if k == tries - 1:
                raise
            time.sleep(5 * (k + 1))


def fetch(url):
    name = hashlib.sha1(url.encode()).hexdigest()[:10] + '_' + url.rsplit('/', 1)[-1].split('?')[0]
    path = os.path.join(CACHE, name)
    if not (os.path.exists(path) and os.path.getsize(path) > 0):
        get(url, path)
    return path


def documents(path):
    """the GML documents in a downloaded file: the file itself, or the .gml files of a zip"""
    with open(path, 'rb') as f:
        head = f.read(2)
    if head == b'PK':
        z = zipfile.ZipFile(path)
        for n in z.namelist():
            if n.lower().endswith('.gml'):
                yield z.open(n)
    else:
        yield path


def local(tag):
    return tag.rsplit('}', 1)[-1] if isinstance(tag, str) else ''


def dim_of(el, default=3):
    try:
        return int(el.get('srsDimension') or default)
    except ValueError:
        return default


def ring_of(text, dim):
    v = [float(x) for x in text.split()]
    if dim not in (2, 3):
        dim = 3 if len(v) % 3 == 0 else 2
    return [(v[i], v[i + 1], v[i + 2] if dim == 3 else 0.0) for i in range(0, len(v) - dim + 1, dim)]


def polygons(el, dim):
    """[(exterior, [holes])] of the gml:Polygon under el"""
    out = []
    for pl in el.iter():
        if local(pl.tag) != 'Polygon':
            continue
        ext, holes = None, []
        for side in pl:
            n = local(side.tag)
            if n not in ('exterior', 'interior'):
                continue
            for pos in side.iter():
                if local(pos.tag) == 'posList' and pos.text:
                    r = ring_of(pos.text, dim_of(pos, dim))
                    if len(r) >= 4:
                        if n == 'exterior':
                            ext = r
                        else:
                            holes.append(r)
                    break
        if ext:
            out.append((ext, holes))
    return out


def footprints(b, dim, stats):
    """the shape on the ground: lod0 foot print, else lod0 roof edge, else the bottom of the lod1 solid,
    else the ground surfaces of lod2"""
    foot, roof, lod1, ground = [], [], [], []
    for el in b.iter():
        n = local(el.tag)
        if n == 'lod0FootPrint':
            foot += [e for e, h in polygons(el, dim)]
        elif n == 'lod0RoofEdge':
            roof += [e for e, h in polygons(el, dim)]
        elif n == 'lod1Solid':
            rings = [e for e, h in polygons(el, dim)]
            if rings:
                low = min(min(p[2] for p in r) for r in rings)
                flat = [r for r in rings if max(p[2] for p in r) - low < 0.05]
                if flat:
                    lod1.append(max(flat, key=len))
        elif n == 'GroundSurface':
            ground += [e for e, h in polygons(el, dim)]
    for name, got in (('lod0FootPrint', foot), ('lod0RoofEdge', roof), ('lod1Solid', lod1), ('GroundSurface', ground)):
        if got:
            stats['shape_' + name] += 1
            return got
    stats['shape_none'] += 1
    return []


def usage_of(b):
    for el in b:
        if local(el.tag) == 'usage' and el.text:
            return el.text.strip()
    # a building made of parts: the use of its first part that has one
    for el in b.iter():
        if local(el.tag) == 'usage' and el.text and local(el.getparent().tag) == 'BuildingPart':
            return el.text.strip()
    return ''


def flat(ring):
    out = []
    for lat, lon, z in ring:
        out += [round(lat, 7), round(lon, 7)]
    return out


def each(src, name):
    """(element, srsDimension) for every element called name, then frees it"""
    dim = 3
    for ev, el in etree.iterparse(src, events=('end',), huge_tree=True):
        n = local(el.tag)
        if n == 'Envelope':
            dim = dim_of(el, 3)
        if n != name:
            continue
        yield el, dim
        el.clear()
        p = el.getparent()
        if p is not None:
            while el.getprevious() is not None:
                del p[0]
            pp = p.getparent()
            if pp is not None and local(p.tag) == 'cityObjectMember':
                while p.getprevious() is not None:
                    del pp[0]


def parse_bldg(src, stats):
    rows = []
    for el, dim in each(src, 'Building'):
        u = usage_of(el)
        cls = 0 if u in RES else 3 if u in UNKNOWN else 1
        stats['usage_' + (u or 'none')] += 1
        for r in footprints(el, dim, stats):
            rows.append([cls] + flat(r))
    return rows


def parse_luse(src, stats):
    rows = []
    for el, dim in each(src, 'LandUse'):
        code = ''
        for c in el:
            if local(c.tag) == 'class' and c.text:
                code = c.text.strip()
        stats['luse_' + (code or 'none')] += 1
        for ext, holes in polygons(el, dim):
            rows.append([int(code) if code.isdigit() else 0, flat(ext)] + [flat(h) for h in holes])
    return rows


def main():
    global CACHE
    out = sys.argv[1]
    if len(sys.argv) > 2:
        CACHE = sys.argv[2]
    os.makedirs(CACHE, exist_ok=True)
    cat = json.loads(get(API).decode('utf-8'))
    cities = [c for c in cat.get('cities', []) if str(c.get('cityCode')) == CODE] or cat.get('cities', [])
    city = max(cities, key=lambda c: int(c.get('year') or 0))
    files = city.get('files', {})
    bl = [f['url'] for f in files.get('bldg', [])]
    lu = [f['url'] for f in files.get('luse', [])]
    stats = Counter()
    print('PLATEAU', city.get('cityName'), city.get('year'), 'spec', city.get('spec'),
          'bldg files', len(bl), 'luse files', len(lu), flush=True)
    if not bl:
        sys.exit('no building files')

    t0 = time.time()
    with ThreadPoolExecutor(6) as ex:
        paths = list(ex.map(fetch, bl + lu))
    print('downloaded %.0f MB in %.0f s' % (sum(os.path.getsize(p) for p in paths) / 1e6, time.time() - t0), flush=True)

    t0 = time.time()
    b_rows, l_rows = [], []
    for i, p in enumerate(paths):
        for src in documents(p):
            if i < len(bl):
                b_rows += parse_bldg(src, stats)
            else:
                l_rows += parse_luse(src, stats)
    print('parsed in %.0f s' % (time.time() - t0), flush=True)

    with open(out, 'w', encoding='utf-8') as f:
        json.dump({'city': city.get('cityName'), 'year': city.get('year'), 'spec': city.get('spec'),
                   'b': b_rows, 'l': l_rows}, f, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'building_shapes': len(b_rows), 'landuse_shapes': len(l_rows), 'bytes': os.path.getsize(out),
                      'counts': dict(sorted(stats.items()))}, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
