// 色と光。太陽の向きは、国土地理院の航空写真に写っている影から測った値（影は、ほぼ真北へ、高さの0.98倍）。
// 影は shade.js の絵から読む。壁の素材・窓の奥行き・写真の細かい模様は、画面の点ごとに計算する（絵のデータは持たない）
import { ShaderMaterial as SM0, Color, Vector2, Vector3, Vector4, DoubleSide, FrontSide, BackSide, CustomBlending, SrcAlphaFactor, OneMinusSrcAlphaFactor, ZeroFactor, OneFactor } from 'three';

const LT = { on: false, all: [] }; export const lite = () => { LT.on = true; for (const m of LT.all) { m.defines.LITE = 1; } }; // スマホ：影の読み取りを2点に減らし、小物を省く
// 説明の文字は、シェーダーに渡す前に取りのぞく
export const ShaderMaterial = function (o) { const f = (t) => t.replace(/\/\/[^\n]*/g, ''); o.vertexShader = f(o.vertexShader); o.fragmentShader = f(o.fragmentShader); const m = new SM0(o); if (LT.on) { m.defines.LITE = 1; } else { LT.all.push(m); } return m; };
export const SUN = new Vector3(-0.08, 1, 0.98).normalize();
export const U = {
  uN: { value: 0 },                                  // 夜の度合い 0〜1
  uSun: { value: SUN },
  uFog: { value: new Color('#cdd9e2') },
  uFogR: { value: new Vector2(240, 620) },
  uCar: { value: new Vector3() },
  uDir: { value: new Vector2(1, 0) },
  uTime: { value: 0 },
  uBrake: { value: 0 },
  uSpot: { value: new Vector4(0, 0, 10, 1) },         // 夜にヘリが照らす丸：場所・半径・強さ
  uPho: { value: 0 }, uLow: { value: 0 },             // 航空写真を貼っているか、道の高さにいるか
  uPh: { value: null }, uPf: { value: null }, uPm: { value: new Vector4() }, uPn: { value: new Vector4() }, uPc: { value: new Vector4(0, 0, 1, 1) }, // 近くの写真・遠くの写真・貼る位置・（中心x, 中心z, 近くの半径, 遠くの半径）
  uS0: { value: null }, uS1: { value: null }, uA0: { value: null }, uSc: { value: new Vector4(0, 0, 1, 0) }, uSd: { value: new Vector4(0, 0, 1, 0) }, uSe: { value: new Vector4(0, 1, 1, 0) }, // 影の絵（近く・遠く）、まわりの建物の高さ、貼る位置、太陽の方角
  uCut: { value: 0 }                                 // 上から見るとき、車を隠す建物をくり抜く
};
export const HEAD = `
precision highp float;
uniform float uN; uniform vec3 uSun; uniform vec3 uFog; uniform vec2 uFogR; uniform vec3 uCar; uniform vec2 uDir; uniform float uTime; uniform float uBrake; uniform float uCut; uniform vec4 uSpot;
uniform sampler2D uS0; uniform sampler2D uS1; uniform sampler2D uA0; uniform vec4 uSc; uniform vec4 uSd; uniform vec4 uSe;
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float vn3(vec3 p){ float i=floor(p.z),f=p.z-i; f=f*f*(3.-2.*f); return mix(vn(p.xy+i*37.7),vn(p.xy+(i+1.)*37.7),f); }
float beamC(vec3 w){ vec2 v=w.xz-uCar.xz; float l=length(v); float c=dot(v,uDir)/max(l,.01); return uN*smoothstep(.80,.97,c)*smoothstep(46.,5.,l)*smoothstep(1.2,3.5,l)*smoothstep(7.,1.,w.y-uCar.y)*smoothstep(-3.,-1.4,w.y-uCar.y); }
float beam(vec3 w){ if(uSpot.w<0.) return beamC(w); float l=length(w.xz-uSpot.xy); return uN*uSpot.w*smoothstep(uSpot.z,uSpot.z*.55,l)*step(w.y,uCar.y+1.); }
vec3 light(vec3 c, vec3 w){ vec3 n=c*vec3(.17,.20,.30); return mix(c,n,uN)+c*vec3(1.,.93,.78)*beam(w)*.95; }
void cut(vec3 w){ if(uCut<.5) return; vec3 a=uCar+vec3(0.,1.,0.)-cameraPosition; float L=length(a); a/=L; vec3 v=w-cameraPosition; float t=dot(v,a); if(t>L-1.5) return; float d=length(v-a*t); float k=1.-smoothstep(4.,9.,d); if(k>.98||k>h21(floor(gl_FragCoord.xy))*.999+.001) discard; }
// 仕上げ：遠くほど空の色へ。全体の明暗を少しだけ強める
vec3 fog(vec3 c, vec3 w){ float d=distance(w,cameraPosition); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.14); c=clamp(c*1.03,0.,1.); c=mix(c,c*c*(3.-2.*c),.16); float f=max(smoothstep(uFogR.x,uFogR.y,d),.16*(1.-exp(-d/700.))); return mix(c,uFog,f); }
// 影の絵を読む。b = 自分の面を影と数えないための余裕。1 = 日なた、0 = 日かげ
vec2 sUV(vec2 q, vec4 c){ vec2 r=q-c.xy; return vec2(dot(r,vec2(-uSe.y,uSe.x)),dot(r,uSe.xy))*c.z+.5; }
float sunAt(vec3 P, float b){ P.xz+=uSe.xy*.42; b+=.42*uSe.z; // 太陽の側へ少しずらして読む（日の当たる壁のきわに、自分の形のぎざぎざが出ないように）
  vec2 u=sUV(P.xz,uSc), m=min(u,1.-u); float k=uSc.w*smoothstep(.0,.05,m.x)*smoothstep(.0,.05,u.y)*smoothstep(.10,.18,1.-u.y), a=1., f=1.;
  if(k<.99&&uSd.w>.5){ vec2 v=sUV(P.xz,uSd), e=min(v,1.-v); f=mix(1.,1.-smoothstep(-.4,1.4,texture2D(uS1,v).r-P.y-b-.5),step(0.,min(e.x,e.y))); }
  if(k>.01){ float z=P.y+b, o=uSe.w, x=u.x/o-.5, i=floor(x), c=x-i; // 太陽と平行に近い壁のきわや電柱の影が、ぎざぎざ・しま模様にならないように、横に並んだ列をなめらかに混ぜる
    #define SC(n) smoothstep(-.10,.28,texture2D(uS0,vec2((i+n)*o,u.y)).r-z)
    #ifdef LITE
    a=1.-mix(SC(.5),SC(1.5),c);
    #else
    a=1.-(SC(-.5)*(1.-c)+SC(.5)+SC(1.5)+SC(2.5)*c)/3.;
    #endif
  }
  return mix(f,a,k); }
// まわりの建物に囲まれて暗くなる度合い。1 = 開けている
float aoAt(vec3 P){ vec2 u=sUV(P.xz,uSc), m=min(u,1.-u); float k=uSc.w*smoothstep(0.,.05,min(m.x,m.y)); if(k<.01) return 1.; float h=texture2D(uA0,u).r-P.y; return 1.-k*.50*smoothstep(-.5,7.5,h); }
// 面に当たる光。s = 太陽（面の傾きと影をかけたもの）、a = 空と照り返し。もとの色に掛ける
vec3 E(float s, float a){ return sqrt(vec3(.95,.91,.85)*s+vec3(.300,.312,.332)*a); }
vec3 EW(float s, float a){ return sqrt(vec3(.93,.895,.84)*s+vec3(.445,.448,.450)*a); }
`;
// 航空写真。近く（細かい）と遠く（粗い）の2枚。a = 貼れる度合い
export const PHO = `uniform sampler2D uPh; uniform sampler2D uPf; uniform vec4 uPm; uniform vec4 uPn; uniform vec4 uPc; uniform float uPho; uniform float uLow;
vec3 gr(vec3 c){ c=max((c-vec3(.045,.055,.070))*1.075,0.); float l=dot(c,vec3(.3,.59,.11)); return mix(vec3(l)*vec3(.99,1.,1.015),c,mix(.28,1.05,smoothstep(.20,.52,l))); } // うすい白さ（もや）を引き、日かげの青みを弱める
vec4 phN(vec2 q){ vec4 t=texture2D(uPh,vec2(q.x*uPm.x+uPm.y,q.y*uPm.z+uPm.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.z*.84,uPc.z*.97,distance(q,uPc.xy)))); }
vec4 phF(vec2 q){ vec4 t=texture2D(uPf,vec2(q.x*uPn.x+uPn.y,q.y*uPn.z+uPn.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.w*.86,uPc.w*.98,distance(q,uPc.xy)))); }
// 近くの写真。色は少しならした絵から、明るさはもとの絵から取る（圧縮による色のにじみを消す）。輪郭は軽く立てる。1点は約0.48m
float lodN(float px){ return max(log2(px*2.064),0.); }
vec3 phL(vec2 q, float lod){ vec4 t=textureLod(uPh,vec2(q.x*uPm.x+uPm.y,q.y*uPm.z+uPm.w),lod); return t.rgb/max(t.a,.004); }
vec4 phS(vec2 q, float d, float px){ vec4 c=phN(q); if(c.a>.01){ vec3 b=phL(q,lodN(px)+1.5); float l=dot(c.rgb-b,vec3(.3,.59,.11)), k=smoothstep(260.,120.,d); c.rgb=mix(c.rgb,b+l*(1.+.45*k),.8); } c.rgb=gr(c.rgb); return c; }
// 足もと：写真の1点（約0.5m）が大きく見える近さでは、ならした色だけを使い、模様は計算で足す
vec4 phB(vec2 q, float d, float px){ vec4 s=phS(q,d,px); float k=smoothstep(34.,10.,d); if(k>.01&&s.a>.01){ vec3 b=gr(phL(q,2.7)); float l=dot(b,vec3(.3,.59,.11)); s.rgb=mix(s.rgb,mix(vec3(l),b,.75),k); } return s; }
vec4 phG(vec2 q){ vec4 c=phF(q); c.rgb=gr(c.rgb); return c; }
// 計算した影を写真に重ねる。写真にもう写っている影は、二重に暗くしない
vec3 sh2(vec3 c, float s){ float l=dot(c,vec3(.3,.59,.11)), t=min(l,.30+.30*max(l-.30,0.)); return c*mix(vec3(t/max(l,.01)),vec3(1.),s); }
// 写真の1点より細かい模様。色から、舗装・緑・そのほかを見分ける。px = 画面の1点が何mか
vec3 fine(vec3 c, vec2 q, float px){ float l=dot(c,vec3(.3,.59,.11)), g=smoothstep(.015,.06,c.g-max(c.r,c.b)), n0=vn(q*.9)-.5, n1=vn(q*2.3)-.5, n2=vn(q*7.)-.5, n3=vn(q*21.)-.5, n4=h21(floor(q*46.))-.5; float a1=1.-smoothstep(.12,.45,px), a2=1.-smoothstep(.04,.15,px), a3=1.-smoothstep(.014,.05,px), a4=1.-smoothstep(.006,.022,px);
  float r=(n0*.05+n1*.08)*a1+n2*.13*a2+n3*.15*a3+n4*.10*a4, v=n1*.45*a1+n2*.75*a2+n3*.55*a3; c*=1.+mix(r,v,g); float w=smoothstep(.80,1.,l)*a1; return c*(1.-.10*w); }
`;

