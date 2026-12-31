// 色と光。影の計算は持たず、向きと高さから明るさを決める（スマホで軽く動かすため）
import { ShaderMaterial, Color, Vector2, Vector3, Vector4, DoubleSide, FrontSide, BackSide, CustomBlending, SrcAlphaFactor, OneMinusSrcAlphaFactor, ZeroFactor, OneFactor } from 'three';
import { GX0, GY0, GS, GW, GH } from './geo.js';

export const SUN = new Vector3(-0.5, 0.74, 0.58).normalize();
export const U = {
  uN: { value: 0 },                                  // 夜の度合い 0〜1
  uSun: { value: SUN },
  uFog: { value: new Color('#dfe8ec') },
  uFogR: { value: new Vector2(240, 620) },
  uCar: { value: new Vector3() },
  uDir: { value: new Vector2(1, 0) },
  uTime: { value: 0 },
  uBrake: { value: 0 },
  uSpot: { value: new Vector4(0, 0, 10, 1) },         // 夜にヘリが照らす丸：場所・半径・強さ
  uPho: { value: 0 }, uLow: { value: 0 },             // 航空写真を貼っているか、道の高さにいるか
  uPh: { value: null }, uPf: { value: null }, uPm: { value: new Vector4() }, uPn: { value: new Vector4() }, uPc: { value: new Vector4(0, 0, 1, 1) }, // 近くの写真・遠くの写真・貼る位置・（中心x, 中心z, 近くの半径, 遠くの半径）
  uCut: { value: 0 },                                // 上から見るとき、車を隠す建物をくり抜く
  uG: { value: null }, uD: { value: null },          // 土地の高さ（8mの升目）と、高架の足もとの高さ（64mの升目）
  uC: { value: new Vector4() }                       // 地面の網の真ん中（x, z）と、自機の場所（x, z）
};
export const HEAD = `
precision highp float;
uniform float uN; uniform vec3 uSun; uniform vec3 uFog; uniform vec2 uFogR; uniform vec3 uCar; uniform vec2 uDir; uniform float uTime; uniform float uBrake; uniform float uCut; uniform vec4 uSpot;
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float beamC(vec3 w){ vec2 v=w.xz-uCar.xz; float l=length(v); float c=dot(v,uDir)/max(l,.01); return uN*smoothstep(.80,.97,c)*smoothstep(46.,5.,l)*smoothstep(1.2,3.5,l)*smoothstep(7.,1.,w.y-uCar.y)*smoothstep(-3.,-1.4,w.y-uCar.y); }
float beam(vec3 w){ if(uSpot.w<0.) return beamC(w); float l=length(w.xz-uSpot.xy); return uN*uSpot.w*smoothstep(uSpot.z,uSpot.z*.55,l)*step(w.y,uCar.y+1.); }
vec3 light(vec3 c, vec3 w){ vec3 n=c*vec3(.17,.20,.30); return mix(c,n,uN)+c*vec3(1.,.93,.78)*beam(w)*.95; }
void cut(vec3 w){ if(uCut<.5) return; vec3 a=uCar+vec3(0.,1.,0.)-cameraPosition; float L=length(a); a/=L; vec3 v=w-cameraPosition; float t=dot(v,a); if(t>L-1.5) return; float d=length(v-a*t); float k=1.-smoothstep(4.,9.,d); if(k>.98||k>h21(floor(gl_FragCoord.xy))*.999+.001) discard; }
vec3 fog(vec3 c, vec3 w){ float d=distance(w,cameraPosition); float f=smoothstep(uFogR.x,uFogR.y,d); return mix(c,uFog,f); }
`;
// 土地の高さ（頂点を持ち上げるところで使う）。q = (x, z)。gh = なめらかにつないだ高さ、gt = 地面の網とぴったり同じ高さ、gl = 坂の向きで変わる明るさ、gd = 高架の足もと
const f1 = (v) => v.toFixed(1); export const GV = `uniform highp sampler2D uG; uniform highp sampler2D uD;
float gh(vec2 q){ return texture2D(uG,vec2((q.x-(${f1(GX0 - GS / 2)}))/${f1(GW * GS)},(-q.y-(${f1(GY0 - GS / 2)}))/${f1(GH * GS)})).r; }
float gt(vec2 q){ vec2 p=clamp(vec2(q.x-(${f1(GX0)}),-q.y-(${f1(GY0)}))/${f1(GS)},vec2(0.),vec2(${f1(GW - 2)},${f1(GH - 2)})), i=floor(p), f=p-i; ivec2 k=ivec2(i); float a=texelFetch(uG,k,0).r, d=texelFetch(uG,k+ivec2(1,1),0).r; if(f.x>=f.y){ float b=texelFetch(uG,k+ivec2(1,0),0).r; return a+(b-a)*f.x+(d-b)*f.y; } float c=texelFetch(uG,k+ivec2(0,1),0).r; return a+(c-a)*f.y+(d-c)*f.x; }
float gl(vec2 q,float g){ vec2 n=vec2(gh(q-vec2(g,0.))-gh(q+vec2(g,0.)),gh(q-vec2(0.,g))-gh(q+vec2(0.,g)))/(2.*g); vec3 u=normalize(vec3(-.5,.74,.58)); return dot(normalize(vec3(n.x,1.,n.y)),u)-u.y; }
float gd(vec3 a){ vec2 t=texture2D(uD,vec2((a.x-(${f1(GX0)}))/${f1(GW * GS)},(-a.y-(${f1(GY0)}))/${f1(GH * GS)})).rg; return mix(gh(a.xy),a.z>0.?t.x:t.y,smoothstep(1.5,7.,abs(a.z))); }
`;
const SHD = 'c*=clamp(1.+vG*mix(1.5,.95,uPho),.62,1.28);'; // 坂の明るさ
// 地面に重ねる物は、斜面に少し埋もれても見えるように、見る人のほうへ寄せて描く（寄せる量は、離れた距離の何割か）
const up = (k) => `gl_Position.z+=projectionMatrix[3][2]*${(k / (1 - k)).toFixed(4)};`;
// 航空写真。近く（細かい）と遠く（粗い）の2枚。a = 貼れる度合い
export const PHO = `uniform sampler2D uPh; uniform sampler2D uPf; uniform vec4 uPm; uniform vec4 uPn; uniform vec4 uPc; uniform float uPho; uniform float uLow;
vec4 phN(vec2 q){ vec4 t=texture2D(uPh,vec2(q.x*uPm.x+uPm.y,q.y*uPm.z+uPm.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.z*.84,uPc.z*.97,distance(q,uPc.xy)))); }
vec4 phF(vec2 q){ vec4 t=texture2D(uPf,vec2(q.x*uPn.x+uPn.y,q.y*uPn.z+uPn.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.w*.86,uPc.w*.98,distance(q,uPc.xy)))); }
`;

