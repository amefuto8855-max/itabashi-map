#!/usr/bin/env python3
"""すべての電車・バスで経路を調べるための、つながりのデータ（tr/net.json）を作る。時刻表は使わない。

  python net.py <元データのフォルダ（fetch.py の出力）> <出力フォルダ（tr）>

元データ：国土数値情報（鉄道 N02・バス停留所 P11）（国土交通省）
  鉄道（JR以外）：路線の線をたどって、となり合う駅と駅のあいだの距離を出す
  鉄道（JR）：法律上の路線名と、ふだん乗る電車の名前が違うため、電車ごとの駅の並びをここに書いて使う
  バス：停留所ごとに書かれている系統の名前から、系統ごとに止まる停留所をまとめる（止まる順番は元データに無い）

net.json の中身（座標は 1e-5 度単位の整数で、o からの差）
  L  [名前, 色, 待ち時間（0.1分）, 種類, 方面の書き方]  種類 0鉄道 1地下鉄 2路面電車 3新交通・モノレール
  S  [駅の名前, y, x]                             乗り換えをまとめた駅
  P  [L の番号, S の番号, y, x]                    路線ごとの駅（乗り場）
  E  [P の番号, P の番号, 乗っている時間（0.1分）]  となり合う駅
  T  [P の番号, P の番号]                         乗ったまま直通する駅
  BO [バス会社の名前]
  B  [停留所の名前, y, x]
  R  [BO の番号, 系統の名前, [B の番号, ...]]
"""
import heapq
import json
import math
import os
import re
import sys
from collections import defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build as TB  # noqa: E402  路線の名前と色、範囲、座標の書き方を、地図の表示とそろえる

AREA, O, SRC = TB.AREA, TB.O, TB.SRC
WALK = 80.0                 # 歩く速さ（m/分）
JOIN_M = 450                # 同じ名前の駅を1つの駅として扱う距離（m）
BUS_JOIN_M = 100            # 同じ名前のバス停をまとめる距離（m）
JR_BEND = 1.12              # JRの駅と駅の直線距離から、線路の長さへの倍率

