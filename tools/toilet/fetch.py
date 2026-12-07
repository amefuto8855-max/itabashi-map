"""板橋区と隣の区・市の公衆トイレの元データを集める（GitHub Actions で動かす）。

  python fetch.py <出力フォルダ>

集めるもの
  tokyo/<データセット>/    東京都オープンデータカタログにある、板橋区・練馬区・北区・豊島区のトイレの一覧
  saitama/<データセット>/  埼玉県オープンデータポータルサイトにある、和光市・戸田市・朝霞市のトイレの一覧
  datasets.json           使うデータセット（区・市、名前、ライセンス、ページ、ファイル）
  packages.json           カタログの検索で見つかったデータセットの情報（そのまま）
  log.txt                 取得の記録
取る前に各サイトの robots.txt を読み、止められているものは取りません
（robots.txt がない・4xx で断られたときは RFC 9309 に従い制限なし、読めないときはそのサイトから取らない）。
"""
import json
import os
import re
import sys
import time
import traceback
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser

UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
TOKYO = "https://catalog.data.metro.tokyo.lg.jp/api/3/action/"
SAITAMA = "https://opendata.pref.saitama.lg.jp/ckan_api/"
# 区と、東京都オープンデータカタログでの組織の名前
TOKYO_ORGS = {"板橋区": "t131199", "練馬区": "t131202", "北区": "t131172", "豊島区": "t131164"}
SAITAMA_CITIES = ["和光市", "戸田市", "朝霞市"]
WORDS = ("トイレ", "便所")
# 使うデータセットの名前（公衆トイレ・公園トイレの一覧）と、使わないもの（災害用・計画など）
TAKE = re.compile(r"(公衆|公園|公共).*(トイレ|便所)|(トイレ|便所).*(一覧|情報)")
SKIP = re.compile(r"災害|マンホール|仮設|防災|携帯|改修|計画|診断|清掃|利用状況|アンケート|調査")
OUT = None
LOG = []
ROBOTS = {}
LAST = {}


class NotFound(Exception):
    pass


class Refused(Exception):
    def __init__(self, code, url):
        super().__init__("HTTP %s %s" % (code, url[:160]))
        self.code = code


def log(*a):
    s = " ".join(str(x) for x in a)
    LOG.append(s)
    print(s, flush=True)


def host_of(url):
    p = urllib.parse.urlsplit(url)
    return p.scheme + "://" + p.netloc


def pace(host):
    # 同じサイトへは1秒以上（robots.txt に Crawl-delay があればその秒数）空けて取る
    d = 1.0
    rp = ROBOTS.get(host)
    if rp:
        try:
            cd = rp.crawl_delay(UA)
            if cd:
                d = max(d, float(cd))
        except Exception:  # noqa: BLE001
            pass
    w = LAST.get(host, 0) + d - time.time()
    if w > 0:
        time.sleep(w)
    LAST[host] = time.time()


def fetch(url, tries=4, timeout=90):
    host = host_of(url)
    err = None
    for k in range(tries):
        pace(host)
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (404, 410):
                raise NotFound(url) from None
            if e.code in (400, 401, 403):
                raise Refused(e.code, url) from None
            err = "%s" % e
            wait = 5 * (k + 1)
            if e.code == 429:
                ra = e.headers.get("Retry-After")
                wait = int(ra) if ra and ra.isdigit() else 30 * (k + 1)
            log("  再試行", e.code, url[:140], "待ち", wait)
            time.sleep(wait)
        except Exception as e:  # noqa: BLE001
            err = repr(e)
            log("  再試行", repr(e)[:160], url[:140])
            time.sleep(5 * (k + 1))
    raise RuntimeError("取得できませんでした: %s %s" % (url[:160], err))


def robots(host):
    if host not in ROBOTS:
        rp = urllib.robotparser.RobotFileParser()
        try:
            txt = fetch(host + "/robots.txt", tries=2, timeout=60).decode("utf-8", "replace")
            rp.parse(txt.splitlines())
            log("robots.txt", host, "あり", "Crawl-delay:", rp.crawl_delay(UA))
            with open(os.path.join(OUT, "robots", urllib.parse.urlsplit(host).netloc + ".txt"), "w", encoding="utf-8") as f:
                f.write(txt)
        except NotFound:
            rp.parse([])
            rp.allow_all = True
            log("robots.txt", host, "なし（制限なし）")
        except Refused as e:
            # robots.txt の取得が 4xx で断られたときは、RFC 9309（2.3.1.3）に従い「robots.txt なし」と同じに扱う
            rp.parse([])
            rp.allow_all = True
            log("robots.txt", host, "取得が HTTP %s で断られたため、RFC 9309 に従い制限なしとして扱う" % e.code)
        except Exception as e:  # noqa: BLE001
            rp = None
            log("robots.txt", host, "読めないため、このサイトからは取りません", repr(e)[:200])
        ROBOTS[host] = rp
    return ROBOTS[host]


def get(url, **kw):
    rp = robots(host_of(url))
    if rp is None or not rp.can_fetch(UA, url):
        raise PermissionError("robots.txt で止められているため取りません: " + url[:160])
    return fetch(url, **kw)


def safe(s):
    return re.sub(r"[^0-9A-Za-z_.-]+", "_", str(s or "x"))[:80] or "x"


