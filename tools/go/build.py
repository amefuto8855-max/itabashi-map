"""ファストトラベル（駅・町・丁目を選んで、すぐ移る）の一覧 go.json を作る

使い方: python tools/go/build.py <addr.tsv.gz> tools/go/yomi.tsv tr/net.json go.json

  addr.tsv.gz      … 街区の代表点（国土交通省「位置参照情報」街区レベル。addr-src ブランチ）
  yomi.tsv         … 町の名前の読みがな（区・町・読みがな。日本郵便「郵便番号データ」から。Python の posuto 2026.12.0 に入っているものを使った）
  tr/net.json      … 駅と路線（国土数値情報。tools/tr で作ったもの）
  同じフォルダの eki_yomi.txt と、toei.json … 駅の名前の読みがな（探すときだけに使う）

go.json の形（緯度・経度は 1e-5 度。もとは o）
  w … 区と市：[名前, [[町, 読みがな, 緯度, 経度, 広がり, [[丁目の番号, 緯度, 経度, 広がり], …]], …]]。町は読みがなの順。丁目がない町は最後の項がない
  s … 駅：[名前, 緯度, 経度, 読みがな（なければ空）]。板橋区の中と、区の境から800mまでの駅は、最後に 1 が付く（駅の一覧の初めに出す）
  l … 路線：[名前, 色, [駅の番号（並び順）]]。板橋区を通る路線が先、そのあとは板橋区に近い順
  広がり … 真ん中から、街区の9割が入る距離（10m 単位）
"""
import collections
import gzip
import json
import math
import os
import re
import sys
import unicodedata

O = (3500000, 13900000)
FIRST = ["板橋区", "練馬区", "北区", "豊島区", "和光市", "戸田市"]
WARDS = ["千代田区", "中央区", "港区", "新宿区", "文京区", "台東区", "墨田区", "江東区", "品川区", "目黒区", "大田区", "世田谷区", "渋谷区", "中野区", "杉並区", "荒川区", "足立区", "葛飾区", "江戸川区",
         "川口市", "蕨市", "朝霞市", "新座市"]
KN = {c: n for n, c in enumerate("一二三四五六七八九", 1)}
HOME = (35.7650, 139.6830)  # 板橋区の真ん中のあたり


def num(s):
    """漢数字 → 数（九十九まで）"""
    if "十" in s:
        a, b = s.split("十")
        return (KN[a] if a else 1) * 10 + (KN[b] if b else 0)
    return KN[s]


def meters(a, b):
    return math.hypot((a[0] - b[0]) * 110950, (a[1] - b[1]) * 90500)


def mid(pts):
    """街区の真ん中。はみ出した形の町でも町の中に来るように、平均にいちばん近い街区の点にする"""
    m = (sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts))
    c = min(pts, key=lambda p: meters(p, m))
    d = sorted(meters(p, c) for p in pts)
    return c, d[min(len(d) - 1, int(len(d) * 0.9))]


def e5(p):
    return [round(p[0] * 1e5) - O[0], round(p[1] * 1e5) - O[1]]


def key(s):
    s = unicodedata.normalize("NFKC", s)
    for a, b in (("ヶ", "ケ"), ("が", "ケ"), ("ガ", "ケ"), ("之", "ノ"), ("の", "ノ"), ("麴", "麹"), ("條", "条"), ("澤", "沢"), ("嶋", "島"), ("淵", "渕"), ("大字", ""), ("字", "")):
        s = s.replace(a, b)
    return s


def readings(path):
    o = {}
    for l in open(path, encoding="utf-8"):
        w, t, k = l.rstrip("\n").split("\t")
        o.setdefault((w, key(t)), k)
    return o


def towns(path, kana):
    D = collections.defaultdict(lambda: collections.defaultdict(lambda: collections.defaultdict(list)))
    for l in gzip.open(path, "rt", encoding="utf-8"):
        w, t, _, la, ln = l.rstrip("\n").split("\t")
        m = re.match(r"^(.*?)([一二三四五六七八九十]+)丁目$", t)
        D[w][m.group(1) if m else t][num(m.group(2)) if m else 0].append((float(la), float(ln)))
    out, miss = [], []
    for w in FIRST + WARDS:
        rows = []
        for t, ch in D[w].items():
            if t == "大字":
                continue
            c, r = mid([p for v in ch.values() for p in v])
            k = kana.get((w, key(t)), "")
            if not k:
                miss.append(w + t)
            row = [t, k] + e5(c) + [max(1, round(r / 10))]
            cs = [[n] + e5(mid(v)[0]) + [max(1, round(mid(v)[1] / 10))] for n, v in sorted(ch.items()) if n]
            if cs:
                row.append(cs)
            rows.append(row)
        rows.sort(key=lambda x: (x[1] or "ん" + x[0], x[0]))
        out.append([w, rows])
    return out, miss


