"""区・市・町・村を代表する図書館：地図に入れる場所（libs.json）を作る（GitHub Actions で動かす）。

  python build.py <元データのフォルダ> <出力 libs.json>

- 範囲は地域通貨（P）の地図と同じ：23区・多摩の30市町村・埼玉の地図の枠に入る市町（area.json）
- 1つの区・市・町・村から1館。中央館（中央図書館）・本館を選ぶ（下の PICK）。松伏町は図書館がない（公民館の図書室だけ）ので入れない
- 代表する館のほかに、ほかの一覧に載っていない館（中野区の地域館など）を MORE に書いて足す
- すでに地図にある館（板橋区・練馬区・北区・豊島区・和光市・戸田市・朝霞市・蕨市）は、その場所をそのまま使う（@ID）
- 名前と所在地は、国立国会図書館「ISIL 管理台帳ファイル」（公共図書館、パブリックドメイン）。位置は国土地理院の住所検索
- split.py が、この libs.json を地図のデータ（idx.json・q.json・d/・pick.json）に入れる
"""
import csv
import datetime
import json
import os
import re
import sys
import time
import unicodedata
import urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fetch import get  # noqa: E402

RAW, OUT = sys.argv[1:3]
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
TODAY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()
GSI = "https://msearch.gsi.go.jp/address-search/AddressSearch?q="
MUNI = "https://maps.gsi.go.jp/js/muni.js"
PREV = "https://raw.githubusercontent.com/amefuto8855-max/itabashi-map/libs-src/geo.json"
ISIL_PAGE = "https://www.ndl.go.jp/jp/library/isil/index.html"

# 区・市・町・村ごとの代表する図書館（ISIL 管理台帳の名前。@ はすでに地図にある場所の ID）
# 23区と多摩は、東京都公立図書館オールガイドで各自治体の最初に載っている館（中央館）と同じ
PICK = {
    "千代田区": "千代田区立千代田図書館", "中央区": "中央区立京橋図書館", "港区": "港区立みなと図書館", "新宿区": "新宿区立中央図書館",
    "文京区": "文京区立真砂中央図書館", "台東区": "台東区立中央図書館", "墨田区": "墨田区立ひきふね図書館", "江東区": "江東区立江東図書館",
    "品川区": "品川区立品川図書館", "目黒区": "目黒区立八雲中央図書館", "大田区": "大田区立大田図書館", "世田谷区": "世田谷区立中央図書館",
    "渋谷区": "渋谷区立中央図書館", "中野区": "中野区立中央図書館", "杉並区": "杉並区立中央図書館", "豊島区": "@3-42", "北区": "@3-31",
    "荒川区": "荒川区立中央図書館", "板橋区": "@3-07", "練馬区": "@3-22", "足立区": "足立区立中央図書館", "葛飾区": "葛飾区立中央図書館",
    "江戸川区": "江戸川区立中央図書館",
    "八王子市": "八王子市中央図書館", "立川市": "立川市中央図書館", "武蔵野市": "武蔵野市立中央図書館", "三鷹市": "三鷹市立三鷹図書館",
    "青梅市": "青梅市中央図書館", "府中市": "府中市立中央図書館", "昭島市": "昭島市民図書館", "調布市": "調布市立中央図書館",
    "町田市": "町田市立中央図書館", "小金井市": "小金井市立図書館", "小平市": "小平市中央図書館", "日野市": "日野市立中央図書館",
    "東村山市": "東村山市立中央図書館", "国分寺市": "国分寺市立本多図書館", "国立市": "くにたち中央図書館", "福生市": "福生市立中央図書館",
    "狛江市": "狛江市立中央図書館", "東大和市": "東大和市立中央図書館", "清瀬市": "清瀬市立中央図書館", "東久留米市": "東久留米市立中央図書館",
    "武蔵村山市": "武蔵村山市立雷塚図書館", "多摩市": "多摩市立中央図書館", "稲城市": "稲城市立中央図書館", "羽村市": "羽村市図書館",
    "あきる野市": "あきる野市中央図書館", "西東京市": "西東京市中央図書館", "瑞穂町": "瑞穂町図書館", "日の出町": "日の出町立図書館",
    "檜原村": "檜原村立図書館", "奥多摩町": "奥多摩町立古里図書館",
    "さいたま市": "さいたま市立中央図書館", "川越市": "川越市立中央図書館", "川口市": "川口市立中央図書館", "所沢市": "所沢市立所沢図書館",
    "東松山市": "東松山市立図書館", "春日部市": "春日部市立中央図書館", "狭山市": "狭山市立中央図書館", "上尾市": "上尾市図書館",
    "草加市": "草加市立中央図書館", "越谷市": "越谷市立図書館", "蕨市": "@3-n0a12", "戸田市": "@3-45", "入間市": "入間市立図書館",
    "朝霞市": "@3-ne238", "志木市": "志木市立柳瀬川図書館", "和光市": "@3-44", "新座市": "新座市立中央図書館", "桶川市": "桶川市立中央図書館",
    "北本市": "北本市立中央図書館", "八潮市": "八潮市立八幡図書館", "富士見市": "富士見市立中央図書館", "三郷市": "三郷市立図書館",
    "蓮田市": "蓮田市図書館", "坂戸市": "坂戸市立中央図書館", "鶴ヶ島市": "鶴ヶ島市立中央図書館", "日高市": "日高市立図書館",
    "吉川市": "吉川市立図書館", "ふじみ野市": "ふじみ野市立上福岡図書館", "白岡市": "白岡市立図書館", "伊奈町": "伊奈町立図書館",
    "三芳町": "三芳町立中央図書館", "川島町": "川島町立図書館", "宮代町": "宮代町立図書館", "杉戸町": "杉戸町立図書館",
}
# 名前に「中央」がないが、東京都公立図書館オールガイドで最初に載っている館（中央館・本館）
KIND = {"千代田区": "中央館", "中央区": "中央館", "港区": "中央館", "墨田区": "中央館", "江東区": "中央館", "品川区": "中央館", "大田区": "中央館",
        "三鷹市": "中央館", "国分寺市": "中央館", "武蔵村山市": "中央館", "奥多摩町": "中央館", "小金井市": "本館", "羽村市": "本館", "昭島市": "本館"}
