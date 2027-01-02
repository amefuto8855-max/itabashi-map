"""地図のデータ（data.json と kanko.json）を、区（市）ごとのファイルに分ける

使い方: python split.py <data.json> <kanko.json> <出力フォルダ> [元データのフォルダ（町名の控えを置く）]

出力（出力フォルダの中）:
  idx.json          … 全体の情報。分類・タグなどの一覧、区ごとのファイル・件数・範囲・町名、観光の目的の情報、件数
  q.json            … 検索と共有リンクに使う目次（場所ごとの id・区・名前など）
  d/<区のコード>.json … 区ごとの場所

町名は、住所から取る。住所から取れない場所は、国土地理院の逆ジオコーダで調べる（元データのフォルダを渡したときだけ。
調べた結果は towns.json に控え、次の回はまだ調べていない場所だけを調べる）。
"""
import json
import math
import os
import re
import sys
from collections import Counter
import time
import unicodedata
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import clean  # noqa: E402  住所と町名の書き方をそろえる
import fit  # noqa: E402  目的別と条件の印を、場所の記載に合わせる
import pub as kousetsu  # noqa: E402  公共施設の表を重ねる
import itb as itabashi  # noqa: E402  板橋区の場所に情報を足す
import near as nst  # noqa: E402  最寄り駅
import words  # noqa: E402  説明の言葉の目次

DATA, KANKO, OUT = sys.argv[1:4]
RAW = sys.argv[4] if len(sys.argv) > 4 else ""
UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
LW_MIN = 15  # 出かけるの「主な場所」を、どの区にもこの数以上にする
PREV = "https://raw.githubusercontent.com/amefuto8855-max/itabashi-map/kanko-src/towns.json"
REV = "https://mreversegeocoder.gsi.go.jp/reverse-geocoder/LonLatToAddress?lat=%.6f&lon=%.6f"

# 区（市）のコード（全国地方公共団体コードの上5けた）。並びは、板橋区のあとに23区の順、そのあと周辺の市
CODES = {
    "板橋区": "13119",
    "千代田区": "13101", "中央区": "13102", "港区": "13103", "新宿区": "13104", "文京区": "13105", "台東区": "13106", "墨田区": "13107",
    "江東区": "13108", "品川区": "13109", "目黒区": "13110", "大田区": "13111", "世田谷区": "13112", "渋谷区": "13113", "中野区": "13114",
    "杉並区": "13115", "豊島区": "13116", "北区": "13117", "荒川区": "13118", "練馬区": "13120", "足立区": "13121", "葛飾区": "13122",
    "江戸川区": "13123",
    "川口市": "11203", "戸田市": "11224", "蕨市": "11223", "和光市": "11229", "朝霞市": "11227", "新座市": "11230",
}
ORDER = list(CODES)
SPLIT2 = ["13119"]  # 飲食店と、ほかの場所に分けたファイルも作る区


def load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "")


def meters(y1, x1, y2, x2):
    """2点の直線距離（m）"""
    p1, p2 = math.radians(y1), math.radians(y2)
    h = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(x2 - x1) / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))


KANSUJI = "〇一二三四五六七八九十"


def town_name(s):
    """「九段北三丁目」「高島平1丁目」「大字下戸田」などから、町名だけを取り出す"""
    s = nfkc(s).strip()
    s = re.sub(r"^大字", "", s)
    s = re.sub(r"[" + KANSUJI + r"\d]+丁目$", "", s)
    s = re.sub(r"[\d\-]+$", "", s)
    return s.strip()


def town_from_addr(ad, area):
    """郵便番号の一覧に町名がない市・町・村の住所から、町名を取り出す"""
    a = re.sub(r"^東京都|^埼玉県", "", nfkc(ad)).strip()
    if not a.startswith(area):
        return ""
    a = a[len(area):]
    m = re.match(r"([^\d\-‐－ 　\[\]（）()、,]+?)(?:[" + KANSUJI + r"]+丁目|\d|$)", a)
    t = town_name(m.group(1)) if m else ""
    return t if 1 <= len(t) <= 12 else ""


def get_json(url, timeout=30):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


# ---- 説明文から、閉館・休館中の施設を見つける ----
GONE_CATS = {"5", "6", "23", "24", "26", "27"}
RE_GONE_LD = re.compile(r"にあった|かつて.{0,30}(あった|存在した)|[（(]\d{4}\s*[-–〜]\s*\d{4}[）)]")
RE_GONE_D = re.compile(r"^[^。]*(にあった|に所在していた|に存在した|かつて[^。]{0,60}(あった|存在した|設けていた|していた))")
RE_SHUT = re.compile(r"閉館|閉園|閉店|営業を終了|解体され")
RE_REST = re.compile(r"(から|より)(臨時)?休館して(いる|おり)")
RE_BACK = re.compile(r"再開した|再開館した|再開している|リニューアルオープン|再オープン|開館した|新設され|移転し")
RE_YET = re.compile(r"未定|見通し|予定")


def gone_status(o, d):
    """閉館した施設は「閉館」、休館が続いている施設は「休館中」、それ以外は空の文字列"""
    if str(o.get("c")) not in GONE_CATS:
        return ""
    if RE_GONE_LD.search(o.get("ld") or "") or RE_GONE_D.search(d):
        return "閉館"
    # 閉館の話が出ても、ウィキデータの説明が「〜にある」のときは見ない（移って開いている施設があるため）
    m = RE_SHUT.search(d)
    if m and not RE_BACK.search(d[m.end():]) and "にある" not in (o.get("ld") or ""):
        return "閉館"
    m = RE_REST.search(d)
    if m:
        rest = d[m.end():]
        if not RE_BACK.search(rest) or RE_YET.search(rest):
            return "休館中"
    return ""


def osu_lib(why):
    """代表する図書館の説明から、カードのひとこと（15文字まで）と説明を作る"""
    w = why.strip().rstrip("。")
    m = re.match(r"^(.{1,6}?[区市町村])の図書館の(中央館|本館)です$", w) or re.match(r"^(.{1,6}?[区市町村])立図書館の(中央館|本館)です$", w)
    if m:
        return m.group(1) + "の図書館の" + m.group(2), ""
    m = re.match(r"^(.{1,7}?[区市町村])を代表する図書館です$", w)
    if m:
        return m.group(1) + "を代表する図書館", ""
    for key, h in (("22:00まで", "平日は22時まで開いている"), ("赤レンガ倉庫", "赤レンガ倉庫の中央図書館"), ("カフェもある", "カフェもある中央図書館"),
                   ("いちばん大きい館", "区立でいちばん大きい図書館"), ("和光市本町", "和光市本町の市立図書館"), ("郷土博物館", "3階に郷土博物館がある")):
        if key in w:
            return h, w
    return re.sub(r"です$", "", w)[:15], ""


def themes(TH, rows, osu_c, get, items, areas, tags, pos5, osu_st, km):
    """目的のカードのデータ：pl＝場所（おすすめの一覧にある場所は、違うところだけ）、it＝目的。書きまちがいと、閉まった場所をここで見つける"""
    at = {r[0]: r for r in rows}
    pl, out, bad = {}, [], 0

    def wide(t):
        return sum(0.5 if ord(ch) < 0x2000 else 1 for ch in t)

    def shut(o):
        return bool(o.get("st") and o["st"] != "一部休止")
    for t in TH["th"]:
        if wide(t["n"]) > 14.5 or wide(t["s"]) > 75:
            print("目的のカード：長すぎる文", t["k"], wide(t["n"]), wide(t["s"]))
            bad += 1
        q = {k: t[k] for k in ("k", "n", "m", "q", "s", "p", "pl", "h", "ck", "ct", "nt", "of", "kd", "al", "ol", "ic", "tk") if t.get(k)}
        if t.get("it"):
            lst = []
            for e in t["it"]:
                o = get(e[0])
                if not o or not isinstance(o.get("y"), (int, float)) or shut(o):
                    print("目的のカード：出せない場所", t["k"], e[0], e[1] or (o or {}).get("n"), (o or {}).get("st") or "データか位置がない")
                    bad += 1
                    continue
                iid = o["i"]
                if wide(e[2]) > 30:
                    print("目的のカード：長すぎるひとこと", t["k"], iid, e[2])
                    bad += 1
                c = e[3] if len(e) > 3 else osu_c.get(iid)
                x = [[int(r[0].replace("-", "")), int(r[1].replace("-", ""))] for r in o.get("wh", []) if r[2] and r[2] != "一部休止"]
                if x:
                    c = dict(c or {})
                    c["x"] = [r for r in c.get("x", []) if r not in x] + x
                r = at.get(iid)
                name = e[1] or (r[1] if r else re.sub(r"（[^）]*）", "", o["n"]).strip() or o["n"])
                w = [name, areas[o["a"]], o["c"], pos5(o["y"]), pos5(o["x"]), 0 if c is None else c, osu_st(o)]
                if iid in pl and (pl[iid][5] != w[5] or (e[1] and pl[iid][0] != w[0])):
                    if c is None:
                        w[5] = pl[iid][5]
                    elif pl[iid][5] != 0 and pl[iid][5] != w[5]:
                        print("目的のカード：休みの書き方が目的で違う場所", t["k"], iid, o["n"], pl[iid][5], w[5])
                        bad += 1
                    if not e[1]:
                        w[0] = pl[iid][0]
                pl[iid] = w
                lst.append([iid, e[2]])
            q["i"] = lst
            n = len(lst)
        else:
            r, ids = t.get("r"), t.get("ids")
            if ids:
                for i in ids:
                    if not get(i) or not isinstance(get(i).get("y"), (int, float)):
                        print("目的のカード：場所が見つかりません", t["k"], i)
                        bad += 1
                hit = [get(i) for i in ids if get(i) and isinstance(get(i).get("y"), (int, float))]
                q["ids"] = [o["i"] for o in hit]
            else:
                want = [tags.index(g) if g in tags else -1 for g in r.get("tg", [])]
                hit = [o for o in items if isinstance(o.get("y"), (int, float)) and not o.get("sa") and (t["m"] != "food" or int(o["c"]) >= 100) and all(g in o["tg"] for g in want)
                       and (not r.get("c") or o["c"] in r["c"]) and (not r.get("ar") or areas[o["a"]] in r["ar"])
                       and (not r.get("nm") or re.search(r["nm"], o["n"])) and (not r.get("xn") or not re.search(r["xn"], o["n"]))]
                q["r"] = r
            q["a"] = sorted({areas[o["a"]] for o in hit})
            q["c"] = n = len(hit)
        if n < 3:
            print("目的のカード：場所が3か所に足りないので出しません", t["k"], n)
            bad += 1
            continue
        out.append(q)
    # おすすめの一覧（rows）にある場所は、名前と休みが同じなら書かない。
    # 写真は、おすすめの一覧に写真のある場所がない目的だけに2枚まで入れる（ほかの写真は、kanko_more.json を読み終えてから地図の側で足す）
    keep, need = {}, set()
    for q in out:
        v = [i for i, _ in q.get("i", [])]
        if not any(i in at and at[i][9] for i in v):
            need |= set([i for i in v if (km.get(i) or {}).get("p")][:2])
    for iid, w in pl.items():
        r = at.get(iid)
        p = (km.get(iid) or {}).get("p") if iid in need else None
        if r:
            d = [w[0] if w[0] != r[1] else 0, w[5] if w[5] != r[10] else -1]
            if d != [0, -1]:
                keep[iid] = d
        else:
            keep[iid] = w + ([p] if p else [])
    print("目的のカード", len(out), "場所", len(pl), "（一覧にない場所", sum(1 for w in keep.values() if len(w) > 2), "）気になる点", bad)
    return {"pl": keep, "it": out}


