// 電車・地下鉄の線路と、国道・多車線の大通りを目立たせる。小さい地図の上と、3Dの街の地面の両方
import { Mesh, BufferGeometry, BufferAttribute, ShaderMaterial, Color, GreaterDepth, LessEqualDepth, DoubleSide } from 'three';
import { cut, shift, dist, bbox } from './geo.js';
import { U, GV } from './mat.js';

export const RC = ['#f26a1b', '#f7b500', '#8f3400', '#7a5200']; // 国道、ほかの大通り、国道の字、ほかの大通りの字
const D1 = (a) => { let x = 0, y = 0; const o = []; for (let i = 0; i + 1 < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([x, y]); } return o; };
const hit = (L, b) => L.some((e) => e[0] < b[0] + b[2] && b[0] < e[0] + e[2] && e[1] < b[1] + b[3] && b[1] < e[1] + e[3]);

// ---------- 小さい地図 ----------
export function mapper(base, main, decks) {
  const ROADS = main.filter((m) => m.k < 2).map((m) => ({ n: m.n.replace('新大宮バイパス', '新大宮BP'), no: m.no, k: m.k, p: m.p, id: m.n || m.no })), HW = decks.filter((d) => d.mm).map((d) => d.p.filter((q, n) => n % 3 === 0 || n === d.p.length - 1));
  const RAILS = base.t.map((t) => ({ n: t[0], c: t[1], sub: t[2], ps: t[3].map((q) => { const p = D1(q[0]); return { p, sh: q[1] ? [...q[1]].map((v) => v / 9) : null, ug: q[2] ? [...q[2]].map(Number) : null }; }) }));
  const STA = base.s.map((s) => ({ n: s[0], v: s[1] })), AN = new Map(), PT = new Map(); let shK = 0;
  // 大通りの真下を走る地下鉄は、重ならないように横へずらす
  const rail = (t, u, off) => { if (!t.o || t.ok !== u) { t.ok = u; const sd = t.n === '副都心線' ? -1 : 1; t.o = t.ps.map((q) => { if (!q.sh) { return q.p; } const a = shift(q.p, sd * off / u); return q.p.map((e, i) => [e[0] + (a[i][0] - e[0]) * q.sh[i], e[1] + (a[i][1] - e[1]) * q.sh[i]]); }); } return t.o; };
  function lines(g, c, w, u) { // g = 描く先（真ん中が原点、右がx、下がy）、c = 自機、w = 地図の幅、u = 1mが画面の何点か
    const big = w >= 200, k = (big ? 1 : 0.8) * (u > 0.17 ? 1.35 : u < 0.08 ? 0.8 : 1), X = (x) => (x - c.x) * u, Y = (y) => (c.y - y) * u, R = w / 2 + 12, W = [5.4 * k, 4.4 * k], rw = 3 * k, far = R / u + 40; shK = u;
    const line = (p, wd, col, ds, on) => { g.beginPath(); let pen = false; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; if ((on && !on(i)) || Math.min(a[0], b[0]) > c.x + far || Math.max(a[0], b[0]) < c.x - far || Math.min(a[1], b[1]) > c.y + far || Math.max(a[1], b[1]) < c.y - far) { pen = false; continue; } if (!pen) { g.moveTo(X(a[0]), Y(a[1])); pen = true; } g.lineTo(X(b[0]), Y(b[1])); } g.lineWidth = wd; g.strokeStyle = col; g.setLineDash(ds || []); g.stroke(); };
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.arc(0, 0, R, 0, 6.2832); g.clip();
    for (const r of ROADS) { line(r.p, W[r.k] + 2.4, 'rgba(255,255,255,.95)'); } for (const z of [1, 0]) { for (const r of ROADS) { if (r.k === z) { line(r.p, W[z], RC[z]); } } } for (const p of HW) { line(p, 1.7 * k, '#0b7a4b'); }
    g.lineCap = 'butt'; for (const t of RAILS) { rail(t, u, (W[0] + rw) / 2 + 1.2).forEach((p, i) => { const ug = t.ps[i].ug; line(p, rw + 2.2, '#fff'); if (ug) { line(p, rw, t.c, [6 * k, 2.6 * k], (n) => ug[n]); line(p, rw, t.c, null, (n) => !ug[n]); } else { line(p, rw, t.c); } }); } g.setLineDash([]); g.restore();
    { const p = base.wp; g.save(); g.beginPath(); g.arc(0, 0, R, 0, 6.2832); g.clip(); line(p, 2.2 * k, 'rgba(20,82,58,.8)', [7 * k, 4 * k]); g.restore(); g.setLineDash([]); }
  }
  function names(g, c, w, u, B) {
    const big = w >= 200, R0 = w / 2, X = (x) => (x - c.x) * u, Y = (y) => (c.y - y) * u, fs = big ? 12 : 10.5, lim = R0 / u;
    const free = (x, y, hw, hh) => { if (Math.hypot(Math.abs(x) + hw, Math.abs(y) + hh) > R0 - 2) { return null; } const b = [x - hw, y - hh, hw * 2, hh * 2]; return hit(B, b) ? null : b; };
    const place = (id, pts, hw, hh, pref) => { let a = AN.get(id), b = a && free(X(a[0]), Y(a[1]), hw, hh); if (!b) { a = null; let best = 1e9; for (const p of pts) { if (Math.abs(p[0] - c.x) > lim || Math.abs(p[1] - c.y) > lim) { continue; } const x = X(p[0]), y = Y(p[1]), s = Math.abs(Math.hypot(x, y) - pref * R0); if (s < best) { const q = free(x, y, hw, hh); if (q) { best = s; a = p; b = q; } } } if (a) { AN.set(id, a); } else { AN.delete(id); } } if (b) { B.push(b); return [b[0] + hw, b[1] + hh]; } return null; };
    const text = (t, x, y, col, f) => { g.font = '700 ' + f + 'px "Noto Sans JP","Hiragino Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 3.4; g.strokeStyle = '#fff'; g.strokeText(t, x, y + 0.5); g.fillStyle = col; g.fillText(t, x, y + 0.5); };
    const pts = (id, ps) => { let q = PT.get(id); if (!q) { q = [].concat(...ps.map((p) => cut(p, 30))); PT.set(id, q); } return q; }, len = (t) => [...t].reduce((n, e) => n + (e.charCodeAt(0) < 256 ? 0.62 : 1), 0);
    const S = []; for (const s of STA) { let x = 0, y = 0; if (Math.abs(s.v[0][1] - c.x) > lim || Math.abs(s.v[0][2] - c.y) > lim) { continue; } for (const v of s.v) { const t = RAILS[v[0]]; let px = X(v[1]), py = Y(v[2]), bd = 1e9; if (t.sub && t.o) { for (const p of t.o) { for (let i = 1; i < p.length; i++) { const a = p[i - 1], dx = p[i][0] - a[0], dy = p[i][1] - a[1], q = Math.max(0, Math.min(1, ((v[1] - a[0]) * dx + (v[2] - a[1]) * dy) / (dx * dx + dy * dy || 1))), ex = a[0] + dx * q, ey = a[1] + dy * q, d = Math.hypot(ex - v[1], ey - v[2]); if (d < bd) { bd = d; px = X(ex); py = Y(ey); } } } } x += px / s.v.length; y += py / s.v.length; } if (Math.hypot(x, y) < R0 - 5) { S.push([s, x, y]); B.push([x - 4, y - 4, 8, 8]); } }
    ROADS.forEach((r) => { if (r.n) { const q = place('r' + r.id, pts('r' + r.id, [r.p]), len(r.n) * fs / 2 + 2, fs / 2 + 1, 0.62); if (q) { text(r.n, q[0], q[1], RC[2 + r.k], fs); } } });
    RAILS.forEach((t) => { const q = place('t' + t.n, t.pk === shK ? t.pt : (t.pk = shK, t.pt = [].concat(...(t.o || []).map((p) => cut(p, 30)))), len(t.n) * fs / 2 + 2, fs / 2 + 1, 0.6); if (q) { text(t.n, q[0], q[1], t.c, fs); } });
    ROADS.forEach((r) => { if (!/^\d+$/.test(r.no)) { return; } const hw = big ? 9 : 7.5, q = place('n' + r.id, pts('r' + r.id, [r.p]), hw, hw * 0.92, 0.4); if (q) { sign(g, q[0], q[1], hw, r.no); } });
    for (const [s, x, y] of S) { const t = RAILS[s.v[0][0]]; g.beginPath(); g.arc(x, y, big ? 3.7 : 3, 0, 6.2832); g.fillStyle = '#fff'; g.fill(); g.lineWidth = big ? 2.2 : 1.8; g.strokeStyle = t.c; g.stroke(); }
    if (big) { for (const [s, x, y] of S) { const f = 11, hw = s.n.length * f / 2 + 1; for (const [a, b] of [[hw + 6, 0], [-hw - 6, 0], [0, -12], [0, 12]]) { const q = free(x + a, y + b, hw, f / 2 + 0.5); if (q) { B.push(q); text(s.n, x + a, y + b, '#1c342c', f); break; } } } }
  }
  return { lines, names };
}
function sign(g, x, y, r, no) { // 国道の番号（角の丸い逆三角）
  g.beginPath(); g.moveTo(x - r * 0.62, y - r * 0.86); g.quadraticCurveTo(x, y - r * 1.02, x + r * 0.62, y - r * 0.86); g.quadraticCurveTo(x + r * 1.1, y - r * 0.72, x + r * 0.9, y - r * 0.2); g.quadraticCurveTo(x + r * 0.6, y + r * 0.62, x + r * 0.22, y + r * 0.86); g.quadraticCurveTo(x, y + r, x - r * 0.22, y + r * 0.86); g.quadraticCurveTo(x - r * 0.6, y + r * 0.62, x - r * 0.9, y - r * 0.2); g.quadraticCurveTo(x - r * 1.1, y - r * 0.72, x - r * 0.62, y - r * 0.86); g.closePath();
  g.lineWidth = 2.6; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#1f4f9e'; g.fill(); g.font = '700 ' + (r * (no.length > 2 ? 0.86 : 1.06)).toFixed(1) + 'px Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(no, x, y - r * 0.12);
}

