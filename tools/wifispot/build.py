"""23区の、都・区・国が用意している無料Wi-Fiの場所を、地図に小さな印で出すためのデータ wifispot.json を作る（GitHub Actions で動かす）。

  python build.py <地図のフォルダ（d/13101.json などと area.json があるところ）> <出力 wifispot.json>

元の一覧
- places.tsv  … 都・国と、板橋区を除く22区の場所。各区・各館の公式の案内ページで、いま使えると案内されている場所だけを書き出したもの。
  災害のときだけ使えるもの（避難所の学校など）、終了したもの、入所・通所の施設、学童クラブ、バスの車内は入れていない。
  長く休館する施設は「休み」に期間を書く（地図では、その期間だけ印を出さない）
  「使える人」が書いてある場所（部屋を借りた人向け・子ども向けの施設など）は、地図では薄い印で出す
- sources.tsv … 出典（場所の一覧のページと、位置に使ったオープンデータ）
- 板橋区      … 区「公衆無線LAN（Wi-Fi）サービスの提供について」のページの施設の一覧（毎回ページから取る）。位置はオープンデータの CSV（CC BY 4.0）
  取る前に robots.txt を読み、止められていれば取らない

位置の決めかた（上から順に）
1. 地図に同じ名前の施設のピンがあり、元の位置（オープンデータか住所）から NEAR m 以内（公園は PARK_NEAR m 以内）なら、そのピンの位置。
   地図では、印をピンの右下に添える（公衆トイレは左下）
2. オープンデータの緯度・経度。ただし、住所の位置から FAR m より離れているとき（号まで分かった建物の施設は HOUSE m より離れているとき）は、
   住所の位置を使う（緯度・経度の書きまちがいや、移転の前の位置が残っていることがあるため）
3. 住所を国土地理院の住所検索で調べた位置（番・号まで分かったものだけ）。結果は geo.json にためて、次の回に使い回す
その区から300m より外に出た位置は使わない。ほぼ同じ位置（MERGE m 以内）の場所は、1つの印にまとめる

wifispot.json：{"v": 2, "date": 作った日, "src": [[区など, 名前, ページ, ライセンス, いつの情報, 何に使ったか（1 場所の一覧・2 位置）], ...],
  "who": ["", 使える人, ...], "net": [[Wi-Fiの名前, だれが用意しているか], ...],
  "p": [[緯度×1e5, 経度×1e5, 1 ピンに添える＋2 街頭のもの（公衆電話・案内標識・駅前など）, [[名前, netの番号, 使える所, whoの番号, 休みの期間（ある所だけ。20261001-20270422 の形）], ...]], ...]}
"""
import csv
import datetime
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

HERE = os.path.dirname(os.path.abspath(__file__))
UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
PAGE = "https://www.city.itabashi.tokyo.jp/kusei/joho/1010232.html"
GSI = "https://msearch.gsi.go.jp/address-search/AddressSearch?q="
TODAY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()
NEAR, PARK_NEAR, FAR, HOUSE, MERGE = 200, 700, 300, 120, 12
GEO_BUDGET = 45 * 60  # 住所検索にかける時間の上限（秒）
WARDS = {"千代田区": "13101", "中央区": "13102", "港区": "13103", "新宿区": "13104", "文京区": "13105", "台東区": "13106", "墨田区": "13107", "江東区": "13108",
         "品川区": "13109", "目黒区": "13110", "大田区": "13111", "世田谷区": "13112", "渋谷区": "13113", "中野区": "13114", "杉並区": "13115", "豊島区": "13116",
         "北区": "13117", "荒川区": "13118", "板橋区": "13119", "練馬区": "13120", "足立区": "13121", "葛飾区": "13122", "江戸川区": "13123"}
PARKY = re.compile(r"(公園|庭園|緑地|広場|遊園|の森|御苑|外苑|グラウンド|運動場|市場)($|（)")  # 敷地が広いので、位置の差を大きく見る
HIDDEN = re.compile(r"^(公衆電話|観光案内標識)のWi-Fi")  # 地図に出していない項目
LAST, ROBOTS = {}, {}


