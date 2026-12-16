"""いたばしPayの加盟店一覧から、地図にまだない店のうち、地図の分類に入る店を選んで pay.json を作る。

  python build.py <加盟店一覧の txt> <地図のフォルダ（idx.json・d/・tr/net.json があるところ）> <出力 pay.json> [--review]

- 加盟店一覧は手元のファイルを使う（決済番号が入っているので、リポジトリには入れない）。決済番号は読まない
- 一覧は、大分類の中で ID が文字の順に並んだまとまりごとに業種が分かれている。そのまとまりと店名から、地図の分類を決める
- 地図の分類に入る店：美容室・理容室・ネイル・エステ・マッサージ・整体・接骨院、銭湯・サウナ、ジム・ヨガ・格闘技・ゴルフ練習場など、
  パン・菓子・惣菜の店、バー・カフェ、博物館・ギャラリー
- 入れない店：コンビニ・スーパー・ドラッグストア・薬局・医院・物販・食材の店（米・酒・茶・青果・精肉・鮮魚）・ペット・教室・事務所など、
  地図に分類がない店。店名だけでは種類がわからない店。位置が仮の値の店（BENTO_〜）
- 地図にすでにある店（名前が同じか似ていて近くにある店）は足さない。同じ店が一覧に2回ある時は1つにする
- split.py が、この pay.json を地図のデータ（idx.json・q.json・d/）に入れる
- 足す店と、地図にすでにある加盟店（on：地図の項目の ID）には、split.py で「支払い:いたばしPay」のタグを付ける
"""
import collections
import datetime
import functools
import glob
import json
import math
import os
import re
import sys
import unicodedata

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "food"))
import rules  # noqa: E402  tools/food/rules.py：店名から飲食店の分類を決める決まり

try:
    import pykakasi  # 名前をローマ字にして、英字とかなの名前を比べる（pip install pykakasi）
    KKS = pykakasi.kakasi()
except ImportError:
    KKS = None

SRC, MAP, OUT = sys.argv[1:4]
REVIEW = "--review" in sys.argv
TODAY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()

PAY_TAG = "支払い:いたばしPay"
SUB_NAME = {
    "13-1": "美容室", "13-2": "理容室", "13-3": "マッサージ・指圧", "13-4": "ネイル・エステ", "13-5": "整体・リラクゼーション", "13-6": "接骨院・整骨院",
    "14-1": "銭湯", "14-2": "サウナ・スパ",
    "2-3": "民間ジム", "2-6": "パーソナルジム", "2-8": "ヨガ・ピラティス", "2-9": "格闘技ジム", "2-11": "ゴルフ練習場・クライミングジム",
}
NEW_SUBS = {"13-4": "ネイル・エステ", "13-5": "整体・リラクゼーション", "13-6": "接骨院・整骨院（施術所）", "2-11": "民間のゴルフ練習場・クライミングジム"}

