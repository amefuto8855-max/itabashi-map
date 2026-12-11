"""バスの路線：GTFS から、地図に線を引くためのデータ（bl/）を作る。

  python build.py <元データのフォルダ> <tr のフォルダ> <出力フォルダ bl>

- 系統パターン（同じ停留所を同じ順に回る便のまとまり）ごとに、停留所から次の停留所までを1本の線にする。
  GTFS に経路の形（shapes.txt）があれば道に沿った形、なければ停留所どうしを結ぶ直線。
- 今日から30日のうちに走る便だけを使う（ダイヤ改正で走らなくなる系統を出さないため）。
- 同じ2つの停留所を結ぶ、ほぼ同じ形の線は1本にまとめ、その線を通る系統パターンを覚えておく。
- 国土数値情報のバス停（tr/b/）と名前と位置で突き合わせ、バス停ごとに止まる系統パターンを覚えておく。
  突き合わない停留所（国土数値情報のあとにできた停留所など）は、名前と止まる系統パターンを一緒に書く。

出力
  bl/i.json         {v, made, o, bt, t:[区画], src:[[名前, 提供者, ライセンス, 出典ページ]], R:[[src, 系統名, 色]], P:[系統パターンごとの R の番号],
                     B:[系統パターンごとに 南, 西, 北, 東（線の範囲）], E:[系統パターンごとに 始発, 終着（N の番号）], N:[停留所の名前]}
  線は、停留所ごとに決めた1点（国土数値情報のバス停の印の位置か、まとめた停留所の真ん中）で始め・終えるので、
  停留所で途切れずにつながる。
  bl/t/<区画>.json   {s:[[線の番号, 系統パターンの数, p..., y0, x0, dy, dx, ...]], d:[同じ形（形のデータがなく、直線で結んだ線）],
                     b:[[y, x, p...]], n:[[名前, y, x, p...]]}
"""
import collections
import csv
import datetime
import io
import json
import math
import os
import re
import shutil
import sys
import unicodedata
import zipfile
from zoneinfo import ZoneInfo

AREA = (35.52, 139.52, 35.88, 139.93)   # tr/ と同じ範囲（南・西・北・東）
PAD = 0.005                             # 範囲の外へはみ出して残す幅（度）
O = (round(AREA[0] * 1e5), round(AREA[1] * 1e5))
BT = (2000, 2500)                       # tr/b/ と同じ区画（南北 0.02 度・東西 0.025 度）
DAYS = 30                               # 今日から何日のうちに走る便を使うか
SIMPLIFY_M = 2.5                        # 線を間引くときの許容のずれ（m）
MERGE_M = 25                            # 同じ2つの停留所を結ぶ線を、同じ形とみなすずれ（m）
EXTRA_M = 120                           # 同じ形とみなす線の、長さの違いの上限（m）
SNAP_M = 200                            # 停留所から経路の形までの距離がこれより遠いときは直線にする（m）
FIRST_M = 35                            # 経路の形の上で、停留所に最初に近づいた所を探すときの距離（m）
NODE_M = 150                            # 同じ名前の停留所（向きごとの乗り場）をまとめる距離（m）
P11_NAME_M = 400                        # 国土数値情報のバス停と、同じ名前で突き合わせる距離（m。大きなバス停は乗り場が離れているため）
P11_NEAR_M = 60                         # 名前が違っても、同じバス停とみなす距離（m）
SEG_STEP = 0.004                        # 区画に振り分けるときに、長い線の途中を調べる間隔（度）
HIGHWAY_M = 10000                       # 停留所の間がこれより離れている系統は、高速バスとみなして除く（m）
OUTER_PAD = 0.15                        # 地図の範囲に掛かる系統は、範囲の外もこの幅（度）までは線を引く（始発から終着まで出すため）
ANCHOR_M = 80                           # 線をつなぐ点：国土数値情報のバス停がこの距離までにあれば、バス停の印の位置でつなぐ（m）
DEF_COLOR = "#c2410c"
LAT0, LNG0 = 35.70, 139.72
KX = 111320 * math.cos(math.radians(LAT0))
KY = 110540


def xy(lat, lng):
    return ((lng - LNG0) * KX, (lat - LAT0) * KY)


