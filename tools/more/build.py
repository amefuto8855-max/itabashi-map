"""地図の場所をまとめて増やす（more.json）。2027年1月2日

  python tools/more/build.py <元データのフォルダ> <地図のフォルダ> <街区の位置 addr.tsv.gz> <出力 more.json> [いたばしPayの加盟店 rows.json]

入れるもの
  板橋区    公園・児童遊園、赤ちゃんの駅、スーパー、薬局（チェーン店など）、クリーニング店、コインランドリー、郵便局、救急の病院、新しい飲食店、カラオケ
  ほかの区  公園・児童遊園（公衆トイレの一覧にある公園）、お出かけ先（ウィキデータ。wd.json）
  和光市    公園（公衆トイレ一覧）

元データのフォルダ（公開しない。項目をしぼった写し）
  parks.json     公衆トイレの一覧と、いたばしバリアフリーマップにあって、地図にまだない公園（parks.py が作る）
  bf.json        いたばしバリアフリーマップ（tools/bf/fetch.py の rows.json）
  kankyo.json    板橋区「環境衛生営業施設一覧」
  yakkyoku.json  厚生労働省「医療情報ネットのオープンデータ（薬局）」の板橋区の分
  kyoka.json     板橋区「食品営業許可施設一覧」
  geocode.json   住所 → 国土地理院の住所検索の位置
入れない場所・名前の直しは table.py に書く。電話番号・営業者の名前は、どのデータからも使わない。
"""
import ast
import collections
import hashlib
import json
import math
import os
import re
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ARG = [a for a in sys.argv[1:] if not a.startswith("--")]
SRC, MAP, BLK, OUT = ARG[:4]
PAYF = ARG[4] if len(ARG) > 4 else ""
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "addr"))
import isj  # noqa: E402
import table as T  # noqa: E402

CC, PDL = "CC BY 4.0", "公共データ利用規約 PDL1.0"
PAY, CHAIN = "支払い:いたばしPay", "条件:チェーン店"
CAT = "https://catalog.data.metro.tokyo.lg.jp/dataset/"


def load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def nfkc(s):
    return re.sub(r"\s+", " ", unicodedata.normalize("NFKC", s or "").replace("\u3000", " ")).strip()


def nz(s):
    s = re.sub(r"株式会社|有限会社|合同会社|\(株\)|\(有\)", "", nfkc(s).lower())
    s = re.sub(r"(?<=[一-龥々])[ヶケヵカがガ](?=[一-龥々])", "ヶ", s)  # 葛ヶ谷・葛ケ谷・葛が谷を、同じ名前として見る
    return re.sub(r"[\s・･\-‐－ー—'’`\"“”「」『』()（）\[\]【】,，.．。、&＆+＋!！?？/／~〜～*☆★♪:：]", "", s)


def dist(a, b, c, d):
    return math.hypot((a - c) * 110940, (b - d) * 111319.49 * math.cos(math.radians((a + c) / 2)))


def addr(a, ward="板橋区"):
    """「板橋区赤塚六丁目30-7」「板橋区坂下2丁目18番1号」→「板橋区赤塚6-30-7」。うしろの建物名は、1文字あけて残す"""
    a = re.sub(r"[‐−–—ー－](?=\s*\d)", "-", nfkc(a).replace("東京都", "").strip())
    a = re.sub(r"^" + ward + r"\s*", "", a)
    a = re.sub(r"([一二三四五六七八九十]+)丁目", lambda m: "%d-" % (isj.kan(m.group(1)) or 0), a)
    a = re.sub(r"(\d+)丁目", r"\1-", a)
    a = re.sub(r"(\d+)番地?(?:の)?", r"\1-", a)
    a = re.sub(r"(\d+)号(?!室)", r"\1 ", a)
    a = re.sub(r"\s*-\s*(?=\d)", "-", a)
    a = re.sub(r"(?<=\d)-\s*(?=[^\d\s])", " ", a)
    a = re.sub(r"(?<=\d)[(（]([^()（）]+)[)）]$", r" \1", a).replace("センタ-", "センター").replace("アイタワ-", "アイタワー")
    a = re.sub(r"^(\D+?)\s+(?=\d)", r"\1", a)
    a = re.sub(r"(-\d+)(?=[A-Za-zァ-ヶ][A-Za-zァ-ヶー]{2,})", r"\1 ", a)
    return ward + re.sub(r"\s+", " ", re.sub(r"-+(?=\s|$)", "", a)).strip()


def akey(a, ward="板橋区"):
    """番地までの住所（建物名・部屋番号を除く）"""
    a = addr(a, ward)[len(ward):]
    m = re.match(r"^(\D+?)(\d+(?:-\d+){0,2})", a)
    return m.group(1).strip() + m.group(2) if m else re.sub(r"\s", "", a)