# 店名だけでは種類がわからない店、または一覧のまとまりと店名から決めた種類で、名前から決まらないもの（ID → 分類）
# "food" は飲食店の決まり（rules.sub_of）で分ける。ここにない店は、まとまりと店名の決まりで分ける
MANUAL = {
    # 運動（暮らす・遊ぶのまとまりにある、ジム・ヨガ・格闘技など）
    1773: "2-6",   # TIMELESS BODY
    2629: "2-3",   # フィッツミー東京大山店（タニタのサーキットトレーニングのジム）
    2630: "2-3",   # フィッツミー東京ときわ台店
    1820: "2-6",   # MKジム板橋店
    1879: "2-6",   # MKジム 大山店
    1310: "2-6",   # FOR97GYM
    2878: "2-6",   # BEAT PRIVATE GYM
    2882: "2-6",   # パーソナルジムGOLAZO
    745: "2-6",    # 加圧トレーニング専門スタジオ ミュー成増
    1202: "2-6",   # ライトパーソナルジムときわ台
    1566: "2-6",   # 40代以降女性専門パーソナルエクササイズ＆コンディショニング アイリー
    2467: "2-6",   # パーソナルトレーニングジムANZE
    94: "2-6",     # リラックスフィットネス メナレス
    2378: "2-8",   # ヨギフィール赤塚
    2379: "2-8",   # ヨギフィールときわ台
    2858: "2-8",   # ヨガ&ピラティス スタジオふたば
    1458: "2-9",   # 格闘技コミュニティファイトレときわ台
    1140: "2-9",   # 格闘技コミュニティファイトレ
    1378: "2-9",   # Foldi Gorilla GYM
    1939: "2-9",   # パーソナルミット下赤塚店
    2025: "2-11",  # グリーンオンGreenOn24時間インドアゴルフ練習場
    810: "2-11",   # RE:BIRTH GOLF STUDIO
    2670: "2-11",  # the FACTORY Climbing Gym
    # 美容（まとまりの外にある店）
    2419: "13-5",  # つきのわ整体
    1924: "13-5",  # 王整体院
    2315: "13-4",  # フェイシャルエステ、脱毛サロン「ルポラパン」
    # 出かける
    1728: "5",     # 植村冒険館
    49: "5",       # 駄菓子屋ゲーム博物館
    2663: "5",     # ギャラリーろくさん
    # 食べる（遊ぶ・買うのまとまりにある、バー・カフェ・持ち帰りの店）
    1944: "101-1",  # Lounge TOKIWA
    2304: "food",  # BARバナナムーン
    2600: "food",  # アミューズメントBAR A-holic
    793: "food",   # スナック ろじうら
    848: "food",   # 餃子BAR CoCo
    906: "food",   # Razzle Dazzle Diner&Darts
    962: "food",   # ちょいのみ Rin
    1280: "111-1",  # 保護猫カフェCAT'S INN TOKYO
    1332: "food",  # くんちゃんずDivers&bikers Cafe
    1182: "112-5",  # おにぎり鈴丸
    25: "112-5",   # ミート＆デリカ みや
    2812: "112-5",  # 焼魚の店 三平
    1790: "105-1",  # 謝謝餃子
    1330: "113-1",  # えびすや蒲鉾店
    962: "101-2",  # ちょいのみ Rin
    906: "101-1",  # Razzle Dazzle Diner&Darts
    388: "13-5",   # 持続圧マッサージ FORGOOD
    2711: "13-4",  # 爪切り屋 まる（美容・理容のまとまりにある、爪の店）
}
# 地図にある店と同じ店（名前の書き方がちがい、名前では比べられないもの）
SAME_AS = {
    823: "理容室 A/Z",
    978: "Youres 美容室",
    1769: "ヴィザヴィプルンプアン",
}
SKIP = {
    2539,  # 都立北園高校購買部（学校の売店）
    2847,  # 富士食品株式会社
    1116,  # ロックフィールド（会社の名前）
    1385,  # 安藤製菓(株)（製造の会社）
    874,   # 中野製菓株式会社（製造の会社）
    1695,  # 赤ちゃん筆センター（美容・理容のまとまりにあるが、筆の店）
}

# 入れない店（店名でわかるもの）
NOT_HERE = re.compile(r"薬局|ドラッグ|歯科|医院|クリニック|診療所|助産院|訪問|リハビリ|ペット|犬|猫|dog|Dog|DOG|ドッグ|動物病院|獣医|トリミング|Trimming|Grooming|霊園|供養"
                      r"|教室|スクール|School|学院|アカデミー|塾|学習|株式会社|有限会社|\(株\)|\(有\)|（株）|（有）")

