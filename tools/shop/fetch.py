"""板橋区の個人経営の店（クリーニング店・薬局）の元データを集める（GitHub Actions の shop.yml が動かす）。

  python tools/shop/fetch.py <出力フォルダ>

集めるもの
  kankyo.json    板橋区「環境衛生営業施設一覧」（毎月の Excel）のクリーニング所・コインランドリーの表。施設名称・施設所在地・許可（確認）日・種別だけ
  geocode.json   クリーニング所と、table.py の EXTRA の店の住所 → 緯度・経度（国土地理院の住所検索。前回の結果を使い回す）
  yakkyoku.json  厚生労働省「医療情報ネットのオープンデータ」（PDL1.0）の薬局のうち、板橋区の行。名前・所在地・位置・営業時間・ホームページだけ
  yakkyoku_names.txt.gz  同じデータの、全国の薬局の名前だけ（いくつもの店を出している会社を見分けるため）
  kyoka/rows.json 板橋区「食品営業許可施設一覧」の月ごとの表（屋号・所在地・営業の種類・許可年月日だけ。読み方は tools/food/fetch.py と同じ）
  kodoku_geo.json 「孤独のグルメ出演店」（tools/kodoku/table.py）の住所 → 緯度・経度（国土地理院の住所検索）
  log.txt        取得の記録
  ※ 申請者・開設者の名前、電話番号・FAX・メールの列は残さない（公開ブランチに置くため）
"""
import csv
import gzip
import importlib.util
import io
import json
import os
import re
import sys
import time
import urllib.parse
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))


def tool(name):
    sp = importlib.util.spec_from_file_location(name + "fetch", os.path.join(HERE, "..", name, "fetch.py"))
    m = importlib.util.module_from_spec(sp)
    sp.loader.exec_module(m)
    return m


L = tool("life")  # robots.txt の読み方・ダウンロード・表の読み方は、tools/life/fetch.py と同じ
F = tool("food")  # 食品営業許可の表の読み方は、tools/food/fetch.py と同じ

L.PREV = "https://raw.githubusercontent.com/amefuto8855-max/itabashi-map/shop-src/"
L.WANT_SHEET = re.compile(r"クリーニング|ランドリー")
YAKKYOKU = "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/newpage_43373.html"
KEEP = re.compile(r"名称|所在地|住所|緯度|経度|営業|開店|閉店|時間|休|曜|ホームページ|都道府県|市区町村|区分|^ID$|ＩＤ")
DROP = re.compile(r"電話|FAX|ファクス|ファックス|メール|氏名|開設者|管理者|薬剤師|フリガナ|ふりがな|英語")


def fetch_yakkyoku():
    raw, url = L.get(YAKKYOKU)
    page = raw.decode("utf-8", "replace")
    files = []
    for h, t in L.links(page, url):
        m = re.search(r"pharmacy_(20\d{6})\.zip$", h.split("?")[0], re.I)
        if m:
            files.append((m.group(1), h, t))
    if not files:
        raise RuntimeError("薬局のファイルが見つかりません")
    date, href, text = max(files)
    L.log("薬局のデータ", len(files), "ファイルのうち、いちばん新しいもの", date, text, href)
    data, _ = L.get(href, timeout=300)
    zf = zipfile.ZipFile(io.BytesIO(data))
    L.log("  中のファイル", [(i.filename, i.file_size) for i in zf.infolist()])
    out, names = {"page": YAKKYOKU, "file": href, "date": "%s-%s-%s" % (date[:4], date[4:6], date[6:]), "tables": []}, []
    for i in zf.infolist():
        if not i.filename.lower().endswith(".csv"):
            continue
        rd = csv.reader(io.TextIOWrapper(zf.open(i), encoding="utf-8-sig", errors="replace", newline=""))
        head = [L.nfkc(c).strip() for c in next(rd)]
        ix = [k for k, h in enumerate(head) if KEEP.search(h) and not DROP.search(h)]
        ni = next((k for k, h in enumerate(head) if h in ("正式名称", "名称", "薬局の名称")), next((k for k, h in enumerate(head) if "名称" in h), -1))
        ai = [k for k, h in enumerate(head) if "所在地" in h or "住所" in h]
        L.log("  列", head)
        rows = []
        for r in rd:
            if ni >= 0 and ni < len(r):
                names.append(L.nfkc(r[ni]).strip())
            if any("板橋区" in r[k] for k in ai if k < len(r)):
                rows.append([L.nfkc(r[k]).strip() if k < len(r) else "" for k in ix])
        out["tables"].append({"name": i.filename, "head": [head[k] for k in ix], "rows": rows})
        L.log("  ", i.filename, "板橋区", len(rows), "行 ／ 全国", len(names), "件")
    L.save("yakkyoku.json", out)
    with gzip.open(os.path.join(L.OUT, "yakkyoku_names.txt.gz"), "wt", encoding="utf-8") as f:
        f.write("\n".join(names) + "\n")