# JR の電車ごとの駅の並び（名前は国土数値情報の書き方）。速さは駅に止まる時間を含めた平均（km/時）、待ち時間は秒
JR_SVC = [
    ("JR山手線", "山手線", 33, 180, True,
     "東京 有楽町 新橋 浜松町 田町 高輪ゲートウェイ 品川 大崎 五反田 目黒 恵比寿 渋谷 原宿 代々木 新宿 新大久保 高田馬場 目白 池袋 "
     "大塚 巣鴨 駒込 田端 西日暮里 日暮里 鶯谷 上野 御徒町 秋葉原 神田"),
    ("JR京浜東北線", "京浜東北線", 36, 180, False,
     "さいたま新都心 与野 北浦和 浦和 南浦和 蕨 西川口 川口 赤羽 東十条 王子 上中里 田端 西日暮里 日暮里 鶯谷 上野 御徒町 秋葉原 "
     "神田 東京 有楽町 新橋 浜松町 田町 高輪ゲートウェイ 品川 大井町 大森 蒲田 川崎 鶴見"),
    ("JR埼京線", "埼京線", 42, 300, False,
     "北与野 与野本町 南与野 中浦和 武蔵浦和 北戸田 戸田 戸田公園 浮間舟渡 北赤羽 赤羽 十条 板橋 池袋 新宿 渋谷 恵比寿 大崎"),
    ("JR湘南新宿ライン", "湘南新宿ライン", 55, 600, False,
     "さいたま新都心 浦和 赤羽 池袋 新宿 渋谷 恵比寿 大崎 西大井 武蔵小杉 新川崎"),
    ("JR宇都宮線・高崎線（上野東京ライン）", "宇都宮線・高崎線", 50, 420, False,
     "さいたま新都心 浦和 赤羽 尾久 上野 東京 新橋 品川 川崎"),
    ("JR横須賀線・総武線快速", "総武線快速", 50, 420, False,
     "市川 新小岩 錦糸町 馬喰町 新日本橋 東京 新橋 品川 西大井 武蔵小杉 新川崎"),
    ("JR中央線快速", "中央線", 45, 240, False,
     "東京 神田 御茶ノ水 四ツ谷 新宿 中野 高円寺 阿佐ヶ谷 荻窪 西荻窪 吉祥寺 三鷹 武蔵境 東小金井 武蔵小金井 国分寺"),
    ("JR中央・総武線各駅停車", "総武線", 33, 240, False,
     "三鷹 吉祥寺 西荻窪 荻窪 阿佐ヶ谷 高円寺 中野 東中野 大久保 新宿 代々木 千駄ヶ谷 信濃町 四ツ谷 市ヶ谷 飯田橋 水道橋 御茶ノ水 "
     "秋葉原 浅草橋 両国 錦糸町 亀戸 平井 新小岩 小岩 市川 本八幡 下総中山 西船橋"),
    ("JR京葉線", "京葉線", 45, 360, False,
     "東京 八丁堀 越中島 潮見 新木場 葛西臨海公園 舞浜 新浦安 市川塩浜 二俣新町"),
    ("JR武蔵野線", "武蔵野線", 45, 480, False,
     "新秋津 東所沢 新座 北朝霞 西浦和 武蔵浦和 南浦和 東浦和 東川口 南越谷 越谷レイクタウン 吉川 吉川美南 新三郷 三郷 南流山 新松戸 "
     "新八柱 東松戸 市川大野 西船橋 市川塩浜 新浦安 舞浜 葛西臨海公園 新木場 潮見 越中島 八丁堀 東京"),
    ("JR常磐線快速", "常磐線", 50, 360, False, "品川 新橋 東京 上野 日暮里 三河島 南千住 北千住 松戸"),
    ("JR常磐線各駅停車", "常磐線", 35, 300, False, "綾瀬 亀有 金町 松戸 北松戸 馬橋 新松戸 北小金 南柏"),
    ("JR南武線", "南武線", 30, 300, False,
     "川崎 尻手 矢向 鹿島田 平間 向河原 武蔵小杉 武蔵中原 武蔵新城 武蔵溝ノ口 津田山 久地 宿河原 登戸 中野島 稲田堤 矢野口 稲城長沼 南多摩"),
    ("JR南武線（浜川崎支線）", "南武線", 25, 1200, False, "尻手 八丁畷 川崎新町 小田栄 浜川崎"),
    ("JR鶴見線", "鶴見線", 25, 1200, False, "鶴見 国道 武蔵白石 浜川崎 昭和 扇町"),
]

# 方面の書き方：路線の端の駅（元データの範囲の端を含む）→ 案内に書く方面
DIRMAP = {
    "京成成田空港線": {"東松戸": "成田空港方面", "京成高砂": "京成高砂・押上方面"},
    "京成本線": {"京成西船": "成田方面"}, "京成松戸線": {"常盤平": "京成津田沼方面"},
    "京急本線": {"花月総持寺": "横浜方面"}, "京王線": {"府中": "府中・八王子方面"}, "京王相模原線": {"稲城": "橋本方面"},
    "北総線": {"松飛台": "印旛日本医大方面"}, "小田急線": {"鶴川": "町田・小田原方面"}, "小田急多摩線": {"栗平": "唐木田方面"},
    "東急東横線": {"菊名": "横浜方面"}, "東急田園都市線": {"すずかけ台": "中央林間方面"}, "東急目黒線": {"田園調布": "日吉方面"},
    "東急大井町線": {"二子玉川": "溝の口方面"}, "東武スカイツリーライン": {"越谷": "越谷・東武動物公園方面"},
    "東武東上線": {"新河岸": "川越方面"}, "西武新宿線": {"小平": "所沢・本川越方面"}, "西武池袋線": {"秋津": "所沢・飯能方面"},
    "つくばエクスプレス": {"柏の葉キャンパス": "つくば方面"}, "東京メトロ副都心線": {"小竹向原": "小竹向原・和光市方面"},
    "JR京浜東北線": {"さいたま新都心": "大宮方面", "鶴見": "横浜・大船方面"},
    "JR埼京線": {"北与野": "大宮・川越方面", "大崎": "新宿・大崎方面"},
    "JR湘南新宿ライン": {"さいたま新都心": "大宮方面", "新川崎": "横浜方面"},
    "JR宇都宮線・高崎線（上野東京ライン）": {"さいたま新都心": "大宮方面", "川崎": "横浜・小田原方面"},
    "JR横須賀線・総武線快速": {"市川": "千葉方面", "新川崎": "横浜方面"},
    "JR中央線快速": {"東京": "東京方面", "国分寺": "立川・高尾方面"},
    "JR中央・総武線各駅停車": {"三鷹": "三鷹方面", "西船橋": "千葉方面"},
    "JR京葉線": {"東京": "東京方面", "二俣新町": "蘇我方面"},
    "JR武蔵野線": {"新秋津": "府中本町方面", "東京": "西船橋・東京方面"},
    "JR常磐線快速": {"品川": "上野・品川方面", "松戸": "取手方面"},
    "JR常磐線各駅停車": {"綾瀬": "綾瀬・千代田線方面", "南柏": "取手方面"},
    "JR南武線": {"川崎": "川崎方面", "南多摩": "立川方面"},
}