# 美容・マッサージの店名の手がかり（上から順に見る）
BEAUTY = [
    ("13-6", re.compile(r"接骨|整骨|ほねつぎ")),
    ("13-5", re.compile(r"整体|カイロ|ストレッチ|もみほぐし|ほぐし|もみらく|リラク|relax|Relax|RELAX|リンパ|アロマ|aroma|タイ古式|タイリラク|リフレ|足つぼ|フスフレーゲ|"
                        r"ヘッドスパ|ボディケア|ヒーリング|healing|Healing|テラピー|セラピー|Re\.Ra\.Ku|揉")),
    ("13-3", re.compile(r"鍼|はり|針灸|灸|きゅう|指圧|按摩|マッサージ|治療院|治療室|療術")),
    ("13-1", re.compile(r"まつ毛|まつげ|睫毛|eyelash|EYELASH|Eyelash|アイラッシュ|マツエク|アイブロウ|eyebrow|Eyebrow")),
    ("13-4", re.compile(r"ネイル|nail|Nail|NAIL|爪|エステ|esthe|脱毛|フェイシャル|facial|Facial|痩身|小顔|よもぎ|YOSA|シェービング|毛穴|肌|ワミレス|エイジング|"
                        r"ホワイトニング|美顔|美温|たるみ|体質")),
    ("13-2", re.compile(r"理容|理髪|バーバー|barber|BarBer|BARBER|床屋|ヘアーサロン|ヘアサロン")),
    ("13-1", re.compile(r"美容|ヘア|hair|Hair|HAIR|髪|カット|cut|Cut|CUT|カラー|color|Color")),
]
# まとまりの種類を決める手がかり
KIND = [
    ("hair", re.compile(r"美容|理容|ヘア|hair|Hair|HAIR|髪|カット|バーバー|Barber|BARBER")),
    ("beauty", re.compile(r"整体|ネイル|nail|Nail|NAIL|エステ|リラク|もみほぐし|鍼|脱毛|まつげ|eyelash|サロン|salon|Salon|接骨|整骨")),
    ("bath", re.compile(r"湯$|湯\s|サウナ|温泉")),
    ("bread", re.compile(r"パン|ベーカリー|ブーランジェリー|Bakery|bakery")),
    ("sweets", re.compile(r"菓子|パティスリー|Pâtisserie|patisserie|ケーキ|洋菓子|和菓子|菓子司|製菓|シフォン|chiffon")),
    ("deli", re.compile(r"惣菜|からあげ|丼|弁当|やきとり|屋台|中華")),
]


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "").strip()


