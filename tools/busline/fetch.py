"""バスの路線：元データ（GTFS）を集める（GitHub Actions で動かす）。

  python fetch.py <出力フォルダ>

集めるもの
  toei.zip        東京都交通局「都営バス」のGTFS（公共交通オープンデータセンター、CC BY 4.0）
  odpt_*.zip      公共交通オープンデータセンターの、登録なしで取れる（api-public.odpt.org の）GTFSのうち、
                  CC BY 4.0・CC0 1.0 のもの。一覧は Transitland Atlas（CC BY 4.0）の odpt-gtfs.dmfr.json で探す
  jp_*.zip        GTFSデータリポジトリ（gtfs-data.jp）の東京都・埼玉県のGTFSのうち、CC BY 4.0・CC0 1.0 のもの
                  （一覧は GTFSデータリポジトリの API /v2/feeds で探す。乗合タクシー・デマンド交通は除く）
  feeds.json      集めたGTFSの一覧（ファイル・名前・提供者・ライセンス・出典のページ）
  log.txt         取得の記録

地図の範囲に掛かるかどうかは build.py が停留所の位置で決める。
robots.txt は RFC 9309 のとおりに読む（4xx は制限なし、5xx や届かないときは、そのホストに行かない）。
"""
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser
import zipfile

UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
TOEI = "https://api-public.odpt.org/api/v4/files/Toei/data/ToeiBus-GTFS.zip"
ATLAS_ODPT = "https://raw.githubusercontent.com/transitland/transitland-atlas/main/feeds/odpt-gtfs.dmfr.json"
JP_FEEDS = "https://api.gtfs-data.jp/v2/feeds"
JP_FILE = "https://api.gtfs-data.jp/v2/organizations/%s/feeds/%s/files/feed.zip"
JP_PAGE = "https://gtfs-data.jp/"
ODPT_PAGE = "https://www.odpt.org/"
PREFS = {"11", "13"}                      # 埼玉県・東京都
OK_LIC = {"CC BY 4.0": "CC BY 4.0", "CC0 1.0": "CC0 1.0", "CC0": "CC0 1.0", "CC-BY-4.0": "CC BY 4.0", "CC0-1.0": "CC0 1.0"}
SKIP_NAME = re.compile(r"タクシー|デマンド|チョイソコ|オンデマンド|予約")
OUT = None
LOG = []
ROBOTS = {}


def log(*a):
    s = " ".join(str(x) for x in a)
    LOG.append(s)
    print(s, flush=True)


