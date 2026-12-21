"""Wi-Fi・電源が使えるチェーン店（fetch.py で集めた stores.json）から、地図のデータ wifi.json を作る。

  python build.py <stores.json> <地図のフォルダ（idx.json・d/・tr/net.json があるところ）> <出力 wifi.json> [--review]

- 地図にすでにある店（同じブランドで、支店名が同じか、近くにある店）には、Wi-Fi・電源のタグだけを足す（tagon：地図の項目の ID → タグ）
- 地図にまだない店のうち、Wi-Fiか電源がある店を、飲食店として足す（items）。位置は、住所から国土地理院の住所検索で出したもの
- split.py が、この wifi.json を地図のデータ（idx.json・q.json・d/）に入れる
"""
import collections
import glob
import json
import math
import os
import re
import sys
import unicodedata

SRC, MAP, OUT = sys.argv[1:4]
REVIEW = "--review" in sys.argv
WIFI, POWER = "条件:Wi-Fiあり", "条件:電源あり"
# 足さない店：病院・大学・学校の中の店（だれでも気軽に入れるとは限らない）と、入場料のいる施設の中の店
NOT_OPEN = re.compile(r"病院|医療センター|大学(?!通り)|学校|キャンパス|水族館")

# ブランド：ID → (分類, 運営会社, 名前の手がかり)。手がかりは、地図の店の名前と、集めた店の名前のどちらにも使う
BRANDS = {
    "mcd": ("110-1", "日本マクドナルド", ["マクドナルド", "mcdonald"]),
    "mos": ("110-1", "モスフードサービス", ["モスバーガー", "mosburger", "モスカフェ"]),
    "freshness": ("110-1", "フレッシュネス", ["フレッシュネス", "freshness"]),
    "doutor": ("111-1", "ドトール・日レス", ["ドトール", "doutor"]),
    "excelsior": ("111-1", "ドトール・日レス", ["エクセルシオール", "excelsior"]),
    "hoshino": ("111-1", "ドトール・日レス", ["星乃珈琲"]),
    "fukurou": ("111-1", "ドトール・日レス", ["梟書茶房"]),
    "veloce": ("111-1", "C-United", ["ベローチェ", "veloce"]),
    "kohikan": ("111-1", "C-United", ["珈琲館"]),
    "crie": ("111-1", "C-United", ["カフェドクリエ", "クリエ", "cafedecrie"]),
    "komeda": ("111-1", "コメダ", ["コメダ", "komeda"]),
    "okagean": ("111-1", "コメダ", ["おかげ庵"]),
    "tullys": ("111-1", "タリーズコーヒージャパン", ["タリーズ", "tully"]),
    "renoir": ("111-1", "銀座ルノアール", ["ルノアール", "renoir"]),
    "miyama": ("111-1", "銀座ルノアール", ["ミヤマ", "miyama"]),
    "pronto": ("111-1", "プロントコーポレーション", ["プロント", "pronto"]),
    "dennys": ("110-2", "デニーズジャパン", ["デニーズ", "denny"]),
    "gusto": ("110-2", "すかいらーく", ["ガスト", "gusto"]),
    "steakgusto": ("106-1", "すかいらーく", ["ステーキガスト"]),
    "jonathan": ("110-2", "すかいらーく", ["ジョナサン", "jonathan"]),
    "bamiyan": ("105-1", "すかいらーく", ["バーミヤン", "bamiyan"]),
    "yumean": ("110-2", "すかいらーく", ["夢庵"]),
    "syabuyo": ("106-1", "すかいらーく", ["しゃぶ葉"]),
    "mmcoffee": ("111-1", "すかいらーく", ["むさしの森珈琲"]),
    "aiya": ("102-1", "すかいらーく", ["藍屋"]),
    "totoyamichi": ("102-1", "すかいらーく", ["魚屋路"]),
    "grazie": ("107-1", "すかいらーく", ["グラッチェガーデンズ"]),
    "shinpachi": ("110-2", "すかいらーく", ["しんぱち食堂"]),
    "ymshokudo": ("110-2", "すかいらーく", ["ゆめあん食堂"]),
    "tonkara": ("110-2", "すかいらーく", ["とんから亭"]),
    "hachiro": ("103-1", "すかいらーく", ["八郎そば"]),
    "chawan": ("110-2", "すかいらーく", ["chawan"]),
}


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "").strip()


