"""板橋区の美容所・理容所・公衆浴場と、マッサージ・指圧の施術所の元データを集める（GitHub Actions で動かす）。

  python fetch.py <出力フォルダ>

集めるもの
  kankyo.json   板橋区「環境衛生営業施設一覧」（毎月の Excel）の理容所・美容所・公衆浴場の表。施設名称・施設所在地・許可（確認）日・業種だけ
  sejutsu.json  板橋区「はり、きゅう、マッサージ・指圧施術割引券 取扱施術所一覧」（PDF）。施術所名・住所・施術の内容だけ
  ※ 申請者の氏名（法人名）・電話番号・客室数の列は残さない（公開ブランチに置くため）
  geocode.json  住所 → 緯度・経度（国土地理院の住所検索。前回の結果を使い回す）
  log.txt       取得の記録

robots.txt は RFC 9309 のとおりに読む（4xx は制限なし、5xx や届かないときは、そのホストに行かない）。
"""
import html
import io
import json
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser

UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
KANKYO = "https://www.city.itabashi.tokyo.jp/kenko/eisei/kankyo/1051271.html"
SEJUTSU = "https://www.city.itabashi.tokyo.jp/kenko/kourei/kouki/1003525.html"
PREV = "https://raw.githubusercontent.com/amefuto8855-max/itabashi-map/life-src/"
GSI = "https://msearch.gsi.go.jp/address-search/AddressSearch?q="
OUT = None
LOG = []


def log(*a):
    s = " ".join(str(x) for x in a)
    LOG.append(s)
    print(s, flush=True)


def save(name, data):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=0)


# ---- robots.txt ----
ROBOTS = {}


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


