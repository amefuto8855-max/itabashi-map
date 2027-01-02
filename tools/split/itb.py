"""板橋区の場所に情報を足す（itb.json・road.json）。split.py から、「勉強・PC作業」の印を付けたあとに呼ぶ

足すだけ：もうある説明・項目・電話・公式ページ・住所・分類・タグは、書きかえない（itb.json に書いてあっても、もうあれば何もしない）

itb.json
  set    場所の id → 足す項目。ld＝説明、hi＝店の紹介の文、sp＝{項目名: 文}、ph＝電話、u＝公式ページ、so＝出典、oh＝営業時間の表、xs＝出典の記号（src）
  src    出典の記号 → [何を書いたか, 出典の名前, ページ, 日付や利用条件]
  ip     区が認定する名物「板橋のいっぴん」の品 [[記号, 品の名前], …]。記号の意味と出典は ipsrc
  ad     住所がなかった場所の住所 [住所, 1＝地図の位置から出した町名と丁目]
  yr     美容室・理容室・クリーニング店などの、今の許可が始まった年月（板橋区「環境衛生営業施設一覧」の許可開始年月日）
  noun   自動の説明文に使う、種類の呼び名（noun.py で決まらない店）
  noauto 自動の説明文を出さない場所（休業中とわかっている所）
road.json  大通りと川の線

地図のデータに足すもの
  yr・ip・hi・xs・at（1＝住所は地図の位置から）
  説明のない場所には、自動の説明文（app.js の autoLead）のもとを付ける：
    nn 種類の呼び名（idx.json の meta.nn の番号）、sd の3つ目＝駅から見た方角（0＝北、1＝北東、… 7＝北西、8＝駅のすぐそば）、
    rd すぐそばの大通りか川（meta.rd の番号+1）、lk 近くの目印（meta.lk の番号, 直線の距離 m）

書き方の決まり
  - 新しく足す文には、否定的なことを書かない。利用の決まり・休みの日は、行った人が困らないように、そのまま書く
  - わからないことは、推測で埋めない
"""
import json
import math
import os
import re

import near
import noun

HERE = os.path.dirname(os.path.abspath(__file__))
WARD = "板橋区"
KX = math.cos(math.radians(35.75)) * 111319.49
KY = 110940.0
ROADS = ["中山道", "新大宮バイパス", "川越街道", "環七通り", "環八通り", "山手通り", "高島通り", "明治通り", "要町通り", "石神井川", "新河岸川", "荒川"]
# 目印にする公共施設の種類（運動場・窓口は、建物がわかりにくいので使わない）
MARK_KB = {"lib", "gym", "hal", "kid", "sen", "mus", "prk", "ofc"}


def load():
    p = os.path.join(HERE, "itb.json")
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}


def _dist(a, b, c, d):
    return math.hypot((a - c) * KY, (b - d) * KX)


def _lines():
    """road.json → [(番号, 幅, [(x, y), …], 川か)]"""
    p = os.path.join(HERE, "road.json")
    out = []
    for r in (json.load(open(p, encoding="utf-8"))["l"] if os.path.exists(p) else []):
        y, x = r["p"][0], r["p"][1]
        pts = [(x / 1e5 * KX, y / 1e5 * KY)]
        for i in range(2, len(r["p"]), 2):
            y, x = y + r["p"][i], x + r["p"][i + 1]
            pts.append((x / 1e5 * KX, y / 1e5 * KY))
        out.append((ROADS.index(r["n"]), r["h"], pts, bool(r.get("r"))))
    return out


def _to_line(px, py, pts):
    best = 1e9
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        if min(ax, bx) - 200 > px or max(ax, bx) + 200 < px or min(ay, by) - 200 > py or max(ay, by) + 200 < py:
            continue
        l2 = (bx - ax) ** 2 + (by - ay) ** 2
        t = max(0.0, min(1.0, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / l2)) if l2 else 0
        best = min(best, math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay)))
    return best