// いちばん下の地面：敷地の色の上に、遠くの写真、近くの写真
export const baseMat = new ShaderMaterial({
  uniforms: U, depthTest: false, depthWrite: false, side: DoubleSide,
  vertexShader: `varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + PHO + `varying vec3 vP;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), px=max(fwidth(q.x),fwidth(q.y)); vec3 c=vec3(.66,.65,.61); c*=.92+.16*vn(q*.35); float s=sunAt(vP,0.); c*=E(.714*s*(1.-uN),1.);
    vec4 f=phG(q), n=phB(q,d,px); vec3 h=f.rgb; h=mix(h,n.rgb,n.a); h=fine(h,q,px); h=sh2(h,mix(1.,s,(1.-uN)*.92)); c=mix(c,h,max(f.a,n.a)); gl_FragColor=vec4(fog(light(c,vP),vP),1.); }`
});
// 道・歩道・空き地。重ね塗りの順に1つのまとまりで描く。t = 種類、k = 0：写真のときは近くだけ、1：いつも、2：絵のときだけ
export const groundMat = new ShaderMaterial({
  uniforms: U, depthTest: false, depthWrite: false, side: DoubleSide, transparent: false, blending: CustomBlending, blendSrc: SrcAlphaFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor,
  vertexShader: `attribute vec3 c; attribute float t; attribute float k; varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
  void main(){ vC=c; vT=t; vK=k; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + PHO + `varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); vec2 q=vP.xz; float a=1.;
    if(uPho>.01&&(vK<.5||vK>1.5)){ float v=max(phN(q).a,phF(q).a); a=vK<.5?mix(1.,uLow*(1.-smoothstep(28.,72.,d)),v):1.-v; if(a<.004) discard; }
    float px=max(fwidth(q.x),fwidth(q.y)), a1=1.-smoothstep(.10,.40,px), a2=1.-smoothstep(.03,.10,px), a3=1.-smoothstep(.005,.022,px);
    float n0=vn(q*.22), n1=vn(q*1.9), n2=vn(q*8.), n3=h21(floor(q*55.));
    if(vT<.5){ c*=.90+.14*vn(q*.35)+.08*(n1-.5)*a1+.12*(n2-.5)*a2+.12*(n3-.5)*a3; }
    else if(vT<1.5){ c=c*1.10*(.93+.12*n0+.10*(n1-.5)*a1+.14*(n2-.5)*a2+.30*(n3-.5)*a3); c*=1.-.09*smoothstep(.60,.74,vn(q*.16+21.)); } // アスファルト：骨材の粒、色むら
    else if(vT<2.5){ float n=vn(q*.18); c=mix(c,c*vec3(1.10,1.02,.84),smoothstep(.45,.75,n)); c*=.80+.40*n1*mix(1.,n2*1.6,a2); } // 草地
    else if(vT<3.5){ vec2 g=q/.30; float r=floor(g.y); g.x+=.5*mod(r,2.); vec2 e=abs(fract(g)-.5); float l=smoothstep(.45,.49,max(e.x,e.y))*a3; c*=.90+.12*(h21(vec2(floor(g.x),r))-.5)*a2+.10*n1; c*=1.-.30*l; }  // 歩道の敷石
    else if(vT<4.5){ c*=.78+.44*mix(.5,h21(floor(q*9.)),a2); }                           // 砂利
    else if(vT<5.5){ float w=smoothstep(.34,.62,n2*.6+n3*.4+n1*.25); c=mix(c,c*.72,(1.-w)*.55*a2+.10); }   // 白線：すり減り
    else { c*=.94+.12*vn(q*.12+uTime*.05); }                                              // 水
    float s=sunAt(vP,0.), o=mix(1.,aoAt(vP),.55); c*=E(.714*s*(1.-uN),o); c=light(c,vP); gl_FragColor=vec4(fog(c,vP),a); }`
});

