"""板橋区の個人経営の店（shop.json）を作る

  python tools/shop/build.py <元データのフォルダ（shop-src）> <地図のフォルダ> <街区の位置 addr.tsv.gz> <出力 shop.json> [いたばしPayの加盟店の一覧] [--review]

どの店をどの分類に入れるかは table.py に書いてある。ここでは、名前・住所・位置をそろえ、地図にもうある店を外し、出典を付ける。
- いたばしPayの加盟店の一覧（公開していないファイル）を渡さないときは、今の shop.json の中の、いたばしPayの店をそのまま使う
- 位置：加盟店の一覧の座標・薬局のデータの座標・国土地理院の住所検索。住所の街区（番地）の代表点（国土交通省「位置参照情報」）から離れすぎているときは、街区の代表点にする
- 地図にもうある店（名前が似ていて、近くにあるか、番地まで同じ住所の店）は足さない。いたばしPayの店なら、地図の店にタグだけを付ける（on）
"""
import collections
import glob
import gzip  # noqa: F401  （isj.py が使う）
import hashlib
import importlib.util
import json
import os
import re
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ARG = [a for a in sys.argv[1:] if not a.startswith("--")]
RAW, MAP, BLK, OUT = ARG[:4]
MASTER = ARG[4] if len(ARG) > 4 else ""
REVIEW = "--review" in sys.argv


def mod(name, path, argv=None):
    old = sys.argv
    if argv:
        sys.argv = argv
    try:
        sp = importlib.util.spec_from_file_location(name, path)
        m = importlib.util.module_from_spec(sp)
        sp.loader.exec_module(m)
        return m
    finally:
        sys.argv = old


T = mod("shoptable", os.path.join(HERE, "table.py"))
sys.path.insert(0, os.path.join(HERE, "..", "food"))  # tools/pay/build.py が rules.py を読む
B = mod("paybuild", os.path.join(HERE, "..", "pay", "build.py"), ["build.py", MASTER, MAP, OUT])  # 名前の比べ方・加盟店の一覧の読み方は tools/pay/build.py と同じ
ISJ = mod("isj", os.path.join(HERE, "..", "addr", "isj.py"))
PAY_TAG = B.PAY_TAG
TODAY = B.TODAY


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "")


def load(p, d=None):
    if not os.path.exists(p):
        return d
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def bare(n):
    """会社の種類と空白のちがいを除いた名前"""
    n = re.sub(r"\s+", " ", nfkc(n)).strip()
    return re.sub(r"^(有限会社|株式会社|合資会社|合同会社|\(有\)|\(株\))\s*|\s*(有限会社|株式会社|\(有\)|\(株\))$", "", n)


def adkey(a):
    """「〇〇1-2-3」までの住所（建物名・部屋番号を除く）"""
    a = nfkc(a)
    a = re.sub(r"^東京都", "", a.strip())
    a = re.sub(r"^板橋区", "", a)
    a = re.sub(r"([一二三四五六七八九十]+)丁目", lambda m: "%d-" % (ISJ.kan(m.group(1)) or 0), a)
    a = re.sub(r"(\d+)丁目", r"\1-", a)
    a = re.sub(r"(\d+)番地?", r"\1-", a)
    a = re.sub(r"(\d+)号", r"\1 ", a)
    a = re.sub(r"\s*[-‐−–—ー－]\s*", "-", a)
    m = re.match(r"^(\D+?)(\d+(?:-\d+){0,2})", a.replace(" ", " "))
    return (m.group(1).strip() + m.group(2)) if m else re.sub(r"\s", "", a)