def hid(*k):
    return "mo-" + hashlib.sha1("|".join(k).encode("utf-8")).hexdigest()[:8]


# ---- 今の地図（もうある場所は足さない）。more.json から入った場所は、数えない ----
IDX = load(os.path.join(MAP, "idx.json"))
AREAS, TAGS = IDX["meta"]["areas"], IDX["meta"]["tags"]
HAVE, GR, BYW = [], collections.defaultdict(list), collections.defaultdict(list)
_seen = set()
for fn in sorted(os.listdir(os.path.join(MAP, "d"))):
    if not re.fullmatch(r"\w*\d\.json", fn):
        continue
    for o in load(os.path.join(MAP, "d", fn))["items"]:
        if o["i"] in _seen or o["i"].startswith("mo-"):
            continue
        _seen.add(o["i"])
        HAVE.append(o)
        BYW[AREAS[o["a"]]].append(o)
        if isinstance(o.get("y"), (int, float)):
            GR[(round(o["y"] * 200), round(o["x"] * 200))].append(o)
ADK = collections.defaultdict(list)
for o in BYW["板橋区"]:
    if re.search(r"\d", o.get("ad") or ""):
        ADK[akey(o["ad"])].append(o)


def near(y, x, r):
    out, k = [], max(1, int(r / 450) + 1)
    a, b = round(y * 200), round(x * 200)
    for i in range(-k, k + 1):
        for j in range(-k, k + 1):
            for o in GR[(a + i, b + j)]:
                d = dist(y, x, o["y"], o["x"])
                if d <= r:
                    out.append((d, o))
    return sorted(out, key=lambda z: z[0])


def same(n, y, x, r):
    """名前が同じか、片方がもう片方に入っている、近くの場所"""
    N = nz(n)
    for d, o in near(y, x, r):
        Q = nz(o["n"])
        if N == Q or (len(N) > 2 and len(Q) > 2 and (N in Q or Q in N)):
            return o
    return None


def at_addr(n, a):
    """番地が同じ場所に、似た名前の場所があるか（板橋区）"""
    N, k = nz(n), akey(a)
    for o in ADK.get(k, []):
        Q = nz(o["n"])
        if N == Q or (len(N) > 1 and len(Q) > 1 and (N in Q or Q in N)):
            return o
    return None


BL = isj.Addr(BLK)
GEO = {akey(k): v for k, v in load(os.path.join(SRC, "geocode.json")).items()}
WARD_PT = collections.defaultdict(list)
for (w, tn, c, b), p in BL.blk.items():
    WARD_PT[(round(p[0] * 200), round(p[1] * 200))].append((p, w, tn, c))
import gzip  # noqa: E402
TN = {}  # 町名の、もとの書き方（isj.key でそろえる前）
with gzip.open(BLK, "rt", encoding="utf-8") as f:
    for ln in f:
        w, t, b, y, x = ln.rstrip("\n").split("\t")
        m = re.fullmatch(r"(.+?)([一二三四五六七八九十]+)丁目", nfkc(t))
        t0 = m.group(1) if m else nfkc(t)
        TN.setdefault((w, isj.key(t0)), t0)


def town_at(y, x, ward):
    """地図の位置から、区と町名と丁目。いちばん近い街区と、次に近い街区の丁目が違うときは、町名だけ"""
    a, b, c = round(y * 200), round(x * 200), []
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            c += [(dist(y, x, p[0], p[1]), w, tn, k) for p, w, tn, k in WARD_PT[(a + i, b + j)] if w == ward]
    c.sort()
    if not c or c[0][0] > 400:
        return ward
    _, w, tn, k = c[0]
    sure = k and len(c) > 1 and (c[1][2], c[1][3]) == (tn, k)
    return ward + TN.get((w, tn), tn) + ("%d丁目" % k if sure else "")


def pos_of(ad):
    """住所 → (緯度, 経度, 印 f, 位置のもと pq)。国土地理院の住所検索、同じ番地の地図の場所、街区の代表点の順"""
    k = akey(ad)
    if k in GEO:
        return round(GEO[k][0], 6), round(GEO[k][1], 6), 64, "gsi"
    L = [o for o in ADK.get(k, []) if isinstance(o.get("y"), (int, float)) and not (o.get("f") or 0) & 9]
    if L:
        o = L[0]
        return o["y"], o["x"], 64, o.get("pq") if isinstance(o.get("pq"), str) else None
    r = BL.find("東京都" + addr(ad), "板橋区")
    if r and r[1] == "b":
        return round(r[0][0], 6), round(r[0][1], 6), 64 | 1 | 128, "isj"
    return None


