"""「孤独のグルメ出演店」（kodoku.json）を作る

  python tools/kodoku/build.py <元データのフォルダ（shop-src の kodoku_geo.json がある所）> <街区の位置 addr.tsv.gz> <出力 kodoku.json>

店の一覧は table.py。分類は飲食店（101〜113）で、タグ「番組:孤独のグルメ出演店」を付ける。登場した回（kg）、間食の店の印（kr）、添え書き（kx）を持つ。
地図にもうある店（PUT）は足さずに、タグと回だけを付ける。tools/split/split.py が、区ごとのファイルと、この店だけのファイル kg.json を作る。
"""
import collections
import datetime
import hashlib
import importlib.util
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
RAW, BLK, OUT = sys.argv[1:4]
TAG = "番組:孤独のグルメ出演店"
CHECKED = "2026-12-25"  # 営業しているかを確かめた一覧の更新日
SAITAMA = ("新座市", "川口市")
PUT = {"シュルプリース 小竹向原店": "py-m1079"}


def mod(name, path):
    sp = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(sp)
    sp.loader.exec_module(m)
    return m


T = mod("kodokutable", os.path.join(HERE, "table.py"))
ISJ = mod("isj", os.path.join(HERE, "..", "addr", "isj.py"))


def ep(s):
    """S1-3 → Season1 第3話"""
    m = re.fullmatch(r"S(\d+)-(\d+)", s)
    if m:
        return "Season%s 第%s話" % m.groups()
    m = re.fullmatch(r"SP(\d{4})", s)
    if m:
        return "%s年大晦日スペシャル" % m.group(1)
    m = re.fullmatch(r"NY(\d{4})", s)
    if m:
        return "%s年正月スペシャル" % m.group(1)
    m = re.fullmatch(r"T(\d+)", s)
    if m:
        return "「それぞれの孤独のグルメ」第%s話" % m.group(1)
    m = re.fullmatch(r"N(\d)(?:-([\d.]+))?", s)
    if m:
        return "配信オリジナル" + ("" if m.group(1) == "1" else m.group(1)) + (" " + "・".join("第%s話" % k for k in m.group(2).split(".")) if m.group(2) else "")
    raise SystemExit("回の書き方がちがう " + s)


def main():
    geo = json.load(open(os.path.join(RAW, "kodoku_geo.json"), encoding="utf-8"))
    A = ISJ.Addr(BLK)
    areas, tags, items, put = [], [], [], {}

    def at(arr, v):
        if v not in arr:
            arr.append(v)
        return arr.index(v)

    for ln in T.LIST.strip().split("\n"):
        n, w, ad, sub, ty, eps, role, note = ln.split("|")
        kg = "・".join(ep(x) for x in eps.split("/"))
        if n in PUT:
            put[PUT[n]] = {"tg": [TAG], "kg": kg, "kr": 1 if role == "間食" else 0, "kx": note}
            continue
        x = {"i": "kg-" + hashlib.sha1((n + w).encode("utf-8")).hexdigest()[:8], "c": sub.split("-")[0], "s": sub, "n": n, "t": "", "a": at(areas, w)}
        f = 64
        if ad.startswith("~"):
            _, p, ad = ad.split("~")
            y, z = map(float, p.split(","))
            f |= 1
        else:
            q = ("埼玉県" if w in SAITAMA else "東京都") + w + re.sub(r"\s.*$", "", ad)
            if q not in geo:
                raise SystemExit("位置がない " + n + " " + q)
            y, z = geo[q][:2]
            b = A.find(q, w)
            if b and ISJ.meters(b[0], (y, z)) > 150:
                print("街区の代表点から離れている", n, q, int(ISJ.meters(b[0], (y, z))))
            x["pq"] = "gsi"
        x.update({"ad": w + ad, "y": y, "x": z, "f": f, "tg": [at(tags, t) for t in ("施設の種類:" + ty, "条件:個人店", TAG)], "gq": re.sub(r"（.*?）", "", n) + " " + w + ad, "ck": CHECKED, "kg": kg})
        if ty in ("パン", "和菓子・洋菓子"):
            x["tg"].append(at(tags, "条件:テイクアウト"))
        if role == "間食":
            x["kr"] = 1
        if note:
            x["kx"] = note
        items.append(x)
    out = {"v": 1, "made": datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat(), "areas": areas, "cats": {}, "subs": {}, "labels": [], "tags": tags,
           "facets": [["番組", 0]], "src": [], "items": items, "put": put}
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("孤独のグルメ出演店", len(items), "店 ＋ 地図にもうある店", len(put), dict(collections.Counter(areas[o["a"]] for o in items)))
    print(dict(collections.Counter(o["s"] for o in items)))


if __name__ == "__main__":
    main()
