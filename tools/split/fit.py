# -*- coding: utf-8 -*-
"""目的別（子どもと遊ぶ・雨の日・夜・花と紅葉）と条件（無料・駐車場・夜）の印を、場所の記載に合わせる。

- fit.json：場所ごとに足すタグ・外すタグ・分類の直し
- 時間の行から：21時より後まで開く所は「夜21時以降も開いている」、21時ちょうどまでの所は「夜21時まで開いている」
- 料金の行から：入場などが無料と書いてある所は「無料」。料金の行に「無料」がない所からは外す。「有料」か金額だけの所は「有料」
- 児童公園・児童遊園は、どの区でも「遊び場」にそろえる
- check()：印と記載の食い違いを数える。0 でなければ、作り直しの記録に出す
"""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
NIGHT, NIGHT21, H24 = "時間・天候:夜21時以降も開いている", "時間・天候:夜21時まで開いている", "時間・天候:24時間"
FREE, KIDS = "料金:無料", "子連れ:子連れ向け"
PARK = ("駐車場:あり", "駐車場:有料", "駐車場:無料", "駐車場:無料の時間あり")
SPAN = re.compile(r"(\d{1,2})[:：](\d{2})\s*[〜～–\-]\s*(翌)?\s*(\d{1,2})[:：](\d{2})")
UNTIL = re.compile(r"[はも]\s*(\d{1,2})[:：](\d{2})まで")
FREE_RE = re.compile(r"^(?:入[館園場]料?|見学料?|利用料?|拝観料?|常設展示?)?は?\s*無料")
PAID, ASK = "料金:有料", "料金:要確認"


def rows(o, labels, *names):
    return " ".join(str(r[1]) for r in o.get("sp", []) if labels[r[0]] in names)


def late(txt):
    """時間の行から、開いている時刻のいちばん遅い所を見る。2：21時より後、1：21時ちょうど、0：21時より前か、わからない"""
    if "24時間" in txt:
        return 2
    end = 0
    for a, b, nx, c, d in SPAN.findall(txt):
        s, e = int(a) * 60 + int(b), int(c) * 60 + int(d)
        end = max(end, e + 1440 if nx or e <= s else e)
    # 「金曜は21:00まで」「8階の展望テラスは22:00まで」。受付・入場の締め切りは見ない
    for m in UNTIL.finditer(re.sub(r"(?:入[館園場室]|受付|申し込み)[^、。）]*まで", "", txt)):
        end = max(end, int(m.group(1)) * 60 + int(m.group(2)))
    return 2 if end > 1260 else 1 if end == 1260 else 0