TAG, AREA, LAB, SRCS = [], [], [], []
ITEMS, IDS, STAT, BFMAP = [], set(), collections.Counter(), {}


def ix(lst, v):
    if v not in lst:
        lst.append(v)
    return lst.index(v)


def src(name, url, date, org, lic, lead, kind="mo"):
    r = [name, url, date, org, lic, kind, lead]
    if r not in SRCS:
        SRCS.append(r)
    return SRCS.index(r)


def put(kind, n, ward, c, s, ad, pos, tags, sp=None, **kw):
    """場所を1つ足す。pos は (緯度, 経度, 印, 位置のもと)"""
    i = hid(kind, n, ad)
    if i in IDS:
        print("同じ場所が2回あります", kind, n, ad)
        return None
    IDS.add(i)
    o = {"i": i, "c": c, "n": n, "a": ix(AREA, ward), "ad": ad, "y": pos[0], "x": pos[1], "f": pos[2], "tg": [ix(TAG, t) for t in tags]}
    if s:
        o["s"] = s
    if pos[3]:
        o["pq"] = pos[3]
    if sp:
        o["sp"] = [[ix(LAB, k), v] for k, v in sp if v]
    o["gq"] = (n + " " + ad).strip()
    o.update({k: v for k, v in kw.items() if v or v == 0 and k == "lq"})
    ITEMS.append(o)
    STAT[kind] += 1
    return i


# ---- 公園・児童遊園 ----
def park_kind(n):
    if re.search(r"児童遊園|遊び場|遊園$|こども広場", n):
        return "1-2", "施設の種類:児童遊園" if "児童遊園" in n else "施設の種類:遊び場"
    if re.search(r"緑地|緑道|親水|いこいの森|の森$|広場$|ひろば$|庭園$", n) and not re.search(r"公園$", n):
        return "1-1", "施設の種類:緑地" if re.search(r"緑地|緑道|森$|親水", n) else "施設の種類:公園"
    return "1-1", "施設の種類:公園"


def toilet_row(wc):
    a = [w for b, w in ((1, "車いすで使えるトイレ"), (2, "おむつ替えの設備"), (4, "オストメイト対応")) if wc & b]
    return "あり" + ("（" + "、".join(a) + "）" if a else "")


def parks():
    tl = load(os.path.join(MAP, "toilet.json"))
    lic = {s[0]: s for s in tl["src"]}
    day = {"板橋区": "", "和光市": ""}
    for p in load(os.path.join(SRC, "parks.json")):
        w, n = p["w"], re.sub(r"[ニ](?=児童遊園)", "二", p["n"])
        if (w, p["n"]) in T.PARK_NG:
            continue
        ad = p["ad"]
        k = ad.find(p["n"])
        if k > 0:
            ad = ad[:k]  # 葛飾区の一覧は、住所のうしろに公園の名前が付いている
        ad = re.sub(r"(地先|先|外\d+|丁目地内|地内|先から)$", lambda m: "丁目" if m.group(1) == "丁目地内" else "", re.sub(r"[(（].*$", "", ad)).strip()
        ad = T.PARK_AD.get((w, p["n"])) or addr(ad, w)
        at = 0
        if ad == w:  # 一覧に住所がない公園は、地図の位置から町名と丁目を調べる
            ad = town_at(p["y"], p["x"], w)
            at = 1 if ad != w else 0
        N = nz(n)
        dup = [o for o in BYW[w] if str(o["c"]) in ("1", "25") and nz(o["n"]) == N]
        if dup:
            print("名前が同じ公園が、もうあります", w, n, ad, dup[0]["i"], dup[0].get("ad"))
            continue
        s, kind = park_kind(n)
        tags = [kind, "時間・天候:屋外"]
        if w == "板橋区":
            tags += ["料金:無料", "エリア:板橋区", "運営:板橋区立"]
        bad = bool(T.PARK_NOTE_NG.search(p.get("nt") or ""))
        wc = 0 if bad else p["wc"]  # 設備がどのトイレのものかわからないので、使えないトイレがあるときは書かない
        if p.get("bf") and "公衆トイレ" not in p.get("n0", ""):
            lq = src("いたばしバリアフリーマップ", BF["page"], BFDAY, "板橋区", CC, "に載っている公園です。")
            pq = "bf"
        else:
            r = lic[w]
            lq = src(r[1], r[2], day.get(w) or tl["date"], w, r[3], "に、トイレのある公園として載っています。")
            pq = ["", r[1], w]
            m = re.search(r"/dataset/(\w+)$", r[2])
            pq = [m.group(1), r[1], w] if m and w != "板橋区" else "gsi" if w == "板橋区" else None
        i = put("公園", n, w, "1", s, ad, (round(p["y"], 6), round(p["x"], 6), 64, pq), tags,
                [["トイレ", toilet_row(wc)]] if not p.get("bf") or p["wc"] else None, lq=lq, at=at)
        if i and p.get("bf"):
            BFMAP[i] = [["公園", p["bf"]]]
    # 和光市（公衆トイレ一覧。PDL1.0）
    k = next(j for j, s in enumerate(tl["src"]) if s[0] == "和光市")
    r = tl["src"][k]
    for q in tl["p"]:
        if q[5] != k or not re.search(r"公園|緑地|広場|遊び場", q[2]):
            continue
        n, y, x = re.sub(r"（\d+か所）$", "", q[2]), q[0] / 1e5, q[1] / 1e5
        if ("和光市", n) in T.PARK_NG or same(n, y, x, 450) or any(nz(o["n"]) == nz(n) for o in BYW["和光市"]):
            continue
        s, kind = park_kind(n)
        ad = town_at(y, x, "和光市")
        put("公園", n, "和光市", "1", s, ad, (y, x, 64, None), [kind, "時間・天候:屋外"], [["トイレ", toilet_row(q[3])]],
            lq=src(r[1].replace("【和光市】", ""), r[2], tl["date"], "和光市", r[3], "に、トイレのある公園として載っています。"), at=1 if ad != "和光市" else 0)


