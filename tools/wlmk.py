# 目印：駅、区の施設、公園、病院など。位置は、地図のブログのデータと、街区の位置（住所）、駅は国土数値情報
import json,sys,pickle,re; sys.path.insert(0,'/home/claude/drive'); from load import loc
from shapely.geometry import Point
from shapely.strtree import STRtree
it={p['i']:p for p in json.load(open('/home/claude/machi-wt/d/13119.json'))['items']}; PA=pickle.load(open('pa.pkl','rb')); st=json.load(open('st.json')); B=pickle.load(open('b.pkl','rb')); G=[g for k,g,h in B]; T=STRtree(G); W=pickle.load(open('ward.pkl','rb')).buffer(260); old=json.load(open('../lmk.json'))
def ad(t,k): p=[q for q in PA if q[0]=='板橋区' and q[1]==t and q[2]==str(k)]; assert p,(t,k); return p[0][3],p[0][4]
L=[]
def add(n,pid,x,y,ic,sub,r): L.append([n,pid,round(x),round(y),7,ic,sub,r])
LN={'都営三田線':'都営三田線','東武東上線':'東武東上線','JR埼京線':'JR埼京線','東京メトロ有楽町線':'東京メトロ有楽町線','東京メトロ副都心線':'副都心線'}
EL={'志村三丁目','蓮根','西台','高島平','新高島平','西高島平','浮間舟渡'}
for n,v in st.items():
    x,y=v[0][1],v[0][2]; r=[LN[a] for a,_,_ in v if a in LN]
    if r and W.contains(Point(x,y)): add(n+'駅','',x,y,'eki','・'.join(r)+'の駅です。'+('ホームは高架の上にあります。' if n in EL else ''),0); L[-1][4]=15 if n in EL else 7
def pl(pid,n,ic,r=0):
    p=it[pid]; x,y=loc(p['y'],p['x']); add(n,pid,x,y,ic,'',r)
for a in (('12-w02','板橋区役所','gov',40),('12-w18','文化会館','hall',40),('12-w19','グリーンホール','hall',40),('12-w03','赤塚支所','gov',35),('8-1-15','高島平区民館','hall',35),('7-3-02','東京大仏','daibutsu'),('6-01','赤塚植物園','tree'),('5-01','区立美術館','muse',35),('5-02','郷土資料館','muse',35),('6-03','熱帯環境植物館','tree',35),('3-06','高島平図書館','book',35),('3-07','中央図書館','book',0),('1-1-07','城北中央公園','tree'),('6-02','こども動物園','zoo'),('5-05','教育科学館','muse',35),('7-4-n49db','志村一里塚','hist'),('1-1-05','加賀公園','tree'),('5-03','植村冒険館','muse',35),('2-1-02','小豆沢体育館','sport',45),('2-1-04','上板橋体育館','sport',40),('1-1-14','都立浮間公園','tree'),('1-1-13','荒川戸田橋緑地','tree'),('1-1-12','都立赤塚公園','tree'),('1-1-15','見次公園','tree'),('1-1-22','志村城山公園','tree'),('7-3-01','松月院','hist'),('7-4-nc0f5','縁切榎','hist'),('6-04','徳丸ヶ原公園','tree'),('7-4-ncf4d','東京家政大学','hall',0),('11-1-u82ed','ハッピーロード大山','shop'),('11-1-u904f','仲宿商店街','shop'),('lf-x728742b','さやの湯処','onsen')): pl(*a)
for n,pid in(('イオンスタイル板橋','8-m2542'),('イオンスタイル板橋前野町','5-c1c6a4c')): p=it[pid]; x,y=loc(p['y'],p['x']); add('イオン板橋' if '前野' not in n else 'イオンスタイル前野町','',x,y,'shop','板橋区'+('徳丸2-6-1' if '前野' not in n else '前野町4-21-22')+'にあります。',50)
for n,t,k,s in(('帝京大学病院','加賀二丁目',11,'帝京大学医学部附属病院です。板橋区加賀2-11-1にあります。'),('日大板橋病院','大谷口上町',30,'日本大学医学部附属板橋病院です。板橋区大谷口上町30-1にあります。'),('板橋中央総合病院','小豆沢二丁目',12,'板橋区小豆沢2-12-7にあります。')):
    c=[q for q in PA if q[0]=='板橋区' and q[1]==t]; print(n,len(c),[q[2] for q in c][:6]); add(n,'',*ad(t,k),'hosp',s,120 if '日大' in n else 80)
for q in old['in']:
    if q[0] in('健康長寿医療センター','豊島病院'): add(q[0],'',q[2],q[3],'hosp',q[6],50)
add('板橋JCT','',214,-63,'jct','首都高の5号池袋線と中央環状線が分かれる所です。',0); L[-1][4]=24
for l in L: # 高さは、目印の棟の高さ
    if l[7]:
        p=Point(l[2],l[3]); c=[j for j in T.query(p.buffer(l[7])) if G[j].distance(p)<l[7] and G[j].area>120]; j=max(c,key=lambda j:((G[j].contains(p)*1e6 if l[7]<70 else 0)+B[j][2]*G[j].area**.5)); h=B[j][2]; q=G[j].representative_point(); l[4]=round(h,1); l[2],l[3]=round(q.x),round(q.y); print(l[0],round(h,1),round(G[j].area),round(G[j].distance(p)),end=' | ')
json.dump({'in':L,'out':[q for q in old['out'] if q[0] in('サンシャイン60','スカイツリー','都庁','東京タワー','飛鳥山公園')],'ic':old['ic']},open('lmk.json','w'),ensure_ascii=False,separators=(',',':')); print(len(L)); print([(l[0],l[2],l[3]) for l in L])
