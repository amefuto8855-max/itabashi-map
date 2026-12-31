// 500m四方の街を、画面を止めずに裏で組み立てる
import Earcut from 'three/src/extras/lib/earcut.js';
import { TAU, CH, MG, GN, HN, SX, SY, clamp, dec, hex, lineLen, at, offs, dist, bbox, inBox, Buf, boxAt, grid } from './geo.js';
import { setup, ask } from './dem.js';
import { scan, TN, TC, hs } from './scan.js';

let sd = 1; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, pick = (a) => a[Math.floor(rnd() * a.length)];
const HOUSE = ['#e9e4da', '#dcd6c8', '#cfc8bb', '#f0eee9', '#c9bfae', '#b9b2a6', '#d8cbb5', '#a89f94', '#e3ddd6', '#8f877e', '#d3d8d6'].map(hex), MID = ['#e8e6e1', '#d9d4cb', '#c8a98c', '#b98c6e', '#dcdad6', '#a7a39d', '#cfc3b2', '#e2dccf', '#9f7f6a'].map(hex), TALL = ['#dfe1e2', '#cfd2d4', '#c9b8a6', '#b7bcc0', '#e6e0d6'].map(hex), BIG = ['#dedbd3', '#cfccc4', '#e6e2d8'].map(hex);
const KAWARA = ['#4c5157', '#5d5550', '#6b4a3f', '#3f4a57', '#59605a', '#7a6a5d', '#454545', '#51606b', '#6d625a'].map(hex), FLAT = ['#b9bcbb', '#a9adac', '#9fb0a6', '#c4c3be', '#aeb4b0'].map(hex);
const capIdx = (p) => { const f = []; for (const q of p) { f.push(q[0], q[1]); } const t = Earcut(f, null, 2), o = []; for (let i = 0; i < t.length; i += 3) { o.push([t[i], t[i + 1], t[i + 2]]); } return o; };
let G = null; // 全体のデータ：大通り・線路・大山の橋
// 坂にそわせるために、多角形を d mの升目で切り分ける。f(切ったあとの多角形)
function tiles(p, d, f) {
  const b = bbox(p); if (b[2] - b[0] < d * 0.9 && b[3] - b[1] < d * 0.9) { f(p); return; } const cut = (q, a, v, s) => { const o = []; for (let i = 0; i < q.length; i++) { const e = q[i], g = q[(i + 1) % q.length], u = (e[a] - v) * s, w = (g[a] - v) * s; if (u >= 0) { o.push(e); } if ((u >= 0) !== (w >= 0)) { const t = u / (u - w); o.push([e[0] + (g[0] - e[0]) * t, e[1] + (g[1] - e[1]) * t]); } } return o; };
  for (let x = Math.floor(b[0] / d) * d; x < b[2]; x += d) { const c = cut(cut(p, 0, x, 1), 0, x + d, -1); if (c.length < 3) { continue; } for (let y = Math.floor(b[1] / d) * d; y < b[3]; y += d) { const e = cut(cut(c, 1, y, 1), 1, y + d, -1); if (e.length > 2) { let A = 0; for (let i = 0; i < e.length; i++) { const g = e[(i + 1) % e.length]; A += e[i][0] * g[1] - g[0] * e[i][1]; } if (Math.abs(A) > 0.05) { f(e); } } } }
}

