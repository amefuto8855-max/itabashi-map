"""22区のオープンデータ（fetch.py が取った元データ）から、地図の「暮らす」に入れる施設を選んで ku.json を作る。

  python build.py <元データのフォルダ> <地図のフォルダ（idx.json・d/ があるところ）> <出力 ku.json> [--need-geo]

- 使うデータセット：公共施設一覧・都市公園・都立公園一覧・スポーツ施設一覧・公立図書館情報・子育て施設一覧（自治体標準オープンデータセット）と、
  区が別に出している公園・児童遊園・児童館・集会施設などの一覧
- 名前（と、種別・カテゴリ・POIコードの列）から、公園・遊び場・緑地・区民農園、体育館・プール、グラウンド・コート、図書館、
  児童館、区民ひろば・子育てひろば、高齢者向けの施設、集会施設、ホール、生涯学習センター、区役所・出張所・保健所に分ける。
  学校・保育園・学童・福祉施設・駐輪場・倉庫・消防などは入れない
- 位置はデータの緯度・経度。ないものは住所を国土地理院の住所検索で調べた位置（geo.json。fetch.py --geo が作る）
- 同じ区の中で同じ施設が何回も出てくるときは1つにまとめ、地図にすでにある施設（名前が同じか似ていて近いもの）は足さない
--need-geo：座標がない施設の住所を need_geo.json に書き出す
"""
import collections
import csv
import datetime
import glob
import hashlib
import io
import json
import math
import os
import re
import sys
import unicodedata

RAW, MAP, OUT = sys.argv[1:4]
NEED_GEO = "--need-geo" in sys.argv
TODAY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()
WARDS = ["千代田区", "中央区", "港区", "新宿区", "文京区", "台東区", "墨田区", "江東区", "品川区", "目黒区", "大田区", "世田谷区", "渋谷区",
         "中野区", "杉並区", "豊島区", "北区", "荒川区", "練馬区", "足立区", "葛飾区", "江戸川区"]

# データセットの名前 → 使い方（std：公共施設一覧、park：公園の一覧、sport、library、kids、misc：名前で分ける）
USE = [
    (re.compile(r"公共施設一覧$|公共施設情報$|^公共施設$"), "std"),
    (re.compile(r"都市公園・都立公園一覧|区内の公園一覧|^区立公園$|^都立公園$|区内の児童遊園一覧|^児童遊園$|区立公園・児童遊園・遊び場一覧|ふれあい広場"), "park"),
    (re.compile(r"スポーツ施設一覧|^スポーツ施設$|区立プール|その他のスポーツ施設|多目的広場|屋外プール"), "sport"),
    (re.compile(r"公立図書館情報|^図書館$|^区立図書館$|^図書館一覧$"), "library"),
    (re.compile(r"子育て施設一覧|^児童館$|児童館・こどもクラブ|児童館等一覧|地域子育て支援拠点|児童センター一覧|子ども家庭支援センター"), "kids"),
    (re.compile(r"^集会施設$|区民館・公会堂|生涯学習施設|区役所、分庁舎|^区民農園$|文化・スポーツ施設"), "misc"),
]
# 新宿区の「GIF_施設一覧」（公共施設情報と同じ施設）と、資源回収箱・AED・避難所などを置いている施設の一覧（施設の一覧ではない）
NOT_USE = re.compile(r"施設情報\(|GIF|資源|回収|小型家電|AED|避難|防災")

# POIコード（自治体標準オープンデータセット）→ 分ける手がかりの言葉
POI = {"1003": "公園", "1512": "図書館", "1110": "体育館", "1106": "運動場", "1403": "児童館", "1305": "集会所", "1309": "集会所", "1304": "区役所",
       "1302": "区役所", "1511": "文化センター", "1402": "保育", "1404": "学童", "1503": "学校", "1504": "学校", "1501": "幼稚園", "3732": "駐輪",
       "3731": "駐車", "1006": "防災", "1409": "通所", "1407": "福祉事務所", "1405": "保育"}

