"""住所と町名の書き方をそろえる（split.py から使う）

  T = clean.Towns("zip.json")
  clean.addr("東京都板橋区常盤台四丁目3番1号", "板橋区", T)  → "板橋区常盤台4-3-1"
  T.of("板橋区常盤台4-3-1", "板橋区")                       → "常盤台"

- 「東京都」「〒」は書かない。区（市）の名前がない住所には、区の名前を足す
- 「四丁目3番1号」「4丁目3-1」は「4-3-1」に、数字の間のいろいろな横棒は「-」にそろえる
- 番地のすぐあとに続く建物の名前は、1文字あける
"""
import json
import re
import unicodedata

KAN = {"〇": 0, "一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}
DASH = "ー－−‐–—ｰ‑―─˗"
# 番地のすぐあとに続いても、建物の名前ではない言葉
TAIL = re.compile(r"先|地先|地内|付近|周辺|ほか|から|まで|号|番|丁目|階|棟|室|街区|及び|[東西南北]側|の(?=[\d一東西南北角])|と(?=\d)|(他|外|内|隣|前|裏|角|横)(?=$|[ 、（・])|[・、,，;；〜~～/／（(」』.．＃#&＆ ]")


def kan(s):
    """「三」「十二」「二十一」を数字にする"""
    if s.isdigit():
        return int(s)
    if "十" in s:
        a, b = s.split("十", 1)
        return (KAN.get(a, 1) if a else 1) * 10 + (KAN.get(b, 0) if b else 0)
    return KAN.get(s, 0)


def tkey(s):
    """町名をくらべるときの形（ケ・ヶ・が、ノ・の・之、旧字体のちがいをそろえる）"""
    s = unicodedata.normalize("NFKC", s)
    s = re.sub(r"[ヶケがガヵ]", "ケ", s)
    s = re.sub(r"[のノ之]", "ノ", s)
    return s.replace("麴", "麹").replace("塚", "塚").replace("曾", "曽").replace("澤", "沢").replace("竈", "釜").replace("濱", "浜")


class Towns:
    # 郵便番号の一覧にない町（できて間もない町など）
    MORE = {"江東区": ["海の森"], "大田区": ["令和島"], "戸田市": ["重瀬"]}

    def __init__(self, zip_path):
        with open(zip_path, encoding="utf-8") as f:
            names = json.load(f)["A"]
        self.t = {}
        for a in names:
            m = re.match(r"^(?:埼玉県)?(.+?[区市町村])(.*)$", a)
            if m and m.group(2):
                self.t.setdefault(m.group(1), {})[tkey(m.group(2))] = m.group(2)
        for w, a, b in (("新宿区", "霞ケ丘町", "霞ヶ丘町"),):  # 区の書き方
            if tkey(a) in self.t.get(w, {}):
                self.t[w][tkey(a)] = b
        for w, v in self.MORE.items():
            for n in v:
                self.t.setdefault(w, {}).setdefault(tkey(n), n)

    def of(self, s, area):
        """住所（区の名前はあってもなくてもよい）の頭にある町名。一覧にない町は空の文字列"""
        t = self.t.get(area)
        if not t:
            return ""
        s = re.sub(r"^(東京都|埼玉県)+", "", unicodedata.normalize("NFKC", s or "")).strip()
        if s.startswith(area):
            s = s[len(area):]
        s = tkey(re.sub(r"^大字", "", s.strip()))
        for n in range(min(len(s), 14), 0, -1):
            if s[:n] in t:
                return t[s[:n]]
        return ""


def addr(ad, area, towns=None):
    s = (ad or "").strip()
    if not s:
        return ""
    # 数字・英字だけを半角にする（かっこ・波線・読点はそのまま）
    s = "".join(unicodedata.normalize("NFKC", c) if ("０" <= c <= "９" or "Ａ" <= c <= "Ｚ" or "ａ" <= c <= "ｚ" or c == "　") else c for c in s)
    s = re.sub(r"[ \t]+", " ", re.sub(r"\s*[\r\n]+\s*", "・", s))
    s = re.sub(r"(?<=\d) +(?=(?:番地?|号|丁目)(?![室棟館]))|(?<=[丁目番地]) +(?=\d+ *(?:番|号))", "", s)  # 「3丁目29 番」「18 番 1 号」
    s = re.sub(r"^日本[、,\s]*(?=東京都|埼玉県|〒)", "", s)
    s = re.sub(r"^〒?\s*\d{3}\s*[-" + DASH + r"]\s*\d{4}\s*", "", s)
    s = re.sub(r"[;；]\s*", "、", s)
    s = re.sub(r"東京都\s*(?=東京都|[^\s、]{1,5}?[区市町村])", "", s)
    s = re.sub(r"^埼玉県\s*", "", s)
    s = re.sub(r"(?<=\d)\s*[" + DASH + r"]\s*(?=\d)", "-", s)
    if s.count("(") == s.count(")"):
        s = s.replace("(", "（").replace(")", "）")  # 半角のかっこは全角に
    s = re.sub(r"(?<=\d)(?=[^\s\d、・〜（）]{1,3}区)", "、", s)  # 2つの区の住所が続いているとき
    s = re.sub(r"[~～](?=\S)", "〜", s).replace("4つ木", "四つ木")
    k1, n = r"[一二三四五六七八九十]", r"(?:\d+|[一二三四五六七八九十]+)"
    s = re.sub(r"\d(?=" + k1 + r"丁目)", "", s)  # 「3三丁目」のような重なり
    # 「三、四丁目」「三・四丁目」「一から二丁目」→「3・4丁目」「1から2丁目」
    s = re.sub(k1 + r"(?:[、・]" + k1 + r")*[、・]?(?=" + k1 + r"丁目)", lambda m: m.group(0) if not re.search(r"[、・]$", m.group(0)) else "・".join(str(kan(c)) for c in re.findall(k1, m.group(0))) + "・", s)
    s = re.sub(k1 + r"(?=から" + k1 + r"丁目)", lambda m: str(kan(m.group(0))), s)

    def cho(m):  # 「四丁目3番1号」「4丁目3番地の1」「4丁目3-1」→「4-3-1」
        if int(m.group(2)) > 150:
            return m.group(0)  # 街区ではなく地番（石神井台1丁目1900番など）
        return str(kan(m.group(1))) + "-" + m.group(2) + ("-" + m.group(3) if m.group(3) else "") + (" " if re.match(r"[\dA-Za-z]", m.string[m.end():]) else "")
    s = re.sub(r"(" + n + r")丁目-(?=\d)", lambda m: str(kan(m.group(1))) + "-", s)
    s = re.sub(r"(" + n + r")丁目\s*(\d+)号\s*(\d+)号", cho, s)
    s = re.sub(r"(" + n + r")丁目\s*(\d+)番地?\s*の?\s*(\d+(?:-\d+)*)(?:号|(?![\d号-]))", cho, s)
    s = re.sub(r"(" + n + r")丁目\s*(\d+)の(\d+)(?:号|(?!\d))", cho, s)
    s = re.sub(r"(" + n + r")丁目\s*(\d+)-(\d+(?:-\d+)*)(?:号(?![室棟館])|(?!\d))", cho, s)
    s = re.sub(r"(" + n + r")丁目\s*(\d+)()(?:番地?(?![町丁])|号(?![室棟館])|(?=$|[ （、・先])|(?=[ぁ-んァ-ヶ一-龥])(?![番号先地階棟室のかまと]))", cho, s)
    # 番地のあとの建物の名前の中（「青山一丁目タワー」など）は、そのままにする
    s = re.sub(r"(" + n + r")丁目", lambda m: m.group(0) if re.search(r"\d-\d+(?:-\d+)?\s*[^\d\s、・〜-]", m.string[:m.start()]) else str(kan(m.group(1))) + "丁目", s)
    s = re.sub(r"(\d+)番地?\s*の?\s*(\d+)(?:号|(?![\d号]))", lambda m: m.group(1) + "-" + m.group(2) + (" " if re.match(r"[\dA-Za-z]", m.string[m.end():]) else ""), s)
    s = re.sub(r"(\d+)番地(?!先)", r"\1", s)
    s = re.sub(r"(\d+)番(?=$|[ （、・先])", r"\1", s)
    s = re.sub(r"(\d+-\d+)号(?![室棟館])", r"\1", s)
    s = re.sub(r"(\d+-\d+(?:-\d+)?)-(B?\d{1,2}(?:F(?![A-Za-z])|階))", r"\1 \2", s)  # 「51-7-1階」
    # 区の名前がないとき
    if not s.startswith(area) and not re.match(r"^[^\s、（(]{1,6}?[区市]", s):
        s = area + s
    t = towns.of(s, area) if towns else ""
    if t and s.startswith(area):
        raw = re.sub(r"^\s*(大字)?", lambda m: m.group(1) or "", s[len(area):])
        d = 2 if raw.startswith("大字") else 0
        rest = raw[d + len(t):]
        rest = re.sub(r"^\s+(?=\d)", "", rest)  # 町名と番地の間の空白
        rest = re.sub(r"^(\d+)の(\d+)(?!\d)", r"\1-\2", rest)
        m = re.match(r"^(\d+(?:-\d+)*)([^\d-].*)$", rest)
        if m and not TAIL.match(m.group(2)):
            rest = m.group(1) + " " + m.group(2)  # 番地のすぐあとの建物の名前
        s = area + raw[:d] + raw[d:d + len(t)] + rest
    return re.sub(r" +", " ", s).strip(" 、,")


# ---- 説明・開館時間などの文の書き方をそろえる ----
JP = r"ぁ-んァ-ヶー一-龥々"


def paren(s):
    """日本語の入った文・名前の半角のかっこを全角にする（数が合っているときだけ）"""
    if "(" in s and s.count("(") == s.count(")") and re.search("[" + JP + "]", s):
        s = re.sub(r"[ 　]*\(\s*", "（", s)
        s = re.sub(r"\s*\)", "）", s)
    return s


def clock(s):
    """「午前9時30分〜午後5時」「9〜17時」「18時半」を「9:30〜17:00」「9:00〜17:00」「18:30」にする（「1時間」「24時間」はそのまま）"""
    def hm(h, m, half, pm=False):
        h = int(h)
        if pm and h < 12:
            h += 12
        return "%d:%02d" % (h, 30 if half else int(m or 0))
    s = re.sub(r"(午前|午後)\s*(\d{1,2})時(?!間)(?:\s*(\d{1,2})分|(半))?", lambda m: hm(m.group(2), m.group(3), m.group(4), m.group(1) == "午後"), s)
    s = re.sub(r"(午前|午後)\s*(\d{1,2}):(\d{2})", lambda m: hm(m.group(2), m.group(3), None, m.group(1) == "午後"), s)
    s = re.sub(r"(?<![\d:/.月日])(\d{1,2})(?=〜\d{1,2}(?:時(?!間)|:\d{2}))(?!〜\d{1,2}月)", lambda m: hm(m.group(1), 0, None), s)
    s = re.sub(r"(?<=[月日])(\d{1,2})(?=〜\d{1,2}(?:時(?!間)|:\d{2}))", lambda m: hm(m.group(1), 0, None), s)
    s = re.sub(r"(入[館場園室]は)([1-6])時(?!間)(?:(\d{1,2})分|(半))?(?=まで)", lambda m: m.group(1) + hm(m.group(2), m.group(3), m.group(4), True), s)  # 「入館は4時まで」は夕方
    s = re.sub(r"(?<![\d:/.])(\d{1,2})時(?!間|点|代)(?:(\d{1,2})分|(半))?", lambda m: hm(m.group(1), m.group(2), m.group(3)), s)
    s = re.sub(r"(?<=[月火水木金土日祝曜])(?=\d{1,2}:\d{2})", " ", s)
    s = re.sub(r"(\d{1,2}:\d{2})\s*[-−–ー]\s*(?=\d{1,2}:\d{2})", r"\1〜", s)
    return re.sub(r"(?<=:\d\d)・(?=\d{1,2}(?:[・〜]\d{1,2})*月)", "、", s)


def name(s, public=False):
    """名前：半角のかっこ・全角の英数字・続いた空白をそろえる。区や都の一覧の名前（public）は波線もそろえる"""
    s = "".join(unicodedata.normalize("NFKC", c) if "０" <= c <= "９" or "Ａ" <= c <= "Ｚ" or "ａ" <= c <= "ｚ" else c for c in s)
    s = paren(re.sub(r"[ 　]{2,}", " ", s))
    return re.sub(r"[~～]", "〜", s) if public else s


def text(s, hours=False):
    """区や都の一覧から来た文の、記号と時刻の書き方をそろえる"""
    if not isinstance(s, str) or not s:
        return s
    s = re.sub(r"(?<=\S)[~～](?=\S)|(?<=\S) [~～] (?=\S)", "〜", s)
    s = paren(s)
    s = re.sub(r"(?<=[" + JP + r"）」』】])\s*:\s*(?!//)", "：", s)
    s = re.sub(r"(?<=[" + JP + r"）」』])!(?=[" + JP + r"\s「『（、。]|$)", "！", s)
    s = re.sub(r"(?<=[" + JP + r"）」』])\?(?=[" + JP + r"\s「『（、。]|$)", "？", s)
    s = re.sub(r"([！？])、", r"\1", s)
    s = re.sub(r"・{3}(?=[。、]|$)|\.{3}(?=[。、]|$)", "…", s)
    s = re.sub(r"(?<=…)[。、]+", "。", s)
    s = re.sub(r"(?<=[" + JP + r"）])\s+(?=[のとはがをにへで](?![" + JP + r"]{0,3}\s))", "", s)  # 「（1855） の際に」
    s = re.sub(r"(?<=\d)\s+(?=年|[月日枚基体本歳](?![\s\d]))", "", s)  # 「寛政2 年」（「マンスリー4 月8,580円」はそのまま）
    s = re.sub(r"(?<=[年月）])\s+(?=\d+[年月日])", "", s)
    s = re.sub(r"(?<=\d)\s*[~～]\s*(?=\d)", "〜", s)
    s = re.sub(r"。?\s*Twitter:@\w+", "", s)
    s = re.sub(r"^[\s■◆●○※]+", "", s)
    s = re.sub(r"[\s。、]*[■◆●]\s*", "。", s)
    if hours:
        s = clock(s)
    s = re.sub(r"\s+(?=[、。，）」』】])|(?<=[、。（「『【])[ \t]+", "", s)
    s = re.sub(r"。[、。]+|、。", "。", s)
    s = re.sub(r"、{2,}", "、", s)
    return s.strip(" 、")


LAB = r"(?:開館日?時間?|開園時間|開苑時間|開室時間|営業時間|受付時間|参拝時間|公開時間|利用時間)"


def access(s):
    """行き方の文：つながっている2つの行き方の間に「、」を入れる"""
    line = r"(?:東急|JR|京王|小田急|西武|東武|都営|東京メトロ|京成|国際興業|井の頭|バス[「：]|三軒茶屋|(?!徒歩)[^\s、。（）]{1,8}駅より)"
    s = re.sub(r"(徒歩約?\d+分(?:〜\d+分)?(?:（(?!\d）)[^（）]*）)?|下車(?:すぐ)?|直結|（所要\d+分）)\s*(?=" + line + ")", r"\1、", s)
    s = re.sub(r"(?<=\S)\s*(?=（[2-9]）)", "、", s) if s.startswith("（1）") else s
    return s


def hours(s):
    """時間・休みの文：同じ時刻をくり返している所を1つにまとめる"""
    s = re.sub(r"定休日[\s：]*無し?(?=$|[、。])", "定休日なし", text(s, True))
    s = re.sub(r"^毎日。" + LAB + r"[：\s]*(?=\d)", "毎日 ", s)
    s = re.sub(r"^毎日。定休日\s*なし", "毎日（定休日なし）", s)
    p = [x for x in s.split("。") if x]
    if len(p) < 2:
        return s
    m = re.match(r"^(.*?)(\d{1,2}:\d{2}〜\d{1,2}:\d{2})$", p[0])
    if not m:
        return s
    span = m.group(2)
    q = re.match(r"^" + LAB + r"?[：\s]*" + re.escape(span) + r"(.*)$", p[1])
    if q:
        rest = q.group(1).strip()
        if rest.startswith("（"):
            p[0] += rest
            p.pop(1)
        elif rest:
            p[1] = rest.lstrip("、 ")
        else:
            p.pop(1)
    return "。".join(p)
