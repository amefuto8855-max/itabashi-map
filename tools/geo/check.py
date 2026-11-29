"""板橋区のスポットの座標を、国土地理院の住所検索・地名検索と照らし合わせる

使い方: python check.py <data.json> <出力フォルダ>

出力（出力フォルダの中）:
  geo_check.json … 場所ごとに、今の座標・住所から引いた座標とずれ（m）・名前で引いた候補・今の座標の町丁目
  png/<id>.png   … ずれの大きい場所の地図（赤の丸＝今の座標、青の十字＝住所から引いた座標、緑の三角＝名前で引いた候補）
  出典：国土地理院（地理院タイル 標準地図、住所検索、逆ジオコーダ）
"""
import io
import json
import math
import os
import re
import sys
import time
import unicodedata
import urllib.parse
import urllib.request

from PIL import Image, ImageDraw

DATA, OUT = sys.argv[1:3]
UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
SEARCH = "https://msearch.gsi.go.jp/address-search/AddressSearch?q="
REV = "https://mreversegeocoder.gsi.go.jp/reverse-geocoder/LonLatToAddress?lat=%.6f&lon=%.6f"
TILE = "https://cyberjapandata.gsi.go.jp/xyz/std/%d/%d/%d.png"
BOX = (35.735, 139.615, 35.805, 139.735)  # 板橋区のまわり（名前で引いた候補を区の近くに絞る）


def get(url, timeout=30):
    err = None
    for i in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            err = e
            time.sleep(3 + 4 * i)
    raise err


def search(q):
    try:
        res = json.loads(get(SEARCH + urllib.parse.quote(q)).decode("utf-8"))
    except Exception:  # noqa: BLE001
        res = []
    time.sleep(0.8)
    out = []
    for f in res or []:
        try:
            lon, lat = f["geometry"]["coordinates"][:2]
            out.append([lat, lon, (f.get("properties") or {}).get("title", "")])
        except Exception:  # noqa: BLE001
            pass
    return out


def norm_addr(ad):
    """住所を、検索しやすい形にする（かっこの中・建物名・部屋番号・「周辺」などを外し、最初の住所だけにする）"""
    s = unicodedata.normalize("NFKC", ad or "").strip()
    s = re.sub(r"(?<=\d)[‐-―−ー](?=\d)", "-", s)
    s = re.sub(r"[(\[【].*?[)\]】]", "", s)
    s = re.split(r"[、,/・]|ほか|及び|および", s)[0].strip()
    s = s.split()[0] if s.split() else ""
    m = re.match(r"^(.*?\d+-\d+-\d+)", s)
    if m:
        s = m.group(1)
    s = re.sub(r"(周辺|付近|地先|先|地内|内|一帯|沿い)$", "", s)
    if s.startswith("板橋区"):
        s = "東京都" + s
    return "" if s == "東京都板橋区" else s


def norm_name(n):
    s = unicodedata.normalize("NFKC", n or "")
    s = re.sub(r"[(\[【].*?[)\]】]", "", s)
    return s.strip()


