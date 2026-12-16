"""郵便番号から、その地域の代表の位置を引く表（zip.json）を作る。「都営交通で行く」「電車・バスで行く」で郵便番号から探すときに使う。

  python build.py <utf_ken_all.zip> <latest.csv> <tr/net.json> <出力 zip.json>

- 郵便番号：日本郵便「郵便番号データ（住所の郵便番号・UTF-8形式）」の utf_ken_all.zip
- 位置：Geolonia 住所データ（CC BY 4.0）の latest.csv にある、町丁目・大字の代表点
- 郵便番号の町域を、同じ市区町村の町丁目・大字に合わせて、合った代表点の平均を郵便番号の位置にする
  （「板橋」→ 板橋一丁目〜四丁目、「西新宿新宿NSビル」→ 西新宿一丁目〜八丁目）
- 範囲：東京都（島しょ部をのぞく）と、tr/net.json の駅の範囲にかかる埼玉県・千葉県・神奈川県の地域
- 「以下に掲載がない場合」「〜の次に番地がくる場合」の郵便番号と、町丁目・大字に合わない町域は入れない
"""
import collections
import csv
import datetime
import io
import json
import re
import sys
import unicodedata
import zipfile

KEN, GEO, NETF, OUT = sys.argv[1:5]
PREFS = ("東京都", "埼玉県", "千葉県", "神奈川県")
ISLANDS = set(range(13361, 13422))  # 東京都の島しょ部（大島町〜小笠原村）
CHOME = re.compile(r"[〇一二三四五六七八九十]+丁目$")
TODAY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "").strip()


def key(s):
    """町丁目・町域の名前を比べる形（大字・字をのぞき、ケ・ヶ・が、ノ・の・之をそろえる）"""
    s = re.sub(r"\s+", "", nfkc(s))
    s = re.sub(r"^(大字|字)", "", s)
    for a, b in (("ヶ", "ケ"), ("ヵ", "ケ"), ("が", "ケ"), ("之", "ノ"), ("の", "ノ")):
        s = s.replace(a, b)
    return s


def town_name(t):
    """郵便番号データの町域名から、括弧の中（「次のビルを除く」「地階・階層不明」など）をのぞいた名前。位置を付けない町域は None"""
    t = nfkc(t)
    if t == "以下に掲載がない場合" or t.endswith("の次に番地がくる場合"):
        return None
    t = t.split("(")[0].strip()
    if t.endswith("一円") and len(t) > 2:
        t = t[:-2]
    return t or None


def read_ken(path):
    """郵便番号データの行（町域名が長くて何行かに分かれているものは1つにまとめる）と、データの日付"""
    with zipfile.ZipFile(path) as zf:
        name = next(n for n in zf.namelist() if n.lower().endswith(".csv"))
        dt = zf.getinfo(name).date_time
        made = "%04d-%02d-%02d" % dt[:3] if dt[0] >= 2000 else TODAY
        text = io.TextIOWrapper(zf.open(name), encoding="utf-8-sig", newline="")
        rows, cur = [], None
        for r in csv.reader(text):
            if len(r) < 9:
                continue
            jis, code, pref, city, town = r[0].strip(), r[2].strip(), r[6].strip(), r[7].strip(), r[8].strip()
            if cur and cur["code"] == code and cur["city"] == city and cur["town"].count("（") > cur["town"].count("）"):
                cur["town"] += town
                continue
            if cur:
                rows.append(cur)
            cur = {"jis": jis, "code": code, "pref": pref, "city": city, "town": town}
        if cur:
            rows.append(cur)
    return rows, made


def read_geo(path):
    """市区町村コード → 名前（比べる形）→ 代表点の一覧。「@名前」は丁目をのぞいた名前（板橋一丁目〜四丁目 → @板橋）"""
    geo = collections.defaultdict(lambda: collections.defaultdict(list))
    with open(path, encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            if r["都道府県名"] not in PREFS:
                continue
            try:
                p = (float(r["緯度"]), float(r["経度"]))
            except ValueError:
                continue
            k = key(r["大字町丁目名"])
            if not k:
                continue
            g = geo[r["市区町村コード"].strip()]
            g[k].append(p)
            b = CHOME.sub("", k)
            if b != k:
                g["@" + b].append(p)
    return geo


def points_for(g, name):
    k = key(name)
    pts = g.get(k, []) + g.get("@" + k, [])
    if pts:
        return pts, "same"
    # 建物の名前などが付いた町域：町丁目・大字の名前のうち、前から合ういちばん長いもの
    best = ""
    for kk in g:
        n = kk[1:] if kk.startswith("@") else kk
        if len(n) >= 2 and len(n) > len(best) and k.startswith(n):
            best = n
    if best:
        return g.get(best, []) + g.get("@" + best, []), "head"
    return [], ""


def main():
    ken, made = read_ken(KEN)
    geo = read_geo(GEO)
    net = json.load(open(NETF, encoding="utf-8"))
    oy, ox = net["o"]
    ys = [(oy + s[1]) / 1e5 for s in net["S"]]
    xs = [(ox + s[2]) / 1e5 for s in net["S"]]
    box = (min(ys) - 0.03, max(ys) + 0.03, min(xs) - 0.03, max(xs) + 0.03)

    by = collections.OrderedDict()  # 郵便番号 → {"names": [...], "pts": [...]}
    stats = collections.Counter()
    miss = []
    for r in ken:
        if r["pref"] not in PREFS:
            continue
        try:
            jis = int(r["jis"])
        except ValueError:
            continue
        if jis in ISLANDS:
            continue
        stats["行"] += 1
        t = town_name(r["town"])
        if not t:
            stats["位置を付けない町域"] += 1
            continue
        pts, how = points_for(geo.get(r["jis"].zfill(5), {}), t)
        if not pts:
            stats["町丁目に合わない"] += 1
            miss.append(r["city"] + t)
            continue
        stats["合った（" + ("名前" if how == "same" else "前から") + "）"] += 1
        z = by.setdefault(r["code"], {"pref": r["pref"], "city": nfkc(r["city"]), "names": [], "pts": []})
        if t not in z["names"]:
            z["names"].append(t)
        z["pts"] += pts

    names, rows = [], []
    for code in sorted(by):
        z = by[code]
        lat = sum(p[0] for p in z["pts"]) / len(z["pts"])
        lng = sum(p[1] for p in z["pts"]) / len(z["pts"])
        if z["pref"] != "東京都" and not (box[0] <= lat <= box[1] and box[2] <= lng <= box[3]):
            stats["範囲の外（埼玉・千葉・神奈川）"] += 1
            continue
        town = "・".join(z["names"][:3]) + ("など" if len(z["names"]) > 3 else "")
        nm = ("" if z["pref"] == "東京都" else z["pref"]) + z["city"] + town
        if nm not in names:
            names.append(nm)
        rows.append([int(code), names.index(nm), round(lat * 1e5), round(lng * 1e5)])

    out = {"v": 1, "made": made, "A": names, "Z": rows}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print("郵便番号", len(rows), "／地域の名前", len(names), "／郵便番号データの日付", made)
    print({k: v for k, v in stats.items()})
    print("町丁目に合わない町域（例）", miss[:40])


if __name__ == "__main__":
    main()
