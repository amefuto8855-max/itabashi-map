"""出かける（PC版）で、印が重なるときに先に出す順番の元になる表（lead.json）を作る。

使い方: python lead.py <kanko-src の items.json> <地図のデータの d フォルダ>

n＝ウィキペディアの記事がある言語の数（ウィキデータの sitelinks。CC0）。3つ以上の場所だけを書く（書いていない場所は2として扱う）。
"""
import glob
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def main():
    with open(sys.argv[1], encoding="utf-8") as f:
        raw = json.load(f)
    rows = raw.values() if isinstance(raw, dict) else raw
    links = {r["id"]: int(r.get("sitelinks") or 0) for r in rows if r.get("id")}
    n = {}
    for p in sorted(glob.glob(os.path.join(sys.argv[2], "*.json"))):
        with open(p, encoding="utf-8") as f:
            for o in json.load(f)["items"]:
                q = o.get("wd") or (o["i"][3:] if o["i"].startswith("kk-Q") else "")
                if links.get(q, 0) > 2:
                    n[o["i"]] = links[q]
    out = {"note": "ウィキペディアの記事がある言語の数（ウィキデータ、CC0）。lead.py で作る。3つ以上の場所だけ", "n": dict(sorted(n.items()))}
    with open(os.path.join(HERE, "lead.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
        f.write("\n")
    print("lead.json", len(n), "か所")


if __name__ == "__main__":
    main()