// 橋の路面。地面と同じ色で、高架の影だけ頂点に持たせる
export const deckMat = new ShaderMaterial({
  uniforms: U, side: DoubleSide,
  vertexShader: `attribute vec3 c; attribute float t; attribute float sh; varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vC=c; vT=t; vH=sh; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + `varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz;
    if(vT<1.5){ c*=1.10*(.96+.08*vn(q*.22)); c*=1.+nr*(.10*(h21(floor(q*34.))-.5)); }
    c*=E(.714*(1.-uN)*(1.-smoothstep(.3,.7,vH)),1.); c=light(c,vP); gl_FragColor=vec4(fog(c,vP),1.); }`
});

// 高架と橋が地面に落とす影（建物の影は、影の絵で出す）。重なっても濃くならないように、型（ステンシル）で1回だけ塗る
export const shadowMat = new ShaderMaterial({
  uniforms: U, depthTest: false, depthWrite: false, transparent: false, blending: CustomBlending, blendSrc: SrcAlphaFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor, side: DoubleSide,
  stencilWrite: true, stencilRef: 1, stencilFunc: 517 /* NotEqual */, stencilZPass: 7681 /* Replace */,
  vertexShader: `varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + `varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); float a=.38*(1.-uN)*(1.-smoothstep(uFogR.x*.6,uFogR.y*.8,d)); gl_FragColor=vec4(.10,.14,.24,a); }`
});