function gable(r, rc, he, h, L, B, roof, wall, tile) {
  const cx = rc[0], cy = rc[1], a = rc[2] / 10 * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), T = (s, t) => [cx + ux * s - uy * t, cy + uy * s + ux * t];
  const ov = 0.32, sl = (h - he) / (B / 2), lo = he - ov * sl, l2 = L / 2 + ov, b2 = B / 2 + ov, rl = roof === 1 ? l2 : Math.max(0.05, L / 2 - B * 0.42);
  const face = (pts, nr) => { const v = pts.map((q) => { const t = T(q[0], q[1]); return r.v({ position: [t[0], q[2], -t[1]], normal: nr, c: tile, e: 0 }); }); for (let i = 1; i + 1 < v.length; i++) { r.tri(v[0], v[i], v[i + 1]); } };
  const N = (s, t) => { const q = [ux * s - uy * t, uy * s + ux * t], l = Math.hypot(1, sl); return [q[0] * sl / l, 1 / l, -q[1] * sl / l]; };
  face([[-rl, 0, h], [rl, 0, h], [l2, b2, lo], [-l2, b2, lo]], N(0, 1)); face([[-rl, 0, h], [rl, 0, h], [l2, -b2, lo], [-l2, -b2, lo]], N(0, -1));
  if (roof === 2) { face([[rl, 0, h], [l2, b2, lo], [l2, -b2, lo]], N(1, 0)); face([[-rl, 0, h], [-l2, b2, lo], [-l2, -b2, lo]], N(-1, 0)); } else {
    for (const s of [1, -1]) { const q = [[s * L / 2, B / 2, he], [s * L / 2, -B / 2, he], [s * L / 2, 0, h]], nr = [ux * s, 0, -uy * s]; const v = q.map((t) => { const e = T(t[0], t[1]); return r.v({ position: [e[0], t[2], -e[1]], normal: nr, c: wall, e: 0 }); }); r.tri(v[0], v[1], v[2]); }
  }
}
function station(p, h, r, sh) { // 大山駅のホームの屋根
  const c = hex('#8e979b'), z = 5.2, idx = capIdx(p), g = hex('#a9a7a0');
  for (const [zz, cc] of [[z + 0.35, c], [z, hex('#d9dcdc')], [1.05, g]]) { const b = p.map((t) => r.v({ position: [t[0], zz, -t[1]], normal: [0, zz === z ? -1 : 1, 0], c: cc, e: zz === z ? 0.8 : 0 })); for (const t of idx) { r.tri(b[t[0]], b[t[1]], b[t[2]]); } }
  for (let m = 0; m < p.length; m++) {
    const a = p[m], b = p[(m + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nr = [(b[1] - a[1]) / l, 0, (b[0] - a[0]) / l];
    for (const [z0, z1, cc] of [[z, z + 0.35, hex('#6d7a80')], [0, 1.05, g]]) { r.quad(...[[a, z0], [b, z0], [b, z1], [a, z1]].map((q) => r.v({ position: [q[0][0], q[1], -q[0][1]], normal: nr, c: cc, e: 0 }))); }
    for (let s = 3; s < l; s += 9) { boxAt(r, a[0] + (b[0] - a[0]) * s / l - nr[0] * 0.9, a[1] + (b[1] - a[1]) * s / l + nr[2] * 0.9, 1, 0, 0.22, 0.22, z - 1, hex('#77868c')); }
  }
  tiles(p, 16, (q) => { const b = q.map((t) => sh.v({ position: [t[0] + SX * z, 0, -(t[1] + SY * z)] })); for (const t of capIdx(q)) { sh.tri(b[t[0]], b[t[1]], b[t[2]]); } });
}
// 線を四角の中だけにする。[[点の列, 始点の長さ], …]
function clipLine(p, B) {
  const L = lineLen(p), o = []; let cur = null, s0 = 0;
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1], b = p[i], dx = b[0] - a[0], dy = b[1] - a[1]; let t0 = 0, t1 = 1, ok = true;
    for (const [d, q0, q1] of [[dx, B[0] - a[0], B[2] - a[0]], [dy, B[1] - a[1], B[3] - a[1]]]) { if (Math.abs(d) < 1e-9) { if (q0 > 0 || q1 < 0) { ok = false; } continue; } let u = q0 / d, v = q1 / d; if (u > v) { const w = u; u = v; v = w; } t0 = Math.max(t0, u); t1 = Math.min(t1, v); }
    if (!ok || t0 >= t1) { if (cur) { o.push([cur, s0]); cur = null; } continue; }
    const P = (t) => [a[0] + dx * t, a[1] + dy * t]; if (!cur) { cur = [P(t0)]; s0 = L[i - 1] + t0 * (L[i] - L[i - 1]); } cur.push(P(t1)); if (t1 < 1) { o.push([cur, s0]); cur = null; }
  }
  if (cur) { o.push([cur, s0]); } return o.filter((q) => q[0].length > 1);
}
// 線から、決まった区間（始点からの長さ）を抜く
function omit(p, s0, R) { const L = lineLen(p), T = L[L.length - 1]; let o = [[0, T]]; for (const [a, b] of R) { o = o.flatMap(([u, v]) => [[u, Math.min(v, a - s0)], [Math.max(u, b - s0), v]]).filter((q) => q[1] - q[0] > 0.2); } return o.map(([u, v]) => [[at(p, L, u).slice(0, 2), ...p.filter((q, i) => L[i] > u + 0.01 && L[i] < v - 0.01), at(p, L, v).slice(0, 2)], s0 + u]); }
function build(i, j, D) {
  const ox = i * CH, oy = j * CH, BX = [ox, oy, ox + CH, oy + CH], x0 = ox - MG, y0 = oy - MG; sd = ((i * 7919 + j * 104729) % 2147483646 + 2147483646) % 2147483646 + 1;
  const W = new Buf({ position: 3, a: 2, w: 4, c: 3, n2: 2, r: 2 }), R = new Buf({ position: 3, normal: 3, c: 3, e: 1, r: 2 }), SH = new Buf({ position: 3 }), ST = new Buf({ position: 3 }), /* ST = 飾りの木の影 */ g = new Buf({ position: 3, c: 3, t: 1, k: 1 }), pr = new Buf({ position: 3, normal: 3, c: 3, e: 1 }), S = [];
  // となりの街との境で、道がすき間なくつながるように、切り口を数cmだけのばす。BE = 四角を同じだけ広げたもの
  const BE = [BX[0] - 0.06, BX[1] - 0.06, BX[2] + 0.06, BX[3] + 0.06], long = (p) => { for (const [a, b] of [[0, 1], [p.length - 1, p.length - 2]]) { const q = p[a], n = p[b]; if (n && (Math.abs(q[0] - BX[0]) < 0.12 || Math.abs(q[0] - BX[2]) < 0.12 || Math.abs(q[1] - BX[1]) < 0.12 || Math.abs(q[1] - BX[3]) < 0.12)) { const l = Math.hypot(q[0] - n[0], q[1] - n[1]) || 1; p[a] = [q[0] + (q[0] - n[0]) / l * 0.05, q[1] + (q[1] - n[1]) / l * 0.05]; } } return p; };
  const RD = (D.r || []).map((r) => ({ w: r[0] / 10, p: long(dec(r, 1, ox, oy)) })), R2 = RD.concat((D.r2 || []).map((r) => ({ w: r[0] / 10, p: dec(r, 1, ox, oy) }))), MN = G.main.filter((m) => m.b[0] < BX[2] + 40 && m.b[2] > BX[0] - 40 && m.b[1] < BX[3] + 40 && m.b[3] > BX[1] - 40);
  // 道の線の升目（建物の正面を決めるため）
  const RG = new Map(); const put = (a, b, w, w2) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 10); for (let q = 0; q <= n; q++) { const k = Math.floor((a[0] + (b[0] - a[0]) * q / n) / 20) * 4096 + Math.floor((a[1] + (b[1] - a[1]) * q / n) / 20); let l = RG.get(k); if (!l) { RG.set(k, l = []); } if (l[l.length - 1] === undefined || l[l.length - 1][0] !== a || l[l.length - 1][1] !== b) { l.push([a, b, w, w2]); } } };
  for (const r of R2) { for (let q = 1; q < r.p.length; q++) { put(r.p[q - 1], r.p[q], r.w / 2, r.w / 2); } } for (const m of MN) { for (let q = 1; q < m.p.length; q++) { const a = m.p[q - 1], b = m.p[q]; if (Math.min(a[0], b[0]) < BX[2] + 40 && Math.max(a[0], b[0]) > BX[0] - 40 && Math.min(a[1], b[1]) < BX[3] + 40 && Math.max(a[1], b[1]) > BX[1] - 40) { put(a, b, m.f, m.h); } } }
  const facing = (x, y, nx, ny) => { const a = Math.floor(x / 20), b = Math.floor(y / 20); let bd = 5.5, ok = false; for (let u = a - 1; u <= a + 1; u++) { for (let v = b - 1; v <= b + 1; v++) { const l = RG.get(u * 4096 + v); if (l) { for (const [p, q, w] of l) { const dx = q[0] - p[0], dy = q[1] - p[1], t = clamp(((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1), ex = p[0] + dx * t - x, ey = p[1] + dy * t - y, d = Math.hypot(ex, ey) || 1; if (d - w < bd) { bd = d - w; ok = (ex * nx + ey * ny) / d > 0.6; } } } } } return ok; };
  const HT = new Uint16Array(HN * HN), BH = [0], BR = [0, 0], LMB = new Map((D.L || []).map((q) => [q[1], q[0]])), ED = [];
  (D.b || []).forEach((b, bi) => {
    const h = b[0] / 10, kind = b[1] % 10, roof = Math.floor(b[1] / 10) % 10, shop = b[1] >= 100, p = dec(b, roof ? 7 : 2, ox, oy); const rc = roof ? [b[2] / 10 + ox, b[3] / 10 + oy, b[4], b[5] / 10, b[6] / 10] : null;
    // 高さの升目：どの建物かの番号を入れる。BH = 建物の高さ、BR = 高さの基準にする所
    const bn = BH.length; BH.push(Math.round(h * 10)); { const n = p.length, H = BH[bn]; let a = 1e9, e = -1e9; for (const q of p) { a = Math.min(a, q[1]); e = Math.max(e, q[1]); } for (let y = Math.max(0, Math.floor(a - y0)); y < Math.min(HN, e - y0); y++) { const c = y + 0.5 + y0, X = []; for (let q = 0; q < n; q++) { const s = p[q], t = p[(q + 1) % n]; if ((s[1] > c) !== (t[1] > c)) { X.push(s[0] + (c - s[1]) / (t[1] - s[1]) * (t[0] - s[0])); } } X.sort((s, t) => s - t); for (let q = 0; q + 1 < X.length; q += 2) { for (let x = Math.max(0, Math.round(X[q] - x0)); x < Math.min(HN, X[q + 1] - x0); x++) { const k = y * HN + x; if (BH[HT[k]] < H) { HT[k] = bn; } } } } }
    // 高さの基準：道に面したいちばん長い壁の前。無ければ、建物の真ん中
    const fr = p.map((a, m) => { const c = p[(m + 1) % p.length], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy); return l > 2.2 && kind !== 4 && facing((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, dy / l, -dx / l) ? l : 0; }), fm = fr.indexOf(Math.max(...fr)), rf = fr[fm] ? [(p[fm][0] + p[(fm + 1) % p.length][0]) / 2, (p[fm][1] + p[(fm + 1) % p.length][1]) / 2] : [p.reduce((s, t) => s + t[0], 0) / p.length, p.reduce((s, t) => s + t[1], 0) / p.length]; BR.push(rf[0], rf[1]); W.df.r = R.df.r = [rf[0], -rf[1]];
    if (kind === 4) { station(p, h, R, SH); return; }
    const col = pick(kind === 0 ? HOUSE : kind === 1 ? MID : kind === 2 ? TALL : BIG), seed = rnd(); let he = h, L, B, rise = 0; if (rc) { L = rc[3]; B = rc[4]; rise = Math.min(2.4, B * 0.27, h * 0.34); he = h - rise; } const hh = rc ? h - rise * 0.5 : h, sx = SX * hh, sy = SY * hh;
    for (let m = 0; m < p.length; m++) {
      const a = p[m], c = p[(m + 1) % p.length], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy); if (l < 0.05) { continue; }
      const nx = dy / l, ny = -dx / l, front = fr[m] > 0;
      let k = kind === 0 ? (front ? 1 : 0) : kind === 1 ? (h > 14 && (front || seed > 0.45) ? (seed > 0.3 ? 2 : 3) : front ? 3 : 1) : kind === 2 ? (seed > 0.35 ? 2 : 3) : 4; if (front && (shop || (kind === 1 && h > 15 && seed < 0.5) || kind === 2) && l > 2.6) { k += 10; }
      const q = [l, he, k, seed], n2 = [nx, -ny], V = (t, u, z) => W.v({ position: [t[0], z, -t[1]], a: [u, z], w: q, c: col, n2 }); { const N = l > 20 ? Math.ceil(l / 14) : 1; for (let e = 0; e < N; e++) { const u0 = l * e / N, u1 = l * (e + 1) / N, s = [a[0] + dx * e / N, a[1] + dy * e / N], t = [a[0] + dx * (e + 1) / N, a[1] + dy * (e + 1) / N]; W.quad(V(s, u0, 0), V(t, u1, 0), V(t, u1, he), V(s, u0, he)); } } S.push(a[0], a[1], c[0], c[1], 0);
      if (nx * SX + ny * SY > 0) { const N = Math.ceil(l / 13), K = Math.ceil(hh / 13); for (let e = 0; e < N; e++) { for (let u = 0; u < K; u++) { SH.quad(...[[e, u], [e + 1, u], [e + 1, u + 1], [e, u + 1]].map((t) => SH.v({ position: [a[0] + dx * t[0] / N + sx * t[1] / K, 0, -(a[1] + dy * t[0] / N + sy * t[1] / K)] }))); } } }
    }
    const cap = capIdx(p); tiles(p, 20, (q) => { const base = q.map((t) => SH.v({ position: [t[0] + sx, 0, -(t[1] + sy)] })); for (const t of q === p ? cap : capIdx(q)) { SH.tri(base[t[0]], base[t[1]], base[t[2]]); } });
    if (!rc) {
      const fc = kind === 0 ? pick(rnd() < 0.55 ? KAWARA : FLAT) : pick(FLAT), v = p.map((t) => R.v({ position: [t[0], h, -t[1]], normal: [0, 1, 0], c: fc, e: 0 })); for (const t of cap) { R.tri(v[t[0]], v[t[1]], v[t[2]]); }
      if (kind === 1 && h > 13 || kind === 2) { const mx = p.reduce((s, t) => s + t[0], 0) / p.length, my = p.reduce((s, t) => s + t[1], 0) / p.length; boxAt(R, mx, my, h, Math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]), 3.4, 2.6, 2.5, col, 0.0002); }
    } else { gable(R, rc, he, h, L, B, roof, col, pick(KAWARA)); }
    if (LMB.has(bi)) { ED.push([LMB.get(bi), h + 0.5, p, rf]); }
  });
  // ---------- 地面：道・空き地 ----------  k：0 = 写真のときは近くだけ、1 = いつも、2 = 絵のときだけ
  const P = (x, y, c, t, k) => g.v({ position: [x, 0, -y], c, t, k }), strip = (p, w0, w1, c, t, k = 0) => { // 坂にそうように、長さは8mごと、幅は9mごとに区切る（川は16m）
    const a = offs(p, w0), b = offs(p, w1), D8 = t === 6 ? 16 : 8, K = Math.max(1, Math.ceil(Math.abs(w1 - w0) / (t === 6 ? 16 : 9))), row = (x, y) => { const o = []; for (let e = 0; e <= K; e++) { o.push(P(x[0] + (y[0] - x[0]) * e / K, x[1] + (y[1] - x[1]) * e / K, c, t, k)); } return o; }; let u = row(a[0], b[0]);
    for (let q = 1; q < p.length; q++) { const n = Math.max(1, Math.ceil(Math.hypot(p[q][0] - p[q - 1][0], p[q][1] - p[q - 1][1]) / D8 - 0.05)); for (let i = 1; i <= n; i++) { const f = (v) => [v[q - 1][0] + (v[q][0] - v[q - 1][0]) * i / n, v[q - 1][1] + (v[q][1] - v[q - 1][1]) * i / n], v = row(f(a), f(b)); for (let e = 0; e < K; e++) { g.quad(u[e], u[e + 1], v[e + 1], v[e]); } u = v; } }
  };
  const edge = (q) => Math.abs(q[0] - BX[0]) < 0.2 || Math.abs(q[0] - BX[2]) < 0.2 || Math.abs(q[1] - BX[1]) < 0.2 || Math.abs(q[1] - BX[3]) < 0.2; // 切り口には丸をつけない
  const disc = (q, r, c, t, k = 0) => { if (r <= 0 || edge(q)) { return; } const o = P(q[0], q[1], c, t, k); let l = -1; for (let e = 0; e <= 10; e++) { const a = e / 10 * TAU, v = P(q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r, c, t, k); if (l >= 0) { g.tri(o, l, v); } l = v; } };
  const ASP = hex('#83878a'), ASP2 = hex('#777c80'), WH = hex('#eceeec'), GR = hex('#9fb37d'), DIRT = hex('#b7ae98'), WALK = hex('#cbc7bd'), KERB = hex('#d9d6cd'), WAT = hex('#7fa6b8');
  for (const o of D.o || []) { tiles(dec(o, 1, ox, oy), 16, (p) => { const b = p.map((q) => P(q[0], q[1], o[0] ? GR : DIRT, o[0] ? 2 : 0, 2)); for (const t of capIdx(p)) { g.tri(b[t[0]], b[t[1]], b[t[2]]); } }); }
  for (const [w, p] of G.riv) { for (const [q] of clipLine(p, BE)) { strip(q, -w / 2, w / 2, WAT, 6, 2); } }
  const under = (m, s) => m.un.some((u) => s >= u[0] && s <= u[1]); // 高架の下は、写真に高架が写っているので、いつも描いた道にする
  const MC = []; for (const m of MN) { for (const [q, s0] of clipLine(m.p, BE)) { const L = lineLen(q), T = L[L.length - 1], C = [0, T]; for (const u of m.un) { for (const e of u) { if (e - s0 > 0.5 && e - s0 < T - 0.5) { C.push(e - s0); } } } C.sort((a, b) => a - b); for (let e = 1; e < C.length; e++) { const a = C[e - 1], b = C[e], w = [at(q, L, a).slice(0, 2)]; for (let n = 0; n < q.length; n++) { if (L[n] > a + 0.01 && L[n] < b - 0.01) { w.push(q[n]); } } w.push(at(q, L, b).slice(0, 2)); MC.push([m, w, s0 + a, under(m, s0 + (a + b) / 2) ? 1 : 0]); } } }
  // 白線とふち石は、となりの街との境で、上に重ねるアスファルトより少し短くする（境に、白いすじが出ないように）
  const trim = (p) => { const L = lineLen(p), T = L[L.length - 1], u = edge(p[0]) ? 0.09 : 0, v = T - (edge(p[p.length - 1]) ? 0.09 : 0); return v - u < 0.3 || (!u && v === T) ? p : [at(p, L, u).slice(0, 2), ...p.filter((q, i) => L[i] > u + 0.01 && L[i] < v - 0.01), at(p, L, v).slice(0, 2)]; };
  for (const [m, q0, , k] of MC) { const q = trim(q0); strip(q, -m.f, m.f, WALK, 3, k); strip(q, -m.h - 0.22, m.h + 0.22, KERB, 3, k); }
  for (const r of RD) { strip(r.p, -r.w / 2, r.w / 2, ASP, 1); disc(r.p[0], r.w / 2, ASP, 1); disc(r.p[r.p.length - 1], r.w / 2, ASP, 1); }
  for (const r of RD) { if (r.w >= 4.3) { const a = r.w / 2 - 0.42; strip(trim(r.p), -a, a, WH, 5); disc(r.p[0], a, WH, 5); disc(r.p[r.p.length - 1], a, WH, 5); } }
  for (const r of RD) { const a = r.w >= 4.3 ? r.w / 2 - 0.56 : r.w / 2 - 0.3; strip(r.p, -a, a, ASP, 1); disc(r.p[0], a, ASP, 1); disc(r.p[r.p.length - 1], a, ASP, 1); }
  for (const [m, q, , k] of MC) { strip(q, -m.h, m.h, ASP2, 1, k); disc(m.p[0], inBox(BX, m.p[0][0], m.p[0][1], 0) ? m.h : 0, ASP2, 1); disc(m.p[m.p.length - 1], inBox(BX, m.p[m.p.length - 1][0], m.p[m.p.length - 1][1], 0) ? m.h : 0, ASP2, 1); }
  const near = (q, me, ex) => MN.some((m) => m !== me && dist(q, m.p) < m.h + ex);
  const dash = (m, L, off, w, on, gap) => { const T = L[L.length - 1], st = on + gap; for (let s = 2; s < T - 2; s += st) { const a = at(m.p, L, s); if (!inBox(BX, a[0], a[1], 0)) { continue; } const b = at(m.p, L, Math.min(T, s + on)), q = [a[0] - a[3] * off, a[1] + a[2] * off]; if (near(q, m, 1.5)) { continue; } strip([q, [b[0] - b[3] * off, b[1] + b[2] * off]], -w / 2, w / 2, WH, 5, under(m, s) ? 1 : 0); } };
  for (const m of MN) {
    if (!MC.some((q) => q[0] === m)) { continue; } const L = m.L, md = m.md ? (m.h > 12 ? 2.1 : 0.9) : 0, lw = (m.h - md - 0.9) / m.n;
    for (const s of [1, -1]) { dash(m, L, s * (m.h - 0.7), 0.16, 4, 0); for (let q = 1; q < m.n; q++) { dash(m, L, s * (md + 0.2 + lw * q), 0.14, 5, 5); } if (md) { dash(m, L, s * (md + 0.1), 0.16, 4, 0); } } if (!md) { dash(m, L, 0, 0.16, 5, 5); }
    // 中央分離帯
    if (!m.md) { continue; } const T = L[L.length - 1], w = m.h > 12 ? 1.7 : 0.55; let run = []; const flush = () => { if (run.length > 2) { median(pr, run, w); } run = []; };
    for (let s = 0; s <= T; s += 3) { const q = at(m.p, L, s); if (!inBox(BX, q[0], q[1], 3)) { flush(); continue; } if (G.br && m === G.main[G.br.m] && Math.abs(s - G.br.s) < G.br.R + 2) { flush(); continue; } const bad = MN.some((o) => o !== m && dist(q, o.p) < o.h + 5) || R2.some((e) => e.w > 4.6 && Math.min(Math.hypot(e.p[0][0] - q[0], e.p[0][1] - q[1]), Math.hypot(e.p[e.p.length - 1][0] - q[0], e.p[e.p.length - 1][1] - q[1])) < e.w / 2 + 4.5) || G.rail.some((e) => dist(q, e) < 8); if (bad) { flush(); } else { run.push(q); } } flush();
  }
  // 線路（地上）
  const BAL = hex('#8d8378'), RAILC = hex('#b9bec2'); for (const p of G.rail) { for (const [q] of clipLine(p, BE).flatMap(([q0, s0]) => omit(q0, s0, G.rs || []))) { strip(q, -4.6, 4.6, BAL, 4, 1); for (const o of [-2.42, -1.35, 1.35, 2.42]) { strip(q, o - 0.05, o + 0.05, RAILC, 5, 1); } } }
  // 番地の升目
  const AG = new Int16Array(125 * 125).fill(-1); { let q = 0; const a = D.ag || []; for (let k = 0; k < a.length; k += 2) { AG.fill(a[k], q, q + a[k + 1]); q += a[k + 1]; } }
  // 木と電柱（行列にして渡す）。電線
  const mat = (L, f) => { const m = new Float32Array(L.length * 16); L.forEach((q, n) => { const [x, y, rot, s, t] = f(q), c = Math.cos(rot), d = Math.sin(rot); m.set([c * s, 0, -d * s, 0, 0, t, 0, 0, d * s, 0, c * s, 0, x, 0, -y, 1], n * 16); }); return m; };
  const TR = D.t || [], PO = D.e || [], tm = mat(TR, (q) => [q[0] / 10 + ox, q[1] / 10 + oy, q[0], q[2] / 10 * 0.95, q[2] / 10]), pm = mat(PO, (q) => [q[0] / 10 + ox, q[1] / 10 + oy, q[2] * Math.PI / 180, 1, 1]), LP = [], LQ = [];
  for (const q of TR) { const h = q[2] / 10, x = q[0] / 10 + ox + SX * h * 0.6, y = q[1] / 10 + oy + SY * h * 0.6, o = ST.v({ position: [x, 0, -y] }); let l = -1; for (let e = 0; e <= 8; e++) { const a = e / 8 * TAU, v = ST.v({ position: [x + Math.cos(a) * h * 0.32, 0, -(y + Math.sin(a) * h * 0.36)] }); if (l >= 0) { ST.tri(o, l, v); } l = v; } }
  for (const q of PO) { if (q[3] < 0) { continue; } const p = PO[q[3]]; for (const [o, z] of [[-0.75, 8.8], [0, 8.8], [0.75, 8.8], [0.5, 7.95], [0, 6.2]]) { const A = (t) => { const a = t[2] * Math.PI / 180; return [t[0] / 10 + ox - Math.sin(a) * o, t[1] / 10 + oy + Math.cos(a) * o]; }, a = A(p), b = A(q); let l = null; for (let e = 0; e <= 5; e++) { const t = e / 5, s = [a[0] + (b[0] - a[0]) * t, z - (z < 7 ? 0.55 : 0.4) * 4 * t * (1 - t), -(a[1] + (b[1] - a[1]) * t)]; if (l) { LP.push(...l, ...s); const z0 = [p[0] / 10 + ox, -(p[1] / 10 + oy), q[0] / 10 + ox, -(q[1] / 10 + oy)]; LQ.push(...z0, ...z0); } l = s; } } }
  const tc = new Uint8Array(TR.length); TR.forEach((q, n) => { tc[n] = (Math.abs(q[0]) + Math.abs(q[1])) % 5; });
  // 写真で木に見えた所に、木を立てる場所。5mのマスごとに、車の通る所・建物・線路をよける。よけられない所は -128
  const TP = new Int8Array(TN * TN * 2).fill(-128), RL = G.rail.flatMap((p) => clipLine(p, [BX[0] - 9, BX[1] - 9, BX[2] + 9, BX[3] + 9]).map((q) => q[0])), inH = (x, y) => { const a = Math.floor(x - x0), b = Math.floor(y - y0); return a >= 0 && b >= 0 && a < HN && b < HN && HT[b * HN + a] > 0; };
  const road = (x, y) => { const a = Math.floor(x / 20), b = Math.floor(y / 20); let bd = 1e9, bx = 0, by = 0; for (let u = a - 1; u <= a + 1; u++) { for (let v = b - 1; v <= b + 1; v++) { const l = RG.get(u * 4096 + v); if (l) { for (const [p, q, , w] of l) { const dx = q[0] - p[0], dy = q[1] - p[1], t = clamp(((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1), ex = x - p[0] - dx * t, ey = y - p[1] - dy * t, d = Math.hypot(ex, ey); if (d - w < bd) { bd = d - w; bx = d > 0.05 ? ex / d : 0; by = d > 0.05 ? ey / d : 0; } } } } } return [bd, bx, by]; };
  for (let b = 0; b < TN; b++) { for (let a = 0; a < TN; a++) {
    const cx = ox + (a + 0.5) * TC, cy = oy + (b + 0.5) * TC, gi = i * TN + a, gj = j * TN + b; let x = cx + (hs(gi, gj, 7) - 0.5) * 2.8, y = cy + (hs(gi, gj, 8) - 0.5) * 2.8, ok = true; for (let t = 0; t < 2 && ok; t++) { const r = road(x, y); if (r[0] < 0.7) { const k = 0.8 - r[0]; if (k > 3.8 || (!r[1] && !r[2])) { ok = false; } else { x += r[1] * k; y += r[2] * k; } } } if (!ok) { continue; }
    if (inH(x, y) || inH(x + 1, y) || inH(x - 1, y) || inH(x, y + 1) || inH(x, y - 1)) { ok = false; for (let e = 0; e < 8 && !ok; e++) { const u = x + Math.cos(e * TAU / 8) * 2.2, v = y + Math.sin(e * TAU / 8) * 2.2; if (!inH(u, v) && !inH(u + 0.8, v) && !inH(u - 0.8, v) && !inH(u, v + 0.8) && !inH(u, v - 0.8)) { ok = true; x = u; y = v; } } }
    if (!ok || road(x, y)[0] < 0.3 || RL.some((p) => dist([x, y], p) < 5.5) || Math.abs(x - cx) > 6 || Math.abs(y - cy) > 6) { continue; } TP[(b * TN + a) * 2] = Math.round((x - cx) * 10); TP[(b * TN + a) * 2 + 1] = Math.round((y - cy) * 10);
  } }
  const sg = new Float32Array(S), [gs, gi] = grid(sg, sg.length / 5, x0, y0, GN);
  return { i, j, W: W.out(), R: R.out(), SH: SH.out(), ST: ST.n ? ST.out() : null, g: g.out(), pr: pr.n ? pr.out() : null, seg: sg, gs, gi, HT, BH: new Uint16Array(BH), BR: new Float32Array(BR), TP, AG, an: D.an || [], tm, tc, pm, lp: new Float32Array(LP), lq: new Float32Array(LQ), rd: RD, ed: ED, nb: (D.b || []).length };
}
function median(r, q, w) {
  const C = hex('#c8c6be'), E = hex('#5f7a4e'); let pv = null; q.forEach((a) => { const nx = -a[3], ny = a[2], f = (o, z, n, c) => r.v({ position: [a[0] + nx * o, z, -(a[1] + ny * o)], normal: n, c, e: 0 }); const cur = [f(-w, 0, [-nx, 0, ny], C), f(-w, 0.22, [-nx, 0, ny], C), f(-w, 0.22, [0, 1, 0], C), f(w, 0.22, [0, 1, 0], C), f(w, 0.22, [nx, 0, -ny], C), f(w, 0, [nx, 0, -ny], C)]; if (w > 1) { cur.push(f(-w * 0.72, 0.62, [0, 1, 0], E), f(w * 0.72, 0.62, [0, 1, 0], E), f(-w * 0.72, 0.2, [-nx, 0.3, ny], E), f(-w * 0.72, 0.62, [-nx, 0.3, ny], E), f(w * 0.72, 0.2, [nx, 0.3, -ny], E), f(w * 0.72, 0.62, [nx, 0.3, -ny], E)); } if (pv) { for (let k = 0; k < cur.length; k += 2) { r.quad(pv[k], pv[k + 1], cur[k + 1], cur[k]); } } pv = cur; });
}
self.onmessage = (e) => {
  const m = e.data; if (m.dem) { if (m.dem === 1) { setup(m.fl, m.rd, m.rw); } else { ask(m.ids, (o, L) => self.postMessage(o, L)); } return; } if (m.scan) { const o = scan(m); self.postMessage(o, [o.a.buffer, o.c.buffer]); return; } if (m.init) { G = m.init; G.main.forEach((q) => { q.b = bbox(q.p); q.L = lineLen(q.p); q.un = q.un || []; }); return; }
  const go = (n) => fetch(m.url).then((r) => { if (!r.ok) { throw new Error(r.status); } return r.json(); }).then((d) => { const o = build(m.i, m.j, d), T = [o.seg.buffer, o.gs.buffer, o.gi.buffer, o.HT.buffer, o.BH.buffer, o.BR.buffer, o.TP.buffer, o.AG.buffer, o.tm.buffer, o.tc.buffer, o.pm.buffer, o.lp.buffer, o.lq.buffer]; for (const k of ['W', 'R', 'SH', 'ST', 'g', 'pr']) { if (o[k]) { T.push(o[k].ix.buffer); for (const a in o[k].at) { T.push(o[k].at[a][0].buffer); } } } self.postMessage(o, T); }).catch((x) => { if (n < 3) { setTimeout(() => go(n + 1), 700 * n); } else { self.postMessage({ i: m.i, j: m.j, err: String(x) }); } }); go(1);
};