def fetch_kyoka():
    if not L.allowed(F.KYOKA):
        L.log("robots.txt で断っているので取りません", F.KYOKA)
        return
    F.OUT = L.OUT
    F.fetch_kyoka()
    L.LOG.extend(F.LOG)


def fetch_geocode():
    """クリーニング所と、table.py の EXTRA の店の住所を、緯度・経度にする（住所の読み込みは tools/life/fetch.py の施術所の一覧の形を借りる）"""
    sys.path.insert(0, HERE)
    import table
    rows = [ln.split("|")[:2] for ln in table.EXTRA.strip().split("\n")]
    tmp = os.path.join(L.OUT, "sejutsu.json")
    L.save("sejutsu.json", {"rows": rows})
    try:
        L.fetch_geocode()
    finally:
        os.remove(tmp)


def fetch_kodoku():
    """「孤独のグルメ出演店」の住所を、緯度・経度にする（前回の結果を使い回す）"""
    sp = importlib.util.spec_from_file_location("kodokutable", os.path.join(HERE, "..", "kodoku", "table.py"))
    t = importlib.util.module_from_spec(sp)
    sp.loader.exec_module(t)
    out = {}
    try:
        raw, _ = L.get(L.PREV + "kodoku_geo.json", tries=2, timeout=60)
        out = json.loads(raw)
    except Exception as e:  # noqa: BLE001
        L.log("前回の「孤独のグルメ出演店」の位置はありません", repr(e)[:100])
    keep = {}
    for ln in t.LIST.strip().split("\n"):
        _, w, ad = ln.split("|")[:3]
        if ad.startswith("~"):
            continue
        pref = "埼玉県" if w in ("新座市", "川口市") else "東京都"
        q = pref + w + re.sub(r"\s.*$", "", ad)
        if q not in out:
            try:
                raw, _ = L.get(L.GSI + urllib.parse.quote(q), tries=3, timeout=30)
                hit = next((r for r in json.loads(raw) if r.get("properties", {}).get("title", "").startswith(pref + w)), None)
                if hit:
                    x, y = hit["geometry"]["coordinates"]
                    out[q] = [round(y, 6), round(x, 6), hit["properties"]["title"]]
            except Exception as e:  # noqa: BLE001
                L.log("  住所を調べられませんでした", q, repr(e)[:120])
            time.sleep(0.5)
        if q in out:
            keep[q] = out[q]
    L.save("kodoku_geo.json", keep)
    L.log("「孤独のグルメ出演店」の位置", len(keep), "件")


def main():
    L.OUT = sys.argv[1]
    os.makedirs(L.OUT, exist_ok=True)
    for f in (L.fetch_kankyo, fetch_yakkyoku, fetch_kyoka, fetch_geocode, fetch_kodoku):
        try:
            f()
        except Exception as e:  # noqa: BLE001
            L.log("失敗しました", f.__name__, repr(e)[:300])
    with open(os.path.join(L.OUT, "log.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(L.LOG) + "\n")
    if not os.path.exists(os.path.join(L.OUT, "kankyo.json")):
        sys.exit(1)


if __name__ == "__main__":
    main()
