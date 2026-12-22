"""白い点の建物を、詳しい航空写真（PLATEAU のオルソ画像 2024）で確かめるための見本 -> tools/apts-survey/sheets/*.jpg（調べ終わったら消す）

usage: python3 tools/apts-survey/survey.py
"""
import io, json, math, os, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
UA = {'User-Agent': 'itabashi-map (https://github.com/amefuto8855-max/itabashi-map)'}
Z, N = 19, 2 ** 19
URL = 'https://api.plateauview.mlit.go.jp/tiles/plateau-ortho-2024/%d/%d/%d.png'
SPAN, CELL, COLS = 148, 200, 6


def px(lat, lon):
    return ((lon + 180) / 360 * N * 256, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * N * 256)


cache = {}


def tile(k):
    for i in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(URL % (Z, k[0], k[1]), headers=UA), timeout=40) as r:
                return k, Image.open(io.BytesIO(r.read())).convert('RGB')
        except Exception as e:
            err = e
            time.sleep(1 + 2 * i)
    print('tile failed', k, repr(err)[:80])
    return k, None


groups = json.load(open(os.path.join(HERE, 'samples.json')))
need = set()
for g in groups:
    for s in g['s']:
        x, y = px(*s['c'])
        for a in (-SPAN / 2, SPAN / 2):
            for b in (-SPAN / 2, SPAN / 2):
                need.add((int((x + a) // 256), int((y + b) // 256)))
print('tiles', len(need), flush=True)
with ThreadPoolExecutor(8) as ex:
    cache = dict(ex.map(tile, sorted(need)))
os.makedirs(os.path.join(HERE, 'sheets'), exist_ok=True)
for g in groups:
    rows = (len(g['s']) + COLS - 1) // COLS
    sheet = Image.new('RGB', (COLS * CELL, rows * CELL), 'white')
    for n, s in enumerate(g['s']):
        x, y = px(*s['c'])
        x0, y0 = x - SPAN / 2, y - SPAN / 2
        im = Image.new('RGB', (SPAN, SPAN))
        for tx in range(int(x0 // 256), int((x0 + SPAN) // 256) + 1):
            for ty in range(int(y0 // 256), int((y0 + SPAN) // 256) + 1):
                t = cache.get((tx, ty))
                if t:
                    im.paste(t, (int(tx * 256 - x0), int(ty * 256 - y0)))
        im = im.resize((CELL - 4, CELL - 4), Image.LANCZOS)
        d = ImageDraw.Draw(im)
        k = (CELL - 4) / SPAN
        o = [((a - x0) * k, (b - y0) * k) for a, b in (px(*c) for c in s['o'])]
        if len(o) > 2:
            d.line(o + [o[0]], fill=(255, 40, 40), width=1)
        t = '%d %dm2 %.2f' % (n + 1, s['m2'], s['p'])
        d.rectangle((0, 0, 8 + 6 * len(t), 12), fill=(0, 0, 0))
        d.text((3, 1), t, fill=(255, 255, 255))
        sheet.paste(im, ((n % COLS) * CELL + 2, (n // COLS) * CELL + 2))
    sheet.save(os.path.join(HERE, 'sheets', g['name'] + '.jpg'), quality=88)
    print(g['name'], len(g['s']), flush=True)
