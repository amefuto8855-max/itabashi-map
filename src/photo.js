// 航空写真。国土地理院のタイルを、見る人のブラウザが直接読み込み、1枚の絵に並べて地面と屋根に貼る。
// 絵は、自機のまわりだけを入れておき、動くと、離れた所のマスを新しい所のタイルで塗りかえる
import { Mesh, PlaneGeometry, MeshBasicMaterial, WebGLRenderTarget, Texture, Scene, OrthographicCamera, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping } from 'three';

const S = 256, LA0 = 35.75, LO0 = 139.706; export const KX = Math.cos(LA0 * Math.PI / 180) * 111319.49, KY = 110940;
export const lat = (y) => LA0 + y / KY, lng = (x) => LO0 + x / KX, toXY = (la, lo) => [(lo - LO0) * KX, (la - LA0) * KY];
export const tx = (x, z = 18) => (LO0 + x / KX + 180) / 360 * 2 ** z, ty = (y, z = 18) => (1 - Math.asinh(Math.tan((LA0 + y / KY) * Math.PI / 180)) / Math.PI) / 2 * 2 ** z;
const URL0 = 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/', mod = (a, n) => ((a % n) + n) % n;

export function layer(R, z, n, par, uT, uM) {
  const m1 = 1 / Math.abs(ty(1, z) - ty(0, z)); let rt = null; // m1 = 1枚の辺が何mか
  const sc = new Scene(), oc = new OrthographicCamera(-1, 1, 1, -1, 0, 1), qm = new MeshBasicMaterial({ depthTest: false, depthWrite: false }), qd = new Mesh(new PlaneGeometry(2, 2), qm); qd.frustumCulled = false; sc.add(qd);
  const cell = new Array(n * n).fill(null), done = [], wipe = [], bad = new Map(); let busy = 0, ok = 0, ng = 0, want = 0;
  const start = () => { if (rt) { return true; } if (R.capabilities.maxTextureSize < n * S) { return false; } rt = new WebGLRenderTarget(n * S, n * S, { depthBuffer: false, stencilBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping, anisotropy: Math.min(8, R.capabilities.getMaxAnisotropy()) }); const p = R.getRenderTarget(); R.setRenderTarget(rt); R.setClearColor(0, 0); R.clear(); R.setRenderTarget(p); uT.value = rt.texture; return true; };
  // 貼る位置。いまいる所のまわりでは、直線の式で数cmもずれない
  function pos(y) { const sx = (tx(500, z) - tx(-500, z)) / 1000, sz = (ty(y - 400, z) - ty(y + 400, z)) / 800, u = tx(0, z) / n, t0 = ty(y, z) + sz * y, v = -t0 / n; uM.value.set(sx / n, u - Math.floor(u), -sz / n, v - Math.floor(v)); }
  function near(x, y, r) {
    const cx = tx(x, z), cy = ty(y, z), k = Math.min(r / m1, n / 2 - 1), L = [];
    for (let a = Math.floor(cx - k); a <= Math.floor(cx + k); a++) { for (let b = Math.floor(cy - k); b <= Math.floor(cy + k); b++) { const c = cell[mod(b, n) * n + mod(a, n)], id = a + '/' + b; if (!c || c.id !== id) { if ((bad.get(id) || 0) < 3) { L.push([Math.hypot(a + 0.5 - cx, b + 0.5 - cy), a, b, id]); } } } }
    L.sort((p, q) => p[0] - q[0]); want = L.length + busy;
    for (const [, a, b, id] of L) {
      if (busy >= par) { break; } const q = { id }, i = mod(b, n) * n + mod(a, n); if (cell[i]) { wipe.push([a, b]); } cell[i] = q; busy++; const im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async';
      im.onload = () => { busy--; bad.delete(id); if (cell[i] === q) { done.push([im, a, b, q, i]); } }; im.onerror = () => { busy--; ng++; bad.set(id, (bad.get(id) || 0) + 1); if (cell[i] === q) { cell[i] = null; } }; im.src = URL0 + z + '/' + a + '/' + b + '.jpg';
    }
  }
  const retry = () => { bad.clear(); ng = 0; };
  function flush(max) {
    if (!done.length && !wipe.length) { return false; } const p = R.getRenderTarget(), ac = R.autoClear, L = []; R.autoClear = false; const box = (a, b) => { rt.viewport.set(mod(a, n) * S, mod(-b - 1, n) * S, S, S); rt.scissor.copy(rt.viewport); rt.scissorTest = true; };
    while (done.length && L.length < max) { const q = done.shift(); if (cell[q[4]] === q[3]) { L.push(q); } }
    if (wipe.length) { R.setClearColor(0, 0); for (const [a, b] of wipe.splice(0)) { box(a, b); R.setRenderTarget(rt); R.clear(true, false, false); } }
    L.forEach(([im, a, b], i) => { const t = new Texture(im); t.generateMipmaps = false; t.minFilter = t.magFilter = LinearFilter; t.needsUpdate = true; qm.map = t; qm.needsUpdate = true; box(a, b); rt.texture.generateMipmaps = i === L.length - 1; R.setRenderTarget(rt); R.render(sc, oc); t.dispose(); ok++; });
    rt.texture.generateMipmaps = true; R.setRenderTarget(p); R.autoClear = ac; return true;
  }
  return { start, pos, near, flush, retry, m1, R: (n / 2 - 1) * m1, left: () => want, count: () => [ok, ng] };
}