def pretty(a):
    """「板橋区赤塚二丁目19番4号」→「板橋区赤塚2-19-4」。うしろの建物名は、1文字あけて残す"""
    a = re.sub(r"\s+", " ", re.sub(r"^\s*東京都\s*", "", nfkc(a)).replace("板橋区 ", "板橋区")).strip()
    a = re.sub(r"[()（）]", " ", a)
    if not a.startswith("板橋区"):
        a = "板橋区" + a
    # 町の名前 ＋ 数字の部分（丁目・番・号）だけを「1-2-3」にそろえる
    m = re.match(r"^(板橋区\D*?)\s*((?:[一二三四五六七八九十]+(?=丁目)|\d+)(?:\s*(?:丁目\s*番?|番地?|号(?!室)|[-‐−–—ー－])\s*\d*)*)(.*)$", a)
    if not m:
        return a
    t, num, rest = m.groups()
    num = re.sub(r"[一二三四五六七八九十]+", lambda k: str(ISJ.kan(k.group(0)) or 0), num)
    num = re.sub(r"\s*(?:丁目\s*番?|番地?|[-‐−–—ー－])\s*", "-", num)
    num = re.sub(r"\s*号\s*(?=\d)", " ", num).replace("号", "").strip("- ")
    if " " in num:  # 「24番14号 1階」：号のうしろの数字は、建物の階や部屋
        num, r2 = num.split(" ", 1)
        rest = r2 + rest
    # 「16-6-1階」「15-12 1F」：最後の数字が階のとき
    k = re.match(r"^\s*(階|F|f)", rest)
    if k and num.count("-") >= 2:
        num, fl = num.rsplit("-", 1)
        rest = " " + fl + rest.strip()
    rest = rest.strip()
    return re.sub(r"\s+", " ", t + num + (" " + rest if rest else "")).strip()


def hid(*k):
    return hashlib.sha1("|".join(k).encode("utf-8")).hexdigest()[:8]


# ---- 薬局の営業時間（厚生労働省のデータ） ----
DAYS = "月火水木金土日祝"


def day_word(x):
    """「月〜水・金」→「月〜水・金曜」、「木・日・祝」→「木・日曜・祝日」（地図のほかの場所と、同じ書き方にする）"""
    m = re.match(r"^(.*?)・?(祝)?$", x)
    w = m.group(1) + "曜" if m.group(1) else ""
    return w + ("・" if w and m.group(2) else "") + ("祝日" if m.group(2) else "")