# ---- いたばしバリアフリーマップ：赤ちゃんの駅・郵便局・救急の病院 ----
BF = load(os.path.join(SRC, "bf.json"))
m = re.match(r"令和\s*(\d+)年\s*(\d+)月\s*(\d+)日", nfkc(BF["updated"]))
BFDAY = "%d-%02d-%02d" % (2018 + int(m.group(1)), int(m.group(2)), int(m.group(3)))
BFUSED = {(k, n) for e in load(os.path.join(MAP, "tools", "bf", "map.json"))["items"].values() for k, n in e["r"]}


def has_flag(r, name):
    return dict(zip(BF["heads"][r["k"]], r["f"])).get(name) == "1"


def bf_rows():
    for r in BF["rows"]:
        if (r["k"], r["n"]) in BFUSED or r["k"] not in ("赤ちゃんの駅", "郵便局", "救急医療機関"):
            continue
        n, ad = nfkc(r["n"]), addr(r["ad"])
        ad = T.BABY_AD.get(ad, ad)
        pos = (round(r["lat"], 6), round(r["lng"], 6), 64, "bf")
        if r["k"] == "赤ちゃんの駅":
            if n in T.BABY_NG or r["n"] in T.BABY_NG or same(n, pos[0], pos[1], 120):
                continue
            a = [w for c, w in (("ベビーシート（おむつ交換台）", "おむつ替え"), ("授乳場所", "授乳")) if has_flag(r, c)]
            hi = "や".join(a) + "に" if a else ""
            i = put("赤ちゃんの駅", T.BABY_NAME.get(n, n) + "（赤ちゃんの駅）", "板橋区", "4", "4-3", ad, pos,
                    ["施設の種類:赤ちゃんの駅", "エリア:板橋区"],
                    lq=src("いたばしバリアフリーマップ", BF["page"], BFDAY, "板橋区", CC, "に「赤ちゃんの駅」として載っている施設です。使える時間は施設によって違うので、行く前に施設に確かめてください。"),
                    hi=(hi or "赤ちゃんを連れて外出したときに") + "立ち寄れる「赤ちゃんの駅」です。")
        elif r["k"] == "郵便局":
            if n == "高島平簡易郵便局" or same(n, pos[0], pos[1], 120):
                continue
            i = put("郵便局", n if n.endswith("局") else n + "郵便局", "板橋区", "16", "16-12", ad, pos, ["施設の種類:郵便局", "エリア:板橋区"],
                    lq=src("いたばしバリアフリーマップ", BF["page"], BFDAY, "板橋区", CC, "に載っている郵便局です。窓口とATMの時間は、行く前に日本郵便のホームページで確かめてください。"))
        else:
            n = T.HOSP_NAME.get(n, n)
            i = put("病院", n, "板橋区", "17", "17-1", ad, pos, ["施設の種類:病院", "エリア:板橋区"],
                    lq=src("いたばしバリアフリーマップ", BF["page"], BFDAY, "板橋区", CC, "に「救急医療機関」として載っている病院です。診療する科・受付の時間・救急の受け入れは日によって違うので、行く前に電話で確かめてください。"))
        if i:
            BFMAP[i] = [[r["k"], r["n"]]]