// 壁。uv = 端からの長さ・地面からの高さ。w = (壁の長さ, 建物の高さ, 種類, 乱数)
export const wallMat = new ShaderMaterial({
  uniforms: U, side: FrontSide,
  vertexShader: GV + `
  attribute vec2 a; attribute vec4 w; attribute vec3 c; attribute vec2 n2; attribute vec2 r;
  varying vec2 vA; flat varying vec4 vW; varying vec3 vC; varying vec3 vP; varying float vS;
  uniform vec3 uSun;
  void main(){ vW=w; vC=c; vec4 p=vec4(position,1.); float b=gh(r); p.y=a.y>0.?b+p.y:min(b,gh(p.xz))-2.; vA=vec2(a.x,p.y-b); vP=p.xyz; // r = 建物の高さの基準にする所（道に面した壁の前）。壁の下は、坂の下の地面までのばす
    float d=n2.x*uSun.x+n2.y*uSun.z; vS=.74+.34*max(d,0.)+.10*min(d,0.); gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + `
  varying vec2 vA; flat varying vec4 vW; varying vec3 vC; varying vec3 vP; varying float vS;
  // 店のガラスの中：棚と、奥の明かり。ときどき閉まったシャッター
  vec3 shopf(float x,float y,float r){ if(r<.16) return vec3(.74,.75,.74)*(.92+.08*step(.5,fract(y*6.)));
    vec3 a=mix(vec3(.52,.60,.65),vec3(.90,.83,.68),.35+.5*fract(r*7.)); float sh=step(.86,fract(y*1.35+r))*step(y,1.9); a*=1.-.28*sh; a*=mix(.78,1.08,smoothstep(.1,2.4,y)); return a*(1.-.25*step(y,.42)); }
  void main(){ cut(vP);
    float L=vW.x, H=vW.y, k=floor(vW.z+.5), sd=vW.w;
    float fh=H<6.?2.7:2.95, fl=floor(vA.y/fh), fv=vA.y/fh-fl, top=step((fl+1.)*fh-.35,H);
    vec3 col=mix(vC,vec3(.66,.65,.62),step(vA.y,0.)); float lum=vS*mix(.80,1.,smoothstep(0.,3.,vA.y));
    vec3 em=vec3(0.);
    float cw= k<.5?3.6 : k<1.5?2.7 : k<2.5?3.4 : k<3.5?2.2 : 5.;
    float n=max(1.,floor(L/cw)); float u=vA.x/L*n; float cu=floor(u), fu=u-cu; float id=h21(vec2(cu+sd*91.,fl+sd*37.));
    vec2 fw=vec2(fwidth(vA.x/L*n),fwidth(vA.y/fh)); float far=smoothstep(.12,.45,max(fw.x,fw.y));
    vec2 aa=max(fw,vec2(.004));
    #define BOX(x,a1,b1,s) (smoothstep(a1-s,a1+s,x)*(1.-smoothstep(b1-s,b1+s,x)))
    float win=0., cov=0.; vec3 glass=mix(vec3(.30,.36,.42),vec3(.58,.67,.73),h11(id*77.)*.55+.18*fv);
    float ok=step(1.6,L)*top*step(0.,vA.y);
    if(k<.5){ float p=step(id,.42); win=BOX(fu,.34,.62,aa.x)*BOX(fv,.44,.78,aa.y)*p*ok; cov=.045; }
    else if(k<1.5){ float p=step(id,.86); float g=step(fl,.5); win=BOX(fu,.18,.80,aa.x)*BOX(fv,mix(.34,.06,g*step(id,.35)),.80,aa.y)*p*ok; cov=.26; }
    else if(k<2.5){ // 集合住宅：手すりと、奥まった掃き出し窓
      float rail=1.-smoothstep(.36-aa.y,.36+aa.y,fv); float rec=BOX(fu,.05,.95,aa.x)*BOX(fv,.38,.90,aa.y)*ok*step(.5,fl);
      col=mix(col,col*1.06,rail*(1.-far)); win=rec*BOX(fu,.12,.88,aa.x)*BOX(fv,.38,.84,aa.y); cov=.34; lum*=mix(1.,.80,rec*(1.-far)); }
    else if(k<3.5){ win=BOX(fu,.07,.93,aa.x)*BOX(fv,.28,.80,aa.y)*ok; cov=.42; }
    else { win=BOX(fu,.05,.95,aa.x)*BOX(fv,.45,.72,aa.y)*ok*step(id,.8); cov=.2; }
    float w=mix(win,cov*ok,far);
    // 1階が店：大きいガラスと、上の看板の帯
    float shop=step(9.5,vW.z);
    if(shop>.5){ k-=10.; }
    vec3 c=mix(col,glass,w);
    float lit=step(id,.46)*win*(1.-far)+far*w*.30; em+=vec3(1.,.80,.48)*lit*(.55+.45*h11(id*13.));
    if(shop>.5 && vA.y<3.7 && H>3.2){
      float sn=max(1.,floor(L/3.)); float su=vA.x/L*sn; float sf=fract(su); float s1=fwidth(su)+.004;
      float g=BOX(sf,.05,.95,s1)*BOX(vA.y,.12,2.62,.03); float band=BOX(vA.y,2.82,3.55,.03);
      float hu=h11(sd*17.+floor(L)); vec3 bc=hu<.16?vec3(.72,.20,.16):hu<.30?vec3(.16,.36,.27):hu<.44?vec3(.17,.29,.46):hu<.58?vec3(.86,.83,.76):hu<.72?vec3(.80,.47,.17):hu<.86?vec3(.36,.26,.21):vec3(.24,.27,.30);
      c=mix(col*.94,shopf(sf,vA.y,h21(vec2(floor(su),sd*9.))),g); c=mix(c,mix(bc,vec3(.86),.22),band); em=vec3(1.,.86,.62)*g*.85+bc*band*.7; lum=mix(lum,max(lum,.82),max(g,band)); }
    c*=lum; c*=1.-.05*step(H-.4,vA.y);
    c=light(c,vP)+em*uN;
    gl_FragColor=vec4(fog(c,vP),1.);
  }`
});

// いちばん下の地面：標高の形をした網。敷地の色の上に、遠くの写真、近くの写真。
// e = (粗い段の、となりの点への向き x・z, 升目の大きさ)。段の外側では、次の粗い段と同じ形になるように、少しずつ粗くする
export const hillMat = new ShaderMaterial({
  uniforms: U, side: FrontSide,
  vertexShader: GV + `attribute vec3 e; uniform vec4 uC; varying vec3 vP; varying float vG;
  void main(){ vec2 q=position.xz+uC.xy; float d=max(abs(q.x-uC.z),abs(q.y-uC.w)), m=clamp((d-30.*e.z)/(8.*e.z),0.,1.), h=gh(q); if(m>0.&&(e.x!=0.||e.y!=0.)) h=mix(h,.5*(gh(q+e.xy)+gh(q-e.xy)),m);
    vG=gl(q,max(e.z,8.)); vP=vec3(q.x,h,q.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
  fragmentShader: HEAD + PHO + `varying vec3 vP; varying float vG;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), nr=smoothstep(60.,8.,d); vec3 c=vec3(.812,.796,.749); c*=.95+.10*vn(q*.35); c*=1.-.06*nr*vn(q*3.);
    vec4 f=phF(q), n=phN(q); c=mix(c,f.rgb,f.a); c=mix(c,n.rgb,n.a); ${SHD} gl_FragColor=vec4(fog(light(c,vP),vP),1.); }`
});
// 道・歩道・空き地。重ね塗りの順に1つのまとまりで描く。t = 種類、k = 0：写真のときは近くだけ、1：いつも、2：絵のときだけ
export const groundMat = new ShaderMaterial({
  uniforms: U, depthWrite: false, side: DoubleSide, transparent: false, blending: CustomBlending, blendSrc: SrcAlphaFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor,
  vertexShader: GV + `attribute vec3 c; attribute float t; attribute float k; varying vec3 vC; varying float vT; varying float vK; varying vec3 vP; varying float vG;
  void main(){ vC=c; vT=t; vK=k; vec4 p=vec4(position,1.); p.y+=gh(p.xz); vG=gl(p.xz,8.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; ${up(0.06)} }`,
  fragmentShader: HEAD + PHO + `varying vec3 vC; varying float vT; varying float vK; varying vec3 vP; varying float vG;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz; float a=1.;
    if(uPho>.01&&(vK<.5||vK>1.5)){ float v=max(phN(q).a,phF(q).a); a=vK<.5?mix(1.,uLow*(1.-smoothstep(28.,72.,d)),v):1.-v; if(a<.004) discard; }
    if(vT<.5){ c*=.95+.10*vn(q*.35); c*=1.-.06*nr*vn(q*3.); }
    else if(vT<1.5){ c*=.96+.08*vn(q*.22); c*=1.+nr*(.07*(h21(floor(q*34.))-.5)); }  // アスファルト
    else if(vT<2.5){ float n=vn(q*.18); c=mix(c,c*vec3(1.10,1.02,.84),smoothstep(.45,.75,n)); c*=.92+.16*vn(q*1.7); } // 草地
    else if(vT<3.5){ vec2 g=abs(fract(q*vec2(1.,1.)/ .6)-.5); float l=smoothstep(.47,.5,max(g.x,g.y)); c*=1.-.10*l*nr; }  // 歩道の敷石
    else if(vT<4.5){ c*=.85+.3*h21(floor(q*7.))*nr+.15*(1.-nr); }                       // 砂利
    else if(vT>5.5){ c*=.94+.12*vn(q*.12+uTime*.05); }                                   // 水
    ${SHD} c=light(c,vP); gl_FragColor=vec4(fog(c,vP),a); }`
});

// 橋の路面。地面と同じ色で、高架の影だけ頂点に持たせる
export const deckMat = new ShaderMaterial({
  uniforms: U, side: DoubleSide,
  vertexShader: GV + `attribute vec3 c; attribute float t; attribute float sh; varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vC=c; vT=t; vH=sh; vec4 p=vec4(position,1.); p.y+=gt(p.xz); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + `varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz;
    if(vT<1.5){ c*=.96+.08*vn(q*.22); c*=1.+nr*(.07*(h21(floor(q*34.))-.5)); }
    c=light(c,vP); c=mix(c,vec3(.10,.14,.24),.38*(1.-uN)*smoothstep(.3,.7,vH)); gl_FragColor=vec4(fog(c,vP),1.); }`
});

// 地面に落ちる影。重なっても濃くならないように、型（ステンシル）で1回だけ塗る
const shadow = (defines) => new ShaderMaterial({ defines,
  uniforms: U, depthWrite: false, transparent: false, blending: CustomBlending, blendSrc: SrcAlphaFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor, side: DoubleSide,
  stencilWrite: true, stencilRef: 1, stencilFunc: 517 /* NotEqual */, stencilZPass: 7681 /* Replace */,
  vertexShader: GV + `varying vec3 vP;
  #ifdef WOOD
    attribute vec4 iA; // 木の影：場所（x, z）・高さ・枝の広さ
    void main(){ float h=iA.z, d=distance(iA.xy,cameraPosition.xz); vec2 q=iA.xy+vec2(.6757,-.7838)*vec2(1.,1.)*h*.62+position.xz*iA.w*1.05*(1.-smoothstep(100.,122.,d)); vec4 p=vec4(q.x,gh(q),q.y,1.);
  #else
    void main(){ vec4 p=vec4(position,1.); p.y+=gh(p.xz);
  #endif
    vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; ${up(0.17)} }`,
  fragmentShader: HEAD + `varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); float a=.38*(1.-uN)*(1.-smoothstep(uFogR.x*.6,uFogR.y*.8,d)); gl_FragColor=vec4(.10,.14,.24,a); }`
});
export const shadowMat = shadow({}), woodShadow = shadow({ WOOD: 1 });

// 小物と車・高架・電車。e = 夜に光る強さ（1より大きい値はブレーキ灯）
// 高さの決め方：GI = 木や電柱（根もとの地面から）、GO = 地面に置いた物（1点ずつの地面から）、GA = 高架（ax = 高架の真ん中の場所と高さ。マイナスは都営三田線）、GF = 柱（足もとは地面まで）。どれも無ければ、書いた高さのまま
export function litMat(opt) {
  return new ShaderMaterial(Object.assign({
    uniforms: U, side: DoubleSide, defines: {},
    vertexShader: GV + `attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying vec3 vL;
    #ifdef GA
      attribute vec3 ax;
    #endif
    uniform vec3 uSun;
    void main(){ mat4 m=modelMatrix; vC=c;
      #ifdef USE_INSTANCING
        m=m*instanceMatrix;
      #endif
      #ifdef USE_INSTANCING_COLOR
        if(c.r>.989&&c.g<.012&&c.b>.989) vC=instanceColor; else vC=c;
      #endif
      vE=e; vL=position; vec3 n=normalize(mat3(m)*normal); float d=dot(n,uSun); vS=.66+.30*max(d,0.)+.14*n.y+.06*min(d,0.);
      vec4 p=m*vec4(position,1.);
      #ifdef GI
        p.y+=gh(m[3].xz);
      #endif
      #ifdef GO
        p.y+=gt(p.xz);
      #endif
      #ifdef GA
        #ifdef GF
          if(position.y<.01) p.y=gh(p.xz)-1.; else
        #endif
        p.y+=gd(ax);
      #endif
      vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
    fragmentShader: HEAD + `varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying vec3 vL;
    void main(){ vec3 b=vC*min(vS,1.12); vec3 c=light(b,vP);
      #ifdef CAR
        c=mix(b,b*vec3(.46,.48,.58),uN);
      #endif
      float e=min(vE,1.)*uN*(vE>1.5?0.:1.); if(vE>1.5) e=max(uBrake,.55*uN);
      c=mix(c,vC*1.12,e); gl_FragColor=vec4(fog(c,vP),1.); }`
  }, opt || {}));
}
export const lineMat = new ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false,
  vertexShader: GV + `attribute vec4 q; varying vec3 vP; void main(){ vec4 p=vec4(position,1.); vec2 d=q.zw-q.xy; p.y+=mix(gh(q.xy),gh(q.zw),clamp(dot(p.xz-q.xy,d)/max(dot(d,d),.01),0.,1.)); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + `varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); gl_FragColor=vec4(mix(vec3(.16,.17,.19),vec3(.02),uN),.62*(1.-smoothstep(50.,130.,d))); }`
});
export const skyMat = new ShaderMaterial({
  uniforms: U, side: BackSide, depthTest: false, depthWrite: false,
  vertexShader: `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p; }`,
  fragmentShader: HEAD + `varying vec3 vD; void main(){ vec3 d=normalize(vD); float h=clamp(d.y,0.,1.);
    vec3 day=mix(uFog,vec3(.42,.65,.86),pow(h,.55)); vec2 q=d.xz/(d.y+.18); float cl=vn(q*1.6)*.6+vn(q*3.7+7.)*.3+vn(q*8.)*.1; day=mix(day,vec3(1.),smoothstep(.52,.78,cl)*smoothstep(.02,.25,h)*.75);
    vec3 ngt=mix(uFog,vec3(.03,.045,.10),pow(h,.5)); float st=step(.9975,h21(floor(d.xz/(d.y+.3)*190.)))*smoothstep(.08,.4,h); ngt+=st*.55;
    gl_FragColor=vec4(mix(day,ngt,uN),1.); }`
});

// 屋根。写真を貼るときは、上を向いた面だけ写真にする。e = 0.0002 は飾りの塔屋なので、写真のときは描かない
export const roofMat = new ShaderMaterial({ uniforms: U, side: DoubleSide,
  vertexShader: GV + `attribute vec3 c; attribute float e; attribute vec2 r; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying float vY; uniform vec3 uSun;
  void main(){ vC=c; vE=e; vY=normal.y; vS=.66+.30*max(dot(normal,uSun),0.)+.14*normal.y; vec4 p=vec4(position,1.); p.y+=gh(r); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + PHO + `varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying float vY;
  void main(){ vec4 n=uPho>.01?phN(vP.xz):vec4(0.); if(vE>.0001&&vE<.001&&n.a>.5) discard; cut(vP); vec3 b=vC*min(vS,1.12); vec3 c=light(vY>.3?mix(b,n.rgb,n.a):b,vP); float e=vE>.01?min(vE,1.)*uN:0.; gl_FragColor=vec4(fog(mix(c,vC*1.12,e),vP),1.); }`
});