# すでに地図にある館の、おすすめのカードに出す説明（地図のデータの説明から）
WHY = {
    "3-07": "1階が子ども向けのフロアで、カフェもある区立の中央図書館です",
    "3-31": "大正時代の赤レンガ倉庫を生かした中央図書館で、蔵書は40万冊以上です",
    "3-42": "東池袋のライズアリーナビルにある中央図書館で、平日は22:00まで開いています",
    "3-22": "練馬区立図書館の中で、いちばん大きい館です",
    "3-44": "和光市本町にある市立図書館で、平日は20:00まで開いています",
    "3-45": "戸田市立中央図書館で、3階に郷土博物館があります",
    "3-ne238": "朝霞市立図書館の本館です",
    "3-n0a12": "蕨市立図書館の本館です",
}
# 代表する館のほかに足す館。22区のオープンデータ（ku.json）に図書館の一覧がない港区・中野区と、もとの一覧から漏れていた館。
# 名前と所在地は ISIL 管理台帳のもの（(区・市, 台帳の名前, 上書き)）。台帳にない館は、上書きに名前 n と所在地 ad を書く。
# sp＝説明の行、u＝公式ページ、so＝もとのページ、by＝運営の名前。中野区は図書館の「アクセス」のページ、北区は図書館のトップページで
# 確かめた（2026年12月）
NK = "https://library.city.tokyo-nakano.lg.jp/facility/"
NKS = ["https://library.city.tokyo-nakano.lg.jp/facility/access.html"]
NK_A, NK_B = "第2月曜、月の最後の金曜（例外あり）", "第2木曜、月の最後の金曜（例外あり）"
KT = "https://www.library.city.kita.lg.jp/viewer/info.html?id="
MORE = [
    ("港区", "東京都立中央図書館", {"id": "toritsu-chuo", "by": "東京都", "pos": (35.65213, 139.726517), "ld": "有栖川宮記念公園の中にある都立の図書館です。開館時間や休館日は、公式ページで確かめてください。"}),
    ("中野区", "中野区立野方図書館", {"u": NK + "nogata.html", "so": NKS, "sp": [
        ["時間", "9:00〜20:00"], ["休み", NK_A], ["最寄駅", "西武新宿線「野方」徒歩6分"], ["バス", "関東バス（中01）「野方駅」徒歩4分"]]}),
    ("中野区", "中野区立南台図書館", {"u": NK + "minamidai.html", "so": NKS, "sp": [
        ["時間", "9:00〜20:00"], ["休み", NK_B], ["最寄駅", "東京メトロ丸ノ内線「中野富士見町」徒歩10分"], ["バス", "京王バス（宿32・宿33）「南台図書館」徒歩1分／京王バス（宿45・渋63）「南台交差点」徒歩5分"]]}),
    ("中野区", "中野区立鷺宮図書館", {"u": NK + "saginomiya.html", "so": NKS, "sp": [
        ["時間", "9:00〜20:00"], ["休み", NK_B], ["最寄駅", "西武新宿線「鷺ノ宮」徒歩2分"], ["バス", "関東バス（阿01・阿03・萩06・萩07）「鷺ノ宮駅」徒歩2分"]]}),
    ("中野区", "中野区立江古田図書館", {"u": NK + "egota.html", "so": NKS, "sp": [
        ["時間", "9:00〜20:00"], ["休み", NK_A], ["最寄駅", "都営大江戸線「新江古田」徒歩12分／西武新宿線「沼袋」徒歩15分"], ["バス", "京王バス（中92）「丸山車庫」・関東バス（中41）「丸山営業所」徒歩2分"]]}),
    ("中野区", "中野区立上高田図書館", {"u": NK + "kamitakada.html", "so": NKS, "sp": [
        ["時間", "9:00〜20:00"], ["休み", NK_B], ["最寄駅", "西武新宿線「新井薬師前」徒歩7分"], ["バス", "関東バス（中12・中30・中41）・国際興業バス（池11）「上高田中通り」徒歩5分"]]}),
    ("中野区", "中野区立中野東図書館", {"u": NK + "nakanohigashi.html", "so": NKS, "sp": [
        ["時間", "9:00〜21:00"], ["休み", NK_B], ["最寄駅", "東京メトロ丸ノ内線・都営大江戸線「中野坂上」A1出口 徒歩2分"], ["バス", "都営バス（王78・宿91）「中野坂上」・京王バス（渋64）「中野坂上駅」徒歩3分"]]}),
    ("中野区", None, {"id": "nakano-minami", "n": "みなみのライブラリー", "ad": "弥生町4-27-11", "u": NKS[0], "so": NKS, "ld": "学校に併設された中野区立の図書館で、地域の人も使えます。", "sp": [
        ["時間", "10:00〜19:00（学校図書館の部分は、土曜・日曜と夏休みなどだけ使えます）"], ["休み", NK_A], ["バス", "京王バス（渋63・宿41）「南台交差点」徒歩3分・「富士高校」徒歩4分"]]}),
    ("中野区", None, {"id": "nakano-mihato", "n": "美鳩ライブラリー", "ad": "大和町4-26-5", "u": NKS[0], "so": NKS, "ld": "学校に併設された中野区立の図書館で、地域の人も使えます。", "sp": [
        ["時間", "10:00〜19:00（学校図書館の部分は、土曜・日曜と夏休みなどだけ使えます）"], ["休み", NK_A], ["バス", "関東バス（阿45）「大和町三丁目」徒歩8分"]]}),
    ("中野区", None, {"id": "nakano-daiichi", "n": "中野第一ライブラリー", "ad": "本町3-16-1", "u": NKS[0], "so": NKS, "ld": "学校に併設された中野区立の図書館で、地域の人も使えます。", "sp": [
        ["時間", "10:00〜19:00（学校図書館の部分は、土曜・日曜と夏休みなどだけ使えます）"], ["休み", NK_A], ["最寄駅", "東京メトロ丸ノ内線・都営大江戸線「中野坂上」3番出口 徒歩8分"], ["バス", "都営バス（王78・宿91）「宝仙寺前」徒歩6分"]]}),
    ("北区", "北区立赤羽西図書館", {"u": KT + "24", "sp": [["時間", "平日 9:00〜19:00（土日祝は、公式ページで確かめてください）"]]}),
    ("北区", "北区立滝野川西図書館", {"u": KT + "23", "sp": [["時間", "平日 9:00〜20:00（土日祝は、公式ページで確かめてください）"]]}),
    ("北区", "東京都北区ジェイトエル", {"n": "ジェイトエル（図書館の受取窓口）", "so": [KT + "434"], "ld": "予約した本を受け取れる、北区立図書館の窓口がある区の施設です。", "sp": [["時間", "受取窓口 7:30〜22:00"]]}),
    ("和光市", "和光市図書館下新倉分館", {}),
    ("戸田市", "戸田市立図書館美笹分室", {}),
    ("戸田市", "戸田市立図書館下戸田分室", {}),
    ("戸田市", "戸田市立図書館下戸田南分室", {}),
    ("蕨市", "蕨市立図書館北町分館", {}),
    ("蕨市", "蕨市立図書館塚越分館", {}),
    ("蕨市", "蕨市立図書館錦町分館", {}),
]


