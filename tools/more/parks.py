"""公衆トイレの一覧（東京都オープンデータカタログ）と、いたばしバリアフリーマップから、地図にまだない公園を書き出す

  python tools/more/parks.py <公衆トイレの一覧のフォルダ（toilet の元データ）> <バリアフリーマップ rows.json> <地図のフォルダ> <出力 parks.json>

build.py の前に動かす。位置とトイレの設備は、toilet.json（区の一覧から作ったもの）の値を使う。
"""
import collections
import csv
import glob
import io
import json
import math
import os
import re
import sys
import unicodedata

RAW, BFROWS, MAP, OUT = sys.argv[1:5]
DS = {"板橋区": "t131199d0000000005", "練馬区": "t131202d0000000132", "中央区": "t131024d0000000036", "新宿区": "t131041d0000000123", "墨田区": "t131075d0000000137",
      "杉並区": "t131156d0000000206", "荒川区": "t131181d0000000012", "葛飾区": "t131229d0000000009", "江戸川区": "t131237d0000000257", "千代田区": "t131016d0000000005", "豊島区": "t131164d0000000009"}
PK = re.compile(r"公園|遊園|緑地|広場|緑道|庭園|ひろば|の森|農園|プレーパーク|遊び場")


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "")


def nz(s):
    return re.sub(r"[\s・･\-‐－ー—'’`\"“”「」『』()（）\[\]【】,，.．。、&＆+＋!！?？/／~〜～*☆★♪:：]", "", nfkc(s).lower())


def dist(a, b, c, d):
    return math.hypot((a - c) * 110940, (b - d) * 111319.49 * math.cos(math.radians((a + c) / 2)))


def read_csv(f):
    b = open(f, "rb").read()
    for e in ("utf-8-sig", "cp932", "utf-16"):
        try:
            return list(csv.DictReader(io.StringIO(b.decode(e))))
        except (UnicodeError, csv.Error):
            pass
    return []


def base(n):
    """「〇〇公園内公衆便所（北側）」→「〇〇公園」"""
    n = re.sub(r"[（(].*?[）)]", "", nfkc(n))
    n = re.sub(r"(内)?(公衆)?(トイレ|便所).*$", "", n).strip()
    n = re.sub(r"(内|脇|際|前|裏)$", "", n) if PK.search(n[:-1]) else n
    return re.sub(r"^(.*?(?:公園|児童遊園地?|緑地公園|緑地|緑道|親水公園|広場|ひろば|庭園|の森))[\sA-Za-z0-9\-・]*(?:号|[北南東西中]側|[A-Z])?\d*$", r"\1", n).strip()


def main():
    grid, seen = collections.defaultdict(list), set()
    for f in sorted(glob.glob(os.path.join(MAP, "d", "*.json")) + [os.path.join(MAP, "kou.json")]):
        for o in json.load(open(f, encoding="utf-8"))["items"]:
            if o["i"] not in seen and not o["i"].startswith("mo-") and isinstance(o.get("y"), (int, float)):
                seen.add(o["i"])
                grid[(round(o["y"] * 200), round(o["x"] * 200))].append(o)

    def same(n, y, x, r=450):
        N, a, b = nz(n), round(y * 200), round(x * 200)
        for i in range(-2, 3):
            for j in range(-2, 3):
                for o in grid[(a + i, b + j)]:
                    Q = nz(o["n"])
                    if dist(y, x, o["y"], o["x"]) <= r and (N == Q or (len(N) > 2 and len(Q) > 2 and (N in Q or Q in N))):
                        return o
        return None

    T = json.load(open(os.path.join(MAP, "toilet.json"), encoding="utf-8"))
    at = collections.defaultdict(list)
    for p in T["p"]:
        for n in p[2].split("、"):
            at[(T["src"][p[5]][0], nz(n))].append(p)
    out, done = [], {}
    for w, ds in DS.items():
        for f in glob.glob(os.path.join(RAW, "tokyo", ds, "*.csv"))[:1]:
            for r in read_csv(f):
                n0 = (r.get("名称") or "").strip()
                n = base(n0)
                p = at.get((w, nz(n0)))
                if not n or not PK.search(n) or (w, nz(n)) in done:
                    continue
                if not p:
                    print("トイレの位置が見つかりません", w, n0)
                    continue
                y, x = p[0][0] / 1e5, p[0][1] / 1e5
                if same(n, y, x):
                    continue
                done[(w, nz(n))] = o = {"w": w, "n": n, "n0": n0, "ad": nfkc(r.get("所在地_連結表記")).replace("東京都", ""), "y": y, "x": x, "wc": p[0][3], "nt": r.get("備考") or ""}
                out.append(o)
    for r in json.load(open(BFROWS, encoding="utf-8"))["rows"]:
        if r["k"] != "公園" or "公衆トイレ" in r["n"]:
            continue
        n = base(r["n"])
        o = done.get(("板橋区", nz(n)))
        if o:
            o.update(y=round(r["lat"], 6), x=round(r["lng"], 6), bf=r["n"], ad=o["ad"] or r["ad"])
        elif not same(n, r["lat"], r["lng"]):
            done[("板橋区", nz(n))] = o = {"w": "板橋区", "n": n, "n0": r["n"], "ad": "板橋区" + nfkc(r["ad"]), "y": round(r["lat"], 6), "x": round(r["lng"], 6), "wc": 0, "bf": r["n"], "nt": ""}
            out.append(o)
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print("地図にない公園", len(out), dict(collections.Counter(o["w"] for o in out)))


if __name__ == "__main__":
    main()
