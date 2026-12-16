"""美容・マッサージと銭湯・サウナ：集めた元データ（fetch.py の出力）から、地図に入れる場所（life.json）を作る。

  python build.py <元データのフォルダ> <出力 life.json>

- 美容所 → 美容室（13-1）、理容所 → 理容室（13-2）、施術所のうちマッサージ・指圧のある所 → マッサージ・指圧（13-3）
- 公衆浴場（普通）→ 銭湯（14-1）、公衆浴場（その他）のうち、名前でサウナ・スパ・スーパー銭湯などとわかる所 → サウナ・スパ（14-2）
- 病院・介護施設・学校などの中にあって、だれでも使えるわけではない所は入れない
- 美容所と理容所の両方で登録された店（名前と住所が同じ）は1つにまとめ、もう一方の種類のタグを足す
- 位置は fetch.py の geocode.json（国土地理院の住所検索）。号まで合えばその位置、番地までなら街区の代表点（おおよその位置）
- split.py が、この life.json を地図のデータ（idx.json・q.json・d/）に入れる
"""
import datetime
import hashlib
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fetch import addr_col, nfkc, norm_addr  # noqa: E402

RAW, OUT = sys.argv[1:3]
TODAY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()

# だれでも使えるわけではない所（病院・介護施設・学校などの中の理容室・美容室、会員制のジムの浴場など）
X_PRIVATE = re.compile(r"病院|医院|診療所|ホーム|介護|老人|老健|特養|福祉|訪問|デイサービス|ケアセンター|学校|学園|研修|寮$|社員|職員|刑務|拘置|条例第")
# その他の公衆浴場のうち、名前でサウナ・温泉・スパなどとわかる所だけ載せる（ジム・ヨガ・区のふれあい館・会社や健康保険組合の浴場などは入れない）
SAUNA = re.compile(r"サウナ|スパ|SPA|Spa|温泉|湯|岩盤|健康ランド")
X_SAUNA = re.compile(r"スポーツ|フィットネス|ウェルネス|ジム|クラブ|FIT|ヨガ|ふれあい館|健康保険|組合|産業")
WAZA = ("はり", "きゅう", "マッサージ", "指圧")


def load(p, default=None):
    if not os.path.exists(p):
        return default
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def col(head, *words):
    for i, h in enumerate(head):
        if any(w in h for w in words):
            return i
    return -1


def clean_addr(a):
    """表示する住所：全角を半角にそろえ、東京都を外し、板橋区から始める"""
    a = nfkc(a).strip()
    a = re.sub(r"\s+", " ", a)
    a = re.sub(r"^東京都\s*", "", a)
    if not a.startswith("板橋区"):
        a = "板橋区" + a
    return a


def town_of(a):
    """「板橋区高島平5-8-15」→「高島平」、「板橋区小茂根四丁目」→「小茂根」"""
    a = re.sub(r"^板橋区", "", nfkc(a).replace(" ", ""))
    m = re.match(r"([^\d\-]+?)(?:[〇一二三四五六七八九十]+丁目|\d|$)", a)
    return m.group(1) if m else ""


def gsi_norm(title):
    """国土地理院の住所検索の名前（東京都板橋区〇〇四丁目１３番５号 など）を、norm_addr と同じ形にする"""
    return norm_addr(re.sub(r"^東京都", "", nfkc(title)))


def place(geo, a):
    """住所 → (緯度, 経度, 位置の細かさ)。細かさ 0＝号まで合う、1＝番（街区）まで合う、2＝それより粗い（町・丁目の代表点）
    住所検索の名前の終わり（〜号・〜番）で決める。部屋番号のある住所（〜-103）でも、号まで合えば 0"""
    key = norm_addr(a)
    g = geo.get(key)
    if not key or not g:
        return None
    t, raw = gsi_norm(g[2]), nfkc(g[2]).strip()
    if t and (t == key or key.startswith(t + "-")):
        if raw.endswith("号"):
            return g[0], g[1], 0
        if raw.endswith("番") or raw.endswith("番地"):
            return g[0], g[1], 1
    return g[0], g[1], 2


def iid(kind, name, addr):
    h = hashlib.sha1((kind + "|" + nfkc(name) + "|" + norm_addr(addr)).encode("utf-8")).hexdigest()[:7]
    return "lf-" + kind + h


