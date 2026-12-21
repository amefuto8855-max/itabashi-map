"""Wi-Fi・電源が使えるチェーン店を、各チェーンの公式の店舗検索から集める（GitHub Actions で動かす）。

  python fetch.py <出力フォルダ>

- 対象：板橋区・練馬区・北区・豊島区（東京都）と、和光市・戸田市（埼玉県）にある店
- チェーン：マクドナルド、モスバーガー、ドトール（エクセルシオール カフェなど）、C-United（カフェ・ベローチェ・珈琲館・カフェ・ド・クリエ）、
  コメダ珈琲店、すかいらーく（ガスト・ジョナサンなど）、デニーズ、星乃珈琲店、タリーズコーヒー、ルノアール、プロント、フレッシュネスバーガー
- 取る前に各サイトの robots.txt を読み、止められているページは取らない（robots.txt が 4xx のときは制限なし、読めないときはそのサイトから取らない）。
  Crawl-delay を守り、同じサイトへは2秒以上あける
- 店の位置は、チェーンのページの緯度・経度を使わず、住所から国土地理院の住所検索で出す（前回の結果を使い回す）
- 電話番号と、チェーンのページの緯度・経度は残さない

出力（出力フォルダの中）
  stores.json  … 店ごとに、チェーン・店のID・ブランド・店名・住所・区（市）・Wi-Fi・電源・公式の店舗ページ・住所から出した位置と、その細かさ
  geocode.json … 住所 → 国土地理院の住所検索の結果（次の回に使い回す）
  log.json     … 取ったページと件数
"""
import datetime
import html
import json
import os
import re
import sys
import time
import traceback
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser

OUT = sys.argv[1]
UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
PREV = "https://raw.githubusercontent.com/amefuto8855-max/itabashi-map/wifi-src/geocode.json"
GSI = "https://msearch.gsi.go.jp/address-search/AddressSearch?q="
TODAY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()

# 対象の区・市（都・県、名前、全国地方公共団体コードの上5けた）
AREAS = [("東京都", "板橋区", "13119"), ("東京都", "練馬区", "13120"), ("東京都", "北区", "13117"), ("東京都", "豊島区", "13116"),
         ("埼玉県", "和光市", "11229"), ("埼玉県", "戸田市", "11224")]
CODES = {code: city for _, city, code in AREAS}
BOX = (35.695, 139.555, 35.840, 139.790)  # 6つの区・市を囲む範囲（南・西・北・東）
GAP = {"msearch.gsi.go.jp": 1.0}  # 同じサイトへの間隔（秒）。書いていないサイトは2秒

ROBOTS, LAST, LOG = {}, {}, []


class Blocked(Exception):
    pass


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "").strip()


def http(url, timeout=60):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "ja,en;q=0.5"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def allowed(url):
    p = urllib.parse.urlsplit(url)
    host = p.scheme + "://" + p.netloc
    if host not in ROBOTS:
        rp = urllib.robotparser.RobotFileParser()
        st = "ok"
        try:
            rp.parse(http(host + "/robots.txt", 30).decode("utf-8", "replace").splitlines())
        except urllib.error.HTTPError as e:
            st = "4xx" if 400 <= e.code < 500 else "5xx"
        except Exception as e:  # noqa: BLE001
            st = "err " + repr(e)[:80]
        ROBOTS[host] = (st, rp)
        LOG.append({"robots": p.netloc, "st": st})
        print("robots.txt", p.netloc, st, flush=True)
    st, rp = ROBOTS[host]
    if st == "4xx":
        return True, 0.0
    if st != "ok":
        return False, 0.0
    return rp.can_fetch(UA, url), min(float(rp.crawl_delay(UA) or 0), 15.0)


def get(url):
    ok, cd = allowed(url)
    host = urllib.parse.urlsplit(url).netloc
    if not ok:
        LOG.append({"url": url, "robots": "NG"})
        raise Blocked(url)
    err = None
    for i in range(3):
        wait = max(GAP.get(host, 2.0), cd) - (time.time() - LAST.get(host, 0))
        if wait > 0:
            time.sleep(wait)
        try:
            body = http(url)
            LAST[host] = time.time()
            LOG.append({"url": url, "bytes": len(body)})
            return body.decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            LAST[host] = time.time()
            err = e
            if e.code in (401, 403, 404, 410):
                break
        except Exception as e:  # noqa: BLE001
            LAST[host] = time.time()
            err = e
        time.sleep(5 + 5 * i)
    LOG.append({"url": url, "error": repr(err)[:200]})
    raise err


