"""23区と、板橋区の隣の市の公衆トイレの元データを集める（GitHub Actions で動かす）。

  python fetch.py <出力フォルダ> [前回の元データのフォルダ]

集めるもの
  tokyo/<データセット>/    東京都オープンデータカタログにある、23区のトイレの一覧
  saitama/<データセット>/  埼玉県オープンデータポータルサイトにある、和光市・戸田市・朝霞市のトイレの一覧
  datasets.json           取ったデータセット（区・市、名前、ライセンス、ページ、ファイル、use＝地図に使うか）
  packages.json           カタログの検索で見つかったデータセットの情報（そのまま）
  geo.json                座標が小数3桁まで（約100m単位）の行と、座標がない行・座標が住所と合わない行の住所を、国土地理院の住所検索で調べた結果
                          （住所と合わない行を探すのに、環境変数 ADDR_TSV の位置参照情報を使う）
  scan.json               トイレの一覧が見つからない区・市の、データセットの一覧（調べる用）
  log.txt                 取得の記録
区・市のデータが取れなかったとき（サイトに断られたときなど）は、前回の元データ（toilet-src ブランチ）を引き継ぎます。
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
TOKYO_ORGS = {
    "板橋区": "t131199", "練馬区": "t131202", "北区": "t131172", "豊島区": "t131164",
    "千代田区": "t131016", "中央区": "t131024", "港区": "t131032", "新宿区": "t131041", "文京区": "t131059", "台東区": "t131067",
    "墨田区": "t131075", "江東区": "t131083", "品川区": "t131091", "目黒区": "t131105", "大田区": "t131113", "世田谷区": "t131121",
    "渋谷区": "t131130", "中野区": "t131148", "杉並区": "t131156", "荒川区": "t131181", "足立区": "t131211", "葛飾区": "t131229",
    "江戸川区": "t131237",
}
SAITAMA_CITIES = ["和光市", "戸田市", "朝霞市"]
WORDS = ("トイレ", "便所")
# 取るデータセットの名前（公衆トイレ・公園トイレの一覧）と、取らないもの（災害用・計画など）
TAKE = re.compile(r"(公衆|公園|公共).*(トイレ|便所)|(トイレ|便所).*(一覧|情報)")
SKIP = re.compile(r"災害|マンホール|仮設|防災|携帯|改修|計画|診断|清掃|利用状況|アンケート|調査|行政資料集")
# 地図に使うのは、自治体標準オープンデータセットの「公衆トイレ一覧」「公園トイレ一覧」だけ（ほかは中身を確かめる用に取るだけ）。
# 名前が「公衆トイレ」だけのものと、ファイルの名前が「公衆・公園トイレ」のもの（台東区の「トイレ情報」）も、同じ一覧として使う
STANDARD = re.compile(r"(公衆|公園)(トイレ|便所)一覧|^(公衆|公園)(トイレ|便所)$")
STANDARD_FILE = re.compile(r"公衆・公園(トイレ|便所)|^(公衆|公園)(トイレ|便所)(一覧)?$")
# 港区は、施設の種類ごとのファイルをまとめた1つのデータセットの中に、公衆便所の一覧がある
PART = {"t131032d0000000014": (re.compile(r"公衆(便所|トイレ)"), "公衆便所一覧")}
# 住所検索にかける時間の上限（残りは次の回に調べる。前回の結果は geo.json から引き継ぐ）
GEO_BUDGET = 25 * 60
GSI = "https://msearch.gsi.go.jp/address-search/AddressSearch?q="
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


def standard(p):
    if STANDARD.search((p.get("title") or "").strip()):
        return True
    return any(STANDARD_FILE.search((r.get("name") or "").strip()) for r in p.get("resources") or [])


def take(muni, pref, p, page):
    files, failed = [], []
    part = PART.get(p.get("name"))
    for r in p.get("resources") or []:
        if part and not part[0].search(r.get("name") or ""):
            continue
        url = (r.get("url") or r.get("download_url") or "").strip()
        fmt = (r.get("format") or "").lower().strip(". ")
        if "view.officeapps.live.com" in url:
            # Office の表示ページに包まれているときは、中のファイルを直接取る
            src = urllib.parse.parse_qs(urllib.parse.urlsplit(url).query).get("src")
            url = src[0] if src else ""
            fmt = ""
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
            failed.append(rel)
            continue
        with open(os.path.join(OUT, rel), "wb") as f:
            f.write(data)
        files.append({"file": rel, "name": r.get("name") or "", "url": url, "format": ext, "bytes": len(data),
                      "modified": r.get("last_modified") or r.get("metadata_modified") or ""})
        log("    取った", rel, len(data), "バイト")
    org = p.get("organization") or {}
    rl = sorted({str(r.get("resource_license_id")) for r in p.get("resources") or [] if r.get("resource_license_id")})
    return {"muni": muni, "pref": pref, "title": part[1] if part else p.get("title") or "", "name": p.get("name") or "", "id": p.get("id"),
            "use": standard(p),
            "org": org.get("title") or "", "license": p.get("license_title") or "", "license_id": p.get("license_id") or "",
            "resource_license": ",".join(rl), "license_url": p.get("license_url") or "",
            "page": page or p.get("package_url") or "", "modified": p.get("metadata_modified") or "", "files": files, "failed": failed}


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
            if not usable(title) and p.get("name") not in PART:
                log("  使わない", muni, title)
                continue
            log("  取る", muni, title, p.get("license_title"))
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
        log("  取る", muni, title, p.get("license_title"))
        keep.append(take(muni, "saitama", p, ""))
    for c in SAITAMA_CITIES:
        if not any(d["muni"] == c and d["use"] for d in keep):
            log("埼玉県のポータルに使えるデータセットがありません:", c)
    return keep


def brief(p):
    return {"title": p.get("title"), "notes": (p.get("notes") or "")[:160], "org": (p.get("organization") or {}).get("title"),
            "page": p.get("package_url") or p.get("name"),
            "resources": [{"name": r.get("name"), "format": r.get("format"), "url": r.get("url")} for r in p.get("resources") or []]}


def scan(keep):
    # トイレの一覧が見つからない区・市は、公開しているデータセットを全部書き出して、あとで中身を確かめる
    out = {}
    for muni, org in TOKYO_ORGS.items():
        if any(d["muni"] == muni and d["use"] for d in keep):
            continue
        url = TOKYO + "package_search?" + urllib.parse.urlencode({"fq": "organization:" + org, "rows": 1000})
        try:
            res = json.loads(get(url)).get("result", {}).get("results", [])
            out[muni] = [brief(p) for p in res]
            log("書き出した", muni, len(res), "データセット")
        except Exception as e:  # noqa: BLE001
            log("書き出しに失敗", muni, repr(e)[:200])
    for muni in SAITAMA_CITIES:
        if any(d["muni"] == muni and d["use"] for d in keep):
            continue
        url = SAITAMA + "package_search?" + urllib.parse.urlencode({"q": muni, "rows": 1000})
        try:
            res = (json.loads(get(url)).get("result") or {}).get("results") or []
            res = [p for p in res if muni in ((p.get("organization") or {}).get("title") or "")]
            out[muni] = [brief(p) for p in res]
            log("書き出した", muni, len(res), "データセット")
        except Exception as e:  # noqa: BLE001
            log("書き出しに失敗", muni, repr(e)[:200])
    with open(os.path.join(OUT, "scan.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)


def coarse(v):
    s = str(v or "").strip()
    return "." not in s or len(s.split(".")[1].rstrip("0")) <= 3


def geocode(keep):
    # 座標が小数3桁まで（約100m単位に丸めてある）の行と、座標がない行・住所と合わない行は、住所を国土地理院の住所検索で調べておく。
    # 使うかどうかは build.py が決める（丸める前の位置の範囲に入るときだけ使う）
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import build
    geo = {}
    ap = os.environ.get("ADDR_TSV") or ""
    table = build.isj.Addr(ap) if ap and os.path.exists(ap) else None
    for d in keep:
        if not d["use"]:
            continue
        files = [f for f in d["files"] if f["format"] == "csv"] or d["files"]
        for f in files:
            h, rows = build.read_rows(os.path.join(OUT, f["file"]))
            if not h:
                continue
            ci = build.columns(h)
            if ci["addr"] is None or ci["lat"] is None or ci["lng"] is None:
                continue
            bads = build.wrong(rows, ci, d["muni"], table)
            for i, r in enumerate(rows):
                a = build.cell(r, ci["addr"])
                if i in bads:
                    geo.setdefault(build.fix_addr(d["muni"], a), None)
                elif a and (d["muni"] in build.ROUGH or coarse(build.cell(r, ci["lat"])) and coarse(build.cell(r, ci["lng"]))):
                    geo.setdefault(a, None)
    old = {}
    if len(sys.argv) > 2:
        try:
            old = json.load(open(os.path.join(sys.argv[2], "geo.json"), encoding="utf-8"))
        except Exception:  # noqa: BLE001
            old = {}
    for a in geo:
        if old.get(a):
            geo[a] = old[a]
    log("住所から位置を調べる（座標が小数3桁までの行・座標がない行・住所と合わない行）", len(geo), "件（前回の結果を使う", sum(1 for v in geo.values() if v), "件）")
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


def carry(keep, prev):
    # 取れなかった区・市は、前回の元データを引き継ぐ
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
    for muni in list(TOKYO_ORGS) + SAITAMA_CITIES:
        if any(d["muni"] == muni and d["use"] and d["files"] for d in keep):
            continue
        for d in old:
            if d.get("muni") != muni or not d.get("use"):
                continue
            files = [f for f in d.get("files", []) if os.path.exists(os.path.join(prev, f["file"]))]
            if not files:
                continue
            for f in files:
                dst = os.path.join(OUT, f["file"])
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                with open(os.path.join(prev, f["file"]), "rb") as a, open(dst, "wb") as b:
                    b.write(a.read())
            keep[:] = [x for x in keep if not (x["muni"] == muni and x.get("id") == d.get("id"))]
            d = dict(d, files=files, carried=d.get("carried") or d.get("modified") or "前回")
            keep.append(d)
            log("前回の元データを引き継ぐ", muni, d.get("title"), len(files), "ファイル")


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
    if len(sys.argv) > 2 and os.path.isdir(sys.argv[2]):
        carry(keep, sys.argv[2])
    for name, fn in (("書き出し", scan), ("住所検索", geocode)):
        try:
            fn(keep)
        except Exception:  # noqa: BLE001
            log(name + "でエラー\n" + traceback.format_exc())
    with open(os.path.join(OUT, "datasets.json"), "w", encoding="utf-8") as f:
        json.dump(keep, f, ensure_ascii=False, indent=1)
    with open(os.path.join(OUT, "packages.json"), "w", encoding="utf-8") as f:
        json.dump(found, f, ensure_ascii=False, indent=1)
    log("取ったデータセット", len(keep), "（地図に使う", sum(1 for d in keep if d["use"]), "）ファイル", sum(len(d["files"]) for d in keep),
        "かかった時間", int(time.time() - t0), "秒")
    with open(os.path.join(OUT, "log.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(LOG) + "\n")


if __name__ == "__main__":
    main()