# 乗ったまま直通する駅（表示名, 表示名, 駅名）。ここに無い組は、乗り換えとして扱う
THROUGH = [
    ("東京メトロ有楽町線", "東京メトロ副都心線", "小竹向原"),
    ("東京メトロ有楽町線", "東武東上線", "和光市"),
    ("東京メトロ副都心線", "東急東横線", "渋谷"),
    ("西武有楽町線", "東京メトロ有楽町線", "小竹向原"),
    ("西武有楽町線", "東京メトロ副都心線", "小竹向原"),
    ("西武有楽町線", "西武池袋線", "練馬"),
    ("東京メトロ半蔵門線", "東急田園都市線", "渋谷"),
    ("東京メトロ半蔵門線", "東武スカイツリーライン", "押上"),
    ("東京メトロ日比谷線", "東武スカイツリーライン", "北千住"),
    ("東京メトロ千代田線", "JR常磐線各駅停車", "綾瀬"),
    ("東京メトロ東西線", "JR中央・総武線各駅停車", "中野"),
    ("東京メトロ東西線", "東葉高速線", "西船橋"),
    ("東京メトロ南北線", "埼玉高速鉄道線", "赤羽岩淵"),
    ("東京メトロ南北線", "東急目黒線", "目黒"),
    ("都営三田線", "東急目黒線", "目黒"),
    ("都営浅草線", "京成押上線", "押上"),
    ("都営浅草線", "京急本線", "泉岳寺"),
    ("都営新宿線", "京王線", "新宿"),
    ("りんかい線", "JR埼京線", "大崎"),
    ("京成押上線", "京成本線", "青砥"),
    ("北総線", "京成本線", "京成高砂"),
    ("京成成田空港線", "京成本線", "京成高砂"),
    ("京急本線", "京急空港線", "京急蒲田"),
    ("京王線", "京王相模原線", "調布"),
    ("小田急線", "小田急多摩線", "新百合ヶ丘"),
    ("東京メトロ丸ノ内線", "東京メトロ丸ノ内線（方南町支線）", "中野坂上"),
]

