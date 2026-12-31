// 街の出し入れ：自機のまわりの500m四方を読み込み、離れた所は片づける。高さと壁の問い合わせもここで受ける
import { BufferGeometry, BufferAttribute, InstancedBufferAttribute, InstancedMesh, Mesh, LineSegments, Color, Sphere, Vector3 } from 'three';
import { CH, MG, CELL, GN, HN, clamp, dec, hex } from './geo.js';
import { wallMat, groundMat, roofMat, shadowMat, litMat, lineMat } from './mat.js';
import { spawn } from './wk.js';

const NIL = new Float32Array(0); function up() { this.array = NIL; } // 画面側（GPU）へ送り終えたら、手元の写しを捨てて、メモリを空ける
const att = (a, n, u) => { const t = new BufferAttribute(a, n, !!u); t.onUpload(up); return t; };
export function toGeo(o) { const g = new BufferGeometry(); for (const k in o.at) { const [a, n, u] = o.at[k]; g.setAttribute(k, att(a, n, u)); } g.setIndex(att(o.ix, 1)); g.computeBoundingSphere(); const s = g.boundingSphere; s.center.y += 15; s.radius += 45; return g; } // 高さは、GPUで標高の分だけ上がるので、見える・見えないの判定にゆとりを持たせる
const TC = ['#5f8a4a', '#6c9450', '#517a45', '#7d9a55', '#a59a4e'].map((h) => new Color(...hex(h)));

