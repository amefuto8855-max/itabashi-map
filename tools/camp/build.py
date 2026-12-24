"""地域通貨・ポイント還元・プレミアム付き商品券の調査txtから、地図のPボタン用の camp.json を作る。

  python build.py <調査txt> <area.json> <出力ファイル>

調査txtの形
  1行目：題名、2行目：「2026年12月8日時点」
  「■受付中・実施中」「■予定・発表待ち」「■販売・申込は終了、利用期間中…」の見出しの下に、
  「【番号】名前」と「実施：」「種類：」「状態：」「期間：」「締切：」「確認元：」「対象者：」「申請の流れ：」
  「もらえる金額：」「窓口・詳細：」「補足：」「注意：」の行（窓口・詳細は次の行から書いてもよい）
決まり
  - 実施に「商店会」を含むものは載せない
  - 区・市は、実施（なければ名前）に最初に出てくる区市町村名。実施が「東京都」なら東京都全体。
    どちらにもなければ、地域通貨の名前（ALIAS）から決める。「地域：」の行があれば、その区・市にする
  - 日付：期間の最初の「〜」の前の日が始まる日。締切の日付（と期間の「利用〜」の日）のいちばん遅い日を過ぎたら隠す。
    利用より前に販売・申込の締切があるものは、その日を過ぎたら「利用期間中」に移す
    （「当選した人のチャージ」のような、申込のあとの締切では移さない）
  - 注意：早めの終了・登録の停止など、一覧でも見せる短い文
  - 予算の上限や売り切れで早く終わったものは、txt から外すか「販売・申込は終了」に移す（日付だけでは隠れないため）
  - 並び：板橋区→東京都全体→板橋区から近い区・市（area.json の中心どうしの直線距離）
"""
import json
import math
import re
import sys
import unicodedata

FIELDS = ["実施", "種類", "状態", "期間", "締切", "確認元", "対象者", "申請の流れ", "もらえる金額", "窓口・詳細", "補足", "地域", "注意"]
KEYS = {"実施": "org", "種類": "kind", "状態": "st", "期間": "per", "締切": "close", "確認元": "src", "対象者": "who",
        "申請の流れ": "how", "もらえる金額": "amt", "窓口・詳細": "info", "補足": "note", "地域": "area", "注意": "wr"}
ALIAS = {"いたばしPay": "板橋区", "いたPay": "板橋区", "ほくペイ": "北区", "ナカペイ": "中野区", "せたがやPay": "世田谷区",
         "ハチペイ": "渋谷区", "ふちゅPay": "府中市", "かつしかPAY": "葛飾区", "えどPay": "江戸川区", "すみだ": "墨田区"}
ISO = re.compile(r"(\d{4})-(\d{2})-(\d{2})(?:（([^）]*)）)?")
JP = re.compile(r"(?:(\d{4})年)?(\d{1,2})月(\d{1,2})日")


def group_of(head):
    if "利用期間中" in head or "終了" in head:
        return "use"
    if "予定" in head or "発表待ち" in head:
        return "soon"
    if "受付中" in head or "実施中" in head:
        return "now"
    return None


def parse(path):
    lines = [l.rstrip() for l in open(path, encoding="utf-8-sig").read().splitlines()]
    title = lines[0].strip() if lines else ""
    m = re.search(r"(\d{4})年(\d{1,2})月(\d{1,2})日", "\n".join(lines[:3]))
    date = "%s-%02d-%02d" % (m.group(1), int(m.group(2)), int(m.group(3))) if m else ""
    items, g, cur, last = [], None, None, None
    fre = re.compile(r"^(" + "|".join(re.escape(f) for f in FIELDS) + r")：(.*)$")
    for raw in lines[1:]:
        s = raw.strip()
        if s.startswith("■"):
            g = group_of(s)
            cur = None
            continue
        mi = re.match(r"^【(\d+)】(.+)$", s)
        if mi:
            cur = {"n": int(mi.group(1)), "name": mi.group(2).strip(), "g": g}
            items.append(cur)
            last = None
            continue
        if cur is None or not s:
            continue
        mf = fre.match(s)
        if mf:
            last = KEYS[mf.group(1)]
            cur[last] = mf.group(2).strip()
        elif last:
            cur[last] = (cur.get(last, "") + "\n" + s).strip()
    return title, date, items