def get_json(url):
    return json.loads(get(url))


def next_data(s):
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', s, re.S)
    return json.loads(m.group(1))["props"]["pageProps"] if m else {}


def strip_tags(s):
    return nfkc(html.unescape(re.sub(r"<[^>]+>", " ", s or "")))


# ---- 住所 ----
DASH = r"[‐‑‒–—―−ーｰ\-]"
TYPO = [("板橋区常磐台", "板橋区常盤台")]  # チェーンのページの住所の書きまちがい（町名の字）


def tidy_addr(addr, pref=""):
    """住所の書き方をそろえる（全角→半角、町名までの空白を取る、番地の区切りを「-」に）。都・県から書く"""
    a = re.sub(r"\s+", " ", nfkc(html.unescape(addr or ""))).strip()
    m = re.match(r"^(\D*)(.*)$", a)
    head, rest = re.sub(r"\s+", "", m.group(1)), m.group(2)
    rest = re.sub(r"(?<=\d)\s*" + DASH + r"\s*(?=\d)", "-", rest)
    a = head + rest
    for wrong, right in TYPO:
        a = a.replace(wrong, right)
    if pref and not a.startswith(("東京都", "埼玉県")):
        a = pref + a
    return a.strip()


def area_of(addr):
    a = re.sub(r"\s+", "", nfkc(addr))
    for pref, city, _ in AREAS:
        if a.startswith(pref + city):
            return city
    return None


def geo_query(a):
    """国土地理院の住所検索に渡す文字（番地まで。建物の名前・階は外す）"""
    a = re.sub(r"(\d+)丁目(?=\d)", r"\1-", a)
    a = re.sub(r"(\d+)番地?(?=\d)", r"\1-", a)
    a = re.sub(r"(\d+)(?:番地?|号)", r"\1", a)
    m = re.match(r"^(\D*\d+(?:-\d+)*)", a)
    return m.group(1) if m else a


KANSUJI = {c: i for i, c in enumerate("〇一二三四五六七八九")}


def kan2int(s):
    if s == "十":
        return 10
    if "十" in s:
        a, b = s.split("十", 1)
        return (KANSUJI.get(a, 1) if a else 1) * 10 + (KANSUJI.get(b, 0) if b else 0)
    return int("".join(str(KANSUJI[c]) for c in s))


def numbers(s, city):
    s = nfkc(s)
    i = s.find(city)
    s = s[i + len(city):] if i >= 0 else s
    s = re.sub(r"([〇一二三四五六七八九十]+)丁目", lambda m: "%d丁目" % kan2int(m.group(1)), s)
    return [int(x) for x in re.findall(r"\d+", s)], "丁目" in s


def geocode(addr, city, cache):
    """住所 → [緯度, 経度, 細かさ（3 番地まで・2 街区・1 町丁目）, 住所検索の結果の名前]。出せなければ None"""
    q = geo_query(addr)
    if q not in cache:
        try:
            res = get_json(GSI + urllib.parse.quote(q))
        except Exception as e:  # noqa: BLE001
            print("住所検索できませんでした", q, repr(e)[:80], flush=True)
            return None
        best = None
        for f in res or []:
            title = (f.get("properties") or {}).get("title", "")
            if city in nfkc(title):
                lon, lat = f["geometry"]["coordinates"][:2]
                best = [round(lat, 6), round(lon, 6), title]
                break
        cache[q] = best
    g = cache.get(q)
    if not g:
        return None
    qn, _ = numbers(q, city)
    tn, chome = numbers(g[2], city)
    if tn and tn != qn[:len(tn)]:
        lv = 1
    elif len(tn) >= len(qn) and qn:
        lv = 3
    elif len(tn) >= (2 if chome else 1):
        lv = 2
    else:
        lv = 1
    return [g[0], g[1], lv, g[2]]