def main():
    kankyo = load(os.path.join(RAW, "kankyo.json"), {})
    sejutsu = load(os.path.join(RAW, "sejutsu.json"), {})
    geo = load(os.path.join(RAW, "geocode.json"), {})
    tags, labels, items, seen = [], [], [], set()
    hair = {}  # 美容所と理容所の両方で登録された店（名前と住所が同じ）は、1つにまとめる
    skip = {"private": 0, "nogeo": 0, "other": 0, "dup": 0}

    def ti(t):
        if t not in tags:
            tags.append(t)
        return tags.index(t)

    def li(t):
        if t not in labels:
            labels.append(t)
        return labels.index(t)

    src = []
    if kankyo:
        src.append(["環境衛生営業施設一覧", kankyo["page"], kankyo["date"]])
    if sejutsu:
        src.append(["はり、きゅう、マッサージ・指圧施術割引券 取扱施術所一覧", sejutsu["page"], sejutsu["date"]])

    def add(kind, cat, sub, name, addr, tg, sp, lq):
        name = re.sub(r"\s+", " ", nfkc(name)).strip()
        if not name or not addr:
            return
        if X_PRIVATE.search(name):
            skip["private"] += 1
            return
        key = (sub, name, norm_addr(addr))
        if key in seen:
            skip["dup"] += 1
            return
        seen.add(key)
        hk = (re.sub(r"\s", "", name).lower(), norm_addr(addr)) if sub in ("13-1", "13-2") else None
        if hk and hk in hair:
            # 先に入れた方（美容室か理容室）に、もう一方の種類のタグを足す
            first = hair[hk]
            for t in tg:
                if ti(t) not in first["tg"]:
                    first["tg"].append(ti(t))
            skip["dup"] += 1
            return
        ad = clean_addr(addr)
        pt = place(geo, ad)
        if not pt:
            skip["nogeo"] += 1
            print("  位置がわかりません", sub, name, ad)
            return
        o = {"i": iid(kind, name, ad), "c": cat, "s": sub, "n": name, "t": town_of(ad) or "板橋区内", "a": 0, "ad": ad,
             "y": pt[0], "x": pt[1], "f": 64 | {0: 0, 1: 1 | 128, 2: 1 | 8}[pt[2]], "tg": [ti(t) for t in tg], "gq": name + " " + ad, "lq": lq, "ck": TODAY}
        if sp:
            o["sp"] = [[li(a), b] for a, b in sp]
        if hk:
            hair[hk] = o
        items.append(o)

    # 環境衛生営業施設一覧：理容所・美容所・公衆浴場
    for sh in kankyo.get("sheets", []):
        name, head = sh["name"], sh["head"]
        ni, ai, gi = col(head, "名称"), addr_col(head), col(head, "業種", "種別", "区分")
        if ni < 0 or ai < 0:
            print("列が見つかりません", name, head)
            continue
        for r in sh["rows"]:
            n, a, g = r[ni], r[ai], (r[gi] if gi >= 0 else "")
            if "美容" in name:
                add("b", "13", "13-1", n, a, ["施設の種類:美容室"], None, 0)
            elif "理容" in name:
                add("r", "13", "13-2", n, a, ["施設の種類:理容室"], None, 0)
            elif "浴場" in name:
                if "普通" in name or "普通" in g:
                    add("s", "14", "14-1", n, a, ["施設の種類:銭湯", "時間・天候:屋内"], None, 0)
                elif ("その他" in name or "その他" in g) and SAUNA.search(nfkc(n)) and not X_SAUNA.search(nfkc(n)):
                    add("x", "14", "14-2", n, a, ["施設の種類:サウナ・スパ", "時間・天候:屋内"], None, 0)
                else:
                    skip["other"] += 1
                    print("  入れないその他の公衆浴場", n, "／", g)
    # 施術所：マッサージか指圧のある所
    lq = len(src) - 1
    for n, a, w in sejutsu.get("rows", []):
        ws = [x for x in WAZA if x in w]
        if not ("マッサージ" in ws or "指圧" in ws):
            skip["other"] += 1
            continue
        add("m", "13", "13-3", n, a, ["施設の種類:マッサージ・指圧"] + ["できること:" + x for x in ws],
            [["できること", "・".join(ws)],
             ["割引", "板橋区の国民健康保険・後期高齢者医療制度の「はり、きゅう、マッサージ・指圧施術割引券」が使えます（対象は区が交付した方）"]], lq)

    cnt = {}
    for o in items:
        cnt[o["c"]] = cnt.get(o["c"], 0) + 1
    out = {
        "v": 1, "made": TODAY, "areas": ["板橋区"],
        "cats": {"13": {"name": "美容・マッサージ", "short": "美容・マッサージ", "icon": "scissors", "color": "#00897b", "count": cnt.get("13", 0)},
                 "14": {"name": "銭湯・サウナ", "short": "銭湯・サウナ", "icon": "bath", "color": "#c62828", "count": cnt.get("14", 0)}},
        "subs": {"13-1": "美容室（美容所）", "13-2": "理容室（理容所）", "13-3": "マッサージ・指圧（施術所）", "14-1": "銭湯（普通公衆浴場）", "14-2": "サウナ・スパ（その他の公衆浴場）"},
        "labels": labels, "tags": tags, "src": src, "items": items,
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    by = {}
    for o in items:
        by[o["s"]] = by.get(o["s"], 0) + 1
    print("life.json", len(items), "か所", by, "／ 入れなかった", skip,
          "／ 位置の細かさ", {k: sum(1 for o in items if (o["f"] & 9) == v) for k, v in (("号", 0), ("番地", 1), ("町", 9))})


if __name__ == "__main__":
    main()
