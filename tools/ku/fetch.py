"""板橋区以外の22区が東京都オープンデータカタログで公開している、施設の一覧（公共施設・公園・児童館・図書館・スポーツ施設・集会施設など）を集める。
GitHub Actions で動かす。

  python fetch.py <出力フォルダ> [前回の元データのフォルダ]

集めるもの
  tokyo/<データセット>/   取ったデータセットのファイル（CSV・Excel）
  datasets.json          取ったデータセット（区、名前、ライセンス、ページ、ファイル）
  scan.json              区ごとの、カタログにある全部のデータセットの一覧（どれを使うか決める用）
  geo.json               座標がない行の住所を、国土地理院の住所検索で調べた結果（build.py が使う）
  log.txt                取得の記録
区のデータが取れなかったとき（サイトに断られたときなど）は、前回の元データ（ku-src ブランチ）を引き継ぐ。
取る前に各サイトの robots.txt を読み、止められているものは取らない
（robots.txt がない・4xx で断られたときは RFC 9309 に従い制限なし、読めないときはそのサイトから取らない）。
ライセンスが CC BY（表示）か、それと同じに使える利用規約のデータセットだけを取る。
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
GSI = "https://msearch.gsi.go.jp/address-search/AddressSearch?q="
GEO_BUDGET = 75 * 60  # 住所検索にかける時間の上限（秒）。残りは次の回に調べる（結果は geo.json に残る）
# 区と、東京都オープンデータカタログでの組織の名前（板橋区は地図のもとのデータがあるので入れない）
WARDS = {
    "千代田区": "t131016", "中央区": "t131024", "港区": "t131032", "新宿区": "t131041", "文京区": "t131059", "台東区": "t131067",
    "墨田区": "t131075", "江東区": "t131083", "品川区": "t131091", "目黒区": "t131105", "大田区": "t131113", "世田谷区": "t131121",
    "渋谷区": "t131130", "中野区": "t131148", "杉並区": "t131156", "豊島区": "t131164", "北区": "t131172", "荒川区": "t131181",
    "練馬区": "t131202", "足立区": "t131211", "葛飾区": "t131229", "江戸川区": "t131237",
}
# 取るデータセット（build.py の USE と同じ。施設の一覧）と、取らないもの
TAKE = re.compile(r"公共施設一覧$|公共施設情報$|^公共施設$|都市公園・都立公園一覧|区内の公園一覧|^区立公園$|^都立公園$|区内の児童遊園一覧|^児童遊園$|"
                  r"区立公園・児童遊園・遊び場一覧|ふれあい広場|スポーツ施設一覧|^スポーツ施設$|区立プール|その他のスポーツ施設|多目的広場|屋外プール|"
                  r"公立図書館情報|^図書館$|^区立図書館$|^図書館一覧$|子育て施設一覧|^児童館$|児童館・こどもクラブ|児童館等一覧|地域子育て支援拠点|"
                  r"児童センター一覧|子ども家庭支援センター|^集会施設$|区民館・公会堂|生涯学習施設|区役所、分庁舎|^区民農園$|文化・スポーツ施設")
SKIP = re.compile(r"GIF|利用|件数|人数|統計|蔵書|所蔵|事業実施")
# CC BY（表示）と同じに使えるライセンス
LICENSE_OK = re.compile(r"CC[\s-]*BY(?![\s-]*(NC|ND|SA))|cc-by(?!-nc|-nd)|クリエイティブ・コモンズ\s*表示(?!.*(非営利|改変禁止|継承))|"
                        r"政府標準利用規約|公共データ利用規約|PDL|Public Data License|odc-by|CC0|cc-zero|パブリックドメイン", re.I)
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


def lic_of(p):
    rl = sorted({str(r.get("resource_license_id") or "") for r in p.get("resources") or []} - {""})
    return " ".join([p.get("license_title") or "", p.get("license_id") or ""] + rl).strip()


def take(muni, p):
    files, failed = [], []
    for r in p.get("resources") or []:
        url = (r.get("url") or r.get("download_url") or "").strip()
        fmt = (r.get("format") or "").lower().strip(". ")
        if "view.officeapps.live.com" in url:
            src = urllib.parse.parse_qs(urllib.parse.urlsplit(url).query).get("src")
            url = src[0] if src else ""
            fmt = ""
        low = url.lower().split("?")[0]
        ext = next((e for e in ("csv", "xlsx", "xls") if fmt == e or low.endswith("." + e)), None)
        if not url or not ext:
            continue
        if url.startswith("/"):
            url = host_of(TOKYO) + url
        rel = "tokyo/%s/%s.%s" % (safe(p.get("name") or p.get("id")), safe(r.get("id") or len(files)), ext)
        os.makedirs(os.path.dirname(os.path.join(OUT, rel)), exist_ok=True)
        try:
            data = get(url, timeout=90)
        except Exception as e:  # noqa: BLE001
            log("    ファイルを取れませんでした", muni, url[:160], repr(e)[-300:])
            failed.append(rel)
            continue
        with open(os.path.join(OUT, rel), "wb") as f:
            f.write(data)
        files.append({"file": rel, "name": r.get("name") or "", "url": url, "format": ext, "bytes": len(data),
                      "modified": r.get("last_modified") or r.get("metadata_modified") or ""})
        log("    取った", rel, len(data), "バイト")
    return {"muni": muni, "title": p.get("title") or "", "name": p.get("name") or "", "id": p.get("id"),
            "org": (p.get("organization") or {}).get("title") or "", "license": p.get("license_title") or "",
            "license_id": p.get("license_id") or "", "license_all": lic_of(p), "license_url": p.get("license_url") or "",
            "page": "https://catalog.data.metro.tokyo.lg.jp/dataset/" + (p.get("name") or ""), "modified": p.get("metadata_modified") or "",
            "files": files, "failed": failed}


def brief(p):
    return {"title": p.get("title"), "name": p.get("name"), "notes": (p.get("notes") or "")[:200], "license": lic_of(p),
            "modified": p.get("metadata_modified"),
            "resources": [{"name": r.get("name"), "format": r.get("format"), "url": r.get("url")} for r in p.get("resources") or []]}


def all_packages(org):
    res, start = [], 0
    while True:
        url = TOKYO + "package_search?" + urllib.parse.urlencode({"fq": "organization:" + org, "rows": 1000, "start": start})
        j = json.loads(get(url))
        r = j.get("result", {})
        res += r.get("results", [])
        start += 1000
        if start >= (r.get("count") or 0):
            return res


def tokyo():
    keep, scan = [], {}
    for muni, org in WARDS.items():
        try:
            pk = all_packages(org)
        except Exception as e:  # noqa: BLE001
            log("東京都のカタログの一覧を取れません", muni, repr(e)[:200])
            continue
        scan[muni] = [brief(p) for p in pk]
        log("東京都のカタログ", muni, "データセット", len(pk))
        for p in pk:
            title = p.get("title") or ""
            if not TAKE.search(title) or SKIP.search(title):
                continue
            if not LICENSE_OK.search(lic_of(p)):
                log("  ライセンスが合わないので取らない", muni, title, lic_of(p))
                continue
            log("  取る", muni, title, lic_of(p))
            keep.append(take(muni, p))
    with open(os.path.join(OUT, "scan.json"), "w", encoding="utf-8") as f:
        json.dump(scan, f, ensure_ascii=False, indent=1)
    return keep


def carry(keep, prev):
    # 取れなかった区は、前回の元データを引き継ぐ
    try:
        old = json.load(open(os.path.join(prev, "datasets.json"), encoding="utf-8"))
    except Exception as e:  # noqa: BLE001
        log("前回の元データを読めません", repr(e)[:160])
        return
    # カタログには今もあるのに、今回つながらなかったファイル（港区のサーバーは、つながらないときがある）は、前回のファイルを使う
    before = {f["file"]: f for d in old for f in d.get("files", [])}
    for d in keep:
        for rel in d.pop("failed", []):
            src = os.path.join(prev, rel)
            if rel in before and os.path.exists(src):
                with open(src, "rb") as a, open(os.path.join(OUT, rel), "wb") as b:
                    b.write(a.read())
                d["files"].append(before[rel])
                log("つながらなかったので、前回のファイルを使う", d["muni"], d["title"], rel)
    for muni in WARDS:
        if any(d["muni"] == muni and d["files"] for d in keep):
            continue
        for d in old:
            if d.get("muni") != muni:
                continue
            files = [f for f in d.get("files", []) if os.path.exists(os.path.join(prev, f["file"]))]
            if not files:
                continue
            for f in files:
                dst = os.path.join(OUT, f["file"])
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                with open(os.path.join(prev, f["file"]), "rb") as a, open(dst, "wb") as b:
                    b.write(a.read())
            keep.append(dict(d, files=files, carried=d.get("carried") or d.get("modified") or "前回"))
            log("前回の元データを引き継ぐ", muni, d.get("title"), len(files), "ファイル")


def geocode(prev):
    # build.py が書き出した「座標がない行の住所」（need_geo.json）を、国土地理院の住所検索で調べる
    need = os.path.join(OUT, "need_geo.json")
    if not os.path.exists(need):
        return
    addrs = json.load(open(need, encoding="utf-8"))
    old = {}
    if prev:
        try:
            old = json.load(open(os.path.join(prev, "geo.json"), encoding="utf-8"))
        except Exception:  # noqa: BLE001
            old = {}
    geo = {a: old.get(a) for a in addrs}
    log("住所から位置を調べる", len(geo), "件（前回の結果を使う", sum(1 for v in geo.values() if v), "件）")
    t0 = time.time()
    for a in [a for a, v in geo.items() if not v]:
        if time.time() - t0 > GEO_BUDGET:
            log("  住所検索の時間の上限に来たので、残りは次の回に調べる")
            break
        try:
            j = json.loads(get(GSI + urllib.parse.quote(a), timeout=30))
        except Exception as e:  # noqa: BLE001
            log("  住所検索に失敗", a, repr(e)[:160])
            continue
        if j:
            c = j[0]["geometry"]["coordinates"]
            geo[a] = [c[1], c[0], (j[0].get("properties") or {}).get("title", "")]
    log("  位置が分かった住所", sum(1 for v in geo.values() if v))
    with open(os.path.join(OUT, "geo.json"), "w", encoding="utf-8") as f:
        json.dump(geo, f, ensure_ascii=False, indent=0)


def main():
    global OUT
    OUT = sys.argv[1]
    prev = sys.argv[2] if len(sys.argv) > 2 and os.path.isdir(sys.argv[2]) else None
    if len(sys.argv) > 3 and sys.argv[3] == "--geo":
        # build.py のあとに、座標がない行の住所だけを調べる
        os.makedirs(os.path.join(OUT, "robots"), exist_ok=True)
        geocode(prev)
        with open(os.path.join(OUT, "log.txt"), "a", encoding="utf-8") as f:
            f.write("\n".join(LOG) + "\n")
        return
    os.makedirs(os.path.join(OUT, "robots"), exist_ok=True)
    t0 = time.time()
    keep = []
    try:
        keep = tokyo()
    except Exception:  # noqa: BLE001
        log("東京都のカタログの取得でエラー\n" + traceback.format_exc())
    if prev:
        carry(keep, prev)
    with open(os.path.join(OUT, "datasets.json"), "w", encoding="utf-8") as f:
        json.dump(keep, f, ensure_ascii=False, indent=1)
    log("取ったデータセット", len(keep), "ファイル", sum(len(d["files"]) for d in keep), "かかった時間", int(time.time() - t0), "秒")
    with open(os.path.join(OUT, "log.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(LOG) + "\n")


if __name__ == "__main__":
    main()
