// 店の看板。地図に載っている店の名前を、道に面した壁に付ける。名前だけを自分で描き、店のマークや実物の色は使わない
import { BufferGeometry, BufferAttribute, Mesh, ShaderMaterial, CanvasTexture, LinearMipmapLinearFilter, LinearFilter, DoubleSide } from 'three';
import { U, HEAD } from './mat.js';

const NOT = /商店街|公園|広場|緑地|庭園|農園|遊び場|グラウンド|コート|図書館|児童館|集会|会議|手続き|相談|史跡|文化財|寺|神社|名所|ホール|美術館|博物館|動物園|学校|病院|保育|配達/; // 看板を出さない種類
const MIN = /そば|うどん|寿司|すし|和食|和菓子|割烹|鮨|懐石|茶/;
const COL = [['#a3281c', '#fff'], ['#1d5a3c', '#fff'], ['#1f3a68', '#fff'], ['#f3efe4', '#2a2622'], ['#f6f4ee', '#8c1f1f'], ['#c77b1e', '#fff'], ['#3a2c25', '#f3e6c8'], ['#24282c', '#fff'], ['#efe6cf', '#23402f'], ['#6b2331', '#fff'], ['#2b5f73', '#fff'], ['#e9e9e6', '#1f3a68']];
const hash = (s) => { let h = 7; for (let i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) % 1000003; } return h; };