def dist(a, b):
    r = 6371000
    la1, la2 = math.radians(a[0]), math.radians(b[0])
    dla, dlo = la2 - la1, math.radians(b[1] - a[1])
    h = math.sin(dla / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin(dlo / 2) ** 2
    return 2 * r * math.asin(math.sqrt(h))


def tile_xy(lat, lon, z):
    n = 2 ** z
    x = (lon + 180) / 360 * n
    y = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
    return x, y


TCACHE = {}


def tile(z, x, y):
    k = (z, x, y)
    if k not in TCACHE:
        try:
            TCACHE[k] = Image.open(io.BytesIO(get(TILE % (z, x, y)))).convert("RGB")
        except Exception:  # noqa: BLE001
            TCACHE[k] = Image.new("RGB", (256, 256), (230, 230, 230))
        time.sleep(0.12)
    return TCACHE[k]


def draw_map(path, cur, g, names):
    """今の座標（赤の丸）・住所から引いた座標（青の十字）・名前で引いた候補（緑の三角）を、標準地図に描く"""
    pts = [cur] + ([g] if g else []) + [p[:2] for p in names]
    span = max(dist(cur, p) for p in pts)
    z = 18 if span < 150 else 17 if span < 330 else 16 if span < 700 else 15
    lat = (max(p[0] for p in pts) + min(p[0] for p in pts)) / 2
    lon = (max(p[1] for p in pts) + min(p[1] for p in pts)) / 2
    cx, cy = tile_xy(lat, lon, z)
    x0, y0 = int(cx) - 1, int(cy) - 1
    img = Image.new("RGB", (768, 768))
    for i in range(3):
        for j in range(3):
            img.paste(tile(z, x0 + i, y0 + j), (i * 256, j * 256))
    dr = ImageDraw.Draw(img)

    def px(p):
        tx, ty = tile_xy(p[0], p[1], z)
        return (tx - x0) * 256, (ty - y0) * 256

    for p in names:
        x, y = px(p)
        dr.polygon([(x, y - 14), (x - 12, y + 9), (x + 12, y + 9)], outline=(0, 150, 60), width=4)
    if g:
        x, y = px(g)
        dr.line([x - 16, y, x + 16, y], fill=(20, 80, 230), width=5)
        dr.line([x, y - 16, x, y + 16], fill=(20, 80, 230), width=5)
    x, y = px(cur)
    dr.ellipse([x - 11, y - 11, x + 11, y + 11], outline=(230, 30, 30), width=5)
    dr.text((6, 750), "z%d  出典:国土地理院" % z, fill=(0, 0, 0))
    img.save(path, optimize=True)


def main():
    data = json.load(open(DATA, encoding="utf-8"))
    items = [o for o in data["items"] if o["c"].isdigit() and int(o["c"]) < 100 and o.get("a") == 0 and "y" in o]
    os.makedirs(os.path.join(OUT, "png"), exist_ok=True)
    qcache, out = {}, []
    for n, o in enumerate(items):
        cur = [o["y"], o["x"]]
        q = norm_addr(o.get("ad"))
        g = gt = None
        if q:
            if q not in qcache:
                hit = [r for r in search(q) if r[2].startswith("東京都板橋区")]
                qcache[q] = hit[0] if hit else None
            if qcache[q]:
                g, gt = qcache[q][:2], qcache[q][2]
        nm = norm_name(o["n"])
        names = [r for r in search(nm) if BOX[0] <= r[0] <= BOX[2] and BOX[1] <= r[1] <= BOX[3]][:5] if nm else []
        try:
            rv = (json.loads(get(REV % (cur[0], cur[1])).decode("utf-8")).get("results") or {}).get("lv01Nm", "")
        except Exception:  # noqa: BLE001
            rv = ""
        time.sleep(0.4)
        d = round(dist(cur, g)) if g else None
        row = {"i": o["i"], "c": o["c"], "n": o["n"], "ad": o.get("ad", ""), "q": q, "f": o.get("f") or 0,
               "cur": cur, "g": g, "gt": gt, "d": d, "rv": rv,
               "names": [[r[0], r[1], r[2], round(dist(cur, r[:2]))] for r in names]}
        if (d is not None and d >= 40) or (d is None and names):
            try:
                draw_map(os.path.join(OUT, "png", o["i"] + ".png"), cur, g, names)
                row["png"] = 1
            except Exception as e:  # noqa: BLE001
                row["png_err"] = str(e)[:120]
        out.append(row)
        if n % 25 == 0:
            print(n, len(items), o["n"], d, flush=True)
    with open(os.path.join(OUT, "geo_check.json"), "w", encoding="utf-8") as f:
        json.dump({"made": time.strftime("%Y-%m-%d"), "items": out}, f, ensure_ascii=False, indent=1)
    print("調べた", len(out), "住所から引けた", sum(1 for r in out if r["g"]),
          "40m以上ずれ", sum(1 for r in out if r["d"] is not None and r["d"] >= 40))


if __name__ == "__main__":
    main()
