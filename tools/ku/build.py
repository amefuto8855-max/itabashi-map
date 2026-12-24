"""22区のオープンデータ（fetch.py が取った元データ）から、地図の「暮らす」に入れる施設を選んで ku.json を作る。

  python build.py <元データのフォルダ> <地図のフォルダ（idx.json・d/ があるところ）> <出力 ku.json> [--need-geo] [--addr=<addr.tsv.gz>]

- 使うデータセット：公共施設一覧・都市公園・都立公園一覧・スポーツ施設一覧・公立図書館情報・子育て施設一覧（自治体標準オープンデータセット）と、
  区が別に出している公園・児童遊園・児童館・集会施設などの一覧
- 名前（と、種別・カテゴリ・POIコードの列）から、公園・遊び場・緑地・区民農園、体育館・プール、グラウンド・コート、図書館、
  児童館、区民ひろば・子育てひろば、高齢者向けの施設、集会施設、ホール、生涯学習センター、区役所・出張所・保健所に分ける。
  学校・保育園・学童・福祉施設・駐輪場・倉庫・消防などは入れない
- 位置はデータの緯度・経度。ないものは住所を国土地理院の住所検索で調べた位置（geo.json。fetch.py --geo が作る）。号まで合わないときは、
  国土交通省「位置参照情報」（addr-src ブランチの addr.tsv.gz）の街区の代表点
- 同じ区の中で同じ施設が何回も出てくるときは1つにまとめ、地図にすでにある施設（名前が同じか似ていて近いもの）は足さない
- 区のデータの誤り（古い測地系の座標、行がずれた座標、見出しの行、区の外の保養施設など）は、下の OLD_DATUM・POSFIX・FIX で直す
--need-geo：座標がない施設の住所を need_geo.json に書き出す
"""
import collections
import csv
import datetime
import glob
import hashlib
import io
import json
import math
import os
import re
import sys
import unicodedata

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "addr"))
import isj  # noqa: E402
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "split"))
import clean  # noqa: E402

RAW, MAP, OUT = sys.argv[1:4]
TOWNS = clean.Towns(os.path.join(MAP, "zip.json"))
NEED_GEO = "--need-geo" in sys.argv
ADDR_P = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--addr=")), "")
ADDR = isj.Addr(ADDR_P) if ADDR_P and os.path.exists(ADDR_P) else None
TODAY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()
WARDS = ["千代田区", "中央区", "港区", "新宿区", "文京区", "台東区", "墨田区", "江東区", "品川区", "目黒区", "大田区", "世田谷区", "渋谷区",
         "中野区", "杉並区", "豊島区", "北区", "荒川区", "練馬区", "足立区", "葛飾区", "江戸川区"]

# データセットの名前 → 使い方（std：公共施設一覧、park：公園の一覧、sport、library、kids、misc：名前で分ける）
USE = [
    (re.compile(r"公共施設一覧$|公共施設情報$|^公共施設$"), "std"),
    (re.compile(r"都市公園・都立公園一覧|区内の公園一覧|^区立公園$|^都立公園$|区内の児童遊園一覧|^児童遊園$|区立公園・児童遊園・遊び場一覧|ふれあい広場"), "park"),
    (re.compile(r"スポーツ施設一覧|^スポーツ施設$|区立プール|その他のスポーツ施設|多目的広場|屋外プール"), "sport"),
    (re.compile(r"公立図書館情報|^図書館$|^区立図書館$|^図書館一覧$"), "library"),
    (re.compile(r"子育て施設一覧|^児童館$|児童館・こどもクラブ|児童館等一覧|地域子育て支援拠点|児童センター一覧|子ども家庭支援センター"), "kids"),
    (re.compile(r"^集会施設$|区民館・公会堂|生涯学習施設|区役所、分庁舎|^区民農園$|文化・スポーツ施設"), "misc"),
]
# 新宿区の「GIF_施設一覧」（公共施設情報と同じ施設）と、資源回収箱・AED・避難所などを置いている施設の一覧（施設の一覧ではない）
NOT_USE = re.compile(r"幼稚園、保育園|施設情報\(|GIF|資源|回収|小型家電|AED|避難|防災")

# POIコード（自治体標準オープンデータセット）→ 分ける手がかりの言葉
POI = {"1003": "公園", "1512": "図書館", "1110": "体育館", "1106": "運動場", "1403": "児童館", "1305": "集会所", "1309": "集会所", "1304": "区役所",
       "1302": "区役所", "1511": "文化センター", "1402": "保育", "1404": "学童", "1503": "学校", "1504": "学校", "1501": "幼稚園", "3732": "駐輪",
       "3731": "駐車", "1006": "防災", "1409": "通所", "1407": "福祉事務所", "1405": "保育"}

R = lambda p: re.compile(p, re.M)  # 「$」は名前の行の終わり（名前と種別の列を改行でつないで調べる）
EXCL = R(r"\+[A-Z]\d|特設窓口|ストックヤード|セレモニー|職員会館|区長室|プレハブ|パークセンター|フィールドハウス|わんぱくクラブ|幼児グループ|口腔保健|総合相談|ナーサリー|すくすくルーム|出張所Felice|"
         r"更衣室|小学校|中学校|高校|高等学校|学校|学園|幼稚園|保育|こども園|子ども園|学童|ねりっこ|放課後|キッズクラブ|こどもクラブ|子どもクラブ|倉庫|備蓄|防災|"
         r"避難|駐輪|駐車|自転車|清掃|リサイクル|資源|ごみ|作業所|授産|グループホーム|ホーム$|デイサービス|デイホーム|通所|在宅|包括支援|障害|障がい|"
         r"就労|福祉事務所|特別養護|老人ホーム|ケアハウス|病院|診療|急病|消防|警察|交番|寮|住宅|公舎|宿舎|水防|ポンプ|排水|下水|処理場|霊園|墓地|斎場|"
         r"火葬|保養|臨海学園|臨海学校|林間学園|林間学校|ロッジ|山荘|移動|巡回|書庫|車庫|機械|変電|トイレ|便所|喫煙|案内板|掲示板|看板|橋$|水門|樋門|閘門|ポスト|"
         r"(?<!子育て)(?<!図書サービス)ステーション$|"
         r"相談室|教育センター|教育相談|研究所|試験所|検査|動物愛護|動物病院|動物管理|ペット|犬|自動車|バス|船着場|発着場|乗船場|係留|貸しボート|ボート場|公園出張所|土木|工事|"
         r"道路管理|道路事務|議会|国道|"
         r"法務局|税務署|年金事務所|ハローワーク|職業安定所|裁判所|検察|郵便局|事務室|サービスセンター|管理棟|案内所|\(旧\)|（旧）|^旧")
GOV = R(r"総合支所(?!区民集会所)|区役所|区庁舎|総合庁舎|本庁舎|分庁舎|区民事務所|特別出張所|出張所|地域事務所|行政サービス|区民サービスコーナー|保健所|保健センター|"
        r"保健相談所|健康センター|健康福祉センター|地域活動センター$|まちづくりセンター")
