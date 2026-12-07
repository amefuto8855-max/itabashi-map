"""建物と土地の使われ方 -> landuse-v1.json for the 板橋区 map.

地図に「住居」（青）と「住居ではない所」（赤：公園・駐車場・駐輪場・学校・寺社・店や工場の建物など）を塗るためのデータ。
ルート機能は、道路の両側のどちらに住居があるかをこのデータで調べる。

  板橋区の中の建物：PLATEAU（国土交通省の3D都市モデル。plateau.py が作る plateau.json）のすべての建物と用途
  板橋区の外の建物：OpenStreetMap（PLATEAU の建物と重なるものは使わない）
  住居ではない土地：OpenStreetMap（公園・駐車場・駐輪場・学校・寺社など）と、
                    PLATEAU の土地利用（公共空地・平面駐車場・公益施設用地・交通施設用地・水面など）

  b: 形の一覧。[種類, x0, y0, dx1, dy1, dx2, dy2, ...]  座標は world units x q、2つ目からはひとつ前の点との差
     種類 0 = 住居の建物、1 = 住居ではない建物、2 = 住居ではない土地（公園・駐車場・駐輪場・学校の敷地など）
     形はどれも同じ向きに回る（重なっても塗りが抜けない）。土地の穴は、穴を通る線で切って穴のない形にする
  用途のわからない建物（PLATEAU の「不明」、OpenStreetMap の building=yes）は住居とする。
  ただし、住居ではない土地や工業用地の中にある建物は住居ではないとする

usage: python3 tools/roads/build_landuse.py <areas.osm.pbf> landuse-v1.json [data-date] [plateau.json]
"""
import json, math, os, sys
from collections import Counter

import osmium
from shapely.geometry import Polygon, LineString
from shapely.geometry.polygon import orient
from shapely.ops import split
from shapely.strtree import STRtree
from shapely.prepared import prep

SRC, OUT = sys.argv[1], sys.argv[2]
BASE_DATE = sys.argv[3] if len(sys.argv) > 3 else ''
PLATEAU_JSON = sys.argv[4] if len(sys.argv) > 4 else ''
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))
G = DATA['geo']
R = 6378137.0
Q = 4
SIMPLIFY = 0.4                                        # world units (about 0.4 m)
MPU = G['R0'] * math.cos(math.radians(G['lat0']))     # metres per world unit
NEAR_M = 60                                           # keep shapes this far outside the ward
CORE_M = 30                                           # OpenStreetMap buildings this far inside the ward are not used

o = DATA['outline']
pts = [(o[i], o[i + 1]) for i in range(0, len(o), 2)] if not isinstance(o[0], list) else [tuple(p) for p in o]
WARD = Polygon(pts)
NEAR_P = prep(WARD.buffer(NEAR_M / MPU))

RES_BUILDING = {'house', 'residential', 'apartments', 'detached', 'semidetached_house', 'terrace', 'dormitory',
                'bungalow', 'houseboat', 'static_caravan', 'cabin', 'farm'}
NONRES_BUILDING = {
    'commercial', 'retail', 'office', 'industrial', 'warehouse', 'kiosk', 'supermarket', 'manufacture', 'factory',
    'school', 'university', 'college', 'kindergarten', 'hospital', 'public', 'civic', 'government', 'townhall',
    'train_station', 'transportation', 'station', 'church', 'chapel', 'temple', 'shrine', 'mosque', 'cathedral',
    'religious', 'monastery', 'garage', 'garages', 'carport', 'parking', 'shed', 'hut', 'roof', 'greenhouse', 'barn',
    'farm_auxiliary', 'service', 'toilets', 'sports_hall', 'sports_centre', 'stadium', 'grandstand', 'hotel',
    'fire_station', 'police', 'bridge', 'gatehouse', 'power', 'substation', 'water_tower', 'pavilion', 'storage_tank',
    'container', 'stable', 'cowshed', 'boathouse', 'bunker', 'tower', 'hangar', 'clinic', 'museum', 'library',
    'post_office', 'bank', 'restaurant', 'gymnasium', 'swimming_pool', 'disused', 'ruins'}
# tags that make a building of unknown kind (building=yes) a place that is not lived in
NONRES_KEYS = ('amenity', 'shop', 'office', 'tourism', 'leisure', 'healthcare', 'craft', 'public_transport',
               'railway', 'man_made', 'emergency', 'industrial', 'club', 'sport')
