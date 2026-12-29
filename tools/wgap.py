import pickle,json,numpy as np,cv2,os,math,sys
sys.path.insert(0,'/home/claude/drive'); from load import loc
X0,X1,Y0,Y1=-8400,2500,-2600,6700; S=1.0; Wd,H=int((X1-X0)*S),int((Y1-Y0)*S); O=pickle.load(open('b.pkl','rb')); W=pickle.load(open('ward.pkl','rb'))
b=np.zeros((H,Wd),np.uint8); px=lambda r:np.round(np.array([[(x-X0)*S*16,(Y1-y)*S*16] for x,y in r])).astype(np.int32)
for k,g,h in O:
    if g.area<8: continue
    cv2.fillPoly(b,[px(g.exterior.coords)]+[px(i.coords) for i in g.interiors],255,shift=4)
d=cv2.distanceTransform((b==0).astype(np.uint8),cv2.DIST_L2,5)/S; np.savez_compressed('gap.npz',b=b,d=d.astype(np.float16))
T='/home/claude/machi-wt/tr/'; i=json.load(open(T+'i.json')); L=i['L']; RS={}
for f in os.listdir(T+'r'):
    j=json.load(open(T+'r/'+f))
    for s in j['g']:
        y,x=i['o'][0]+s[1],i['o'][1]+s[2]; pts=[(y,x)]
        for k in range(3,len(s)-1,2): y+=s[k]; x+=s[k+1]; pts.append((y,x))
        P=[loc(p[0]/1e5,p[1]/1e5) for p in pts]
        if any(X0<x<X1 and Y0<y<Y1 for x,y in P): RS.setdefault(L[s[0]][0],[]).append(P)
json.dump(RS,open('rs.json','w'),ensure_ascii=False); print({k:len(v) for k,v in RS.items()})
N=json.load(open(T+'net.json')); ix=[l[0] for l in N['L']]; ST={}
for li,si,a,c in N['P']:
    if ix[li] in RS:
        x,y=loc((N['o'][0]+a)/1e5,(N['o'][1]+c)/1e5)
        if X0<x<X1 and Y0<y<Y1: ST.setdefault(N['S'][si][0],[]).append([ix[li],round(x),round(y)])
json.dump(ST,open('st.json','w'),ensure_ascii=False); print(ST)