def station_kana(names, town):
    """駅の読みがな：手で書いた表 → 都営交通の停留所 → 同じ名前の町"""
    here = os.path.dirname(os.path.abspath(__file__))
    hand = dict(l.split() for l in open(os.path.join(here, "eki_yomi.txt"), encoding="utf-8") if l.strip() and l[0] != "#")
    t = json.load(open(os.path.join(here, "../../toei.json"), encoding="utf-8"))
    toei = {n: re.sub("えき$", "", k) for n, k in zip(t["names"], t["kana"]) if k}
    by = {}
    for (w, n), k in town.items():
        by.setdefault(n, k)
    for n in hand:
        assert n in names, n
    return {n: hand.get(n) or toei.get(n) or by.get(key(n)) or "" for n in names}


def rail(path, home, town):
    """路線ごとに、駅を並び順にする。home＝板橋区の街区の点"""
    N = json.load(open(path, encoding="utf-8"))
    S = [[unicodedata.normalize("NFKC", n), a + N["o"][0] - O[0], b + N["o"][1] - O[1]] for n, a, b in N["S"]]  # 「笹塚」の塚が互換漢字、「･」が半角
    kana = station_kana({s[0] for s in S}, town)
    for s in S:
        s.append(kana[s[0]] if kana[s[0]] != s[0] else "")
        p = ((s[1] + O[0]) / 1e5, (s[2] + O[1]) / 1e5)
        if meters(p, HOME) < 9000 and min(meters(p, h) for h in home) < 800:
            s.append(1)
    by = collections.defaultdict(list)
    for i, p in enumerate(N["P"]):
        by[p[0]].append(i)
    near = collections.defaultdict(set)
    for a, b, _ in N["E"]:
        if N["P"][a][0] == N["P"][b][0]:
            near[a].add(b)
            near[b].add(a)
    L = []
    for li, ps in by.items():
        left, seq = set(ps), []
        while left:
            ends = [p for p in left if len(near[p] & set(ps)) <= 1] or list(left)
            p = min(ends, key=lambda q: (-N["P"][q][2], N["P"][q][3])) if not seq else min(ends, key=lambda q: q)
            stack = [p]
            while stack:  # 端から順にたどる。枝分かれは、そのあとに続ける
                q = stack.pop()
                if q not in left:
                    continue
                left.discard(q)
                seq.append(q)
                stack += sorted((x for x in near[q] if x in left), key=lambda x: -len(near[x]))
        st = []
        for q in seq:
            if N["P"][q][1] not in st:
                st.append(N["P"][q][1])
        pos = [((S[i][1] + O[0]) / 1e5, (S[i][2] + O[1]) / 1e5) for i in st]
        L.append([N["L"][li][0], N["L"][li][1], st, sum(1 for i in st if len(S[i]) > 4), min(meters(p, HOME) for p in pos)])
    L.sort(key=lambda x: (-x[3], x[4]))
    return S, L


if __name__ == "__main__":
    addr, ken, net, dst = sys.argv[1:5]
    kana = readings(ken)
    W, miss = towns(addr, kana)
    S, L = rail(net, [(float(l.split("\t")[3]), float(l.split("\t")[4])) for l in gzip.open(addr, "rt", encoding="utf-8") if l.startswith("板橋区\t")], kana)
    D = {"v": 1, "o": list(O), "w": W, "s": S, "l": [x[:3] for x in L]}
    s = json.dumps(D, ensure_ascii=False, separators=(",", ":"))
    open(dst, "w", encoding="utf-8").write(s)
    print("区と市", len(W), "町", sum(len(r) for _, r in W), "丁目", sum(len(t[5]) for _, r in W for t in r if len(t) > 5), "駅", len(S), "路線", len(L), "／", len(s.encode()) // 1024, "KB", len(gzip.compress(s.encode())) // 1024, "KB（圧縮）")
    print("読みがながない町", miss)
    print("板橋区とすぐ近くの駅：", " ／ ".join(x[0] + " " + "・".join(S[i][0] for i in x[2] if len(S[i]) > 4) for x in L if x[3]))
    print("読みがながない駅：", [s[0] for s in S if not s[3] and not re.fullmatch("[ぁ-んー]+", s[0])])