SKIP_BUILDING = {'no', 'construction', 'proposed', 'demolished', 'razed', 'abandoned'}
# land that is not lived in
NONRES_LAND = {
    'leisure': {'park', 'playground', 'pitch', 'sports_centre', 'garden', 'stadium', 'track', 'dog_park', 'golf_course',
                'recreation_ground', 'swimming_pool', 'nature_reserve', 'common'},
    'amenity': {'parking', 'bicycle_parking', 'motorcycle_parking', 'parking_space', 'school', 'kindergarten', 'college',
                'university', 'hospital', 'place_of_worship', 'grave_yard', 'townhall', 'fire_station', 'police',
                'library', 'community_centre', 'prison', 'marketplace', 'fuel', 'car_wash', 'bus_station',
                'recycling', 'waste_transfer_station', 'post_office', 'childcare', 'social_facility', 'clinic'},
    'landuse': {'cemetery', 'religious', 'industrial', 'railway', 'construction', 'grass', 'recreation_ground',
                'military', 'farmland', 'allotments', 'orchard', 'meadow', 'forest', 'garages', 'depot', 'brownfield',
                'greenfield', 'plant_nursery', 'education', 'landfill', 'village_green'},
    'natural': {'water', 'wood', 'scrub', 'grassland', 'wetland', 'heath', 'bare_rock', 'sand'},
    'water': None,                      # any value
    'waterway': {'riverbank', 'dock', 'canal'},
    'man_made': {'works', 'wastewater_plant', 'water_works', 'reservoir_covered', 'storage_tank', 'bridge'},
    'railway': {'station', 'platform'},
    'parking': None,
    'aeroway': None,
    'power': {'substation', 'plant'},
}


# PLATEAU の土地利用（luse:class）のうち、住居ではない土地
LUSE_NONRES = {201: '田', 202: '畑', 203: '山林', 204: '水面', 205: 'その他の自然地', 214: '公益施設用地',
               216: '交通施設用地', 217: '公共空地（公園・緑地・広場・運動場・墓園）', 218: 'その他の公的施設用地',
               219: '農林漁業施設用地', 220: 'ゴルフ場', 221: '太陽光発電', 222: '平面駐車場', 223: 'その他の空地',
               224: '低未利用土地', 252: '非可住地', 260: '農地'}
LUSE_WORK = {213: '工業用地'}       # 塗らない。用途のわからない建物は住居ではないとする


def world(lat, lon):
    x = (R * math.radians(lon) - G['X0']) / G['R0']
    y = (G['Y0'] - R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) / G['R0']
    return x, y


def land_kind(t):
    for k, vals in NONRES_LAND.items():
        v = t.get(k)
        if v is None:
            continue
        if vals is None or v in vals:
            return k + '=' + (v if vals is not None else '*')
    return None