export function world(scene, url, base, main, rail, br, T3, HG, onChunk) {
  const CK = new Map(), HAS = new Set(), key = (i, j) => i + '_' + j, lg = litMat({ defines: { GI: 1 } }), lo = litMat({ defines: { GO: 1 } }); for (let i = 0; i < base.keys.length; i += 2) { HAS.add(key(base.keys[i], base.keys[i + 1])); }
  const nw = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1)), W = []; let busy = 0; const fresh = [], bin = [];
  for (let i = 0; i < nw; i++) { const w = spawn(); w.postMessage({ init: { main, rail, rs: base.rs, riv: base.riv.map((q) => [q[0], dec(q, 1).map((p) => [p[0] * 10, p[1] * 10])]), br } }); w.onmessage = (e) => { const o = e.data, c = CK.get(key(o.i, o.j)); w.n--; if (o.scan) { if (c && c.onScan) { c.onScan(o); } return; } busy--; if (!c) { return; } if (o.err) { c.st = 0; c.bad = (c.bad || 0) + 1; c.t = performance.now(); return; } c.o = o; c.st = 2; fresh.push(c); }; w.n = 0; W.push(w); }
  const far = (c, x, y) => Math.hypot(Math.max(c.i * CH - x, 0, x - c.i * CH - CH), Math.max(c.j * CH - y, 0, y - c.j * CH - CH));
  function want(x, y, r, fx, fy) { // fx, fy = 進む向き。前の方を先に読む
    const L = [], i0 = Math.floor((x - r) / CH), i1 = Math.floor((x + r) / CH), j0 = Math.floor((y - r) / CH), j1 = Math.floor((y + r) / CH);
    for (let i = i0; i <= i1; i++) { for (let j = j0; j <= j1; j++) { const k = key(i, j); if (!HAS.has(k)) { continue; } let c = CK.get(k); const d = far({ i, j }, x, y); if (d > r) { continue; } if (!c) { c = { i, j, k, st: 0, m: [] }; CK.set(k, c); } if (c.st === 0 && !(c.bad > 4 && performance.now() - c.t < 15000)) { L.push([d - 0.35 * ((i + 0.5) * CH - x) * fx - 0.35 * ((j + 0.5) * CH - y) * fy, c]); } } }
    L.sort((a, b) => a[0] - b[0]); for (const [, c] of L) { if (busy >= nw * 2) { break; } const w = W.reduce((a, b) => (b.n < a.n ? b : a)); w.n++; busy++; c.st = 1; w.postMessage({ i: c.i, j: c.j, url: new URL(url(c.k), document.baseURI).href }); }
    for (const c of CK.values()) { if (far(c, x, y) > r + 420) { drop(c); } } return L.length + busy;
  }
  function drop(c) { CK.delete(c.k); const n = fresh.indexOf(c); if (n >= 0) { fresh.splice(n, 1); } for (const m of c.m) { scene.remove(m); bin.push(m); } c.m = []; onChunk(c, false); }
  // 届いた街を、1コマに1つの部品ずつ画面へ載せる（動きを止めないため）
  function step(n) {
    for (let q = 0; q < 2 && bin.length; q++) { const m = bin.pop(); m.geometry.dispose(); if (m.isInstancedMesh) { m.dispose(); } }
    while (n-- > 0 && fresh.length) { const c = fresh[0]; if (!part(c)) { fresh.shift(); c.st = 3; c.o = null; onChunk(c, true); } } return fresh.length;
  }
  const sph = (c) => new Sphere(new Vector3((c.i + 0.5) * CH, 30, -(c.j + 0.5) * CH), CH * 0.86);
  function add(c, m, o, near) { m.matrixAutoUpdate = false; m.geometry.boundingSphere = sph(c); m.renderOrder = o; m.near = near; scene.add(m); c.m.push(m); return m; }
  function part(c) { // 次の部品がなければ false
    const o = c.o, p = c.p = (c.p || 0) + 1;
    if (p === 1) { Object.assign(c, { seg: o.seg, gs: o.gs, gi: o.gi, HT: o.HT, BH: o.BH, BR: o.BR, BB: null, bv: -1, TP: o.TP, AG: o.AG, an: o.an, rd: o.rd, seen: new Int32Array(o.seg.length / 5), nb: o.nb, ed: o.ed }); if (o.g.n) { add(c, new Mesh(toGeo(o.g), groundMat), -9.6); } return true; }
    if (p === 2) { if (o.W.n) { add(c, new Mesh(toGeo(o.W), wallMat), 0); } return true; }
    if (p === 3) { if (o.R.n) { add(c, new Mesh(toGeo(o.R), roofMat), 0); } return true; }
    if (p === 4) { if (o.SH.n) { c.sh = add(c, new Mesh(toGeo(o.SH), shadowMat), -9); } if (o.ST) { c.ts = add(c, new Mesh(toGeo(o.ST), shadowMat), -9); } if (o.pr) { add(c, new Mesh(toGeo(o.pr), lo), 0, 700); } return true; }
    if (p === 5) {
      if (o.tm.length) { const n = o.tm.length / 16, m = new InstancedMesh(T3.tree, lg, n); m.instanceMatrix = new InstancedBufferAttribute(o.tm, 16); for (let i = 0; i < n; i++) { m.setColorAt(i, TC[o.tc[i]]); } m.boundingSphere = sph(c); c.tt = add(c, m, 0, 620); }
      if (o.pm.length) { const m = new InstancedMesh(T3.pole, lg, o.pm.length / 16); m.instanceMatrix = new InstancedBufferAttribute(o.pm, 16); m.boundingSphere = sph(c); add(c, m, 0, 260); }
      if (o.lp.length) { const g = new BufferGeometry(); g.setAttribute('position', att(o.lp, 3)); g.setAttribute('q', att(o.lq, 4)); add(c, new LineSegments(g, lineMat), 5, 160); } return true;
    }
    return false;
  }
  // h = 地面からの高さ、shd = 影を出すか、pho = 航空写真を貼っているか。写真のときは、飾りの木のかわりに、写真で緑に見えた所の木（c.wm）を出す
  function show(x, y, h, shd, pho) { for (const c of CK.values()) { const d = Math.hypot(far(c, x, y), h), deco = !pho || c.wd === 'ng'; for (const m of c.m) { m.visible = m === c.sh ? shd : m === c.ts ? shd && deco : c.wm && c.wm.includes(m) ? m.visible : (!m.near || d < m.near) && (m !== c.tt || deco); } } }
  // 裏で写真を調べる仕事を頼む
  function scan(c, m, T) { const w = W.reduce((a, b) => (b.n < a.n ? b : a)); w.n++; w.postMessage(Object.assign({ scan: 1, i: c.i, j: c.j }, m), T); }
  // ---------- 高さと壁 ----------
  const nb = []; // 点のまわりの街（はみ出した建物も見るため、となりも）
  function at4(x, y, r) { nb.length = 0; const i0 = Math.floor((x - MG + r) / CH), i1 = Math.floor((x + MG - r) / CH), j0 = Math.floor((y - MG + r) / CH), j1 = Math.floor((y + MG - r) / CH); for (let i = i0; i <= i1; i++) { for (let j = j0; j <= j1; j++) { const c = CK.get(key(i, j)); if (c && c.HT) { nb.push(c); } } } return nb; }
  const foot = (c, n) => { if (c.bv !== HG.ver) { c.BB = new Float32Array(c.BH.length).fill(NaN); c.bv = HG.ver; } let v = c.BB[n]; if (v !== v) { v = c.BB[n] = HG.B(c.BR[n * 2], c.BR[n * 2 + 1]); } return v; }; // 建物の足もとの高さ（標高）
  // いちばん高い建物の上の標高。建物が無ければ -1e9
  function roofA(x, y) { let h = -1e9; const i0 = Math.floor((x - MG) / CH), i1 = Math.floor((x + MG) / CH), j0 = Math.floor((y - MG) / CH), j1 = Math.floor((y + MG) / CH); for (let i = i0; i <= i1; i++) { for (let j = j0; j <= j1; j++) { const c = CK.get(key(i, j)); if (!c || !c.HT) { continue; } const a = Math.floor(x - i * CH + MG), b = Math.floor(y - j * CH + MG); if (a >= 0 && b >= 0 && a < HN && b < HN) { const n = c.HT[b * HN + a]; if (n) { h = Math.max(h, foot(c, n) + c.BH[n] / 10); } } } } return h; }
  function hAt(x, y) { const h = roofA(x, y); return h < -1e8 ? 0 : Math.max(0, h - HG.G(x, y)); } // 真下の地面から、建物の上までの高さ
  let stamp = 0;
  function segsAt(x0, y0, x1, y1, f) { // 四角に掛かる壁を1回ずつ。f(壁の配列, 番号)
    stamp++; const i0 = Math.floor((x0 - MG) / CH), i1 = Math.floor((x1 + MG) / CH), j0 = Math.floor((y0 - MG) / CH), j1 = Math.floor((y1 + MG) / CH);
    for (let i = i0; i <= i1; i++) { for (let j = j0; j <= j1; j++) { const c = CK.get(key(i, j)); if (!c || !c.seg) { continue; } const ox = i * CH - MG, oy = j * CH - MG, a0 = Math.floor((x0 - ox) / CELL), a1 = Math.floor((x1 - ox) / CELL), b0 = Math.floor((y0 - oy) / CELL), b1 = Math.floor((y1 - oy) / CELL);
      for (let a = Math.max(0, a0); a <= Math.min(GN - 1, a1); a++) { for (let b = Math.max(0, b0); b <= Math.min(GN - 1, b1); b++) { const n = a * GN + b; for (let q = c.gs[n]; q < c.gs[n + 1]; q++) { const s = c.gi[q]; if (c.seen[s] !== stamp) { c.seen[s] = stamp; f(c.seg, s * 5); } } } } } }
  }
  // 建物の中か：右へのばした線が、同じ建物の壁を奇数回またぐか
  function inB(x, y) {
    if (roofA(x, y) < -1e8 && roofA(x + 1, y) < -1e8 && roofA(x - 1, y) < -1e8 && roofA(x, y + 1) < -1e8 && roofA(x, y - 1) < -1e8) { return false; }
    for (const c of at4(x, y, 0)) { stamp++; let n = 0; const b = clamp(Math.floor((y - c.j * CH + MG) / CELL), 0, GN - 1), S = c.seg; for (let a = clamp(Math.floor((x - c.i * CH + MG) / CELL), 0, GN - 1); a < GN; a++) { const k = a * GN + b; for (let q = c.gs[k]; q < c.gs[k + 1]; q++) { const e = c.gi[q], s = e * 5; if (c.seen[e] === stamp) { continue; } c.seen[e] = stamp; if ((S[s + 1] > y) !== (S[s + 3] > y) && x < S[s] + (y - S[s + 1]) / (S[s + 3] - S[s + 1]) * (S[s + 2] - S[s])) { n++; } } } if (n & 1) { return true; } } return false;
  }
  return { want, step, show, scan, sph, add, hAt, roofA, foot, segsAt, inB, CK, at4, key, ready: (x, y) => { const c = CK.get(key(Math.floor(x / CH), Math.floor(y / CH))); return !HAS.has(key(Math.floor(x / CH), Math.floor(y / CH))) || !!(c && c.st === 3); }, left: () => busy + fresh.length, loaded: () => [...CK.values()].filter((c) => c.st === 3).length, end: () => { W.forEach((w) => w.terminate()); } };
}
