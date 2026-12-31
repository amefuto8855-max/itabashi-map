"""公共施設（地図のいちばん左の大分類）の表 pub.json を、地図の場所に重ねる。split.py から呼ぶ

  add … まだ地図にない施設。書き方は add.json と同じ（区・タグ・項目名は名前で書く）
  put … もうある施設に足す項目。sp＝項目名と文、drop＝消す項目名、ph＝電話、so＝出典のページ、ck＝その項目を確かめた日（地図のデータでは k2）、ld＝説明、u＝公式ページ、tg＝タグ、
        st＝状態（休館中など。いつまでか決まっていないもの。期間がわかるものは fix.json の wh に書く）、no＝お知らせの文
        kq＝データの出典（src の番号）、rp＝電話が役所の代表のとき 1
  kb  … 場所の id → 種類（lib 図書館、gym 体育館・プール、fld 運動場・コート、prk 大きい公園、ofc 役所・窓口、hal 集会所・ホール、kid 児童館・子育て、sen 高齢者、mus 美術館・動植物園）
  kw  … 国・都の施設の id
  src … 区の公開しているデータ（題・住所・更新日・区・ライセンス）

地図のデータには、kb（種類）・kw（国・都の施設なら 1）・kq（出典の番号）・rp・k2 を書く。
公式の案内で確かめられていない項目は、un（確かめられなかった項目）に入れる（種類ごとの NEED）。
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
PATH = os.path.join(HERE, "pub.json")
KIND = ("lib", "gym", "fld", "prk", "ofc", "hal", "kid", "sen", "mus")
# 並べる順（ない項目名は「補足」の手前）
ORDER = ["できること", "見学", "時間", "営業時間", "休み", "時間・休み", "料金", "部屋と料金", "部屋と定員", "割引", "支払い", "利用条件", "予約", "持ち物", "最寄駅", "バス", "駐車場", "駐輪場", "バリアフリー", "子連れ", "設備",
         "学習席・PC・Wi-Fi", "無料Wi-Fi", "飲食", "広さ", "注意", "季節", "行事", "文化財", "運営", "補足", "2023年5月の案内", "所在地"]
# 種類ごとに、そろっていてほしい項目
BASE = ["電話", "時間", "休み", "駐車場", "駐輪場", "バリアフリー"]
NEED = {
    "lib": BASE + ["利用条件"], "gym": BASE + ["料金", "利用条件", "予約"], "fld": BASE + ["料金", "利用条件", "予約"], "prk": ["電話", "時間", "駐車場", "駐輪場", "バリアフリー"],
    "ofc": BASE, "hal": BASE + ["料金", "利用条件", "予約"], "kid": BASE + ["利用条件"], "sen": BASE + ["利用条件"], "mus": BASE + ["料金"],
}


def load():
    return json.load(open(PATH, encoding="utf-8")) if os.path.exists(PATH) else {}


def add(D, items, by_id, idx, maps):
    """まだ地図にない施設を足す"""
    ai, areas, ti, tags, li, labels = maps
    n = 0
    for e in D.get("add", []):
        if e["i"] in by_id:
            print("足す施設が、もうあります", e["i"], e["n"])
            continue
        x = {k: v for k, v in e.items() if k not in ("a", "tg", "sp")}
        x["a"] = idx(ai, areas, e["a"])
        x["tg"] = [idx(ti, tags, t) for t in e.get("tg", [])]
        x["sp"] = [[idx(li, labels, lab), txt] for lab, txt in e.get("sp", [])]
        items.append(x)
        by_id[x["i"]] = x
        n += 1
    print("足した公共施設", n)


def put(D, get, idx, maps):
    """もうある施設に、電話・時間・休みなどの項目を足す"""
    ai, areas, ti, tags, li, labels = maps
    n = 0
    for iid, e in D.get("put", {}).items():
        o = get(iid)
        if not o:
            print("公共施設の項目を足す場所が見つかりません", iid)
            continue
        new = [[idx(li, labels, lab), txt] for lab, txt in e.get("sp", {}).items()]
        drop = {r[0] for r in new} | {li.get(lab) for lab in e.get("drop", [])}
        if {li.get("時間"), li.get("休み")} <= {r[0] for r in new}:
            drop.add(li.get("時間・休み"))  # 「時間」と「休み」を書いたら、まとめ書きの古い行は外す
        o["sp"] = [r for r in o.get("sp", []) if r[0] not in drop] + new
        if o.get("un"):
            o["un"] = [k for k in o["un"] if k not in drop]
            if not o["un"]:
                del o["un"]
        if e.get("so"):
            o["so"] = e["so"] + [x for x in o.get("so", []) if x not in e["so"]]
        for k in ("ph", "ld", "u", "kq", "rp"):
            if e.get(k):
                o[k] = e[k]
        if e.get("st"):
            o["st"] = e["st"]
        if e.get("no"):
            o["no"] = e["no"] + [x for x in o.get("no", []) if x not in e["no"]]
        if e.get("ck"):
            o["k2"] = e["ck"]  # 確かめ直した日。もとの ck（場所を載せたときに確かめた日）は、そのまま残す
        for t in e.get("tg", []):
            t = idx(ti, tags, t)
            if t not in o["tg"]:
                o["tg"] = list(o["tg"]) + [t]
        n += 1
    print("項目を足した公共施設", n)


def mark(D, items, get, idx, maps):
    """種類の印（kb）を付け、項目を見る順に並べ、そろっていない項目を un に書く"""
    ai, areas, ti, tags, li, labels = maps
    if not D:
        return
    rank = {}
    for n, lab in enumerate(ORDER):
        if lab in li:
            rank[li[lab]] = n
    mid = ORDER.index("運営") - 0.5
    kw = set(D.get("kw", []))
    n = miss = 0
    for iid, k in D.get("kb", {}).items():
        o = get(iid)
        if not o:
            print("公共施設の印を付ける場所が見つかりません", iid)
            continue
        if k not in KIND:
            raise SystemExit("公共施設の種類がわかりません " + iid + " " + k)
        o["kb"] = k
        if iid in kw:
            o["kw"] = 1
        o["sp"] = sorted(o.get("sp", []), key=lambda r: rank.get(r[0], mid))
        have = {labels[r[0]] for r in o["sp"]}
        if {"時間・休み", "営業時間"} & have:
            have |= {"時間", "休み"}
        if any(labels[r[0]] in ("時間", "時間・休み") and any(w in r[1] for w in ("いつでも", "常時", "終日", "24時間", "年中無休", "休園日なし", "散策自由")) for r in o["sp"]):
            have.add("休み")
        if "部屋と料金" in have:
            have.add("料金")
        if o.get("ph") and not o.get("rp"):
            have.add("電話")
        if o.get("bf"):
            have.add("バリアフリー")
        no = [x for x in NEED[k] if x not in have]
        o["un"] = [idx(li, labels, x) for x in no]
        if not no:
            del o["un"]
        miss += len(no)
        n += 1
    print("公共施設の印を付けた場所", n, "／確かめられていない項目", miss)
