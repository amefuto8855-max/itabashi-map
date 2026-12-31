// 形の計算（three.js を使わない部分）。画面側と、裏で街を組み立てる側の両方で使う
export const TAU = Math.PI * 2, CH = 500, MG = 60, CELL = 12, GN = Math.ceil((CH + MG * 2) / CELL), HN = CH + MG * 2;
export const SUN = (() => { const l = Math.hypot(-0.5, 0.74, 0.58); return { x: -0.5 / l, y: 0.74 / l, z: 0.58 / l }; })(), SX = -SUN.x / SUN.y, SY = SUN.z / SUN.y;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// 座標。原点は北緯35.75度・東経139.706度で、x = 東へ何m、y = 北へ何m。tx・ty = 地図のタイルの番号（小数つき）
export const LA0 = 35.75, LO0 = 139.706, KX = Math.cos(LA0 * Math.PI / 180) * 111319.49, KY = 110940;
export const lat = (y) => LA0 + y / KY, lng = (x) => LO0 + x / KX, toXY = (la, lo) => [(lo - LO0) * KX, (la - LA0) * KY];
export const tx = (x, z = 18) => (LO0 + x / KX + 180) / 360 * 2 ** z, ty = (y, z = 18) => (1 - Math.asinh(Math.tan((LA0 + y / KY) * Math.PI / 180)) / Math.PI) / 2 * 2 ** z;
// 標高の升目：左下・1マスの大きさ・数。粗い升目（高架の高さを決めるのに使う）は 64m
export const GX0 = -9600, GY0 = -3200, GS = 8, GW = 1600, GH = 1360, DS = 64, DW = GW * GS / DS, DH = GH * GS / DS;
export const dec = (a, i, ox = 0, oy = 0) => { const o = []; let x = 0, y = 0; for (; i + 1 < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([x / 10 + ox, y / 10 + oy]); } return o; };
export const hex = (h) => { const v = parseInt(h.slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
export function lineLen(p) { let s = 0; const o = [0]; for (let i = 1; i < p.length; i++) { s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); o.push(s); } return o; }
export function at(p, L, s) { let lo = 1, hi = p.length - 1; while (lo < hi) { const m = lo + hi >> 1; if (L[m] < s) { lo = m + 1; } else { hi = m; } } const i = lo, d = L[i] - L[i - 1] || 1, t = (s - L[i - 1]) / d, a = p[i - 1], b = p[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[0] - a[0]) / d, (b[1] - a[1]) / d]; }
export const offs = (p, o) => p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)]; let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; let k = 1; if (i && i < p.length - 1) { const e = Math.hypot(q[0] - a[0], q[1] - a[1]) || 1, c = (-(q[1] - a[1]) * nx + (q[0] - a[0]) * ny) / e; k = 1 / Math.max(0.6, c); } return [q[0] + nx * o * k, q[1] + ny * o * k]; });
export function dist(q, p) { let b = 1e9; for (let i = 1; i < p.length; i++) { const x = p[i - 1][0], y = p[i - 1][1], dx = p[i][0] - x, dy = p[i][1] - y, l = dx * dx + dy * dy || 1, t = clamp(((q[0] - x) * dx + (q[1] - y) * dy) / l, 0, 1), d = Math.hypot(x + dx * t - q[0], y + dy * t - q[1]); if (d < b) { b = d; } } return b; }
// 点の間を d mごとに区切る。[x, y, 始点からの長さ]
export function cut(p, d) { const L = lineLen(p), T = L[L.length - 1], n = Math.max(1, Math.round(T / d)), o = []; for (let i = 0; i <= n; i++) { const a = at(p, L, T * i / n); o.push([a[0], a[1], T * i / n]); } return o; }
// 左へ k mずらす
export function shift(p, k) { return p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [q[0] - (b[1] - a[1]) / l * k, q[1] + (b[0] - a[0]) / l * k, q[2] || 0]; }); }
export const inBox = (b, x, y, m) => x > b[0] - m && x < b[2] + m && y > b[1] - m && y < b[3] + m;
export const bbox = (p) => { const b = [1e9, 1e9, -1e9, -1e9]; for (const q of p) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); } return b; };

