"""下調べ用：足したい場所の名前で、東京都オープンデータカタログの一覧とウィキデータを調べる（GitHub Actions で動かす）。
  python step1.py <名前の一覧 names.json> <出力フォルダ>
"""
import json, os, re, sys, time, urllib.parse, urllib.request
UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
CKAN = "https://catalog.data.metro.tokyo.lg.jp/api/3/action/"
WDQS = "https://query.wikidata.org/sparql"
NAMES, OUT = sys.argv[1:3]
os.makedirs(OUT, exist_ok=True)

def get(url, data=None, headers=None, tries=5, timeout=120):
    h = {"User-Agent": UA}; h.update(headers or {}); err = None
    for k in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=h), timeout=timeout) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            err = e; time.sleep(5 * (k + 1))
    raise err

def ckan():
    out = {}
    for q in ("食品営業許可", "食品等営業許可", "食品営業", "飲食店", "公衆浴場", "旅館業", "環境衛生", "商店街", "伝統工芸", "観光"):
        try:
            j = json.loads(get(CKAN + "package_search?rows=300&q=" + urllib.parse.quote(q)))
        except Exception as e:  # noqa: BLE001
            print("CKAN", q, repr(e)); continue
        for p in j["result"]["results"]:
            out[p["name"]] = {"title": p.get("title"), "org": (p.get("organization") or {}).get("title"), "lic": p.get("license_id"), "mod": p.get("metadata_modified"),
                              "res": [[r.get("name"), r.get("format"), r.get("url"), r.get("last_modified")] for r in p.get("resources", [])], "q": q}
        print("CKAN", q, j["result"]["count"]); time.sleep(2)
    json.dump(out, open(os.path.join(OUT, "ckan.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)

Q = """SELECT ?item ?name (SAMPLE(?c) AS ?coord) (GROUP_CONCAT(DISTINCT ?u;separator=" ") AS ?site) (SAMPLE(?ad) AS ?addr) (SAMPLE(?e) AS ?end) (SAMPLE(?cl) AS ?closed) (SAMPLE(?in) AS ?inception) (SAMPLE(?dl) AS ?desc) WHERE {
  VALUES ?name { %s }
  ?item rdfs:label|skos:altLabel ?name . ?item wdt:P625 ?c .
  OPTIONAL { ?item wdt:P856 ?u } OPTIONAL { ?item wdt:P6375 ?ad } OPTIONAL { ?item wdt:P576 ?e } OPTIONAL { ?item wdt:P3999 ?cl } OPTIONAL { ?item wdt:P571 ?in }
  OPTIONAL { ?item schema:description ?dl FILTER(LANG(?dl)="ja") }
} GROUP BY ?item ?name"""

def wd():
    names = json.load(open(NAMES, encoding="utf-8")); out = []
    vs = [(n, v) for n, l in names.items() for v in l]
    for i in range(0, len(vs), 60):
        part = vs[i:i + 60]
        val = " ".join(json.dumps(v, ensure_ascii=False) + "@" + lg for _, v in part for lg in ("ja", "en"))
        body = urllib.parse.urlencode({"query": Q % val}).encode()
        try:
            j = json.loads(get(WDQS, data=body, headers={"Accept": "application/sparql-results+json", "Content-Type": "application/x-www-form-urlencoded"}))
        except Exception as e:  # noqa: BLE001
            print("WD", i, repr(e)); continue
        for b in j["results"]["bindings"]:
            r = {k: v["value"] for k, v in b.items()}
            m = re.match(r"Point\(([\d.-]+) ([\d.-]+)\)", r.get("coord", ""))
            if m and 138.9 < float(m.group(1)) < 140.0 and 35.4 < float(m.group(2)) < 35.95:
                out.append(r)
        time.sleep(2)
    json.dump(out, open(os.path.join(OUT, "wd.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print("WD", len(out), "件")

ckan(); wd()
