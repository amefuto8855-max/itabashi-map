"""公衆トイレの元データ（fetch.py の出力）から、地図用の toilet.json を作る。

  python build.py <元データのフォルダ> <出力ファイル>

toilet.json
  date  作った日
  src   [[区・市, データセットの名前, ページ, ライセンス], ...]
  p     [[緯度×1e5, 経度×1e5, 名前, 設備, 使える時間, 出典の番号, 設置位置], ...]
        設備：1 車いすで使えるトイレ、2 乳幼児用の設備（おむつ替えなど）、4 オストメイト対応
"""
import csv
import datetime
import io
import json
import math
import os
import re
import sys
import unicodedata

# 地図の範囲（板橋区と隣の区・市が入る広さ）
BOX = (35.55, 36.0, 139.45, 139.95)


def norm(v):
    if v is None:
        return ""
    if isinstance(v, datetime.time):
        return "%d:%02d" % (v.hour, v.minute)
    if isinstance(v, datetime.datetime):
        return "%d:%02d" % (v.hour, v.minute)
    s = unicodedata.normalize("NFKC", str(v))
    return re.sub(r"\s+", " ", s).strip()


def key(v):
    return re.sub(r"[\s_　]+", "", norm(v))


def read_rows(path):
    raw = open(path, "rb").read()
    ext = path.rsplit(".", 1)[-1].lower()
    rows = []
    if ext == "csv":
        txt = None
        for enc in ("utf-8-sig", "cp932", "utf-16"):
            try:
                txt = raw.decode(enc)
                break
            except UnicodeDecodeError:
                continue
        if txt is None:
            txt = raw.decode("utf-8", "replace")
        rows = list(csv.reader(io.StringIO(txt)))
    elif ext == "xlsx":
        import openpyxl
        wb = openpyxl.load_workbook(io.BytesIO(raw), read_only=True, data_only=True)
        for ws in wb.worksheets:
            rows += [list(r) for r in ws.iter_rows(values_only=True)]
    elif ext == "xls":
        import xlrd
        wb = xlrd.open_workbook(file_contents=raw)
        for ws in wb.sheets():
            for i in range(ws.nrows):
                rows.append([ws.cell_value(i, j) for j in range(ws.ncols)])
    for i, r in enumerate(rows[:20]):
        h = [key(c) for c in r]
        if "名称" in h and any("緯度" in c for c in h):
            return h, rows[i + 1:]
    return None, []


def col(h, *names):
    for n in names:
        if n in h:
            return h.index(n)
    for n in names:
        for i, c in enumerate(h):
            if c.startswith(n):
                return i
    return None


def cell(r, i):
    return norm(r[i]) if i is not None and i < len(r) else ""


def num(v):
    v = norm(v).replace(",", "")
    try:
        return float(v)
    except ValueError:
        return None


def yes(v):
    v = key(v).lower()
    if not v or v in ("無", "なし", "無し", "×", "-", "0", "false", "no", "n"):
        return False
    if v in ("有", "あり", "有り", "○", "◯", "〇", "●", "true", "yes", "y"):
        return True
    n = num(v)
    return bool(n and n > 0)


def minutes(v):
    s = norm(v)
    n = num(s)
    if n is not None and 0 <= n < 1 and "." in s:
        return int(round(n * 1440))
    m = re.match(r"^(\d{1,2})\s*[:時]\s*(\d{1,2})?", s)
    if not m:
        return None
    return int(m.group(1)) * 60 + int(m.group(2) or 0)


