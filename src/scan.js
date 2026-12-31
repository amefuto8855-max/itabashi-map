// 航空写真（裏で動く側）から、木に見える所を拾う。写真は1点が約1.9m（縮尺16）。5mのマスごとに、まわり約13m四方を見る
// 木：緑っぽく、暗いか、明るさにむらがある。芝生は、緑っぽいが、明るくて、むらが無い
import { CH, clamp } from './geo.js';
const N = 100, C = 5, hs = (a, b, k) => { let h = Math.imul(a + 40000, 73856093) ^ Math.imul(b + 40000, 19349663) ^ Math.imul(k, 83492791); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export { N as TN, C as TC, hs };
export function scan(m) { // m.px = 写真（四角。m.w × m.h 点）、m.X・m.Y = 街の左下の角の点、m.kx・m.ky = 1mが何点か、m.tp = マスごとの木を立てる所（置けない所は -128）
  const W = m.w, H = m.h, P = new Uint8ClampedArray(m.px), S = (W + 1) * (H + 1), n = new Uint32Array(S), l1 = new Uint32Array(S), l2 = new Float64Array(S), cr = new Uint32Array(S), cg = new Uint32Array(S), cb = new Uint32Array(S), I = [n, l1, l2, cr, cg, cb];
  for (let y = 0; y < H; y++) { let a = 0, b = 0, c = 0, d = 0, e = 0, f = 0; for (let x = 0; x < W; x++) { const k = (y * W + x) * 4, r = P[k], g = P[k + 1], u = P[k + 2], L = 0.3 * r + 0.59 * g + 0.11 * u, q = (y + 1) * (W + 1) + x + 1, z = q - W - 1; if ((2 * g - r - u) / (r + g + u + 1) > 0.045 && L < 126) { a++; } b += L | 0; c += L * L; d += r; e += g; f += u; n[q] = n[z] + a; l1[q] = l1[z] + b; l2[q] = l2[z] + c; cr[q] = cr[z] + d; cg[q] = cg[z] + e; cb[q] = cb[z] + f; } }
  const M = N + 2, T = new Uint8Array(M * M), K = new Float32Array(M * M * 3); let any = 0;
  for (let j = 0; j < M; j++) { for (let i = 0; i < M; i++) { const X = Math.floor(m.X + (i - 0.5) * C * m.kx), Y = Math.floor(m.Y - (j - 0.5) * C * m.ky), x0 = clamp(X - 3, 0, W), x1 = clamp(X + 4, 0, W), y0 = clamp(Y - 3, 0, H), y1 = clamp(Y + 4, 0, H), A = (x1 - x0) * (y1 - y0); if (A < 30) { continue; } const s = (I0) => I0[y1 * (W + 1) + x1] - I0[y0 * (W + 1) + x1] - I0[y1 * (W + 1) + x0] + I0[y0 * (W + 1) + x0]; if (s(n) / A < 0.45) { continue; } const L = s(l1) / A, sd = Math.sqrt(Math.max(0, s(l2) / A - L * L)); if (L < 108 || (L < 121 && sd > 14)) { const k = j * M + i; T[k] = 1; any++; K[k * 3] = s(cr) / A; K[k * 3 + 1] = s(cg) / A; K[k * 3 + 2] = s(cb) / A; } } }
  const L = []; if (any) { for (let j = 0; j < N; j++) { for (let i = 0; i < N; i++) {
    const k = (j + 1) * M + i + 1, q = (j * N + i) * 2; if (!T[k] || m.tp[q] === -128) { continue; } let c = 0; for (const a of [-M - 1, -M, -M + 1, -1, 0, 1, M - 1, M, M + 1]) { c += T[k + a]; }
    const gi = m.i * N + i, gj = m.j * N + j, r = hs(gi, gj, 1), e = hs(gi, gj, 2); if (c === 9 && (gi + gj & 1)) { continue; } // 林の中は、1つおきに大きい木
    const h = c === 9 ? 10.5 + r * 5 : c > 5 ? 7.5 + r * 3.5 : c > 2 ? 5.6 + r * 2.6 : 4.2 + r * 1.8, w = c === 9 ? 4.5 + e * 1 : c > 5 ? 3.3 + e * 0.9 : c > 2 ? 2.5 + e * 0.8 : 1.9 + e * 0.6; // 高さ・枝の広さは、木のまとまりの大きさからの見当
    let R = K[k * 3], G = K[k * 3 + 1], B = K[k * 3 + 2]; const Y = 0.3 * R + 0.59 * G + 0.11 * B, t = Math.max(1.16, 94 / Y) * (0.90 + 0.18 * hs(gi, gj, 3)), y = Y * t, f = hs(gi, gj, 5), mix = (v, g) => v * t * 0.36 + y * g * 0.64; R = mix(R, 0.82 + 0.17 * f); G = mix(G, 1.12 - 0.05 * f); B = mix(B, 0.62); // 空からの写真は、かすみで青くなるので、葉の緑を混ぜる
    L.push([i * C + C / 2 + m.tp[q] / 10, j * C + C / 2 + m.tp[q + 1] / 10, h, w, clamp(R, 0, 255), clamp(G, 0, 255), clamp(B, 0, 255), Math.floor(hs(gi, gj, 4) * 256)]);
  } } }
  L.sort((a, b) => b[3] - a[3]); const a = new Float32Array(L.length * 4), c = new Uint8Array(L.length * 4); L.forEach((q, i) => { a.set([m.i * CH + q[0], -(m.j * CH + q[1]), q[2], q[3]], i * 4); c.set(q.slice(4), i * 4); }); return { scan: 1, i: m.i, j: m.j, a, c };
}
