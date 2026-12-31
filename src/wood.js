// 航空写真で緑に見える所に立てる木（画面側）。見分けるのは scan.js（裏）。
// 遠くの木は、街の500m四方ごとに1つにまとめた粗い形。近くの木（約110mまで）は、細かい形に入れかえる
import { BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, DynamicDrawUsage, Mesh, ShaderMaterial, SphereGeometry, CylinderGeometry, CircleGeometry, DoubleSide } from 'three';
import { CH, TAU, tx, ty } from './geo.js';
import { U, HEAD, GV, woodShadow } from './mat.js';
import { URL0 } from './photo.js';

const Z = 16, S = 256, NR = 112; // NR = 細かい形にする距離（m）
const mat = (near) => new ShaderMaterial({
  uniforms: Object.assign({ uAge: { value: 1 } }, U), side: DoubleSide, defines: near ? { NEAR: 1 } : {},
  vertexShader: GV + `attribute vec4 iA; attribute vec4 iC; attribute float k; uniform vec3 uSun; uniform float uAge; varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vK; varying float vH;
  void main(){ float b=gh(iA.xy), d=distance(vec3(iA.x,b+iA.z*.5,iA.y),cameraPosition);
    #ifdef NEAR
      float s=1.-smoothstep(${(NR - 14).toFixed(1)},${NR.toFixed(1)},d);
    #else
      float s=smoothstep(${(NR - 20).toFixed(1)},${(NR - 4).toFixed(1)},d)*(1.-smoothstep(.8,1.,d/mix(430.,1250.,smoothstep(2.4,3.4,iA.w))))*uAge;
    #endif
    if(s<.02){ gl_Position=vec4(2.,2.,2.,1.); return; }
    float a=iC.w*6.2832, c=cos(a), e=sin(a); mat2 r=mat2(c,e,-e,c); vec3 q=position; q.xz=r*q.xz; vec3 p=vec3(iA.x+q.x*iA.w*s,b+q.y*iA.z*s,iA.y+q.z*iA.w*s);
    vN=normalize(vec3(r*normal.xz,normal.y*iA.w/iA.z*2.)); vK=k; vH=clamp((q.y-.26)/.74,0.,1.); vC=k>.5?iC.rgb:vec3(.40,.33,.27); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader: HEAD + `float h3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
  float v3(vec3 p){ vec3 i=floor(p), f=p-i; f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1.,0.,0.)),f.x),mix(h3(i+vec3(0.,1.,0.)),h3(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h3(i+vec3(0.,0.,1.)),h3(i+vec3(1.,0.,1.)),f.x),mix(h3(i+vec3(0.,1.,1.)),h3(i+vec3(1.)),f.x),f.y),f.z); }
  varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vK; varying float vH;
  void main(){ vec3 n=normalize(vN), v=vP-cameraPosition; float L=length(v);
    #ifdef NEAR
      float g=v3(vP*2.1), g2=v3(vP*5.6+7.);
      if(vK>.5&&abs(dot(n,v))/L<.20+.42*(g*.45+g2*.55-.35)) discard; // 枝先のふちを、葉の形にちぎる
      float z=1.-smoothstep(2.5,6.5,L); vec3 a=uCar+vec3(0.,1.,0.)-cameraPosition; float M=length(a); if(M>1.5){ a/=M; float t=dot(v,a); if(t<M+1.) z=max(z,1.-smoothstep(mix(1.5,4.,uCut),mix(3.4,8.,uCut),length(v-a*t))); }
      if(z>.02&&z>h21(floor(gl_FragCoord.xy))*.98+.01) discard; // 自機を隠す葉は、すかす
    #else
      cut(vP); float f=1.-smoothstep(160.,620.,L), g=mix(.5,v3(vP*.95),.45+.55*f), g2=mix(.5,v3(vP*2.6+7.),f);
    #endif
    float b=.66+.36*max(dot(n,uSun),0.)+.10*n.y; vec3 c=vC*b; if(vK>.5) c*=mix(.80,1.10,vH)*mix(.64,1.20,smoothstep(.18,.82,g*.52+g2*.48)); gl_FragColor=vec4(fog(light(c,vP),vP),1.); }`
});
// 形。横は枝の広さの半分を1、高さは木の高さを1とする。k：1 = 葉、0 = 幹
const join = (L) => { const p = [], n = [], k = [], I = []; for (const [g, v] of L) { const o = p.length / 3, a = g.attributes.position.array, b = g.attributes.normal.array; for (let i = 0; i < a.length; i++) { p.push(a[i]); n.push(b[i]); } for (let i = 0; i < a.length / 3; i++) { k.push(v); } for (const i of g.index.array) { I.push(i + o); } } return { position: new BufferAttribute(new Float32Array(p), 3), normal: new BufferAttribute(new Float32Array(n), 3), k: new BufferAttribute(new Float32Array(k), 1), I: new BufferAttribute(new Uint16Array(I), 1) }; };
function farG(R, M, trunk) { // R = [高さ, 広さ] の輪を下から上へ、M = 1周の角の数
  const P = [], I = [], id = []; let sd = 7; const rn = () => { sd = sd * 16807 % 2147483647; return sd / 2147483647 - 0.5; };
  R.forEach(([y, r]) => { const o = []; for (let i = 0; i < (r ? M : 1); i++) { const a = (i + (y > 0.6 ? 0.5 : 0)) / M * TAU, q = r * (1 + rn() * 0.26); o.push(P.length / 3); P.push(Math.cos(a) * q, y + (r ? rn() * 0.07 : 0), Math.sin(a) * q); } id.push(o); });
  for (let l = 0; l + 1 < R.length; l++) { const a = id[l], b = id[l + 1]; for (let i = 0; i < M; i++) { const j = (i + 1) % M; if (a.length === 1) { I.push(a[0], b[i], b[j]); } else if (b.length === 1) { I.push(a[i], b[0], a[j]); } else { I.push(a[i], b[i], a[j], a[j], b[i], b[j]); } } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(P.map((v, i) => (i % 3 === 1 ? (v - 0.6) * 2.4 : v))), 3)); g.setIndex(I); return join(trunk ? [[g, 1], [new CylinderGeometry(0.035, 0.055, 0.42, 3, 1, true).translate(0, 0.15, 0), 0]] : [[g, 1]]);
}
function nearG() { const L = [[new CylinderGeometry(0.026, 0.05, 0.62, 6, 1, true).translate(0, 0.22, 0), 0]]; for (const [x, y, z, r, h] of [[0, 0.64, 0, 0.78, 0.29], [0.44, 0.55, 0.12, 0.56, 0.19], [-0.30, 0.53, 0.42, 0.58, 0.19], [-0.24, 0.60, -0.46, 0.55, 0.20], [0.26, 0.74, -0.34, 0.50, 0.17], [0.04, 0.84, 0.10, 0.52, 0.16]]) { const g = new SphereGeometry(1, 7, 5).scale(r, h, r).translate(x, y, z), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = (p.getY(i) - 0.55) * 2.4, c = p.getZ(i), l = Math.hypot(a, b, c) || 1; n.setXYZ(i, n.getX(i) * 0.55 + a / l * 0.45, n.getY(i) * 0.55 + b / l * 0.45, n.getZ(i) * 0.55 + c / l * 0.45); } L.push([g, 1]); } return join(L); }
// 形の配列は使い回すが、入れ物は街ごとに作る（1つの街を片づけたときに、ほかの街の分まで消えないように）
const cp = (a) => new BufferAttribute(a.array, a.itemSize), inst = (B, a, c, n) => { const g = new InstancedBufferGeometry(); for (const k of ['position', 'normal', 'k']) { if (B[k]) { g.setAttribute(k, cp(B[k])); } } g.setIndex(cp(B.I)); g.setAttribute('iA', a); if (c) { g.setAttribute('iC', c); } g.instanceCount = n; return g; };

export function wood(scene, WD, HG, over, TOUCH) {
  const FM = mat(false), FG = farG([[0.27, 0], [0.42, 0.80], [0.68, 1], [0.90, 0.66], [1, 0]], 6, true), LG = farG([[0.28, 0], [0.50, 0.92], [0.80, 0.86], [0.99, 0]], 5, false), FAR = 300, /* FAR = もっと粗い形にする距離 */ CAP = TOUCH ? 170 : 300, IM = new Map(), cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true }), kx = (tx(1, Z) - tx(0, Z)) * S; let busy = 0, now = 0, num = 0;
  const nA = new InstancedBufferAttribute(new Float32Array(CAP * 4), 4), nC = new InstancedBufferAttribute(new Uint8Array(CAP * 4), 4, true); nA.usage = nC.usage = DynamicDrawUsage;
  const NM = new Mesh(inst(nearG(), nA, nC, 0), mat(true)); { const d = new CircleGeometry(1, 9).rotateX(-Math.PI / 2); const s = new Mesh(inst({ position: d.attributes.position, I: d.index }, nA, null, 0), woodShadow); s.renderOrder = -9; for (const m of [NM, s]) { m.frustumCulled = false; m.matrixAutoUpdate = false; scene.add(m); } NM.sh = s; }
  // 写真のタイル。読めたら画像、読めなければ null
  const img = (id) => { let t = IM.get(id); if (t) { return t; } t = { im: null, st: 0, n: 0 }; IM.set(id, t); if (IM.size > 48) { for (const [k, v] of IM) { if (v.st && k !== id) { IM.delete(k); break; } } } const go = () => { const im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async'; im.onload = () => { t.im = im; t.st = 1; busy--; }; im.onerror = () => { if (++t.n < 3) { setTimeout(go, 900 * t.n); } else { t.st = -1; busy--; } }; im.src = URL0 + Z + '/' + id + '.jpg'; }; busy++; go(); return t; };
  const box = (c) => { const X0 = Math.floor(tx(c.i * CH, Z) * S) - 9, X1 = Math.ceil(tx((c.i + 1) * CH, Z) * S) + 9, Y0 = Math.floor(ty((c.j + 1) * CH, Z) * S) - 9, Y1 = Math.ceil(ty(c.j * CH, Z) * S) + 9, L = []; for (let a = X0 >> 8; a <= X1 - 1 >> 8; a++) { for (let b = Y0 >> 8; b <= Y1 - 1 >> 8; b++) { L.push([a, b]); } } return { X0, Y0, w: X1 - X0, h: Y1 - Y0, L }; };
  function want(x, y, r) { // 自機のまわりの街の木を、近い順に用意する。1回に1つの街
    const L = []; for (const c of WD.CK.values()) { if (c.st !== 3 || c.wd) { continue; } const d = Math.hypot((c.i + 0.5) * CH - x, (c.j + 0.5) * CH - y); if (d < r + CH * 0.7) { L.push([d, c]); } } L.sort((a, b) => a[0] - b[0]); let done = 0;
    for (const [, c] of L.slice(0, 6)) {
      if (!HG.ready((c.i + 0.5) * CH, (c.j + 0.5) * CH, 300)) { continue; } const B = c.wb || (c.wb = box(c)), T = []; for (const [a, b] of B.L) { const id = a + '/' + b, t = IM.get(id) || (busy < 5 ? img(id) : null); T.push(t); } if (T.some((t) => t && t.st < 0)) { c.wd = 'ng'; continue; } if (done || !T.every((t) => t && t.st === 1)) { continue; }
      done = 1; c.wd = 'scan'; if (cv.width < B.w || cv.height < B.h) { cv.width = Math.max(cv.width, B.w); cv.height = Math.max(cv.height, B.h); } B.L.forEach(([a, b], n) => cx.drawImage(T[n].im, a * S - B.X0, b * S - B.Y0)); let D; try { D = cx.getImageData(0, 0, B.w, B.h).data; } catch (e) { c.wd = 'ng'; continue; }
      const Y1 = ty(c.j * CH, Z) * S, tp = c.TP.slice(); c.onScan = (o) => fill(c, o); WD.scan(c, { px: D.buffer, w: B.w, h: B.h, X: tx(c.i * CH, Z) * S - B.X0, Y: Y1 - B.Y0, kx, ky: (Y1 - ty((c.j + 1) * CH, Z) * S) / CH, tp }, [D.buffer, tp.buffer]);
    }
  }
  function fill(c, o) { // 水面と、高架の上は除く
    c.onScan = null; c.wb = null; c.wd = 'ok'; let n = 0; const a = o.a, q = o.c; for (let i = 0; i < a.length; i += 4) { if (HG.wat(a[i], -a[i + 1]) || over(a[i], -a[i + 1])) { continue; } if (n !== i) { a.copyWithin(n, i, i + 4); q.copyWithin(n, i, i + 4); } n += 4; } n /= 4; c.wa = a.subarray(0, n * 4); c.wc = q.subarray(0, n * 4); num += n; if (!n) { return; }
    // 枝の広い順に並んでいるので、遠くでは、大きい木だけを描ける
    let big = 0; while (big < n && a[big * 4 + 3] > 2.45) { big++; } c.wn = [n, big]; const A = new InstancedBufferAttribute(a.slice(0, n * 4), 4), C = new InstancedBufferAttribute(q.slice(0, n * 4), 4, true), t0 = now, age = () => { const v = Math.min(1, (now - t0) / 0.7); FM.uniforms.uAge.value = v * (2 - v); FM.uniformsNeedUpdate = true; };
    c.wm = [FG, LG].map((G) => { const m = new Mesh(inst(G, A, C, n), FM); m.onBeforeRender = age; WD.add(c, m, 0); m.visible = false; return m; });
  }
  function show(x, y, on) { for (const c of WD.CK.values()) { if (!c.wm) { continue; } const d = Math.hypot(Math.max(c.i * CH - x, 0, x - c.i * CH - CH), Math.max(c.j * CH - y, 0, y - c.j * CH - CH)), lo = d > FAR; c.wm[0].visible = on && !lo; c.wm[1].visible = on && lo; c.wm[1].geometry.instanceCount = d > 440 ? c.wn[1] : c.wn[0]; } }
  let nt = 0; function near(p, dt, on, shd) { // p = カメラの場所。近くの木を選び直す
    now += dt; NM.visible = on; NM.sh.visible = on && shd; nt -= dt; if (!on || nt > 0) { return; } nt = 0.22; const R = NR + 14, X = p.x, Y = -p.z, L = [];
    for (const c of WD.CK.values()) { if (!c.wa || Math.max(c.i * CH - X, X - c.i * CH - CH, c.j * CH - Y, Y - c.j * CH - CH) > R) { continue; } const A = c.wa; for (let i = 0; i < A.length; i += 4) { const dx = A[i] - X, dz = A[i + 1] - p.z; if (Math.abs(dx) < R && Math.abs(dz) < R) { const h = p.y - HG.B(A[i], -A[i + 1]) - A[i + 2] / 2, d = dx * dx + dz * dz + h * h; if (d < R * R) { L.push([d, c, i]); } } } }
    if (L.length > CAP) { L.sort((a, b) => a[0] - b[0]); L.length = CAP; } L.forEach(([, c, i], n) => { for (let k = 0; k < 4; k++) { nA.array[n * 4 + k] = c.wa[i + k]; nC.array[n * 4 + k] = c.wc[i + k]; } }); nA.needsUpdate = nC.needsUpdate = true; NM.geometry.instanceCount = NM.sh.geometry.instanceCount = L.length;
  }
  const retry = () => { for (const c of WD.CK.values()) { if (c.wd === 'ng') { c.wd = null; } } for (const [k, t] of IM) { if (t.st < 0) { IM.delete(k); } } };
  return { want, near, show, retry, num: () => num, NM, FM };
}