def hours(t0, t1, note):
    a, b = minutes(t0), minutes(t1)
    s = ""
    if a is not None and b is not None:
        if a == b or (a == 0 and b in (1439, 1440)):
            s = "24時間"
        else:
            s = "%d:%02d〜%d:%02d" % (a // 60, a % 60, b // 60, b % 60)
    elif re.search(r"24時間|終日|常時", norm(t0) + norm(t1)):
        s = "24時間"
    note = norm(note)
    if note in ("-", "なし", "無し", "特になし"):
        note = ""
    if note and note not in s:
        s = s + "（" + note + "）" if s else note
    return s[:70]


def dist(a, b):
    dy = (a[0] - b[0]) * 111000
    dx = (a[1] - b[1]) * 111000 * math.cos(math.radians(a[0]))
    return math.hypot(dx, dy)


def lic(d):
    t = d.get("license") or ""
    i = (d.get("license_id") or "").lower()
    if "CC BY" in t.upper() or "cc-by" in i or "表示" in t:
        return "CC BY 4.0" if "4.0" in t else "CC BY"
    if "PDL" in t.upper():
        return "PDL1.0"
    return t


def main():
    src_dir, out = sys.argv[1], sys.argv[2]
    ds = json.load(open(os.path.join(src_dir, "datasets.json"), encoding="utf-8"))
    pts, src, report = [], [], []
    for d in ds:
        files = [f for f in d["files"] if f["format"] == "csv"] or [f for f in d["files"] if f["format"] != "csv"]
        got, bad = [], {"座標なし": 0, "範囲外": 0, "名前なし": 0}
        for f in files:
            h, rows = read_rows(os.path.join(src_dir, f["file"]))
            if not h:
                report.append("  見出しが見つからない: %s %s" % (d["muni"], f["file"]))
                continue
            ci = {
                "name": col(h, "名称"),
                "lat": col(h, "緯度"), "lng": col(h, "経度"),
                "pos": col(h, "設置位置"),
                "wheel": col(h, "車椅子使用者用トイレ有無", "車いす使用者用トイレ有無"),
                "bf": col(h, "バリアフリートイレ数", "多機能トイレ数", "だれでもトイレ数"),
                "baby": col(h, "乳幼児用設備設置トイレ有無", "乳幼児用設備有無"),
                "ost": col(h, "オストメイト設置トイレ有無", "オストメイト対応トイレ有無"),
                "t0": col(h, "利用開始時間"), "t1": col(h, "利用終了時間"),
                "tn": col(h, "利用可能時間特記事項"),
            }
            for r in rows:
                name = cell(r, ci["name"])
                if not name:
                    bad["名前なし"] += 1
                    continue
                lat, lng = num(cell(r, ci["lat"])), num(cell(r, ci["lng"]))
                if lat is None or lng is None:
                    bad["座標なし"] += 1
                    continue
                if lat > 90 and lng < 90:
                    lat, lng = lng, lat
                if not (BOX[0] <= lat <= BOX[1] and BOX[2] <= lng <= BOX[3]):
                    bad["範囲外"] += 1
                    continue
                fl = 0
                if yes(cell(r, ci["wheel"])) or yes(cell(r, ci["bf"])):
                    fl |= 1
                if yes(cell(r, ci["baby"])):
                    fl |= 2
                if yes(cell(r, ci["ost"])):
                    fl |= 4
                pos = cell(r, ci["pos"])[:40]
                if pos in ("-", "なし") or pos == name:
                    pos = ""
                got.append([lat, lng, name, fl, hours(cell(r, ci["t0"]), cell(r, ci["t1"]), cell(r, ci["tn"])), pos])
        if not got:
            report.append("%s「%s」: 使える行なし %s" % (d["muni"], d["title"], bad))
            continue
        k = len(src)
        src.append([d["muni"], d["title"], d["page"], lic(d)])
        n0 = len(pts)
        for g in got:
            same = next((p for p in pts if dist(p, g) < 8 or (p[2] == g[2] and dist(p, g) < 60)), None)
            if same:
                same[3] |= g[3]
                if not same[4] and g[4]:
                    same[4] = g[4]
                continue
            pts.append([g[0], g[1], g[2], g[3], g[4], k, g[5]])
        report.append("%s「%s」: %d か所（読んだ行 %d、外した行 %s、ライセンス %s）" % (d["muni"], d["title"], len(pts) - n0, len(got), bad, lic(d)))
    if not pts:
        print("\n".join(report))
        sys.exit("公衆トイレのデータが1件も作れませんでした")
    pts.sort(key=lambda p: (-p[0], p[1]))
    today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime("%Y-%m-%d")
    obj = {"date": today, "src": src,
           "p": [[int(round(p[0] * 1e5)), int(round(p[1] * 1e5)), p[2], p[3], p[4], p[5], p[6]] for p in pts]}
    with open(out, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    print("\n".join(report))
    print("全部で", len(pts), "か所。車いす", sum(1 for p in pts if p[3] & 1), "乳幼児", sum(1 for p in pts if p[3] & 2),
          "オストメイト", sum(1 for p in pts if p[3] & 4), "時間あり", sum(1 for p in pts if p[4]))


if __name__ == "__main__":
    main()
