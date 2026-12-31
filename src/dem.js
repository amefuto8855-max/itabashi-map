// 標高（裏で動く側）。国土地理院の標高タイル（PNG。1点の色が、そのまま高さの数字）を、見る人のブラウザが直接読み込み、8mの升目に直す。
// 画面用のしくみ（canvas）を通すと、色を少し変えるブラウザがあり、高さが大きく狂うので、PNGは自分でほどく
import { GX0, GY0, GS, GW, GH, DS, DW, DH, clamp, tx, ty, cut } from './geo.js';

const URLS = ['https://cyberjapandata.gsi.go.jp/xyz/dem5a_png/14/', 'https://cyberjapandata.gsi.go.jp/xyz/dem_png/14/'], Z = 14, T = 256; // 5m間隔の標高。無い所は10m間隔
const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], CO = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
function huff(len) { const c = new Uint16Array(16), o = new Uint16Array(16), s = new Uint16Array(len.length); for (const l of len) { c[l]++; } c[0] = 0; for (let i = 1; i < 16; i++) { o[i] = o[i - 1] + c[i - 1]; } len.forEach((l, i) => { if (l) { s[o[l]++] = i; } }); return [c, s]; }
let FX = null;
export function inflate(d, out) { // 圧縮をほどく（RFC 1951）。out = ほどいたあとの大きさの入れ物
  let p = 0, b = 0, n = 0, w = 0, end = 0;
  const bits = (k) => { while (n < k) { if (p >= d.length) { throw new Error('png short'); } b |= d[p++] << n; n += 8; } const v = b & (1 << k) - 1; b >>>= k; n -= k; return v; };
  const sym = (t) => { const c = t[0]; let code = 0, first = 0, ix = 0; for (let l = 1; l < 16; l++) { if (!n) { if (p >= d.length) { throw new Error('png short'); } b = d[p++]; n = 8; } code |= b & 1; b >>>= 1; n--; const k = c[l]; if (code - k < first) { return t[1][ix + code - first]; } ix += k; first = first + k << 1; code <<= 1; } throw new Error('png code'); };
  while (!end) {
    end = bits(1); const k = bits(2);
    if (k === 0) { b = n = 0; const l = d[p] | d[p + 1] << 8; p += 4; out.set(d.subarray(p, p + l), w); p += l; w += l; continue; } if (k === 3) { throw new Error('png block'); }
    let A, D; if (k === 1) { if (!FX) { const l = []; for (let i = 0; i < 288; i++) { l.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8); } FX = [huff(l), huff(new Array(30).fill(5))]; } [A, D] = FX; } else {
      const a = bits(5) + 257, e = bits(5) + 1, c = bits(4) + 4, q = new Array(19).fill(0); for (let i = 0; i < c; i++) { q[CO[i]] = bits(3); } const H = huff(q), L = []; while (L.length < a + e) { const s = sym(H); if (s < 16) { L.push(s); } else { const v = s === 16 ? L[L.length - 1] : 0; for (let r = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); r > 0; r--) { L.push(v); } } } A = huff(L.slice(0, a)); D = huff(L.slice(a));
    }
    for (;;) { const s = sym(A); if (s < 256) { out[w++] = s; } else if (s === 256) { break; } else { let l = LB[s - 257] + bits(LX[s - 257]); const e = sym(D); let f = w - DB[e] - bits(DX[e]); while (l-- > 0) { out[w++] = out[f++]; } } }
  }
  return w;
}
export const NOD = -32768; // 値が無い点（水面など）
export function height(buf) { // PNG → 高さ（cm）
  const d = new Uint8Array(buf), u4 = (i) => (d[i] << 24 | d[i + 1] << 16 | d[i + 2] << 8 | d[i + 3]) >>> 0; if (u4(0) !== 0x89504e47) { throw new Error('not png'); } let p = 8, bp = 0; const L = [];
  while (p < d.length) { const l = u4(p), k = u4(p + 4), q = p + 8; if (k === 0x49484452) { bp = d[q + 9] === 2 ? 3 : d[q + 9] === 6 ? 4 : 0; if (u4(q) !== T || u4(q + 4) !== T || d[q + 8] !== 8 || !bp || d[q + 12]) { throw new Error('png kind'); } } else if (k === 0x49444154) { L.push(d.subarray(q, q + l)); } else if (k === 0x49454e44) { break; } p = q + l + 4; }
  const z = new Uint8Array(L.reduce((n, a) => n + a.length, 0)); { let n = 0; for (const a of L) { z.set(a, n); n += a.length; } } const W = T * bp, o = new Uint8Array((W + 1) * T); if (inflate(z.subarray(2), o) !== o.length) { throw new Error('png size'); }
  const h = new Int16Array(T * T), pv = new Uint8Array(W), r = new Uint8Array(W);
  for (let y = 0; y < T; y++) {
    const s = y * (W + 1), f = o[s]; for (let i = 0; i < W; i++) { const a = i < bp ? 0 : r[i - bp], b = pv[i]; let v = 0; if (f === 1) { v = a; } else if (f === 2) { v = b; } else if (f === 3) { v = a + b >> 1; } else if (f === 4) { const c = i < bp ? 0 : pv[i - bp], e = a + b - c, pa = Math.abs(e - a), pb = Math.abs(e - b), pc = Math.abs(e - c); v = pa <= pb && pa <= pc ? a : pb <= pc ? b : c; } r[i] = o[s + 1 + i] + v; }
    for (let x = 0; x < T; x++) { const i = x * bp; let v = r[i] * 65536 + r[i + 1] * 256 + r[i + 2]; if (v === 8388608) { v = NOD; } else { if (v > 8388608) { v -= 16777216; } if (v < -1000 || v > 6500) { v = NOD; } } h[y * T + x] = v; } pv.set(r);
  }
  return h;
}

