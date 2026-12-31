import { WebGLRenderer, Scene, PerspectiveCamera, Mesh, Group, SphereGeometry, BoxGeometry, CylinderGeometry, BufferGeometry, BufferAttribute, Vector3, Color, ColorManagement, LinearSRGBColorSpace, CircleGeometry, RingGeometry, Shape, ShapeGeometry, MeshBasicMaterial } from 'three';
import { TAU, CH, clamp, dec, dist, lineLen, at, bbox, inBox, tx, ty, lat, lng, toXY } from './geo.js';
import { U, litMat, skyMat } from './mat.js';
import { paint, merge, tree, pole } from './parts.js';
import { layer } from './photo.js';
import { hill } from './hill.js';
import { wood } from './wood.js';
import { free } from './wk.js';
import { world } from './world.js';
import { bridge, decks, overBridge, walls, track, trains, crossings } from './special.js';
import { mapper, streets } from './lines.js';

// 地図（呼び出した側）から渡されるもの。単独で開いたときは window.__d3
let up0 = null; try { up0 = window.parent !== window ? window.parent.__itb3d : null; } catch (e) { up0 = null; }
const H = window.__d3 || up0 || {}, url = H.url || ((n) => '3d/' + n);
ColorManagement.enabled = false;
const $ = (s) => document.querySelector(s), fail = (t) => { const e = $('#load'); e.hidden = false; e.querySelector('p').textContent = t; e.classList.add('ng'); };
const quit = () => { if (H.close) { H.close(null); } else { history.back(); } }; $('#lx').addEventListener('click', quit);
fetch(url('base.json')).then((r) => { if (!r.ok) { throw new Error('base ' + r.status); } return r.json(); }).then(boot).catch((e) => { console.error(e); fail('3Dの街を読み込めませんでした。通信の状態を確かめて、開き直してください。'); });

function boot(base) {
const TOUCH = H.touch !== undefined ? H.touch : matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 1 && !matchMedia('(pointer: fine)').matches);
document.documentElement.classList.toggle('touch', TOUCH);

// ---------- 画面 ----------
let R;
try { R = new WebGLRenderer({ canvas: $('#gl'), antialias: true, stencil: true, powerPreference: 'high-performance' }); } catch (e) { fail('お使いのブラウザでは、3Dを表示できません。'); throw e; }
R.outputColorSpace = LinearSRGBColorSpace; R.autoClear = true;
let PRMAX = Math.min(window.devicePixelRatio || 1, 2), PR = PRMAX;
const scene = new Scene(), cam = new PerspectiveCamera(60, 1, 0.5, 4200);
function edges() { const I = H.inset && H.inset(); if (I) { ['t', 'rr', 'b', 'l'].forEach((k, i) => document.documentElement.style.setProperty('--' + k, 'max(env(safe-area-inset-' + ['top', 'right', 'bottom', 'left'][i] + ', 0px), ' + (I[i] || 0) + 'px)')); } }
function size() { edges(); const w = innerWidth, h = innerHeight; document.documentElement.classList.toggle('sm', w < 900 || h < 480); R.setPixelRatio(PR); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 72 : 56; cam.updateProjectionMatrix(); }
let rs = false; addEventListener('resize', () => { rs = true; }); size(); // rs = 次のコマの頭で大きさを作り直す（描いたあとに作り直すと、画面が一瞬まっ白になる）

// ---------- 街 ----------
const sky = new Mesh(new SphereGeometry(500, 24, 12), skyMat); sky.frustumCulled = false; sky.renderOrder = -20; scene.add(sky);
const main = base.main.map((m, i) => { const p = dec(m, 7); return { n: m[0], no: m[1], k: m[2], f: m[3] / 10, h: m[4] / 10, md: m[6], lanes: m[5], p, bb: bbox(p), L: lineLen(p), un: base.un.filter((u) => u[0] === i).map((u) => [u[1], u[2]]) }; });
// 標高。HG.G(x, y) = 地面の標高（m）。この下に書いてある「高さ h」は、とくに書かないかぎり、真下の地面からの高さ。「標高 A」は、海面からの高さ（画面の y）
const HG = hill(scene, (base.fl || []).map((q) => [q[0], dec(q, 1).map((e) => [e[0] * 10, e[1] * 10])]), main.map((m, i) => [m.f, m.p, (base.gs || []).filter((g) => g[0] === i).map((g) => [g[1], g[2]])]), [dec(base.tj, 0), base.rs || []], (swp) => { // 標高が届いた。自機とカメラを、地面と一緒に持ち上げる
  const a = HG.G(car.x, car.y); swp(); const d = HG.G(car.x, car.y) - a; cam.position.y += d; lk.y += d; if (sw) { sw[0].y += d; sw[1].y += d; } DK.lift(); X8.lift(HG); for (const L of ED.values()) { L.forEach(seat); }
});
const RL = dec(base.tj, 0), YM = main.findIndex((m) => m.n === '山手通り'), BR = bridge(main[YM].p, RL), DK = decks(scene, base, HG, RL, (d) => { if (d.rd !== undefined) { ST.bridge(d, d.p, d.hs, d.p[0][3] - 0.6, main[d.rd].k); } }), TJ = track(RL, DK.rz), MT = track(DK.MT.p.map((q) => [q[0], q[1]]), DK.mz);
const segs0 = DK.segs.slice(), brS = overBridge(scene, BR, DK, segs0), WS = walls(segs0), X8 = crossings(scene, base.x, TJ), CROSS = X8.C;
{ let x = 0, y = 0; base.wp = []; for (let i = 0; i < base.ward.length; i += 2) { x += base.ward[i]; y += base.ward[i + 1]; base.wp.push([x, y]); } }
const roadH = (x, y) => (BR.in(x, y) ? BR.z(BR.uv(x, y)[0]) : 0), ST = streets(scene, main, RL, DK.MT, base.ug.map((u) => ({ n: u[0], c: u[1], off: u[2], p: dec(u, 3) })), base.se.map((q) => dec(q, 0)), roadH, DK.over); let lnOn = true; // 線路と大通りの色
const LMK = base.lm, ED = new Map(), seat = (m) => { m.position.y = HG.B(m.rf[0], m.rf[1]); m.updateMatrix(); }; // 目印の建物のふち取り
const WD = world(scene, (k) => url('w/' + k + '.json'), base, main.map((m) => ({ p: m.p, f: m.f, h: m.h, n: m.lanes, md: m.md, un: m.un })), [RL], { m: YM, s: BR.s, R: BR.R }, { tree: tree(), pole: pole() }, HG, (c, on) => {
  if (!on) { for (const m of ED.get(c.k) || []) { scene.remove(m); m.geometry.dispose(); } ED.delete(c.k); return; } const L = [];
  for (const [, h, p, rf] of c.ed || []) { const V = [], n = p.length; let A = 0; for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; A += p[i][0] * q[1] - q[0] * p[i][1]; } const g = A > 0 ? 1 : -1; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * g * 1.5, ny = (b[0] - a[0]) / l * g * 1.5, ux = (b[0] - a[0]) / l * 0.3, uy = (b[1] - a[1]) / l * 0.3, q = [[a[0] - ux, a[1] - uy], [b[0] + ux, b[1] + uy], [b[0] + ux + nx, b[1] + uy + ny], [a[0] - ux + nx, a[1] - uy + ny]].map((t) => [t[0], h, -t[1]]); V.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]); } const G = new BufferGeometry(); G.setAttribute('position', new BufferAttribute(new Float32Array(V), 3)); const m = new Mesh(G, EDM); m.rf = rf; seat(m); m.matrixAutoUpdate = false; m.renderOrder = 2; scene.add(m); L.push(m); } if (L.length) { ED.set(c.k, L); }
});
const EDM = new MeshBasicMaterial({ color: 0xffc928, side: 2 }), WO = wood(scene, WD, HG, DK.over, TOUCH);

// ---------- 飛べる範囲：板橋区と、まわり200m ----------
const WP = base.wp; function fence(x, y) { // 外に出たときだけ、戻る先を返す
  let inn = false, bd = 1e9, bx = 0, by = 0; for (let i = 0, j = WP.length - 1; i < WP.length; j = i++) { const a = WP[i], b = WP[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) { inn = !inn; } const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1), ex = a[0] + dx * t, ey = a[1] + dy * t, d = Math.hypot(x - ex, y - ey); if (d < bd) { bd = d; bx = ex; by = ey; } }
  if (inn || bd <= 200) { return null; } return [bx + (x - bx) / bd * 199.5, by + (y - by) / bd * 199.5]; }

// ---------- 当たり判定 ----------
const TS = [0, 0, 0, 0, 0]; function around(x, y, r, f) { const g = (S, k) => { TS[0] = S[k]; TS[1] = S[k + 1]; TS[2] = S[k + 2]; TS[3] = S[k + 3]; TS[4] = S[k + 4]; f(TS); }; WD.segsAt(x - r, y - r, x + r, y + r, g); WS(x - r, y - r, x + r, y + r, g); }
function ray(x0, y0, x1, y1) { // 0〜1。1 = 何にも当たらない
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, n = Math.max(1, Math.ceil(L / 20)); let best = 1;
  const g = (S, k) => { const w = S[k + 4]; if (w && (car.lv || w === 2 || w === 4)) { return; } const ex = S[k + 2] - S[k], ey = S[k + 3] - S[k + 1], q = dx * ey - dy * ex; if (Math.abs(q) < 1e-9) { return; } const t = ((S[k] - x0) * ey - (S[k + 1] - y0) * ex) / q, u = ((S[k] - x0) * dy - (S[k + 1] - y0) * dx) / q; if (t > 0 && t < best && u >= 0 && u <= 1) { best = t; } };
  for (let i = 0; i < n; i++) { const a = x0 + dx * i / n, b = y0 + dy * i / n, c = x0 + dx * (i + 1) / n, e = y0 + dy * (i + 1) / n, q = [Math.min(a, c) - 0.1, Math.min(b, e) - 0.1, Math.max(a, c) + 0.1, Math.max(b, e) + 0.1]; WD.segsAt(q[0], q[1], q[2], q[3], g); WS(q[0], q[1], q[2], q[3], g); if (best < (i + 1) / n) { break; } }
  return best;
}
// 標高 A にいるとき、真下にある面の標高（地面・建物の上・高架）。高架と橋は、下にいるあいだは数えない
function surfA(x, y, A) {
  const g = HG.G(x, y); let t = Math.max(g, WD.roofA(x, y)); const l = DK.find(x, y);
  if (l) { for (const q of l) { const z = g + q[0] + (q[2] - Math.abs(q[1]) < 0.9 && !l.some((o) => o !== q && Math.abs(o[0] - q[0]) < 1.5 && o[2] - Math.abs(o[1]) >= 0.9) ? (DK.D[q[3]].y || DK.D[q[3]].sp ? 1.05 : 1.25) : 0.02); if (z > t && A > z - 3) { t = z; } } }
  if (t < g + 7 && BR.in(x, y)) { const z = g + BR.z(BR.uv(x, y)[0]); if (A > z - 2) { t = Math.max(t, z); } } return t;
}
const surf = (x, y, h) => { const g = HG.G(x, y); return surfA(x, y, g + h) - g; }; // 真下の地面からの高さで聞くとき
function topA(x, y, q, A = 1e9) { let t = surfA(x, y, A); for (let i = 0; i < 8; i++) { t = Math.max(t, surfA(x + Math.cos(i * TAU / 8) * q, y + Math.sin(i * TAU / 8) * q, A)); } return t; }
const top = (x, y, q, h = 999) => { const g = HG.G(x, y); return topA(x, y, q, g + h) - g; };
// まわり q mの、建物と高架のいちばん高い所の標高。地面は数えない（坂は、そって上がれるので、じゃまにならない）
function wallA(x, y, q, A) { let t = -1e9; for (let i = 0; i < 9; i++) { const u = i ? x + Math.cos(i * TAU / 8) * q : x, v = i ? y + Math.sin(i * TAU / 8) * q : y, z = surfA(u, v, A); if (z > HG.G(u, v) + 0.3) { t = Math.max(t, z); } } return t; }


// ---------- 自機：空ではヘリ、着地すると車 ----------
const car = { x: 0, y: 0, a: 0, v: 0, s: 0, h: 70, vh: 0, w: 0, hit: 0, auto: 0, g: 0, rot: 1, mode: 0, roof: false, st: 0, lv: 0, z: 0, pz: 0, rl: 0, inn: false, tm: 9 }; // mode：0 = ヘリ、1 = 車。roof = 屋上か高架の上。lv・z = 山手通りの橋の上か、路面の高さ。pz・rl = 前後と左右の傾き。tm = 変わってからの秒
const alt = () => HG.G(car.x, car.y) + car.h; // 自機の標高
const HS = 0.42; // ヘリの大きさ
 // v = 前へ、s = 右へ、h = 地面からの高さ、w = 回る速さ、g = 真下の地面か屋上の高さ