def area_of(it, names):
    if it.get("area"):
        return it["area"]
    org = it.get("org", "")
    if org.startswith("東京都"):
        return "東京都"
    for t in (org, it["name"]):
        best = None
        for n in names:
            i = t.find(n)
            if i >= 0 and (best is None or i < best[0] or (i == best[0] and len(n) > len(best[1]))):
                best = (i, n)
        if best:
            return best[1]
    for k, v in ALIAS.items():
        if k in org or k in it["name"]:
            return v
    return None


def jp_dates(s, year0):
    """期間の文から日付を順に読む（年のない日付は、前の日付の年。月が戻ったら次の年）。"""
    out, y, pm = [], year0, None
    for m in JP.finditer(s):
        if m.group(1):
            y = int(m.group(1))
        elif pm is not None and int(m.group(2)) < pm:
            y += 1
        mo, d = int(m.group(2)), int(m.group(3))
        pm = mo
        out.append(("%d-%02d-%02d" % (y, mo, d), m.start(), m.end()))
    return out


def dates(it, year0):
    close = [("%s-%s-%s" % (m.group(1), m.group(2), m.group(3)), (m.group(4) or "").strip()) for m in ISO.finditer(it.get("close", ""))]
    per = it.get("per", "")
    jd = jp_dates(per, year0)
    start = None
    for d, a, b in jd:
        if re.match(r"^((\d{1,2}時(\d{1,2}分)?)|正午)?〜", per[b:]):
            start = d
            break
    use_end = None
    for seg in per.split("／"):
        if "利用" in seg:
            ds = jp_dates(seg, int(jd[0][0][:4]) if jd else year0)
            k = seg.find("〜")
            after = [d for d, a, b in ds if k >= 0 and a > k]
            if after:
                use_end = after[-1]
    dl = list(close)
    if use_end and not any(d == use_end for d, l in dl):
        dl.append((use_end, "利用"))
    dl.sort()
    end = max(d for d, l in dl) if dl else None
    last = [d for d, l in close if re.search("申込|販売", l)] or [d for d, l in close if "利用" not in l]
    sale = max(last) if last and end and max(last) < end else None
    return start, sale, end, dl


def label(name):
    m = re.search(r"「([^」]+)」", name)
    return m.group(1) if m else name


def summary(amt):
    a = (amt or "").strip()
    if not a or a.startswith("未確認"):
        return "内容は未確認です。"
    m = re.match(r"^(.+?。)", a)
    return m.group(1) if m else a


def km(a, b):
    dy = (a[0] - b[0]) * 111.0
    dx = (a[1] - b[1]) * 111.0 * math.cos(math.radians((a[0] + b[0]) / 2))
    return math.hypot(dx, dy)


def main():
    src, area_path, out = sys.argv[1:4]
    A = json.load(open(area_path, encoding="utf-8"))["a"]
    names = [n for n in A if n != "東京都"]
    title, date, items = parse(src)
    year0 = int(date[:4]) if date else 2026
    keep, skip, bad = [], [], []
    for it in items:
        if "商店会" in it.get("org", ""):
            skip.append("【%d】%s（実施が商店会）" % (it["n"], it["name"]))
            continue
        if not it.get("g"):
            bad.append("【%d】見出しの下にない" % it["n"])
            continue
        a = area_of(it, names)
        if not a or a not in A:
            bad.append("【%d】%s：区・市が決まらない（%s）" % (it["n"], it["name"], a))
            continue
        it["area"] = a
        it["start"], it["sale"], it["end"], dl = dates(it, year0)
        it["dl"] = [[d, l] for d, l in dl]
        it["lab"] = label(it["name"])
        it["sum"] = summary(it.get("amt"))
        it["d"] = 0 if a == "板橋区" else 0.01 if a == "東京都" else round(km(A["板橋区"]["c"], A[a]["c"]), 1)
        keep.append(it)
    if bad:
        print("\n".join(bad))
        sys.exit("読めない項目があります")
    obj = {"date": date, "t": title, "items": keep}
    with open(out, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    for it in keep:
        print("【%d】%s | %s | %s | 区市 %s（%skm）| 始 %s 販売締切 %s 終 %s | %s" % (
            it["n"], it["g"], it["lab"][:24], it.get("kind", ""), it["area"], it["d"], it["start"], it["sale"], it["end"], it["sum"][:40]))
    if skip:
        print("載せない:", "、".join(skip))
    print("書き出し:", out, len(keep), "件")


if __name__ == "__main__":
    main()