// 小物と車・高架・電車。e = 夜に光る強さ（1より大きい値はブレーキ灯）
export function litMat(opt) {
  return new ShaderMaterial(Object.assign({
    uniforms: U, side: DoubleSide, defines: {},
    vertexShader: `attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN; varying float vT;
    void main(){ mat4 m=modelMatrix; vC=c; vT=0.;
      #ifdef USE_INSTANCING
        m=m*instanceMatrix;
      #endif
      #ifdef USE_INSTANCING_COLOR
        if(c.r>.989&&c.g<.012&&c.b>.989){ vC=instanceColor; vT=1.; }
      #endif
      vE=e; vN=normalize(mat3(m)*normal); vec4 p=m*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
    fragmentShader: HEAD + `varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN; varying float vT;
    void main(){ vec3 n=normalize(vN), a=vC; float g=dot(n,uSun), am=.78+.24*n.y;
      #ifdef USE_INSTANCING
        vec3 P=vP+vec3(uSe.x,uSe.z,uSe.y)*2.6; // 自分の影を数えないように、太陽の側へ少し進んだ所で見る
      #else
        vec3 P=vP+n*.25;
      #endif
      #ifdef USE_INSTANCING_COLOR
      if(vT>.5){ float fp=fwidth(vP.x)+fwidth(vP.y)+fwidth(vP.z), q=1.-smoothstep(.12,.40,fp), q2=1.-smoothstep(.05,.18,fp), q3=1.-smoothstep(.02,.07,fp); // 葉のかたまり：3つの細かさの立体の模様で、明るい葉先と暗いすき間を作り、ふちを欠けさせる
        float t=.5+(vn3(vP*1.7)-.5)*.9*q+(vn3(vP*4.6+9.)-.5)*.75*q2+(vn3(vP*13.+3.)-.5)*.55*q3, rim=1.-abs(dot(n,normalize(vP-cameraPosition))); if(q2>.15&&t<.62*smoothstep(.42,1.,rim)-.02) discard;
        t=clamp(t,0.,1.); a*=mix(vec3(.92),mix(vec3(.30,.36,.34),vec3(1.32,1.24,1.02),t),q); g=g*.62+.50*(t-.30); am*=.50+.62*smoothstep(-.7,.9,n.y); }
      #endif
// 葉のかたまり
      float s=max(g,0.)*sunAt(P,.15)*(1.-uN); vec3 b=a*EW(s,am), c=light(b,vP);
      #ifdef CAR
        { vec3 v=normalize(vP-cameraPosition), r=reflect(v,n); float F=.05+.55*pow(1.-max(-dot(v,n),0.),4.); vec3 k=mix(vec3(.45,.46,.47),mix(vec3(.80,.86,.91),vec3(.40,.58,.80),smoothstep(.0,.8,r.y)),smoothstep(-.05,.10,r.y)); b=mix(b,k,F*(1.-uN)); b+=vec3(1.,.95,.85)*pow(max(dot(r,uSun),0.),60.)*.7*sunAt(P,.15)*(1.-uN); c=mix(b,b*vec3(.46,.48,.58),uN); }
      #endif
      float e=min(vE,1.)*uN*(vE>1.5?0.:1.); if(vE>1.5) e=max(uBrake,.55*uN);
      c=mix(c,vC*1.12,e); gl_FragColor=vec4(fog(c,vP),1.); }`
  }, opt || {}));
}
export const lineMat = new ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false,
  vertexShader: `varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + `varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); gl_FragColor=vec4(mix(vec3(.09,.10,.11),vec3(.02),uN),.70*(1.-smoothstep(50.,130.,d))); }`
});
export const skyMat = new ShaderMaterial({
  uniforms: U, side: BackSide, depthTest: false, depthWrite: false,
  vertexShader: `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p; }`,
  fragmentShader: HEAD + `varying vec3 vD; float fb(vec2 p){ return vn(p)*.50+vn(p*2.1+5.)*.26+vn(p*4.3+11.)*.14+vn(p*8.9+23.)*.07+vn(p*18.+31.)*.03; }
  void main(){ vec3 d=normalize(vD); float h=clamp(d.y,0.,1.), su=max(dot(d,uSun),0.);
    vec3 day=mix(uFog,vec3(.56,.72,.88),smoothstep(0.,.22,h)); day=mix(day,vec3(.27,.47,.75),smoothstep(.12,.85,h)); day+=vec3(.30,.26,.18)*pow(su,6.)*.35+vec3(1.,.97,.9)*smoothstep(.9994,.9998,su);
    vec2 q=d.xz/(d.y+.16)*vec2(1.,1.35)+uTime*.0012; float c=fb(q*1.25), c2=fb(q*1.25+vec2(uSe.x,uSe.y)*.16); float a=smoothstep(.50,.72,c)*smoothstep(.015,.16,h); vec3 cl=mix(vec3(.72,.76,.82),vec3(1.,.995,.98),clamp(.62+(c-c2)*3.2,0.,1.)); day=mix(day,cl,a*.90);
    vec3 ngt=mix(uFog,vec3(.03,.045,.10),pow(h,.5)); float st=step(.9975,h21(floor(d.xz/(d.y+.3)*190.)))*smoothstep(.08,.4,h); ngt+=st*.55;
    gl_FragColor=vec4(mix(day,ngt,uN),1.); }`
});

// 屋根。写真を貼るときは、上を向いた面だけ写真にする。e = 0.0002 は飾りの塔屋なので、写真のときは描かない
export const roofMat = (d) => new ShaderMaterial({ uniforms: U, side: DoubleSide, defines: d,
  vertexShader: `attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; flat varying vec3 vN; uniform float uPho;
  void main(){ vC=c; vE=e; vN=normal; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=e>.0001&&e<.001&&uPho>.5?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + PHO + `varying vec3 vC; varying float vE; varying vec3 vP; flat varying vec3 vN;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), px=max(fwidth(q.x),fwidth(q.y)); vec4 n=uPho>.01?phS(q,d,px):vec4(0.); 
    #ifdef CUT
    cut(vP);
    #endif
    vec3 N=normalize(vN); if(N.y<0.) N=-N; bool fl=N.y>.985, up=N.y>.3;
    vec2 sd=normalize(N.xz+vec2(1e-5,0.)); float r=dot(q,sd)/max(N.y,.3), t=dot(q,vec2(-sd.y,sd.x)); float day=1.-uN;
    float a1=1.-smoothstep(.10,.34,px), a2=1.-smoothstep(.03,.10,px);
    // 屋根材：瓦・スレートの段と継ぎ目。平らな屋根は防水の継ぎ目
    float det=1.; if(!fl&&up){ float f1=fract(r/.27), rw=floor(r/.27); det=1.-.12*smoothstep(.72,.98,f1)*a1+.04*(1.-f1)*a1; det*=1.-.05*smoothstep(.40,.49,abs(fract(t/.30+.5*mod(rw,2.))-.5))*a2; det*=1.+(h21(vec2(floor(t/.30+.5*mod(rw,2.)),rw))-.5)*.10*a2; }
    else if(fl){ det=1.-.16*a1*max(smoothstep(.480,.496,abs(fract(t/1.8)-.5)),smoothstep(.484,.497,abs(fract(r/3.6)-.5))); }
    bool rm=vE>.002&&vE<.0035; float s=sunAt(vP+N*.12,rm?.70:fl?.10:.75); if(rm) n.a=0.; else if(vE>.0035&&vE<.005) s=0.;
    vec3 g=vC*(.93+.10*vn(q*1.3)+.08*(vn(q*7.)-.5)*a2)*det*E(max(dot(N,uSun),0.)*s*day,.80+.20*N.y);
    if(n.a>.01){ float k=smoothstep(85.,26.,d)*(fl?.78:.45); vec3 b=gr(phL(q,fl?2.6:1.6)); n.rgb=mix(n.rgb,b,k); if(fl){ float st=vn(q*.33+7.)*.6+vn(q*1.1+3.)*.4; n.rgb*=1.-.16*k*smoothstep(.50,.80,st)+.06*k*smoothstep(.45,.2,st); } } // 近い屋上：ぼけた写真のにじみを弱め、防水シートの汚れの模様を足す
    vec3 ph=fine(n.rgb,q,px)*mix(1.,det,.75); ph=sh2(ph,mix(1.,s,day*.92));
    vec3 c=light(up?mix(g,ph,n.a):g,vP); float e=vE>.01?min(vE,1.)*uN:0.; gl_FragColor=vec4(fog(mix(c,vC*1.12,e),vP),1.); }`
});

// 高速道路の高架。路面（e = 1）には、上から見た写真を貼る。e = 2 は自分で引いた線で、写真があるときは描かない
export const dkMat = new ShaderMaterial({ uniforms: U, side: DoubleSide,
  vertexShader: `attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN;
  void main(){ vC=c; vE=e; vN=normal; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + PHO + `varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN;
  void main(){ cut(vP); vec3 N=normalize(vN); float d=distance(vP,cameraPosition), s=sunAt(vP+N*.3,.4); vec3 b=vC*E(max(dot(N,uSun),0.)*s*(1.-uN),.78+.22*N.y); if(vE>.5&&uPho>.01){ vec4 f=phG(vP.xz), n=phS(vP.xz,d,max(fwidth(vP.x),fwidth(vP.z))); float w=1.-uLow*(1.-smoothstep(28.,72.,d)); if(vE>1.5){ if(max(f.a,n.a)*w>.5) discard; } else { b=mix(b,f.rgb,f.a*w); b=mix(b,n.rgb,n.a*w); } } gl_FragColor=vec4(fog(light(b,vP),vP),1.); }`
});