# ---- スーパー ----
def supers():
    pay = {r["id"]: r for r in load(PAYF)} if PAYF else {}
    rows = collections.defaultdict(list)
    for r in BF["rows"]:
        if r["k"] in ("商業施設", "赤ちゃんの駅"):
            rows[akey(r["ad"])].append(r)
    for e in T.SUPER:
        q = pay.get(e.get("p"))
        ad = e.get("ad") or addr(re.sub(r"^\s*〒?\d{3}-?\d{3,4}\s*", "", q["addr"]))
        ad = re.sub(r"\s+\S*(?:店|イオンスタイル\S*)$", "", ad)
        k, pos = akey(ad), None
        bfr = [r for r in rows.get(k, []) if nz(e["n"])[:3] in nz(r["n"]) or r["k"] == "赤ちゃんの駅" and nz(r["n"])[:3] in nz(e["n"])]
        if bfr:
            pos = (round(bfr[0]["lat"], 6), round(bfr[0]["lng"], 6), 64, "bf")
        pos = pos or ((round(q["lat"], 6), round(q["lng"], 6), 64, None) if q else pos_of(ad))
        if not pos:
            print("位置がわかりません", e["n"], ad)
            continue
        if any(nz(o["n"]) == nz(e["n"]) for d, o in near(pos[0], pos[1], 150)):  # 「モスバーガー 西友成増店」のような、中の店とは別に数える
            print("もうあるスーパー", e["n"])
            continue
        baby = [r for r in rows.get(k, []) if r["k"] == "赤ちゃんの駅"]
        tags = ["施設の種類:スーパー", CHAIN, "エリア:板橋区"] + ([PAY] if q or e.get("pay") else []) + (["施設の種類:赤ちゃんの駅"] if baby else [])
        lq = None if q or e.get("pay") else src(
            "食品営業許可施設一覧", "https://www.city.itabashi.tokyo.jp/kenko/eisei/shokuhin/1051220.html", "2026-11-30", "板橋区", "", "に載っている店です。営業時間は、行く前に店のホームページなどで確かめてください。") if e.get("k") == "許可" else src(
            "環境衛生営業施設一覧", KAN["page"], KAN["date"], "板橋区", "", "に、中のクリーニング店が載っているスーパーです。営業時間は、行く前に店のホームページなどで確かめてください。")
        i = put("スーパー", e["n"], "板橋区", "15", "15-22", ad, pos, tags, lq=lq)
        if i and (bfr or baby):
            BFMAP[i] = [[r["k"], r["n"]] for r in {id(r): r for r in bfr + baby}.values()]


# ---- 薬局（医療情報ネットのオープンデータ） ----
def from_shop(*names):
    """tools/shop/build.py の関数を、そのまま借りる（薬局の時間と休みを、もうある薬局と同じ書き方にする）"""
    tree = ast.parse(open(os.path.join(os.path.dirname(HERE), "shop", "build.py"), encoding="utf-8").read())
    body = [n for n in tree.body if (isinstance(n, ast.FunctionDef) and n.name in names) or (isinstance(n, ast.Assign) and getattr(n.targets[0], "id", "") in names)]
    ns = {"re": re, "nfkc": nfkc}
    exec(compile(ast.Module(body, []), "shop/build.py", "exec"), ns)
    return [ns[k] for k in names]


DAYS, day_word, hours = from_shop("DAYS", "day_word", "hours")


def overlap(r, ix_):
    """同じ曜日の2つの時間が重なっている（どちらが正しいかわからないので、時間を書かない）"""
    def t(x):
        m = re.match(r"^(\d{1,2}):(\d{2})$", (x or "").strip())
        return int(m.group(1)) * 60 + int(m.group(2)) if m else None
    for d in DAYS:
        sl = sorted({(t(r[ix_["%s_開店時間帯%d_開始時間" % (d, k)]]), t(r[ix_["%s_開店時間帯%d_終了時間" % (d, k)]])) for k in range(1, 5)} - {(None, None)}, key=str)
        sl = sorted((a, b) for a, b in sl if a is not None and b is not None and a != b)
        if any(y[0] < x[1] for x, y in zip(sl, sl[1:])):
            return True
    return False


