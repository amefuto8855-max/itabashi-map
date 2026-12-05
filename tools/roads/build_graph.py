"""OpenStreetMap highways (.osm.pbf or .osm, with nodes) -> roads-graph-v1.json for the 板橋区 map.

ルート機能で使う「道路のつながり」。交差点や道の端を点（n）にし、点と点のあいだの道路を区間（e）にする。

  n: 点の座標。world units x q を、ひとつ前の点との差で並べる [dx0, dy0, dx1, dy1, ...]
  e: 区間。[a - ひとつ前の区間の a, b - a, f, 途中の点の座標の差 ...]
     途中の点は、1つ目が点 a からの差、2つ目からはひとつ前の途中の点からの差
     f = 種類 + 4（板橋区の中の区間）
       種類 0 = 主要道路, 1 = 車が通れる道路, 2 = 人が通れる道路（roads-v1.json と同じ分け方）
       種類 3 = つなぎ（車道の横の歩道・横断歩道）。地図には描かず、ルートの対象にもしない
  歩いて通れない道（高速道路・自動車専用道路・歩行者通行止め）は入れない
  区の境界をまたぐ区間は、境界で2つに分ける

usage: python3 tools/roads/build_graph.py <highways.osm.pbf> roads-graph-v1.json [data-date]
"""
import json, math, os, sys
from collections import Counter, defaultdict

import osmium
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import split
from shapely.prepared import prep

SRC, OUT = sys.argv[1], sys.argv[2]
BASE_DATE = sys.argv[3] if len(sys.argv) > 3 else ''
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))
G = DATA['geo']
R = 6378137.0
Q = 4                      # coordinates stored in 1/4 world units (same as roads-v1.json)
SIMPLIFY = 0.35            # world units (about 0.34 m)
MPU = G['R0'] * math.cos(math.radians(G['lat0']))   # metres per world unit
NEAR_M = 250               # keep roads this far outside the ward (to go around and come back)

o = DATA['outline']
pts = [(o[i], o[i + 1]) for i in range(0, len(o), 2)] if not isinstance(o[0], list) else [tuple(p) for p in o]
WARD = Polygon(pts)
WARD_P = prep(WARD)
WARD_EDGE = LineString(WARD.exterior.coords)     # split() does not take a LinearRing
WARD_EDGE_P = prep(WARD_EDGE)
NEAR_P = prep(WARD.buffer(NEAR_M / MPU))

# same classes as build_roads.py; motorways are left out because they cannot be walked
NO_WALK = {'motorway', 'motorway_link'}
MAJOR = {'trunk', 'trunk_link', 'primary', 'primary_link', 'secondary', 'secondary_link'}
CAR = {'tertiary', 'tertiary_link', 'unclassified', 'residential', 'living_street', 'service', 'road', 'track'}
PEOPLE = {'footway', 'pedestrian', 'path', 'steps', 'cycleway', 'bridleway'}
FOOT_OK = {'yes', 'designated', 'permissive'}
LINK_TYPES = {'sidewalk', 'crossing', 'traffic_island'}


def level(t):
    h = t.get('highway')
    if not h or h in NO_WALK:
        return None
    if t.get('area') == 'yes' or t.get('indoor') == 'yes' or t.get('motorroad') == 'yes':
        return None
    foot = t.get('foot')
    if foot == 'no':
        return None
    closed = t.get('access') in ('no', 'private')
    if h in MAJOR:
        return None if closed and foot not in FOOT_OK else 0
    if h in CAR:
        if t.get('service') in ('parking_aisle', 'drive-through'):
            return None
        if closed:
            return 2 if foot in FOOT_OK else None
        if any(t.get(k) == 'no' for k in ('motor_vehicle', 'motorcar', 'vehicle')):
            return 2
        return 1
    if h in PEOPLE:
        if closed and foot not in FOOT_OK:
            return None
        if t.get('footway') in LINK_TYPES or t.get('cycleway') == 'crossing' or t.get('path') == 'crossing':
            return 3
        return 2
    return None