def sss_list(SS, get, areas, pos5, osu_st, km):
    """SSSランクの場所（sss.json）：[ID, 名前, 区, 分類, 緯度, 経度, 休みの決まり, 駅, 写真, 分類の番号, 値打ち, 理由, 費用, 使える人, はじめ方]"""
    out, bad = [], 0
    for e in SS["it"]:
        o = get(e[0])
        if not o or not isinstance(o.get("y"), (int, float)) or (o.get("st") and o["st"] != "一部休止"):
            print("SSS：出せない場所", e[0], (o or {}).get("n"), (o or {}).get("st") or "データか位置がない")
            bad += 1
            continue
        c = e[7]
        x = [[int(r[0].replace("-", "")), int(r[1].replace("-", ""))] for r in o.get("wh", []) if r[2] and r[2] != "一部休止"]
        if x:
            c = dict(c or {})
            c["x"] = c.get("x", []) + x
        name = re.sub(r"（[^）]*）", "", o["n"]).strip() or o["n"]
        out.append([o["i"], name, areas[o["a"]], o["c"], pos5(o["y"]), pos5(o["x"]), 0 if c is None else c, osu_st(o), (km.get(o["i"]) or {}).get("p") or 0, e[1], e[2], e[3], e[4], e[5], e[6]])
    print("SSSの場所", len(out), "気になる点", bad)
    return {"ck": SS["ck"], "g": SS["g"], "it": out}


def landmarks(LM, get, areas, pos5):
    """ランドマーク（landmark.json）→ lm.json：ic 絵、w 横幅のせまい絵、it [絵, 名前, 緯度, 経度, 段, ID, 区か市]"""
    out = []
    for e in LM["it"]:
        k, n, iid, t = e[:4]
        if iid:
            o = get(iid)
            if not o or not isinstance(o.get("y"), (int, float)):
                print("ランドマーク：場所が見つかりません", iid, n)
                continue
            out.append([k, n, pos5(o["y"]), pos5(o["x"]), t, o["i"], areas[o["a"]]])
        else:
            out.append([k, n, pos5(e[4][0]), pos5(e[4][1]), t, "", e[4][2]])
        if k not in LM["ic"]:
            print("ランドマーク：絵がありません", k, n)
    print("ランドマーク", len(out))
    return {"v": LM["v"], "w": LM["w"], "ic": LM["ic"], "it": out}


