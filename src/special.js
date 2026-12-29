// 建物のほかの大きな物：山手通りの橋、首都高、都営三田線の高架、踏切、電車
import { Mesh, Group, BoxGeometry, SphereGeometry, CylinderGeometry, InstancedMesh, Object3D } from 'three';
import { TAU, SX, SY, CELL, clamp, dec, hex, lineLen, at, dist, Buf, boxAt } from './geo.js';
import { litMat, deckMat, shadowMat, dkMat, U } from './mat.js';
import { toGeo } from './world.js';
import { paint, merge } from './parts.js';

// ---------- 山手通りが東武東上線を越える橋（交わる場所はデータどおり。高さと長さはおおよそ） ----------
export function bridge(p, RL) {
  const L = lineLen(p); let sR = 0, k = 0;
  for (let i = 1; i < p.length; i++) { for (let j = 1; j < RL.length; j++) {
    const a = p[i - 1], b = p[i], c = RL[j - 1], d = RL[j], rx = b[0] - a[0], ry = b[1] - a[1], ex = d[0] - c[0], ey = d[1] - c[1], q = rx * ey - ry * ex; if (Math.abs(q) < 1e-9) { continue; }
    const t = ((c[0] - a[0]) * ey - (c[1] - a[1]) * ex) / q, u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / q; if (t < 0 || t > 1 || u < 0 || u > 1) { continue; }
    sR = L[i - 1] + t * (L[i] - L[i - 1]); k = (ex * rx + ey * ry) / (-ex * ry + ey * rx);
  } }
  const B = { p, L, s: sR, k, H: 6.1, R: 132, TOP: 13, W: 10.2, SP: 6.6, TH: 1.25 };
  B.z = (s) => { const e = Math.abs(s - B.s); return e >= B.R ? 0 : e <= B.TOP ? B.H : B.H * (0.5 + 0.5 * Math.cos(Math.PI * (e - B.TOP) / (B.R - B.TOP))); };
  const near = []; for (let i = 1; i < p.length; i++) { if (L[i] > sR - B.R - 60 && L[i - 1] < sR + B.R + 60) { near.push(i); } }
  B.uv = (x, y) => { let bd = 1e9, bs = 0, bo = 0; for (const i of near) { const a = p[i - 1], dx = p[i][0] - a[0], dy = p[i][1] - a[1], l = Math.hypot(dx, dy), t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / l / l, 0, 1), d = Math.hypot(a[0] + dx * t - x, a[1] + dy * t - y); if (d < bd) { bd = d; bs = L[i - 1] + t * l; bo = ((y - a[1]) * dx - (x - a[0]) * dy) / l; } } return [bs, bo]; };
  const c = at(p, L, sR); B.c = [c[0], c[1]]; B.in = (x, y) => { if (Math.abs(x - B.c[0]) > 40 || Math.abs(y - B.c[1]) > B.R + 6) { return false; } const q = B.uv(x, y); return Math.abs(q[1]) < B.W && Math.abs(q[0] - B.s) < B.R; };
  B.pt = (s, o) => { const a = at(p, L, s - 5), b = at(p, L, s + 5), q = at(p, L, s), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [q[0] - (b[1] - a[1]) / l * o, q[1] + (b[0] - a[0]) / l * o]; };
  return B;
}
function overpass(scene, sh, B, over, segs) {
  const r = new Buf({ position: 3, normal: 3, c: 3, e: 1 }), g = new Buf({ position: 3, c: 3, t: 1, sh: 1 }), CON = hex('#b9bab4'), PAR = hex('#d3d5d1'), DK = hex('#8f9492'), ASP = hex('#777c80'), WH = hex('#eceeec');
  const S0 = B.s - B.R, S1 = B.s + B.R, ph = (s) => 0.9 * Math.min(1, 0.3 + Math.min(s - S0, S1 - s) / 9), shade = (q, z) => ([13.6, 21].some((h) => over(q[0] - SX * (h - z), q[1] - SY * (h - z))) ? 1 : 0);
  const rows = [], N = Math.round((S1 - S0) / 3); for (let i = 0; i <= N; i++) { rows.push(S0 + (S1 - S0) * i / N); }
  const J = 30, w = B.W - 0.3; let pv = null; for (const s of rows) { const cur = []; for (let j = 0; j <= J; j++) { const q = B.pt(s, -w + 2 * w * j / J), z = B.z(s); cur.push(g.v({ position: [q[0], z, -q[1]], c: ASP, t: 1, sh: shade(q, z) })); } if (pv) { for (let j = 0; j < J; j++) { g.quad(pv[j], pv[j + 1], cur[j + 1], cur[j]); } } pv = cur; }
  const line = (a, b, o, wd) => { let v = null; const n = Math.max(1, Math.ceil((b - a) / 3)); for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n, z = B.z(s) + 0.02, c = [-1, 1].map((e) => { const q = B.pt(s, o + e * wd / 2); return g.v({ position: [q[0], z, -q[1]], c: WH, t: 5, sh: shade(q, z) }); }); if (v) { g.quad(v[0], v[1], c[1], c[0]); } v = c; } };
  for (const e of [1, -1]) { line(S0, S1, e * (B.W - 0.8), 0.16); line(S0, S1, e * 2.2, 0.16); for (let s = 2 + Math.floor(S0 / 10) * 10; s < S1; s += 10) { if (s >= S0 && s + 5 <= S1) { line(s, s + 5, e * 6.47, 0.14); } } }
  const m = new Mesh(toGeo(g.out()), deckMat); m.matrixAutoUpdate = false; m.renderOrder = -7; scene.add(m);
  const V3 = (q, z, n, c) => r.v({ position: [q[0], z, -q[1]], normal: n, c, e: 0 }), wall = (a, b, za, zb, ya, yb, n, c) => r.quad(V3(a, za, n, c), V3(b, zb, n, c), V3(b, yb, n, c), V3(a, ya, n, c));
  for (const e of [1, -1]) {
    const c0 = B.s + B.k * e * B.W, br = [c0 - B.SP, c0 + B.SP], S = rows.concat(br).sort((a, b) => a - b);
    for (let i = 1; i < S.length; i++) {
      const a = S[i - 1], b = S[i]; if (b - a < 0.01) { continue; } const A = B.pt(a, e * B.W), C = B.pt(b, e * B.W), A2 = B.pt(a, e * w), C2 = B.pt(b, e * w), za = B.z(a), zb = B.z(b), open = (a + b) / 2 > br[0] && (a + b) / 2 < br[1], pa = za + ph(a), pb = zb + ph(b);
      const l = Math.hypot(C[0] - A[0], C[1] - A[1]), nx = -(C[1] - A[1]) / l * e, ny = (C[0] - A[0]) / l * e, n = [nx, 0, -ny], ni = [-nx, 0, ny];
      wall(A, C, open ? za - B.TH : 0, open ? zb - B.TH : 0, za - 0.12, zb - 0.12, n, open ? DK : CON); wall(A, C, za - 0.12, zb - 0.12, pa, pb, n, PAR); wall(A2, C2, za, zb, pa, pb, ni, PAR);
      r.quad(V3(A2, pa, [0, 1, 0], PAR), V3(C2, pb, [0, 1, 0], PAR), V3(C, pb, [0, 1, 0], PAR), V3(A, pa, [0, 1, 0], PAR));
      const M = [B.pt(a, e * (B.W - 0.15)), B.pt(b, e * (B.W - 0.15))]; segs.push([M[0][0], M[0][1], M[1][0], M[1][1], open ? 2 : 1]);
      if (e < 0) { sh.quad(...[[A, 0], [C, 0], [C, pb], [A, pa]].map((t) => sh.v({ position: [t[0][0] + SX * t[1], 0, -(t[0][1] + SY * t[1])] }))); }
    }
    for (const s of [S0, S1]) { wall(B.pt(s, e * B.W), B.pt(s, e * w), 0, 0, ph(s), ph(s), [0, 0, s === S0 ? 1 : -1], hex('#e6b93c')); }
    for (const t of [-1, 1]) {
      const a = B.pt(c0 + t * B.SP, e * B.W), b = B.pt(B.s + B.k * e * 24 + t * B.SP, e * 24), l = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]); segs.push([a[0], a[1], b[0], b[1], 4]);
      for (const [z, h, c] of [[0.35, 0.1, PAR], [0.72, 0.1, PAR], [1.1, 0.16, hex('#e6b93c')]]) { boxAt(r, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z, an, l, 0.07, h, c); }
      for (let i = 0; i <= 6; i++) { boxAt(r, a[0] + (b[0] - a[0]) * i / 6, a[1] + (b[1] - a[1]) * i / 6, 0, an, 0.1, 0.1, 1.24, hex('#9aa0a2')); }
    }
  }
  const P = (e, t) => B.pt(B.s + B.k * e * B.W + t * B.SP, e * B.W), zt = B.H - B.TH;
  for (const t of [-1, 1]) { const a = P(1, t), b = P(-1, t); wall(a, b, 0, 0, zt, zt, [0, 0, t], hex('#a5a7a2')); segs.push([a[0], a[1], b[0], b[1], 3]); }
  r.quad(...[P(1, -1), P(-1, -1), P(-1, 1), P(1, 1)].map((q) => V3(q, zt, [0, -1, 0], DK)));
  const k = new Mesh(toGeo(r.out()), litMat()); k.matrixAutoUpdate = false; scene.add(k);
}