# JR 以外の速さ（km/時）と待ち時間（秒）
SPEED_DEFAULT, WAIT_DEFAULT = 37, 240
SPEED = {"東京地下鉄": 32, "東京都": 32}
SPEED_LINE = {
    ("東京都", "荒川線"): (14, 300), ("東急電鉄", "世田谷線"): (14, 300),
    ("東京都", "日暮里・舎人ライナー"): (28, 240), ("ゆりかもめ", "東京臨海新交通臨海線"): (28, 300),
    ("舞浜リゾートライン", "ディズニーリゾートライン"): (25, 300), ("東京モノレール", "東京モノレール羽田空港線"): (42, 240),
    ("首都圏新都市鉄道", "常磐新線"): (55, 300), ("京成電鉄", "成田空港線"): (60, 1200), ("北総鉄道", "北総線"): (50, 600),
    ("京成電鉄", "金町線"): (30, 600), ("京王電鉄", "競馬場線"): (30, 900), ("東急電鉄", "こどもの国線"): (30, 900),
    ("西武鉄道", "多摩川線"): (35, 600), ("西武鉄道", "豊島線"): (30, 900), ("東武鉄道", "大師線"): (25, 600),
    ("東武鉄道", "亀戸線"): (28, 480), ("京浜急行電鉄", "大師線"): (28, 480), ("流鉄", "流山線"): (30, 900),
    ("東京地下鉄", "4号線丸ノ内線分岐線"): (30, 360),
}
KIND = {("東京都", "荒川線"): 2, ("東急電鉄", "世田谷線"): 2, ("東京都", "日暮里・舎人ライナー"): 3,
        ("ゆりかもめ", "東京臨海新交通臨海線"): 3, ("舞浜リゾートライン", "ディズニーリゾートライン"): 3,
        ("東京モノレール", "東京モノレール羽田空港線"): 3}
NAME_FIX = {("東京地下鉄", "4号線丸ノ内線分岐線"): "東京メトロ丸ノ内線（方南町支線）"}
BUS_SKIP_OPS = {"東京空港交通（リムジンバス）"}


def dist(a, b):
    """（経度, 緯度）2点の距離（m）"""
    return TB.m_dist(a, b)


def centroid(pts):
    return (sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts))


def cluster(points, join_m):
    """点の並びを、join_m 以内でつながるものどうしにまとめる。添字の組を返す"""
    n = len(points)
    parent = list(range(n))

    def find(a):
        while parent[a] != a:
            parent[a] = parent[parent[a]]
            a = parent[a]
        return a
    for i in range(n):
        for j in range(i + 1, n):
            if dist(points[i], points[j]) <= join_m:
                parent[find(i)] = find(j)
    groups = defaultdict(list)
    for i in range(n):
        groups[find(i)].append(i)
    return list(groups.values())