def dist_m(a, b):
    ax, ay = xy(*a)
    bx, by = xy(*b)
    return math.hypot(ax - bx, ay - by)


def nfkc(s):
    return unicodedata.normalize("NFKC", s or "").strip()


def norm_name(s):
    s = nfkc(s)
    s = re.sub(r"[（(〔\[【].*?[）)〕\]】]", "", s)
    s = re.sub(r"\s+", "", s).replace("ヶ", "ケ").replace("ヵ", "カ").replace("之", "ノ")
    s = re.sub(r"(停留所|バス停)$", "", s)
    return s


def names_match(a, b):
    a, b = norm_name(a), norm_name(b)
    if not a or not b:
        return False
    if a == b:
        return True
    if min(len(a), len(b)) >= 3 and (a in b or b in a):
        return True
    return False


def in_area(lat, lng, pad=PAD):
    return AREA[0] - pad <= lat <= AREA[2] + pad and AREA[1] - pad <= lng <= AREA[3] + pad


def enc(lat, lng):
    return (round(lat * 1e5) - O[0], round(lng * 1e5) - O[1])


def tile_of(lat, lng):
    return (math.floor((lat * 1e5 - O[0]) / BT[0]), math.floor((lng * 1e5 - O[1]) / BT[1]))


# ---- GTFS を読む ----
class Feed:
    def __init__(self, path):
        self.z = zipfile.ZipFile(path)
        self.names = {n.rsplit("/", 1)[-1]: n for n in self.z.namelist()}

    def has(self, name):
        return name in self.names

    def rows(self, name):
        if name not in self.names:
            return
        with self.z.open(self.names[name]) as f:
            head = f.read(65536)
        enc_ = "utf-8-sig"
        try:
            head.decode("utf-8-sig")
        except UnicodeDecodeError as e:
            # 先頭の読み込みが文字の途中で切れただけのときは UTF-8 のまま
            if e.start < len(head) - 4:
                enc_ = "cp932"
        with self.z.open(self.names[name]) as f:
            tf = io.TextIOWrapper(f, encoding=enc_, errors="replace", newline="")
            rd = csv.reader(tf)
            try:
                hdr = [h.strip().lstrip("\ufeff") for h in next(rd)]
            except StopIteration:
                return
            for r in rd:
                if not r:
                    continue
                yield {h: (r[i].strip() if i < len(r) else "") for i, h in enumerate(hdr)}


def active_services(feed, today):
    days = [today + datetime.timedelta(days=k) for k in range(DAYS)]
    wd = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
    on = collections.defaultdict(set)
    known = set()
    for c in feed.rows("calendar.txt"):
        sid = c.get("service_id")
        known.add(sid)
        for d in days:
            ds = d.strftime("%Y%m%d")
            if c.get("start_date", "") <= ds <= c.get("end_date", "99999999") and c.get(wd[d.weekday()]) == "1":
                on[ds].add(sid)
    span = {d.strftime("%Y%m%d") for d in days}
    for c in feed.rows("calendar_dates.txt"):
        sid, ds = c.get("service_id"), c.get("date")
        known.add(sid)
        if ds not in span:
            continue
        if c.get("exception_type") == "1":
            on[ds].add(sid)
        elif c.get("exception_type") == "2":
            on[ds].discard(sid)
    act = set()
    for s in on.values():
        act |= s
    return act, known


def simplify(pts, tol=SIMPLIFY_M):
    if len(pts) <= 2:
        return pts
    P = [xy(*p) for p in pts]
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        i, j = stack.pop()
        ax, ay = P[i]
        bx, by = P[j]
        dx, dy = bx - ax, by - ay
        L2 = dx * dx + dy * dy
        best, bi = -1.0, -1
        for k in range(i + 1, j):
            px, py = P[k]
            if L2 == 0:
                d = math.hypot(px - ax, py - ay)
            else:
                t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / L2))
                d = math.hypot(px - ax - t * dx, py - ay - t * dy)
            if d > best:
                best, bi = d, k
        if best > tol:
            keep[bi] = True
            stack.append((i, bi))
            stack.append((bi, j))
    return [p for p, k in zip(pts, keep) if k]