class Areas(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.buildings = []    # (cls, polygon, tag)
        self.land = []         # (polygon, kind)
        self.stats = Counter()
        self.btag = Counter()
        self.ltag = Counter()

    def area(self, a):
        t = {tag.k: tag.v for tag in a.tags}
        b = t.get('building')
        kind = None
        if b is not None and b not in SKIP_BUILDING:
            if b in RES_BUILDING:
                cls = 0
            elif b in NONRES_BUILDING:
                cls = 1
            elif any(k in t for k in NONRES_KEYS):
                cls = 1
            else:
                cls = 3            # 種類のわからない建物：住居。住居ではない土地の中なら住居ではない
            kind = 'building'
        else:
            lk = land_kind(t)
            if lk is None:
                return
            kind = lk
        try:
            for outer in a.outer_rings():
                ring = [world(n.lat, n.lon) for n in outer]
                if len(ring) < 4:
                    continue
                poly = Polygon(ring)
                if not poly.is_valid:
                    poly = poly.buffer(0)
                if poly.is_empty or poly.area <= 0:
                    continue
                if not NEAR_P.intersects(poly):
                    continue
                if kind == 'building':
                    self.buildings.append((cls, poly, b))
                    self.btag[b] += 1
                else:
                    self.land.append((poly, kind))
                    self.ltag[kind] += 1
        except Exception:
            self.stats['bad_area'] += 1


h = Areas()
h.apply_file(SRC, locations=True)

stats = {'osm_buildings': len(h.buildings), 'osm_land': len(h.land), 'bad_area': h.stats.get('bad_area', 0)}


def make_polygon(rings):
    """rings = [exterior, hole, ...] in world units -> a valid polygon, or None"""
    try:
        p = Polygon(rings[0], rings[1:])
        if not p.is_valid:
            p = p.buffer(0)
        return None if p.is_empty or p.area <= 0 else p
    except Exception:
        return None


def ring_world(flat):
    return [world(flat[i], flat[i + 1]) for i in range(0, len(flat) - 1, 2)]


# ---- PLATEAU ----
pb, p_land, p_work = [], [], []
ptag, pinfo = Counter(), {}
if PLATEAU_JSON:
    P = json.load(open(PLATEAU_JSON, encoding='utf-8'))
    pinfo = {'city': P.get('city'), 'year': P.get('year'), 'spec': P.get('spec'), 'extra': P.get('extra', [])}
    for r in P['b']:
        poly = make_polygon([ring_world(r[1:])])
        if poly is None:
            ptag['bad_building'] += 1
        elif NEAR_P.intersects(poly):
            pb.append((r[0], poly))
            ptag['building_' + str(r[0])] += 1
    for r in P['l']:
        code = r[0]
        if code not in LUSE_NONRES and code not in LUSE_WORK:
            continue
        poly = make_polygon([ring_world(x) for x in r[1:]])
        if poly is None or not NEAR_P.intersects(poly):
            continue
        if code in LUSE_NONRES:
            p_land.append((poly, 'PLATEAU %d %s' % (code, LUSE_NONRES[code])))
        else:
            p_work.append(poly)
        ptag['luse_%d' % code] += 1
    stats['plateau'] = dict(pinfo, **{'buildings': len(pb), 'land': len(p_land), 'industrial_land': len(p_work),
                                      'counts': dict(sorted(ptag.items()))})

# ---- buildings: PLATEAU in the ward, OpenStreetMap outside it (not where PLATEAU has a building) ----
buildings = [(c, p) for c, p in pb]
if pb:
    ptree = STRtree([p for c, p in pb])
    core = prep(WARD.buffer(-CORE_M / MPU))
    osm = Counter()
    for cls, poly, tag in h.buildings:
        hit = any(pb[j][1].intersects(poly) for j in ptree.query(poly))
        if core.contains(poly.representative_point()):
            osm['in_ward_not_used'] += 1
            if not hit:
                osm['in_ward_not_in_plateau'] += 1
            continue
        if hit:
            osm['near_ward_same_as_plateau'] += 1
            continue
        buildings.append((cls, poly))
        osm['outside_ward_used'] += 1
    stats['osm_buildings_use'] = dict(osm)
else:
    buildings += [(cls, poly) for cls, poly, tag in h.buildings]

# buildings of unknown use inside land that is not lived in (a school, a park, a temple, a factory): not lived in
land = h.land + p_land
nonres = [p for p, k in land] + p_work
tree = STRtree(nonres) if nonres else None
moved = unknown = 0
out_b = []
for cls, poly in buildings:
    if cls == 3:
        unknown += 1
        cls = 0
        if tree is not None:
            c = poly.representative_point()
            for j in tree.query(c):
                if nonres[j].contains(c):
                    cls = 1
                    moved += 1
                    break
    out_b.append((cls, poly))
stats['unknown_use'] = unknown
stats['unknown_use_in_land'] = moved


def rings(poly):
    if poly.geom_type == 'Polygon':
        yield poly
    elif poly.geom_type in ('MultiPolygon', 'GeometryCollection'):
        for g in poly.geoms:
            if g.geom_type == 'Polygon':
                yield g


def no_holes(poly):
    """a polygon with holes -> polygons without holes that cover the same ground: cut through each hole"""
    out, stack, cuts = [], [poly], 0
    while stack:
        g = stack.pop()
        if not g.interiors:
            out.append(g)
            continue
        cuts += 1
        parts = []
        if cuts <= 500:
            x = Polygon(g.interiors[0]).representative_point().x
            try:
                parts = [p for p in split(g, LineString([(x, g.bounds[1] - 1), (x, g.bounds[3] + 1)])).geoms
                         if p.geom_type == 'Polygon' and p.area > 0]
            except Exception:
                parts = []
        if len(parts) < 2:
            out.append(Polygon(g.exterior))
            continue
        stack.extend(parts)
    return out


shapes = []
count = Counter()
holes = 0
for poly, kind in land:
    for g in rings(poly):
        if g.interiors:
            holes += 1
        for part in no_holes(g):
            shapes.append((2, part))
for cls, poly in out_b:
    for g in rings(poly):
        shapes.append((cls, Polygon(g.exterior)))
stats['land_with_holes'] = holes

enc = []
for cls, g in shapes:
    s = g.simplify(SIMPLIFY, preserve_topology=True)
    if s.is_empty or s.geom_type != 'Polygon':
        s = g
    coords = list(orient(Polygon(s.exterior), 1.0).exterior.coords)[:-1]
    if len(coords) < 3:
        continue
    row = [cls]
    px = py = None
    for x, y in coords:
        qx, qy = round(x * Q), round(y * Q)
        if px is None:
            row += [qx, qy]
        else:
            if qx == px and qy == py:
                continue
            row += [qx - px, qy - py]
        px, py = qx, qy
    if len(row) < 7:
        continue
    enc.append(row)
    count[cls] += 1

# land first (drawn under the buildings)
enc.sort(key=lambda r: 0 if r[0] == 2 else 1)
out = {'v': 1, 'q': Q, 'src': 'PLATEAU, OpenStreetMap' if pb else 'OpenStreetMap', 'date': BASE_DATE, 'b': enc}
if pinfo:
    out['plateau'] = pinfo
with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))

stats['shapes'] = {'住居の建物': count[0], '住居ではない建物': count[1], '住居ではない土地': count[2]}
stats['bytes'] = os.path.getsize(OUT)
stats['building_tags'] = dict(h.btag.most_common(40))
stats['land_kinds'] = dict(Counter(k for p, k in land).most_common(80))
print(json.dumps(stats, ensure_ascii=False, indent=1))