def drug():
    Y = load(os.path.join(SRC, "yakkyoku.json"))
    t = Y["tables"][0]
    h = {c: k for k, c in enumerate(t["head"])}
    pay = [r for r in load(PAYF) if "解約" not in r["name"]] if PAYF else []
    pk = collections.defaultdict(list)
    for r in pay:
        pk[akey(re.sub(r"^\s*〒?\d{3}-?\d{3,4}\s*", "", r["addr"]))].append(nz(r["name"]))
    lq = src("医療情報ネットのオープンデータ（薬局）", Y["page"], Y["date"], "厚生労働省", PDL, "", "yk")
    for r in t["rows"]:
        n0 = nfkc(r[h["名称"]])
        if n0 in T.YAKU_NG:
            continue
        ad = addr(re.sub(r"^板橋区三園板橋区|^三園板橋区", "板橋区", re.sub(r"^東京都\s*", "", nfkc(r[h["所在地"]]).replace("板橋区 ", "板橋区"))))
        y, x = float(r[h["所在地座標(緯度)"]] or 0), float(r[h["所在地座標(経度)"]] or 0)
        if at_addr(n0, ad) or (y and same(n0, y, x, 150)):
            continue
        n = T.YAKU_NAME.get(n0) or re.sub(r"^薬局(?=トモズ|マツモトキヨシ)", "", n0)
        if " " not in n:
            n = re.sub(r"^(.{2,12}?薬局|トモズ)(?=\S{1,10}店$)", r"\1 ", n)
        # 位置：データの緯度・経度。住所の街区（番地）から離れすぎているときは、街区の代表点
        b = BL.find("東京都" + ad, "板橋区")
        pos = (round(y, 6), round(x, 6), 64, "yk")
        if b and b[1] == "b" and (not y or dist(y, x, b[0][0], b[0][1]) > max(150, b[2] + 100)):
            g = pos_of(ad)
            print("薬局の位置を住所に合わせました", n, ad, round(dist(y, x, b[0][0], b[0][1])) if y else "")
            pos = g or pos
        u = r[h["薬局のホームページアドレス"]].strip()
        u = re.sub(r"^http://(?=(?:www\.)?(?:tomods|matsukiyo|sugi|welcia|nicho|ainj|qol|sogo))", "https://", u)
        tm = ("", "") if overlap(r, h) else hours(r, h)
        ph = pk.get(akey(ad), [])
        drugst = bool(T.DRUG.search(n))
        key = nz(n)
        paid = any(p in key or key in p or (drugst and p[:2] == key[:2]) for p in ph)
        put("薬局", n, "板橋区", "15", "15-18", ad, pos,
            ["施設の種類:薬局"] + (["施設の種類:ドラッグストア"] if drugst else []) + [CHAIN if is_chain(n) else "条件:個人店", "エリア:板橋区"] + ([PAY] if paid else []),
            ([["調剤の受付", tm[0] + ("（" + tm[1] + "は休み）" if tm[1] else "") + "。店が開いている時間とは違うことがあります"]] if drugst else
             [["時間", tm[0]], ["休み", tm[1]]]) if tm[0] else None,
            lq=lq, u=u if re.match(r"https?://[\w.-]+", u) else "", nw="薬局・ドラッグストア" if drugst else "")


def is_chain(n):
    """いくつもの店を出している薬局（名前のはじめが同じ薬局が、区内のデータに2つ以上あるか、知られたチェーン）"""
    return bool(T.DRUG.search(n) or re.search(r"さくら薬局|アイン|クオール|日本調剤|そうごう|アイセイ|ユニスマイル|鈴薬局|みよの台|なの花|ファーマライズ|共創未来|イオン薬局|たんぽぽ薬局|田辺薬局|稲垣薬局|十字堂|ミヤモト|ケイワ|カネヨ|ゆみ薬局|みその薬局|パル薬局|日生薬局|竹内薬局|むさしの薬局|ことぶき薬局|ライフ薬局|日本メディカル", n))


# ---- クリーニング店とコインランドリー（環境衛生営業施設一覧） ----
KAN = load(os.path.join(SRC, "kankyo.json"))


