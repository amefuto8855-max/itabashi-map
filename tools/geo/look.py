"""場所を国土地理院の住所検索で引き、まわりの地図（標準地図）を、位置を読み取れる方眼つきで描く

使い方: python look.py <look_req.json> <出力フォルダ>
look_req.json: {"items": [{"i": "名前", "q": "住所（省略可）", "c": [緯度, 経度]（省略可）, "z": 17, "px": 768, "far": 100（省略可）}]}
  "p": [[緯度, 経度], ...] を書くと、その位置を緑の四角で描く（ほかの一覧の座標と見くらべる用）
  "o": [緯度, 経度] を書くと、地図の中心をその位置にする（c と p の両方を写したいとき）
  "lyr": "photo" で、地図の代わりに空中写真（地理院タイル）にする
  far があるときは、住所検索の位置が c から far m より離れているものだけ、地図を描く
  地図の中心は c、なければ住所検索の1件目。住所検索の結果は赤の丸、c は青の十字で描く
出力: look/<i>.png と look/look.json（住所検索の結果、地図の中心・ズーム・大きさ）
  画像の (x, y) の位置の緯度・経度は、中心・ズーム・大きさから計算できる（方眼は64ピクセルごと）
出典：国土地理院（住所検索、地理院タイル 標準地図）
"""
import io
import json
import math
import os
import sys
import time
import urllib.parse
import urllib.request

from PIL import Image, ImageDraw

REQ, OUT = sys.argv[1:3]
UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
SEARCH = "https://msearch.gsi.go.jp/address-search/AddressSearch?q="
TILE = {"std": "https://cyberjapandata.gsi.go.jp/xyz/std/%d/%d/%d.png", "photo": "https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/%d/%d/%d.jpg"}
TCACHE = {}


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


def dist(a, b):
    return math.hypot((a[0] - b[0]) * 110940, (a[1] - b[1]) * 111320 * math.cos(math.radians(a[0])))


def tile_xy(lat, lon, z):
    n = 2 ** z
    x = (lon + 180) / 360 * n
    y = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
    return x, y


def tile(z, x, y, lyr="std"):
    k = (z, x, y, lyr)
    if k not in TCACHE:
        img = None
        try:
            img = Image.open(io.BytesIO(get(TILE[lyr] % (z, x, y)))).convert("RGB")
        except Exception:  # noqa: BLE001
            pass
        TCACHE[k] = img or Image.new("RGB", (256, 256), (230, 230, 230))
        time.sleep(0.1)
    return TCACHE[k]


def draw(path, lat, lon, z, size, marks, lyr="std"):
    cx, cy = tile_xy(lat, lon, z)
    left, top = cx * 256 - size / 2, cy * 256 - size / 2
    tx0, ty0 = int(left // 256), int(top // 256)
    n = size // 256 + 2
    img = Image.new("RGB", (n * 256, n * 256))
    for i in range(n):
        for j in range(n):
            img.paste(tile(z, tx0 + i, ty0 + j, lyr), (i * 256, j * 256))
    ox, oy = left - tx0 * 256, top - ty0 * 256
    img = img.crop((int(ox), int(oy), int(ox) + size, int(oy) + size))
    dr = ImageDraw.Draw(img, "RGBA")
    for g in range(0, size + 1, 64):
        dr.line([g, 0, g, size], fill=(0, 120, 255, 70), width=1)
        dr.line([0, g, size, g], fill=(0, 120, 255, 70), width=1)
        dr.text((g + 2, 2), str(g), fill=(0, 60, 200, 255))
        dr.text((2, g + 2), str(g), fill=(0, 60, 200, 255))
    for m in marks:
        tx, ty = tile_xy(m[0], m[1], z)
        x, y = tx * 256 - left, ty * 256 - top
        if m[2] == "b":
            dr.line([x - 14, y, x + 14, y], fill=(20, 80, 230, 255), width=3)
            dr.line([x, y - 14, x, y + 14], fill=(20, 80, 230, 255), width=3)
        elif m[2] == "g":
            dr.rectangle([x - 8, y - 8, x + 8, y + 8], outline=(0, 140, 60, 255), width=3)
        else:
            dr.ellipse([x - 9, y - 9, x + 9, y + 9], outline=(230, 30, 30, 255), width=3)
    dr.rectangle([size - 150, size - 14, size, size], fill=(255, 255, 255, 230))
    dr.text((size - 147, size - 12), "z%d GSI %s" % (z, lyr), fill=(0, 0, 0, 255))
    img.save(path, optimize=True)


def main():
    req = json.load(open(REQ, encoding="utf-8"))
    out = os.path.join(OUT, "look")
    os.makedirs(out, exist_ok=True)
    res = {}
    for e in req["items"]:
        hits = search(e["q"]) if e.get("q") else []
        c = e.get("c") or (hits[0][:2] if hits else None)
        r = {"q": e.get("q", ""), "hits": hits[:10]}
        if c:
            z, size = e.get("z", 17), e.get("px", 768)
            r["m"] = round(dist(hits[0], c)) if hits and e.get("c") else None
            if e.get("far") and r["m"] is not None and r["m"] <= e["far"]:
                r["center"] = c
                res[e["i"]] = r
                continue
            marks = [[h[0], h[1], "r"] for h in hits[:1]] + ([[c[0], c[1], "b"]] if e.get("c") else []) + [[x[0], x[1], "g"] for x in e.get("p") or []]
            try:
                o = e.get("o") or c
                draw(os.path.join(out, e["i"] + ".png"), o[0], o[1], z, size, marks, e.get("lyr", "std"))
                r.update({"center": o, "z": z, "px": size})
            except Exception as ex:  # noqa: BLE001
                r["error"] = repr(ex)[:200]
        res[e["i"]] = r
        print(e["i"], json.dumps(r, ensure_ascii=False)[:300], flush=True)
    with open(os.path.join(out, "look.json"), "w", encoding="utf-8") as f:
        json.dump(res, f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