// ---------- 3Dの街 ----------
// 道は、うすい色の面と、濃いふちの線。線路は濃い面。地下鉄は、道の上に点線。建物に隠れる所は、うすく透かす
// 高速道路の高架の下では、透かしても出さない（高架の路面に色が付いて見えるため）
export function streets(scene, main, rl, deck, ug, se, zAt, over) {
  const CS = 600, G = {}, c = new Color(), out = [], E = 0.35, up = (h) => { c.set(h); if (c.r + c.g + c.b < 1.1) { c.offsetHSL(0, 0, 0.18); } };
  const tri = (q, al) => { const k = Math.floor(q[0][0] / CS) + ',' + Math.floor(q[0][1] / CS), g = G[k] || (G[k] = { P: [], C: [], A: [], S: [], B: [] }), sh = q[0][2] === undefined && q.some((e) => over(e[0], e[1])) ? 0 : 1; for (const i of [0, 1, 2, 0, 2, 3]) { const e = q[i]; g.P.push(e[0], (e[2] === undefined ? zAt(e[0], e[1]) : e[2]) + E, -e[1]); g.C.push(c.r, c.g, c.b); g.A.push(al); g.S.push(sh); g.B.push(e[2] === undefined ? 0 : -Math.max(0.01, e[2])); } };
  const strip = (p, w0, w1, al, on, gap, z) => { const a = shift(p, w0), b = shift(p, w1); for (let i = 1; i < p.length; i++) { if (on && p[i][2] % (on + gap) > on) { continue; } const h = z ? [z[i - 1], z[i]] : [undefined, undefined]; tri([[a[i - 1][0], a[i - 1][1], h[0]], [b[i - 1][0], b[i - 1][1], h[0]], [b[i][0], b[i][1], h[1]], [a[i][0], a[i][1], h[1]]], al); } };
  const name = (n, sub, col, ink, p, z) => out.push({ n, sub, c: col, ink, p: cut(p, 24).map((q) => [q[0], q[1], z === undefined ? zAt(q[0], q[1]) : z]) });
  for (const m of main) { if (m.k > 1) { continue; } const p = cut(m.p, 9), h = m.h; c.set(RC[m.k]); strip(p, -h, h, 0.34); strip(p, h - 1.5, h + 0.5, 0.96); strip(p, -h - 0.5, -h + 1.5, 0.96); if (m.n) { name(m.n, m.no ? '国道' + m.no + '号' : '', RC[m.k], m.k ? '#2b2000' : '#fff', m.p); } }
  const track = (p, col, z) => { up(col); strip(p, -4.4, 4.4, 0.45, 0, 0, z); strip(p, 3.2, 4.9, 1, 0, 0, z); strip(p, -4.9, -3.2, 1, 0, 0, z); };
  track(cut(rl, 9), '#004098'); name('東武東上線', '', '#004098', '#fff', rl); for (const p of se) { track(cut(p, 9), '#00ac9b'); name('JR埼京線', '', '#00907f', '#fff', p); }
  { const p = deck.p.map((q, i) => [q[0], q[1], i * 8]), z = deck.p.map((q) => q[2] + 0.05); track(p, '#0079c2', z); name('都営三田線', '高架', '#0079c2', '#fff', deck.p, 9); out[out.length - 1].mt = true; }
  for (const u of ug) { const p = cut(u.p, 7.67); up(u.c); strip(shift(p, u.off), -2.1, 2.1, 1, 15, 8); if (u.off <= 0 || !ug.some((e) => e !== u && e.off < 0 && dist(e.p[e.p.length >> 1], u.p) < 60)) { name(u.off < 0 ? '有楽町線・副都心線' : u.n, '地下', u.c, '#fff', u.p); } }
  const op = { value: 0 }, mat = (k, df) => new ShaderMaterial({ uniforms: { uO: op, uK: { value: k }, uS: { value: df === GreaterDepth ? 1 : 0 }, uG: U.uG, uD: U.uD }, transparent: true, depthWrite: false, depthFunc: df, side: DoubleSide,
    vertexShader: GV + 'attribute vec3 c; attribute float a; attribute float s; attribute float b; uniform float uS; varying vec3 vC; varying float vA; varying float vD; void main(){ vC=c; vA=a*mix(1.,s,uS); vec3 w=position; w.y+=b<0.?gd(vec3(w.xz,b)):b>.5?0.:gh(w.xz); vec4 p=viewMatrix*vec4(w,1.); vD=length(p.xyz); gl_Position=projectionMatrix*p; gl_Position.z+=projectionMatrix[3][2]*.05; }',
    fragmentShader: 'uniform float uO; uniform float uK; varying vec3 vC; varying float vA; varying float vD; void main(){ gl_FragColor=vec4(vC, vA*uO*uK*(1.-smoothstep(560.,1050.,vD))); }' }), M1 = mat(0.24, GreaterDepth), M2 = mat(1, LessEqualDepth), L = [];
  for (const k in G) { const g = new BufferGeometry(), q = G[k]; g.setAttribute('position', new BufferAttribute(new Float32Array(q.P), 3)); g.setAttribute('c', new BufferAttribute(new Float32Array(q.C), 3)); g.setAttribute('a', new BufferAttribute(new Float32Array(q.A), 1)); g.setAttribute('s', new BufferAttribute(new Float32Array(q.S), 1)); g.setAttribute('b', new BufferAttribute(new Float32Array(q.B), 1)); g.computeBoundingSphere(); g.boundingSphere.radius += 50; for (const [m, o] of [[M1, 2.4], [M2, 2.6]]) { const e = new Mesh(g, m); e.renderOrder = o; e.matrixAutoUpdate = false; e.visible = false; scene.add(e); L.push(e); } }
  // 川を渡る橋の上の、大通りの色。橋の高さが決まるたびに作り直す
  const BM = new Map(); function bridge(id, p, z, w, k) {
    const o = BM.get(id); if (o) { scene.remove(o); L.splice(L.indexOf(o), 1); o.geometry.dispose(); } c.set(RC[k]); const P = [], C = [], A = [], n = p.length; for (const [a, b, al] of [[-w, w, 0.34], [w - 2, w, 0.96], [-w, -w + 2, 0.96]]) { const u = shift(p, a), v = shift(p, b); for (let i = 1; i < n; i++) { for (const [q, j] of [[u, i - 1], [v, i - 1], [v, i], [u, i - 1], [v, i], [u, i]]) { P.push(q[j][0], z[j] + E, -q[j][1]); C.push(c.r, c.g, c.b); A.push(al); } } }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('c', new BufferAttribute(new Float32Array(C), 3)); g.setAttribute('a', new BufferAttribute(new Float32Array(A), 1)); g.setAttribute('s', new BufferAttribute(new Float32Array(A.length).fill(1), 1)); g.setAttribute('b', new BufferAttribute(new Float32Array(A.length).fill(1), 1)); g.computeBoundingSphere(); const e = new Mesh(g, M2); e.renderOrder = 2.7; e.matrixAutoUpdate = false; e.visible = false; scene.add(e); L.push(e); BM.set(id, e);
  }
  return { names: out, bridge, set(o) { op.value = o; }, get: () => op.value, show(x, y) { for (const m of L) { const s = m.geometry.boundingSphere; m.visible = op.value > 0.01 && Math.hypot(s.center.x - x, -s.center.z - y) < s.radius + 1100; } } };
}