def usable(title):
    return bool(TAKE.search(title)) and not SKIP.search(title)


def take(muni, pref, p, page):
    files = []
    for r in p.get("resources") or []:
        url = (r.get("url") or r.get("download_url") or "").strip()
        fmt = (r.get("format") or "").lower().strip(". ")
        low = url.lower().split("?")[0]
        ext = next((e for e in ("csv", "xlsx", "xls") if fmt == e or low.endswith("." + e)), None)
        if not url or not ext:
            log("    形式が合わないので取らない", r.get("name"), fmt, url[:120])
            continue
        if url.startswith("/"):
            url = host_of(SAITAMA if pref == "saitama" else TOKYO) + url
        rel = "%s/%s/%s.%s" % (pref, safe(p.get("name") or p.get("id")), safe(r.get("id") or len(files)), ext)
        os.makedirs(os.path.dirname(os.path.join(OUT, rel)), exist_ok=True)
        try:
            data = get(url, timeout=90)
        except Exception as e:  # noqa: BLE001
            log("    ファイルを取れませんでした", muni, url[:160], repr(e)[-300:])
            continue
        with open(os.path.join(OUT, rel), "wb") as f:
            f.write(data)
        files.append({"file": rel, "name": r.get("name") or "", "url": url, "format": ext, "bytes": len(data),
                      "modified": r.get("last_modified") or r.get("metadata_modified") or ""})
        log("    取った", rel, len(data), "バイト")
    org = p.get("organization") or {}
    return {"muni": muni, "pref": pref, "title": p.get("title") or "", "name": p.get("name") or "", "id": p.get("id"),
            "org": org.get("title") or "", "license": p.get("license_title") or "", "license_id": p.get("license_id") or "",
            "license_url": p.get("license_url") or "", "page": page, "modified": p.get("metadata_modified") or "", "files": files}


def tokyo(found):
    keep = []
    for muni, org in TOKYO_ORGS.items():
        seen = {}
        for w in WORDS:
            url = TOKYO + "package_search?" + urllib.parse.urlencode({"q": w, "fq": "organization:" + org, "rows": 100})
            try:
                j = json.loads(get(url))
            except Exception as e:  # noqa: BLE001
                log("東京都のカタログの検索に失敗", muni, w, repr(e)[:200])
                continue
            for p in j.get("result", {}).get("results", []):
                seen[p["id"]] = p
        log("東京都のカタログ", muni, "見つかったデータセット", len(seen))
        for p in seen.values():
            found.append({"where": "tokyo", "muni": muni, "package": p})
            title = p.get("title") or ""
            if not usable(title):
                log("  使わない", muni, title)
                continue
            log("  使う", muni, title, p.get("license_title"))
            keep.append(take(muni, "tokyo", p, "https://catalog.data.metro.tokyo.lg.jp/dataset/" + p["name"]))
    return keep


def saitama(found):
    seen = {}
    for w in WORDS:
        url = SAITAMA + "package_search?" + urllib.parse.urlencode({"q": w, "rows": 500})
        try:
            j = json.loads(get(url))
        except Exception as e:  # noqa: BLE001
            log("埼玉県のポータルの検索に失敗", w, repr(e)[:200])
            continue
        if j.get("success") is False:
            log("埼玉県のポータルの検索に失敗", w, json.dumps(j, ensure_ascii=False)[:300])
            continue
        res = (j.get("result") or {}).get("results") or []
        log("埼玉県のポータル", w, "件数", (j.get("result") or {}).get("count"), "受け取った数", len(res))
        for p in res:
            seen[str(p.get("id") or p.get("name"))] = p
    keep = []
    for p in seen.values():
        org = (p.get("organization") or {}).get("title") or ""
        title = p.get("title") or ""
        muni = next((c for c in SAITAMA_CITIES if c in org or c in title), None)
        if not muni:
            continue
        found.append({"where": "saitama", "muni": muni, "package": p})
        if not usable(title):
            log("  使わない", muni, title)
            continue
        log("  使う", muni, title, p.get("license_title"))
        keep.append(take(muni, "saitama", p, ""))
    for c in SAITAMA_CITIES:
        if not any(d["muni"] == c for d in keep):
            log("埼玉県のポータルに使えるデータセットがありません:", c)
    return keep


def main():
    global OUT
    OUT = sys.argv[1]
    os.makedirs(os.path.join(OUT, "robots"), exist_ok=True)
    t0 = time.time()
    found, keep = [], []
    for name, fn in (("東京都のカタログ", tokyo), ("埼玉県のポータル", saitama)):
        try:
            keep += fn(found)
        except Exception:  # noqa: BLE001
            log(name + "の取得でエラー\n" + traceback.format_exc())
    with open(os.path.join(OUT, "datasets.json"), "w", encoding="utf-8") as f:
        json.dump(keep, f, ensure_ascii=False, indent=1)
    with open(os.path.join(OUT, "packages.json"), "w", encoding="utf-8") as f:
        json.dump(found, f, ensure_ascii=False, indent=1)
    log("使うデータセット", len(keep), "ファイル", sum(len(d["files"]) for d in keep), "かかった時間", int(time.time() - t0), "秒")
    with open(os.path.join(OUT, "log.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(LOG) + "\n")


if __name__ == "__main__":
    main()
