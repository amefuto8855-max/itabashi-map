"""OpenStreetMap highways (Overpass JSON, out geom) -> roads-v1.json for the 板橋区 map.

level 0 = 主要道路 (国道・都道), 1 = 車が通れる道路, 2 = 人が通れる道路
usage: python3 tools/roads/build_roads.py <overpass.json | ways.geojsonseq> roads-v1.json [data-date]
"""
import json, math, os, sys
from shapely.geometry import LineString, Polygon
from shapely.prepared import prep

SRC, OUT = sys.argv[1], sys.argv[2]
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))
G = DATA['geo']
R = 6378137.0
Q = 4                      # coordinates stored in 1/4 world units
SIMPLIFY = 0.35            # world units (about 0.34 m)
MPU = G['R0'] * math.cos(math.radians(G['lat0']))   # metres per world unit

o = DATA['outline']
pts = [(o[i], o[i + 1]) for i in range(0, len(o), 2)] if not isinstance(o[0], list) else [tuple(p) for p in o]
WARD = Polygon(pts)
CLIP = WARD.buffer(25 / MPU)          # a little outside, so line ends reach the boundary
CLIP_P = prep(CLIP)

MAJOR = {'motorway', 'motorway_link', 'trunk', 'trunk_link', 'primary', 'primary_link', 'secondary', 'secondary_link'}
CAR = {'tertiary', 'tertiary_link', 'unclassified', 'residential', 'living_street', 'service', 'road', 'track'}
PEOPLE = {'footway', 'pedestrian', 'path', 'steps', 'cycleway', 'bridleway'}
FOOT_OK = {'yes', 'designated', 'permissive'}


def level(t):
    h = t.get('highway')
    if t.get('indoor') == 'yes':
        return None
    access, foot = t.get('access'), t.get('foot')
    closed = access in ('no', 'private')
    if h in MAJOR:
        return 0
    if h in CAR:
        if t.get('service') in ('parking_aisle', 'drive-through'):
            return None
        no_car = any(t.get(k) == 'no' for k in ('motor_vehicle', 'motorcar', 'vehicle'))
        if closed:
            return 2 if foot in FOOT_OK else None
        if no_car:
            return None if foot == 'no' else 2
        return 1
    if h in PEOPLE:
        if foot == 'no' or (closed and foot not in FOOT_OK):
            return None
        if h == 'footway' and t.get('footway') == 'sidewalk':
            return None                       # 車道の横の歩道は、車道の線と重なるので描かない
        return 2
    return None


def world(lat, lon):
    x = (R * math.radians(lon) - G['X0']) / G['R0']
    y = (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0']
    return x, y


def parts(geom):
    if geom.is_empty:
        return []
    if geom.geom_type == 'LineString':
        return [geom]
    if hasattr(geom, 'geoms'):
        out = []
        for g in geom.geoms:
            out += parts(g)
        return out
    return []


def encode(line):
    q = [(round(x * Q), round(y * Q)) for x, y in line.coords]
    dedup = [q[0]]
    for p in q[1:]:
        if p != dedup[-1]:
            dedup.append(p)
    if len(dedup) < 2:
        return None
    flat, px, py = [], 0, 0
    for x, y in dedup:
        flat += [x - px, y - py]
        px, py = x, y
    return flat


def load_ways(path):
    """Overpass JSON (out geom) or GeoJSON sequence from `osmium export` -> [(tags, [(lat, lon), ...])]"""
    text = open(path, encoding='utf-8').read()
    try:
        src = json.loads(text)
    except ValueError:
        src = None
    if isinstance(src, dict) and 'elements' in src:
        out = []
        for e in src['elements']:
            if e.get('type') == 'way':
                out.append((e.get('tags', {}), [(p['lat'], p['lon']) for p in (e.get('geometry') or []) if p]))
        return out, src.get('osm3s', {}).get('timestamp_osm_base', '')
    out = []
    for line in text.split('\n'):
        line = line.strip().lstrip('\x1e')
        if not line:
            continue
        f = json.loads(line)
        g = f.get('geometry') or {}
        if g.get('type') == 'LineString':
            out.append((f.get('properties') or {}, [(c[1], c[0]) for c in g['coordinates']]))
    return out, ''


els, base_date = load_ways(SRC)
if len(sys.argv) > 3:
    base_date = sys.argv[3]
lv_out = [[], [], []]
stats = {'ways': len(els), 'skipped': {}, 'kept': [0, 0, 0], 'points': [0, 0, 0], 'km': [0.0, 0.0, 0.0]}
for t, geo in els:
    lv = level(t)
    if lv is None:
        h = t.get('highway', '?')
        stats['skipped'][h] = stats['skipped'].get(h, 0) + 1
        continue
    if len(geo) < 2:
        continue
    line = LineString([world(la, lo) for la, lo in geo])
    if not CLIP_P.intersects(line):
        continue
    for part in parts(line.intersection(CLIP)):
        part = part.simplify(SIMPLIFY, preserve_topology=False)
        enc = encode(part)
        if not enc:
            continue
        lv_out[lv].append(enc)
        stats['kept'][lv] += 1
        stats['points'][lv] += len(enc) // 2
        stats['km'][lv] += part.length * MPU / 1000

out = {'v': 1, 'q': Q, 'src': '© OpenStreetMap contributors', 'date': base_date, 'lv': lv_out}
txt = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
open(OUT, 'w', encoding='utf-8').write(txt)
stats['km'] = [round(k, 1) for k in stats['km']]
stats['bytes'] = len(txt.encode('utf-8'))
stats['date'] = out['date']
stats['skipped'] = dict(sorted(stats['skipped'].items(), key=lambda kv: -kv[1]))
print(json.dumps(stats, ensure_ascii=False, indent=1))
