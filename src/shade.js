// 影の地図。街は「真上から見た高さ」だけで形が決まるので、高さを1枚の絵に描き、
// 太陽の向きへ 1・2・4・8…マスとずらして重ねると、「その場所では何mの高さまで影か」が、全部の点で一度に出る。
// 街は動かないので、自機が動いて範囲が変わったときと、新しい街が届いたときだけ作り直す（毎コマの重さは、絵を1〜2回読むだけ）
import { WebGLRenderTarget, HalfFloatType, LinearFilter, OrthographicCamera, Scene, Mesh, PlaneGeometry, ShaderMaterial, Vector4, Color, DoubleSide, NoBlending } from 'three';
import { U, SUN } from './mat.js';

const HL = Math.hypot(SUN.x, SUN.z), DX = SUN.x / HL, DZ = SUN.z / HL, TAN = SUN.y / HL; // 太陽のある方角（横の向き）と、1m進むごとに上がる高さ
U.uSe.value.set(DX, DZ, TAN, 0);
// 真上から見た高さ。写真のときに描かない飾りの塔屋（e = 0.0002）は、影も落とさない
const HM = new ShaderMaterial({ side: DoubleSide, blending: NoBlending,
  vertexShader: `attribute float e; varying float vY; varying float vE; void main(){ mat4 m=modelMatrix;
    #ifdef USE_INSTANCING
      m=m*instanceMatrix;
    #endif
    vec4 p=m*vec4(position,1.); vY=p.y; vE=e; gl_Position=projectionMatrix*viewMatrix*p; }`,
  fragmentShader: `precision highp float; varying float vY; varying float vE; void main(){ if(vE>.0001&&vE<.005) discard; gl_FragColor=vec4(vY,vY,0.,1.); }` });
const QV = 'varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }';
const SW = new ShaderMaterial({ depthTest: false, depthWrite: false, blending: NoBlending, uniforms: { t: { value: null }, o: { value: new Vector4() } }, vertexShader: QV,
  fragmentShader: 'precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; void main(){ vec4 a=texture2D(t,vU); float v=vU.y+o.x, b=v>1.?0.:texture2D(t,vec2(vU.x,v)).r; gl_FragColor=vec4(max(a.r,b-o.y),a.g,0.,1.); }' });
// 斜めの屋根のふちが段々になるのをならす。となりとの差が小さいときだけ混ぜる（電柱や角の影は太らせない）
const SM = new ShaderMaterial({ depthTest: false, depthWrite: false, blending: NoBlending, uniforms: { t: { value: null }, o: { value: new Vector4() } }, vertexShader: QV,
  fragmentShader: 'precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; void main(){ vec4 c=texture2D(t,vU); float s=c.r, w=1.; for(int i=1;i<=4;i++){ float d=float(i), k=1.-d*.2, lim=o.y*(d+.6); float a=texture2D(t,vU+vec2(o.x*d,0.)).r, b=texture2D(t,vU-vec2(o.x*d,0.)).r; float p=k*step(abs(a-c.r),lim), q=k*step(abs(b-c.r),lim); s+=a*p+b*q; w+=p+q; } gl_FragColor=vec4(s/w,c.g,0.,1.); }' });
const BL = new ShaderMaterial({ depthTest: false, depthWrite: false, blending: NoBlending, uniforms: { t: { value: null }, o: { value: new Vector4() } }, vertexShader: QV, // o = ずらす向き、読む色（1 = 緑）
  fragmentShader: 'precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; float g(float k){ vec4 c=texture2D(t,vU+o.xy*k); return min(o.z>.5?c.g:c.r,40.); } void main(){ float s=g(0.)*.20+(g(-1.)+g(1.))*.165+(g(-2.)+g(2.))*.115+(g(-3.)+g(3.))*.075+(g(-4.)+g(4.))*.045; gl_FragColor=vec4(s,s,0.,1.); }' });