// 高速道路の高架。路面（e = 1）には、上から見た写真を貼る。e = 2 は自分で引いた線で、写真があるときは描かない
// ax = 高架の真ん中の場所と高さ。川を渡る橋（SPAN）は、画面側で高さまで決めてあるので、書いた高さのまま
const deck = (defines) => new ShaderMaterial({ uniforms: U, side: DoubleSide, defines,
  vertexShader: GV + `attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; uniform vec3 uSun;
  #ifndef SPAN
    attribute vec3 ax;
  #endif
  void main(){ vC=c; vE=e; vS=.66+.30*max(dot(normal,uSun),0.)+.14*normal.y; vec4 p=vec4(position,1.);
    #ifndef SPAN
      p.y+=gd(ax);
    #endif
    vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: HEAD + PHO + `varying vec3 vC; varying float vE; varying vec3 vP; varying float vS;
  void main(){ cut(vP); vec3 b=vC*min(vS,1.12); if(vE>.5&&uPho>.01){ vec4 f=phF(vP.xz), n=phN(vP.xz); float w=1.-uLow*(1.-smoothstep(28.,72.,distance(vP,cameraPosition))); if(vE>1.5){ if(max(f.a,n.a)*w>.5) discard; } else { b=mix(b,f.rgb,f.a*w); b=mix(b,n.rgb,n.a*w); } } gl_FragColor=vec4(fog(light(b,vP),vP),1.); }`
});
export const dkMat = deck({}), spanMat = deck({ SPAN: 1 });