def hours(r, ix):
    """(時間, 休み)。「月〜金曜 9:00〜19:00、土曜 9:00〜13:00」「日曜・祝日、12/30〜1/3」の形"""
    def t(x):
        m = re.match(r"^(\d{1,2}):(\d{2})$", (x or "").strip())
        return "%d:%s" % (int(m.group(1)), m.group(2)) if m else ""

    day = []
    for d in DAYS:
        sl = []
        for k in range(1, 5):
            a, b = t(r[ix["%s_開店時間帯%d_開始時間" % (d, k)]]), t(r[ix["%s_開店時間帯%d_終了時間" % (d, k)]])
            if a and b and a != b:
                if int(a.split(":")[0]) < 6:
                    return "", ""  # 「1:00〜5:00」のような、午前と午後をまちがえた書き方のデータは使わない
                if [a, b] in sl:
                    continue
                if sl and sl[-1][1] == a:
                    sl[-1][1] = b
                else:
                    sl.append([a, b])
        day.append("・".join("%s〜%s" % (a, b) for a, b in sl))
    if not any(day):
        return "", ""
    out, i = [], 0
    while i < 7:
        j = i
        while j + 1 < 7 and day[j + 1] == day[i]:
            j += 1
        if day[i]:
            # 同じ時間の曜日が離れているときは、うしろでまとめる
            out.append([list(range(i, j + 1)), day[i]])
        i = j + 1
    merged = []
    for ds, h in out:
        m = next((x for x in merged if x[1] == h), None)
        if m:
            m[0] += ds
        else:
            merged.append([list(ds), h])
    if day[7]:
        m = next((x for x in merged if x[1] == day[7]), None)
        if m:
            m[0].append(7)
        else:
            merged.append([[7], day[7]])

    def name(ds):
        s, k = [], 0
        while k < len(ds):
            e = k
            while e + 1 < len(ds) and ds[e + 1] == ds[e] + 1 and ds[e + 1] < 7:
                e += 1
            s.append(DAYS[ds[k]] + "〜" + DAYS[ds[e]] if e - k >= 2 else "・".join(DAYS[x] for x in ds[k:e + 1]))
            k = e + 1
        return day_word("・".join(s))

    tm = "、".join(name(ds) + " " + h for ds, h in merged)
    off = [DAYS[k] for k in range(8) if not day[k]]
    # 週によって休む曜日
    part = []
    for k in range(7):
        if not day[k]:
            continue
        w = [r[ix["定期閉店第%d週(%s)" % (n, DAYS[k])]] for n in range(1, 6)]
        if any(w) and len(set(w)) > 1:
            part.append(DAYS[k])
    if part:
        tm += "（" + day_word("・".join(part)) + "は、休む週があります）"
    o = day_word("・".join(off))
    x = nfkc(r[ix["その他の閉店日(gw、お盆等)"]])
    md = sorted({(int(a), int(b)) for a, b in re.findall(r"(\d{1,2})\s*月\s*(\d{1,2})\s*日", x)} | {(int(a), int(b)) for a, b in re.findall(r"(?<!\d)(\d{1,2})/(\d{1,2})(?!\d)", x)})
    ny = [d for d in md if d[0] == 12 and d[1] >= 26] + [d for d in md if d[0] == 1 and d[1] <= 7]
    if ny and not re.search(r"[~〜-]\s*(1月|1/)", x):
        o += ("、" if o else "") + ("%d/%d〜%d/%d" % (ny[0] + ny[-1]) if len(ny) > 1 else "%d/%d" % ny[0])
    elif ny:
        o += ("、" if o else "") + "%d/%d〜%d/%d" % (ny[0] + ny[-1])
    elif re.search(r"年末|正月", x):
        o += ("、" if o else "") + "年末年始"
    return tm, o


