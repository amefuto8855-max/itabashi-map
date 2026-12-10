"""区・市・町・村を代表する図書館：元データを集める（GitHub Actions で動かす）。

  python fetch.py <出力フォルダ>

集めるもの
  tokyo_*.csv   東京都教育庁「東京の公立図書館情報 東京都公立図書館オールガイド」（区部・市部・町村部。CC BY 4.0）
  isil.csv      国立国会図書館「ISIL 管理台帳ファイル」の公共図書館のうち、東京都と埼玉県の行（パブリックドメイン）
  log.txt       取得の記録（列の名前と行の数）

robots.txt は RFC 9309 のとおりに読む（4xx は制限なし、5xx や届かないときは、そのホストに行かない）。
"""
import csv
import html
import io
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
CKAN = "https://catalog.data.metro.tokyo.lg.jp/api/3/action/package_show?id=t000021d0000000016"
ISIL = "https://www.ndl.go.jp/jp/library/isil/index.html"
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


def get(url, tries=4, timeout=120):
    if not allowed(url):
        raise RuntimeError("robots.txt で止められているか、確かめられないので取りません: " + url)
    err = None
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read(), r.geturl()
        except urllib.error.HTTPError as e:
            err = str(e)
            if e.code in (400, 403, 404):
                break
            time.sleep(10 * (k + 1))
        except Exception as e:  # noqa: BLE001
            err = repr(e)
            time.sleep(10 * (k + 1))
    raise RuntimeError("取得できませんでした: %s %s" % (url[:200], err))


def text_of(data):
    for enc in ("utf-8-sig", "cp932", "utf-16"):
        try:
            return data.decode(enc)
        except UnicodeDecodeError:
            continue
    return data.decode("utf-8", "replace")


def fetch_tokyo():
    raw, _ = get(CKAN)
    pk = json.loads(raw)["result"]
    for res in pk["resources"]:
        name, url = res.get("name") or "", res.get("url") or ""
        part = "ku" if "区部" in name else "shi" if "市部" in name else "cho" if "町村部" in name else ""
        if not part or not url:
            continue
        data, _ = get(url)
        t = text_of(data)
        rows = list(csv.reader(io.StringIO(t)))
        with open(os.path.join(OUT, "tokyo_%s.csv" % part), "w", encoding="utf-8", newline="") as f:
            csv.writer(f).writerows(rows)
        log("都内公立図書館", part, name, url, len(rows), "行", rows[0] if rows else "")
    log("東京都公立図書館オールガイドのページ", pk.get("url") or "", "／ライセンス", pk.get("license_title") or "")


def fetch_isil():
    raw, url = get(ISIL)
    page = raw.decode("utf-8", "replace")
    got = 0
    for m in re.finditer(r'<a\s[^>]*href="([^"]+)"[^>]*>(.*?)</a>', page, re.S | re.I):
        href, label = urllib.parse.urljoin(url, html.unescape(m.group(1))), re.sub(r"<[^>]+>|\s+", "", m.group(2))
        if not href.lower().split("?")[0].endswith(".csv") or "公共図書館" not in label or "以外" in label:
            continue
        data, _ = get(href)
        rows = list(csv.reader(io.StringIO(text_of(data))))
        head = rows[0] if rows else []
        keep = [r for r in rows[1:] if any(("東京都" in c or "埼玉県" in c) for c in r)]
        with open(os.path.join(OUT, "isil.csv"), "w" if not got else "a", encoding="utf-8", newline="") as f:
            w = csv.writer(f)
            if not got:
                w.writerow(head)
            w.writerows(keep)
        got += 1
        m = re.search(r"(20\d\d)(\d\d)(\d\d)", href.rsplit("/", 1)[-1])
        with open(os.path.join(OUT, "isil.json"), "w", encoding="utf-8") as f:
            json.dump({"page": url, "file": href, "date": "%s-%s-%s" % m.groups() if m else ""}, f, ensure_ascii=False)
        log("ISIL 管理台帳（公共図書館）", label, href, len(rows), "行のうち東京都と埼玉県", len(keep), "行", head)
    if not got:
        raise RuntimeError("ISIL 管理台帳の公共図書館の CSV が見つかりません")


def main():
    global OUT
    OUT = sys.argv[1]
    os.makedirs(OUT, exist_ok=True)
    for f in (fetch_tokyo, fetch_isil):
        try:
            f()
        except Exception as e:  # noqa: BLE001
            log("失敗しました", f.__name__, repr(e)[:300])
    with open(os.path.join(OUT, "log.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(LOG) + "\n")


if __name__ == "__main__":
    main()