def main():
    D, K = load(DATA), load(KANKO)
    M = D["meta"]

    root = os.path.dirname(os.path.abspath(DATA))
    TOWNS = clean.Towns(os.path.join(root, "zip.json"))
    # ---- 直しの表（fix.json。書き方はファイルの note） ----
    fx_p, kf_p = os.path.join(HERE, "fix.json"), os.path.join(os.path.dirname(HERE), "kanko", "fix.json")
    FX = load(fx_p) if os.path.exists(fx_p) else {}
    KF = load(kf_p) if os.path.exists(kf_p) else {}
    AL = {k: v for k, v in {**KF.get("same", {}), **KF.get("drop", {}), **KF.get("join", {}), **FX.get("al", {})}.items() if v}

    # ---- 一覧（分類・タグ・項目名）を、観光スポットの分も入れた形にする ----
    # 駅の名前の書き方は、鉄道会社の書き方にそろえる（雑司ヶ谷 → 雑司が谷）
    offi = {nst.key(t): t for t in nst.OFFICIAL}
    areas, tags, labels = list(M["areas"]), [
        "最寄り駅:" + offi.get(nst.key(t[5:]), t[5:]) if t.startswith("最寄り駅:") else t for t in M["tags"]], list(M["labels"])
    if len(set(tags)) != len(tags):
        sys.exit("タグの名前が重なっています")
    ai = {v: i for i, v in enumerate(areas)}
    ti = {v: i for i, v in enumerate(tags)}
    li = {v: i for i, v in enumerate(labels)}

    def idx(m, arr, v):
        if v not in m:
            m[v] = len(arr)
            arr.append(v)
        return m[v]

    a_map = [idx(ai, areas, v) for v in K.get("areas", [])]
    t_map = [idx(ti, tags, v) for v in K.get("tags", [])]
    l_map = [idx(li, labels, v) for v in K.get("labels", [])]
    cats = dict(M["cats"])
    for c, v in K.get("cats", {}).items():
        cats.setdefault(c, v)
    facets = list(M["facets"])
    for f in K.get("facets", []):
        if not any(g[0] == f[0] for g in facets):
            facets.append(f)

    # Googleマップの口コミの件数（rv）は、地図のデータに入れない
    items = [{k: v for k, v in o.items() if k != "rv"} for o in D["items"]]
    by_id = {o["i"]: o for o in items}

    def get(iid):
        """ID から場所を引く（まとめた場所・ID が変わった場所は、今の場所）"""
        for _ in range(5):
            if iid in by_id or iid not in AL:
                break
            iid = AL[iid]
        return by_id.get(iid)
    for s in K.get("same", []):
        o = by_id.get(s[0])
        if o:
            for k in s[1]:
                t = t_map[k]
                if t not in o["tg"]:
                    o["tg"].append(t)
    for o in K.get("items", []):
        if o["i"] in by_id:
            continue
        x = dict(o)
        x["a"] = a_map[o["a"]]
        x["tg"] = [t_map[k] for k in o["tg"]]
        x["sp"] = [[l_map[s[0]], s[1]] for s in o.get("sp", [])]
        x["kk"] = 1
        # 検索用の別の名前に付いている「(休館~R7年度予定)」のような古い添え書きは除く
        if re.search(r"[(（][^()（）]*(?:休館|閉館|休止|予定|工事)[^()（）]*[)）]", x.get("k", "")):
            x["k"] = "・".join(dict.fromkeys(re.sub(r"\s*[(（][^()（）]*(?:休館|閉館|休止|予定|工事)[^()（）]*[)）]", "", w).strip() for w in x["k"].split("・")))
        items.append(x)
        by_id[x["i"]] = x

    # ---- 足したデータ：暮らすの美容・マッサージと銭湯・サウナ（life.json、tools/life/build.py）と、
    #      区・市・町・村を代表する図書館（libs.json、tools/libs/build.py）と、
    #      いたばしPayの加盟店のうち地図の分類に入る店（pay.json、tools/pay/build.py）と、
    #      22区のオープンデータの公園・児童館・図書館・スポーツ施設・集会施設など（ku.json、tools/ku/build.py）と、
    #      板橋区の個人経営の店（shop.json、tools/shop/build.py）と、孤独のグルメ出演店（kodoku.json、tools/kodoku/build.py）と、
    #      まとめて増やした公園・スーパー・薬局・郵便局・病院・お出かけ先など（more.json、tools/more/build.py） ----
    subs = dict(M.get("subs", {}))
    src_all, ext_codes, ext_picks = [], {}, []
    for fn, label in (("life.json", "美容・マッサージと銭湯・サウナ"), ("libs.json", "区・市・町・村を代表する図書館"),
                      ("pay.json", "いたばしPayの加盟店から足した店"), ("ku.json", "22区のオープンデータの施設"),
                      ("wifi.json", "Wi-Fi・電源が使えるチェーン店"), ("shop.json", "板橋区の個人経営の店"), ("kodoku.json", "孤独のグルメ出演店"),
                      ("more.json", "まとめて増やした場所")):
        ep = os.path.join(os.path.dirname(os.path.abspath(DATA)), fn)
        E = load(ep) if os.path.exists(ep) else {}
        a_map = [idx(ai, areas, v) for v in E.get("areas", [])]
        t_map = [idx(ti, tags, v) for v in E.get("tags", [])]
        l_map = [idx(li, labels, v) for v in E.get("labels", [])]
        for c, v in E.get("cats", {}).items():
            cats[c] = v
        subs.update(E.get("subs", {}))
        ext_codes.update(E.get("codes", {}))
        for f in E.get("facets", []):
            if not any(g[0] == f[0] for g in facets):
                facets.append(f)
        for v in E.get("areas", []):
            if v not in ORDER:
                ORDER.append(v)
        off, n = len(src_all), 0
        src_all += E.get("src", [])
        for o in E.get("items", []):
            if o["i"] in by_id:
                continue
            x = dict(o)
            x["a"] = a_map[o["a"]]
            x["tg"] = [t_map[k] for k in o.get("tg", [])]
            if o.get("sp"):
                x["sp"] = [[l_map[r[0]], r[1]] for r in o["sp"]]
            if isinstance(o.get("lq"), int):
                x["lq"] = o["lq"] + off
            items.append(x)
            by_id[x["i"]] = x
            n += 1
        if E.get("pick"):
            ext_picks.append(E["pick"])
        print(label, n)
        # pay.json の on：地図にすでにある、いたばしPayの加盟店。足した店と同じ「支払い:いたばしPay」のタグを付ける
        if E.get("on"):
            tp, n_on = idx(ti, tags, "支払い:いたばしPay"), 0
            for iid in E["on"]:
                o = get(iid)
                if o is not None and tp not in o.get("tg", []):
                    o["tg"] = list(o.get("tg", [])) + [tp]
                    n_on += 1
            print("  いたばしPayのタグを付けた地図の店", n_on, "／", len(E["on"]))
        # wifi.json の tagon：地図にすでにある店に足すタグ（チェーンの公式の店舗検索で確かめた、Wi-Fi・電源）。地図の項目の ID → タグの名前
        if E.get("tagon"):
            n_on = 0
            for iid, names in E["tagon"].items():
                o = get(iid)
                if o is None:
                    continue
                for nm in names:
                    t = idx(ti, tags, nm)
                    if t not in o.get("tg", []):
                        o["tg"] = list(o.get("tg", [])) + [t]
                n_on += 1
            print("  タグを足した、もうある場所", n_on, "／", len(E["tagon"]))
        # kodoku.json の put：地図にすでにある店に足す、タグ（tg）と、ほかの項目（kg＝登場した回など）
        for iid, e in E.get("put", {}).items():
            o = get(iid)
            if o is None:
                print("  タグを足す店が見つかりません", iid)
                continue
            for k, v in e.items():
                if k == "tg":
                    o["tg"] = list(o.get("tg", [])) + [t for t in (idx(ti, tags, nm) for nm in v) if t not in o.get("tg", [])]
                elif v:
                    o[k] = v

    here = os.path.dirname(os.path.abspath(__file__))
    # ---- 足した場所（add.json）：地図にまだなかった場所。区・タグ・項目名は名前で書く ----
    add_p = os.path.join(here, "add.json")
    if os.path.exists(add_p):
        subs.update(load(add_p).get("subs", {}))
    n_add = 0
    for e in (load(add_p).get("items", []) if os.path.exists(add_p) else []):
        if e["i"] in by_id:
            print("足す場所が、もうあります", e["i"])
            continue
        x = {k: v for k, v in e.items() if k not in ("a", "tg", "sp")}
        x["a"] = idx(ai, areas, e["a"])
        x["tg"] = [idx(ti, tags, t) for t in e.get("tg", [])]
        x["sp"] = [[idx(li, labels, lab), txt] for lab, txt in e.get("sp", [])]
        items.append(x)
        by_id[x["i"]] = x
        n_add += 1
    print("足した場所", n_add)
    # ---- 公共施設の表（pub.json）：まだ地図になかった施設を足す ----
    PB = kousetsu.load()
    pb_maps = (ai, areas, ti, tags, li, labels)
    kousetsu.add(PB, items, by_id, idx, pb_maps)
    # ---- 東京23区の豆知識に合わせて足した場所（tools/mame/pins.json の add）。書き方は add.json と同じ ----
    mm_p = os.path.join(os.path.dirname(here), "mame", "pins.json")
    MM = load(mm_p) if os.path.exists(mm_p) else {}
    n_mm = 0
    for e in MM.get("add", []):
        if e["i"] in by_id:
            print("足す場所が、もうあります", e["i"])
            continue
        x = {k: v for k, v in e.items() if k not in ("a", "tg", "sp")}
        x["a"] = idx(ai, areas, e["a"])
        x["tg"] = [idx(ti, tags, t) for t in e.get("tg", [])]
        x["sp"] = [[idx(li, labels, lab), txt] for lab, txt in e.get("sp", [])]
        items.append(x)
        by_id[x["i"]] = x
        n_mm += 1
    if n_mm:
        cats.setdefault("29", {"name": "買い物の場所", "short": "買い物", "icon": "bag", "color": "#00838f"})
        cats.setdefault("30", {"name": "ホテル・旅館", "short": "ホテル", "icon": "bed", "color": "#1565c0"})
        subs.update({"29-1": "商業施設・百貨店", "29-2": "老舗の店", "30-1": "ホテル・旅館"})
    print("豆知識に合わせて足した場所", n_mm)
    # ---- 直しの表（fix.json）：区・住所・名前などの直し。消す場所は、いちばん最後に消す（ほかの表の ID を、今の場所に引き継ぐため） ----
    n_fx = 0
    for iid, e in FX.get("set", {}).items():
        o = by_id.get(iid)
        if not o:
            print("直しの表の場所が見つかりません", iid)
            continue
        for k, v in e.items():
            if k == "a":
                old = areas[o["a"]]
                o["a"] = idx(ai, areas, v)
                tx, tn = ti.get("エリア:" + old), "エリア:" + v
                if tx is not None and tx in o.get("tg", []):
                    o["tg"] = [idx(ti, tags, tn) if t == tx else t for t in o["tg"]]
            elif k == "tg+":
                o["tg"] = list(o.get("tg", [])) + [t for t in (idx(ti, tags, nm) for nm in v) if t not in o.get("tg", [])]
            elif k == "tg-":
                ng = {ti.get(nm) for nm in v}
                o["tg"] = [t for t in o.get("tg", []) if t not in ng]
            elif k == "sp":
                # もとの行がある項目は、同じ場所で差し替える。空の文字は、行を消す
                new = {idx(li, labels, lab): txt for lab, txt in v}
                old = [r[0] for r in o.get("sp", [])]
                o["sp"] = [[r[0], new.get(r[0], r[1])] for r in o.get("sp", [])] + [[lab, txt] for lab, txt in new.items() if lab not in old]
                o["sp"] = sorted((r for r in o["sp"] if r[1]), key=lambda r: r[0] != li.get("できること"))
            elif k == "un+":  # 「確認できていない項目」に足す
                o["un"] = list(o.get("un", [])) + [x for x in (idx(li, labels, nm) for nm in v) if x not in o.get("un", [])]
            elif v is None:
                o.pop(k, None)
            else:
                o[k] = v
        if {"a", "ad", "n"} & set(e) and "gq" not in e:
            o["gq"] = (o["n"] + " " + (o.get("ad") or "東京都" + areas[o["a"]])).strip()
        n_fx += 1
    # 今の公式ページの住所（url.json）。もとのデータの住所が古い・ない場所に使う
    up = os.path.join(here, "url.json")
    n_u = 0
    for iid, u in (load(up).get("u", {}) if os.path.exists(up) else {}).items():
        o = get(iid)
        if not o:
            print("公式ページを付ける場所が見つかりません", iid)
            continue
        if o.get("u") != u:
            o["u"] = u
            n_u += 1
    print("公式ページの住所を直した場所", n_u)
    for iid, k in FX.get("dk", {}).items():
        o, w = by_id.get(iid), get(k)
        if o and w:
            o["dk"] = w["i"]
        else:
            print("直しの表の場所が見つかりません（dk）", iid, k)
    print("直しの表で直した場所", n_fx, "／同じ場所の観光スポットを付けた施設", len(FX.get("dk", {})))
    for iid, us in FX.get("so", {}).items():
        o = get(iid)
        if o:
            o["so"] = us + [u for u in o.get("so", []) if u not in us]
        else:
            print("直しの表の場所が見つかりません（so）", iid)
    # ---- 住所の書き方をそろえる ----
    n_ad = 0
    for o in items:
        ad = clean.addr(o.get("ad"), areas[o["a"]], TOWNS)
        nm = re.sub(r"[ 　]", "", nfkc(o["n"]))
        m = re.match(r"^(.*[\d）])\s*([^\d）]+(?:（[^）]*）)?)$", ad)
        if m and re.sub(r"[ 　]", "", nfkc(m.group(2))) == nm:
            ad = m.group(1).strip()  # 住所の終わりに、その場所の名前がもう一度書いてあるもの
        elif " " in ad and len(nm) >= 4:
            # 「恵林マンション1F やきとりひなもも」のように、建物の名前のあとにその場所の名前があるもの
            h, b = ad.split(" ", 1)
            nb = re.sub(r"(?:店舗|ボロ市通りの)?\s*" + r"\s*".join(re.escape(c) for c in nm) + r"(?:店)?$", "", nfkc(b)).strip()
            if nb != nfkc(b).strip():
                ad = (h + " " + nb).strip()
        if ad != (o.get("ad") or ""):
            o["ad"] = ad
            n_ad += 1
    print("住所の書き方をそろえた場所", n_ad)
    # ---- 出かけるの場所と同じ場所の、区の施設（dk）の住所と説明を使う ----
    # 住所がない観光スポットには施設の住所を書き、説明が「東京都港区の公園」だけのときは施設の説明にする（出典は lq で、区のデータも書く）
    n_tw = 0
    for o in items:
        w = by_id.get(o.get("dk"))
        if not w or w["a"] != o["a"] or not isinstance(o.get("lq"), int):
            continue
        ch = False
        if not re.search(r"\d", w.get("ad") or "") and re.search(r"\d", o.get("ad") or ""):
            w["ad"], ch = o["ad"], True
        if len(o.get("ld") or "") >= 40 and re.fullmatch(r"(?:東京都)?.{0,12}(?:の|にある)(?:区立|海上|都立)?公園|", w.get("ld") or ""):
            w["ld"], ch = o["ld"], True
        if ch:
            w["lq"] = o["lq"]
            n_tw += 1
    for o in items:
        if re.match(r"日本の東京都", o.get("ld") or ""):
            o["ld"] = o["ld"][3:]
    print("同じ場所の施設の住所・説明を使った観光スポット", n_tw)
    # ---- 上書き（extra.json）：公式ページで調べた時間・休み・料金・最寄駅など。項目名で書く ----
    ex_p = os.path.join(here, "extra.json")
    n_ex = 0
    # 上書きした場所は、行を見る順に並べ直す（ない項目名は「補足」の手前）
    order = ["見学", "できること", "時間", "営業時間", "休み", "時間・休み", "料金", "割引", "予約", "注意", "最寄駅", "バス", "駐車場", "駐輪場",
             "支払い", "利用条件", "持ち物", "季節", "行事", "子連れ", "バリアフリー", "飲食", "学習席・PC・Wi-Fi", "無料Wi-Fi", "文化財", "運営", "補足", "所在地"]
    rank = {}
    for n, lab in enumerate(order):
        if lab in li:
            rank[li[lab]] = n
    for iid, e in (load(ex_p).get("items", {}) if os.path.exists(ex_p) else {}).items():
        o = get(iid)
        if not o:
            print("上書きする場所が見つかりません", iid)
            continue
        new = [[idx(li, labels, lab), txt] for lab, txt in e.get("sp", [])]
        drop = {r[0] for r in new}
        if drop & {li.get("時間"), li.get("休み")}:
            drop.add(li.get("時間・休み"))  # 「時間」「休み」を書いたら、まとめ書きの古い行は外す
        for lab in e.get("drop", []):
            drop.add(li.get(lab))
        rows = [r for r in o.get("sp", []) if r[0] not in drop] + new
        rows.sort(key=lambda r: rank.get(r[0], rank.get(li.get("補足"), 90) - 0.5))
        o["sp"] = rows
        if o.get("un"):
            o["un"] = [k for k in o["un"] if k not in drop]
            if not o["un"]:
                del o["un"]
        for k in ("so", "no"):
            if e.get(k):
                o[k] = e[k] + [x for x in o.get(k, []) if x not in e[k]]
        for k in ("ck", "ld", "u", "ul", "st"):
            if e.get(k):
                o[k] = e[k]
        n_ex += 1
    print("上書きした場所", n_ex)
    # ---- 公共施設の表（pub.json）：もうある施設に、電話・時間・休みなどの項目を足す ----
    kousetsu.put(PB, get, idx, pb_maps)
    # ---- 東京23区の豆知識（tools/mame/pins.json の on）：もうあるピンに、足りない行（最寄駅・2023年5月の案内）・タグと、
    #      豆知識の印（mk）・行事の月（em）・検索の言葉（sk）を足す。豆知識の文は mame.json にある ----
    n_on = 0
    if MM:
        rank[idx(li, labels, "2023年5月の案内")] = rank.get(li.get("料金"), 5) + 0.5
    for iid, e in MM.get("on", {}).items():
        o = get(iid)
        if not o:
            print("豆知識を足す場所が見つかりません", iid)
            continue
        have = {r[0] for r in o.get("sp", [])}
        # 直しの表で消した行（空の文字）は、足し直さない
        off = {lab for lab, txt in FX.get("set", {}).get(iid, {}).get("sp", []) if not txt}
        new = [[idx(li, labels, lab), txt] for lab, txt in e.get("sp", []) if lab not in off]
        new = [r for r in new if r[0] not in have]
        if new:
            o["sp"] = list(o.get("sp", [])) + new
            o["sp"].sort(key=lambda r: rank.get(r[0], rank.get(li.get("補足"), 90) - 0.5))
        for nm in e.get("tg", []):
            t = idx(ti, tags, nm)
            if t not in o.get("tg", []):
                o["tg"] = list(o.get("tg", [])) + [t]
        for k in ("mk", "em", "sk", "dk"):
            if e.get(k):
                o[k] = e[k]
        ut = {ti.get(nm) for nm in e.get("untag", [])}
        if ut:
            o["tg"] = [t for t in o.get("tg", []) if t not in ut]
        for k, v in (e.get("set") or {}).items():
            o[k] = idx(ai, areas, v) if k == "a" else v
        for k in e.get("del", []):
            o.pop(k, None)
        if e.get("pos"):
            o["y"], o["x"] = e["pos"]
            o["f"] = (o.get("f") or 0) | 1
            o["pq"] = "st"  # 最寄駅の位置から決めた、おおよその位置
        n_on += 1
    print("豆知識を足した、もうある場所", n_on)
    # ---- 閉館・休館中の施設：ウィキペディアの説明の冒頭とウィキデータの説明から見つけて、状態（st）に書く ----
    # 博物館・動物園・展望台・遊園地などの施設だけ（寺社・史跡・庭園・名所は、建物が閉まっていても外から見られるので見ない）
    # 上書き（extra.json）で状態を書いた場所は、そのまま
    km_g = {}
    for cand in (os.path.join(OUT, "kanko_more.json"), os.path.join(os.path.dirname(os.path.abspath(KANKO)), "kanko_more.json")):
        if os.path.exists(cand):
            km_g = load(cand).get("items", {})
            break
    n_gone = 0
    for o in items:
        if o.get("st"):
            continue
        st = gone_status(o, (km_g.get(o["i"]) or {}).get("d") or "")
        if st:
            o["st"] = st
            n_gone += 1
            print("閉まっている施設", st, o["i"], o["n"])
    print("閉まっている施設", n_gone)
    # ---- 座標の直し（pos.json）：区のオープンデータ（CC BY 4.0）と国土地理院の住所検索で確かめた位置 ----
    # 直した場所は「おおよその位置」の印を外す。approx が 2 の場所は、住所の街区（番地）の代表点（f の 1 と 128）
    pos_p = os.path.join(here, "pos.json")
    n_pos = 0
    fixed = set()
    same = []
    for iid, e in (load(pos_p).get("items", {}) if os.path.exists(pos_p) else {}).items():
        o = by_id.get(iid)
        if not o:
            if iid not in AL and iid not in FX.get("del", []):
                print("座標を直す場所が見つかりません", iid)
            continue
        if e.get("same"):  # 建物の中の施設や、同じ公園の2つの項目：もう片方の位置に合わせる（ほかの直しが済んでから）
            same.append((iid, o, e))
            continue
        # 調べたときと住所が変わった場所は、直さない（移転したかもしれないので、もとの位置のまま）
        if e.get("ad") and clean.addr(e["ad"], areas[o["a"]], TOWNS) != clean.addr(o.get("ad"), areas[o["a"]], TOWNS):
            print("住所が変わったので、座標を直しません", iid, o["n"], e["ad"], "→", o.get("ad"))
            continue
        fixed.add(iid)
        o["y"], o["x"] = e["y"], e["x"]
        o["f"] = ((o.get("f") or 0) & ~(1 | 8 | 32 | 128)) | {1: 1, 2: 1 | 128}.get(e.get("approx"), 0)
        if e.get("ds"):
            o["pq"] = e["ds"]  # 位置のもと（地図の説明に出典を書く）
        n_pos += 1
    for iid, o, e in same:
        s = by_id.get(e["same"])
        if not s or not isinstance(s.get("y"), (int, float)):
            print("位置を合わせる相手が見つかりません", iid, o["n"], e["same"])
            continue
        fixed.add(iid)
        o["y"], o["x"] = s["y"], s["x"]
        o["f"] = ((o.get("f") or 0) & ~(1 | 8 | 32 | 128)) | ((s.get("f") or 0) & (1 | 8 | 32 | 128))
        o.pop("pq", None)
        if s.get("pq"):
            o["pq"] = s["pq"]
        n_pos += 1
    # 位置を住所検索で決めた施設に、同じ場所の観光スポット（dk）があるとき：住所検索の位置は敷地の角になるので、観光スポットの位置に合わせる
    # （空中写真で見くらべた34か所のうち、30か所で観光スポットの位置のほうが公園・建物の中だった。残りは pos.json に書いた）
    n_dk = 0
    for o in items:
        w = by_id.get(o.get("dk") or "")
        if not w or o["i"] in fixed or w["i"] in fixed or o.get("pq") not in ("gsi", "isj") or w["a"] != o["a"] or not isinstance(w.get("y"), (int, float)):
            continue
        if 15 < meters(o["y"], o["x"], w["y"], w["x"]) <= 120:
            fixed.add(o["i"])
            o["y"], o["x"] = w["y"], w["x"]
            o["f"] = ((o.get("f") or 0) & ~(1 | 8 | 32 | 128)) | ((w.get("f") or 0) & (1 | 8 | 32 | 128))
            o.pop("pq", None)
            if w.get("pq"):
                o["pq"] = w["pq"]
            n_dk += 1
    fixed |= {iid for iid, e in FX.get("set", {}).items() if "y" in e}
    print("座標を直した場所", n_pos, "／同じ場所の観光スポットの位置に合わせた施設", n_dk)
    # ---- 直した位置に、ピンのまとまり（g と gp）と、「あわせて行くなら」の距離（re）を合わせる ----
    # まとまりは、直す前の位置で作ったもの。位置を直した施設は外し、20m以内に並ぶ施設どうしだけを、新しいまとまりにする
    gp = [list(q) for q in M.get("gp", [])]
    grp = {}
    for o in items:
        if isinstance(o.get("g"), int) and isinstance(o.get("y"), (int, float)):
            grp.setdefault(o["g"], []).append(o)
    n_g = 0
    for g, lst in sorted(grp.items()):
        if g >= len(gp) or not any(o["i"] in fixed and meters(o["y"], o["x"], *gp[g][:2]) > 15 for o in lst):
            continue
        n_g += 1
        rest = list(lst)
        while rest:
            near = [rest.pop(0)]
            for o in near:
                for q in [q for q in rest if meters(o["y"], o["x"], q["y"], q["x"]) <= 20]:
                    near.append(q)
                    rest.remove(q)
            for o in near:
                o.pop("g", None)
            if len(near) > 1:
                gp.append([round(sum(o["y"] for o in near) / len(near), 6), round(sum(o["x"] for o in near) / len(near), 6)])
                for o in near:
                    o["g"] = len(gp) - 1
    M["gp"] = gp
    n_re = 0
    for o in items:
        if not o.get("re") or not isinstance(o.get("y"), (int, float)):
            continue
        new = []
        for q, d in o["re"]:
            w = get(q)
            if not w or w is o or any(r[0] == w["i"] for r in new):
                n_re += 1
                continue
            q = w["i"]
            if isinstance(w.get("y"), (int, float)):
                m = meters(o["y"], o["x"], w["y"], w["x"])
                r = int(round(m / 10.0) * 10)
                if abs(m - d) > 15:
                    n_re += 1
                    d = r
                if d > 1500:
                    continue
            new.append([q, d])
        new.sort(key=lambda r: r[1])
        if new:
            o["re"] = new
        else:
            del o["re"]
    print("作り直したまとまり", n_g, "／ 直した「あわせて行くなら」の距離", n_re)
    # ---- バリアフリー・子連れの設備（tools/bf/out.json：板橋区「いたばしバリアフリーマップ」のオープンデータ、CC BY 4.0） ----
    bf_p = os.path.join(os.path.dirname(here), "bf", "out.json")
    BF = load(bf_p) if os.path.exists(bf_p) else {}
    bf_tag = {"j": "バリアフリー:車いす対応トイレ", "k": "バリアフリー:オストメイト対応", "n": "バリアフリー:エレベーター", "p": "バリアフリー:エレベーター",
              "r": "バリアフリー:障がい者用駐車場", "c": "バリアフリー:スロープ", "G": "バリアフリー:車いすの貸出", "t": "子連れ:おむつ替え", "u": "子連れ:授乳室"}
    n_bf = 0
    for iid, e in BF.get("items", {}).items():
        o = by_id.get(iid) or (None if AL.get(iid) in BF["items"] else get(iid))
        if not o and AL.get(iid) in BF["items"]:
            continue  # まとめた先の場所に、同じ設備が付いている
        if not o:
            print("設備を付ける場所が見つかりません", iid)
            continue
        have = set(o["tg"])
        x = dict(e)
        # 公式ページで「ある」と確かめた設備は、「なし」に出さない
        no = "".join(c for c in x.pop("n", "") if ti.get(bf_tag[c]) not in have)
        if no:
            x["n"] = no
        o["bf"] = x
        for c in x["c"]:
            t = ti.get(bf_tag.get(c, ""))
            if t is not None and t not in have:
                o["tg"] = list(o["tg"]) + [t]
                have.add(t)
        n_bf += 1
    if BF:
        M["bf"] = {"u": BF["u"], "d": BF["d"]}
        print("バリアフリーの設備を付けた場所", n_bf)
    # ---- 期間のあるお知らせ（fix.json の wh）：[始まり, 終わり, 状態, 文]。終わったものは入れない。地図でも、終わりの日を過ぎたら出さない ----
    today = time.strftime("%Y-%m-%d", time.gmtime(time.time() + 9 * 3600))
    n_wh = 0
    for iid, rows in FX.get("wh", {}).items():
        o = get(iid)
        if not o:
            print("期間のあるお知らせの場所が見つかりません", iid)
            continue
        rows = [r for r in rows if r[1] >= today]
        if rows:
            o["wh"] = rows
            n_wh += 1
        # 状態のタグは、期間が終わっても残ってしまうので付けない
        o["tg"] = [t for t in o.get("tg", []) if not tags[t].startswith("状態:")]
    print("期間のあるお知らせ", n_wh)
    # ---- 項目どうしの食い違いを直す ----
    # 「不明」（un）は、値の行がある項目から外す。最寄駅の行に徒歩の分があれば「駅から」のタグをそろえる。開館日の書き方をそろえる
    n_un = n_wk = n_dy = 0

    l_un, l_st, l_hr = li.get("最寄駅"), {ti.get(t) for t in ("駅から:徒歩5分以内", "駅から:徒歩10分以内", "駅から:徒歩15分以内")}, {li.get("時間・休み"), li.get("時間")}
    w_days = "月火水木金土日"

    def days_text(v):
        """「月火水木金土日 9:00〜17:00」「火水木金土日 10:00〜18:00」を「毎日 9:00〜17:00」「月曜以外 10:00〜18:00」にする"""
        m = re.match(r"^([月火水木金土日]{4,7})(?=[ 。]|$)[ ]?", v)
        if m and len(set(m.group(1))) == len(m.group(1)):
            on = sorted(w_days.index(c) for c in m.group(1))
            off = [w_days[i] for i in range(7) if i not in on]
            head = "毎日" if not off else off[0] + "曜以外" if len(off) == 1 else \
                w_days[on[0]] + "〜" + w_days[on[-1]] + "曜" if on[-1] - on[0] == len(on) - 1 else "・".join(off) + "曜以外"
            v = head + (" " if v[m.end():] and v[m.end()] != "。" else "") + v[m.end():]
        v = re.sub(r"^([月火水木金土日])(?=[ 。]|$)", r"\1曜", v)
        v = re.sub(r"^(毎日 )?0:00〜(23:59|24:00|0:00)(?=。|$)", "いつでも入れる", v)
        # 「毎日 9:00〜17:00。第3火曜日休館」のように、あとに決まった休みが書いてあるものは「毎日」を外す
        if re.search(r"第\d|毎週|[月火水木金土日]曜日?(定休|休)|定休日\s*[月火水木金土日第毎]", v):
            v = re.sub(r"^毎日 (?=\d)", "", v)
        return v

    # 記号・かっこ・時刻の書き方をそろえる（「午前9時~午後5時」「9〜17時」→「9:00〜17:00」）
    l_hr2 = {li.get(k) for k in ("時間・休み", "時間", "休み", "営業時間")}
    n_tx = n_nm = 0
    for o in items:
        pub = bool(o.get("kk")) or o["i"].startswith(("kk-", "ku-"))
        nm = clean.name(o["n"], pub)
        if nm != o["n"]:
            o["n"] = nm
            n_nm += 1
        if pub and o.get("ld"):
            o["ld"] = clean.text(o["ld"])
        rows = []
        for r in o.get("sp", []):
            v = r[1]
            if isinstance(v, str):
                if o.get("kk") and r[0] in l_hr2:
                    v = days_text(v)
                v = clean.hours(v) if r[0] in l_hr2 else clean.text(v, True)
                if o.get("kk") and r[0] == li.get("最寄駅"):
                    v = clean.access(v)
                # 「要確認」「詳細はホームページをご覧ください」だけの行・ただし書きは、何も伝えていないので出さない
                v = re.sub(r"（[^（）]*要確認[^（）]*）|。?[^。（）]*は要確認(?=$|。)|・要確認", "", v)
                if v in ("要確認", "") or re.match(r"^詳細はホームページをご覧ください。?$", v):
                    n_tx += 1
                    continue
            if v != r[1]:
                n_tx += 1
            rows.append([r[0], v] + list(r[2:]))
        # 「補足」が「駐車場：〜」「障害者用設備：〜」だけのときは、その項目の行にする（もう行があれば、「駐車場」のほうは消す）
        for r in list(rows):
            m = re.match(r"^(駐車場|障害者用設備|【障害者用設備】)[：\s]*([^。]+(?:。[^。：]+)*)$", r[1]) if o.get("kk") and r[0] == li.get("補足") and isinstance(r[1], str) else None
            if m:
                lab = li.get("駐車場") if m.group(1) == "駐車場" else idx(li, labels, "バリアフリー")
                if not any(q[0] == lab for q in rows):
                    r[0], r[1] = lab, m.group(2)
                elif m.group(1) == "駐車場":
                    rows.remove(r)
        if rows != o.get("sp", []):
            o["sp"] = rows
            if not rows:
                del o["sp"]
    print("書き方をそろえた行", n_tx, "／名前", n_nm)
    for o in items:
        rows = o.get("sp", [])
        if o.get("un"):
            have = {r[0] for r in rows if r[1]}
            un = [k for k in o["un"] if k not in have]
            if len(un) != len(o["un"]):
                n_un += 1
                o["un"] = un
            if not un:
                del o["un"]
        for r in rows:
            if o.get("kk") and r[0] in l_hr and isinstance(r[1], str):
                v = days_text(r[1])
                if v != r[1]:
                    r[1] = v
                    n_dy += 1
        # もとからタグの付いている施設（区の公式ページで調べた場所）だけ
        if not o.get("kk") and int(o["c"]) < 100 and o["i"][0].isdigit() and not l_st & set(o.get("tg", [])):
            mm = [int(m) for r in rows if r[0] == l_un for m in re.findall(r"(?:徒歩|下車)\s*約?(\d+)分", r[1])]
            near_st = any(r[0] == l_un and re.search(r"からすぐ|直結|に直結", r[1]) for r in rows)
            k = 5 if near_st or mm and min(mm) <= 5 else 10 if mm and min(mm) <= 10 else 15 if mm and min(mm) <= 15 else 0
            if k and ti.get("駅から:徒歩%d分以内" % k) is not None:
                o["tg"] = list(o["tg"]) + [ti["駅から:徒歩%d分以内" % k]]
                n_wk += 1
    print("「不明」から外した場所", n_un, "／「駅から」のタグを足した場所", n_wk, "／開館日の書き方をそろえた行", n_dy)
    # ---- 位置を直した場所の、最寄り駅（sd）とその距離を出し直す ----
    net_p, area_p = os.path.join(root, "tr", "net.json"), os.path.join(root, "area.json")
    n_sd = 0
    if os.path.exists(net_p) and os.path.exists(area_p):
        ST = nst.Stations(net_p, area_p, [t[5:] for t in tags if t.startswith("最寄り駅:")])
        for o in items:
            if o["i"] not in fixed or not o.get("sd"):
                continue
            q = ST.near((o["y"], o["x"]), 1)
            if not q:
                continue
            m, nm = q[0]
            m = max(10, int(round(m / 10.0) * 10)) if o.get("kk") else int(round(m))
            if nm != o["sd"][0]:
                ot = ti.get("最寄り駅:" + o["sd"][0])
                o["tg"] = [t for t in o["tg"] if t != ot]
            if nm != o["sd"][0] or abs(m - o["sd"][1]) > 15:
                o["sd"] = [nm, m]
                n_sd += 1
            t = idx(ti, tags, "最寄り駅:" + nm)
            if t not in o["tg"]:
                o["tg"] = list(o["tg"]) + [t]
    print("最寄り駅を出し直した場所", n_sd)
    # ---- 最寄り駅の案内がない場所（ほかの区の施設・美容室など）にも、いちばん近い駅と、直線距離を付ける ----
    # 公式の「最寄駅」の行がある場所・位置が町の中心の場所には付けない。もとの最寄り駅のタグと違う駅になるときも付けない
    n_ns = 0
    if os.path.exists(net_p) and os.path.exists(area_p):
        for o in items:
            if o.get("sd") or (o.get("f") or 0) & 8 or any(r[0] == l_un for r in o.get("sp", [])) or o.get("st") == "旧名":
                continue
            p = (o["y"], o["x"]) if isinstance(o.get("y"), (int, float)) else tuple(gp[o["g"]][:2]) if isinstance(o.get("g"), int) else None
            q = ST.near(p, 1) if p else None
            own = {tags[t][5:] for t in o.get("tg", []) if tags[t].startswith("最寄り駅:")}
            if not q or not ST.sure(p, q[0][0]) or (own and q[0][1] not in own) or re.match(re.escape(q[0][1]) + r"駅", o["n"]):
                continue
            o["sd"] = [q[0][1], max(10, int(round(q[0][0] / 10.0) * 10))]
            n_ns += 1
    print("最寄り駅を付けた場所", n_ns)
    # ---- 飲食店の「駅近」は、いちばん近い駅までの直線距離が400m以内のときに付ける（印と距離が違う店があったため） ----
    t_ek, n_ek = ti.get("条件:駅近"), [0, 0]
    for o in items:
        if t_ek is None or int(o["c"]) < 100 or not o.get("sd"):
            continue
        on, near = t_ek in o["tg"], o["sd"][1] <= 400
        if near and not on:
            o["tg"] = list(o["tg"]) + [t_ek]
            n_ek[0] += 1
        elif on and not near:
            o["tg"] = [t for t in o["tg"] if t != t_ek]
            n_ek[1] += 1
    print("駅近を足した店", n_ek[0], "／外した店", n_ek[1])
    # ---- まとめた場所（fix.json の del）を消す ----
    # 閉店・閉館した場所（fix.json の gone と、状態が閉館・閉店・閉園の場所）も消す
    shut = {o["i"] for o in items if (o.get("st") or "") in ("閉館", "閉店", "閉園", "閉場")} | set(FX.get("gone", {}))
    for iid in sorted(shut):
        o = by_id.get(iid)
        print("閉まったので消す場所", iid, o["n"] if o else "（見つかりません）", (o or {}).get("st", ""), FX.get("gone", {}).get(iid, ""))
    gone = set(FX.get("del", []))
    for iid in sorted(gone):
        if iid not in by_id:
            print("消す場所が見つかりません", iid)
        elif iid not in AL:
            sys.exit("消す場所の、まとめた先がありません " + iid)
    gone |= shut
    items = [o for o in items if o["i"] not in gone]
    for iid in gone:
        w, o = by_id.pop(iid, None), None
        o = get(iid)
        if w and o:
            # タグも引き継ぐ。ただし、飲食店と施設の間では引き継がず、チェーン店に「個人店」は付けない
            have = {tags[t] for t in o["tg"]}
            if (int(w["c"]) >= 100) == (int(o["c"]) >= 100):
                skip = {"施設の種類:その他"} | ({"条件:個人店"} if "条件:チェーン店" in have else set())
                o["tg"] = list(o["tg"]) + [t for t in w["tg"] if t not in o["tg"] and tags[t] not in skip and (w["c"] == o["c"] or not tags[t].startswith("施設の種類:"))]
            for k in ("bf", "mk", "em", "sk", "oh"):
                if w.get(k) and not o.get(k):
                    o[k] = w[k]
    for o in items:
        if o.get("re"):
            o["re"] = [r for r in o["re"] if r[0] not in gone]
            if not o["re"]:
                del o["re"]
        if o.get("dk") and o["dk"] not in by_id:
            w = get(o["dk"])
            if w:
                o["dk"] = w["i"]
            else:
                del o["dk"]
    # 1か所だけになったまとまりは外す
    cnt = {}
    for o in items:
        if isinstance(o.get("g"), int):
            cnt[o["g"]] = cnt.get(o["g"], 0) + 1
    for o in items:
        if isinstance(o.get("g"), int) and cnt[o["g"]] < 2:
            del o["g"]
    print("まとめて消した場所", len(gone))
    # ---- 「補足」に紛れている、元データの内部の注記（座標精度）を外す ----
    hs = li.get("補足")
    for o in items:
        if hs is None or not o.get("sp"):
            continue
        sp2 = []
        for lab, txt in o["sp"]:
            if lab == hs and "座標精度" in txt:
                txt = re.sub(r"・?\s*座標精度[:：][^・■]*", "", txt).strip(" 、。")
                if not txt:
                    continue
            sp2.append([lab, txt])
        o["sp"] = sp2

    # ---- 町名：住所から。取れない場所は逆ジオコーダ（控えを使う） ----
    cache = {}
    if RAW:
        try:
            cache = get_json(PREV, timeout=60)
        except Exception as e:  # noqa: BLE001
            print("前回の町名の控えはありません", repr(e)[:80])
            tp = os.path.join(RAW, "towns.json")
            if os.path.exists(tp):
                cache = json.load(open(tp, encoding="utf-8"))
    asked = 0
    t0 = time.time()
    unknown = 0
    for o in items:
        area = areas[o["a"]]
        t = FX.get("town", {}).get(o["i"]) or TOWNS.of(o.get("ad"), area)
        if not t and area == "板橋区":
            t = TOWNS.of(o.get("t"), area)  # 住所のない板橋区の店は、もとの町名を使う
        if not t and area not in CODES:
            t = town_from_addr(o.get("ad", ""), area)
        if not t and isinstance(o.get("y"), (int, float)):
            key = "%.5f,%.5f" % (o["y"], o["x"])
            if key not in cache and RAW and time.time() - t0 < 20 * 60:
                try:
                    j = get_json(REV % (o["y"], o["x"]))
                    r = j.get("results") or {}
                    cache[key] = [r.get("muniCd", ""), r.get("lv01Nm", "")]
                except Exception as e:  # noqa: BLE001
                    print("町名を調べられませんでした", key, repr(e)[:80])
                asked += 1
                time.sleep(0.3)
            c = cache.get(key)
            # 川の橋などで、となりの区の町名が返ってきたときは使わない
            if c and c[1] and c[1] not in "－−-" and (area not in CODES or not c[0] or str(int(c[0])) == CODES[area]):
                t = TOWNS.of(town_name(c[1]), area) or town_name(c[1])
        if not t:
            t = area + "内"  # 町名がわからない場所（一覧では「町名の記載がない場所」）
            unknown += 1
        o["t"] = t
    if RAW:
        with open(os.path.join(RAW, "towns.json"), "w", encoding="utf-8") as f:
            json.dump(cache, f, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
    print("町名を逆ジオコーダで調べた数", asked, "／町名がわからない場所", unknown)

    # ---- 目的別と条件の印を、場所の記載に合わせる（fit.py・fit.json） ----
    def closed_in(o):
        """窓口・貸室・高齢者向けの施設・相談の窓口（行っても、そのまま過ごせない所）"""
        s = o.get("s") or ""
        return s in ("4-2", "8-1", "8-2", "8-4", "8-5") or str(o["c"]) == "12" or (o["i"].startswith("mo-") and str(o["c"]) in ("4", "15", "16", "17"))
    fit.fit(items, tags, labels, ti, idx, get, closed_in)
    fit.check(items, tags, labels)
    # ---- 公共施設（いちばん左の大分類）の印。項目の並べ替えと、そろっていない項目もここで書く ----
    kousetsu.mark(PB, items, get, idx, pb_maps)

    # ---- 区ごとに分ける ----
    by_area = {}
    for o in items:
        by_area.setdefault(areas[o["a"]], []).append(o)
    kana = M.get("kana", {})
    area_rows, files = [], {}
    for name in sorted(by_area, key=lambda a: (ORDER.index(a) if a in ORDER else 999, a)):
        lst = by_area[name]
        code = CODES.get(name) or ext_codes.get(name) or "x%04d" % areas.index(name)
        files[code] = {"v": 2, "area": name, "items": lst}
        pts =[(o["y"], o["x"]) for o in lst if isinstance(o.get("y"), (int, float)) and not o.get("sa")]
        bb = [round(min(p[0] for p in pts), 4), round(min(p[1] for p in pts), 4), round(max(p[0] for p in pts), 4), round(max(p[1] for p in pts), 4)] if pts else None
        towns = {}
        for o in lst:
            towns[o["t"]] = towns.get(o["t"], 0) + 1
        tl = sorted(towns.items(), key=lambda kv: (kv[0] == name + "内", kana.get(kv[0], kv[0])))
        area_rows.append([code, name, len(lst), bb, [[t, n] for t, n in tl]])

    # ---- 勉強・PC作業ができる場所（地図の条件「勉強・PC作業」。暮らす・食べる・出かけるのどこから選んでも、全部を出す。f の 256） ----
    # 1. 施設：学習席・自習スペース、パソコンを持ち込める席、電源のどれかを確かめた所。コワーキングスペースのあるジムも入れる
    #    備え付けのPCだけの所は、持ち込んだ資料での勉強が禁止なら入れない（清水図書館・蓮根図書館：PCは調べもの用）
    #    無料Wi-Fiが使えるだけの施設（区民事務所・地域センター・体育館・美術館など）は入れない
    # 2. 店：Wi-Fiか電源がある飲食店（わかる店だけ）
    st_seat = {ti[t] for t in ("学習・PC:学習席・自習スペース", "学習・PC:持ち込みPC席", "学習・PC:電源") if t in ti}
    st_pc = ti.get("学習・PC:PC席")
    st_food = {ti[t] for t in ("条件:Wi-Fiあり", "条件:電源あり") if t in ti}

    def study(o):
        tg = set(o["tg"])
        if int(o["c"]) >= 100:
            return bool(tg & (st_seat | st_food)) or st_pc in tg
        txt = " ".join(str(s[1]) for s in o.get("sp", []))
        if tg & st_seat:
            return True
        if st_pc in tg:
            return "資料だけでの勉強" not in txt
        return str(o["c"]) == "2" and "コワーキング" in txt
    n_st = 0
    for o in items:
        if study(o):
            o["f"] = (o.get("f") or 0) | 256
            n_st += 1
        elif (o.get("f") or 0) & 256:
            o["f"] &= ~256
    print("勉強・PC作業ができる場所", n_st)
    # ---- 板橋区の場所に情報を足す（itb.json）。説明・電話・営業時間・名物・住所など。もうある文は書きかえない ----
    JB = itabashi.load()
    if JB:
        itabashi.run(JB, M, items, get, idx, (ai, areas, ti, tags, li, labels), kousetsu.ORDER, ST if os.path.exists(net_p) and os.path.exists(area_p) else None)

    def n_of(test):
        return sum(1 for o in items if test(o))
    kk_tag = {i for i, t in enumerate(tags) if t.startswith("観光:")}
    # 目的ごとの件数（最初の画面のボタンに出す全体の数）。目的の決まりは purposes.json（地図の設定から書き出したもの）
    pn = {"kanko": n_of(lambda o: any(t in kk_tag for t in o["tg"]))}
    ptests = {}
    # 過ごす：勉強・PC作業／雨の日（屋内）／子連れ向け／花や紅葉の名所／散歩・運動（公園・緑地・庭園・運動施設）／夜（地図の qMatch と同じ決まり）
    t_in, t_kids, t_late = ti.get("時間・天候:屋内"), ti.get("子連れ:子連れ向け"), ti.get("条件:深夜営業")
    t_night = {ti[t] for t in ("時間・天候:夜21時以降も開いている", "時間・天候:夜21時まで開いている", "時間・天候:24時間") if t in ti}
    t_flower = {ti["季節:" + f] for f in ("梅", "桜", "藤", "ツツジ", "バラ", "花菖蒲", "アジサイ", "紅葉", "モクレン") if "季節:" + f in ti}
    ok_tags = [(ti.get(t), k) for t, k in (("観光:買い物", "shopx"), ("観光:ホテル", "hotel"), ("観光:寺社", "jisha"), ("観光:史跡・文化財", "shiseki"), ("観光:博物館・美術館", "museum"), ("観光:庭園・公園", "garden"),
                                          ("観光:名所", "meisho"), ("観光:動物園・水族館・植物園", "zoo"), ("観光:展望・タワー", "tower"), ("観光:遊園地・テーマパーク", "amuse"))]
    ok_sub = {"7-1": "tower", "7-2": "amuse", "7-3": "jisha", "7-4": "shiseki"}
    ok_cat = {"5": "museum", "6": "zoo", "21": "jisha", "22": "shiseki", "23": "museum", "24": "zoo", "25": "garden", "26": "tower", "27": "amuse", "28": "meisho", "29": "shopx", "30": "hotel"}
    live_cats = {"1", "2", "3", "4", "8", "11", "12", "13", "14", "15", "16", "17"}
    x_wifi = re.compile(r"^(公衆電話|観光案内標識)のWi-Fi")

    def out_kind(o):
        tg = set(o["tg"])
        for t, k in ok_tags:
            if t is not None and t in tg:
                return k
        return ok_sub.get(o.get("s") or "") or ok_cat.get(str(o["c"])) or ""

    t_hall = ti.get("施設の種類:ホール")
    lk_hall = {"12-w21"}  # 地図の LK_HALL（ホールの印はないが、ホールと同じに扱う施設）

    def desk_or_room(o):
        """区役所・出張所・保健所などの窓口と、予約して借りる集会室・高齢者向けの施設（地図の liveKind が gov・meeting のもの）"""
        c, s, tg, n = str(o["c"]), o.get("s") or "", set(o["tg"]), o.get("n") or ""
        if c == "12":
            return not x_wifi.search(n) and o["i"] not in lk_hall and "公園" not in n
        if s in ("8-4", "8-5", "4-2"):
            return True
        return s == "8-1" and (t_hall is None or t_hall not in tg) and o["i"] not in lk_hall

    def stay(o):
        c, s, tg, n = str(o["c"]), o.get("s") or "", set(o["tg"]), o.get("n") or ""
        if c == "12" and x_wifi.search(n):
            return False
        # 出かけるの観光スポットと同じ場所の、22区の施設（dk）：観光スポットが目的別に入るときは、観光スポットの方だけ数える（地図の inPurp と同じ）
        tw = by_id.get(o.get("dk") or "")
        if tw is not None and tw is not o and stay(tw):
            return False
        # 雨の日は屋内の場所（窓口・集会室などは除く）。子どもと遊ぶは、子連れ向けの場所と、児童館・子育てひろば・児童遊園
        rain = t_in is not None and t_in in tg and not desk_or_room(o)
        kids = (t_kids is not None and t_kids in tg) or s in ("1-2", "4-1")
        if (o.get("f") or 0) & 256 or rain or kids or tg & t_flower or tg & t_night or o.get("em"):
            return True
        if int(c) >= 100:
            return t_late is not None and t_late in tg
        if (c == "1" and s != "1-2") or (c == "2" and s != "2-10") or (c == "12" and "公園" in n):
            return True
        return c not in live_cats and out_kind(o) == "garden"
    pp = os.path.join(os.path.dirname(os.path.abspath(__file__)), "purposes.json")
    if os.path.exists(pp):
        for p in load(pp):
            if p.get("stay"):
                ptests[p["key"]] = stay
                pn[p["key"]] = n_of(stay)
                continue
            # 分類に入るか、タグのどれかがある場所（地図の inPurp と同じ）
            want = {ti[t] for t in (p.get("tags") or []) if t in ti}
            cs = set(p.get("cats") or [])
            # 地図から外す名前（暮らすの、公衆電話・案内標識のWi-Fiなど）
            xr = re.compile(p["xname"]) if p.get("xname") else None
            test = (lambda cs, want, xr: lambda o: (o["c"] in cs or any(t in want for t in o["tg"])) and not (xr and xr.search(o.get("n") or "")))(cs, want, xr)
            ptests[p["key"]] = test
            pn[p["key"]] = n_of(test)
    # 公共施設：pub.json で印を付けた場所。出かけるの観光スポットと同じ場所（dk）は、観光スポットの方だけ数える（地図の inPurp と同じ）
    def kou(o):
        w = by_id.get(o.get("dk") or "")
        return bool(o.get("kb")) and not (w is not None and w is not o and w.get("kb"))
    ptests["kou"] = kou
    pn["kou"] = n_of(kou)
    # 勉強・PC作業は、3つの地図に共通の条件。区ごとの件数で、当てはまる場所のある区だけを読み込む
    ptests["study"] = lambda o: bool((o.get("f") or 0) & 256)
    pn["study"] = n_st
    # 区（市）ごと・目的ごとの件数。一覧の「町から探す」で、目的に合う場所がない区を、読み込まずに外すため
    for row in area_rows:
        lst = by_area[row[1]]
        row.append({k: sum(1 for o in lst if f(o)) for k, f in ptests.items()})
    meta = {k: v for k, v in M.items() if k not in ("areas", "tags", "labels", "cats", "facets")}
    meta.update({"areas": areas, "tags": tags, "labels": labels, "cats": cats, "facets": facets, "subs": subs})
    idx_out = {
        "v": 2, "meta": meta, "files": area_rows,
        "kk": {"made": K.get("made", ""), "kinds": K.get("kinds", []), "src": K.get("src", [])},
        "n": {"all": len(items), "food": n_of(lambda o: int(o["c"]) >= 100), "kanko": pn["kanko"]}, "pn": pn,
    }
    if src_all:
        idx_out["lf"] = {"src": src_all}
    if PB.get("src"):
        idx_out["kq"] = PB["src"]  # 公共施設の電話・時間などの、もとのデータ
    # 板橋区（ファイルを分けてある区）にしかない、分類・種類・施設の種類のタグ。検索の言葉がこれだけに当てはまるときは、
    # 全部の区を読まずに、板橋区だけを読む（地図の ensureQuery）
    lo_code = SPLIT2[0]
    lo_name = next((r[1] for r in area_rows if r[0] == lo_code), "")
    rest = [o for o in items if areas[o["a"]] != lo_name]
    seen = {"c": {str(o["c"]) for o in rest}, "s": {o.get("s") or "" for o in rest}, "t": {t for o in rest for t in o["tg"]}}
    idx_out["lo"] = {"f": lo_code, "c": [c for c in cats if str(c) not in seen["c"]], "s": [k for k in subs if k not in seen["s"]],
                     "t": [i for i, t in enumerate(tags) if t.startswith("施設の種類:") and i not in seen["t"]]}
    # 前の ID → 今の ID（共有したリンクと、端末に残した「行きたい」「行った」の記録を、今の場所につなぐ）
    al = {k: get(k)["i"] for k in sorted(AL) if k not in by_id and get(k)}
    if al:
        idx_out["al"] = al
    print("ID を引き継ぐ場所", len(al))
    q = [[o["i"], o["a"], o["n"], " ".join(x for x in (o.get("on", ""), o.get("k", ""), o["t"], o.get("sk", "")) if x)] for o in items]
    # 説明とできることの言葉（区ごと）。名前とタグにない言葉でも、どの区にあるかがわかるようにする
    vocab = " ".join([c["name"] for c in cats.values()] + list(subs.values()) + [t.split(":", 1)[1] for t in tags])
    q_words = words.build({c: f["items"] for c, f in files.items()}, labels, vocab, {e[0]: words.norm(e[2] + " " + e[3]) for e in q})

    # ---- おすすめの場所（pick.json）：数秒ごとに切り替わるカードと、パネルの「今日のおすすめ」 ----
    # pick.json・pick_itb.json は、地図のピンの段（pk）と、23区の特に行くべき100か所・板橋区のおすすめ公共施設の一覧
    # osu.json は、カードに書く文（ひとこと h・説明 s）と、行事・見頃の時期（ev）、休みの日（c）
    picks = None
    if os.path.exists(os.path.join(here, "osu.json")):
        km = {}
        for cand in (os.path.join(OUT, "kanko_more.json"), os.path.join(os.path.dirname(os.path.abspath(KANKO)), "kanko_more.json")):
            if os.path.exists(cand):
                km = load(cand).get("items", {})
                break
        flag = {}
        for bit, fn in ((1, "pick.json"), (2, "pick_itb.json")):
            pth = os.path.join(here, fn)
            if not os.path.exists(pth):
                continue
            for iid, why, tier in load(pth)["items"]:
                o = get(iid)
                iid = o["i"] if o else iid
                if not o:
                    print("おすすめの場所が見つかりません", iid)
                    continue
                if not o.get("pk"):
                    o["pk"] = tier  # 両方の一覧にある場所は、先の一覧（23区の100か所）の段を残す
                flag[iid] = flag.get(iid, 0) | bit
        OSU = load(os.path.join(here, "osu.json"))

        def osu_row(iid, h, s, nm="", c=None, nt=0, lib_ok=False):
            o = get(iid)
            iid = o["i"] if o else iid
            if not o:
                print("おすすめの場所が見つかりません", iid)
                return None
            if o.get("st") and o["st"] != "一部休止":
                print("休館などのため、おすすめから外します", o["n"], o["st"])
                return None
            # 期間のある休み（wh）は、その期間だけ出さないように、日付をカードに渡す（地図の側で、その日に合わせて外す）
            shut = [[int(r[0].replace("-", "")), int(r[1].replace("-", ""))] for r in o.get("wh", []) if r[2] and r[2] != "一部休止"]
            if shut:
                c = dict(c or {})
                c["x"] = [r for r in c.get("x", []) if r not in shut] + shut
                print("休みの期間は、おすすめに出しません", o["n"], shut)
            if not isinstance(o.get("y"), (int, float)) and not lib_ok:
                return None
            name = nm or re.sub(r"（[^）]*）", "", o["n"]).strip() or o["n"]
            ph = (km.get(iid) or {}).get("p")
            return [iid, name, areas[o["a"]], o["c"], pos5(o.get("y")), pos5(o.get("x")), flag.get(iid, 0), h, s, ph or 0, c or 0, nt or 0, osu_st(o)]

        def pos5(v):
            return round(v, 5) if isinstance(v, (int, float)) else None

        def osu_st(o):
            """最寄駅と徒歩の分（公式の案内があればそのとおり、なければ直線距離から出した目安）。遠い場所は出さない"""
            for k, v in o.get("sp", []):
                if labels[k] == "最寄駅":
                    m = re.search(r"「([^」]+)」[^／]*?(?:徒歩|下車)\s*約?(\d+)分", v or "")
                    # 「」の前が「バス」のものは停留所の名前なので、駅としては出さない
                    if m and not re.search(r"バス[^「」]{0,14}$", v[:m.start()]):
                        return re.sub(r"駅$", "", re.sub(r"〈[^〉]*〉", "", m.group(1))) + "駅 徒歩" + m.group(2) + "分"
                    # 「銀座」A9出口すぐ・「渋谷」直結（通路や地下街を長く歩くものは除く。app.js の SB_ST2 と同じ）
                    m = None if m else re.search(r"「([^」]+)」([^／「」]{0,12}?)(直結|すぐ)", v or "")
                    if m and not re.search(r"バス[^「」]{0,14}$", v[:m.start()]) and not re.search(r"バス|通路|経由", m.group(2)):
                        return re.sub(r"駅$", "", re.sub(r"〈[^〉]*〉", "", m.group(1))) + "駅 " + m.group(3)
            sd = o.get("sd")
            if sd and sd[0] and sd[1] <= 2000:
                return re.sub(r"駅$", "", str(sd[0])) + "駅 徒歩" + str(max(1, -(-int(sd[1]) // 80))) + "分"
            tw = o.get("t") or ""
            return "" if re.search(r"区内|市内|町内|村内|^$", tw) else tw
        rows, at = [], {}
        for r in OSU["items"]:
            w = osu_row(r["id"], r["h"], r["s"], r.get("nm", ""), r.get("c"), r.get("nt", 0))
            if w:
                at[r["id"]] = len(rows)
                rows.append(w)
        evs = [[at[e[0]]] + e[1:] for e in OSU["ev"] if e[0] in at]
        picks = {"v": 3, "it": rows, "ev": evs}
        print("おすすめの場所", len(rows), "（ひとことあり", sum(1 for r in rows if r[7]), "写真あり", sum(1 for r in rows if r[9]), "）行事と見頃", len(evs))
        # 区・市・町・村を代表する図書館：図書館を絞り込んでいるときのおすすめ
        for ex in ext_picks:
            lib = []
            for iid, why in ex["items"]:
                h, s = osu_lib(why)
                w = osu_row(iid, h, s, "", {"n": [1228, 104]}, 19, True)
                if w:
                    lib.append(w)
            picks[ex.get("k") or "lib"] = {"t": ex["t"], "it": lib}
            print("おすすめの場所", ex["t"], len(lib))
        # 目的のカード（theme.json）：1枚で、いくつかの場所を出すおすすめ
        if os.path.exists(os.path.join(here, "theme.json")):
            picks["th"] = themes(load(os.path.join(here, "theme.json")), rows, {r["id"]: r.get("c") for r in OSU["items"]}, get, items, areas, tags, pos5, osu_st, km)
        # SSSランクの場所（sss.json）
        if os.path.exists(os.path.join(here, "sss.json")):
            picks["sss"] = sss_list(load(os.path.join(here, "sss.json")), get, areas, pos5, osu_st, km)
    # ---- 出かける（PC版）の3段（地図の outStep）。広い地図＝おすすめ（pk）と区ごとの数の円、区まで近づいた地図＝pk と lw のある場所、町まで近づいた地図＝全部 ----
    # lw＝「主な場所」の強さ（1〜100）。豆知識（mk）・目的のカード・SSSのどれかに入っている場所と、pk の場所に付ける
    # 23区のうち、pk と lw を合わせて LW_MIN か所に足りない区には、博物館・公園・街などから先に、足りない分を足す（史跡と寺社は後）
    # 強さは、ウィキペディアの記事がある言語の数（lead.json）。印が重なるときに、強い方を先に出す
    if "out" in ptests:
        lead = load(os.path.join(here, "lead.json"))["n"] if os.path.exists(os.path.join(here, "lead.json")) else {}
        why = set()
        for fn, rows_of in (("theme.json", lambda j: [e[0] for t in j["th"] for e in t.get("it", [])]), ("sss.json", lambda j: [e.get("id") if isinstance(e, dict) else e[0] for e in j.get("it", [])])):
            if os.path.exists(os.path.join(here, fn)):
                why |= {o["i"] for o in (get(i) for i in rows_of(load(os.path.join(here, fn))) if i) if o}
        by_w = {}
        for o in items:
            o.pop("lw", None)
            if ptests["out"](o) and o.get("y") is not None:
                by_w.setdefault(areas[o["a"]], []).append(o)
        n_lw, n_add = 0, []
        for w, lst in by_w.items():
            top = [o for o in lst if o.get("pk") or o.get("mk") or o["i"] in why]
            if w.endswith("区") and len(top) < LW_MIN:
                have = {id(o) for o in top}
                more = [o for o in lst if id(o) not in have and not o.get("st")]
                more.sort(key=lambda o: (out_kind(o) in ("shiseki", "jisha", "hotel"), -lead.get(o["i"], 2), not o.get("u"), -len(o.get("ld") or ""), o["n"]))
                more = more[:LW_MIN - len(top)]
                n_add.append(w + str(len(more)))
                top += more
            for o in top:
                o["lw"] = min(100, max(1, lead.get(o["i"], 2)))
            n_lw += len(top)
        print("出かけるの主な場所（lw）", n_lw, "／ 足りない区に足した数", " ".join(n_add))
    # ランドマーク（landmark.json）
    lm_p = os.path.join(here, "landmark.json")
    lm_out = landmarks(load(lm_p), get, areas, lambda v: round(v, 5)) if os.path.exists(lm_p) else None

    # 同じリンクが3か所以上に付いているときは、その場所だけのページではないので「公式ページ」と呼ばない（チェーン店のサイトは除く）
    same = Counter(o["u"] for o in items if o.get("u") and int(o["c"]) < 100)
    # 板橋区の寺・神社・史跡の、区や観光協会の紹介ページと、都の観光サイトのページも、その場所の公式ページではない
    intro = re.compile(r"//(?:www\.)?(?:city\.itabashi\.tokyo\.jp|itabashi-kanko\.jp)/")
    t_nop = ti.get("情報源:公式ページ未確認")
    n_ul = 0
    for o in items:
        if o.get("u") and re.search(r"//(?:www\.)?instagram\.com/", o["u"]):
            o["ul"] = "Instagram"
        if int(o["c"]) >= 100 or not o.get("u"):
            continue
        other = (o.get("s") in ("7-3", "7-4") and not o.get("ul") and intro.search(o["u"])) or re.search(r"//www\.(?:gotokyo\.org|tokyo-jinjacho\.or\.jp)/", o["u"])
        if (other or (same.get(o["u"], 0) >= 3 and "chocozap.jp" not in o["u"])) and (o.get("ul") or "公式ページ") == "公式ページ" and (o.get("ul") or t_nop not in o["tg"]):
            o["ul"] = "東京都の一覧（CSV）" if o["u"].endswith(".csv") else "案内ページ"
            n_ul += 1
    print("一覧のページへのリンクを「公式ページ」と呼ばないようにした場所", n_ul)

    # ---- 書き出す（全部を作り終えてから。途中で失敗したときに、ファイルどうしが食い違わないように） ----
    def dump(path, obj):
        with open(path + ".tmp", "w", encoding="utf-8") as f:
            json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    os.makedirs(os.path.join(OUT, "d"), exist_ok=True)
    # Googleマップの検索の言葉（gq）が「名前 住所」と同じときは、1 とだけ書く（地図の側で組み立てる）
    for obj in files.values():
        for o in obj["items"]:
            if o.get("gq") and o["gq"] == o["n"] + " " + (o.get("ad") or ""):
                o["gq"] = 1
    # 孤独のグルメ出演店だけのファイル（kg.json）。区ごとのファイルを全部読まなくても、23区の店を出せるようにする。idx.json の kg は、区ごとの店の数
    kgs = [(code, o) for code, obj in files.items() for o in obj["items"] if o.get("kg")]
    if kgs:
        idx_out["kg"] = {}
        for code, o in kgs:
            idx_out["kg"][code] = idx_out["kg"].get(code, 0) + 1
        print("孤独のグルメ出演店", len(kgs), "店 ／", len(idx_out["kg"]), "の区と市")
    # 公共施設だけのファイル（kou.json。全部の区と市の分）。最初の地図が「公共施設」なので、スマホ版はこれだけを読んで始める。idx.json の ko は、このファイルがある印（数）
    kous = [o for obj in files.values() for o in obj["items"] if o.get("kb")]
    if kous:
        idx_out["ko"] = len(kous)
    # 開いたときの場所（idx.json の hb）：板橋区で飲食店がいちばん多い駅の、300m以内の店の真ん中。スマホ版は、どの地図でもここから始める
    st = {}
    for o in files.get("13119", {"items": []})["items"]:
        if int(o["c"]) >= 100 and o.get("sd") and isinstance(o.get("y"), (int, float)):
            e = st.setdefault(o["sd"][0], [0, 0, 0.0, 0.0])
            e[0] += 1
            if o["sd"][1] <= 300:
                e[1] += 1
                e[2] += o["y"]
                e[3] += o["x"]
    nm, top = max(((k, e) for k, e in st.items() if e[1]), key=lambda x: x[1][0], default=("", None))
    if top:
        idx_out["hb"] = [round(top[2] / top[1], 6), round(top[3] / top[1], 6), nm]
        print("公共施設だけのファイル", len(kous), "か所／開いたときの場所", idx_out["hb"])
    # 場所の多い板橋区は、飲食店だけ（a）と、ほか（b）に分けたものも作る。スマホ版で「食べる」を出すときは、a だけを読む（通信量を減らすため）
    idx_out["pt"] = {}
    for code in SPLIT2:
        if code in files:
            fd = [o for o in files[code]["items"] if int(o["c"]) >= 100]
            etc = [o for o in files[code]["items"] if int(o["c"]) < 100]
            files[code + "a"] = dict(files[code], items=fd)
            files[code + "b"] = dict(files[code], items=etc)
            idx_out["pt"][code] = 1
            print("分けたファイル", code, "飲食店", len(fd), "ほか", len(etc))
    for code, obj in files.items():
        dump(os.path.join(OUT, "d", code + ".json"), obj)
    dump(os.path.join(OUT, "q.json"), {"v": 2, "q": q, "w": q_words})
    if kgs:
        dump(os.path.join(OUT, "kg.json"), {"v": 1, "items": [o for _, o in kgs]})
        os.replace(os.path.join(OUT, "kg.json.tmp"), os.path.join(OUT, "kg.json"))
    if kous:
        # km：公共施設の写真（kanko_more.json の p）。スマホ版は、最初に kanko_more.json の全部を読まないため
        km_p = os.path.join(OUT, "kanko_more.json")
        km = load(km_p).get("items", {}) if os.path.exists(km_p) else {}
        dump(os.path.join(OUT, "kou.json"), {"v": 1, "items": kous, "km": {o["i"]: km[o["i"]]["p"] for o in kous if km.get(o["i"], {}).get("p")}})
        os.replace(os.path.join(OUT, "kou.json.tmp"), os.path.join(OUT, "kou.json"))
    dump(os.path.join(OUT, "idx.json"), idx_out)
    if picks is not None:
        dump(os.path.join(OUT, "pick.json"), picks)
    if lm_out is not None:
        dump(os.path.join(OUT, "lm.json"), lm_out)
    for f in os.listdir(os.path.join(OUT, "d")):
        if f.endswith(".json") and f[:-5] not in files:
            os.remove(os.path.join(OUT, "d", f))
    for code in files:
        os.replace(os.path.join(OUT, "d", code + ".json.tmp"), os.path.join(OUT, "d", code + ".json"))
    os.replace(os.path.join(OUT, "q.json.tmp"), os.path.join(OUT, "q.json"))
    os.replace(os.path.join(OUT, "idx.json.tmp"), os.path.join(OUT, "idx.json"))
    if picks is not None:
        os.replace(os.path.join(OUT, "pick.json.tmp"), os.path.join(OUT, "pick.json"))
    if lm_out is not None:
        os.replace(os.path.join(OUT, "lm.json.tmp"), os.path.join(OUT, "lm.json"))
    for r in area_rows:
        print("  ", r[1], r[0], r[2], "件", "町名", len(r[4]))
    print("idx.json", os.path.getsize(os.path.join(OUT, "idx.json")) // 1024, "KB ／ q.json", os.path.getsize(os.path.join(OUT, "q.json")) // 1024, "KB ／ 場所", len(items))


if __name__ == "__main__":
    main()
