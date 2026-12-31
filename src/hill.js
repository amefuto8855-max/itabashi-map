// 標高（画面側）。土地の高さの問い合わせ、GPUに渡す升目、地面の網。読み込みと計算は dem.js（裏）
import { DataTexture, RedFormat, RGFormat, HalfFloatType, LinearFilter, BufferGeometry, BufferAttribute, Mesh } from 'three';
import { GX0, GY0, GS, GW, GH, DS, DW, DH, clamp, tx, ty } from './geo.js';
import { U, hillMat } from './mat.js';
import { spawn } from './wk.js';

const tex = (d, w, h, f) => { const t = new DataTexture(d, w, h, f, HalfFloatType); t.minFilter = t.magFilter = LinearFilter; t.needsUpdate = true; return t; };
U.uG.value = tex(new Uint16Array(1), 1, 1, RedFormat); U.uD.value = tex(new Uint16Array(2), 1, 1, RGFormat);

export function hill(scene, fl, rd, rw, onUp) {
  const W = spawn(), st = new Map(), H = { ver: 0, W }; let A = null, D = null, T0 = 0, dead = false; W.postMessage({ dem: 1, fl, rd, rw }); // st：0 = 読んでいる、1 = 読めた、-1 = 読めなかった
  W.addEventListener('message', (e) => {
    const m = e.data; if (!m.dem || dead) { return; } for (const i of m.ok) { st.set(i, 1); } for (const i of m.ng) { st.set(i, -1); } if (!m.a) { return; }
    const was = A ? [A, D] : null; onUp(() => { A = m.a; D = m.dv; H.ver++; if (!was) { U.uG.value = tex(m.hf, GW, GH, RedFormat); U.uD.value = tex(m.dh, DW, DH, RGFormat); } else { for (const [u, d] of [[U.uG, m.hf], [U.uD, m.dh]]) { u.value.image.data = d; u.value.needsUpdate = true; } } });
  });
  // 地面の高さ。地面の網（1マスを対角線で2つに分けた三角）と、ぴったり同じ形で答える
  H.G = (x, y) => { if (!A) { return 0; } const p = clamp((x - GX0) / GS, 0, GW - 1.001), q = clamp((y - GY0) / GS, 0, GH - 1.001), i = p | 0, j = q | 0, u = p - i, v = q - j, k = j * GW + i, a = A[k] >> 1, d = A[k + GW + 1] >> 1; if (u >= v) { const b = A[k + 1] >> 1; return (a + (b - a) * u + (d - b) * v) / 32; } const c = A[k + GW] >> 1; return (a + (c - a) * v + (d - c) * u) / 32; };
  // なめらかにつないだ高さ。GPUが、建物や木の足もとに使うのと同じ
  H.B = (x, y) => { if (!A) { return 0; } const p = clamp((x - GX0) / GS, 0, GW - 1.001), q = clamp((y - GY0) / GS, 0, GH - 1.001), i = p | 0, j = q | 0, u = p - i, v = q - j, k = j * GW + i; return ((A[k] >> 1) * (1 - u) * (1 - v) + (A[k + 1] >> 1) * u * (1 - v) + (A[k + GW] >> 1) * (1 - u) * v + (A[k + GW + 1] >> 1) * u * v) / 32; };
  // 高架の足もと。m：0 = 首都高、1 = 都営三田線。h = 高架の高さ。低い所（出入り口）は地面、高い所はならした地面
  H.D = (x, y, m, h) => { if (!A) { return 0; } const p = clamp((x - GX0) / DS - 0.5, 0, DW - 1.001), q = clamp((y - GY0) / DS - 0.5, 0, DH - 1.001), i = p | 0, j = q | 0, u = p - i, v = q - j, k = (j * DW + i) * 2 + m, s = D[k] * (1 - u) * (1 - v) + D[k + 2] * u * (1 - v) + D[k + DW * 2] * (1 - u) * v + D[k + DW * 2 + 2] * u * v, t = clamp((h - 1.5) / 5.5, 0, 1), w = t * t * (3 - 2 * t); return w < 1 ? H.B(x, y) * (1 - w) + s * w : s; };
  H.wat = (x, y) => { if (!A) { return false; } const i = clamp(Math.round((x - GX0) / GS), 0, GW - 1), j = clamp(Math.round((y - GY0) / GS), 0, GH - 1); return !!(A[j * GW + i] & 1); };
  // 坂の向きと急さ：[東へ1m進むと何m上がるか, 北へ1m進むと何m上がるか]
  H.sl = (x, y, d = 1.2) => [(H.G(x + d, y) - H.G(x - d, y)) / 2 / d, (H.G(x, y + d) - H.G(x, y - d)) / 2 / d];
  const tiles = (x, y, r) => { const L = [], m = Math.abs(1 / (ty(1, 14) - ty(0, 14))), cx = tx(x, 14), cy = ty(y, 14), k = r / m; for (let a = Math.floor(cx - k); a <= Math.floor(cx + k); a++) { for (let b = Math.floor(cy - k); b <= Math.floor(cy + k); b++) { const d = Math.hypot(Math.max(a - cx, 0, cx - a - 1), Math.max(b - cy, 0, cy - b - 1)); if (d < k) { L.push([d, a + '/' + b]); } } } return L.sort((p, q) => p[0] - q[0]).map((q) => q[1]); };
  H.want = (x, y, r) => { const L = tiles(x, y, r).filter((i) => !st.has(i)); if (L.length) { if (!T0) { T0 = performance.now(); } for (const i of L) { st.set(i, 0); } W.postMessage({ dem: 2, ids: L }); } };
  H.retry = () => { for (const [i, v] of st) { if (v < 0) { st.delete(i); } } };
  H.ready = (x, y, r = 520) => tiles(x, y, r).every((i) => st.get(i)); H.has = () => !!A; H.ok = (x, y) => st.get(Math.floor(tx(x, 14)) + '/' + Math.floor(ty(y, 14))) === 1;
  H.count = () => { let a = 0, b = 0; for (const v of st.values()) { if (v === 1) { a++; } else if (v < 0) { b++; } } return [a, b, st.size]; };
  H.end = () => { dead = true; W.terminate(); };

  // ---------- 地面の網：自機のまわりは8mの升目、離れるほど2倍ずつ粗く（64mまで）。真ん中は64mごとに動かす ----------
  const P = [], E = [], I = []; let n = 0; for (let l = 0; l < 4; l++) {
    const s = GS * 2 ** l, K = 48, id = new Map(), v = (i, j) => { const k = (i + 99) * 200 + j; let q = id.get(k); if (q === undefined) { q = n++; id.set(k, q); P.push(i * s, 0, -j * s); const o = l < 3, a = o && (i & 1) ? s : 0, b = o && (j & 1) ? s : 0; E.push(a, -b, s); } return q; };
    for (let i = -K; i < K; i++) { for (let j = -K; j < K; j++) { if (l && i >= -K / 2 && i < K / 2 && j >= -K / 2 && j < K / 2) { continue; } const a = v(i, j), b = v(i + 1, j), c = v(i + 1, j + 1), d = v(i, j + 1); I.push(a, b, c, a, c, d); } }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('e', new BufferAttribute(new Float32Array(E), 3)); g.setIndex(new BufferAttribute(new Uint16Array(I), 1));
  const mesh = new Mesh(g, hillMat); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.renderOrder = -10; scene.add(mesh);
  H.at = (x, y) => { U.uC.value.set(Math.round(x / 64) * 64, -Math.round(y / 64) * 64, x, -y); }; H.at(0, 0); H.mesh = mesh; H.nv = n;
  return H;
}