export function shade(R, scene, lite) {
  const qs = new Scene(), qc = new OrthographicCamera(-1, 1, 1, -1, 0, 1), qm = new Mesh(new PlaneGeometry(2, 2), SW); qm.frustumCulled = false; qs.add(qm); const cc = new Color();
  const rt = (n, d) => new WebGLRenderTarget(n, n, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: d, stencilBuffer: false, generateMipmaps: false });
  const pass = (m, to) => { qm.material = m; R.setRenderTarget(to); R.render(qs, qc); };
  // n = 絵の画素の数、w0 = 何m四方か（道を走るあいだは狭くして細かくする）、uT = 影の絵、uC =（中心x, 中心z, 1/幅, あり）、bl = まわりの建物の高さをぼかした絵（すき間の暗がり用）
  function level(n, w0, uT, uC, bl) {
    let a = rt(n, true), b = rt(n, true), w = w0; const cam = new OrthographicCamera(-w / 2, w / 2, w / 2, -w / 2, 1, 700), k = bl ? [rt(bl, false), rt(bl, false)] : null; cam.layers.set(1); cam.up.set(DX, 0, DZ);
    let u0 = 1e9, v0 = 1e9, dirty = true, tm = -1e9;
    function run(x, z, now, w1) {
      if (w1 && w1 !== w) { w = w1; dirty = true; tm = -1e9; cam.left = cam.bottom = -w / 2; cam.right = cam.top = w / 2; cam.updateProjectionMatrix(); } const px = w / n, nb = Math.min(11, Math.ceil(Math.log2(130 / px + 1))), g = px * 8, u = Math.round((-x * DZ + z * DX) / g) * g, v = Math.round((x * DX + z * DZ + w * 0.10) / g) * g; // 太陽の側を広めに取る
      if (!(Math.max(Math.abs(u - u0), Math.abs(v - v0)) > w * 0.10 || (dirty && now - tm > 220))) { return false; } u0 = u; v0 = v; dirty = false; tm = now;
      const cx = -u * DZ + v * DX, cz = u * DX + v * DZ; cam.position.set(cx, 500, cz); cam.lookAt(cx, 0, cz); cam.updateMatrixWorld(true);
      const p = R.getRenderTarget(), al = R.getClearAlpha(), ac = R.autoClear; R.getClearColor(cc); R.setClearColor(0, 1); R.autoClear = true; scene.overrideMaterial = HM; R.setRenderTarget(a); R.render(scene, cam); scene.overrideMaterial = null;
      if (k) { BL.uniforms.t.value = a.texture; BL.uniforms.o.value.set(2.2 / w, 0, 1, 0); pass(BL, k[0]); BL.uniforms.t.value = k[0].texture; BL.uniforms.o.value.set(0, 2.2 / w, 0, 0); pass(BL, k[1]); U.uA0.value = k[1].texture; }
      for (let i = 0; i < nb; i++) { const s = 2 ** i; SW.uniforms.t.value = a.texture; SW.uniforms.o.value.set(s / n, s * px * TAN, 0, 0); pass(SW, b); const t = a; a = b; b = t; }
      SM.uniforms.t.value = a.texture; SM.uniforms.o.value.set(1 / n, px * TAN * 1.05, 0, 0); pass(SM, b); { const t = a; a = b; b = t; }
      uT.value = a.texture; uC.value.set(cx, cz, 1 / w, 1); if (bl) { U.uSe.value.w = 1 / n; } R.setRenderTarget(p); R.setClearColor(cc, al); R.autoClear = ac; return true;
    }
    return { run, dirt: () => { dirty = true; }, end: () => { a.dispose(); b.dispose(); if (k) { k.forEach((t) => t.dispose()); } } };
  }
  const N = level(lite ? 1024 : 2048, lite ? 420 : 560, U.uS0, U.uSc, lite ? 192 : 256), F = level(lite ? 768 : 1024, lite ? 1500 : 2300, U.uS1, U.uSd, 0);
  let tn = 0; return { run: (x, z, now, low) => { const q = N.run(x, z, now, low ? (lite ? 220 : 300) : (lite ? 420 : 560)); if (!q || tn++ < 4) { F.run(x, z, now); } }, dirt: () => { N.dirt(); F.dirt(); }, end: () => { N.end(); F.end(); } }; // 2枚とも作り直すときは、次のコマに分ける
}