def main(raw, out):
    rail = json.load(open(os.path.join(raw, "rail.json"), encoding="utf-8"))
    stat = json.load(open(os.path.join(raw, "station.json"), encoding="utf-8"))
    bus = json.load(open(os.path.join(raw, "bus.json"), encoding="utf-8"))

    Ltab, Ptab, Etab, Ttab = [], [], [], []
    plat = {}                       # (L の番号, 駅名) → P の番号
    pl_pt = []                      # P の座標（経度, 緯度）
    pl_name = []                    # P の駅名
    lname_idx = {}                  # 表示名 → [L の番号]

    def add_line(name, color, wait_s, kind):
        Ltab.append([name, color, round(wait_s / 6), kind, DIRMAP.get(name, 0)])
        li = len(Ltab) - 1
        lname_idx.setdefault(name, []).append(li)
        return li

    def add_plat(li, name, pt):
        k = (li, name)
        if k not in plat:
            plat[k] = len(pl_pt)
            pl_pt.append(pt)
            pl_name.append(name)
        return plat[k]

    def add_edge(a, b, meters, kmh):
        t = max(1.5, meters / (kmh * 1000 / 60))
        Etab.append([a, b, round(t * 10)])

    # ---- JR 以外：路線の線をたどる ----
    secs = defaultdict(list)
    for t01, t02, line, op, coords in rail["f"]:
        if t02 == "1" or op in ("東日本旅客鉄道", "東海旅客鉄道"):
            continue
        secs[(op, line)].append(coords)
    stl = defaultdict(list)
    for t01, t02, line, op, name, code, grp, coords in stat["f"]:
        if t02 == "1" or op in ("東日本旅客鉄道", "東海旅客鉄道"):
            continue
        stl[(op, line, name)].append(coords)
    nl = 0
    for (op, line), cl in sorted(secs.items()):
        disp, color, _under = TB.LINES.get((op, line), (op + " " + line, TB.OTHER_COLOR, 0))
        disp = NAME_FIX.get((op, line), disp)
        kmh, wait_s = SPEED_LINE.get((op, line), (SPEED.get(op, SPEED_DEFAULT), WAIT_DEFAULT))
        kind = KIND.get((op, line), 1 if op in ("東京地下鉄", "横浜市") or (op == "東京都" and "号線" in line) else 0)
        # 線のつながり
        adj = defaultdict(dict)
        for c in cl:
            for a, b in zip(c, c[1:]):
                ka, kb = TB.key(a), TB.key(b)
                if ka == kb:
                    continue
                d = dist(a, b)
                if d < adj[ka].get(kb, 1e18):
                    adj[ka][kb] = d
                    adj[kb][ka] = d
        if not adj:
            continue
        nodes = list(adj)
        # 駅を線の点に重ねる
        names = [k[2] for k in stl if k[0] == op and k[1] == line]
        st_nodes, st_pt = {}, {}
        for nm in names:
            pts = [p for c in stl[(op, line, nm)] for p in c]
            ns = {TB.key(p) for p in pts if TB.key(p) in adj}
            if not ns:
                cpt = centroid(pts)
                best = min(nodes, key=lambda n_: dist(n_, cpt))
                if dist(best, cpt) <= 150:
                    ns = {best}
            if ns:
                st_nodes[nm] = ns
                st_pt[nm] = centroid(pts)
        node_st = {}
        for nm, ns in st_nodes.items():
            for n_ in ns:
                node_st[n_] = nm
        li = add_line(disp, color, wait_s, kind)
        nl += 1
        for nm in st_nodes:
            add_plat(li, nm, st_pt[nm])
        seen = set()
        for nm, ns in st_nodes.items():
            # 隣の駅まで、線をたどる（ほかの駅に着いたら、その先へは進まない）
            best = {n_: 0.0 for n_ in ns}
            pq = [(0.0, n_) for n_ in ns]
            found = {}
            while pq:
                d, n_ = heapq.heappop(pq)
                if d > best.get(n_, 1e18):
                    continue
                s2 = node_st.get(n_)
                if s2 is not None and s2 != nm:
                    if d < found.get(s2, 1e18):
                        found[s2] = d
                    continue
                for m_, w in adj[n_].items():
                    nd = d + w
                    if nd < best.get(m_, 1e18):
                        best[m_] = nd
                        heapq.heappush(pq, (nd, m_))
            for s2, d in found.items():
                k = tuple(sorted((nm, s2)))
                if k in seen:
                    continue
                seen.add(k)
                add_edge(plat[(li, nm)], plat[(li, s2)], d, kmh)

    # ---- JR：電車ごとの駅の並び ----
    jr = defaultdict(list)
    for t01, t02, line, op, name, code, grp, coords in stat["f"]:
        if op == "東日本旅客鉄道" and t02 != "1":
            jr[name].append(centroid(coords))
    jr_cl = {}
    for nm, pts in jr.items():
        jr_cl[nm] = [centroid([pts[i] for i in g]) for g in cluster(pts, 400)]
    missing = []
    for disp, ckey, kmh, wait_s, loop, seq in JR_SVC:
        names = seq.split()
        li = add_line(disp, TB.JR_COLOR.get(ckey, TB.OTHER_COLOR), wait_s, 0)
        chosen = []
        for i, nm in enumerate(names):
            cands = jr_cl.get(nm)
            if not cands:
                missing.append((disp, nm))
                continue
            if chosen:
                ref = chosen[-1][1]
            else:
                nxt = next((jr_cl[n2] for n2 in names[i + 1:] if n2 in jr_cl), None)
                ref = nxt[0] if nxt else cands[0]
            pt = min(cands, key=lambda c: dist(c, ref))
            chosen.append((nm, pt))
        ps = [add_plat(li, nm, pt) for nm, pt in chosen]
        pairs = list(zip(ps, ps[1:])) + ([(ps[-1], ps[0])] if loop and len(ps) > 2 else [])
        for a, b in pairs:
            add_edge(a, b, dist(pl_pt[a], pl_pt[b]) * JR_BEND, kmh)
    if missing:
        print("JRの駅の並びで、元データに無い駅:", missing)

    # ---- 乗り換えをまとめた駅（同じ名前で JOIN_M 以内） ----
    byname = defaultdict(list)
    for i, nm in enumerate(pl_name):
        byname[nm].append(i)
    Stab, pl_s = [], [0] * len(pl_pt)
    for nm, idxs in sorted(byname.items()):
        for g in cluster([pl_pt[i] for i in idxs], JOIN_M):
            members = [idxs[k] for k in g]
            c = centroid([pl_pt[i] for i in members])
            y, x = TB.enc(c[0], c[1])
            Stab.append([nm, y, x])
            for i in members:
                pl_s[i] = len(Stab) - 1
    for i, pt in enumerate(pl_pt):
        li = next(l_ for (l_, nm), p in plat.items() if p == i)
        y, x = TB.enc(pt[0], pt[1])
        Ptab.append([li, pl_s[i], y, x])

    # ---- 直通 ----
    for a, b, st in THROUGH:
        pa = [plat[(l_, st)] for l_ in lname_idx.get(a, []) if (l_, st) in plat]
        pb = [plat[(l_, st)] for l_ in lname_idx.get(b, []) if (l_, st) in plat]
        if not pa or not pb:
            print("直通の組が見つかりません:", a, b, st)
            continue
        for x_ in pa:
            for y_ in pb:
                Ttab.append([x_, y_])

    # ---- バス ----
    def opname(raw_op, codes):
        out_ = []
        for part in str(raw_op or "").split("・"):
            p = part.replace("（株）", "").replace("(株)", "").replace("株式会社", "").replace("（有）", "").strip()
            if not p:
                continue
            if p in TB.BUS_NAME:
                p = TB.BUS_NAME[p]
            elif p.endswith(("区", "市", "町", "村")) and "3" in codes:
                p = p + "のコミュニティバス"
            out_.append(p)
        return out_

    recs = defaultdict(list)
    for name, op, routes, codes, note, lng, lat, pref in bus["f"]:
        if not name or not TB.in_area(lng, lat):
            continue
        rs, cs = [], []
        for r in routes:
            rs += [t.strip() for t in re.split(r"[,、]", str(r or "")) if t.strip()]
        for c in codes:
            cs += [t.strip() for t in re.split(r"[,、]", str(c or "")) if t.strip()]
        keep = [r for i, r in enumerate(rs) if not (i < len(cs) and cs[i] in ("4", "5"))]
        ops = [o for o in opname(op, cs) if o not in BUS_SKIP_OPS]
        if not ops or not keep:
            continue
        recs[name].append({"p": (lng, lat), "ops": ops, "rts": keep})
    Btab, BOtab, boi = [], [], {}
    routes = defaultdict(list)
    for name, rr in sorted(recs.items()):
        for g in cluster([r["p"] for r in rr], BUS_JOIN_M):
            c = centroid(list({rr[k]["p"] for k in g}))
            y, x = TB.enc(c[0], c[1])
            Btab.append([name, y, x])
            bi = len(Btab) - 1
            for k in g:
                for o in rr[k]["ops"]:
                    if o not in boi:
                        boi[o] = len(BOtab)
                        BOtab.append(o)
                    for rt in rr[k]["rts"]:
                        lst = routes[(boi[o], rt)]
                        if not lst or lst[-1] != bi:
                            if bi not in lst:
                                lst.append(bi)
    Rtab = [[o, rt, lst] for (o, rt), lst in sorted(routes.items()) if len(lst) >= 2]

    res = {"v": 1, "ver": rail.get("ver", "") + "・" + bus.get("ver", ""), "src": SRC, "o": list(O),
           "L": Ltab, "S": Stab, "P": Ptab, "E": Etab, "T": Ttab, "BO": BOtab, "B": Btab, "R": Rtab}
    os.makedirs(out, exist_ok=True)
    path = os.path.join(out, "net.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(res, f, ensure_ascii=False, separators=(",", ":"))
    print("路線", len(Ltab), "（JR以外", nl, "）・駅", len(Stab), "・乗り場", len(Ptab), "・区間", len(Etab), "・直通", len(Ttab),
          "・バス停", len(Btab), "・系統", len(Rtab), "・", os.path.getsize(path) // 1024, "KB")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