def log(*a):
    print(*a, flush=True)


def fetch(url, timeout=60, gap=2.0):
    """robots.txt を確かめてから取る。同じサイトへは gap 秒以上あける"""
    p = urllib.parse.urlsplit(url)
    host = p.scheme + "://" + p.netloc
    if host not in ROBOTS:
        rp = urllib.robotparser.RobotFileParser()
        ok = True
        try:
            req = urllib.request.Request(host + "/robots.txt", headers={"User-Agent": UA})
            rp.parse(urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "replace").splitlines())
        except urllib.error.HTTPError as e:
            ok = 400 <= e.code < 500  # robots.txt が 4xx のときは制限なし
            rp.parse([])
        ROBOTS[host] = rp if ok else None
    rp = ROBOTS[host]
    if rp is None or not rp.can_fetch(UA, url):
        raise PermissionError("robots.txt で止められているので取りません：" + url)
    wait = gap - (time.time() - LAST.get(host, 0))
    if wait > 0:
        time.sleep(wait)
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "ja"})
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read()
    finally:
        LAST[host] = time.time()


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "").strip()


def key(n, ward):
    """名前を比べる形：括弧の中・空白・先頭の「○○区立」「○○区」を外す（「板橋区役所」「板橋区保健所」は残す）"""
    s = re.sub(r"[(（][^)）]*[)）]", "", nfkc(n))
    s = re.sub(r"\s+", "", s)
    s = re.sub(r"^(東京都)?(" + ward + r")?区?立(?!石|川|会|体)", "", s)
    if not re.match(r"^(東京都)?" + ward + r"(役所|保健所)", s):
        s = re.sub(r"^(東京都)?" + ward + r"(?=.{3})", "", s)
    return s


def same(a, b):
    """2 = 名前が同じ、1 = 片方がもう片方を含む（3文字以上）、0 = ちがう"""
    if a == b:
        return 2
    if min(len(a), len(b)) >= 3 and (a in b or b in a):
        return 1
    return 0


