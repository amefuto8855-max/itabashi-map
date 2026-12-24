"""区・市の境目（area.json）を、国土数値情報（行政区域 N03）から作る（GitHub Actions で動かす）。

  python build.py <出力ファイル>

取るもの：東京都（島を除く）と、埼玉県のうち23区の北側の市町（BOX_SAITAMA に掛かるもの）
area.json
  ver  使った版（例：N03-2026）
  src  出典（地図に出す文）
  a    {区市町村名: {"p": 都県, "c": [中心の緯度, 経度], "b": [南, 西, 北, 東], "r": [輪郭, ...]}}
       輪郭は、緯度・経度を1万倍した整数を [緯度, 経度, 差分の緯度, 差分の経度, ...] と並べたもの
       「東京都」は、島を除く東京都全体の輪郭
       「東京の島」は、伊豆諸島と、小笠原諸島の父島・母島のまわりの輪郭（b は伊豆諸島だけの範囲。
       小笠原まで入れると、地図が小さくなりすぎて島が見えないため）
取る前に nlftp.mlit.go.jp の robots.txt を読み、取ってよいURLだけを取る。
"""
import io
import json
import os
import sys
import time
import urllib.error
import urllib.request
import urllib.robotparser
import zipfile

from shapely.geometry import MultiPolygon, Polygon, shape
from shapely.ops import unary_union

UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
HOST = "https://nlftp.mlit.go.jp"
DATA = HOST + "/ksj/gml/data/"
VERS = ["2026", "2025", "2024"]        # 新しい版から順に探す
PREFS = ["13", "11"]                   # 東京都・埼玉県
BOX_SAITAMA = (35.74, 139.40, 36.00, 139.95)   # 南・西・北・東
TOKYO_MIN_LAT = 35.45                  # これより南にある東京都の町村（島）は「東京の島」に分ける
ISLES = "東京の島"
IZU_MIN_LAT = 32.0                     # 伊豆諸島（大島〜青ヶ島）の南の端
BOX_OGASAWARA = (26.5, 141.9, 27.8, 142.4)     # 父島・母島のまわり：南・西・北・東
ISLE_MIN = 1e-4                        # 約1平方キロメートルより小さい島・岩は入れない
SIMPLE = 0.0002                        # 区・市の輪郭を簡単にする幅（度。約20m）
SIMPLE_PREF = 0.0008                   # 東京都全体の輪郭
SRC = '「<a href="https://nlftp.mlit.go.jp/ksj/" target="_blank" rel="noopener">国土数値情報（行政区域）</a>」（国土交通省）を加工'
LOG = []


def log(*a):
    s = " ".join(str(x) for x in a)
    LOG.append(s)
    print(s, flush=True)


def robots():
    rp = urllib.robotparser.RobotFileParser()
    try:
        req = urllib.request.Request(HOST + "/robots.txt", headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=60) as r:
            text = r.read().decode("utf-8", "replace")
        log("robots.txt:\n" + text.strip())
        rp.parse(text.splitlines())
    except urllib.error.HTTPError as e:
        # robots.txt がない・4xx で断られたときは、RFC 9309 に従い制限なしとして扱う
        log("robots.txt:", e.code)
        rp.parse([])
        rp.allow_all = e.code < 500
        rp.disallow_all = e.code >= 500
    return rp


def get(rp, url, tries=4):
    if not rp.can_fetch(UA, url):
        log("robots.txt で取得が許されていないため取りません:", url)
        return None
    err = None
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=300) as r:
                b = r.read()
            log("取得:", url, len(b), "bytes")
            time.sleep(3)
            return b
        except urllib.error.HTTPError as e:
            if e.code == 404:
                log("ありません:", url)
                return None
            err = e
        except Exception as e:  # noqa: BLE001
            err = e
        time.sleep(10 * (k + 1))
    log("取得できませんでした:", url, err)
    return None


def features(zb):
    z = zipfile.ZipFile(io.BytesIO(zb))
    names = z.namelist()
    gj = [n for n in names if n.lower().endswith(".geojson")]
    if gj:
        gj.sort(key=lambda n: len(n))
        log("  読む:", gj[0])
        d = json.loads(z.read(gj[0]).decode("utf-8-sig"))
        return [(f.get("properties") or {}, f.get("geometry")) for f in d.get("features", [])]
    shp = [n for n in names if n.lower().endswith(".shp")]
    if not shp:
        log("  見つかりません:", names[:20])
        return []
    import shapefile  # pyshp
    base = shp[0][:-4]
    enc = "utf-8"
    if base + ".cpg" in names:
        enc = z.read(base + ".cpg").decode("ascii", "replace").strip() or enc
    log("  読む:", shp[0], enc)
    sf = shapefile.Reader(shp=io.BytesIO(z.read(base + ".shp")), dbf=io.BytesIO(z.read(base + ".dbf")),
                          shx=io.BytesIO(z.read(base + ".shx")), encoding=enc)
    fields = [f[0] for f in sf.fields[1:]]
    return [(dict(zip(fields, sr.record)), sr.shape.__geo_interface__) for sr in sf.iterShapeRecords()]