// ---------- 高架（位置と高さはおおよそ） ----------
const d4 = (a) => { const o = [], v = [0, 0, 0, 0]; for (let i = 0; i + 3 < a.length; i += 4) { for (let k = 0; k < 4; k++) { v[k] += a[i + k]; } o.push(v.map((e) => e / 10)); } return o; };
export function decks(scene, base) {
  const D = base.dk.map((a, i) => ({ p: d4(a), k: 0, nm: base.dn[i][0], mm: base.dn[i][1] })), MT = { p: d4(base.mt), k: 1, nm: 2, mm: 0 }; D.push(MT);
  const HC = 16, H = new Map(), hk = (a, b) => a * 8192 + b;
  D.forEach((d, di) => { d.n = d.p.map((q, i) => { const a = d.p[Math.max(0, i - 1)], b = d.p[Math.min(d.p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }); for (let i = 1; i < d.p.length; i++) { const a = d.p[i - 1], b = d.p[i], w = Math.max(a[3], b[3]) + 1.5; for (let x = Math.floor((Math.min(a[0], b[0]) - w) / HC); x <= Math.floor((Math.max(a[0], b[0]) + w) / HC); x++) { for (let y = Math.floor((Math.min(a[1], b[1]) - w) / HC); y <= Math.floor((Math.max(a[1], b[1]) + w) / HC); y++) { const k = hk(x, y); let l = H.get(k); if (!l) { H.set(k, l = []); } l.push([di, i]); } } } });
  // その点の上にある高架。[高さ, 中心からのずれ, 幅の半分, 番号, 区切り, 割合]
  function find(x, y) { const l = H.get(hk(Math.floor(x / HC), Math.floor(y / HC))); if (!l) { return null; } const B = new Map(); for (const [di, i] of l) { const a = D[di].p[i - 1], b = D[di].p[i], dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / L, 0, 1), ex = x - a[0] - dx * t, ey = y - a[1] - dy * t, d = Math.hypot(ex, ey), w = a[3] + (b[3] - a[3]) * t; if (d > w) { continue; } const o = B.get(di); if (!o || d < Math.abs(o[1])) { B.set(di, [a[2] + (b[2] - a[2]) * t, (dx * ey - dy * ex) < 0 ? -d : d, w, di, i, t]); } } return B.size ? [...B.values()] : null; }
  // 同じ高さの別の高架とつながっている所では、ふちの壁を作らない。真上に別の高架がある所では、写真を貼らない
  const joined = (x, y, h, di) => { const l = find(x, y); return !!l && l.some((q) => q[3] !== di && Math.abs(q[0] - h) < 1.5 && Math.abs(q[1]) < q[2] - 0.5); };
  const covered = (x, y, h, di) => { const l = find(x, y); return !!l && l.some((q) => q[3] !== di && q[0] > h + 2.5); };
  const lm = litMat(), LW = 0.16, CON = hex('#b4b6b3'), DK = hex('#8f9492'), PAR = hex('#c9cecd'), TOP = [hex('#6b6f72'), hex('#8b857c')], LN = [hex('#e9ebea'), hex('#c3c8cb')], big = (i) => i % 25 === 0 && i;
  D.forEach((d, di) => {
    let r = null, sh = null, prev = null; const N = d.p.length, flush = () => { if (r && r.n) { const m = new Mesh(toGeo(r.out()), d.k ? lm : dkMat); m.geometry.computeBoundingSphere(); m.matrixAutoUpdate = false; scene.add(m); d.m = (d.m || []); d.m.push(m); const s = new Mesh(toGeo(sh.out()), shadowMat); s.geometry.computeBoundingSphere(); s.matrixAutoUpdate = false; s.renderOrder = -9; s.sh = true; scene.add(s); (d.s = d.s || []).push(s); } r = new Buf({ position: 3, normal: 3, c: 3, e: 1 }); sh = new Buf({ position: 3 }); prev = null; }; flush();
    for (let i = 0; i < N; i++) {
      const row = (R2) => {
        const q = d.p[i], [ux, uy] = d.n[i], nx = -uy, ny = ux, w = q[3], h = q[2], pr = d.k ? 1.05 : 1.25, e0 = !d.k && joined(q[0] - nx * w, q[1] - ny * w, h, di), e1 = !d.k && joined(q[0] + nx * w, q[1] + ny * w, h, di), b = d.k ? 1.3 : 1.7, ph = d.k || covered(q[0], q[1], h, di) ? 0 : 1;
        const S = [[-w, h + (e0 ? -0.05 : pr), PAR], [-w, h - 0.1, PAR], [-w * 0.62, h - b, DK], [w * 0.62, h - b, DK], [w, h - 0.1, PAR], [w, h + (e1 ? -0.05 : pr), PAR]], cur = [], f = (o, z, n, c, e = 0) => cur.push(R2.v({ position: [q[0] + nx * o, z, -(q[1] + ny * o)], normal: n, c, e }));
        for (let k = 0; k + 1 < S.length; k++) { const a = S[k], c = S[k + 1], ex = c[0] - a[0], ez = c[1] - a[1], l = Math.hypot(ex, ez) || 1, no = [nx * ez / l, -ex / l, -ny * ez / l], cc = a[2] === c[2] ? a[2] : DK; f(a[0], a[1], no, cc); f(c[0], c[1], no, cc); }
        f(-w, h, [0, 1, 0], TOP[d.k], ph); f(w, h, [0, 1, 0], TOP[d.k], ph); for (const s of d.k ? [-2.42, -1.35, 1.35, 2.42] : [-w + 0.55, w - 0.7, -LW / 2]) { f(s, h + 0.04, [0, 1, 0], LN[d.k], ph * 2); f(s + 0.15, h + 0.04, [0, 1, 0], LN[d.k], ph * 2); } return cur;
      };
      const cur = row(r); if (prev) { for (let k = 0; k < cur.length - (!d.k && i % 2 ? 2 : 0); k += 2) { r.quad(prev[k], prev[k + 1], cur[k + 1], cur[k]); } const o = d.p[i - 1], q = d.p[i], a = d.n[i - 1], b = d.n[i]; sh.quad(...[[o[0] + a[1] * o[3], o[1] - a[0] * o[3], o[2]], [o[0] - a[1] * o[3], o[1] + a[0] * o[3], o[2]], [q[0] - b[1] * q[3], q[1] + b[0] * q[3], q[2]], [q[0] + b[1] * q[3], q[1] - b[0] * q[3], q[2]]].map((t) => sh.v({ position: [t[0] + SX * t[2], 0, -(t[1] + SY * t[2])] }))); } prev = cur;
      if (big(i)) { flush(); if (i < N - 1) { prev = row(r); } }
    } flush();
  });
  // 柱
  // 種類0 = 2階建ての門の形、1 = 都営三田線、2 = 1本足で、上のはりが横に広い（足は道の真ん中へずらしてある）
  const G = {}, segs = []; for (const q of base.pi) {
    const x = q[0] / 10, y = q[1] / 10, a = q[2] * Math.PI / 180, w = q[4] / 10, h0 = q[5] / 10, h1 = q[6] / 10, k = Math.floor(x / 400) + ',' + Math.floor(y / 400), r = G[k] || (G[k] = new Buf({ position: 3, normal: 3, c: 3, e: 1 })), ux = Math.cos(a), uy = Math.sin(a), P = (o) => [x - uy * o, y + ux * o]; let lx = 1.2, ly = 1.35, c = [x, y];
    const box = (o, z, lu, lv, h) => { const e = P(o); boxAt(r, e[0], e[1], z, a, lu, lv, h, CON); };
    if (q[3] === 1) { for (const t of [-1, 1]) { box(t * 2.7, 0, 1.15, 1.15, h0 - 1.9); } box(0, h0 - 2.3, 1.4, 7.4, 1.05); lx = 0.6; ly = 3.3; }
    else if (q[3] === 2) { const o = q[7] / 10; c = P(o); box(o, 0, 2.3, 2.6, h0 - 2.6); box(0, h0 - 2.9, 2.3, w, 1.25); if (h1 - h0 > 0.6) { box(q[8] * w * 0.27, h0 - 1.8, 1.8, w * 0.3, h1 - h0); } }
    else { box(0, 0, 2.3, 2.6, h0 - 2.6); for (const h of [h0, h1]) { box(0, h - 2.9, 2.3, w * 1.5, 1.25); for (const t of [-1, 1]) { box(t * (w * 0.75 + 0.6), h - 2.9, 2.1, w * 0.55, 1.25); } } for (const t of [-1, 1]) { box(t * (w + 0.9), h0 - 2.9, 1.7, 1.2, h1 - h0 + 1.25); } }
    const K = [[-lx, -ly], [lx, -ly], [lx, ly], [-lx, ly]].map((t) => [c[0] + ux * t[0] - uy * t[1], c[1] + uy * t[0] + ux * t[1]]); for (let i = 0; i < 4; i++) { segs.push([...K[i], ...K[(i + 1) % 4], 0]); }
  }
  for (const k in G) { const m = new Mesh(toGeo(G[k].out()), lm); m.geometry.computeBoundingSphere(); m.matrixAutoUpdate = false; scene.add(m); }
  // 料金所の屋根：路面の上に浮かせ、角の近くを細い柱で支える
  { const r = new Buf({ position: 3, normal: 3, c: 3, e: 1 }), WH = hex('#dfe3e2'); for (const t of base.tg || []) {
    const zt = t[0] / 10, z0 = t[1] / 10, zb = zt - 1.1, p = dec(t, 2), n = p.length, V = (q, z, nn, e = 0) => r.v({ position: [q[0], z, -q[1]], normal: nn, c: WH, e }); let A = 0, cx = 0, cy = 0; for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; A += p[i][0] * q[1] - q[0] * p[i][1]; cx += p[i][0] / n; cy += p[i][1] / n; } const sg = A > 0 ? 1 : -1;
    for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nn = [(b[1] - a[1]) / l * sg, 0, (b[0] - a[0]) / l * sg]; r.quad(V(a, zb, nn), V(b, zb, nn), V(b, zt, nn), V(a, zt, nn)); if (l > 4) { boxAt(r, a[0] + (cx - a[0]) * 0.1, a[1] + (cy - a[1]) * 0.1, z0, 0, 0.45, 0.45, zb - z0, CON); } }
    for (const [z, y, e] of [[zt, 1, 1], [zb, -1, 0]]) { const o = V([cx, cy], z, [0, y, 0], e); for (let i = 0; i < n; i++) { const a = V(p[i], z, [0, y, 0], e), b = V(p[(i + 1) % n], z, [0, y, 0], e); r.quad(o, a, b, b); } }
  } if (r.n) { const m = new Mesh(toGeo(r.out()), dkMat); m.geometry.computeBoundingSphere(); m.matrixAutoUpdate = false; scene.add(m); } }
  return { D, MT, find, segs, over: (x, y) => !!find(x, y), shadow(v) { for (const d of D) { for (const s of d.s || []) { s.visible = v; } } } };
}
export function overBridge(scene, B, DK, segs) { const sh = new Buf({ position: 3 }); overpass(scene, sh, B, DK.over, segs); const s = new Mesh(toGeo(sh.out()), shadowMat); s.geometry.computeBoundingSphere(); s.matrixAutoUpdate = false; s.renderOrder = -9; scene.add(s); return s; }
// 動かない壁（橋・柱・柵）を升目で引く
export function walls(segs) {
  const S = new Float32Array(segs.length * 5), H = new Map(), seen = new Int32Array(segs.length); let st = 0; segs.forEach((s, i) => { S.set([s[0], s[1], s[2], s[3], s[4] || 0], i * 5); for (let a = Math.floor(Math.min(s[0], s[2]) / CELL); a <= Math.floor(Math.max(s[0], s[2]) / CELL); a++) { for (let b = Math.floor(Math.min(s[1], s[3]) / CELL); b <= Math.floor(Math.max(s[1], s[3]) / CELL); b++) { const k = a * 8192 + b; let l = H.get(k); if (!l) { H.set(k, l = []); } l.push(i); } } });
  return (x0, y0, x1, y1, f) => { st++; for (let a = Math.floor(x0 / CELL); a <= Math.floor(x1 / CELL); a++) { for (let b = Math.floor(y0 / CELL); b <= Math.floor(y1 / CELL); b++) { const l = H.get(a * 8192 + b); if (l) { for (const i of l) { if (seen[i] !== st) { seen[i] = st; f(S, i * 5); } } } } } };
}