R = lambda p: re.compile(p, re.M)  # 「$」は名前の行の終わり（名前と種別の列を改行でつないで調べる）
EXCL = R(r"更衣室|小学校|中学校|高校|高等学校|学校|学園|幼稚園|保育|こども園|子ども園|学童|ねりっこ|放課後|キッズクラブ|こどもクラブ|子どもクラブ|倉庫|備蓄|防災|"
         r"避難|駐輪|駐車|自転車|清掃|リサイクル|資源|ごみ|作業所|授産|グループホーム|ホーム$|デイサービス|デイホーム|通所|在宅|包括支援|障害|障がい|"
         r"就労|福祉事務所|特別養護|老人ホーム|ケアハウス|病院|診療|急病|消防|警察|交番|寮|住宅|公舎|宿舎|水防|ポンプ|排水|下水|処理場|霊園|墓地|斎場|"
         r"火葬|保養|臨海学園|臨海学校|林間学園|林間学校|ロッジ|山荘|移動|巡回|書庫|車庫|機械|変電|トイレ|便所|喫煙|案内板|掲示板|看板|橋$|水門|樋門|閘門|ポスト|"
         r"(?<!子育て)(?<!図書サービス)ステーション$|"
         r"相談室|教育センター|教育相談|研究所|試験所|検査|動物愛護|動物病院|動物管理|ペット|犬|自動車|バス|船着場|発着場|乗船場|係留|貸しボート|ボート場|公園出張所|土木|工事|"
         r"道路管理|道路事務|議会|国道|"
         r"法務局|税務署|年金事務所|ハローワーク|職業安定所|裁判所|検察|郵便局|事務室|サービスセンター|管理棟|案内所|\(旧\)|（旧）|^旧")
GOV = R(r"区役所|区庁舎|総合庁舎|本庁舎|分庁舎|区民事務所|特別出張所|出張所|地域事務所|行政サービス|区民サービスコーナー|保健所|保健センター|"
        r"保健相談所|健康センター|健康福祉センター|地域活動センター$|まちづくりセンター")