def city_of(p):
    # 版4（2024年〜）：N03_004 が市区町村（政令指定都市は市の名前）、N03_005 が政令指定都市の区
    # 版3まで：N03_003 が郡・政令指定都市、N03_004 が市区町村（政令指定都市は区の名前）
    n3, n4 = str(p.get("N03_003") or ""), str(p.get("N03_004") or "")
    if n3.endswith("市") and n4.endswith("区"):
        return n3
    return n4


def enc_ring(coords):
    out, py, px = [], None, None
    for x, y in coords:
        iy, ix = int(round(y * 1e4)), int(round(x * 1e4))
        if py is None:
            out += [iy, ix]
        else:
            if iy == py and ix == px:
                continue
            out += [iy - py, ix - px]
        py, px = iy, ix
    return out


def rings(g):
    polys = list(g.geoms) if isinstance(g, MultiPolygon) else [g] if isinstance(g, Polygon) else []
    out = []
    for p in polys:
        if p.area < 2e-7:          # 約2,000平方メートルより小さい飛び地は描かない
            continue
        r = enc_ring(list(p.exterior.coords))
        if len(r) >= 8:
            out.append(r)
    return out


def entry(pref, g, tol):
    s = g.simplify(tol, preserve_topology=True)
    c = g.centroid
    w, so, e, n = g.bounds
    return {"p": pref, "c": [round(c.y, 4), round(c.x, 4)], "b": [round(so, 4), round(w, 4), round(n, 4), round(e, 4)], "r": rings(s)}


def isles_entry(gs):
    ps = [p for g in gs for p in (g.geoms if isinstance(g, MultiPolygon) else [g]) if isinstance(p, Polygon) and p.area >= ISLE_MIN]
    izu = [p for p in ps if p.centroid.y >= IZU_MIN_LAT]
    s, w, n, e = BOX_OGASAWARA
    oga = [p for p in ps if s <= p.centroid.y <= n and w <= p.centroid.x <= e]
    if not izu:
        return None
    res = entry("東京都", MultiPolygon(izu), SIMPLE_PREF)
    if oga:
        res["r"] += entry("東京都", MultiPolygon(oga), SIMPLE_PREF)["r"]
    log("東京の島", "伊豆諸島", len(izu), "小笠原諸島", len(oga), "範囲", res["b"])
    return res


def main():
    out = sys.argv[1]
    rp = robots()
    res, ver, tokyo, isles = {}, None, [], []
    for pref in PREFS:
        zb = None
        for v in VERS:
            zb = get(rp, DATA + "N03/N03-%s/N03-%s0101_%s_GML.zip" % (v, v, pref))
            if zb:
                ver = "N03-" + v
                break
        if not zb:
            sys.exit("行政区域のデータが取れませんでした: " + pref)
        feats = features(zb)
        if feats:
            log("  属性の例:", json.dumps(feats[0][0], ensure_ascii=False))
        groups, pname = {}, None
        for p, geom in feats:
            name = city_of(p)
            if not name or not geom or "所属未定" in name:
                continue
            pname = p.get("N03_001") or pname
            g = shape(geom)
            if not g.is_valid:
                g = g.buffer(0)
            groups.setdefault(name, []).append(g)
        for name, gs in groups.items():
            g = unary_union(gs)
            w, so, e, n = g.bounds
            if pref == "13":
                if g.centroid.y < TOKYO_MIN_LAT:
                    isles.append(g)
                    continue
                tokyo.append(g)
            elif not (so <= BOX_SAITAMA[2] and n >= BOX_SAITAMA[0] and w <= BOX_SAITAMA[3] and e >= BOX_SAITAMA[1]):
                continue
            res[name] = entry(pname, g, SIMPLE)
        log(pname, "区市町村", sum(1 for v in res.values() if v["p"] == pname))
    if not tokyo or "板橋区" not in res:
        sys.exit("東京都のデータが読めませんでした")
    res["東京都"] = entry("東京都", unary_union(tokyo), SIMPLE_PREF)
    isl = isles_entry(isles)
    if isl:
        res[ISLES] = isl
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"ver": ver, "src": SRC, "a": res}, f, ensure_ascii=False, separators=(",", ":"))
    log("書き出し:", out, os.path.getsize(out), "bytes", len(res), "か所", "（版", ver, "）")


if __name__ == "__main__":
    main()
