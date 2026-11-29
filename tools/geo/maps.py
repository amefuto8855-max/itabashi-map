"""頼んだ場所の地図（国土地理院の標準地図）を描く

使い方: python maps.py <maps_req.json> <出力フォルダ>
maps_req.json: {"items": [{"i": "場所のid", "pts": [[緯度, 経度, "r|b|g|o"], ...], "z": 18(省略可)}]}
  r＝赤の丸、b＝青の十字、g＝緑の三角、o＝橙の四角
出力: png2/<id>.png（512×512）  出典：国土地理院（地理院タイル 標準地図）
"""
import io
import json
import math
import os
import sys
import time
import urllib.request

from PIL import Image, ImageDraw

REQ, OUT = sys.argv[1:3]
UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
TILE = "https://cyberjapandata.gsi.go.jp/xyz/std/%d/%d/%d.png"
TCACHE = {}


def tile_xy(lat, lon, z):
    n = 2 ** z
    x = (lon + 180) / 360 * n
    y = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
    return x, y


def tile(z, x, y):
    k = (z, x, y)
    if k not in TCACHE:
        img = None
        for i in range(3):
            try:
                req = urllib.request.Request(TILE % (z, x, y), headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=30) as r:
                    img = Image.open(io.BytesIO(r.read())).convert("RGB")
                break
            except Exception:  # noqa: BLE001
                time.sleep(2 + 3 * i)
        TCACHE[k] = img or Image.new("RGB", (256, 256), (230, 230, 230))
        time.sleep(0.1)
    return TCACHE[k]


def draw(path, pts, z=None):
    lat = (max(p[0] for p in pts) + min(p[0] for p in pts)) / 2
    lon = (max(p[1] for p in pts) + min(p[1] for p in pts)) / 2
    if not z:
        z = 18
        while z > 13:
            xs = [tile_xy(p[0], p[1], z) for p in pts]
            if (max(x for x, _ in xs) - min(x for x, _ in xs)) * 256 < 400 and (max(y for _, y in xs) - min(y for _, y in xs)) * 256 < 400:
                break
            z -= 1
    cx, cy = tile_xy(lat, lon, z)
    left, top = cx * 256 - 256, cy * 256 - 256
    tx0, ty0 = int(left // 256), int(top // 256)
    img = Image.new("RGB", (768 + 256, 768 + 256))
    for i in range(4):
        for j in range(4):
            img.paste(tile(z, tx0 + i, ty0 + j), (i * 256, j * 256))
    ox, oy = left - tx0 * 256, top - ty0 * 256
    img = img.crop((int(ox), int(oy), int(ox) + 512, int(oy) + 512))
    dr = ImageDraw.Draw(img)

    def px(p):
        tx, ty = tile_xy(p[0], p[1], z)
        return tx * 256 - left, ty * 256 - top

    order = {"g": 0, "o": 1, "b": 2, "r": 3}
    for p in sorted(pts, key=lambda p: order.get(p[2], 9)):
        x, y = px(p)
        k = p[2]
        if k == "g":
            dr.polygon([(x, y - 13), (x - 11, y + 8), (x + 11, y + 8)], outline=(0, 150, 60), width=4)
        elif k == "o":
            dr.rectangle([x - 9, y - 9, x + 9, y + 9], outline=(240, 130, 0), width=4)
        elif k == "b":
            dr.line([x - 14, y, x + 14, y], fill=(20, 80, 230), width=4)
            dr.line([x, y - 14, x, y + 14], fill=(20, 80, 230), width=4)
        else:
            dr.ellipse([x - 10, y - 10, x + 10, y + 10], outline=(230, 30, 30), width=4)
    dr.rectangle([0, 498, 150, 512], fill=(255, 255, 255))
    dr.text((3, 500), "z%d GSI" % z, fill=(0, 0, 0))
    img.save(path, optimize=True)


def main():
    req = json.load(open(REQ, encoding="utf-8"))
    os.makedirs(os.path.join(OUT, "png2"), exist_ok=True)
    for n, e in enumerate(req["items"]):
        try:
            draw(os.path.join(OUT, "png2", e.get("name", e["i"]) + ".png"), e["pts"], e.get("z"))
        except Exception as ex:  # noqa: BLE001
            print("描けませんでした", e["i"], repr(ex)[:200])
        if n % 20 == 0:
            print(n, len(req["items"]), flush=True)


if __name__ == "__main__":
    main()