WEAK_EXCL = R(r"事務所|管理所|詰所|作業場|事業所|研修所|機械室|ポンプ所|分館倉庫|資材|置場")
GREEN = ("1", "1-1", ["施設の種類:緑地", "時間・天候:屋外"])
RULES = [
    (R(r"図書館|図書室|図書サービス|図書コーナー|図書文化館|ライブラリ"), ("3", "", ["施設の種類:図書館", "時間・天候:屋内"])),
    (R(r"児童館|児童センター|子どもセンター|こどもセンター|こども館|子ども館|ジャンプ|ティーンズ|中高生センター|中高生プラザ|児童高齢者交流プラザ|ふれあい館"),
     ("4", "4-1", ["施設の種類:児童館", "時間・天候:屋内"])),
    (R(r"子育てひろば|子育て広場|親子ひろば|子どもひろば|こどもひろば|子供ひろば|子ども家庭支援センター|子育て支援センター|子育てプラザ|子育て応援プラザ|子ども・子育てプラザ|ひろば館|区民ひろば|すくすく|ぴよぴよ|児童ひろば|子育てステーション|ひろば室"),
     ("4", "4-1", ["施設の種類:地域の交流施設", "時間・天候:屋内"])),
    (R(r"敬老館|いこいの家|憩いの家|老人福祉センター|高齢者センター|高齢者会館|シニア|ことぶき|老人憩|ゆうゆう"),
     ("4", "4-2", ["施設の種類:高齢者向けの施設", "時間・天候:屋内"])),
    (R(r"野球場|テニス|庭球場|グラウンド|グランド|球技場|競技場|スポーツ広場|多目的広場|運動広場|運動場|陸上|ゲートボール|フットサル|サッカー場|屋外プール|公園水泳場|少年広場|"
       r"ソフトボール|ラグビー|庭球|スケートボード|スタジアム|ビーチバレー|スポーツ場$|(?:公園|広場)スポーツ施設"),
     ("2", "2-2", ["施設の種類:運動場", "時間・天候:屋外"])),
    (R(r"体育館|スポーツセンター|スポーツ会館|スポーツプラザ|スポーツ・コミュニティ|スポーツ健康|スポーツ交流|スポーツハウス|武道館|武道場|プール|トレーニング|屋内運動|弓道場|相撲場|スポーツ施設"),
     ("2", "2-1", ["施設の種類:体育館", "時間・天候:屋内"])),
    (R(r"区民農園|市民農園|ふれあい農園|体験農園|農業体験"), ("8", "8-3", ["施設の種類:区民農園", "時間・天候:屋外"])),
    (R(r"児童遊園|遊び場|ちびっこ|プレーパーク|冒険遊び|ボール遊び|わんぱく|こども広場|子ども広場|児童広場|遊園$"),
     ("1", "1-2", ["施設の種類:遊び場", "時間・天候:屋外"])),
    (R(r"公園"), ("1", "1-1", ["施設の種類:公園", "時間・天候:屋外"])),
    (R(r"緑地|緑道|庭園|親水|の森|森$|林$|せせらぎ|水辺|ビオトープ|広場$|ひろば$|花壇|プロムナード|遊歩道|ガーデン$|の庭$"), GREEN),
    (R(r"公会堂|ホール|文化センター|文化会館|芸術劇場|劇場|音楽堂|芸術文化|文化創造|演芸場|文化芸術"),
     ("8", "8-1", ["施設の種類:ホール", "時間・天候:屋内"])),
    (R(r"生涯学習|社会教育|学習センター|女性センター|男女平等|男女共同参画|勤労福祉会館|勤労者|産業会館|区民大学|学習館"),
     ("8", "8-2", ["施設の種類:生涯学習センター", "時間・天候:屋内"])),
    (R(r"区民センター|地域センター|区民会館|区民館|集会所|集会室|会議室|コミュニティ|会館|地区センター|区民活動センター|ふれあいの家|交流館|"
       r"交流センター|ふれあいセンター|協働|ボランティアセンター|社会福祉会館|区民集会|地域集会|いきいきプラザ|ふれあいプラザ|福祉館$|地域交流室"),
     ("8", "8-1", ["施設の種類:集会所", "時間・天候:屋内"])),
]
GOV_RULE = ("8", "8-4", ["施設の種類:区役所・出張所", "時間・天候:屋内"])
# 名前の「〜の森」「〜広場」などは、施設の種類がはっきりしない（「ゆいの森あらかわ」は図書館）。
# 名前でこれだけに当たったときは、データの分類の列（種別・カテゴリなど）で決まる種類を先に使う
NEW_SUBS = {"8-4": "区役所・出張所・保健所"}
FAMILY = {"1": "park", "2": "sport", "3": "library", "4-1": "kids", "4-2": "senior", "8-1": "meeting", "8-2": "meeting", "8-3": "park", "8-4": "gov"}