def rec(ch, sid, brand, name, addr, w, p, url, pref=""):
    ad = tidy_addr(addr, pref)
    return {"ch": ch, "id": str(sid), "b": brand, "n": re.sub(r"\s+", " ", nfkc(name)).strip(), "ad": ad, "a": area_of(ad),
            "w": 1 if w else 0, "p": 1 if p else 0, "u": url}


def tiles(dy=0.03, dx=0.04):
    s, w, n, e = BOX
    y = s
    while y < n - 1e-9:
        x = w
        while x < e - 1e-9:
            yield round(y, 4), round(x, 4), round(min(y + dy, n), 4), round(min(x + dx, e), 4)
            x += dx
        y += dy


B32 = "0123456789bcdefghjkmnpqrstuvwxyz"


def gh_encode(lat, lng, prec=5):
    la, lo, bits, even, out, ch = [-90.0, 90.0], [-180.0, 180.0], 0, True, "", 0
    while len(out) < prec:
        rng, v = (lo, lng) if even else (la, lat)
        mid = (rng[0] + rng[1]) / 2
        if v >= mid:
            ch = ch * 2 + 1
            rng[0] = mid
        else:
            ch = ch * 2
            rng[1] = mid
        even = not even
        bits += 1
        if bits == 5:
            out += B32[ch]
            bits, ch = 0, 0
    return out


def gh_cells():
    s, w, n, e = BOX
    cells, y = set(), s
    while y <= n + 0.02:
        x = w
        while x <= e + 0.02:
            cells.add(gh_encode(min(y, n), min(x, e)))
            x += 0.02
        y += 0.02
    return sorted(cells)


# ---- チェーンごとの取り方 ----
def mcdonalds():
    out, seen = [], set()
    for s, w, n, e in tiles():
        for r in get_json("https://map.mcdonalds.co.jp/api/poi?bounds=%s,%s,%s,%s" % (s, w, n, e)):
            if r.get("key") in seen or not area_of(r.get("address", "")):
                continue
            seen.add(r["key"])
            cv = r.get("condition_values") or []
            out.append(rec("mcd", r["key"], "マクドナルド", "マクドナルド " + r["name"], r["address"], cv[:1] == [1], 0,
                           "https://map.mcdonalds.co.jp/map/%s" % r["key"]))
    return out


def mos():
    tpl = "https://www.mos.jp/shop/detail/?shop_cd=%s"
    try:
        js = get("https://www.mos.jp/common/shop/js/search.js")
        m = re.search(r"""["'`](/shop/[\w/]*\?shop_cd=)""", js)
        print("モスバーガーの店舗ページ", m.group(1) if m else "（見つからない）", flush=True)
        if m:
            tpl = "https://www.mos.jp" + m.group(1) + "%s"
    except Exception as e:  # noqa: BLE001
        print("モスバーガーの検索のスクリプトを読めませんでした", repr(e)[:80])
    out = []
    for r in get_json("https://www.mos.jp/data/shop/shop.json").get("shops", []):
        if r.get("city_cd") not in CODES:
            continue
        if (r.get("openingday") or "") > TODAY or (r.get("closingday") or "9999") < TODAY:
            continue
        out.append(rec("mos", r["shop_cd"], "モスバーガー", r["name"], r.get("addr_all", ""), r.get("sv12") == 1, r.get("sv11") == 1,
                       tpl % r["shop_cd"]))
    return out


def doutor():
    out, seen = [], set()
    for code in CODES:
        off = 0
        while True:
            j = get_json("https://shop.doutor.co.jp/doutor/api/proxy2/shop/list?address=%s&datum=wgs84&limit=100&offset=%d&add=detail" % (code, off))
            for it in j.get("items", []):
                if it["code"] in seen or it.get("status", "normal") != "normal":
                    continue
                seen.add(it["code"])
                fl = {f.get("code"): f.get("value") for d in [it] + list(it.get("details") or []) for f in (d.get("flags") or [])}
                cat = (it.get("categories") or [{}])[0].get("name", "")
                out.append(rec("doutor", it["code"], cat, it["name"], it.get("address_name", ""), fl.get("00016") is True, fl.get("00017") is True,
                               "https://shop.doutor.co.jp/doutor/spot/detail?code=%s" % it["code"]))
            tot = (j.get("count") or {}).get("total", 0)
            off += 100
            if off >= tot:
                break
    return out