def meters(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 6371000 * 2 * math.asin(math.sqrt(h))


SMALL = str.maketrans("ぁぃぅぇぉっゃゅょゎゕゖ", "あいうえおつやゆよわかけ")


def kfold(s):
    """比べるための形：小文字・ひらがなにし、濁点・記号・空白を外す"""
    s = nfkc(s).lower().replace("ヶ", "ケ")
    s = "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)
    s = "".join(c for c in unicodedata.normalize("NFD", s) if c not in "\u3099\u309a")
    s = unicodedata.normalize("NFC", s).translate(SMALL)
    return re.sub(r"[^0-9a-zぁ-ゖ一-鿿々〆]", "", s)


KEYS = sorted(((kfold(k), b) for b, v in BRANDS.items() for k in v[2]), key=lambda kv: -len(kv[0]))


def brand_of(name):
    """名前に入っている、いちばん長いブランドの手がかり → ブランドID"""
    n = kfold(name)
    for k, b in KEYS:
        if k and k in n:
            return b
    return None


def store_brand(r):
    ch, b = r["ch"], nfkc(r["b"])
    if ch in ("mcd", "mos", "freshness", "hoshino", "tullys", "pronto", "dennys"):
        return ch
    if ch == "doutor":
        if "スタンド" in b:
            return None  # 持ち帰りの小さな店（席がない）
        return "excelsior" if "エクセルシオール" in b else "doutor" if "ドトール" in b else brand_of(b)
    if ch == "komeda":
        return "okagean" if "おかげ庵" in b else "komeda"
    if ch == "renoir":
        return "miyama" if re.search(r"ミヤマ|Miyama", b) else "renoir"
    return brand_of(b) or brand_of(r["n"])


def branch(name, brand):
    """名前からブランドの手がかりと「店」を外した、支店の名前（比べるための形）"""
    n = kfold(re.sub(r"[（(][^）)]*[）)]", "", nfkc(name)))
    for k in sorted((kfold(k) for k in BRANDS[brand][2]), key=len, reverse=True):
        n = n.replace(k, "")
    n = re.sub(r"(こーひーしよつふ|かふえ|こーひー|ばーかー|珈琲店|珈琲|喫茶室|cafe|coffee)", "", n)
    return re.sub(r"店$", "", n)


def same_branch(a, b):
    """2 = 支店名が同じ、1 = 片方に支店名がない、0 = 支店名がちがう"""
    if not a or not b:
        return 1
    if a == b or (min(len(a), len(b)) >= 2 and (a in b or b in a)):
        return 2
    return 0


def main():
    S = json.load(open(SRC, encoding="utf-8"))
    made = S.get("made", "")
    stores = S["stores"]
    idx = json.load(open(os.path.join(MAP, "idx.json"), encoding="utf-8"))
    M = idx["meta"]
    towns = set(M.get("kana", {}).keys())
    old_ids = set()
    if os.path.exists(OUT):
        old_ids = {o["i"] for o in json.load(open(OUT, encoding="utf-8")).get("items", [])}
    exist = []
    for p in glob.glob(os.path.join(MAP, "d", "*.json")):
        for o in json.load(open(p, encoding="utf-8")).get("items", []):
            if o["i"] in old_ids or str(o["i"]).startswith("wf-") or not isinstance(o.get("y"), (int, float)):
                continue
            if int(str(o["c"])) >= 100:
                o["tg_n"] = {M["tags"][t] for t in o.get("tg", [])}
                o["br"] = brand_of(o["n"])
                exist.append(o)
    # 駅（国土数値情報の鉄道データ。地図の「最寄り駅」の名前の書き方にそろえる）
    net = json.load(open(os.path.join(MAP, "tr", "net.json"), encoding="utf-8"))
    oy, ox = net["o"]
    known = {re.sub("[ヶケが]", "ケ", t.split(":", 1)[1]): t.split(":", 1)[1] for t in M["tags"] if t.startswith("最寄り駅:")}
    stations = [(known.get(re.sub("[ヶケが]", "ケ", s[0]), s[0]), ((oy + s[1]) / 1e5, (ox + s[2]) / 1e5)) for s in net["S"]]

    stat = collections.Counter()
    for r in stores:
        r["bid"] = store_brand(r)
        if not r["bid"]:
            stat["ブランドがわからない"] += 1
    cand = [r for r in stores if r["bid"] and r.get("y") is not None]
    stat["位置が出せない"] = sum(1 for r in stores if r["bid"] and r.get("y") is None)

    # ---- 地図にある店と同じ店：同じブランドで、支店名が同じなら700mまで、支店名がない店は300mまで、ちがう支店名でも120mまで ----
    pairs = []
    for i, r in enumerate(cand):
        rb = branch(r["n"], r["bid"])
        for o in exist:
            if o["br"] != r["bid"]:
                continue
            d = meters((r["y"], r["x"]), (o["y"], o["x"]))
            s = same_branch(rb, branch(o["n"], r["bid"]))
            lim = {2: 700, 1: 300, 0: 120}[s]
            if d <= lim:
                pairs.append((-s, d, i, o["i"]))
    pairs.sort()
    hit, used = {}, set()
    for _, d, i, oid in pairs:
        if i in hit or oid in used:
            continue
        hit[i] = (oid, d)
        used.add(oid)
    by_id = {o["i"]: o for o in exist}

    tagon, items, tags = {}, [], []

    def ti(t):
        if t not in tags:
            tags.append(t)
        return tags.index(t)

    areas = []
    matched_log, new_log = [], []
    seen_new = set()
    for i, r in enumerate(cand):
        want = ([WIFI] if r["w"] else []) + ([POWER] if r["p"] else [])
        if i in hit:
            oid, d = hit[i]
            o = by_id[oid]
            add = [t for t in want if t not in o["tg_n"]]
            matched_log.append((r, o, d, add))
            stat["地図にある店"] += 1
            if add:
                tagon[oid] = add
                stat["タグを足す地図の店"] += 1
            continue
        if not want:
            stat["地図にない・Wi-Fiも電源もない店"] += 1
            continue
        if NOT_OPEN.search(r["n"] + " " + r["ad"]):
            stat["病院・大学などの中の店（足さない）"] += 1
            continue
        sub, op, _ = BRANDS[r["bid"]]
        cat = sub.split("-")[0]
        name = re.sub(r"^モスバーガー(?=\S)", "モスバーガー ", r["n"])
        name = re.sub(r"\s*[（(](東京都|埼玉県)[）)]$", "", name)
        ad = re.sub(r"^(東京都|埼玉県)", "", r["ad"])
        area = r["a"]
        if area not in areas:
            areas.append(area)
        town = ""
        if area == "板橋区":
            m = re.match(r"^板橋区(\D+?)(\d|[〇一二三四五六七八九十]+丁目|$)", ad)
            town = m.group(1) if m and m.group(1) in towns else "板橋区内"
        pos = (r["y"], r["x"])
        tg = ["施設の種類:" + M["subs"][sub]]
        ns = sorted((meters(pos, p), nm) for nm, p in stations)
        ns = [x for k, x in enumerate(ns) if x[1] not in {y[1] for y in ns[:k]}]
        if ns and ns[0][0] < 3000:
            tg.append("最寄り駅:" + ns[0][1])
            if len(ns) > 1 and ns[1][0] <= 800:
                tg.append("最寄り駅:" + ns[1][1])
            if ns[0][0] < 400:
                tg.append("条件:駅近")
        tg += ["条件:チェーン店", "運営会社:" + op] + want
        sid = re.sub(r"[^0-9A-Za-z]", "", r["id"])[:12]
        iid = "wf-%s-%s" % (r["ch"], sid)
        if iid in seen_new:
            continue
        seen_new.add(iid)
        lv = r.get("lv", 1)
        x = {"i": iid, "c": cat, "s": sub, "n": name, "t": town, "a": areas.index(area), "ad": ad, "y": r["y"], "x": r["x"],
             "f": 64 | {3: 0, 2: 1 | 128}.get(lv, 1), "tg": [ti(t) for t in tg], "gq": name + " " + ad, "u": r["u"], "ck": made, "of": 4, "pq": "gsi"}
        if ns and ns[0][0] < 3000:
            x["sd"] = [ns[0][1], int(round(ns[0][0]))]
        items.append(x)
        new_log.append((r, x))
        stat["足す店"] += 1
    items.sort(key=lambda o: (o["a"], int(o["c"]), o["t"], o["n"]))
    out = {"v": 1, "made": made, "areas": areas, "cats": {}, "subs": {}, "labels": [], "tags": tags, "src": [], "items": items,
           "tagon": dict(sorted(tagon.items()))}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))

    print("集めた店", len(stores), dict(stat))
    print("足す店（区・市ごと）", dict(collections.Counter(areas[o["a"]] for o in items)))
    print("足す店（ブランドごと）", dict(collections.Counter(r["bid"] for r, _ in new_log)))
    print("タグを足す地図の店", len(tagon), dict(collections.Counter(t for v in tagon.values() for t in v)))
    if REVIEW:
        print("\n## 地図にある店と同じとみた店")
        for r, o, d, add in sorted(matched_log, key=lambda z: z[2], reverse=True):
            print("  %-34s → %-34s %4dm %s" % (r["n"], o["n"], d, "＋" + "・".join(add) if add else ""))
        print("\n## 足す店")
        for r, x in new_log:
            print("  %s｜%s｜%s｜%s｜位置%s" % (x["n"], x["ad"], "・".join(t.split(":")[1] for t in (WIFI, POWER) if t in tags and tags.index(t) in x["tg"]),
                                          M["subs"][x["s"]], r.get("lv")))


if __name__ == "__main__":
    main()
