"""板橋区のオープンデータ（東京都オープンデータカタログ）から、施設の一覧（緯度・経度つき）を集める

使い方: python od.py <出力フォルダ>

出力（出力フォルダの中）:
  od/<データセット名>/<リソースid>.<拡張子> … 一覧のファイル
  od/datasets.json                          … データセットの名前・ライセンス・ファイル
  od/search.json                            … 板橋区のデータセットの一覧（名前だけ）
"""
import json
import os
import sys
import time
import urllib.parse
import urllib.request

OUT = os.path.join(sys.argv[1], "od")
UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
CKAN = "https://catalog.data.metro.tokyo.lg.jp/api/3/action/"
WANT = ("公共施設", "スポーツ", "体育", "文化財", "区民施設", "健康", "福祉", "子ども", "子育て", "児童館", "環境", "防災", "おでかけ",
        "イベント会場", "公園", "観光", "図書館", "集会", "避難")
SKIP = ("トイレ", "ゴミ", "駐輪", "無線LAN", "SNS", "組織", "町会", "葬儀", "宿泊", "閲覧履歴", "保育所", "食堂")


def get(url, tries=4, timeout=90):
    err = None
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            err = e
            time.sleep(3 + 5 * k)
    raise err


def search(params):
    out, start = [], 0
    while True:
        p = dict(params, rows=200, start=start)
        try:
            j = json.loads(get(CKAN + "package_search?" + urllib.parse.urlencode(p)))
        except Exception as e:  # noqa: BLE001
            print("検索に失敗", params, repr(e)[:200])
            break
        res = j.get("result", {}).get("results", [])
        out += res
        start += len(res)
        time.sleep(0.5)
        if not res or start >= j["result"].get("count", 0) or start >= 3000:
            break
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    pk = {}
    for p in search({"fq": "organization:t131199"}) + search({"q": "板橋区"}):
        org = (p.get("organization") or {}).get("title", "") or ""
        if "板橋区" in org or p.get("name", "").startswith("t131199"):
            pk[p["id"]] = p
    print("板橋区のデータセット", len(pk))
    with open(os.path.join(OUT, "search.json"), "w", encoding="utf-8") as f:
        json.dump(sorted([[p.get("name"), p.get("title")] for p in pk.values()]), f, ensure_ascii=False, indent=0)
    keep = []
    for p in pk.values():
        title = p.get("title", "") or ""
        if not any(w in title for w in WANT) or any(w in title for w in SKIP):
            continue
        files = []
        for r in p.get("resources", []):
            url = (r.get("url") or "").strip()
            fmt = (r.get("format") or "").lower().strip(".")
            low = url.lower().split("?")[0]
            ext = next((e for e in ("csv", "xlsx", "xls", "json") if fmt == e or low.endswith("." + e)), None)
            if not url or not ext:
                continue
            name = "%s/%s.%s" % (p["name"], r["id"], ext)
            os.makedirs(os.path.join(OUT, p["name"]), exist_ok=True)
            try:
                data = get(url, tries=3)
                with open(os.path.join(OUT, name), "wb") as f:
                    f.write(data)
                files.append({"file": name, "name": r.get("name", ""), "url": url, "bytes": len(data)})
            except Exception as e:  # noqa: BLE001
                print("  ファイルを取れませんでした", title, url, repr(e)[-200:])
            time.sleep(0.5)
        keep.append({"title": title, "name": p["name"], "license": p.get("license_title", ""), "modified": p.get("metadata_modified", ""),
                     "page": "https://catalog.data.metro.tokyo.lg.jp/dataset/" + p["name"], "files": files})
        print(" ", title, len(files), "ファイル", p.get("license_title", ""))
    with open(os.path.join(OUT, "datasets.json"), "w", encoding="utf-8") as f:
        json.dump(keep, f, ensure_ascii=False, indent=0)


if __name__ == "__main__":
    main()