def main():
    A = ISJ.Addr(BLK)
    idx = load(os.path.join(MAP, "idx.json"))
    M = idx["meta"]
    old = load(OUT, {})
    old_ids = {o["i"] for o in old.get("items", [])}
    exist = {}
    for p in glob.glob(os.path.join(MAP, "d", "13119*.json")):
        for o in load(p).get("items", []):
            if o["i"] not in old_ids:
                exist[o["i"]] = o
    exist = [o for o in exist.values() if isinstance(o.get("y"), (int, float))]
    net = load(os.path.join(MAP, "tr", "net.json"))
    oy, ox = net["o"]
    stations = [(s[0], ((oy + s[1]) / 1e5, (ox + s[2]) / 1e5)) for s in net["S"]]
    towns = set(M.get("kana", {}).keys())
    light = B.light
    places = sorted({light(t) for t in towns} | {light(t[:-1]) for t in towns if t.endswith("町")} | {light(nm) for nm, _ in stations}, key=len, reverse=True)
    B.PLACE_TAIL[0] = re.compile("(" + "|".join(map(re.escape, [p for p in places if len(p) >= 2])) + r")(駅前|駅|[東西南北]口)?(\d+号|本)?店$")
    B.PLACE_END[0] = re.compile(r"\s*(" + "|".join(map(re.escape, [p for p in places if len(p) >= 2])) + r")(駅前|駅|[東西南北]口)?(\d+号|本)?店?$")

    geo = load(os.path.join(RAW, "geocode.json"), {})
    kan = load(os.path.join(RAW, "kankyo.json"), {})
    yak = load(os.path.join(RAW, "yakkyoku.json"), {})
    kyo = load(os.path.join(RAW, "kyoka", "rows.json"), [])
    src = [["環境衛生営業施設一覧", kan["page"], kan["date"], "板橋区", "", "shop"],
           ["医療情報ネットのオープンデータ（薬局）", yak["page"], yak["date"], "厚生労働省", "公共データ利用規約 PDL1.0", "yk"],
           ["「板橋のいっぴん2022」一覧", "https://www.city.itabashi.tokyo.jp/bunka/1061832/1062076/1064799/1064801.html", TODAY, "板橋区", "", "shop"],
           ["「元祖！板橋のいっぴん」一覧", "https://www.city.itabashi.tokyo.jp/bunka/1061832/1062076/1064799/1064803.html", TODAY, "板橋区", "", "shop"],
           ["いたばしみんなの食べきりチャレンジ運動 参加協力店", "https://www.city.itabashi.tokyo.jp/_res/projects/default_project/_page_/001/035/300/kyouryokutennitirann.pdf", "2026-09-24", "板橋区", "", "shop"]]
    LQ = {"clean": 0, "yk": 1, "ip22": 2, "ip": 3, "tb": 4}
    # {i, n, ad, pos, how, s, ty, lq, pay, kd, sp, hp}
    C, warn = [], []

    # ---- いたばしPayの加盟店 ----
    if MASTER:
        rows = {r["id"]: r for r in B.read_list(MASTER)}
        for k, v in T.PAY.items():
            sub, ty = k.split("|")
            for x in v.split("/"):
                iid, nm = x.split(" ", 1)
                r = rows.get(int(iid))
                if not r or r["name"] != nm.strip():
                    warn.append("加盟店の一覧と名前がちがう " + x + " ｜ " + (r["name"] if r else "なし"))
                    continue
                C.append({"i": "py-m" + iid, "n": T.PAY_NAME.get(int(iid), r["name"]), "ad": pretty(T.PAY_ADDR.get(int(iid), r["addr"])), "pos": r["pos"], "how": "list", "s": sub, "ty": ty, "pay": 1})
        pay_pos = {r["id"]: r for r in rows.values()}
    else:
        pay_pos = {}
        for o in old.get("items", []):
            if o["i"].startswith("py-m") and "lq" not in o:
                tg = [old["tags"][t] for t in o["tg"]]
                C.append({"i": o["i"], "n": o["n"], "ad": o["ad"], "pos": (o["y"], o["x"]), "how": o.get("pq") or "list", "s": o["s"], "ty": next(t[6:] for t in tg if t.startswith("施設の種類:")), "pay": 1})

    # ---- クリーニング所 ----
    ng = re.compile(T.CLEAN_NG)
    by_pay = {v: k for k, v in T.CLEAN_PAY.items()}
    used = set()
    for sh in kan["sheets"]:
        if "クリーニング" not in sh["name"]:
            continue
        tori = "取次" in sh["name"]
        for r in sh["rows"]:
            n, a = nfkc(r[0]).replace("゙", "").strip(), nfkc(r[1])
            n = re.sub(r"\s+", " ", n)
            if tori and n not in T.CLEAN_TORI or not tori and ng.search(n):
                continue
            pid = by_pay.get(n) or next((k for v, k in by_pay.items() if "|" in v and v.split("|")[0] == n and v.split("|")[1] in a), None)
            if pid and n + "|" in "".join(v + "|" for v in by_pay) and any(v.split("|")[0] == n and "|" in v and v.split("|")[1] not in a for v in by_pay):
                pid = None
            if pid:
                used.add(pid)
            nm = T.CLEAN_NAME.get(n) or bare(n)
            ad = pretty(a)
            g = geo.get(LN.norm_addr(a))
            C.append({"i": "py-m%d" % pid if pid else "sh-c" + hid(n, adkey(a)), "n": nm, "ad": ad, "pos": (g[0], g[1]) if g else None, "how": "gsi", "s": "16-1", "ty": "クリーニング店", "lq": LQ["clean"], "pay": 1 if pid else 0})
    for k in T.CLEAN_PAY:
        if k not in used:
            warn.append("クリーニング所の一覧に見つからない加盟店 %d %s" % (k, T.CLEAN_PAY[k]))

    # ---- 薬局 ----
    want = {nfkc(x).strip() for x in re.sub(r"\n", "", T.YAKU).split("/") if x.strip()}
    y_pay = {v: k for k, v in T.YAKU_PAY.items()}
    tb = yak["tables"][0]
    ix = {h: i for i, h in enumerate(tb["head"])}
    got = collections.Counter()
    for r in tb["rows"]:
        n = bare(r[ix["名称"]])
        if n not in want:
            continue
        got[n] += 1
        pid = y_pay.get(n)
        tm, off = hours(r, ix)
        url = r[ix["薬局のホームページアドレス"]].strip()
        pos = (float(r[ix["所在地座標(緯度)"]]), float(r[ix["所在地座標(経度)"]])) if r[ix["所在地座標(緯度)"]] else None
        C.append({"i": "py-m%d" % pid if pid else "sh-y" + str(r[ix["ID"]]), "n": T.YAKU_NAME.get(n, n), "ad": pretty(re.sub(r"\s+", " ", r[ix["所在地"]])), "pos": pos, "how": "yk", "s": "15-18", "ty": "薬局",
                  "lq": LQ["yk"], "pay": 1 if pid else 0, "sp": [["時間", tm], ["休み", off]] if tm else [], "hp": url})
    for n in want:
        if got[n] != 1:
            warn.append("薬局のデータに %d 件 %s" % (got[n], n))

    # ---- 区の一覧から足す店 ----
    perm = {}
    for t in kyo:
        h = t["head"]
        q = {w: next(i for i, x in enumerate(h) if w in x) for w in ("屋号", "所在地", "年月日")}
        for r in t["rows"]:
            perm[(re.sub(r"\s+", " ", nfkc(r[q["屋号"]])).strip(), adkey(r[q["所在地"]]))] = r[q["年月日"]][:10]
    for ln in T.EXTRA.strip().split("\n"):
        n, ad, sub, ty, s = ln.split("|")
        g = geo.get(LN.norm_addr(ad))
        c = {"i": "sh-e" + hid(n, adkey(ad)), "n": n, "ad": ad, "pos": (g[0], g[1]) if g else None, "how": "gsi", "s": sub, "ty": ty, "pay": 0}
        if s.startswith("k "):
            kd = perm.get((re.sub(r"\s+", " ", nfkc(s[2:])).strip(), adkey(ad)))
            if not kd:
                warn.append("食品営業許可の一覧に見つからない " + ln)
            c["kd"] = kd or TODAY
        else:
            c["lq"] = LQ[s]
        C.append(c)

    for c in C:  # 建物の名前が店の名前と同じとき、「〇階店の名前」のときは、店の名前を消す
        m = re.match(r"^(板橋区\D+[\d\-]+) (.+)$", c["ad"])
        if m:
            r = m.group(2).replace(c["n"], "").strip()
            c["ad"] = m.group(1) + (" " + r if r and r not in c["n"] else "")
    # ---- 位置の点検 ----
    # 団地や工場のある大きな街区では、街区の代表点が遠い。同じ番地のほかの店の位置（地図・薬局のデータ・国土地理院）が近くにあれば、もとの位置をそのまま使う
    ref = collections.defaultdict(list)
    for o in exist:
        if o.get("ad") and not o.get("f", 0) & 9:
            ref[adkey(o["ad"])].append(((o["y"], o["x"]), "map"))
    for r in tb["rows"]:
        if r[ix["所在地座標(緯度)"]]:
            ref[adkey(r[ix["所在地"]])].append(((float(r[ix["所在地座標(緯度)"]]), float(r[ix["所在地座標(経度)"]])), "yk"))
    for a, g in geo.items():
        ref[adkey(a)].append(((g[0], g[1]), "gsi"))
    for c in C:
        q = A.find("東京都" + c["ad"], "板橋区")
        c["f"] = 0
        if not q:
            warn.append("住所の街区が見つからない " + c["n"] + " " + c["ad"])
            if not c["pos"]:
                warn.append("  位置がない → 入れない")
            continue
        pt, lv, rad = q
        d = B.meters(c["pos"], pt) if c["pos"] else 1e9
        if d > (150 if lv == "b" else rad + 120):
            rs = ref.get(adkey(c["ad"]), [])
            if c["pos"] and any(k != c["how"] and B.meters(c["pos"], g) <= 160 for g, k in rs):
                continue
            if c["pos"] and c["how"] in ("yk", "gsi") and d <= 500:
                continue
            g = next((g for g, k in rs if k == "gsi"), None)
            if g and B.meters(g, pt) <= 150:
                warn.append("位置を国土地理院の住所検索の位置にする %s %s（もとは %dm 離れている）" % (c["n"], c["ad"], int(B.meters(c["pos"], g)) if c["pos"] else -1))
                c["pos"], c["how"] = g, "gsi"
                continue
            warn.append("位置を街区の代表点にする %s %s（%s・%sm・もと %s）" % (c["n"], c["ad"], lv, "なし" if d > 1e8 else int(d), c["how"]))
            c["pos"], c["how"] = pt, "isj"
            c["f"] = 1 | 128 if lv == "b" else 1 | 8
    C = [c for c in C if c["pos"]]

    # ---- 地図にもうある店を外す ----
    grid = collections.defaultdict(list)
    ek = collections.defaultdict(list)
    for o in exist:
        grid[(round(o["y"] * 200), round(o["x"] * 160))].append(o)
        ek[adkey(o.get("ad", ""))].append(o)

    def near(pos):
        gy, gx = round(pos[0] * 200), round(pos[1] * 160)
        for a in (-1, 0, 1):
            for b in (-1, 0, 1):
                for o in grid.get((gy + a, gx + b), []):
                    yield B.meters(pos, (o["y"], o["x"])), o

    def alike(a, b):
        x, y = B.kfold(B.light(a)), B.kfold(B.light(b))
        s, l = sorted((x, y), key=len)
        return B.same_shop(a, b) >= 2 or (len(s) >= 2 and s in l) or (len(s) >= 4 and B.lcs_len(x, y) >= max(4, 0.6 * len(s)))

    on, dup, keep = set(), [], []
    for c in C:
        hit, how = None, ""
        for o in ek.get(adkey(c["ad"]), []):
            if alike(c["n"], o["n"]) or alike(re.sub(r"（.*?）", "", c["n"]), o["n"]):
                hit, how = o, "同じ住所"
                break
        if not hit:
            for d, o in sorted(near(c["pos"]), key=lambda v: v[0]):
                s = B.same_shop(c["n"], o["n"])
                if (s == 3 and d <= 250) or (s == 2 and d <= 80):
                    hit, how = o, "名前%d・%dm" % (s, d)
                    break
        if hit and (hit.get("i"), c["i"]) not in T.NOT_SAME:
            dup.append((c, hit, how))
            if c["pay"] and not str(hit["i"]).startswith("ku-"):
                on.add(hit["i"])
            continue
        keep.append(c)
    # 足す店どうしの重なり
    final = []
    for c in keep:
        w = next((x for x in final if x["s"] == c["s"] and ((adkey(x["ad"]) == adkey(c["ad"]) and alike(x["n"], c["n"])) or (B.meters(x["pos"], c["pos"]) <= 40 and B.same_shop(x["n"], c["n"]) == 3))), None)
        if w:
            dup.append((c, {"n": w["n"], "i": w["i"]}, "足す店どうし"))
            continue
        final.append(c)

    # ---- 書き出す ----
    tags, labels, items = [], [], []

    def ti(t):
        if t not in tags:
            tags.append(t)
        return tags.index(t)

    def li(t):
        if t not in labels:
            labels.append(t)
        return labels.index(t)

    def town_of(ad):
        r = ad[3:]
        return next((t for t in sorted(towns, key=len, reverse=True) if r.startswith(t)), "板橋区内")

    for c in final:
        cat = c["s"].split("-")[0]
        tg = ["施設の種類:" + c["ty"]]
        ns = sorted((B.meters(c["pos"], p), nm) for nm, p in stations)
        x = {"i": c["i"], "c": cat, "s": c["s"], "n": c["n"], "t": town_of(c["ad"]), "a": 0, "ad": c["ad"], "y": round(c["pos"][0], 6), "x": round(c["pos"][1], 6)}
        if int(cat) >= 100:
            tg.append("最寄り駅:" + ns[0][1])
            if ns[1][0] <= 800:
                tg.append("最寄り駅:" + ns[1][1])
            if ns[0][0] < 400:
                tg.append("条件:駅近")
            if c["ty"] in ("パン", "和菓子・洋菓子"):
                tg.append("条件:テイクアウト")
            x["sd"] = [ns[0][1], int(round(ns[0][0]))]
        if cat == "30":
            tg.append("観光:ホテル")
        tg.append("条件:個人店")
        if c["pay"]:
            tg.append(PAY_TAG)
        x["f"] = 64 | c["f"]
        x["tg"] = [ti(t) for t in tg]
        x["gq"] = re.sub(r"（.*?）", "", c["n"]) + " " + c["ad"]
        if "lq" in c:
            x["lq"] = c["lq"]
        if c.get("kd"):
            x["kd"] = c["kd"]
        if c["how"] == "isj":
            x["pq"] = "isj"
        elif c["how"] in ("gsi", "yk"):
            x["pq"] = c["how"]  # yk＝医療情報ネットのデータの緯度・経度
        sp = [[li(a), b] for a, b in c.get("sp", []) if b]
        if sp:
            x["sp"] = sp
        items.append(x)
    items.sort(key=lambda o: (int(o["c"]), int(o["s"].split("-")[1]), o["t"], o["n"]))
    cnt = collections.Counter(o["c"] for o in items)
    cats = {"15": {"name": "買い物の店", "short": "買い物の店", "icon": "bag", "color": "#795548", "count": cnt["15"]},
            "16": {"name": "暮らしのサービスの店", "short": "サービスの店", "icon": "wrench", "color": "#455a64", "count": cnt["16"]}}
    out = {"v": 1, "made": TODAY, "areas": ["板橋区"], "cats": cats, "subs": T.SUBS, "labels": labels, "tags": tags, "src": src, "items": items, "on": sorted(on)}
    if not MASTER:
        out["on"] = sorted(on | set(old.get("on", [])))
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))

    ct = collections.Counter(next(tags[t] for t in o["tg"] if tags[t].startswith("施設の種類:"))[6:] for o in items)
    print("shop.json", len(items), "店 ／ 地図にもうある店", len(dup), "／ いたばしPayのタグを付ける地図の店", len(on))
    print("種類", dict(ct.most_common()))
    print("分類", dict(sorted(collections.Counter(o["s"] for o in items).items(), key=lambda kv: [int(z) for z in kv[0].split("-")])))
    print("位置のもと", collections.Counter(c["how"] for c in final))
    if REVIEW:
        print("\n## 気をつける点")
        print("\n".join(warn))
        print("\n## 地図にもうある店")
        for c, o, how in dup:
            print("  %s（%s・%s） → %s（%s・%s）%s" % (c["n"], c["ad"], c["s"], o["n"], o.get("ad", ""), o.get("s") or o.get("c") or o["i"], how))


LN = mod("lifefetch", os.path.join(HERE, "..", "life", "fetch.py"))  # 住所を geocode.json の鍵の形にそろえる
if __name__ == "__main__":
    main()