# ---- 区のデータの誤りの直し ----
# 座標が古い測地系（日本測地系）のままのデータセット。目印の施設の座標が古い値のままのときだけ、今の測地系に直す（区が直したあとは何もしない）
OLD_DATUM = {"t131237d3100000006": ("区役所本庁舎", (35.703611, 139.871582))}
# 座標の誤り（区, 名前）→ 正しい位置。"ad" は住所から出す
#   新宿区の公園の一覧は、漱石公園から榎町公園までの座標が1行ずつずれている（ずらすと、どれも住所の街区と4〜75mで合う）
POSFIX = {
    ("新宿区", "漱石公園"): (35.70394, 139.725449), ("新宿区", "早稲田公園"): (35.704814, 139.723509), ("新宿区", "仲之公園"): (35.69403, 139.722904),
    ("新宿区", "もとまち公園"): (35.680829, 139.724281), ("新宿区", "山伏公園"): (35.69968, 139.731108), ("新宿区", "榎町公園"): "ad",
    ("新宿区", "荒井山公園"): "ad", ("新宿区", "落合公園"): "ad", ("新宿区", "淀橋せせらぎ公園"): "ad",
    ("江東区", "大島九丁目すくすく公園"): "ad", ("江東区", "潮見しぶさわ公園"): "ad", ("江東区", "北砂小名木川児童遊園"): "ad",
    ("江戸川区", "スポーツセンター"): "ad", ("目黒区", "駒場公園"): "ad", ("大田区", "池上図書館"): "ad",
    ("港区", "三田図書館"): "ad",  # 座標が前の場所（芝5-28）のまま
    ("葛飾区", "白鳥児童館"): "ad", ("文京区", "音羽地域活動センター"): "ad", ("荒川区", "町屋区民事務所"): "ad",
    ("渋谷区", "代々木深町小公園"): (35.669548, 139.69053),
    # 公園の一覧に座標がない区（千代田区・荒川区・練馬区・葛飾区など）は、同じ区の公衆トイレの一覧（CC BY 4.0）にある、その公園の座標を使う
    ("練馬区", "石神井松の風文化公園・庭球場"): (35.73932, 139.59408),
    ("葛飾区", "小菅万葉公園"): (35.75742, 139.81341), ("葛飾区", "間栗公園"): (35.71786, 139.85072), ("葛飾区", "高砂南公園"): (35.74668, 139.87314),
    ("葛飾区", "東新小岩一丁目公園"): (35.72185, 139.86174), ("荒川区", "三河島公園"): (35.74218, 139.78766), ("世田谷区", "大蔵第二運動公園"): (35.63148, 139.61473),
    ("千代田区", "東郷元帥記念公園"): (35.690547, 139.740795), ("千代田区", "佐久間公園"): (35.697644, 139.778263), ("千代田区", "神田児童公園"): (35.692411, 139.767924),
    ("千代田区", "和泉公園"): (35.698826, 139.778366), ("千代田区", "淡路公園"): (35.696366, 139.767495), ("千代田区", "神保町愛全公園"): (35.696708, 139.756546),
    ("千代田区", "清水谷公園"): (35.680922, 139.73591), ("墨田区", "梅若公園"): (35.733814, 139.816426), ("荒川区", "リバーハープ公園"): (35.736365, 139.803872),
    ("荒川区", "瑞光橋公園"): (35.733904, 139.808414), ("荒川区", "日暮里南公園"): (35.726775, 139.776867), ("荒川区", "西日暮里公園"): (35.73134, 139.766676),
    ("荒川区", "町屋六丁目児童遊園"): (35.751775, 139.782947),
    ("練馬区", "田柄川緑道"): (35.764469, 139.653306),
    ("葛飾区", "お花茶屋公園"): (35.748974, 139.840644), ("葛飾区", "堀切水辺公園"): (35.740692, 139.825986), ("葛飾区", "堀切菖蒲園"): (35.742622, 139.825825),
    ("葛飾区", "葛飾にいじゅくみらい公園"): (35.770431, 139.862181), ("葛飾区", "東新小岩二丁目かがやき公園"): (35.724732, 139.868235),
    ("葛飾区", "渋江公園"): (35.735947, 139.843054), ("葛飾区", "砂原第二公園"): (35.763287, 139.838207), ("葛飾区", "新小岩公園"): (35.716127, 139.854746),
    ("葛飾区", "西水元水辺の公園"): (35.787886, 139.846408), ("葛飾区", "青戸平和公園"): (35.7491, 139.851974), ("葛飾区", "奥戸スポーツセンター公園"): (35.737574, 139.86223),
    ("江戸川区", "水辺のスポーツガーデン"): (35.6922, 139.9131),  # 住所は「東篠崎2-3先」の河川敷。地理院地図で、旧江戸川の河川敷の広場のところ
    ("新宿区", "東新宿保健センター"): (35.69916, 139.7092),  # 2つの一覧で128mずれている。住所の街区に合う方
    ("葛飾区", "奥戸総合スポーツセンター体育館"): (35.737574, 139.86223), ("葛飾区", "奥戸総合スポーツセンター温水プール館"): (35.740851, 139.863714),  # 公共施設の一覧の位置
}
# スポーツ施設の一覧の位置が、住所の町丁目・街区の代表点だけの区。同じ施設が公共施設の一覧にもあれば、そちらの位置を使う
COARSE_SPORT = {"墨田区"}
T_KIDS, T_LIB = ["施設の種類:児童館", "時間・天候:屋内"], ["施設の種類:図書館", "時間・天候:屋内"]
# 施設ごとの直し（区, データの名前）→ None は入れない。n は名前、r は分類、ad は住所
FIX = {
    ("江戸川区", "子ども未来館(篠崎子ども図書館)"): {"n": "子ども未来館", "r": ("4", "4-1", T_KIDS)},
    ("台東区", "すこやかとしょしつ"): {"r": ("3", "", T_LIB)},
    ("台東区", "池波正太郎記念文庫"): None,  # 出かけるの観光スポットにある
    ("荒川区", "荒川区立ゆいの森あらかわ図書館"): None, ("荒川区", "荒川区立ゆいの森あらかわ"): None, ("荒川区", "ゆいの森あらかわ"): None,  # 荒川区立中央図書館（ゆいの森あらかわ内）と同じ
    ("練馬区", "石神井公園ふるさと文化館"): None, ("練馬区", "石神井公園ふるさと文化館分室"): None, ("練馬区", "こどもの森緑地"): None, ("練馬区", "こどもの森"): None,  # 地図にある
    ("品川区", "しながわ区民公園 プール"): None,  # しながわ区民公園屋外プールと同じ
    ("品川区", "文化センター"): None,  # 住所のない、まとめの行
    ("新宿区", "四谷保健センター/女性の健康支援センター"): None, ("新宿区", "四谷保健センター (集会室専用)"): None,  # 同じ施設が3行ある
    ("新宿区", "四谷保健センター 女性の健康支援センター"): {"n": "四谷保健センター（女性の健康支援センター）"},
    ("新宿区", "新宿区立鶴巻図書館"): {"ad": "早稲田鶴巻町521"},  # 図書館の一覧の住所は町名が抜けている（公共施設の一覧は早稲田鶴巻町521）
    ("豊島区", "上池袋第1まちづくりセンター"): None, ("豊島区", "上池袋第2まちづくりセンター"): None,  # 再開発・まちづくりの相談の事務所
    ("豊島区", "東池袋4・5丁目まちづくりセンター"): None, ("豊島区", "染井まちづくりセンター"): None,
    ("葛飾区", "勤労福祉会館卓球室"): {"n": "勤労福祉会館（卓球室・練習室）", "r": ("2", "2-1", ["施設の種類:体育館", "時間・天候:屋内"])},
    ("葛飾区", "勤労福祉会館練習室"): None,
    ("葛飾区", "奥戸総合スポーツセンター(体育館・陸上競技場)"): None, ("葛飾区", "奥戸総合スポーツセンター(温水プール館・エイトホール)"): None,  # スポーツ施設の一覧に、建物ごとにある
    ("葛飾区", "水元スポーツセンター公園子ども動物広場(ポニースクールかつしか)"): {
        "n": "水元スポーツセンター公園子ども動物広場（ポニースクールかつしか）", "r": ("6", "", ["目的:動物や植物を見る", "施設の種類:動物園", "子連れ:子連れ向け", "時間・天候:屋外"])},
    ("墨田区", "文花テニスコート"): {"ad": "文花1-19-12"},  # スポーツ施設の一覧の住所（1-32-9）は、公共施設一覧・座標と合わない
    ("江東区", "江東区立白河一丁目公園"): {"ad": "白河1-5-4"},
    ("世田谷区", "岡本公園民家園"): None, ("世田谷区", "次大夫堀公園民家園"): None,  # 出かけるの場所にある
    ("港区", "郷土歴史館"): None, ("港区", "みなと科学館"): None, ("港区", "伝統文化交流館"): None,  # 出かけるの場所にある（下の2つは tools/split/add.json）
    ("港区", "松ヶ丘児童遊園"): {"ad": "高輪1丁目"},  # 一覧に住所がない。座標は高輪一丁目11番のところ
    ("港区", "子育てひろばあっぴぃ麻布"): {"ad": "六本木5-12-24 港区立麻布図書館1階"},
    ("港区", "みなとふれあい館"): {"r": ("8", "8-1", ["施設の種類:集会所", "時間・天候:屋内"])},
    ("港区", "介護予防総合センター(ラクっちゃ)"): {"r": ("4", "4-2", ["施設の種類:高齢者向けの施設", "時間・天候:屋内"])},
    ("港区", "健康増進センター(ヘルシーナ)"): {"r": ("2", "2-1", ["施設の種類:体育館", "時間・天候:屋内"])},
    ("杉並区", "永福図書館"): {"ad": "永福3-51-17"},  # 一覧の「3-51-7」は書きまちがい（公共施設一覧・国立国会図書館の台帳は 3-51-17）
    ("墨田区", "横川出張所"): {"ad": "横川5-10-1 111室"},  # 一覧は「10-1111室」と、番地と部屋の番号がつながっている
    ("墨田区", "文花出張所"): {"ad": "文花1-32-1 102室"},
    ("荒川区", "南千住駅前ふれあい館"): {"ad": "南千住7-1-1-208"},
    # 公共施設一覧（2026-11-20）は住所を「江戸川2-35-6」とするが、座標は図書館の一覧・無料Wi-Fiの一覧の「江戸川2-26-1」と同じ場所
    ("江戸川区", "東部図書館"): {"ad": "江戸川2-26-1"},
    ("文京区", "白山五丁目児童遊園"): {"ad": "白山5丁目"},  # 一覧の番地は、別の場所の第二児童遊園と同じ
    ("江戸川区", "江戸川サッカー場"): {"ad": "上篠崎1丁目"}, ("江戸川区", "江戸川少年サッカー場"): {"ad": "上篠崎1丁目"},
    ("品川区", "荏原健康センター"): {"ad": "荏原2-9-6"},  # 公共施設の一覧は移転前の住所
}
# 区の名前を付けないと、どこの施設かわからない名前（検索や一覧で区別できるように、「江戸川区スポーツセンター」のように区の名前を付ける）
GENERIC = re.compile(
    r"(総合)?(体育館|スポーツセンター|スポーツ会館|運動場|武道館)|中央体育館|区民センター(体育館)?|弓道場|(区民|少年)運動場|陸上競技場|スポーツ広場|"
    r"(総合|観光)?文化センター|生涯学習センター(分館)?|学習館|(男女平等|男女共同参画)(推進)?センター|産業会館|勤労福祉会館(（.*）)?|総合区民センター|"
    r"(保健|健康)センター|(総合|本|分|第[一二三四五])庁舎(\(.*\))?|シニアセンター|シニア活動支援センター|子ども家庭支援センター|子ども交流センター|文化会館|"
    r"ボランティアセンター|地域交流室|地域集会室|区民会館|スポーツランド|中小企業センター")


def nf(s):
    # \ue062 は、葛飾区の一覧で「葛」（点が2つの字体）に使われている外字
    return unicodedata.normalize("NFKC", str(s if s is not None else "")).replace("\ue062", "葛").replace("　", " ").strip()