// ---------- 8mの升目 ----------
const N = GW * GH, UNK = 2e9, WAT = 1e9, SEA = 1; let raw = null, V = null, M = null, TB = null; const TL = new Map(); // SEA = 低地の川の水面の高さ（おおよそ）
let FL = []; // 埋めもどす所：[半径, 点の列]。道の下をくぐる切り通しなど、上を通る道や線路まで落ちこんでしまう所
let RD = [], RW = []; // RD = 大通り：[幅の半分, 8mごとの点の列（x, y, 1 = 橋の上）]、RW = 線路の点の列（x, y, 1 = 鉄橋で道や川を渡る所）
export function setup(fl, rd, rw) { RW = rw ? cut(rw[0], GS).map((q) => [q[0], q[1], rw[1].some((e) => q[2] > e[0] && q[2] < e[1]) ? 1 : 0]) : []; FL = fl || []; RD = (rd || []).map(([w, p, sk]) => [w, cut(p, GS).map((q) => [q[0], q[1], sk.some((e) => q[2] > e[0] && q[2] < e[1]) ? 1 : 0])]); }
function sample(a, b) { // タイル1枚の分を、升目に写す
  const X = (i) => tx(GX0 + i * GS, Z) * T - 0.5, Y = (j) => ty(GY0 + j * GS, Z) * T - 0.5, kx = 1 / (X(1) - X(0)), ky = 1 / (Y(1) - Y(0)); const i0 = Math.max(0, Math.floor((a * T - 1 - X(0)) * kx)), i1 = Math.min(GW - 1, Math.ceil(((a + 1) * T + 1 - X(0)) * kx)), j0 = Math.max(0, Math.floor(((b + 1) * T + 1 - Y(0)) * ky) - 4), j1 = Math.min(GH - 1, Math.ceil((b * T - 1 - Y(0)) * ky) + 4);
  BB[0] = Math.min(BB[0], i0); BB[1] = Math.min(BB[1], j0); BB[2] = Math.max(BB[2], i1); BB[3] = Math.max(BB[3], j1);
  const t0 = TL.get(a + '/' + b), at = (x, y) => { const t = x >> 8 === a && y >> 8 === b ? t0 : TL.get((x >> 8) + '/' + (y >> 8)); return t ? t[(y & 255) * T + (x & 255)] : null; };
  const x00 = X(0), xs = X(1) - x00, k4 = [0, 0, 0, 0]; for (let j = j0; j <= j1; j++) {
    const y = Y(j), y0 = Math.floor(y), fy = y - y0; for (let i = i0; i <= i1; i++) {
      const x = x00 + xs * i, x0 = Math.floor(x), fx = x - x0; let s = 0, w = 0, no = 0, un = 0; k4[0] = (1 - fx) * (1 - fy); k4[1] = fx * (1 - fy); k4[2] = (1 - fx) * fy; k4[3] = fx * fy;
      for (let q = 0; q < 4; q++) { const v = at(x0 + (q & 1), y0 + (q >> 1)), k = k4[q]; if (v === null) { un += k; } else if (v === NOD) { no += k; } else { s += v * k; w += k; } } if (un > 0.999) { continue; } raw[j * GW + i] = w > 0 && w >= 0.5 * (w + no) ? s / w / 100 : WAT;
    }
  }
}
const HF = new Uint16Array(8192); { const f = new Float32Array(1), u = new Uint32Array(f.buffer); for (let i = 0; i < 8192; i++) { f[0] = (i - 1024) / 32; const v = u[0], e = v >>> 23 & 255; HF[i] = e < 113 ? 0 : v >>> 16 & 32768 | e - 112 << 10 | v >>> 13 & 1023; } } // 高さ×32 → 半分の精度の小数（GPUに渡す形）
function near(p, r, f) { // 折れ線から r m以内の升目。f(横, 縦)
  for (let q = 1; q < p.length; q++) { const [ax, ay] = p[q - 1], [bx, by] = p[q], dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1; for (let j = Math.ceil((Math.min(ay, by) - r - GY0) / GS); j <= Math.floor((Math.max(ay, by) + r - GY0) / GS); j++) { for (let i = Math.ceil((Math.min(ax, bx) - r - GX0) / GS); i <= Math.floor((Math.max(ax, bx) + r - GX0) / GS); i++) { const x = GX0 + i * GS - ax, y = GY0 + j * GS - ay, t = clamp((x * dx + y * dy) / l, 0, 1); if (Math.hypot(x - dx * t, y - dy * t) <= r) { f(i, j); } } } }
}
// 大通りを、急でも GR までの坂にし、道の幅の中を平らにする。標高のデータは、土地を切ったり、橋で渡ったりしている所で、道の線の上に崖が残る。
// 道の線に沿った高さを、上から押さえた線と下から持ち上げた線の真ん中に直し、道の幅はその高さにそろえ、まわりの土地へなだらかにつなぐ
const GR = 0.06; let QD = null, QV = null, QR = null, QF = null; // QD = 大通りまでの距離（2乗）、QV = 合わせる高さ、QR = 線路までの距離、QF = 1 なら鉄橋のそば
function grade(X0, Y0, W, H) {
  if (!QD || QD.length < V.length) { QD = new Float32Array(V.length).fill(1e9); QV = new Float32Array(V.length); QR = new Float32Array(V.length).fill(1e9); QF = new Uint8Array(V.length); }
  const RT = []; for (let q = 1; q < RW.length; q++) { // 線路のそばは、もとの高さのまま残す。鉄橋の下の道だけは、ならす
    const [ax, ay] = RW[q - 1], dx = RW[q][0] - ax, dy = RW[q][1] - ay, l = dx * dx + dy * dy || 1; for (let y = Math.max(0, Math.ceil((Math.min(ay, ay + dy) - 24 - GY0) / GS) - Y0); y <= Math.min(H - 1, Math.floor((Math.max(ay, ay + dy) + 24 - GY0) / GS) - Y0); y++) { for (let x = Math.max(0, Math.ceil((Math.min(ax, ax + dx) - 24 - GX0) / GS) - X0); x <= Math.min(W - 1, Math.floor((Math.max(ax, ax + dx) + 24 - GX0) / GS) - X0); x++) { const px = GX0 + (x + X0) * GS - ax, py = GY0 + (y + Y0) * GS - ay, t = clamp((px * dx + py * dy) / l, 0, 1), d = Math.hypot(px - dx * t, py - dy * t), k = y * W + x; if (d < 24) { if (QR[k] > 1e8) { RT.push(k); } if (d < QR[k]) { QR[k] = d; QF[k] = RW[q][2] & RW[q - 1][2]; } } } }
  }
  const hi = (x, y) => { const p = (x - GX0) / GS - X0, q = (y - GY0) / GS - Y0, i = Math.floor(p), j = Math.floor(q); if (i < 0 || j < 0 || i >= W - 1 || j >= H - 1) { return NaN; } const k = j * W + i, u = p - i, v = q - j; for (const e of [k, k + 1, k + W, k + W + 1]) { if (M[e] === 2 || (M[e] === 1 && V[e] <= SEA)) { return NaN; } } return (V[k] * (1 - u) + V[k + 1] * u) * (1 - v) + (V[k + W] * (1 - u) + V[k + W + 1] * u) * v; };
  const ext = (z, r, f) => z.map((_, i) => { let o = z[i]; for (let q = Math.max(0, i - r); q <= Math.min(z.length - 1, i + r); q++) { o = f(o, z[q]); } return o; }), g = GR * GS;
  for (const full of [false, true]) { for (const [w, c] of RD) { // 1回目は急な所だけ。2回目で、大通りどうしが交わる所をそろえ、道の幅を平らにする
    const n = c.length, Z = c.map((q) => (q[2] ? NaN : hi(q[0], q[1]))), T = [], r = w + 28; for (let a = 0; a < n; a++) {
      if (Z[a] !== Z[a]) { continue; } let b = a; while (b < n && Z[b] === Z[b]) { b++; } const z = Z.slice(a, b), m = z.length, o = a; a = b; if (m < 6) { continue; }
      const f = ext(ext(z, 2, Math.max), 2, Math.min), U = f.slice(), D = f.slice(); for (let i = 1; i < m; i++) { U[i] = Math.max(U[i], U[i - 1] - g); D[i] = Math.min(D[i], D[i - 1] + g); } for (let i = m - 2; i >= 0; i--) { U[i] = Math.max(U[i], U[i + 1] - g); D[i] = Math.min(D[i], D[i + 1] + g); }
      const h = z.map((v, i) => { const q = c[o + i], k = (Math.round((q[1] - GY0) / GS) - Y0) * W + Math.round((q[0] - GX0) / GS) - X0, e = QF[k] && QR[k] < 24 ? 1 - (QR[k] / 24) ** 2 : 0; return v + ((U[i] + D[i]) / 2 - v) * Math.min(1, i / 3, (m - 1 - i) / 3) - 0.9 * e; }); // 橋のたもとの高さは、変えない。鉄橋の下は、8mの升目にして浅くなった分を掘り下げる
      for (let i = 1; i < m; i++) {
        if (!full && Math.abs(h[i - 1] - z[i - 1]) < 0.1 && Math.abs(h[i] - z[i]) < 0.1) { continue; } const [ax, ay] = c[o + i - 1], [bx, by] = c[o + i], dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1, r2 = r * r, u0 = i === 1, u1 = i === m - 1, h0 = h[i - 1], h1 = h[i] - h0;
        for (let y = Math.max(0, Math.ceil((Math.min(ay, by) - r - GY0) / GS) - Y0); y <= Math.min(H - 1, Math.floor((Math.max(ay, by) + r - GY0) / GS) - Y0); y++) { for (let x = Math.max(0, Math.ceil((Math.min(ax, bx) - r - GX0) / GS) - X0); x <= Math.min(W - 1, Math.floor((Math.max(ax, bx) + r - GX0) / GS) - X0); x++) {
          const px = GX0 + (x + X0) * GS - ax, py = GY0 + (y + Y0) * GS - ay, u = (px * dx + py * dy) / l; if ((u0 && u < 0) || (u1 && u > 1)) { continue; } const t = u < 0 ? 0 : u > 1 ? 1 : u, ex = px - dx * t, ey = py - dy * t, s = ex * ex + ey * ey, k = y * W + x; if (s >= QD[k] || s > r2) { continue; } if (QD[k] > 1e8) { T.push(k); } QD[k] = s; QV[k] = h0 + h1 * t;
        } }
      }
    }
    for (const k of T) { if (M[k] !== 1) { const d = QV[k] - V[k], a = Math.sqrt(QD[k]) - w, e = 1 - clamp((a - 4) / clamp(6 * Math.abs(d), 8, 24), 0, 1), q = Math.max(clamp((QR[k] - 8) / 16, 0, 1), QF[k] ? 1 - clamp((a - 2) / 8, 0, 1) : 0); V[k] += d * e * e * (3 - 2 * e) * q * q * (3 - 2 * q); } QD[k] = 1e9; }
  } }
  for (const k of RT) { QR[k] = 1e9; QF[k] = 0; }
}
const BB = [GW, GH, 0, 0]; // 読めたタイルを囲む四角（升目の番号）
function derive() { // 値の無い所を埋め、ならして、渡せる形にする。読めた所のまわりだけを計算し、離れた所は平らにしておく
  const n = DS / GS, X0 = Math.max(0, Math.floor((BB[0] - 64) / n) * n), Y0 = Math.max(0, Math.floor((BB[1] - 64) / n) * n), X1 = Math.min(GW, Math.ceil((BB[2] + 65) / n) * n), Y1 = Math.min(GH, Math.ceil((BB[3] + 65) / n) * n), W = X1 - X0, H = Y1 - Y0, K = W * H;
  if (!V || V.length < K) { V = new Float32Array(K); M = new Uint8Array(K); TB = new Float32Array(K); } let sum = 0, cnt = 0;
  for (let y = 0, k = 0; y < H; y++) { for (let q = (y + Y0) * GW + X0, e = q + W; q < e; q++, k++) { const r = raw[q]; if (r >= UNK) { M[k] = 2; V[k] = 0; } else if (r >= WAT) { M[k] = 1; V[k] = 0; } else { M[k] = 0; V[k] = r; sum += r; cnt++; } } }
  const avg = cnt ? sum / cnt : 0; for (const [r, p] of FL) { near(p, r, (i, j) => { if (i >= X0 && i < X1 && j >= Y0 && j < Y1) { const k = (j - Y0) * W + i - X0; if (M[k] < 2) { M[k] = 3; V[k] = 0; } } }); }
  // 粗い升目へ平均を集めてから、細かいほうへ戻して埋める
  { const P = [{ w: W, h: H, v: V, n: null }]; for (let q = P[0]; q.w > 1 || q.h > 1;) { const w = q.w + 1 >> 1, h = q.h + 1 >> 1, v = new Float32Array(w * h), c = new Float32Array(w * h); for (let y = 0, k = 0; y < q.h; y++) { const r = (y >> 1) * w; for (let x = 0; x < q.w; x++, k++) { const u = q.n ? q.n[k] : M[k] ? 0 : 1; if (u) { const e = r + (x >> 1); v[e] += q.v[k] * u; c[e] += u; } } } for (let k = 0; k < v.length; k++) { if (c[k]) { v[k] /= c[k]; c[k] = Math.min(1, c[k]); } } q = { w, h, v, n: c }; P.push(q); }
    for (let l = P.length - 2; l >= 0; l--) { const q = P[l], c = P[l + 1], cv = c.v, cw = c.w; for (let y = 0, k = 0; y < q.h; y++) { const b = (y >> 1) * cw, y2 = clamp((y >> 1) + (y & 1 ? 1 : -1), 0, c.h - 1) * cw; for (let x = 0; x < q.w; x++, k++) { if (q.n ? q.n[k] : !M[k]) { continue; } const a = x >> 1, a2 = clamp(a + (x & 1 ? 1 : -1), 0, cw - 1); q.v[k] = (9 * cv[b + a] + 3 * cv[b + a2] + 3 * cv[y2 + a] + cv[y2 + a2]) / 16; } } } }
  { const L = []; for (let y = 1; y < H - 1; y++) { for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (M[k] & 1) { L.push(k); } } } for (let q = 0; q < 60; q++) { for (const k of L) { V[k] = (V[k - 1] + V[k + 1] + V[k - W] + V[k + W]) / 4; } } }
  for (let k = 0; k < K; k++) { if (M[k] === 1 && V[k] < 8 && V[k] > SEA) { V[k] = SEA; } }
  grade(X0, Y0, W, H);
  for (let y = 0; y < H; y++) { const s = y * W, e = s + W - 1; TB[s] = V[s]; TB[e] = V[e]; for (let k = s + 1; k < e; k++) { TB[k] = (V[k - 1] + 2 * V[k] + V[k + 1]) / 4; } }
  V.set(TB.subarray(0, W)); V.set(TB.subarray(K - W, K), K - W); for (let k = W; k < K - W; k++) { V[k] = (TB[k - W] + 2 * TB[k] + TB[k + W]) / 4; }
  const a = new Int16Array(N), hf = new Uint16Array(N), av = clamp(Math.round(avg * 32), -1024, 7000); if (K < N) { a.fill(av << 1); hf.fill(HF[av + 1024]); }
  for (let y = 0, k = 0; y < H; y++) { for (let q = (y + Y0) * GW + X0, e = q + W; q < e; q++, k++) { const v = clamp(Math.round(V[k] * 32), -1024, 7000); a[q] = v << 1 | (M[k] === 1 ? 1 : 0); hf[q] = HF[v + 1024]; } } // いちばん下の1桁 = 水面か
  // 高架の高さを決めるための、ならした地面（64mの升目）。0 = 高いほうに寄せたもの（首都高）、1 = 低いほうに寄せたもの（都営三田線）
  const w = W / n, h = H / n, dv = new Float32Array(DW * DH * 2).fill(av / 32), dh = new Uint16Array(DW * DH * 2).fill(HF[av + 1024]);
  for (const m of [0, 1]) {
    let s = new Float32Array(w * h).fill(m ? 1e9 : -1e9); for (let y = 0, k = 0; y < H; y++) { const r = Math.floor(y / n) * w; for (let x = 0; x < W; x++, k++) { const e = r + (x / n | 0), v = V[k]; if (m ? v < s[e] : v > s[e]) { s[e] = v; } } }
    const pass = (R, mode) => { for (const d of [0, 1]) { const t = new Float32Array(s.length); for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) { let o = mode ? (m ? 1e9 : -1e9) : 0; for (let q = -R; q <= R; q++) { const v = d ? s[clamp(y + q, 0, h - 1) * w + x] : s[y * w + clamp(x + q, 0, w - 1)]; if (mode) { if (m ? v < o : v > o) { o = v; } } else { o += v / (2 * R + 1); } } t[y * w + x] = o; } } s = t; } };
    pass(1, 1); pass(2, 0); pass(2, 0); pass(2, 0); for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) { const k = ((y + Y0 / n) * DW + x + X0 / n) * 2 + m, v = clamp(Math.round(s[y * w + x] * 32), -1024, 7000); dv[k] = v / 32; dh[k] = HF[v + 1024]; } }
  }
  return { a, hf, dv, dh };
}
// ---------- 読み込み ----------
const Q = [], ST = new Map(); let run = 0, dirty = false, tm = 0; const OK = [], NG = [];
export function ask(ids, post) {
  if (!raw) { raw = new Float32Array(N).fill(UNK); } for (const id of ids) { if (!ST.has(id)) { ST.set(id, 0); Q.push(id); } }
  const flush = () => { tm = 0; const m = { dem: 1, ok: OK.splice(0), ng: NG.splice(0) }, L = []; if (dirty) { dirty = false; Object.assign(m, derive()); L.push(m.a.buffer, m.hf.buffer, m.dv.buffer, m.dh.buffer); } post(m, L); }, later = () => { if (!tm) { tm = setTimeout(flush, run ? 70 : 0); } };
  const go = () => { while (run < 3 && Q.length) { const id = Q.shift(), [a, b] = id.split('/').map(Number); run++; const end = (ok) => { run--; (ok ? OK : NG).push(id); if (!ok) { ST.delete(id); } later(); go(); };
    const get = (n, u) => fetch(URLS[u] + id + '.png').then((r) => { if (r.status === 404 && u < URLS.length - 1) { return get(n, u + 1); } if (!r.ok) { throw new Error(r.status); } return r.arrayBuffer().then((q) => { TL.set(id, height(q)); sample(a, b); dirty = true; end(true); }); }).catch((e) => { if (n < 3) { return new Promise((f) => setTimeout(f, 700 * n)).then(() => get(n + 1, 0)); } end(false); }); get(1, 0); } }; go();
}