const carG = new Group(), body = new Group(); carG.add(body); carG.scale.setScalar(HS); scene.add(carG);
const carM = new Group(), wheels = []; carM.rotation.order = 'YZX'; carM.visible = false; scene.add(carM);
// 橋の上か下か。橋の両端から入れば上、線路から入れば下
function level(put) {
  if (Math.abs(car.x - BR.c[0]) > 40 || Math.abs(car.y - BR.c[1]) > BR.R + 8) { car.lv = car.z = 0; car.inn = false; return; }
  const q = BR.uv(car.x, car.y), inn = Math.abs(q[1]) < BR.W && Math.abs(q[0] - BR.s) < BR.R; if (!inn) { car.lv = 0; } else if (put || !car.inn) { car.lv = put || Math.abs(q[0] - BR.s - BR.k * q[1]) > BR.SP ? 1 : 0; } car.inn = inn;
  car.z = car.lv ? BR.z(q[0]) : 0;
}
// 路面の傾きに、車体を合わせる。f(x, y) = 路面の標高
function lean(dt, f) {
  const c = Math.cos(car.a), n = Math.sin(car.a), p = (f(car.x + c * 1.25, car.y + n * 1.25) - f(car.x - c * 1.25, car.y - n * 1.25)) / 2.5, q = (f(car.x - n * 0.72, car.y + c * 0.72) - f(car.x + n * 0.72, car.y - c * 0.72)) / 1.44, k = dt ? 1 - Math.exp(-dt * 13) : 1;
  car.pz += (clamp(Math.atan(Math.abs(p) > 1.2 ? 0 : p), -0.6, 0.6) - car.pz) * k; car.rl += (clamp(Math.atan(Math.abs(q) > 1.2 ? 0 : q), -0.5, 0.5) - car.rl) * k;
}
const roadZ = (x, y) => (car.lv ? BR.z(BR.uv(x, y)[0]) : 0), roadA = (x, y) => HG.G(x, y) + roadZ(x, y);
(function () {
  const RED = '#d9482b', DARK = '#23282c', GL = '#2f3d47', L = [];
  const prism = (pts, w0, w1, c, e) => { // 横から見た形を、幅をつけて立体にする。pts = [前後, 高さ, 幅の割合]
    const g = new BufferGeometry(), P = [], n = pts.length; const V = (i, s) => { const p = pts[i % n]; return [p[0], p[1], s * (p[2] === undefined ? w0 : p[2])]; };
    for (let i = 0; i < n; i++) { const a = V(i, 1), b = V(i + 1, 1), c0 = V(i + 1, -1), d = V(i, -1); P.push(...a, ...d, ...c0, ...a, ...c0, ...b); }
    for (const s of [1, -1]) { for (let i = 1; i + 1 < n; i++) { const q = [V(0, s), V(i, s), V(i + 1, s)]; if (s < 0) { q.reverse(); } P.push(...q[0], ...q[1], ...q[2]); } }
    g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.computeVertexNormals(); return paint(Object.assign(g), c, e);
  };
  L.push(prism([[1.86, 0.30, 0.74], [1.92, 0.52, 0.80], [1.84, 0.80, 0.80], [0.98, 0.95, 0.80], [-1.62, 0.98, 0.80], [-1.80, 0.90, 0.80], [-1.86, 0.52, 0.80], [-1.80, 0.30, 0.76]], 0.8, 0.8, RED));
  L.push(prism([[1.02, 0.94, 0.74], [0.36, 1.46, 0.62], [-1.30, 1.50, 0.62], [-1.66, 0.96, 0.74]], 0.7, 0.6, GL));
  L.push(prism([[0.34, 1.45, 0.64], [0.26, 1.545, 0.60], [-1.22, 1.58, 0.60], [-1.36, 1.49, 0.64]], 0.6, 0.6, '#f4f1ea'));
  for (const s of [1, -1]) { L.push(paint(new BoxGeometry(0.07, 0.52, 0.05).rotateZ(-0.05).translate(-0.42, 1.2, s * 0.70).rotateX(0), '#f4f1ea')); L.push(paint(new BoxGeometry(0.13, 0.12, 0.16).translate(0.74, 1.02, s * 0.86), RED)); }
  L.push(paint(new BoxGeometry(3.3, 0.12, 1.5).translate(0, 0.27, 0), DARK)); L.push(paint(new BoxGeometry(0.06, 0.16, 0.9).translate(1.9, 0.47, 0), DARK));
  for (const s of [1, -1]) { L.push(paint(new BoxGeometry(0.1, 0.15, 0.34).translate(1.86, 0.68, s * 0.56), '#fff6dc', 1)); L.push(paint(new BoxGeometry(0.08, 0.2, 0.28).translate(-1.83, 0.76, s * 0.6), '#e01b1b', 2)); }
  L.push(paint(new BoxGeometry(0.03, 0.17, 0.34).translate(-1.87, 0.52, 0), '#f3c72f')); L.push(paint(new BoxGeometry(0.03, 0.17, 0.34).translate(1.935, 0.34, 0), '#f3c72f'));
  const m = litMat({ defines: { CAR: 1 } }); const b = new Mesh(merge(L), m); carM.add(b);
  const wg = merge([paint(new CylinderGeometry(0.31, 0.31, 0.21, 16).rotateX(Math.PI / 2), '#1d1f21'), paint(new CylinderGeometry(0.18, 0.18, 0.22, 10).rotateX(Math.PI / 2), '#c9ced1'), paint(new BoxGeometry(0.05, 0.3, 0.225), '#8a9094')]);
  for (const [x, z] of [[1.2, 0.72], [1.2, -0.72], [-1.18, 0.72], [-1.18, -0.72]]) { const g = new Group(), w = new Mesh(wg, m); g.position.set(x, 0.31, z); g.add(w); carM.add(g); wheels.push([g, w, x > 0]); }
})();

const ROT = new Group(), TR = new Group(), RD1 = new MeshBasicMaterial({ color: 0x1b2226, transparent: true, opacity: 0.16, depthWrite: false, side: 2 });
(function () {
  const RED = '#d9482b', WHT = '#f4f1ea', DK = '#2a3034', GL = '#31434f', L = [], E = (x, y, z, sx, sy, sz, c, e) => L.push(paint(new SphereGeometry(1, 18, 12).scale(sx, sy, sz).translate(x, y, z), c, e)), Bx = (x, y, z, a, b, c, col, e) => L.push(paint(new BoxGeometry(a, b, c).translate(x, y, z), col, e));
  E(0.3, 1.55, 0, 2.35, 1.02, 1.0, RED); E(0.1, 1.2, 0, 2.2, 0.72, 0.98, WHT); E(1.35, 1.72, 0, 1.32, 0.80, 0.90, GL); E(-0.6, 2.35, 0, 1.25, 0.42, 0.56, RED);
  L.push(paint(new CylinderGeometry(0.17, 0.40, 4.6, 12).rotateZ(Math.PI / 2).translate(-4.1, 1.9, 0), RED)); L.push(paint(new CylinderGeometry(0.182, 0.215, 0.6, 12).rotateZ(Math.PI / 2).translate(-5.4, 1.9, 0), WHT));
  { const f = new Shape(); f.moveTo(-6.0, 1.75); f.lineTo(-6.75, 3.15); f.lineTo(-7.2, 3.15); f.lineTo(-6.75, 1.75); f.lineTo(-6.95, 1.05); f.lineTo(-6.6, 1.05); f.closePath(); for (const z of [-0.05, 0.05]) { const g = new ShapeGeometry(f).translate(0, 0, z); L.push(paint(g, RED)); } }
  Bx(-5.3, 1.95, 0, 0.55, 0.06, 1.9, WHT); Bx(-0.35, 2.75, 0, 0.16, 0.5, 0.16, DK);
  for (const z of [0.95, -0.95]) { Bx(0.2, 0.06, z, 3.9, 0.09, 0.09, DK); Bx(2.25, 0.16, z, 0.42, 0.09, 0.09, DK); Bx(1.1, 0.42, z * 0.85, 0.09, 0.75, 0.09, DK); Bx(-0.8, 0.42, z * 0.85, 0.09, 0.75, 0.09, DK); Bx(-0.05, 1.62, z * 1.02, 0.95, 0.62, 0.05, GL); }
  E(-7.05, 3.1, 0, 0.1, 0.1, 0.1, '#e01b1b', 1); E(0.6, 0.55, 0, 0.12, 0.12, 0.12, '#fff6dc', 1);
  const m = litMat({ defines: { CAR: 1 } }); body.add(new Mesh(merge(L), m));
  const bl = []; for (let i = 0; i < 3; i++) { bl.push(paint(new BoxGeometry(4.9, 0.045, 0.27).translate(2.55, 0, 0).rotateY(i * TAU / 3), '#33393d')); } bl.push(paint(new CylinderGeometry(0.2, 0.24, 0.2, 10), DK)); ROT.add(new Mesh(merge(bl), m)); const dk = new Mesh(new CircleGeometry(5, 40).rotateX(-Math.PI / 2), RD1); dk.renderOrder = 6; ROT.add(dk); ROT.position.set(-0.35, 3.02, 0); body.add(ROT);
  TR.add(new Mesh(merge([paint(new BoxGeometry(1.5, 0.12, 0.03), '#33393d'), paint(new BoxGeometry(0.12, 1.5, 0.03), '#33393d')]), m)); TR.position.set(-6.85, 2.45, 0.17); body.add(TR); body.position.y = -0.02;
})();
// 真下の地面か屋上に落とす丸い影。高さの見当をつけるため
for (const q of [carG, carM]) { q.traverse((o) => { if (o.isMesh && !o.material.transparent) { o.material.transparent = true; o.renderOrder = 3; } }); }
const blob = new Mesh(new CircleGeometry(1, 28).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: 0x0a1410, transparent: true, opacity: 0.34, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 })); blob.renderOrder = 4; scene.add(blob);


// ---------- 電車 ----------
const stops = (tr, ti) => base.s.filter((s) => s[1].some((v) => v[0] === ti)).map((s) => { const v = s[1].find((q) => q[0] === ti), n = tr.near(v[1], v[2], true); return s[0] === '大山' ? CROSS[0].s - 112 : n[1] < 60 ? n[0] : null; }).filter((v) => v !== null);
const TA = trains(scene, TJ, { nc: 10, c: '#3f7f8c', st: stops(TJ, 0), n: 5 }), TB = trains(scene, MT, { nc: 8, c: '#0079c2', st: stops(MT, 1), n: 2 });
const near2 = (x, y) => TJ.near(x, y);
const onRail = (tr) => { const c = tr.near(car.x, car.y); return c[1] < 4.4 && Math.abs(alt() - tr.z(c[0])) < 3.2 ? c[0] : null; }, stopTJ = () => (car.lv ? null : onRail(TJ)), stopMT = () => onRail(MT);
function runTrains(dt) { TA.run(dt, car, stopTJ); TB.run(dt, car, stopMT); }
function runCross(dt, T) { X8.run(dt, T, car, TA); }


// ---------- ヘリの動き ----------
const inp = { f: 0, s: 0, u: 0 }, key = {}, HMAX = 400, HR = 0.35; // HR = ヘリの当たり判定の半径（m）
// 着陸：どの高さからでも、1秒ほどで地面に着く。真下が建物なら、いちばん近い道へ寄りながら降りる。道の近くなら、道の向きにそろえる
// 高架の上：向きを高架にそろえ、ふちから離す
function lane(q) { const n = DK.D[q[3]].n[q[4]], a0 = Math.atan2(n[1], n[0]), k = clamp(q[1], -(q[2] - 2.6), q[2] - 2.6) - q[1], f = Math.cos(a0 - car.a) < 0 ? Math.PI : 0; return { x: car.x - n[1] * k, y: car.y + n[0] * k, a: a0 + f, ok: true }; }
// 高さ h の高架。重なっている所では、ふちからいちばん遠いもの
function deckAt(x, y, h) { const l = DK.find(x, y); let b = null; if (l) { for (const q of l) { if (Math.abs(q[0] - h) < 1.6 && (!b || q[2] - Math.abs(q[1]) > b[2] - Math.abs(b[1]))) { b = q; } } } return b; }
let ld = null; const sm = (v) => { const k = clamp(v, 0, 1); return k * k * (3 - 2 * k); };
function landing(dt) {
  if (!ld) {
    const g = HG.G(car.x, car.y), A = g + car.h, b = WD.hAt(car.x, car.y), l = DK.find(car.x, car.y), up = l ? l.filter((q) => q[0] > b && q[0] < car.h + 1).sort((p, q) => q[0] - p[0])[0] : null, on = up && deckAt(car.x, car.y, up[0]), s = on ? lane(on) : snap(car.x, car.y, car.a, b > 0.5 ? 150 : 25), t = s.ok ? s : car, d = Math.hypot(t.x - car.x, t.y - car.y); let hi = -1e9; for (let i = 0; i <= 12; i++) { hi = Math.max(hi, WD.roofA(car.x + (t.x - car.x) * i / 12, car.y + (t.y - car.y) * i / 12)); }
    const sp = DK.span(t.x, t.y), br = sp ? sp[0] : HG.G(t.x, t.y) + (BR.in(t.x, t.y) ? BR.z(BR.uv(t.x, t.y)[0]) : 0); // 降りる先の標高 A1
    ld = { x0: car.x, y0: car.y, a0: car.a, A0: A, x: t.x, y: t.y, a: Math.atan2(Math.sin(t.a - car.a), Math.cos(t.a - car.a)), A1: on ? surfA(t.x, t.y, g + on[0] + 1.5) : s.ok ? br : surfA(car.x, car.y, A), m: !on && d > 2 && hi > g + 0.5 ? Math.min(A, hi + 2) : null, k: 0, T: clamp(0.5 + (car.h - car.g) * 0.0022 + d * 0.004, 0.55, 1.2) };
  }
  ld.k += dt / ld.T; const k = ld.k, e = sm(k / (ld.m === null ? 0.8 : 0.6)); car.x = ld.x0 + (ld.x - ld.x0) * e; car.y = ld.y0 + (ld.y - ld.y0) * e; car.a = ld.a0 + ld.a * e; car.v *= Math.exp(-dt * 8); car.s *= Math.exp(-dt * 8); car.vh = 0; car.w = 0;
  const A = ld.m === null ? ld.A0 + (ld.A1 - ld.A0) * sm(k) : k < 0.5 ? ld.A0 + (ld.m - ld.A0) * sm(k / 0.5) : ld.m + (ld.A1 - ld.m) * sm((k - 0.5) / 0.5); car.h = Math.max(0, A - HG.G(car.x, car.y)); if (k >= 1) { car.h = Math.max(0, ld.A1 - HG.G(car.x, car.y)); ld = null; toCar(); }
}
function step(dt) { car.tm += dt; if (car.mode) { drive(dt); } else { fly(dt); } }
function fly(dt) {
  const K1 = (n) => (key[n] ? 1 : 0), F = clamp(inp.f + K1('up') - K1('dn'), -1, 1), S = clamp(inp.s + K1('rt') - K1('lf'), -1, 1), M = K1('sr') - K1('sl'); let Q = clamp(inp.u + K1('hi') - K1('lo'), -1, 1);
  car.g = top(car.x, car.y, HR, car.h); const air = car.h - car.g; if ((Q < 0 && car.auto !== 1) || (Q > 0 && car.auto !== 2)) { car.auto = 0; }
  if (car.auto === 1) { landing(dt); return; } ld = null;
  if (car.auto === 2) { Q = clamp((car.up - car.h) / 9, 0.2, 1); if (car.h > car.up - 0.6) { car.auto = 0; } }
  const lim = clamp(air / 3, 0.15, 1), VM = (30 + Math.min(car.h, 300) * 0.22) * lim, go = (v, to, up, dn) => v + clamp(to - v, -dn * dt, up * dt);
  const tv = F > 0 ? F * VM : F * 13 * lim, ts = M * 13 * lim, bk = car.v > 0 && F <= 0 ? (F < 0 ? 30 : 13) : 13; car.v = go(car.v, tv, car.v < 0 ? 18 : 14, bk); car.s = go(car.s, ts, 12, 12);
  car.w += (-S * 1.25 / (1 + Math.abs(car.v) * 0.012) - car.w) * Math.min(1, dt * 4.5); car.a += car.w * dt;
  { const tq = Q > 0 ? Q * (16 + Math.min(car.h, 200) * 0.05) : Q * (14 + air * 1.7); car.vh = go(car.vh, tq, car.vh < 0 ? 160 : 34, 120); car.h = car.vh < 0 ? Math.max(car.g, car.h + car.vh * dt) : car.h + car.vh * dt; } // 下降は、高いほど速い
  if (car.h > HMAX) { car.h = HMAX; car.vh = 0; } if (car.vh <= 0 && car.h - car.g < 0.12 && car.auto !== 2 && Q < 0) { toCar(); return; }
  if (car.h <= car.g) { car.h = Math.min(car.g, car.h + Math.max(0, -car.vh) * dt + 15 * dt); car.vh = Math.max(0, car.vh); }
  // 横の動き。機体の高さより高い建物には入れず、壁にそって滑る
  const c = Math.cos(car.a), n = Math.sin(car.a), dx = (c * car.v + n * car.s) * dt, dy = (n * car.v - c * car.s) * dt, A = alt(), lo = Math.min(car.h, 2), ok = (x, y) => wallA(x, y, HR, A) <= A + 0.25;
  if (ok(car.x + dx, car.y + dy)) { car.x += dx; car.y += dy; } else { const sp = Math.hypot(car.v, car.s); if (sp > 5) { car.hit = Math.min(1, sp / 22); } if (ok(car.x + dx, car.y)) { car.x += dx; } else if (ok(car.x, car.y + dy)) { car.y += dy; } const k = Math.exp(-dt * 7); car.v *= k; car.s *= k; car.wall = performance.now(); }
  car.h = Math.max(lo, A - HG.G(car.x, car.y)); // 標高を保って飛ぶ。地面が上がってきたら、そって上がる
  const o = fence(car.x, car.y); if (o) { car.x = o[0]; car.y = o[1]; car.h = Math.max(lo, A - HG.G(car.x, car.y)); car.v *= 1 - 3 * dt; car.s *= 1 - 3 * dt; car.edge = true; }
}