def read_rows(p):
    ext = p.lower().rsplit(".", 1)[-1]
    rows = []
    if open(p, "rb").read(4) == b"PK\x03\x04":
        ext = "xlsx"  # 名前は .csv でも中身がExcelのファイル
    if ext == "csv":
        b = open(p, "rb").read()
        t = None
        for enc in ("utf-8-sig", "cp932", "utf-16"):
            try:
                t = b.decode(enc)
                break
            except UnicodeDecodeError:
                pass
        if t is None:
            t = b.decode("utf-8", "replace")
        if t.lstrip().lower().startswith(("<!doctype", "<html")):
            return [], []
        rows = list(csv.reader(io.StringIO(t, newline="")))
    elif ext == "xlsx":
        import openpyxl
        with open(p, "rb") as fx:
            wb = openpyxl.load_workbook(io.BytesIO(fx.read()), read_only=True, data_only=True)
        ws = wb.worksheets[0]
        rows = [["" if v is None else str(v) for v in r] for r in ws.iter_rows(values_only=True)]
    elif ext == "xls":
        import xlrd
        ws = xlrd.open_workbook(p).sheet_by_index(0)
        rows = [[str(c.value) for c in ws.row(i)] for i in range(ws.nrows)]
    rows = [[nf(c) for c in r] for r in rows]
    for i, r in enumerate(rows[:15]):
        r = [re.sub(r"\s+", "", c) if len(c) <= 12 else c for c in r]  # 見出しの「名  称」などの空白をのぞく
        rows[i] = r
        if any(re.fullmatch(r"(名称|施設名|施設名称|名前|公園名|館名)", c) for c in r):
            return r, [x for x in rows[i + 1:] if any(x)]
        if "地方公共団体名" in r and "所在地_連結表記" in r:
            return r, [x for x in rows[i + 1:] if any(x)]
    return (rows[0] if rows else []), [x for x in rows[1:] if any(x)]


def col(h, *names):
    for n in names:
        if n in h:
            return h.index(n)
    return None


def cell(r, i):
    return r[i].strip() if i is not None and i < len(r) else ""


def num(s):
    try:
        v = float(str(s).replace(",", ""))
        return v if math.isfinite(v) else None
    except ValueError:
        return None


