"""最寄り駅（国土数値情報の鉄道データ tr/net.json の駅）を、場所から直線距離で出す。場所のある区（area.json の形）も調べる

  S = near.Stations("tr/net.json", "area.json", 地図で使っている駅名の一覧)
  S.near((緯度, 経度), 2) → [(距離m, 駅名), …] 近い順
  W = near.Wards("area.json")
  W.of((緯度, 経度)) → "板橋区"（どこにも入らないときは空の文字列）

- 直線距離は川を渡れないので、多摩川・江戸川の向こう（神奈川県・千葉県）の駅は使わない。荒川の向こうの駅も使わない（下の ARAKAWA を横切るもの）
"""
import json
import math
import re

# 荒川の流れ（橋の位置をつないだ、おおよその線。緯度・経度）
ARAKAWA = [(35.8300, 139.6050), (35.8060, 139.6230), (35.8010, 139.6483), (35.7992, 139.6845), (35.7933, 139.7262), (35.7756, 139.7423), (35.7653, 139.7600),
           (35.7597, 139.7702), (35.7607, 139.7895), (35.7613, 139.8041), (35.7448, 139.8176), (35.7306, 139.8264), (35.7267, 139.8315), (35.7125, 139.8473),
           (35.7011, 139.8545), (35.6897, 139.8530), (35.6710, 139.8445), (35.6652, 139.8434), (35.6464, 139.8420), (35.6200, 139.8420)]
RESORT = re.compile(r"[･・]ステーション$")  # 東京ディズニーリゾートの中のモノレールの駅
# 鉄道会社の書き方（国土数値情報は、どれも小さい「ヶ」で書いてある）
OFFICIAL = ["市ケ谷", "千駄ケ谷", "阿佐ケ谷", "南阿佐ケ谷", "霞ケ関", "西ケ原", "雑司が谷"]


def key(s):
    return re.sub(r"[ヶケがヵ]", "ケ", re.sub(r"〈.*?〉|（.*?）|\(.*?\)|(?<=.)駅$", "", s))


def meters(a, b):
    p1, p2 = math.radians(a[0]), math.radians(b[0])
    h = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(b[1] - a[1]) / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))


def _cross(a, b, c, d):
    def s(p, q, r):
        return (q[1] - p[1]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[1] - p[1])
    return s(a, b, c) * s(a, b, d) < 0 and s(c, d, a) * s(c, d, b) < 0


def over_arakawa(a, b):
    return any(_cross(a, b, ARAKAWA[i], ARAKAWA[i + 1]) for i in range(len(ARAKAWA) - 1))


class Wards:
    """区・市の形（area.json）"""

    def __init__(self, area):
        with open(area, encoding="utf-8") as f:
            ar = json.load(f)["a"]
        self.poly = []
        for name, v in ar.items():
            for r in v["r"]:
                y, x = r[0], r[1]
                pts = [(y / 1e4, x / 1e4)]
                for i in range(2, len(r) - 1, 2):
                    y, x = y + r[i], x + r[i + 1]
                    pts.append((y / 1e4, x / 1e4))
                self.poly.append((min(p[0] for p in pts), max(p[0] for p in pts), min(p[1] for p in pts), max(p[1] for p in pts), pts, name))

    def of(self, p):
        for a, b, c, d, pts, name in self.poly:
            if not (a <= p[0] <= b and c <= p[1] <= d):
                continue
            hit, j = False, len(pts) - 1
            for i in range(len(pts)):
                if (pts[i][1] > p[1]) != (pts[j][1] > p[1]) and p[0] < (pts[j][0] - pts[i][0]) * (p[1] - pts[i][1]) / (pts[j][1] - pts[i][1]) + pts[i][0]:
                    hit = not hit
                j = i
            if hit:
                return name
        return ""

    def around(self, p, m=40):
        """その点と、まわり m メートルの点が入っている区"""
        dy, dx = m / 111000.0, m / 90300.0
        return {w for w in (self.of((p[0] + a * dy, p[1] + b * dx)) for a, b in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1), (0.7, 0.7), (0.7, -0.7), (-0.7, 0.7), (-0.7, -0.7))) if w}


class Stations:
    def __init__(self, net, area, names=()):
        with open(net, encoding="utf-8") as f:
            n = json.load(f)
        wards = Wards(area)
        known = {}
        for t in OFFICIAL + list(names):
            known.setdefault(key(t), t)
        oy, ox = n["o"]
        ys, xs = [(oy + s[1]) / 1e5 for s in n["S"]], [(ox + s[2]) / 1e5 for s in n["S"]]
        self.box = (min(ys), max(ys), min(xs), max(xs))
        self.st, self.by = [], {}
        for s in n["S"]:
            p = ((oy + s[1]) / 1e5, (ox + s[2]) / 1e5)
            # 東京都と埼玉県の区・市の中の駅だけ（川のそばの駅は、少しずらしても中に入ればよい）
            if RESORT.search(s[0]) or not any(wards.of((p[0] + dy, p[1] + dx)) for dy, dx in ((0, 0), (0.0006, 0), (-0.0006, 0), (0, 0.0007), (0, -0.0007))):
                continue
            nm = known.get(key(s[0]), s[0])
            self.st.append((nm, p))
            self.by.setdefault(key(s[0]), []).append(p)

    def near(self, pos, n=1, lim=3000):
        best = {}
        for nm, p in self.st:
            if abs(p[0] - pos[0]) > 0.028 or abs(p[1] - pos[1]) > 0.034:
                continue
            d = meters(pos, p)
            if d < lim and (nm not in best or d < best[nm]) and not (d > 250 and over_arakawa(pos, p)):
                best[nm] = d
        return sorted((d, nm) for nm, d in best.items())[:n]

    def sure(self, pos, d):
        """駅のデータ（23区とそのまわりの四角い範囲）の端より近い駅か。端の外にもっと近い駅があるかもしれない場所（多摩など）は False"""
        a, b, c, e = self.box
        return d <= min((pos[0] - a) * 111000, (b - pos[0]) * 111000, (pos[1] - c) * 90400, (e - pos[1]) * 90400)

    def dist(self, pos, name):
        """駅の名前までの距離（データにない名前は None）"""
        v = self.by.get(key(name))
        return min(meters(pos, p) for p in v) if v else None
