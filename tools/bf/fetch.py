"""いたばしバリアフリーマップ「どこでも誰でもおでかけマップ」のオープンデータ（板橋区、CC BY 4.0）を取る。

usage: python tools/bf/fetch.py <出力フォルダ>

案内のページに並んでいる CSV（公共施設・官公署・公園・駅・商業施設など）をそのまま取り、
地図で使う列（名前・住所・位置・備考・設備の有無）だけを rows.json に残す。電話番号・FAX・メールは残さない。
ファイルの名前は更新のたびに変わるので、毎回ページのリンクから探す。robots.txt に従い、1件ごとに2秒空ける。
"""
import csv
import html
import io
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
import urllib.robotparser

UA = "itabashi-map (+https://github.com/amefuto8855-max/itabashi-map)"
PAGE = "https://www.city.itabashi.tokyo.jp/bousai/universal/1006127.html"
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)


def get(url):
    err = None
    for k in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            err = e
            time.sleep(8 * (k + 1))
    raise SystemExit("取得できませんでした %s %r" % (url, err))


rp = urllib.robotparser.RobotFileParser()
rp.parse(get(urllib.parse.urljoin(PAGE, "/robots.txt")).decode("utf-8", "replace").splitlines())
if not rp.can_fetch(UA, PAGE):
    raise SystemExit("robots.txt で許されていないので取らない " + PAGE)
time.sleep(2)
page = get(PAGE).decode("utf-8", "replace")
upd = re.search(r"データ更新日[：:]\s*(令和\s*\d+年\s*\d+月\s*\d+日)", re.sub(r"<[^>]+>", "", page))
links = []
for m in re.finditer(r'<a[^>]+href="([^"]+\.csv)"[^>]*>(.*?)</a>', page, re.S | re.I):
    t = html.unescape(re.sub(r"<[^>]+>|\s+", " ", m.group(2))).strip()
    links.append((urllib.parse.urljoin(PAGE, m.group(1)), t))
if not links:
    raise SystemExit("CSV のリンクが見つかりません")

# 使う列。設備の列は「段差のない入口」から後ろの 0/1 の列（同じ名前の列が2つあるので、番号で持つ）
rows, heads = [], {}
for url, title in links:
    if not rp.can_fetch(UA, url):
        print("robots.txt で許されていないので取らない", url)
        continue
    time.sleep(2)
    b = get(url)
    try:
        s = b.decode("utf-8-sig")
    except UnicodeDecodeError:
        s = b.decode("cp932", "replace")
    r = list(csv.reader(io.StringIO(s)))
    h = [c.strip() for c in r[0]]
    kind = (re.search(r"[（(]([^（）()]+)[）)]", title) or [None, title])[1]
    try:
        a = h.index("段差のない入口")
    except ValueError:
        print("設備の列が見つかりません", kind, h[:30])
        continue
    ix = {k: h.index(k) for k in ("geometory", "delete_flg", "施設名称", "施設名称ふりがな", "住所", "備考") if k in h}
    heads[kind] = h[a:]
    n = 0
    for x in r[1:]:
        if len(x) < a + 5 or not x[ix["施設名称"]].strip():
            continue
        if x[ix["delete_flg"]].strip() not in ("", "0"):
            continue
        ll = re.split(r"[:,]", x[ix["geometory"]])
        rows.append({"k": kind, "n": x[ix["施設名称"]].strip(), "y": x[ix["施設名称ふりがな"]].strip(), "ad": x[ix["住所"]].strip(),
                     "lat": float(ll[0]) if len(ll) >= 2 and ll[0].strip() else None, "lng": float(ll[1]) if len(ll) >= 2 and ll[1].strip() else None,
                     "note": x[ix["備考"]].strip() if "備考" in ix else "", "f": "".join("1" if v.strip() == "1" else "0" if v.strip() == "0" else "-" for v in x[a:len(h)])})
        n += 1
    print(kind, n, "件", url.rsplit("/", 1)[-1], len(h) - a, "項目")
json.dump({"page": PAGE, "license": "CC BY 4.0", "updated": upd.group(1).replace(" ", "") if upd else "", "got": time.strftime("%Y-%m-%d", time.gmtime(time.time() + 9 * 3600)),
           "files": [[t, u] for u, t in links], "heads": heads, "rows": rows}, open(os.path.join(OUT, "rows.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print("合計", len(rows), "件／更新日", upd.group(1) if upd else "不明")