def pt_seg(px, py, ax, ay, bx, by):
    dx, dy = bx - ax, by - ay
    L2 = dx * dx + dy * dy
    t = 0.0 if L2 == 0 else max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / L2))
    qx, qy = ax + t * dx, ay + t * dy
    return math.hypot(px - qx, py - qy), t


def pt_line(p, line):
    px, py = p
    best = float("inf")
    for a, b in zip(line, line[1:]):
        d, _ = pt_seg(px, py, a[0], a[1], b[0], b[1])
        if d < best:
            best = d
    if len(line) == 1:
        best = math.hypot(px - line[0][0], py - line[0][1])
    return best


def similar(g1, g2):
    """短いほうの線が、どこでも長いほうの線から MERGE_M 以内にあり、長さの違いが EXTRA_M 以内か（向きは問わない）。
    向きごとの乗り場が道の前後にずれていると、同じ道でも端が少し違うため、短いほうが長いほうに収まれば同じとみなす"""
    l1, l2 = length_m(g1), length_m(g2)
    if abs(l1 - l2) > EXTRA_M:
        return False
    short, long_ = (g1, g2) if l1 <= l2 else (g2, g1)
    a = [xy(*p) for p in short]
    b = [xy(*p) for p in long_]
    smp = list(a)
    for p, q in zip(a, a[1:]):
        n = int(math.hypot(q[0] - p[0], q[1] - p[1]) // 20)
        for k in range(1, n + 1):
            f = k / (n + 1)
            smp.append((p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f))
    return all(pt_line(p, b) <= MERGE_M for p in smp)


def length_m(g):
    return sum(dist_m(p, q) for p, q in zip(g, g[1:]))


def project_stops(stops, shape):
    """停留所を経路の形の上に、進む向きに沿って順に置く。戻り値：停留所ごとの（形の上の位置, 点）または None"""
    S = [xy(*p) for p in shape]
    D = [0.0]
    for a, b in zip(S, S[1:]):
        D.append(D[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    out = []
    cj, ct = 0, 0.0
    prev = None
    for st in stops:
        px, py = xy(*st)
        best = None          # (d, j, t)
        first = None
        # 最初に近づいた所が見つからないときに探す範囲（前の停留所からの直線距離の4倍、少なくとも1.5km先まで）
        here = D[cj] + ct * (D[cj + 1] - D[cj]) if cj + 1 < len(D) else D[-1]
        reach = here + max(1500.0, 4 * (math.hypot(px - prev[0], py - prev[1]) if prev else 0.0))
        prev = (px, py)
        for j in range(cj, len(S) - 1):
            if first is None and D[j] > reach:
                break
            d, t = pt_seg(px, py, S[j][0], S[j][1], S[j + 1][0], S[j + 1][1])
            if j == cj and t < ct:
                # 前の停留所より手前には戻らない
                ax, ay = S[j][0] + ct * (S[j + 1][0] - S[j][0]), S[j][1] + ct * (S[j + 1][1] - S[j][1])
                d2, t2 = pt_seg(px, py, ax, ay, S[j + 1][0], S[j + 1][1])
                d, t = d2, ct + t2 * (1 - ct)
            if best is None or d < best[0]:
                best = (d, j, t)
            if first is None and d <= FIRST_M:
                first = (d, j, t)
            elif first is not None:
                if d < first[0]:
                    first = (d, j, t)
                elif D[j] - D[first[1]] > 150:
                    break
        pick = first or best
        if pick is None or pick[0] > SNAP_M:
            out.append(None)
            continue
        d, j, t = pick
        cj, ct = j, t
        lat = shape[j][0] + t * (shape[j + 1][0] - shape[j][0])
        lng = shape[j][1] + t * (shape[j + 1][1] - shape[j][1])
        out.append((D[j] + t * (D[j + 1] - D[j]), j, t, (lat, lng)))
    return out


def slices(stops, shape, centers):
    """隣り合う停留所のあいだの線（点の並び）と、直線かどうかを返す。形がないときは、まとめた停留所の真ん中どうしを
    直線で結ぶ（上りと下りの乗り場が道の両側にあっても、1本の線になるように）"""
    n = len(stops)
    if not shape or len(shape) < 2:
        return [([centers[i], centers[i + 1]], True) for i in range(n - 1)]
    pr = project_stops(stops, shape)
    out = []
    for i in range(n - 1):
        a, b = pr[i], pr[i + 1]
        if a is None or b is None or b[0] < a[0]:
            out.append(([centers[i], centers[i + 1]], True))
            continue
        g = [a[3]]
        for k in range(a[1] + 1, b[1] + 1):
            g.append(shape[k])
        g.append(b[3])
        # 同じ点が続くのを除く
        h = [g[0]]
        for p in g[1:]:
            if p != h[-1]:
                h.append(p)
        if len(h) < 2:
            h = [a[3], b[3]] if a[3] != b[3] else [stops[i], stops[i + 1]]
        out.append((h, False))
    return out


def main(raw, trdir, out):
    today = datetime.datetime.now(ZoneInfo("Asia/Tokyo")).date()
    feeds = json.load(open(os.path.join(raw, "feeds.json"), encoding="utf-8"))
    src, R, Rix, P = [], [], {}, []
    pat_nodes = []                     # 系統パターンごとの、止まる停留所（まとめたもの）の番号
    pat_ends = []                      # 系統パターンごとの、始発と終着の停留所の名前
    nodes = []                         # [名前, lat, lng]
    segs = {}                          # (node, node) -> [[形, set(パターン)], ...]
    for fd in feeds:
        path = os.path.join(raw, fd["file"])
        try:
            feed = Feed(path)
        except Exception as e:  # noqa: BLE001
            print("読めません", fd["key"], repr(e)[:200])
            continue
        # 系統（バスだけ）
        routes = {}
        for r in feed.rows("routes.txt"):
            try:
                rt = int(r.get("route_type") or 3)
            except ValueError:
                rt = 3
            if not (rt == 3 or 700 <= rt <= 799):
                continue
            name = nfkc(r.get("route_short_name")) or nfkc(r.get("route_long_name")) or r.get("route_id")
            col = (r.get("route_color") or "").strip().lstrip("#")
            if "高速" in nfkc((r.get("route_short_name") or "") + (r.get("route_long_name") or "") + (r.get("route_desc") or "")):
                continue
            routes[r["route_id"]] = (name, "#" + col.lower() if re.fullmatch(r"[0-9A-Fa-f]{6}", col) else DEF_COLOR)
        act, known = active_services(feed, today)
        use_all = not act
        trips = {}
        for t in feed.rows("trips.txt"):
            if t.get("route_id") not in routes:
                continue
            if not use_all and t.get("service_id") not in act:
                continue
            trips[t["trip_id"]] = (t["route_id"], t.get("shape_id") or "")
        if not trips:
            print("走る便がありません", fd["key"], fd["label"])
            continue
        st = collections.defaultdict(list)
        for r in feed.rows("stop_times.txt"):
            tid = r.get("trip_id")
            if tid not in trips:
                continue
            if r.get("pickup_type") == "1" and r.get("drop_off_type") == "1":
                continue
            try:
                st[tid].append((int(float(r.get("stop_sequence") or 0)), r["stop_id"]))
            except (KeyError, ValueError):
                continue
        stops = {}
        for s in feed.rows("stops.txt"):
            try:
                stops[s["stop_id"]] = (nfkc(s.get("stop_name")), float(s["stop_lat"]), float(s["stop_lon"]))
            except (KeyError, ValueError):
                continue
        pats = collections.Counter()
        for tid, rows in st.items():
            rows.sort()
            seq = tuple(sid for _, sid in rows if sid in stops)
            # 同じ停留所が続くのは1つに
            seq2 = []
            for s in seq:
                if not seq2 or seq2[-1] != s:
                    seq2.append(s)
            if len(seq2) < 2:
                continue
            rid, shp = trips[tid]
            pats[(rid, shp, tuple(seq2))] += 1
        # 停留所の間が大きくあく系統（高速バス）は除く
        nhw = len(pats)
        pats = {k: v for k, v in pats.items() if max(dist_m(stops[a][1:], stops[b][1:]) for a, b in zip(k[2], k[2][1:])) <= HIGHWAY_M}
        nhw -= len(pats)
        if nhw:
            print("停留所の間が10km以上あく系統パターン（高速バス）を除きました", fd["key"], nhw)
        # 地図の範囲に掛からないパターンは除く
        pats = {k: v for k, v in pats.items() if any(in_area(stops[s][1], stops[s][2], 0.02) for s in k[2])}
        if not pats:
            print("地図の範囲に掛かりません", fd["key"], fd["label"])
            continue
        shapes = collections.defaultdict(list)
        need = {k[1] for k in pats if k[1]}
        if need and feed.has("shapes.txt"):
            for r in feed.rows("shapes.txt"):
                sid = r.get("shape_id")
                if sid not in need:
                    continue
                try:
                    shapes[sid].append((float(r["shape_pt_sequence"]), float(r["shape_pt_lat"]), float(r["shape_pt_lon"])))
                except (KeyError, ValueError):
                    continue
            for sid in shapes:
                shapes[sid].sort()
                shapes[sid] = [(a, b) for _, a, b in shapes[sid]]
        # 同じ名前の停留所（向きごとの乗り場）をまとめる
        used = sorted({s for k in pats for s in k[2]})
        byname = collections.defaultdict(list)
        for s in used:
            byname[norm_name(stops[s][0]) or s].append(s)
        node_of = {}
        for nm, ids in byname.items():
            parent = {i: i for i in ids}

            def find(a):
                while parent[a] != a:
                    parent[a] = parent[parent[a]]
                    a = parent[a]
                return a
            for i in range(len(ids)):
                for j in range(i + 1, len(ids)):
                    if dist_m(stops[ids[i]][1:], stops[ids[j]][1:]) <= NODE_M:
                        parent[find(ids[i])] = find(ids[j])
            groups = collections.defaultdict(list)
            for i in ids:
                groups[find(i)].append(i)
            for g in groups.values():
                lat = sum(stops[i][1] for i in g) / len(g)
                lng = sum(stops[i][2] for i in g) / len(g)
                nid = len(nodes)
                nodes.append([stops[g[0]][0], lat, lng])
                for i in g:
                    node_of[i] = nid
        si = len(src)
        src.append([fd["label"], fd["org"], fd["license"], fd["page"]])
        nshape = nstraight = 0
        npat0 = len(P)
        for (rid, shp, seq), ntrip in sorted(pats.items(), key=lambda kv: (kv[0][0], -kv[1])):
            rname, rcol = routes[rid]
            rk = (si, rname)
            if rk not in Rix:
                Rix[rk] = len(R)
                R.append([si, rname, rcol])
            pid = len(P)
            P.append(Rix[rk])
            pat_nodes.append(sorted({node_of[s] for s in seq}))
            pat_ends.append((stops[seq[0]][0], stops[seq[-1]][0]))
            pts = [stops[s][1:] for s in seq]
            shape = shapes.get(shp) if shp else None
            if shape:
                nshape += 1
            else:
                nstraight += 1
            ctr = [tuple(nodes[node_of[s]][1:]) for s in seq]
            for i, (g, straight) in enumerate(slices(pts, shape, ctr)):
                a, b = node_of[seq[i]], node_of[seq[i + 1]]
                g = simplify(g)
                if a == b and length_m(g) < 30:
                    continue
                if not any(in_area(p[0], p[1], OUTER_PAD) for p in g):
                    continue
                key = (min(a, b), max(a, b))
                lst = segs.setdefault(key, [])
                for v in lst:
                    if similar(v[0], g):
                        v[1].add(pid)
                        # 道に沿った形を直線より優先し、同じ種類なら長いほうを残す（向きごとの乗り場のずれの分まで線を引くため）
                        if (v[2] and not straight) or (v[2] == straight and length_m(g) > length_m(v[0])):
                            v[0], v[2], v[3] = g, straight, a
                        break
                else:
                    lst.append([g, {pid}, straight, a])      # 形・系統パターン・直線か・形の始まりの停留所
        print("系統パターン", fd["key"], fd["label"], len(P) - npat0, "（形あり", nshape, "・直線", nstraight, "）",
              "便の日付で絞らず" if use_all else "")
    if not P:
        sys.exit("系統パターンがありません")

    # ---- 国土数値情報のバス停と突き合わせる ----
    tri = json.load(open(os.path.join(trdir, "i.json"), encoding="utf-8"))
    if list(tri["o"]) != list(O) or list(tri["bt"]) != list(BT):
        sys.exit("tr/i.json の区画の決め方が違います")
    node_pats = collections.defaultdict(set)
    for pid, ns in enumerate(pat_nodes):
        for n in ns:
            node_pats[n].add(pid)
    grid = collections.defaultdict(list)
    G = 0.004
    for n in node_pats:
        _, lat, lng = nodes[n]
        if in_area(lat, lng):
            grid[(int(lat / G), int(lng / G))].append(n)

    def near_nodes(lat, lng, r):
        out = []
        ci, cj = int(lat / G), int(lng / G)
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1):
                for n in grid.get((ci + di, cj + dj), []):
                    d = dist_m((lat, lng), nodes[n][1:])
                    if d <= r:
                        out.append((d, n))
        return out
    p11 = []                     # [tile, y, x, name, lat, lng]
    for k in tri["b"]:
        j = json.load(open(os.path.join(trdir, "b", k + ".json"), encoding="utf-8"))
        for row in j.get("b", []):
            y, x = row[1], row[2]
            p11.append([k, y, x, row[0], (O[0] + y) / 1e5, (O[1] + x) / 1e5])
    pgrid = collections.defaultdict(list)
    for i, s in enumerate(p11):
        pgrid[(int(s[4] / G), int(s[5] / G))].append(i)
    stop_pats = collections.defaultdict(set)
    matched = set()
    node_p11 = collections.defaultdict(list)    # 停留所（まとめたもの）ごとの、突き合わせた国土数値情報のバス停
    for i, (k, y, x, nm, lat, lng) in enumerate(p11):
        cands = near_nodes(lat, lng, P11_NAME_M)
        hit = [n for d, n in cands if names_match(nm, nodes[n][0])]
        if not hit:
            near = [(d, n) for d, n in cands if d <= P11_NEAR_M]
            if near:
                hit = [min(near)[1]]
        for n in hit:
            stop_pats[i] |= node_pats[n]
            matched.add(n)
            node_p11[n].append(i)
    extra = []
    for n in node_pats:
        if n in matched:
            continue
        _, lat, lng = nodes[n]
        if not in_area(lat, lng, 0):
            continue
        best = None
        ci, cj = int(lat / G), int(lng / G)
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1):
                for i in pgrid.get((ci + di, cj + dj), []):
                    d = dist_m((lat, lng), p11[i][4:])
                    if d <= P11_NEAR_M and (best is None or d < best[0]):
                        best = (d, i)
        if best:
            stop_pats[best[1]] |= node_pats[n]
            node_p11[n].append(best[1])
        else:
            extra.append(n)

    # ---- 線をつなぐ点：停留所ごとに1点に決め、その停留所に着く線と出る線を、どれもその点で始め・終える ----
    # 国土数値情報のバス停（地図の印）が近くにあれば印の位置、なければまとめた停留所の真ん中
    anchor = {}
    for n in node_pats:
        c = tuple(nodes[n][1:])
        best = None
        for i in node_p11.get(n, []):
            d = dist_m(c, p11[i][4:])
            if d <= ANCHOR_M and (best is None or d < best[0]):
                best = (d, i)
        anchor[n] = tuple(p11[best[1]][4:]) if best else c

    def joined(g, a0, a1, straight):
        if straight:
            return [anchor[a0], anchor[a1]]
        g = list(g)
        for end, an in ((0, anchor[a0]), (-1, anchor[a1])):
            if dist_m(g[end], an) <= 3:
                g[end] = an
            elif end == 0:
                g.insert(0, an)
            else:
                g.append(an)
        return g

    # ---- 区画に振り分けて書き出す ----
    tiles = collections.defaultdict(lambda: {"s": [], "d": [], "b": [], "n": []})
    sid = 0
    nseg = nstr = 0
    pbox = {}
    for key in sorted(segs):
        for g, ps, straight, a0 in segs[key]:
            a1 = key[1] if a0 == key[0] else key[0]
            g = joined(g, a0, a1, straight)
            if length_m(g) < 5:
                continue
            for pid in ps:
                b = pbox.get(pid)
                for p in g:
                    y, x = enc(*p)
                    if b is None:
                        b = pbox[pid] = [y, x, y, x]
                    else:
                        b[0], b[1], b[2], b[3] = min(b[0], y), min(b[1], x), max(b[2], y), max(b[3], x)
            y0, x0 = enc(*g[0])
            row = [sid, len(ps)] + sorted(ps) + [y0, x0]
            py, px = y0, x0
            for p in g[1:]:
                y, x = enc(*p)
                if (y, x) == (py, px):
                    continue
                row += [y - py, x - px]
                py, px = y, x
            if len(row) < len(ps) + 6:
                continue
            ts = set()
            for p, q in zip(g, g[1:]):
                d = max(abs(q[0] - p[0]), abs(q[1] - p[1]))
                m = int(d // SEG_STEP)
                for t in range(m + 2):
                    f = min(1.0, t / (m + 1))
                    ts.add(tile_of(p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f))
            if len(g) == 1:
                ts.add(tile_of(*g[0]))
            for t in ts:
                tiles["%d_%d" % t]["d" if straight else "s"].append(row)
            sid += 1
            nseg += 1
            nstr += 1 if straight else 0
    for i, ps in stop_pats.items():
        k, y, x = p11[i][0], p11[i][1], p11[i][2]
        tiles[k]["b"].append([y, x] + sorted(ps))
    for n in extra:
        nm, lat, lng = nodes[n]
        y, x = enc(lat, lng)
        tiles["%d_%d" % tile_of(lat, lng)]["n"].append([nm, y, x] + sorted(node_pats[n]))

    ntoei = sum(1 for p in P if src[R[p][0]][0] == "都営バス")
    if nseg < 1500 or ntoei < 200:
        sys.exit("線か系統パターンが少なすぎるため、書き出しをやめます: 線 %d・都営バスの系統パターン %d" % (nseg, ntoei))
    tmp = out + ".tmp"
    if os.path.exists(tmp):
        shutil.rmtree(tmp)
    os.makedirs(os.path.join(tmp, "t"))
    keys, sizes = [], []
    for k in sorted(tiles):
        t = tiles[k]
        body = {kk: v for kk, v in t.items() if v}
        if not body:
            continue
        path = os.path.join(tmp, "t", k + ".json")
        with open(path, "w", encoding="utf-8") as f:
            json.dump(body, f, ensure_ascii=False, separators=(",", ":"))
        keys.append(k)
        sizes.append(os.path.getsize(path))
    used_src = sorted({R[p][0] for p in P})
    # 系統パターンごとの、線の範囲（B：南・西・北・東）と、始発・終着の名前（E：N の番号）
    names, nix = [], {}

    def ni(nm):
        if nm not in nix:
            nix[nm] = len(names)
            names.append(nm)
        return nix[nm]
    B, E = [], []
    for pid in range(len(P)):
        B += pbox.get(pid, [0, 0, 0, 0])
        E += [ni(pat_ends[pid][0]), ni(pat_ends[pid][1])]
    meta = {"v": 2, "made": today.strftime("%Y%m%d"), "o": list(O), "bt": list(BT), "t": keys, "src": src, "R": R, "P": P,
            "B": B, "E": E, "N": names}
    with open(os.path.join(tmp, "i.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, ensure_ascii=False, separators=(",", ":"))
    if os.path.exists(out):
        shutil.rmtree(out)
    os.replace(tmp, out)
    print("出典", len(src), "（使ったもの", len(used_src), "）・系統", len(R), "・系統パターン", len(P), "・線", nseg, "（うち直線", nstr, "）",
          "・突き合わせたバス停", len(stop_pats), "・国土数値情報にない停留所", len(extra))
    print("区画", len(keys), "合計", sum(sizes) // 1024, "KB・最大", max(sizes) // 1024, "KB")


if __name__ == "__main__":
    main(*sys.argv[1:4])