def cunited():
    out, seen = [], set()
    for s, w, n, e in tiles():
        for r in get_json("https://c-united.co.jp/store/request_search/?bounds=%s,%s,%s,%s" % (s, n, w, e)):
            if r.get("code") in seen or r.get("open") != 1:
                continue
            seen.add(r["code"])
            addr = (r.get("address") or "") + (" " + r["address2"] if r.get("address2") else "")
            brand = nfkc(r.get("brand_str", ""))
            x = rec("cunited", r["code"], brand, brand + " " + (r.get("name") or ""), addr, r.get("wifi") == 1, r.get("consent") == 1,
                    "https://c-united.co.jp/store/detail/%s/" % r["code"], r.get("pref", ""))
            if x["a"]:
                out.append(x)
    return out


def komeda():
    out, seen, st = [], set(), {}
    brands = {1: "コメダ珈琲店", 2: "おかげ庵"}
    for _, city, _ in AREAS:
        for bt, bn in brands.items():
            j = get_json("https://eu.komeda.co.jp/v1/hp/shop?" + urllib.parse.urlencode({"brand_type": bt, "keyword": city, "all": "true"}))
            for it in j.get("items", []):
                if it["id"] in seen or area_of(it.get("address", "")) != city:
                    continue
                seen.add(it["id"])
                sh = get_json("https://eu.komeda.co.jp/v1/hp/shop/%d" % it["id"]).get("shop") or {}
                st[sh.get("status")] = st.get(sh.get("status"), 0) + 1
                if sh.get("status") not in (0, None):
                    continue
                out.append(rec("komeda", it["id"], bn, bn + " " + it["name"], sh.get("address") or it["address"], sh.get("has_wifi") is True,
                               sh.get("has_power_supply") is True, "https://www.komeda.co.jp/shop/detail.html?id=%d" % it["id"]))
    print("コメダの店の status", st, flush=True)
    return out


SKY = {"0101": ("gusto", "ガスト"), "0102": ("bamiyan", "バーミヤン"), "0103": ("jonathan", "ジョナサン"), "0104": ("yumean", "夢庵"),
       "0105": ("steak-gusto", "ステーキガスト"), "0106": ("grazie-gardens", "グラッチェガーデンズ"), "0107": ("aiya", "藍屋"),
       "0109": ("totoyamichi", "魚屋路"), "0110": ("chawan", "chawan"), "0111": ("miwami", ""), "0112": ("ym-shokudo", "ゆめあん食堂"),
       "0114": ("tonkara_tei", "とんから亭"), "0119": ("syabuyo", "しゃぶ葉"), "0121": ("hachiro_soba", "八郎そば"),
       "0201": ("mmcoffee", "むさしの森珈琲"), "0601": ("", "しんぱち食堂")}


def skylark():
    out, seen = [], set()
    for gh in gh_cells():
        try:
            items = get_json("https://store-info.skylark.co.jp/api/point/%s/" % gh).get("items", [])
        except urllib.error.HTTPError as e:
            if e.code == 404:
                continue
            raise
        for it in items:
            ef = it.get("extra_fields") or {}
            if it["key"] in seen or ef.get("削除フラグ") == "1" or (ef.get("オープン日") or "")[:10] > TODAY:
                continue
            seen.add(it["key"])
            slug, bn = SKY.get(ef.get("カテゴリ"), ("", ""))
            name = re.sub(r"[（(][^）)]*(取扱店|併設)[^）)]*[）)]\s*$", "", nfkc(it["name"])).strip()
            if not bn:
                bn = re.split(r"\s", name)[0]
            x = rec("skylark", it["key"], bn, name, it.get("address", ""), ef.get("ｗｉ－ｆｉ（有無）フラグ") == "1", ef.get("コンセント席フラグ") == "1",
                    "https://store-info.skylark.co.jp/%s/map/%s/" % (slug, it["key"]) if slug else "https://store-info.skylark.co.jp/")
            if x["a"]:
                out.append(x)
    return out