def nfkc(s):
    return unicodedata.normalize("NFKC", str(s or "")).strip()


def load(p, default=None):
    if not os.path.exists(p):
        return default
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def muni_of(city):
    """ISIL の市区町村（さいたま市浦和区・西多摩郡瑞穂町）→ 地図の区・市・町・村（さいたま市・瑞穂町）"""
    c = re.sub(r"^.+?郡", "", nfkc(city).replace(" ", ""))
    m = re.match(r"^(.+?市)", c)
    return m.group(1) if m else c


def kanji_num(s):
    k = {"〇": 0, "一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}
    if "十" in s:
        a, _, b = s.partition("十")
        return (k.get(a, 1) if a else 1) * 10 + (k.get(b, 0) if b else 0)
    return int("".join(str(k[c]) for c in s))


def norm(a):
    """住所を「〇〇1-2-3」の形にそろえる（建物名はのぞく）"""
    a = nfkc(a).replace("ヶ", "ケ").replace("大字", "")
    a = re.sub(r"(?<=[町村])字(?=\D)", "", a)
    a = re.sub(r"[－‐−―ｰー](?=\d)", "-", a)
    a = re.sub(r"(?<=\d)[－‐−―ｰー]", "-", a)
    a = re.sub(r"(?<=\d)\s.*$", "", a)
    a = re.sub(r"\s+", "", a)
    a = re.sub(r"([〇一二三四五六七八九十]+)丁目", lambda m: "%d-" % kanji_num(m.group(1)), a)
    a = re.sub(r"(\d+)丁目", r"\1-", a)
    a = re.sub(r"(\d+)番地?の?", r"\1-", a)
    a = re.sub(r"(\d+)号", r"\1", a)
    m = re.match(r"^(\D*?\d+(?:-\d+){0,3})", a)
    return (m.group(1) if m else a).rstrip("-")


def codes():
    """区・市・町・村のコード（国土地理院の muni.js）。地図のファイル名に使う"""
    out = {}
    try:
        raw, _ = get(MUNI)
        for m in re.finditer(r"'(\d+),([^,]+),(\d{5}),([^']+)'", raw.decode("utf-8", "replace")):
            name = re.sub(r"^.+?郡", "", nfkc(m.group(4)).replace(" ", "").replace("　", ""))
            if m.group(2) in ("東京都", "埼玉県"):
                out.setdefault(name, m.group(3))
    except Exception as e:  # noqa: BLE001
        print("区・市・町・村のコードを読めませんでした", repr(e)[:160])
    out.setdefault("さいたま市", "11100")
    return out


def main():
    area = load(os.path.join(ROOT, "area.json"))["a"]
    munis = [m for m in area if m != "東京都"]
    rows = list(csv.reader(open(os.path.join(RAW, "isil.csv"), encoding="utf-8")))
    head, body = rows[0], rows[1:]
    ci = {k: next(i for i, h in enumerate(head) if k in h) for k in ("ISIL", "機関名Institution", "都道府県", "市区町村", "町名番地", "URL", "更新日")}
    lib = {}
    for r in body:
        lib[(muni_of(r[ci["市区町村"]]), nfkc(r[ci["機関名Institution"]]))] = r
    prev = {}
    try:
        raw, _ = get(PREV, tries=2, timeout=60)
        prev = json.loads(raw)
    except Exception as e:  # noqa: BLE001
        print("前回の位置はありません", repr(e)[:120])
    geo, code = {}, codes()
    areas, tags, items, pick, miss = [], [], [], [], []

    def ti(t):
        if t not in tags:
            tags.append(t)
        return tags.index(t)

    labels = []

    def li(t):
        if t not in labels:
            labels.append(t)
        return labels.index(t)

    def locate(pref, city, addr):
        """住所の位置を、国土地理院の住所検索で調べる（前に調べたものは使い回す）→ ([緯度, 経度, 見つかった住所], 細かさ 0号・1番地・2町)"""
        city_s = re.sub(r"^.+?郡", "", city)
        q = pref + city + addr
        key = norm(q)
        g = prev.get(key)
        heads = (pref + city.replace(" ", ""), pref + city_s.replace(" ", ""))  # 郡のある町・村は、郡を付けた名前と付けない名前の両方
        for qq in ([q, pref + city_s + addr] if city_s != city else [q]):
            if g:
                break
            try:
                raw, _ = get(GSI + urllib.parse.quote(qq), tries=3, timeout=30)
                res = json.loads(raw)
                hit = next((x for x in res if nfkc(x.get("properties", {}).get("title", "")).replace(" ", "").startswith(heads)), None)
                if hit:
                    lng, lat = hit["geometry"]["coordinates"]
                    g = [round(lat, 6), round(lng, 6), hit["properties"]["title"]]
                else:
                    print("  住所検索で見つかりません", qq, [x.get("properties", {}).get("title", "") for x in res[:3]])
            except Exception as e:  # noqa: BLE001
                print("  住所を調べられませんでした", qq, repr(e)[:120])
            time.sleep(0.5)
        if not g:
            return None, 2
        geo[key] = g
        t = nfkc(g[2])
        tk = norm(re.sub(r"(?<=[都県])[^都県市区町村]+?郡", "", t))
        kk = norm(re.sub(r"(?<=[都県])[^都県市区町村]+?郡", "", q))
        ok = tk and (tk == kk or kk.startswith(tk + "-"))
        return g, 0 if ok and t.endswith("号") else 1 if ok and (t.endswith("番") or t.endswith("番地")) else 2

    def item(m, iid, name, pref, city, addr, own, g, prec):
        if m not in areas:
            areas.append(m)
        ad = re.sub(r"^.+?郡", "", city) + addr
        return {"i": iid, "c": "3", "s": "3-9", "n": name, "a": areas.index(m), "ad": ad, "y": g[0], "x": g[1],
                "f": {0: 0, 1: 1 | 128, 2: 1 | 8}[prec],
                "tg": [ti(x) for x in ("目的:本を読む・借りる", "施設の種類:図書館", "料金:無料", "時間・天候:屋内", "エリア:" + m, "運営:" + own, "情報源:一覧の情報")],
                "lq": 0, "gq": name + " " + pref + ad, "ck": TODAY}

    for m in munis:
        want = PICK.get(m)
        if not want:
            print("代表する図書館を決めていません", m)
            continue
        if want.startswith("@"):
            pick.append([want[1:], WHY.get(want[1:], "")])
            continue
        r = lib.get((m, want))
        if not r:
            miss.append(m + "：" + want)
            continue
        pref, city, addr = nfkc(r[ci["都道府県"]]), nfkc(r[ci["市区町村"]]), nfkc(r[ci["町名番地"]])
        g, prec = locate(pref, city, addr)
        if not g:
            miss.append(m + "：" + want + "（位置がわかりません）")
            continue
        name = nfkc(r[ci["機関名Institution"]])
        kind = KIND.get(m) or ("中央館" if "中央" in name else "本館" if any(k[0] == m and k[1] != want and k[1].startswith(want) for k in lib) else "")
        why = (m + "の図書館の" + kind + "です") if kind else (m + "を代表する図書館です")
        iid = "lb-" + (code.get(m) or "x" + str(len(items)))
        o = item(m, iid, name, pref, city, addr, m + "立", g, prec)
        o["ld"] = why + "。開館時間や休館日は、公式ページで確かめてください。"
        u = nfkc(r[ci["URL"]])
        if u.startswith("http"):
            o["u"] = u
        items.append(o)
        pick.append([iid, why])
    n_pick = len(items)
    # 代表する館のほかに足す館（分類は、代表する館の「3-9」ではなく、ふつうの図書館の「3」）
    for m, want, e in MORE:
        r = lib.get((m, want)) if want else None
        if want and not r:
            miss.append(m + "：" + want)
            continue
        if r:
            pref, city, addr = nfkc(r[ci["都道府県"]]), nfkc(r[ci["市区町村"]]), nfkc(r[ci["町名番地"]])
            iid = "lb-" + (e.get("id") or re.sub(r"\D", "", r[ci["ISIL"]]))
        else:
            pref, city, addr, iid = "東京都", m, e["ad"], "lb-" + e["id"]
        addr = re.sub(r"^(\D+\d+(?:丁目|-)?[\d-]*\d)(?=[^\d\s\-番号丁の])", r"\1 ", addr)  # 「4-35高輪子ども中高生プラザ」：建物の名前の前を空ける
        g, prec = (list(e["pos"]) + [""], 0) if e.get("pos") else locate(pref, city, addr)
        if not g:
            miss.append(m + "：" + (want or e["n"]) + "（位置がわかりません）")
            continue
        own = e.get("by") or m + "立"
        o = item(m, iid, e.get("n") or nfkc(r[ci["機関名Institution"]]), pref, city, addr, own, g, prec)
        o["s"] = "3"
        o["ld"] = e.get("ld") or (own + "の図書館です。" + ("" if e.get("sp") else "開館時間や休館日は、公式ページで確かめてください。"))
        u = e.get("u") or (nfkc(r[ci["URL"]]) if r else "")
        if u.startswith("http"):
            o["u"] = u
        if e.get("so"):
            o["so"] = e["so"]
        if e.get("sp"):
            o["sp"] = [[li(k), v] for k, v in e["sp"]]
        items.append(o)
    out = {
        "v": 1, "made": TODAY, "areas": areas, "cats": {}, "tags": tags, "labels": labels, "codes": {m: code[m] for m in areas if m in code},
        "src": [["ISIL 管理台帳ファイル（公共図書館）", ISIL_PAGE, (load(os.path.join(RAW, "isil.json"), {}) or {}).get("date") or TODAY]],
        "items": items, "pick": {"t": "区・市・町・村を代表する図書館", "k": "lib", "items": pick},
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(RAW, "geo.json"), "w", encoding="utf-8") as f:
        json.dump(geo, f, ensure_ascii=False, indent=0)
    print("libs.json", n_pick, "館（地図にある館を合わせて", len(pick), "館）と、そのほかの館", len(items) - n_pick, "／見つからない", miss,
          "／位置の細かさ", {k: sum(1 for o in items if (o["f"] & 9) == v) for k, v in (("号", 0), ("番地", 1), ("町", 9))})


if __name__ == "__main__":
    main()