WEAK_EXCL = R(r"事務所|管理所|詰所|作業場|事業所|研修所|機械室|ポンプ所|分館倉庫|資材|置場")
GREEN = ("1", "1-1", ["施設の種類:緑地", "時間・天候:屋外"])
RULES = [
    (R(r"図書館|図書室|図書サービス|図書コーナー|図書文化館|ライブラリ"), ("3", "", ["施設の種類:図書館", "時間・天候:屋内"])),
    (R(r"児童館|児童センター|子どもセンター|こどもセンター|こども館|子ども館|ジャンプ|ティーンズ|中高生センター|ふれあい館"),
     ("4", "4-1", ["施設の種類:児童館", "時間・天候:屋内"])),
    (R(r"子育てひろば|子育て広場|親子ひろば|子どもひろば|こどもひろば|子供ひろば|子ども家庭支援センター|子育て支援センター|子育てプラザ|子ども・子育てプラザ|ひろば館|区民ひろば|すくすく|ぴよぴよ|児童ひろば|子育てステーション|ひろば室"),
     ("4", "4-1", ["施設の種類:地域の交流施設", "時間・天候:屋内"])),
    (R(r"敬老館|いこいの家|憩いの家|老人福祉センター|高齢者センター|高齢者会館|シニア|ことぶき|老人憩|ゆうゆう"),
     ("4", "4-2", ["施設の種類:高齢者向けの施設", "時間・天候:屋内"])),
    (R(r"野球場|テニス|庭球場|グラウンド|グランド|球技場|競技場|スポーツ広場|多目的広場|運動広場|運動場|陸上|ゲートボール|フットサル|サッカー場|屋外プール|少年広場"),
     ("2", "2-2", ["施設の種類:運動場", "時間・天候:屋外"])),
    (R(r"体育館|スポーツセンター|スポーツ会館|スポーツプラザ|スポーツ・コミュニティ|スポーツ健康|スポーツ交流|スポーツハウス|武道館|武道場|プール|トレーニング|屋内運動|弓道場|相撲場|スポーツ施設"),
     ("2", "2-1", ["施設の種類:体育館", "時間・天候:屋内"])),
    (R(r"区民農園|市民農園|ふれあい農園|体験農園|農業体験"), ("8", "8-3", ["施設の種類:区民農園", "時間・天候:屋外"])),
    (R(r"児童遊園|遊び場|ちびっこ|プレーパーク|冒険遊び|ボール遊び|わんぱく|こども広場|子ども広場|児童広場|遊園$"),
     ("1", "1-2", ["施設の種類:遊び場", "時間・天候:屋外"])),
    (R(r"公園"), ("1", "1-1", ["施設の種類:公園", "時間・天候:屋外"])),
    (R(r"緑地|緑道|庭園|親水|の森|森$|林$|せせらぎ|水辺|ビオトープ|広場$|ひろば$|花壇|プロムナード|遊歩道|ガーデン$|の庭$"), GREEN),
    (R(r"公会堂|ホール|文化センター|文化会館|芸術劇場|劇場|音楽堂|芸術文化|文化創造|演芸場|文化芸術"),
     ("8", "8-1", ["施設の種類:ホール", "時間・天候:屋内"])),
    (R(r"生涯学習|社会教育|学習センター|女性センター|男女平等|男女共同参画|勤労福祉会館|勤労者|産業会館|区民大学|学習館"),
     ("8", "8-2", ["施設の種類:生涯学習センター", "時間・天候:屋内"])),
    (R(r"区民センター|地域センター|区民会館|区民館|集会所|集会室|会議室|コミュニティ|会館|地区センター|区民活動センター|ふれあいの家|交流館|"
       r"交流センター|ふれあいセンター|協働|ボランティアセンター|社会福祉会館|区民集会|地域集会|いきいきプラザ|ふれあいプラザ|福祉館$|地域交流室"),
     ("8", "8-1", ["施設の種類:集会所", "時間・天候:屋内"])),
]
GOV_RULE = ("8", "8-4", ["施設の種類:区役所・出張所", "時間・天候:屋内"])
# 名前の「〜の森」「〜広場」などは、施設の種類がはっきりしない（「ゆいの森あらかわ」は図書館）。
# 名前でこれだけに当たったときは、データの分類の列（種別・カテゴリなど）で決まる種類を先に使う
NEW_SUBS = {"8-4": "区役所・出張所・保健所"}
FAMILY = {"1": "park", "2": "sport", "3": "library", "4-1": "kids", "4-2": "senior", "8-1": "meeting", "8-2": "meeting", "8-3": "park", "8-4": "gov"}


def nf(s):
    return unicodedata.normalize("NFKC", str(s if s is not None else "")).replace("　", " ").strip()


def read_rows(p):
    ext = p.lower().rsplit(".", 1)[-1]
    rows = []
    if ext == "csv":
        b = open(p, "rb").read()
        t = None
        for enc in ("utf-8-sig", "cp932", "utf-16"):
            try:
                t = b.decode(enc)
                break
            except UnicodeDecodeError:
                pass
        if t is None:
            t = b.decode("utf-8", "replace")
        if t.lstrip().lower().startswith(("<!doctype", "<html")):
            return [], []
        rows = list(csv.reader(io.StringIO(t, newline="")))
    elif ext == "xlsx":
        import openpyxl
        wb = openpyxl.load_workbook(p, read_only=True, data_only=True)
        ws = wb.worksheets[0]
        rows = [["" if v is None else str(v) for v in r] for r in ws.iter_rows(values_only=True)]
    elif ext == "xls":
        import xlrd
        ws = xlrd.open_workbook(p).sheet_by_index(0)
        rows = [[str(c.value) for c in ws.row(i)] for i in range(ws.nrows)]
    rows = [[nf(c) for c in r] for r in rows]
    for i, r in enumerate(rows[:15]):
        r = [re.sub(r"\s+", "", c) if len(c) <= 12 else c for c in r]  # 見出しの「名  称」などの空白をのぞく
        rows[i] = r
        if any(re.fullmatch(r"(名称|施設名|施設名称|名前|公園名|館名)", c) for c in r):
            return r, [x for x in rows[i + 1:] if any(x)]
        if "地方公共団体名" in r and "所在地_連結表記" in r:
            return r, [x for x in rows[i + 1:] if any(x)]
    return (rows[0] if rows else []), [x for x in rows[1:] if any(x)]