def clean():
    lq = src("環境衛生営業施設一覧", KAN["page"], KAN["date"], "板橋区", "", "に載っているクリーニング店です。営業時間・休み・料金は、行く前に店に確かめてください。")
    lw = src("環境衛生営業施設一覧", KAN["page"], KAN["date"], "板橋区", "", "に載っているコインランドリーです。使える時間と料金は、行く前に店で確かめてください。")
    lb = src("環境衛生営業施設一覧", KAN["page"], KAN["date"], "板橋区", "", "に載っている美容所です。営業時間・休み・料金は、行く前に店に確かめてください。")
    done = {}
    for sh in KAN["sheets"]:
        for n0, a0, d in sorted(sh["rows"], key=lambda r: r[2] or "", reverse=True):
            n, ad, d = nfkc(n0), addr(a0), (d or "")[:10]
            yr = int(d[:4]) * 100 + int(d[5:7]) if d else 0
            if sh["name"] == "コインランドリー":
                if n in T.LAUNDRY_NG or (d < T.OLD and n not in T.LAUNDRY_OLD_OK):
                    continue
                n = T.LAUNDRY_NAME.get(n, n)
                if re.search(r"ビル$|マンション$|商店$", n) or len(n) < 4:
                    n = "コインランドリー（" + n + "）"
                n = re.sub(r"^(WASHハウス|マンマチャオ|ランドリープレス|ライフクリーン|アワーズ|Baluko Laundry Place|お肌ランドリー|らく楽コインランドリー|ホワイトピア|キャピタルウォッシュ)(?=\S)", r"\1 ", n)
                kind, c, s, tg, q = "コインランドリー", "16", "16-11", ["施設の種類:コインランドリー"], lw
            elif "クリーニング" in sh["name"]:
                if not T.CLEAN_OK.search(n) or T.CLEAN_NG.search(n) or ad in T.CLEAN_NG_AD or (d < T.OLD and not T.CLEAN_OLD_OK.search(n)):
                    continue
                n = re.sub(r"^(?:株式会社|\(株\))\s*", "", n)
                n = re.sub(r"^サンレモンクリーニング", "サンレモン", n)
                n = re.sub(r"^エンパイアー(?=\S)", "エンパイアー ", n)
                n = re.sub(r"^(ホワイト急便) (中板橋|南常盤台)$", r"\1 \2店", n)
                if re.match(r"^(サンレモン|エンパイアー|おしゃれ共和国|大滝|サンコー )", n) and "クリーニング" not in n:
                    n = "クリーニング " + n
                n = n.replace("ポニークリーニング板橋サティ店", "ポニークリーニング 板橋サティ店（イオンスタイル板橋の中）")
                n = "ポニークリーニング 前野町店" if n == "ポニークリーニング" else n
                n = re.sub(r"^(ポニークリーニング|サンレモン|クリーニング サンレモン|サンコークリーニング|スカイクリーニング)(?=[^\s])", r"\1 ", n)
                n = n.replace("うさちゃんクリーニング西友", "うさちゃんクリーニング 西友")
                kind, c, s, tg, q = "クリーニング", "16", "16-1", ["施設の種類:クリーニング店", CHAIN], lq
            elif sh["name"].startswith("美容所") and n in T.BEAUTY:
                kind, c, s, tg, q = "美容室", "13", "13-1", ["施設の種類:美容室"], lb
            else:
                continue
            if at_addr(n, ad) or (kind, akey(ad), nz(n)[:5]) in done:
                continue
            p = pos_of(ad)
            if not p:
                print("位置がわかりません", kind, n, ad)
                continue
            if same(n, p[0], p[1], 60):
                continue
            done[(kind, akey(ad), nz(n)[:5])] = 1
            put(kind, n, "板橋区", c, s, ad, p, tg + ["エリア:板橋区"], lq=q, yr=yr)


# ---- 新しく営業許可を受けた店（食品営業許可施設一覧）と、カラオケ・宿 ----
def food():
    seen = set()
    for r in sorted(load(os.path.join(SRC, "kyoka.json")), key=lambda r: r["d"], reverse=True):
        n, ad = nfkc(r["n"]), addr(r["a"])
        if n in seen or r["d"] < "2025-04":
            continue
        f = T.FOOD.get(n)
        name = (f[4] or n) if f else T.KARAOKE.get(n) or (T.HOTEL.get(n) or [""])[0]
        if not name or same(name, *(pos_of(ad) or (0, 0))[:2], 250) or at_addr(name, ad):
            continue
        p = pos_of(ad)
        if not p:
            print("位置がわかりません", n, ad)
            continue
        seen.add(n)
        if f:
            i = put("飲食店", name, "板橋区", f[0], f[1], ad, p, ["施設の種類:" + f[2], CHAIN if f[3] else "条件:個人店", "エリア:板橋区"], kd=r["d"], kn=1)
            if "天狗" in name:
                BFMAP[i] = [[q["k"], q["n"]] for q in BF["rows"] if "天狗" in q["n"] and "西台" in q["n"]]
        elif n in T.KARAOKE:
            put("カラオケ", name, "板橋区", "16", "16-9", ad, p, ["施設の種類:カラオケ", CHAIN, "エリア:板橋区"],
                lq=src("食品営業許可施設一覧", "https://www.city.itabashi.tokyo.jp/kenko/eisei/shokuhin/1051220.html", "2026-11-30", "板橋区", "", "に載っている店です。営業時間と料金は、行く前に店のホームページなどで確かめてください。"), nw="カラオケの店")
        else:
            put("宿", name, "板橋区", "30", "30-1", ad, p, ["観光:ホテル", "施設の種類:ホテル・旅館", "エリア:板橋区"],
                lq=src("食品営業許可施設一覧", "https://www.city.itabashi.tokyo.jp/kenko/eisei/shokuhin/1051220.html", "2026-11-30", "板橋区", "", "に載っている宿です。泊まれる部屋と料金は、行く前に宿に確かめてください。"), nw="旅館" if "旅館" in name else "ホテル")


