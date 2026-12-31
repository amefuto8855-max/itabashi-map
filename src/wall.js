// 壁。素材（タイル・横板・塗り・金属板・コンクリート）と、窓・ベランダ・廊下・店先の奥行きを、点ごとの計算で描く。
// 奥行きは、目からの線を壁の穴の中までのばして、どの面（奥・横・床・天井）に当たるかで出す
import { ShaderMaterial, FrontSide } from 'three';
import { U, HEAD } from './mat.js';

const FN = `
varying vec2 vA; flat varying vec4 vW; flat varying vec3 vNN; varying vec3 vC; varying vec3 vP;
float bx(float x,float a,float b,float s){ return smoothstep(a-s,a+s,x)*(1.-smoothstep(b-s,b+s,x)); }
// 間隔 p・太さ w の線の、点の幅の中の割合。遠くでは平均の濃さになるので、ちらつかない
float pj(float x,float p,float w){ return floor(x/p)*w+min(mod(x,p),w); }
float ln(float x,float p,float w,float f){ return clamp((pj(x+f,p,w)-pj(x-f,p,w))/(2.*f),0.,1.); }
// 穴 r =（左, 下, 右, 上）、深さ D。戻り値：当たった所 xy、深さ z、面 w（0 奥、1 横、2 床、3 天井）
vec4 hole(vec2 p, vec4 r, float D, vec3 v){ vec2 s=v.xy/v.z; float tx=abs(s.x)<1e-4?1e3:((s.x>0.?r.z:r.x)-p.x)/s.x, ty=abs(s.y)<1e-4?1e3:((s.y>0.?r.w:r.y)-p.y)/s.y; float d=min(D,min(tx,ty)); d=max(d,0.); return vec4(p+s*d,d,d>=D?0.:tx<ty?1.:s.y>0.?3.:2.); }
// 壁の素材。m：0 小さいタイル、1 大きいタイル、2 塗り壁、3 横板、4 縦の金属板、5 れんが、6 コンクリート。nl = 光の向きへの傾きの直し
vec3 skin(float m, vec2 p, vec2 f, vec3 c, float sd, float H, inout float nl, vec3 l){
  float j=0.; float fm=max(f.x,f.y);
  if(m<.5){ float r=floor(p.y/.05), k=1.-smoothstep(.02,.07,fm); j=1.-(1.-ln(p.x,.10,.007,f.x))*(1.-ln(p.y,.05,.006,f.y)); c*=1.+(h21(vec2(floor(p.x/.10),r)+sd*57.)-.5)*.20*k; c*=1.-.24*j; }
  else if(m<1.5){ float r=floor(p.y/.30), k=1.-smoothstep(.10,.30,fm); float x=p.x+.30*mod(r,2.); j=1.-(1.-ln(x,.60,.010,f.x))*(1.-ln(p.y,.30,.010,f.y)); c*=1.+(h21(vec2(floor(x/.60),r)+sd*57.)-.5)*.10*k; c*=1.-.38*j; }
  else if(m<2.5){ float k=1.-smoothstep(.01,.05,fm); c*=1.+(vn(p*38.)-.5)*.16*k+(vn(p*7.)-.5)*.05; }
  else if(m<3.5){ float k=1.-smoothstep(.03,.10,fm); float t=fract(p.y/.152); j=ln(p.y,.152,.014,f.y); nl+=(.5-t)*.10*k*max(l.y,0.); c*=1.-.34*j; c*=1.-.30*ln(p.x+sd*3.,3.03,.012,f.x); c*=1.+(vn(vec2(p.x*3.,p.y*60.))-.5)*.05*k; }
  else if(m<4.5){ float k=1.-smoothstep(.06,.20,fm); float t=fract(p.x/.25); nl+=(smoothstep(.0,.25,t)-smoothstep(.45,.70,t)-.35)*.22*k*(l.x>0.?-1.:1.); c*=1.-.22*bx(t,.70,.98,.04)*k; c*=1.-.25*ln(p.y,4.2,.03,f.y); }
  else if(m<5.5){ float r=floor(p.y/.075), k=1.-smoothstep(.03,.10,fm); float x=p.x+.11*mod(r,2.); j=1.-(1.-ln(x,.22,.012,f.x))*(1.-ln(p.y,.075,.012,f.y)); c*=1.+(h21(vec2(floor(x/.22),r)+sd*57.)-.5)*.34*k; c=mix(c,vec3(.72,.69,.64),j*.55); }
  else { float k=1.-smoothstep(.02,.08,fm); j=1.-(1.-ln(p.x,1.8,.018,f.x))*(1.-ln(p.y,.9,.014,f.y)); c*=1.-.28*j; c*=1.+(vn(p*22.)-.5)*.10*k+(vn(p*1.7+sd*9.)-.5)*.12; }
  // 大きい色むらと、上から垂れた雨の跡、足もとのはね返り
  float a=vn(p*vec2(.30,.16)+sd*37.)-.5, s=vn(vec2(p.x*2.2+sd*83.,p.y*.13)), t=vn(vec2(p.x*7.+sd*41.,p.y*.30));
  float old=h11(sd*211.7); c*=1.+a*.11; c*=1.-(m>2.5&&m<3.5?.05:.07+.13*old*old)*smoothstep(.52,.92,s)*(.45+.55*t)*(.35+.65*exp((p.y-H)*.22)); c*=1.-.16*smoothstep(1.3,0.,p.y)*(.4+.6*vn(p*vec2(1.7,3.)+sd*11.));
  return c; }
// 窓に映るもの：低い所は向かいの街並み、上は空、下は道
vec3 refl(vec3 rd, vec3 n, float id){ vec3 r=reflect(rd,normalize(n+vec3(id-.5,(fract(id*7.)-.5)*1.2,fract(id*13.)-.5)*.022)); float e=r.y, az=atan(r.z,r.x)*7.+3., i=floor(az), sk=.05+.26*h11(i*3.7+2.); vec3 s=mix(vec3(.80,.86,.91),vec3(.36,.54,.78),smoothstep(0.,.75,e)), b=vec3(.40,.40,.40)*(.62+.75*h11(i*1.9))*(.86+.14*step(.5,fract(e*26.))); return e<0.?mix(b,vec3(.40,.41,.42),smoothstep(0.,-.22,e)):mix(b,s,smoothstep(sk,sk+.02,e)); }
// 引き違いの窓。q = 左下からの位置（m）、s = 幅と高さ、g = 枠の明るさ、sn = 日の当たり、am = まわりの明るさ
vec3 sash(vec2 q, vec2 s, vec2 f, float id, float g, float sn, float am, vec3 rd, vec3 n, inout vec3 em, float of){
  float fr=1.-bx(q.x,.045,s.x-.045,f.x)*bx(q.y,.05,s.y-.045,f.y); if(s.x>1.05) fr=max(fr,bx(q.x,s.x*.5-.035,s.x*.5+.035,f.x)); if(s.y>1.7&&g<.5) fr=max(fr,bx(q.y,.78,.83,f.y));
  float c1=h11(id*91.7), hf=q.x<s.x*.5?0.:1.; vec3 in1; float cu=0.; // 中：カーテン・障子・暗い部屋
  if(of>.5){ float dn=c1<.30?s.y:c1<.72?s.y*(.25+.5*h11(id*9.)):0.; cu=smoothstep(s.y-dn-f.y,s.y-dn+f.y,q.y)*step(.01,dn); in1=mix(mix(vec3(.13,.14,.15),vec3(.30,.30,.28),smoothstep(s.y*.35,s.y,q.y)),vec3(.56,.58,.58)*(1.-.22*ln(q.y,.05,.016,f.y)),cu); fr=max(1.-bx(q.x,.03,s.x-.03,f.x)*bx(q.y,.04,s.y-.04,f.y),0.); c1=.9; }
  else if(c1<.40){ cu=1.; in1=vec3(.78,.78,.75)*(.95+.05*sin(q.x*62.+2.*vn(q*vec2(2.,.4)))*(1.-smoothstep(.012,.04,f.x))); }
  else if(c1<.58){ float w=s.x*(.16+.20*h11(id*5.1)); cu=1.-bx(q.x,w,s.x-w,f.x+.02); vec3 k=c1<.46?vec3(.62,.55,.45):c1<.52?vec3(.45,.50,.52):vec3(.70,.66,.58); in1=mix(vec3(.12,.13,.14),k*(.90+.10*sin(q.x*52.)*(1.-smoothstep(.012,.045,f.x))),cu); }
  else if(c1<.64){ cu=1.; in1=vec3(.62,.63,.63)*(1.-.22*ln(q.y,.09,.02,f.y)); fr*=.4; } // 下ろしたシャッター
  else in1=mix(vec3(.13,.14,.15),vec3(.30,.30,.28),smoothstep(s.y*.3,s.y,q.y)*h11(id*3.3));
  in1*=EW(sn*.80*cu,am*(.55+.45*cu));
  float ndv=max(-dot(rd,n),0.), F=.07+.93*pow(1.-ndv,5.); if(c1>=.58&&c1<.64) F*=.08; vec3 rf=refl(rd,n,h11(id*17.+hf)); vec3 c=in1*(1.-F)*.84+rf*mix(F,1.,of>.5?.30:.21);
  float lit=step(h11(id*31.),.46); em+=vec3(1.,.80,.50)*lit*(1.-fr)*(.42+.42*h11(id*13.))*(c1<.40?.9:1.);
  vec3 fc=vec3(g)*EW(sn,am); return mix(c,fc,fr); }
`;
export const WDEF = {}; // スマホでは LITE（洗濯物・室外機などを省く）
export const wallMat = (d) => new ShaderMaterial({
  uniforms: U, side: FrontSide, defines: Object.assign(d, WDEF),
  vertexShader: `
  attribute vec2 a; attribute vec4 w; attribute vec3 c; attribute vec2 n2;
  varying vec2 vA; flat varying vec4 vW; flat varying vec3 vNN; varying vec3 vC; varying vec3 vP;
  void main(){ vA=a; vW=w; vC=c; vNN=vec3(n2.x,0.,n2.y); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + FN + `
  void main(){
    #ifdef CUT
    cut(vP);
    #endif
    float L=vW.x, H=vW.y, k=floor(vW.z+.5), sd=vW.w, bb=0.; if(k>19.5){ k-=20.; bb=1.; } bool shop=k>9.5; if(shop) k-=10.; // bb = 庇のある家
    vec3 N=vNN, T=vec3(N.z,0.,-N.x), rv=vP-cameraPosition; float dist=length(rv); vec3 rd=rv/dist, v=vec3(dot(rd,T),rd.y,max(-dot(rd,N),.04)), l=vec3(dot(uSun,T),uSun.y,dot(uSun,N));
    vec2 f=fwidth(vA)*.55+1e-4;
    float sh=l.z>0.?sunAt(vP+N*.55,0.):0., day=1.-uN, sn=max(l.z,0.)*sh*day, dir=1.+.10*dot(N.xz,uSe.xy), ao=aoAt(vP+N*1.8)*mix(.80,1.,smoothstep(0.,2.2,vA.y)), am=.80*dir*ao;
    // 階と区切り
    float g0=shop?3.6:0., par=k<1.5?(bb>.5?.12:.35):k>3.5&&k<4.5?.4:.65, hb=max(H-par-g0,.1), f0=k<1.5?2.75:k>2.5&&k<3.5?3.5:k>3.5&&k<4.5?4.4:2.9, nf=max(1.,floor(hb/f0+.42)), fh=hb/nf, y=vA.y-g0, fl=floor(y/fh);
    float s1=h11(sd*71.3), s2=h11(sd*37.7), s3=h11(sd*113.1), cw=k<.5?2.7:k<1.5?3.0:k<2.5?(s1<.42?3.5:6.0):k<3.5?3.3:k<4.5?6.5:k<5.5?(s1<.42?3.5:6.0):4.6, n=max(1.,floor(L/cw+.35)), w=L/n, cu=floor(vA.x/w); vec2 p=vec2(vA.x-cu*w,y-fl*fh);
    float id=h21(vec2(cu+sd*91.,fl+sd*37.)), ic=h11(cu*1.7+sd*53.); bool in0=y>0.&&fl<nf-.5&&L>1.5;
    float far=smoothstep(.16,.42,max(f.x*2./w,f.y*2./fh)); // 区切り1つが数点より小さくなったら、平均の色にする
    // 素材を選ぶ
    float m=k<1.5?(s1<.52?3.:s1<.80?2.:s1<.90?5.:4.):k<2.5||k>4.5?(s1<.62?0.:s1<.80?1.:2.):k<3.5?(s1<.45?1.:s1<.75?0.:6.):(s1<.75?4.:6.);
    vec3 col=vC, em=vec3(0.); float nl=0.; vec3 c0=skin(m,vA,f,col,sd,H,nl,l);
    if(k<1.5){ float b=1.-smoothstep(.34-f.y,.34+f.y,vA.y); c0=mix(c0,vec3(.60,.59,.57)*(.9+.2*vn(vA*5.)),b*(shop?0.:1.)); } // 基礎
    vec3 c=c0*EW(max(sn+nl*sh*day,0.),am);
    float gm=s2<.45?.80:s2<.70?.42:s2<.86?.16:.62; // サッシの色
    if(in0&&far<.995){
      vec3 d=c; 
      if(k>1.5&&k<2.5||k>4.5&&k<5.5||k>.5&&k<1.5&&fl>.5&&fl<1.5&&s3<.62&&w>2.4&&ic<.72){ // ベランダ・外廊下
        bool co=k>4.5; float D=co?1.5:k<1.5?.95:1.35, sl=k<1.5?.30:.24, rh=co?1.18:1.10, rt=k<1.5?(s2<.55?0.:2.):floor(s2*3.99); vec4 r=vec4(k<1.5?.18:.09,0.,w-(k<1.5?.18:.09),fh-sl);
        if(co&&rt>.5&&rt<1.5) rt=2.; if(rt>2.5) rt=(p.x>w*.27&&p.x<w*.73)?1.:0.;
        float op=bx(p.x,r.x,r.z,f.x)*(1.-smoothstep(r.w-f.y,r.w+f.y,p.y));
        vec4 h=hole(clamp(p,r.xy+.001,r.zw-.001),r,D,v); vec2 q=h.xy; float dd=h.z;
        vec2 e=q+l.xy/max(l.z,.04)*dd; float si=l.z>.02?sn*bx(e.x,r.x,r.z,.05)*(1.-smoothstep(r.w-.05,r.w+.05,e.y))*(rt<.5?smoothstep(rh-.05,rh+.05,e.y):rt<1.5?mix(.45,1.,smoothstep(rh-.05,rh+.05,e.y)):rt<2.5?mix(.78,1.,smoothstep(rh-.05,rh+.05,e.y)):1.):0.;
        float ai=am*mix(.86,.40,dd/D)*(.62+.38*smoothstep(0.,1.6,q.y)); vec3 bw=mix(vec3(.80,.79,.76),col,.30), z;
        if(h.w<.5){ // 奥の壁
          z=bw*EW(si,ai);
          if(co){ float dw=bx(q.x,.55,1.45,f.x)*(1.-smoothstep(2.02-f.y,2.02+f.y,q.y)); vec3 dc=s3<.35?vec3(.36,.27,.22):s3<.6?vec3(.30,.36,.42):s3<.8?vec3(.62,.60,.55):vec3(.34,.42,.38); z=mix(z,dc*EW(si,ai)*(1.-.35*bx(q.x,1.30,1.35,f.x)*bx(q.y,.95,1.10,f.y)),dw);
            vec2 wq=q-vec2(2.0,.95); if(w>3.4){ float wm=bx(wq.x,0.,1.2,f.x)*bx(wq.y,0.,1.05,f.y); vec3 wc=sash(wq,vec2(1.2,1.05),f,id,.62,si,ai,rd,N,em,0.); wc=mix(wc,vec3(.62)*EW(si,ai),ln(wq.x,.085,.018,f.x)*.9); z=mix(z,wc,wm); } em+=vec3(1.,.93,.78)*.10*(1.-smoothstep(0.,2.2,abs(q.x-1.6)+abs(q.y-2.2))); }
          else { float x0=.32, ww=min(w-x0-.95,1.75); vec2 wq=q-vec2(x0,.06), ws=vec2(ww,1.98); float wm=bx(wq.x,0.,ws.x,f.x)*bx(wq.y,0.,ws.y,f.y); if(wm>.003) z=mix(z,sash(wq,ws,f,id,gm,si,ai,rd,N,em,0.),wm);
            if(w>4.8){ vec2 w2=q-vec2(w-2.25,.06); vec2 z2=vec2(1.75,1.98); float m2=bx(w2.x,0.,z2.x,f.x)*bx(w2.y,0.,z2.y,f.y); if(m2>.003) z=mix(z,sash(w2,z2,f,fract(id*7.7),gm,si,ai,rd,N,em,0.),m2); }
            #ifndef LITE
            vec2 aq=q-vec2(x0+ww+.10,.04); float am1=bx(aq.x,0.,.72,f.x)*bx(aq.y,0.,.58,f.y); if(am1>.003){ float fr=length((aq-vec2(.27,.29))/vec2(1.,1.)); z=mix(z,vec3(.80,.80,.77)*(1.-.45*(1.-smoothstep(.22-f.x,.22+f.x,fr))*(.6+.4*ln(aq.y,.035,.012,f.y)))*EW(si,ai),am1); }
            #endif
          }
        } else z=(h.w<1.5?vec3(.74,.75,.74):h.w<2.5?vec3(.50,.50,.49):vec3(.80,.79,.77))*EW(h.w<1.5?si*.25:h.w<2.5?si:0.,h.w>2.5?ai*.80:ai*.85);
        #ifndef LITE
        if(!co&&k>1.5&&fract(id*19.)<.26){ vec2 q2=p+v.xy/v.z*.55; if(dd>.55&&q2.y<1.78&&q2.y>.92){ float cx=q2.x/.36, i=floor(cx), hh=h11(i*7.+id*77.); float on=bx(fract(cx),.10,.90,f.x*2.)*step(.25,hh)*step(1.74-.40-.36*fract(hh*9.),q2.y)*step(.5,q2.x)*step(q2.x,w-.5); vec3 cl=hh<.55?vec3(.88,.88,.86):hh<.7?vec3(.48,.58,.72):hh<.85?vec3(.78,.60,.58):vec3(.34,.36,.40); vec2 e2=q2+l.xy/max(l.z,.04)*.55; z=mix(z,cl*EW(l.z>.02?sn*(1.-smoothstep(r.w-.05,r.w+.05,e2.y)):0.,am*.8),on); } } // 洗濯物
        #endif
        // 手すり
        float ry=1.-smoothstep(rh-f.y,rh+f.y,p.y), tr=bx(p.y,rh-.05,rh+.02,f.y); vec3 rc=c, met=vec3(.72,.73,.73)*EW(sn,am);
        if(rt<.5) z=mix(z,rc*(k<1.5||s3<.5?1.:1.05),ry);
        else if(rt<1.5){ vec3 gc=(s3<.5?vec3(.74,.80,.81):s3<.75?vec3(.66,.74,.80):vec3(.60,.56,.52)); vec3 gl1=mix(gc*EW(sn*.9,am),refl(rd,N,.5),.12+.75*pow(1.-max(-dot(rd,N),0.),5.)); z=mix(z,gl1,ry*.80); z=mix(z,met,max(ry*ln(p.x,.95,.05,f.x),0.)); z=mix(z,met,1.-smoothstep(.10-f.y,.10+f.y,p.y)); }
        else z=mix(z,met,ry*max(ln(p.x,.115,.022,f.x),1.-smoothstep(.09-f.y,.09+f.y,p.y)));
        z=mix(z,met,tr*step(.5,rt)); z=mix(z,rc*1.06,tr*step(rt,.5)*.8);
        vec3 fc=c*(1.+.05*step(r.w,p.y)); fc*=1.-.30*bx(p.y,r.w-.02,r.w+.03,f.y+.01); d=mix(fc,z,op);
      } else { // 穴のあいた窓
        vec4 r=vec4(0.); float D=.11; bool wn=true, rib=false; 
        if(k<.5){ wn=id<.40; float t=fract(id*23.); vec2 s=t<.4?vec2(.62,.92):t<.7?vec2(.78,.50):vec2(1.2,.95); float x=w*(.30+.40*ic)-s.x*.5; r=vec4(x,2.05-s.y,x+s.x,2.05); }
        else if(k<1.5){ bool dr=fl<.5&&ic>.66&&!shop; wn=id<.90; vec2 s=dr?vec2(.95,2.12):fl<.5&&fract(id*11.)<.5?vec2(1.68,1.98):vec2(1.68,1.12); float x=(w-s.x)*.5; r=vec4(x,dr?.12:2.05-s.y,x+s.x,dr?2.24:2.05); if(dr) D=.32; }
        else if(k<3.5){ if(s3<.40){ rib=true; r=vec4(-60.,.95,w+60.,fh-.55); } else if(s3<.78) r=vec4(.30,.90,w-.30,fh-.62); else { rib=true; r=vec4(-60.,.72,w+60.,fh-.10); D=.05; } }
        else if(k<4.5){ wn=fl>.5?id<.55:id<.30; r=fl>.5?vec4(.8,fh-1.75,w-.8,fh-.75):vec4(1.0,0.,w-1.,min(3.6,fh-.4)); }
        else { wn=ic<.45&&id<.9; r=vec4(w*.5-.38,1.05,w*.5+.38,2.0); }
        if(wn&&r.z-r.x>.3){ float op=bx(p.x,r.x,r.z,f.x)*bx(p.y,r.y,r.w,f.y);
          if(op>.003){ vec4 h=hole(clamp(p,r.xy+.001,r.zw-.001),r,D,v); vec2 q=h.xy; float dd=h.z; vec2 e=q+l.xy/max(l.z,.04)*dd; float si=l.z>.02?sn*bx(e.x,r.x,r.z,.02)*(1.-smoothstep(r.w-.02,r.w+.02,e.y)):0., ai=am*(.80-.25*dd/D); vec3 z;
            if(h.w>.5) z=c0*EW(h.w<2.5&&h.w>1.5?si:si*.3,ai*(h.w>2.5?.6:.85));
            else if(k>.5&&k<1.5&&D>.3){ vec3 dc=s3<.4?vec3(.34,.24,.18):s3<.7?vec3(.22,.24,.27):vec3(.60,.58,.54); vec2 t=q-r.xy; z=dc*(1.-.25*ln(t.x,.24,.012,f.x))*EW(si,ai); z=mix(z,vec3(.80)*EW(si,ai),bx(t.x,.80,.84,f.x)*bx(t.y,.7,1.3,f.y)); z=mix(z,vec3(.52,.58,.60)*EW(si,ai),bx(t.x,.10,.22,f.x)*bx(t.y,.4,1.85,f.y)); }
            else if(k>3.5&&k<4.5&&fl<.5) z=vec3(.66,.68,.69)*(1.-.24*ln(q.y,.12,.03,f.y))*EW(si,ai);
            else { vec2 s=r.zw-r.xy, t=q-r.xy; if(rib){ s.x=w; t.x=mod(q.x,w); } float i2=id; if(s.x>2.2){ float nn=max(1.,floor(s.x/1.5)), ww=s.x/nn, g=floor(clamp(t.x,0.,s.x-.001)/ww); t.x-=g*ww; s.x=ww; if(k<2.5||k>3.5) i2=fract(id+g*.37+.1); } z=sash(t,s,f,i2,gm,si,ai,rd,N,em,k>2.5&&k<4.5?1.:0.); if(k>2.5&&k<3.5&&s3>=.78){ float pn=1.-smoothstep(r.y+.55-f.y,r.y+.55+f.y,q.y); z=mix(z,mix(vec3(.30,.36,.40)*EW(si,ai),refl(rd,N,.5),.25),pn); } }
            // 窓の下の水切りと、垂れた跡
            d=mix(d,z,op); }
          float sl=bx(p.x,r.x-.04,r.z+.04,f.x)*bx(p.y,r.y-.05,r.y,f.y); d=mix(d,vec3(gm*.9+.05)*EW(sn*1.05,am),sl*.85); float dr=bx(p.x,r.x+.02,r.z-.02,.10)*smoothstep(r.y-1.3,r.y-.05,p.y)*step(p.y,r.y-.05); d*=1.-.13*dr*vn(vec2(vA.x*9.,vA.y*.8)); }
        #ifndef LITE
        if(k<1.5&&fl<.5&&!shop){ float x=w*fract(id*3.1); vec2 q=p-vec2(x,.18); float a=bx(q.x,0.,.76,f.x)*bx(q.y,0.,.56,f.y)*step(fract(id*51.),.40)*step(x,w-.8); if(a>.003){ float fr=length(q-vec2(.28,.28)); d=mix(d,vec3(.80,.80,.76)*(1.-.45*(1.-smoothstep(.21-f.x,.21+f.x,fr)))*EW(sn,am*.9),a); } } // 室外機
        #endif
      }
      // 平均の色（遠く用）
      float cv=k<.5?.09:k<1.5?.28:k<2.5?.50:k<3.5?(s3<.40?.55:.42):k<4.5?.10:k<5.5?.52:.05; vec3 av=mix(c,(k>1.5&&k<2.5||k>4.5?mix(col,vec3(.40),.55)*EW(sn*.30,am*.62):refl(rd,N,.5)*.30+vec3(.13)),cv); em=mix(em,vec3(1.,.80,.50)*cv*.22,far); c=mix(d,av,far);
    }
    if(shop&&vA.y<g0&&L>1.5&&H>3.4){ // 1階の店先
      float n2=max(1.,floor(L/5.2+.45)), w2=L/n2, c2=floor(vA.x/w2), r1=h21(vec2(c2+7.,sd*91.)); vec2 q0=vec2(vA.x-c2*w2,vA.y), s4=f; float hu=h11(r1*17.+c2);
      vec3 bc=hu<.14?vec3(.66,.17,.13):hu<.26?vec3(.13,.33,.24):hu<.40?vec3(.15,.25,.42):hu<.60?vec3(.88,.86,.81):hu<.72?vec3(.80,.52,.16):hu<.86?vec3(.30,.22,.18):vec3(.17,.19,.21);
      vec4 r=vec4(.16,0.,w2-.16,2.55); float op=bx(q0.x,r.x,r.z,f.x)*(1.-smoothstep(r.w-f.y,r.w+f.y,q0.y)); vec3 z=c;
      if(op>.003){
        if(r1<.17){ z=vec3(.70,.71,.70)*(1.-.30*ln(q0.y,.105,.028,f.y))*EW(sn*.95,am*.9); } // 閉まったシャッター
        else { float D=.35; vec4 h=hole(clamp(q0,r.xy+.001,r.zw-.001),r,D,v); vec2 q=h.xy, e=q+l.xy/max(l.z,.04)*h.z; float si=l.z>.02?sn*bx(e.x,r.x,r.z,.04)*(1.-smoothstep(r.w-.04,r.w+.04,e.y)):0., ai=am*.72;
          if(h.w>.5) z=(h.w<2.5&&h.w>1.5?vec3(.52,.52,.50):bc*.8+.1)*EW(si,ai*.8);
          else { // ガラスの奥に、店の中を箱として描く
            vec4 rr=vec4(-.4,-.02,w2+.4,2.75); vec4 g=hole(q,rr,4.2,v); vec2 u=g.xy; float dd=g.z, ty=fract(r1*29.); vec3 wl=ty<.38?vec3(.84,.82,.77):ty<.72?vec3(.62,.50,.38):vec3(.88,.88,.86), s;
            if(g.w<1.5){ float a=g.w<.5?u.x:dd; s=wl;
              if(ty<.38){ vec2 cc=vec2(a/.21,u.y/.36); float hh=h21(floor(cc)+r1*31.), sf=step(u.y,1.8)*step(.10,fract(cc.y)); vec3 it=mix(vec3(.62,.58,.52),hh<.3?vec3(.66,.36,.30):hh<.55?vec3(.78,.70,.50):hh<.75?vec3(.40,.50,.60):vec3(.48,.56,.46),.75); s=mix(wl,mix(wl*.42,it,bx(fract(cc.x),.08,.92,.08)*step(.15,hh)*(1.-smoothstep(.35,.5,fract(cc.y)-.35-.3*hh))),sf*(1.-smoothstep(.06,.20,f.y))); }
              else if(ty<.72){ s*=1.-.30*smoothstep(1.02,1.0,u.y); s=mix(s,vec3(.80,.74,.60),bx(fract(a/.8),.18,.82,.03)*bx(u.y,1.45,1.95,.03)*.8); s=mix(s,vec3(.30,.22,.16),bx(u.y,.95,1.03,.02)); }
              else s=mix(s,vec3(.52,.58,.60),bx(fract(a/1.7),.12,.88,.02)*bx(u.y,.9,1.9,.02)*.6);
              s*=.60-.045*dd; }
            else if(g.w<2.5) s=(ty<.72&&ty>.38?vec3(.36,.29,.23):vec3(.50,.48,.45))*(.68-.06*dd); else { vec2 t=vec2(fract(u.x/1.6),fract(dd/1.4)); s=mix(vec3(.58),vec3(1.2,1.13,.98),bx(t.x,.22,.78,.04)*bx(t.y,.40,.60,.05)); }
            float ndv=max(-dot(rd,N),0.), F=.07+.93*pow(1.-ndv,5.); s=s*(1.-F)*.92+refl(rd,N,r1)*mix(F,1.,.12); em+=s*op*.75;
            float n3=max(2.,floor((r.z-r.x)/1.1+.5)), wx=(q.x-r.x)/(r.z-r.x)*n3, fx=fract(wx); float fr=1.-bx(fx*(r.z-r.x)/n3,.03,(r.z-r.x)/n3-.03,f.x)*bx(q.y,.07,r.w-.05,f.y); float ps=step(h11(floor(wx)*3.+r1*77.),.34)*bx(fx,.18,.72,.02)*bx(q.y,.85,1.55,f.y); s=mix(s,mix(vec3(.88,.86,.80),bc,.35*step(.5,fract(q.y*3.)))*EW(si,ai),ps*.92); if(ty>.72) s=mix(s,vec3(.80,.83,.84)*EW(si,ai),.78*(1.-smoothstep(1.25-f.y,1.25+f.y,q.y))); z=mix(s,vec3(r1<.5?.72:.22)*EW(si,ai),fr); if(ty>.38&&ty<.62&&n3>1.5){ float nx=(q0.x-w2*.5)/.42, on=bx(q0.x,w2*.5-1.05,w2*.5+1.05,f.x)*bx(q0.y,1.72-.02*sin(nx*3.),2.40,f.y)*(1.-bx(fract(nx+.5),.0,.035,f.x)); z=mix(z,mix(bc,vec3(.16,.22,.36),step(.6,fract(r1*57.)))*(.88+.12*sin(q0.x*21.))*EW(sn,am),on); } }
        }
        if(r1>.17&&hu>.40&&hu<.75){ float a=bx(q0.y,2.22,2.55,f.y); vec3 st=mix(bc*.9,vec3(.90,.88,.83),step(.5,fract(q0.x/.44))); z=mix(z*(1.-.25*bx(q0.y,1.75,2.22,.10)),st*EW(sn,am),a); } // 日よけ
        c=mix(c,z,op); em*=op; }
      float sg=bx(q0.x,.08,w2-.08,f.x)*bx(q0.y,2.66,3.42,f.y); vec3 sc=bc*(1.-.18*(1.-bx(q0.x,.14,w2-.14,f.x)*bx(q0.y,2.72,3.36,f.y))); float sbk=sg; c=mix(c,sc*EW(sn,am),sbk); em=mix(em,sc*.62*step(.3,r1),sbk); c*=1.-.35*bx(q0.y,2.56,2.66,f.y+.01); }
    // 上のふち：陸屋根は笠木、庇のある家は庇の影
    if(bb>.5){ float t=H-vA.y; c*=1.-(sn>.02?.46:.24)*(1.-smoothstep(.26,.44+f.y,t))*(1.-far*.5); } else { float t=bx(vA.y,H-.10,H+1.,f.y); c=mix(c,vec3(.74,.75,.75)*EW(sn,am),t*.75); c*=1.-.22*bx(vA.y,H-.16,H-.10,f.y); }
    c=light(c,vP)+em*uN; gl_FragColor=vec4(fog(c,vP),1.);
  }`
});