def dennys():
    out, seen = [], set()
    for gh in gh_cells():
        try:
            items = get_json("https://shop.dennys.jp/api/point/%s/" % gh).get("items", [])
        except urllib.error.HTTPError as e:
            if e.code == 404:
                continue
            raise
        for it in items:
            ef = it.get("extra_fields") or {}
            if it["key"] in seen:
                continue
            seen.add(it["key"])
            x = rec("dennys", it["key"], "デニーズ", it["name"], it.get("address", ""), ef.get("Wi-Fi") == "1", ef.get("コンセント") == "1",
                    "https://shop.dennys.jp/map/%s/" % it["key"])
            if x["a"]:
                out.append(x)
    return out


def hoshino():
    s = get("https://www.hoshinocoffee.com/shop.html")
    out = []
    for m in re.finditer(r'<tr>\s*<a name="([^"]+)"[^>]*>\s*</a>(.*?)</tr>', s, re.S):
        anchor, body = m.group(1), m.group(2)
        nm = re.search(r'<div class="shop_name">(.*?)</div>', body, re.S)
        tds = re.findall(r"<td[^>]*>(.*?)</td>", body, re.S)
        if not nm or not tds:
            continue
        x = rec("hoshino", anchor, "星乃珈琲店", "星乃珈琲店 " + strip_tags(nm.group(1)), strip_tags(tds[0]), "ico_freewifi" in body, 0,
                "https://www.hoshinocoffee.com/shop.html#" + anchor)
        if x["a"]:
            out.append(x)
    return out


def tullys():
    s = get("https://shop.tullys.co.jp/tokyo")  # 全国の店が1ページに入っている
    out = []
    for m in re.finditer(r'<div class="store" data-id=(\d+)[^>]*data-store="([^"]+)">\s*<div class="store__header">\s*<a href="(/detail/\d+)"', s):
        d = json.loads(html.unescape(m.group(2)))
        ad = d.get("address") or {}
        x = rec("tullys", m.group(1), "タリーズコーヒー", "タリーズコーヒー " + d.get("store_name_info", ""),
                ad.get("administrativeArea", "") + "".join(ad.get("addressLines") or []), "Tully’s Wi-Fi" in (d.get("facilities") or []), 0,
                "https://shop.tullys.co.jp" + m.group(3))
        if x["a"]:
            out.append(x)
    return out


def renoir():
    j = get_json("https://www.ginza-renoir.co.jp/shopsearch/shopsearch.json")
    names = {b["slug"]: b["name"] for b in (j.get("categories") or {}).get("ブランド", [])}
    out = []
    for sh in j.get("shops", []):
        if sh.get("brand") in ("myspace", "bakery_hinata"):
            continue  # 貸会議室・パン屋
        if (sh.get("open_date") or "") > TODAY or (sh.get("close_date") and sh["close_date"] < TODAY):
            continue
        bn = names.get(sh.get("brand"), "ルノアール")
        fac = sh.get("facilities") or []
        x = rec("renoir", sh.get("uniqid") or sh.get("id"), bn, bn + " " + sh.get("name", ""), sh.get("address", ""), "renoir_miyama_wi-fi" in fac,
                "power" in fac, "https://www.ginza-renoir.co.jp" + sh.get("permalink", "/shopsearch/"))
        if x["a"]:
            out.append(x)
    return out


def canly(ch, base, brand_ok, wifi, power, brand_name):
    """プロント・フレッシュネスバーガー（同じ仕組みの店舗検索）：区・市の名前で一覧を引き、店ごとのページで設備を見る"""
    out, seen = [], set()
    for _, city, _ in AREAS:
        page = 1
        while True:
            q = {"keywords": city}
            if page > 1:
                q["page"] = page
            pp = next_data(get(base + "/all/?" + urllib.parse.urlencode(q)))
            for sh in pp.get("shops", []):
                if sh["storeCode"] in seen or area_of(sh.get("address", "")) != city or not brand_ok(sh):
                    continue
                seen.add(sh["storeCode"])
                shop = next_data(get(base + "/detail/%s/" % sh["storeCode"])).get("shop") or {}
                on = set()
                for v in shop.get("cmsItemValues", []):
                    c = v.get("content") or {}
                    body = c.get(c.get("componentName")) or {}
                    for it in (body.get("items") or []) if isinstance(body, dict) else []:
                        if it.get("checked") is True:
                            on.add(nfkc(it.get("text") or it.get("label") or ""))
                name = re.sub(r"\s*※.*$", "", nfkc(sh.get("nameKanji", "")))
                out.append(rec(ch, sh["storeCode"], brand_name, name, sh.get("address", ""), bool(on & wifi), bool(on & power),
                               base + "/detail/%s/" % sh["storeCode"]))
            if page >= (pp.get("maxPage") or 1):
                break
            page += 1
    return out