def links(page, base):
    out = []
    for m in re.finditer(r'<a\s[^>]*href="([^"]+)"[^>]*>(.*?)</a>', page, re.S | re.I):
        out.append((urllib.parse.urljoin(base, html.unescape(m.group(1))), re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", m.group(2))).strip()))
    return out


def nfkc(s):
    return unicodedata.normalize("NFKC", str(s or ""))


def link_date(href, text):
    """リンクの文字（令和8年11月30日現在）か、ファイル名（20261130・2026.08.01）から日付を取る"""
    t = nfkc(text)
    m = re.search(r"令和\s*(\d+|元)\s*年\s*(\d+)\s*月\s*(\d+)\s*日", t)
    if m:
        y = 1 if m.group(1) == "元" else int(m.group(1))
        return "%04d-%02d-%02d" % (2018 + y, int(m.group(2)), int(m.group(3)))
    f = href.split("?")[0].rsplit("/", 1)[-1]
    m = re.search(r"(20\d\d)[._-]?(\d\d)[._-]?(\d\d)", f)
    if m:
        return "%s-%s-%s" % m.groups()
    m = re.search(r"(?<!\d)(\d{1,2})\.(\d{1,2})\.(\d{1,2})(?!\d)", f)  # 8.10.6（令和8年10月6日）
    if m:
        return "%04d-%02d-%02d" % (2018 + int(m.group(1)), int(m.group(2)), int(m.group(3)))
    return ""


# ---- 環境衛生営業施設一覧（Excel） ----
KEEP_COL = re.compile(r"名称|所在地|住所|許可|確認|業種|種別|区分")
DROP_COL = re.compile(r"氏名|申請者|営業者|法人|代表|電話|FAX|ファクス|番号|客室|メール")
WANT_SHEET = re.compile(r"理容|美容|浴場")


def sheets_of(path, data):
    out = []
    if path.lower().endswith(".xls"):
        import xlrd
        wb = xlrd.open_workbook(file_contents=data)
        for sh in wb.sheets():
            out.append((sh.name, [["" if c is None else str(c) for c in sh.row_values(i)] for i in range(sh.nrows)]))
        return out
    import openpyxl
    wb = openpyxl.load_workbook(io.BytesIO(data), read_only=True, data_only=True)
    for ws in wb.worksheets:
        out.append((ws.title, [["" if c is None else str(c) for c in r] for r in ws.iter_rows(values_only=True)]))
    return out


def keep_cols(rows):
    """見出しの行を探し、公開してよい列だけの表にする（見出しの行より上の、表の題などは残さない）"""
    for hi, r in enumerate(rows[:20]):
        hs = [re.sub(r"\s+", "", nfkc(c)) for c in r]
        if any("名称" in h for h in hs) and any(("所在地" in h or "住所" in h) for h in hs):
            break
    else:
        return None, []
    head = [re.sub(r"\s+", "", nfkc(c)) for c in rows[hi]]
    idx = [i for i, h in enumerate(head) if h and KEEP_COL.search(h) and not DROP_COL.search(h)]
    out = []
    for r in rows[hi + 1:]:
        cells = [nfkc(r[i]).strip() if i < len(r) else "" for i in idx]
        if any(cells):
            out.append(cells)
    return [head[i] for i in idx], out


def fetch_kankyo():
    raw, url = get(KANKYO)
    page = raw.decode("utf-8", "replace")
    files = [(link_date(h, t), h, t) for h, t in links(page, url) if re.search(r"\.xlsx?$", h.split("?")[0], re.I)]
    files = [f for f in files if f[0]]
    if not files:
        raise RuntimeError("環境衛生営業施設一覧の Excel が見つかりません")
    date, href, text = max(files)
    log("環境衛生営業施設一覧", len(files), "ファイルのうち、いちばん新しいもの", date, text, href)
    data, _ = get(href)
    sheets = []
    allsh = sheets_of(href, data)
    want = [s for s in allsh if WANT_SHEET.search(s[0])] or allsh
    for name, rows in want:
        head, body = keep_cols(rows)
        if head is None:
            log("  見出しの行が見つかりませんでした", name, len(rows), "行")
            continue
        sheets.append({"name": name, "head": head, "rows": body})
        log("  ", name, len(body), "行", head)
    log("  ほかのシート", [s[0] for s in allsh if s not in want])
    save("kankyo.json", {"page": KANKYO, "file": href, "title": text, "date": date, "sheets": sheets})


# ---- 施術所の一覧（PDF） ----
WAZA = ("はり", "きゅう", "マッサージ", "指圧")
RE_TEL = re.compile(r"(?:0\d{1,4}-)?\d{2,4}-\d{4}")


def waza_of(cells):
    t = " ".join(nfkc(c) for c in cells)
    return [w for w in WAZA if w in t]


def fetch_sejutsu():
    import pdfplumber
    raw, url = get(SEJUTSU)
    page = raw.decode("utf-8", "replace")
    files = [(link_date(h, t), h, t) for h, t in links(page, url) if h.split("?")[0].lower().endswith(".pdf") and re.search(r"施術所|取扱", t)]
    files = [f for f in files if f[0]]
    if not files:
        raise RuntimeError("施術所の一覧の PDF が見つかりません")
    date, href, text = max(files)
    log("施術所の一覧", len(files), "ファイルのうち、いちばん新しいもの", date, text, href)
    data, _ = get(href)
    rows, trows = [], []
    with pdfplumber.open(io.BytesIO(data)) as pdf:
        for pg in pdf.pages:
            col = {}
            for tb in pg.extract_tables() or []:
                for r in tb:
                    cells = [nfkc(c).strip() for c in r]
                    if not re.fullmatch(r"\d+", cells[0] if cells else ""):
                        for i, c in enumerate(cells):  # 見出しの行：はり・きゅう・マッサージ・指圧の列（○で書く表のため）
                            if c in WAZA:
                                col[i] = c
                        continue
                    if len(cells) < 4:
                        continue
                    w = [col[i] for i in sorted(col) if i < len(cells) and cells[i] and col[i] not in cells[i]] if col else []
                    rest = [c for c in cells[3:] if c and not RE_TEL.fullmatch(c.replace(" ", ""))]
                    got = waza_of(rest)
                    rows.append([cells[1], cells[2], " ".join([x for x in WAZA if x in got or x in w])])
            # 表として読めないときのために、文字の行からも読む（No 施術所名 住所 電話番号 施術の内容）
            for ln in (pg.extract_text() or "").splitlines():
                tk = nfkc(ln).split()
                if len(tk) < 4 or not re.fullmatch(r"\d+", tk[0]):
                    continue
                pi = next((i for i in range(2, len(tk)) if RE_TEL.fullmatch(tk[i])), -1)
                ai = next((i for i in range(1, pi if pi > 0 else len(tk)) if re.match(r"^[^\d\s]+\d", tk[i])), -1)
                if pi < 0 or ai < 2:
                    continue
                trows.append([" ".join(tk[1:ai]), " ".join(tk[ai:pi]), " ".join(waza_of(tk[pi + 1:]))])
    log("  表から", len(rows), "行 ／ 文字の行から", len(trows), "行")
    if len(trows) > len(rows):
        rows = trows
    seen, uniq = set(), []
    for r in rows:
        r = [re.sub(r"\s+", " ", c).strip() for c in r]
        if r[0] and r[1] and (r[0], r[1]) not in seen:
            seen.add((r[0], r[1]))
            uniq.append(r)
    log("  施術所", len(uniq), "件（表として読めなかったときの行の数", lines, "）")
    save("sejutsu.json", {"page": SEJUTSU, "file": href, "title": text, "date": date, "head": ["施術所名", "住所", "施術の内容"], "rows": uniq})


# ---- 住所 → 緯度・経度 ----
KANJI = {"〇": 0, "一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}


def kanji_num(s):
    if "十" in s:
        a, _, b = s.partition("十")
        return (KANJI.get(a, 1) if a else 1) * 10 + (KANJI.get(b, 0) if b else 0)
    return int("".join(str(KANJI[c]) for c in s))


def norm_addr(a):
    """住所を「板橋区〇〇1-2-3」の形にそろえ、建物名や部屋番号をのぞく"""
    a = nfkc(a)
    a = re.sub(r"[－‐−―ｰー](?=\d)", "-", a)
    a = re.sub(r"(?<=\d)[－‐−―ｰー]", "-", a)
    a = re.sub(r"(?<=\d)\s.*$", "", a.strip())  # 番地のあとの建物名・階（「11　2F」が「112F」にならないように）
    a = re.sub(r"\s+", "", a)
    a = re.sub(r"^東京都", "", a)
    if not a.startswith("板橋区"):
        a = "板橋区" + a
    a = re.sub(r"([〇一二三四五六七八九十]+)丁目", lambda m: "%d-" % kanji_num(m.group(1)), a)
    a = re.sub(r"(\d+)丁目", r"\1-", a)
    a = re.sub(r"(\d+)番地?", r"\1-", a)
    a = re.sub(r"(\d+)号", r"\1", a)
    m = re.match(r"^(板橋区\D+?\d+(?:-\d+){0,3})", a)
    return m.group(1).rstrip("-") if m else ""


def addr_col(head):
    for i, h in enumerate(head):
        if "所在地" in h or "住所" in h:
            return i
    return -1


def fetch_geocode():
    addrs = set()
    p = os.path.join(OUT, "kankyo.json")
    if os.path.exists(p):
        with open(p, encoding="utf-8") as f:
            k = json.load(f)
        for sh in k["sheets"]:
            ai = addr_col(sh["head"])
            for r in sh["rows"]:
                a = norm_addr(r[ai]) if ai >= 0 else ""
                if a:
                    addrs.add(a)
    p = os.path.join(OUT, "sejutsu.json")
    if os.path.exists(p):
        with open(p, encoding="utf-8") as f:
            for r in json.load(f)["rows"]:
                a = norm_addr(r[1])
                if a:
                    addrs.add(a)
    out = {}
    try:
        raw, _ = get(PREV + "geocode.json", tries=2, timeout=60)
        prev = json.loads(raw)
        out = {a: v for a, v in prev.items() if a in addrs}
        log("前回の緯度・経度を使う", len(out), "件")
    except Exception as e:  # noqa: BLE001
        log("前回の緯度・経度はありません", repr(e)[:120])
    todo = sorted(a for a in addrs if a not in out)
    log("住所", len(todo), "件を緯度・経度にする")
    t0 = time.time()
    for i, a in enumerate(todo):
        if time.time() - t0 > 40 * 60:
            log("時間がかかりすぎたので、残りは次の回にします", len(todo) - i, "件")
            break
        try:
            raw, _ = get(GSI + urllib.parse.quote("東京都" + a), tries=3, timeout=30)
            res = json.loads(raw)
            hit = next((r for r in res if r.get("properties", {}).get("title", "").startswith("東京都板橋区")), None)
            if hit:
                lng, lat = hit["geometry"]["coordinates"]
                out[a] = [round(lat, 6), round(lng, 6), hit["properties"]["title"]]
        except Exception as e:  # noqa: BLE001
            log("  住所を調べられませんでした", a, repr(e)[:120])
        time.sleep(0.5)
        if i % 200 == 0:
            log("  ", i, "/", len(todo))
    save("geocode.json", out)
    log("緯度・経度", len(out), "件 ／ 住所", len(addrs), "件")


def main():
    global OUT
    OUT = sys.argv[1]
    os.makedirs(OUT, exist_ok=True)
    for f in (fetch_kankyo, fetch_sejutsu, fetch_geocode):
        try:
            f()
        except Exception as e:  # noqa: BLE001
            log("失敗しました", f.__name__, repr(e)[:300])
    with open(os.path.join(OUT, "log.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(LOG) + "\n")
    if not os.path.exists(os.path.join(OUT, "kankyo.json")):
        sys.exit(1)


if __name__ == "__main__":
    main()
