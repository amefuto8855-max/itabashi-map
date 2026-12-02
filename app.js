(function () {
  'use strict';
  var root = document.getElementById('itabashi-map');
  if (!root || root.getAttribute('data-ready')) return;
  root.setAttribute('data-ready', '1');
  var BASE = root.getAttribute('data-base') || '';
  if (BASE && BASE.charAt(BASE.length - 1) !== '/') BASE += '/';

  var AREA_ID = 'itabashi-ward';
  var AREA_NAME = '板橋区';
  var DECLINATION = -7.6;
  var DEG = Math.PI / 180;
  var EARTH_R = 6378137;
  var FONT = '-apple-system,BlinkMacSystemFont,"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic UI",Meiryo,sans-serif';
  var PAL = ['#ff8a3d', '#3ee0a1', '#ff6fb5', '#ffd23f', '#3fd4ff', '#b18cff', '#ff6b6b', '#a3e635'];
  var REC_COLOR = '#ffb020';
  var TOP = 50, BOTTOM = 80;
  var GSI_URL = 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/';
  var TZ_MIN = 12, TZ_MAX = 18, TZ_BASE = 13, TILE_CACHE = 260, TILE_LOADS = 12;

  /* ---------- storage ---------- */
  var KP = 'mapnav:' + AREA_ID + ':';
  function sget(k, d) { try { var v = localStorage.getItem(KP + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function sset(k, v) {
    try {
      localStorage.setItem(KP + k, JSON.stringify(v, function (key, val) { return key.charAt(0) === '_' ? undefined : val; }));
      return true;
    } catch (e) { return false; }
  }
  function sdel(k) { try { localStorage.removeItem(KP + k); } catch (e) {} }

  /* ---------- state ---------- */
  var S = {
    cw: 1, ch: 1, dpr: 1,
    view: { s: 1, tx: 0, ty: 0, fit: 1, touched: false },
    corr: sget('corr', { dx: 0, dy: 0 }),
    fix: null, outside: false, outDist: 0, district: '', lastFixAt: 0,
    gpsOn: false, watchId: null, gpsErr: '', pendingCenter: false,
    heading: null, hx: 0, hy: 1, oriOn: false, oriAsked: false, lastOriAt: 0,
    follow: false,
    rec: null, recTimer: null, newSeg: false,
    routes: sget('routes', []),
    shown: sget('shown', {}),
    corrMode: false, sheet: false, fs: false, wake: null,
    pinsOn: sget('pins', true) !== false, selPin: -1,
    memos: [], memoMode: false, memoDlg: null,
    roadsOn: sget('roads', true) !== false
  };
  if (!S.corr || typeof S.corr.dx !== 'number') S.corr = { dx: 0, dy: 0 };
  if (!Array.isArray(S.routes)) S.routes = [];
  loadMemos();

  /* ---------- data (filled after data-v2.json loads) ---------- */
  var D = null, ready = false;
  var G = null, OUT = [], OB = [0, 0, 1, 1], DIST = [], PINS = [], PMIN = 10, PMAX = 1000;
  var LINES = [], OUT_PATH = null, OXW = 0, OYW = 0;

  /* ---------- geo: Web Mercator, world units = zoom-17 pixels ---------- */
  function rawW(lat, lon) {
    var X = EARTH_R * lon * DEG;
    var Y = EARTH_R * Math.log(Math.tan(Math.PI / 4 + lat * DEG / 2));
    return [(X - G.X0) / G.R0, (G.Y0 - Y) / G.R0];
  }
  function toW(lat, lon) { var p = rawW(lat, lon); p[0] += S.corr.dx; p[1] += S.corr.dy; return p; }
  /* world units -> lat/lon (inverse of rawW) */
  function toLL(x, y) {
    var X = x * G.R0 + G.X0, Y = G.Y0 - y * G.R0;
    return [r6((2 * Math.atan(Math.exp(Y / EARTH_R)) - Math.PI / 2) / DEG), r6(X / EARTH_R / DEG)];
  }
  function unitsPerMeter(lat) { return 1 / (G.R0 * Math.cos((lat == null ? G.lat0 : lat) * DEG)); }
  function hdgVec(h) { return [Math.sin(h * DEG), -Math.cos(h * DEG)]; }
  function hav(a1, o1, a2, o2) {
    var p1 = a1 * DEG, p2 = a2 * DEG, dp = p2 - p1, dl = (o2 - o1) * DEG;
    var h = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 12742017.6 * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  /* ---------- polygons ---------- */
  function bbox(poly) {
    var b = [1e18, 1e18, -1e18, -1e18];
    for (var i = 0; i < poly.length; i++) {
      var p = poly[i];
      if (p[0] < b[0]) b[0] = p[0]; if (p[1] < b[1]) b[1] = p[1];
      if (p[0] > b[2]) b[2] = p[0]; if (p[1] > b[3]) b[3] = p[1];
    }
    return b;
  }
  function inPoly(poly, x, y) {
    var c = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  function distToPoly(poly, x, y) {
    var best = 1e30;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var ax = poly[j][0], ay = poly[j][1], bx = poly[i][0], by = poly[i][1];
      var dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? ((x - ax) * dx + (y - ay) * dy) / L : 0;
      t = Math.max(0, Math.min(1, t));
      var ex = ax + t * dx - x, ey = ay + t * dy - y, d2 = ex * ex + ey * ey;
      if (d2 < best) best = d2;
    }
    return Math.sqrt(best);
  }
  function insideWard(x, y) { return x >= OB[0] && y >= OB[1] && x <= OB[2] && y <= OB[3] && inPoly(OUT, x, y); }
  function districtAt(x, y) {
    var best = '', bd = 40, i, d, b;
    for (i = 0; i < DIST.length; i++) {
      d = DIST[i]; b = d.b;
      if (x < b[0] || y < b[1] || x > b[2] || y > b[3]) continue;
      if (inPoly(d.p, x, y)) return d.name;
    }
    for (i = 0; i < DIST.length; i++) {
      d = DIST[i]; b = d.b;
      if (x < b[0] - bd || y < b[1] - bd || x > b[2] + bd || y > b[3] + bd) continue;
      var dd = distToPoly(d.p, x, y);
      if (dd < bd) { bd = dd; best = d.name; }
    }
    return best;
  }

  /* ---------- format ---------- */
  var WD = '日月火水木金土';
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function fmtDist(m) { return m < 1000 ? Math.round(m) + ' m' : (m / 1000).toFixed(2) + ' km'; }
  function fmtAway(m) { return m < 1000 ? '約' + (Math.round(m / 10) * 10 || 10) + ' m' : '約' + (m / 1000).toFixed(1) + ' km'; }
  function fmtClock(ms) {
    var s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
    return (h ? h + ':' + p2(m) : m) + ':' + p2(s % 60);
  }
  function fmtDurJa(ms) {
    var m = Math.max(0, Math.round(ms / 60000));
    if (m < 60) return m + '分';
    return Math.floor(m / 60) + '時間' + (m % 60 ? (m % 60) + '分' : '');
  }
  function hhmm(ms) { var d = new Date(ms); return d.getHours() + ':' + p2(d.getMinutes()); }
  function fmtDay(ms, withYear) {
    var d = new Date(ms);
    return (withYear ? d.getFullYear() + '年' : '') + (d.getMonth() + 1) + '月' + d.getDate() + '日（' + WD[d.getDay()] + '）';
  }
  function fileStamp(ms) {
    var d = new Date(ms);
    return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + '_' + p2(d.getHours()) + p2(d.getMinutes());
  }
  function r6(x) { return Math.round(x * 1e6) / 1e6; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- DOM ---------- */
  var ICON = {
    loc: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.6" fill="currentColor"/><circle cx="12" cy="12" r="7.4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    rec: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="#ff5a4f"/></svg>',
    stop: '<svg viewBox="0 0 24 24"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="#ff5a4f"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 2.6c-3.5 0-6.3 2.7-6.3 6.2 0 4.5 6.3 12.4 6.3 12.4s6.3-7.9 6.3-12.4c0-3.5-2.8-6.2-6.3-6.2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="8.9" r="2.3" fill="currentColor"/></svg>',
    road: '<svg viewBox="0 0 24 24"><path d="M8.2 3.2 4.6 20.8M15.8 3.2l3.6 17.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 4v3.2M12 10.4v3.2M12 16.8V20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    memo: '<svg viewBox="0 0 24 24"><path d="M5 4h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-4.6L12 20.4 9.6 16H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7.6 8.4h8.8M7.6 11.9h5.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M8.5 6.5h11.5M8.5 12h11.5M8.5 17.5h11.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4.3" cy="6.5" r="1.5" fill="currentColor"/><circle cx="4.3" cy="12" r="1.5" fill="currentColor"/><circle cx="4.3" cy="17.5" r="1.5" fill="currentColor"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    unfull: '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    minus: '<svg viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
  };

  var CSS = [
    '#itabashi-map{--bg:#000;--panel:rgba(16,22,36,.9);--panel2:rgba(24,31,49,.97);--line:rgba(255,255,255,.14);--tx:#f3f6fb;--sub:#a9b4c8;--acc:#4da3ff;--rec:#ff5a4f;',
    'position:relative;display:block;width:100%;height:72vh;height:72svh;min-height:380px;max-height:900px;margin:0;padding:0;background:var(--bg);border-radius:14px;overflow:hidden;color:var(--tx);',
    'font:14px/1.45 ' + FONT + ';text-align:left;letter-spacing:0;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;touch-action:none;box-sizing:border-box}',
    '#itabashi-map *{box-sizing:border-box}',
    '#itabashi-map [hidden]{display:none!important}',
    '#itabashi-map.izm-fs{position:fixed!important;left:0!important;top:0!important;right:0!important;bottom:0!important;width:100%!important;height:100%!important;min-height:0!important;max-height:none!important;margin:0!important;border-radius:0!important;z-index:2147483000!important}',
    '#itabashi-map canvas{position:absolute;left:0;top:0;width:100%!important;height:100%!important;max-width:none!important;display:block;margin:0;padding:0;border:0;background:transparent;box-shadow:none;touch-action:none}',
    '#itabashi-map button{-webkit-appearance:none;appearance:none;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;line-height:1.2;text-transform:none;letter-spacing:0;min-width:0;min-height:0;width:auto;height:auto;box-shadow:none;border-radius:0;cursor:pointer;touch-action:manipulation}',
    '#itabashi-map svg{display:block;width:22px;height:22px;fill:none;overflow:visible}',
    '#itabashi-map .izm-top{position:absolute;left:10px;right:66px;top:10px;z-index:3;display:flex;flex-wrap:wrap;gap:6px;pointer-events:none}',
    '#itabashi-map .izm-pill{display:flex;align-items:center;gap:8px;max-width:100%;padding:6px 12px;border-radius:999px;background:var(--panel);border:1px solid var(--line);font-size:13px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}',
    '#itabashi-map .izm-pill.izm-warn{color:#ffd27a;border-color:rgba(255,210,122,.45)}',
    '#itabashi-map .izm-pill b{font-weight:700}',
    '#itabashi-map .izm-hud{font-weight:700;font-variant-numeric:tabular-nums}',
    '#itabashi-map .izm-rdot{width:10px;height:10px;border-radius:50%;background:var(--rec);box-shadow:0 0 0 3px rgba(255,90,79,.25);animation:izmblink 1.2s infinite}',
    '@keyframes izmblink{50%{opacity:.3}}',
    '#itabashi-map .izm-side{position:absolute;right:10px;top:10px;z-index:3;display:flex;flex-direction:column;gap:6px}',
    '#itabashi-map .izm-side button{width:46px;height:44px;border-radius:11px;background:var(--panel);border:1px solid var(--line);display:flex;align-items:center;justify-content:center}',
    '#itabashi-map .izm-side button.izm-lay{height:50px;flex-direction:column;gap:2px;font-size:10.5px;font-weight:700}',
    '#itabashi-map .izm-side button.izm-on{background:rgba(77,163,255,.24);border-color:rgba(77,163,255,.75);color:#dcedff}',
    '#itabashi-map .izm-legend{position:absolute;left:10px;bottom:78px;z-index:3;width:170px;padding:6px 10px 7px;border-radius:10px;background:var(--panel);border:1px solid var(--line);font-size:11px;pointer-events:none}',
    '#itabashi-map .izm-lg-bar{height:8px;margin:4px 0 3px;border-radius:4px;background:linear-gradient(90deg,hsl(240,95%,52%),hsl(180,95%,52%),hsl(120,95%,52%),hsl(60,95%,52%),hsl(0,95%,52%))}',
    '#itabashi-map .izm-lg-n{position:relative;height:14px;color:var(--sub);font-variant-numeric:tabular-nums}',
    '#itabashi-map .izm-lg-n span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}',
    '#itabashi-map .izm-lg-n span:first-child{transform:none}',
    '#itabashi-map .izm-lg-n span:last-child{transform:translateX(-100%)}',
    '#itabashi-map .izm-bar{position:absolute;left:8px;right:8px;bottom:8px;z-index:4;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}',
    '#itabashi-map .izm-bar button{position:relative;height:60px;border-radius:12px;background:var(--panel);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden}',
    '#itabashi-map .izm-bar button.izm-on{background:rgba(77,163,255,.24);border-color:rgba(77,163,255,.75);color:#dcedff}',
    '#itabashi-map .izm-bar button.izm-recon{background:rgba(255,90,79,.2);border-color:rgba(255,90,79,.8);color:#ffdcd9}',
    '#itabashi-map .izm-badge{position:absolute;top:7px;right:calc(50% - 19px);width:8px;height:8px;border-radius:50%;background:#3ee0a1}',
    '#itabashi-map .izm-banner{position:absolute;left:10px;right:10px;top:10px;z-index:5;padding:11px 12px;border-radius:12px;background:var(--panel2);border:1px solid rgba(77,163,255,.65);display:flex;flex-direction:column;gap:8px;box-shadow:0 6px 24px rgba(0,0,0,.35)}',
    '#itabashi-map .izm-sub{color:var(--sub);font-size:12.5px}',
    '#itabashi-map .izm-row{display:flex;gap:8px;flex-wrap:wrap}',
    '#itabashi-map .izm-btn{height:36px;padding:0 14px;border-radius:9px;background:rgba(255,255,255,.1);border:1px solid var(--line);font-size:13px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}',
    '#itabashi-map .izm-btn.izm-pri{background:var(--acc);border-color:var(--acc);color:#06121f}',
    '#itabashi-map .izm-btn.izm-danger{background:rgba(255,90,79,.16);border-color:rgba(255,90,79,.6);color:#ffd6d2}',
    '#itabashi-map .izm-btn.izm-sel{background:rgba(77,163,255,.26);border-color:rgba(77,163,255,.75);color:#dcedff}',
    '#itabashi-map .izm-btn.izm-ask{background:var(--rec);border-color:var(--rec);color:#fff}',
    '#itabashi-map.izm-sheet-open .izm-toast{bottom:auto;top:58px}',
    '#itabashi-map.izm-fs .izm-top{top:calc(10px + env(safe-area-inset-top,0px));left:calc(10px + env(safe-area-inset-left,0px));right:calc(66px + env(safe-area-inset-right,0px))}',
    '#itabashi-map.izm-fs .izm-side{top:calc(10px + env(safe-area-inset-top,0px));right:calc(10px + env(safe-area-inset-right,0px))}',
    '#itabashi-map.izm-fs .izm-banner{top:calc(10px + env(safe-area-inset-top,0px))}',
    '#itabashi-map.izm-fs .izm-bar{bottom:calc(8px + env(safe-area-inset-bottom,0px));left:calc(8px + env(safe-area-inset-left,0px));right:calc(8px + env(safe-area-inset-right,0px))}',
    '#itabashi-map.izm-fs .izm-legend{bottom:calc(78px + env(safe-area-inset-bottom,0px));left:calc(10px + env(safe-area-inset-left,0px))}',
    '#itabashi-map .izm-attr{position:absolute;right:10px;bottom:74px;z-index:3;max-width:calc(100% - 226px);padding:2px 7px;border-radius:6px;background:rgba(0,0,0,.5);color:rgba(255,255,255,.85);font-size:10px;line-height:1.5;text-align:right;word-break:keep-all;overflow-wrap:normal}',
    '#itabashi-map .izm-attr a{color:inherit;text-decoration:underline}',
    '#itabashi-map.izm-fs .izm-attr{bottom:calc(74px + env(safe-area-inset-bottom,0px));right:calc(10px + env(safe-area-inset-right,0px))}',
    '#itabashi-map.izm-fs .izm-toast{bottom:calc(80px + env(safe-area-inset-bottom,0px))}',
    '#itabashi-map.izm-fs.izm-sheet-open .izm-toast{bottom:auto;top:calc(58px + env(safe-area-inset-top,0px))}',
    '#itabashi-map.izm-fs .izm-sheet-body{padding-bottom:calc(14px + env(safe-area-inset-bottom,0px))}',
    '#itabashi-map .izm-toast{position:absolute;left:50%;bottom:80px;z-index:8;transform:translateX(-50%);width:max-content;max-width:calc(100% - 24px);padding:9px 14px;border-radius:10px;background:rgba(10,14,24,.96);border:1px solid var(--line);font-size:13px;text-align:center;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.35)}',
    '#itabashi-map .izm-sheet{position:absolute;left:0;right:0;bottom:0;z-index:7;max-height:72%;display:flex;flex-direction:column;background:var(--panel2);border-top:1px solid var(--line);border-radius:16px 16px 0 0;box-shadow:0 -8px 30px rgba(0,0,0,.4)}',
    '#itabashi-map .izm-sheet-head{display:flex;align-items:center;gap:6px;padding:12px 8px 6px 16px;font-size:15px;font-weight:700}',
    '#itabashi-map .izm-sheet-head .izm-sh-t{margin-right:auto;white-space:nowrap}',
    '#itabashi-map .izm-sheet-head .izm-x{flex:none;width:38px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:10px}',
    '#itabashi-map .izm-btn.izm-sm{height:32px;padding:0 10px;font-size:12px}',
    '#itabashi-map .izm-file{position:relative;overflow:hidden;cursor:pointer}',
    '#itabashi-map .izm-file input{position:absolute;left:0;top:0;width:100%;height:100%;margin:0;padding:0;opacity:0;cursor:pointer;font-size:16px}',
    '#itabashi-map .izm-sheet-body{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;padding:0 10px 14px}',
    '#itabashi-map .izm-item{margin-top:8px;padding:10px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.03)}',
    '#itabashi-map .izm-item-head{display:flex;align-items:center;gap:10px;width:100%;text-align:left}',
    '#itabashi-map .izm-sw{flex:none;width:14px;height:14px;border-radius:4px}',
    '#itabashi-map .izm-ttl{font-weight:700;font-size:14px}',
    '#itabashi-map .izm-go{margin-left:auto;color:var(--sub);font-size:12px;white-space:nowrap}',
    '#itabashi-map .izm-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}',
    '#itabashi-map .izm-acts .izm-btn{height:32px;padding:0 11px;font-size:12.5px}',
    '#itabashi-map .izm-empty{padding:22px 6px;text-align:center;color:var(--sub)}',
    '#itabashi-map .izm-dialog{position:absolute;left:0;top:0;right:0;bottom:0;z-index:9;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6)}',
    '#itabashi-map .izm-card{width:100%;max-width:360px;padding:16px;border-radius:14px;background:var(--panel2);border:1px solid var(--line)}',
    '#itabashi-map .izm-card p{margin:0 0 14px;font-size:14px}',
    '#itabashi-map .izm-card .izm-row{justify-content:flex-end}',
    '#itabashi-map .izm-dialog.izm-dtop{align-items:flex-start;padding:64px 12px 12px;background:rgba(0,0,0,.45)}',
    '#itabashi-map.izm-fs .izm-dialog.izm-dtop{padding-top:calc(64px + env(safe-area-inset-top,0px))}',
    '#itabashi-map .izm-card.izm-mcard{display:flex;flex-direction:column;max-height:100%;border-color:rgba(168,85,247,.6);box-shadow:0 8px 30px rgba(0,0,0,.45)}',
    '#itabashi-map .izm-mhead{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;margin:0 0 10px}',
    '#itabashi-map .izm-mhead b{font-size:15px}',
    '#itabashi-map .izm-ta{display:block;flex:0 1 auto;width:100%;height:112px;min-height:72px;margin:0 0 12px;padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:rgba(0,0,0,.35);color:var(--tx);font:16px/1.5 ' + FONT + ';resize:none;outline:none;box-shadow:none;-webkit-appearance:none;appearance:none;-webkit-user-select:text;user-select:text;-webkit-touch-callout:default;touch-action:pan-y}',
    '#itabashi-map .izm-ta:focus{border-color:rgba(255,255,255,.5)}',
    '#itabashi-map .izm-mcol{display:flex;gap:6px;flex:0 0 auto;margin:0 0 10px}',
    '#itabashi-map .izm-mcb{flex:1 1 0;min-width:0;height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:10px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:var(--sub);font-size:11px;font-weight:700}',
    '#itabashi-map .izm-mcb svg{width:24px;height:24px;flex:none}',
    '#itabashi-map .izm-mcb span{white-space:nowrap}',
    '#itabashi-map .izm-mcb.izm-on{border:2px solid #fff;background:rgba(255,255,255,.16);color:var(--tx)}',
    '#itabashi-map .izm-ta::placeholder{color:var(--sub)}',
    '#itabashi-map .izm-mtext{flex:0 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;margin:0 0 14px;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere;font-size:15px;line-height:1.6;-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}',
    '#itabashi-map .izm-mcard .izm-danger{margin-right:auto}',
    '#itabashi-map .izm-mgrp{display:flex;gap:8px;margin-left:auto}',
    '#itabashi-map .izm-dialog.izm-dtop.izm-dbot{align-items:flex-end;padding:12px}',
    '#itabashi-map.izm-fs .izm-dialog.izm-dtop.izm-dbot{padding-top:12px;padding-bottom:calc(12px + env(safe-area-inset-bottom,0px))}',
    '#itabashi-map .izm-loading{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;color:var(--sub);font-size:13px}',
    '#itabashi-map .izm-err{position:absolute;left:12px;right:12px;top:12px;z-index:10;padding:12px;border-radius:10px;background:#3a1518;color:#ffd6d2;font-size:13px}'
  ].join('');

  var st = document.createElement('style');
  st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  root.innerHTML =
    '<canvas class="izm-cv"></canvas>' +
    '<div class="izm-loading">地図を読み込み中…</div>' +
    '<div class="izm-top"><div class="izm-pill izm-status"></div><div class="izm-pill izm-hud" hidden><span class="izm-rdot"></span><span class="izm-hudtxt"></span></div></div>' +
    '<div class="izm-legend" hidden><div>総戸数</div><div class="izm-lg-bar"></div><div class="izm-lg-n"></div></div>' +
    '<div class="izm-side">' +
    '<button type="button" class="izm-lay" data-act="pins" aria-label="総戸数のピンの表示切替">' + ICON.pin + '<span>ピン</span></button>' +
    '<button type="button" class="izm-lay" data-act="memo" aria-label="メモを置く">' + ICON.memo + '<span>メモ</span></button>' +
    '<button type="button" class="izm-lay" data-act="roads" aria-label="道路の表示切替">' + ICON.road + '<span>道路</span></button>' +
    '<button type="button" data-act="zin" aria-label="拡大">' + ICON.plus + '</button><button type="button" data-act="zout" aria-label="縮小">' + ICON.minus + '</button></div>' +
    '<div class="izm-banner" hidden></div>' +
    '<div class="izm-bar">' +
      '<button type="button" data-act="locate">' + ICON.loc + '<span>現在地へ</span></button>' +
      '<button type="button" data-act="rec">' + ICON.rec + '<span>記録開始</span></button>' +
      '<button type="button" data-act="fix">' + ICON.pin + '<span>補正</span><i class="izm-badge" hidden></i></button>' +
      '<button type="button" data-act="list">' + ICON.list + '<span>記録一覧</span></button>' +
      '<button type="button" data-act="full">' + ICON.full + '<span>全画面</span></button>' +
    '</div>' +
    '<div class="izm-sheet" hidden><div class="izm-sheet-head"><span class="izm-sh-t">記録一覧</span>' +
    '<button type="button" class="izm-btn izm-sm" data-act="saveall">まとめて保存</button>' +
    '<label class="izm-btn izm-sm izm-file">GPXから復元<input type="file" class="izm-gpxin" multiple></label>' +
    '<button type="button" class="izm-x" data-act="closelist" aria-label="閉じる">' + ICON.close + '</button></div><div class="izm-sheet-body"></div></div>' +
    '<div class="izm-attr"><div>出典：<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a></div>' +
    '<div class="izm-osm">道路：<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">©&nbsp;OpenStreetMap contributors</a></div></div>' +
    '<div class="izm-toast" hidden></div>' +
    '<div class="izm-dialog" hidden></div>';
  root.style.cssText = '';

  function q(sel) { return root.querySelector(sel); }
  var cv = q('.izm-cv'), ctx = cv.getContext('2d');
  var elStatus = q('.izm-status'), elHud = q('.izm-hud'), elHudTxt = q('.izm-hudtxt');
  var elBanner = q('.izm-banner'), elSheet = q('.izm-sheet'), elList = q('.izm-sheet-body');
  var elToast = q('.izm-toast'), elDialog = q('.izm-dialog'), elTop = q('.izm-top');
  var elLegend = q('.izm-legend'), elLoading = q('.izm-loading');
  var btn = {
    locate: q('[data-act=locate]'), rec: q('[data-act=rec]'), fix: q('[data-act=fix]'),
    list: q('[data-act=list]'), full: q('[data-act=full]'), pins: q('[data-act=pins]'), memo: q('[data-act=memo]'),
    roads: q('[data-act=roads]')
  };
  var elOsm = q('.izm-osm');

  /* ---------- aerial photo tiles (地理院タイル・全国最新写真) ---------- */
  /* world units are zoom-17 pixels of Web Mercator; global zoom-17 pixel = world + (OXW, OYW) */
  var tileCache = {}, tileCount = 0, tileLoading = 0, tileUse = 0, tileOk = 0, tileErr = 0, exportBusy = 0;
  function tileKey(z, x, y) { return z + '/' + x + '/' + y; }
  function tileSpan(z) { return 256 * Math.pow(2, 17 - z); }
  function tileRect(z, x, y) {
    var s = tileSpan(z);
    return [x * s - OXW, y * s - OYW, (x + 1) * s - OXW, (y + 1) * s - OYW];
  }
  function tileWanted(z, x, y) {
    var b = tileRect(z, x, y);
    if (b[2] < OB[0] || b[0] > OB[2] || b[3] < OB[1] || b[1] > OB[3]) return false;
    for (var i = 0; i < DIST.length; i++) {
      var d = DIST[i].b;
      if (!(b[2] < d[0] || b[0] > d[2] || b[3] < d[1] || b[1] > d[3])) return true;
    }
    return false;
  }
  function tilesIn(z, x0, y0, x1, y1) {
    var s = tileSpan(z), out = [];
    var tx0 = Math.floor((x0 + OXW) / s), tx1 = Math.floor((x1 + OXW) / s);
    var ty0 = Math.floor((y0 + OYW) / s), ty1 = Math.floor((y1 + OYW) / s);
    for (var ty = ty0; ty <= ty1; ty++) for (var tx = tx0; tx <= tx1; tx++) if (tileWanted(z, tx, ty)) out.push([z, tx, ty]);
    return out;
  }
  function getTile(z, x, y) { return tileCache[tileKey(z, x, y)]; }
  function loadTile(z, x, y, cb) {
    var key = tileKey(z, x, y), t = tileCache[key];
    if (t) {
      t.used = ++tileUse;
      if (cb) { if (t.ok || t.err) cb(); else t.cbs.push(cb); }
      return t;
    }
    t = tileCache[key] = { ok: false, err: false, cors: true, base: z === TZ_BASE, used: ++tileUse, cbs: cb ? [cb] : [], im: null };
    tileCount++; tileLoading++;
    function start(cors) {
      var im = new Image();
      if (cors) im.crossOrigin = 'anonymous';
      im.onload = function () { t.ok = true; t.cors = cors; done(); };
      im.onerror = function () { if (cors) start(false); else { t.err = true; done(); } };
      t.im = im;
      im.src = GSI_URL + z + '/' + x + '/' + y + '.jpg';
    }
    function done() {
      tileLoading--;
      if (t.ok) { tileOk++; elLoading.hidden = true; }
      else {
        tileErr++;
        if (!tileOk && tileErr >= 3) { elLoading.hidden = false; elLoading.textContent = '航空写真を読み込めませんでした。通信状態を確認してください。'; }
      }
      var list = t.cbs; t.cbs = [];
      list.forEach(function (f) { f(); });
      draw();
    }
    start(true);
    return t;
  }
  function pruneTiles() {
    if (tileCount <= TILE_CACHE || exportBusy) return;
    var list = [], k;
    for (k in tileCache) { var t = tileCache[k]; if (!t.base && (t.ok || t.err)) list.push([t.used, k]); }
    list.sort(function (a, b) { return a[0] - b[0]; });
    for (var i = 0; i < list.length && tileCount > TILE_CACHE * 0.8; i++) { delete tileCache[list[i][1]]; tileCount--; }
  }
  function viewZoom(k, dpr) {
    var z = Math.round(17 + Math.log(k * dpr) / Math.LN2 + 0.2);
    return Math.max(TZ_MIN, Math.min(TZ_MAX, z));
  }

  /* ---------- pins ---------- */
  function pinHue(n) {
    var t = (Math.log(Math.max(n, PMIN)) - Math.log(PMIN)) / (Math.log(PMAX) - Math.log(PMIN));
    return Math.round(240 * (1 - Math.max(0, Math.min(1, t))));
  }
  function buildLegend() {
    var marks = [PMIN, 100, PMAX], h = '';
    marks.forEach(function (m, i) {
      var t = (Math.log(m) - Math.log(PMIN)) / (Math.log(PMAX) - Math.log(PMIN));
      h += '<span style="left:' + (t * 100).toFixed(1) + '%">' + m + '戸' + (i === marks.length - 1 ? '' : '') + '</span>';
    });
    q('.izm-lg-n').innerHTML = h;
  }

  /* ---------- outside / district ---------- */
  function refreshPlace() {
    if (!S.fix || !ready) return;
    var p = toW(S.fix.lat, S.fix.lon);
    S.outside = !insideWard(p[0], p[1]);
    S.outDist = S.outside ? distToPoly(OUT, p[0], p[1]) / unitsPerMeter(S.fix.lat) : 0;
    S.district = S.outside ? '' : districtAt(p[0], p[1]);
  }

  /* ---------- view ---------- */
  function scaleLimits() { var v = S.view; return [v.fit * 0.6, Math.max(v.fit * 3, 4)]; }
  function routeBox(r) {
    var segs = routeW(r), n = 0;
    segs.forEach(function (sg) { n += sg.length; });
    if (!r._b || r._bn !== n) {
      var b = [1e18, 1e18, -1e18, -1e18];
      segs.forEach(function (sg) {
        sg.forEach(function (p) {
          if (p[0] < b[0]) b[0] = p[0]; if (p[1] < b[1]) b[1] = p[1]; if (p[0] > b[2]) b[2] = p[0]; if (p[1] > b[3]) b[3] = p[1];
        });
      });
      r._b = b; r._bn = n;
    }
    var c = S.corr;
    return [r._b[0] + c.dx, r._b[1] + c.dy, r._b[2] + c.dx, r._b[3] + c.dy];
  }
  function region() {
    var r = OB.slice();
    function add(x0, y0, x1, y1) {
      if (x0 < r[0]) r[0] = x0; if (y0 < r[1]) r[1] = y0;
      if (x1 > r[2]) r[2] = x1; if (y1 > r[3]) r[3] = y1;
    }
    if (S.fix) { var p = toW(S.fix.lat, S.fix.lon); add(p[0], p[1], p[0], p[1]); }
    var list = S.routes.filter(function (x) { return S.shown[x.id]; });
    if (S.rec) list.push(S.rec);
    list.forEach(function (x) { var b = routeBox(x); if (b[0] <= b[2]) add(b[0], b[1], b[2], b[3]); });
    S.memos.forEach(function (m) { var w = memoW(m); add(w[0], w[1], w[0], w[1]); });
    return r;
  }
  function clampView() {
    var v = S.view, lim = scaleLimits(), r = region(), m = 80;
    if (v.s < lim[0]) v.s = lim[0];
    if (v.s > lim[1]) v.s = lim[1];
    v.tx = Math.min(Math.max(v.tx, m - r[2] * v.s), S.cw - m - r[0] * v.s);
    v.ty = Math.min(Math.max(v.ty, m - r[3] * v.s), S.ch - m - r[1] * v.s);
  }
  function fitView() {
    var v = S.view, BW = OB[2] - OB[0], BH = OB[3] - OB[1];
    v.s = v.fit;
    v.tx = (S.cw - BW * v.s) / 2 - OB[0] * v.s;
    v.ty = TOP + (S.ch - TOP - BOTTOM - BH * v.s) / 2 - OB[1] * v.s;
  }
  function resize(refit) {
    if (ready && !S.fs && !S.memoDlg) {
      var BW = OB[2] - OB[0], BH = OB[3] - OB[1];
      var want = Math.round(Math.min(Math.max(root.clientWidth * BH / BW + TOP + BOTTOM, 380), (window.innerHeight || 800) * 0.82));
      if (Math.abs(root.offsetHeight - want) > 1) root.style.height = want + 'px';
    }
    var r = root.getBoundingClientRect();
    var cw = Math.max(1, Math.round(r.width)), ch = Math.max(1, Math.round(r.height));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!refit && cw === S.cw && ch === S.ch && dpr === S.dpr) return;
    var v = S.view, ocw = S.cw, och = S.ch;
    S.cw = cw; S.ch = ch; S.dpr = dpr;
    cv.width = Math.round(cw * dpr);
    cv.height = Math.round(ch * dpr);
    if (!ready) return;
    v.fit = Math.max(0.005, Math.min((cw - 24) / (OB[2] - OB[0]), (ch - TOP - BOTTOM) / (OB[3] - OB[1])));
    if (refit || !v.touched) fitView();
    else {
      var ix = (ocw / 2 - v.tx) / v.s, iy = (och / 2 - v.ty) / v.s;
      v.tx = cw / 2 - ix * v.s; v.ty = ch / 2 - iy * v.s;
      clampView();
    }
    if (S.follow) followNow();
    draw();
  }
  function zoomAt(k, fx, fy) {
    var v = S.view, lim = scaleLimits(), s0 = v.s;
    var s1 = Math.min(Math.max(s0 * k, lim[0]), lim[1]);
    var dot = S.follow ? dotScreen() : null;
    if (dot) { fx = dot[0]; fy = dot[1]; }
    v.tx = fx - (fx - v.tx) * (s1 / s0);
    v.ty = fy - (fy - v.ty) * (s1 / s0);
    v.s = s1; v.touched = true;
    clampView(); draw();
  }
  function centerY() { return TOP + (S.ch - TOP - BOTTOM) / 2; }
  function centerOnW(p, minScale) {
    var v = S.view;
    if (minScale && v.s < minScale) v.s = Math.min(minScale, scaleLimits()[1]);
    v.tx = S.cw / 2 - p[0] * v.s;
    v.ty = centerY() - p[1] * v.s;
    v.touched = true;
    clampView(); draw();
  }
  function dotScreen() {
    if (!S.fix || !ready) return null;
    var p = toW(S.fix.lat, S.fix.lon), v = S.view;
    return [v.tx + p[0] * v.s, v.ty + p[1] * v.s];
  }
  function followNow(zoomIn) { if (S.fix) centerOnW(toW(S.fix.lat, S.fix.lon), zoomIn ? 1.2 : 0); }

  /* ---------- drawing ---------- */
  var raf = 0;
  function draw() { if (!raf) raf = (window.requestAnimationFrame || setTimeout)(render); }

  function routeW(r) {
    if (!r._w) r._w = r.segs.map(function (sg) { return sg.map(function (p) { return rawW(p[0], p[1]); }); });
    return r._w;
  }
  function drawRoute(c, r, color, map, k, isRec) {
    var segs = routeW(r), dx = S.corr.dx, dy = S.corr.dy, i, j, sg, pt;
    c.lineJoin = 'round'; c.lineCap = 'round';
    for (var pass = 0; pass < 2; pass++) {
      c.strokeStyle = pass ? color : 'rgba(0,0,0,.6)';
      c.lineWidth = (pass ? 4 : 7.5) * k;
      for (i = 0; i < segs.length; i++) {
        sg = segs[i];
        if (sg.length < 2) continue;
        c.beginPath();
        for (j = 0; j < sg.length; j++) {
          pt = map(sg[j][0] + dx, sg[j][1] + dy);
          if (j) c.lineTo(pt[0], pt[1]); else c.moveTo(pt[0], pt[1]);
        }
        c.stroke();
      }
    }
    var first = null, last = null;
    for (i = 0; i < segs.length; i++) if (segs[i].length) { first = segs[i][0]; break; }
    for (i = segs.length - 1; i >= 0; i--) if (segs[i].length) { last = segs[i][segs[i].length - 1]; break; }
    if (first) marker(c, map(first[0] + dx, first[1] + dy), color, k, true);
    if (last && !isRec && last !== first) marker(c, map(last[0] + dx, last[1] + dy), color, k, false);
  }
  function marker(c, p, color, k, isStart) {
    c.beginPath(); c.arc(p[0], p[1], 6.5 * k, 0, Math.PI * 2);
    c.fillStyle = isStart ? '#fff' : color; c.fill();
    c.lineWidth = 3 * k; c.strokeStyle = isStart ? color : '#fff'; c.stroke();
  }
  function currentHeading() {
    var now = Date.now();
    if (S.heading != null && now - S.lastOriAt < 3000) return S.heading;
    if (S.fix && S.fix.heading != null && S.fix.speed != null && S.fix.speed > 0.7) return S.fix.heading;
    return null;
  }
  function drawLocation(c) {
    var d = dotScreen();
    if (!d) return;
    var sx = d[0], sy = d[1], v = S.view;
    var stale = Date.now() - S.lastFixAt > 30000;
    var col = stale ? '#8a94a6' : '#3d9bff';
    var rr = S.fix.acc * unitsPerMeter(S.fix.lat) * v.s;
    if (rr > 10) {
      c.beginPath(); c.arc(sx, sy, rr, 0, Math.PI * 2);
      c.fillStyle = stale ? 'rgba(138,148,166,.14)' : 'rgba(77,163,255,.16)'; c.fill();
      c.lineWidth = 1.2; c.strokeStyle = stale ? 'rgba(138,148,166,.55)' : 'rgba(77,163,255,.6)'; c.stroke();
    }
    var h = stale ? null : currentHeading();
    if (h != null) {
      var hv = hdgVec(h), ang = Math.atan2(hv[1], hv[0]), sp = 27 * DEG, L = 70;
      var g = c.createRadialGradient(sx, sy, 6, sx, sy, L);
      g.addColorStop(0, 'rgba(95,178,255,.85)'); g.addColorStop(1, 'rgba(95,178,255,0)');
      c.beginPath(); c.moveTo(sx, sy); c.arc(sx, sy, L, ang - sp, ang + sp); c.closePath();
      c.fillStyle = g; c.fill();
    }
    c.save();
    c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 6;
    c.beginPath(); c.arc(sx, sy, 9.5, 0, Math.PI * 2); c.fillStyle = '#fff'; c.fill();
    c.restore();
    c.beginPath(); c.arc(sx, sy, 6.8, 0, Math.PI * 2); c.fillStyle = col; c.fill();
    if (h != null) {
      var hv2 = hdgVec(h), ax = hv2[0], ay = hv2[1], tx = sx + ax * 19, ty = sy + ay * 19;
      c.beginPath();
      c.moveTo(tx, ty);
      c.lineTo(sx + ax * 11 - ay * 6, sy + ay * 11 + ax * 6);
      c.lineTo(sx + ax * 11 + ay * 6, sy + ay * 11 - ax * 6);
      c.closePath();
      c.fillStyle = '#fff'; c.fill();
    }
  }
  function pinMode() { return S.view.s >= 0.5 ? 'pin' : 'dot'; }
  function pinScreen(p) { var v = S.view; return [v.tx + p.x * v.s, v.ty + p.y * v.s]; }
  function drawPin(c, x, y, hue, big) {
    var k = big ? 1.3 : 1, r = 7.5 * k, h = 21 * k;
    c.save();
    c.translate(x, y);
    c.beginPath(); c.ellipse(0, 0, 4.5 * k, 1.8 * k, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(0,0,0,.45)'; c.fill();
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-2.5 * k, -5 * k, -r, -8 * k, -r, -h + r);
    c.arc(0, -h + r, r, Math.PI, 0);
    c.bezierCurveTo(r, -8 * k, 2.5 * k, -5 * k, 0, 0);
    c.closePath();
    c.fillStyle = 'hsl(' + hue + ',95%,52%)'; c.fill();
    c.lineWidth = 1.6; c.strokeStyle = big ? '#fff' : 'rgba(255,255,255,.92)'; c.stroke();
    c.beginPath(); c.arc(0, -h + r, 2.6 * k, 0, Math.PI * 2); c.fillStyle = 'rgba(0,0,0,.38)'; c.fill();
    c.restore();
  }
  function drawDot(c, x, y, hue, big) {
    var r = big ? 6 : Math.max(2.2, Math.min(4.2, 2.2 + S.view.s * 4));
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = 'hsl(' + hue + ',95%,52%)'; c.fill();
    c.lineWidth = big ? 2 : 0.8; c.strokeStyle = big ? '#fff' : 'rgba(0,0,0,.55)'; c.stroke();
  }
  function drawPins(c) {
    var mode = pinMode(), fn = mode === 'pin' ? drawPin : drawDot;
    for (var i = 0; i < PINS.length; i++) {
      if (i === S.selPin) continue;
      var s = pinScreen(PINS[i]);
      if (s[0] < -30 || s[1] < -10 || s[0] > S.cw + 30 || s[1] > S.ch + 40) continue;
      fn(c, s[0], s[1], PINS[i].hue, false);
    }
    if (S.selPin >= 0) { var t = pinScreen(PINS[S.selPin]); fn(c, t[0], t[1], PINS[S.selPin].hue, true); }
  }
  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function drawPinLabel(c, p) {
    var s = pinScreen(p), txt = '総戸数 ' + p.n + '戸';
    if (s[0] < 0 || s[0] > S.cw || s[1] < 0 || s[1] > S.ch + 20) return;
    c.font = '700 13px ' + FONT;
    var lift = pinMode() === 'pin' ? 21 * 1.3 : 8;
    var w = c.measureText(txt).width + 20, h = 28, x = s[0] - w / 2, y = s[1] - lift - h - 6;
    x = Math.max(6, Math.min(S.cw - w - 6, x));
    if (y < 6) y = s[1] + 10;
    roundRect(c, x, y, w, h, 8);
    c.fillStyle = 'rgba(10,14,24,.95)'; c.fill();
    c.lineWidth = 1.5; c.strokeStyle = 'hsl(' + p.hue + ',95%,60%)'; c.stroke();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(txt, x + w / 2, y + h / 2 + 0.5);
    c.textAlign = 'start'; c.textBaseline = 'alphabetic';
  }
  function pickPin(pt) {
    var hit = -1, best = 1e9, pinM = pinMode() === 'pin';
    for (var i = 0; i < PINS.length; i++) {
      var s = pinScreen(PINS[i]), d = Math.hypot(pt.x - s[0], pt.y - (pinM ? s[1] - 13 : s[1]));
      if (d < (pinM ? 18 : 12) && d <= best) { best = d; hit = i; }
    }
    return hit;
  }
  /* memo pins: note-shaped callouts filled with the memo's color (総戸数のピンとは形を変える) */
  var MEMO_COLORS = [
    { k: 'purple', name: '紫', fill: '#7c3aed' },
    { k: 'blue', name: '青', fill: '#2563eb' },
    { k: 'red', name: '赤', fill: '#dc2626' },
    { k: 'green', name: '緑', fill: '#16a34a' },
    { k: 'orange', name: 'オレンジ', fill: '#f97316' }
  ];
  function memoColor(k) {
    for (var i = 0; i < MEMO_COLORS.length; i++) if (MEMO_COLORS[i].k === k) return MEMO_COLORS[i];
    return MEMO_COLORS[0];
  }
  function memoW(m) { if (!m._w) m._w = rawW(m.lat, m.lon); return m._w; }
  function memoSmall() { return S.view.s < 0.5; }
  function drawMemoPin(c, x, y, big, small, fill) {
    var k = big ? 1.3 : small ? 0.85 : 1, w = 20 * k, h = 15 * k, tip = 7 * k, r = 3.5 * k;
    var bx = x - w / 2, by = y - tip - h;
    c.save();
    c.beginPath(); c.ellipse(x, y, 4 * k, 1.6 * k, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(0,0,0,.45)'; c.fill();
    c.beginPath();
    c.moveTo(bx + r, by);
    c.arcTo(bx + w, by, bx + w, by + h, r);
    c.arcTo(bx + w, by + h, bx, by + h, r);
    c.lineTo(x + 4.5 * k, by + h);
    c.lineTo(x, y);
    c.lineTo(x - 4.5 * k, by + h);
    c.arcTo(bx, by + h, bx, by, r);
    c.arcTo(bx, by, bx + w, by, r);
    c.closePath();
    c.lineJoin = 'round';
    if (big) { c.lineWidth = 5.5; c.strokeStyle = 'rgba(0,0,0,.55)'; c.stroke(); }
    c.fillStyle = fill; c.fill();
    c.lineWidth = big ? 2.4 : 1.6; c.strokeStyle = big ? '#fff' : 'rgba(255,255,255,.92)'; c.stroke();
    c.lineCap = 'round'; c.lineWidth = 1.8 * k; c.strokeStyle = '#fff';
    c.beginPath();
    c.moveTo(bx + 5 * k, by + 5 * k); c.lineTo(bx + w - 5 * k, by + 5 * k);
    c.moveTo(bx + 5 * k, by + 10 * k); c.lineTo(bx + w - 8.5 * k, by + 10 * k);
    c.stroke();
    c.restore();
  }
  function drawMemos(c) {
    var v = S.view, small = memoSmall(), d = S.memoDlg, sel = null;
    for (var i = 0; i < S.memos.length; i++) {
      var m = S.memos[i];
      if (d && d.id === m.id) { sel = m; continue; }
      var w = memoW(m), x = v.tx + w[0] * v.s, y = v.ty + w[1] * v.s;
      if (x < -30 || y < -10 || x > S.cw + 30 || y > S.ch + 40) continue;
      drawMemoPin(c, x, y, false, small, memoColor(m.c).fill);
    }
    if (d) {
      var p = d.mode === 'new' ? [d.x, d.y] : sel ? memoW(sel) : null;
      var col = d.mode === 'view' ? (sel && sel.c) : d.color;
      if (p) drawMemoPin(c, v.tx + p[0] * v.s, v.ty + p[1] * v.s, true, false, memoColor(col).fill);
    }
  }
  function pickMemo(pt) {
    var hit = null, best = 1e9, v = S.view, lift = memoSmall() ? 12.5 : 14.5;
    for (var i = 0; i < S.memos.length; i++) {
      var w = memoW(S.memos[i]), d = Math.hypot(pt.x - (v.tx + w[0] * v.s), pt.y - (v.ty + w[1] * v.s - lift));
      if (d < 20 && d <= best) { best = d; hit = S.memos[i]; }
    }
    return hit;
  }
  /* draw a source rect of a tile image onto the device-pixel rect of world rect wr (identity transform) */
  function drawTileImg(c, im, sx, sy, sw, sh, wr, k, ox, oy, dpr) {
    var dx0 = Math.round(dpr * (ox + wr[0] * k)), dy0 = Math.round(dpr * (oy + wr[1] * k));
    var dx1 = Math.round(dpr * (ox + wr[2] * k)), dy1 = Math.round(dpr * (oy + wr[3] * k));
    if (dx1 <= dx0 || dy1 <= dy0) return;
    c.drawImage(im, sx, sy, sw, sh, dx0, dy0, dx1 - dx0, dy1 - dy0);
  }
  function drawAncestor(c, z, tx, ty, r, k, ox, oy, dpr) {
    for (var dz = 1; dz <= 6 && z - dz >= TZ_MIN - 1; dz++) {
      var n = 1 << dz, ax = Math.floor(tx / n), ay = Math.floor(ty / n), a = getTile(z - dz, ax, ay);
      if (a && a.ok) {
        var sz = 256 / n;
        a.used = ++tileUse;
        drawTileImg(c, a.im, (tx - ax * n) * sz, (ty - ay * n) * sz, sz, sz, r, k, ox, oy, dpr);
        return true;
      }
    }
    return false;
  }
  function drawChildren(c, z, tx, ty, k, ox, oy, dpr) {
    if (z >= TZ_MAX) return;
    for (var j = 0; j < 4; j++) {
      var cx = tx * 2 + (j & 1), cy = ty * 2 + (j >> 1), t = getTile(z + 1, cx, cy);
      if (t && t.ok) { t.used = ++tileUse; drawTileImg(c, t.im, 0, 0, 256, 256, tileRect(z + 1, cx, cy), k, ox, oy, dpr); }
    }
  }
  function drawPhoto(c, k, ox, oy, dpr, x0, y0, x1, y1, z, request) {
    var list = tilesIn(z, x0, y0, x1, y1), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, need = [];
    for (var i = 0; i < list.length; i++) {
      var tx = list[i][1], ty = list[i][2], r = tileRect(z, tx, ty), t = getTile(z, tx, ty);
      if (t && t.ok) { t.used = ++tileUse; drawTileImg(c, t.im, 0, 0, 256, 256, r, k, ox, oy, dpr); continue; }
      drawAncestor(c, z, tx, ty, r, k, ox, oy, dpr);
      drawChildren(c, z, tx, ty, k, ox, oy, dpr);
      if (request && !t) need.push([Math.abs((r[0] + r[2]) / 2 - cx) + Math.abs((r[1] + r[3]) / 2 - cy), tx, ty]);
    }
    if (request) {
      need.sort(function (a, b) { return a[0] - b[0]; });
      for (var j = 0; j < need.length && tileLoading < TILE_LOADS; j++) loadTile(z, need[j][1], need[j][2]);
      pruneTiles();
    }
  }
  function clipWard(c, k, ox, oy, dpr) {
    c.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox, dpr * oy);
    if (OUT_PATH) c.clip(OUT_PATH);
    else {
      c.beginPath();
      for (var i = 0; i < OUT.length; i++) { if (i) c.lineTo(OUT[i][0], OUT[i][1]); else c.moveTo(OUT[i][0], OUT[i][1]); }
      c.closePath();
      c.clip();
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
  }
  function drawLines(c, k, ox, oy, dpr, x0, y0, x1, y1) {
    if (!LINES.length) return;
    var lw = Math.max(1.1, Math.min(3, 0.9 + k * 2.2));
    c.save();
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.lineJoin = 'round'; c.lineCap = 'butt'; c.lineWidth = lw;
    for (var pass = 0; pass < 2; pass++) {
      c.beginPath();
      for (var i = 0; i < LINES.length; i++) {
        var L = LINES[i], b = L.b, p = L.p;
        if (b[2] < x0 || b[0] > x1 || b[3] < y0 || b[1] > y1) continue;
        c.moveTo(ox + p[0] * k, oy + p[1] * k);
        for (var j = 2; j < p.length; j += 2) c.lineTo(ox + p[j] * k, oy + p[j + 1] * k);
      }
      if (pass === 0) { c.setLineDash([]); c.strokeStyle = 'rgba(255,255,255,.55)'; }
      else { c.setLineDash([lw * 1.6, lw * 1.6]); c.strokeStyle = 'rgba(236,64,122,.95)'; }
      c.stroke();
    }
    c.setLineDash([]);
    c.restore();
  }
  /* ---------- roads (OpenStreetMap): 0 = 主要道路, 1 = 車が通れる道路, 2 = 人が通れる道路 ---------- */
  var ROADS = null, roadsLoading = false, roadsWarned = false;
  var ROAD_K = [0, 0.22, 0.5];          // zoom (px per world unit) from which each level is drawn
  var ROAD_W = [5, 2.6, 1.4];           // line width (css px) at zoom 0.5
  var ROAD_CELL = 512;
  function decodeRoads(d) {
    var q = d.q || 1, R = { lv: [], mark: [], cells: [], gx0: 1e18, gy0: 1e18, nx: 0, ny: 0 }, gx1 = -1e18, gy1 = -1e18;
    for (var lv = 0; lv < 3; lv++) {
      var src = (d.lv && d.lv[lv]) || [], arr = [];
      for (var i = 0; i < src.length; i++) {
        var s = src[i], n = s.length - (s.length % 2), p = new Float32Array(n), x = 0, y = 0;
        var b = [1e18, 1e18, -1e18, -1e18];
        for (var j = 0; j < n; j += 2) {
          x += s[j]; y += s[j + 1];
          var wx = x / q, wy = y / q;
          p[j] = wx; p[j + 1] = wy;
          if (wx < b[0]) b[0] = wx; if (wx > b[2]) b[2] = wx;
          if (wy < b[1]) b[1] = wy; if (wy > b[3]) b[3] = wy;
        }
        if (n < 4) continue;
        arr.push({ p: p, b: b });
        if (b[0] < R.gx0) R.gx0 = b[0]; if (b[1] < R.gy0) R.gy0 = b[1];
        if (b[2] > gx1) gx1 = b[2]; if (b[3] > gy1) gy1 = b[3];
      }
      R.lv.push(arr);
    }
    R.nx = Math.max(1, Math.ceil((gx1 - R.gx0) / ROAD_CELL) + 1);
    R.ny = Math.max(1, Math.ceil((gy1 - R.gy0) / ROAD_CELL) + 1);
    for (lv = 0; lv < 3; lv++) {
      var cells = new Array(R.nx * R.ny), list = R.lv[lv];
      for (i = 0; i < list.length; i++) {
        var bb = list[i].b;
        var cx0 = Math.floor((bb[0] - R.gx0) / ROAD_CELL), cx1 = Math.floor((bb[2] - R.gx0) / ROAD_CELL);
        var cy0 = Math.floor((bb[1] - R.gy0) / ROAD_CELL), cy1 = Math.floor((bb[3] - R.gy0) / ROAD_CELL);
        for (var cy = cy0; cy <= cy1; cy++) for (var cx = cx0; cx <= cx1; cx++) {
          var ci = cy * R.nx + cx;
          (cells[ci] || (cells[ci] = [])).push(i);
        }
      }
      R.cells.push(cells);
      R.mark.push(new Int32Array(list.length));
    }
    R.stamp = 0;
    return R;
  }
  function loadRoads() {
    if (ROADS || roadsLoading || !ready) return;
    roadsLoading = true;
    var x = new XMLHttpRequest();
    x.open('GET', BASE + 'roads-v1.json?v=' + Math.floor(Date.now() / 3600000), true);
    x.onload = function () {
      roadsLoading = false;
      if (x.status >= 200 && x.status < 300) {
        try { ROADS = decodeRoads(JSON.parse(x.responseText)); draw(); return; } catch (e) {}
      }
      roadsFailed();
    };
    x.onerror = function () { roadsLoading = false; roadsFailed(); };
    x.send();
  }
  function roadsFailed() {
    if (!S.roadsOn || roadsWarned) return;
    roadsWarned = true;
    toast('道路のデータを読み込めませんでした。通信状態を確認してください', 4000);
  }
  function roadScale(k) {
    return k >= 0.5 ? Math.min(1.7, 1 + 0.25 * Math.log2(k / 0.5)) : Math.max(0.6, 1 + 0.2 * Math.log2(k / 0.5));
  }
  function drawRoads(c, k, ox, oy, dpr, x0, y0, x1, y1) {
    if (!S.roadsOn || !ROADS) return;
    var R = ROADS, f = roadScale(k), m = 8 / k;
    var cx0 = Math.max(0, Math.floor((x0 - m - R.gx0) / ROAD_CELL)), cx1 = Math.min(R.nx - 1, Math.floor((x1 + m - R.gx0) / ROAD_CELL));
    var cy0 = Math.max(0, Math.floor((y0 - m - R.gy0) / ROAD_CELL)), cy1 = Math.min(R.ny - 1, Math.floor((y1 + m - R.gy0) / ROAD_CELL));
    if (cx0 > cx1 || cy0 > cy1) return;
    c.save();
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.lineJoin = 'round'; c.lineCap = 'round';
    for (var lv = 2; lv >= 0; lv--) {
      if (k < ROAD_K[lv]) continue;
      var list = R.lv[lv], cells = R.cells[lv], mark = R.mark[lv], st = ++R.stamp, any = false;
      c.beginPath();
      for (var cy = cy0; cy <= cy1; cy++) for (var cx = cx0; cx <= cx1; cx++) {
        var cell = cells[cy * R.nx + cx];
        if (!cell) continue;
        for (var i = 0; i < cell.length; i++) {
          var id = cell[i];
          if (mark[id] === st) continue;
          mark[id] = st;
          var L = list[id], b = L.b;
          if (b[2] < x0 - m || b[0] > x1 + m || b[3] < y0 - m || b[1] > y1 + m) continue;
          var p = L.p;
          c.moveTo(ox + p[0] * k, oy + p[1] * k);
          for (var j = 2; j < p.length; j += 2) c.lineTo(ox + p[j] * k, oy + p[j + 1] * k);
          any = true;
        }
      }
      if (!any) continue;
      var w = ROAD_W[lv] * f;
      c.lineWidth = w + 1.8; c.strokeStyle = 'rgba(0,0,0,.4)'; c.stroke();
      c.lineWidth = w; c.strokeStyle = lv === 2 ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.92)'; c.stroke();
    }
    c.restore();
  }
  function drawMap(c, k, ox, oy, dpr, x0, y0, x1, y1, z, request, roads) {
    c.save();
    clipWard(c, k, ox, oy, dpr);
    c.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in c) c.imageSmoothingQuality = 'high';
    drawPhoto(c, k, ox, oy, dpr, x0, y0, x1, y1, z, request);
    if (roads) drawRoads(c, k, ox, oy, dpr, x0, y0, x1, y1);
    c.restore();
    drawLines(c, k, ox, oy, dpr, x0, y0, x1, y1);
  }
  function render() {
    raf = 0;
    if (!ready) return;
    var v = S.view, d = S.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, cv.width, cv.height);
    var x0 = -v.tx / v.s, y0 = -v.ty / v.s, x1 = (S.cw - v.tx) / v.s, y1 = (S.ch - v.ty) / v.s;
    drawMap(ctx, v.s, v.tx, v.ty, d, x0, y0, x1, y1, viewZoom(v.s, d), true, true);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var map = function (x, y) { return [v.tx + x * v.s, v.ty + y * v.s]; };
    for (var i = S.routes.length - 1; i >= 0; i--) {
      var r = S.routes[i];
      if (S.shown[r.id]) drawRoute(ctx, r, PAL[(r.c || 0) % PAL.length], map, 1, false);
    }
    if (S.rec) drawRoute(ctx, S.rec, REC_COLOR, map, 1, true);
    if (S.pinsOn) drawPins(ctx);
    drawMemos(ctx);
    drawLocation(ctx);
    if (S.pinsOn && S.selPin >= 0) drawPinLabel(ctx, PINS[S.selPin]);
  }

  /* ---------- status ---------- */
  function setStatus(html, warn) {
    elStatus.innerHTML = html;
    elStatus.classList.toggle('izm-warn', !!warn);
  }
  function updateStatus() {
    if (S.corrMode || S.memoMode) { elTop.hidden = true; return; }
    elTop.hidden = false;
    if (!ready) return setStatus('地図を読み込み中…', false);
    if (S.gpsErr && !S.fix) return setStatus(esc(S.gpsErr), true);
    if (!S.gpsOn) return setStatus('「現在地へ」を押すと位置情報を使います', false);
    if (!S.fix) return setStatus('現在地を取得中…', false);
    if (Date.now() - S.lastFixAt > 30000) return setStatus('位置情報の更新が止まっています', true);
    if (S.outside) return setStatus(AREA_NAME + 'の外にいます（境界まで' + fmtAway(S.outDist) + '）', true);
    setStatus((S.district ? '<b>' + esc(S.district) + '</b>　' : '') + '誤差 ±' + Math.max(1, Math.round(S.fix.acc)) + ' m', false);
  }
  function updateHud() {
    if (!S.rec) return;
    elHudTxt.textContent = '記録中　' + fmtDist(S.rec.dist) + '　' + fmtClock(Date.now() - S.rec.start);
  }
  function updateButtons() {
    btn.locate.classList.toggle('izm-on', S.follow);
    btn.fix.classList.toggle('izm-on', S.corrMode);
    btn.list.classList.toggle('izm-on', S.sheet);
    btn.pins.classList.toggle('izm-on', S.pinsOn);
    btn.memo.classList.toggle('izm-on', S.memoMode);
    btn.roads.classList.toggle('izm-on', S.roadsOn);
    elOsm.hidden = !S.roadsOn;
    elLegend.hidden = !S.pinsOn || !PINS.length;
    q('.izm-badge').hidden = !G || Math.sqrt(S.corr.dx * S.corr.dx + S.corr.dy * S.corr.dy) / unitsPerMeter() < 0.5;
    if (S.rec) { btn.rec.classList.add('izm-recon'); btn.rec.innerHTML = ICON.stop + '<span>停止</span>'; }
    else { btn.rec.classList.remove('izm-recon'); btn.rec.innerHTML = ICON.rec + '<span>記録開始</span>'; }
    btn.full.innerHTML = S.fs ? ICON.unfull + '<span>戻る</span>' : ICON.full + '<span>全画面</span>';
    elHud.hidden = !S.rec;
    updateHud();
  }
  var toastT = 0;
  function toast(msg, ms) {
    elToast.textContent = msg;
    elToast.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(function () { elToast.hidden = true; }, ms || 3200);
  }
  function showError(msg) {
    var e = document.createElement('div');
    e.className = 'izm-err'; e.textContent = msg;
    root.appendChild(e);
  }
  setInterval(function () { updateStatus(); if (S.fix) draw(); }, 5000);

  /* ---------- GPS ---------- */
  function startGPS() {
    if (S.gpsOn) return true;
    if (!navigator.geolocation) { toast('このブラウザは位置情報に対応していません'); return false; }
    if (window.isSecureContext === false) { toast('位置情報は https のページでだけ使えます'); return false; }
    S.gpsOn = true; S.gpsErr = '';
    watchGPS();
    updateStatus();
    return true;
  }
  function watchGPS() {
    if (S.watchId != null) navigator.geolocation.clearWatch(S.watchId);
    S.watchId = navigator.geolocation.watchPosition(onPos, onPosErr, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
  }
  function stopGPS() {
    if (S.watchId != null) navigator.geolocation.clearWatch(S.watchId);
    S.watchId = null; S.gpsOn = false;
  }
  function onPos(pos) {
    var c = pos.coords, now = Date.now();
    var gap = S.lastFixAt ? now - S.lastFixAt : 0;
    S.lastFixAt = now;
    S.gpsErr = '';
    S.fix = {
      lat: c.latitude, lon: c.longitude, acc: c.accuracy || 0,
      heading: (typeof c.heading === 'number' && isFinite(c.heading)) ? c.heading : null,
      speed: (typeof c.speed === 'number' && isFinite(c.speed)) ? c.speed : null,
      t: now
    };
    if (!ready) return;
    refreshPlace();
    if (S.rec) addPoint(S.fix, gap);
    if (S.pendingCenter) {
      S.pendingCenter = false;
      S.follow = true;
      followNow(true);
      if (S.outside) toast(AREA_NAME + 'の外にいます（境界まで' + fmtAway(S.outDist) + '）', 4000);
      updateButtons();
    }
    if (S.follow) followNow();
    updateStatus();
    draw();
  }
  function onPosErr(err) {
    if (err.code === 1) {
      S.gpsErr = '位置情報が許可されていません';
      stopGPS();
      toast('位置情報の利用が許可されていません。ブラウザの設定で、このサイトの位置情報を「許可」にしてください', 6000);
    } else if (err.code === 2) S.gpsErr = '現在地を取得できません';
    else S.gpsErr = '現在地の取得に時間がかかっています';
    updateStatus();
  }

  /* ---------- compass ---------- */
  function screenAngle() {
    var o = window.screen && screen.orientation;
    if (o && typeof o.angle === 'number') return o.angle;
    return typeof window.orientation === 'number' ? window.orientation : 0;
  }
  function tiltHeading(a, b, g, scr) {
    a *= DEG; b *= DEG; g *= DEG;
    var t = scr * DEG, fx = Math.sin(t), fy = Math.cos(t), fz = -1;
    var ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cg = Math.cos(g), sg = Math.sin(g);
    var p = cg * fx + sg * fz, r = -sg * fx + cg * fz;
    var q2 = cb * fy - sb * r;
    return Math.atan2(ca * p - sa * q2, sa * p + ca * q2) / DEG;
  }
  function onOri(e) {
    var h;
    if (typeof e.webkitCompassHeading === 'number' && e.webkitCompassHeading >= 0) {
      h = e.webkitCompassHeading + screenAngle();
    } else if ((e.absolute === true || e.type === 'deviceorientationabsolute') && e.alpha != null) {
      h = tiltHeading(e.alpha, e.beta || 0, e.gamma || 0, screenAngle());
    } else return;
    h += DECLINATION;
    var rad = h * DEG, sx = Math.sin(rad), sy = Math.cos(rad);
    if (S.heading == null || Date.now() - S.lastOriAt > 1500) { S.hx = sx; S.hy = sy; }
    else { S.hx += (sx - S.hx) * 0.25; S.hy += (sy - S.hy) * 0.25; }
    S.heading = (Math.atan2(S.hx, S.hy) / DEG + 360) % 360;
    S.lastOriAt = Date.now();
    if (S.fix) draw();
  }
  function listenOri() {
    if (S.oriOn) return;
    S.oriOn = true;
    if ('ondeviceorientationabsolute' in window) window.addEventListener('deviceorientationabsolute', onOri, true);
    window.addEventListener('deviceorientation', onOri, true);
  }
  function enableOrientation() {
    var DOE = window.DeviceOrientationEvent;
    if (S.oriOn || !DOE) return;
    if (typeof DOE.requestPermission === 'function') {
      if (S.oriAsked) return;
      S.oriAsked = true;
      DOE.requestPermission().then(function (res) {
        if (res === 'granted') listenOri();
        else toast('方位の利用が許可されていないため、向きは表示されません', 4500);
      }).catch(function () { S.oriAsked = false; });
    } else listenOri();
  }

  /* ---------- wake lock ---------- */
  function requestWake() {
    if (!S.rec || S.wake || !navigator.wakeLock || document.visibilityState !== 'visible') return;
    navigator.wakeLock.request('screen').then(function (w) {
      S.wake = w;
      w.addEventListener('release', function () { if (S.wake === w) S.wake = null; });
      if (!S.rec) releaseWake();
    }).catch(function () {});
  }
  function releaseWake() {
    var w = S.wake; S.wake = null;
    if (w) w.release().catch(function () {});
  }

  /* ---------- recording ---------- */
  var saveT = 0;
  function saveCurrent() { if (S.rec) sset('current', S.rec); }
  function saveCurrentSoon() {
    if (saveT) return;
    saveT = setTimeout(function () { saveT = 0; saveCurrent(); }, 3000);
  }
  function addPoint(f, gap) {
    var r = S.rec;
    if (!r || f.acc > 60) return;
    var t = Math.max(0, Math.round((f.t - r.start) / 1000));
    var segs = r.segs, sg = segs[segs.length - 1];
    if (!sg || ((S.newSeg || gap > 60000) && sg.length)) {
      sg = []; segs.push(sg);
      if (r._w) r._w.push([]);
    }
    S.newSeg = false;
    var last = sg[sg.length - 1];
    if (last) {
      var dd = hav(last[0], last[1], f.lat, f.lon);
      if (dd < Math.max(3, f.acc * 0.5)) return;
      r.dist += dd;
    }
    sg.push([r6(f.lat), r6(f.lon), t, Math.round(f.acc)]);
    if (r._w) r._w[r._w.length - 1].push(rawW(f.lat, f.lon));
    saveCurrentSoon();
    updateHud();
  }
  function countPts(r) { var n = 0; r.segs.forEach(function (s) { n += s.length; }); return n; }
  function lastPointTime(r) {
    for (var i = r.segs.length - 1; i >= 0; i--) if (r.segs[i].length) return r.start + r.segs[i][r.segs[i].length - 1][2] * 1000;
    return r.start;
  }
  function startRec() {
    if (!startGPS()) return;
    enableOrientation();
    var now = Date.now();
    S.rec = { v: 1, id: 'r' + now, start: now, end: null, dist: 0, segs: [[]] };
    S.newSeg = false;
    if (S.fix && now - S.lastFixAt < 15000) addPoint({ lat: S.fix.lat, lon: S.fix.lon, acc: S.fix.acc, t: now }, 0);
    saveCurrent();
    if (!S.recTimer) S.recTimer = setInterval(updateHud, 1000);
    requestWake();
    updateButtons();
    toast('記録を開始しました');
    draw();
  }
  function stopRec(endAt) {
    var r = S.rec;
    if (!r) return;
    clearTimeout(saveT); saveT = 0;
    S.rec = null;
    sdel('current');
    clearInterval(S.recTimer); S.recTimer = null;
    releaseWake();
    r.end = endAt || Date.now();
    r.segs = r.segs.filter(function (s) { return s.length; });
    delete r._w; delete r._b;
    updateButtons();
    if (countPts(r) < 2) { toast('移動が記録されなかったため、保存しませんでした'); draw(); return; }
    var ci = sget('cidx', 0);
    r.c = ci % PAL.length;
    sset('cidx', ci + 1);
    S.routes.unshift(r);
    S.shown[r.id] = true;
    if (sset('routes', S.routes)) toast('記録を保存しました（' + fmtDist(r.dist) + '）');
    else toast('保存領域がいっぱいのため、ブラウザに保存できませんでした。記録一覧から画像かGPXで書き出してください', 7000);
    sset('shown', S.shown);
    renderList();
    draw();
  }

  /* ---------- resume ---------- */
  function checkResume() {
    var cur = sget('current', null);
    if (!cur || !Array.isArray(cur.segs) || typeof cur.start !== 'number') return;
    elDialog.innerHTML =
      '<div class="izm-card"><p><b>前回の記録が終わっていません</b><br>' +
      '<span class="izm-sub">開始：' + fmtDay(cur.start) + ' ' + hhmm(cur.start) + '　距離：' + fmtDist(cur.dist || 0) + '</span></p>' +
      '<div class="izm-row"><button type="button" class="izm-btn" data-act="resave">保存して終わる</button>' +
      '<button type="button" class="izm-btn izm-pri" data-act="resume">続きを記録</button></div></div>';
    elDialog.hidden = false;
    elDialog._cur = cur;
  }
  function resumeRec(save) {
    var cur = elDialog._cur;
    elDialog.hidden = true; elDialog._cur = null;
    if (!cur) return;
    cur.dist = cur.dist || 0;
    S.rec = cur;
    if (save) { stopRec(lastPointTime(cur)); return; }
    S.newSeg = true;
    startGPS();
    enableOrientation();
    if (!S.recTimer) S.recTimer = setInterval(updateHud, 1000);
    requestWake();
    updateButtons();
    toast('記録を再開しました');
    draw();
  }

  /* ---------- correction ---------- */
  function corrMeters() { return Math.sqrt(S.corr.dx * S.corr.dx + S.corr.dy * S.corr.dy) / unitsPerMeter(); }
  function openCorr() {
    if (!S.fix) {
      onLocate();
      toast('現在地を取得してから、もう一度「補正」を押してください', 4500);
      return;
    }
    closeMemoMode();
    S.corrMode = true; S.follow = false;
    var m = corrMeters();
    elBanner.innerHTML =
      '<div><b>位置の補正</b>　今いる場所を地図上でタップしてください</div>' +
      (m >= 0.5 ? '<div class="izm-sub">現在の補正：約' + Math.round(m) + ' m</div>' : '') +
      '<div class="izm-row"><button type="button" class="izm-btn" data-act="corrcancel">やめる</button>' +
      (m >= 0.5 ? '<button type="button" class="izm-btn izm-danger" data-act="corrreset">補正を解除</button>' : '') + '</div>';
    elBanner.hidden = false;
    updateStatus(); updateButtons();
  }
  function closeCorr() {
    S.corrMode = false; elBanner.hidden = true;
    updateStatus(); updateButtons();
  }
  function applyCorr(p) {
    var v = S.view, ix = (p.x - v.tx) / v.s, iy = (p.y - v.ty) / v.s;
    if (!insideWard(ix, iy)) { toast(AREA_NAME + 'の範囲内をタップしてください'); return; }
    var raw = rawW(S.fix.lat, S.fix.lon);
    S.corr = { dx: ix - raw[0], dy: iy - raw[1] };
    sset('corr', S.corr);
    closeCorr();
    refreshPlace();
    updateStatus(); updateButtons();
    toast('補正しました（約' + Math.round(corrMeters()) + ' m）');
    draw();
  }
  function resetCorr() {
    S.corr = { dx: 0, dy: 0 };
    sset('corr', S.corr);
    closeCorr();
    refreshPlace();
    updateStatus(); updateButtons();
    toast('補正を解除しました');
    draw();
  }

  /* ---------- memo pins (このブラウザの中だけに保存) ---------- */
  var SAVE_FULL = '保存領域がいっぱいのため、ブラウザに保存できませんでした。「記録一覧」の「まとめて保存」で書き出してください';
  function cleanMemos(a) {
    if (!Array.isArray(a)) return [];
    return a.filter(function (m) {
      return m && typeof m.id === 'string' && typeof m.text === 'string' &&
        typeof m.lat === 'number' && typeof m.lon === 'number' && isFinite(m.lat) && isFinite(m.lon);
    });
  }
  function loadMemos() { S.memos = cleanMemos(sget('memos', [])); }
  function findMemo(id) { for (var i = 0; i < S.memos.length; i++) if (S.memos[i].id === id) return S.memos[i]; return null; }
  function newMemoId() {
    var id;
    do id = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); while (findMemo(id));
    return id;
  }
  function commitMemos(change) {
    change(S.memos);
    S.memos.sort(function (a, b) { return (a.t || 0) - (b.t || 0); });
    return sset('memos', S.memos);
  }
  function cleanText(s) {
    return String(s == null ? '' : s).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/^\s+|\s+$/g, '');
  }
  function placeName(x, y) { return insideWard(x, y) ? (districtAt(x, y) || AREA_NAME) : AREA_NAME + 'の外'; }
  function curW() {
    if (!S.fix || !ready) {
      onLocate();
      toast('現在地を取得しています。取得できたら、もう一度「今いる場所に置く」を押してください', 5000);
      return null;
    }
    return toW(S.fix.lat, S.fix.lon);
  }
  function openMemoMode() {
    if (!ready) return;
    if (S.corrMode) closeCorr();
    if (S.sheet) closeSheet();
    S.memoMode = true; S.follow = false; S.selPin = -1;
    elBanner.innerHTML =
      '<div><b>メモを置く</b>　メモを置く場所を地図上でタップしてください</div>' +
      '<div class="izm-row"><button type="button" class="izm-btn" data-act="mcancel">やめる</button>' +
      '<button type="button" class="izm-btn izm-pri" data-act="mcur">今いる場所に置く</button></div>';
    elBanner.hidden = false;
    updateStatus(); updateButtons(); draw();
  }
  function closeMemoMode() {
    if (!S.memoMode) return;
    S.memoMode = false; elBanner.hidden = true;
    updateStatus(); updateButtons();
  }
  var memoDelT = 0, memoScroll = [0, 0], ghostUntil = 0;
  function memoHead(title, place) { return '<div class="izm-mhead"><b>' + title + '</b><span class="izm-sub">' + esc(place) + '</span></div>'; }
  function swatchSvg(fill) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-4.4L12 20.6l-2.6-4.1H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z" fill="' + fill +
      '" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.6 8.2h8.8M7.6 12h5.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>';
  }
  function colorRow(sel) {
    return '<div class="izm-mcol" role="radiogroup" aria-label="ピンの色">' + MEMO_COLORS.map(function (o) {
      return '<button type="button" class="izm-mcb' + (o.k === sel ? ' izm-on' : '') + '" data-act="mcol" data-c="' + o.k + '" role="radio" aria-checked="' + (o.k === sel) + '">' +
        swatchSvg(o.fill) + '<span>' + o.name + '</span></button>';
    }).join('') + '</div>';
  }
  function pickColor(k) {
    var d = S.memoDlg;
    if (!d || (d.mode !== 'new' && d.mode !== 'edit')) return;
    d.color = memoColor(k).k;
    var sws = elDialog.querySelectorAll('.izm-mcb');
    for (var i = 0; i < sws.length; i++) {
      var on = sws[i].getAttribute('data-c') === d.color;
      sws[i].classList.toggle('izm-on', on);
      sws[i].setAttribute('aria-checked', on ? 'true' : 'false');
    }
    var card = elDialog.querySelector('.izm-mcard');
    if (card) card.style.borderColor = memoColor(d.color).fill;
    draw();
  }
  function showMemoCard(html, value, color) {
    clearTimeout(memoDelT); memoDelT = 0;
    elDialog.innerHTML = '<div class="izm-card izm-mcard" style="border-color:' + memoColor(color).fill + '">' + html + '</div>';
    elDialog.classList.add('izm-dtop');
    elDialog.classList.remove('izm-dbot');
    elDialog.hidden = false;
    var ta = elDialog.querySelector('.izm-ta');
    if (ta) {
      if (value != null) ta.value = value;
      memoScroll = [window.pageXOffset || 0, window.pageYOffset || 0];
      ta.addEventListener('blur', function () {
        if (S.fs) setTimeout(function () { if (S.fs) window.scrollTo(memoScroll[0], memoScroll[1]); }, 80);
      });
      try { ta.focus(); var n = ta.value.length; ta.setSelectionRange(n, n); } catch (e) {}
    }
    draw();
  }
  function closeMemoDlg() {
    if (!S.memoDlg) return;
    S.memoDlg = null;
    clearTimeout(memoDelT); memoDelT = 0;
    var ta = elDialog.querySelector('.izm-ta');
    if (ta) { try { ta.blur(); } catch (e) {} }
    elDialog.hidden = true; elDialog.innerHTML = ''; elDialog.classList.remove('izm-dtop'); elDialog.classList.remove('izm-dbot');
    resize(false);
    draw();
  }
  function openMemoNew(x, y, cur) {
    closeMemoMode();
    S.memoDlg = { mode: 'new', x: x, y: y, cur: !!cur, color: MEMO_COLORS[0].k };
    var place = cur ? '今いる場所（' + placeName(x, y) + '）' : placeName(x, y);
    showMemoCard(
      memoHead('メモを置く', place) + colorRow(S.memoDlg.color) +
      '<textarea class="izm-ta" maxlength="2000" placeholder="メモを入力"></textarea>' +
      '<div class="izm-row">' +
      (cur ? '' : '<button type="button" class="izm-btn" data-act="mhere">今いる場所に置く</button>') +
      '<span class="izm-mgrp"><button type="button" class="izm-btn" data-act="mclose">やめる</button>' +
      '<button type="button" class="izm-btn izm-pri" data-act="msave">ここに置く</button></span></div>', null, S.memoDlg.color);
  }
  /* put the memo card at the bottom when it would hide the tapped pin */
  function placeMemoCard(p) {
    var card = elDialog.querySelector('.izm-mcard');
    elDialog.classList.remove('izm-dbot');
    if (!card || !p) return;
    var sy = S.view.ty + p[1] * S.view.s, h = card.offsetHeight;
    if (sy - 34 < 64 + h && sy < S.ch - 12 - h - 6) elDialog.classList.add('izm-dbot');
  }
  function openMemoView(m) {
    closeMemoMode();
    S.selPin = -1;
    S.memoDlg = { mode: 'view', id: m.id };
    var w = memoW(m), t = m.t || Date.now();
    showMemoCard(
      memoHead('メモ', placeName(w[0], w[1]) + '・' + fmtDay(t, new Date(t).getFullYear() !== new Date().getFullYear()) + ' ' + hhmm(t)) +
      '<div class="izm-mtext">' + esc(m.text) + '</div>' +
      '<div class="izm-row"><button type="button" class="izm-btn izm-danger" data-act="mdel">削除</button>' +
      '<button type="button" class="izm-btn" data-act="medit">書き直し</button>' +
      '<button type="button" class="izm-btn izm-pri" data-act="mclose">閉じる</button></div>', null, m.c);
    placeMemoCard(w);
  }
  function openMemoEdit(m) {
    var col = memoColor(m.c).k;
    S.memoDlg = { mode: 'edit', id: m.id, color: col, keep: { id: m.id, lat: m.lat, lon: m.lon, t: m.t } };
    var w = memoW(m);
    showMemoCard(
      memoHead('メモを書き直す', placeName(w[0], w[1])) + colorRow(col) +
      '<textarea class="izm-ta" maxlength="2000"></textarea>' +
      '<div class="izm-row"><button type="button" class="izm-btn" data-act="mclose">やめる</button>' +
      '<button type="button" class="izm-btn izm-pri" data-act="msave">保存</button></div>', m.text, col);
  }
  function saveMemo(atCurrent) {
    var d = S.memoDlg, ta = elDialog.querySelector('.izm-ta');
    if (!d || !ta) return;
    var text = cleanText(ta.value);
    if (!text) { toast('メモを入力してください'); try { ta.focus(); } catch (e) {} return; }
    var now = Date.now(), ok;
    if (d.mode === 'new') {
      var x = d.x, y = d.y;
      if (atCurrent) { var p = curW(); if (!p) return; x = p[0]; y = p[1]; }
      var ll = toLL(x, y), m = { id: newMemoId(), lat: ll[0], lon: ll[1], text: text, t: now, u: now, c: memoColor(d.color).k };
      ok = commitMemos(function (list) { list.push(m); });
      closeMemoDlg();
      toast(ok ? (atCurrent ? '今いる場所にメモを置きました' : 'メモを置きました') : SAVE_FULL, ok ? 2200 : 7000);
    } else if (d.mode === 'edit') {
      var keep = d.keep, col = memoColor(d.color).k;
      ok = commitMemos(function (list) {
        for (var i = 0; i < list.length; i++) if (list[i].id === keep.id) { list[i].text = text; list[i].c = col; list[i].u = now; return; }
        list.push({ id: keep.id, lat: keep.lat, lon: keep.lon, text: text, t: keep.t || now, u: now, c: col });
      });
      closeMemoDlg();
      toast(ok ? 'メモを書き直しました' : SAVE_FULL, ok ? 2200 : 7000);
    }
  }
  function askDeleteMemo() {
    var d = S.memoDlg;
    if (!d || d.mode !== 'view') return;
    if (memoDelT) {
      var id = d.id;
      commitMemos(function (list) { for (var i = list.length - 1; i >= 0; i--) if (list[i].id === id) list.splice(i, 1); });
      closeMemoDlg();
      toast('メモを削除しました');
      return;
    }
    var b = elDialog.querySelector('[data-act=mdel]');
    if (b) { b.textContent = '削除する？'; b.classList.add('izm-ask'); }
    memoDelT = setTimeout(function () {
      memoDelT = 0;
      var b2 = elDialog.querySelector('[data-act=mdel]');
      if (b2) { b2.textContent = '削除'; b2.classList.remove('izm-ask'); }
    }, 3500);
  }
  function memoAct(act, b) {
    var d = S.memoDlg, m;
    switch (act) {
      case 'memo': if (S.memoMode) closeMemoMode(); else openMemoMode(); break;
      case 'mcol': pickColor(b.getAttribute('data-c')); break;
      case 'mcancel': closeMemoMode(); break;
      case 'mcur': m = curW(); if (m) openMemoNew(m[0], m[1], true); break;
      case 'msave': saveMemo(false); break;
      case 'mhere': saveMemo(true); break;
      case 'medit': m = d && findMemo(d.id); if (m) openMemoEdit(m); break;
      case 'mdel': askDeleteMemo(); break;
      case 'mclose':
        m = d && d.mode === 'edit' ? findMemo(d.id) : null;
        if (m) openMemoView(m); else closeMemoDlg();
        break;
      default: return false;
    }
    return true;
  }

  /* ---------- route list ---------- */
  function renderList() {
    if (!S.routes.length) { elList.innerHTML = '<div class="izm-empty">保存した記録はありません<br>書き出したGPXファイルがあれば、「GPXから復元」で記録とメモを戻せます</div>'; return; }
    var yr = new Date().getFullYear(), h = '';
    S.routes.forEach(function (r) {
      var on = !!S.shown[r.id], col = PAL[(r.c || 0) % PAL.length];
      var title = fmtDay(r.start, new Date(r.start).getFullYear() !== yr) + ' ' + hhmm(r.start) + '〜' + hhmm(r.end || r.start);
      h += '<div class="izm-item" data-id="' + esc(r.id) + '">' +
        '<button type="button" class="izm-item-head" data-act="view"><span class="izm-sw" style="background:' + col + '"></span>' +
        '<span><span class="izm-ttl">' + esc(title) + '</span><br><span class="izm-sub">' + fmtDist(r.dist || 0) + '・' + fmtDurJa((r.end || r.start) - r.start) + '</span></span>' +
        '<span class="izm-go">地図で見る ›</span></button>' +
        '<div class="izm-acts">' +
        '<button type="button" class="izm-btn' + (on ? ' izm-sel' : '') + '" data-act="toggle">' + (on ? '表示中' : '表示') + '</button>' +
        '<button type="button" class="izm-btn" data-act="png">画像で保存</button>' +
        '<button type="button" class="izm-btn" data-act="gpx">GPXで保存</button>' +
        '<button type="button" class="izm-btn izm-danger" data-act="del">削除</button>' +
        '</div></div>';
    });
    elList.innerHTML = h;
  }
  function findRoute(id) { for (var i = 0; i < S.routes.length; i++) if (S.routes[i].id === id) return S.routes[i]; return null; }
  function openSheet() { closeMemoMode(); S.sheet = true; renderList(); elSheet.hidden = false; root.classList.add('izm-sheet-open'); updateButtons(); }
  function closeSheet() { S.sheet = false; elSheet.hidden = true; root.classList.remove('izm-sheet-open'); updateButtons(); }
  function viewRoute(r) {
    if (!ready) return;
    var b = routeBox(r);
    if (b[0] > b[2]) return;
    S.shown[r.id] = true; sset('shown', S.shown);
    closeSheet();
    S.follow = false;
    var v = S.view, lim = scaleLimits(), w = Math.max(b[2] - b[0], 80), hgt = Math.max(b[3] - b[1], 80);
    v.s = Math.min(Math.max(Math.min((S.cw - 60) / w, (S.ch - TOP - BOTTOM - 40) / hgt), lim[0]), 1.6);
    v.tx = S.cw / 2 - (b[0] + b[2]) / 2 * v.s;
    v.ty = centerY() - (b[1] + b[3]) / 2 * v.s;
    v.touched = true;
    updateButtons(); draw();
  }
  var delAsk = null;
  function askDelete(r) {
    if (delAsk && delAsk.id === r.id) {
      clearTimeout(delAsk.t); delAsk = null;
      S.routes = S.routes.filter(function (x) { return x.id !== r.id; });
      delete S.shown[r.id];
      sset('routes', S.routes); sset('shown', S.shown);
      renderList(); draw();
      toast('記録を削除しました');
      return;
    }
    if (delAsk) clearTimeout(delAsk.t);
    renderList();
    var nb = elList.querySelector('.izm-item[data-id="' + r.id + '"] [data-act=del]');
    if (nb) { nb.textContent = '削除する？'; nb.classList.add('izm-ask'); }
    delAsk = { id: r.id, t: setTimeout(function () { delAsk = null; renderList(); }, 3500) };
  }

  /* ---------- export ---------- */
  function exportPlan(r) {
    var rb = routeBox(r), pad = 120;
    var x0 = rb[0] - pad, y0 = rb[1] - pad, x1 = rb[2] + pad, y1 = rb[3] + pad;
    var k = Math.min(1.5, 2200 / Math.max(x1 - x0, y1 - y0)), head = 124;
    var W = Math.max(900, Math.round((x1 - x0) * k)), H = Math.round((y1 - y0) * k);
    var ox = (W - (x1 - x0) * k) / 2;
    var P = { k: k, head: head, W: W, H: H, oxw: ox - x0 * k, oyw: head - y0 * k };
    P.vx0 = -P.oxw / k; P.vx1 = (W - P.oxw) / k; P.vy0 = y0; P.vy1 = y1;
    P.z = viewZoom(k, 1);
    while ((P.list = tilesIn(P.z, P.vx0, P.vy0, P.vx1, P.vy1)).length > 160 && P.z > TZ_MIN) P.z--;
    return P;
  }
  function exportCanvas(r, withMap, P) {
    var k = P.k, W = P.W, head = P.head;
    var c = document.createElement('canvas'); c.width = W; c.height = P.H + head;
    var x = c.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height);
    if (withMap) drawMap(x, k, P.oxw, P.oyw, 1, P.vx0, P.vy0, P.vx1, P.vy1, P.z, false);
    x.setTransform(1, 0, 0, 1, 0, 0);
    drawRoute(x, r, PAL[(r.c || 0) % PAL.length], function (ix, iy) { return [P.oxw + ix * k, P.oyw + iy * k]; }, 1.6, false);
    x.fillStyle = 'rgba(0,0,0,.72)'; x.fillRect(0, 0, W, head);
    x.textBaseline = 'alphabetic';
    x.fillStyle = '#f3f6fb'; x.font = '700 40px ' + FONT;
    x.fillText(AREA_NAME + '　' + fmtDay(r.start, true), 36, 58);
    x.fillStyle = '#a9b4c8'; x.font = '500 30px ' + FONT;
    x.fillText(hhmm(r.start) + '〜' + hhmm(r.end || r.start) + '　' + fmtDist(r.dist || 0) + '　' + fmtDurJa((r.end || r.start) - r.start), 36, 102);
    return c;
  }
  function dataUrlToBlob(u) {
    var i = u.indexOf(','), bin = atob(u.slice(i + 1)), n = bin.length, a = new Uint8Array(n);
    for (var k = 0; k < n; k++) a[k] = bin.charCodeAt(k);
    return new Blob([a], { type: u.slice(5, u.indexOf(';')) });
  }
  function iso(ms) { return new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z'); }
  var GPX_NS = 'https://amefuto8855-max.github.io/itabashi-map/gpx/1';
  function routeName(r) { return AREA_NAME + ' ' + fmtDay(r.start, true) + ' ' + hhmm(r.start); }
  function trkXml(r, out) {
    out.push('<trk><name>' + esc(routeName(r)) + '</name>');
    out.push('<extensions><izm:start>' + iso(r.start) + '</izm:start><izm:end>' + iso(r.end || r.start) + '</izm:end></extensions>');
    r.segs.forEach(function (sg) {
      if (!sg.length) return;
      out.push('<trkseg>');
      sg.forEach(function (p) {
        out.push('<trkpt lat="' + p[0].toFixed(6) + '" lon="' + p[1].toFixed(6) + '"><time>' + iso(r.start + p[2] * 1000) + '</time></trkpt>');
      });
      out.push('</trkseg>');
    });
    out.push('</trk>');
  }
  function wptXml(m, out) {
    var first = Array.from ? Array.from(m.text.split('\n')[0]) : m.text.split('\n')[0].split('');
    var name = first.length > 40 ? first.slice(0, 40).join('') + '…' : first.join('');
    out.push('<wpt lat="' + m.lat.toFixed(6) + '" lon="' + m.lon.toFixed(6) + '"><time>' + iso(m.t || Date.now()) + '</time>' +
      '<name>' + esc(name) + '</name><desc>' + esc(m.text) + '</desc><type>memo</type>' +
      '<extensions><izm:id>' + esc(m.id) + '</izm:id><izm:updated>' + iso(m.u || m.t || Date.now()) + '</izm:updated>' +
      '<izm:color>' + memoColor(m.c).k + '</izm:color></extensions></wpt>');
  }
  function buildGpx(list, title, memos) {
    var out = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<gpx version="1.1" creator="itabashi map" xmlns="http://www.topografix.com/GPX/1/1" xmlns:izm="' + GPX_NS + '">',
      '<metadata><name>' + esc(title) + '</name><time>' + iso(Date.now()) + '</time></metadata>'
    ];
    (memos || []).forEach(function (m) { wptXml(m, out); });
    list.forEach(function (r) { trkXml(r, out); });
    out.push('</gpx>');
    return out.join('\n');
  }

  /* ---------- restore from GPX ---------- */
  function gpxTime(el) {
    if (!el) return null;
    var t = Date.parse(String(el.textContent || '').trim());
    return isFinite(t) ? t : null;
  }
  function firstTag(el, name) { var l = el.getElementsByTagName(name); return l.length ? l[0] : null; }
  function extEl(el, name) {
    var l = el.getElementsByTagNameNS ? el.getElementsByTagNameNS(GPX_NS, name) : [];
    if (!l.length) l = el.getElementsByTagName('izm:' + name);
    return l.length ? l[0] : null;
  }
  function extTime(el, name) { return gpxTime(extEl(el, name)); }
  function parseWpts(doc) {
    var list = doc.getElementsByTagName('wpt'), out = [], now = Date.now();
    for (var i = 0; i < list.length; i++) {
      var w = list[i], la = parseFloat(w.getAttribute('lat')), lo = parseFloat(w.getAttribute('lon'));
      if (!isFinite(la) || !isFinite(lo) || Math.abs(la) > 90 || Math.abs(lo) > 180) continue;
      var text = '', tags = ['desc', 'cmt', 'name'];
      for (var j = 0; j < tags.length && !text; j++) { var el = firstTag(w, tags[j]); if (el) text = cleanText(el.textContent); }
      if (!text) continue;
      var t = gpxTime(firstTag(w, 'time')), u = extTime(w, 'updated'), idEl = extEl(w, 'id'), colEl = extEl(w, 'color');
      var id = idEl ? String(idEl.textContent || '').trim() : '';
      if (t == null) t = now;
      out.push({ id: /^m[0-9a-z]{1,40}$/.test(id) ? id : '', lat: r6(la), lon: r6(lo), text: text, t: t, u: u != null ? u : t,
        c: memoColor(colEl ? String(colEl.textContent || '').trim() : '').k });
    }
    return out;
  }
  function parseGpx(text) {
    var doc = new DOMParser().parseFromString(text, 'application/xml');
    if (!doc || doc.getElementsByTagName('parsererror').length) return null;
    var groups = [], i, j;
    var trks = doc.getElementsByTagName('trk');
    for (i = 0; i < trks.length; i++) {
      var segEls = trks[i].getElementsByTagName('trkseg'), segs = [];
      for (j = 0; j < segEls.length; j++) segs.push(segEls[j].getElementsByTagName('trkpt'));
      if (!segEls.length) segs.push(trks[i].getElementsByTagName('trkpt'));
      groups.push({ el: trks[i], segs: segs });
    }
    var rtes = doc.getElementsByTagName('rte');
    for (i = 0; i < rtes.length; i++) groups.push({ el: rtes[i], segs: [rtes[i].getElementsByTagName('rtept')] });
    var out = [];
    groups.forEach(function (g) {
      var pts = [], tFirst = null, tLast = null, n = 0;
      g.segs.forEach(function (list) {
        var sg = [];
        for (var k = 0; k < list.length; k++) {
          var el = list[k], la = parseFloat(el.getAttribute('lat')), lo = parseFloat(el.getAttribute('lon'));
          if (!isFinite(la) || !isFinite(lo) || Math.abs(la) > 90 || Math.abs(lo) > 180) continue;
          var tm = gpxTime(firstTag(el, 'time'));
          if (tm != null) { if (tFirst == null) tFirst = tm; tLast = tm; }
          sg.push([la, lo, tm]);
        }
        if (sg.length) { pts.push(sg); n += sg.length; }
      });
      if (n < 2) return;
      var start = extTime(g.el, 'start'), end = extTime(g.el, 'end');
      if (start == null) start = tFirst != null ? tFirst : Date.now();
      if (end == null) end = tLast != null ? tLast : start;
      var dist = 0;
      var segs = pts.map(function (sg) {
        var prev = null;
        return sg.map(function (p) {
          if (prev) dist += hav(prev[0], prev[1], p[0], p[1]);
          prev = p;
          return [r6(p[0]), r6(p[1]), p[2] != null ? Math.max(0, Math.round((p[2] - start) / 1000)) : 0, 0];
        });
      });
      out.push({ v: 1, id: 'r' + start, start: start, end: Math.max(end, start), dist: dist, segs: segs });
    });
    return { routes: out, memos: parseWpts(doc) };
  }
  function sameMemo(a, b) {
    if (b.id && a.id === b.id) return true;
    return Math.abs(a.lat - b.lat) < 2e-6 && Math.abs(a.lon - b.lon) < 2e-6 && a.text === b.text;
  }
  function edgePoints(r) {
    var f = null, l = null, n = 0;
    r.segs.forEach(function (sg) { if (sg.length) { if (!f) f = sg[0]; l = sg[sg.length - 1]; n += sg.length; } });
    return { f: f, l: l, n: n };
  }
  function sameRoute(a, b) {
    var x = edgePoints(a), y = edgePoints(b);
    if (!x.f || !y.f || x.n !== y.n) return false;
    function eq(p, q) { return Math.abs(p[0] - q[0]) < 2e-6 && Math.abs(p[1] - q[1]) < 2e-6; }
    return eq(x.f, y.f) && eq(x.l, y.l);
  }
  function importFiles(files) {
    var list = Array.prototype.slice.call(files || []);
    if (!list.length) return;
    var added = 0, dup = 0, bad = 0, madded = 0, mdup = 0, pending = list.length;
    toast('読み込んでいます…', 8000);
    list.forEach(function (f) {
      var fr = new FileReader();
      fr.onload = function () { handle(String(fr.result || '')); done(); };
      fr.onerror = function () { bad++; done(); };
      try { fr.readAsText(f); } catch (e) { bad++; done(); }
    });
    function handle(text) {
      var res = null;
      try { res = parseGpx(text); } catch (e) { res = null; }
      if (!res || (!res.routes.length && !res.memos.length)) { bad++; return; }
      res.memos.forEach(function (m) {
        for (var i = 0; i < S.memos.length; i++) if (sameMemo(S.memos[i], m)) { mdup++; return; }
        if (!m.id || findMemo(m.id)) m.id = newMemoId();
        S.memos.push(m);
        madded++;
      });
      res.routes.forEach(function (r) {
        for (var i = 0; i < S.routes.length; i++) if (sameRoute(S.routes[i], r)) { dup++; return; }
        while (findRoute(r.id)) r.id += 'x';
        var ci = sget('cidx', 0);
        r.c = ci % PAL.length;
        sset('cidx', ci + 1);
        S.routes.push(r);
        S.shown[r.id] = true;
        added++;
      });
    }
    function done() {
      if (--pending > 0) return;
      S.routes.sort(function (a, b) { return b.start - a.start; });
      var saved = added ? sset('routes', S.routes) : true;
      sset('shown', S.shown);
      if (madded && !commitMemos(function () {})) saved = false;
      renderList(); draw();
      var msg = '', skip = dup + mdup;
      if (added && madded) msg = '記録' + added + '件とメモ' + madded + '件を復元しました';
      else if (added) msg = added + '件の記録を復元しました';
      else if (madded) msg = madded + '件のメモを復元しました';
      if (msg) { if (skip) msg += '（復元済みの' + skip + '件は飛ばしました）'; }
      else if (dup && mdup) msg = 'どの記録もメモも復元済みです';
      else if (mdup) msg = 'どのメモも復元済みです';
      else if (dup) msg = 'どの記録も復元済みです';
      else msg = 'GPXファイルを読み込めませんでした';
      if (bad && (added || dup || madded || mdup)) msg += '。読めないファイルが' + bad + '件ありました';
      if (!saved) msg = '保存領域がいっぱいのため、ブラウザに保存できませんでした';
      toast(msg, 5000);
    }
  }
  function download(blob, name) {
    var u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = name; a.rel = 'noopener'; a.style.display = 'none';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(u); if (a.parentNode) a.parentNode.removeChild(a); }, 5000);
  }
  function saveFile(blob, name) {
    var file = null;
    try { file = new File([blob], name, { type: blob.type }); } catch (e) {}
    var coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    if (file && coarse && navigator.canShare && navigator.share) {
      var ok = false;
      try { ok = navigator.canShare({ files: [file] }); } catch (e) {}
      if (ok) {
        navigator.share({ files: [file] }).catch(function (e) { if (!e || e.name !== 'AbortError') download(blob, name); });
        return;
      }
    }
    download(blob, name);
  }
  function exportPng(r) {
    if (!ready) return;
    var P = exportPlan(r);
    toast('画像を作っています…', 20000);
    exportBusy++;
    Promise.all(P.list.map(function (t) {
      return new Promise(function (res) {
        var fin = false, tm = setTimeout(function () { if (!fin) { fin = true; res(); } }, 15000);
        loadTile(t[0], t[1], t[2], function () { if (!fin) { fin = true; clearTimeout(tm); res(); } });
      });
    })).then(function () {
      var name = '板橋区_' + fileStamp(r.start) + '.png', url;
      try { url = exportCanvas(r, true, P).toDataURL('image/png'); }
      catch (e) {
        try { url = exportCanvas(r, false, P).toDataURL('image/png'); toast('地図を入れられなかったため、ルートだけの画像にしました', 4500); }
        catch (e2) { exportBusy--; toast('画像を作れませんでした'); return; }
      }
      exportBusy--;
      elToast.hidden = true;
      saveFile(dataUrlToBlob(url), name);
    });
  }
  function exportGpx(r) {
    saveFile(new Blob([buildGpx([r], routeName(r))], { type: 'application/gpx+xml' }), '板橋区_' + fileStamp(r.start) + '.gpx');
  }
  function exportAllGpx() {
    if (!S.routes.length && !S.memos.length) { toast('保存した記録もメモもありません'); return; }
    var list = S.routes.slice().sort(function (a, b) { return a.start - b.start; });
    var memos = S.memos.slice().sort(function (a, b) { return (a.t || 0) - (b.t || 0); });
    saveFile(new Blob([buildGpx(list, AREA_NAME + ' 全記録', memos)], { type: 'application/gpx+xml' }), '板橋区_全記録_' + fileStamp(Date.now()) + '.gpx');
  }

  /* ---------- fullscreen ---------- */
  var home = null;
  function isStandalone() {
    if (window.navigator.standalone === true) return true;
    try { return matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches; } catch (e) { return false; }
  }
  function enterFs() {
    if (S.fs) return;
    S.fs = true;
    home = { parent: root.parentNode, next: root.nextSibling };
    document.body.appendChild(root);
    root.style.height = '';
    root.classList.add('izm-fs');
    var de = document.documentElement, bd = document.body;
    home.overflow = de.style.overflow;
    home.bgHtml = de.style.background; home.bgBody = bd.style.background;
    de.style.overflow = 'hidden';
    de.style.background = '#000'; bd.style.background = '#000';
    var rf = root.requestFullscreen || root.webkitRequestFullscreen;
    if (rf && !isStandalone()) { try { var pr = rf.call(root); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} }
    updateButtons();
    resize(false);
    setTimeout(function () { resize(false); }, 350);
  }
  function exitFs() {
    if (!S.fs) return;
    S.fs = false;
    var fe = document.fullscreenElement || document.webkitFullscreenElement;
    if (fe) {
      var ef = document.exitFullscreen || document.webkitExitFullscreen;
      try { var pr = ef.call(document); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
    }
    root.classList.remove('izm-fs');
    if (home && home.parent) home.parent.insertBefore(root, home.next && home.next.parentNode === home.parent ? home.next : null);
    document.documentElement.style.overflow = home ? home.overflow || '' : '';
    document.documentElement.style.background = home ? home.bgHtml || '' : '';
    document.body.style.background = home ? home.bgBody || '' : '';
    updateButtons();
    resize(false);
    setTimeout(function () { resize(false); }, 350);
  }
  function onFsChange() { if (S.fs && !(document.fullscreenElement || document.webkitFullscreenElement)) exitFs(); }
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);

  /* ---------- buttons ---------- */
  function onLocate() {
    enableOrientation();
    if (!S.gpsOn) {
      if (!startGPS()) return;
      S.pendingCenter = true;
      toast('現在地を取得しています…');
      return;
    }
    if (!S.fix || !ready) { S.pendingCenter = true; toast('現在地を取得しています…'); return; }
    S.follow = true;
    followNow(true);
    if (S.outside) toast(AREA_NAME + 'の外にいます（境界まで' + fmtAway(S.outDist) + '）');
    updateButtons();
  }
  /* a tap on the map that opens a memo card is followed by a "click" at the same spot; keep it off the card */
  root.addEventListener('click', function (e) {
    if (Date.now() < ghostUntil && e.target !== cv) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  root.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!b || !root.contains(b)) return;
    var act = b.getAttribute('data-act');
    if (memoAct(act, b)) return;
    var item = b.closest('.izm-item'), r = item ? findRoute(item.getAttribute('data-id')) : null;
    switch (act) {
      case 'locate': onLocate(); break;
      case 'rec': if (S.rec) stopRec(); else startRec(); break;
      case 'fix': if (S.corrMode) closeCorr(); else openCorr(); break;
      case 'list': if (S.sheet) closeSheet(); else openSheet(); break;
      case 'closelist': closeSheet(); break;
      case 'full': if (S.fs) exitFs(); else enterFs(); break;
      case 'pins':
        S.pinsOn = !S.pinsOn; S.selPin = -1;
        sset('pins', S.pinsOn); updateButtons(); draw();
        toast(S.pinsOn ? '総戸数のピンを表示しました' : '総戸数のピンを隠しました', 1400);
        break;
      case 'roads':
        S.roadsOn = !S.roadsOn;
        sset('roads', S.roadsOn);
        if (S.roadsOn) { roadsWarned = false; loadRoads(); }
        updateButtons(); draw();
        toast(S.roadsOn ? '道路を表示しました' : '道路を隠しました', 1400);
        break;
      case 'zin': zoomAt(1.6, S.cw / 2, centerY()); break;
      case 'zout': zoomAt(1 / 1.6, S.cw / 2, centerY()); break;
      case 'corrcancel': closeCorr(); break;
      case 'corrreset': resetCorr(); break;
      case 'resume': resumeRec(false); break;
      case 'resave': resumeRec(true); break;
      case 'view': if (r) viewRoute(r); break;
      case 'toggle':
        if (r) {
          if (S.shown[r.id]) delete S.shown[r.id]; else S.shown[r.id] = true;
          sset('shown', S.shown); renderList(); draw();
        }
        break;
      case 'png': if (r) exportPng(r); break;
      case 'gpx': if (r) exportGpx(r); break;
      case 'saveall': exportAllGpx(); break;
      case 'del': if (r) askDelete(r); break;
    }
  });

  elDialog.addEventListener('click', function (e) {
    if (e.target === elDialog && S.memoDlg && S.memoDlg.mode === 'view') closeMemoDlg();
  });

  var elGpxIn = q('.izm-gpxin');
  elGpxIn.addEventListener('change', function () {
    var files = elGpxIn.files;
    importFiles(files);
    setTimeout(function () { elGpxIn.value = ''; }, 0);
  });

  /* ---------- gestures ---------- */
  var ptrs = {}, nPtr = 0, gest = null, lastTap = null;
  function local(e) { var b = cv.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
  function ptrList() { var a = []; for (var k in ptrs) a.push(ptrs[k]); return a; }
  function beginGesture() {
    var a = ptrList(), v = S.view;
    if (a.length >= 2) {
      var p = a[0], q2 = a[1];
      gest = { type: 'pinch', d0: Math.max(10, Math.hypot(p.x - q2.x, p.y - q2.y)), mx: (p.x + q2.x) / 2, my: (p.y + q2.y) / 2, s0: v.s, tx0: v.tx, ty0: v.ty, moved: true };
    } else if (a.length === 1) {
      gest = { type: 'pan', sx: a[0].x, sy: a[0].y, tx0: v.tx, ty0: v.ty, moved: gest ? gest.moved : false, t0: Date.now() };
    } else gest = null;
  }
  cv.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (er) {}
    if (!ptrs[e.pointerId]) nPtr++;
    ptrs[e.pointerId] = local(e);
    if (nPtr === 1) gest = null;
    beginGesture();
  });
  cv.addEventListener('pointermove', function (e) {
    if (!ptrs[e.pointerId] || !gest || !ready) return;
    ptrs[e.pointerId] = local(e);
    var v = S.view, a = ptrList();
    if (gest.type === 'pan' && a.length === 1) {
      var dx = a[0].x - gest.sx, dy = a[0].y - gest.sy;
      if (!gest.moved && Math.abs(dx) + Math.abs(dy) > 7) { gest.moved = true; if (S.follow) { S.follow = false; updateButtons(); } }
      if (gest.moved) { v.tx = gest.tx0 + dx; v.ty = gest.ty0 + dy; v.touched = true; clampView(); draw(); }
    } else if (gest.type === 'pinch' && a.length >= 2) {
      var d = Math.max(10, Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y));
      var mx = (a[0].x + a[1].x) / 2, my = (a[0].y + a[1].y) / 2;
      var lim = scaleLimits(), s1 = Math.min(Math.max(gest.s0 * d / gest.d0, lim[0]), lim[1]), k = s1 / gest.s0;
      var dot = S.follow ? dotScreen() : null;
      if (dot) {
        var ix = (dot[0] - v.tx) / v.s, iy = (dot[1] - v.ty) / v.s;
        v.s = s1; v.tx = dot[0] - ix * s1; v.ty = dot[1] - iy * s1;
      } else {
        v.s = s1;
        v.tx = mx - (gest.mx - gest.tx0) * k;
        v.ty = my - (gest.my - gest.ty0) * k;
      }
      v.touched = true;
      clampView(); draw();
    }
  });
  function endPointer(e) {
    if (!ptrs[e.pointerId]) return;
    var p = local(e), g = gest;
    delete ptrs[e.pointerId]; nPtr = Math.max(0, nPtr - 1);
    if (nPtr === 0) {
      if (g && g.type === 'pan' && !g.moved && e.type === 'pointerup' && Date.now() - g.t0 < 500) onTap(p);
      gest = null;
    } else beginGesture();
  }
  cv.addEventListener('pointerup', endPointer);
  cv.addEventListener('pointercancel', endPointer);
  function onTap(p) {
    if (!ready) return;
    if (S.memoMode) {
      lastTap = null; ghostUntil = Date.now() + 600;
      openMemoNew((p.x - S.view.tx) / S.view.s, (p.y - S.view.ty) / S.view.s, false);
      return;
    }
    if (S.corrMode) { lastTap = null; applyCorr(p); return; }
    var mh = pickMemo(p);
    if (mh) { lastTap = null; ghostUntil = Date.now() + 600; openMemoView(mh); return; }
    if (S.pinsOn) {
      var hit = pickPin(p);
      if (hit >= 0) { S.selPin = hit === S.selPin ? -1 : hit; lastTap = null; draw(); return; }
      if (S.selPin >= 0) { S.selPin = -1; draw(); }
    }
    var now = Date.now();
    if (lastTap && now - lastTap.t < 330 && Math.hypot(p.x - lastTap.x, p.y - lastTap.y) < 32) {
      lastTap = null;
      zoomAt(2, p.x, p.y);
    } else lastTap = { t: now, x: p.x, y: p.y };
  }
  cv.addEventListener('wheel', function (e) {
    if (!ready) return;
    var mod = e.ctrlKey || e.metaKey;
    if (!S.fs && !mod) {
      if (!S.wheelHinted) { S.wheelHinted = true; toast('⌘またはCtrlを押しながらスクロールすると拡大・縮小します（全画面ではそのままスクロール）', 4500); }
      return;
    }
    e.preventDefault();
    var p = local(e), dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    var k = Math.abs(dy) >= 40 ? (dy < 0 ? 1.25 : 0.8) : Math.exp(-dy * 0.01);
    zoomAt(k, p.x, p.y);
  }, { passive: false });
  root.addEventListener('gesturestart', function (e) { e.preventDefault(); });
  root.addEventListener('contextmenu', function (e) { if (e.target === cv) e.preventDefault(); });

  /* ---------- lifecycle ---------- */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') saveCurrent();
    else {
      if (S.gpsOn) watchGPS();
      if (S.rec) requestWake();
      updateStatus(); draw();
    }
  });
  window.addEventListener('pagehide', saveCurrent);
  window.addEventListener('storage', function (e) {
    if (e.key !== null && e.key !== KP + 'memos') return;
    loadMemos(); draw();
  });
  if (window.ResizeObserver) new ResizeObserver(function () { resize(false); }).observe(root);
  window.addEventListener('resize', function () { resize(false); });
  window.addEventListener('orientationchange', function () { setTimeout(function () { resize(false); }, 300); });

  /* ---------- start ---------- */
  function init(data) {
    D = data;
    G = data.geo;
    OUT = data.outline;
    OB = bbox(OUT);
    DIST = data.districts.map(function (d) { return { name: d.name, p: d.poly, b: bbox(d.poly) }; });
    OXW = (G.X0 + Math.PI * EARTH_R) / G.R0;
    OYW = (Math.PI * EARTH_R - G.Y0) / G.R0;
    LINES = (data.lines || []).map(function (p) {
      var b = [1e18, 1e18, -1e18, -1e18];
      for (var i = 0; i < p.length; i += 2) {
        if (p[i] < b[0]) b[0] = p[i]; if (p[i] > b[2]) b[2] = p[i];
        if (p[i + 1] < b[1]) b[1] = p[i + 1]; if (p[i + 1] > b[3]) b[3] = p[i + 1];
      }
      return { p: p, b: b };
    });
    if (window.Path2D) {
      try {
        OUT_PATH = new Path2D();
        OUT.forEach(function (p, i) { if (i) OUT_PATH.lineTo(p[0], p[1]); else OUT_PATH.moveTo(p[0], p[1]); });
        OUT_PATH.closePath();
      } catch (e) { OUT_PATH = null; }
    }
    PMIN = data.pinRange[0]; PMAX = data.pinRange[1];
    PINS = data.pins.map(function (p) { return { x: p[0], y: p[1], n: p[2], hue: pinHue(p[2]) }; });
    buildLegend();
    tilesIn(TZ_BASE, OB[0], OB[1], OB[2], OB[3]).forEach(function (t) { loadTile(t[0], t[1], t[2]); });
    ready = true;
    if (S.roadsOn) loadRoads();
    refreshPlace();
    resize(true);
    updateStatus();
    updateButtons();
    if (S.fix && S.pendingCenter) onPos({ coords: { latitude: S.fix.lat, longitude: S.fix.lon, accuracy: S.fix.acc } });
  }
  updateStatus();
  updateButtons();
  renderList();
  checkResume();
  if (isStandalone()) enterFs();
  resize(true);
  var xhr = new XMLHttpRequest();
  xhr.open('GET', BASE + 'data-v2.json?v=' + Math.floor(Date.now() / 3600000), true);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      try { init(JSON.parse(xhr.responseText)); }
      catch (e) { elLoading.hidden = true; showError('地図データを読み込めませんでした。'); }
    } else { elLoading.hidden = true; showError('地図データを読み込めませんでした（' + xhr.status + '）。'); }
  };
  xhr.onerror = function () { elLoading.hidden = true; showError('地図データを読み込めませんでした。通信状態を確認してください。'); };
  xhr.send();
  if (navigator.permissions && navigator.permissions.query) {
    try {
      navigator.permissions.query({ name: 'geolocation' }).then(function (p) {
        if (p.state === 'granted' && !S.gpsOn) startGPS();
      }).catch(function () {});
    } catch (e) {}
  }
})();