def col(h, *names):
    for n in names:
        if n in h:
            return h.index(n)
    return None


def cell(r, i):
    return r[i].strip() if i is not None and i < len(r) else ""


def num(s):
    try:
        v = float(str(s).replace(",", ""))
        return v if math.isfinite(v) else None
    except ValueError:
        return None


def meters(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 6371000 * 2 * math.asin(math.sqrt(h))


STATUS_NOTE = re.compile(r"\s*[(（](休館中|休止中|工事中|閉館)[)）]")


def clean_name(n):
    n = nf(n)
    n = re.sub(r"\s*(※.*)$", "", n)
    n = re.sub(r"\s*[(（]複合施設[)）]", "", n)
    n = re.sub(r"\s+", " ", n)
    return n.strip(" ・")


def key(n, ward=""):
    """名前を比べる形（区立・都立・区の名前、括弧の中、空白をのぞく）"""
    s = nf(n)
    s = re.sub(r"[(（\[［].*?[)）\]］]", "", s)
    s = re.sub(r"^(東京都)?(" + "|".join(WARDS + ["板橋区"]) + r")?(立)?", "", s)
    s = re.sub(r"^(区立|都立|国営)", "", s)
    s = re.sub(r"[\s・･\-‐ー－]", "", s)
    for a, b in (("ヶ", "ケ"), ("ヵ", "ケ"), ("之", "の")):
        s = s.replace(a, b)
    return s


def full_addr(a, ward):
    a = nf(a)
    a = re.sub(r"[－‐−―ｰ]", "-", a)
    a = re.sub(r"\s+", "", a)
    a = re.split(r"[、,，]", a)[0]
    if not a:
        return ""
    if not a.startswith("東京都"):
        a = ("東京都" + a) if a.startswith(ward) else ("東京都" + ward + a)
    return a


def town_of(addr, ward):
    m = re.match(r"^(?:東京都)?" + re.escape(ward) + r"(.+?)(?:[0-9]|[一二三四五六七八九十]+丁目|$)", addr or "")
    t = m.group(1) if m else ""
    t = re.sub(r"(大字|字)", "", t)
    return t or (ward + "内")


def by_rules(text):
    return next((res for rx, res in RULES if rx.search(text)), None)


def by_extra(extra):
    """分類の列で決まる種類。いくつもの種類に当たる分類（品川区の「文化・スポーツ施設・公園」など）は使わない"""
    if not extra.strip():
        return None
    hit = {res[0] for rx, res in RULES if rx.search(extra)}
    return by_rules(extra) if len(hit) == 1 else None


def classify(name, extra, kind):
    text = name + "\n" + extra
    if EXCL.search(text):
        return None
    if GOV.search(name) and not re.search(r"スポーツ|体育|図書", name):
        return GOV_RULE
    if WEAK_EXCL.search(name):
        return None
    if kind == "library" and not re.search(r"図書館|図書室|図書|ライブラリ", text):
        return ("3", "", ["施設の種類:図書館", "時間・天候:屋内", "+図書館"])
    # 名前で決まる種類を先に使う（分類の列は区ごとにまとめ方が違い、公園を「文化・スポーツ施設・公園」とする区もある）。
    # ただし、スポーツ施設の一覧で分類が運動の施設のもの（「〜公園運動広場」「〜スポーツ・コミュニティプラザ」）は、分類に従う
    n, e = by_rules(name), by_extra(extra)
    if kind == "sport" and e and e[0] == "2":
        return e
    if n and n is not GREEN:
        return n
    if e:
        return e
    if n:
        return n
    if kind == "park":
        return ("1", "1-1", ["施設の種類:公園", "時間・天候:屋外"])
    if kind == "sport":
        return ("2", "2-1", ["施設の種類:体育館", "時間・天候:屋内"])
    return None


def load_existing():
    idx = json.load(open(os.path.join(MAP, "idx.json"), encoding="utf-8"))
    old_ids = set()
    if os.path.exists(OUT):
        old_ids = {o["i"] for o in json.load(open(OUT, encoding="utf-8")).get("items", [])}
    ex = []
    for p in glob.glob(os.path.join(MAP, "d", "*.json")):
        for o in json.load(open(p, encoding="utf-8")).get("items", []):
            # この一覧（ku.json）から入った施設（id が ku- で始まる）は、地図にもとからある施設として比べない
            if o["i"] in old_ids or str(o["i"]).startswith("ku-") or not isinstance(o.get("y"), (int, float)):
                continue
            c = str(o["c"])
            fam = FAMILY.get(o.get("s") or "") or FAMILY.get(c)
            if fam:
                ex.append((fam, key(o["n"]), (o["y"], o["x"]), o["n"]))
    return idx, ex


def same(a, b, d):
    """名前（比べる形）が同じか、片方がもう片方を含み、近くにある"""
    if not a or not b:
        return False
    if a == b:
        return d <= 600
    s, l = sorted((a, b), key=len)
    return len(s) >= 3 and s in l and d <= 250


def main():
    ds = json.load(open(os.path.join(RAW, "datasets.json"), encoding="utf-8"))
    geo = {}
    gp = os.path.join(RAW, "geo.json")
    if os.path.exists(gp):
        geo = json.load(open(gp, encoding="utf-8"))
    area = json.load(open(os.path.join(MAP, "area.json"), encoding="utf-8"))["a"]
    stats = collections.Counter()
    srcs, rows_out, need = [], [], set()
    for d in ds:
        ward = d.get("muni")
        if ward not in WARDS:
            continue
        kind = next((k for rx, k in USE if rx.search(d.get("title") or "")), None)
        if not kind or NOT_USE.search(d.get("title") or ""):
            continue
        b = area.get(ward, {}).get("b")
        box = (b[0] - 0.01, b[1] - 0.012, b[2] + 0.01, b[3] + 0.012) if b else None
        files = [f for f in d.get("files", []) if f["format"] == "csv" and f["bytes"] < 20_000_000] or \
                [f for f in d.get("files", []) if f["bytes"] < 20_000_000]
        seen_file = False
        for f in files[:1]:
            try:
                h, rows = read_rows(os.path.join(RAW, f["file"]))
            except Exception as e:  # noqa: BLE001
                print("読めません", ward, d["title"], f["file"], repr(e)[:120])
                continue
            ni = col(h, "名称", "施設名", "施設名称", "公園名", "名前", "館名")
            if ni is None and "地方公共団体名" in h:
                ni = h.index("地方公共団体名") + 1
            ai = col(h, "所在地_連結表記", "所在地_連結標記", "住所", "所在地", "施設所在地")
            la, lo = col(h, "緯度", "Y", "lat", "LAT"), col(h, "経度", "X", "lon", "lng", "LON")
            ex_cols = [i for i in (col(h, "種別"), col(h, "カテゴリ"), col(h, "分類"), col(h, "施設分類"), col(h, "種類")) if i is not None]
            pi, ui = col(h, "POIコード"), col(h, "URL")
            if ni is None:
                print("名前の列がありません", ward, d["title"], h[:8])
                continue
            seen_file = True
            if not any(s[0] == d["title"] and s[3] == ward for s in srcs):
                srcs.append([d["title"], d.get("page") or "", (d.get("modified") or TODAY)[:10], ward, d.get("license") or "", "ku"])
            si = next(i for i, s in enumerate(srcs) if s[0] == d["title"] and s[3] == ward)
            for r in rows:
                name = clean_name(cell(r, ni))
                # 名前に付いた「(休館中)」などは、名前から外して、地図の状態（休館中の印）にする
                st = ""
                m_st = STATUS_NOTE.search(name)
                if m_st:
                    st = m_st.group(1)
                    name = (name[:m_st.start()] + name[m_st.end():]).strip()
                if not name or len(name) < 2:
                    continue
                extra = " ".join(cell(r, i) for i in ex_cols)
                poi = re.sub(r"[^0-9]", "", cell(r, pi))[:4]
                if poi in POI:
                    extra += " " + POI[poi]
                res = classify(name, extra, kind)
                stats["行"] += 1
                if not res:
                    stats["入れない"] += 1
                    continue
                c, s, tags = res
                if "+図書館" in tags:
                    tags = [t for t in tags if t != "+図書館"]
                    name += "図書館"
                addr = full_addr(cell(r, ai), ward)
                y, x = num(cell(r, la)), num(cell(r, lo))
                if y and x and y > 100 and x < 100:
                    y, x = x, y
                pos, how = None, ""
                if y and x and 35.4 < y < 36.0 and 139.3 < x < 140.2:
                    pos, how = (y, x), "data"
                elif addr:
                    g = geo.get(addr)
                    if g and ward in (g[2] if len(g) > 2 else ward):
                        pos, how = (g[0], g[1]), "geo"
                    else:
                        need.add(addr)
                if not pos:
                    stats["位置がない"] += 1
                    continue
                if box and not (box[0] <= pos[0] <= box[2] and box[1] <= pos[1] <= box[3]):
                    stats["区の外"] += 1
                    continue
                url = cell(r, ui)
                rows_out.append({"ward": ward, "name": name, "st": st, "c": c, "s": s, "tags": tags, "addr": addr, "pos": pos, "how": how, "lq": si,
                                 "url": url if url.startswith("http") else "", "kind": kind, "key": key(name, ward)})
        if not seen_file:
            stats["読めないデータセット"] += 1

    if NEED_GEO:
        with open(os.path.join(RAW, "need_geo.json"), "w", encoding="utf-8") as f:
            json.dump(sorted(need), f, ensure_ascii=False, indent=0)
        print("座標がない施設の住所", len(need))
        # 1回目（住所を調べる前）は、調べる住所を書き出すだけにする。ku.json は住所を調べたあとの2回目で作る
        return

    # 同じ区の中の重複：同じ分類のまとまりで、名前が同じか似ていて近いもの。データの位置があるもの・専用の一覧のものを残す
    rank = {"library": 0, "sport": 1, "kids": 2, "park": 3, "misc": 4, "std": 5}
    rows_out.sort(key=lambda o: (o["ward"], rank[o["kind"]], 0 if o["how"] == "data" else 1))
    kept, by = [], collections.defaultdict(list)
    for o in rows_out:
        fam = FAMILY.get(o["s"]) or FAMILY.get(o["c"])
        o["fam"] = fam
        if any(same(o["key"], k["key"], meters(o["pos"], k["pos"])) for k in by[(o["ward"], fam)]):
            stats["区の中で重複"] += 1
            continue
        by[(o["ward"], fam)].append(o)
        kept.append(o)

    # 区の境にある施設は、両方の区の一覧に載っていることがある（妙正寺川公園運動広場など）。同じ名前で100m以内なら1つにする
    kept2, seen = [], collections.defaultdict(list)
    for o in kept:
        if any(meters(o["pos"], k["pos"]) <= 100 for k in seen[(o["fam"], o["key"])]):
            stats["隣の区と重複"] += 1
            continue
        seen[(o["fam"], o["key"])].append(o)
        kept2.append(o)
    kept = kept2

    # 同じ区で、同じ名前の施設が別の分類で同じ場所に2つあるとき（荏原文化センター：集会施設とプール）は1つにする。
    # 名前で決まる分類と同じ方を残す（どちらも同じでなければ、先の方）
    kept3 = []
    for o in kept:
        j = next((i for i, k in enumerate(kept3) if k["ward"] == o["ward"] and k["key"] == o["key"] and meters(o["pos"], k["pos"]) <= 80), None)
        if j is None:
            kept3.append(o)
            continue
        stats["同じ場所に別の分類で重複"] += 1
        n = by_rules(o["name"])
        if n and (n[0], n[1]) == (o["c"], o["s"]) and (n[0], n[1]) != (kept3[j]["c"], kept3[j]["s"]):
            kept3[j] = o
    kept = kept3

    idx, ex = load_existing()
    grid = collections.defaultdict(list)
    for fam, k, p, n in ex:
        grid[(fam, round(p[0] * 100), round(p[1] * 80))].append((k, p, n))
    final = []
    for o in kept:
        gy, gx = round(o["pos"][0] * 100), round(o["pos"][1] * 80)
        hit = None
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                for k, p, n in grid.get((o["fam"], gy + dy, gx + dx), []):
                    if same(o["key"], k, meters(o["pos"], p)):
                        hit = n
                        break
        if hit:
            stats["地図にある"] += 1
            continue
        final.append(o)

    wards = sorted({o["ward"] for o in final}, key=WARDS.index)
    tags, items = [], []

    def ti(t):
        if t not in tags:
            tags.append(t)
        return tags.index(t)

    # 出かけるの観光スポットと同じ場所（名前が同じで600m以内）の施設には、その観光スポットの ID を付ける（dk）。
    # 地図は、目的別と検索では観光スポットの方だけを出す（暮らすの地図には、この施設を出す）
    kk_by = collections.defaultdict(list)
    for p in glob.glob(os.path.join(MAP, "d", "*.json")):
        for k in json.load(open(p, encoding="utf-8")).get("items", []):
            if str(k["i"]).startswith("kk") and isinstance(k.get("y"), (int, float)):
                kk_by[key(k["n"])].append((k["i"], (k["y"], k["x"])))

    for o in final:
        hid = hashlib.sha1((o["ward"] + "|" + o["key"] + "|" + o["c"] + o["s"]).encode("utf-8")).hexdigest()[:10]
        f = 64 | (1 | 128 if o["how"] == "geo" else 0)
        x = {"i": "ku-" + hid, "c": o["c"], "s": o["s"], "n": o["name"], "t": town_of(o["addr"], o["ward"]), "a": wards.index(o["ward"]),
             "ad": re.sub(r"^東京都", "", o["addr"]) or o["ward"], "y": round(o["pos"][0], 6), "x": round(o["pos"][1], 6), "f": f,
             "tg": [ti(t) for t in o["tags"]], "lq": o["lq"], "gq": (o["name"] + " " + re.sub(r"^東京都", "", o["addr"] or o["ward"])).strip()}
        if not x["s"]:
            del x["s"]
        if o["url"]:
            x["u"] = o["url"]
        if o.get("st"):
            x["st"] = o["st"]
        tw = sorted((meters(o["pos"], kp), kid) for kid, kp in kk_by.get(o["key"], []) if meters(o["pos"], kp) <= 600)
        if tw:
            x["dk"] = tw[0][1]
            stats["出かけると同じ場所"] += 1
        items.append(x)
    ids = collections.Counter(x["i"] for x in items)
    for x in items:
        if ids[x["i"]] > 1:
            x["i"] += "-" + hashlib.sha1((x["ad"] + str(x["y"])).encode("utf-8")).hexdigest()[:4]
    items.sort(key=lambda o: (o["a"], o["c"], o.get("s", ""), o["t"], o["n"]))
    out = {"v": 1, "made": TODAY, "areas": wards, "cats": {}, "subs": NEW_SUBS, "labels": [], "tags": tags, "src": srcs, "items": items}
    with open(OUT, "w", encoding="utf-8") as fo:
        json.dump(out, fo, ensure_ascii=False, separators=(",", ":"))
    cnt = collections.Counter((o["ward"], o["fam"]) for o in final)
    print("施設", len(items), dict(stats))
    print("分類ごと", dict(collections.Counter(o["fam"] for o in final)))
    print("区ごと", {w: sum(v for (ww, _), v in cnt.items() if ww == w) for w in wards})


if __name__ == "__main__":
    main()