// ---------- 線路の上の位置 ----------
export function track(p, z) {
  const L = lineLen(p), T = L[L.length - 1], HC = 60, H = new Map(); for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; for (let x = Math.floor((Math.min(a[0], b[0]) - 40) / HC); x <= Math.floor((Math.max(a[0], b[0]) + 40) / HC); x++) { for (let y = Math.floor((Math.min(a[1], b[1]) - 40) / HC); y <= Math.floor((Math.max(a[1], b[1]) + 40) / HC); y++) { const k = x * 8192 + y; let l = H.get(k); if (!l) { H.set(k, l = []); } l.push(i); } } }
  // [始点からの長さ, 線までの距離]。遠いときは [0, 999]
  const near = (x, y, all) => { let bd = 999, bs = 0; const l = all ? p.map((q, i) => i).slice(1) : H.get(Math.floor(x / HC) * 8192 + Math.floor(y / HC)); if (l) { for (const i of l) { const a = p[i - 1], dx = p[i][0] - a[0], dy = p[i][1] - a[1], n = dx * dx + dy * dy, t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / n, 0, 1), d = Math.hypot(a[0] + dx * t - x, a[1] + dy * t - y); if (d < bd) { bd = d; bs = L[i - 1] + Math.sqrt(n) * t; } } } return [bs, bd]; };
  return { p, L, T, near, z: z || (() => 0), at: (s) => at(p, L, s) };
}
const OB = new Object3D();
export function trains(scene, tr, opt) { // opt：両数・色・駅（長さの位置）・本数
  const CL = 20, NC = opt.nc, LEN = NC * CL, list = [], g = (() => {
    const L = [paint(new BoxGeometry(19.3, 2.35, 2.8).translate(0, 2.35, 0), '#d5dadc'), paint(new BoxGeometry(19.3, 0.35, 2.4).translate(0, 3.7, 0), '#aab1b4'), paint(new BoxGeometry(18.6, 0.55, 2.2).translate(0, 0.85, 0), '#4a4f53'), paint(new BoxGeometry(19.34, 0.16, 2.84).translate(0, 1.72, 0), opt.c)];
    for (let k = 0; k < 4; k++) { for (const s of [1, -1]) { L.push(paint(new BoxGeometry(1.5, 1.75, 0.04).translate(-7.2 + k * 4.8, 2.2, s * 1.41), '#b9c0c3')); L.push(paint(new BoxGeometry(1.1, 0.8, 0.05).translate(-7.2 + k * 4.8, 2.6, s * 1.42), '#34424b', 0.95)); } }
    for (let k = 0; k < 3; k++) { for (const s of [1, -1]) { L.push(paint(new BoxGeometry(2.6, 0.85, 0.05).translate(-4.8 + k * 4.8, 2.6, s * 1.41), '#34424b', 0.95)); } } for (const s of [1, -1]) { L.push(paint(new BoxGeometry(0.05, 1.0, 1.9).translate(s * 9.66, 2.75, 0), '#263138', 0.5)); } return merge(L); })(), lm = litMat();
  for (const dir of [1, -1]) { for (let i = 0; i < opt.n; i++) { const m = new InstancedMesh(g, lm, NC); m.frustumCulled = false; m.visible = false; scene.add(m); list.push({ dir, m, s: (i + (dir > 0 ? 0.35 : 0.8)) * tr.T / opt.n, v: 14, wait: 0, nx: null, lv: 0 }); } }
  const next = (t) => { let b = null; for (const s of opt.st) { const f = s + t.dir * LEN / 2, d = (f - t.s) * t.dir; if (d > 1 && (b === null || d < (b - t.s) * t.dir)) { b = f; } } return b === null ? t.dir * 1e9 : b; };
  function run(dt, car, blocked) {
    for (const t of list) {
      if (t.nx === null) { t.nx = next(t); } let goal = 17; const d = (t.nx - t.s) * t.dir; if (d < 150) { goal = Math.max(1.2, Math.sqrt(2 * 0.95 * Math.max(0, d))); if (d < 0.8 && t.wait <= 0) { t.wait = 13; t.nx = null; } }
      if (t.wait > 0) { t.wait -= dt; goal = 0; t.v = 0; if (t.wait <= 0) { t.nx = next(t); } }
      for (const o of list) { if (o !== t && o.dir === t.dir) { const e = (o.s - t.s) * t.dir - LEN; if (e > -LEN && e < 140) { goal = Math.min(goal, Math.max(0, (e - 40) * 0.2)); } } }
      const c = blocked(tr); if (c !== null) { const e = (c - t.s) * t.dir; if (e > -2 && e < 46) { goal = 0; if (e < 9) { t.v = 0; } } }
      t.v += clamp(goal - t.v, -3.2 * dt, 0.9 * dt); t.s += t.v * t.dir * dt; if (t.dir > 0 ? t.s > tr.T + LEN : t.s < -LEN) { t.s = t.dir > 0 ? 0 : tr.T; t.nx = null; }
      const mid = tr.at(clamp(t.s - t.dir * LEN / 2, 0, tr.T)), on = Math.hypot(mid[0] - car.x, mid[1] - car.y) < 1500; t.m.visible = on; if (!on) { continue; }
      const off = 1.9 * t.dir; for (let i = 0; i < NC; i++) { const s = t.s - t.dir * (CL / 2 + i * CL); if (s < 8 || s > tr.T - 8) { OB.scale.setScalar(0); OB.position.set(0, -50, 0); OB.rotation.set(0, 0, 0); } else { const a = tr.at(s + 7), b = tr.at(s - 7), ax = a[0] - a[3] * off, ay = a[1] + a[2] * off, bx = b[0] - b[3] * off, by = b[1] + b[2] * off, za = tr.z(s + 7), zb = tr.z(s - 7); OB.scale.setScalar(1); OB.position.set((ax + bx) / 2, (za + zb) / 2, -(ay + by) / 2); OB.rotation.order = 'YZX'; OB.rotation.y = Math.atan2(ay - by, ax - bx); OB.rotation.z = Math.atan2(za - zb, 14); } OB.updateMatrix(); t.m.setMatrixAt(i, OB.matrix); }
      t.m.instanceMatrix.needsUpdate = true;
    }
  }
  return { list, run, LEN, tr };
}

