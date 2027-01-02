"""公衆トイレの印を、新しく入れた公園のピンに添える（toilet.json を書き替える）

  python tools/more/wc.py <地図のフォルダ>

決まりは tools/toilet/build.py と同じ（同じ名前の公園が、60mより近くにある）。toilet.json を作り直したときは、build.py が同じことをするので、いらない。
公園を減らしたときは、toilet.json を前の版に戻してから動かす（添えた印は、自分では外さない）。
"""
import json
import os
import sys

MAP = sys.argv[1]
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "toilet"))
import build as B  # noqa: E402

p0 = os.path.join(MAP, "toilet.json")
T = json.load(open(p0, encoding="utf-8"))
pins = B.park_pins(os.path.join(MAP, "d"))
n = 0
for p in T["p"]:
    if p[7]:
        continue
    for name in p[2].split("、"):
        q = B.pin_of(pins, T["src"][p[5]][0], name, p[0] / 1e5, p[1] / 1e5, 60)
        if q:
            p[0], p[1], p[7] = int(round(q[1] * 1e5)), int(round(q[2] * 1e5)), 1
            n += 1
            break
with open(p0, "w", encoding="utf-8") as f:
    json.dump(T, f, ensure_ascii=False, separators=(",", ":"))
print("公園のピンに添えたトイレ", n, "／全部で", sum(1 for p in T["p"] if p[7]))
