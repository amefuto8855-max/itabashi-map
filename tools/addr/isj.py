"""住所から、街区（番地）の代表点を出す（国土交通省「位置参照情報」街区レベル。元データは addr-src ブランチの addr.tsv.gz）

  A = isj.Addr("addr.tsv.gz")
  A.find("東京都板橋区赤塚5-34-27", "板橋区") → ((緯度, 経度), "b", 半径m) 。精度は b＝街区、c＝丁目、t＝町。わからなければ None
  A.near((緯度, 経度))                        → 一番近い街区 (区, 町, 丁目, 街区) と距離m
"""
import collections
import gzip
import math
import re
import unicodedata

KN = {"一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}
SAME = (("ヶ", "ケ"), ("ヵ", "ケ"), ("が", "ケ"), ("ガ", "ケ"), ("之", "ノ"), ("の", "ノ"), ("麴", "麹"), ("條", "条"), ("澤", "沢"), ("嶋", "島"),
        ("淵", "渕"), ("藪", "薮"), ("槇", "槙"))
HY = "-‐−–—ー－"


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "")


def meters(a, b):
    p1, p2 = math.radians(a[0]), math.radians(b[0])
    h = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(b[1] - a[1]) / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))


def kan(s):
    """「十二」「3」などを数にする"""
    if s.isdigit():
        return int(s)
    m = re.fullmatch(r"([二三四五六七八九])?十([一二三四五六七八九])?", s)
    if m:
        return KN.get(m.group(1), 1) * 10 + KN.get(m.group(2), 0)
    return KN.get(s)


def key(s):
    s = re.sub(r"\s+", "", nfkc(s))
    s = re.sub(r"^(大字|字)", "", s)
    for a, b in SAME:
        s = s.replace(a, b)
    return s


class Addr:
    def __init__(self, path):
        self.blk, self.cho, self.tw = {}, collections.defaultdict(list), collections.defaultdict(set)
        with gzip.open(path, "rt", encoding="utf-8") as f:
            for ln in f:
                w, t, b, y, x = ln.rstrip("\n").split("\t")
                m = re.fullmatch(r"(.+?)([一二三四五六七八九十]+)丁目", nfkc(t))
                tn, c = (key(m.group(1)), kan(m.group(2))) if m else (key(t), 0)
                p = (float(y), float(x))
                self.blk.setdefault((w, tn, c, nfkc(b)), p)
                self.cho[(w, tn, c)].append(p)
                self.tw[w].add(tn)
        self.cen = {k: (sum(p[0] for p in v) / len(v), sum(p[1] for p in v) / len(v)) for k, v in self.cho.items()}
        self.rad = {k: max(meters(self.cen[k], p) for p in v) for k, v in self.cho.items()}
        self.tw = {w: sorted(v, key=len, reverse=True) for w, v in self.tw.items()}
        self.grid = None

    def parse(self, ad, ward=""):
        """住所 → (区, 町, 丁目（ない町は 0、書かれていないときは None）, 街区（なければ None）)"""
        s = key(re.sub(r"^\s*(東京都|埼玉県)", "", nfkc(ad)))
        for w in self.tw:
            k = key(w)
            if s.startswith(k):
                ward, s = w, s[len(k):]
                break
        if ward not in self.tw:
            return None
        for t in self.tw[ward]:
            if not s.startswith(t):
                continue
            r = s[len(t):]
            m = re.match(r"^([一二三四五六七八九十]+|\d+)丁目", r)
            m2 = re.match(r"^(\d+)[" + HY + r"](\d+)", r)
            if m:
                c, r = kan(m.group(1)), r[m.end():]
            elif (ward, t, 0) in self.cho and not (m2 and (ward, t, int(m2.group(1)), m2.group(2)) in self.blk):
                c = 0
            else:
                m = re.match(r"^(\d+)(?=[" + HY + r"~〜番ノ、,・]|$)", r)
                if not m:
                    return ward, t, None, None
                c, r = int(m.group(1)), re.sub(r"^[" + HY + r"]", "", r[m.end():])
            m = re.match(r"^(\d+)", r)
            return ward, t, c, m.group(1) if m else None
        return None

    def find(self, ad, ward=""):
        q = self.parse(ad, ward)
        if not q:
            return None
        w, t, c, b = q
        if c is None:
            ks = [k for k in self.cen if k[0] == w and k[1] == t]
            if not ks:
                return None
            cen = (sum(self.cen[k][0] for k in ks) / len(ks), sum(self.cen[k][1] for k in ks) / len(ks))
            return cen, "t", max(meters(cen, self.cen[k]) + self.rad[k] for k in ks)
        if (w, t, c, b) in self.blk:
            return self.blk[(w, t, c, b)], "b", 60
        if (w, t, c) in self.cen:
            return self.cen[(w, t, c)], "c", self.rad[(w, t, c)]
        return None

    def near(self, p):
        if self.grid is None:
            self.grid = collections.defaultdict(list)
            for k, q in self.blk.items():
                self.grid[(int(q[0] / 0.0018), int(q[1] / 0.0022))].append((q, k))
        a, b = int(p[0] / 0.0018), int(p[1] / 0.0022)
        for r in (1, 3, 8):
            c = [(meters(p, q), k) for i in range(a - r, a + r + 1) for j in range(b - r, b + r + 1) for q, k in self.grid.get((i, j), [])]
            if c:
                d, k = min(c, key=lambda v: v[0])
                return k, d
        return None
