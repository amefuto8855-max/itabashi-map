"""公衆トイレの元データ（fetch.py の出力）から、地図用の toilet.json を作る。

  python build.py <元データのフォルダ> <出力ファイル> [地図の場所のデータのフォルダ（d）] [--addr=<addr.tsv.gz>]

toilet.json
  date  作った日
  src   [[区・市, データセットの名前, ページ, ライセンス], ...]
  fix   位置を住所で決めたトイレの数（国土地理院の住所検索を使った数）
  p     [[緯度×1e5, 経度×1e5, 名前, 設備, 使える時間, 出典の番号, 設置位置, 公園のピン], ...]
        設備：1 車いすで使えるトイレ、2 乳幼児用の設備（おむつ替えなど）、4 オストメイト対応
        公園のピン：1 のときは、地図の公園のピンの位置に置いたトイレ（地図では、ピンの左下に添えて出す）
        同じ位置に並ぶトイレ（座標が同じもの）は1つにまとめ、名前をつなげる

公園のトイレは、位置を公園に合わせる
  - 名前が地図の公園（d/*.json の公園・緑地・遊び場）と同じで、同じ区・市にあるトイレは、公園のピンの位置に置く。
    座標が小数3桁まで（約100m単位に丸めてある）の行は、住所の位置（なければ元の座標）から PIN_SNAP m 以内の公園のピン、
    細かい座標の行は、PIN_NEAR m 以内の公園のピン（ピンに重なって隠れるため）
  - 約100m単位の行で、地図に公園のピンがない公園（名前が PARKY に当たるもの）は、
    国土地理院の住所検索で住所が号まで（「43番1号」＝「43-1」）か街区（番）まで一致した位置（公園の住所の位置）に置く
  - そのほか（駅前などの公衆便所）の約100m単位の行は、住所の位置が元の座標から±0.0006度（丸めの幅とほぼ同じ）に入るときだけ使う

座標のまちがいを直す（--addr：国土交通省「位置参照情報」の街区の代表点。addr-src ブランチ）
  - 住所と合わない座標（中央区は39か所に区役所の座標が入っている。港区・江戸川区にも別の場所の座標がある）と、座標のない行は、
    同じ名前の公園のピン → 住所検索で号・番まで合った位置 → 街区の代表点 の順に決める。どれもなければ外す
  - 丁目は合っているが街区の代表点から遠い座標（港区の南麻布三丁目など）は、住所検索が号まで合い、その位置とも離れているときだけ直す
  - 新宿区の一覧は、公園の名前が住所・座標と1行ずれているところがある（「早稲田公園」の行の住所は漱石公園）。住所の公園の名前に直し、
    設備はどちらの公園のものかわからないので書かない
  - 「休止中」と書いてあるトイレは外す。備考に「車椅子使用者用トイレ閉鎖中」「だれでもトイレ閉鎖中」とあれば、車いすの印を外す
"""
import csv
import datetime
import io
import json
import math
import os
import re
import sys
import unicodedata

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "addr"))
import isj  # noqa: E402

# 地図の範囲（23区と、板橋区の隣の市が入る広さ）
BOX = (35.5, 36.0, 139.45, 139.95)
PARKY = re.compile(r"公園|遊園|緑地|緑道|広場|ひろば|庭園|遊び場|森|パ[ー-]ク|植物園")
PIN_SNAP = 250
PIN_NEAR = 40
# 住所の街区の代表点からこれより離れていて、丁目も違う座標は、まちがいとみる（敷地の広い公園は、離れていてもおかしくない）
FAR, FAR_PARK = 200, 350
# 一覧の座標がずれている公園。国土地理院の空中写真で、地図のピンのほうが公園の位置と合うことを確かめたもの
PIN_OK = {"落合公園", "南千住三丁目公園", "町屋六丁目北児童遊園", "荒川小菅緑地公園"}
# 一覧の座標が、公園から50〜100mほどずれているものが多い区（空中写真で見くらべた）。100m単位の座標と同じように、公園のピンに合わせる
ROUGH = {"練馬区", "千代田区"}
STOP = re.compile(r"休止中|閉鎖中|使用中止|利用中止")