def mark_name(o, names):
    """目印に使う名前（かっこの中を外す）。使わない場所は空"""
    c, s = str(o["c"]), o.get("s") or ""
    if (o.get("f") or 0) & 9 or not isinstance(o.get("y"), (int, float)) or o.get("st") or o.get("sa"):
        return ""
    kind = [t[6:] for t in names if t.startswith("施設の種類:")]
    ok = (o.get("kb") in MARK_KB) or c == "3" or (c == "1" and s in ("1-1", "1-2")) or (c in ("7", "21") and (s == "7-3" or c == "21")) or s in ("15-22", "16-12", "17-1") or (c == "2" and s == "2-1")
    if not ok or "Wi-Fi" in o["n"] or any(k in ("ボール遊び広場", "校庭開放") for k in kind):
        return ""
    n = re.sub(r"（[^）]*）|\([^)]*\)", "", o["n"]).strip()
    if re.search(r"[（）()・／/]|校庭|遊び場|区民事務所.*コーナー|窓口|受取", n) or not 2 <= len(n) <= 15:
        return ""
    return n


def run(J, M, items, get, idx, maps, order, stations):
    ai, areas, ti, tags, li, labels = maps
    # 自動の説明文を付けるのは、板橋区の場所と、まとめて増やした場所（more.json の mo-。ほかの区もふくむ）
    here = [o for o in items if areas[o["a"]] == WARD or o["i"].startswith("mo-")]
    rank = {li[lab]: n for n, lab in enumerate(order) if lab in li}
    mid = rank.get(li.get("運営"), 90) - 0.5
    n = {"住所": 0, "いつから": 0, "名物": 0, "説明": 0, "紹介": 0, "項目": 0, "電話": 0, "ページ": 0, "自動の説明": 0, "大通り": 0, "目印": 0, "方角": 0}
    for iid, (ad, at) in J.get("ad", {}).items():
        o = get(iid)
        if o and not (o.get("ad") or "").strip():
            o["ad"] = ad
            if at:
                o["at"] = 1
            n["住所"] += 1
    for iid, ym in J.get("yr", {}).items():
        o = get(iid)
        if o:
            o["yr"] = ym
            n["いつから"] += 1
    for iid, rows in J.get("ip", {}).items():
        o = get(iid)
        if not o:
            print("いっぴんの店が見つかりません", iid)
            continue
        o["ip"] = rows
        n["名物"] += 1
    src = list(J.get("src", {}))
    for iid, e in J.get("set", {}).items():
        o = get(iid)
        if not o:
            print("板橋区の情報を足す場所が見つかりません", iid)
            continue
        used = False
        if e.get("ld") and not (o.get("ld") or "").strip():
            o["ld"] = e["ld"]
            n["説明"] += 1
            if e.get("so"):
                o["so"] = list(o.get("so", [])) + [x for x in e["so"] if x not in o.get("so", [])]
        if e.get("hi") and not (o.get("ld") or "").strip():
            o["hi"] = e["hi"]
            n["紹介"] += 1
            used = True
        if e.get("ph") and not o.get("ph"):
            o["ph"] = e["ph"]
            n["電話"] += 1
            used = True
        if e.get("u") and not o.get("u"):
            o["u"] = e["u"]
            n["ページ"] += 1
            used = True
        have = {r[0] for r in o.get("sp", [])}
        hrs = {li.get(k) for k in ("時間", "営業時間", "休み", "時間・休み")}
        new = []
        for lab, txt in e.get("sp", {}).items():
            k = idx(li, labels, lab)
            # 時間・休みは、どれかがもう書いてあれば足さない
            if k in have or (k in hrs and have & hrs) or not txt:
                continue
            new.append([k, txt])
        if new:
            o["sp"] = sorted(list(o.get("sp", [])) + new, key=lambda r: rank.get(r[0], mid))
            n["項目"] += len(new)
            used = True
            if o.get("un"):
                o["un"] = [k for k in o["un"] if k not in {r[0] for r in new}]
                if not o["un"]:
                    del o["un"]
        if e.get("oh") and not o.get("oh") and any(labels[r[0]] == "営業時間" for r in new):
            o["oh"] = e["oh"]
        if used and e.get("xs"):
            o["xs"] = [src.index(x) for x in e["xs"]]
    if src:
        M["xs"] = [J["src"][k] for k in src]
    if J.get("ipsrc"):
        M["ips"] = J["ipsrc"]

    # ---- 説明のない場所：自動の説明文のもと ----
    skip = set(J.get("noauto", []))
    marks = []
    for o in items:
        if not isinstance(o.get("y"), (int, float)) or not (35.72 < o["y"] < 35.82 and 139.60 < o["x"] < 139.76):
            continue
        nm = mark_name(o, [tags[t] for t in o["tg"]])
        if nm:
            marks.append((o["y"], o["x"], nm, 1.35 if re.search(r"児童遊園|広場|緑地", nm) else 1.0, o["i"]))
    nouns, nname, lname, lnum = [], {}, [], {}
    lines = _lines()
    for o in here:
        if (o.get("ld") or "").strip() or o["i"] in skip or o.get("st") in ("旧名", "閉館", "閉店"):
            continue
        w = J.get("noun", {}).get(o["i"]) or o.pop("nw", "") or noun.noun(o, [tags[t] for t in o["tg"]])
        if not w:
            continue
        if w not in nname:
            nname[w] = len(nouns)
            nouns.append(w)
        o["nn"] = nname[w]
        n["自動の説明"] += 1
        if not isinstance(o.get("y"), (int, float)) or (o.get("f") or 0) & 9:
            continue
        # 駅から見た方角
        sd = o.get("sd")
        pts = stations.by.get(near.key(sd[0])) if sd and stations else None
        if pts:
            p = min(pts, key=lambda q: _dist(q[0], q[1], o["y"], o["x"]))
            d = _dist(p[0], p[1], o["y"], o["x"])
            if abs(d - sd[1]) <= max(60, sd[1] * 0.35):  # 距離を出した駅の位置と違うとき（同じ名前の別の駅など）は書かない
                k = 8 if d < 60 else int(round(math.degrees(math.atan2((o["x"] - p[1]) * KX, (o["y"] - p[0]) * KY)) / 45.0)) % 8
                o["sd"] = [sd[0], sd[1], k]
                n["方角"] += 1
        # すぐそばの大通り・川
        px, py = o["x"] * KX, o["y"] * KY
        best = None
        for k, h, ln, rv in lines:
            d = _to_line(px, py, ln)
            if d <= h + (30 if rv else 12) and (best is None or d - h < best[0]):
                best = (d - h, k)
        if best:
            o["rd"] = best[1] + 1
            n["大通り"] += 1
        # 近くの目印（直線で230mまで）
        cand, late = [], []  # late：まとめて増やした場所。前からある場所では、ほかに目印がないときだけ使う（公開中の文を変えない）
        for y, x, nm, wt, iid in marks:
            if iid == o["i"] or abs(y - o["y"]) > 0.0022 or abs(x - o["x"]) > 0.0027:
                continue
            d = _dist(y, x, o["y"], o["x"])
            if 12 <= d <= 230 and nm not in o["n"]:
                (late if iid.startswith("mo-") and not o["i"].startswith("mo-") else cand).append((d * wt, d, nm))
        cand = cand or late
        if cand:
            _, d, nm = min(cand)
            if nm not in lnum:
                lnum[nm] = len(lname)
                lname.append(nm)
            o["lk"] = [lnum[nm], max(20, int(round(d / 10.0) * 10))]
            n["目印"] += 1
    for o in items:
        o.pop("nw", None)
    M["nn"], M["lk"], M["rd"] = nouns, lname, ROADS
    print("板橋区の情報を足した数", n)
