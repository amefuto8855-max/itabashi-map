# -*- coding: utf-8 -*-
"""検索の目次（q.json）に入れる、説明とできることの言葉を、区ごとに作る。

地図は、開いている地図の区のファイルだけを読み込んでいる。名前とタグにない言葉（滑り台・寄席・映画館など）は、
この目次で区を見つけて、その区のファイルを読み込んでから探す。書き方は、地図の norm() と同じ（全角と半角・かたかなをそろえ、空白を消す）。
"""
import re
import unicodedata

SPLIT = re.compile(r"[。、・（）()「」『』／/〜～：:；;？?！!\s\"“”‘’\[\]|=]+")
# 漢字・かたかなにはさまれた助詞で切る（「双眼鏡を借りる」→「双眼鏡」「借りる」）
PART = re.compile(r"(?<=[一-龥々ァ-ヴーA-Za-z0-9])(?:を|が|は|に|で|と|の|や|も|へ|から|まで)(?=[一-龥々ァ-ヴA-Za-z0-9])")
TAIL = re.compile(r"(?:あります|できます|見られます|しています|されています|されました|しました|られます|います|です|ます|ました|でした|した|する|して|ある|いる|れる|られる|など)$")
KEEP = re.compile(r"[一-龥々ァ-ヴa-zA-Z]")
NUM = re.compile(r"[\d.,\-年月日時分円mk㎡約前後以上以下内]+")
LINK = re.compile(r"\[\[[^|\]]+\|([^\]]+)\]\]")


def norm(s):
    s = unicodedata.normalize("NFKC", s or "").lower()
    s = re.sub("[ァ-ヶ]", lambda m: chr(ord(m.group(0)) - 0x60), s)
    return re.sub(r"\s+", "", s)


def build(by_code, labels, vocab, names):
    """by_code：区のコード → 場所の一覧。vocab：分類とタグの名前（全部の区を読み込む言葉）。names：場所の ID → 名前の言葉"""
    out = {}
    voc = norm(vocab)
    for code, lst in by_code.items():
        own = "\n".join(names.get(o["i"], "") for o in lst)
        got = set()
        for o in lst:
            txt = [o.get("ld") or "", o.get("hi") or ""] + [r[1] for r in o.get("ip", [])] + [str(r[1]) for r in o.get("sp", []) if labels[r[0]] in ("できること", "補足", "文化財")]
            # 住所の、番地のあとの建物の名前（「〇〇保育園内」「イオンスタイル〇〇」など）
            m = re.match(r"^\D{2,16}?\d[\d\-]*(?:番地?)?[\d\-]*号?\s*(.+)$", o.get("ad") or "")
            if m:
                txt.append(re.sub(r"(?:地下|B)?\d+(?:[・〜\-]\d+)?(?:階|F|号室|号)|[A-Z]?\d+号?室?", " ", m.group(1)))
            for t in txt:
                for a in SPLIT.split(LINK.sub(r"\1", t)):
                    for b in PART.split(a):
                        b = TAIL.sub("", b).strip()
                        if len(b) < 2 or (len(b) < 4 and not KEEP.search(b)) or NUM.fullmatch(b):
                            continue
                        w = norm(b)
                        if w not in voc and w not in own:
                            got.add(w)
        acc = ""
        for w in sorted(got, key=lambda x: (-len(x), x)):  # 長い言葉の中にある短い言葉は書かない
            if w not in acc:
                acc += w + "\n"
        if acc:
            out[code] = acc
    return out