def norm(v):
    if v is None:
        return ""
    if isinstance(v, datetime.time):
        return "%d:%02d" % (v.hour, v.minute)
    if isinstance(v, datetime.datetime):
        return "%d:%02d" % (v.hour, v.minute)
    s = unicodedata.normalize("NFKC", str(v))
    return re.sub(r"\s+", " ", s).strip()


def key(v):
    return re.sub(r"[\s_　]+", "", norm(v))


def read_rows(path):
    raw = open(path, "rb").read()
    ext = path.rsplit(".", 1)[-1].lower()
    rows = []
    if ext == "csv":
        txt = None
        for enc in ("utf-8-sig", "cp932", "utf-16"):
            try:
                txt = raw.decode(enc)
                break
            except UnicodeDecodeError:
                continue
        if txt is None:
            txt = raw.decode("utf-8", "replace")
        rows = list(csv.reader(io.StringIO(txt)))
    elif ext == "xlsx":
        import openpyxl
        wb = openpyxl.load_workbook(io.BytesIO(raw), read_only=True, data_only=True)
        for ws in wb.worksheets:
            rows += [list(r) for r in ws.iter_rows(values_only=True)]
    elif ext == "xls":
        import xlrd
        wb = xlrd.open_workbook(file_contents=raw)
        for ws in wb.sheets():
            for i in range(ws.nrows):
                rows.append([ws.cell_value(i, j) for j in range(ws.ncols)])
    for i, r in enumerate(rows[:20]):
        h = [key(c) for c in r]
        if "名称" in h and any("緯度" in c for c in h):
            return h, rows[i + 1:]
    return None, []


def col(h, *names):
    names = [key(n) for n in names]
    for n in names:
        if n in h:
            return h.index(n)
    for n in names:
        for i, c in enumerate(h):
            if c.startswith(n):
                return i
    return None


def cell(r, i):
    return norm(r[i]) if i is not None and i < len(r) else ""


def num(v):
    v = norm(v).replace(",", "")
    try:
        return float(v)
    except ValueError:
        return None


def yes(v):
    v = key(v).lower()
    if not v or v in ("無", "なし", "無し", "×", "-", "0", "false", "no", "n"):
        return False
    if v in ("有", "あり", "有り", "○", "◯", "〇", "●", "true", "yes", "y"):
        return True
    n = num(v)
    return bool(n and n > 0)


def minutes(v):
    s = norm(v)
    n = num(s)
    if n is not None and 0 <= n < 1 and "." in s:
        return int(round(n * 1440))
    m = re.match(r"^(\d{1,2})\s*[:時]\s*(\d{1,2})?", s)
    if not m:
        return None
    return int(m.group(1)) * 60 + int(m.group(2) or 0)


