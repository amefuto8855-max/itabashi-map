"""OpenStreetMap buildings and land use (.osm.pbf with areas) -> landuse-v1.json for the 板橋区 map.

地図に「住居」（青）と「住居ではない所」（赤：公園・駐車場・駐輪場・学校・寺社・店や工場の建物など）を塗るためのデータ。
ルート機能は、道路の両側のどちらに住居があるかをこのデータで調べる。

  b: 形の一覧。[種類, x0, y0, dx1, dy1, dx2, dy2, ...]  座標は world units x q、2つ目からはひとつ前の点との差
     種類 0 = 住居の建物、1 = 住居ではない建物、2 = 住居ではない土地（公園・駐車場・駐輪場・学校の敷地など）
  種類のわからない建物（building=yes）は住居とする。ただし、住居ではない土地の中にある建物は住居ではないとする

usage: python3 tools/roads/build_landuse.py <areas.osm.pbf> landuse-v1.json [data-date]
"""
import json, math, os, sys
from collections import Counter

import osmium
from shapely.geometry import Polygon, Point
from shapely.strtree import STRtree
from shapely.prepared import prep

SRC, OUT = sys.argv[1], sys.argv[2]
BASE_DATE = sys.argv[3] if len(sys.argv) > 3 else ''
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = json.load(open(os.path.join(ROOT, 'data-v2.json'), encoding='utf-8'))
G = DATA['geo']
R = 6378137.0
Q = 4
SIMPLIFY = 0.4                                        # world units (about 0.4 m)
MPU = G['R0'] * math.cos(math.radians(G['lat0']))     # metres per world unit
NEAR_M = 60                                           # keep shapes this far outside the ward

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

stats = {'buildings': len(h.buildings), 'land': len(h.land), 'bad_area': h.stats.get('bad_area', 0)}

# buildings of unknown kind inside land that is not lived in (a school, a park, a temple, a factory): not lived in
land_polys = [p for p, k in h.land]
tree = STRtree(land_polys) if land_polys else None
moved = 0
out_b = []
for cls, poly, tag in h.buildings:
    if cls == 3:
        cls = 0
        if tree is not None:
            c = poly.representative_point()
            for j in tree.query(c):
                if land_polys[j].contains(c):
                    cls = 1
                    moved += 1
                    break
    out_b.append((cls, poly))
stats['unknown_kind_in_land'] = moved


def rings(poly):
    if poly.geom_type == 'Polygon':
        yield poly
    elif poly.geom_type in ('MultiPolygon', 'GeometryCollection'):
        for g in poly.geoms:
            if g.geom_type == 'Polygon':
                yield g


shapes = []
count = Counter()
for poly, kind in h.land:
    for g in rings(poly):
        shapes.append((2, g))
for cls, poly in out_b:
    for g in rings(poly):
        shapes.append((cls, g))

enc = []
for cls, g in shapes:
    s = g.simplify(SIMPLIFY, preserve_topology=True)
    if s.is_empty or s.geom_type != 'Polygon':
        s = g
    coords = list(s.exterior.coords)[:-1]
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
out = {'v': 1, 'q': Q, 'src': 'OpenStreetMap', 'date': BASE_DATE, 'b': enc}
with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))

stats['shapes'] = {'住居の建物': count[0], '住居ではない建物': count[1], '住居ではない土地': count[2]}
stats['bytes'] = os.path.getsize(OUT)
stats['building_tags'] = dict(h.btag.most_common(40))
stats['land_kinds'] = dict(h.ltag.most_common(60))
print(json.dumps(stats, ensure_ascii=False, indent=1))