// ---------- 踏切（大山のまわりの8か所。場所と幅は東京都の資料） ----------
export function crossings(scene, X, tr) {
  const stripe = []; for (let i = 0; i < 8; i++) { stripe.push(paint(new CylinderGeometry(0.075, 0.075, 0.4, 6).translate(0, 0.2 + i * 0.4, 0), i % 2 ? '#2b2b2b' : '#f0c02c')); }
  const xg = merge(stripe.concat([paint(new BoxGeometry(0.1, 0.2, 1.3).rotateX(0.75).translate(0, 3.1, 0), '#f0c02c'), paint(new BoxGeometry(0.1, 0.2, 1.3).rotateX(-0.75).translate(0.02, 3.1, 0), '#2b2b2b'), paint(new BoxGeometry(0.16, 0.34, 1.1).translate(0, 2.3, 0), '#2b2b2b')])), mat = litMat();
  const lampM = [0, 1].map(() => litMat()); lampM.forEach((m) => { m.uniforms = Object.assign({}, U, { uBrake: { value: 0 } }); }); const PL = new Buf({ position: 3, normal: 3, c: 3, e: 1 });
  const C = X.map((x) => {
    const n = tr.near(x[0] / 10, x[1] / 10), a0 = tr.at(n[0]), q = [a0[0], a0[1]], w = x[2] / 10, a = x[3] * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), arms = [], g = new Group(); boxAt(PL, q[0], q[1], 0, Math.atan2(a0[3], a0[2]), w + 1.2, 7.2, 0.03, hex('#7a7468'));
    for (const s of [1, -1]) {
      const lx = s * uy, ly = -s * ux, px = q[0] + ux * s * 6.4 + lx * (w / 2 + 0.45), py = q[1] + uy * s * 6.4 + ly * (w / 2 + 0.45), p = new Mesh(xg, mat); p.position.set(px, 0, -py); p.rotation.y = Math.atan2(-s * uy, -s * ux); g.add(p);
      for (const z of [0, 1]) { const l = new Mesh(paint(new SphereGeometry(0.15, 8, 6), '#e8231c', 2), lampM[z]); l.position.set(-0.12, 2.3, z ? 0.36 : -0.36); p.add(l); }
      const arm = new Mesh(merge([0, 1, 2, 3, 4, 5].map((i) => paint(new BoxGeometry(0.09, 0.11, (w + 0.6) / 6).translate(0, 0, (w + 0.6) / 6 * (i + 0.5)), i % 2 ? '#2b2b2b' : '#f0c02c'))), mat); arm.position.set(0, 0.95, 0); p.add(arm); arms.push(arm); arm.seg = [px, py, px - lx * (w + 0.9), py - ly * (w + 0.9), 0];
    } scene.add(g); return { q, s: n[0], arms, d: 0, on: false, g };
  });
  const pm = new Mesh(toGeo(PL.out()), mat); pm.matrixAutoUpdate = false; scene.add(pm);
  function run(dt, T, car, TR) { let any = false; for (const c of C) { c.g.visible = Math.abs(c.q[0] - car.x) + Math.abs(c.q[1] - car.y) < 900; c.on = TR.list.some((t) => { const h = (c.s - t.s) * t.dir, tail = h + TR.LEN; return h < (t.wait > 2 ? 0 : 130) && tail > -6 && !(t.wait > 2 && h > 0); }); c.d = clamp(c.d + (c.on ? dt / 2.6 : -dt / 2), 0, 1); any = any || c.on; const k = c.d * c.d * (3 - 2 * c.d); c.arms.forEach((a) => { a.rotation.x = -(1 - k) * 1.45; }); } const b = Math.floor(T * 2.2) % 2; lampM[0].uniforms.uBrake.value = any && b ? 1 : 0; lampM[1].uniforms.uBrake.value = any && !b ? 1 : 0; }
  return { C, run };
}