// 頂点をためる入れ物
const U8 = { c: 1, cc: 1 };
export class Buf {
  constructor(sz) { this.sz = sz; this.df = {}; /* df = 書かなかったときの値 */ this.d = {}; for (const k in sz) { this.d[k] = []; } this.i = []; this.n = 0; }
  v(o) { for (const k in this.sz) { const a = o[k] === undefined ? this.df[k] : o[k]; if (this.sz[k] === 1) { this.d[k].push(a); } else { for (let j = 0; j < this.sz[k]; j++) { this.d[k].push(a[j]); } } } return this.n++; }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  // そのまま渡せる配列にする。色は1バイトずつ（4つ組にそろえる。3つ組は、iPhoneで遅くなる）
  out() { const r = { n: this.n, at: {} }; for (const k in this.sz) { const a = this.d[k]; if (U8[k]) { const m = this.sz[k], u = new Uint8Array(this.n * 4); for (let i = 0; i < this.n; i++) { for (let j = 0; j < m; j++) { u[i * 4 + j] = Math.round(clamp(a[i * m + j], 0, 1) * 255); } } r.at[k] = [u, 4, 1]; } else { r.at[k] = [new Float32Array(a), this.sz[k], 0]; } } r.ix = this.n > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i); return r; }
}
export function boxAt(r, x, y, z, a, lx, ly, lz, c, e = 0) {
  const ux = Math.cos(a), uy = Math.sin(a), P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map((q) => [x + ux * q[0] * lx / 2 - uy * q[1] * ly / 2, y + uy * q[0] * lx / 2 + ux * q[1] * ly / 2]);
  for (let i = 0; i < 4; i++) { const s = P[i], t = P[(i + 1) % 4], l = Math.hypot(t[0] - s[0], t[1] - s[1]), nr = [(t[1] - s[1]) / l, 0, (t[0] - s[0]) / l]; const v = [[s, z], [t, z], [t, z + lz], [s, z + lz]].map((q) => r.v({ position: [q[0][0], q[1], -q[0][1]], normal: nr, c, e })); r.quad(...v); }
  r.quad(...P.map((q) => r.v({ position: [q[0], z + lz, -q[1]], normal: [0, 1, 0], c, e })));
}
// 壁の線を、升目に分けて引けるようにする。s = [x0,y0,x1,y1,種類]…、(ox,oy) = 左下
export function grid(S, n, ox, oy, N) {
  const cnt = new Uint32Array(N * N + 1), cl = (v) => clamp(v, 0, N - 1), rg = (i) => { const k = i * 5; return [cl(Math.floor((Math.min(S[k], S[k + 2]) - ox) / CELL)), cl(Math.floor((Math.max(S[k], S[k + 2]) - ox) / CELL)), cl(Math.floor((Math.min(S[k + 1], S[k + 3]) - oy) / CELL)), cl(Math.floor((Math.max(S[k + 1], S[k + 3]) - oy) / CELL))]; };
  for (let i = 0; i < n; i++) { const r = rg(i); for (let a = r[0]; a <= r[1]; a++) { for (let b = r[2]; b <= r[3]; b++) { cnt[a * N + b + 1]++; } } }
  for (let i = 0; i < N * N; i++) { cnt[i + 1] += cnt[i]; } const pos = cnt.slice(), it = new Uint32Array(cnt[N * N]);
  for (let i = 0; i < n; i++) { const r = rg(i); for (let a = r[0]; a <= r[1]; a++) { for (let b = r[2]; b <= r[3]; b++) { it[pos[a * N + b]++] = i; } } } return [cnt, it];
}