# ---- 23区のお出かけ先（ウィキデータ、CC0）。wd.json は、選んだ場所と説明 ----
WD_KIND = {
    "cin": ("28", "", ["観光:名所", "施設の種類:映画館", "時間・天候:屋内"]), "hal": ("28", "", ["観光:名所", "施設の種類:劇場・ホール", "時間・天候:屋内"]),
    "spo": ("28", "", ["観光:名所", "施設の種類:競技場"]), "mall": ("29", "29-1", ["観光:買い物", "施設の種類:商業施設・百貨店", "時間・天候:屋内"]),
    "shi": ("29", "29-2", ["観光:買い物", "施設の種類:老舗の店"]), "meisho": ("28", "", ["観光:名所"]), "street": ("28", "", ["観光:名所", "施設の種類:商店街・横丁"]),
    "amuse": ("27", "", ["観光:遊園地・テーマパーク", "施設の種類:ゲームセンター", "時間・天候:屋内"]), "gar": ("25", "", ["観光:庭園・公園", "施設の種類:公園", "時間・天候:屋外"]),
    "lib": ("3", "", ["施設の種類:図書館", "時間・天候:屋内"]), "mus": ("23", "", ["観光:博物館・美術館", "目的:見学する・学ぶ", "施設の種類:資料館・記念館", "時間・天候:屋内"]),
    "art": ("23", "", ["観光:博物館・美術館", "目的:見学する・学ぶ", "施設の種類:美術館", "料金:無料", "時間・天候:屋内"]), "sen": ("14", "14-1", ["施設の種類:銭湯", "時間・天候:屋内"]),
    "htl": ("30", "30-1", ["観光:ホテル", "施設の種類:ホテル・旅館"]), "saka": ("28", "", ["観光:名所", "施設の種類:坂", "時間・天候:屋外"]), "bri": ("28", "", ["観光:名所", "施設の種類:橋", "時間・天候:屋外"]),
}


# 近くに街区がなくて、位置からは町名がわからない場所
WD_AD = {"東京国際クルーズターミナル": "江東区青海2丁目", "羽田エクセルホテル東急": "大田区羽田空港3丁目", "豊洲大橋": "江東区豊洲6丁目", "晴海大橋": "江東区豊洲6丁目", "荒川河口橋": "江戸川区臨海町", "清砂大橋": "江戸川区西葛西", "葛西橋": "江戸川区西葛西"}


def wikidata():
    for e in load(os.path.join(HERE, "wd.json"))["it"]:
        q, n, w, k, y, x, ld = e[:7]
        c, s, tags = WD_KIND[k]
        if k == "sen" and "庭の湯" in n:
            s, tags = "14-2", ["施設の種類:サウナ・スパ", "時間・天候:屋内"]
        ad = WD_AD.get(n) or town_at(y, x, w)
        put("お出かけ先", n, w, c, s, ad, (y, x, 0, None), tags + ["エリア:" + w], kk=1, ks=["wd"], wd=q, ld=ld, at=1 if ad != w and n not in WD_AD else 0, ck="2027-01-02", k=e[7] if len(e) > 7 and e[7] else "")


parks()
bf_rows()
supers()
drug()
clean()
food()
wikidata()
# ---- 地図にもうある施設のうち「赤ちゃんの駅」があるもの（いたばしバリアフリーマップ） ----
ON = {iid: ["施設の種類:赤ちゃんの駅"] for iid, e in load(os.path.join(MAP, "tools", "bf", "map.json"))["items"].items() if any(r[0] == "赤ちゃんの駅" for r in e["r"])}
res = {
    "v": 1, "made": "2027-01-02", "areas": AREA,
    "cats": {"17": {"name": "病院", "short": "病院", "icon": "hospital", "color": "#c62828", "count": STAT["病院"]}},
    "subs": {"15-22": "スーパー", "16-11": "コインランドリー", "16-12": "郵便局", "17-1": "救急の患者を受け入れる病院", "4-3": "赤ちゃんの駅（おむつ替えと授乳に立ち寄れる所）"},
    "labels": LAB, "tags": TAG, "src": SRCS, "items": ITEMS, "tagon": ON,
}
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(res, f, ensure_ascii=False, separators=(",", ":"))
with open(os.path.join(HERE, "bf.json"), "w", encoding="utf-8") as f:
    json.dump(BFMAP, f, ensure_ascii=False, indent=0)
print("足した場所", len(ITEMS), dict(STAT), "／もうある赤ちゃんの駅", len(ON), "／設備を付ける場所", len(BFMAP), "／大きさ", os.path.getsize(OUT) // 1024, "KB")
print("区ごと", dict(collections.Counter(AREA[o["a"]] for o in ITEMS)))
print("位置のもと", dict(collections.Counter(str(o.get("pq")) if not isinstance(o.get("pq"), list) else "区の一覧" for o in ITEMS)))
