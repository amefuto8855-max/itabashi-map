"""住所の街区（番地）ごとの代表点を、国土交通省「位置参照情報」（街区レベル）から取る。地図のピンの位置の点検に使う。

  python tools/addr/fetch.py <出力フォルダ>

東京23区と、板橋区のまわりの市（CITIES）の行だけを、市区町村・町丁目・街区・緯度・経度の並びで addr.tsv.gz に残す。
取る前に nlftp.mlit.go.jp の robots.txt を読み、取ってよいURLだけを取る。
"""
import csv
import gzip
import io
import os
import sys
import time
import urllib.error
import urllib.request
import urllib.robotparser
import zipfile

UA = "itabashi-map-data/1.0 (+https://github.com/amefuto8855-max/itabashi-map)"
HOST = "https://nlftp.mlit.go.jp"
VERS = ["25.0a", "24.0a", "23.0a", "22.0a", "21.0a"]  # 新しい版から順に探す
CITIES = {"川口市", "戸田市", "蕨市", "和光市", "朝霞市", "新座市"}
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)


def get(url, timeout=300):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=timeout) as r:
        return r.read()


rp = urllib.robotparser.RobotFileParser()
try:
    rp.parse(get(HOST + "/robots.txt", 60).decode("utf-8", "replace").splitlines())
except urllib.error.HTTPError as e:
    if e.code >= 500:
        raise SystemExit("robots.txt が読めないので取らない")
    rp.parse([])
rows, used = [], []
for pref in ("13", "11"):
    for v in VERS:
        url = "%s/isj/dls/data/%s/%s000-%s.zip" % (HOST, v, pref, v)
        if not rp.can_fetch(UA, url):
            raise SystemExit("robots.txt で許されていないので取らない " + url)
        time.sleep(3)
        try:
            b = get(url)
        except urllib.error.HTTPError as e:
            print(url, e.code)
            continue
        z = zipfile.ZipFile(io.BytesIO(b))
        name = next(n for n in z.namelist() if n.lower().endswith(".csv"))
        r = csv.reader(io.StringIO(z.read(name).decode("cp932", "replace")))
        h = next(r)
        ix = {k: h.index(k) for k in ("市区町村名", "大字・丁目名", "街区符号・地番", "緯度", "経度")}
        n = 0
        for x in r:
            c = x[ix["市区町村名"]]
            if (pref == "13" and c.endswith("区")) or c in CITIES:
                rows.append((c, x[ix["大字・丁目名"]], x[ix["街区符号・地番"]], "%.6f" % float(x[ix["緯度"]]), "%.6f" % float(x[ix["経度"]])))
                n += 1
        used.append("%s000-%s（%d行）" % (pref, v, n))
        print(url, len(b), n)
        break
if not rows:
    raise SystemExit("位置参照情報が取れませんでした")
rows = sorted(set(rows))
with gzip.open(os.path.join(OUT, "addr.tsv.gz"), "wt", encoding="utf-8", compresslevel=9) as f:
    f.write("\n".join("\t".join(r) for r in rows))
with open(os.path.join(OUT, "README.txt"), "w", encoding="utf-8") as f:
    f.write("国土交通省「位置参照情報」街区レベル（%s）から、東京23区とまわりの市の行だけを残したものです。\nhttps://nlftp.mlit.go.jp/isj/\n" % "、".join(used))
print(len(rows), "行")