def meters(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 6371000 * 2 * math.asin(math.sqrt(h))


# ---- 板橋区（区のページと CSV） ----
def itabashi():
    page = fetch(PAGE).decode("utf-8", "replace")
    i = page.find("サービスの提供施設")
    j = page.find("提供サービス", i + 10)
    if i < 0 or j < 0:
        sys.exit("板橋区のページの「サービスの提供施設」が見つかりません")
    sec = page[i:j]
    listed = []
    for m in re.finditer(r"<h3[^>]*>(.*?)</h3>\s*<ul[^>]*>(.*?)</ul>", sec, re.S):
        head = nfkc(re.sub(r"<[^>]+>", "", m.group(1)))
        net = "TOKYO FREE Wi-Fi" if "BWA" in head else "ギガらくWi-Fi" if "ギガらく" in head else ""
        if not net:
            continue
        for li in re.findall(r"<li[^>]*>(.*?)</li>", m.group(2), re.S):
            raw = re.sub(r"\s+", " ", nfkc(html.unescape(re.sub(r"<[^>]+>", "", li))))
            note = ""
            mm = re.search(r"\s*\(([^)]*(?:のみ|だけ)[^)]*)\)", raw)  # 「（管理棟のみ）」は、使える所にする
            if mm:
                note = mm.group(1).strip()
                raw = (raw[:mm.start()] + raw[mm.end():]).strip()
            listed.append((re.sub(r"\(([^)]*)\)", r"（\1）", raw), net, note))
    log("板橋区のページの施設", len(listed))
    if len(listed) < 30:
        sys.exit("板橋区のページの施設が少なすぎます。ページの作りが変わったかもしれません")
    m = re.search(r'href="([^"]+\.csv)"', page[j:]) or re.search(r'href="([^"]+\.csv)"', page)
    if not m:
        sys.exit("板橋区のページに CSV が見つかりません")
    b = fetch(urllib.parse.urljoin(PAGE, m.group(1)))
    text = b.decode("utf-8-sig") if b[:3] == b"\xef\xbb\xbf" else b.decode("cp932", "replace")
    pts = []
    for r in csv.DictReader(io.StringIO(text)):
        try:
            pts.append((key(r.get("名称", ""), "板橋区"), (float(r["緯度"]), float(r["経度"]))))
        except (KeyError, ValueError):
            continue
    log("板橋区の CSV", m.group(1), "位置あり", len(pts))
    out = []
    for name, net, note in listed:
        k = key(name, "板橋区")
        c = sorted(((same(k, x[0]), x[1]) for x in pts), key=lambda t: -t[0])
        pos = c[0][1] if c and c[0][0] else ("", "")
        out.append({"だれの": "区", "区": "板橋区", "名前": name, "住所": "", "緯度": pos[0], "経度": pos[1], "Wi-Fiの名前": net,
                    "使える所": note or "建物の一部のフロア", "使える人": "", "出典": "C19", "街頭": "", "休み": ""})
    return out


# ---- 住所から位置（国土地理院の住所検索） ----
def geocode(addrs, path):
    geo = {}
    if os.path.exists(path):
        geo = json.load(open(path, encoding="utf-8"))
    todo = [a for a in addrs if a not in geo]
    log("住所から位置を調べる", len(addrs), "件（前の結果を使う", len(addrs) - len(todo), "件）")
    t0, fail = time.time(), 0
    for a in todo:
        if time.time() - t0 > GEO_BUDGET:
            log("  時間の上限に来たので、残りは次の回に調べる")
            break
        try:
            j = json.loads(fetch(GSI + urllib.parse.quote(a), 30, 1.0))
        except PermissionError:
            raise
        except Exception as e:  # noqa: BLE001
            fail += 1
            log("  失敗", a, repr(e)[:120])
            if fail > 20:
                break
            continue
        best = None
        for f in j[:5]:
            t = nfkc((f.get("properties") or {}).get("title"))
            if t.startswith(a[:a.index("区") + 1]):
                best = [round(f["geometry"]["coordinates"][1], 6), round(f["geometry"]["coordinates"][0], 6), t]
                break
        geo[a] = best
    json.dump(dict(sorted(geo.items())), open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    return geo


def level(addr, title):
    """住所検索の結果の細かさ：3 号まで、2 番（街区・番地）まで、1 丁目・町名まで"""
    a = re.sub(r"^東京都", "", nfkc(addr)).replace("ヶ", "ケ")
    t = re.sub(r"^東京都", "", nfkc(title)).replace("ヶ", "ケ")
    m = re.match(r"^(.*?)(\d+(?:-\d+)*)$", a)
    if not m:
        return 2 if t == a else 1
    want = m.group(2).split("-")
    tail = t[len(m.group(1)):] if t.startswith(m.group(1)) else ""
    mm = re.match(r"^([一二三四五六七八九十]+)丁目", tail)
    if mm:
        kan = {c: i for i, c in enumerate("一二三四五六七八九十", 1)}
        tail = str(kan.get(mm.group(1), 0)) + "丁目" + tail[mm.end():]
    got = re.findall(r"\d+", tail)
    n = 0
    for p, q in zip(want, got):
        if p != q:
            break
        n += 1
    if len(got) < 2 and mm:
        return 1  # 丁目までしか分からない
    if n >= len(want):
        return 3 if len(want) >= 3 else 2
    if n and "番" in tail or n >= 2:
        return 2
    return 1


# ---- 区の境 ----
def rings(area, ward):
    out = []
    for r in area["a"][ward]["r"]:
        la, lo, pts = r[0], r[1], [(r[0] / 1e4, r[1] / 1e4)]
        for i in range(2, len(r), 2):
            la += r[i]
            lo += r[i + 1]
            pts.append((la / 1e4, lo / 1e4))
        out.append(pts)
    return out


def inside(rs, y, x):
    c = False
    for pts in rs:
        j = len(pts) - 1
        for i in range(len(pts)):
            (yi, xi), (yj, xj) = pts[i], pts[j]
            if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
                c = not c
            j = i
    return c


def near_ward(rs, y, x, tol=0):
    """区の中か、境から tol m 以内（区の境は約20mの幅で簡単にしてあり、駅・橋・ふ頭は境の上や外にあるため）"""
    if inside(rs, y, x):
        return True
    for r in range(60, tol + 1, 60):
        for k in range(12):
            t = math.pi * k / 6
            if inside(rs, y + r * math.sin(t) / 111000, x + r * math.cos(t) / 90300):
                return True
    return False


def main():
    mapdir, outfile = sys.argv[1:3]
    rows = list(csv.DictReader(open(os.path.join(HERE, "places.tsv"), encoding="utf-8"), delimiter="\t"))
    srcs = list(csv.DictReader(open(os.path.join(HERE, "sources.tsv"), encoding="utf-8"), delimiter="\t"))
    rows += itabashi()
    for r in rows:
        r["緯度"], r["経度"] = (float(r["緯度"]), float(r["経度"])) if r["緯度"] not in ("", None) else (None, None)
        if r["区"] not in WARDS:
            sys.exit("区の名前がおかしい行：" + str(r))
    addrs = sorted({"東京都" + r["区"] + r["住所"] for r in rows if r["住所"]})
    geo = geocode(addrs, os.path.join(HERE, "geo.json"))

    area = json.load(open(os.path.join(mapdir, "area.json"), encoding="utf-8"))
    ring = {w: rings(area, w) for w in WARDS}
    pins = {}
    for w, code in WARDS.items():
        pins[w] = []
        for o in json.load(open(os.path.join(mapdir, "d", code + ".json"), encoding="utf-8")).get("items", []):
            if isinstance(o.get("y"), (int, float)) and int(str(o["c"])) < 100 and not HIDDEN.match(o["n"]):
                pins[w].append((key(o["n"], w), o["y"], o["x"], o["n"]))

    got, miss, moved, outside, apart, stat = [], [], [], [], [], {}
    for r in rows:
        w, name = r["区"], r["名前"]
        csvp = (r["緯度"], r["経度"]) if r["緯度"] is not None else None
        g = geo.get("東京都" + w + r["住所"]) if r["住所"] else None
        lv = level(w + r["住所"], g[2]) if g else 0
        gp = (g[0], g[1]) if g and lv >= 2 else None
        if csvp and not near_ward(ring[w], *csvp, 300):
            outside.append((w, name, csvp))
            csvp = None
        if gp and not near_ward(ring[w], *gp, 300):
            gp = None
        base = csvp or gp
        if csvp and gp:
            lim = 1500 if PARKY.search(name) else HOUSE if lv == 3 and r["街頭"] != "1" and r["だれの"] == "区" else FAR
            if meters(csvp, gp) > lim:
                moved.append((w, name, r["住所"], g[2], round(meters(csvp, gp))))
                base = gp
        best = None
        if r["街頭"] != "1":
            k = key(name, w)
            lim = PARK_NEAR if PARKY.search(name) else NEAR
            for pk, y, x, pn in pins[w]:
                s = same(k, pk)
                if not s or (s == 1 and not base):
                    continue
                d = meters(base, (y, x)) if base else 0
                if base and d > (lim if s == 2 else NEAR):
                    if s == 2:
                        apart.append((w, name, r["住所"], pn, round(d)))
                    continue
                if best is None or (s, -d) > best[0]:
                    best = ((s, -d), y, x, pn)
        if best:
            pos, pin = (best[1], best[2]), 1
        elif base:
            pos, pin = base, 0
        else:
            miss.append((w, name, r["住所"], g[2] if g else ""))
            continue
        got.append({"w": w, "own": r["だれの"], "name": name, "net": r["Wi-Fiの名前"], "note": r["使える所"], "who": r["使える人"], "pos": pos, "pin": pin, "st": r["街頭"] == "1", "src": r["出典"], "off": r["休み"]})
        c = stat.setdefault((r["だれの"], w), [0, 0])
        c[0] += 1
        c[1] += pin

    # ---- ほぼ同じ位置の場所を、1つの印にまとめる（ピンに添えるものを先に） ----
    got.sort(key=lambda o: (-o["pin"], bool(o["who"])))
    spots, grid = [], {}
    for o in got:
        y, x = o["pos"]
        gy, gx = int(y / 0.0002), int(x / 0.0002)
        hit = None
        for a in (-1, 0, 1):
            for b in (-1, 0, 1):
                for s in grid.get((gy + a, gx + b), []):
                    if meters(s["pos"], (y, x)) <= MERGE and not (o["pin"] and s["pos"] != (y, x)):
                        hit = hit or s
        if not hit:
            hit = {"pos": (y, x), "pin": o["pin"], "e": []}
            spots.append(hit)
            grid.setdefault((gy, gx), []).append(hit)
        if not any(e["name"] == o["name"] and e["net"] == o["net"] for e in hit["e"]):
            hit["e"].append(o)

    owner = {"都": "東京都", "国": "国の施設"}
    nets, whos, p = [], [""], []

    def idx(lst, v):
        if v not in lst:
            lst.append(v)
        return lst.index(v)

    for s in sorted(spots, key=lambda s: (s["pos"][0], s["pos"][1])):
        e = []
        for o in s["e"]:
            e.append([o["name"], idx(nets, [o["net"], owner.get(o["own"], o["w"])]), o["note"], idx(whos, o["who"])])
            if o["off"] and o["off"].split("/")[1] >= TODAY:
                e[-1].append(o["off"].replace("-", "").replace("/", "-"))
        flag = (1 if s["pin"] else 0) + (2 if all(o["st"] for o in s["e"]) else 0)
        p.append([int(round(s["pos"][0] * 1e5)), int(round(s["pos"][1] * 1e5)), flag, e])
    used = {o["src"] for o in got}
    src = [[s["だれの"], s["名前"], s["ページ"], s["ライセンス"], s["いつの情報"], int(s["使いみち"])] for s in srcs if s["番号"].split("/")[0] in used]
    data = {"v": 2, "date": TODAY, "src": src, "who": whos, "net": nets, "p": p}
    with open(outfile, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))

    # ---- 結果の一覧 ----
    log("場所", len(got), "→ 地図の印", len(p), "（ピンに添える", sum(1 for q in p if q[2] & 1), "・街頭", sum(1 for q in p if q[2] & 2), "）", os.path.getsize(outfile), "バイト")
    for o in ("都", "区", "国"):
        log(o, sum(v[0] for k, v in stat.items() if k[0] == o), " ".join("%s%d(%d)" % (k[1], v[0], v[1]) for k, v in sorted(stat.items(), key=lambda t: WARDS[t[0][1]]) if k[0] == o))
    log("休みの期間を付けた場所", " ".join(o["name"] + "(" + o["off"] + ")" for o in got if o["off"]))
    log("使える人が決まっている場所", sum(1 for o in got if o["who"]), "／街頭", sum(1 for o in got if o["st"]))
    log("位置が分からず出さない場所", len(miss))
    for m in miss:
        log("  ", *m)
    log("元の位置が区の外だったので使わなかったもの", len(outside))
    for m in outside:
        log("  ", *m)
    log("同じ名前のピンが地図にあるが、離れているので添えなかったもの", len(apart))
    for m in apart:
        log("  ", *m)
    log("元の位置が住所から離れていたので、住所の位置にしたもの", len(moved))
    for m in moved:
        log("  ", *m)
    lost = used - {s["番号"].split("/")[0] for s in srcs}
    if lost:
        sys.exit("sources.tsv にない出典：" + str(lost))


if __name__ == "__main__":
    main()