def allowed(url):
    p = urllib.parse.urlsplit(url)
    host = p.scheme + "://" + p.netloc
    if host not in ROBOTS:
        rule = "none"
        try:
            req = urllib.request.Request(host + "/robots.txt", headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                txt = r.read().decode("utf-8", "replace")
            rule = urllib.robotparser.RobotFileParser()
            rule.parse(txt.splitlines())
            log("robots.txt を読みました", host)
        except urllib.error.HTTPError as e:
            if 400 <= e.code < 500:
                rule = "all"
                log("robots.txt がありません（%d）。制限なしとして読みます" % e.code, host)
            else:
                log("robots.txt を読めませんでした（%d）。このホストには行きません" % e.code, host)
        except Exception as e:  # noqa: BLE001
            log("robots.txt に届きませんでした。このホストには行きません", host, repr(e)[:120])
        ROBOTS[host] = rule
    rule = ROBOTS[host]
    if rule == "all":
        return True
    if rule == "none":
        return False
    return rule.can_fetch(UA, url)


def get(url, tries=4, timeout=180):
    if not allowed(url):
        raise RuntimeError("robots.txt で止められているか、確かめられないので取りません: " + url)
    err = None
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            err = str(e)
            if e.code in (400, 401, 403, 404):
                break
            time.sleep(10 * (k + 1))
        except Exception as e:  # noqa: BLE001
            err = repr(e)
            time.sleep(10 * (k + 1))
    raise RuntimeError("取得できませんでした: %s %s" % (url[:200], err))


def save_zip(name, data):
    path = os.path.join(OUT, name)
    with open(path, "wb") as f:
        f.write(data)
    try:
        with zipfile.ZipFile(path) as z:
            names = set(n.rsplit("/", 1)[-1] for n in z.namelist())
    except zipfile.BadZipFile:
        os.remove(path)
        raise RuntimeError("zip ではありません")
    need = {"stops.txt", "trips.txt", "stop_times.txt", "routes.txt"}
    if not need <= names:
        os.remove(path)
        raise RuntimeError("GTFS のファイルが足りません: " + ",".join(sorted(need - names)))
    return "shapes.txt" in names


FEEDS = []


def add(key, url, label, org, lic, page):
    try:
        data = get(url)
        shp = save_zip(key + ".zip", data)
    except Exception as e:  # noqa: BLE001
        log("取れませんでした", label, url, repr(e)[:200])
        return
    FEEDS.append({"key": key, "file": key + ".zip", "label": label, "org": org, "license": lic, "page": page, "url": url})
    log("取りました", key, label, "／", org, "／", lic, "／", len(data) // 1024, "KB", "／形あり" if shp else "／形なし")


def fetch_toei():
    add("toei", TOEI, "都営バス", "東京都交通局", "CC BY 4.0", ODPT_PAGE)


def fetch_odpt():
    raw = get(ATLAS_ODPT)
    d = json.loads(raw)
    names = {}
    for o in d.get("operators", []):
        for a in o.get("associated_feeds", []):
            names[a.get("feed_onestop_id")] = o.get("name") or ""
    n = 0
    for f in d.get("feeds", []):
        url = (f.get("urls") or {}).get("static_current") or ""
        lic = OK_LIC.get(((f.get("license") or {}).get("spdx_identifier") or "").strip())
        if not url or urllib.parse.urlsplit(url).hostname != "api-public.odpt.org" or not lic:
            continue
        if "/Toei/" in url:
            continue
        m = re.search(r"/files/odpt/([^/]+)/([^/?]+)\.zip", url)
        if not m:
            continue
        key = "odpt_" + re.sub(r"[^0-9A-Za-z]+", "_", m.group(1) + "_" + m.group(2))
        org = names.get(f.get("id")) or m.group(1)
        add(key, url, org, org, lic, ODPT_PAGE)
        n += 1
        time.sleep(2)
    log("公共交通オープンデータセンター（登録なし・CC BY 4.0／CC0）の候補", n, "件")


def fetch_jp():
    raw = get(JP_FEEDS)
    d = json.loads(raw)
    body = d.get("body") if isinstance(d, dict) else d
    if not isinstance(body, list):
        raise RuntimeError("GTFSデータリポジトリの一覧の形が違います: " + str(list(d)[:10]))
    n = 0
    for f in body:
        pref = str(f.get("feed_pref_id") or "")
        lic = OK_LIC.get(str(f.get("feed_license") or f.get("feed_license_id") or "").strip())
        name = f.get("feed_name") or ""
        org_id, feed_id = f.get("organization_id") or "", f.get("feed_id") or ""
        if pref not in PREFS or not org_id or not feed_id or f.get("feed_is_discontinued"):
            continue
        if not lic:
            log("ライセンスが合わないので使いません", f.get("organization_name"), name, f.get("feed_license") or f.get("feed_license_id"))
            continue
        if SKIP_NAME.search(name):
            log("乗合タクシー・デマンド交通なので使いません", f.get("organization_name"), name)
            continue
        key = "jp_" + re.sub(r"[^0-9A-Za-z]+", "_", org_id + "_" + feed_id)
        add(key, JP_FILE % (org_id, feed_id), name, f.get("organization_name") or org_id, lic, JP_PAGE)
        n += 1
        time.sleep(2)
    log("GTFSデータリポジトリ（東京都・埼玉県、CC BY 4.0／CC0）の候補", n, "件")


def main():
    global OUT
    OUT = sys.argv[1]
    os.makedirs(OUT, exist_ok=True)
    for f in (fetch_toei, fetch_odpt, fetch_jp):
        try:
            f()
        except Exception as e:  # noqa: BLE001
            log("失敗しました", f.__name__, repr(e)[:300])
    with open(os.path.join(OUT, "feeds.json"), "w", encoding="utf-8") as f:
        json.dump(FEEDS, f, ensure_ascii=False, indent=1)
    with open(os.path.join(OUT, "log.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(LOG) + "\n")
    if not any(x["key"] == "toei" for x in FEEDS):
        sys.exit("都営バスのGTFSを取れませんでした")


if __name__ == "__main__":
    main()
