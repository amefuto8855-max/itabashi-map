"""公園 -> parks-v1.json for the 板橋区 map (地図の青いPのピン).

OpenStreetMap の公園（leisure=park）と児童遊園・遊び場（leisure=playground。公園の中にあるものは除く）。
板橋区の中にある公園ごとに、形の真ん中あたりの点を1つ選ぶ（区の外にはみ出す公園は、区の中の部分の真ん中）。
同じ名前で道路などに分かれている公園は、近ければ（MERGE_M）1つのピンにする。

  p: [[x, y, 名前, 面積(m2)], ...]  x, y は world units（data-v2.json の geo）。名前がない公園は ""。大きい順

usage: python3 tools/parks/build_parks.py <parks.osm.pbf> parks-v1.json [data-date]
"""
import json, math, os, sys
from collections import Counter

import osmium
from shapely.geometry import Polygon, Point
from shapely.ops import polylabel, unary_union
from shapely.strtree import STRtree

SRC, OUT = sys.argv[1], sys.argv[2]
BASE_DATE = sys.argv[3] if len(sys.argv) > 3 else ''
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))
G = DATA['geo']
R = 6378137.0
MPU = G['R0'] * math.cos(math.radians(G['lat0']))     # metres per world unit
MIN_M2 = 15            # a park with less than this inside the ward is not shown
MERGE_M = 40           # parts of a park with the same name closer than this make one pin
NODE_NEAR_M = 30       # a park drawn as a point this close to a park area with the same name is that park

o = DATA['outline']
pts = [(o[i], o[i + 1]) for i in range(0, len(o), 2)] if not isinstance(o[0], list) else [tuple(p) for p in o]
WARD = Polygon(pts)
if not WARD.is_valid:
    WARD = WARD.buffer(0)


def world(lat, lon):
    x = (R * math.radians(lon) - G['X0']) / G['R0']
    y = (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0']
    return x, y


def m2(g):
    return g.area * MPU * MPU


class Parks(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.areas = []      # (kind, polygon, name)
        self.points = []     # (point, name)
        self.stats = Counter()

    def area(self, a):
        t = {tag.k: tag.v for tag in a.tags}
        kind = t.get('leisure')
        if kind not in ('park', 'playground'):
            return
        if t.get('access') in ('private', 'no'):
            self.stats['private'] += 1
            return
        name = t.get('name', '').strip()
        try:
            for outer in a.outer_rings():
                ring = [world(n.lat, n.lon) for n in outer]
                if len(ring) < 4:
                    continue
                holes = [[world(n.lat, n.lon) for n in inner] for inner in a.inner_rings(outer)]
                poly = Polygon(ring, [h for h in holes if len(h) >= 4])
                if not poly.is_valid:
                    poly = poly.buffer(0)
                if poly.is_empty or poly.area <= 0:
                    continue
                self.areas.append((kind, poly, name))
                self.stats['area_' + kind] += 1
        except Exception:
            self.stats['bad_area'] += 1

    def node(self, n):
        if n.tags.get('leisure') != 'park':
            return
        if n.tags.get('access') in ('private', 'no'):
            return
        self.points.append((Point(world(n.location.lat, n.location.lon)), n.tags.get('name', '').strip()))
        self.stats['point_park'] += 1


h = Parks()
h.apply_file(SRC, locations=True)
stats = dict(h.stats)

# the parts inside the ward
parks, plays = [], []
for kind, poly, name in h.areas:
    if not WARD.intersects(poly):
        continue
    inside = WARD.intersection(poly)
    if inside.is_empty or m2(inside) < MIN_M2:
        stats['tiny_or_outside'] = stats.get('tiny_or_outside', 0) + 1
        continue
    (parks if kind == 'park' else plays).append((inside, name))

# a playground inside a park (more than half of it) is part of that park
tree = STRtree([g for g, _ in parks]) if parks else None
kept_plays = []
for g, name in plays:
    inside_park = False
    if tree is not None:
        for k in tree.query(g):
            if parks[int(k)][0].intersection(g).area > 0.5 * g.area:
                inside_park = True
                break
    if inside_park:
        stats['playground_in_park'] = stats.get('playground_in_park', 0) + 1
    else:
        kept_plays.append((g, name))
areas = parks + kept_plays

# parts of one park with the same name, close to each other: one pin (at its biggest part)
merge_d = MERGE_M / MPU
groups, used = [], [False] * len(areas)
by_name = {}
for i, (g, name) in enumerate(areas):
    if name:
        by_name.setdefault(name, []).append(i)
for i, (g, name) in enumerate(areas):
    if used[i]:
        continue
    used[i] = True
    grp = [i]
    if name:
        queue = [i]
        while queue:
            a = queue.pop()
            for j in by_name[name]:
                if not used[j] and areas[a][0].distance(areas[j][0]) <= merge_d:
                    used[j] = True
                    grp.append(j)
                    queue.append(j)
    groups.append(grp)
stats['merged_parts'] = len(areas) - len(groups)

out = []
for grp in groups:
    shape = unary_union([areas[i][0] for i in grp])
    parts = list(shape.geoms) if shape.geom_type != 'Polygon' else [shape]
    parts = [p for p in parts if p.geom_type == 'Polygon']
    if not parts:
        continue
    big = max(parts, key=lambda p: p.area)
    try:
        pt = polylabel(big, tolerance=0.5)
        if not big.contains(pt):
            pt = big.representative_point()
    except Exception:
        pt = big.representative_point()
    out.append([round(pt.x, 1), round(pt.y, 1), areas[grp[0]][1], int(round(m2(shape)))])

# parks drawn only as a point (not as an area): in the ward, and not one of the areas above
area_shapes = [unary_union([areas[i][0] for i in grp]) for grp in groups]
near = NODE_NEAR_M / MPU
for pt, name in h.points:
    if not WARD.contains(pt):
        continue
    dup = False
    for k, shp in enumerate(area_shapes):
        if shp.distance(pt) <= (near if (name and name == areas[groups[k][0]][1]) else 0):
            dup = True
            break
    if dup:
        stats['point_same_as_area'] = stats.get('point_same_as_area', 0) + 1
        continue
    out.append([round(pt.x, 1), round(pt.y, 1), name, 0])
    stats['point_kept'] = stats.get('point_kept', 0) + 1

out.sort(key=lambda r: -r[3])
res = {'v': 1, 'src': 'OpenStreetMap', 'date': BASE_DATE, 'p': out}
with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(res, f, ensure_ascii=False, separators=(',', ':'))

stats['pins'] = len(out)
stats['named'] = sum(1 for r in out if r[2])
stats['bytes'] = os.path.getsize(OUT)
stats['biggest'] = [[r[2], r[3]] for r in out[:12]]
print(json.dumps(stats, ensure_ascii=False, indent=1))