def pronto():
    return canly("pronto", "https://shop.pronto.co.jp",
                 lambda sh: re.search(r"PRONTO|プロント", nfkc((sh.get("brand") or {}).get("name", ""))) is not None,
                 {"PRONTO FREE Wi-Fi"}, set(), "PRONTO")


def freshness():
    return canly("freshness", "https://search.freshnessburger.co.jp", lambda sh: "フレッシュネス" in nfkc(sh.get("nameKanji", "")),
                 {"FREE-WiFi"}, {"コンセントあり"}, "フレッシュネスバーガー")


CHAINS = [("マクドナルド", mcdonalds), ("モスバーガー", mos), ("ドトール", doutor), ("C-United", cunited), ("コメダ", komeda),
          ("すかいらーく", skylark), ("デニーズ", dennys), ("星乃珈琲店", hoshino), ("タリーズコーヒー", tullys), ("ルノアール", renoir),
          ("プロント", pronto), ("フレッシュネスバーガー", freshness)]


def main():
    os.makedirs(OUT, exist_ok=True)
    stores, summary = [], {}
    for label, fn in CHAINS:
        t0 = time.time()
        try:
            got = fn()
        except Blocked as e:
            print(label, "robots.txt で止められているので取りません", e, flush=True)
            summary[label] = "robots NG"
            continue
        except Exception:  # noqa: BLE001
            print(label, "取れませんでした", flush=True)
            traceback.print_exc()
            summary[label] = "error"
            continue
        n_w = sum(1 for r in got if r["w"])
        n_p = sum(1 for r in got if r["p"])
        summary[label] = {"店": len(got), "Wi-Fi": n_w, "電源": n_p}
        by_a = {}
        for r in got:
            by_a[r["a"]] = by_a.get(r["a"], 0) + 1
        print(label, len(got), "店（Wi-Fi", n_w, "・電源", n_p, "）", by_a, "%.0f秒" % (time.time() - t0), flush=True)
        stores += got

    # ---- 住所から位置を出す（国土地理院の住所検索。前回の結果を使い回す） ----
    cache = {}
    try:
        cache = json.loads(http(PREV, 60).decode("utf-8"))
        print("前回の住所検索の結果", len(cache), flush=True)
    except Exception as e:  # noqa: BLE001
        print("前回の住所検索の結果はありません", repr(e)[:80], flush=True)
    lv = {}
    for r in stores:
        g = geocode(r["ad"], r["a"], cache)
        if g:
            r["y"], r["x"], r["lv"], r["gt"] = g
        lv[r.get("lv", 0)] = lv.get(r.get("lv", 0), 0) + 1
    print("位置の細かさ（3 番地まで・2 街区・1 町丁目・0 出せない）", lv, flush=True)

    stores.sort(key=lambda r: (r["ch"], r["a"] or "", r["ad"]))
    with open(os.path.join(OUT, "stores.json"), "w", encoding="utf-8") as f:
        json.dump({"made": TODAY, "summary": summary, "stores": stores}, f, ensure_ascii=False, indent=0)
    with open(os.path.join(OUT, "geocode.json"), "w", encoding="utf-8") as f:
        json.dump(cache, f, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
    with open(os.path.join(OUT, "log.json"), "w", encoding="utf-8") as f:
        json.dump(LOG, f, ensure_ascii=False, indent=0)
    print("まとめ", json.dumps(summary, ensure_ascii=False))


if __name__ == "__main__":
    main()