def meters(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 6371000 * 2 * math.asin(math.sqrt(h))


# ---- 名前を比べる（tools/food/build.py と同じ考え方） ----
VARIANT = str.maketrans({"髙": "高", "﨑": "崎", "舘": "館", "邊": "辺", "邉": "辺", "澤": "沢", "濱": "浜", "齋": "斎", "齊": "斉", "國": "国",
                         "龍": "竜", "瀧": "滝", "藏": "蔵", "惠": "恵", "眞": "真", "櫻": "桜", "ヶ": "ケ", "ヵ": "カ"})
SMALL = str.maketrans("ぁぃぅぇぉっゃゅょゎゕゖ", "あいうえおつやゆよわかけ")
# 店の種類をあらわす言葉。名前を比べるときはのぞく
GENERIC = re.compile("|".join(sorted(map(re.escape, (
    "美容室 美容院 ヘアーサロン ヘアサロン ヘアーメイク ヘアメイク ヘアー ヘア 理容室 理容 カットハウス サロン 整骨院 接骨院 鍼灸院 鍼灸 整体院 整体 治療院 治療室"
    " マッサージ もみほぐし リラクゼーション ネイルサロン ネイル エステサロン エステ プライベートサロン パーソナルジム パーソナルトレーニングジム パーソナル ジム"
    " 銭湯 パン工房 ベーカリー ブーランジェリー パティスリー 洋菓子店 洋菓子 和菓子司 御菓子司 和菓子 お菓子 菓子 からあげ専門 お惣菜 惣菜 カフェ 喫茶 バー"
    " メンズ バーバー メイク アンド hair salon nail gym studio beauty bakery cafe bar barber men's mens make and").split()), key=len, reverse=True)))
PLACE_TAIL = [None]
PLACE_END = [None]


def light(s):
    s = nfkc(s).lower().translate(VARIANT)
    s = re.sub(r"(株式会社|有限会社|合同会社|\(株\)|\(有\))", " ", s)
    s = unicodedata.normalize("NFD", s)
    s = "".join(c for c in s if not unicodedata.combining(c) or c in "゙゚")
    return unicodedata.normalize("NFC", s)


def kfold(s):
    s = "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)
    s = "".join(c for c in unicodedata.normalize("NFD", s) if c not in "゙゚")
    s = unicodedata.normalize("NFC", s).translate(SMALL)
    return re.sub(r"[^0-9a-zぁ-ゖ一-鿿々〆]", "", s)


@functools.lru_cache(maxsize=None)
def roma(t):
    if not KKS or not t.strip():
        return ""
    r = "".join(x["hepburn"] for x in KKS.convert(t))
    r = re.sub(r"[^a-z0-9]", "", nfkc(r).lower())
    r = re.sub(r"m(?=[bp])", "n", r)
    for a, b in (("ou", "o"), ("oo", "o"), ("uu", "u"), ("aa", "a"), ("ii", "i"), ("ee", "e")):
        r = r.replace(a, b)
    return r


@functools.lru_cache(maxsize=None)
def split_name(s):
    """(店の種類と支店名をのぞいた名前, 支店の場所, その名前のローマ字)"""
    t = GENERIC.sub(" ", light(s))
    t = re.sub(r"[()（）\[\]［］【】「」『』〈〉<>]", " ", t).strip()
    br = ""
    m = PLACE_TAIL[0].search(t) if PLACE_TAIL[0] else None
    if not (m and kfold(t[:m.start()])):
        m = re.search(r"\s(\S+?)(駅前|駅|[東西南北]口)?(\d+号|本)?店$", t)
    if m and kfold(t[:m.start()]):
        br = m.group(1) + (m.group(2) if (m.group(2) or "").endswith("口") else "")
        t = t[:m.start()]
    else:
        t = re.sub(r"(\d+号|本)店$", "", t)
    return kfold(t), kfold(br), roma(t)


def lcs_len(a, b):
    best, prev = 0, [0] * (len(b) + 1)
    for i in range(1, len(a) + 1):
        cur = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                cur[j] = prev[j - 1] + 1
                best = max(best, cur[j])
        prev = cur
    return best


def same_shop(a, b):
    """3・2 = 同じ店とみてよい、1 = すぐ近くの時だけ同じ店とみる、0 = 別の店"""
    x, y = kfold(light(a)), kfold(light(b))
    if not x or not y:
        return 0
    if x == y:
        return 3
    (ca, ba, ra), (cb, bb, rb) = split_name(a), split_name(b)
    if ba and bb and ba not in bb and bb not in ba:
        return 0
    s, l = sorted(((ca if len(ca) >= 2 else x), (cb if len(cb) >= 2 else y)), key=len)
    rs, rl = sorted((ra, rb), key=len)
    if s == l or (len(rs) >= 4 and rs == rl):
        return 3
    if len(ca) >= 4 and len(cb) >= 4 and abs(len(ca) - len(cb)) <= 2 and lcs_len(ca, cb) >= 0.8 * min(len(ca), len(cb)):
        return 2  # 1字ちがい
    edge = lambda s, l: l.startswith(s) or l.endswith(s)  # noqa: E731
    if (len(s) >= 3 and edge(s, l)) or (len(rs) >= 6 and edge(rs, rl)):
        return 2
    if len(s) >= 2 and (edge(s, l) or s in l):
        return 1
    return 0


@functools.lru_cache(maxsize=None)
def skel(s):
    """読みの子音の並び（英字の名前と、かなの名前を比べる。ブロッサム・Blossom → brsm）"""
    t = GENERIC.sub(" ", light(s))
    t = re.sub(r"[()（）\[\]［］【】「」『』〈〉<>]", " ", t).strip()
    m = PLACE_END[0].search(t) if PLACE_END[0] else None
    if m and t[:m.start()].strip():
        t = t[:m.start()]  # 終わりの町名・駅名（「〇〇ときわ台」「〇〇 成増店」）
    r = "".join(x["hepburn"] for x in KKS.convert(t)) if KKS else t
    r = nfkc(r).lower()
    for a, b in (("ch", "C"), ("sh", "s"), ("th", "s"), ("ph", "f"), ("qu", "k"), ("ck", "k"), ("x", "ks")):
        r = r.replace(a, b)
    r = re.sub(r"c(?=[eiy])", "s", r).replace("c", "k").replace("C", "c")
    r = r.replace("l", "r").replace("v", "b").replace("z", "s").replace("g", "k").replace("d", "t").replace("b", "p")  # 濁音と清音も同じにする
    r = re.sub(r"[^a-z0-9]", "", r)
    r = re.sub(r"[aeiouhwy]", "", r)
    return re.sub(r"(.)\1+", r"\1", r)


def lcsq(a, b):
    """いちばん長い共通の部分列の長さ"""
    prev = [0] * (len(b) + 1)
    for i in range(1, len(a) + 1):
        cur = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            cur[j] = prev[j - 1] + 1 if a[i - 1] == b[j - 1] else max(prev[j], cur[j - 1])
        prev = cur
    return prev[-1]


def same_sound(a, b, d, short=True):
    """読みの子音の並びが同じか近く、近くにある（short：子音2つの短い名前も比べる）"""
    x, y = skel(a), skel(b)
    if not x or not y:
        return False
    sh, lo = sorted((x, y), key=len)
    dice = 2 * lcsq(sh, lo) / (len(sh) + len(lo))
    if len(sh) >= 4 and lcs_len(sh, lo) < 3:
        return False  # 子音がばらばらに合っているだけ
    if len(sh) >= 4:
        return (dice >= 0.85 and d <= 150) or (len(sh) >= 5 and dice >= 0.8 and d <= 40)
    edge = lo.startswith(sh) or lo.endswith(sh)
    if len(sh) == 3:
        return edge and d <= 40
    return short and len(sh) == 2 and edge and d <= 15


def norm_addr(a):
    """住所を比べる形（板橋区〇〇町1-2-3。建物名はのぞく）"""
    a = nfkc(a)
    a = re.sub(r"[－‐−―ｰ]", "-", a)
    a = re.sub(r"\s+", "", a)
    a = re.sub(r"^(\d{3}-\d{4})", "", a)
    a = re.sub(r"^東京都", "", a)
    a = re.sub(r"(\d+)丁目", r"\1-", a)
    a = re.sub(r"(\d+)番地?", r"\1-", a)
    a = re.sub(r"(\d+)号", r"\1", a)
    m = re.match(r"^(板橋区\D+?\d+(?:-\d+){0,3})", a)
    return m.group(1).rstrip("-") if m else ""


def pretty_addr(a):
    a = nfkc(a)
    a = re.sub(r"(?<=\d)\s*[-ー－‐−―ｰ]\s*(?=\d)", "-", a)  # 番地のつなぎの字をそろえる
    a = re.sub(r"^〒?\s*\d{3}-?\d{3,4}\s*", "", a)  # 郵便番号（「175-0094」「1740043」「173-001」など）
    a = re.sub(r"^東京都\s*", "", a)
    a = re.sub(r"^板橋区\s+", "板橋区", a)
    return re.sub(r"\s+", " ", a).strip()


def clean_name(s):
    s = nfkc(s)
    s = re.sub(r"^(株式会社|有限会社|合同会社|\(株\)|\(有\))\s*|\s*(株式会社|有限会社|合同会社|\(株\)|\(有\))$", "", s)  # 会社の種類は名前に出さない
    s = re.sub(r"\s+", " ", s)
    return s.strip()


# ---- 加盟店一覧を読む ----
ROW = re.compile(r"^\s*\[ID: (\d+)\] (.+?) \| 住所: (.*?) \| 座標: ([\d.]+),([\d.]+) \|")


def read_list(path):
    rows, big = [], ""
    with open(path, encoding="utf-8") as f:
        for ln in f:
            m = re.match(r"\s*【大分類: (.+?)】", ln)
            if m:
                big = m.group(1)
                continue
            m = ROW.match(ln)
            if m:
                rows.append({"id": int(m.group(1)), "name": clean_name(m.group(2)), "addr": pretty_addr(m.group(3)),
                             "pos": (float(m.group(4)), float(m.group(5))), "big": big})
    # まとまり：同じ大分類の中で、ID の文字の順が戻ったところで区切る
    blk, prev, pbig = -1, None, None
    for r in rows:
        k = str(r["id"])
        if r["big"] != pbig or (prev is not None and k < prev):
            blk += 1
        r["blk"], prev, pbig = blk, k, r["big"]
    kinds = {}
    for b in sorted({r["blk"] for r in rows}):
        names = [r["name"] for r in rows if r["blk"] == b]
        best, bn = "misc", 0
        for k, rx in KIND:
            n = sum(1 for x in names if rx.search(x))
            if n > bn:
                best, bn = k, n
        kinds[b] = best if bn >= max(2, 0.3 * len(names)) else "misc"
    for r in rows:
        r["kind"] = kinds[r["blk"]]
    return rows


def food_sub(name):
    k = rules.sub_of(name)
    a, b = k.split("-")
    return "%d-%s" % (100 + int(a), b)


def classify(r):
    """(分類, 足すタグ) を返す。入れない店は (None, why)"""
    n, kind = r["name"], r["kind"]
    if r["big"] in ("食べる", "非表示", "泊まる"):
        return None, r["big"]
    if r["id"] in SKIP:
        return None, "skip"
    if r["id"] in MANUAL:
        s = MANUAL[r["id"]]
        return (food_sub(n) if s == "food" else s), []
    if NOT_HERE.search(n) and kind not in ("bread", "sweets", "deli"):
        return None, "not"
    if kind == "bread":
        s = food_sub(n)
        return ("111-1" if s == "111-1" else "113-1"), ["施設の種類:パン", "条件:テイクアウト"]
    if kind == "sweets":
        s = food_sub(n)
        if s == "111-1":
            return s, ["施設の種類:和菓子・洋菓子"]
        return "113-1", ["施設の種類:和菓子・洋菓子", "条件:テイクアウト"]
    if kind == "deli":
        s = food_sub(n)
        if not s.startswith("112-"):
            s = "112-5"
        return s, ["条件:テイクアウト"]
    if kind == "bath":
        if re.search(r"サウナ|スパ|SPA|健康ランド", n):
            return "14-2", []
        return ("14-1", []) if re.search(r"湯|温泉", n) else (None, "not")
    if kind == "hair":
        return ("13-2" if BEAUTY[5][1].search(n) else "13-1"), []
    if kind == "beauty" or (r["big"] == "暮らす" and kind == "misc") or (r["big"] == "買う" and kind == "misc"):
        for s, rx in BEAUTY:
            if rx.search(n):
                if s in ("13-1", "13-2") and kind not in ("hair", "beauty"):
                    continue  # 美容室・理容室は、美容・理容のまとまりの店だけ（「カラー」「カット」などの言葉はほかの店にもある）
                if s == "13-1" and kind == "beauty" and not BEAUTY[3][1].search(n) and not re.search(r"美容|ヘア|hair|Hair|HAIR|髪", n):
                    continue
                return s, []
        if kind == "hair":
            return "13-1", []
        return None, "unknown" if kind == "beauty" else "not"
    return None, "not"


def main():
    rows = read_list(SRC)
    idx = json.load(open(os.path.join(MAP, "idx.json"), encoding="utf-8"))
    M = idx["meta"]
    old_ids = set()
    if os.path.exists(OUT):
        old_ids = {o["i"] for o in json.load(open(OUT, encoding="utf-8")).get("items", [])}
    exist = []
    for p in glob.glob(os.path.join(MAP, "d", "*.json")):
        d = json.load(open(p, encoding="utf-8"))
        for o in d.get("items", []):
            if o["i"] not in old_ids and isinstance(o.get("y"), (int, float)):
                o["tg_n"] = [M["tags"][t] for t in o.get("tg", [])]
                exist.append(o)
    on_map = {int(m.group(1)) for o in exist for m in [re.search(r"-m(\d+)$", str(o["i"]))] if m}
    by_mid = collections.defaultdict(list)  # 加盟店の ID → その ID で地図に入っている項目（飲食店版から入った店）
    for o in exist:
        m = re.search(r"-m(\d+)$", str(o["i"]))
        if m:
            by_mid[int(m.group(1))].append(o["i"])
    net = json.load(open(os.path.join(MAP, "tr", "net.json"), encoding="utf-8"))
    oy, ox = net["o"]
    stations = [(s[0], ((oy + s[1]) / 1e5, (ox + s[2]) / 1e5)) for s in net["S"]]
    towns = set(M.get("kana", {}).keys())
    places = sorted({light(t) for t in towns} | {light(t[:-1]) for t in towns if t.endswith("町")} | {light(nm) for nm, _ in stations}, key=len, reverse=True)
    PLACE_TAIL[0] = re.compile("(" + "|".join(map(re.escape, [p for p in places if len(p) >= 2])) + r")(駅前|駅|[東西南北]口)?(\d+号|本)?店$")
    PLACE_END[0] = re.compile(r"\s*(" + "|".join(map(re.escape, [p for p in places if len(p) >= 2])) + r")(駅前|駅|[東西南北]口)?(\d+号|本)?店?$")
    split_name.cache_clear()
    skel.cache_clear()
    chains = set()
    for o in exist:
        if "条件:チェーン店" in o["tg_n"]:
            head = split_name(re.split(r"\s", nfkc(o["n"]))[0])[0]
            if len(head) >= 2:
                chains.add(head)

    grid = collections.defaultdict(list)
    for o in exist:
        grid[(round(o["y"] * 200), round(o["x"] * 160))].append(o)

    def near(pos, r=450):
        gy, gx = round(pos[0] * 200), round(pos[1] * 160)
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                for o in grid.get((gy + dy, gx + dx), []):
                    d = meters(pos, (o["y"], o["x"]))
                    if d <= r:
                        yield o, d

    def fam(c, s=""):
        """比べるときのまとまり：飲食店、髪・ネイル・エステ、体（マッサージ・整体・接骨院）、銭湯、運動、そのほか"""
        c = str(c)
        if int(c) >= 100:
            return "food"
        if c == "13":
            return "body" if s in ("13-3", "13-5", "13-6") else "hair"
        return c

    stats = collections.Counter()
    why_out = collections.defaultdict(list)
    cands = []
    on = set()  # 地図にすでにある加盟店（地図の項目の ID）
    for r in rows:
        if r["id"] in on_map:
            stats["地図にある（ID）"] += 1
            on.update(by_mid[r["id"]])
            continue
        sub, extra = classify(r)
        if not sub:
            why_out[extra].append(r)
            continue
        if not r["addr"].startswith("板橋区"):
            why_out["outside"].append(r)  # 板橋区の外の店（地図の美容・飲食店は板橋区だけ）
            continue
        r["sub"], r["extra"] = sub, extra
        r["cat"] = sub.split("-")[0]
        r["na"] = norm_addr(r["addr"])
        cands.append(r)

    dups, kept = [], []
    for r in cands:
        hit, how = None, ""
        rf = fam(r["cat"], r["sub"])
        if r["id"] in SAME_AS:
            o = next((o for o, d in sorted(near(r["pos"]), key=lambda x: x[1]) if o["n"] == SAME_AS[r["id"]]), None)
            dups.append((r, o or {"n": SAME_AS[r["id"]], "i": "-"}, "名前の書き方ちがい（手で確認）"))
            continue
        for o, d in sorted(near(r["pos"]), key=lambda x: x[1]):
            s = same_shop(r["name"], o["n"])
            same_f = fam(o["c"], o.get("s", "")) == rf
            if (same_f and ((s == 3 and d <= 450) or (s == 2 and d <= 150) or (s == 1 and d <= 60))) or (not same_f and s == 3 and d <= 60):
                hit, how = o, "名前%d・%dm" % (s, d)
                break
            if same_f and same_sound(r["name"], o["n"], d, rf != "food"):
                hit, how = o, "読み・%dm" % d
                break
            if r["na"] and r["na"] == norm_addr(o.get("ad", "")) and same_f and r["na"].count("-") >= 2:
                a, b = split_name(r["name"])[0], split_name(o["n"])[0]
                if a and b and lcs_len(a, b) >= max(3, 0.5 * min(len(a), len(b))):
                    hit, how = o, "住所・名前の一部"
                    break
        if hit:
            dups.append((r, hit, how))
            continue
        kept.append(r)

    # 同じ店が一覧に2回あるとき（まとまりがちがう、など）は、先の1つにする
    final = []
    for r in kept:
        same = next((x for x in final if x["sub"] == r["sub"] and meters(r["pos"], x["pos"]) <= 150 and same_shop(r["name"], x["name"]) >= 2), None)
        if same:
            dups.append((r, {"n": same["name"], "i": "py-m%d" % same["id"]}, "一覧の中で重複"))
            continue
        final.append(r)

    tags, items = [], []

    def ti(t):
        if t not in tags:
            tags.append(t)
        return tags.index(t)

    def town_of(addr):
        m = re.match(r"^板橋区(\D+?)(\d|[〇一二三四五六七八九十]+丁目|$)", addr or "")
        t = m.group(1) if m else ""
        return t if t in towns else "板橋区内"

    for r in final:
        sub, cat, pos = r["sub"], r["cat"], r["pos"]
        town = town_of(r["addr"])
        tg = []
        if int(cat) >= 100:
            tg.append("施設の種類:" + M["subs"][sub])
            ns = sorted((meters(pos, p), nm) for nm, p in stations)
            if ns and ns[0][0] < 3000:
                tg.append("最寄り駅:" + ns[0][1])
                if len(ns) > 1 and ns[1][0] <= 800:
                    tg.append("最寄り駅:" + ns[1][1])
                if ns[0][0] < 400:
                    tg.append("条件:駅近")
            tg.append("条件:チェーン店" if split_name(re.split(r"\s", r["name"])[0])[0] in chains else "条件:個人店")
        elif cat in ("13", "14"):
            tg.append("施設の種類:" + SUB_NAME[sub])
            if cat == "14":
                tg.append("時間・天候:屋内")
        elif cat == "2":
            tg += ["目的:運動する", "施設の種類:" + SUB_NAME[sub], "時間・天候:屋内", "運営:民間", "エリア:板橋区", "エリア:" + town]
        elif cat == "5":
            tg += ["施設の種類:" + ("美術館" if re.search(r"ギャラリー|美術", r["name"]) else "博物館"), "時間・天候:屋内", "運営:民間", "エリア:板橋区", "エリア:" + town]
        for t in r["extra"]:
            if t not in tg:
                tg.append(t)
        tg.append(PAY_TAG)
        x = {"i": "py-m%d" % r["id"], "c": cat, "s": sub if "-" in sub else "", "n": r["name"], "t": town, "a": 0, "ad": r["addr"] or "板橋区",
             "y": round(pos[0], 6), "x": round(pos[1], 6), "f": 64, "tg": [ti(t) for t in tg], "gq": (r["name"] + " " + (r["addr"] or "板橋区")).strip()}
        if not x["s"]:
            del x["s"]
        if int(cat) >= 100 and ns and ns[0][0] < 3000:
            x["sd"] = [ns[0][1], int(round(ns[0][0]))]
        items.append(x)
    items.sort(key=lambda o: (int(o["c"]), o.get("s", ""), o["t"], o["n"]))

    # 地図にすでにある加盟店：名前と位置で同じ店と判断した店と、加盟店の ID で地図に入っている店（区のオープンデータの施設は除く）
    for r, o, how in dups:
        if o.get("i") and o["i"] != "-" and not str(o["i"]).startswith(("py-", "ku-")):
            on.add(o["i"])
    out = {"v": 1, "made": TODAY, "areas": ["板橋区"], "cats": {}, "subs": NEW_SUBS, "labels": [], "tags": tags, "src": [], "items": items,
           "on": sorted(on)}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))

    cnt = collections.Counter(o.get("s") or o["c"] for o in items)
    print("加盟店", len(rows), "／地図にある（ID）", stats["地図にある（ID）"], "／分類に入る店", len(cands), "／地図にある（名前と位置）", len(dups), "／足す店", len(items),
          "／いたばしPayのタグを付ける地図の店", len(on))
    print("足す店（分類ごと）", dict(sorted(cnt.items(), key=lambda kv: (int(kv[0].split("-")[0]), kv[0]))))
    print("入れない店", {k: len(v) for k, v in why_out.items()})
    if REVIEW:
        for s in sorted(cnt, key=lambda k: (int(k.split("-")[0]), k)):
            print("\n##", s, SUB_NAME.get(s) or M["subs"].get(s, ""), cnt[s])
            print(" / ".join(o["n"] for o in items if (o.get("s") or o["c"]) == s))
        print("\n## 地図にある店（名前と位置で判断）")
        for r, o, how in dups:
            print("  %s → %s（%s・%s）" % (r["name"], o["n"], o.get("i"), how))
        print("\n## 種類がわからない店")
        print(" / ".join(r["name"] for r in why_out.get("unknown", [])))


if __name__ == "__main__":
    main()