def world(lat, lon):
    x = (R * math.radians(lon) - G['X0']) / G['R0']
    y = (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0']
    return x, y


class Ways(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.ways = []
        self.skipped = Counter()

    def way(self, w):
        t = {tag.k: tag.v for tag in w.tags}
        if 'highway' not in t:
            return
        lv = level(t)
        if lv is None:
            self.skipped[t.get('highway')] += 1
            return
        run = []
        for n in w.nodes:
            if not n.location.valid():
                if len(run) >= 2:
                    self.ways.append((lv, run))
                run = []
                continue
            x, y = world(n.location.lat, n.location.lon)
            run.append((n.ref, x, y))
        if len(run) >= 2:
            self.ways.append((lv, run))


h = Ways()
h.apply_file(SRC, locations=True)
ways = h.ways

# a node is a junction (vertex) when two ways meet there, at a way's end, or where a way crosses itself
use = Counter()
for lv, run in ways:
    for ref, x, y in run:
        use[ref] += 1
is_vertex = set(ref for ref, n in use.items() if n >= 2)
for lv, run in ways:
    is_vertex.add(run[0][0])
    is_vertex.add(run[-1][0])

# vertex ids: OSM node ref, or ('s', qx, qy) for a point where a road crosses the ward boundary.
# points that land on the same 1/4 world unit are the same vertex.
qkey = {}          # (qx, qy) -> canonical vertex key
vcoord = {}        # canonical key -> (qx, qy)


def vkey(key, x, y):
    qx, qy = round(x * Q), round(y * Q)
    k = qkey.get((qx, qy))
    if k is None:
        k = qkey[(qx, qy)] = key
        vcoord[k] = (qx, qy)
    return k


pieces = []        # (level, [(key or None, x, y), ...]) between two vertices
for lv, run in ways:
    start = 0
    for i in range(1, len(run)):
        if run[i][0] in is_vertex:
            seg = run[start:i + 1]
            if seg[0][0] == seg[-1][0]:
                # a closed loop between one vertex: cut it in two at its middle node
                if len(seg) >= 4:
                    m = len(seg) // 2
                    pieces.append((lv, seg[:m + 1], True))
                    pieces.append((lv, seg[m:], True))
            else:
                pieces.append((lv, seg, False))
            start = i

stats = {'ways': len(ways), 'skipped': dict(h.skipped.most_common()), 'vertices': 0, 'edges': 0,
         'km': [0.0, 0.0, 0.0, 0.0], 'km_in_ward': [0.0, 0.0, 0.0, 0.0], 'split_at_boundary': 0, 'split_failed': 0}
edges = []         # (a_key, b_key, f, [(x, y) interior...])


def add_edge(lv, coords, a_key, b_key, inside):
    line = LineString(coords)
    if line.length <= 0:
        return
    simple = line.simplify(SIMPLIFY, preserve_topology=False)
    inner = list(simple.coords)[1:-1]
    a = vkey(a_key, *coords[0])
    b = vkey(b_key, *coords[-1])
    if a == b and not inner:
        return
    edges.append((a, b, lv + (4 if inside else 0), inner))
    km = line.length * MPU / 1000
    stats['km'][lv] += km
    if inside:
        stats['km_in_ward'][lv] += km


for lv, seg, loop_half in pieces:
    coords = [(x, y) for ref, x, y in seg]
    a_ref, b_ref = seg[0][0], seg[-1][0]
    if loop_half:
        # the middle node of a cut loop becomes a vertex of its own
        if seg[0][0] not in is_vertex:
            a_ref = ('m', seg[0][0])
        if seg[-1][0] not in is_vertex:
            b_ref = ('m', seg[-1][0])
    line = LineString(coords)
    if not NEAR_P.intersects(line):
        continue
    parts = [line]
    if WARD_EDGE_P.intersects(line):
        try:
            got = [g for g in split(line, WARD_EDGE).geoms if g.geom_type == 'LineString' and g.length > 0]
            if len(got) > 1:
                parts = got
                stats['split_at_boundary'] += 1
        except Exception:
            stats['split_failed'] += 1
            parts = [line]
    pa, pb = coords[0], coords[-1]
    for part in parts:
        pc = list(part.coords)
        c0, c1 = pc[0], pc[-1]
        k0 = a_ref if c0 == pa else b_ref if c0 == pb else ('s', round(c0[0] * Q), round(c0[1] * Q))
        k1 = b_ref if c1 == pb else a_ref if c1 == pa else ('s', round(c1[0] * Q), round(c1[1] * Q))
        inside = WARD_P.contains(part.interpolate(0.5, normalized=True))
        add_edge(lv, pc, k0, k1, inside)

# order the vertices along a Hilbert curve so that neighbours get small numbers
keys = list(vcoord.keys())
if keys:
    xs = [vcoord[k][0] for k in keys]
    ys = [vcoord[k][1] for k in keys]
    minx, miny = min(xs), min(ys)
    span = max(max(xs) - minx, max(ys) - miny, 1)
else:
    minx = miny = 0
    span = 1
N = 1 << 16


def hilbert(x, y):
    d, s = 0, N >> 1
    while s > 0:
        rx = 1 if (x & s) else 0
        ry = 1 if (y & s) else 0
        d += s * s * ((3 * rx) ^ ry)
        if ry == 0:
            if rx == 1:
                x, y = s - 1 - x, s - 1 - y
            x, y = y, x
        s >>= 1
    return d


def hkey(k):
    qx, qy = vcoord[k]
    return hilbert(int((qx - minx) * (N - 1) / span), int((qy - miny) * (N - 1) / span))


used = set()
for a, b, f, inner in edges:
    used.add(a)
    used.add(b)
order = sorted(used, key=hkey)
index = {k: i for i, k in enumerate(order)}

n_out, px, py = [], 0, 0
for k in order:
    qx, qy = vcoord[k]
    n_out += [qx - px, qy - py]
    px, py = qx, qy

rows = []
for a, b, f, inner in edges:
    ia, ib = index[a], index[b]
    q_in = [(round(x * Q), round(y * Q)) for x, y in inner]
    if ia > ib:
        ia, ib = ib, ia
        q_in.reverse()
    rows.append((ia, ib, f, q_in))
rows.sort(key=lambda r: (r[0], r[1]))

e_out, prev_a = [], 0
for ia, ib, f, q_in in rows:
    row = [ia - prev_a, ib - ia, f]
    lx, ly = vcoord[order[ia]]
    for qx, qy in q_in:
        row += [qx - lx, qy - ly]
        lx, ly = qx, qy
    e_out.append(row)
    prev_a = ia

out = {'v': 1, 'q': Q, 'src': '© OpenStreetMap contributors', 'date': BASE_DATE, 'n': n_out, 'e': e_out}
txt = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
open(OUT, 'w', encoding='utf-8').write(txt)
stats['vertices'] = len(order)
stats['edges'] = len(rows)
stats['km'] = [round(k, 1) for k in stats['km']]
stats['km_in_ward'] = [round(k, 1) for k in stats['km_in_ward']]
stats['bytes'] = len(txt.encode('utf-8'))
stats['date'] = BASE_DATE
print(json.dumps(stats, ensure_ascii=False, indent=1))