def fit(items, tags, labels, ti, idx, get, closed_in):
    """closed_in(o)：窓口・貸室・高齢者向けの施設など、行ってもそのまま過ごせない所（夜の印を、新しく足さない）"""
    F = json.load(open(os.path.join(HERE, "fit.json"), encoding="utf-8"))
    miss = [i for d in (F["plus"], F["minus"]) for v in d.values() for i in v if not get(i)] + [i for i in F["set"] if not get(i)]
    if miss:
        print("fit.json の場所が見つかりません", sorted(set(miss)))

    def add(o, name):
        t = idx(ti, tags, name)
        if t in o["tg"]:
            return 0
        o["tg"] = list(o["tg"]) + [t]
        return 1

    def cut(o, name):
        t = ti.get(name)
        if t is None or t not in o["tg"]:
            return 0
        o["tg"] = [x for x in o["tg"] if x != t]
        return 1

    n = {"足したタグ": 0, "外したタグ": 0, "分類の直し": 0, "児童公園": 0, "無料を足した": 0, "無料を外した": 0, "有料を足した": 0, "要確認を外した": 0, "21時までに直した": 0, "夜を足した": 0}
    for i, e in F["set"].items():
        o = get(i)
        if o:
            o.update(e)
            n["分類の直し"] += 1
    for name, ids in F["minus"].items():
        n["外したタグ"] += sum(cut(get(i), name) for i in ids if get(i))
    for name, ids in F["plus"].items():
        n["足したタグ"] += sum(add(get(i), name) for i in ids if get(i))
    no = {get(i)["i"] for i in F["night_no"] if get(i)}
    for o in items:
        if int(o["c"]) >= 100:
            continue
        if str(o["c"]) == "1" and o.get("s") == "1-1" and re.search(r"児童(公園|遊園)", o["n"]):
            o["s"] = "1-2"
            cut(o, "施設の種類:公園")
            add(o, "施設の種類:遊び場")
            n["児童公園"] += 1
        elif str(o["c"]) == "25" and re.search(r"児童(公園|遊園)", o["n"]):
            n["児童公園"] += add(o, KIDS)
        fee = rows(o, labels, "料金")
        if fee and FREE_RE.search(fee):
            n["無料を足した"] += add(o, FREE)
        elif fee and "無料" not in fee:
            n["無料を外した"] += cut(o, FREE)
        # 料金の行に「有料」か金額が書いてある所は「有料」。無料か有料かが書いてある所からは「要確認」を外す
        if fee and "無料" not in fee and re.search(r"^有料|\d円", fee):
            n["有料を足した"] += add(o, PAID)
        if {FREE, PAID} & {tags[t] for t in o["tg"]}:
            n["要確認を外した"] += cut(o, ASK)
        lv = late(rows(o, labels, "時間", "営業時間", "時間・休み"))
        has = {tags[t] for t in o["tg"]} & {NIGHT, H24}
        if NIGHT in has and lv == 1:
            cut(o, NIGHT)
            add(o, NIGHT21)
            n["21時までに直した"] += 1
        elif not has and lv and o["i"] not in no and not closed_in(o):
            n["夜を足した"] += add(o, NIGHT if lv == 2 else NIGHT21)
    print("目的別と条件の印の直し", "／".join("%s %d" % kv for kv in n.items()))


def check(items, tags, labels):
    """印と記載の食い違い。見つけた場所の名前を出す"""
    bad = {}

    def hit(k, o):
        bad.setdefault(k, []).append(o["n"])
    for o in items:
        if int(o["c"]) >= 100:
            continue
        tg = {tags[t] for t in o["tg"]}
        fee, park = rows(o, labels, "料金"), rows(o, labels, "駐車場")
        tm = rows(o, labels, "時間", "営業時間", "時間・休み")
        if FREE in tg and fee and "無料" not in fee:
            hit("無料の印があるのに、料金の行に無料がない", o)
        if ASK in tg and {FREE, PAID} & tg:
            hit("料金の要確認と、有料・無料の両方の印", o)
        if NIGHT in tg and tm and late(tm) < 2:
            hit("21時以降の印があるのに、時間の行と合わない", o)
        if NIGHT21 in tg and tm and late(tm) != 1:
            hit("21時までの印があるのに、時間の行と合わない", o)
        if tg & set(PARK) and re.match(r"なし|ない|使えない", park) or tg & set(PARK) and "使えない" in park and not re.search(r"\d+台|有料|無料", park):
            hit("駐車場の印があるのに、駐車場の行は「使えない」", o)
        if KIDS in tg and (o.get("s") == "4-2" or "対象:高齢者" in tg):
            hit("子連れ向けの印があるのに、高齢者向けの施設", o)
        if "学習・PC:持ち込みPC席" in tg and not re.search(r"PC|パソコン", rows(o, labels, "学習席・PC・Wi-Fi")):
            hit("持ち込みPC席の印があるのに、席の行がない", o)
        if o.get("ld") and re.match(r"都の無料Wi-Fi.*が使える.*施設です", o["ld"]):
            hit("区の施設の説明が、Wi-Fiのことだけ", o)
    print("印と記載の食い違い", sum(len(v) for v in bad.values()), "／".join("%s %d（%s）" % (k, len(v), "・".join(v[:4])) for k, v in bad.items()))
    return bad
