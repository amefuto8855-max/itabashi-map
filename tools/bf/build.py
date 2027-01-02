"""いたばしバリアフリーマップのオープンデータ（板橋区、CC BY 4.0）を、地図の場所に付ける

使い方: python tools/bf/build.py <rows.json>（fetch.py が作るファイル）

  map.json … 地図の場所の id と、データの行（種類と施設名称）の組。名前と位置を見くらべて、1件ずつ確かめたもの
             s は、地図の場所と名前が違うときや、何か所かを合わせたときの説明（出典の行に出す）
  out.json … 場所ごとの設備。c＝ある設備の記号、n＝「なし」の設備の記号、s＝map.json の説明、t＝データの備考

行がなくなった場所（施設がなくなった・名前が変わった）は、設備を出さない。
"""
import json
import os
import re
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))

# データの列の名前と、地図で使う記号。手動ドア・開き戸と、Wi-Fi（地図では都と区の一覧を使う）は使わない
COLS = {
    "段差のない入口": "a", "段差のある入口": "b", "スロープあり": "c", "自動ドア": "d", "誘導チャイム": "e",
    "一般用トイレ（男女別）": "f", "一般用トイレ（男女共用）": "F", "音声案内": "g", "乳幼児用イス": "i",
    "車いす対応のトイレ": "j", "オストメイト対応トイレ": "k", "大型シート": "l", "フィッティングボード（着替え台）": "m",
    "一般用エレベーター": "n", "一般用エスカレーター": "o", "車いす対応エレベーター": "p", "車いす対応エスカレーター": "q",
    "障がい者用駐車場": "r", "一般駐車場": "s",
    "ベビーシート（おむつ交換台）": "t", "授乳場所": "u", "乳幼児用ベッド": "v", "キッズスペース": "w", "ベビーカーの貸出": "x",
    "点字メニュー": "y", "点字案内": "z", "点字ブロック": "A", "音声案内設備": "B", "電光掲示板": "C", "手話対応": "D", "補助犬": "E",
    "車イスの貸出": "G", "緊急時警報設備（光・音声など）": "H", "AED": "I", "外国語案内": "J", "車イス対応公衆電話": "K",
}
ORDER = list(dict.fromkeys(COLS.values()))
BABY = "赤ちゃんの駅"  # 授乳・おむつ替えだけを書いた一覧。ほかの設備が 0 でも「なし」とは言えない


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "")


def note(s):
    """備考のうち、外国語案内・Wi-Fi・階段の行を外した残り"""
    s = re.sub(r"<BR>|\u3000", "\n", s or "", flags=re.I)
    s = re.sub(r"(?=[\[〔])", "\n", s)
    out = []
    for p in s.split("\n"):
        p = p.strip(" 、。")
        if not p or re.search(r"^https?://|^[\[〔]?(外国語案内|Wi-?F[iI]|避難口誘導灯)|^Wi-?F[iI]は|一般階段あり", p):
            continue
        p = re.sub(r"^[\[〔]([^\]〕]+)[\]〕]", lambda m: re.sub(r"（.*?）", "", m.group(1)) + "：", p)
        out.append(p)
    return "。".join(out)


def main():
    R = json.load(open(sys.argv[1], encoding="utf-8"))
    M = json.load(open(os.path.join(HERE, "map.json"), encoding="utf-8"))
    # まとめて増やした場所（tools/more/build.py が作る bf.json）：場所の id → データの行
    mp = os.path.join(os.path.dirname(HERE), "more", "bf.json")
    for iid, rs in (json.load(open(mp, encoding="utf-8")) if os.path.exists(mp) else {}).items():
        M["items"].setdefault(iid, {"r": rs})
    at = {}
    for r in R["rows"]:
        at.setdefault((r["k"], r["n"]), r)
    m = re.match(r"令和\s*(\d+)年\s*(\d+)月\s*(\d+)日", nfkc(R.get("updated")))
    if not m:
        raise SystemExit("データの更新日が読み取れません %r" % R.get("updated"))
    upd = "%d-%02d-%02d" % (2018 + int(m.group(1)), int(m.group(2)), int(m.group(3)))
    out, gone = {}, []
    for iid, e in M["items"].items():
        rs = []
        for k, n in e["r"]:
            r = at.get((k, n))
            if r:
                rs.append(r)
            else:
                gone.append((iid, k, n))
        if not rs:
            continue
        have, told, notes, stairs, park, pub = set(), set(), [], False, False, False
        for r in rs:
            h = R["heads"][r["k"]]
            for name, v in zip(h, r["f"]):
                c = COLS.get(name)
                if not c:
                    continue
                if v == "1":
                    have.add(c)
                if v in "01" and r["k"] != BABY:
                    told.add(c)
            stairs = stairs or "一般階段あり" in (r.get("note") or "")
            park = park or r["k"] == "公園"
            pub = pub or r["k"] in ("公共施設", "官公署")
            t = note(r.get("note"))
            if t:
                p = re.findall(r"（([^（）]+)）", r["n"])
                notes.append((p[0] + "：" if len(rs) > 1 and p and r["k"] == "公園" else "") + t)
        # 「なし」と書く設備：車いす対応トイレ・おむつ交換台と、区の施設は授乳できる場所・障がい者用駐車場も。
        # エレベーターは、階段があると書かれていて、エレベーターのない所だけ
        no = [c for c in ("j", "t") + (("u", "r") if pub and not park else ()) if c in told and c not in have]
        if stairs and not have & {"n", "p"}:
            no.append("p")
        o = {"c": "".join(c for c in ORDER if c in have)}
        if no and not iid.startswith("mo-"):  # まとめて増やした場所には、「ないもの」は書かない（ある設備だけを書く）
            o["n"] = "".join(no)
        if e.get("s"):
            o["s"] = e["s"]
        if notes:
            o["t"] = "。".join(dict.fromkeys(notes))
        if o["c"]:
            out[iid] = o
    for g in gone:
        print("データに行がありません", *g)
    res = {"v": 1, "u": R["page"], "d": upd, "items": out}
    with open(os.path.join(HERE, "out.json"), "w", encoding="utf-8") as f:
        f.write('{"v":1,"u":%s,"d":"%s","items":{\n' % (json.dumps(res["u"]), upd))
        f.write(",\n".join(json.dumps(k) + ":" + json.dumps(v, ensure_ascii=False, separators=(",", ":")) for k, v in out.items()))
        f.write("\n}}\n")
    print("設備を付けた場所", len(out), "／ データの更新日", upd)


if __name__ == "__main__":
    main()