def hours(t0, t1, note):
    a, b = minutes(t0), minutes(t1)
    s = ""
    if a is not None and b is not None:
        if a == b or (a == 0 and b in (1439, 1440)):
            s = "24時間"
        else:
            s = "%d:%02d〜%d:%02d" % (a // 60, a % 60, b // 60, b % 60)
    elif re.search(r"24時間|終日|常時", norm(t0) + norm(t1)):
        s = "24時間"
    note = norm(note)
    if note in ("-", "なし", "無し", "特になし"):
        note = ""
    if note and note not in s:
        s = s + "（" + note + "）" if s else note
    return s[:70]


def dist(a, b):
    dy = (a[0] - b[0]) * 111000
    dx = (a[1] - b[1]) * 111000 * math.cos(math.radians(a[0]))
    return math.hypot(dx, dy)


def lic(d):
    t = d.get("license") or ""
    i = (d.get("license_id") or "").lower()
    rl = (d.get("resource_license") or "").lower()
    if "CC BY" in t.upper() or "cc-by" in i or "表示" in t:
        return "CC BY 4.0" if "4.0" in t + i else "CC BY"
    if "PDL" in t.upper() or rl == "pdl":
        return "PDL1.0"
    return t or rl


def coarse(v):
    s = norm(v)
    return "." not in s or len(s.split(".")[1].rstrip("0")) <= 3


def addr_point(geo, addr, block_ok=False):
    """住所検索の位置。住所が号まで一致したとき（block_ok のときは、街区（番）まで一致したときも）だけ返す。
    住所の終わりの「先」「他」など（その番地の隣・ほか）は外して比べる。"""
    g = geo.get(addr)
    if not g:
        return None
    a, t = re.sub(r"(地先|先|他|外|付近)$", "", key(addr)), key(g[2])
    m = re.match(r"^(.*?)(\d+)番(\d+)号$", t)
    if m and m.group(1) + m.group(2) + "-" + m.group(3) == a:
        return g[0], g[1]
    m = re.match(r"^(.*?)(\d+)番地?$", t)
    if block_ok and m:
        b = m.group(1) + m.group(2)
        if a == b or (a.startswith(b) and a[len(b):len(b) + 1] == "-"):
            return g[0], g[1]
    return None


def fix_addr(muni, addr):
    """住所の書きまちがいを直す：中央区の一覧は、銀座の住所の前に「1-」が付いている（銀座1-5-1-1 → 銀座5-1-1）"""
    if muni == "中央区":
        addr = re.sub(r"銀座1-(\d)-(\d+)-(\d+)", r"銀座\1-\2-\3", addr)
        addr = re.sub(r"新川-(?=9-13)", "新川2-", addr)  # 高橋際。高橋は、亀島橋（新川2-9-1）の1つ南の橋
    addr = re.sub(r"丁目-(?=\d)", "丁目", addr)  # 葛飾区の一覧の「柴又七丁目-7-11」
    return re.sub(r"(\d)\s*(先|地先)?\s*$", r"\1", addr)


def columns(h):
    return {
        "name": col(h, "名称"),
        "addr": col(h, "所在地_連結表記", "所在地_連結標記", "住所", "所在地"),
        "lat": col(h, "緯度"), "lng": col(h, "経度"),
        "pos": col(h, "設置位置"),
        "wheel": col(h, "車椅子使用者用トイレ有無", "車いす使用者用トイレ有無"),
        "bf": col(h, "バリアフリートイレ数", "多機能トイレ数", "だれでもトイレ数"),
        "baby": col(h, "乳幼児用設備設置トイレ有無", "乳幼児用設備有無"),
        "ost": col(h, "オストメイト設置トイレ有無", "オストメイト対応トイレ有無"),
        "t0": col(h, "利用開始時間"), "t1": col(h, "利用終了時間"),
        "tn": col(h, "利用可能時間特記事項"), "note": col(h, "備考"),
    }


def latlng(r, ci):
    lat, lng = num(cell(r, ci["lat"])), num(cell(r, ci["lng"]))
    if lat is None or lng is None:
        return None
    return (lng, lat) if lat > 90 and lng < 90 else (lat, lng)


def far_m(name):
    return FAR_PARK if PARKY.search(key(name)) else FAR


def wrong(rows, ci, muni, table):
    """座標がない行と、座標が住所と合わない行 → {行の番号: (住所の街区か丁目の代表点, 細かさ, 半径, 確かかどうか)}
    確かでない（False）のは、丁目は合っているが街区の代表点から遠い行（広い街区のこともある）"""
    out, same = {}, {}
    if not table or not muni.endswith("区"):
        return out  # 和光市などは地番の住所で、街区の代表点と比べられない
    for i, r in enumerate(rows):
        name, ad, p = cell(r, ci["name"]), fix_addr(muni, cell(r, ci["addr"])), latlng(r, ci)
        if not name or not ad:
            continue
        q = table.find(ad, muni)
        if not q or q[1] == "t":
            continue
        if p is None:
            out[i] = q + (True,)
            continue
        same.setdefault(p, []).append((i, q))
        d = dist(q[0], p)
        k, n = table.near(p), table.parse(ad, muni)
        if d > far_m(name) + (q[2] if q[1] == "c" else 0):
            out[i] = q + (not (k and k[0][:3] == n[:3]),)
    # 5か所より多くの、番地の違うトイレに同じ座標が入っているとき（区役所の座標など）
    for p, l in same.items():
        if len({q[0] for _, q in l}) >= 5:
            out.update({i: q + (True,) for i, q in l if dist(q[0], p) > 60})
    return out


def geo_exact(geo, table, muni, addr):
    """住所検索の位置と細かさ（3＝号まで合った、2＝番（街区）まで）。町・丁目・番が違う結果は使わない"""
    g = geo.get(addr)
    if not g:
        return None
    a, b = table.parse(addr, muni), table.parse(g[2], muni)
    if not a or a != b or a[3] is None:
        return None
    n = re.findall(r"\d+", unicodedata.normalize("NFKC", g[2]))
    m = re.findall(r"\d+", re.sub(r"[一二三四五六七八九十]+丁目", "", unicodedata.normalize("NFKC", addr)))
    return (g[0], g[1]), 3 if n and m and re.search(r"号$", unicodedata.normalize("NFKC", g[2])) and n[-2:] == m[-2:] else 2


def right_name(pins, table, muni, name, ad, p):
    """名前と住所がずれている行（新宿区）：住所に別の公園があれば、その公園のピン"""
    if muni != "新宿区" or not table:
        return None
    a, b, l = table.parse(ad, muni), base_name(name), pins.get(muni, [])
    mine = [x for x in l if x[0] == b]
    if not mine or not a or a[3] is None or any(table.parse(x[4], muni) == a for x in mine):
        return None
    c = [x for x in l if table.parse(x[4], muni) == a and dist((x[1], x[2]), p) <= PIN_SNAP and re.search(r"公園$", x[0])]
    return c[0] if len(c) == 1 else None


def refine(geo, addr, lat, lng):
    g = addr_point(geo, addr)
    if not g or abs(g[0] - lat) > 0.0006 or abs(g[1] - lng) > 0.0006:
        return None
    return g


def park_pins(ddir):
    out = {}
    if not ddir or not os.path.isdir(ddir):
        return out
    for fn in sorted(os.listdir(ddir)):
        if not fn.endswith(".json"):
            continue
        try:
            j = json.load(open(os.path.join(ddir, fn), encoding="utf-8"))
        except Exception:  # noqa: BLE001
            continue
        for it in j.get("items") or []:
            if str(it.get("c")) != "1" or it.get("y") is None or it.get("x") is None:
                continue
            out.setdefault(j.get("area") or "", []).append((key(it.get("n")), float(it["y"]), float(it["x"]), it.get("n"), it.get("ad") or ""))
    return out


def base_name(n):
    n = key(n)
    n = re.sub(r"[（(][^）)]*[）)]", "", n)
    n = re.sub(r"(公衆トイレ|公衆便所|トイレ|便所)\d*$", "", n)
    return re.sub(r"(?<=[園地場])内(?:[東西南北]側)?$", "", n)


def pin_of(pins, muni, name, lat, lng, lim):
    b, best = base_name(name), None
    for k, y, x, _, _ in pins.get(muni, []):
        if k == b:
            d = dist((y, x), (lat, lng))
            if d <= lim and (best is None or d < best[0]):
                best = (d, y, x)
    return best


def pin_addr(pins, table, muni, name, ad):
    """名前も住所の街区も同じ公園のピン（成増北第一公園のように街区が広く、住所の代表点がピンから離れているとき）"""
    a = table.parse(ad, muni) if table else None
    if not a or a[3] is None:
        return None
    c = [x for x in pins.get(muni, []) if x[0] == base_name(name) and table.parse(x[4], muni) == a]
    return (0, c[0][1], c[0][2]) if len(c) == 1 else None


def label(names):
    u = []
    for n in names:
        if n not in u:
            u.append(n)
    if len(u) == 1:
        return u[0] + ("（%dか所）" % len(names) if len(names) > 1 else "")
    parts = [re.match(r"^(.+?)[（(](.+)[）)]$", n) for n in u]
    if all(parts) and len({m.group(1) for m in parts}) == 1:
        return parts[0].group(1) + "（" + "・".join(m.group(2) for m in parts) + "）"
    return "、".join(u)


def main():
    args = [x for x in sys.argv[1:] if not x.startswith("--")]
    src_dir, out = args[0], args[1]
    ap = next((x.split("=", 1)[1] for x in sys.argv if x.startswith("--addr=")), "")
    table = isj.Addr(ap) if ap and os.path.exists(ap) else None
    ds = json.load(open(os.path.join(src_dir, "datasets.json"), encoding="utf-8"))
    gp = os.path.join(src_dir, "geo.json")
    geo = json.load(open(gp, encoding="utf-8")) if os.path.exists(gp) else {}
    pins = park_pins(args[2] if len(args) > 2 else "d")
    pts, src, report = [], [], []
    stat = {"約100m単位": 0, "公園のピン": 0, "公園の住所": 0, "住所（丸めの幅の中）": 0, "座標のまちがい・座標なし→公園のピン": 0, "→住所検索": 0, "→街区": 0, "→外した": 0, "休止中": 0, "名前を直した": 0}
    for d in ds:
        if not d.get("use"):
            report.append("%s「%s」: 地図には使わない（中身を確かめる用）" % (d["muni"], d["title"]))
            continue
        files = [f for f in d["files"] if f["format"] == "csv"] or [f for f in d["files"] if f["format"] != "csv"]
        got, bad = [], {"座標なし": 0, "範囲外": 0, "名前なし": 0}
        for f in files:
            h, rows = read_rows(os.path.join(src_dir, f["file"]))
            if not h:
                report.append("  見出しが見つからない: %s %s" % (d["muni"], f["file"]))
                continue
            ci = columns(h)
            bads = wrong(rows, ci, d["muni"], table)
            for ri, r in enumerate(rows):
                name = cell(r, ci["name"])
                if not name:
                    bad["名前なし"] += 1
                    continue
                if STOP.search(name):
                    stat["休止中"] += 1
                    continue
                p0 = latlng(r, ci)
                if p0 is None and ri not in bads:
                    bad["座標なし"] += 1
                    continue
                lat, lng = p0 or (None, None)
                about = False  # 位置が街区（番）までのおおよそか
                onpin, ad, noinfo = 0, fix_addr(d["muni"], cell(r, ci["addr"])), False
                rn = right_name(pins, table, d["muni"], name, ad, p0) if p0 else None
                if rn:
                    report.append("  名前が住所と合わないので直した: %s %s → %s %s" % (d["muni"], name, rn[3], ad))
                    name, noinfo = rn[3], True
                    stat["名前を直した"] += 1
                q = bads.get(ri)
                if q and not q[3]:
                    # 丁目は合っているとき：同じ名前の公園のピンが住所のところにあるか、住所検索が号まで合って、その位置とも離れているときだけ直す
                    pn, g = pin_of(pins, d["muni"], name, q[0][0], q[0][1], 100), geo_exact(geo, table, d["muni"], ad)
                    if "先" in cell(r, ci["addr"]) or not pn and not (g and g[1] == 3 and dist(g[0], p0) > far_m(name)):
                        q = None  # 「東篠崎2-3先」は河川敷で、街区から離れていてよい
                if q:
                    pn = pin_of(pins, d["muni"], name, q[0][0], q[0][1], PIN_SNAP + (q[2] if q[1] == "c" else 100))
                    g = geo_exact(geo, table, d["muni"], ad)
                    if pn:
                        lat, lng, onpin = pn[1], pn[2], 1
                        stat["座標のまちがい・座標なし→公園のピン"] += 1
                    elif g:
                        lat, lng = g[0]
                        about = g[1] < 3
                        stat["→住所検索"] += 1
                    elif q[1] == "b":
                        lat, lng = q[0]
                        about = True
                        stat["→街区"] += 1
                    else:
                        stat["→外した"] += 1
                        report.append("  位置がわからないので外した: %s %s %s" % (d["muni"], name, ad))
                        continue
                    if p0:
                        report.append("  住所と合わない座標を直した: %s %s %s %dm" % (d["muni"], name, ad, dist(p0, (lat, lng))))
                elif coarse(cell(r, ci["lat"])) and coarse(cell(r, ci["lng"])) or d["muni"] in ROUGH:
                    stat["約100m単位"] += 1
                    ap = addr_point(geo, cell(r, ci["addr"]), bool(PARKY.search(key(name))))
                    ref = ap or (lat, lng)
                    pn = pin_of(pins, d["muni"], name, ref[0], ref[1], PIN_SNAP) or pin_addr(pins, table, d["muni"], name, ad)
                    if pn:
                        lat, lng, onpin = pn[1], pn[2], 1
                        stat["公園のピン"] += 1
                    elif ap and PARKY.search(key(name)):
                        lat, lng = ap
                        stat["公園の住所"] += 1
                    else:
                        ll = refine(geo, cell(r, ci["addr"]), lat, lng)
                        if ll:
                            lat, lng = ll
                            stat["住所（丸めの幅の中）"] += 1
                else:
                    pn = pin_of(pins, d["muni"], name, lat, lng, PIN_NEAR)
                    if not pn:
                        pa = pin_of(pins, d["muni"], name, lat, lng, 450)
                        if pa and base_name(name) in PIN_OK:
                            pn = pa
                            report.append("  公園のピンに合わせた: %s %s %s %dm" % (d["muni"], name, ad, pa[0]))
                        elif pa and pa[0] > 150:
                            report.append("  公園のピンから離れている（大きい公園など。一覧の座標のまま）: %s %s %s %dm" % (d["muni"], name, ad, pa[0]))
                    if pn:
                        lat, lng, onpin = pn[1], pn[2], 1
                        stat["公園のピン"] += 1
                if not (BOX[0] <= lat <= BOX[1] and BOX[2] <= lng <= BOX[3]):
                    bad["範囲外"] += 1
                    continue
                fl = 0
                if (yes(cell(r, ci["wheel"])) or yes(cell(r, ci["bf"]))) and not re.search(r"(車椅子|車いす|だれでも|多機能|バリアフリー).{0,8}(閉鎖|休止|使用不可|使用中止)中?$", cell(r, ci["note"])):
                    fl |= 1
                if yes(cell(r, ci["baby"])):
                    fl |= 2
                if yes(cell(r, ci["ost"])):
                    fl |= 4
                if noinfo:
                    fl = 0
                if about:
                    fl |= 8
                pos = cell(r, ci["pos"])[:40]
                if pos in ("-", "なし") or pos == name:
                    pos = ""
                got.append([lat, lng, name, fl, hours(cell(r, ci["t0"]), cell(r, ci["t1"]), cell(r, ci["tn"])), pos, onpin])
        if not got:
            report.append("%s「%s」: 使える行なし %s" % (d["muni"], d["title"], bad))
            continue
        k = len(src)
        src.append([d["muni"], d["title"], d["page"], lic(d)])
        n0 = len(pts)
        for g in got:
            same = next((p for p in pts if dist(p, g) < 3), None)
            if same:
                same[2].append(g[2])
                same[3] |= g[3]
                if not same[4] and g[4]:
                    same[4] = g[4]
                if g[5] and g[5] not in same[6]:
                    same[6].append(g[5])
                same[7] |= g[6]
                continue
            pts.append([g[0], g[1], [g[2]], g[3], g[4], k, [g[5]] if g[5] else [], g[6]])
        report.append("%s「%s」: %d か所（読んだ行 %d、外した行 %s、ライセンス %s）" % (d["muni"], d["title"], len(pts) - n0, len(got), bad, lic(d)))
    if not pts:
        print("\n".join(report))
        sys.exit("公衆トイレのデータが1件も作れませんでした")
    pts.sort(key=lambda p: (-p[0], p[1]))
    today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime("%Y-%m-%d")
    obj = {"date": today, "src": src, "fix": stat["公園の住所"] + stat["住所（丸めの幅の中）"] + stat["→住所検索"], "blk": stat["→街区"],
           "p": [[int(round(p[0] * 1e5)), int(round(p[1] * 1e5)), label(p[2]), p[3], p[4], p[5], "・".join(p[6])[:40], p[7]] for p in pts]}
    with open(out, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    print("\n".join(report))
    print("位置の決め方", stat, "／公園のピンに添えた印", sum(1 for p in pts if p[7]))
    print("全部で", len(pts), "か所。車いす", sum(1 for p in pts if p[3] & 1), "乳幼児", sum(1 for p in pts if p[3] & 2),
          "オストメイト", sum(1 for p in pts if p[3] & 4), "時間あり", sum(1 for p in pts if p[4]))


if __name__ == "__main__":
    main()
