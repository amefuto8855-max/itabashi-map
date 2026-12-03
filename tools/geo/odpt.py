"""都営以外の鉄道・バスの時刻表データが、どこで・どの条件で公開されているかを調べる（GitHub Actions で動かす）。

  python odpt.py <出力フォルダ>

調べるもの（取る前に各サイトの robots.txt を読み、取ってよいURLだけを取る）
  odpt/ckan.json      公共交通オープンデータセンターのデータカタログ（ckan.odpt.org）の全データセット
                      （事業者・データ名・ライセンス・ファイルの形式とURL）
  odpt/gtfs_jp.json   GTFSデータリポジトリ（gtfs-data.jp）に載っている東京都・埼玉県のGTFS
  odpt/license/*.txt  カタログに出てくるライセンスのページの本文
  odpt/log.txt        取得の記録
"""
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser

UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
OUT = None
LOG = []
ROBOTS = {}
ROBOT_TXT = {}


def log(*a):
    s = " ".join(str(x) for x in a)
    LOG.append(s)
    print(s, flush=True)


def allowed(url):
    p = urllib.parse.urlsplit(url)
    host = p.scheme + "://" + p.netloc
    if host not in ROBOTS:
        rp = urllib.robotparser.RobotFileParser()
        try:
            req = urllib.request.Request(host + "/robots.txt", headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                rp.parse(r.read().decode("utf-8", "replace").splitlines())
            log("robots.txt", host, "読めた")
        except urllib.error.HTTPError as e:
            # robots.txt が無い（404など）ときは、制限なしとして扱う
            rp.parse([])
            log("robots.txt", host, "なし", e.code)
        except Exception as e:
            log("robots.txt", host, "読めない", repr(e))
            ROBOTS[host] = None
            return False
        ROBOTS[host] = rp
        try:
            ROBOT_TXT[host] = "\n".join(str(x) for x in (rp.default_entry,) + tuple(rp.entries))
        except Exception:
            pass
    rp = ROBOTS[host]
    if rp is None:
        return False
    ok = rp.can_fetch(UA, url)
    if not ok:
        log("robots.txt で取らない:", url)
    return ok


def wait_of(url):
    """robots.txt の Crawl-delay を守る（書かれていなければ1.5秒）"""
    p = urllib.parse.urlsplit(url)
    rp = ROBOTS.get(p.scheme + "://" + p.netloc)
    try:
        d = rp.crawl_delay(UA) if rp else None
    except Exception:
        d = None
    return max(1.5, float(d or 0))


def get(url, tries=3):
    if not allowed(url):
        return None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json, text/html;q=0.9, */*;q=0.5"})
            with urllib.request.urlopen(req, timeout=120) as r:
                body = r.read()
            time.sleep(wait_of(url))
            return body
        except urllib.error.HTTPError as e:
            log("HTTP", e.code, url)
            if e.code in (401, 403, 404):
                return None
        except Exception as e:
            log("失敗", repr(e), url)
        time.sleep(5 * (i + 1))
    return None


def save(name, obj):
    path = os.path.join(OUT, name)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        if isinstance(obj, str):
            f.write(obj)
        else:
            json.dump(obj, f, ensure_ascii=False, indent=1)


def text_of(body):
    s = body.decode("utf-8", "replace")
    s = re.sub(r"(?is)<(script|style)\b.*?</\1>", " ", s)
    s = re.sub(r"(?i)<br\s*/?>|</p>|</li>|</h\d>|</tr>|</div>", "\n", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    s = re.sub(r"[ \t　]+", " ", s)
    s = re.sub(r"\n\s*\n+", "\n", s)
    return s.strip()


def ckan():
    base = "https://ckan.odpt.org/api/3/action/package_search"
    rows, start, out, total = 1000, 0, [], None
    while True:
        body = get(base + "?rows=%d&start=%d" % (rows, start))
        if body is None:
            log("カタログを取れませんでした", start)
            break
        res = json.loads(body.decode("utf-8"))["result"]
        total = res["count"]
        for p in res["results"]:
            org = p.get("organization") or {}
            out.append({
                "name": p.get("name"),
                "title": p.get("title"),
                "org": org.get("title"),
                "org_name": org.get("name"),
                "license_id": p.get("license_id"),
                "license_title": p.get("license_title"),
                "license_url": p.get("license_url"),
                "notes": (p.get("notes") or "")[:600],
                "tags": [t.get("name") for t in p.get("tags") or []],
                "extras": {e.get("key"): (e.get("value") or "")[:300] for e in p.get("extras") or []},
                "res": [{"name": r.get("name"), "format": r.get("format"), "url": r.get("url"),
                         "desc": (r.get("description") or "")[:300]} for r in p.get("resources") or []],
                "modified": p.get("metadata_modified"),
            })
        start += rows
        if start >= total:
            break
    log("カタログのデータセット", len(out), "/", total)
    save("odpt/ckan.json", out)
    return out


def ckan_html():
    """APIが robots.txt で止められているときに、一覧と各データセットのページ（HTML）から読む"""
    slugs, page = [], 1
    while page <= 60:
        body = get("https://ckan.odpt.org/dataset/?page=%d" % page)
        if body is None:
            break
        s = body.decode("utf-8", "replace")
        found = re.findall(r'href="/dataset/([A-Za-z0-9_\-]+)"', s)
        new = [x for x in dict.fromkeys(found) if x not in slugs]
        if not new:
            break
        slugs += new
        page += 1
    log("一覧のページから見つけたデータセット", len(slugs))
    out = []
    for slug in slugs:
        body = get("https://ckan.odpt.org/dataset/" + slug)
        if body is None:
            continue
        s = body.decode("utf-8", "replace")
        t = re.search(r"<title>(.*?)</title>", s, re.S)
        org = re.search(r'href="/organization/([A-Za-z0-9_\-]+)"[^>]*>\s*([^<]+)<', s)
        lic = re.search(r'(?s)<section class="module module-narrow module-shallow license">(.*?)</section>', s)
        lic_a = re.search(r'href="(https?://[^"]+)"[^>]*rel="dc:rights"[^>]*>([^<]*)<', s) or \
            re.search(r'rel="dc:rights"[^>]*href="(https?://[^"]+)"[^>]*>([^<]*)<', s)
        res = re.findall(r'href="(https?://[^"]+)"[^>]*class="resource-url-analytics"', s)
        res += re.findall(r'class="resource-url-analytics"[^>]*href="(https?://[^"]+)"', s)
        fmt = re.findall(r'data-format="([^"]+)"', s)
        out.append({
            "name": slug,
            "title": html.unescape(t.group(1)).strip() if t else None,
            "org_name": org.group(1) if org else None,
            "org": html.unescape(org.group(2)).strip() if org else None,
            "license_url": lic_a.group(1) if lic_a else None,
            "license_title": html.unescape(lic_a.group(2)).strip() if lic_a else (text_of(lic.group(1).encode())[:200] if lic else None),
            "res": [{"url": u} for u in dict.fromkeys(res)],
            "formats": sorted(set(fmt)),
        })
    log("読めたデータセットのページ", len(out))
    save("odpt/ckan.json", out)
    return out


def licenses(items):
    urls = sorted({i["license_url"] for i in items if i.get("license_url")})
    titles = {}
    for i in items:
        if i.get("license_url"):
            titles.setdefault(i["license_url"], i.get("license_title"))
    index = []
    for n, u in enumerate(urls):
        body = get(u)
        name = "odpt/license/%02d.txt" % n
        index.append({"file": name, "url": u, "title": titles.get(u), "ok": body is not None})
        if body is not None:
            save(name, u + "\n\n" + text_of(body))
    save("odpt/license/index.json", index)
    log("ライセンスのページ", sum(1 for x in index if x["ok"]), "/", len(index))


def gtfs_jp():
    body = get("https://api.gtfs-data.jp/v2/feeds")
    if body is None:
        log("GTFSデータリポジトリの一覧を取れませんでした")
        return
    data = json.loads(body.decode("utf-8"))
    feeds = data.get("body", data) if isinstance(data, dict) else data
    keep = []
    for f in feeds if isinstance(feeds, list) else []:
        pref = str(f.get("feed_pref_id") or f.get("pref_id") or "")
        if pref in ("13", "11") or not pref:
            keep.append(f)
    log("GTFSデータリポジトリ", len(keep), "件（東京都・埼玉県）/", len(feeds) if isinstance(feeds, list) else "?")
    save("odpt/gtfs_jp.json", keep if keep else data)


def main(out):
    global OUT
    OUT = out
    os.makedirs(os.path.join(OUT, "odpt"), exist_ok=True)
    try:
        for h in ("https://ckan.odpt.org/", "https://developer.odpt.org/", "https://www.odpt.org/", "https://api-public.odpt.org/"):
            allowed(h)
        items = ckan()
        if not items:
            items = ckan_html()
        if items:
            licenses(items)
        if not os.path.exists(os.path.join(OUT, "odpt/gtfs_jp.json")):
            gtfs_jp()
    finally:
        save("odpt/robots.json", ROBOT_TXT)
        save("odpt/log.txt", "\n".join(LOG) + "\n")


if __name__ == "__main__":
    main(sys.argv[1])