export function signs(scene, lite, WD, road) {
  const N = lite ? 24 : 48, W = 1024, H = lite ? 1024 : 2048, CW = 512, RH = Math.floor(H / Math.ceil(N / 2)), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'), tx = new CanvasTexture(cv); tx.minFilter = LinearMipmapLinearFilter; tx.magFilter = LinearFilter; tx.anisotropy = 8; tx.flipY = false;
  const P = new Float32Array(N * 12), T = new Float32Array(N * 8), Q = new Float32Array(N * 12), I = []; for (let i = 0; i < N; i++) { const k = i * 4; I.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  const geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(P, 3)); geo.setAttribute('uv', new BufferAttribute(T, 2)); geo.setAttribute('n3', new BufferAttribute(Q, 3)); geo.setIndex(I);
  const mat = new ShaderMaterial({ uniforms: Object.assign({ tx: { value: tx } }, U), side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
    vertexShader: 'attribute vec3 n3; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ vU=uv; vN=n3; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: HEAD + 'uniform sampler2D tx; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ cut(vP); vec3 c=texture2D(tx,vU).rgb; float s=max(dot(vN,uSun),0.)*sunAt(vP+vN*.5,0.)*(1.-uN); vec3 b=c*EW(s,.86*aoAt(vP+vN*1.8)); b=light(b,vP)+c*.62*uN; gl_FragColor=vec4(fog(b,vP),1.); }' });
  const mesh = new Mesh(geo, mat); mesh.frustumCulled = false; mesh.renderOrder = 1; scene.add(mesh);
  const slot = new Array(N).fill(null), used = new Map(); let on = 0;
  function draw(i, p) { // 1枚分の絵
    const [bg, fg] = COL[hash(p.n) % COL.length], x = (i & 1) * CW, y = (i >> 1) * RH, w = p.sg.w, a = w / p.sg.h, pw = Math.min(CW - 8, (RH - 8) * a), ph = pw / a, z = ph * 0.60, mi = MIN.test(p.k + p.n); p.sg.uv = [x + 4, y + 4, pw, ph];
    g.fillStyle = bg; g.fillRect(x, y, CW, RH); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; g.strokeRect(x + 5, y + 5, pw - 2, ph - 2); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = (mi ? '700 ' + z + 'px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","Noto Serif CJK JP",serif' : '800 ' + z + 'px "Hiragino Sans","Noto Sans JP","Noto Sans CJK JP",sans-serif'); g.fillText(p.sg.nm, x + 4 + pw / 2, y + 4 + ph * 0.53, pw * 0.92);
  }
  // 道のいちばん近い点から店へ線をのばし、最初に当たる壁を、その店の正面とみなす
  function find(p) {
    p.sg = null; const nm = p.n.replace(/[（(][^）)]*[）)]/g, '').replace(/\u3000/g, ' ').trim(); if (NOT.test(p.k) || !nm || nm.length > 24) { return; } const b = road(p.x, p.y); if (!b || b[0] > 42) { return; } let dx = p.x - b[1], dy = p.y - b[2]; const l = Math.hypot(dx, dy); if (l < 0.5) { return; } dx /= l; dy /= l; const R = l + 9, ex = b[1] + dx * R, ey = b[2] + dy * R; let t0 = R, S = null;
    WD.segsAt(Math.min(b[1], ex), Math.min(b[2], ey), Math.max(b[1], ex), Math.max(b[2], ey), (A, k) => { const ax = A[k], ay = A[k + 1], ux = A[k + 2] - ax, uy = A[k + 3] - ay, q = dx * uy - dy * ux; if (Math.abs(q) < 1e-9) { return; } const t = ((ax - b[1]) * uy - (ay - b[2]) * ux) / q, u = ((ax - b[1]) * dy - (ay - b[2]) * dx) / q; if (t > 0.3 && t < t0 && u >= 0 && u <= 1) { t0 = t; S = [ax, ay, ax + ux, ay + uy, u]; } });
    if (!S) { return; } const L = Math.hypot(S[2] - S[0], S[3] - S[1]); if (L < 1.7) { return; } const tx1 = (S[2] - S[0]) / L, ty1 = (S[3] - S[1]) / L, nx = ty1, ny = -tx1; if (nx * dx + ny * dy > -0.25) { return; }
    const h = 0.62, w = Math.min(L - 0.3, Math.max(1.3, Math.min(5.2, [...nm].reduce((s, c) => s + (c.charCodeAt(0) < 256 ? 0.24 : 0.42), 0.5)))), key = S.slice(0, 4).map((v) => v.toFixed(1)).join(), bh = WD.hAt(b[1] + dx * (t0 + 1), b[2] + dy * (t0 + 1)); let U0 = used.get(key); if (!U0) { used.set(key, U0 = []); }
    for (let f = 0; f < 5; f++) { const z = 2.74 + f * 2.9; if (f && z + h > bh - 0.4) { break; } const c0 = Math.max(w / 2 + 0.12, Math.min(L - w / 2 - 0.12, S[4] * L)); for (const o of [0, w + 0.2, -w - 0.2, w / 2, -w / 2]) { const c = c0 + o; if (c < w / 2 + 0.05 || c > L - w / 2 - 0.05 || U0.some((e) => e[2] === f && Math.abs(e[0] - c) < (e[1] + w) / 2 + 0.08)) { continue; } U0.push([c, w, f]); p.sg = { nm, x: S[0] + tx1 * c + nx * 0.07, y: S[1] + ty1 * c + ny * 0.07, tx: tx1, ty: ty1, nx, ny, w, h, z }; return; } }
  }
  function put(i, p) { const s = p.sg, k = i * 12, a = s.w / 2, V = [[-a, s.z], [a, s.z], [a, s.z + s.h], [-a, s.z + s.h]], [ux, uy, uw, uh] = s.uv; V.forEach((v, j) => { P[k + j * 3] = s.x + s.tx * v[0]; P[k + j * 3 + 1] = v[1]; P[k + j * 3 + 2] = -(s.y + s.ty * v[0]); Q[k + j * 3] = s.nx; Q[k + j * 3 + 1] = 0; Q[k + j * 3 + 2] = -s.ny; T[i * 8 + j * 2] = (ux + (j === 1 || j === 2 ? uw : 0)) / W; T[i * 8 + j * 2 + 1] = (uy + (j < 2 ? uh : 0)) / H; }); }
  function run(L, x, y, r) { // 近い順に N 枚
    const C = []; if (r > 0) { for (const p of L) { const d = Math.abs(p.x - x) + Math.abs(p.y - y); if (d < r) { if (p.sg === undefined) { if (!WD.ready(p.x, p.y)) { continue; } find(p); } if (p.sg) { C.push([d, p]); } } } } C.sort((a, b) => a[0] - b[0]); const now = C.slice(0, N).map((c) => c[1]); let ch = false;
    for (let i = 0; i < N; i++) { if (slot[i] && now.indexOf(slot[i]) < 0) { slot[i] = null; P.fill(0, i * 12, i * 12 + 12); ch = true; } }
    let pic = false; for (const p of now) { if (slot.indexOf(p) >= 0) { continue; } const i = slot.indexOf(null); if (i < 0) { break; } slot[i] = p; draw(i, p); put(i, p); ch = pic = true; }
    if (ch) { for (const k of ['position', 'uv', 'n3']) { geo.attributes[k].needsUpdate = true; } } if (pic) { tx.needsUpdate = true; } on = now.length;
  }
  return { run, count: () => on };
}