const BB = 0.45, OFF = [1.12, 0, -1.12];
function push(s, i, f) { if (s[4] === 2 && !car.lv || s[4] === 3 && car.lv) { return; } const cx = car.x + Math.cos(car.a) * OFF[i], cy = car.y + Math.sin(car.a) * OFF[i], dx = s[2] - s[0], dy = s[3] - s[1], t = clamp(((cx - s[0]) * dx + (cy - s[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1), nx = cx - (s[0] + dx * t), ny = cy - (s[1] + dy * t), d = Math.hypot(nx, ny); if (d < BB && d > 1e-4) { f(nx / d, ny / d, BB - d, i); } }
// 線が壁をまたぐか
const skipW = (s) => s[4] === 2 && !car.lv || s[4] === 3 && car.lv;
function cross(p, q) { let c = false; const m = Math.hypot(q[0] - p[0], q[1] - p[1]) / 2 + 0.1; around((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, m, (s) => { if (c || skipW(s)) { return; } const o = (a, b, x, y) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]), u = [s[0], s[1]], v = [s[2], s[3]]; if (o(p, q, s[0], s[1]) * o(p, q, s[2], s[3]) < 0 && o(u, v, p[0], p[1]) * o(u, v, q[0], q[1]) < 0) { c = true; } }); return c; }
const spine = (x, y, a) => [1.12, 0, -1.12].map((o) => [x + Math.cos(a) * o, y + Math.sin(a) * o]);
const inB = (x, y) => WD.inB(x, y);
// 降りた所で車が壁に掛かるときは、いちばん近い、車の入る場所へ寄せる
function settle() {
  const gap = (a, s) => { const dx = s[2] - s[0], dy = s[3] - s[1], t = clamp(((a[0] - s[0]) * dx + (a[1] - s[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(a[0] - s[0] - dx * t, a[1] - s[1] - dy * t); };
  const fit = (x, y, a) => { const q = spine(x, y, a); if (cross(q[0], q[2])) { return false; } let d = 9; around(x, y, 3.2, (s) => { if (!skipW(s)) { d = Math.min(d, gap(q[0], s), gap(q[1], s), gap(q[2], s), gap([s[0], s[1]], [...q[0], ...q[2]]), gap([s[2], s[3]], [...q[0], ...q[2]])); } }); return d > 0.8; };
  const inn = inB(car.x, car.y); if (!inn && fit(car.x, car.y, car.a)) { return; }
  for (let R2 = 0; R2 < 13; R2 += 0.7) { for (let k = 0; k < (R2 ? 18 : 1); k++) { const x = car.x + Math.cos(k * TAU / 18) * R2, y = car.y + Math.sin(k * TAU / 18) * R2; if (inn ? inB(x, y) : R2 && cross([car.x, car.y], [x, y])) { continue; } for (const j of [0, 1, -1, 2, -2, 3, -3, 4]) { if (fit(x, y, car.a + j * Math.PI / 8)) { car.x = x; car.y = y; car.a += j * Math.PI / 8; return; } } } }
  const s = snap(car.x, car.y, car.a); car.x = s.x; car.y = s.y; car.a = s.a;
}
function drive(dt) {
  if ((key.hi || inp.u > 0) && car.tm > 0.5) { toHeli(); return; }
  const th = Math.max(inp.f, key.up ? 1 : 0, 0), br = Math.max(-inp.f, key.dn ? 1 : 0, 0), want = clamp(inp.s + (key.rt ? 1 : 0) - (key.lf ? 1 : 0), -1, 1);
  car.st += (want - car.st) * Math.min(1, dt * (Math.abs(want) < 0.05 ? 9 : 6));
  let ac = 0; const v = car.v;
  if (th) { ac += v < -0.2 ? 9 * th : 5.2 * th * (1 - Math.pow(Math.max(0, v) / 17, 2)); }
  if (br) { ac -= v > 0.25 ? 10.5 * br : 3 * br * (v > -4.4 ? 1 : 0); }
  const drag = (th || (br && v < 0.25) ? 0.25 : 1.15) + 0.006 * v * v; const nv = v + ac * dt; car.v = Math.abs(nv) < drag * dt && !th && !br ? 0 : nv - Math.sign(nv) * drag * dt;
  const max = 0.60 / (1 + Math.pow(Math.abs(car.v) / 8.2, 2) * 0.95), dl = car.st * max;
  const ox = car.x, oy = car.y, oa = car.a;
  car.a -= car.v * Math.tan(dl) / 2.45 * dt; car.x += Math.cos(car.a) * car.v * dt; car.y += Math.sin(car.a) * car.v * dt;
  if (car.roof) { // 屋上か高架の上。ふちから出ると落ちる
    let A = HG.G(ox, oy) + car.h; const c = Math.cos(car.a), n = Math.sin(car.a), up = (x, y) => { const z = surfA(x, y, A); return z > A + 0.6 && z > HG.G(x, y) + 0.3; }, hi = (x, y) => up(x + c * 1.5, y + n * 1.5) || up(x - c * 1.5, y - n * 1.5) || up(x, y); /* 建物と、高架のふち。地面の坂は、じゃまにしない */ if (hi(car.x, car.y) && !hi(ox, oy)) { if (!hi(car.x, oy)) { car.y = oy; } else if (!hi(ox, car.y)) { car.x = ox; } else { car.x = ox; car.y = oy; } if (Math.abs(car.v) > 4) { car.hit = 0.4; } car.v *= Math.exp(-dt * 9); }
    const g = HG.G(car.x, car.y), S = surfA(car.x, car.y, A); car.g = S - g; if (A > S + (car.vh < -0.5 ? 0.02 : 0.3)) { car.vh -= 16 * dt; A = Math.max(S, A + car.vh * dt); } else { if (car.vh < -5) { car.hit = Math.min(1, -car.vh / 20); } A = S; car.vh = 0; } car.h = A - g; // 高架の坂には、吸いつく
    if (A === S && car.g < 7 && (car.g < 0.1 || BR.in(car.x, car.y)) && !DK.span(car.x, car.y)) { car.roof = false; level(true); car.h = car.z; settle(); level(true); car.h = car.z; }
    if (fence(car.x, car.y)) { const o = fence(ox, oy); car.x = o ? o[0] : ox; car.y = o ? o[1] : oy; car.v = 0; car.edge = true; } if (car.roof) { const B = HG.G(car.x, car.y) + car.h + 0.4; car.v -= 9.8 * Math.sin(car.pz) * dt * 0.35; lean(dt, (x, y) => surfA(x, y, B)); } return; // 飛べる範囲の端では、横へ押し出さずに止める
  }
  { const q = DK.span(car.x, car.y); if (q && Math.abs(q[0] - roadA(ox, oy)) < 1.3) { car.roof = true; car.vh = 0; car.h = car.g = q[0] - HG.G(car.x, car.y); return; } } // 川や谷を渡る橋に乗った
  car.v -= 9.8 * Math.sin(car.pz) * dt * 0.35; level(); car.h = car.g = car.z; lean(dt, roadA);
  let hit = 0; const fx = Math.cos(car.a), fy = Math.sin(car.a);
  const touch = (nx, ny, d, i) => { car.x += nx * d; car.y += ny * d; const side = fx * ny - fy * nx; if (i !== 1) { car.a += clamp(side * d * (i === 0 ? 1 : -1) * 0.55, -0.05, 0.05); } const f = -(nx * fx + ny * fy) * Math.sign(car.v || 1); if (f > 0.15) { hit = Math.max(hit, f * Math.abs(car.v)); car.v *= 1 - clamp(f * f * 1.15, 0, 0.96); } else { car.v *= 1 - 0.5 * dt; } };
  for (let k = 0; k < 2; k++) { for (let i = 0; i < 3; i++) { around(car.x, car.y, 3.2, (s) => push(s, i, touch)); } }
  if (near2(car.x, car.y)[1] > 5) { for (const c of CROSS) { if (c.d > 0.6 && Math.abs(c.q[0] - car.x) + Math.abs(c.q[1] - car.y) < 30) { c.arms.forEach((a) => { for (let i = 0; i < 3; i++) { push(a.seg, i, touch); } }); } } }
  // 電車にはさまれない（横からぶつかったら押し戻す）
  for (const t of TA.list) { if (!t.m.visible || car.lv) { continue; } const n = near2(car.x, car.y); if (n[1] > 5 || Math.abs(alt() - TJ.z(n[0])) > 3.2) { continue; } const e = (t.s - n[0]) * t.dir; if (e > -1.5 && e < TA.LEN + 1.5) { const a = TJ.at(n[0]), o = 1.9 * t.dir, tx = a[0] - a[3] * o, ty = a[1] + a[2] * o, l = (car.x - tx) * -a[3] + (car.y - ty) * a[2]; if (Math.abs(l) < 3) { const s = l >= 0 ? 1 : -1; car.x += -a[3] * s * (3 - Math.abs(l)); car.y += a[2] * s * (3 - Math.abs(l)); car.v *= 0.9; } } }
  // 壁を通り抜けない：車の前後を結ぶ線が壁をまたいだら、動く前へ戻す
  { const A = spine(ox, oy, oa), C = spine(car.x, car.y, car.a); if (cross(C[0], C[2]) || A.some((q, i) => cross(q, C[i]))) { hit = Math.max(hit, Math.abs(car.v)); car.x = ox; car.y = oy; car.a = oa; car.v *= -0.15; } }
  { const o = fence(car.x, car.y); if (o) { car.x = o[0]; car.y = o[1]; car.v *= 0.9; car.edge = true; } }
  if (hit > 1.2) { car.hit = Math.min(1, hit / 9); }
}
let sw = null; // 視点をなめらかに移すための、変わる前のカメラ
function swap() { car.tm = 0; car.w = 0; sw = first ? null : [cam.position.clone(), lk.clone()]; }
function toCar(q) {
  swap(); car.mode = 1; car.auto = 0; ld = null; car.vh = 0; car.s = 0; car.st = 0; car.v = clamp(car.v, -3, 9); car.h = car.g = surf(car.x, car.y, car.h + 0.5);
  { const q = deckAt(car.x, car.y, car.h); if (q && Math.abs(q[1]) > q[2] - 2.4) { const d = DK.D[q[3]], n = d.n[q[4]], k = (Math.abs(q[1]) - (q[2] - 2.4)) * Math.sign(q[1]); const A = alt(); car.x += n[1] * k; car.y -= n[0] * k; car.h = car.g = surfA(car.x, car.y, A + 2) - HG.G(car.x, car.y); } } // 高架のふちに降りたら、道の内側へ寄せる
  car.roof = (car.g > 0.1 && !(car.g < 7 && BR.in(car.x, car.y))) || !!DK.span(car.x, car.y); car.lv = car.z = car.pz = car.rl = 0; if (!car.roof) { level(true); car.h = car.z; settle(); level(true); car.h = car.z; } { const B = alt() + 0.4; lean(0, car.roof ? (x, y) => surfA(x, y, B) : roadA); } if (!q) { tip(TOUCH ? '車になりました。「離陸」でヘリに戻ります' : '車になりました。Wキーで離陸して、ヘリに戻ります', 2600); } modeUI();
}
function toHeli() { swap(); car.mode = 0; car.roof = false; car.v = clamp(car.v, -6, 12); car.g = surf(car.x, car.y, car.h); car.h += 0.12; car.vh = 9; car.auto = 2; car.up = Math.min(HMAX, Math.max(car.h + 14, top(car.x, car.y, 5) + 6)); /* まわりの屋根より上まで上がる */ car.lv = 0; modeUI(); }
function modeUI() { $('#gt').textContent = car.mode ? '離陸' : '上昇'; $('#brk').style.visibility = car.mode ? 'hidden' : ''; $('#bk b').textContent = car.mode ? '離陸' : '着陸'; document.documentElement.classList.toggle('drv', !!car.mode); }

// 建物の外で、車が入る広さがあるか
function open0(x, y) { if (inB(x, y)) { return false; } let ok = true; around(x, y, 1.5, (s) => { const dx = s[2] - s[0], dy = s[3] - s[1], t = clamp(((x - s[0]) * dx + (y - s[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); if (Math.hypot(s[0] + dx * t - x, s[1] + dy * t - y) < 1.15) { ok = false; } }); return ok; }
// 近くの道。大通りでは左側の車線に置く
function snap(x, y, dir, lim = 260, f = null) { // f＝選ぶ道をしぼる条件（ファストトラベルで、選んだ町の中の道を選ぶ）
  const C = [], T = (p, w, m) => { const L = lineLen(p); for (let s = 1; s < L[L.length - 1] - 1; s += 2) { const a = at(p, L, s), d = Math.hypot(a[0] - x, a[1] - y) - (m ? m.h : 0); if (d < lim) { C.push({ d, a, m, w }); } } };
  for (const m of main) { if (inBox(m.bb, x, y, lim + 20) && dist([x, y], m.p) < lim + m.h) { T(m.p, 0, m); } } for (const c of WD.CK.values()) { if (c.rd && Math.abs((c.i + 0.5) * CH - x) < CH && Math.abs((c.j + 0.5) * CH - y) < CH) { for (const r of c.rd) { if (r.w >= 3.4 && inBox(r.b || (r.b = bbox(r.p)), x, y, lim)) { T(r.p, r.w, null); } } } }
  C.sort((p, q) => p.d - q.d); const b = C.slice(0, f ? 2400 : 300).find((q) => (q.m || !BR.in(q.a[0], q.a[1])) && !fence(q.a[0], q.a[1]) && (!f || f(q.a[0], q.a[1])) && open0(q.a[0], q.a[1])) || (lim < 200 || f ? null : C[0]); if (!b) { return { x, y, a: dir || 0, ok: false }; }
  let h = Math.atan2(b.a[3], b.a[2]); if (dir !== undefined && Math.cos(h - dir) < 0) { h += Math.PI; } let px = b.a[0], py = b.a[1]; if (b.m) { const o = b.m === main[YM] ? 8.1 : Math.max(2, b.m.h - 5.2); px -= Math.sin(h) * o; py += Math.cos(h) * o; } return { x: px, y: py, a: h, ok: true };
}

function put(s) { car.x = s.x; car.y = s.y; car.a = s.a; car.v = car.s = car.vh = car.w = car.st = 0; car.auto = 0; car.mode = 0; car.roof = false; car.lv = 0; ld = null; modeUI(); car.g = top(s.x, s.y, HR); car.h = Math.max(s.h === undefined ? 70 : s.h, top(s.x, s.y, 6) + (s.h === undefined ? 14 : 0)); camA = s.a; first = true; }

// ---------- カメラ ----------
let view = 0, camA = 0, first = true; const cp = new Vector3(), ct = new Vector3(), lk = new Vector3();
let camH = 0, camY = 0, lkY = 0; // camY・lkY = 車のときの、カメラと見る先の標高（路面のでこぼこで揺れないように、ならす）
let camD = 7;
function blend() { if (!sw) { return; } const e = clamp(1 - car.tm / 0.42, 0, 1), k = e * e * (3 - 2 * e); if (!k) { sw = null; return; } cam.position.lerp(sw[0], k); lk.lerp(sw[1], k); cam.lookAt(lk); }
function camCar(dt) { // 車のときの視点
  let da = car.a - camA; da = Math.atan2(Math.sin(da), Math.cos(da)); camA += da * (first ? 1 : 1 - Math.exp(-dt * (3 + Math.abs(car.v) * 0.12))); const fx = Math.cos(car.a), fy = Math.sin(car.a), por = cam.aspect < 1, A = alt(), Z = (x, y) => (car.roof ? A + Math.tan(car.pz) * ((x - car.x) * fx + (y - car.y) * fy) : roadA(x, y)), ez = (first ? 1 : 1 - Math.exp(-dt * 11)); cam.up.set(0, 1, 0); carM.visible = view !== 1; // A = 車の標高、Z = 路面の標高
  if (view === 1) { camY += (A + 1.28 - camY) * (first ? 1 : 1 - Math.exp(-dt * 26)); cam.position.set(car.x + fx * 0.25, camY, -(car.y + fy * 0.25)); { const w = camY - 0.23 + Math.tan(car.pz) * 12; lkY = first ? w : lkY + (w - lkY) * ez; } lk.set(car.x + fx * 12, lkY, -(car.y + fy * 12)); cam.lookAt(lk); first = false; return; }
  if (view === 2) { const h = birdH(), bk = h / Math.tan(birdP()); cp.set(car.x - Math.cos(camA) * bk, A + h, -(car.y - Math.sin(camA) * bk)); if (first || car.tm < 0.9) { cam.position.copy(cp); } else { cam.position.lerp(cp, 1 - Math.exp(-dt * 6)); } lk.set(car.x, A, -car.y); cam.lookAt(lk); blend(); first = false; return; }
  const cx = Math.cos(camA), cy = Math.sin(camA), z = clamp(zk, 0.7, 2.4), full = ((por ? 12 : 10.8) + Math.abs(car.v) * 0.1) * z, hit = car.roof ? 1 : ray(car.x, car.y, car.x - cx * (full + 0.6), car.y - cy * (full + 0.6)), lim = Math.max(1.4, hit * (full + 0.6) - 0.6); if (first || !(camD > 0.5 && camD < 40)) { camD = Math.min(full, lim); }
  camD += (Math.min(full, lim) - camD) * (lim < camD ? 1 - Math.exp(-dt * 14) : (1 - Math.exp(-dt * 4.2)) * 0.6); const hgt = 3.7 * z + (full - camD) * 0.5, bx = car.x - cx * camD, by = car.y - cy * camD, zc = (A + Z(bx, by)) / 2, wy = Math.max(zc + hgt, HG.G(bx, by) + 1.5), ly = (A + Z(car.x + cx * 9, car.y + cy * 9)) / 2 + 1.15; camY = first ? wy : camY + (wy - camY) * ez; lkY = first ? ly : lkY + (ly - lkY) * ez; cam.position.set(bx, camY, -by); lk.set(car.x + cx * 5.5, lkY, -(car.y + cy * 5.5)); cam.lookAt(lk); blend();
  if (car.hit > 0.01) { cam.position.y += Math.sin(performance.now() * 0.06) * 0.10 * car.hit; car.hit *= Math.exp(-dt * 7); } first = false;
}
function camera(dt) {
  carG.visible = !car.mode; carM.visible = !!car.mode; if (car.mode) { camCar(dt); return; }
  let da = car.a - camA; da = Math.atan2(Math.sin(da), Math.cos(da)); camA += da * (first ? 1 : 1 - Math.exp(-dt * 3.4)); const fx = Math.cos(car.a), fy = Math.sin(car.a), cx = Math.cos(camA), cy = Math.sin(camA), por = cam.aspect < 1, f = first ? 1 : 1 - Math.exp(-dt * 9), A = alt(); camY = cam.position.y; lkY = lk.y; cam.up.set(0, 1, 0); body.visible = view !== 1;
  if (view === 1) { const n = Math.sin(body.rotation.z) * 26; cam.position.set(car.x + fx * 0.8, A + 0.9, -(car.y + fy * 0.8)); cam.lookAt(car.x + fx * 42, A + 1.7 - Math.min(car.h * 0.26, 15) + n * 0.35, -(car.y + fy * 42)); cam.rotateZ(-body.rotation.x * 0.55); first = false; return; }
  if (view === 2) { const h = birdH(), bk = h / Math.tan(birdP()); cp.set(car.x - cx * bk, A + h, -(car.y - cy * bk)); cam.position.lerp(cp, first || car.tm < 0.9 ? 1 : 1 - Math.exp(-dt * 6)); lk.set(car.x, A, -car.y); cam.lookAt(lk); blend(); first = false; return; }
  const z = clamp(zk, 0.55, 3), D0 = (por ? 25 : 20) * z, px = car.x - cx * D0, py = car.y - cy * D0; let up = 6.6 * z; up = Math.max(up, Math.min(26, topA(px, py, 2) + 2.5 - A), HG.G(px, py) + 3 - A); camH += (up - camH) * (first ? 1 : 1 - Math.exp(-dt * 5));
  const ln = car.auto === 1; cp.set(px, A + camH, -py); cam.position.lerp(cp, first || car.tm < 0.9 ? 1 : 1 - Math.exp(-dt * (ln ? 45 : 12))); ct.set(car.x + cx * 30, A + 3 - Math.min(car.h * 0.21, 20), -(car.y + cy * 30)); lk.lerp(ct, car.tm < 0.9 ? 1 : ln ? 1 - Math.exp(-dt * 45) : f); cam.lookAt(lk); blend();
  if (car.hit > 0.01) { cam.position.y += Math.sin(performance.now() * 0.05) * 0.35 * car.hit; car.hit *= Math.exp(-dt * 6); } first = false;
}


// ---------- 上から見る：航空写真 ----------
// 0 = 写真、1 = 絵。写真は、立体の街の地面と屋根に貼る。近くは細かい写真、遠くは粗い写真
let pm = 0, zk = 1, zt = 1, phBad = false; const PN = ['写真', '絵'];
const birdH = () => (cam.aspect < 1 ? 128 : 98) * zk, birdP = () => clamp(0.80 + Math.log(zk) * 0.36, 0.55, 1.36); // 近いほど斜めから、離れるほど真上から見る
const P1 = layer(R, 18, TOUCH ? 10 : 14, 6, U.uPh, U.uPm), P2 = layer(R, 15, 6, 3, U.uPf, U.uPn);
const ptr = (function () { const g = new Group(), mk = (geo, c, o, n) => { const m = new Mesh(geo.rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthTest: false, depthWrite: false })); m.renderOrder = n; m.frustumCulled = false; g.add(m); };
  const tri = (k) => { const s = new Shape(); s.moveTo(1.62 + k, 0); s.lineTo(1.08 - k * 0.6, 0.36 + k); s.lineTo(1.08 - k * 0.6, -0.36 - k); s.closePath(); return new ShapeGeometry(s); };
  mk(new RingGeometry(0.80, 1.06, 48), 0xffffff, 0.95, 20); mk(new RingGeometry(0.86, 1.0, 48), 0xd9482b, 1, 21); mk(tri(0.07), 0xffffff, 0.95, 20); mk(tri(0), 0xd9482b, 1, 21); g.visible = false; scene.add(g); return g; })();
function setPhoto(v) { pm = v; $('#ph b').textContent = PN[v]; side(); }
function side() { $('#zi').hidden = $('#zo').hidden = view === 1; const c = $('#cr'); c.hidden = pm !== 0 && !phBad && !gOk && !HG.has(); c.classList.toggle('ng', phBad); const x = phBad ? '航空写真を読み込めていません' : [pm ? '' : '航空写真', gOk || pm ? '地図' : '', HG.has() ? '標高' : ''].filter(Boolean).join('・') + '：国土地理院（地理院タイル）' + (!HG.has() && HG.count()[1] ? '｜標高は読み込めていません' : ''); if (c.textContent !== x) { c.textContent = x; } }
function zoom(f) { zt = clamp(zt * f, 0.42, 3.6); }

// ---------- ランドマーク：街の目印（建物のふち取りと大きい札）と、遠くの目印の方角 ----------
const S24 = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="#14523a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';

const LI = {
  tree: S24('<path d="M12 21v-7M12 14c-4 0-6-2.400-6-5.200C6 5.900 8.500 3 12 3s6 2.900 6 5.800C18 11.600 16 14 12 14zM12 11l2.500-2"/>'), muse: S24('<path d="M4 9l8-5 8 5M5 9h14M6.500 9v8M10.200 9v8M13.800 9v8M17.500 9v8M4.500 20h15M5 17h14"/>'), book: S24('<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500v13"/>'), hist: S24('<path d="M4 7c3 1 13 1 16 0M5.500 11h13M7.500 7.500V20M16.500 7.500V20"/>'), sport: S24('<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17M5 6.500c3.500 3 3.500 8 0 11M19 6.500c-3.500 3-3.500 8 0 11"/>'), onsen: S24('<path d="M5 14c-2.500 5 16.500 5 14 0M9 4c-1.500 2 1.500 3 0 5.500M12.500 3c-1.500 2.500 1.500 4 0 7M16 4c-1.500 2 1.500 3 0 5.500"/>'),
  eki: S24('<rect x="5.5" y="3" width="13" height="13.5" rx="3"/><path d="M5.5 10h13M9 13.4h.01M15 13.4h.01M8.5 20.5l2-4M15.5 20.5l-2-4"/>'), gov: S24('<path d="M4 20h16M6 20V9h12v11M9 9V5h6v4M9.5 12.5h.01M14.5 12.5h.01M10.5 20v-4h3v4"/>'), hall: S24('<path d="M4 20h16M5 20V10l7-5 7 5v10M9 20v-6M12 20v-6M15 20v-6"/>'),
  hosp: S24('<rect x="5" y="4" width="14" height="16.5" rx="1.5"/><path d="M9.5 8v7M14.5 8v7M9.5 11.5h5"/>'), shop: S24('<path d="M4 9l1.5-4.5h13L20 9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M5.5 12v8h13v-8M10 20v-5h4v5"/>'), zoo: S24('<ellipse cx="12" cy="15.5" rx="4.2" ry="3.6"/><path d="M6.2 11.5v.01M9.6 7.6v.01M14.4 7.6v.01M17.8 11.5v.01" stroke-width="4"/>'), jct: S24('<path d="M9 21L10.5 13C10.5 9 8 8 5.5 5M15 21l-1.5-8c0-4 2.5-5 5-8M12 20v-2M12 14.5v-1.5"/>')
};
for (const k in LMK.ic) { LI[k] = '<svg viewBox="0 0 48 48">' + LMK.ic[k] + '</svg>'; }
const IMG = {}; for (const k in LI) { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(LI[k].replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')); IMG[k] = i; }
const tw = (t, z) => [...t].reduce((n, c) => n + (c.charCodeAt(0) < 256 ? 0.6 : 1), 0) * z, far = (d) => (d < 995 ? Math.max(10, Math.round(d / 10) * 10) + 'm' : (d / 1000).toFixed(1) + 'km');

const LS = LMK.in.map((q) => { const e = document.createElement('button'); e.type = 'button'; e.className = 'lm'; e.innerHTML = '<span>' + LI[q[5]] + '</span><b>' + q[0] + '</b><i></i>'; $('#lb').appendChild(e); const l = { n: q[0], id: q[1], x: q[2], y: q[3], h: q[4] + 2, k: q[5], sub: q[6], b: q[7], e, w: tw(q[0], 15) + 84, d: 0, on: false }; e.addEventListener('click', () => card(ITM.get(l.id) || { n: l.n, k: { eki: '駅', hosp: '病院', jct: '高速道路', shop: '買い物' }[l.k] || '目印', svg: LI[l.k], t: l.sub })); return l; });
// 遠くの目印：区の外の有名な所と、離れた駅・大仏・区役所。札は使い回す
const OUT = LMK.out.map((q) => ({ n: q[0], x: q[1], y: q[2], k: q[3], o: 1 })), BIGL = LS.filter((l) => l.k === 'eki' || ['東京大仏', '板橋区役所', '城北中央公園', '都立浮間公園'].includes(l.n)).map((l) => ({ n: l.n, x: l.x, y: l.y, k: l.k, o: 0 }));
const FE = []; for (let i = 0; i < 8; i++) { const e = document.createElement('div'); e.className = 'fm'; e.innerHTML = '<span></span><b></b><i></i>'; $('#lb').appendChild(e); FE.push({ e, l: null }); } let FS = OUT;

const tall = () => (TOUCH && innerWidth < innerHeight), stripY = () => 64, topY = () => (tall() ? 218 : innerHeight < 480 ? 152 : 142), botY = () => innerHeight - (TOUCH ? 210 : 90);
const hit2 = (L, b) => L.some((e) => e[0] < b[0] + b[2] && b[0] < e[0] + e[2] && e[1] < b[1] + b[3] && b[1] < e[1] + e[3]);
// 線路と大通りの名前。線の上の、建物に隠れない所に置く
const RN = ST.names.map((q) => { const e = document.createElement('div'); e.className = 'rt'; e.innerHTML = '<b>' + q.n + '</b>' + (q.sub ? '<i>' + q.sub + '</i>' : ''); e.style.background = q.c; e.style.color = q.ink; $('#lb').appendChild(e); return { p: q.p, mt: q.mt, b: bbox(q.p), e, w: tw(q.n, 14) + (q.sub ? tw(q.sub, 11) + 5 : 0) + 18, at: null }; });
function clear(p, h) { const a = cam.position, e = HG.G(p[0], p[1]) + h + 1; for (let i = 1; i < 26; i++) { const t = i / 26, z = a.y + (e - a.y) * t, x = a.x + (p[0] - a.x) * t, y = -a.z + (p[1] + a.z) * t; if (WD.roofA(x, y) > z || HG.G(x, y) > z + 1) { return false; } } return true; }
const nameH = (r, p) => (r.mt ? MT.z(MT.near(p[0], p[1])[0]) - HG.G(p[0], p[1]) : p[2]) + 0.5; // 路線の名前を置く高さ
function routeNames(box) {
  const on = ST.get() > 0.4, W = innerWidth, top = topY() + 8, bot = botY() - 4;
  for (const r of RN) {
    let ok = null; if (on && (r.at || inBox(r.b, car.x, car.y, 600))) {
      const test = (p) => { const d = Math.hypot(p[0] - car.x, p[1] - car.y); if (d > 560) { return null; } const q = proj({ x: p[0], y: p[1], h: nameH(r, p) }); if (!q || q[0] < r.w / 2 + 8 || q[0] > W - r.w / 2 - RM() || q[1] < top || q[1] > bot) { return null; } const b = [q[0] - r.w / 2 - 4, q[1] - 14, r.w + 8, 28]; return hit2(box, b) ? null : [b, d, q]; };
      let t = r.at && test(r.at); if (t && clear(r.at, nameH(r, r.at))) { ok = r.at; } else { t = null; const L = []; for (const p of r.p) { const e = test(p); if (e) { L.push([Math.abs(e[1] - 170) + Math.abs(e[2][0] - W / 2) * 0.25, p, e]); } } L.sort((a, b) => a[0] - b[0]); for (const e of L.slice(0, 10)) { if (clear(e[1], nameH(r, e[1]))) { ok = e[1]; t = e[2]; break; } } }
      if (ok) { box.push(t[0]); }
    }
    if (!ok !== !r.at) { r.e.classList.toggle('on', !!ok); } r.at = ok;
  }
}

let lmN = 0; // 出した目印の札の数
function landmarks(box, part) { // 使った場所を box に足す。part：0 = 全部、1 = 駅と、選んだ大分類に入る目印だけ、2 = 残り
  const W = innerWidth, st = car.mode && !car.roof && view !== 2, lim = 700 + car.h * 2.2, C = LS.filter((l) => { l.d = Math.hypot(l.x - car.x, l.y - car.y); if (l.d < lim) { return true; } if (l.on) { l.on = false; l.e.classList.remove('on'); } return false; }).filter((l) => !part || (part === 1) === inFL(l)).sort((a, b) => a.d - b.d); if (part !== 2) { lmN = 0; }
  for (const l of C) {
    let ok = false; const f = (l.x - car.x) * Math.cos(car.a) + (l.y - car.y) * Math.sin(car.a); if (lmN < (st ? 3 : 6) && (!st || (f > 12 && l.d > 18 && l.d < 500))) { const q = proj({ x: l.x, y: l.y, h: l.h }); if (q && q[0] > 30 && q[0] < W - 30 && q[1] > -40 && q[1] < botY() - 10) { const y = clamp(q[1], topY(), botY()), x = clamp(q[0], l.w / 2 + 6, W - l.w / 2 - RM()), b = [x - l.w / 2, y - 42, l.w, 42]; if (!hit2(box, b)) { ok = true; box.push(b); lmN++; } } }
    if (ok !== l.on) { l.on = ok; l.e.classList.toggle('on', ok); } if (ok) { l.e.lastChild.textContent = far(l.d); }
  }
  if (part === 1) { return; } routeNames(box);
  // 遠くの目印は、方位の帯の下に、帯と同じ目盛りで並べる。縦長のスマホは帯の中に絵だけ
  const used = [], [, half] = cpBox(), T = tall() || innerHeight < 480, ds = (l) => Math.hypot(l.x - car.x, l.y - car.y); FS = OUT.concat(BIGL.filter((l) => { const d = ds(l); return d > 750 && d < 4500; }).sort((a, b) => ds(a) - ds(b)).slice(0, 14));
  const now = []; if (!T) { for (const l of FS) { if (now.length >= FE.length) { break; } let t = car.a - Math.atan2(l.y - car.y, l.x - car.x); t = Math.atan2(Math.sin(t), Math.cos(t)); const w = tw(l.n, 13) + 76; if (Math.abs(t) < CR * 0.96) { const b = [W / 2 + t / CR * half - w / 2 - 4, 0, w + 8, 1]; if (!hit2(used, b)) { used.push(b); now.push(l); } } } }
  for (const f of FE) { if (f.l && now.indexOf(f.l) < 0) { f.l = null; f.e.classList.remove('on'); } } for (const l of now) { let f = FE.find((e) => e.l === l); if (!f) { f = FE.find((e) => !e.l); f.l = l; f.e.children[0].innerHTML = LI[l.k]; f.e.children[1].textContent = l.n; f.e.classList.add('on'); } f.e.lastChild.textContent = far(ds(l)); }
}

// ---------- 方位の帯：真ん中の△が進行方向 ----------
const CR = Math.PI * 110 / 180, cpE = $('#cp'), cg = cpE.getContext('2d'); let cW = 0; // 左右に110度ずつ見せる
let cpK = '', cpV = [0, 0]; // 置く高さと、幅の半分
function cpBox() { const W = innerWidth, m = mm.clientWidth || 112, a = tall() ? 0 : $('.top').offsetWidth, k = W + '/' + innerHeight + '/' + m + '/' + a; if (k !== cpK) { cpK = k; cpV = tall() ? [126, Math.min(118, W / 2 - 74)] : [8, clamp(Math.min(W / 2 - a - 30, W / 2 - m - 34), 110, 420)]; cpE.style.top = 'calc(' + cpV[0] + 'px + var(--t))'; cpE.style.width = cpV[1] * 2 + 'px'; } return cpV; }
const DIR = ['北', '北東', '東', '南東', '南', '南西', '西', '北西'];
function compass() {
  const [, half] = cpBox(), w = half * 2, h = 48, d = Math.min(3, Math.max(1, window.devicePixelRatio || 1)); if (cW !== w * d) { cW = w * d; cpE.width = Math.round(w * d); cpE.height = Math.round(h * d); }
  const g = cg, H = 90 - car.a * 180 / Math.PI, px = half / 110, big0 = half > 300; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); // H = 北から時計回りの角度
  const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(12,26,21,0)'); q.addColorStop(0.1, 'rgba(12,26,21,.7)'); q.addColorStop(0.9, 'rgba(12,26,21,.7)'); q.addColorStop(1, 'rgba(12,26,21,0)'); g.fillStyle = q; g.fillRect(0, 0, w, 36);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let b = Math.ceil((H - 110) / 5) * 5; b <= H + 110; b += 5) {
    const x = half + (b - H) * px, m = ((b % 360) + 360) % 360, al = clamp((1 - Math.abs(b - H) / 110) * 7, 0, 1); if (al <= 0) { continue; } g.globalAlpha = al; const big = m % 90 === 0, mid = m % 45 === 0;
    if (big || mid) { g.fillStyle = m === 0 ? '#ff8a6b' : '#fff'; g.font = '700 ' + (big ? (big0 ? 21 : 19) : big0 ? 14 : 12) + 'px "Noto Sans JP","Hiragino Sans",sans-serif'; g.fillText(DIR[m / 45], x, 14); g.fillRect(x - (big ? 1.25 : 0.75), 26, big ? 2.5 : 1.5, big ? 10 : 8); }
    else { g.fillStyle = 'rgba(255,255,255,.88)'; const t = m % 15 === 0; g.fillRect(x - 0.6, t ? 27 : 30, 1.2, t ? 9 : 6); }
  }
  g.globalAlpha = 1;
  if (tall() || innerHeight < 480) { for (const l of OUT) { let t0 = car.a - Math.atan2(l.y - car.y, l.x - car.x); t0 = Math.atan2(Math.sin(t0), Math.cos(t0)); if (Math.abs(t0) > CR * 0.9) { continue; } const i = IMG[l.k], x = half + t0 / CR * half; if (i.complete && i.naturalWidth && Math.abs(x - half) > 14) { g.drawImage(i, x - 9, 31, 18, 18); } } }
  g.beginPath(); g.moveTo(half, 33); g.lineTo(half + 9, 47); g.lineTo(half - 9, 47); g.closePath(); g.lineWidth = 3; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#d9482b'; g.fill();
}
function moveLM() { compass(); for (const r of RN) { if (r.at) { const q = proj({ x: r.at[0], y: r.at[1], h: nameH(r, r.at) }); r.e.style.transform = q ? 'translate(' + q[0].toFixed(1) + 'px,' + q[1].toFixed(1) + 'px) translate(-50%,-50%)' : 'translate(-999px,0)'; } } { const h = cpBox()[1]; for (const f of FE) { const l = f.l; if (l) { let t = car.a - Math.atan2(l.y - car.y, l.x - car.x); t = Math.atan2(Math.sin(t), Math.cos(t)); f.e.style.transform = 'translate(' + (innerWidth / 2 + t / CR * h).toFixed(1) + 'px,' + stripY() + 'px) translateX(-50%)'; } } } for (const l of LS) { if (!l.on) { continue; } const q = proj({ x: l.x, y: l.y, h: l.h }); l.e.style.transform = q ? 'translate(' + clamp(q[0], l.w / 2 + 6, innerWidth - l.w / 2 - RM()).toFixed(1) + 'px,' + clamp(q[1], topY(), botY()).toFixed(1) + 'px) translate(-50%,-100%)' : 'translate(-999px,0)'; } }


// ---------- 店と場所の名札。中身は、地図のほうから受け取る ----------
const ITM = new Map(); let ITS = [], itL = null, itT = 0, foc = H.id || ''; // foc = 地図で選んでいた場所
 const FAR = /手続き|図書館|史跡|寺|神社|集会|児童館|商店街|銭湯|動物|ひろば|公園|学校|病院|名所|文化/, INL = new Map(LS.filter((l) => l.id).map((l) => [l.id, l])); let ITA = []; // INL = 街の目印になっている場所、ITA = 目印も入れた全部
function items() { if (!H.items) { return; } const L = H.items(); if (!L || L === itL) { return; } itL = L; ITS = []; ITA = []; for (const p of L) { let q = ITM.get(p.i); if (!q) { const [x, y] = toXY(p.la, p.lo); q = Object.assign({ x, y, far: FAR.test(p.k) ? 125 : 52, w: Math.min(190, p.n.length * 12.5 + 38), h: 4 }, p); ITM.set(p.i, q); } if (p.i === foc) { q.far = 400; } q.lm = INL.get(p.i); ITA.push(q); if (!q.lm) { ITS.push(q); } } flt(); }
// 出すピンの種類：全部か、地図の5つの大分類（公共施設・暮らす・食べる・出かける・目的別）のどれか1つ。大分類の一覧は地図から受け取る（H.purps）。場所の u = どの大分類に入るか（1ビットずつ）
const PU = H.purps || []; let FL = PU.some((p) => p.k === H.pu) ? H.pu : '', ITF = []; // FL = 選んだ大分類（空なら全部）、ITF = 出す場所
function flt() { const b = FL ? 1 << PU.findIndex((p) => p.k === FL) : 0; ITF = b ? ITA.filter((p) => p.u & b || (p.i === foc && !p.lm)) : ITS; }
const inFL = (l) => { const p = l.id && ITM.get(l.id); return l.k === 'eki' || !!p && !!(p.u & 1 << PU.findIndex((q) => q.k === FL)); }; // 先に置く街の目印：駅と、選んだ大分類に入る所
// ピンの絵と色。公共施設・出かけるでは、地図と同じに、大分類に合わせた絵にする
const look = (p) => { if (!FL || !H.look) { return [p.svg, p.c]; } const m = p.lk || (p.lk = {}); return m[FL] || (m[FL] = H.look(p.i, FL) || [p.svg, p.c]); };
// 道に面した壁の位置（車で走っているときに、名札を店の正面に出すため）
function face(p) { if (p.fx !== undefined) { return; } const c = WD.at4(p.x, p.y, 60)[0]; if (!c) { return; } let b = null; const T = (l) => { for (let i = 1; i < l.length; i++) { const a = l[i - 1], dx = l[i][0] - a[0], dy = l[i][1] - a[1], t = clamp(((p.x - a[0]) * dx + (p.y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1), x = a[0] + dx * t, y = a[1] + dy * t, d = Math.hypot(x - p.x, y - p.y); if (!b || d < b[0]) { b = [d, x, y]; } } }; for (const r of c.rd) { T(r.p); } for (const m of main) { if (inBox(m.bb, p.x, p.y, 40)) { T(m.p); } } if (!b || b[0] > 60) { p.fx = p.x; p.fy = p.y; return; } const k = Math.max(0, ray(b[1], b[2], p.x, p.y) - 0.7 / Math.max(b[0], 0.7)); p.fx = b[1] + (p.x - b[1]) * k; p.fy = b[2] + (p.y - b[2]) * k; }
// 近い所は名前つきの札、そのほかは絵だけの小さい印にして、一度に多くの場所を出す。NAME・PIN = 一度に出す数
const LB = $('#lb'), pool = [], SMP = TOUCH && Math.min(innerWidth, innerHeight) < 600, NAME = SMP ? 4 : TOUCH ? 8 : 11, PIN = SMP ? 48 : TOUCH ? 66 : 95, PS = SMP ? 25 : 28; let shown = []; const pv = new Vector3();
LB.style.setProperty('--ps', PS + 'px'); for (let i = 0; i < NAME + PIN; i++) { const b = document.createElement('button'); b.type = 'button'; b.className = 'lb'; b.innerHTML = '<span class="lb-i"></span><b></b>'; b.addEventListener('click', () => { if (b._p) { card(b._p); } }); LB.appendChild(b); pool.push(b); }
function proj(p) { pv.set(p.x, HG.G(p.x, p.y) + p.h, -p.y).project(cam); return pv.z > 1 || pv.z < -1 ? null : [(pv.x + 1) / 2 * innerWidth, (1 - pv.y) / 2 * innerHeight]; }
let lbT = 0; const RM = () => (TOUCH ? (innerWidth < innerHeight ? 72 : 10) : 74); // 右のボタンに名札を重ねない
const FC = { x: 0, y: 0, h: 4.6 }, lbP = (p, st) => { if (st && p.vis) { FC.x = p.fx; FC.y = p.fy; return FC; } return p; };
// 屋根の高さ。街が組み上がったあとは、1回だけ調べて覚えておく
function roofH(p) { if (p.rh === undefined) { const h = WD.hAt(p.x, p.y); if (!WD.ready(p.x, p.y)) { return h; } p.rh = h; } return p.rh; }
let lbS = false, lbN = 0;
// 1つの大分類だけのときに探す範囲：場所がまばらなら、前の方に十分な数が見つかるまで、4倍か2.4kmまで広げる
let spr = false; // spr = 前の方の近くに、選んだ大分類の場所が少ない
function reach(r0, ox, oy, ca, sa) { const S = [1, 1.6, 2.5, 4].map((q) => Math.min(2400, r0 * q)), n = [0, 0, 0, 0], M = S[3]; for (const p of ITF) { const dx = p.x - ox, dy = p.y - oy; if (Math.abs(dx) > M || Math.abs(dy) > M) { continue; } const d = Math.hypot(dx, dy); if (dx * ca + dy * sa < d * 0.6) { continue; } for (let i = 0; i < 4; i++) { if (d <= S[i]) { n[i]++; } } } const k = n.findIndex((q) => q >= (SMP ? 16 : 36)); spr = n[0] < (SMP ? 5 : 10); return S[k < 0 ? 3 : k]; }
function pickLabels() {
  const st = lbS = !!(car.mode && !car.roof && view !== 2), up = view === 2, now = ++lbN, c = [], ca = Math.cos(car.a), sa = Math.sin(car.a), W = innerWidth, top = topY(), bot = botY();
  // 探す範囲：空からは、少し前を中心に、高いほど広く。道の高さでは、まわりの店と、前の方
  const ah = st || up ? 0 : clamp(car.h * 2.2, 60, 330), ox = car.x + ca * ah, oy = car.y + sa * ah, R0 = st ? 340 : up ? birdH() * 2.4 + car.h : clamp(200 + car.h * 2.2, 240, 640), RR = FL && !up ? reach(R0, ox, oy, ca, sa) : R0; let nf = 0, nr = 0;
  const nx = st || up ? car.x : car.x + ca * clamp(car.h * 0.9, 25, 110), ny = st || up ? car.y : car.y + sa * clamp(car.h * 0.9, 25, 110), sp = !!FL && !up && spr; // 名前を出す順は、ここから近い順
  for (const p of ITF) {
    const me = p.i === foc, lm = me ? Math.max(RR, 420) : RR; let dx = p.x - ox, dy = p.y - oy; if (Math.abs(dx) > lm || Math.abs(dy) > lm) { continue; } let d = Math.hypot(dx, dy); if (d > lm) { continue; }
    if (st) { // 道に面していて見える所は店の正面に、建物の裏にある所は屋根の高さに出す
      if (dx * ca + dy * sa < -12) { continue; } if (p.fx === undefined && nf < 24) { nf++; face(p); }
      p.vis = false; if (p.fx !== undefined) { const ex = p.fx - car.x, ey = p.fy - car.y, e = Math.hypot(ex, ey), f = ex * ca + ey * sa; if (e < Math.max(p.far, 100) && f > -4) { if ((p.rn === undefined || now - p.rn > 2) && nr < 90) { nr++; p.rn = now; p.rv = ray(car.x, car.y, p.fx, p.fy) >= 0.985; } if (p.rv) { p.vis = true; d = e + (f < 3 ? 10 : 0); dx = ex; dy = ey; } } }
      if (!p.vis) { if (dx * ca + dy * sa < 14 && !me) { continue; } p.h = Math.min(Math.min(roofH(p), 13) + 1.6, 3.2 + d * (tall() ? 0.14 : 0.21)); d += 45; } // 見えている店を先に。近い所ほど低くして、画面の上へはみ出さないようにする
    } else { p.h = Math.max(4, roofH(p)) + 1; d = Math.hypot(p.x - nx, p.y - ny); }
    p.d = d; c.push([me ? -1 : d, p]);
  }
  c.sort((a, b) => a[0] - b[0]); const out = [], box = [], NM = sp ? Math.round(NAME * 1.7) : NAME; // まばらなときは、名前を多めに出す
  if (view !== 1 && !st) { const q = proj({ x: car.x, y: car.y, h: car.h + 0.8 }); if (q) { const w = view ? 40 : SMP ? 36 : 52, h = view ? 34 : SMP ? 27 : 38; box.push([q[0] - w, q[1] - h, w * 2, h * 2]); } } { const m = mm.clientWidth || 112; box.push([W - m - 20, 0, m + 20, m + 22]); } if (ppB) { box.push(ppB); } landmarks(box, sp ? 1 : 0);
  // 重なるときは、柱を伸ばして上に出す（step 点ずつ、n 段まで）。前と同じ段が空いていれば、そこを使う。置けなければ -1
  const lift = (p, old, y, step, n, lo, f) => { const t = (v) => { if (v && y - v < lo) { return false; } const b = f(v); if (hit2(box, b)) { return false; } box.push(b); return true; }; if (!step) { return t(0) ? 0 : -1; } if (old && old <= n && t(old * step)) { p.lv = old; return old * step; } for (let i = 0; i <= n; i++) { if (i !== old && t(i * step)) { p.lv = i; return i * step; } } if (!old && t(0)) { p.lv = 0; return 0; } return -1; }; // 柱を伸ばす所がなければ、柱なしで置く
  // 前から出ているものを先に、同じ形のまま置く（止まっているときに、入れ替わりをくり返さないように）。そのあと、近い順に足す
  const was = now - 1, F0 = c.filter((e) => e[1].full === was), F1 = c.filter((e) => e[1].full !== was), S0 = c.filter((e) => e[1].on === was && e[1].full !== was), S1 = c.filter((e) => e[1].on !== was || e[1].full === was);
  // 名前つき
  let nn = 0; const lo = top - (tall() ? 34 : 6), nm = (p, keep) => { if ((st && !p.vis && p.i !== foc && !sp) || (p.lm && p.lm.on)) { return; } const q = proj(lbP(p, st)); if (!q || q[0] < 20 || q[0] > W - 20 || (!st && q[1] > bot + 12)) { return; } const y = clamp(q[1], top, bot), x = clamp(q[0], p.w / 2 + 6, W - p.w / 2 - RM()) - p.w / 2, u = lift(p, keep ? p.lv : 0, y, y === q[1] ? 36 : 0, 2, lo + 30, (v) => [x, y - v - 34, p.w, 36]); if (u < 0) { return; } p.up = u; p.zy = y - u; p.on = p.full = now; out.push(p); nn++; };
  for (const [, p] of F0) { if (nn < NM) { nm(p, true); } } for (let k = 0; k < F1.length && k < NM * 5 && nn < NM; k++) { nm(F1[k][1], false); }
  // 絵だけ：残りを、すき間に
  let np = 0; const xr = W - RM() - 8, sm = (p, keep) => { if (p.full === now || (p.lm && p.lm.on)) { return; } const q = proj(lbP(p, st)); if (!q || q[0] < 14 || q[0] > xr || q[1] < lo - (FL ? 70 : 0) || q[1] > bot + 12) { return; } q[1] = Math.max(q[1], lo); /* 1つの大分類だけのときは、地平線の近くの遠い場所を、上のふちにそろえて出す */ const k = clamp(1.12 - Math.hypot(p.x - car.x, p.y - car.y) / (st ? 640 : 1100), SMP ? 0.8 : TOUCH ? 0.76 : 0.66, 1), w = PS * k, u = lift(p, keep ? p.lv : 0, q[1], 30 * k, SMP ? 7 : 4, lo, (v) => [q[0] - w / 2, q[1] - v - w - 6, w, w + 3]); if (u < 0) { return; } p.up = u; p.zy = q[1] - u; p.on = now; p.sc = k; out.push(p); np++; };
  for (const [, p] of S0) { if (np < PIN) { sm(p, true); } } for (const [, p] of S1) { if (np >= PIN) { break; } sm(p, false); }
  if (sp) { landmarks(box, 2); }
  shown = out;
  for (const b of pool) { if (b._p && b._p.on !== now) { b._p.el = null; b._p = null; b.classList.remove('on'); } }
  for (const p of out) {
    let b = p.el; if (!b) { b = pool.find((e) => !e._p); if (!b) { p.on = 0; continue; } b._p = p; p.el = b; p.uy = p.up; const [sv, co] = look(p); b.style.setProperty('--c', co); b.firstChild.innerHTML = sv; b.lastChild.textContent = p.n; b.setAttribute('aria-label', p.n + '（' + p.k + '）'); b.classList.add('on'); b.classList.toggle('fo', p.i === foc); }
    const f = p.full === now; b.classList.toggle('s', !f); b.classList.toggle('bk', st && !p.vis); b.tabIndex = f ? 0 : -1; b.style.setProperty('--u', (p.up / (f ? 1 : p.sc)).toFixed(0) + 'px'); b.style.zIndex = p.i === foc ? 930 : Math.round(f ? 800 + clamp(p.zy / 14, 0, 120) : clamp(p.zy / 2, 1, 790)); // 画面の下にあるものほど手前（上の札の柱が、下の札の文字に重ならないように）
  }
}
function moveLabels() { moveLM(); const top = topY(), bot = botY(); for (const b of pool) { const p = b._p; if (!p) { continue; } const q = proj(lbP(p, lbS)); if (!q) { b.style.transform = 'translate(-999px,0)'; continue; } p.uy += (p.up - p.uy) * 0.25; if (FL && p.full !== lbN) { q[1] = Math.max(q[1], top - (tall() ? 34 : 6)); } q[1] -= p.uy; if (p.full !== lbN) { b.style.transform = 'translate(' + q[0].toFixed(1) + 'px,' + q[1].toFixed(1) + 'px) translate(-50%,-100%) scale(' + p.sc.toFixed(2) + ')'; continue; } const w = p.w / 2; b.style.transform = 'translate(' + clamp(q[0], w + 6, innerWidth - w - RM()).toFixed(1) + 'px,' + clamp(q[1], top - p.uy, bot).toFixed(1) + 'px) translate(-50%,-100%)'; } }

// ---------- 出すピンを選ぶ所。広い画面では左にいつも出し、せまい画面では右の「ピン全部」を押すと出す ----------
const pp = $('#pp'), pb = $('#pb'), PIC = '<svg viewBox="0 0 24 24"><path d="M12 21s6.500-6.100 6.500-11.200a6.500 6.500 0 0 0-13 0C5.500 14.900 12 21 12 21z"/><circle cx="12" cy="9.800" r="2.300"/></svg>', PL = [{ k: '', n: '全部', c: '#14523a', svg: PIC }].concat(PU); let ppB = null; // ppB = いつも出ているときの、選ぶ所の広さ（名札を重ねない）
if (PU.length) { pp.innerHTML = '<p>出すピン</p>' + PL.map((p, i) => '<button type="button" data-u="' + i + '" style="--c:' + p.c + '"><span>' + p.svg + '</span><b>' + p.n + '</b></button>').join(''); }
function ppShow(b) { pp.classList.toggle('on', b); pb.setAttribute('aria-expanded', b ? 'true' : 'false'); }
function ppSize() { const w = !!PU.length && innerWidth >= 900 && innerHeight >= 480; document.documentElement.classList.toggle('pal', w); pb.hidden = !PU.length || w; ppShow(false); const r = w ? pp.getBoundingClientRect() : null; ppB = r && r.width ? [0, r.top - 6, r.right + 10, r.height + 14] : null; }
function ppPaint() { const q = PL.find((p) => p.k === FL); for (const b of pp.querySelectorAll('button')) { b.setAttribute('aria-pressed', PL[b.dataset.u] === q ? 'true' : 'false'); } pb.innerHTML = q.svg + '<b>' + (FL ? q.n : 'ピン全部') + '</b>'; pb.style.color = FL ? q.c : ''; pb.setAttribute('aria-label', '出すピンを選ぶ（今は' + q.n + '）'); }
function pins(k) { // k = 大分類。空なら全部
  if (k !== FL) { FL = k; flt(); if (H.keep) { H.keep(k); } for (const b of pool) { if (b._p) { b._p.el = null; b._p = null; b.classList.remove('on'); } } ppPaint(); pickLabels(); moveLabels(); }
  const n = PL.find((p) => p.k === k).n; tip(!k ? '全部のピンを出しています' : shown.length ? '「' + n + '」のピンだけを出しています' : '近くに「' + n + '」の場所はありません。移動すると出ます');
}
pp.addEventListener('click', (e) => { const b = e.target.closest('[data-u]'); if (b) { ppShow(false); pins(PL[b.dataset.u].k); } }); pb.addEventListener('click', () => ppShow(!pp.classList.contains('on')));
document.addEventListener('pointerdown', (e) => { if (pp.classList.contains('on') && !e.target.closest('#pp,#pb')) { ppShow(false); } }, true); addEventListener('resize', ppSize); ppPaint(); ppSize();

// ---------- 小さい地図：地図のブログと同じ国土地理院の淡色地図。北が上 ----------
const mm = $('#mm'), mg = mm.getContext('2d'), GT = new Map(), MP = mapper(base, main, DK.D); let mW = 0, gOk = 0, gz = 14; // gz = 地図の縮尺。14で直径約1.8km、15で約900m（パソコンの大きさのとき）
const GZ = (mm.clientWidth || 112) < 140 ? [13, 12, 14] : [14, 13, 15]; gz = GZ[0]; mm.addEventListener('click', () => { gz = GZ[(GZ.indexOf(gz) + 1) % 3]; }); // 小さい画面では、はじめから広い範囲を出す

function gsi(x, y) { const id = gz + '/' + x + '/' + y; let t = GT.get(id); if (!t) { t = { im: new Image(), ok: false, n: 0 }; const go = () => { t.im.src = 'https://cyberjapandata.gsi.go.jp/xyz/pale/' + id + '.png'; }; t.im.onload = () => { t.ok = true; gOk++; side(); }; t.im.onerror = () => { if (++t.n < 3) { setTimeout(go, 1500 * t.n); } }; go(); GT.set(id, t); if (GT.size > 160) { GT.delete(GT.keys().next().value); } } return t; }
function minimap() {
  const w = mm.clientWidth || 112, d = Math.min(3, Math.max(1, window.devicePixelRatio || 1)); if (mW !== w * d) { mW = w * d; mm.width = mm.height = Math.round(mW); }
  const z = w >= 200 ? 1 : w >= 160 ? 0.85 : 0.7, q2 = 2 ** (18 - gz), X = tx(car.x) / q2, Y = ty(car.y) / q2, S = 256, r = w / 2 / z / S, pm1 = (tx(1) - tx(0)) / q2 * S; // z = 地図の1点を画面の何点で見せるか、pm1 = 1mが地図の何点か
  mg.setTransform(d * z, 0, 0, d * z, mm.width / 2, mm.height / 2); mg.imageSmoothingQuality = 'high'; mg.fillStyle = '#e4e8df'; mg.fillRect(-w / z, -w / z, 2 * w / z, 2 * w / z);
  const L = []; for (let a = Math.floor(X - r); a <= Math.floor(X + r); a++) { for (let b = Math.floor(Y - r); b <= Math.floor(Y + r); b++) { const t = gsi(a, b); if (t.ok) { L.push([t.im, a, b]); } } }
  for (const [im, a, b] of L) { mg.drawImage(im, (a - X) * S, (b - Y) * S, S + 0.4, S + 0.4); }
  mg.setTransform(d, 0, 0, d, mm.width / 2, mm.height / 2); const u = z * pm1, R0 = w / 2, big = w >= 160, sz = big ? 8.5 : 7, rr = R0 - sz - 1.5; MP.lines(mg, car, w, u);
  const B = [[-13, -13, 26, 26], [-9, -R0 + 3, 18, 19]], put1 = (x, y, k, rim) => { const b = [x - sz - 1, y - sz - 1, sz * 2 + 2, sz * 2 + 2]; if (hit2(B, b)) { return false; } B.push(b); mg.beginPath(); mg.arc(x, y, sz, 0, TAU); mg.fillStyle = rim ? '#ffe9a6' : '#fff'; mg.fill(); mg.lineWidth = 1.6; mg.strokeStyle = '#14523a'; mg.stroke(); const s = rim ? sz * 1.75 : sz * 1.55; if (IMG[k].complete && IMG[k].naturalWidth) { mg.drawImage(IMG[k], x - s / 2, y - s / 2, s, s); } return true; };
  // 地図の外にある遠くの目印は、ふちに方角で。それから線と駅の名前、空いた所に街の目印
  let n = 0; for (const l of OUT.concat(BIGL.filter((e) => e.k !== 'eki')).sort((p, q) => q.o - p.o || Math.hypot(p.x - car.x, p.y - car.y) - Math.hypot(q.x - car.x, q.y - car.y))) { const x = (l.x - car.x) * u, y = -(l.y - car.y) * u, e = Math.hypot(x, y); if (e <= rr) { put1(x, y, l.k, true); } else if (n < (big ? 7 : 3) && put1(x / e * rr, y / e * rr, l.k, true)) { n++; } }
  MP.names(mg, car, w, u, B); n = 0; for (const l of LS) { if (l.k === 'eki' || n >= (gz > 14 ? 8 : gz > 13 ? 4 : 0) || Math.abs(l.x - car.x) > R0 / u || Math.abs(l.y - car.y) > R0 / u) { continue; } const x = (l.x - car.x) * u, y = -(l.y - car.y) * u; if (Math.hypot(x, y) <= rr && put1(x, y, l.k, false)) { n++; } }
  mg.font = '700 13px "Noto Sans JP","Hiragino Sans",sans-serif'; mg.textAlign = 'center'; mg.textBaseline = 'middle'; mg.lineWidth = 3.5; mg.strokeStyle = '#fff'; mg.fillStyle = '#c23a1f'; mg.lineJoin = 'round'; mg.strokeText('北', 0, -w / 2 + 13); mg.fillText('北', 0, -w / 2 + 13);
  mg.rotate(Math.PI / 2 - car.a); if (!big) { mg.scale(0.8, 0.8); } mg.fillStyle = '#d9482b'; mg.strokeStyle = '#fff'; mg.lineWidth = 3; mg.beginPath(); mg.moveTo(0, -11); mg.lineTo(7.5, 7.5); mg.lineTo(0, 3.6); mg.lineTo(-7.5, 7.5); mg.closePath(); mg.stroke(); mg.fill();
}


// ---------- 今いる所の住所 ----------
const DN = ['首都高5号池袋線', '首都高中央環状線', '都営三田線']; function where() { if (car.mode && car.h > 5) { const q = deckAt(car.x, car.y, car.h); if (q && DN[DK.D[q[3]].nm]) { return DN[DK.D[q[3]].nm]; } }
  for (const m of main) { if (m.n && inBox(m.bb, car.x, car.y, 30) && dist([car.x, car.y], m.p) < m.h) { return m.n; } } return null; }
let wT = 0, wS = '';
// 番地の無い所（線路や広い道の上）では、60m以内でいちばん近い番地を出す
function block(x, y) { const g = (a, b) => { const i = Math.floor(a / CH), j = Math.floor(b / CH), c = WD.CK.get(WD.key(i, j)); if (!c || !c.AG) { return null; } const v = c.AG[(124 - clamp(Math.floor((b - j * CH) / 4), 0, 124)) * 125 + clamp(Math.floor((a - i * CH) / 4), 0, 124)]; return v < 0 ? null : c.an[v]; }; let v = g(x, y); for (let k = 1; v === null && k <= 15; k++) { for (let i = 0; i < 16 && v === null; i++) { v = g(x + Math.cos(i * TAU / 16) * k * 4, y + Math.sin(i * TAU / 16) * k * 4); } } return v; }
function address() { const v = block(car.x, car.y), n = v ? v.split('|') : null, st = where(); const s = (n ? (n[2] ? n[2] : '') + n[0] + '<b>' + n[1] + '番</b>' : '') + (st ? '<i>' + st + '</i>' : ''); if (s !== wS) { wS = s; $('#ad').innerHTML = s; $('#ad').style.visibility = s ? '' : 'hidden'; } }


// ---------- 操作 ----------
const K = { ArrowUp: 'up', ArrowDown: 'dn', ArrowLeft: 'lf', ArrowRight: 'rt', KeyW: 'hi', KeyS: 'lo', KeyA: 'sl', KeyD: 'sr', Space: 'hi', ShiftLeft: 'lo', ShiftRight: 'lo' };
addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || (e.target.id === 'fq' && e.code !== 'Escape')) { return; } if (K[e.code]) { if (!open) { key[K[e.code]] = 1; e.preventDefault(); } } else if (e.repeat) { return; } else if (e.code === 'KeyC') { setView((view + 1) % 3); } else if (!open && !go && e.code === 'KeyT') { e.preventDefault(); fv(); } else if (e.code === 'KeyR') { back(); } else if (!open && e.code === 'KeyP') { rePh(); setPhoto(phBad ? 0 : 1 - pm); phBad = false; } else if (view !== 1 && !open && (e.key === '+' || e.key === ';' || e.key === '=')) { zoom(1 / 1.25); } else if (view !== 1 && !open && e.key === '-') { zoom(1.25); } else if (e.code === 'KeyN') { night(!nightOn); } else if (!open && e.code === 'KeyL') { lines(!lnOn); } else if (!open && !go && PU.length && /^(Digit|Numpad)[1-6]$/.test(e.code) && PL[e.code.slice(-1) - 1]) { ppShow(false); pins(PL[e.code.slice(-1) - 1].k); } else if (e.code === 'Escape') { if (pp.classList.contains('on')) { ppShow(false); } else if (open) { close(); } else { quitAt(); } } });
addEventListener('keyup', (e) => { if (K[e.code]) { key[K[e.code]] = 0; } }); addEventListener('blur', () => { for (const k in key) { key[k] = 0; } inp.f = inp.s = inp.u = 0; });
(function () {
  const w = $('#wh'), wi = $('#kn'); let id = null, x0 = 0, y0 = 0; const R1 = 46, cv = (t) => Math.sign(t) * Math.max(0, Math.abs(t) - 0.12) / 0.88;
  const mv = (e) => { if (e.pointerId !== id) { return; } let x = (e.clientX - x0) / R1, y = (e.clientY - y0) / R1; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } inp.s = cv(x); inp.f = -cv(y); wi.style.transform = 'translate(' + (x * R1).toFixed(1) + 'px,' + (y * R1).toFixed(1) + 'px)'; };
  w.addEventListener('pointerdown', (e) => { e.preventDefault(); if (id !== null) { return; } id = e.pointerId; try { w.setPointerCapture(id); } catch (x) { /* つかめない端末 */ } const b = w.getBoundingClientRect(); x0 = b.left + b.width / 2; y0 = b.top + b.height / 2; wi.style.transition = 'none'; mv(e); });
  w.addEventListener('pointermove', mv); const up = (e) => { if (e.pointerId !== id) { return; } id = null; inp.s = inp.f = 0; wi.style.transition = ''; wi.style.transform = ''; }; w.addEventListener('pointerup', up); w.addEventListener('pointercancel', up); w.addEventListener('lostpointercapture', up);
  const hold = { u: 0, d: 0 }, ped = (el, k) => { const S = new Set(); const f = () => { hold[k] = S.size ? 1 : 0; inp.u = hold.u - hold.d; el.classList.toggle('on', S.size > 0); }; el.addEventListener('pointerdown', (e) => { e.preventDefault(); S.add(e.pointerId); try { el.setPointerCapture(e.pointerId); } catch (x) { /* つかめない端末 */ } f(); }); const u = (e) => { S.delete(e.pointerId); f(); }; el.addEventListener('pointerup', u); el.addEventListener('pointercancel', u); el.addEventListener('lostpointercapture', u); };
  ped($('#gas'), 'u'); ped($('#brk'), 'd');
  ['touchstart', 'touchmove', 'gesturestart', 'contextmenu', 'dblclick'].forEach((n) => document.addEventListener(n, (e) => { if (!e.target.closest('.scr')) { e.preventDefault(); if (n === 'touchstart') { const b = e.target.closest('button,a,#mm'); if (b && !b.closest('.ctl')) { b._t = 1; } } } }, { passive: false }));
  // 画面のスクロールを止めると押した扱いにならない端末があるので、離したときに押したことにする
  document.addEventListener('touchend', (e) => { const b = e.target.closest('button,a,#mm'); if (b && b._t && !b.closest('.scr')) { b._t = 0; b.click(); } });
})();
const VN = ['後ろから', '操縦席', '上から']; function setView(v) { view = v; first = true; $('#vw b').textContent = VN[v]; side(); }
let nightOn = false, nG = 0; const DAY = new Color('#dfe8ec'), NGT = new Color('#1b2433');
function night(b) { nightOn = b; nG = b ? 1 : 0; $('#nt b').textContent = b ? '夜' : '昼'; $('#nt').classList.toggle('n', b); document.documentElement.classList.toggle('night', b); }
function lines(b) { lnOn = b; $('#ln').checked = b; tip(b ? '線路と大通りに色を付けました' : '線路と大通りの色を消しました'); }
function back() { if (car.mode) { toHeli(); tip('離陸します'); } else if (car.auto !== 1) { car.auto = 1; ld = null; } }
let tipT = 0; function tip(t, ms) { const e = $('#tip'); e.textContent = t; e.classList.add('on'); clearTimeout(tipT); tipT = setTimeout(() => e.classList.remove('on'), ms || 2200); }

function rePh() { P1.retry(); P2.retry(); WO.retry(); HG.retry(); }

// ---------- 案内と場所の札 ----------
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let open = null; const SPOT = ['大山駅', '板橋区役所', '高島平駅', '成増駅', 'ときわ台駅', '東京大仏', '志村坂上駅', '上板橋駅', '下赤塚駅', '蓮根駅', '浮間舟渡駅', '城北中央公園'].map((n) => LS.find((l) => l.n === n));
function close() { if (open) { open.classList.remove('on'); open = null; document.documentElement.classList.remove('ov'); last = performance.now(); } }
function show(el) { if (open) { open.classList.remove('on'); } open = el; el.classList.add('on'); document.documentElement.classList.add('ov'); for (const k in key) { key[k] = 0; } inp.f = inp.s = inp.u = 0; }
function menu() { $('#fps').textContent = fps ? '毎秒' + Math.round(fps) + 'コマ' : '―'; show($('#mn')); }
function quitAt() { if (H.close) { H.close([lat(car.y), lng(car.x)]); } }
let go = null; // 飛び先の街が届くのを待っているとき
const NORTH = Math.PI / 2, facing = (x, y, h) => jump(x, y - 110, NORTH, Math.max(80, (h || 0) + 45)); // 目当ての場所が正面に見えるように、南へ離れて北を向く
function jump(x, y, a, h) { const f = fence(x, y); if (f) { x = f[0]; y = f[1]; } car.x = x; car.y = y; car.v = car.s = car.vh = 0; go = { x, y, a, h, t: performance.now() }; $('#load').hidden = false; $('#load').classList.add('mv'); }
// ---------- ファストトラベル：駅・町・丁目・目印を押すと、すぐ移る。駅と町の一覧は、地図から受け取る（H.places・H.find） ----------
const FV = { p: null, tab: 'st', g: [] }, nk = (t) => t.normalize('NFKC').toLowerCase().replace(/\s+/g, ''), LSN = new Map(LS.map((l) => [l.n, l]));
function goal(n, la, lo, st) { const l = st && LSN.get(n), [x, y] = l ? [l.x, l.y] : toXY(la, lo); return fence(x, y) ? null : { n, x, y, h: l ? l.h : 0, f: !!st }; } // 3Dの範囲の外なら null。f＝正面に見えるように着く
function fbt(g, t, c) { FV.g.push(g); return '<button type="button"' + (c ? ' class="' + c + '"' : '') + ' data-f="' + (FV.g.length - 1) + '"' + (t !== g.n ? ' aria-label="' + esc(g.n) + '"' : '') + '>' + esc(t) + '</button>'; }
function fvPaint() {
  const b = $('#fb'), q = $('#fq').value.trim(), P = FV.p; FV.g = []; for (const e of $('#ft-t').children) { e.setAttribute('aria-pressed', e.dataset.t === FV.tab && !q ? 'true' : 'false'); }
  if (q) {
    const k = nk(q), L = (H.find ? H.find(q) : []).map((p) => [goal(p.n, p.la, p.lo, p.st), p.s]).filter((e) => e[0]).concat(LS.filter((l) => l.k !== 'eki' && nk(l.n).includes(k)).map((l) => [{ n: l.n, x: l.x, y: l.y, h: l.h, f: true }, '目印'])).slice(0, 24);
    b.innerHTML = L.length ? '<div class="fl">' + L.map(([g, t]) => { FV.g.push(g); return '<button type="button" data-f="' + (FV.g.length - 1) + '"><b>' + esc(g.n) + '</b><small>' + esc(t) + '</small></button>'; }).join('') + '</div>' : '<p class="ld">見つかりませんでした。3Dで行けるのは、板橋区の中の駅・町・目印です。</p>'; return;
  }
  if (FV.tab === 'lm') { b.innerHTML = '<div class="fr">' + LS.filter((l) => l.k !== 'eki').map((l) => fbt({ n: l.n, x: l.x, y: l.y, h: l.h, f: true }, l.n)).join('') + '</div>'; return; }
  if (!P) { b.innerHTML = '<p class="ld" role="status">' + (P === null ? '一覧を読み込んでいます…' : '駅と町の一覧を読み込めませんでした。「目印」からは選べます。') + '</p>'; return; }
  if (FV.tab === 'st') { b.innerHTML = P.l.map((l) => { const L = l.s.map((p) => goal(p.n, p.la, p.lo, 1)).filter(Boolean); return L.length ? '<p class="fh"><i style="background:' + esc(l.c) + '"></i>' + esc(l.n) + '</p><div class="fr">' + L.map((g) => fbt(g, g.n.replace(/駅$/, ''))).join('') + '</div>' : ''; }).join(''); return; }
  let pre = ''; const ks = [], h = P.t.map((t) => { const g = goal(t.n, t.la, t.lo), k = '\u3042\u304b\u3055\u305f\u306a\u306f\u307e\u3084\u3089\u308f'.split('').filter((c) => c <= t.y[0] || c === '\u3042').pop(), hd = g && k !== pre ? '<p class="fk" data-h="' + k + '">' + k + '</p>' : ''; if (hd) { pre = k; ks.push(k); } return g ? hd + '<div class="ft">' + fbt(g, t.n, 'n') + '<span>' + t.c.map((c) => { const e = goal(c.m, c.la, c.lo); return e ? fbt(e, String(c.n), 'c') : ''; }).join('') + '</span></div>' : ''; }).join('');
  b.innerHTML = '<p class="fn">町の名前を押すと、町の真ん中へ。数字を押すと、押した番号の丁目へ移ります。</p><div class="fr" role="group" aria-label="町の名前の最初の文字">' + ks.map((k) => '<button type="button" class="k" data-j="' + k + '">' + k + '</button>').join('') + '</div>' + h;
}
function fv() { $('#fq').value = ''; fvPaint(); show($('#fv')); $('#fv .scr').scrollTop = 0; if (!TOUCH) { $('#fq').focus({ preventScroll: true }); } if (!FV.p) { if (H.places) { FV.p = null; H.places((p) => { FV.p = p || undefined; if (open === $('#fv')) { fvPaint(); } }); } else { FV.p = undefined; fvPaint(); } } }
function travel(g) { // 車のときは車のまま近くの道へ、ヘリのときはヘリのまま。駅と目印は正面に、町と丁目は真下に見える所に着く
  if (!g) { return; } const c = car.mode && !car.roof; close(); if (document.activeElement) { document.activeElement.blur(); }
  if (c) { jump(g.x, g.y); } else if (g.f) { facing(g.x, g.y, g.h); } else { jump(g.x, g.y - 45, NORTH, 100); } go.to = g; go.car = c;
}
$('#tb').addEventListener('click', fv); $('#fx').addEventListener('click', close); $('#fq').addEventListener('input', fvPaint);
$('#fq').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229 && $('#fq').value.trim() && FV.g[0]) { e.preventDefault(); travel(FV.g[0]); } });
$('#ft-t').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) { FV.tab = b.dataset.t; $('#fq').value = ''; fvPaint(); } });
$('#fb').addEventListener('click', (e) => { const b = e.target.closest('[data-f]'), k = e.target.closest('[data-j]'); if (b) { travel(FV.g[b.dataset.f]); } else if (k) { const q = $('#fv .scr'), h = $('#fb [data-h="' + k.dataset.j + '"]'); q.scrollTop += h.getBoundingClientRect().top - q.getBoundingClientRect().top - 8; } });
$('#mb').addEventListener('click', menu); $('#ln').addEventListener('change', (e) => { lnOn = e.target.checked; }); $('#mx').addEventListener('click', close); $('#vw').addEventListener('click', () => setView((view + 1) % 3)); $('#nt').addEventListener('click', () => night(!nightOn)); if (TOUCH) { const b = $('#bk'); $('#ped').prepend(b); b.addEventListener('pointerdown', (e) => { e.preventDefault(); back(); }); } else { $('#bk').addEventListener('click', back); } $('#qt').addEventListener('click', quitAt);
$('#ph').addEventListener('click', () => { rePh(); setPhoto(phBad ? 0 : 1 - pm); phBad = false; side(); }); $('#zi').addEventListener('click', () => zoom(1 / 1.35)); $('#zo').addEventListener('click', () => zoom(1.35));
for (const el of [$('#gl'), LB]) { el.addEventListener('wheel', (e) => { e.preventDefault(); if (view !== 1) { zoom(Math.exp(clamp(e.deltaY, -60, 60) * 0.004)); } }, { passive: false }); } // 印の上でも、街の上と同じに効くように
{ const F = new Map(); let d0 = 0; for (const gl of [$('#gl'), LB]) { const len = () => { const [a, b] = [...F.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }; gl.addEventListener('pointerdown', (e) => { F.set(e.pointerId, [e.clientX, e.clientY]); if (F.size === 2) { d0 = len(); } }); gl.addEventListener('pointermove', (e) => { if (!F.has(e.pointerId)) { return; } F.set(e.pointerId, [e.clientX, e.clientY]); if (F.size === 2 && view !== 1) { const d = len(); if (d0 > 10 && d > 10) { zoom(d0 / d); } d0 = d; } }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) { gl.addEventListener(n, (e) => F.delete(e.pointerId)); } } }

function card(p) {
  const [sv, co] = p.i ? look(p) : [p.svg, p.c];
  $('#cd-b').innerHTML = '<div class="cd-h"><span class="cd-i" style="--c:' + esc(co || '#14523a') + '">' + sv + '</span><div><span class="cd-k">' + esc(p.k) + '</span><h2>' + esc(p.n) + '</h2></div></div>' + (p.t ? '<p>' + esc(p.t) + '</p>' : '') + (p.ad ? '<dl><dt>住所</dt><dd>' + esc(p.ad) + '</dd></dl>' : '') + (p.i && H.open ? '<button type="button" class="go">地図で詳しく見る</button>' : ''); const g = $('#cd-b .go'); if (g) { g.addEventListener('click', () => H.open(p.i)); } show($('#cd'));
}
$('#cx').addEventListener('click', close); $('#cd').addEventListener('click', (e) => { if (e.target.id === 'cd') { close(); } }); $('#cd').addEventListener('touchend', (e) => { if (e.target.id === 'cd') { close(); } });


// ---------- 毎コマ ----------
let mT = 0, last = performance.now(), acc = 0, fps = 0, fT = 0, fN = 0, slow = 0, fast = 0, T = 0, edgeT = 0, wallT = 0;
let ups = 0; // 画質を上げ直した回数（上げ下げをくり返さないように、3回まで）
function quality(ms) { // 1秒ごとの平均から、画質と見える距離を決める
  if (ms > 25) { fast = 0; slow++; if (PR > 0.9 && slow > 1) { PR = Math.max(0.9, PR - 0.25); rs = true; slow = 0; } else if (PR <= 0.9 && ms > 27 && slow > 2) { FR.set(120, Math.max(300, FR.y - 80)); slow = 0; } return; }
  slow = 0; if (ms < 18.5 && PR < PRMAX && ups < 3 && ++fast > 7) { fast = 0; ups++; PR = Math.min(PRMAX, PR + 0.25); rs = true; }
}
const FR = U.uFogR.value.clone();
function sim(dt) { acc += dt; while (acc >= 1 / 90) { step(1 / 90); acc -= 1 / 90; } runTrains(dt); runCross(dt, T); }
let phT = 0, px0 = 0, py0 = 0, shw = 0;
function draw(dt) {
  zk += (zt - zk) * (first ? 1 : 1 - Math.exp(-dt * 9)); const pho = pm === 0 && P1.start() && P2.start(), up = view === 2, h = car.h, lo = car.mode && car.roof && deckAt(car.x, car.y, h) ? 1 : 1 - clamp((h - 5) / 16, 0, 1), eye = h + (up ? birdH() : 0), k = FR.y / 620; U.uCut.value = view === 1 || (car.mode && !up) ? 0 : 1; U.uLow.value += (lo - U.uLow.value) * (first ? 1 : Math.min(1, dt * 5)); U.uPho.value += ((pho ? 1 : 0) - U.uPho.value) * Math.min(1, dt * 6);
  U.uFogR.value.set((300 + eye * 1.8) * k, (820 + eye * 3) * k);
  if (pho) { phT -= dt; if (phT <= 0) { phT = 0.12; const a = up ? birdH() * 0.4 : Math.min(260, 110 + h * 0.7); px0 = car.x + Math.cos(camA) * a; py0 = car.y + Math.sin(camA) * a; P1.near(px0, py0, Math.min(P1.R, (260 + eye * 1.5) * (car.v > 45 ? 0.6 : 1))); /* 速く飛ぶあいだは、細かい写真を読む範囲をせばめる */ P2.near(px0, py0, Math.min(P2.R, 900 + eye * 4)); const [a1, b1] = P1.count(), [a2] = P2.count(); if (!phBad && a1 + a2 === 0 && b1 >= 5) { phBad = true; side(); } } P1.flush(4); P2.flush(3); P1.pos(py0); P2.pos(py0); U.uPc.value.set(px0, -py0, P1.R, P2.R); }
  ptr.visible = up && zk > 1.5; if (ptr.visible) { ptr.position.set(car.x, alt(), -car.y); ptr.rotation.y = car.a; const q = birdH() / Math.sin(birdP()) * (cam.aspect < 1 ? 0.030 : 0.024); ptr.scale.set(q, 1, q); }
  { const to = !lnOn ? 0 : view === 2 ? 1 : car.mode ? 0 : clamp((car.h - 9) / 16, 0, 1); ST.set(ST.get() + (to - ST.get()) * Math.min(1, dt * 5)); }
  const grow = clamp(car.tm / 0.28, 0.25, 1); carG.scale.setScalar(HS * grow); carM.scale.setScalar(grow);
  const A = alt(); HG.at(car.x, car.y); // A = 自機の標高
  if (car.mode) { carM.position.set(car.x, A, -car.y); carM.rotation.y = car.a; carM.rotation.z = car.pz; carM.rotation.x = -car.rl; const b = carM.children[0]; b.rotation.x += (clamp(car.st * car.v * 0.0055, -0.05, 0.05) - b.rotation.x) * 0.12; for (const [g, w, fr] of wheels) { if (fr) { g.rotation.y = -car.st * 0.5; } w.rotation.z -= car.v * dt / 0.31; } }
  carG.position.set(car.x, A, -car.y); carG.rotation.y = car.a; const ease = Math.min(1, dt * 5), F = clamp(inp.f + (key.up ? 1 : 0) - (key.dn ? 1 : 0), -1, 1), fly = h - car.g > 0.3; body.rotation.z += ((fly ? -car.v * 0.0055 - F * 0.075 : 0) - body.rotation.z) * ease; body.rotation.x += ((fly ? -car.w * (0.06 + Math.abs(car.v) * 0.0075) + car.s * 0.014 : 0) - body.rotation.x) * ease; body.position.y = fly ? Math.sin(T * 1.7) * 0.07 : 0;
  car.rot += ((fly || car.auto === 2 || car.vh > 0 ? 1 : 0.6) - car.rot) * Math.min(1, dt * 0.9); ROT.rotation.y += dt * 27 * car.rot; TR.rotation.z += dt * 40 * car.rot; RD1.opacity = 0.17 * car.rot;
  { const g = car.g, q = 1.5 + Math.min(3, (h - g) * 0.025); blob.position.set(car.x, car.mode ? A + 0.05 : A - h + g + 0.3, -car.y); if (car.mode) { blob.rotation.set(-car.rl, car.a, car.pz, 'YZX'); } else { const n = g < 0.4 ? HG.sl(car.x, car.y, q) : [0, 0]; blob.rotation.set(Math.atan(n[1]), 0, Math.atan(n[0]), 'YZX'); } if (car.mode) { blob.scale.set(2.05, 1, 0.98); } else { blob.scale.set(q, 1, q); } blob.material.opacity = (0.40 - Math.min(0.2, (h - g) * 0.0016)) * (1 - U.uN.value * 0.6); }
  camera(dt); sky.position.copy(cam.position); U.uCar.value.set(car.x, A, -car.y); U.uDir.value.set(Math.cos(car.a), -Math.sin(car.a)); U.uTime.value = T; { const d = 7 + h * 0.6; U.uSpot.value.set(car.x + Math.cos(car.a) * d, -(car.y + Math.sin(car.a) * d), 8 + h * 0.24, car.mode ? -1 : clamp(1.25 - h / 260, 0.3, 1)); U.uBrake.value = car.mode && (key.dn || inp.f < -0.2) ? 1 : 0; }
  const n = U.uN.value + (nG - U.uN.value) * Math.min(1, dt * 2.5); U.uN.value = Math.abs(n - nG) < 0.004 ? nG : n; U.uFog.value.copy(DAY).lerp(NGT, U.uN.value); { const v = (U.uPho.value < 0.5 || lo > 0.4) && U.uN.value < 0.98; WO.near(cam.position, dt, pm === 0 && !phBad, v && lo > 0.4); if ((shw++ & 7) === 0) { WD.show(cam.position.x, -cam.position.z, Math.max(0, cam.position.y - HG.G(cam.position.x, -cam.position.z)), v, pm === 0 && !phBad); WO.show(cam.position.x, -cam.position.z, pm === 0 && !phBad); DK.shadow(v); brS.visible = v; ST.show(cam.position.x, -cam.position.z); } }
  R.render(scene, cam);
}
function hud(now, dt) {
  $('#kmh').textContent = Math.round(Math.hypot(car.v, car.mode ? 0 : car.s) * 3.6); $('#alt').textContent = Math.round(car.h); if (now - lbT > 170) { lbT = now; pickLabels(); } moveLabels(); if (now - wT > 260) { wT = now; address(); }
  if (now > itT) { itT = now + 2500; items(); } if (now > mT) { mT = now + (TOUCH ? 48 : 24); minimap(); } if (now > edgeT && car.edge) { edgeT = now + 6000; tip('3Dで見られるのは、板橋区の中です', 2600); } car.edge = false; if (!car.mode && now > wallT && car.wall && now - car.wall < 200 && (inp.f || key.up)) { wallT = now + 7000; tip(TOUCH ? '建物に当たっています。「上昇」で越えられます' : '建物に当たっています。Wキーで上昇すると越えられます', 3000); }
}
function loop(now) {
  if (dead) { return; } requestAnimationFrame(loop); const ms = Math.max(0, now - last); last = now; const dt = Math.min(0.05, ms / 1000); T += dt;
  stream(dt); if (go) { ready(); }
  if (rs) { rs = false; size(); if (open === $('#cd')) { draw(0); } }
  if (open !== $('#cd')) { if (!open && !go) { sim(dt); } else { runTrains(dt); runCross(dt, T); } draw(dt); hud(now, dt); }
  if (ms < 400) { fT += ms; fN++; if (fT > 1000) { const a = fT / fN; fps = 1000 / a; if (!open && !go && !document.hidden && !window.__noq) { quality(a); } fT = 0; fN = 0; } }
}

// ---------- 街の出し入れ ----------
let dead = false, stT = 0; const RB = TOUCH ? 620 : 860;
function stream(dt) { stT -= dt; if (stT <= 0) { stT = 0.15; const sp = Math.min(1, Math.abs(car.v) / 40); WD.want(car.x, car.y, (RB + Math.min(car.h, 300) * (TOUCH ? 0.5 : 1.1)) * clamp(FR.y / 620, 0.6, 1), Math.cos(car.a) * sp, Math.sin(car.a) * sp); HG.want(car.x, car.y, Math.min(3000, U.uFogR.value.y + 300)); if (pm === 0 && !phBad) { WO.want(car.x + Math.cos(camA) * 150, car.y + Math.sin(camA) * 150, RB + 100); } } WD.step(go ? 6 : 1); }
function ready() { // 飛び先のまわりが組み上がったら、飛び始める
  const L = [[0, 0], [170, 0], [-170, 0], [0, 170], [0, -170]], ms = performance.now() - go.t, hg = HG.ready(go.x, go.y) || ms > 9000, n = L.filter((q) => WD.ready(go.x + q[0], go.y + q[1])).length + (hg ? 1 : 0); $('#load p').textContent = (go.to ? go.to.n + 'へ移っています… ' : '街を組み立てています… ') + Math.round(n / (L.length + 1) * 100) + '%';
  if (n <= L.length && ms < 20000) { return; } const g = go; go = null; const T0 = g.to && !g.to.f ? g.to : null, own = T0 ? (x, y) => (block(x, y) || '').startsWith(T0.n) : null; // 町と丁目は、着いた所の住所が、選んだ町になるようにする
  let s = { x: g.x, y: g.y, a: g.a };
  if (g.a === undefined) { s = own ? snap(g.x, g.y, undefined, 260, own) : null; const f = s && s.ok ? own : null; if (!f) { s = snap(g.x, g.y); } if (g.car && s.ok && (g.to.x - s.x) * Math.cos(s.a) + (g.to.y - s.y) * Math.sin(s.a) < -3) { const o = snap(g.x, g.y, s.a + Math.PI, 260, f); if (o.ok) { s = o; } } /* 目当ての場所が前に来る向き */ if (f && !f(s.x, s.y)) { const o = snap(g.x, g.y, s.a + Math.PI, 260, f); if (o.ok && f(o.x, o.y)) { s = o; } } /* 大通りの反対側の車線が、隣の町のとき */ } else if (own) { const o = [45, 30, 15, 0].find((q) => own(T0.x, T0.y - q)); s.y = T0.y - (o === undefined ? 45 : o); }
  put({ x: s.x, y: s.y, a: s.a, h: g.h }); if (g.car && s.ok) { car.h = 0.5; toCar(1); } $('#load').hidden = true; if (g.to) { tip(g.to.n + 'に着きました' + (g.car && !s.ok ? '。近くに車の入れる道がないので、ヘリに替えました' : ''), 2800); }
  if (!ready.t) { ready.t = 1; setView(0); tip(TOUCH ? '左下の丸を動かした方へ飛びます。「着陸」を押すと、すぐ降りて車になります' : '↑ 前へ、← → 向き、W 上昇、S 下降。Rキーですぐ着陸して、車になります', 6500); if (H.go) { H.go(); } }
}
window.__quit = () => { dead = true; try { WD.end(); HG.end(); free(); R.dispose(); R.forceContextLoss(); } catch (e) { /* 閉じる途中 */ } };
$('#gl').addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!dead) { fail('3Dの表示が止まりました。地図に戻って、開き直してください。'); } });
side(); { const a = H.at, p = a ? toXY(a[0], a[1]) : null; if (p && !fence(p[0], p[1])) { const e = foc || H.z === undefined || H.z >= 15 ? null : LS.filter((l) => l.k === 'eki').sort((a1, b1) => Math.hypot(a1.x - p[0], a1.y - p[1]) - Math.hypot(b1.x - p[0], b1.y - p[1]))[0]; /* 広い地図から開いたときは、真ん中にいちばん近い駅から */ if (e) { facing(e.x, e.y, e.h); } else if (foc) { facing(p[0], p[1], 0); } else { jump(p[0], p[1], NORTH, 90); } } else { foc = ''; facing(SPOT[0].x, SPOT[0].y, SPOT[0].h); } } requestAnimationFrame(loop);
window.__d = { HG, WO, alt, surfA, fv, travel, FV, goal, pick: pickLabels, mv: moveLabels, scene, car, inp, key, put, snap, setView, night, close, card, segs0, CROSS, TA, TB, U, cam, R, sim, draw, hud, stream, jump, step, back, shown: () => shown, ray, near2, BR, DK, WD, top, SPOT, P1, P2, toCar, toHeli, surf, inB, cross, spine, ST, RN, lines, gz: (v) => (v ? (gz = v) : gz), setPhoto, zoom, LS, FE, gOk: () => gOk, zset: (v) => { zt = zk = v; }, pm: () => pm, fps: () => fps, pr: () => PR, go: () => go, base, main, fence, open0, MT, TJ, minimap, items: () => ITS, pins, fl: () => FL, itf: () => ITF, ppB: () => ppB };
}
