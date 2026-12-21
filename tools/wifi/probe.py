"""下調べ用：probe.txt に書いたURLを取り、出力フォルダに保存する（GitHub Actions で動かす）。

  python probe.py <URLの一覧> <出力フォルダ>

取る前に各サイトの robots.txt を読み、止められているものは取りません
（robots.txt がない・4xx のときは RFC 9309 に従い制限なし、読めないときはそのサイトから取らない）。
Crawl-delay があれば守り、同じサイトへは2秒以上あけます。
"""
import hashlib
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
LIST, OUT = sys.argv[1:3]
ROBOTS, LAST, LOG = {}, {}, []


def fetch(url, timeout=40):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "ja,en;q=0.5"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, r.geturl(), dict(r.headers), r.read()


def robots(url):
    p = urllib.parse.urlsplit(url)
    host = p.scheme + "://" + p.netloc
    if host not in ROBOTS:
        rp = urllib.robotparser.RobotFileParser()
        st, txt = "ok", ""
        try:
            _, _, _, body = fetch(host + "/robots.txt")
            txt = body.decode("utf-8", "replace")
            rp.parse(txt.splitlines())
        except urllib.error.HTTPError as e:
            st = "4xx" if 400 <= e.code < 500 else "5xx"
            txt = "HTTP %d" % e.code
        except Exception as e:  # noqa: BLE001
            st, txt = "err", repr(e)
        ROBOTS[host] = (st, rp)
        os.makedirs(os.path.join(OUT, "robots"), exist_ok=True)
        with open(os.path.join(OUT, "robots", p.netloc + ".txt"), "w", encoding="utf-8") as f:
            f.write("# " + st + "\n" + txt)
    st, rp = ROBOTS[host]
    if st == "4xx":
        return True, 0
    if st != "ok":
        return False, 0
    cd = rp.crawl_delay(UA) or 0
    return rp.can_fetch(UA, url), min(float(cd), 15.0)


def main():
    urls = [u.strip() for u in open(LIST, encoding="utf-8") if u.strip() and not u.startswith("#")]
    for url in urls:
        ok, cd = robots(url)
        host = urllib.parse.urlsplit(url).netloc
        if not ok:
            LOG.append({"url": url, "robots": "NG"})
            continue
        wait = max(2.0, cd) - (time.time() - LAST.get(host, 0))
        if wait > 0:
            time.sleep(wait)
        rec = {"url": url}
        try:
            st, final, hd, body = fetch(url)
            name = hashlib.sha1(url.encode()).hexdigest()[:8] + "_" + re.sub(r"[^0-9A-Za-z._-]+", "_", urllib.parse.urlsplit(url).path + "_" + urllib.parse.urlsplit(url).query)[:80]
            os.makedirs(os.path.join(OUT, host), exist_ok=True)
            with open(os.path.join(OUT, host, name + ".html"), "wb") as f:
                f.write(body[:1500000])
            rec.update({"status": st, "final": final, "type": hd.get("Content-Type"), "bytes": len(body), "file": host + "/" + name + ".html"})
        except urllib.error.HTTPError as e:
            rec.update({"status": e.code})
        except Exception as e:  # noqa: BLE001
            rec.update({"error": repr(e)})
        LAST[host] = time.time()
        LOG.append(rec)
        print(json.dumps(rec, ensure_ascii=False))
    with open(os.path.join(OUT, "log.json"), "w", encoding="utf-8") as f:
        json.dump(LOG, f, ensure_ascii=False, indent=1)


main()