def meters(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 6371000 * 2 * math.asin(math.sqrt(h))


STATUS_NOTE = re.compile(r"\s*[(（](休館中|休止中|工事中|閉館)[)）]")


def remark(v, day):
    """備考や説明の欄に、今の状態だけが短く書いてあるもの（「休園中」「一時閉鎖中」「区分所有・一時移転中」「改築工事中」）を読む。

    返すのは（地図の状態, お知らせの文）。いつの一覧かを文に入れる（区の一覧は、更新が年に数回のため）"""
    v = nf(v).strip(" 。")
    if not v or len(v) > 24:
        return None
    m0 = re.match(r"(\d{4})-(\d{2})", day or "")
    head = "区の一覧" + ("（%s年%d月）" % (m0.group(1), int(m0.group(2))) if m0 else "") + "では、"
    m = re.fullmatch(r"(?:現在|一時)?\s*(休園中|休館中|休止中|休場中|閉鎖中|閉園中)", v)
    if m:
        return m.group(1), head + ("一時" if v.startswith("一時") else "") + m.group(1) + "です。行く前に、公式ページなどで確かめてください。"
    if re.search(r"(^|・)一時移転中$", v):
        return "一時移転中", head + "一時移転中です。今の場所は、行く前に公式ページで確かめてください。"
    m = re.fullmatch(r"(?:大規模)?((?:改築|改修|建て?替え?)工事中)", v)
    if m:
        return "", head + m.group(1) + "です。行く前に、公式ページなどで確かめてください。"
    return None


# ---- 港区の公共施設情報（t131032d0000000014）：分類ごとに12のファイルに分かれていて、名前の列は「ページタイトル」。
#      開館時間・休業日・電車・説明の列があるので、地図の説明にも使う ----
MINATO = "t131032d0000000014"
MINATO_FILES = re.compile(r"区役所|健康・福祉|学校教育|公園|図書館|区民センター|複合施設")
MINATO_NG = re.compile(r"喫煙|橋梁|斎場|ハイツ|学校教育$|病児|児童相談所|関係機関")
LABELS = ["時間", "休み", "最寄駅"]


def mn_text(v):
    """開館時間・休業日の書き方をそろえる（「月曜から土曜　午前9時から午後9時30分」→「月〜土曜 9:00〜21:30」）"""
    s = unicodedata.normalize("NFKC", v or "").replace("\r", "").replace("･", "・").replace("~", "〜").replace("～", "〜")
    s = re.sub(r"[(]", "（", s)
    s = re.sub(r"[)]", "）", s)

    def clock(m):
        h, mi = int(m.group(2)), int(m.group(3) or 0)
        if m.group(1) == "午後" and h < 12:
            h += 12
        return "%d:%02d" % (h, mi)
    s = s.replace("正午", "12:00")
    s = re.sub(r"(?:(午前|午後)\s*)?(\d{1,2})時(?:(\d{1,2})分)?", clock, s)
    s = re.sub(r"(\d{1,2})月(\d{1,2})日", r"\1/\2", s)
    s = re.sub(r"(?<=\d)\s*(?:から|〜)\s*(?=\d)", "〜", s)
    s = re.sub(r"(?<=[\d曜日])まで", "", s)
    s = re.sub(r"([月火水木金土日])曜日?\s*(?:から|〜)\s*([月火水木金土日])曜日?", r"\1〜\2曜", s)
    s = re.sub(r"([月火水木金土日])曜日", r"\1曜", s)
    s = re.sub(r"毎月(?=第)|毎週(?=[月火水木金土日]曜)", "", s)
    s = re.sub(r"(?<=[曜日）0-9])\s*:\s*(?=\d)(?!\d\d(?!:))", " ", s)
    return s


def mn_hours(v):
    s = re.sub(r"^\s*(?:利用時間|開館時間)\s*[:は]?\s*", "", mn_text(v))
    if re.search(r"■|乳幼児|小学生|予約|臨時開館|新型", s):
        s = re.sub(r"ただし、?利用予約が無い場合、?閉館時間は(\d+:\d+)です。?", r"（予約がないときは\1まで）", s)
        if re.search(r"■|乳幼児|小学生|新型|臨時開館|・あっぴぃ", s):
            return ""
    out = []
    for x in s.split("\n"):
        x = re.sub(r"^開館時間は|です。?$|に?開館$", "", x.strip()).strip(" 、。")
        x = re.sub(r"^毎日(?=\d)", "毎日 ", x)
        if not x or x.startswith("※"):
            continue
        if re.fullmatch(r"(?:\d+:\d+〜\d+:\d+、?)+を除く", x) and out:
            out[-1] += "（" + x + "）"
        elif x.startswith("（") and out:
            out[-1] += x
        elif out and not re.search(r"\d:\d\d", out[-1]):
            out[-1] += " " + x  # 「火曜〜土曜」の次の行に時刻
        else:
            out.append(x)
    s = "、".join(out)
    s = re.sub(r"(\d+:\d\d〜\d+:\d\d)、(?=\d+:\d\d〜\d+:\d\d(?!を除く))(?![^（]*）)", r"\1・", s)  # 昼休みをはさむ2つの時間
    s = re.sub(r"(曜|祝日|休日|12/28)\s*[:：]?\s*(?=\d+:\d\d)", r"\1 ", s)
    s = re.sub(r"(?<=\d)\s*〜\s*(?=\d)", "〜", s).replace("曜、祝日 ", "曜・祝日 ")
    return s if re.match(r"^(?:[月火水木金土日]|毎日|\d|第)", s) and re.search(r"\d+:\d\d〜\d+:\d\d", s) and len(s) <= 120 else ""


def mn_closed(v):
    s = mn_text(v).split("※令和")[0]
    s = re.sub(r"^\s*休館日\s*:?\s*", "", s)
    out = []
    for x in [y for z in re.split(r"\n|(?=※)", s) for y in ([z] if z.strip().startswith("※") else re.split("、", z))]:
        x = x.strip(" 　・、。")
        x = re.sub(r"^その他、?", "", x)
        if not x:
            continue
        if re.search(r"臨時休館", x):
            x = "臨時休館日" if re.search(r"することが|する場合が|あり$|^臨時休館日$", x) else x.lstrip("※")
        if x.startswith("※"):
            continue
        x = re.sub(r"年末年始\s*(?=\d)", "年末年始（", x)
        if "（" in x and "）" not in x:
            x += "）"
        x = re.sub(r"^(1[12]/\d+〜1/\d+)$", r"年末年始（\1）", x)
        x = re.sub(r"及び(1[12]/\d+〜1/\d+)$", r"、年末年始（\1）", x)
        x = re.sub(r"は休み$", "", x)
        x = re.sub(r"^臨時休館日（(第\d[月火水木金土日]曜)）$", r"\1", x)
        x = re.sub(r"^館内整理日（(?:原則として)?(第\d[月火水木金土日]曜)）$", r"\1（館内整理日）", x)
        x = re.sub(r"国民の祝日(?:に関する法律に定める休日)?", "祝日", x)
        if x not in out and not (x == "臨時休館日" and any(y.startswith("臨時休館日") for y in out)):
            out.append(x)
    s = "、".join(out).replace("祝日・年末年始", "祝日、年末年始")
    return s if s and len(s) <= 140 else ""


def mn_access(v):
    """「･地下鉄三田線･浅草線⏎三田駅A9番出口徒歩1分」→「地下鉄三田線・浅草線「三田」A9番出口 徒歩1分」。読みにくい行は使わない"""
    s = unicodedata.normalize("NFKC", v or "").replace("\r", "").replace("･", "・")
    buf, out = "", []
    for x in s.split("\n"):
        x = re.sub(r"^\s*(?:[・■]|\d+\.|電車:)\s*", "", x).strip().replace("線:", "線")
        if re.search(r"バス", x):
            break
        if x in ("", "地下鉄", "JR", "東京メトロ"):
            buf = x if x else ""
            continue
        buf += x
        m = re.search(r"徒歩約?(\d+)分", buf)
        if not m:
            continue
        g = re.match(r"^(.*?(?:線|ゆりかもめ|モノレール))\s*「?([^\s「」・線、]+?)駅」?\s*(?:下車)?(.*?)\s*(?:下車)?(?:より|から)?徒歩約?\d+分", buf)
        ex = re.sub(r"[(]", "（", re.sub(r"[)]", "）", g.group(3))).strip("、・ ") if g else ""
        if g and "駅" not in ex and len(ex) <= 14:
            out.append(re.sub(r"、\s*", "・", g.group(1)) + "「" + g.group(2) + "」" + (ex + " " if ex else "") + "徒歩" + m.group(1) + "分")
        buf = ""
    return "／".join(out[:3])


def mn_lead(d, park):
    """紹介文・施設の概要から、場所の説明になる文を1〜2つ取る（管理運営・面積・遊具の数の行は使わない）"""
    for k in ("紹介文", "施設の概要"):
        for q in re.split(r"[\r\n]+", unicodedata.normalize("NFKC", d.get(k) or "").replace("･", "・")):
            q = q.strip()
            if len(q) < 24 or "。" not in q or re.search(r"指定管理|ホームページ|関連リンク|お知らせ|予約|料金|:|※|詳しく|竣工|ご覧|お待ち|貸付|トイレは|利用登録", q):
                continue
            t = ""
            for z in re.findall(r"[^。]+。", q):
                if t and len(t) + len(z) > 130:
                    break
                t += z
            if 20 <= len(t) <= 190:
                return t
    return ""


def clean_name(n):
    n = nf(n)
    n = re.sub(r"\s*(※.*)$", "", n)
    n = re.sub(r"\s*[(（]複合施設[)）]", "", n)
    n = re.sub(r"\s+", " ", n)
    return n.strip(" ・")


def key(n, ward=""):
    """名前を比べる形（区立・都立・区の名前、括弧の中、空白をのぞく）"""
    s = nf(n)
    s = re.sub(r"[(（\[［].*?[)）\]］]", "", s)
    s = re.sub(r"^(東京都)?(" + "|".join(WARDS + ["板橋区"]) + r")?(立)?", "", s)
    s = re.sub(r"^(区立|都立|国営)", "", s)
    s = re.sub(r"[\s・･\-‐ー－]", "", s)
    for a, b in (("ヶ", "ケ"), ("ヵ", "ケ"), ("之", "の"), ("あらかわ遊園", "荒川遊園")):
        s = s.replace(a, b)
    return s


MOVED = re.compile(r"※\s*令和\s*(\d+)年\s*(\d+)月\s*(\d+)日\s*(?:に|から|より)\s*(.+?)に移転(?:予定)?")
PREFS = re.compile(r"^(北海道|京都府|大阪府|(?!東京都)[^\d]{2,3}県)")


POSFIX = {(w, key(n)): v for (w, n), v in POSFIX.items()}


def addr_key(a):
    """住所を比べる形（「西葛西4丁目2-20」と「西葛西4-2-20」を同じにする。建物の名前は外す）"""
    a = re.sub(r"([一二三四五六七八九十]+)丁目", lambda m: str(isj.kan(m.group(1)) or m.group(1)) + "丁目", nf(a))
    a = re.sub(r"(?<=\d)(丁目|番地?の?|号)(?=\d)", "-", re.sub(r"\s", "", a))
    m = re.match(r"^\D+\d+(-\d+)*", a)
    return m.group(0) if m else a


def full_addr(a, ward):
    a = nf(a)
    m = MOVED.search(a)  # 「〜※令和8年5月7日から荏原2-9-6に移転」：移転の日を過ぎていれば新しい住所、まだなら前の住所
    if m:
        day = "%04d-%02d-%02d" % (2018 + int(m.group(1)), int(m.group(2)), int(m.group(3)))
        a = m.group(4) if day <= TODAY else a[:m.start()]
        a = re.sub(r"\((.+?)\)$", r" \1", a)
    a = re.sub(r"\s*※.*$", "", a)
    a = re.sub(r"[－‐−―ｰ]", "-", a)
    a = re.sub(r"\s+", "", a)
    a = re.split(r"[、,，]", a)[0]
    if not re.search(r"\w", a) or a in ("所在地", "住所"):
        return ""
    if PREFS.match(a):
        return None  # 都外の施設（保養所・河川敷の運動場など）
    a = re.sub(r"^(東京都)?(" + re.escape(ward) + r")\2", r"\1\2", a)
    if not a.startswith("東京都"):
        a = ("東京都" + a) if a.startswith(ward) else ("東京都" + ward + a)
    return a


def show_addr(a, ward, loc):
    """地図に書く住所（建物の名前の前の空白や、2つめ以降の町も残す）。書き方のそろえ方は tools/split/clean.py"""
    a = re.sub(r"\s*[\r\n]+\s*", "・", (a or "").strip()).replace("ニ丁目", "二丁目")  # 片仮名の「ニ」
    a = re.sub(r"[ \u3000\t]+", " ", unicodedata.normalize("NFKC", a))
    m = MOVED.search(a)
    if m:
        day = "%04d-%02d-%02d" % (2018 + int(m.group(1)), int(m.group(2)), int(m.group(3)))
        a = re.sub(r"\((.+?)\)$", r" \1", m.group(4)) if day <= TODAY else a[:m.start()]
    a = re.sub(r"\s*※.*$", "", a).strip(" ・、,")
    a = re.sub(r"\s*[,，、]\s*・?", "、", a)
    if not re.search(r"\w", a) or a in ("所在地", "住所"):
        return ""
    if loc != ward and loc in a:
        a = a[a.index(loc):]
    return clean.addr(re.sub(r"^(東京都)?(" + re.escape(ward) + r")\2", r"\2", a), loc, TOWNS)


def town_of(addr, ward):
    m = re.match(r"^(?:東京都)?" + re.escape(ward) + r"(.+?)(?:[0-9]|[一二三四五六七八九十]+丁目|$)", addr or "")
    t = m.group(1) if m else ""
    t = re.sub(r"(大字|字)", "", t)
    return t or (ward + "内")


def by_rules(text):
    return next((res for rx, res in RULES if rx.search(text)), None)


def by_name(name):
    """名前で決まる種類。括弧の前を先に見る（「玉川区民会館(玉川せせらぎホール)」は区民会館）。
    公園の名前が付いた建物（「石神井公園区民交流センター」など）は、公園・緑地にしない"""
    main = re.sub(r"[(（].*$", "", name).strip() or name
    if re.search(r"(館|センター|ホール|会議室|集会室|集会所|スペース)$", main):
        r = next((res for rx, res in RULES if res[0] != "1" and rx.search(main)), None)
        if r and r[1] == "8-1" and re.search(r"[(（][^)）]*ホール[)）]$", name):
            return by_rules("ホール")  # 「砧区民会館(成城ホール)」
        if r:
            return r
    return by_rules(main) or by_rules(name)


def by_extra(extra):
    """分類の列で決まる種類。いくつもの種類に当たる分類（品川区の「文化・スポーツ施設・公園」など）は使わない"""
    if not extra.strip():
        return None
    hit = {res[0] for rx, res in RULES if rx.search(extra)}
    return by_rules(extra) if len(hit) == 1 else None


def classify(name, extra, kind):
    text = name + "\n" + extra
    if EXCL.search(text):
        return None
    if GOV.search(name) and not re.search(r"スポーツ|体育|図書", name):
        return GOV_RULE
    if WEAK_EXCL.search(name):
        return None
    if kind == "library" and not re.search(r"図書館|図書室|図書|ライブラリ|としょしつ", text):
        return ("3", "", ["施設の種類:図書館", "時間・天候:屋内", "+図書館"])
    # 名前で決まる種類を先に使う（分類の列は区ごとにまとめ方が違い、公園を「文化・スポーツ施設・公園」とする区もある）。
    # ただし、スポーツ施設の一覧で分類が運動の施設のもの（「〜公園運動広場」「〜スポーツ・コミュニティプラザ」）は、分類に従う
    n, e = by_name(name), by_extra(extra)
    if kind == "sport" and e and e[0] == "2":
        return e
    if n and n is not GREEN:
        return n
    if e:
        return e
    if n:
        return n
    if kind == "park":
        return ("1", "1-1", ["施設の種類:公園", "時間・天候:屋外"])
    if kind == "sport":
        return ("2", "2-1", ["施設の種類:体育館", "時間・天候:屋内"])
    return None


def geo_level(title):
    """国土地理院の住所検索で見つかった住所の細かさ：3＝号（建物）、2＝番（街区）、1＝丁目、0＝町や区まで"""
    t = nf(title)
    return 3 if re.search(r"番(地)?[\d-]+号?$", t) else 2 if re.search(r"番(地)?$", t) else 1 if t.endswith("丁目") else 0


def load_existing():
    idx = json.load(open(os.path.join(MAP, "idx.json"), encoding="utf-8"))
    old_ids = set()
    if os.path.exists(OUT):
        old_ids = {o["i"] for o in json.load(open(OUT, encoding="utf-8")).get("items", [])}
    ex = []
    for p in glob.glob(os.path.join(MAP, "d", "*.json")):
        for o in json.load(open(p, encoding="utf-8")).get("items", []):
            # この一覧（ku.json）から入った施設（id が ku- で始まる）は、地図にもとからある施設として比べない
            if o["i"] in old_ids or str(o["i"]).startswith("ku-") or not isinstance(o.get("y"), (int, float)):
                continue
            c = str(o["c"])
            fam = FAMILY.get(o.get("s") or "") or FAMILY.get(c)
            if fam:
                ex.append((fam, key(o["n"]), (o["y"], o["x"]), o["n"]))
    return idx, ex


def same(a, b, d):
    """名前（比べる形）が同じか、片方がもう片方を含み、近くにある"""
    if not a or not b:
        return False
    if a == b:
        return d <= 600
    s, l = sorted((a, b), key=len)
    return len(s) >= 3 and s in l and d <= 250


def block(a):
    """住所の街区まで（「東京都世田谷区砧6-10-3」→「世田谷区砧6-10」）"""
    a = re.sub(r"^東京都", "", addr_key(a))
    m = re.match(r"^\D+\d+-\d+", a)
    return m.group(0) if m else a


def dup(o, k):
    """同じ区の一覧の中で、同じ施設か。名前が同じなら600m以内か同じ住所。片方の名前がもう片方を含むだけのとき
    （山野公園と西山野公園、東立石地区センターと別館、平和の森公園とアーチェリー場）は、街区まで同じ住所で40m以内にあって、
    分類も同じときだけ同じ施設とみる"""
    d = meters(o["pos"], k["pos"])
    if o["key"] == k["key"]:
        return d <= 600 or addr_key(o["addr"]) == addr_key(k["addr"])
    if not same(o["key"], k["key"], d) or d > 40 or o["s"] != k["s"] or block(o["addr"]) != block(k["addr"]):
        return False
    return not re.search(r"(フィールドアスレチック|アーチェリー場|キャンプ場|民家園|テラス|分室|分館|別館|屋外プール)$", max(o["name"], k["name"], key=len))


def main():
    ds = json.load(open(os.path.join(RAW, "datasets.json"), encoding="utf-8"))
    geo = {}
    gp = os.path.join(RAW, "geo.json")
    if os.path.exists(gp):
        geo = json.load(open(gp, encoding="utf-8"))
    area = json.load(open(os.path.join(MAP, "area.json"), encoding="utf-8"))["a"]
    stats = collections.Counter()
    srcs, rows_out, need = [], [], set()
    notes = {}  # 備考に書いてある、今の状態（区・名前ごと）
    info = {}  # 開館時間・休業日・説明（港区）
    for d in ds:
        ward = d.get("muni")
        if ward not in WARDS:
            continue
        kind = next((k for rx, k in USE if rx.search(d.get("title") or "")), None)
        if not kind or NOT_USE.search(d.get("title") or ""):
            continue
        b = area.get(ward, {}).get("b")
        box = (b[0] - 0.01, b[1] - 0.012, b[2] + 0.01, b[3] + 0.012) if b else None
        files = [f for f in d.get("files", []) if f["format"] == "csv" and f["bytes"] < 20_000_000] or \
                [f for f in d.get("files", []) if f["bytes"] < 20_000_000]
        seen_file = False
        mn = d.get("name") == MINATO
        for f in ([f for f in files if MINATO_FILES.search(f.get("name") or "")] if mn else files[:1]):
            try:
                h, rows = read_rows(os.path.join(RAW, f["file"]))
            except Exception as e:  # noqa: BLE001
                print("読めません", ward, d["title"], f["file"], repr(e)[:120])
                continue
            ni = col(h, "名称", "施設名", "施設名称", "公園名", "名前", "館名", "ページタイトル")
            if ni is None and "地方公共団体名" in h:
                ni = h.index("地方公共団体名") + 1
            ai = col(h, "所在地_連結表記", "所在地_連結標記", "住所", "所在地", "施設所在地")
            la, lo = col(h, "緯度", "Y", "lat", "LAT"), col(h, "経度", "X", "lon", "lng", "LON")
            ex_cols = [i for i in (col(h, "種別"), col(h, "カテゴリ"), col(h, "分類"), col(h, "施設分類"), col(h, "種類")) if i is not None]
            pi, ui = col(h, "POIコード"), col(h, "URL", "ファイルパス")
            if mn:
                ex_cols = [i for i in (col(h, "第2分類"),) if i is not None]
                kind = "park" if "公園" in (f.get("name") or "") else "std"
            rem_cols = [i for i, c in enumerate(h) if re.search(r"備考|説明|特記|概要|紹介", c) and not re.search(r"英|連絡先|カナ", c)]
            if ni is None:
                print("名前の列がありません", ward, d["title"], [re.sub(r"[^\w・]", "", c)[:12] for c in h[:8]])
                continue
            seen_file = True
            if not any(s[0] == d["title"] and s[3] == ward for s in srcs):
                srcs.append([d["title"], d.get("page") or "", (d.get("modified") or TODAY)[:10], ward, d.get("license") or "", "ku"])
            si = next(i for i, s in enumerate(srcs) if s[0] == d["title"] and s[3] == ward)
            # 古い測地系のままの座標かどうか（目印の施設の座標で見分ける）
            old = OLD_DATUM.get(d.get("name") or "")
            old = bool(old) and any(clean_name(cell(r, ni)) == old[0] and meters((num(cell(r, la)) or 0, num(cell(r, lo)) or 0), old[1]) < 30 for r in rows)
            if old:
                print("座標を、古い測地系から今の測地系に直します", ward, d["title"])
            for r in rows:
                if cell(r, ni) == h[ni] or re.fullmatch(r"(名称|施設名|施設名称|公園名|館名)", cell(r, ni)):
                    continue  # 見出しがもう1行ある（大田区の公園の一覧）
                if mn and (re.match(r"Ver\d", cell(r, ni)) or MINATO_NG.search(cell(r, ex_cols[0]) if ex_cols else "")):
                    continue  # 最後の行の「Ver20261111」と、喫煙所・橋・斎場など
                name = clean_name(cell(r, ni))
                # 名前に付いた「(休館中)」などは、名前から外して、地図の状態（休館中の印）にする
                st = ""
                m_st = STATUS_NOTE.search(name)
                if m_st:
                    st = m_st.group(1)
                    name = (name[:m_st.start()] + name[m_st.end():]).strip()
                if not name or len(name) < 2:
                    continue
                fx = FIX.get((ward, name), 0)
                if fx is None:
                    stats["直しの表で入れない"] += 1
                    continue
                fx = fx or {}
                if ward == "港区" and kind == "sport":
                    name = re.sub(r"[(（].*$", "", name).strip() or name  # 「青山運動場(庭球場)」：場所は1つ
                extra = " ".join(cell(r, i) for i in ex_cols)
                if mn:
                    name = name.replace("~", "〜")
                    if "子育て関連施設" in extra:
                        extra = ""  # 保育施設も同じ分類に入っているので、名前だけで分ける
                poi = re.sub(r"[^0-9]", "", cell(r, pi))[:4]
                if poi in POI:
                    extra += " " + POI[poi]
                res = fx.get("r") or classify(name, extra, kind)
                name = fx.get("n") or name
                stats["行"] += 1
                if not res:
                    stats["入れない"] += 1
                    continue
                c, s, tags = res
                if "+図書館" in tags:
                    tags = [t for t in tags if t != "+図書館"]
                    name += "図書館"
                addr = full_addr(fx.get("ad") or cell(r, ai), ward)
                if addr is None:
                    stats["都の外"] += 1
                    continue
                y, x = num(cell(r, la)), num(cell(r, lo))
                if y and x and y > 100 and x < 100:
                    y, x = x, y
                pos, how, lv = None, "", 3
                kname = key(name, ward)
                if mn:
                    v = dict(zip(h, r))
                    sp = [[k, t] for k, t in enumerate((mn_hours(v.get("開館時間")), mn_closed(v.get("休業日")), mn_access(v.get("電車")))) if t]
                    info[(ward, kname)] = {"sp": sp, "ld": mn_lead(v, kind == "park"), "u": cell(r, ui)}
                for i in rem_cols:
                    q = remark(cell(r, i), d.get("modified") or "")
                    if q:
                        notes[(ward, kname)] = q
                pf = POSFIX.get((ward, kname))
                if isinstance(pf, tuple):
                    pos, how = pf, "data"
                elif y and x and 35.4 < y < 36.0 and 139.3 < x < 140.2 and pf != "ad":
                    pos, how = (y, x), "data"
                    if old:
                        pos = (y - 0.00010695 * y + 0.000017464 * x + 0.0046017, x - 0.000046038 * y - 0.000083043 * x + 0.010040)
                elif addr:
                    g = geo.get(addr)
                    if g and ward in (g[2] if len(g) > 2 else ward):
                        pos, how, lv = (g[0], g[1]), "geo", geo_level(g[2] if len(g) > 2 else "")
                    else:
                        need.add(addr)
                    if not pos or lv < 3:
                        # 号まで合わないとき：位置参照情報の街区の代表点
                        q = ADDR.find(addr, ward) if ADDR else None
                        ql = {"b": 2, "c": 1, "t": 0}[q[1]] if q else -1
                        if q and (not pos or ql > lv or ql == lv == 0) and (ql or q[2] < 1000):
                            pos, how, lv = q[0], "isj", ql
                        elif pos and lv == 0:
                            pos = None  # 区や広い町の中心にしか置けないもの
                if not pos:
                    stats["位置がない"] += 1
                    continue
                if box and not (box[0] <= pos[0] <= box[2] and box[1] <= pos[1] <= box[3]):
                    stats["区の外"] += 1
                    continue
                url = cell(r, ui)
                rows_out.append({"ward": ward, "name": name, "st": st, "c": c, "s": s, "tags": tags, "addr": addr, "raw": fx.get("ad") or cell(r, ai), "pos": pos, "how": how, "lv": lv, "lq": si,
                                 "url": url if url.startswith("http") else "", "kind": kind, "key": kname})
        if not seen_file:
            stats["読めないデータセット"] += 1

    if NEED_GEO:
        with open(os.path.join(RAW, "need_geo.json"), "w", encoding="utf-8") as f:
            json.dump(sorted(need), f, ensure_ascii=False, indent=0)
        print("座標がない施設の住所", len(need))
        # 1回目（住所を調べる前）は、調べる住所を書き出すだけにする。ku.json は住所を調べたあとの2回目で作る
        return

    std = {(o["ward"], o["key"]): o for o in rows_out if o["kind"] == "std" and o["how"] == "data"}
    for o in rows_out:
        k = std.get((o["ward"], o["key"])) if o["ward"] in COARSE_SPORT and o["kind"] == "sport" else None
        if k:
            o["pos"] = k["pos"]
            if "地先" in o["addr"]:
                o["addr"], o["raw"] = k["addr"], k["raw"]
            stats["公共施設の一覧の位置を使う"] += 1
        # 専用の一覧に座標がなく、住所検索で決めたもの：公共施設の一覧に同じ施設の座標があれば、そちらを使う
        # （敷地が広いと、住所検索の位置は敷地の角になる。千歳温水プール・大蔵第二運動場など）
        elif o["how"] in ("geo", "isj"):
            k = std.get((o["ward"], o["key"]))
            # 住所の番地が違うときは、移転などでどちらかが古いので使わない（奥沢図書館）
            if k and POSFIX.get((o["ward"], o["key"])) != "ad" and meters(o["pos"], k["pos"]) < 700 and (not k["addr"] or block(k["addr"]) == block(o["addr"])):
                print("公共施設の一覧の座標を使う", o["ward"], o["name"], o["addr"], round(meters(o["pos"], k["pos"])))
                o["pos"], o["how"], o["lv"] = k["pos"], "data", 3
                stats["公共施設の一覧の座標を使う"] += 1

    # 同じ区の中の重複：同じ分類のまとまりで、名前が同じか似ていて近いもの。データの位置があるもの・専用の一覧のものを残す
    rank = {"library": 0, "sport": 1, "kids": 2, "park": 3, "misc": 4, "std": 5}
    rows_out.sort(key=lambda o: (o["ward"], rank[o["kind"]], 0 if o["how"] == "data" else 1))
    kept, by = [], collections.defaultdict(list)
    for o in rows_out:
        fam = FAMILY.get(o["s"]) or FAMILY.get(o["c"])
        o["fam"] = fam
        tw = next((k for k in by[(o["ward"], fam)] if dup(o, k)), None)
        if tw:
            stats["区の中で重複"] += 1
            if o["key"] != tw["key"]:
                print("同じ施設とみた", o["ward"], o["name"], "→", tw["name"], o["addr"])
                tw.setdefault("aka", [])
                if o["name"] not in tw["aka"] and not re.search(r"[+=:]|仮", o["name"]):
                    tw["aka"].append(o["name"])
            continue
        by[(o["ward"], fam)].append(o)
        kept.append(o)

    # 区の境にある施設は、両方の区の一覧に載っていることがある（妙正寺川公園運動広場など）。同じ名前で100m以内なら1つにする
    kept2, seen = [], collections.defaultdict(list)
    for o in kept:
        tw = next((k for k in seen[(o["fam"], o["key"])] if meters(o["pos"], k["pos"]) <= 100), None)
        if tw:
            stats["隣の区と重複"] += 1
            q = info.get((o["ward"], o["key"]))
            if q and not info.get((tw["ward"], tw["key"])):
                info[(tw["ward"], tw["key"])] = q  # 説明がある方の区の説明を使う（東八ツ山公園）
            continue
        seen[(o["fam"], o["key"])].append(o)
        kept2.append(o)
    kept = kept2

    # 同じ区で、同じ名前の施設が別の分類で同じ場所に2つあるとき（荏原文化センター：集会施設とプール）は1つにする。
    # 名前で決まる分類と同じ方を残す（どちらも同じでなければ、先の方）
    kept3 = []
    for o in kept:
        j = next((i for i, k in enumerate(kept3) if k["ward"] == o["ward"] and k["key"] == o["key"] and meters(o["pos"], k["pos"]) <= 80), None)
        if j is None:
            kept3.append(o)
            continue
        stats["同じ場所に別の分類で重複"] += 1
        n = by_rules(o["name"])
        if n and (n[0], n[1]) == (o["c"], o["s"]) and (n[0], n[1]) != (kept3[j]["c"], kept3[j]["s"]):
            kept3[j] = o
    kept = kept3

    idx, ex = load_existing()
    grid = collections.defaultdict(list)
    for fam, k, p, n in ex:
        grid[(fam, round(p[0] * 100), round(p[1] * 80))].append((k, p, n))
    final = []
    for o in kept:
        gy, gx = round(o["pos"][0] * 100), round(o["pos"][1] * 80)
        hit = None
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                for k, p, n in grid.get((o["fam"], gy + dy, gx + dx), []):
                    if same(o["key"], k, meters(o["pos"], p)):
                        hit = n
                        break
        if hit:
            stats["地図にある"] += 1
            continue
        final.append(o)

    # 区の外にある施設（荒川区が足立区に持つ野球場、目黒区が世田谷区に持つ区民農園など）は、場所のある区に入れる
    for o in final:
        o["loc"] = next((w for w in WARDS if w != o["ward"] and re.match(r"(東京都)?(" + re.escape(o["ward"]) + ")?" + w, o["addr"] or "")), o["ward"])
        if o["loc"] != o["ward"]:
            o["addr"] = "東京都" + o["addr"][o["addr"].index(o["loc"]):]
            print("区の外にある施設", o["ward"], o["name"], o["addr"])
    wards = sorted({o["loc"] for o in final}, key=WARDS.index)
    tags, items = [], []

    def ti(t):
        if t not in tags:
            tags.append(t)
        return tags.index(t)

    # 出かけるの観光スポットと同じ場所（名前が同じで600m以内）の施設には、その観光スポットの ID を付ける（dk）。
    # 地図は、目的別と検索では観光スポットの方だけを出す（暮らすの地図には、この施設を出す）
    kk_by = collections.defaultdict(list)
    for p in glob.glob(os.path.join(MAP, "d", "*.json")):
        for k in json.load(open(p, encoding="utf-8")).get("items", []):
            if str(k["i"]).startswith("kk") and isinstance(k.get("y"), (int, float)):
                kk_by[key(k["n"])].append((k["i"], (k["y"], k["x"])))

    for o in final:
        hid = hashlib.sha1((o["ward"] + "|" + o["key"].replace("荒川遊園", "あらかわ遊園") + "|" + o["c"] + o["s"]).encode("utf-8")).hexdigest()[:10]
        f = 64 | (0 if o["how"] == "data" else {3: 0, 2: 1 | 128, 0: 1 | 8}.get(o["lv"], 1))
        if GENERIC.fullmatch(re.sub(r"^区役所", "", o["name"])) and not o["name"].startswith(o["ward"]):
            # 「スポーツセンター」「本庁舎」だけでは、どこの施設かわからない
            o["name"] = o["ward"] + ("役所" if "庁舎" in o["name"] and not o["name"].startswith("区役所") else "") + re.sub(r"^区(?=役所)", "", o["name"])
        x = {"i": "ku-" + hid, "c": o["c"], "s": o["s"], "n": o["name"], "t": town_of(o["addr"], o["loc"]), "a": wards.index(o["loc"]),
             "ad": re.sub(r"^東京都", "", o["addr"]) or o["loc"], "y": round(o["pos"][0], 6), "x": round(o["pos"][1], 6), "f": f,
             "_raw": o["raw"], "_w": o["ward"], "tg": [ti(t) for t in o["tags"]], "lq": o["lq"], "gq": (o["name"] + " " + re.sub(r"^東京都", "", o["addr"] or o["ward"])).strip()}
        if not x["s"]:
            del x["s"]
        if o["how"] in ("geo", "isj"):
            x["pq"] = {"geo": "gsi"}.get(o["how"], o["how"])  # 位置のもと（地図の説明に書く）
        if o["url"]:
            x["u"] = o["url"]
        if o.get("st"):
            x["st"] = o["st"]
        if o.get("aka"):
            x["k"] = " ".join(o["aka"])  # 1つにまとめた施設の、もう片方の名前でも検索できるようにする
        q = info.get((o["ward"], o["key"]))
        if q:
            if q["sp"]:
                x["sp"] = q["sp"]
            if q["ld"]:
                x["ld"] = q["ld"]
            if q["u"].startswith("http"):
                x["u"] = q["u"]
        q = notes.get((o["ward"], o["key"]))
        if q:
            if q[0] and not x.get("st"):
                x["st"] = q[0]
            x["no"] = [q[1]]
            stats["備考に今の状態が書いてある"] += 1
            print("備考に書いてある状態", o["ward"], o["name"], q[1])
        tw = sorted((meters(o["pos"], kp), kid) for kid, kp in kk_by.get(o["key"], []) if meters(o["pos"], kp) <= 600)
        if tw and (o["ward"], o["name"]) != ("墨田区", "隅田公園"):  # 観光スポットの隅田公園は台東区側。川の向こうの墨田区側は別に出す
            x["dk"] = tw[0][1]
            stats["出かけると同じ場所"] += 1
        items.append(x)
    ids = collections.Counter(x["i"] for x in items)
    for x in items:
        if ids[x["i"]] > 1:
            x["i"] += "-" + hashlib.sha1((x["ad"] + str(x["y"])).encode("utf-8")).hexdigest()[:4]
        # 地図に書く住所にする（ID は、上の書き方の住所から作ったまま変えない）
        raw = x.pop("_raw")
        x["ad"] = show_addr(raw, x.pop("_w"), wards[x["a"]]) or x["ad"]
        x["gq"] = (x["n"] + " " + x["ad"]).strip()
    items.sort(key=lambda o: (o["a"], o["c"], o.get("s", ""), o["t"], o["n"]))
    out = {"v": 1, "made": TODAY, "areas": wards, "cats": {}, "subs": NEW_SUBS, "labels": LABELS, "tags": tags, "src": srcs, "items": items}
    with open(OUT, "w", encoding="utf-8") as fo:
        json.dump(out, fo, ensure_ascii=False, separators=(",", ":"))
    cnt = collections.Counter((o["ward"], o["fam"]) for o in final)
    print("施設", len(items), dict(stats))
    print("分類ごと", dict(collections.Counter(o["fam"] for o in final)))
    print("区ごと", {w: sum(v for (ww, _), v in cnt.items() if ww == w) for w in wards})


if __name__ == "__main__":
    main()
