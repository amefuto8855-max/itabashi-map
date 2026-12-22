"""板橋区の施設の無料Wi-Fi（公衆無線LAN）の場所を、地図に小さな印で出すためのデータ wifispot.json を作る（GitHub Actions で動かす）。

  python build.py <地図のフォルダ（d/13119.json があるところ）> <出力 wifispot.json>

- 施設の一覧：板橋区「公衆無線LAN（Wi-Fi）サービスの提供について」のページの「サービスの提供施設」
  （地域BWAを利用したWi-Fi・ギガらくWi-Fi）。避難所の小・中学校（災害のときだけ使える）は、施設の一覧がないので出さない
- 位置：板橋区のオープンデータ「公衆無線LANアクセスポイント一覧」（CSV、CC BY 4.0）の緯度・経度。
  CSVにない施設は、地図にある同じ名前の施設の位置を使う
- 地図に同じ施設のピンがあるとき（名前が同じで200m以内）は、そのピンの位置に置く。地図では、印をピンの右下に添える（公衆トイレは左下）
- 取る前に robots.txt を読み、止められていれば取らない

wifispot.json：{"date": 取得日, "src": [[区, データ名, ページ, ライセンス]], "p": [[緯度×1e5, 経度×1e5, 名前, 種類（1 地域BWA・2 ギガらくWi-Fi）, 注記, ピンに添えるか（1/0）]]}
"""
import csv
import datetime
import glob
import html
import io
import json
import math
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser

MAP, OUT = sys.argv[1:3]
UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
PAGE = "https://www.city.itabashi.tokyo.jp/kusei/joho/1010232.html"
TODAY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()
NEAR = 200  # 地図のピンと同じ施設とみる距離（m）


def get(url):
    p = urllib.parse.urlsplit(url)
    rp = urllib.robotparser.RobotFileParser()
    try:
        req = urllib.request.Request(p.scheme + "://" + p.netloc + "/robots.txt", headers={"User-Agent": UA})
        rp.parse(urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "replace").splitlines())
        ok = rp.can_fetch(UA, url)
    except urllib.error.HTTPError as e:
        ok = 400 <= e.code < 500  # robots.txt が 4xx のときは制限なし
    if not ok:
        sys.exit("robots.txt で止められているので取りません：" + url)
    time.sleep(2)
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "ja"})
    return urllib.request.urlopen(req, timeout=60).read()


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "").strip()


def key(n):
    """名前を比べる形：括弧の中・空白・先頭の「板橋区立」を外す（「板橋区役所」「板橋区保健所」は残す）"""
    s = re.sub(r"[(（][^)）]*[)）]", "", nfkc(n))
    s = re.sub(r"\s+", "", s)
    s = re.sub(r"^(東京都)?板橋区立", "", s)
    if not re.match(r"^(東京都)?板橋区(役所|保健所)", s):
        s = re.sub(r"^(東京都)?板橋区", "", s)
    return s


def same(a, b):
    """2 = 名前が同じ、1 = 片方がもう片方を含む（3文字以上）、0 = ちがう"""
    a, b = key(a), key(b)
    if a == b:
        return 2
    if min(len(a), len(b)) >= 3 and (a in b or b in a):
        return 1
    return 0


def meters(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 6371000 * 2 * math.asin(math.sqrt(h))


def main():
    # ---- ページの施設の一覧（見出しごと） ----
    page = get(PAGE).decode("utf-8", "replace")
    i = page.find("サービスの提供施設")
    j = page.find("提供サービス", i + 10)
    if i < 0 or j < 0:
        sys.exit("ページの「サービスの提供施設」が見つかりません")
    sec = page[i:j]
    listed = []
    for m in re.finditer(r"<h3[^>]*>(.*?)</h3>\s*<ul[^>]*>(.*?)</ul>", sec, re.S):
        head = nfkc(re.sub(r"<[^>]+>", "", m.group(1)))
        kind = 1 if "BWA" in head else 2 if "ギガらく" in head else 0
        if not kind:
            continue
        for li in re.findall(r"<li[^>]*>(.*?)</li>", m.group(2), re.S):
            raw = re.sub(r"\s+", " ", nfkc(html.unescape(re.sub(r"<[^>]+>", "", li))))
            note = ""
            mm = re.search(r"\s*\(([^)]*(?:のみ|だけ)[^)]*)\)", raw)  # 「（管理棟のみ）」は注記にする
            if mm:
                note = mm.group(1).strip()
                raw = (raw[:mm.start()] + raw[mm.end():]).strip()
            raw = re.sub(r"\(([^)]*)\)", r"（\1）", raw)
            listed.append({"name": raw, "kind": kind, "note": note})
    n1 = sum(1 for x in listed if x["kind"] == 1)
    print("ページの施設", len(listed), "（地域BWA", n1, "・ギガらくWi-Fi", len(listed) - n1, "）")
    if len(listed) < 30:
        sys.exit("ページの施設が少なすぎます。ページの作りが変わったかもしれません")

    # ---- オープンデータの CSV（緯度・経度） ----
    m = re.search(r'href="([^"]+\.csv)"', page[j:]) or re.search(r'href="([^"]+\.csv)"', page)
    if not m:
        sys.exit("ページに CSV が見つかりません")
    csv_url = urllib.parse.urljoin(PAGE, m.group(1))
    b = get(csv_url)
    for enc in ("utf-8-sig", "cp932"):
        try:
            text = b.decode(enc)
            break
        except UnicodeDecodeError:
            continue
    rows = list(csv.DictReader(io.StringIO(text)))
    pts = []
    for r in rows:
        try:
            pts.append({"name": nfkc(r.get("名称", "")), "pos": (float(r["緯度"]), float(r["経度"]))})
        except (KeyError, ValueError):
            continue
    print("CSV", csv_url, len(rows), "行（位置あり", len(pts), "）")

    # ---- 地図にある板橋区の施設（飲食店を除く） ----
    items = []
    for p in glob.glob(os.path.join(MAP, "d", "13119.json")):
        for o in json.load(open(p, encoding="utf-8")).get("items", []):
            if isinstance(o.get("y"), (int, float)) and int(str(o["c"])) < 100:
                items.append(o)
    print("地図にある板橋区の施設", len(items))

    out, miss, onpin = [], [], 0
    for f in listed:
        cands = sorted(((same(f["name"], x["name"]), x) for x in pts), key=lambda t: -t[0])
        pos = cands[0][1]["pos"] if cands and cands[0][0] else None
        best, bd = None, None
        for o in items:
            s = same(f["name"], o["n"])
            if not s:
                continue
            d = meters(pos, (o["y"], o["x"])) if pos else 0
            if pos and d > NEAR:
                continue
            score = (s, -d)
            if best is None or score > bd:
                best, bd = o, score
        if best:
            pos, pin = (best["y"], best["x"]), 1
            onpin += 1
        else:
            pin = 0
        if not pos:
            miss.append(f["name"])
            continue
        out.append([int(round(pos[0] * 1e5)), int(round(pos[1] * 1e5)), f["name"], f["kind"], f["note"], pin])
    print("地図に出す場所", len(out), "（地図のピンに添える", onpin, "）")
    if miss:
        print("位置がわからず出さない施設", miss)
    data = {"date": TODAY, "src": [["板橋区", "公衆無線LANアクセスポイント一覧", PAGE, "CC BY 4.0"]], "p": out}
    with open(OUT, "w", encoding="utf-8") as fo:
        json.dump(data, fo, ensure_ascii=False, separators=(",", ":"))


if __name__ == "__main__":
    main()
