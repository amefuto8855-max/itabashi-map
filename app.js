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
  /* a record of 戸建て・アパート only (r.lim = 1): slanted stripes of two colors no other line has */
  var LIM_A = '#00a000', LIM_B = '#d500f9', LIM_NAME = '戸建て・アパートだけ';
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
    fix: null, pos: null, roadFit: sget('roadfit', true) !== false, outside: false, outDist: 0, district: '', lastFixAt: 0,
    gpsOn: false, watchId: null, gpsErr: '', pendingCenter: false,
    heading: null, hx: 0, hy: 1, oriOn: false, oriAsked: false, lastOriAt: 0,
    follow: false,
    rec: null, recTimer: null, newSeg: false,
    routes: sget('routes', []),
    shown: sget('shown', {}),
    corrMode: false, sheet: false, fs: false, wake: null,
    pinsOn: sget('pins', true) !== false, selPin: -1, selK: -1, parksOn: sget('parks', true) !== false, selPark: -1, black: false,
    memos: [], memoMode: false, memoDlg: null,
    roadsOn: sget('roads', true) !== false, luOn: sget('luon', true) !== false, voiceAt: Math.max(10, Math.min(300, Math.round(+sget('voiceat', 30) / 10) * 10 || 30)), rtMode: ({ auto: 1, right: 1, zig: 1 })[sget('rtmode2', 'auto')] ? sget('rtmode2', 'auto') : 'auto',
    hand: false, rt: false, rtKinds: false, rtCfg: sget('rtcfg', null), rtWantHere: false, rtApp: sget('rtapp', 'deliver') === 'direct' ? 'direct' : 'deliver', nav: null, voice: sget('voice', true) !== false, pastSay: sget('pastsay', true) !== false,
    blackAuto: sget('blackauto', true) !== false, blackSec: Math.max(5, Math.min(600, Math.round(+sget('blacksec', 30)) || 30)), tilt: sget('tilt', true) !== false, walk: [], lastGesture: 0
  };
  if (!S.corr || typeof S.corr.dx !== 'number') S.corr = { dx: 0, dy: 0 };
  if (!Array.isArray(S.routes)) S.routes = [];
  loadMemos();
  loadPinDates();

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
    house: '<svg viewBox="0 0 24 24"><path d="M3.5 11.2 12 4l8.5 7.2M6 9.6V20h12V9.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 20v-5.5h4V20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    park: '<svg viewBox="0 0 24 24"><rect x="3.8" y="3.8" width="16.4" height="16.4" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.6 17V7.4h3.3a2.9 2.9 0 0 1 0 5.8H9.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    road: '<svg viewBox="0 0 24 24"><path d="M8.2 3.2 4.6 20.8M15.8 3.2l3.6 17.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 4v3.2M12 10.4v3.2M12 16.8V20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    route: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3.2 2.6"/><path d="M8 15.5h4.6a2 2 0 0 0 0-4h-1.2a2 2 0 0 1 0-4H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    memo: '<svg viewBox="0 0 24 24"><path d="M5 4h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-4.6L12 20.4 9.6 16H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7.6 8.4h8.8M7.6 11.9h5.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M8.5 6.5h11.5M8.5 12h11.5M8.5 17.5h11.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4.3" cy="6.5" r="1.5" fill="currentColor"/><circle cx="4.3" cy="12" r="1.5" fill="currentColor"/><circle cx="4.3" cy="17.5" r="1.5" fill="currentColor"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    unfull: '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    minus: '<svg viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M19.8 14.4A8.2 8.2 0 0 1 9.6 4.2a8.2 8.2 0 1 0 10.2 10.2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    hand: '<svg viewBox="0 0 24 24"><path d="M4.5 19.5l1.1-4.4L15.7 5a2 2 0 0 1 2.8 0l.5.5a2 2 0 0 1 0 2.8L8.9 18.4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13.6 7.1l3.3 3.3" stroke="currentColor" stroke-width="2"/></svg>'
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
    '#itabashi-map .izm-lg-k{display:flex;flex-wrap:wrap;align-items:center;gap:3px 8px;margin-top:4px}',
    '#itabashi-map .izm-lg-k span{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}',
    '#itabashi-map .izm-lg-a{display:flex;align-items:center;gap:5px;margin-top:4px}',
    '#itabashi-map .izm-lg-a b{display:inline-block;width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.85);border:1px solid rgba(0,0,0,.6)}',
    '#itabashi-map .izm-lg-k i{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;background:#ff1fb4;border:1.5px solid #fff;color:#fff;font-style:normal;font-weight:800;font-size:9.5px;line-height:1}',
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
    '#itabashi-map .izm-side.izm-compact{gap:4px}',
    '#itabashi-map .izm-side.izm-compact button{height:32px}',
    '#itabashi-map .izm-side.izm-compact button.izm-lay{height:36px;gap:1px;font-size:9px}',
    '#itabashi-map .izm-side.izm-compact svg{width:17px;height:17px}',
    '#itabashi-map .izm-side.izm-tiny [data-act=zin],#itabashi-map .izm-side.izm-tiny [data-act=zout]{display:none}',
    '#itabashi-map .izm-attr.izm-attr-l{right:64px}',
    '#itabashi-map.izm-fs .izm-attr.izm-attr-l{right:calc(64px + env(safe-area-inset-right,0px))}',
    '#itabashi-map.izm-fs .izm-toast{bottom:calc(80px + env(safe-area-inset-bottom,0px))}',
    '#itabashi-map.izm-fs.izm-sheet-open .izm-toast{bottom:auto;top:calc(58px + env(safe-area-inset-top,0px))}',
    '#itabashi-map.izm-fs .izm-sheet-body{padding-bottom:calc(14px + env(safe-area-inset-bottom,0px))}',
    '#itabashi-map .izm-side button[data-act=bk].izm-on{background:rgba(31,56,89,.92)}',
    '#itabashi-map .izm-bk{position:absolute;right:64px;z-index:5;padding:6px 8px 10px 12px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);box-shadow:0 6px 20px rgba(0,0,0,.45);font-size:13px;font-weight:700;white-space:nowrap}',
    '#itabashi-map.izm-fs .izm-bk{right:calc(64px + env(safe-area-inset-right,0px))}',
    '#itabashi-map .izm-bk-r{display:flex;align-items:center;gap:6px}',
    '#itabashi-map .izm-bk .izm-x{width:34px;height:34px;margin-left:auto;display:flex;align-items:center;justify-content:center;border-radius:9px}',
    '#itabashi-map .izm-bk .izm-btn{height:42px;min-width:46px;padding:0;font-size:20px}',
    '#itabashi-map .izm-bk .izm-btn[data-act=bkoff]{min-width:54px;margin:0 4px 0 6px;font-size:14px}',
    '#itabashi-map .izm-bk .izm-btn[data-act=bktilt]{flex:1 1 auto;margin-top:8px;font-size:14px}',
    '#itabashi-map .izm-bk-v{min-width:78px;text-align:center;font-size:17px;font-variant-numeric:tabular-nums}',
    '#itabashi-map .izm-pick{position:absolute;left:0;top:0;z-index:6;display:flex;flex-direction:column;gap:5px;padding:5px;border-radius:12px;background:rgba(10,14,24,.96);border:1px solid var(--line);box-shadow:0 6px 20px rgba(0,0,0,.45);font-size:13px;white-space:nowrap}',
    '#itabashi-map .izm-pick-r{display:flex;align-items:center;gap:6px}',
    '#itabashi-map .izm-pick-r .izm-pick-t{flex:1 1 auto;padding-left:6px}',
    '#itabashi-map .izm-pick-t{font-variant-numeric:tabular-nums;-webkit-user-select:text;user-select:text;letter-spacing:.01em}',
    '#itabashi-map .izm-pick .izm-btn{height:34px;padding:0 11px}',
    '#itabashi-map .izm-pick .izm-x{width:34px;height:34px}',
    '#itabashi-map .izm-pick i{position:absolute;left:var(--ax,50%);width:10px;height:10px;margin-left:-5px;background:rgba(10,14,24,.96);transform:rotate(45deg)}',
    '#itabashi-map .izm-pick.izm-up i,#itabashi-map .izm-pd.izm-up i{bottom:-6px;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}',
    '#itabashi-map .izm-pick.izm-down i,#itabashi-map .izm-pd.izm-down i{top:-6px;border-left:1px solid var(--line);border-top:1px solid var(--line)}',
    '#itabashi-map .izm-pd{position:absolute;left:0;top:0;z-index:6;width:256px;padding:4px 8px 9px 11px;border-radius:12px;background:rgba(10,14,24,.97);border:1px solid var(--line);box-shadow:0 6px 20px rgba(0,0,0,.45);font-size:13px}',
    '#itabashi-map .izm-pd-h{display:flex;align-items:flex-start;gap:6px}',
    '#itabashi-map .izm-pd-t{flex:1 1 auto;min-width:0;padding-top:8px;font-weight:700;overflow-wrap:anywhere}',
    '#itabashi-map .izm-pd-t small{display:block;margin-top:1px;color:#ffd1f0;font-size:12px;font-weight:600}',
    '#itabashi-map .izm-pd .izm-x{flex:none;width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:9px}',
    '#itabashi-map .izm-pd-r{display:flex;align-items:center;gap:8px;margin-top:5px}',
    '#itabashi-map .izm-pd input[type=date]{color-scheme:dark;-webkit-user-select:auto;user-select:auto;flex:1 1 auto;min-width:0;height:40px;padding:0 8px;border-radius:9px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:var(--tx);font:inherit;font-size:16px}',
    '#itabashi-map .izm-pd-r .izm-btn{flex:none;height:40px;font-size:14px}',
    '#itabashi-map .izm-pd-l{max-height:126px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y}',
    '#itabashi-map .izm-pd-l div{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;padding-left:2px;font-size:14px;font-weight:700;font-variant-numeric:tabular-nums}',
    '#itabashi-map .izm-pd-l .izm-btn{flex:none;height:36px}',
    '#itabashi-map .izm-pd i{position:absolute;left:var(--ax,50%);width:10px;height:10px;margin-left:-5px;background:rgba(10,14,24,.97);transform:rotate(45deg)}',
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
    '#itabashi-map .izm-loading{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;color:var(--sub);font-size:13px;pointer-events:none}',
    '#itabashi-map .izm-err{position:absolute;left:12px;right:12px;top:12px;z-index:10;padding:12px;border-radius:10px;background:#3a1518;color:#ffd6d2;font-size:13px}',
    '#itabashi-map .izm-rt{position:absolute;left:10px;right:66px;top:10px;z-index:5;max-height:calc(100% - 96px);overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;padding:10px 12px;border-radius:12px;background:var(--panel2);border:1px solid rgba(34,211,238,.6);box-shadow:0 6px 24px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:8px}',
    '#itabashi-map.izm-fs .izm-rt{top:calc(10px + env(safe-area-inset-top,0px));left:calc(10px + env(safe-area-inset-left,0px));right:calc(66px + env(safe-area-inset-right,0px))}',
    '#itabashi-map .izm-rt .izm-row{gap:6px}',
    '#itabashi-map .izm-rt-dia{display:flex;align-items:center;gap:10px;font-size:13px}',
    '#itabashi-map .izm-rt-dia input{flex:1 1 auto;min-width:0;width:100%;height:30px;margin:0;padding:0;background:transparent;accent-color:#22d3ee;touch-action:pan-x}',
    '#itabashi-map .izm-rt-dia b{flex:none;min-width:58px;text-align:right;font-variant-numeric:tabular-nums}',
    '#itabashi-map .izm-rt-dia .izm-rt-st{flex:1 1 auto;min-width:0;text-align:left}',
    '#itabashi-map .izm-rt-dia .izm-x{flex:none;width:34px;height:34px;margin:-4px -6px -4px 0;display:flex;align-items:center;justify-content:center;border-radius:9px}',
    '#itabashi-map .izm-rt-dia .izm-rt-sum{flex:1 1 auto}',
    '#itabashi-map .izm-rt .izm-row .izm-btn{height:34px;padding:0 9px;font-size:12.5px}',
    '#itabashi-map .izm-rt .izm-row.izm-rt-lv .izm-btn{height:30px;padding:0 6px;font-size:11.5px}',
    '#itabashi-map .izm-rt-dia span{flex:none;white-space:nowrap}',
    '#itabashi-map .izm-rt-sum{font-size:13px;line-height:1.55}',
    '#itabashi-map .izm-rt-hist{align-items:center;font-size:13px}',
    '#itabashi-map .izm-rt-hist span{flex:none}',
    '#itabashi-map .izm-rt-hist select{flex:1 1 150px;min-width:0}',
    '#itabashi-map .izm-rt select,#itabashi-map .izm-rt input[type=date]{height:34px;max-width:100%;padding:0 8px;border-radius:9px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:var(--tx);font:inherit;font-size:16px}',
    '#itabashi-map .izm-rt select option{color:#111}',
    '#itabashi-map .izm-btn:disabled,#itabashi-map input:disabled{opacity:.42;cursor:default}',
    '#itabashi-map .izm-nv{display:flex;align-items:center;gap:10px}',
    '#itabashi-map .izm-nv-ic{flex:none;width:54px;height:54px;border-radius:12px;background:#22d3ee;color:#04222b;display:flex;align-items:center;justify-content:center}',
    '#itabashi-map .izm-nv-ic.izm-nv-wait{background:rgba(255,255,255,.18);color:var(--tx)}',
    '#itabashi-map .izm-nv-ic svg{width:38px;height:38px}',
    '#itabashi-map .izm-nv-tx{flex:1 1 auto;min-width:0}',
    '#itabashi-map .izm-nv-d{font-size:23px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums}',
    '#itabashi-map .izm-nv-t{font-size:15px;font-weight:700;line-height:1.3}',
    '#itabashi-map .izm-nv-btns{flex:none;display:flex;flex-direction:column;gap:6px}',
    '#itabashi-map .izm-nv-p{display:flex;flex-direction:column;gap:4px}',
    '#itabashi-map .izm-nv-bar{height:6px;border-radius:3px;background:rgba(255,255,255,.14);overflow:hidden}',
    '#itabashi-map .izm-nv-bar i{display:block;height:100%;width:0;background:#22d3ee}',
    '#itabashi-map .izm-addrow{margin-top:8px}',
    '#itabashi-map .izm-nv-more{margin-top:6px;gap:6px}',
    '#itabashi-map .izm-rt .izm-nv-more .izm-btn{flex:none;height:32px;padding:0 10px}',
    '#itabashi-map .izm-nv-va{align-items:center;gap:8px;margin-top:8px;font-size:12.5px;color:var(--mut)}',
    '#itabashi-map .izm-rt .izm-nv-va .izm-btn{flex:none;width:40px;height:32px;padding:0;font-size:18px;font-weight:700}',
    '#itabashi-map .izm-nv-vat{min-width:118px;text-align:center;color:var(--tx);font-size:14px}',
    '#itabashi-map .izm-addrow .izm-btn{width:100%;height:42px;gap:7px;font-size:13.5px}',
    '#itabashi-map .izm-addrow svg{width:19px;height:19px}',
    '#itabashi-map .izm-hand-row{align-items:center;gap:6px}',
    '#itabashi-map .izm-hand-row .izm-btn{height:36px;padding:0 10px}',
    '#itabashi-map .izm-banner input[type=date]{height:36px;max-width:150px;padding:0 8px;border-radius:9px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:var(--tx);font:inherit;font-size:16px}'
  ].join('');

  var st = document.createElement('style');
  st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  root.innerHTML =
    '<canvas class="izm-cv"></canvas>' +
    '<div class="izm-loading">地図を読み込み中…</div>' +
    '<div class="izm-top"><div class="izm-pill izm-status"></div><div class="izm-pill izm-hud" hidden><span class="izm-rdot"></span><span class="izm-hudtxt"></span></div></div>' +
    '<div class="izm-legend" hidden><div>総戸数</div><div class="izm-lg-bar"></div><div class="izm-lg-n"></div><div class="izm-lg-k" hidden><span><i>公</i>公団</span><span><i>都</i>都営</span><span><i>区</i>区営</span><span><i>社</i>公社</span></div><div class="izm-lg-a" hidden><b></b>共同住宅（ピンなし）</div></div>' +
    '<div class="izm-side">' +
    '<button type="button" class="izm-lay" data-act="pins" aria-label="総戸数のピンの表示切替">' + ICON.pin + '<span>ピン</span></button>' +
    '<button type="button" class="izm-lay" data-act="memo" aria-label="メモを置く">' + ICON.memo + '<span>メモ</span></button>' +
    '<button type="button" class="izm-lay" data-act="roads" aria-label="道路の表示切替">' + ICON.road + '<span>道路</span></button>' +
    '<button type="button" class="izm-lay" data-act="lu" aria-label="住居（青）と住居ではない所（赤）の表示切替">' + ICON.house + '<span>住居</span></button>' +
    '<button type="button" class="izm-lay" data-act="parks" aria-label="公園のピンの表示切替">' + ICON.park + '<span>公園</span></button>' +
    '<button type="button" class="izm-lay" data-act="route" aria-label="配るルート">' + ICON.route + '<span>ルート</span></button>' +
    '<button type="button" data-act="zin" aria-label="拡大">' + ICON.plus + '</button><button type="button" data-act="zout" aria-label="縮小">' + ICON.minus + '</button>' +
    '<button type="button" class="izm-lay" data-act="bk" aria-label="自動で黒い画面にするまでの秒数">' + ICON.moon + '<span></span></button></div>' +
    '<div class="izm-bk" hidden><div class="izm-bk-r"><span>さわらないと黒い画面</span><button type="button" class="izm-x" data-act="bkclose" aria-label="閉じる">' + ICON.close + '</button></div>' +
    '<div class="izm-bk-r"><button type="button" class="izm-btn" data-act="bkm" aria-label="短くする">−</button><b class="izm-bk-v"></b>' +
    '<button type="button" class="izm-btn" data-act="bkp" aria-label="長くする">＋</button><button type="button" class="izm-btn" data-act="bkoff">なし</button></div>' +
    '<div class="izm-bk-r"><button type="button" class="izm-btn" data-act="bktilt"></button></div></div>' +
    '<div class="izm-banner" hidden></div>' +
    '<div class="izm-rt" hidden></div>' +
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
    '<div class="izm-osm"><span class="izm-osm-t">道路</span>：<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">©&nbsp;OpenStreetMap</a></div>' +
    '<div class="izm-plt">建物：<a href="https://www.mlit.go.jp/plateau/" target="_blank" rel="noopener">国交省&nbsp;PLATEAU</a>を加工</div></div>' +
    '<div class="izm-pick" hidden><div class="izm-pick-r"><span class="izm-pick-t"></span>' +
    '<button type="button" class="izm-x" data-act="pickclose" aria-label="閉じる">' + ICON.close + '</button></div>' +
    '<div class="izm-pick-r"><button type="button" class="izm-btn izm-sm izm-pri" data-act="pickcopy">座標をコピー</button>' +
    '<button type="button" class="izm-btn izm-sm" data-act="pickgoal">配りながら向かう</button></div><i></i></div>' +
    '<div class="izm-pd" hidden><div class="izm-pd-h"><span class="izm-pd-t"></span><button type="button" class="izm-x" data-act="pdclose" aria-label="閉じる">' + ICON.close + '</button></div>' +
    '<div class="izm-pd-r"><input type="date" class="izm-pd-in" aria-label="日付"><button type="button" class="izm-btn izm-pri" data-act="pdadd">入れる</button></div>' +
    '<div class="izm-pd-l"></div><i></i></div>' +
    '<div class="izm-toast" hidden></div>' +
    '<div class="izm-dialog" hidden></div>';
  root.style.cssText = '';

  function q(sel) { return root.querySelector(sel); }
  var cv = q('.izm-cv'), ctx = cv.getContext('2d');
  var elStatus = q('.izm-status'), elHud = q('.izm-hud'), elHudTxt = q('.izm-hudtxt');
  var elBanner = q('.izm-banner'), elSheet = q('.izm-sheet'), elList = q('.izm-sheet-body');
  var elToast = q('.izm-toast'), elDialog = q('.izm-dialog'), elTop = q('.izm-top');
  var elPick = q('.izm-pick'), elPickT = q('.izm-pick-t');
  var elLegend = q('.izm-legend'), elLoading = q('.izm-loading');
  var btn = {
    locate: q('[data-act=locate]'), rec: q('[data-act=rec]'), fix: q('[data-act=fix]'),
    list: q('[data-act=list]'), full: q('[data-act=full]'), pins: q('[data-act=pins]'), memo: q('[data-act=memo]'),
    roads: q('[data-act=roads]'), lu: q('[data-act=lu]'), parks: q('[data-act=parks]'), route: q('[data-act=route]')
  };
  var elOsm = q('.izm-osm'), elOsmT = q('.izm-osm-t'), elPlt = q('.izm-plt'), elRt = q('.izm-rt');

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
    var p = hereW();
    S.outside = !insideWard(p[0], p[1]);
    S.outDist = S.outside ? distToPoly(OUT, p[0], p[1]) / unitsPerMeter(S.fix.lat) : 0;
    S.district = S.outside ? '' : districtAt(p[0], p[1]);
  }

  /* ---------- view ---------- */
  function scaleLimits() { var v = S.view; return [v.fit * 0.6, Math.max(v.fit * 3, 4)]; }
  function routeBox(r) {
    var segs = routeW(r), n = 0;
    segs.forEach(function (sg) { n += sg.length + 1; });
    r.segs.forEach(function (sg) { n += sg.length * 1000; });
    if (!r._b || r._bn !== n) {
      var b = [1e18, 1e18, -1e18, -1e18];
      segs.forEach(function (sg) {
        sg.forEach(function (p) {
          if (p[0] < b[0]) b[0] = p[0]; if (p[1] < b[1]) b[1] = p[1]; if (p[0] > b[2]) b[2] = p[0]; if (p[1] > b[3]) b[3] = p[1];
        });
      });
      r._b = b; r._bn = n;
    }
    var c = r.hand ? { dx: 0, dy: 0 } : S.corr;
    return [r._b[0] + c.dx, r._b[1] + c.dy, r._b[2] + c.dx, r._b[3] + c.dy];
  }
  function region() {
    var r = OB.slice();
    function add(x0, y0, x1, y1) {
      if (x0 < r[0]) r[0] = x0; if (y0 < r[1]) r[1] = y0;
      if (x1 > r[2]) r[2] = x1; if (y1 > r[3]) r[3] = y1;
    }
    if (S.fix) { var p = hereW(); add(p[0], p[1], p[0], p[1]); }
    var list = S.routes.filter(function (x) { return S.shown[x.id]; });
    if (S.rec) list.push(S.rec);
    list.forEach(function (x) { var b = routeBox(x); if (b[0] <= b[2]) add(b[0], b[1], b[2], b[3]); });
    S.memos.forEach(function (m) { var w = memoW(m); add(w[0], w[1], w[0], w[1]); });
    if ((S.rt || S.nav) && RP.start) add(RP.start[0], RP.start[1], RP.start[0], RP.start[1]);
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
  /* the buttons on the right stay above the bottom bar and the credit: smaller (izm-compact), then without + / −
     (izm-tiny); when they still meet the credit, it moves to the left of them */
  function fitSide() {
    var side = q('.izm-side'), attr = q('.izm-attr'), bar = q('.izm-bar');
    if (!side || !attr || !bar) return;
    side.classList.remove('izm-compact', 'izm-tiny'); attr.classList.remove('izm-attr-l');
    var ab = attr.getBoundingClientRect(), lim = bar.getBoundingClientRect().top - 8;
    if (ab.height > 0 && ab.right > side.getBoundingClientRect().left - 4) lim = Math.min(lim, ab.top - 6);
    if (side.getBoundingClientRect().bottom > lim) side.classList.add('izm-compact');
    if (side.getBoundingClientRect().bottom > lim) side.classList.add('izm-tiny');
    var sb = side.getBoundingClientRect();
    if (ab.height > 0 && sb.bottom > ab.top - 4 && ab.right > sb.left - 4) attr.classList.add('izm-attr-l');
  }
  function resize(refit) {
    if (ready && !S.fs && !S.memoDlg) {
      var BW = OB[2] - OB[0], BH = OB[3] - OB[1];
      var want = Math.round(Math.min(Math.max(root.clientWidth * BH / BW + TOP + BOTTOM, 380), (window.innerHeight || 800) * 0.82));
      if (Math.abs(root.offsetHeight - want) > 1) root.style.height = want + 'px';
    }
    fitSide();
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
  function centerY() {
    var top = TOP;
    if (S.rt && elRt && !elRt.hidden) top = Math.max(TOP, Math.min(S.ch - BOTTOM - 60, elRt.offsetTop + elRt.offsetHeight + 8));
    // the map is not turned, so the way ahead can be any way: the user stays in the middle, also while guiding
    return top + (S.ch - top - BOTTOM) * 0.5;
  }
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
    var p = hereW(), v = S.view;
    return [v.tx + p[0] * v.s, v.ty + p[1] * v.s];
  }
  function followNow(zoomIn) { if (S.fix) centerOnW(hereW(), zoomIn ? 1.2 : 0); }
  /* the map follows the user: now, or from the first fix */
  var FOLLOW_BACK = 10000;   // 記録中・案内中: the map follows again this long after the map was last touched
  function followStart(zoomIn) {
    S.follow = true;
    if (S.fix && ready) followNow(zoomIn); else S.pendingCenter = true;
    updateButtons();
  }

  /* ---------- 案内中は、向いている方を画面の上にする ---------- */
  var ROT = 0, ROT_AIM = 0;   // radians: the bearing (clockwise from north) shown at the top of the screen
  function turned() { return Math.abs(ROT) > 1e-4; }
  function pivot() { return [S.cw / 2, centerY()]; }
  /* transforms for drawing world things on the map canvas: CSS pixels (dpr) or device pixels, turned about the pivot */
  function turnCss(c, dpr) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (c === ctx && turned()) { var p = pivot(); c.translate(p[0], p[1]); c.rotate(-ROT); c.translate(-p[0], -p[1]); }
  }
  function turnDev(c, dpr) {
    c.setTransform(1, 0, 0, 1, 0, 0);
    if (c === ctx && turned()) { var p = pivot(); c.translate(p[0] * dpr, p[1] * dpr); c.rotate(-ROT); c.translate(-p[0] * dpr, -p[1] * dpr); }
  }
  /* a point on the screen -> the same point of the map before turning (the frame of view.tx / ty / s), and back */
  function unturn(pt) {
    if (!turned()) return pt;
    var p = pivot(), dx = pt.x - p[0], dy = pt.y - p[1], cs = Math.cos(ROT), sn = Math.sin(ROT);
    return { x: p[0] + dx * cs - dy * sn, y: p[1] + dx * sn + dy * cs };
  }
  function turnPt(x, y) {
    if (!turned()) return [x, y];
    var p = pivot(), dx = x - p[0], dy = y - p[1], cs = Math.cos(ROT), sn = Math.sin(ROT);
    return [p[0] + dx * cs + dy * sn, p[1] - dx * sn + dy * cs];
  }
  /* the world rectangle that covers the screen */
  function viewBounds() {
    var v = S.view, b = [1e18, 1e18, -1e18, -1e18];
    [[0, 0], [S.cw, 0], [0, S.ch], [S.cw, S.ch]].forEach(function (q) {
      var u = unturn({ x: q[0], y: q[1] }), x = (u.x - v.tx) / v.s, y = (u.y - v.ty) / v.s;
      if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y;
    });
    return b;
  }
  /* while guiding (and following the user): the way the phone faces (or the way of walking) goes to the top */
  /* the map is not turned: north stays at the top, also while guiding (turning the map with the way of walking was
     stopped at the user's request) */
  function rotStep() {
    ROT = 0; ROT_AIM = 0;
    return false;
  }

  /* ---------- drawing ---------- */
  var raf = 0;
  function draw() { if (!raf) raf = (window.requestAnimationFrame || setTimeout)(render); }

  function routeW(r) {
    if (!r._w) r._w = r.segs.map(function (sg) { return r.hand ? sg.map(function (p) { return rawW(p[0], p[1]); }) : cleanSeg(sg); });
    return r._w;
  }
  /* a GPS track in world units [x, y, seconds], without the slips: points that go more than 12 m away and come back
     within 40 s faster than a walk (3 m/s) */
  function cleanSeg(sg) {
    var upm = unitsPerMeter(), P = sg.map(function (p) { var w = rawW(p[0], p[1]); return [w[0], w[1], p[2] || 0]; });
    var n = P.length, keep = [], i, j, k;
    function dm(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])) / upm; }
    for (i = 0; i < n; i++) keep.push(1);
    for (i = 0; i < n; i++) {
      if (!keep[i]) continue;
      for (j = Math.min(n - 1, i + 12); j > i + 1; j--) {
        if (P[j][2] - P[i][2] > 40 || dm(P[i], P[j]) > 10) continue;
        var far = 0, len = 0;
        for (k = i + 1; k <= j; k++) { len += dm(P[k - 1], P[k]); if (k < j) far = Math.max(far, dm(P[i], P[k])); }
        if (far > 12 && len / Math.max(1, P[j][2] - P[i][2]) > 3) { for (k = i + 1; k < j; k++) keep[k] = 0; break; }
      }
    }
    return P.filter(function (q, x) { return keep[x]; });
  }
  function drawRoute(c, r, color, map, k, isRec) {
    if (r.hand) { drawHand(c, handPieces(r), color, map, k); return; }
    if (r.lim) { drawStriped(c, r, map, k, isRec); return; }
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
  /* the stripes are slanted against the way the line runs, so they show on a line of any direction */
  function drawStriped(c, r, map, k, isRec) {
    var dx = S.corr.dx, dy = S.corr.dy, hw = 3.4 * k, per = 13 * k, len = per / 2, sl = 3.4 * k, mx = c.canvas.width + 20, my = c.canvas.height + 20;
    var lines = routeW(r).filter(function (sg) { return sg.length; }).map(function (sg) {
      var o = [], n = sg.length;
      for (var i = 0; i < n; i++) {
        var p = map(sg[i][0] + dx, sg[i][1] + dy), q = o[o.length - 1];
        if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) >= 5 * k) o.push(p);
        else if (i === n - 1) { if (o.length > 1) o[o.length - 1] = p; else o.push(p); }
      }
      return o;
    });
    if (!lines.length) return;
    function sharp(p, q, n) {   // turns by more than about 35° at q
      if (!p || !n) return false;
      var ax = q[0] - p[0], ay = q[1] - p[1], bx = n[0] - q[0], by = n[1] - q[1];
      return ax * bx + ay * by < 0.82 * Math.hypot(ax, ay) * Math.hypot(bx, by);
    }
    c.lineJoin = 'round'; c.lineCap = 'round';
    c.beginPath();
    lines.forEach(function (o) { if (o.length > 1) o.forEach(function (p, j) { if (j) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); });
    c.lineWidth = 2 * hw + 3.5 * k; c.strokeStyle = 'rgba(0,0,0,.6)'; c.stroke();
    c.lineWidth = 2 * hw; c.strokeStyle = LIM_A; c.stroke();
    c.beginPath();
    lines.forEach(function (o) {
      var next = per / 2, acc = 0;
      for (var j = 1; j < o.length; j++) {
        var a = o[j - 1], b = o[j], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (!L) continue;
        var ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
        // a stripe does not stick out past a sharp corner
        var lo = sharp(o[j - 2], a, b) ? -hw / 2 : -1e9, hi = sharp(a, b, o[j + 1]) ? L + hw / 2 : 1e9;
        var off = Math.max(a[0], b[0]) < -20 || Math.max(a[1], b[1]) < -20 || Math.min(a[0], b[0]) > mx || Math.min(a[1], b[1]) > my;
        if (off) { if (next < acc + L) next += Math.ceil((acc + L - next) / per) * per; acc += L; continue; }
        for (; next < acc + L; next += per) {
          var t = next - acc, x = a[0] + ux * t, y = a[1] + uy * t, h = len / 2;
          if (x < -20 || y < -20 || x > mx || y > my) continue;
          [[sl - h, 1], [sl + h, 1], [h - sl, -1], [-h - sl, -1]].forEach(function (q, i) {
            var d = Math.max(lo, Math.min(hi, t + q[0])), px = a[0] + ux * d - uy * hw * q[1], py = a[1] + uy * d + ux * hw * q[1];
            if (i) c.lineTo(px, py); else c.moveTo(px, py);
          });
          c.closePath();
        }
        acc += L;
      }
    });
    c.fillStyle = LIM_B; c.fill();
    var l = lines[lines.length - 1], e = l[l.length - 1];
    marker(c, lines[0][0], LIM_A, k, true);
    if (!isRec && e !== lines[0][0]) marker(c, e, LIM_B, k, false);
  }
  /* a record typed by hand: each road piece is in it once per time it was walked (the second time the other way round).
     Drawn as one line on the right of the way it was walked, or two lines (both sides) */
  function handPieces(r) {
    if (r._hp && r._hpn === r.segs.length) return r._hp;
    var ws = routeW(r), map = {}, out = [];
    r.segs.forEach(function (sg, i) {
      if (sg.length < 2) return;
      var f = sg.map(function (p) { return p[0] + ',' + p[1]; }), k1 = f.join(';'), k2 = f.slice().reverse().join(';'), key = k1 < k2 ? k1 : k2;
      var g = map[key];
      if (g) { g.n = Math.min(2, g.n + 1); return; }
      g = map[key] = { n: 1, w: ws[i] };
      out.push(g);
    });
    r._hp = out; r._hpn = r.segs.length;
    return out;
  }
  /* a screen line moved o px to its right (o < 0: to its left) */
  function offLine(c, sc, o) {
    var n = sc.length;
    for (var j = 0; j < n; j++) {
      var ax = 0, ay = 0, dx, dy, L, x = sc[j][0], y = sc[j][1];
      if (o) {
        if (j > 0) { dx = sc[j][0] - sc[j - 1][0]; dy = sc[j][1] - sc[j - 1][1]; L = Math.sqrt(dx * dx + dy * dy); if (L > 0.01) { ax -= dy / L; ay += dx / L; } }
        if (j < n - 1) { dx = sc[j + 1][0] - sc[j][0]; dy = sc[j + 1][1] - sc[j][1]; L = Math.sqrt(dx * dx + dy * dy); if (L > 0.01) { ax -= dy / L; ay += dx / L; } }
        var al = Math.sqrt(ax * ax + ay * ay);
        if (al > 0.01) { x += ax / al * o; y += ay / al * o; }
      }
      if (j) c.lineTo(x, y); else c.moveTo(x, y);
    }
  }
  function drawHand(c, gs, color, map, k) {
    if (!gs.length) return;
    var off = 3.4 * k;
    c.lineJoin = 'round'; c.lineCap = 'round';
    c.beginPath();
    gs.forEach(function (g) {
      var sc = g.w.map(function (q) { return map(q[0], q[1]); });
      offLine(c, sc, off);
      if (g.n >= 2) offLine(c, sc, -off);
    });
    c.lineWidth = 5.6 * k; c.strokeStyle = 'rgba(0,0,0,.6)'; c.stroke();
    c.lineWidth = 3 * k; c.strokeStyle = color; c.stroke();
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
    d = turnPt(d[0], d[1]);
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
    if (h != null) h -= ROT / DEG;   // the map is turned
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
  function pinScreen(p) { var v = S.view; return turnPt(v.tx + p.x * v.s, v.ty + p.y * v.s); }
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
      if (i === S.selPin || PINS[i].k >= 0) continue;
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
    var s = pinScreen(p), txt = '総戸数 ' + p.n + '戸', l2 = daysLine(p);
    if (s[0] < 0 || s[0] > S.cw || s[1] < 0 || s[1] > S.ch + 20) return;
    c.font = '700 13px ' + FONT;
    var lift = pinMode() === 'pin' ? 21 * 1.3 : 8;
    var w = Math.max(c.measureText(txt).width, l2 ? c.measureText(l2).width : 0) + 20, h = l2 ? 46 : 28, x = s[0] - w / 2, y = s[1] - lift - h - 6;
    x = Math.max(6, Math.min(S.cw - w - 6, x));
    if (y < 6) y = s[1] + (l2 ? 24 : 10);
    roundRect(c, x, y, w, h, 8);
    c.fillStyle = 'rgba(10,14,24,.95)'; c.fill();
    c.lineWidth = 1.5; c.strokeStyle = 'hsl(' + p.hue + ',95%,60%)'; c.stroke();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(txt, x + w / 2, y + 14.5);
    if (l2) c.fillText(l2, x + w / 2, y + 32.5);
    c.textAlign = 'start'; c.textBaseline = 'alphabetic';
  }
  function pickPin(pt) {
    var hit = -1, best = 1e9, pinM = pinMode() === 'pin';
    for (var i = 0; i < PINS.length; i++) {
      if (PINS[i].k >= 0) continue;
      var s = pinScreen(PINS[i]), d = Math.hypot(pt.x - s[0], pt.y - (pinM ? s[1] - 13 : s[1]));
      if (d < (pinM ? 18 : 12) && d <= best) { best = d; hit = i; }
    }
    return hit;
  }
  /* ---------- 公的住宅（koudan-v1.json: 公団＝UR賃貸・都営・区営・改良・公社）: the 総戸数 pins inside a 団地 are drawn
     as a big magenta pin with 公 / 都 / 区 / 社; a 団地 with no 総戸数 pin inside gets one at its middle. Only how they
     look: the route counts the 総戸数 pins as before ---------- */
  var KOUDAN = null, KPINS = [], KOUDAN_COL = '#ff1fb4';
  /* the letter on the pin, the name of the kind and its short name (for the 戸数) */
  var KTYPE = {
    ur: ['公', '公団（UR賃貸）', 'UR賃貸'], toei: ['都', '都営住宅', '都営'], kuei: ['区', '区営住宅', '区営'],
    kairyo: ['区', '改良住宅（区）', '改良住宅'], keyaki: ['区', '区立高齢者住宅', ''], kosha: ['社', '公社住宅', '公社']
  };
  function ktype(k) { var d = KOUDAN && KOUDAN[k]; return KTYPE[d && d.type] || KTYPE.ur; }
  /* ---------- 共同住宅（apts-v1.json: PLATEAU の共同住宅のうち、総戸数のピンも公的住宅のピンもない建物）: 小さな白い点。
     ピンより目立たないよう、ピンの下に描き、拡大したときだけ出す。押しても何もしない（地図のタップはそのまま） ---------- */
  var APTN = 0, AX = null, AY = null, AGRID = {}, ACELL = 250;
  function loadApts() {
    var x = new XMLHttpRequest();
    x.open('GET', BASE + 'apts-v1.json?v=' + Math.floor(Date.now() / 3600000), true);
    x.onload = function () {
      if (x.status < 200 || x.status >= 300) return;
      var d;
      try { d = JSON.parse(x.responseText); } catch (e) { return; }
      var p = d.p || [], q = d.q || 1, n = p.length >> 1, cx = 0, cy = 0;
      AX = new Float32Array(n); AY = new Float32Array(n); AGRID = {};
      for (var i = 0; i < n; i++) {
        cx += p[2 * i]; cy += p[2 * i + 1];
        AX[i] = cx / q; AY[i] = cy / q;
        var key = Math.floor(AX[i] / ACELL) + ',' + Math.floor(AY[i] / ACELL);
        (AGRID[key] || (AGRID[key] = [])).push(i);
      }
      APTN = n;
      updateButtons(); draw();
    };
    x.send();
  }
  function drawApts(c, x0, y0, x1, y1) {
    if (!APTN || S.view.s < 0.5) return;
    var v = S.view, r = Math.max(2.2, Math.min(3.6, 1.6 + v.s * 1.1)), m = 6 / v.s;
    var gx0 = Math.floor((x0 - m) / ACELL), gx1 = Math.floor((x1 + m) / ACELL), gy0 = Math.floor((y0 - m) / ACELL), gy1 = Math.floor((y1 + m) / ACELL);
    c.beginPath();
    for (var gx = gx0; gx <= gx1; gx++) {
      for (var gy = gy0; gy <= gy1; gy++) {
        var cell = AGRID[gx + ',' + gy];
        if (!cell) continue;
        for (var j = 0; j < cell.length; j++) {
          var i = cell[j], wx = AX[i], wy = AY[i];
          if (wx < x0 - m || wx > x1 + m || wy < y0 - m || wy > y1 + m) continue;
          var s = turnPt(v.tx + wx * v.s, v.ty + wy * v.s);
          c.moveTo(s[0] + r, s[1]);
          c.arc(s[0], s[1], r, 0, Math.PI * 2);
        }
      }
    }
    c.fillStyle = 'rgba(255,255,255,.85)'; c.fill();
    c.lineWidth = 1; c.strokeStyle = 'rgba(0,0,0,.6)'; c.stroke();
  }
  function loadKoudan() {
    var x = new XMLHttpRequest();
    x.open('GET', BASE + 'koudan-v1.json?v=' + Math.floor(Date.now() / 3600000), true);
    x.onload = function () {
      if (x.status < 200 || x.status >= 300) return;
      try { KOUDAN = JSON.parse(x.responseText).k || []; } catch (e) { KOUDAN = null; return; }
      koudanPins(); updateButtons(); draw();
    };
    x.send();
  }
  function inRing(r, px, py) {
    var inside = false;
    for (var i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
      var xi = r[i], yi = r[i + 1], xj = r[j], yj = r[j + 1];
      if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }
  /* which 総戸数 pins are in which 団地 (PINS[i].k), and the pins drawn for the 団地 (KPINS) */
  function koudanPins() {
    KPINS = []; S.selK = -1;
    PINS.forEach(function (p) { p.k = -1; });
    if (!KOUDAN) return;
    KOUDAN.forEach(function (d, k) {
      var bb = [1e9, 1e9, -1e9, -1e9], n = 0;
      (d.sites || []).forEach(function (r) { for (var i = 0; i < r.length; i += 2) { bb[0] = Math.min(bb[0], r[i]); bb[1] = Math.min(bb[1], r[i + 1]); bb[2] = Math.max(bb[2], r[i]); bb[3] = Math.max(bb[3], r[i + 1]); } });
      PINS.forEach(function (p, i) {
        if (p.k >= 0 || p.x < bb[0] || p.x > bb[2] || p.y < bb[1] || p.y > bb[3]) return;
        var si = -1;
        d.sites.some(function (r, j) { if (inRing(r, p.x, p.y)) { si = j; return true; } return false; });
        if (si < 0) return;
        p.k = k; n++;
        /* est: the building was worked out (from the address, or added beside the 団地 to make up its 戸数) */
        KPINS.push({ x: p.x, y: p.y, n: p.n, k: k, pin: i, est: !!(d.est || (d.se && d.se.indexOf(si) >= 0)) });
      });
      if (!n && d.c) KPINS.push({ x: d.c[0], y: d.c[1], n: 0, k: k, pin: -1, est: !!d.est });
    });
    if (S.selPin >= 0 && PINS[S.selPin] && PINS[S.selPin].k >= 0) S.selPin = -1;
    linkPinDates();
  }
  function drawKoudanPin(c, x, y, big, ch) {
    var k = big ? 1.3 : 1, r = 10.5 * k, h = 28 * k;
    c.save();
    c.translate(x, y);
    c.beginPath(); c.ellipse(0, 0, 5.5 * k, 2.2 * k, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(0,0,0,.5)'; c.fill();
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-3 * k, -6 * k, -r, -10.5 * k, -r, -h + r);
    c.arc(0, -h + r, r, Math.PI, 0);
    c.bezierCurveTo(r, -10.5 * k, 3 * k, -6 * k, 0, 0);
    c.closePath();
    c.fillStyle = KOUDAN_COL; c.fill();
    c.lineWidth = 2.2; c.strokeStyle = '#fff'; c.stroke();
    c.fillStyle = '#fff'; c.font = '800 ' + (12.5 * k).toFixed(1) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(ch || '公', 0, -h + r + 0.8 * k);
    c.restore();
  }
  function drawKoudanDot(c, x, y, big, ch) {
    c.beginPath(); c.arc(x, y, 6.6, 0, Math.PI * 2); c.fillStyle = KOUDAN_COL; c.fill();
    c.lineWidth = 1.6; c.strokeStyle = '#fff'; c.stroke();
    c.fillStyle = '#fff'; c.font = '800 8.5px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(ch || '公', x, y + 0.5);
  }
  function drawKoudan(c) {
    if (!KPINS.length) return;
    var pinM = pinMode() === 'pin';
    c.save();
    for (var i = 0; i < KPINS.length; i++) {
      if (i === S.selK) continue;
      var s = pinScreen(KPINS[i]);
      if (s[0] < -30 || s[1] < -10 || s[0] > S.cw + 30 || s[1] > S.ch + 40) continue;
      (pinM ? drawKoudanPin : drawKoudanDot)(c, s[0], s[1], false, ktype(KPINS[i].k)[0]);
    }
    if (S.selK >= 0 && KPINS[S.selK]) { var t = pinScreen(KPINS[S.selK]); drawKoudanPin(c, t[0], t[1], true, ktype(KPINS[S.selK].k)[0]); }
    c.restore();
  }
  function fmtUnits(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  /* the two lines about a 公団 pin */
  function koudanText(kp) {
    var d = KOUDAN[kp.k], ty = ktype(kp.k);
    return [ty[1] + ' ' + d.name, [kp.pin >= 0 ? '総戸数 ' + fmtUnits(kp.n) + '戸' : '', d.units ? ty[2] + ' ' + fmtUnits(d.units) + '戸' : '', kp.est ? '建物は推定' : ''].filter(Boolean).join('・') || ty[1]];
  }
  function drawKoudanLabel(c, kp) {
    if (!KOUDAN || !KOUDAN[kp.k]) return;
    var s = pinScreen(kp), lt = koudanText(kp), l1 = lt[0], l2 = lt[1], l3 = daysLine(kp);
    if (s[0] < 0 || s[0] > S.cw || s[1] < 0 || s[1] > S.ch + 20) return;
    c.font = '700 13px ' + FONT;
    var w1 = Math.max(c.measureText(l1).width, l3 ? c.measureText(l3).width : 0);
    c.font = '600 12px ' + FONT;
    var w2 = c.measureText(l2).width;
    var w = Math.max(w1, w2) + 22, h = l3 ? 62 : 44, x = s[0] - w / 2, y = s[1] - 28 * 1.3 - h - 6;
    x = Math.max(6, Math.min(S.cw - w - (S.cw - w - 62 >= 6 ? 62 : 6), x));   /* clear of the buttons on the right */
    if (y < 6) y = s[1] + (l3 ? 24 : 10);
    roundRect(c, x, y, w, h, 9);
    c.fillStyle = 'rgba(10,14,24,.95)'; c.fill();
    c.lineWidth = 2; c.strokeStyle = KOUDAN_COL; c.stroke();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#fff'; c.font = '700 13px ' + FONT; c.fillText(l1, x + w / 2, y + 15);
    if (l3) c.fillText(l3, x + w / 2, y + 49);
    c.fillStyle = '#ffd1f0'; c.font = '600 12px ' + FONT; c.fillText(l2, x + w / 2, y + 31);
    c.textAlign = 'start'; c.textBaseline = 'alphabetic';
  }
  function pickKoudan(pt) {
    var hit = -1, best = 1e9, pinM = pinMode() === 'pin';
    for (var i = 0; i < KPINS.length; i++) {
      var s = pinScreen(KPINS[i]), d = Math.hypot(pt.x - s[0], pt.y - (pinM ? s[1] - 17 : s[1]));
      if (d < (pinM ? 21 : 13) && d <= best) { best = d; hit = i; }
    }
    return hit;
  }
  /* ---------- ピンに入れた日付: 記録中に集合住宅のピン（総戸数のピンと、公団・都営・区営・公社のピン。共同住宅の白い点は除く）を
     押すと、日付を入れる・取り消す札が出る。S.pinDates = [{lat, lon, d: ['2026-12-26', …]（新しい順）}] はブラウザに保存し、
     「まとめて保存」と「GPXから復元」にも入れる ---------- */
  var PD_NEAR = 5;   // m: the dates belong to the pin this near (the pins can move a little when their data are made again)
  function okDay(t) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t), d = m && new Date(+m[1], +m[2] - 1, +m[3], 12);
    return !!m && d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3];
  }
  function sortDays(a) { return a.filter(function (t, i) { return okDay(t) && a.indexOf(t) === i; }).sort().reverse(); }
  function cleanPinDates(l) {
    return (Array.isArray(l) ? l : []).filter(function (e) { return e && isFinite(e.lat) && isFinite(e.lon) && Array.isArray(e.d); })
      .map(function (e) { return { lat: +e.lat, lon: +e.lon, d: sortDays(e.d) }; }).filter(function (e) { return e.d.length; });
  }
  function loadPinDates() { S.pinDates = cleanPinDates(sget('pindates', [])); linkPinDates(); }
  /* a 公団 pin on a 総戸数 pin shares its dates */
  function pdOf(p) { return p.pin >= 0 ? PINS[p.pin].pd : p.pd; }
  function pdSet(p, e) { if (p.pin >= 0) PINS[p.pin].pd = e; else p.pd = e; if (e) e._p = p; }
  /* the pin at a place, and how far it is (squared, in map units) */
  function pinNear(lat, lon) {
    var w = rawW(lat, lon), r = PD_NEAR * unitsPerMeter(), b = null, bd = r * r;
    function see(p) {
      var dx = p.x - w[0], dy = p.y - w[1];
      if (dx < r && dx > -r && dx * dx + dy * dy <= bd) { bd = dx * dx + dy * dy; b = p; }
    }
    PINS.forEach(see);
    KPINS.forEach(function (p) { if (p.pin < 0) see(p); });
    return [b, bd];
  }
  function linkPinDates() {
    if (!G) return;
    PINS.concat(KPINS).forEach(function (p) { p.pd = null; });
    // the nearest first: a few pins are only 2 to 5 m apart
    S.pinDates.map(function (e) { e._p = null; return [e].concat(pinNear(e.lat, e.lon)); })
      .sort(function (a, b) { return a[2] - b[2]; })
      .forEach(function (t) { if (t[1] && !pdOf(t[1])) pdSet(t[1], t[0]); });
  }
  function dayText(t, short) {
    var y = +t.slice(0, 4) !== new Date().getFullYear() ? t.slice(0, 4) + '年' : '', md = +t.slice(5, 7) + '月' + +t.slice(8) + '日';
    return short ? y + md : y + md + '（' + WD[new Date(+t.slice(0, 4), +t.slice(5, 7) - 1, +t.slice(8), 12).getDay()] + '）';
  }
  /* the line of the label: the last three dates */
  function daysLine(p) {
    var e = pdOf(p), n = e ? e.d.length : 0;
    return n ? '日付 ' + e.d.slice(0, 3).map(function (t) { return dayText(t, true); }).join('・') + (n > 3 ? ' ほか' + (n - 3) + '件' : '') : '';
  }
  /* on the map: 12/26, and the year too when it is about a year ago or more */
  function dayTag(t) { return (Date.now() - ymdStart(t) > 330 * 864e5 ? t.slice(0, 4) + '/' : '') + +t.slice(5, 7) + '/' + +t.slice(8); }
  /* the last date below each pin that has one; not when the map is zoomed out, where the dates would cover it */
  function drawPinDates(c) {
    if (S.view.s < 0.8 || !S.pinDates.length) return;
    c.save();
    c.font = '700 11px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
    S.pinDates.forEach(function (e) {
      if (!e._p) return;
      var s = pinScreen(e._p);
      if (s[0] < -30 || s[1] < -30 || s[0] > S.cw + 30 || s[1] > S.ch + 30) return;
      var t = dayTag(e.d[0]), w = c.measureText(t).width + 10;
      roundRect(c, s[0] - w / 2, s[1] + 3, w, 16, 5);
      c.fillStyle = 'rgba(10,14,24,.92)'; c.fill();
      c.lineWidth = 1.2; c.strokeStyle = 'rgba(255,255,255,.85)'; c.stroke();
      c.fillStyle = '#fff'; c.fillText(t, s[0], s[1] + 11.5);
    });
    c.restore();
  }
  var elPd = q('.izm-pd'), elPdIn = q('.izm-pd-in'), pdPin = null;
  /* the pin whose card is open: the pin pressed while recording */
  function pdWant() {
    if (!S.rec || !S.pinsOn || S.memoMode || S.corrMode || S.hand || S.pick) return null;
    return (S.selPin >= 0 ? PINS[S.selPin] : S.selK >= 0 ? KPINS[S.selK] : null) || null;
  }
  function pdFill() {
    var t = pdPin.k >= 0 && pdPin.pin !== undefined ? koudanText(pdPin) : null, e = pdOf(pdPin);
    q('.izm-pd-t').innerHTML = t ? esc(t[0]) + '<small>' + esc(t[1]) + '</small>' : '総戸数 ' + pdPin.n + '戸';
    q('.izm-pd-l').innerHTML = (e ? e.d : []).map(function (d) {
      return '<div><span>' + dayText(d) + '</span><button type="button" class="izm-btn" data-act="pddel" data-day="' + d + '">取消</button></div>';
    }).join('');
  }
  /* called with every drawing: opens, fills, closes and moves the card */
  function pdPlace() {
    var p = pdWant();
    if (p !== pdPin) {
      pdPin = p;
      if (!p) elPdIn.blur();
      elPd.hidden = !p;
      if (p) { elPdIn.value = ymdToday(); pdFill(); }
    }
    if (!p) return;
    var sp = pinScreen(p), w = elPd.offsetWidth, h = elPd.offsetHeight, lift = pinMode() !== 'pin' ? 8 : p.pin !== undefined ? 37 : 28;
    var off = sp[0] < -20 || sp[0] > S.cw + 20 || sp[1] < -20 || sp[1] > S.ch + 40;
    elPd.style.visibility = off ? 'hidden' : '';
    if (off) return;
    // clear of the buttons on the right when there is room
    var left = Math.max(8, Math.min(S.cw - w - (S.cw - w - 64 >= 8 ? 64 : 8), sp[0] - w / 2)), up = sp[1] - lift - h - 10 >= 8;
    elPd.style.left = Math.round(left) + 'px';
    elPd.style.top = Math.round(up ? sp[1] - lift - h - 10 : sp[1] + 26) + 'px';
    elPd.style.setProperty('--ax', Math.round(Math.max(14, Math.min(w - 14, sp[0] - left))) + 'px');
    elPd.classList.toggle('izm-up', up); elPd.classList.toggle('izm-down', !up);
  }
  function pdClose() { S.selPin = -1; S.selK = -1; draw(); }
  function pdSaved(ok) {
    if (!ok) { toast('保存領域がいっぱいのため、ブラウザに保存できませんでした', 5000); loadPinDates(); }
    if (pdPin) pdFill();
    draw();
  }
  function pdAdd() {
    var d = elPdIn.value;
    if (!pdPin) return;
    elPdIn.blur();
    if (!okDay(d)) { toast('日付を選んでください'); return; }
    var e = pdOf(pdPin);
    if (e && e.d.indexOf(d) >= 0) { toast(dayText(d, true) + 'は入っています'); return; }
    if (!e) {
      var ll = toLL(pdPin.x, pdPin.y);
      e = { lat: ll[0], lon: ll[1], d: [] };
      S.pinDates.push(e); pdSet(pdPin, e);
    }
    e.d = sortDays(e.d.concat(d));
    pdSaved(sset('pindates', S.pinDates));
  }
  function pdDel(d) {
    var e = pdPin && pdOf(pdPin);
    if (!e) return;
    e.d = e.d.filter(function (t) { return t !== d; });
    if (!e.d.length) { pdSet(pdPin, null); S.pinDates = S.pinDates.filter(function (x) { return x !== e; }); }
    toast(dayText(d, true) + 'を取り消しました');
    pdSaved(sset('pindates', S.pinDates));
  }
  /* ---------- 公園: a blue pin with a white P (parks-v1.json, from OpenStreetMap) ---------- */
  var PARKS = null, parksLoading = false, parksWait = [], PARK_COL = '#1479ff';
  function loadParks(cb) {
    if (PARKS) { if (cb) cb(true); return; }
    if (cb) parksWait.push(cb);
    if (parksLoading) return;
    parksLoading = true;
    function done(ok) {
      parksLoading = false;
      var list = parksWait; parksWait = [];
      list.forEach(function (f) { f(ok); });
      updateButtons(); draw();
    }
    var x = new XMLHttpRequest();
    x.open('GET', BASE + 'parks-v1.json?v=' + Math.floor(Date.now() / 3600000), true);
    x.onload = function () {
      if (x.status >= 200 && x.status < 300) {
        try {
          PARKS = (JSON.parse(x.responseText).p || []).map(function (r) { return { x: +r[0], y: +r[1], name: String(r[2] || ''), m2: +r[3] || 0 }; })
            .filter(function (pk) { return isFinite(pk.x) && isFinite(pk.y); });
          done(true); return;
        } catch (e) {}
      }
      if (x.status === 404) { PARKS = []; done(true); return; }   // the data is not made yet
      done(false);
    };
    x.onerror = function () { done(false); };
    x.send();
  }
  /* 'pin' when the map is close, 'badge' (a round mark with P) farther, 'dot' for the whole ward */
  function parkMode() { var s = S.view.s; return s >= 0.5 ? 'pin' : s >= 0.2 ? 'badge' : 'dot'; }
  function drawParkPin(c, x, y, big) {
    var k = big ? 1.3 : 1, r = 8.6 * k, h = 23 * k;
    c.save();
    c.translate(x, y);
    c.beginPath(); c.ellipse(0, 0, 4.5 * k, 1.8 * k, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(0,0,0,.45)'; c.fill();
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-2.5 * k, -5 * k, -r, -8.5 * k, -r, -h + r);
    c.arc(0, -h + r, r, Math.PI, 0);
    c.bezierCurveTo(r, -8.5 * k, 2.5 * k, -5 * k, 0, 0);
    c.closePath();
    c.fillStyle = PARK_COL; c.fill();
    c.lineWidth = 1.6; c.strokeStyle = '#fff'; c.stroke();
    c.fillStyle = '#fff'; c.font = '800 ' + (11.5 * k).toFixed(1) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('P', 0.3 * k, -h + r + 0.8 * k);
    c.restore();
  }
  function drawParkBadge(c, x, y) {
    c.beginPath(); c.arc(x, y, 6.6, 0, Math.PI * 2); c.fillStyle = PARK_COL; c.fill();
    c.lineWidth = 1.3; c.strokeStyle = '#fff'; c.stroke();
    c.fillStyle = '#fff'; c.font = '800 9px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('P', x + 0.3, y + 0.6);
  }
  function drawParkDot(c, x, y) {
    c.beginPath(); c.arc(x, y, 2.6, 0, Math.PI * 2); c.fillStyle = PARK_COL; c.fill();
    c.lineWidth = 0.8; c.strokeStyle = 'rgba(255,255,255,.85)'; c.stroke();
  }
  function drawParks(c) {
    if (!PARKS || !PARKS.length) return;
    var mode = parkMode(), fn = mode === 'pin' ? drawParkPin : mode === 'badge' ? drawParkBadge : drawParkDot;
    c.save();
    for (var i = PARKS.length - 1; i >= 0; i--) {
      if (i === S.selPark) continue;
      var s = pinScreen(PARKS[i]);
      if (s[0] < -30 || s[1] < -10 || s[0] > S.cw + 30 || s[1] > S.ch + 40) continue;
      fn(c, s[0], s[1], false);
    }
    if (S.selPark >= 0 && PARKS[S.selPark]) { var t = pinScreen(PARKS[S.selPark]); (mode === 'dot' ? drawParkBadge : drawParkPin)(c, t[0], t[1], true); }
    c.restore();
  }
  function drawParkLabel(c, pk) {
    var s = pinScreen(pk), txt = pk.name || '公園';
    if (s[0] < 0 || s[0] > S.cw || s[1] < 0 || s[1] > S.ch + 20) return;
    c.font = '700 13px ' + FONT;
    var lift = parkMode() === 'dot' ? 10 : 23 * 1.3;
    var w = c.measureText(txt).width + 20, h = 28, x = s[0] - w / 2, y = s[1] - lift - h - 6;
    x = Math.max(6, Math.min(S.cw - w - 6, x));
    if (y < 6) y = s[1] + 10;
    roundRect(c, x, y, w, h, 8);
    c.fillStyle = 'rgba(10,14,24,.95)'; c.fill();
    c.lineWidth = 1.5; c.strokeStyle = PARK_COL; c.stroke();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(txt, x + w / 2, y + h / 2 + 0.5);
    c.textAlign = 'start'; c.textBaseline = 'alphabetic';
  }
  function pickPark(pt) {
    var hit = -1, best = 1e9, mode = parkMode();
    if (!PARKS) return -1;
    for (var i = 0; i < PARKS.length; i++) {
      var s = pinScreen(PARKS[i]), d = Math.hypot(pt.x - s[0], pt.y - (mode === 'pin' ? s[1] - 14 : s[1]));
      if (d < (mode === 'pin' ? 18 : 12) && d <= best) { best = d; hit = i; }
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
  function drawMemoPin(c, x, y, big, small, fill, blank) {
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
    if (!blank) {   // the lines: there is something to read
      c.lineCap = 'round'; c.lineWidth = 1.8 * k; c.strokeStyle = '#fff';
      c.beginPath();
      c.moveTo(bx + 5 * k, by + 5 * k); c.lineTo(bx + w - 5 * k, by + 5 * k);
      c.moveTo(bx + 5 * k, by + 10 * k); c.lineTo(bx + w - 8.5 * k, by + 10 * k);
      c.stroke();
    }
    c.restore();
  }
  function drawMemos(c) {
    var v = S.view, small = memoSmall(), d = S.memoDlg, sel = null;
    for (var i = 0; i < S.memos.length; i++) {
      var m = S.memos[i];
      if (d && d.id === m.id) { sel = m; continue; }
      var w = memoW(m), sp = turnPt(v.tx + w[0] * v.s, v.ty + w[1] * v.s), x = sp[0], y = sp[1];
      if (x < -30 || y < -10 || x > S.cw + 30 || y > S.ch + 40) continue;
      drawMemoPin(c, x, y, false, small, memoColor(m.c).fill, !m.text);
    }
    if (d) {
      var p = d.mode === 'new' ? [d.x, d.y] : sel ? memoW(sel) : null;
      var col = d.mode === 'view' ? (sel && sel.c) : d.color;
      if (p) { var dp = turnPt(v.tx + p[0] * v.s, v.ty + p[1] * v.s); drawMemoPin(c, dp[0], dp[1], true, false, memoColor(col).fill, !!sel && !sel.text); }
    }
  }
  function pickMemo(pt) {
    var hit = null, best = 1e9, v = S.view, lift = memoSmall() ? 12.5 : 14.5;
    for (var i = 0; i < S.memos.length; i++) {
      var w = memoW(S.memos[i]), mp = turnPt(v.tx + w[0] * v.s, v.ty + w[1] * v.s), d = Math.hypot(pt.x - mp[0], pt.y - (mp[1] - lift));
      if (d < 20 && d <= best) { best = d; hit = S.memos[i]; }
    }
    return hit;
  }
  /* draw a source rect of a tile image onto the device-pixel rect of world rect wr (identity transform) */
  function drawTileImg(c, im, sx, sy, sw, sh, wr, k, ox, oy, dpr) {
    var dx0 = Math.round(dpr * (ox + wr[0] * k)), dy0 = Math.round(dpr * (oy + wr[1] * k));
    var dx1 = Math.round(dpr * (ox + wr[2] * k)), dy1 = Math.round(dpr * (oy + wr[3] * k));
    if (dx1 <= dx0 || dy1 <= dy0) return;
    var e = c === ctx && turned() ? 0.6 : 0;   // turned tiles overlap a little so that no seams show
    c.drawImage(im, sx, sy, sw, sh, dx0 - e, dy0 - e, dx1 - dx0 + 2 * e, dy1 - dy0 + 2 * e);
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
    turnCss(c, dpr);
    c.transform(k, 0, 0, k, ox, oy);
    if (OUT_PATH) c.clip(OUT_PATH);
    else {
      c.beginPath();
      for (var i = 0; i < OUT.length; i++) { if (i) c.lineTo(OUT[i][0], OUT[i][1]); else c.moveTo(OUT[i][0], OUT[i][1]); }
      c.closePath();
      c.clip();
    }
    turnDev(c, dpr);
  }
  function drawLines(c, k, ox, oy, dpr, x0, y0, x1, y1) {
    if (!LINES.length) return;
    var lw = Math.max(1.1, Math.min(3, 0.9 + k * 2.2));
    c.save();
    turnCss(c, dpr);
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
  /* ---------- 住居（青）と住居ではない所（赤）: landuse-v1.json（板橋区の建物は PLATEAU、土地は OpenStreetMap と PLATEAU）
     kind 0 = a house, 1 = a building not lived in (shop, school, temple...), 2 = land not lived in (park, parking...) */
  var LU = null, luLoading = false, luFailed = false, luWait = [], LU_MIN_K = 0.45, LU_CELL = 48;
  function loadLU(cb) {
    if (LU) { if (cb) cb(true); return; }
    if (cb) luWait.push(cb);
    if (luLoading) return;
    luLoading = true;
    function done(ok) {
      luLoading = false; luFailed = !ok;
      var list = luWait; luWait = [];
      list.forEach(function (f) { f(ok); });
    }
    var x = new XMLHttpRequest();
    x.open('GET', BASE + 'landuse-v1.json?v=' + Math.floor(Date.now() / 3600000), true);
    x.onload = function () {
      if (x.status >= 200 && x.status < 300) {
        try { LU = decodeLU(JSON.parse(x.responseText)); done(true); luChanged(); return; } catch (e) {}
      }
      done(false);
    };
    x.onerror = function () { done(false); };
    x.send();
  }
  function decodeLU(d) {
    var q = d.q || 4, list = d.b || [], n = list.length, total = 0, i, j;
    for (i = 0; i < n; i++) total += (list[i].length - 1) >> 1;
    var P = new Float32Array(total * 2), off = new Int32Array(n + 1), kind = new Uint8Array(n), bb = new Float32Array(n * 4), k = 0;
    var gx0 = 1e18, gy0 = 1e18, gx1 = -1e18, gy1 = -1e18;
    for (i = 0; i < n; i++) {
      var r = list[i], x = r[1], y = r[2], a0 = 1e18, b0 = 1e18, a1 = -1e18, b1 = -1e18;
      kind[i] = r[0]; off[i] = k;
      for (j = 1; j < r.length; j += 2) {
        if (j > 1) { x += r[j]; y += r[j + 1]; }
        var wx = x / q, wy = y / q;
        P[k++] = wx; P[k++] = wy;
        if (wx < a0) a0 = wx; if (wx > a1) a1 = wx; if (wy < b0) b0 = wy; if (wy > b1) b1 = wy;
      }
      bb[4 * i] = a0; bb[4 * i + 1] = b0; bb[4 * i + 2] = a1; bb[4 * i + 3] = b1;
      if (a0 < gx0) gx0 = a0; if (b0 < gy0) gy0 = b0; if (a1 > gx1) gx1 = a1; if (b1 > gy1) gy1 = b1;
    }
    off[n] = k;
    var nx = Math.max(1, Math.ceil((gx1 - gx0) / LU_CELL) + 1), ny = Math.max(1, Math.ceil((gy1 - gy0) / LU_CELL) + 1), cells = new Array(nx * ny);
    for (i = 0; i < n; i++) {
      var cx0 = Math.floor((bb[4 * i] - gx0) / LU_CELL), cx1 = Math.floor((bb[4 * i + 2] - gx0) / LU_CELL);
      var cy0 = Math.floor((bb[4 * i + 1] - gy0) / LU_CELL), cy1 = Math.floor((bb[4 * i + 3] - gy0) / LU_CELL);
      for (var cy = cy0; cy <= cy1; cy++) for (var cx = cx0; cx <= cx1; cx++) {
        var c = cy * nx + cx;
        (cells[c] || (cells[c] = [])).push(i);
      }
    }
    return { n: n, P: P, off: off, kind: kind, bb: bb, gx0: gx0, gy0: gy0, nx: nx, ny: ny, cells: cells, mark: new Uint32Array(n), stamp: 0, date: d.date || '' };
  }
  function luInside(i, x, y) {
    var P = LU.P, a = LU.off[i], b = LU.off[i + 1], inside = false;
    for (var j = a, k = b - 2; j < b; k = j, j += 2) {
      var xi = P[j], yi = P[j + 1], xk = P[k], yk = P[k + 1];
      if ((yi > y) !== (yk > y) && x < (xk - xi) * (y - yi) / (yk - yi) + xi) inside = !inside;
    }
    return inside;
  }
  /* 1 = a house at (x, y), 2 = a place not lived in, 0 = nothing known */
  function luProbe(x, y) {
    if (!LU) return 0;
    var cx = Math.floor((x - LU.gx0) / LU_CELL), cy = Math.floor((y - LU.gy0) / LU_CELL);
    if (cx < 0 || cy < 0 || cx >= LU.nx || cy >= LU.ny) return 0;
    var list = LU.cells[cy * LU.nx + cx], land = false;
    if (!list) return 0;
    for (var k = 0; k < list.length; k++) {
      var i = list[k], b = LU.bb;
      if (x < b[4 * i] || x > b[4 * i + 2] || y < b[4 * i + 1] || y > b[4 * i + 3]) continue;
      if (!luInside(i, x, y)) continue;
      if (LU.kind[i] === 0) return 1;
      if (LU.kind[i] === 1) return 2;
      land = true;
    }
    return land ? 2 : 0;
  }
  var LU_FILL = ['rgba(37,99,235,.48)', 'rgba(220,38,38,.5)', 'rgba(220,38,38,.26)'];
  var LU_BOX_PX = 20;     // a building smaller than this on the screen (device px) is drawn as its box: much faster when zoomed out
  function drawLU(c, k, ox, oy, dpr, x0, y0, x1, y1) {
    if (!S.luOn || !LU || k < LU_MIN_K) return;
    var L = LU, cx0 = Math.max(0, Math.floor((x0 - L.gx0) / LU_CELL)), cx1 = Math.min(L.nx - 1, Math.floor((x1 - L.gx0) / LU_CELL));
    var cy0 = Math.max(0, Math.floor((y0 - L.gy0) / LU_CELL)), cy1 = Math.min(L.ny - 1, Math.floor((y1 - L.gy0) / LU_CELL));
    if (cx0 > cx1 || cy0 > cy1) return;
    var st = ++L.stamp, paths = [[], [], []];
    for (var cy = cy0; cy <= cy1; cy++) for (var cx = cx0; cx <= cx1; cx++) {
      var list = L.cells[cy * L.nx + cx];
      if (!list) continue;
      for (var q = 0; q < list.length; q++) {
        var i = list[q];
        if (L.mark[i] === st) continue;
        L.mark[i] = st;
        paths[L.kind[i]].push(i);
      }
    }
    c.save();
    turnCss(c, dpr);
    var bb = L.bb, box = k * dpr;
    [2, 0, 1].forEach(function (kd) {
      var ids = paths[kd];
      if (!ids.length) return;
      c.beginPath();
      for (var m = 0; m < ids.length; m++) {
        var i = ids[m], a = L.off[i], b = L.off[i + 1];
        if (kd !== 2) {
          var bw = bb[4 * i + 2] - bb[4 * i], bh = bb[4 * i + 3] - bb[4 * i + 1];
          if ((bw > bh ? bw : bh) * box < LU_BOX_PX) { c.rect(ox + bb[4 * i] * k, oy + bb[4 * i + 1] * k, bw * k, bh * k); continue; }
        }
        c.moveTo(ox + L.P[a] * k, oy + L.P[a + 1] * k);
        for (var j = a + 2; j < b; j += 2) c.lineTo(ox + L.P[j] * k, oy + L.P[j + 1] * k);
        c.closePath();
      }
      c.fillStyle = LU_FILL[kd]; c.fill();
      if (kd !== 2 && k >= 1.2) { c.lineWidth = 0.8; c.strokeStyle = kd === 0 ? 'rgba(30,64,175,.85)' : 'rgba(153,27,27,.85)'; c.stroke(); }
    });
    c.restore();
  }
  /* the houses arrived after the roads of the ward were looked at: count the households beside them again */
  function luChanged() {
    draw();
    if (RP.W && !RP.W.valued && !RP.building && GRAPH) {
      rtValues(); rtRebuild();
      if (S.nav) navReplan(true);
      rtRender(); draw();
    }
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
    turnCss(c, dpr);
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
    if (roads && c === ctx) drawLU(c, k, ox, oy, dpr, x0, y0, x1, y1);
    if (roads) drawRoads(c, k, ox, oy, dpr, x0, y0, x1, y1);
    c.restore();
    drawLines(c, k, ox, oy, dpr, x0, y0, x1, y1);
  }
  function render() {
    raf = 0;
    if (!ready || S.black) return;
    var again = rotStep();
    var v = S.view, d = S.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, cv.width, cv.height);
    var vb = viewBounds(), x0 = vb[0], y0 = vb[1], x1 = vb[2], y1 = vb[3];
    drawMap(ctx, v.s, v.tx, v.ty, d, x0, y0, x1, y1, viewZoom(v.s, d), true, true);
    turnCss(ctx, d);
    var map = function (x, y) { return [v.tx + x * v.s, v.ty + y * v.s]; };
    for (var i = S.routes.length - 1; i >= 0; i--) {
      var r = S.routes[i];
      if (S.shown[r.id]) drawRoute(ctx, r, PAL[(r.c || 0) % PAL.length], map, 1, false);
    }
    if (S.rec) drawRoute(ctx, S.rec, REC_COLOR, map, 1, true);
    if (S.rt || S.nav) drawRt(ctx, x0, y0, x1, y1);
    if (S.hand && HAND) drawHandDraft(ctx, map);
    // pins, memos, the user's dot and labels stand upright at their (turned) places
    ctx.setTransform(d, 0, 0, d, 0, 0);
    if (S.parksOn) drawParks(ctx);
    if (S.pinsOn) { drawApts(ctx, x0, y0, x1, y1); drawPinDates(ctx); drawPins(ctx); drawKoudan(ctx); }
    drawMemos(ctx);
    drawLocation(ctx);
    pdPlace();
    if (S.pinsOn && S.selPin >= 0 && !pdPin) drawPinLabel(ctx, PINS[S.selPin]);
    if (S.pinsOn && S.selK >= 0 && KPINS[S.selK] && !pdPin) drawKoudanLabel(ctx, KPINS[S.selK]);
    if (S.parksOn && PARKS && S.selPark >= 0 && PARKS[S.selPark]) drawParkLabel(ctx, PARKS[S.selPark]);
    drawPick(ctx);
    placePick();
    if (again) draw();
  }

  /* ---------- status ---------- */
  function setStatus(html, warn) {
    elStatus.innerHTML = html;
    elStatus.classList.toggle('izm-warn', !!warn);
  }
  function updateStatus() {
    if (elRt) elRt.hidden = !S.rt || S.corrMode || S.memoMode || S.hand;
    if (S.corrMode || S.memoMode || S.rt || S.hand) { elTop.hidden = true; return; }
    elTop.hidden = false;
    if (!ready) return setStatus('地図を読み込み中…', false);
    if (S.gpsErr && !S.fix) return setStatus(esc(S.gpsErr), true);
    if (!S.gpsOn) return setStatus('「現在地へ」を押すと位置情報を使います', false);
    if (!S.fix) return setStatus('現在地を取得中…', false);
    if (Date.now() - S.lastFixAt > 30000) return setStatus('位置情報の更新が止まっています', true);
    if (S.fix.acc >= 500) return setStatus('おおよその位置しか届いていません（誤差 ±' + fmtDist(S.fix.acc) + '）。端末の設定で「正確な位置情報」をオンにしてください', true);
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
    btn.lu.classList.toggle('izm-on', S.luOn);
    btn.parks.classList.toggle('izm-on', S.parksOn);
    btn.route.classList.toggle('izm-on', S.rt);
    var osm = [S.roadsOn ? '道路' : '', S.luOn ? '土地' : '', S.parksOn && PARKS && PARKS.length ? '公園' : ''].filter(Boolean);
    elOsm.hidden = !osm.length;
    elOsmT.textContent = osm.join('・');
    elPlt.hidden = !S.luOn && !(S.pinsOn && APTN && S.view.s >= 0.5);
    elLegend.hidden = !S.pinsOn || !PINS.length;
    blackShow();
    q('.izm-lg-k').hidden = !KPINS.length;
    q('.izm-lg-a').hidden = !APTN;
    q('.izm-badge').hidden = !G || Math.sqrt(S.corr.dx * S.corr.dx + S.corr.dy * S.corr.dy) / unitsPerMeter() < 0.5;
    if (S.rec) { btn.rec.classList.add('izm-recon'); btn.rec.innerHTML = ICON.stop + '<span>停止</span>'; }
    else { btn.rec.classList.remove('izm-recon'); btn.rec.innerHTML = ICON.rec + '<span>記録開始</span>'; }
    btn.full.innerHTML = S.fs ? ICON.unfull + '<span>戻る</span>' : ICON.full + '<span>全画面</span>';
    elHud.hidden = !S.rec;
    updateHud();
    fitSide();
  }
  /* ---------- the long-pressed place: its 座標 (緯度, 経度) with a button that copies them ---------- */
  function pickText(w) { var ll = toLL(w[0], w[1]); return ll[0].toFixed(6) + ', ' + ll[1].toFixed(6); }
  function showPick(w) {
    S.pick = { w: w, text: pickText(w) };
    elPickT.textContent = S.pick.text;
    var b = elPick.querySelector('[data-act=pickcopy]');
    b.textContent = '座標をコピー'; b.disabled = false;
    elPick.hidden = false;
    placePick(); draw();
  }
  function closePick() {
    if (!S.pick) return;
    S.pick = null; elPick.hidden = true; draw();
  }
  /* the card stands just above the place (below it near the top of the map) and moves with the map */
  function placePick() {
    if (!S.pick) return;
    var v = S.view, sp = turnPt(v.tx + S.pick.w[0] * v.s, v.ty + S.pick.w[1] * v.s), cw = elPick.offsetWidth, ch = elPick.offsetHeight;
    var off = sp[0] < -20 || sp[0] > S.cw + 20 || sp[1] < -20 || sp[1] > S.ch + 20 || S.memoMode || S.corrMode || S.hand;
    elPick.style.visibility = off ? 'hidden' : '';
    if (off) return;
    var left = Math.max(8, Math.min(S.cw - cw - 8, sp[0] - cw / 2)), up = sp[1] - ch - 18 >= 8;
    elPick.style.left = Math.round(left) + 'px';
    elPick.style.top = Math.round(up ? sp[1] - ch - 18 : sp[1] + 18) + 'px';
    elPick.style.setProperty('--ax', Math.round(Math.max(14, Math.min(cw - 14, sp[0] - left))) + 'px');
    elPick.classList.toggle('izm-up', up); elPick.classList.toggle('izm-down', !up);
  }
  function drawPick(c) {
    if (!S.pick || (!S.nav && RP.start && RP.start[0] === S.pick.w[0] && RP.start[1] === S.pick.w[1])) return;
    var v = S.view, sp = turnPt(v.tx + S.pick.w[0] * v.s, v.ty + S.pick.w[1] * v.s);
    c.beginPath(); c.arc(sp[0], sp[1], 7, 0, Math.PI * 2); c.fillStyle = 'rgba(255,255,255,.95)'; c.fill();
    c.lineWidth = 2.5; c.strokeStyle = '#0b1220'; c.stroke();
    c.beginPath(); c.arc(sp[0], sp[1], 2.5, 0, Math.PI * 2); c.fillStyle = '#0b1220'; c.fill();
  }
  /* copy a text (with the tap that asked for it); done(true / false) */
  function copyText(text, done) {
    function old() {
      var ta = document.createElement('textarea'), ok = false;
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;font-size:16px';
      document.body.appendChild(ta);
      try { ta.focus(); ta.select(); ta.setSelectionRange(0, text.length); ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try { navigator.clipboard.writeText(text).then(function () { done(true); }, old); } catch (e) { old(); }
    } else old();
  }
  function pickCopy() {
    if (!S.pick) return;
    var text = S.pick.text, b = elPick.querySelector('[data-act=pickcopy]');
    copyText(text, function (ok) {
      if (ok) {
        b.textContent = 'コピーしました'; b.disabled = true;
        toast('座標をコピーしました（' + text + '）', 2500);
        setTimeout(function () { if (S.pick && S.pick.text === text) closePick(); }, 1500);
      } else {
        // copying is not allowed here: the numbers can be selected and copied by hand
        try { var r = document.createRange(); r.selectNodeContents(elPickT); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); } catch (e) {}
        toast('コピーできませんでした。座標の数字を長押しして、コピーしてください', 4500);
      }
    });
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
  /* ---------- 現在地は道に合わせる（MM）: S.pos = where the user is on the map. 記録（軌跡）は GPS のまま ---------- */
  var HERE = { b: null, x: 0, y: 0, acc: 0, at: 0, tried: 0 };
  function hereW() { return S.pos ? [S.pos[0], S.pos[1]] : toW(S.fix.lat, S.fix.lon); }
  function hereFix(f, gap) {
    var p = toW(f.lat, f.lon), q = f.q || 'ok', old = S.pos, held = old && f.t - HERE.at < 10000, to = p;
    if (!S.roadFit) { S.pos = p; return; }
    // a slip or a very rough fix: the spot stays where it is until the next fixes agree
    if (q !== 'ok' && q !== 'still') { if (!held) S.pos = p; return; }
    HERE.at = f.t;
    if (GRAPH) {
      // begun anew after a long time without fixes, and when the first rough fixes (indoors, just switched on) get good
      var b = HERE.b, isNew = !b || gap > 60000 || (HERE.acc > 20 && f.acc < HERE.acc / 2);
      if (isNew) { b = HERE.b = MM.begin(5); HERE.acc = f.acc; }
      var d = Math.sqrt((p[0] - HERE.x) * (p[0] - HERE.x) + (p[1] - HERE.y) * (p[1] - HERE.y)) / unitsPerMeter();
      if (isNew || (q === 'ok' && d >= Math.max(4, f.acc * 0.6))) { MM.push(b, GRAPH, p[0], p[1], f.acc || 8, f.t / 1000); HERE.x = p[0]; HERE.y = p[1]; }
      var h = MM.here(b.e, GRAPH, p[0], p[1], f.acc);
      to = [h.x, h.y];
    } else if (Date.now() - HERE.tried > 30000) { HERE.tried = Date.now(); loadGraph(function () {}); }
    // standing still, the wobble of the fixes hardly moves the spot
    if (q === 'still' && held) to = [old[0] + (to[0] - old[0]) * 0.2, old[1] + (to[1] - old[1]) * 0.2];
    S.pos = to;
  }
  /* after 補正 or the switch: from the last fix */
  function hereAnew() { HERE.b = null; S.pos = null; if (S.fix) hereFix(S.fix, 0); }
  function setRoadFit() {
    S.roadFit = !S.roadFit;
    sset('roadfit', S.roadFit);
    hereAnew(); openCorr(); draw();
    toast(S.roadFit ? '現在地を道に合わせます' : '現在地をGPSのまま表示します', 2200);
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
    S.fix.q = fixCheck(S.fix);
    hereFix(S.fix, gap);
    refreshPlace();
    if (S.rec) addPoint(S.fix, gap);
    if (S.rtWantHere) {
      S.rtWantHere = false;
      centerOnW(hereW());
      if (RP.W && !RP.building && !S.nav && !RP.start) { rtPlanFromHere(false); rtRender(); draw(); }
    }
    if (S.pendingCenter) {
      S.pendingCenter = false;
      S.follow = true;
      followNow(true);
      if (S.outside) toast(AREA_NAME + 'の外にいます（境界まで' + fmtAway(S.outDist) + '）', 4000);
      updateButtons();
    }
    if (!S.follow && (S.rec || S.nav) && !S.pendingCenter && !S.memoMode && !S.corrMode && !S.hand && !S.pick && !(pdPin && (now - touchAt < FOLLOW_BACK || document.activeElement === elPdIn)) &&
        now - (S.lastGesture || 0) > FOLLOW_BACK) { S.follow = true; updateButtons(); }
    if (S.follow) followNow();
    if (S.nav) navOnFix();
    updateStatus();
    draw();
  }
  /* GPS slips: a fix farther from the last good one than a walk could go is not used until the next fix agrees with it;
     standing still (speed about 0), the wobble of the fixes is not a move */
  var GOOD = null, PEND = null;
  function fixCheck(f) {
    if (f.acc > 60) return 'bad';
    var p = rawW(f.lat, f.lon), upm = unitsPerMeter(), now = f.t;
    if (!GOOD || now - GOOD.t > 60000) { GOOD = { x: p[0], y: p[1], t: now }; PEND = null; return 'ok'; }
    var d = Math.sqrt((p[0] - GOOD.x) * (p[0] - GOOD.x) + (p[1] - GOOD.y) * (p[1] - GOOD.y)) / upm;
    var dt = Math.max(1, (now - GOOD.t) / 1000);
    if (d > 3 * dt + 8 + Math.min(f.acc, 30)) {
      // the next fix agrees (no farther than a walk from it): the user really is there
      if (PEND && Math.sqrt((p[0] - PEND.x) * (p[0] - PEND.x) + (p[1] - PEND.y) * (p[1] - PEND.y)) / upm <= Math.max(12, f.acc) + 3 * Math.max(1, (now - PEND.t) / 1000)) {
        GOOD = { x: p[0], y: p[1], t: now }; PEND = null; return 'ok';
      }
      PEND = { x: p[0], y: p[1], t: now };
      return 'jump';
    }
    PEND = null;
    if (f.speed != null && f.speed < 0.4 && d < Math.max(10, f.acc)) return 'still';
    GOOD = { x: p[0], y: p[1], t: now };
    return 'ok';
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
    tiltStep(e.beta);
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
        else toast('方位の利用が許可されていないため、向きは表示されません' + (S.tilt ? '。「縦のときだけ表示」も使えません' : ''), 4500);
      }).catch(function () { S.oriAsked = false; });
    } else listenOri();
  }

  /* ---------- wake lock ---------- */
  function requestWake() {
    if (!(S.rec || S.nav) || S.wake || !navigator.wakeLock || document.visibilityState !== 'visible') return;
    navigator.wakeLock.request('screen').then(function (w) {
      S.wake = w;
      w.addEventListener('release', function () { if (S.wake === w) S.wake = null; });
      if (!S.rec && !S.nav) releaseWake();
    }).catch(function () {});
  }
  function releaseWake() {
    var w = S.wake; S.wake = null;
    if (w) w.release().catch(function () {});
  }

  /* ---------- 記録中の黒い画面: 記録中に地図の何もない所をタップすると、画面全体を黒で覆う（もう一度タップで戻す）。
     画面は点いたまま（記録と音声の案内は続く）で、地図は描かない ---------- */
  var blackEl = null, blackT = 0, noteT = 0;
  /* 自動: 記録中、最後に画面をさわってから S.blackSec 秒たつと黒くする（S.blackAuto = false: しない） */
  var touchAt = Date.now(), autoT = 0, autoDue = 0;
  function touched() { touchAt = Date.now(); }
  ['pointerdown', 'pointermove', 'touchstart', 'touchmove', 'wheel', 'click', 'keydown', 'input'].forEach(function (t) {
    document.addEventListener(t, touched, { capture: true, passive: true });
  });
  function blackArm() {
    clearTimeout(autoT); autoT = 0;
    if (!S.rec || S.black || !S.blackAuto) return;
    var ms = Math.max(50, touchAt + S.blackSec * 1000 - Date.now());
    autoDue = Date.now() + ms;
    autoT = setTimeout(blackDue, ms);
  }
  /* the user is in the middle of something */
  function blackBusy() {
    var el = document.activeElement;
    return nPtr > 0 || S.hand || S.memoMode || S.corrMode || !elDialog.hidden || !!(el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  }
  function blackDue() {
    autoT = 0;
    // the app was away, or the user is in the middle of something: counted anew from now
    var now = Date.now();
    if (blackBusy() || now - autoDue > 2000 || document.visibilityState !== 'visible') touchAt = now;
    if (S.rec && S.blackAuto && now - touchAt >= S.blackSec * 1000 - 60) blackOn(); else blackArm();
  }
  /* 縦のときだけ表示: 記録中、iPhoneを縦に起こすと地図を出し、寝かせる・横向き・逆さにすると黒くする（S.tilt = false: しない）。
     傾きは向きと同じセンサーの beta（0 = 水平、90 = 縦に立てた状態）で、sin(beta) = 上の端がどれだけ上を向いているか。
     秒数の設定やタップで黒くした後は、一度縦でなくしてから縦に起こすと地図が出る */
  var TILT_UP = Math.sin(35 * DEG), TILT_DOWN = Math.sin(25 * DEG);   // 縦 from 35°, no longer 縦 at 25°
  var TILT_ON = 250, TILT_OFF = 1000, TILT_TOUCH = 3000;   // ms: held up before the map comes / lowered, and untouched, before it goes black
  var tiltUp = null, tiltAt = 0, tiltHi = 0, tiltSeen = 0, tiltBack = false;
  /* not 縦 now, as far as the sensor tells (without its events a tap brings the map back as ever) */
  function tiltFlat() { return S.tilt && tiltUp === false && Date.now() - tiltSeen < 1000; }
  function tiltStep(beta) {
    if (typeof beta !== 'number') return;
    var up = Math.sin(beta * DEG), now = tiltSeen = Date.now(), v = up >= TILT_UP ? true : up <= TILT_DOWN || tiltUp === null ? false : tiltUp;
    if (v !== tiltUp) { tiltUp = v; tiltAt = now; }
    if (up < TILT_UP) tiltHi = 0; else if (!tiltHi) tiltHi = now;   // an arm swinging past 35° is not held up
    if (!S.tilt || !S.rec) return;
    if (S.black) {
      if (!v) tiltBack = true;
      // a finger on the black screen: when it is lifted, the tap brings the map back
      else if (tiltBack && tiltHi && now - tiltHi >= TILT_ON && !blackEl._d && now - touchAt >= 400) { blackOff(); ghostUntil = 0; }
    } else if (!v) {
      if (blackBusy()) touched();
      else if (now - tiltAt >= TILT_OFF && now - touchAt >= TILT_TOUCH) blackOn();
    }
  }
  /* the seconds: 5 s apart up to 60, then 10, 30 and 60 s apart */
  function setBlackSec(d) {
    var v = S.blackSec, by = d > 0 ? (v < 60 ? 5 : v < 120 ? 10 : v < 300 ? 30 : 60) : (v <= 60 ? 5 : v <= 120 ? 10 : v <= 300 ? 30 : 60);
    // from なし: the seconds set before come back first
    if (S.blackAuto) S.blackSec = Math.max(5, Math.min(600, (d > 0 ? Math.floor(v / by) + 1 : Math.ceil(v / by) - 1) * by));
    S.blackAuto = true;
    sset('blacksec', S.blackSec); sset('blackauto', true);
    blackShow(); blackArm();
  }
  function blackShow() {
    q('[data-act=bk] span').textContent = S.blackAuto ? '黒' + S.blackSec + '秒' : S.tilt ? '縦だけ' : '黒なし';
    q('[data-act=bk]').classList.toggle('izm-on', S.blackAuto || S.tilt);
    q('.izm-bk-v').textContent = S.blackAuto ? S.blackSec + '秒後' : 'なし';
    q('[data-act=bkoff]').classList.toggle('izm-sel', !S.blackAuto);
    q('[data-act=bktilt]').textContent = '縦のときだけ表示：' + (S.tilt ? 'あり' : 'なし');
    q('[data-act=bktilt]').classList.toggle('izm-sel', S.tilt);
  }
  function openBk() {
    var p = q('.izm-bk'), b = q('[data-act=bk]').getBoundingClientRect(), r = root.getBoundingClientRect();
    blackShow();
    p.hidden = false; S.bk = true;
    p.style.top = Math.max(8, Math.min(r.height - p.offsetHeight - 8, b.top - r.top + b.height / 2 - p.offsetHeight / 2)) + 'px';
  }
  function closeBk() { if (S.bk) { S.bk = false; q('.izm-bk').hidden = true; } }
  function blackCancel() { clearTimeout(blackT); blackT = 0; }
  /* the words on the black screen; they fade away */
  function blackNote() {
    var sp = blackEl.firstChild, flat = tiltFlat();
    sp.textContent = '記録中　' + (flat ? '縦にすると地図が出ます' : 'タップで戻ります');
    sp.style.color = flat ? '#777' : '#444';
    sp.style.transition = 'none'; sp.style.opacity = '1';
    clearTimeout(noteT);
    noteT = setTimeout(function () { sp.style.transition = 'opacity 1.2s'; sp.style.opacity = '0'; }, 1800);
  }
  function blackOn() {
    blackT = 0;
    if (S.black || !S.rec) return;
    S.black = true;
    clearTimeout(autoT); autoT = 0;
    closeBk();
    var el = blackEl = document.createElement('div');
    el.className = 'izm-black';
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', '画面を戻す');
    el.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;width:100vw;height:100vh;height:100lvh;margin:0;padding:0;' +
      'background:#000;z-index:2147483647;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;' +
      'user-select:none;-webkit-touch-callout:none;display:flex;align-items:center;justify-content:center;cursor:pointer';
    el.innerHTML = '<span style="font:600 14px ' + FONT + ';pointer-events:none"></span>';
    el.addEventListener('pointerdown', function (e) { e.stopPropagation(); el._d = true; });
    ['pointerup', 'pointercancel'].forEach(function (t) { el.addEventListener(t, function () { el._d = false; touched(); }); });
    el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (tiltFlat()) blackNote(); else blackOff(); });
    (document.fullscreenElement || document.webkitFullscreenElement || document.body).appendChild(el);
    tiltBack = tiltUp === false;
    blackNote();
  }
  function blackOff() {
    blackCancel();
    if (!S.black) return;
    S.black = false;
    if (blackEl && blackEl.parentNode) blackEl.parentNode.removeChild(blackEl);
    blackEl = null;
    touched(); blackArm();
    ghostUntil = Date.now() + 400;
    updateHud();
    draw();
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
    if (!r || f.acc > 60 || (f.q && f.q !== 'ok')) return;
    var t = Math.max(0, Math.round((f.t - r.start) / 1000));
    var segs = r.segs, sg = segs[segs.length - 1];
    if (!sg || ((S.newSeg || gap > 60000) && sg.length)) {
      sg = []; segs.push(sg);
      r._w = null;
    }
    S.newSeg = false;
    var last = sg[sg.length - 1];
    if (last) {
      var dd = hav(last[0], last[1], f.lat, f.lon);
      if (dd < Math.max(4, f.acc * 0.6)) return;
      r.dist += dd;
    }
    sg.push([r6(f.lat), r6(f.lon), t, Math.round(f.acc)]);
    r._w = null;
    saveCurrentSoon();
    updateHud();
    try { pastStep(); } catch (e) {}
  }
  function countPts(r) { var n = 0; r.segs.forEach(function (s) { n += s.length; }); return n; }
  function lastPointTime(r) {
    for (var i = r.segs.length - 1; i >= 0; i--) if (r.segs[i].length) return r.start + r.segs[i][r.segs[i].length - 1][2] * 1000;
    return r.start;
  }
  /* 記録開始: every kind of home, or 戸建て・アパート only */
  function askRec() {
    elDialog.innerHTML =
      '<div class="izm-card"><p><b>記録を開始</b><br><span class="izm-sub">どちらの記録にしますか</span></p>' +
      '<div class="izm-row"><button type="button" class="izm-btn izm-pri" data-act="recall">ふつうの記録</button>' +
      '<button type="button" class="izm-btn" data-act="reclim"><span class="izm-sw" style="display:inline-block;vertical-align:-2px;margin-right:6px;background:' + LIM_CSS + '"></span>' + LIM_NAME + '</button>' +
      '<button type="button" class="izm-btn" data-act="recno">やめる</button></div></div>';
    elDialog.hidden = false;
  }
  var LIM_CSS = 'repeating-linear-gradient(135deg,' + LIM_A + ' 0 4px,' + LIM_B + ' 4px 8px)';
  function startRec(lim) {
    if (!startGPS()) return;
    enableOrientation();
    var now = Date.now();
    S.rec = { v: 1, id: 'r' + now, start: now, end: null, dist: 0, segs: [[]] };
    if (lim) S.rec.lim = 1;
    S.newSeg = false;
    pastStart();
    if (S.fix && now - S.lastFixAt < 15000) addPoint({ lat: S.fix.lat, lon: S.fix.lon, acc: S.fix.acc, t: now }, 0);
    saveCurrent();
    if (!S.recTimer) S.recTimer = setInterval(updateHud, 1000);
    requestWake();
    touched(); blackArm();
    followStart(true);
    updateButtons();
    toast((lim ? LIM_NAME + 'の' : '') + '記録を開始しました');
    draw();
  }
  function stopRec(endAt) {
    var r = S.rec;
    if (!r) return;
    blackOff();
    clearTimeout(saveT); saveT = 0;
    S.rec = null;
    blackArm();
    sdel('current');
    clearInterval(S.recTimer); S.recTimer = null;
    if (!S.nav) releaseWake();
    r.end = endAt || Date.now();
    r.segs = r.segs.filter(function (s) { return s.length; });
    delete r._w; delete r._b;
    updateButtons();
    if (countPts(r) < 2) { toast('移動が記録されなかったため、保存しませんでした'); draw(); return; }
    if (!r.lim) {
      var ci = sget('cidx', 0);
      r.c = ci % PAL.length;
      sset('cidx', ci + 1);
    }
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
      '<span class="izm-sub">開始：' + fmtDay(cur.start) + ' ' + hhmm(cur.start) + '　距離：' + fmtDist(cur.dist || 0) + (cur.lim ? '<br>' + LIM_NAME + 'の記録' : '') + '</span></p>' +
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
    pastStart();
    if (!S.recTimer) S.recTimer = setInterval(updateHud, 1000);
    requestWake();
    touched(); blackArm();
    followStart(true);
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
      (m >= 0.5 ? '<button type="button" class="izm-btn izm-danger" data-act="corrreset">補正を解除</button>' : '') +
      '<button type="button" class="izm-btn' + (S.roadFit ? ' izm-sel' : '') + '" data-act="roadfit">現在地を道に合わせる：' + (S.roadFit ? 'あり' : 'なし') + '</button></div>';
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
    hereAnew();
    closeCorr();
    refreshPlace();
    updateStatus(); updateButtons();
    toast('補正しました（約' + Math.round(corrMeters()) + ' m）');
    draw();
  }
  function resetCorr() {
    S.corr = { dx: 0, dy: 0 };
    sset('corr', S.corr);
    hereAnew();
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
    return hereW();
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
      '<textarea class="izm-ta" maxlength="2000" placeholder="メモを入力（なしでも置けます）"></textarea>' +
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
    var sy = turnPt(S.view.tx + p[0] * S.view.s, S.view.ty + p[1] * S.view.s)[1], h = card.offsetHeight;
    if (sy - 34 < 64 + h && sy < S.ch - 12 - h - 6) elDialog.classList.add('izm-dbot');
  }
  function openMemoView(m) {
    closeMemoMode();
    S.selPin = -1;
    S.memoDlg = { mode: 'view', id: m.id };
    var w = memoW(m), t = m.t || Date.now();
    showMemoCard(
      memoHead(m.text ? 'メモ' : 'ピン', placeName(w[0], w[1]) + '・' + fmtDay(t, new Date(t).getFullYear() !== new Date().getFullYear()) + ' ' + hhmm(t)) +
      (m.text ? '<div class="izm-mtext">' + esc(m.text) + '</div>' : '') +
      '<div class="izm-row"><button type="button" class="izm-btn izm-danger" data-act="mdel">削除</button>' +
      '<button type="button" class="izm-btn" data-act="medit">' + (m.text ? '書き直し' : 'メモを書く') + '</button>' +
      '<button type="button" class="izm-btn izm-pri" data-act="mclose">閉じる</button></div>', null, m.c);
    placeMemoCard(w);
  }
  function openMemoEdit(m) {
    var col = memoColor(m.c).k;
    S.memoDlg = { mode: 'edit', id: m.id, color: col, keep: { id: m.id, lat: m.lat, lon: m.lon, t: m.t } };
    var w = memoW(m);
    showMemoCard(
      memoHead(m.text ? 'メモを書き直す' : 'メモを書く', placeName(w[0], w[1])) + colorRow(col) +
      '<textarea class="izm-ta" maxlength="2000"></textarea>' +
      '<div class="izm-row"><button type="button" class="izm-btn" data-act="mclose">やめる</button>' +
      '<button type="button" class="izm-btn izm-pri" data-act="msave">保存</button></div>', m.text, col);
  }
  function saveMemo(atCurrent) {
    var d = S.memoDlg, ta = elDialog.querySelector('.izm-ta');
    if (!d || !ta) return;
    var text = cleanText(ta.value);   // may be empty: ピンだけ
    var now = Date.now(), ok;
    if (d.mode === 'new') {
      var x = d.x, y = d.y;
      if (atCurrent) { var p = curW(); if (!p) return; x = p[0]; y = p[1]; }
      var ll = toLL(x, y), m = { id: newMemoId(), lat: ll[0], lon: ll[1], text: text, t: now, u: now, c: memoColor(d.color).k };
      ok = commitMemos(function (list) { list.push(m); });
      closeMemoDlg();
      toast(ok ? (atCurrent ? '今いる場所に' : '') + (text ? 'メモ' : 'ピン') + 'を置きました' : SAVE_FULL, ok ? 2200 : 7000);
    } else if (d.mode === 'edit') {
      var keep = d.keep, col = memoColor(d.color).k;
      ok = commitMemos(function (list) {
        for (var i = 0; i < list.length; i++) if (list[i].id === keep.id) { list[i].text = text; list[i].c = col; list[i].u = now; return; }
        list.push({ id: keep.id, lat: keep.lat, lon: keep.lon, text: text, t: keep.t || now, u: now, c: col });
      });
      closeMemoDlg();
      toast(ok ? (text ? 'メモを書き直しました' : 'ピンを保存しました') : SAVE_FULL, ok ? 2200 : 7000);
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

  /* ROUTER-BEGIN: ルートの計算だけをする部分（画面には触らない） */
  var RT = (function () {
    'use strict';
    var DIR_M = 5;             // metres: a road's direction is taken over this length from its end

    /* ---- graph (roads-graph-v1.json) ---- */
    function decode(d, mpu) {
      var q = d.q || 1, n = d.n || [], N = n.length >> 1, i, j, k;
      var vx = new Float64Array(N), vy = new Float64Array(N), vqx = new Int32Array(N), vqy = new Int32Array(N), x = 0, y = 0;
      for (i = 0; i < N; i++) { x += n[2 * i]; y += n[2 * i + 1]; vqx[i] = x; vqy[i] = y; vx[i] = x / q; vy[i] = y / q; }
      var rows = d.e || [], E = rows.length, total = 0;
      for (i = 0; i < E; i++) total += 2 + ((rows[i].length - 3) >> 1);
      var ea = new Int32Array(E), eb = new Int32Array(E), ef = new Uint8Array(E), eo = new Int32Array(E + 1);
      var px = new Float64Array(total), py = new Float64Array(total);
      var bx0 = new Float64Array(E), by0 = new Float64Array(E), bx1 = new Float64Array(E), by1 = new Float64Array(E);
      var a = 0;
      k = 0;
      for (i = 0; i < E; i++) {
        var r = rows[i];
        a += r[0];
        var b = a + r[1], lx = vqx[a], ly = vqy[a];
        ea[i] = a; eb[i] = b; ef[i] = r[2]; eo[i] = k;
        px[k] = lx / q; py[k] = ly / q; k++;
        for (j = 3; j + 1 < r.length; j += 2) { lx += r[j]; ly += r[j + 1]; px[k] = lx / q; py[k] = ly / q; k++; }
        px[k] = vx[b]; py[k] = vy[b]; k++;
        var X0 = 1e18, Y0 = 1e18, X1 = -1e18, Y1 = -1e18;
        for (j = eo[i]; j < k; j++) {
          if (px[j] < X0) X0 = px[j]; if (px[j] > X1) X1 = px[j];
          if (py[j] < Y0) Y0 = py[j]; if (py[j] > Y1) Y1 = py[j];
        }
        bx0[i] = X0; by0[i] = Y0; bx1[i] = X1; by1[i] = Y1;
      }
      eo[E] = k;
      var C = 64, gx0 = 1e18, gy0 = 1e18, gx1 = -1e18, gy1 = -1e18;
      for (i = 0; i < E; i++) {
        if (bx0[i] < gx0) gx0 = bx0[i]; if (by0[i] < gy0) gy0 = by0[i];
        if (bx1[i] > gx1) gx1 = bx1[i]; if (by1[i] > gy1) gy1 = by1[i];
      }
      if (!E) { gx0 = gy0 = 0; gx1 = gy1 = 1; }
      var nx = Math.floor((gx1 - gx0) / C) + 1, ny = Math.floor((gy1 - gy0) / C) + 1;
      var cnt = new Int32Array(nx * ny + 1), cx, cy;
      for (i = 0; i < E; i++) {
        for (cy = Math.floor((by0[i] - gy0) / C); cy <= Math.floor((by1[i] - gy0) / C); cy++)
          for (cx = Math.floor((bx0[i] - gx0) / C); cx <= Math.floor((bx1[i] - gx0) / C); cx++) cnt[cy * nx + cx + 1]++;
      }
      for (i = 0; i < nx * ny; i++) cnt[i + 1] += cnt[i];
      var fill = cnt.slice(0, nx * ny), cell = new Int32Array(cnt[nx * ny]);
      for (i = 0; i < E; i++) {
        for (cy = Math.floor((by0[i] - gy0) / C); cy <= Math.floor((by1[i] - gy0) / C); cy++)
          for (cx = Math.floor((bx0[i] - gx0) / C); cx <= Math.floor((bx1[i] - gx0) / C); cx++) cell[fill[cy * nx + cx]++] = i;
      }
      return {
        N: N, E: E, vx: vx, vy: vy, ea: ea, eb: eb, ef: ef, eo: eo, px: px, py: py,
        bx0: bx0, by0: by0, bx1: bx1, by1: by1, C: C, gx0: gx0, gy0: gy0, nx: nx, ny: ny, cellS: cnt, cell: cell,
        mark: new Int32Array(E), stamp: 0, mpu: mpu, date: d.date || ''
      };
    }
    function edgesIn(Gd, x0, y0, x1, y1) {
      var C = Gd.C, out = [], st = ++Gd.stamp, mark = Gd.mark, cx, cy, k;
      var cx0 = Math.max(0, Math.floor((x0 - Gd.gx0) / C)), cx1 = Math.min(Gd.nx - 1, Math.floor((x1 - Gd.gx0) / C));
      var cy0 = Math.max(0, Math.floor((y0 - Gd.gy0) / C)), cy1 = Math.min(Gd.ny - 1, Math.floor((y1 - Gd.gy0) / C));
      for (cy = cy0; cy <= cy1; cy++) for (cx = cx0; cx <= cx1; cx++) {
        var ci = cy * Gd.nx + cx;
        for (k = Gd.cellS[ci]; k < Gd.cellS[ci + 1]; k++) {
          var e = Gd.cell[k];
          if (mark[e] !== st) { mark[e] = st; out.push(e); }
        }
      }
      return out;
    }

    /* ---- polylines: flat arrays [x0, y0, x1, y1, ...] in world units ---- */
    function plen(p) {
      var L = 0;
      for (var j = 2; j < p.length; j += 2) L += Math.sqrt((p[j] - p[j - 2]) * (p[j] - p[j - 2]) + (p[j + 1] - p[j - 1]) * (p[j + 1] - p[j - 1]));
      return L;
    }
    function pointAt(p, d) {
      for (var j = 2; j < p.length; j += 2) {
        var dx = p[j] - p[j - 2], dy = p[j + 1] - p[j - 1], L = Math.sqrt(dx * dx + dy * dy);
        if (d <= L && L > 0) return [p[j - 2] + dx * d / L, p[j - 1] + dy * d / L];
        d -= L;
      }
      return [p[p.length - 2], p[p.length - 1]];
    }
    function reversed(p) {
      var r = new Array(p.length);
      for (var j = 0; j < p.length; j += 2) { r[p.length - 2 - j] = p[j]; r[p.length - 1 - j] = p[j + 1]; }
      return r;
    }
    /* the part of p from distance d0 to d1 (world units) */
    function subLine(p, d0, d1) {
      var out = [], acc = 0, started = false;
      for (var j = 2; j < p.length; j += 2) {
        var x0 = p[j - 2], y0 = p[j - 1], dx = p[j] - x0, dy = p[j + 1] - y0, L = Math.sqrt(dx * dx + dy * dy);
        if (!started && d0 <= acc + L) { var t0 = L > 0 ? (d0 - acc) / L : 0; out.push(x0 + dx * t0, y0 + dy * t0); started = true; }
        if (started) {
          if (d1 <= acc + L) { var t1 = L > 0 ? (d1 - acc) / L : 0; out.push(x0 + dx * t1, y0 + dy * t1); return out; }
          out.push(p[j], p[j + 1]);
        }
        acc += L;
      }
      if (!started) out.push(p[p.length - 2], p[p.length - 1]);
      if (out.length < 4) out.push(out[0], out[1]);
      return out;
    }
    /* angle (atan2 on screen axes, y down) of the way out of the start of p */
    function headAngle(p, mpu) {
      var L = plen(p), d = Math.min(DIR_M / mpu, L / 2), q = pointAt(p, d);
      if (d <= 0) return 0;
      return Math.atan2(q[1] - p[1], q[0] - p[0]);
    }
    /* split p where it crosses the circle; pieces inside shorter than minIn are counted as outside */
    function clip(p, cx, cy, rr, minIn) {
      var r2 = rr * rr, raw = [], cur = [p[0], p[1]], j, k;
      for (j = 2; j < p.length; j += 2) {
        var x0 = p[j - 2], y0 = p[j - 1], dx = p[j] - x0, dy = p[j + 1] - y0, fx = x0 - cx, fy = y0 - cy;
        var A = dx * dx + dy * dy, B = 2 * (fx * dx + fy * dy), Cc = fx * fx + fy * fy - r2, ts = [];
        if (A > 0) {
          var disc = B * B - 4 * A * Cc;
          if (disc > 0) {
            var sq = Math.sqrt(disc), t1 = (-B - sq) / (2 * A), t2 = (-B + sq) / (2 * A);
            if (t1 > 1e-9 && t1 < 1 - 1e-9) ts.push(t1);
            if (t2 > 1e-9 && t2 < 1 - 1e-9) ts.push(t2);
          }
        }
        for (k = 0; k < ts.length; k++) {
          var ix = x0 + dx * ts[k], iy = y0 + dy * ts[k];
          cur.push(ix, iy); raw.push(cur); cur = [ix, iy];
        }
        cur.push(p[j], p[j + 1]);
      }
      raw.push(cur);
      var res = [];
      for (k = 0; k < raw.length; k++) {
        var q = raw[k], L = plen(q);
        if (L <= 1e-6) continue;
        var m = pointAt(q, L / 2), inside = (m[0] - cx) * (m[0] - cx) + (m[1] - cy) * (m[1] - cy) <= r2;
        if (inside && L < minIn) inside = false;
        var last = res[res.length - 1];
        if (last && last.inside === inside) last.p = last.p.concat(q.slice(2));
        else res.push({ p: q, inside: inside });
      }
      if (!res.length) res.push({ p: p.slice(), inside: false });
      return res;
    }

    /* ---- the roads around the circle ("work graph") ---- */
    function build(Gd, cx, cy, rr, margin, lvMask) {
      var mpu = Gd.mpu, big = rr + margin, ids = edgesIn(Gd, cx - big, cy - big, cx + big, cy + big), i;
      ids.sort(function (a, b) { return a - b; });
      var W = { vx: [], vy: [], vg: [], cut: [], e: [], cx: cx, cy: cy, rr: rr, mpu: mpu };
      var vmap = {};
      function gv(g) {
        var w = vmap[g];
        if (w === undefined) { w = vmap[g] = W.vx.length; W.vx.push(Gd.vx[g]); W.vy.push(Gd.vy[g]); W.vg.push(g); W.cut.push(0); }
        return w;
      }
      function nv(x, y) { var w = W.vx.length; W.vx.push(x); W.vy.push(y); W.vg.push(-1); W.cut.push(1); return w; }
      function add(g, a, b, p, req) { W.e.push({ a: a, b: b, p: p, len: plen(p) * mpu, req: req, g: g, t: Gd.ef[g] & 3 }); }
      var r2 = rr * rr, minIn = 3 / mpu;
      for (i = 0; i < ids.length; i++) {
        var e = ids[i];
        var dx = Math.max(Gd.bx0[e] - cx, 0, cx - Gd.bx1[e]), dy = Math.max(Gd.by0[e] - cy, 0, cy - Gd.by1[e]);
        if (dx * dx + dy * dy > big * big) continue;
        var p = [], k;
        for (k = Gd.eo[e]; k < Gd.eo[e + 1]; k++) p.push(Gd.px[k], Gd.py[k]);
        var f = Gd.ef[e], t = f & 3;
        var want = (f & 4) && t !== 3 && ((lvMask >> t) & 1) && dx * dx + dy * dy <= r2;
        if (!want) { add(e, gv(Gd.ea[e]), gv(Gd.eb[e]), p, false); continue; }
        var parts = clip(p, cx, cy, rr, minIn);
        if (parts.length === 1) { add(e, gv(Gd.ea[e]), gv(Gd.eb[e]), parts[0].p, parts[0].inside); continue; }
        var prev = gv(Gd.ea[e]);
        for (k = 0; k < parts.length; k++) {
          var pp = parts[k].p, end = k === parts.length - 1 ? gv(Gd.eb[e]) : nv(pp[pp.length - 2], pp[pp.length - 1]);
          add(e, prev, end, pp, parts[k].inside);
          prev = end;
        }
      }
      var nV = W.vx.length, deg = new Int32Array(nV), S0 = new Int32Array(nV + 1);
      W.e.forEach(function (w) { deg[w.a]++; deg[w.b]++; });
      for (i = 0; i < nV; i++) S0[i + 1] = S0[i] + deg[i];
      var fill = S0.slice(0, nV), A = new Int32Array(S0[nV]);
      W.e.forEach(function (w, j) { A[fill[w.a]++] = j; A[fill[w.b]++] = j; });
      W.nV = nV; W.deg = deg; W.adjS = S0; W.adj = A;
      streetSides(W);
      totals(W);
      return W;
    }
    /* lengths of the roads to walk: reqLen = the roads, sideLen = their sides to walk */
    function totals(W) {
      W.reqLen = 0; W.reqN = 0; W.sideLen = 0;
      W.e.forEach(function (w) {
        if (!w.req) return;
        W.reqLen += w.len; W.reqN++;
        W.sideLen += w.len * passes(w);
      });
    }
    /* ---- every road of the map as the work graph (no circle): W.e[i] is road i of the graph, so what was walked can
       be kept by road number. The roads to walk are the ones inside the ward of the kinds in lvMask. sides = the
       sides to walk found before for the same data (bit 1 = reqF, bit 2 = reqB, + 4), to skip streetSides() ---- */
    function buildWard(Gd, lvMask, sides) {
      var mpu = Gd.mpu, E = Gd.E, i, k;
      var W = { vx: Gd.vx, vy: Gd.vy, vg: null, cut: new Uint8Array(Gd.N), e: new Array(E), mpu: mpu, Gd: Gd, ward: true };
      for (i = 0; i < E; i++) {
        var p = new Array(2 * (Gd.eo[i + 1] - Gd.eo[i])), j = 0;
        for (k = Gd.eo[i]; k < Gd.eo[i + 1]; k++) { p[j++] = Gd.px[k]; p[j++] = Gd.py[k]; }
        var f = Gd.ef[i], t = f & 3;
        W.e[i] = { a: Gd.ea[i], b: Gd.eb[i], p: p, len: plen(p) * mpu, req: !!(f & 4) && t !== 3 && !!((lvMask >> t) & 1), g: i, t: t };
      }
      var nV = Gd.N, deg = new Int32Array(nV), S0 = new Int32Array(nV + 1);
      W.e.forEach(function (w) { deg[w.a]++; deg[w.b]++; });
      for (i = 0; i < nV; i++) S0[i + 1] = S0[i] + deg[i];
      var fill = S0.slice(0, nV), A = new Int32Array(S0[nV]);
      W.e.forEach(function (w, j) { A[fill[w.a]++] = j; A[fill[w.b]++] = j; });
      W.nV = nV; W.deg = deg; W.adjS = S0; W.adj = A;
      // the box of the roads (code made for a circle looks at W.cx, W.cy, W.rr)
      var x0 = Gd.gx0, y0 = Gd.gy0, x1 = Gd.gx0 + Gd.nx * Gd.C, y1 = Gd.gy0 + Gd.ny * Gd.C;
      W.cx = (x0 + x1) / 2; W.cy = (y0 + y1) / 2; W.rr = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) / 2 + 1000 / mpu;
      if (sides && sides.length === E) {
        W.e.forEach(function (e, j) {
          var b = sides.charCodeAt(j) - 48;
          e.reqF = e.req && !!(b & 1); e.reqB = e.req && !!(b & 2);
          if (e.req && !e.reqF && !e.reqB) { e.req = false; if (b & 4) e.dup = true; }
        });
      } else streetSides(W);
      totals(W);
      return W;
    }
    /* the sides to walk of a work graph, to give to buildWard() next time */
    function sideBits(W) {
      var out = '';
      W.e.forEach(function (e) { out += String.fromCharCode(48 + (e.reqF ? 1 : 0) + (e.reqB ? 2 : 0) + (e.dup ? 4 : 0)); });
      return out;
    }

    /* ---- the households beside the road sides to walk: each house (centres, [x0, y0, x1, y1, ...]) and each
       集合住宅 pin ({x, y, n: 戸数}) goes to the nearest road side to walk within HOUSE_M / PIN_M.
       e.hF / e.hB = houses on the right side going from a to b / on the other side, e.uF / e.uB = 戸数 of the pins,
       e.nF / e.nB = number of pins ---- */
    var HOUSE_M = 40, PIN_M = 60;
    function sideValues(W, houses, pins) {
      var mpu = W.mpu, C = 40 / mpu, segE = [], segJ = [], i, j, k;
      var gx0 = Infinity, gy0 = Infinity, gx1 = -Infinity, gy1 = -Infinity;
      W.e.forEach(function (e, ei) {
        e.hF = e.hB = e.uF = e.uB = e.nF = e.nB = 0;
        if (!e.reqF && !e.reqB) return;
        var p = e.p;
        for (j = 2; j < p.length; j += 2) {
          segE.push(ei); segJ.push(j);
          gx0 = Math.min(gx0, p[j - 2], p[j]); gx1 = Math.max(gx1, p[j - 2], p[j]);
          gy0 = Math.min(gy0, p[j - 1], p[j + 1]); gy1 = Math.max(gy1, p[j - 1], p[j + 1]);
        }
      });
      var st = { houses: 0, pins: 0, units: 0 };
      if (!segE.length) return st;
      var nx = Math.floor((gx1 - gx0) / C) + 1, ny = Math.floor((gy1 - gy0) / C) + 1, n = segE.length;
      var cnt = new Int32Array(nx * ny + 1);
      function cellsOf(s, f) {
        var p = W.e[segE[s]].p, jj = segJ[s];
        var cx0 = Math.floor((Math.min(p[jj - 2], p[jj]) - gx0) / C), cx1 = Math.floor((Math.max(p[jj - 2], p[jj]) - gx0) / C);
        var cy0 = Math.floor((Math.min(p[jj - 1], p[jj + 1]) - gy0) / C), cy1 = Math.floor((Math.max(p[jj - 1], p[jj + 1]) - gy0) / C);
        for (var cy = cy0; cy <= cy1; cy++) for (var cx = cx0; cx <= cx1; cx++) f(cy * nx + cx);
      }
      for (i = 0; i < n; i++) cellsOf(i, function (c) { cnt[c + 1]++; });
      for (i = 0; i < nx * ny; i++) cnt[i + 1] += cnt[i];
      var at = cnt.slice(0, nx * ny), list = new Int32Array(cnt[nx * ny]);
      for (i = 0; i < n; i++) cellsOf(i, function (c) { list[at[c]++] = i; });
      var stamp = new Int32Array(n), sid = 0;
      function nearestSide(x, y, lim) {
        var R = Math.ceil(lim / C), gx = Math.floor((x - gx0) / C), gy = Math.floor((y - gy0) / C);
        var best = lim * lim, bi = -1, bs = 0;
        sid++;
        for (var cy = Math.max(0, gy - R); cy <= Math.min(ny - 1, gy + R); cy++) {
          for (var cx = Math.max(0, gx - R); cx <= Math.min(nx - 1, gx + R); cx++) {
            var c = cy * nx + cx;
            for (var q = cnt[c]; q < cnt[c + 1]; q++) {
              var s = list[q];
              if (stamp[s] === sid) continue;
              stamp[s] = sid;
              var e = W.e[segE[s]], p = e.p, jj = segJ[s];
              var ax = p[jj - 2], ay = p[jj - 1], dx = p[jj] - ax, dy = p[jj + 1] - ay, L2 = dx * dx + dy * dy;
              if (!L2) continue;
              var t = ((x - ax) * dx + (y - ay) * dy) / L2;
              t = t < 0 ? 0 : t > 1 ? 1 : t;
              var ex = ax + dx * t - x, ey = ay + dy * t - y, d2 = ex * ex + ey * ey;
              if (d2 >= best) continue;
              // the side of the road the house is on: right of a -> b = F
              var side = dx * (y - ay) - dy * (x - ax) > 0 ? 0 : 1;
              if (side === 0 ? !e.reqF : !e.reqB) continue;
              best = d2; bi = segE[s]; bs = side;
            }
          }
        }
        return bi < 0 ? null : [bi, bs];
      }
      var hl = HOUSE_M / mpu, pl = PIN_M / mpu, r;
      for (i = 0; i + 1 < houses.length; i += 2) {
        r = nearestSide(houses[i], houses[i + 1], hl);
        if (!r) continue;
        if (r[1]) W.e[r[0]].hB++; else W.e[r[0]].hF++;
        st.houses++;
      }
      (pins || []).forEach(function (pn) {
        var rr = nearestSide(pn.x, pn.y, pl);
        if (!rr) return;
        var e = W.e[rr[0]];
        if (rr[1]) { e.uB += pn.n; e.nB++; } else { e.uF += pn.n; e.nF++; }
        st.pins++; st.units += pn.n;
      });
      return st;
    }

    /* times a road to do is walked: once when it is walked in a zigzag (both sides at once, or only one side has
       houses), else once for each side to do */
    function passes(w) { return !w.req ? 0 : w.zig ? 1 : (w.reqF ? 1 : 0) + (w.reqB ? 1 : 0); }
    /* the sides of road i still to walk: 1 = the right side going from a to b (reqF), 2 = the other side (reqB) */
    function sidesLeft(W, i, done) {
      var e = W.e[i];
      if (!e.req) return 0;
      return (e.reqF && !(done && done[2 * i]) ? 1 : 0) | (e.reqB && !(done && done[2 * i + 1]) ? 2 : 0);
    }
    function zigDone(done, i) { return !!done && (!!done[2 * i] || !!done[2 * i + 1]); }

    /* ---- the houses beside the roads: probe(x, y) = 1 a house, 2 a place that is not lived in (a park, a parking,
       a shop...), 0 nothing known. A side with no house and mostly places not lived in is not walked; a side with no
       information is walked. e.resF / e.resB = 1 houses, 2 none, 0 not known ---- */
    var RES_OFF_M = [4, 8, 12, 17, 23];
    function residential(W, probe) {
      var mpu = W.mpu, st = { sides: 0, none: 0, noneLen: 0 };
      W.e.forEach(function (e) {
        if (!e.req) return;
        var p = e.p, L = plen(p), step = 4 / mpu, end = Math.min(6 / mpu, L / 2), pts = [];
        for (var d = end; d <= L - end + 1e-9; d += step) pts.push(d);
        if (!pts.length) pts.push(L / 2);
        var nR = [0, 0], nN = [0, 0];
        pts.forEach(function (d) {
          var q = pointAt(p, d), qa = pointAt(p, Math.min(L, d + 1 / mpu)), qb = pointAt(p, Math.max(0, d - 1 / mpu));
          var dx = qa[0] - qb[0], dy = qa[1] - qb[1], l = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / l, ny = dx / l;
          for (var side = 0; side < 2; side++) {
            var sg = side ? -1 : 1;
            for (var k = 0; k < RES_OFF_M.length; k++) {
              var o = RES_OFF_M[k] / mpu * sg, c = probe(q[0] + nx * o, q[1] + ny * o);
              if (c === 1) { nR[side]++; break; }
              if (c === 2) { nN[side]++; break; }
            }
          }
        });
        var n = pts.length;
        function kind(sd) { return nR[sd] >= Math.max(1, 0.12 * n) ? 1 : nN[sd] >= 0.5 * n ? 2 : 0; }
        e.resF = kind(0); e.resB = kind(1);
        st.sides += 2;
        if (e.reqF && e.resF === 2) { e.reqF = false; st.none++; st.noneLen += e.len; }
        if (e.reqB && e.resB === 2) { e.reqB = false; st.none++; st.noneLen += e.len; }
        if (!e.reqF && !e.reqB) { e.req = false; e.nores = true; }
      });
      totals(W);
      return st;
    }

    /* One street can be drawn as several lines in the map data: a road and the walkway beside it, the two halves of a
       wide road, the same road twice. Walking a road from a to b passes the houses on its right side (reqF), from b
       to a those on its left side (reqB). A side that faces another road running alongside is not walked: its houses
       are reached from that other road. A road drawn twice is walked once.
       "Alongside" = parallel and closer than sideLimit() for most (SIDE_SHARE) of the length. */
    var DUP_M = 2.5, SIDE_SHARE = 0.7, SIDE_ANG = 30 * Math.PI / 180;
    function sideLimit(t1, t2) {
      if (t1 === 0 && t2 === 0) return 35;                       // the two halves of a wide main road
      if ((t1 === 0 && t2 === 2) || (t1 === 2 && t2 === 0)) return 15;   // a walkway along a main road
      return 8;                                                  // a walkway along a street, two lines of one street
    }
    function streetSides(W) {
      var mpu = W.mpu, req = [], cells = {}, C = 20 / mpu;
      W.e.forEach(function (e, i) { e.reqF = e.reqB = e.req; if (e.req) req.push(i); });
      if (req.length < 2) return;
      req.forEach(function (ei) {
        var p = W.e[ei].p;
        for (var j = 2; j < p.length; j += 2) {
          var gx0 = Math.floor(Math.min(p[j - 2], p[j]) / C), gx1 = Math.floor(Math.max(p[j - 2], p[j]) / C);
          var gy0 = Math.floor(Math.min(p[j - 1], p[j + 1]) / C), gy1 = Math.floor(Math.max(p[j - 1], p[j + 1]) / C);
          for (var gy = gy0; gy <= gy1; gy++) {
            for (var gx = gx0; gx <= gx1; gx++) {
              var key = gx + ',' + gy;
              (cells[key] || (cells[key] = [])).push(ei, j);
            }
          }
        }
      });
      var live = new Uint8Array(W.e.length), smp = {};
      req.forEach(function (ei) { live[ei] = 1; });
      // points along a road every 3 m, not within 4 m of its ends: [x, y, direction]
      function samples(ei) {
        if (smp[ei]) return smp[ei];
        var p = W.e[ei].p, L = plen(p), out = [], step = 3 / mpu, end = 4 / mpu;
        for (var d = end; d <= L - end; d += step) {
          var q = pointAt(p, d), qa = pointAt(p, Math.min(L, d + 1 / mpu)), qb = pointAt(p, Math.max(0, d - 1 / mpu));
          out.push([q[0], q[1], Math.atan2(qa[1] - qb[1], qa[0] - qb[0])]);
        }
        return (smp[ei] = out);
      }
      // the roads alongside point q of road ei: f(other road, distance, side) with side 1 = right, -1 = left
      function beside(ei, q, f) {
        var e = W.e[ei], far = (e.t === 0 ? 35 : e.t === 2 ? 15 : 8) / mpu, R = Math.ceil(far / C);
        var gx = Math.floor(q[0] / C), gy = Math.floor(q[1] / C), cq = Math.cos(q[2]), sq = Math.sin(q[2]);
        for (var yy = gy - R; yy <= gy + R; yy++) {
          for (var xx = gx - R; xx <= gx + R; xx++) {
            var list = cells[xx + ',' + yy];
            if (!list) continue;
            for (var k = 0; k < list.length; k += 2) {
              var oi = list[k];
              if (oi === ei || !live[oi]) continue;
              var o = W.e[oi], op = o.p, j = list[k + 1], lim = sideLimit(e.t, o.t) / mpu;
              var ax = op[j - 2], ay = op[j - 1], dx = op[j] - ax, dy = op[j + 1] - ay, L2 = dx * dx + dy * dy;
              if (!L2) continue;
              var tt = ((q[0] - ax) * dx + (q[1] - ay) * dy) / L2;
              // beyond the end of that road (a road going on from a corner is not alongside)
              if ((tt <= 0 && j === 2) || (tt >= 1 && j === op.length - 2)) continue;
              tt = Math.max(0, Math.min(1, tt));
              var ex = ax + dx * tt - q[0], ey = ay + dy * tt - q[1], d2 = ex * ex + ey * ey;
              if (d2 > lim * lim) continue;
              var oa = Math.atan2(dy, dx), da = Math.abs(Math.atan2(Math.sin(oa - q[2]), Math.cos(oa - q[2])));
              if (da >= SIDE_ANG && da <= Math.PI - SIDE_ANG) continue;
              f(oi, Math.sqrt(d2), cq * ey - sq * ex > 0 ? 1 : -1);
            }
          }
        }
      }
      // 1. a road drawn twice: keep the more important kind (主要 > 車 > 人), then the longer one
      var order = req.slice().sort(function (a, b) { return W.e[b].t - W.e[a].t || W.e[a].len - W.e[b].len || b - a; });
      var dupLim = DUP_M / mpu;
      order.forEach(function (ei) {
        var ss = samples(ei), hit = 0;
        if (ss.length < 3) return;
        ss.forEach(function (q) {
          var h = false;
          beside(ei, q, function (oi, d) { if (d <= dupLim && W.e[oi].t <= W.e[ei].t) h = true; });
          if (h) hit++;
        });
        if (hit >= SIDE_SHARE * ss.length) {
          live[ei] = 0;
          var e = W.e[ei];
          e.req = e.reqF = e.reqB = false; e.dup = true;
        }
      });
      // 2. sides facing another road
      req.forEach(function (ei) {
        if (!live[ei]) return;
        var e = W.e[ei], ss = samples(ei), r = 0, l = 0;
        if (ss.length < 3) return;
        ss.forEach(function (q) {
          var hr = false, hl = false;
          beside(ei, q, function (oi, d, side) { if (side > 0) hr = true; else hl = true; });
          if (hr) r++;
          if (hl) l++;
        });
        if (r >= SIDE_SHARE * ss.length) e.reqF = false;
        if (l >= SIDE_SHARE * ss.length) e.reqB = false;
        if (!e.reqF && !e.reqB) e.req = false;
      });
    }

    /* ---- shortest paths ---- */
    function Heap() { this.k = []; this.v = []; }
    Heap.prototype.push = function (key, val) {
      var k = this.k, v = this.v, i = k.length;
      k.push(key); v.push(val);
      while (i > 0) {
        var p = (i - 1) >> 1;
        if (k[p] <= key) break;
        k[i] = k[p]; v[i] = v[p]; i = p;
      }
      k[i] = key; v[i] = val;
    };
    Heap.prototype.pop = function () {
      var k = this.k, v = this.v, top = v[0], lk = k.pop(), lv = v.pop(), n = k.length, i = 0;
      if (n) {
        for (;;) {
          var l = 2 * i + 1, r = l + 1, m = i, mk = lk;
          if (l < n && k[l] < mk) { m = l; mk = k[l]; }
          if (r < n && k[r] < mk) { m = r; }
          if (m === i) break;
          k[i] = k[m]; v[i] = v[m]; i = m;
        }
        k[i] = lk; v[i] = lv;
      }
      return top;
    };
    function dijkstra(W, srcs, stop) {
      var n = W.nV, dist = new Float64Array(n), pe = new Int32Array(n), h = new Heap(), i;
      for (i = 0; i < n; i++) { dist[i] = Infinity; pe[i] = -1; }
      for (i = 0; i < srcs.length; i++) { dist[srcs[i]] = 0; h.push(0, srcs[i]); }
      var hit = -1;
      while (h.k.length) {
        var d = h.k[0], v = h.pop();
        if (d > dist[v]) continue;
        if (stop && stop(v, d)) { hit = v; break; }
        for (var k = W.adjS[v]; k < W.adjS[v + 1]; k++) {
          // a road taken out of the route by hand is walked only when there is no other way; W.tw: setTransit()
          var ei = W.adj[k], w = W.e[ei], u = w.a === v ? w.b : w.a, nd = d + (w.avoid ? w.len * 20 + 300 : W.tw ? w.len * W.tw[ei] : w.len);
          if (nd < dist[u]) { dist[u] = nd; pe[u] = ei; h.push(nd, u); }
        }
      }
      return { dist: dist, pe: pe, hit: hit };
    }
    /* ---- the cost of walking a road only to get somewhere, so the route keeps off the roads walked before:
       - a road walked before (delivered: mask; in the records: e.walked, e.passed, also a road with no households;
         walked in this guidance: e.passed) with nothing left to deliver: TW.passed times its length;
       - one of the roads to walk now (`only`) that would have nothing left to deliver when walked again (houses on one
         side only, or a road with the houses on the right whose two ways are walked anyway): TW.passed too;
       - a road with households still to deliver that is not one of the roads to walk now: TW.fresh (going along it
         delivers it); the other roads their length ---- */
    var TW = { passed: 3, fresh: 0.7 };
    function setTransit(W, mask, only) {
      var tw = W.tw && W.tw.length === W.e.length ? W.tw : (W.tw = new Float32Array(W.e.length));
      for (var i = 0; i < W.e.length; i++) {
        var e = W.e[i], left = sidesLeft(W, i, mask), f = 1;
        if (left && only && only[i]) f = !e.zig || left !== 3 ? TW.passed : 1;
        else if (left) f = TW.fresh;
        else if (e.walked || e.passed || (mask && (mask[2 * i] || mask[2 * i + 1]))) f = TW.passed;
        tw[i] = f;
      }
    }
    /* [[edge, dir], ...] from a source of `res` to v */
    function pathTo(W, res, v) {
      var out = [], guard = W.nV + 1;
      while (res.pe[v] >= 0 && guard-- > 0) {
        var ei = res.pe[v], w = W.e[ei], u = w.a === v ? w.b : w.a;
        out.push([ei, w.a === u && w.b === v ? 1 : -1]);
        v = u;
      }
      return out.reverse();
    }
    function arc(W, ei, dir, kind) {
      var w = W.e[ei];
      return { w: ei, dir: dir, kind: kind, u: dir > 0 ? w.a : w.b, v: dir > 0 ? w.b : w.a };
    }

    /* ---- balance: add moves so that every point is left as often as it is reached (s -> t) ---- */
    function hungarian(c, n) {
      var INF = 1e300, u = new Float64Array(n + 1), v = new Float64Array(n + 1), p = new Int32Array(n + 1), way = new Int32Array(n + 1), i, j;
      for (i = 1; i <= n; i++) {
        p[0] = i;
        var j0 = 0, minv = new Float64Array(n + 1), used = new Uint8Array(n + 1);
        for (j = 0; j <= n; j++) minv[j] = INF;
        do {
          used[j0] = 1;
          var i0 = p[j0], delta = INF, j1 = 0;
          for (j = 1; j <= n; j++) {
            if (used[j]) continue;
            var cur = c[i0 - 1][j - 1] - u[i0] - v[j];
            if (cur < minv[j]) { minv[j] = cur; way[j] = j0; }
            if (minv[j] < delta) { delta = minv[j]; j1 = j; }
          }
          for (j = 0; j <= n; j++) {
            if (used[j]) { u[p[j]] += delta; v[j] -= delta; } else minv[j] -= delta;
          }
          j0 = j1;
        } while (p[j0] !== 0);
        do { var jj = way[j0]; p[j0] = p[jj]; j0 = jj; } while (j0);
      }
      var ans = new Int32Array(n);
      for (j = 1; j <= n; j++) ans[p[j] - 1] = j - 1;
      return ans;
    }
    function balance(W, arcs, s, t) {
      var n = W.nV, D = new Int32Array(n), i, k;
      arcs.forEach(function (a) { D[a.v]++; D[a.u]--; });
      if (s !== t) { D[s]++; D[t]--; }
      var src = [], snk = [], isSink = new Uint8Array(n), sinkN = 0;
      for (i = 0; i < n; i++) {
        for (k = 0; k < D[i]; k++) src.push(i);
        for (k = 0; k < -D[i]; k++) snk.push(i);
        if (D[i] < 0) { isSink[i] = 1; sinkN++; }
      }
      if (!src.length) return;
      var res = {}, near = Math.min(sinkN, 12);
      src.forEach(function (v) {
        if (res[v]) return;
        var left = near;
        res[v] = dijkstra(W, [v], function (x) { if (isSink[x]) left--; return left <= 0; });
      });
      var m = src.length, pick;
      if (m <= 220) {
        var c = [];
        for (i = 0; i < m; i++) {
          var row = [], dist = res[src[i]].dist;
          for (k = 0; k < m; k++) row.push(isFinite(dist[snk[k]]) ? dist[snk[k]] : 1e12);
          c.push(row);
        }
        pick = hungarian(c, m);
      } else {
        pick = new Int32Array(m);
        var taken = new Uint8Array(m);
        for (i = 0; i < m; i++) {
          var best = -1, bd = Infinity, dd = res[src[i]].dist;
          for (k = 0; k < m; k++) if (!taken[k] && dd[snk[k]] < bd) { bd = dd[snk[k]]; best = k; }
          if (best < 0) for (k = 0; k < m; k++) if (!taken[k]) { best = k; break; }
          taken[best] = 1; pick[i] = best;
        }
      }
      for (i = 0; i < m; i++) {
        var r = res[src[i]], to = snk[pick[i]];
        if (!isFinite(r.dist[to])) r = dijkstra(W, [src[i]], function (x) { return x === to; });
        pathTo(W, r, to).forEach(function (st) { arcs.push(arc(W, st[0], st[1], 1)); });
      }
    }

    /* ---- roads walked once (either way): pick the way so that every point is left about as often as it is reached;
       first each road from the end with more arrivals, then chains of these roads turned round from a point with too
       many arrivals to one with too many departures ---- */
    function orientZig(W, arcs, zig, s, t, prefer) {
      if (!zig.length) return;
      var n = W.nV, D = new Int32Array(n), dir = new Int8Array(zig.length), at = {}, k;
      arcs.forEach(function (a) { D[a.v]++; D[a.u]--; });
      if (s !== t) { D[s]++; D[t]--; }
      function head(k) { var e = W.e[zig[k]]; return dir[k] > 0 ? e.b : e.a; }
      function tail(k) { var e = W.e[zig[k]]; return dir[k] > 0 ? e.a : e.b; }
      for (k = 0; k < zig.length; k++) {
        var e = W.e[zig[k]];
        dir[k] = prefer && prefer[zig[k]] ? prefer[zig[k]] : D[e.a] >= D[e.b] ? 1 : -1;
        D[tail(k)]--; D[head(k)]++;
        (at[e.a] || (at[e.a] = [])).push(k);
        if (e.b !== e.a) (at[e.b] || (at[e.b] = [])).push(k);
      }
      var searches = 0;
      for (var guard = 0; guard < 4 * zig.length + 10 && searches < 4000; guard++) {
        var changed = false;
        for (var xs in at) {
          var x = +xs;
          if (D[x] < 1 || searches >= 4000) continue;
          searches++;
          // back along the roads that arrive at x, to a point y with D[x] - D[y] >= 3
          var prev = {}, queue = [x], y = -1, qi = 0;
          prev[x] = -1;
          while (qi < queue.length && y < 0) {
            var u = queue[qi++], list = at[u] || [];
            for (var j = 0; j < list.length; j++) {
              var kk = list[j];
              if (head(kk) !== u) continue;
              var tv = tail(kk);
              if (prev[tv] !== undefined) continue;
              prev[tv] = kk;
              if (D[x] - D[tv] >= 3) { y = tv; break; }
              queue.push(tv);
            }
          }
          if (y < 0) continue;
          var v = y;
          while (v !== x) { var kk2 = prev[v], nx = head(kk2); dir[kk2] = -dir[kk2]; v = nx; }
          D[x] -= 2; D[y] += 2;
          changed = true;
        }
        if (!changed) break;
      }
      for (k = 0; k < zig.length; k++) arcs.push(arc(W, zig[k], dir[k], 0));
    }

    /* ---- connect: join the separate groups of roads with the shortest ways there and back ---- */
    function connect(W, arcs, s) {
      var n = W.nV, par = new Int32Array(n), act = new Uint8Array(n), i;
      for (i = 0; i < n; i++) par[i] = i;
      function f(x) { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; }
      function un(a, b) { a = f(a); b = f(b); if (a !== b) par[a] = b; }
      arcs.forEach(function (a) { un(a.u, a.v); act[a.u] = 1; act[a.v] = 1; });
      act[s] = 1;
      for (var guard = 0; guard < 5000; guard++) {
        var root = f(s), srcs = [], others = 0;
        for (i = 0; i < n; i++) if (act[i]) { if (f(i) === root) srcs.push(i); else others++; }
        if (!others) break;
        var res = dijkstra(W, srcs, function (v) { return act[v] && f(v) !== root; });
        if (res.hit < 0) break;
        var path = pathTo(W, res, res.hit);
        for (i = 0; i < path.length; i++) arcs.push(arc(W, path[i][0], path[i][1], 1));
        for (i = path.length - 1; i >= 0; i--) arcs.push(arc(W, path[i][0], -path[i][1], 1));
        path.forEach(function (st) { var w = W.e[st[0]]; act[w.a] = 1; act[w.b] = 1; un(w.a, s); un(w.b, s); });
        un(res.hit, s);
      }
    }

    /* ---- one walk through every arc: keep turning right (go round each block), then join the rounds ---- */
    function isTwin(a, b) { return a.w >= 0 && a.w === b.w && a.dir === -b.dir; }
    function tour(W, arcs, s, t, pre, preBack) {
      var mpu = W.mpu, i;
      if (s !== t) arcs.push({ w: pre ? pre.w : -1, dir: pre ? pre.dir : 0, kind: 2, u: t, v: s });
      var m = arcs.length;
      if (!m) return [];
      var at = new Array(W.nV);
      for (i = 0; i < m; i++) {
        var a = arcs[i], dep = -Infinity, back = -Infinity;
        if (a.kind === 2 && preBack != null) back = preBack;
        if (a.kind !== 2) {
          var p = W.e[a.w].p, h0 = headAngle(p, mpu), h1 = headAngle(reversed(p), mpu);
          if (a.dir > 0) { dep = h0; back = h1; } else { dep = h1; back = h0; }
        }
        (at[a.u] || (at[a.u] = [])).push({ a: i, out: 1, ang: dep });
        (at[a.v] || (at[a.v] = [])).push({ a: i, out: 0, ang: back });
      }
      var next = new Int32Array(m), x, k;
      for (i = 0; i < m; i++) next[i] = -1;
      // a road the route goes along both ways (its two sides with the houses on the right, or once to deliver and
      // once to come back): along it, then right back along it (来た道を戻る). Its two ways are paired at both ends;
      // joining the rounds below can put other rounds between them (a side street off its far end), and the way
      // back still comes after them.
      var twin = new Int32Array(m), oneWay = {};
      for (i = 0; i < m; i++) twin[i] = -1;
      for (i = 0; i < m; i++) {
        var ai = arcs[i];
        if (ai.kind === 2 || ai.w < 0) continue;
        var list = oneWay[ai.w] || (oneWay[ai.w] = []), hit = -1;
        for (var q2 = 0; q2 < list.length; q2++) if (arcs[list[q2]].dir === -ai.dir) { hit = q2; break; }
        if (hit >= 0) { var o = list[hit]; list.splice(hit, 1); twin[i] = o; twin[o] = i; next[i] = o; next[o] = i; }
        else list.push(i);
      }
      for (x = 0; x < W.nV; x++) {
        var tk = at[x];
        if (!tk) continue;
        tk = tk.filter(function (o) { return twin[o.a] < 0; });
        tk.sort(function (p1, p2) { return (p2.ang - p1.ang) || (p2.out - p1.out); });
        var stack = [], loose = [];
        for (k = 0; k < tk.length; k++) {
          if (!tk[k].out) stack.push(tk[k].a);
          else if (stack.length) next[stack.pop()] = tk[k].a;
          else loose.push(tk[k].a);
        }
        for (k = 0; k < loose.length && stack.length; k++) next[stack.pop()] = loose[k];
        if (stack.length) return null;
      }
      var cyc = new Int32Array(m), nc = 0;
      for (i = 0; i < m; i++) cyc[i] = -1;
      for (i = 0; i < m; i++) {
        if (cyc[i] >= 0) continue;
        var j = i, guard = m + 1;
        do { cyc[j] = nc; j = next[j]; } while (j !== i && j >= 0 && guard-- > 0);
        if (j < 0) return null;
        nc++;
      }
      var par = new Int32Array(nc);
      for (i = 0; i < nc; i++) par[i] = i;
      function f(c) { while (par[c] !== c) { par[c] = par[par[c]]; c = par[c]; } return c; }
      var order = [];
      for (x = 0; x < W.nV; x++) if (at[x]) order.push(x);
      order.sort(function (p1, p2) { return (W.deg[p2] >= 3 ? 1 : 0) - (W.deg[p1] >= 3 ? 1 : 0) || p1 - p2; });
      // pass 0: never make a U-turn; pass 1: a U-turn only where it is not right after the start; pass 2: any
      var virt = s !== t ? m - 1 : -1;
      for (var pass = 0; pass < 3; pass++) {
        for (var oi = 0; oi < order.length; oi++) {
          var ins = [];
          at[order[oi]].forEach(function (o) { if (!o.out) ins.push(o.a); });
          if (ins.length < 2) continue;
          for (var i1 = 0; i1 < ins.length; i1++) for (var i2 = i1 + 1; i2 < ins.length; i2++) {
            var a1 = ins[i1], a2 = ins[i2];
            if (f(cyc[a1]) === f(cyc[a2])) continue;
            var n1 = next[a1], n2 = next[a2], u1 = isTwin(arcs[a1], arcs[n2]), u2 = isTwin(arcs[a2], arcs[n1]);
            if (pass === 0 && (u1 || u2)) continue;
            if (pass === 1 && ((u1 && a1 === virt) || (u2 && a2 === virt))) continue;
            next[a1] = n2; next[a2] = n1;
            par[f(cyc[a1])] = f(cyc[a2]);
          }
        }
      }
      var roots = 0;
      for (i = 0; i < nc; i++) if (par[i] === i) roots++;
      if (roots !== 1) return null;
      var start = -1;
      if (s !== t) start = next[m - 1];
      else {
        // turn right out of the walk that led to s (at[s] is sorted by angle), never straight back
        var outs = (at[s] || []).filter(function (o) { return o.out; }), pick = null;
        for (k = 0; k < outs.length && preBack != null; k++) {
          if (outs[k].ang < preBack - 1e-9 && !(pre && isTwin(pre, arcs[outs[k].a]))) { pick = outs[k]; break; }
        }
        for (k = 0; k < outs.length && !pick; k++) if (!(pre && isTwin(pre, arcs[outs[k].a]))) pick = outs[k];
        if (!pick && outs.length) pick = outs[0];
        if (pick) start = pick.a;
      }
      if (start < 0) return [];
      var seq = [];
      j = start;
      do { if (arcs[j].kind !== 2) seq.push(arcs[j]); j = next[j]; } while (j !== start && seq.length <= m);
      return seq;
    }

    /* ---- plan: walk every road side to do (reqF / reqB) not in `done`, from s to t; with `only` (a mark for each
       road), only the roads marked; `prefer` (1 / -1 for each road, or null): the way a road crossed in a zigzag is
       walked first (see orientZig) ---- */
    function plan(W, done, s, t, pre, creditPre, only, prefer) {
      var n = W.nV, seen = new Uint8Array(n), queue = [s], i, k;
      seen[s] = 1;
      while (queue.length) {
        var v = queue.pop();
        for (k = W.adjS[v]; k < W.adjS[v + 1]; k++) {
          var w = W.e[W.adj[k]], u = w.a === v ? w.b : w.a;
          if (!seen[u]) { seen[u] = 1; queue.push(u); }
        }
      }
      if (!seen[t]) t = s;
      // when walking along a road side that is still to do (after leaving the route), that side is being done now
      var preId = -1, preGot = 0;
      if (pre && creditPre) {
        var pe = W.e[pre.w], pside = pre.dir > 0 ? 1 : 2, pl = sidesLeft(W, pre.w, done);
        preGot = pe.zig ? pl : pl & pside;
        if (preGot) preId = 2 * pre.w + (preGot & 1 ? 0 : 1);
      }
      var arcs = [], zig = [], lost = 0, lostSide = 0, left = 0;
      for (i = 0; i < W.e.length; i++) {
        var e = W.e[i];
        if (!e.req || (only && !only[i])) continue;
        var sl = sidesLeft(W, i, done);
        if (pre && i === pre.w) sl &= ~preGot;
        if (!sl) continue;
        if (!seen[e.a]) { lost += e.len; lostSide += e.len * passes(e); continue; }
        if (e.zig) { zig.push(i); left += e.len; continue; }
        if (sl & 1) { arcs.push(arc(W, i, 1, 0)); left += e.len; }
        if (sl & 2) { arcs.push(arc(W, i, -1, 0)); left += e.len; }
      }
      orientZig(W, arcs, zig, s, t, prefer);
      balance(W, arcs, s, t);
      connect(W, arcs, s);
      if (s !== t) {
        // t is joined to s by the balance moves; make sure it really is
        var hasT = false;
        for (i = 0; i < arcs.length && !hasT; i++) if (arcs[i].u === t || arcs[i].v === t) hasT = true;
        if (!hasT && arcs.length) t = s;
      }
      // the way back along the walk up to s, measured like the arcs are (so it ties with going back)
      var preBack = null;
      if (pre && plen(pre.p) * W.mpu >= 0.5) { var pp = W.e[pre.w].p; preBack = pre.dir > 0 ? headAngle(reversed(pp), W.mpu) : headAngle(pp, W.mpu); }
      var seq = tour(W, arcs, s, t, pre, preBack);
      if (seq) relabel(W, done, seq, pre, preGot);
      return seq ? { seq: seq, lost: lost, lostSide: lostSide, left: left, s: s, t: t, preId: preId, preGot: preGot } : null;
    }
    /* which sides each pass of the route delivers (a.got: 1 = F, 2 = B, 3 = both in a zigzag). A side still to walk is
       delivered the first time the route goes along its road, also when the route only goes there to get somewhere.
       A road the route goes along both ways is delivered one side each way, with the side on the right (右側, and
       back along the same road); a road it goes along only one way is delivered in a zigzag where crossing is fine
       (e.zig), else only the side on the right. A pass that delivers nothing is a move (kind 1). */
    function relabel(W, done, seq, pre, preGot) {
      var ways = {}, got = {}, k;
      for (k = 0; k < seq.length; k++) { var a0 = seq[k]; if (a0.w >= 0) ways[a0.w] = (ways[a0.w] || 0) | (a0.dir > 0 ? 1 : 2); }
      if (pre && preGot) got[pre.w] = preGot;
      for (k = 0; k < seq.length; k++) {
        var a = seq[k], e = W.e[a.w];
        if (!e) continue;
        var rem = sidesLeft(W, a.w, done) & ~(got[a.w] || 0), side = a.dir > 0 ? 1 : 2, g = 0;
        if (rem) {
          if (!e.zig) g = rem & side;
          else if (ways[a.w] === 3 && rem === 3 && W.mode !== 'zig') g = side;   // there and back: one side each way
          else g = rem;                                                           // once: zigzag (or the one side left)
        }
        a.got = g; a.kind = g ? 0 : 1;
        if (g) got[a.w] = (got[a.w] || 0) | g;
      }
    }

    /* ---- the next part of the route (no circle) ----
       Every road side still to walk (not in mask) counts with its households (e.vF / e.vB: houses and the 戸数 of the
       集合住宅 pins) and the walk it takes (a road in a zigzag: once for both sides). The roads are put in cells of
       CH_CELL_M; a cell is worth the households of it and the 8 cells around it, for the walk there and the way to get
       there from s along the roads: score = households / (walk + way there + CH_K_M). The part is the roads still to
       walk nearest to the best cell along the roads (from the end of them nearest to s), until CH_WALK_M of walk. */
    var CH_CELL_M = 150, CH_K_M = 150, CH_D_W = 6, CH_WALK_M = 3000, CH_MIN_M = 120, CH_MAX_M = 900, CH_FAR_M = 4000;
    /* [walk (m), households] still to do on road i, or null */
    function sideLeft(W, i, mask) {
      var e = W.e[i], sl = sidesLeft(W, i, mask);
      if (!sl) return null;
      var n = (sl & 1 ? 1 : 0) + (sl & 2 ? 1 : 0);
      return [e.len * (e.zig ? 1 : n), (sl & 1 ? e.vF || 0 : 0) + (sl & 2 ? e.vB || 0 : 0)];
    }
    function pickChunk(W, mask, s, walkM) {
      var mpu = W.mpu, C = CH_CELL_M / mpu, far = CH_FAR_M, res = null, cells = null, any = false, i, k;
      for (var tries = 0; tries < 2 && !any; tries++) {
        res = dijkstra(W, [s], function (v, d) { return d > far; });
        cells = {};
        for (i = 0; i < W.e.length; i++) {
          var lf = sideLeft(W, i, mask);
          if (!lf) continue;
          var e = W.e[i], d = Math.min(res.dist[e.a], res.dist[e.b]);
          if (!isFinite(d)) continue;
          var gx = Math.floor((W.vx[e.a] + W.vx[e.b]) / 2 / C), gy = Math.floor((W.vy[e.a] + W.vy[e.b]) / 2 / C), key = gx + ',' + gy;
          var c = cells[key] || (cells[key] = { gx: gx, gy: gy, v: 0, w: 0, d: Infinity, at: -1, ids: [] });
          c.v += lf[1]; c.w += lf[0]; c.ids.push(i);
          if (d < c.d) { c.d = d; c.at = res.dist[e.a] <= res.dist[e.b] ? e.a : e.b; }
          any = true;
        }
        far = Infinity;
      }
      if (!any) return null;
      var best = null, bs = -1;
      for (var key2 in cells) {
        var c2 = cells[key2], v = 0, w = 0;
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
          var nb = cells[(c2.gx + dx) + ',' + (c2.gy + dy)];
          if (nb) { v += nb.v; w += nb.w; }
        }
        var sc = v / (w + CH_D_W * c2.d + CH_K_M);
        if (sc > bs || (sc === bs && c2.d < best.d)) { bs = sc; best = c2; }
      }
      // the roads still to walk nearest to the best cell (along the roads from its end nearest to s)
      var c0 = best.at, ball = dijkstra(W, [c0], function (v2, d2) { return d2 > CH_MAX_M; }), cand = [];
      for (i = 0; i < W.e.length; i++) {
        var lf2 = sideLeft(W, i, mask);
        if (!lf2) continue;
        var e2 = W.e[i], d3 = Math.min(ball.dist[e2.a], ball.dist[e2.b]);
        if (isFinite(d3)) cand.push([d3, i, lf2[0], lf2[1]]);
      }
      cand.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      var only = new Uint8Array(W.e.length), walk = 0, val = 0, n = 0, want = walkM || CH_WALK_M;
      for (k = 0; k < cand.length; k++) {
        if (walk >= want && cand[k][0] > CH_MIN_M) break;
        only[cand[k][1]] = 1; walk += cand[k][2]; val += cand[k][3]; n++;
      }
      return { only: only, c: c0, walk: walk, val: val, n: n, score: bs, d: res.dist[c0] };
    }
    /* where a part of the route should end: at the end of its roads nearest to where the part after it would be */
    function chunkEnd(W, mask, ch) {
      var m2 = mask ? mask.slice() : new Uint8Array(W.e.length * 2), i, best = -1, bd = Infinity;
      for (i = 0; i < W.e.length; i++) if (ch.only[i]) { m2[2 * i] = 1; m2[2 * i + 1] = 1; }
      var nx = pickChunk(W, m2, ch.c, 600);
      if (!nx) return ch.c;
      var tx = W.vx[nx.c], ty = W.vy[nx.c];
      for (i = 0; i < W.e.length; i++) {
        if (!ch.only[i]) continue;
        var e = W.e[i];
        [e.a, e.b].forEach(function (v) {
          var d = (W.vx[v] - tx) * (W.vx[v] - tx) + (W.vy[v] - ty) * (W.vy[v] - ty);
          if (d < bd) { bd = d; best = v; }
        });
      }
      return best >= 0 ? best : ch.c;
    }
    /* ---- a walk from s to t that delivers on the way (配りながら向かう) ----
       The spine: the way from s to t with the transit costs (along roads still to do, off the roads walked before).
       The roads still to do within `half` metres of the spine (and dead-end roads off it up to LEG_SPUR_M long) are
       walked like a part of the route, from s to t. On the spine a road delivered one side at a time (not e.zig) is
       delivered only on the right side going toward t (no going back along the way; its other side stays to do).
       The widest band (LEG_HALF) whose walk fits D + D x LEG_X (at least LEG_ADD_MIN, at most LEG_ADD_MAX more,
       D = the shortest way) is used; with none, the narrowest. */
    var LEG_HALF = [80, 50, 25, 0], LEG_SPUR_M = 120, LEG_X = 1.5, LEG_ADD_MIN = 400, LEG_ADD_MAX = 2000;
    function legPlan(W, mask, s, t, pre, creditPre, halves) {
      var E = W.e.length, i, k, res, HS = halves || LEG_HALF;
      if (s === t) {
        res = plan(W, mask, s, t, pre, creditPre, new Uint8Array(E));
        if (res) { res.D = 0; res.half = 0; res.walk = 0; res.budget = 0; }
        return res;
      }
      W.tw = null;
      var D = dijkstra(W, [s], function (v) { return v === t; }).dist[t];
      if (!isFinite(D)) return null;
      setTransit(W, mask, null);
      var path = pathTo(W, dijkstra(W, [s], function (v) { return v === t; }), t);
      var onV = new Uint8Array(W.nV), dirOn = new Int8Array(E), srcs = [s];
      onV[s] = 1;
      for (k = 0; k < path.length; k++) {
        var pe = W.e[path[k][0]];
        dirOn[path[k][0]] = path[k][1];
        if (!onV[pe.a]) { onV[pe.a] = 1; srcs.push(pe.a); }
        if (!onV[pe.b]) { onV[pe.b] = 1; srcs.push(pe.b); }
      }
      var far = HS[0] + LEG_SPUR_M;
      W.tw = null;
      var band = dijkstra(W, srcs, function (v, d) { return d > far; }).dist;
      // the sides to deliver: on the spine, a road delivered one side at a time only on the right side going toward t;
      // a road crossed in a zigzag is first turned toward t (dirOn)
      var m2 = mask ? mask.slice() : new Uint8Array(E * 2);
      for (i = 0; i < E; i++) if (dirOn[i] && !W.e[i].zig) m2[2 * i + (dirOn[i] > 0 ? 1 : 0)] = 1;
      var budget = D + Math.max(LEG_ADD_MIN, Math.min(LEG_ADD_MAX, D * LEG_X)), preM = pre ? plen(pre.p) * W.mpu : 0, best = null;
      for (var h = 0; h < HS.length; h++) {
        var half = HS[h], only = new Uint8Array(E);
        for (i = 0; i < E; i++) {
          var e = W.e[i];
          if (!e.req) continue;
          var da = band[e.a], db = band[e.b];
          if (dirOn[i] || (half > 0 && (Math.max(da, db) <= half ||
              (Math.min(da, db) <= half && e.len <= LEG_SPUR_M && W.deg[da <= db ? e.b : e.a] === 1)))) only[i] = 1;
        }
        setTransit(W, m2, only);
        res = plan(W, m2, s, t, pre, creditPre, only, dirOn);
        if (!res || res.t !== t) continue;
        var walk = route(W, res.seq, pre, res.preId, res.preGot).total - preM;
        res.D = D; res.half = half; res.walk = walk; res.budget = budget;
        best = res;
        if (walk <= budget) break;
      }
      return best;
    }
    function edgesAround(W, x0, y0, x1, y1) {
      if (W.Gd) return edgesIn(W.Gd, x0, y0, x1, y1);
      var out = [];
      for (var i = 0; i < W.e.length; i++) out.push(i);
      return out;
    }

    /* ---- nearest road of the work graph to (x, y) ---- */
    function nearest(W, x, y) {
      var best = null, bd = Infinity, ids = null;
      if (W.Gd) {
        var r = 150 / W.mpu;
        ids = edgesIn(W.Gd, x - r, y - r, x + r, y + r);
        if (!ids.length) ids = null;
      }
      for (var ii = 0; ii < (ids ? ids.length : W.e.length); ii++) {
        var i = ids ? ids[ii] : ii, p = W.e[i].p, acc = 0;
        for (var j = 2; j < p.length; j += 2) {
          var ax = p[j - 2], ay = p[j - 1], dx = p[j] - ax, dy = p[j + 1] - ay, L2 = dx * dx + dy * dy, L = Math.sqrt(L2);
          var tt = L2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L2)) : 0;
          var ex = ax + dx * tt - x, ey = ay + dy * tt - y, d2 = ex * ex + ey * ey;
          if (d2 < bd) { bd = d2; best = { e: i, along: acc + L * tt, x: ax + dx * tt, y: ay + dy * tt, seg: Math.atan2(dy, dx) }; }
          acc += L;
        }
      }
      if (best) best.d = Math.sqrt(bd) * W.mpu;
      return best;
    }
    /* where to start from a spot on the roads: the end of that road ahead (hdg: screen angle of the way of walking, or null) */
    function startFrom(W, near, hdg) {
      var e = W.e[near.e], L = plen(e.p), toB = true;
      if (hdg != null) {
        var diff = Math.abs(Math.atan2(Math.sin(hdg - near.seg), Math.cos(hdg - near.seg)));
        toB = diff < Math.PI / 2;
      } else toB = near.along >= L / 2;
      var pre = toB ? subLine(e.p, near.along, L) : reversed(subLine(e.p, 0, near.along));
      return { s: toB ? e.b : e.a, pre: { w: near.e, dir: toB ? 1 : -1, p: pre } };
    }
    /* the vertex nearest to (x, y) among the ends of the required roads */
    function nearestReqVertex(W, x, y) {
      var best = -1, bd = Infinity;
      W.e.forEach(function (e) {
        if (!e.req) return;
        [e.a, e.b].forEach(function (v) {
          var d = (W.vx[v] - x) * (W.vx[v] - x) + (W.vy[v] - y) * (W.vy[v] - y);
          if (d < bd) { bd = d; best = v; }
        });
      });
      return best;
    }

    /* the part of road near.e from its end v to the spot near (walked after the end of a route: to a 目的地) */
    function partTo(W, near, v) {
      var e = W.e[near.e];
      return v === e.a ? { w: near.e, dir: 1, p: subLine(e.p, 0, near.along) } : { w: near.e, dir: -1, p: reversed(subLine(e.p, near.along, plen(e.p))) };
    }
    /* ---- the route as one line, with distances (metres); post: a part of a road walked after the end ---- */
    function route(W, seq, pre, preId, preGot, post) {
      var mpu = W.mpu, steps = [], X = [], Y = [], S = [], tot = 0;
      function add(w, dir, kind, p, id, got) {
        var i0 = X.length ? X.length - 1 : 0, j = 0;
        if (!X.length) { X.push(p[0]); Y.push(p[1]); S.push(0); }
        var s0 = tot;
        for (j = 2; j < p.length; j += 2) {
          var lx = X[X.length - 1], ly = Y[Y.length - 1];
          tot += Math.sqrt((p[j] - lx) * (p[j] - lx) + (p[j + 1] - ly) * (p[j + 1] - ly)) * mpu;
          X.push(p[j]); Y.push(p[j + 1]); S.push(tot);
        }
        if (got == null) got = kind === 0 ? (dir > 0 ? 1 : 2) : 0;
        if (!got) kind = 1;
        steps.push({ w: w, dir: dir, kind: kind, got: got, i0: i0, i1: X.length - 1, s0: s0, s1: tot, id: got ? 2 * w + (got & 1 ? 0 : 1) : -1, v: dir > 0 ? W.e[w].b : W.e[w].a });
      }
      if (pre && plen(pre.p) * mpu >= 0.5) {
        var pg = preId >= 0 ? (preGot != null ? preGot : (preId & 1 ? 2 : 1)) : 0;
        add(pre.w, pre.dir, pg ? 0 : 1, pre.p, null, pg);
      }
      seq.forEach(function (a) { var p = W.e[a.w].p; add(a.w, a.dir, a.kind, a.dir > 0 ? p : reversed(p), null, a.got); });
      if (post && plen(post.p) * mpu >= 0.5) add(post.w, post.dir, 1, post.p, null, 0);
      return { steps: steps, x: new Float64Array(X), y: new Float64Array(Y), s: new Float64Array(S), total: tot, mpu: mpu };
    }
    function bearingBetween(R, i, j) { return Math.atan2(R.x[j] - R.x[i], -(R.y[j] - R.y[i])) * 180 / Math.PI; }
    /* index of the route point at distance s (metres), searching from i in direction dir */
    function idxAt(R, s, i, dir) {
      if (dir > 0) { while (i + 1 < R.s.length && R.s[i] < s) i++; }
      else { while (i > 0 && R.s[i] > s) i--; }
      return i;
    }
    function turns(W, R) {
      var st = R.steps, out = [], i;
      for (i = 0; i + 1 < st.length; i++) {
        var A = st[i], B = st[i + 1], v = A.v;
        var ia = idxAt(R, Math.max(A.s0, A.s1 - DIR_M), A.i1, -1), ib = idxAt(R, Math.min(B.s1, B.s0 + DIR_M), B.i0, 1);
        if (ia >= A.i1) ia = Math.max(A.i0, A.i1 - 1);
        if (ib <= B.i0) ib = Math.min(B.i1, B.i0 + 1);
        while (ia > A.i0 && R.x[ia] === R.x[A.i1] && R.y[ia] === R.y[A.i1]) ia--;
        while (ib < B.i1 && R.x[ib] === R.x[B.i0] && R.y[ib] === R.y[B.i0]) ib++;
        var hin = bearingBetween(R, ia, A.i1), hout = bearingBetween(R, B.i0, ib);
        var d = hout - hin;
        while (d > 180) d -= 360;
        while (d <= -180) d += 360;
        var type = '';
        if (isTwin(A, B)) type = A.got && B.got ? 'UB' : W.cut[v] ? 'UC' : W.deg[v] <= 1 ? 'UD' : 'U';
        else if (W.deg[v] >= 3) {
          var ad = Math.abs(d);
          type = ad < 25 ? '' : ad < 60 ? (d > 0 ? 'SR' : 'SL') : ad <= 140 ? (d > 0 ? 'R' : 'L') : (d > 0 ? 'BR' : 'BL');
        }
        var kc = A.kind !== B.kind ? (B.kind === 0 ? 'P' : 'M') : '';
        if (type || kc) out.push({ s: A.s1, type: type, kc: kc, i: A.i1 });
      }
      out.push({ s: R.total, type: 'END', kc: '', i: R.x.length - 1 });
      return out;
    }

    /* ---- where on the route is (x, y): the nearest point between s0 and s1 (metres) ---- */
    function locate(R, x, y, s0, s1, hdg, prog) {
      var mpu = R.mpu, n = R.s.length, lo = 0, hi = n - 1, i, best = null;
      while (lo < hi) { var mid = (lo + hi) >> 1; if (R.s[mid] < s0) lo = mid + 1; else hi = mid; }
      for (i = Math.max(1, lo); i < n && R.s[i - 1] <= s1; i++) {
        var ax = R.x[i - 1], ay = R.y[i - 1], dx = R.x[i] - ax, dy = R.y[i] - ay, L2 = dx * dx + dy * dy;
        if (!L2) continue;
        var tt = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L2));
        var along = R.s[i - 1] + (R.s[i] - R.s[i - 1]) * tt;
        if (along < s0 || along > s1) continue;
        var ex = ax + dx * tt - x, ey = ay + dy * tt - y, dm = Math.sqrt(ex * ex + ey * ey) * mpu, score = dm;
        if (hdg != null) {
          var sb = Math.atan2(dx, -dy) * 180 / Math.PI, df = Math.abs(((sb - hdg) % 360 + 540) % 360 - 180);
          if (df > 100) score += 15;
        }
        score += along >= prog ? (along - prog) * 0.05 : (prog - along) * 0.1;
        if (!best || score < best.score) best = { score: score, d: dm, s: along, i: i - 1 };
      }
      return best;
    }

    /* ---- a line drawn with a finger, put onto the roads ----
       The roads it may go along are the ones shown on the map (not sidewalks or crossings, which are drawn beside them).
       A walk is a list of moves {e, d0, d1}: along road e (an edge of the whole graph) from d0 to d1 (world units from
       the road's first point). */
    function traceable(Gd, e) { return (Gd.ef[e] & 3) !== 3; }
    function prepTrace(Gd) {
      if (Gd.tAdjS) return;
      var N = Gd.N, E = Gd.E, deg = new Int32Array(N), S0 = new Int32Array(N + 1), len = new Float64Array(E), i, e, k;
      for (e = 0; e < E; e++) {
        var L = 0;
        for (k = Gd.eo[e] + 1; k < Gd.eo[e + 1]; k++) L += Math.sqrt((Gd.px[k] - Gd.px[k - 1]) * (Gd.px[k] - Gd.px[k - 1]) + (Gd.py[k] - Gd.py[k - 1]) * (Gd.py[k] - Gd.py[k - 1]));
        len[e] = L;
        if (!traceable(Gd, e)) continue;
        deg[Gd.ea[e]]++;
        if (Gd.eb[e] !== Gd.ea[e]) deg[Gd.eb[e]]++;
      }
      for (i = 0; i < N; i++) S0[i + 1] = S0[i] + deg[i];
      var fill = S0.slice(0, N), A = new Int32Array(S0[N]);
      for (e = 0; e < E; e++) {
        if (!traceable(Gd, e)) continue;
        A[fill[Gd.ea[e]]++] = e;
        if (Gd.eb[e] !== Gd.ea[e]) A[fill[Gd.eb[e]]++] = e;
      }
      Gd.tAdjS = S0; Gd.tAdj = A; Gd.tDeg = deg; Gd.elen = len;
    }
    function edgeLine(Gd, e) {
      var p = [];
      for (var k = Gd.eo[e]; k < Gd.eo[e + 1]; k++) p.push(Gd.px[k], Gd.py[k]);
      return p;
    }
    /* the point of road e nearest to (x, y): distance d and position s along the road (world units) */
    function project(Gd, e, x, y) {
      var best = Infinity, along = 0, acc = 0;
      for (var k = Gd.eo[e] + 1; k < Gd.eo[e + 1]; k++) {
        var ax = Gd.px[k - 1], ay = Gd.py[k - 1], dx = Gd.px[k] - ax, dy = Gd.py[k] - ay, L2 = dx * dx + dy * dy, L = Math.sqrt(L2);
        var t = L2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L2)) : 0;
        var ex = ax + dx * t - x, ey = ay + dy * t - y, d2 = ex * ex + ey * ey;
        if (d2 < best) { best = d2; along = acc + L * t; }
        acc += L;
      }
      return { e: e, s: Math.min(along, Gd.elen[e]), d: Math.sqrt(best) };
    }
    /* points every h along the line p (flat array), with its first and last point */
    function resample(p, h) {
      var out = [[p[0], p[1]]], rem = 0;
      for (var j = 2; j < p.length; j += 2) {
        var x0 = p[j - 2], y0 = p[j - 1], dx = p[j] - x0, dy = p[j + 1] - y0, L = Math.sqrt(dx * dx + dy * dy);
        if (!L) continue;
        var pos = h - rem;
        while (pos <= L) { out.push([x0 + dx * pos / L, y0 + dy * pos / L]); pos += h; }
        rem = L - (pos - h);
      }
      var lx = p[p.length - 2], ly = p[p.length - 1], q = out[out.length - 1];
      if (out.length > 1 && Math.sqrt((lx - q[0]) * (lx - q[0]) + (ly - q[1]) * (ly - q[1])) < h * 0.3) out[out.length - 1] = [lx, ly];
      else if (lx !== q[0] || ly !== q[1]) out.push([lx, ly]);
      return out;
    }
    /* o: {tol: how far from a road the finger may be, step: spacing of the points looked at,
           spur: shorter turns back than this are a slip of the finger, snap: ends this close to a corner go to the corner}
       returns the walks (more than one where the line leaves the roads) */
    function snapTrace(Gd, pts, o) {
      prepTrace(Gd);
      if (pts.length < 4) return [];
      var z = resample(pts, o.step), n = z.length, K = 8, tol = o.tol, sig = tol / 2, beta = o.step, B = 3 * o.step + 2 * tol, i, j, k;
      // the roads near each point
      var C = z.map(function (q) {
        var ids = edgesIn(Gd, q[0] - tol, q[1] - tol, q[0] + tol, q[1] + tol), list = [];
        for (var a = 0; a < ids.length; a++) {
          var e = ids[a];
          if (!traceable(Gd, e) || Gd.bx0[e] > q[0] + tol || Gd.bx1[e] < q[0] - tol || Gd.by0[e] > q[1] + tol || Gd.by1[e] < q[1] - tol) continue;
          var c = project(Gd, e, q[0], q[1]);
          if (c.d <= tol) list.push(c);
        }
        list.sort(function (a, b) { return a.d - b.d; });
        if (list.length > K) list.length = K;
        return list;
      });
      // shortest ways from a corner to the corners nearby
      var dc = {};
      function from(v) {
        var r = dc[v];
        if (r) return r;
        var dist = {}, pe = {}, h = new Heap();
        dist[v] = 0; pe[v] = -1; h.push(0, v);
        while (h.k.length) {
          var d = h.k[0], u = h.pop();
          if (d > dist[u]) continue;
          for (var q = Gd.tAdjS[u]; q < Gd.tAdjS[u + 1]; q++) {
            var e = Gd.tAdj[q], w = Gd.ea[e] === u ? Gd.eb[e] : Gd.ea[e], nd = d + Gd.elen[e];
            if (nd > B) continue;
            if (dist[w] === undefined || nd < dist[w]) { dist[w] = nd; pe[w] = e; h.push(nd, w); }
          }
        }
        return (dc[v] = { dist: dist, pe: pe });
      }
      // the way along the roads from a to b: {d: length, how: 0 (along one road) or [corner left from, corner arrived at]}
      function link(a, b) {
        var best = Infinity, how = null;
        if (a.e === b.e) { best = Math.abs(a.s - b.s); how = 0; }
        var A = [[Gd.ea[a.e], a.s], [Gd.eb[a.e], Gd.elen[a.e] - a.s]], Bv = [[Gd.ea[b.e], b.s], [Gd.eb[b.e], Gd.elen[b.e] - b.s]];
        for (var x = 0; x < 2; x++) {
          if (A[x][1] >= best) continue;
          var D = from(A[x][0]);
          for (var y = 0; y < 2; y++) {
            var dd = D.dist[Bv[y][0]];
            if (dd === undefined) continue;
            var tot = A[x][1] + dd + Bv[y][1];
            if (tot < best - 1e-9) { best = tot; how = [A[x][0], Bv[y][0]]; }
          }
        }
        return { d: best, how: how };
      }
      function em(c) { return 0.5 * (c.d / sig) * (c.d / sig); }
      // most likely roads (Viterbi); the line is cut where no road is near or no way joins the points
      var walks = [], st = [], start = -1;
      function finish(end) {
        if (start < 0 || end <= start) { start = -1; return; }
        var cs = st[end].cost, kb = -1, bc = Infinity, x;
        for (x = 0; x < cs.length; x++) if (cs[x] < bc) { bc = cs[x]; kb = x; }
        if (kb < 0) { start = -1; return; }
        var pick = [];
        for (x = end; x >= start; x--) { pick.push({ c: C[x][kb], lk: st[x].lk[kb] }); kb = st[x].bk[kb]; }
        pick.reverse();
        var M = [];
        for (x = 1; x < pick.length; x++) linkMoves(M, pick[x - 1].c, pick[x].c, pick[x].lk);
        tidy(M);
        if (M.length) walks.push(M);
        start = -1;
      }
      function addMove(M, e, d0, d1) {
        if (Math.abs(d1 - d0) < 1e-6) return;
        var m = M[M.length - 1];
        if (m && m.e === e && (m.d1 > m.d0) === (d1 > d0) && Math.abs(m.d1 - d0) < 1e-6) { m.d1 = d1; return; }
        M.push({ e: e, d0: d0, d1: d1 });
      }
      function linkMoves(M, a, b, lk) {
        if (lk.how === 0) { addMove(M, a.e, a.s, b.s); return; }
        var va = lk.how[0], vb = lk.how[1], D = from(va), path = [], v = vb, guard = Gd.N;
        addMove(M, a.e, a.s, va === Gd.ea[a.e] ? 0 : Gd.elen[a.e]);
        while (v !== va && guard-- > 0) { var e = D.pe[v]; path.push(e); v = Gd.ea[e] === v ? Gd.eb[e] : Gd.ea[e]; }
        var u = va;
        for (var q = path.length - 1; q >= 0; q--) {
          var pe = path[q];
          if (Gd.ea[pe] === u) { addMove(M, pe, 0, Gd.elen[pe]); u = Gd.eb[pe]; } else { addMove(M, pe, Gd.elen[pe], 0); u = Gd.ea[pe]; }
        }
        addMove(M, b.e, vb === Gd.ea[b.e] ? 0 : Gd.elen[b.e], b.s);
      }
      for (i = 0; i < n; i++) {
        var Ci = C[i], cost = [], bk = [], lk = [], any = false;
        if (Ci.length && start >= 0) {
          var g = Math.sqrt((z[i][0] - z[i - 1][0]) * (z[i][0] - z[i - 1][0]) + (z[i][1] - z[i - 1][1]) * (z[i][1] - z[i - 1][1]));
          for (k = 0; k < Ci.length; k++) {
            var best = Infinity, bj = -1, bl = null;
            for (j = 0; j < C[i - 1].length; j++) {
              var pc = st[i - 1].cost[j];
              if (!(pc < Infinity)) continue;
              var L = link(C[i - 1][j], Ci[k]);
              if (!(L.d < Infinity)) continue;
              var cc = pc + Math.abs(L.d - g) / beta;
              if (cc < best) { best = cc; bj = j; bl = L; }
            }
            cost.push(best + em(Ci[k])); bk.push(bj); lk.push(bl);
            if (best < Infinity) any = true;
          }
          if (!any) { finish(i - 1); cost = []; bk = []; lk = []; }
        }
        if (Ci.length && start < 0) {
          start = i;
          for (k = 0; k < Ci.length; k++) { cost.push(em(Ci[k])); bk.push(-1); lk.push(null); }
        }
        st.push({ cost: cost, bk: bk, lk: lk });
        if (!Ci.length) finish(i - 1);
      }
      finish(n - 1);
      return walks;

      /* slips of the finger: short turns back; ends near a corner go to the corner */
      function tidy(M) {
        var changed = true, guard = 0, m, m2, x;
        while (changed && guard++ < 10000) {
          changed = false;
          for (x = 0; x + 1 < M.length; x++) {
            m = M[x]; m2 = M[x + 1];
            if (m.e !== m2.e) continue;
            if ((m.d1 > m.d0) === (m2.d1 > m2.d0)) { m.d1 = m2.d1; M.splice(x + 1, 1); changed = true; break; }
            var back = Math.min(Math.abs(m.d1 - m.d0), Math.abs(m2.d1 - m2.d0)), P = m.d1, Le = Gd.elen[m.e];
            var corner = P < 1e-6 ? Gd.ea[m.e] : P > Le - 1e-6 ? Gd.eb[m.e] : -1;
            if (back < o.spur && !(corner >= 0 && Gd.tDeg[corner] <= 1)) {
              if (Math.abs(m2.d1 - m.d0) < 1e-6) M.splice(x, 2); else { m.d1 = m2.d1; M.splice(x + 1, 1); }
              changed = true; break;
            }
          }
        }
        // a turn back just before a corner or the end of a road: to the corner
        for (x = 0; x + 1 < M.length; x++) {
          m = M[x]; m2 = M[x + 1];
          if (m.e !== m2.e) continue;
          var to = m.d1 > m.d0 ? Gd.elen[m.e] : 0, gap = Math.abs(to - m.d1);
          if (gap > 1e-6 && gap <= o.snap) { m.d1 = to; m2.d0 = to; }
        }
        if (!M.length) return;
        // the start: back to the corner behind it, or (a bit of the road before the first corner) left out
        m = M[0];
        var Ls = Gd.elen[m.e], fw = m.d1 > m.d0, behind = fw ? m.d0 : Ls - m.d0, first = Math.abs(m.d1 - m.d0);
        var reach = fw ? m.d1 >= Ls - 1e-6 : m.d1 <= 1e-6;
        if (behind > 1e-6) {
          if (behind <= first || !reach || M.length === 1) { if (behind <= o.snap) m.d0 = fw ? 0 : Ls; }
          else if (first <= o.snap) M.shift();
        }
        if (!M.length) return;
        // the end, the same way round
        m = M[M.length - 1];
        var Le2 = Gd.elen[m.e], fw2 = m.d1 > m.d0, ahead = fw2 ? Le2 - m.d1 : m.d1, last = Math.abs(m.d1 - m.d0);
        var came = fw2 ? m.d0 <= 1e-6 : m.d0 >= Le2 - 1e-6;
        if (ahead > 1e-6) {
          if (ahead <= last || !came || M.length === 1) { if (ahead <= o.snap) m.d1 = fw2 ? Le2 : 0; }
          else if (last <= o.snap) M.pop();
        }
      }
    }
    /* the roads of the walks, cut where the number of times they were walked changes:
       {e, lo, hi (world units along road e), n: 1 or 2 (2 = two times or more), dir: 1 = from the road's first point
       (only for n = 1), p: the line in that direction, len (m)} */
    function tracePieces(Gd, walks, minLen) {
      prepTrace(Gd);
      var per = {}, keys = [], out = [];
      walks.forEach(function (M) {
        M.forEach(function (m) {
          var lo = Math.min(m.d0, m.d1), hi = Math.max(m.d0, m.d1);
          if (hi - lo < 1e-6) return;
          if (!per[m.e]) { per[m.e] = []; keys.push(m.e); }
          per[m.e].push([lo, hi, m.d1 > m.d0 ? 1 : -1]);
        });
      });
      keys.forEach(function (e) {
        var iv = per[e], cuts = [], u = [], cur = null, k;
        iv.forEach(function (a) { cuts.push(a[0], a[1]); });
        cuts.sort(function (a, b) { return a - b; });
        cuts.forEach(function (c) { if (!u.length || c - u[u.length - 1] > 1e-6) u.push(c); });
        for (k = 0; k + 1 < u.length; k++) {
          var lo = u[k], hi = u[k + 1], mid = (lo + hi) / 2, n = 0, dir = 0;
          iv.forEach(function (a) { if (a[0] <= mid && a[1] >= mid) { n++; if (!dir) dir = a[2]; } });
          if (!n) { cur = null; continue; }
          var nn = Math.min(n, 2), dd = nn === 1 ? dir : 1;
          if (cur && cur.n === nn && cur.dir === dd && Math.abs(cur.hi - lo) < 1e-6) cur.hi = hi;
          else { cur = { e: e, lo: lo, hi: hi, n: nn, dir: dd }; out.push(cur); }
        }
      });
      out = out.filter(function (pc) { return (pc.hi - pc.lo) * Gd.mpu >= (minLen || 0); });
      out.forEach(function (pc) {
        var p = subLine(edgeLine(Gd, pc.e), pc.lo, pc.hi);
        pc.p = pc.dir < 0 ? reversed(p) : p;
        pc.len = (pc.hi - pc.lo) * Gd.mpu;
      });
      return out;
    }

    return {
      decode: decode, build: build, plan: plan, route: route, turns: turns, locate: locate,
      nearest: nearest, startFrom: startFrom, nearestReqVertex: nearestReqVertex, plen: plen, totals: totals,
      snapTrace: snapTrace, tracePieces: tracePieces, residential: residential, passes: passes, zigDone: zigDone,
      buildWard: buildWard, sideBits: sideBits, sideValues: sideValues, sideLeft: sideLeft, sidesLeft: sidesLeft, pickChunk: pickChunk,
      chunkEnd: chunkEnd, edgesAround: edgesAround, dijkstra: dijkstra, setTransit: setTransit, TW: TW, legPlan: legPlan, partTo: partTo,
      edgesIn: edgesIn, traceable: traceable, prepTrace: prepTrace
    };
  })();
  /* ROUTER-END */

  /* HERE-BEGIN */
  /* ---------- 道に合わせた現在地と軌跡: GPS のずれは数十秒かけてゆっくり変わる。歩いた道筋が道路に合うように、ずれの
     向きと大きさを推しはかって引く。候補の道を何本か並べておき、歩くほど正しい道が残る。道から離れて歩いた所（公園、
     団地の中など）は GPS のまま ---------- */
  var MM = (function () {
    var TAU = 45;        // s: the error of the GPS changes over this time
    var SIG_K = 0.4, SIG_MIN = 3.5, SIG_MAX = 14;   // m: its size each way, from the accuracy that the phone gives
    var JIT = 2.5;       // m: its quick part
    var LAT = 3.5, LTAU = 8;   // m, s: the user walks beside the middle of the road, crosses it, goes to the doors
    var BETA = 4;       // m: a way along the roads longer than the straight line by this much costs 1
    var FREE_IN = 4, FREE_STEP = 1.4, FREE_OUT = 2.2;   // costs of being away from the roads
    var FAR_K = 3, FAR_MIN = 22;    // m: no road farther from the fix than this
    var CAP = 12, CAP_K = 1.2;         // m: the spot is not moved farther from the fix than this
    var SIDE = [1.1, 0.07, 0.3, 0.85];   // the spot is drawn this much of the way out from the middle of the road: less when the fix is rough
    var EVEN = 12, GO = 6;   // m: the small wobbles are evened out over EVEN on each side; a look every GO
    var KEEP = 18, DROP = 14, S0 = 16;
    var REACH = 70;          // m: the ways along the roads that are looked at from one place to the next
    var GAP_S = 90, GAP_M = 40;      // a longer time or way between two fixes: begun anew
    var DC = {}, DN = 0, DG = null;
    function make() { return { H: [], x: 0, y: 0, t: 0, b0: null, far: 0, tau: 0 }; }
    /* shortest ways from corner v to the corners within REACH */
    function from(Gd, v) {
      if (DG !== Gd || DN > 6000) { DC = {}; DN = 0; DG = Gd; }
      var r = DC[v];
      if (r) return r;
      var lim = REACH / Gd.mpu, dist = {}, pe = {}, open = [v], done = {};
      dist[v] = 0; pe[v] = -1;
      while (open.length) {
        var bi = 0, i;
        for (i = 1; i < open.length; i++) if (dist[open[i]] < dist[open[bi]]) bi = i;
        var u = open.splice(bi, 1)[0];
        if (done[u]) continue;
        done[u] = 1;
        for (var q = Gd.tAdjS[u]; q < Gd.tAdjS[u + 1]; q++) {
          var e = Gd.tAdj[q], w = Gd.ea[e] === u ? Gd.eb[e] : Gd.ea[e], nd = dist[u] + Gd.elen[e];
          if (nd > lim) continue;
          if (dist[w] === undefined || nd < dist[w]) { dist[w] = nd; pe[w] = e; open.push(w); }
        }
      }
      DN++;
      return (DC[v] = { dist: dist, pe: pe });
    }
    /* the way along the roads from (e, s) to (f, r): [length, corner left from, corner arrived at] (-1: along one road) */
    function link(Gd, e, s, f, r) {
      var best = Infinity, a = -1, b = -1, x, y;
      if (e === f) best = Math.abs(s - r);
      var va = [Gd.ea[e], Gd.eb[e]], da = [s, Gd.elen[e] - s], vb = [Gd.ea[f], Gd.eb[f]], db = [r, Gd.elen[f] - r];
      for (x = 0; x < 2; x++) {
        if (da[x] >= best) continue;
        var D = from(Gd, va[x]).dist;
        for (y = 0; y < 2; y++) {
          var d = D[vb[y]];
          if (d === undefined) continue;
          d += da[x] + db[y];
          if (d < best - 1e-9) { best = d; a = va[x]; b = vb[y]; }
        }
      }
      return [best, a, b];
    }
    /* the nearest point of road e: s along it, the place, the way the road goes there, the distance */
    function proj(Gd, e, x, y) {
      var bd = Infinity, o = null, acc = 0;
      for (var k = Gd.eo[e] + 1; k < Gd.eo[e + 1]; k++) {
        var ax = Gd.px[k - 1], ay = Gd.py[k - 1], dx = Gd.px[k] - ax, dy = Gd.py[k] - ay, L2 = dx * dx + dy * dy, L = Math.sqrt(L2);
        if (!L) continue;
        var t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L2)), qx = ax + dx * t, qy = ay + dy * t;
        var d2 = (qx - x) * (qx - x) + (qy - y) * (qy - y);
        if (d2 < bd) { bd = d2; o = { e: e, s: Math.min(acc + L * t, Gd.elen[e]), x: qx, y: qy, ux: dx / L, uy: dy / L, d: 0 }; }
        acc += L;
      }
      if (o) o.d = Math.sqrt(bd);
      return o;
    }
    function best(H) { var b = H[0]; for (var i = 1; i < H.length; i++) if (H[i].J < b.J) b = H[i]; return b; }
    /* one more place of the walk: x, y in world units, acc in m, t in s. st.H = the candidates (cost J; the lower the likelier):
       road e at s, the error (bx, by) and the side of the road l that go with it, how sure these are (c..), the candidate before (pv) */
    function step(st, Gd, x, y, acc, t) {
      RT.prepTrace(Gd);
      var u = 1 / Gd.mpu, sig = Math.max(SIG_MIN, Math.min(SIG_MAX, acc * SIG_K)), sb2 = sig * sig * u * u, R = JIT * JIT * u * u, L = LAT * LAT * u * u;
      var dt = Math.max(0, t - st.t), first = !st.H.length, moved = first ? 0 : Math.sqrt((x - st.x) * (x - st.x) + (y - st.y) * (y - st.y)) * Gd.mpu;
      var cut = first || !!st.b0 || dt > GAP_S || moved > GAP_M, prev = st.H, a = Math.exp(-dt / (st.tau || TAU)), c = Math.exp(-dt / LTAU);
      if (cut) {
        // the start: no error known yet, or the one that the user has shown (補正)
        var v0 = st.b0 ? 9 * u * u : sb2;
        prev = [{ no: 1, e: -1, J: first ? 0 : best(st.H).J + 4, bx: st.b0 ? st.b0[0] : 0, by: st.b0 ? st.b0[1] : 0, l: 0, cxx: v0, cxy: 0, cyy: v0, cxl: 0, cyl: 0, cll: L, pv: first ? null : best(st.H) }];
        a = 1; c = 1;
      }
      st.b0 = null;
      st.far *= Math.exp(-dt / 120);
      var far = Math.max(FAR_MIN, sig * FAR_K) * u + st.far;
      var ids = RT.edgesIn(Gd, x - far, y - far, x + far, y + far).filter(function (e) {
        return RT.traceable(Gd, e) && Gd.bx0[e] <= x + far && Gd.bx1[e] >= x - far && Gd.by0[e] <= y + far && Gd.by1[e] >= y - far;
      });
      var out = [], fr = null, i, k;
      for (i = 0; i < prev.length; i++) {
        var h = prev[i], bx = a * h.bx, by = a * h.by, l = c * h.l, g2 = (1 - a * a) * sb2, pv = h.no ? h.pv : h;
        var cxx = a * a * h.cxx + g2, cxy = a * a * h.cxy, cyy = a * a * h.cyy + g2, cxl = a * c * h.cxl, cyl = a * c * h.cyl, cll = c * c * h.cll + (1 - c * c) * L;
        var qx = x - bx, qy = y - by;
        // away from the roads
        var Jf = h.J + (h.no ? FREE_IN * 0.6 : h.e >= 0 ? FREE_IN : 0) + FREE_STEP;
        if (!fr || Jf < fr.J) fr = { e: -1, s: 0, x: qx, y: qy, J: Jf, bx: bx, by: by, l: 0, cxx: cxx, cxy: cxy, cyy: cyy, cxl: 0, cyl: 0, cll: L, pv: pv, lk: null, t: t, cut: h.no };
        for (k = 0; k < ids.length; k++) {
          var p = proj(Gd, ids[k], qx, qy);
          if (!p || p.d > far || (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y) > far * far) continue;
          var lk = null, J = h.J;
          if (h.e >= 0) {
            lk = link(Gd, h.e, h.s, p.e, p.s);
            if (!(lk[0] < Infinity)) continue;
            J += Math.max(0, lk[0] - Math.sqrt((p.x - h.x) * (p.x - h.x) + (p.y - h.y) * (p.y - h.y))) * Gd.mpu / BETA;
          } else if (!h.no) J += FREE_OUT;
          // the side of the road that the user was on stays while the road goes on the same way
          var l0 = 0, xl = 0, yl = 0, ll = L, cs = h.e >= 0 ? p.ux * h.ux + p.uy * h.uy : 0;
          if (Math.abs(cs) > 0.8) { var sg = cs > 0 ? 1 : -1; l0 = sg * l; xl = sg * cxl; yl = sg * cyl; ll = cll; }
          // what is left across the road goes to the error and to the side of the road (Kalman filter) …
          var vx = qx - p.x, vy = qy - p.y, nx = -p.uy, ny = p.ux, xx = cxx, xy = cxy, yy = cyy, b1 = bx, b2 = by;
          var dn = vx * nx + vy * ny - l0, gx = xx * nx + xy * ny + xl, gy = xy * nx + yy * ny + yl, gl = xl * nx + yl * ny + ll, Sn = nx * gx + ny * gy + gl + R;
          J += 0.5 * dn * dn / Sn + 0.5 * Math.log(Sn * Gd.mpu * Gd.mpu / S0);
          b1 += gx / Sn * dn; b2 += gy / Sn * dn; l0 += gl / Sn * dn;
          xx -= gx * gx / Sn; xy -= gx * gy / Sn; yy -= gy * gy / Sn; xl -= gx * gl / Sn; yl -= gy * gl / Sn; ll -= gl * gl / Sn;
          // … and past an end of the road, what is left along it
          var da = vx * p.ux + vy * p.uy;
          if (Math.abs(da) > 1e-6) {
            gx = xx * p.ux + xy * p.uy; gy = xy * p.ux + yy * p.uy; gl = xl * p.ux + yl * p.uy; Sn = p.ux * gx + p.uy * gy + R + u * u;
            J += 0.5 * da * da / Sn;
            b1 += gx / Sn * da; b2 += gy / Sn * da; l0 += gl / Sn * da;
            xx -= gx * gx / Sn; xy -= gx * gy / Sn; yy -= gy * gy / Sn; xl -= gx * gl / Sn; yl -= gy * gl / Sn; ll -= gl * gl / Sn;
          }
          out.push({ e: p.e, s: p.s, x: p.x, y: p.y, ux: p.ux, uy: p.uy, J: J, bx: b1, by: b2, l: l0, cxx: xx, cxy: xy, cyy: yy, cxl: xl, cyl: yl, cll: ll, pv: pv, lk: lk, t: t, cut: h.no });
        }
      }
      out.push(fr);
      out.sort(function (p, q) { return p.J - q.J; });
      var keep = [], j0 = out[0].J;
      for (i = 0; i < out.length && keep.length < KEEP; i++) {
        var w = out[i], same = false;
        if (w.J - j0 > DROP) break;
        for (k = 0; k < keep.length; k++) if (keep[k].e === w.e && Math.abs(keep[k].s - w.s) < 6 * u) { same = true; break; }
        if (!same) keep.push(w);
      }
      if (j0 > 1e4) keep.forEach(function (q) { q.J -= j0; });
      st.H = keep; st.x = x; st.y = y; st.t = t;
    }
    /* where the user is, for the fix (x, y): the middle of the candidates, by how likely they are */
    function here(st, Gd, x, y, acc) {
      var H = st ? st.H : [], w = 0, sx = 0, sy = 0, j0 = H.length ? best(H).J : 0;
      if (!H.length) return { x: x, y: y };
      var side = Math.max(SIDE[2], Math.min(SIDE[3], SIDE[0] - SIDE[1] * (acc || 8)));
      for (var i = 0; i < H.length; i++) {
        var h = H[i], q = Math.exp(j0 - h.J), hx = x - h.bx, hy = y - h.by;
        if (h.e >= 0) { var p = proj(Gd, h.e, hx, hy); hx = p.x + side * (hx - p.x); hy = p.y + side * (hy - p.y); }
        w += q; sx += q * hx; sy += q * hy;
      }
      var dx = sx / w - x, dy = sy / w - y, d = Math.sqrt(dx * dx + dy * dy) * Gd.mpu, cap = Math.max(CAP, CAP_K * (acc || 0)) + st.far * Gd.mpu;
      if (d > cap) { dx *= cap / d; dy *= cap / d; }
      return { x: x + dx, y: y + dy };
    }
    /* the way walked so far, the likeliest one: pieces [[x, y, t], …], on = along the roads */
    function path(st, Gd) {
      var ns = [], out = [], cur = null, i, h;
      if (!st || !st.H.length) return out;
      for (h = best(st.H); h; h = h.pv) ns.push(h);
      ns.reverse();
      function add(on, x, y, t) {
        if (!cur || cur.on !== on) { var l = cur && cur[cur.length - 1]; cur = l ? [l] : []; cur.on = on; out.push(cur); }
        cur.push([x, y, t]);
      }
      for (i = 0; i < ns.length; i++) {
        var n = ns[i], q = ns[i - 1];
        if (n.cut && q) { cur = [[q.x, q.y, q.t], [n.x, n.y, n.t]]; cur.on = false; out.push(cur); cur = null; }
        else if (q && n.e >= 0 && q.e >= 0) road(Gd, q, n).forEach(function (g) { add(true, g[0], g[1], n.t); });
        add(n.e >= 0, n.x, n.y, n.t);
      }
      return out;
    }
    /* the corners and bends of the roads between two places that follow each other */
    function road(Gd, q, n) {
      var out = [], lk = n.lk;
      function bends(e, s0, s1) {
        var acc = 0, m = [];
        for (var k = Gd.eo[e] + 1; k < Gd.eo[e + 1] - 1; k++) {
          var dx = Gd.px[k] - Gd.px[k - 1], dy = Gd.py[k] - Gd.py[k - 1];
          acc += Math.sqrt(dx * dx + dy * dy);
          if (acc > Math.min(s0, s1) + 1e-6 && acc < Math.max(s0, s1) - 1e-6) m.push([Gd.px[k], Gd.py[k]]);
        }
        if (s1 < s0) m.reverse();
        m.forEach(function (g) { out.push(g); });
      }
      if (!lk || lk[1] < 0) { bends(q.e, q.s, n.s); return out; }
      var a = lk[1], b = lk[2], D = from(Gd, a), list = [], v = b, guard = 200, i;
      while (v !== a && guard-- > 0) { var e = D.pe[v]; list.push([e, v]); v = Gd.ea[e] === v ? Gd.eb[e] : Gd.ea[e]; }
      bends(q.e, q.s, a === Gd.ea[q.e] ? 0 : Gd.elen[q.e]);
      out.push([Gd.vx[a], Gd.vy[a]]);
      for (i = list.length - 1; i >= 0; i--) {
        var f = list[i][0], w = list[i][1];
        if (w === Gd.eb[f]) bends(f, 0, Gd.elen[f]); else bends(f, Gd.elen[f], 0);
        out.push([Gd.vx[w], Gd.vy[w]]);
      }
      bends(n.e, b === Gd.ea[n.e] ? 0 : Gd.elen[n.e], n.s);
      return out;
    }
    /* a walk that grows fix by fix. The last points are looked at again with every new one, as their wobbles are not evened
       out yet (b.e: with them, b.s: without them). even: over how far they are evened out (EVEN).
       more = other points follow at once: b.e is not needed now */
    function begin(even) { return { s: make(), e: null, q: [], from: 0, gx: null, gy: 0, ev: even || EVEN }; }
    function push(b, Gd, x, y, acc, t, more) {
      var q = b.q, l = q[q.length - 1], d = l ? Math.sqrt((x - l[0]) * (x - l[0]) + (y - l[1]) * (y - l[1])) : 0;
      if (l && (t - l[3] > GAP_S || d * Gd.mpu > GAP_M)) { close(b, Gd); q = b.q; l = null; }
      q.push([x, y, acc, t, l ? l[4] + d : 0]);
      var r = b.ev / Gd.mpu, end = q[q.length - 1][4], cut = 0;
      while (b.from < q.length && end - q[b.from][4] >= r) { put(b.s, b, Gd, b.from, b, false); b.from++; }
      while (cut < b.from - 1 && q[b.from] && q[b.from][4] - q[cut][4] > 2 * r) cut++;
      if (cut) { q.splice(0, cut); b.from -= cut; }
      if (!more) tail(b, Gd);
    }
    /* the points up to here are the last ones of a piece */
    function close(b, Gd) { tail(b, Gd); if (b.e) b.s = b.e; b.q = []; b.from = 0; b.gx = null; }
    function tail(b, Gd) {
      var s = b.s, g = { gx: b.gx, gy: b.gy };
      b.e = { H: s.H, x: s.x, y: s.y, t: s.t, b0: s.b0, far: s.far, tau: s.tau };
      for (var i = b.from; i < b.q.length; i++) put(b.e, b, Gd, i, g, i === b.q.length - 1);
    }
    function put(st, b, Gd, i, g, last) {
      // the middle of the points on both sides, as far on one side as on the other
      var q = b.q, n = q.length, at = q[i][4], w = Math.min(b.ev / Gd.mpu, at - q[0][4], q[n - 1][4] - at) + 1e-9, sx = 0, sy = 0, c = 0, j;
      for (j = i; j >= 0 && at - q[j][4] <= w; j--) { sx += q[j][0]; sy += q[j][1]; c++; }
      for (j = i + 1; j < n && q[j][4] - at <= w; j++) { sx += q[j][0]; sy += q[j][1]; c++; }
      sx /= c; sy /= c;
      if (g.gx !== null && !last && Math.sqrt((sx - g.gx) * (sx - g.gx) + (sy - g.gy) * (sy - g.gy)) * Gd.mpu < GO) return;
      g.gx = sx; g.gy = sy;
      step(st, Gd, sx, sy, q[i][2], q[i][3]);
    }
    /* the user has shown on the map (tx, ty) where the fix (x, y) should be */
    function show(b, Gd, x, y, tx, ty, acc, t) {
      close(b, Gd);
      var s = b.s;
      b.s = { H: s.H, x: s.x, y: s.y, t: s.t, b0: [x - tx, y - ty], far: Math.sqrt((x - tx) * (x - tx) + (y - ty) * (y - ty)), tau: 150 };
      push(b, Gd, x, y, acc, t);
    }
    return { begin: begin, push: push, tail: tail, show: show, here: here, path: path };
  })();
  /* HERE-END */

  /* PAST-BEGIN */
  /* ---------- 過去に通った道の日付（記録中の音声）: 過去の記録も今の歩きも、道路に合わせてから比べる
     （線どうしの近さで比べると、GPS のずれで隣の道と取り違えるため） ---------- */
  var PW = (function () {
    var TOL_M = 24;     // a point of the walk may be this far from its road
    var STEP_M = 10;    // the walk is looked at every this much
    var SPUR_M = 12;    // shorter turns back are wobbles of the GPS
    var SMOOTH_M = 12;  // the wobbles of the walk are evened out over this much on each side
    var NEED_M = 13;    // the day is known after this much of the road
    var SURE_N = 2;     // and when this many points of the walk in a row agree
    var SAME_M = 11;    // a road this close going the same way is the same road (the pavement beside a road)
    var OFF_M = 16;     // after this much on roads not walked before, the day is said again
    var AGAIN_M = 45, SIDE_M = 12;   // the same straight road: no farther than this from the last place, along and across it
    var LOOK_M = 110;   // the last part of the walk that is looked at
    var TURN_MIN = 45 * Math.PI / 180, TURN_MAX = 140 * Math.PI / 180;
    var COS_SAME = Math.cos(40 * Math.PI / 180), COS_PAR = Math.cos(30 * Math.PI / 180);
    function snap(Gd, p) { return RT.snapTrace(Gd, smooth(p, SMOOTH_M / Gd.mpu), { tol: TOL_M / Gd.mpu, step: STEP_M / Gd.mpu, spur: SPUR_M / Gd.mpu, snap: 0 }); }
    /* the line without its small wobbles: each point = the middle of the points within r of it along the line */
    function smooth(p, r) {
      var n = p.length >> 1, s = [0], out = [], i, a = 0, b = 0, sx = 0, sy = 0;
      if (n < 3) return p.slice();
      for (i = 1; i < n; i++) s.push(s[i - 1] + Math.sqrt((p[2 * i] - p[2 * i - 2]) * (p[2 * i] - p[2 * i - 2]) + (p[2 * i + 1] - p[2 * i - 1]) * (p[2 * i + 1] - p[2 * i - 1])));
      for (i = 0; i < n; i++) {
        var w = Math.min(r, s[i], s[n - 1] - s[i]);
        while (b < n && s[b] <= s[i] + w + 1e-9) { sx += p[2 * b]; sy += p[2 * b + 1]; b++; }
        while (s[a] < s[i] - w - 1e-9) { sx -= p[2 * a]; sy -= p[2 * a + 1]; a++; }
        while (b - 1 > i && s[b - 1] > s[i] + w + 1e-9) { b--; sx -= p[2 * b]; sy -= p[2 * b + 1]; }
        out.push(sx / (b - a), sy / (b - a));
      }
      return out;
    }
    /* the days: the parts of the roads walked in the records, as short lines on the roads [x0, y0, dx, dy, day], in a grid */
    function make(mpu) { return { c: {}, C: 24 / mpu, n: 0, mpu: mpu }; }
    function put(ix, x0, y0, x1, y1, day) {
      var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy), cnt = Math.max(1, Math.ceil(L / ix.C)), i;
      if (L < 1e-6) return;
      for (i = 0; i < cnt; i++) {
        var ax = x0 + dx * i / cnt, ay = y0 + dy * i / cnt, k = Math.floor((ax + dx / cnt / 2) / ix.C) + ',' + Math.floor((ay + dy / cnt / 2) / ix.C);
        (ix.c[k] || (ix.c[k] = [])).push([ax, ay, dx / cnt, dy / cnt, day]);
        ix.n++;
      }
    }
    /* a walk of a record (flat world coordinates) on the day `day` (a number that grows with time) */
    function add(ix, Gd, p, day) {
      if (p.length < 4) return;
      snap(Gd, p).forEach(function (M) {
        M.forEach(function (m) {
          var l = part(Gd, m.e, Math.min(m.d0, m.d1), Math.max(m.d0, m.d1));
          for (var j = 2; j < l.length; j += 2) put(ix, l[j - 2], l[j - 1], l[j], l[j + 1], day);
        });
      });
    }
    /* the last day a road here, going the way (ux, uy) or back, was walked, or 0 */
    function dayAt(ix, x, y, ux, uy) {
      var cx = Math.floor(x / ix.C), cy = Math.floor(y / ix.C), near = SAME_M / ix.mpu, d = 0, gx, gy, k;
      for (gy = cy - 1; gy <= cy + 1; gy++) for (gx = cx - 1; gx <= cx + 1; gx++) {
        var l = ix.c[gx + ',' + gy];
        if (l) for (k = 0; k < l.length; k++) {
          var g = l[k];
          if (g[4] <= d) continue;
          var L2 = g[2] * g[2] + g[3] * g[3], t = Math.max(0, Math.min(1, ((x - g[0]) * g[2] + (y - g[1]) * g[3]) / L2));
          var ex = g[0] + g[2] * t - x, ey = g[1] + g[3] * t - y;
          if (ex * ex + ey * ey <= near * near && Math.abs(g[2] * ux + g[3] * uy) >= COS_PAR * Math.sqrt(L2)) d = g[4];
        }
      }
      return d;
    }
    /* road e from lo to hi, as a flat line */
    function part(Gd, e, lo, hi) {
      var a = at(Gd, e, lo), out = [a[0], a[1]], s = 0;
      for (var k = Gd.eo[e] + 1; k < Gd.eo[e + 1]; k++) {
        var dx = Gd.px[k] - Gd.px[k - 1], dy = Gd.py[k] - Gd.py[k - 1];
        s += Math.sqrt(dx * dx + dy * dy);
        if (s >= hi - 1e-9) break;
        if (s > lo + 1e-9) out.push(Gd.px[k], Gd.py[k]);
      }
      a = at(Gd, e, hi); out.push(a[0], a[1]);
      return out;
    }
    /* the point of road e at s */
    function at(Gd, e, s) {
      for (var k = Gd.eo[e] + 1; k < Gd.eo[e + 1]; k++) {
        var dx = Gd.px[k] - Gd.px[k - 1], dy = Gd.py[k] - Gd.py[k - 1], L = Math.sqrt(dx * dx + dy * dy);
        if (s <= L || k === Gd.eo[e + 1] - 1) { var t = L ? Math.max(0, Math.min(1, s / L)) : 0; return [Gd.px[k - 1] + dx * t, Gd.py[k - 1] + dy * t]; }
        s -= L;
      }
      return [Gd.px[Gd.eo[e]], Gd.py[Gd.eo[e]]];
    }
    /* the walk p so far (its last part): {day: the last day the road here was walked (0 = not walked before, -1 = not
       known yet), x, y: the place on the road, ux, uy: the way the road goes here} */
    function look(ix, Gd, p) {
      var no = { day: -1 }, n = p.length, mpu = Gd.mpu, len = 0, k = n - 2;
      if (n < 4) return no;
      while (k >= 2 && len < LOOK_M / mpu) { len += Math.sqrt((p[k] - p[k - 2]) * (p[k] - p[k - 2]) + (p[k + 1] - p[k - 1]) * (p[k + 1] - p[k - 1])); k -= 2; }
      if (len < NEED_M * 0.8 / mpu) return no;
      var walks = snap(Gd, p.slice(k)), M = walks[walks.length - 1];
      if (!M || !M.length) return no;
      var m = M[M.length - 1], e1 = at(Gd, m.e, m.d1);
      if (Math.sqrt((e1[0] - p[n - 2]) * (e1[0] - p[n - 2]) + (e1[1] - p[n - 1]) * (e1[1] - p[n - 1])) > (TOL_M + 8) / mpu) return no;
      // back from here in small steps along the road, up to the last turn: the day of each step
      var h = 2 / mpu, run = 0, day = -1, need = NEED_M / mpu, x, i, g = 8 / mpu, far = null;
      for (x = M.length - 1; x >= 0; x--) {
        m = M[x];
        if (x < M.length - 1) {
          // the way the roads meet: 8 m before and after the corner
          var nx = M[x + 1], c = at(Gd, m.e, m.d1), sm = m.d1 > m.d0 ? 1 : -1, sn = nx.d1 > nx.d0 ? 1 : -1;
          var a = at(Gd, m.e, m.d1 - sm * Math.min(g, Math.abs(m.d1 - m.d0))), b = at(Gd, nx.e, nx.d0 + sn * Math.min(g, Math.abs(nx.d1 - nx.d0)));
          var t = Math.atan2(b[1] - c[1], b[0] - c[0]) - Math.atan2(c[1] - a[1], c[0] - a[0]);
          t = Math.abs(Math.atan2(Math.sin(t), Math.cos(t)));
          if (m.e !== nx.e && t > TURN_MIN && t < TURN_MAX) break;
        }
        var L = Math.abs(m.d1 - m.d0), dir = m.d1 > m.d0 ? -1 : 1, cnt = Math.max(1, Math.round(L / h));
        for (i = 0; i < cnt; i++) {
          var w0 = at(Gd, m.e, m.d1 + dir * L * i / cnt), w1 = at(Gd, m.e, m.d1 + dir * L * (i + 1) / cnt), wx = w1[0] - w0[0], wy = w1[1] - w0[1], wl = Math.sqrt(wx * wx + wy * wy);
          if (!wl) continue;
          var dd = dayAt(ix, (w0[0] + w1[0]) / 2, (w0[1] + w1[1]) / 2, wx / wl, wy / wl);
          if (day < 0) day = dd;
          if (dd !== day) { x = -1; break; }
          run += L / cnt;
          far = w1;
          if (run >= need) { x = -1; break; }
        }
      }
      if (run < need || !far) return no;
      var ux = e1[0] - far[0], uy = e1[1] - far[1], u = Math.sqrt(ux * ux + uy * uy);
      if (u < need * 0.4) return no;
      return { day: day, x: e1[0], y: e1[1], ux: ux / u, uy: uy / u };
    }
    /* the day to say now, or 0. st = what was said last ({} at the start of a record). The same day is said again on another
       road (after a turn), and after OFF_M on roads not walked before; going straight on, it is not */
    function next(st, r, mpu) {
      if (r.day < 0) return 0;
      if (r.day !== st.cand) { st.cand = r.day; st.cn = 1; } else st.cn++;
      if (!r.day) {
        st.off = (st.off || 0) + (st.zx === undefined || st.cn < 2 ? 0 : Math.min(15, Math.sqrt((r.x - st.zx) * (r.x - st.zx) + (r.y - st.zy) * (r.y - st.zy)) * mpu));
        st.zx = r.x; st.zy = r.y;
        if (st.off >= OFF_M) st.day = 0;
        return 0;
      }
      if (st.cn < SURE_N) return 0;
      st.off = 0;
      var dx = r.x - st.x, dy = r.y - st.y;
      var same = st.day === r.day && Math.sqrt(dx * dx + dy * dy) * mpu < AGAIN_M && Math.abs(r.ux * st.ux + r.uy * st.uy) > COS_SAME && Math.abs(dx * st.uy - dy * st.ux) * mpu < SIDE_M;
      st.x = r.x; st.y = r.y; st.ux = r.ux; st.uy = r.uy; st.day = r.day;
      return same ? 0 : r.day;
    }
    return { make: make, put: put, add: add, dayAt: dayAt, look: look, next: next };
  })();
  /* PAST-END */

  /* ---------- 配るルート（板橋区のどこでも）：開始地点から、集合住宅の多い所を先に、配らない移動が少なくなるように回る
     ルートと、移動中の案内。ルートは区切りごとに作り、終わりが近づくと次の区切りを足していく ---------- */
  var RT_OFF_M = 20;          // farther than this from the route = off the route
  var RT_NEAR_M = 40;         // the route starts from the user's spot when a road is this close
  var RT_START_NEAR_M = 100;  // the user is at the start point when this close to it
  var RT_EXT_M = 450;         // the next part of the route is added when this much of the route is left
  var RT_KEEP_PART_M = 150;   // after leaving the route, the parts being walked go on while this much of them is left
  var WALK_MPS = 4000 / 3600;
  var LV_NAME = ['主要道路', '車が通れる道路', '人が通れる道路'];
  var GRAPH = null, graphLoading = false, graphFailed = false, graphWait = [];
  var RP = {
    W: null, lv: 0, done: null, skip: [], walked: [], start: null, started: false, only: null, end: -1, chunk: null,
    seq: [], pre: null, preId: -1, preGot: 0, R: null, T: null, endV: -1, endPt: null, parts: 0,
    doneLen: 0, doneVal: 0, doneN: 0, noMore: false, restored: false, building: false,
    goal: null, goalFail: false, legN: 0, legEnd: -1, startPrev: null, post: null
  };
  var rtSaveT = 0;
  var TURN = {
    R: ['右に曲がる', '右'], L: ['左に曲がる', '左'], SR: ['斜め右へ', '斜め右'], SL: ['斜め左へ', '斜め左'],
    BR: ['大きく右へ', '大きく右'], BL: ['大きく左へ', '大きく左'],
    U: ['Uターン', 'Uターン'], UD: ['行き止まりでUターン', '行き止まりでUターン'], UC: ['Uターン', 'Uターン'],
    UB: ['折り返して反対側を配る', '折り返し'],
    P: ['ここから配る', ''], M: ['ここから移動だけ（配らない）', ''], END: ['配る道の終わり', '終わり']
  };
  var MODE_NAME = { auto: '自動', right: '右側だけ', zig: 'ジグザグ' };
  var MODE_SUB = {
    auto: '大通りは右側を配って同じ道を戻ります。ほかの道は、1回だけ通る道をジグザグ、行って戻る道を右側で配ります',
    right: 'どの道も右側を配ります（両側に住居がある道は、行きと帰りで片側ずつ）',
    zig: 'どの道もジグザグで、左右どちらも配ります'
  };
  var MODE_SAY = { auto: '道ごとに、ジグザグか右側かを選んで配ります', right: '右側だけ配ります', zig: 'ジグザグで、左右どちらも配ります' };
  var TICON = {
    S: '<path d="M12 21V5M6.5 10.5 12 5l5.5 5.5"/>',
    R: '<path d="M7 21v-8a4 4 0 0 1 4-4h8M14.5 4.5 19 9l-4.5 4.5"/>',
    L: '<path d="M17 21v-8a4 4 0 0 0-4-4H5M9.5 4.5 5 9l4.5 4.5"/>',
    SR: '<path d="M9 21v-6.2a3 3 0 0 1 .9-2.1L17 5.6M11.5 5H17v5.5"/>',
    SL: '<path d="M15 21v-6.2a3 3 0 0 0-.9-2.1L7 5.6M12.5 5H7v5.5"/>',
    BR: '<path d="M7 21V8a4 4 0 0 1 8 0v4.5l3.5-3.5M15 12.5l-3.5-3.5"/>',
    BL: '<path d="M17 21V8a4 4 0 0 0-8 0v4.5L5.5 9M9 12.5 12.5 9"/>',
    U: '<path d="M8 21V9a4 4 0 0 1 8 0v7M12.5 12.5 16 16l3.5-3.5"/>',
    P: '<path d="M4 7h16v11H4zM4 7l8 6 8-6"/>',
    GO: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
    END: '<path d="M6 21V4M6 4h11l-2.5 4L17 12H6"/>'
  };
  function ticon(k) {
    var p = TICON[k] || (k === 'UD' || k === 'UC' || k === 'UB' ? TICON.U : TICON.S);
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
  }
  function graphMpu() { return G.R0 * Math.cos(G.lat0 * DEG); }

  function loadGraph(cb) {
    if (GRAPH) { cb(true); return; }
    graphWait.push(cb);
    if (graphLoading) return;
    graphLoading = true;
    function done(ok) {
      graphLoading = false;
      graphFailed = !ok;
      var list = graphWait; graphWait = [];
      list.forEach(function (f) { f(ok); });
    }
    var x = new XMLHttpRequest();
    x.open('GET', BASE + 'roads-graph-v1.json?v=' + Math.floor(Date.now() / 3600000), true);
    x.onload = function () {
      if (x.status >= 200 && x.status < 300) {
        try { GRAPH = RT.decode(JSON.parse(x.responseText), graphMpu()); done(true); return; } catch (e) {}
      }
      done(false);
    };
    x.onerror = function () { done(false); };
    x.send();
  }

  /* ---- speech (読み上げ) ---- */
  function say(text, any) {
    if ((!S.voice && !any) || !text) return;
    var ss = window.speechSynthesis;
    if (!ss || !window.SpeechSynthesisUtterance) return;
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'ja-JP'; u.rate = 1.05;
      ss.speak(u);
    } catch (e) {}
  }

  /* the iPhone speaks later only after a word inside a tap: a silent one */
  var voiceOk = false;
  function voiceReady() {
    var ss = window.speechSynthesis;
    if (voiceOk || !ss || !window.SpeechSynthesisUtterance) return;
    try {
      var u = new SpeechSynthesisUtterance('あ');
      u.lang = 'ja-JP'; u.volume = 0;
      ss.speak(u);
      voiceOk = true;
    } catch (e) {}
  }

  /* ---- settings: the kinds of roads (lv) and the records whose roads count as walked (hist / from) ---- */
  function rtCfg() {
    var c = S.rtCfg;
    if (!c || typeof c !== 'object') c = S.rtCfg = { lv: 7 };
    if (!((c.lv | 0) & 7)) c.lv = 7;
    if (c.hist !== 'date' && c.hist !== 'off') c.hist = 'all';
    if (!ymdStart(c.from)) c.from = ymdToday();
    return c;
  }
  function r1(x) { return Math.round(x * 10) / 10; }
  function rtHasProgress() { return RP.doneN > 0; }
  function viewCenterW() { var v = S.view; return [(S.cw / 2 - v.tx) / v.s, (centerY() - v.ty) / v.s]; }

  /* ---- the roads of the whole ward, with the households beside them ---- */
  function rtBuild() {
    var c = rtCfg(), key = GRAPH.date + '|' + c.lv, sv = sget('rtsides', null), old = RP.done;
    var W = RT.buildWard(GRAPH, c.lv, sv && sv.k === key ? sv.b : null);
    if (!(sv && sv.k === key)) sset('rtsides', { k: key, b: RT.sideBits(W) });
    W.e.forEach(function (e) { e.base = [e.req, e.reqF, e.reqB]; });
    RP.W = W; RP.lv = c.lv;
    RP.done = old && old.length === W.e.length * 2 ? old : new Uint8Array(W.e.length * 2);
    rtValues();
  }
  /* the households beside each road side (the houses of the map and the 集合住宅 pins); a side with none is not
     walked. Without the houses (not loaded): every side, counted by its length */
  function rtValues() {
    var W = RP.W, hs = [], none = 0, i;
    W.e.forEach(function (e) { e.req = e.base[0]; e.reqF = e.base[1]; e.reqB = e.base[2]; });
    if (LU) {
      for (i = 0; i < LU.n; i++) if (LU.kind[i] === 0) hs.push((LU.bb[4 * i] + LU.bb[4 * i + 2]) / 2, (LU.bb[4 * i + 1] + LU.bb[4 * i + 3]) / 2);
      W.vst = RT.sideValues(W, hs, PINS);
    } else W.vst = RT.sideValues(W, [], PINS);
    W.e.forEach(function (e) {
      if (!e.req) { e.vF = e.vB = 0; }
      else if (LU) {
        var vf = e.hF + e.uF, vb = e.hB + e.uB;
        if (e.reqF && !vf) { e.reqF = false; none += e.len; }
        if (e.reqB && !vb) { e.reqB = false; none += e.len; }
        e.req = e.reqF || e.reqB; e.vF = vf; e.vB = vb;
      } else {
        e.vF = e.reqF ? Math.max(1, Math.round(e.len / 12)) + e.uF : 0;
        e.vB = e.reqB ? Math.max(1, Math.round(e.len / 12)) + e.uB : 0;
      }
      e.req0 = e.req; e.reqF0 = e.reqF; e.reqB0 = e.reqB;
    });
    W.noneLen = none; W.valued = !!LU;
  }
  /* the roads walked in the records, the roads taken out by hand, the way of walking each road, then the route */
  function rtRebuild() {
    if (!RP.W) return;
    rtApplyMode();
    rtApplyWalked(rtWalkedIds(RP.W));
    rtRecount();
    if (!S.nav) rtPlanFromHere(false);
  }
  /* 配り方: 'auto' = a main road (主要道路) with the houses on the right, along it and back; the other roads may be crossed:
     a road walked once in a zigzag, a road walked there and back one side each way; 'right' = every road with the
     houses on the right; 'zig' = every road may be crossed (a zigzag the first time) */
  function rtApplyMode() {
    var W = RP.W;
    if (!W) return;
    W.mode = S.rtMode;
    W.e.forEach(function (e) {
      var two = !!e.reqF0 && !!e.reqB0;
      e.zig = !!e.req0 && (!two || S.rtMode === 'zig' || (S.rtMode === 'auto' && e.t !== 0));
    });
  }
  function rtSetMode(m) {
    if (S.rtMode === m || !MODE_NAME[m]) return;
    S.rtMode = m; sset('rtmode2', m);
    if (RP.W) {
      rtApplyMode();
      rtApplyWalked(RP.walked || []);
      rtRecount();
      if (S.nav) navReplan(true); else rtPlanFromHere(false);
      rtSave();
    }
    if (S.nav) say(MODE_SAY[m]);
    rtRender(); draw();
    toast('配り方を「' + MODE_NAME[m] + '」にして、ルートを作り直しました', 3000);
  }

  /* ---- roads already walked in the records (記録一覧 and the record being made) ---- */
  var WALK_NEAR_M = 15, WALK_SHARE = 0.8, HAND_NEAR_M = 8;
  function ymdToday() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function ymdStart(t) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]).getTime() : 0;
  }
  /* the roads of W that a record went along: within WALK_NEAR_M and in the same direction for WALK_SHARE of the road */
  /* the roads walked in the records: [road, sides] (1 = the right side going from a to b, 2 = the other side, 3 = both);
     4 = a road with no households walked (only to keep the route off it). With 「外さない」 only the walk going on now
     counts, and only for keeping off */
  function rtWalkedIds(W) {
    var c = rtCfg(), out = [];
    if (!W || !GRAPH) return out;
    var from = c.hist === 'date' ? ymdStart(c.from) : 0, mpu = GRAPH.mpu, off = c.hist === 'off';
    var near = WALK_NEAR_M / mpu, C = 20 / mpu, reach = W.rr + 80 / mpu, jump = 80 / mpu;
    var cdx = S.corr.dx, cdy = S.corr.dy, cells = {}, n = 0, hcells = {}, hn = 0, pid = 0, hnear = HAND_NEAR_M / mpu;
    var recs = off ? [] : S.routes.slice();
    if (S.rec) recs.push(S.rec);
    recs.forEach(function (r) {
      if (!r || !Array.isArray(r.segs)) return;
      if (r.hand) {
        // typed by hand: each time a road was walked, the side on the right of the way it was walked
        if (from && r.start < from) return;
        handPieces(r).forEach(function (g) {
          for (var pass = 0; pass < g.n; pass++) {
            pid++;
            for (var i = 1; i < g.w.length; i++) {
              var a = pass ? g.w[g.w.length - i] : g.w[i - 1], b = pass ? g.w[g.w.length - 1 - i] : g.w[i];
              var dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy;
              if (!L2) continue;
              var mx = (a[0] + b[0]) / 2 - W.cx, my = (a[1] + b[1]) / 2 - W.cy;
              if (mx * mx + my * my > reach * reach) continue;
              var seg = [a[0], a[1], dx, dy, L2, Math.atan2(dy, dx), pid];
              for (var gy = Math.floor((Math.min(a[1], b[1]) - hnear) / C); gy <= Math.floor((Math.max(a[1], b[1]) + hnear) / C); gy++) {
                for (var gx = Math.floor((Math.min(a[0], b[0]) - hnear) / C); gx <= Math.floor((Math.max(a[0], b[0]) + hnear) / C); gx++) {
                  var hk = gx + ',' + gy;
                  (hcells[hk] || (hcells[hk] = [])).push(seg);
                }
              }
              hn++;
            }
          }
        });
        return;
      }
      var ws = routeW(r);
      ws.forEach(function (wp) {
        if (!wp) return;
        for (var i = 1; i < wp.length; i++) {
          if (from && r.start + (wp[i][2] || 0) * 1000 < from) continue;
          // the record as it is drawn (with the GPS correction)
          var x0 = wp[i - 1][0] + cdx, y0 = wp[i - 1][1] + cdy, x1 = wp[i][0] + cdx, y1 = wp[i][1] + cdy;
          var dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy;
          if (!L2 || L2 > jump * jump) continue;          // a jump of the GPS, not a walk
          var mx = (x0 + x1) / 2 - W.cx, my = (y0 + y1) / 2 - W.cy;
          if (mx * mx + my * my > reach * reach) continue;
          var seg = [x0, y0, dx, dy, L2, Math.atan2(dy, dx)];
          for (var gy = Math.floor((Math.min(y0, y1) - near) / C); gy <= Math.floor((Math.max(y0, y1) + near) / C); gy++) {
            for (var gx = Math.floor((Math.min(x0, x1) - near) / C); gx <= Math.floor((Math.max(x0, x1) + near) / C); gx++) {
              var k = gx + ',' + gy;
              (cells[k] || (cells[k] = [])).push(seg);
            }
          }
          n++;
        }
      });
    });
    if (!n && !hn) return out;
    // [road, sides walked: 1 = the right side going from a to b (reqF), 2 = the other side (reqB), 3 = both]
    function nearWalk(e) {
      if (!e.bb) {
        e.bb = [1e18, 1e18, -1e18, -1e18];
        for (var q = 0; q < e.p.length; q += 2) {
          e.bb[0] = Math.min(e.bb[0], e.p[q]); e.bb[2] = Math.max(e.bb[2], e.p[q]);
          e.bb[1] = Math.min(e.bb[1], e.p[q + 1]); e.bb[3] = Math.max(e.bb[3], e.p[q + 1]);
        }
      }
      for (var gy = Math.floor(e.bb[1] / C); gy <= Math.floor(e.bb[3] / C); gy++)
        for (var gx = Math.floor(e.bb[0] / C); gx <= Math.floor(e.bb[2] / C); gx++)
          if (cells[gx + ',' + gy] || hcells[gx + ',' + gy]) return true;
      return false;
    }
    W.e.forEach(function (e, ei) {
      var F0 = e.req0 !== undefined ? e.reqF0 : e.reqF, B0 = e.req0 !== undefined ? e.reqB0 : e.reqB;
      if (!nearWalk(e)) return;
      var p = e.p, L = RT.plen(p);
      if (!L) return;
      var step = Math.min(3 / mpu, L / 2), next = step / 2, acc = 0, cnt = 0, hf = 0, hb = 0;
      for (var j = 2; j < p.length; j += 2) {
        var x0 = p[j - 2], y0 = p[j - 1], dx = p[j] - x0, dy = p[j + 1] - y0, sl = Math.sqrt(dx * dx + dy * dy);
        if (!sl) continue;
        var a = Math.atan2(dy, dx);
        while (next <= acc + sl) {
          var t = (next - acc) / sl, x = x0 + dx * t, y = y0 + dy * t;
          cnt++;
          var sides = n && walkedNear(cells, C, x, y, a, near) ? 3 : hn ? handSides(hcells, C, x, y, a, hnear, 1.5 / mpu) : 0;
          if (sides & 1) hf++;
          if (sides & 2) hb++;
          next += step;
        }
        acc += sl;
      }
      var any = cnt && (hf >= WALK_SHARE * cnt || hb >= WALK_SHARE * cnt), mask;
      if (off || (!F0 && !B0)) mask = any ? 4 : 0;
      else mask = e.zig ? (any ? 3 : 0) : (F0 && cnt && hf >= WALK_SHARE * cnt ? 1 : 0) | (B0 && cnt && hb >= WALK_SHARE * cnt ? 2 : 0) || (any ? 4 : 0);
      if (mask) out.push([ei, mask]);
    });
    return out;
  }
  /* ---- 記録中: 過去の記録で通った道に重なったら、最後に通った日付（○月○日）だけを音声で言う ---- */
  var PX = { ix: null, sig: '', st: {}, run: 0, busy: false, triedAt: 0 };
  function dayNum(ms) { var d = new Date(ms); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  function pastRecord(ix, r) {
    if (r.hand) {
      // traced on the map: the lines are on the roads already
      handPieces(r).forEach(function (g) { for (var i = 1; i < g.w.length; i++) PW.put(ix, g.w[i - 1][0], g.w[i - 1][1], g.w[i][0], g.w[i][1], dayNum(r.start)); });
      return;
    }
    var had = r._w, cdx = S.corr.dx, cdy = S.corr.dy, jump = 80 * unitsPerMeter();
    routeW(r).forEach(function (wp) {
      var p = [], day = 0;
      wp.forEach(function (q, i) {
        var d = dayNum(r.start + (q[2] || 0) * 1000), x = q[0] + cdx, y = q[1] + cdy, n = p.length;
        // cut at a jump of the GPS and at midnight
        var far = n && Math.sqrt((x - p[n - 2]) * (x - p[n - 2]) + (y - p[n - 1]) * (y - p[n - 1])) > jump;
        if (n && (far || d !== day)) { PW.add(ix, GRAPH, p, day); p = far ? [] : [p[n - 2], p[n - 1]]; }
        day = d; p.push(x, y);
      });
      PW.add(ix, GRAPH, p, day);
    });
    if (!had) r._w = null;
  }
  /* made when a record starts, and again when the records change; a little at a time, so that the phone does not stop */
  function pastBuild() {
    if (!S.pastSay || !S.rec) return;
    var sig = S.corr.dx + ',' + S.corr.dy + ';' + S.routes.map(function (r) { return r.id; }).join();
    if (PX.sig === sig && (PX.ix || PX.busy)) return;
    if (!GRAPH) {
      if (Date.now() - PX.triedAt < 30000) return;
      PX.triedAt = Date.now();
      loadGraph(function (ok) { if (ok) pastBuild(); });
      return;
    }
    var run = ++PX.run, jobs = S.routes.filter(function (r) { return r && Array.isArray(r.segs); }), ix = PW.make(GRAPH.mpu);
    PX.sig = sig; PX.ix = null; PX.busy = true;
    (function step() {
      if (run !== PX.run) return;
      var t = Date.now();
      while (jobs.length && Date.now() - t < 20) { try { pastRecord(ix, jobs.shift()); } catch (e) {} }
      if (jobs.length) { setTimeout(step, 15); return; }
      PX.ix = ix; PX.busy = false;
    })();
  }
  function pastStart() {
    PX.st = {};
    if (S.pastSay) { voiceReady(); setTimeout(pastBuild, 0); }
  }
  function pastStep() {
    if (!S.pastSay || !S.rec) return;
    pastBuild();
    if (!PX.ix || !PX.ix.n || !GRAPH) return;
    var sg = S.rec.segs[S.rec.segs.length - 1], p = [];
    for (var i = Math.max(0, sg.length - 45); i < sg.length; i++) { var w = toW(sg[i][0], sg[i][1]); p.push(w[0], w[1]); }
    var d = PW.next(PX.st, PW.look(PX.ix, GRAPH, p), GRAPH.mpu);
    if (d && !(S.nav && !S.voice)) say(Math.floor(d / 100) % 100 + '月' + d % 100 + '日', true);
  }
  /* the sides of a road at (x, y), direction a, walked in the records typed by hand: once = the side on the right of
     the way it was walked, twice or more = both */
  function handSides(cells, C, x, y, a, near, over) {
    var list = cells[Math.floor(x / C) + ',' + Math.floor(y / C)];
    if (!list) return 0;
    var seen = {}, same = 0, opp = 0;
    for (var k = 0; k < list.length; k++) {
      var g = list[k];
      if (seen[g[6]]) continue;
      var Ls = Math.sqrt(g[4]), al = ((x - g[0]) * g[2] + (y - g[1]) * g[3]) / Ls;
      if (al < -over || al > Ls + over) continue;
      var tt = Math.max(0, Math.min(1, al / Ls)), ex = g[0] + g[2] * tt - x, ey = g[1] + g[3] * tt - y;
      if (ex * ex + ey * ey > near * near) continue;
      var da = Math.abs(Math.atan2(Math.sin(g[5] - a), Math.cos(g[5] - a)));
      if (da < Math.PI / 4) { seen[g[6]] = 1; same++; }
      else if (da > Math.PI * 3 / 4) { seen[g[6]] = 1; opp++; }
    }
    return same + opp >= 2 ? 3 : same ? 1 : opp ? 2 : 0;
  }
  function walkedNear(cells, C, x, y, a, near) {
    var list = cells[Math.floor(x / C) + ',' + Math.floor(y / C)];
    if (!list) return false;
    for (var k = 0; k < list.length; k++) {
      var g = list[k], tt = Math.max(0, Math.min(1, ((x - g[0]) * g[2] + (y - g[1]) * g[3]) / g[4]));
      var ex = g[0] + g[2] * tt - x, ey = g[1] + g[3] * tt - y;
      if (ex * ex + ey * ey > near * near) continue;
      var da = Math.abs(Math.atan2(Math.sin(g[5] - a), Math.cos(g[5] - a)));
      if (da < Math.PI / 4 || da > Math.PI * 3 / 4) return true;
    }
    return false;
  }
  /* take the roads `ids` out of the roads to walk (and put back the ones taken out before) */
  function rtApplyWalked(ids) {
    var W = RP.W, set = {}, seen = {};
    if (!W) return;
    (ids || []).forEach(function (x) {
      // [road, sides]; a plain number (saved before sides were kept) = both sides; 4 = walked, nothing to deliver
      var i = typeof x === 'number' ? x : x && x[0], m = typeof x === 'number' ? 3 : x && x[1] & 3;
      if (typeof i !== 'number') return;
      seen[i] = 1;
      if (m) set[i] = (set[i] || 0) | m;
    });
    W.walkedLen = 0;
    W.e.forEach(function (e, i) {
      if (e.req0 === undefined) { e.req0 = e.req; e.reqF0 = e.reqF; e.reqB0 = e.reqB; }
      e.req = e.req0; e.reqF = e.reqF0; e.reqB = e.reqB0; e.walked = 0; e.skipped = false; e.avoid = false;
      e.passed = !!seen[i];
      var m = set[i] || 0;
      if (!m || !e.req) return;
      if (e.zig) { e.req = e.reqF = e.reqB = false; e.walked = 3; W.walkedLen += e.len; return; }
      var n0 = (e.reqF ? 1 : 0) + (e.reqB ? 1 : 0), w = 0;
      if ((m & 1) && e.reqF) { e.reqF = false; w |= 1; }
      if ((m & 2) && e.reqB) { e.reqB = false; w |= 2; }
      e.req = e.reqF || e.reqB;
      e.walked = w;
      W.walkedLen += e.len * ((w & 1 ? 1 : 0) + (w & 2 ? 1 : 0)) / n0;
    });
    RP.walked = (ids || []).slice();
    // roads taken out of the route by hand
    W.skipLen = 0;
    (RP.skip || []).forEach(function (i) {
      var e = W.e[i];
      if (!e || e.skipped) return;
      if (e.req) W.skipLen += e.len;
      e.req = e.reqF = e.reqB = false; e.skipped = true; e.avoid = true;
    });
    RT.totals(W);
  }
  /* while guiding: the roads walked so far (also the walk going on, and the roads only walked through) count as walked
     before, for keeping the next parts of the route off them; what is to be delivered does not change */
  function rtRefreshPassed() {
    var W = RP.W;
    if (!W) return;
    rtWalkedIds(W).forEach(function (x) { W.e[x[0]].passed = true; });
  }
  /* what was delivered (by the guidance, and in the records counted as walked): road length (a road counts its
     length once when all its sides with households are done) and households. RP.doneN = sides done by the guidance */
  function rtRecount() {
    var W = RP.W;
    RP.doneLen = 0; RP.doneVal = 0; RP.doneN = 0;
    if (!W) return;
    for (var i = 0; i < W.e.length; i++) {
      var e = W.e[i], f0 = e.reqF0, b0 = e.reqB0;
      if (RP.done[2 * i]) RP.doneN++;
      if (RP.done[2 * i + 1]) RP.doneN++;
      if (!f0 && !b0) continue;
      var w = e.walked || 0, f = f0 && (RP.done[2 * i] || (w & 1)), b = b0 && (RP.done[2 * i + 1] || (w & 2));
      if (!f && !b) continue;
      RP.doneLen += e.len * ((f ? 1 : 0) + (b ? 1 : 0)) / ((f0 ? 1 : 0) + (b0 ? 1 : 0));
      RP.doneVal += (f ? e.vF : 0) + (b ? e.vB : 0);
    }
  }
  /* sides `got` (1 = F, 2 = B) of road w delivered now; true when one of them was not done before */
  function rtMark(w, got) {
    var e = RP.W.e[w], n = (e.reqF0 ? 1 : 0) + (e.reqB0 ? 1 : 0) || 1, wk = e.walked || 0, ch = false;
    if ((got & 1) && !RP.done[2 * w]) { RP.done[2 * w] = 1; RP.doneN++; ch = true; if (e.reqF0 && !(wk & 1)) { RP.doneLen += e.len / n; RP.doneVal += e.vF; } }
    if ((got & 2) && !RP.done[2 * w + 1]) { RP.done[2 * w + 1] = 1; RP.doneN++; ch = true; if (e.reqB0 && !(wk & 2)) { RP.doneLen += e.len / n; RP.doneVal += e.vB; } }
    return ch;
  }
  /* screen angle of the way the user is walking, or null */
  function walkAngle() {
    var h = walkHeading();
    return h == null ? null : Math.atan2(-Math.cos(h * DEG), Math.sin(h * DEG));
  }
  /* compass heading of the way the user is walking (from movement, not from the phone's compass), or null */
  function walkHeading() {
    var f = S.fix;
    if (f && f.heading != null && f.speed != null && f.speed > 0.6) return f.heading;
    // the latest move of 3 m or more (so that turning back is noticed within a few steps)
    var hs = S.walk, mpu = graphMpu();
    if (hs && hs.length >= 2) {
      var b = hs[hs.length - 1];
      for (var i = hs.length - 2; i >= 0; i--) {
        var a = hs[i], dx = b[0] - a[0], dy = b[1] - a[1];
        if (b[2] - a[2] > 15000) break;
        if (Math.sqrt(dx * dx + dy * dy) * mpu >= 3) return (Math.atan2(dx, -dy) / DEG + 360) % 360;
      }
    }
    return null;
  }
  /* where the route starts: the user's spot when guiding from there (or when no start point was chosen), else the
     start point chosen on the map, else the middle of the map */
  function rtStart(W, nav) {
    var fresh = S.fix && Date.now() - S.lastFixAt < 60000, up = fresh ? hereW() : null, mpu = graphMpu();
    var atStart = up && RP.start && Math.sqrt((up[0] - RP.start[0]) * (up[0] - RP.start[0]) + (up[1] - RP.start[1]) * (up[1] - RP.start[1])) * mpu <= RT_START_NEAR_M;
    if (up && (!RP.start || atStart || (nav && RP.started))) {
      var near = RT.nearest(W, up[0], up[1]), ang = nav ? walkAngle() : null;
      if (near && near.d <= RT_NEAR_M) { var s0 = RT.startFrom(W, near, ang); s0.near = near; s0.free = ang == null; return s0; }
      if (near && !RP.start) return { s: RT.startFrom(W, near, null).s, pre: null };
    }
    var q = RP.start || up || viewCenterW(), nr = RT.nearest(W, q[0], q[1]);
    if (!nr) return null;
    var sf = RT.startFrom(W, nr, null);
    if (nr.d > RT_NEAR_M) return { s: sf.s, pre: null };
    sf.near = nr; sf.free = true;
    return sf;
  }
  /* metres of walk still to do on the roads marked in `only` */
  function rtLeftIn(only) {
    var W = RP.W, m = 0;
    if (!only) return 0;
    for (var i = 0; i < W.e.length; i++) { if (!only[i]) continue; var lf = RT.sideLeft(W, i, RP.done); if (lf) m += lf[0]; }
    return m;
  }
  /* where the user is, when the route first goes from there to the start point chosen on the map, delivering on the
     way (配りながら開始地点へ向かう: the user is farther than RT_START_NEAR_M from it and has not reached it); else null */
  function rtUserStart(W, nav) {
    if (!RP.start || (nav && RP.started) || S.rtApp === 'direct') return null;
    if (!S.fix || Date.now() - S.lastFixAt > 60000) return null;
    var up = hereW(), dx = up[0] - RP.start[0], dy = up[1] - RP.start[1];
    if (Math.sqrt(dx * dx + dy * dy) * graphMpu() <= RT_START_NEAR_M) return null;
    var near = RT.nearest(W, up[0], up[1]);
    if (!near) return null;
    var ang = nav ? walkAngle() : null;
    if (near.d <= RT_NEAR_M) { var s0 = RT.startFrom(W, near, ang); s0.near = near; s0.free = ang == null; return s0; }
    return { s: RT.startFrom(W, near, null).s, pre: null };
  }
  /* the end of the road of the 目的地 nearer to it, and the part of that road from there to the 目的地 */
  function rtGoalVertex(W) {
    if (!RP.goal) return null;
    var nr = RT.nearest(W, RP.goal[0], RP.goal[1]);
    if (!nr) return null;
    var e = W.e[nr.e], v = nr.along >= RT.plen(e.p) / 2 ? e.b : e.a;
    return { v: v, near: nr, post: RT.partTo(W, nr, v) };
  }
  /* fn(st) made from st; when the way of walking is not known (standing, or a start point), also from the other end of
     the road: the shorter route (a walk delivering on the way: the one delivering more, then the shorter) */
  function rtBestStart(W, st, fn, leg) {
    var res = fn(st);
    if (st.free && st.pre && st.near) {
      var alt = RT.startFrom(W, st.near, st.pre.dir > 0 ? st.near.seg + Math.PI : st.near.seg);
      alt.near = st.near;
      var res2 = fn(alt);
      if (res2 && res) {
        var t1 = RT.route(W, res.seq, st.pre, res.preId, res.preGot).total, t2 = RT.route(W, res2.seq, alt.pre, res2.preId, res2.preGot).total;
        if (leg && res2.half !== res.half ? res2.half > res.half : t2 < t1 - 1) return { res: res2, st: alt };
      } else if (res2) return { res: res2, st: alt };
    }
    return { res: res, st: st };
  }
  /* (re)make the route from where it starts; replan = after leaving the route: the parts being walked go on while
     enough of them is left, else the next part is chosen. With a 目的地 (RP.goal): from the start to it, delivering on
     the way, and no more parts. When the start point chosen on the map is far from the user: first from the user to
     it, delivering on the way (RP.legN steps, up to RP.legEnd metres) */
  function rtPlanFromHere(nav, replan) {
    var W = RP.W;
    RP.R = null; RP.T = null; RP.seq = []; RP.noMore = false; RP.endPt = null; RP.legN = 0; RP.legEnd = -1; RP.goalFail = false; RP.post = null;
    if (!W) return false;
    var st = rtStart(W, nav);
    if (!st) return false;
    if (nav) rtRefreshPassed();
    var us = rtUserStart(W, nav), ms = us ? { s: st.s, pre: null } : st, credit = !us && !!replan;
    var main = null, only = null, end = -1, ch = null, b;
    if (RP.goal) {
      var gv = rtGoalVertex(W);
      if (!gv) { RP.goalFail = true; return false; }
      b = rtBestStart(W, ms, function (s1) { return RT.legPlan(W, RP.done, s1.s, gv.v, s1.pre, credit); }, true);
      if (!b.res) { RP.goalFail = true; return false; }
      RP.post = gv.post;
      // the walk ends along the road of the 目的地 (past it): it ends at the 目的地 instead
      var last = b.res.seq[b.res.seq.length - 1], ge = W.e[gv.near.e];
      if (last && last.w === gv.near.e) {
        var ov = last.dir > 0 ? ge.a : ge.b;
        b.res.seq = b.res.seq.slice(0, -1); b.res.t = ov;
        RP.post = RT.partTo(W, gv.near, ov);
      }
    } else {
      if (replan && RP.only && rtLeftIn(RP.only) >= RT_KEEP_PART_M) { only = RP.only; end = RP.end; }
      else {
        RT.setTransit(W, RP.done, null);
        ch = RT.pickChunk(W, RP.done, ms.s);
        if (!ch) { RP.only = null; RP.chunk = null; RP.noMore = true; return false; }
        RT.setTransit(W, RP.done, ch.only);
        ch.end = RT.chunkEnd(W, RP.done, ch);
        only = ch.only; end = ch.end;
      }
      RT.setTransit(W, RP.done, only);
      b = rtBestStart(W, ms, function (s1) { return RT.plan(W, RP.done, s1.s, end, s1.pre, credit, only); }, false);
      if (!b.res) return false;
    }
    main = b.res; ms = b.st;
    var seq = main.seq, pre = ms.pre, preId = main.preId, preGot = main.preGot, leg = null;
    if (us) {
      // the start point is far: from the user to it first, delivering on the way (not what the route after it delivers)
      var mask = RP.done.slice();
      main.seq.forEach(function (a) { if (a.got & 1) mask[2 * a.w] = 1; if (a.got & 2) mask[2 * a.w + 1] = 1; });
      var lb = rtBestStart(W, us, function (s1) { return RT.legPlan(W, mask, s1.s, ms.s, s1.pre, !!replan); }, true);
      if (lb.res) {
        leg = lb.res; us = lb.st;
        seq = leg.seq.concat(main.seq); pre = us.pre; preId = leg.preId; preGot = leg.preGot;
      }
    }
    if (ch) RP.chunk = ch;
    if (RP.goal) { RP.only = null; RP.chunk = null; } else RP.only = only;
    RP.end = main.t;
    RP.seq = seq; RP.pre = pre; RP.preId = preId; RP.preGot = preGot;
    RP.R = RT.route(W, seq, pre, preId, preGot, RP.post);
    RP.T = RT.turns(W, RP.R);
    if (leg) {
      RP.legN = leg.seq.length + (pre && RT.plen(pre.p) * W.mpu >= 0.5 ? 1 : 0);
      RP.legEnd = RP.legN ? RP.R.steps[RP.legN - 1].s1 : 0;
    }
    RP.endV = main.t; RP.endPt = [W.vx[main.t], W.vy[main.t]];
    RP.parts = 1;
    return RP.R.steps.length > 0;
  }
  /* the next part of the route, from its end (while guiding, when the end is near); none on the way to a 目的地 */
  function rtExtend() {
    var W = RP.W, R = RP.R;
    if (!W || !R || RP.noMore || RP.endV < 0 || RP.goal) return false;
    var mask = RP.done.slice();
    R.steps.forEach(function (sp) { if (sp.got & 1) mask[2 * sp.w] = 1; if (sp.got & 2) mask[2 * sp.w + 1] = 1; });
    rtRefreshPassed();
    RT.setTransit(W, mask, null);
    var ch = RT.pickChunk(W, mask, RP.endV);
    if (!ch) { RP.noMore = true; return false; }
    RT.setTransit(W, mask, ch.only);
    ch.end = RT.chunkEnd(W, mask, ch);
    var res = RT.plan(W, mask, RP.endV, ch.end, null, false, ch.only);
    if (!res || !res.seq.length) { RP.noMore = true; return false; }
    var only = RP.only ? RP.only.slice() : new Uint8Array(W.e.length);
    for (var i = 0; i < only.length; i++) if (ch.only[i]) only[i] = 1;
    RP.only = only; RP.end = res.t; RP.chunk = ch;
    RP.seq = RP.seq.concat(res.seq);
    RP.R = RT.route(W, RP.seq, RP.pre, RP.preId, RP.preGot, RP.post);
    RP.T = RT.turns(W, RP.R);
    RP.endV = res.t; RP.endPt = [W.vx[res.t], W.vy[res.t]];
    RP.parts++;
    return true;
  }
  /* households, 集合住宅 and their 戸数 that the route delivers from step i0 on (up to step i1) */
  function rtRouteStats(R, i0, i1) {
    var W = RP.W, got = {}, out = { val: 0, pins: 0, units: 0 }, n = i1 == null ? R.steps.length : Math.min(i1, R.steps.length);
    for (var i = i0 || 0; i < n; i++) { var sp = R.steps[i]; if (sp.got) got[sp.w] = (got[sp.w] || 0) | sp.got; }
    for (var w in got) {
      var e = W.e[w], g = got[w] & RT.sidesLeft(W, +w, RP.done);
      if (g & 1) { out.val += e.vF; out.pins += e.nF; out.units += e.uF; }
      if (g & 2) { out.val += e.vB; out.pins += e.nB; out.units += e.uB; }
    }
    return out;
  }

  /* ---- saving (このブラウザの中): what was delivered, by road number of the graph ---- */
  function rtSave() {
    clearTimeout(rtSaveT); rtSaveT = 0;
    if (S.rtCfg) sset('rtcfg', S.rtCfg);
    if (!RP.W || !GRAPH) return;
    var ids = [];
    for (var i = 0; i < RP.done.length; i++) if (RP.done[i]) ids.push(i);
    sset('rtward', { v: 2, gd: GRAPH.date, n: RP.W.e.length, done: ids, skip: RP.skip || [], start: RP.start, goal: RP.goal, nav: !!S.nav, t: Date.now() });
  }
  function rtSaveSoon() { if (!rtSaveT) rtSaveT = setTimeout(rtSave, 3000); }
  function rtRestore() {
    var sv = sget('rtward', null), W = RP.W;
    if (!sv || !W) return false;
    if (sv.gd !== GRAPH.date || sv.n !== W.e.length) {
      sdel('rtward');
      if (sv.done && sv.done.length) toast('道路のデータが新しくなったため、配った道の記録を消しました', 5000);
      return false;
    }
    RP.skip = (Array.isArray(sv.skip) ? sv.skip : []).filter(function (i) { return typeof i === 'number' && i >= 0 && i < W.e.length; });
    RP.start = Array.isArray(sv.start) && isFinite(sv.start[0]) && isFinite(sv.start[1]) ? sv.start : null;
    RP.goal = Array.isArray(sv.goal) && isFinite(sv.goal[0]) && isFinite(sv.goal[1]) ? sv.goal : null;
    (sv.done || []).forEach(function (id) { if (id >= 0 && id < RP.done.length) RP.done[id] = 1; });
    return !!sv.nav;
  }

  /* a long press on the map: the start point there (the route panel opens if it was closed) */
  function rtPlaceAt(p) {
    if (S.nav) { toast('案内中は開始地点を変えられません。長押しした場所へ行くときは「配りながら向かう」を押してください', 4500); return; }
    if (!S.rt) { S.rtWantAt = p; rtOpen(); return; }
    if (!RP.W || RP.building) { S.rtWantAt = p; return; }
    RP.startPrev = { was: RP.start, now: [r1(p[0]), r1(p[1])] };
    RP.start = RP.startPrev.now;
    rtPlanFromHere(false);
    rtSave(); rtRender(); draw();
    toast('ここを開始地点にしました', 1800);
  }
  /* 「配りながら向かう」 on the card of a long-pressed place: that place is the 目的地. The long press also made it the
     start point: the start point goes back to what it was before */
  function rtGoalAt(w) {
    var g = [r1(w[0]), r1(w[1])], sp = RP.startPrev;
    function same(a, b) { return !!a && !!b && Math.abs(a[0] - b[0]) < 0.6 && Math.abs(a[1] - b[1]) < 0.6; }
    closePick();
    if (same(S.rtWantAt, g)) S.rtWantAt = null;
    if (sp && same(sp.now, g) && same(RP.start, g)) RP.start = sp.was;
    RP.startPrev = null;
    RP.goal = g;
    if (!S.rt) rtOpen();
    else if (RP.W && !RP.building) {
      if (S.nav) navReplan(false); else { rtPlanFromHere(false); rtShowRoute(); }
    }
    if (S.nav) say('目的地へ、配りながら向かいます');
    rtSave(); rtRender(); draw();
    toast('長押しした場所を目的地にしました。' + (S.nav ? '配りながら向かいます' : '「案内開始」を押すと、配りながら向かいます'), 3500);
  }
  function rtGoalOff() {
    if (!RP.goal) return;
    RP.goal = null;
    if (RP.W && !RP.building) { if (S.nav) navReplan(false); else rtPlanFromHere(false); }
    if (S.nav) say('目的地をやめました。配るルートを案内します');
    rtSave(); rtRender(); draw();
    toast('目的地をやめました' + (S.nav ? '。ここから配るルートを案内します' : ''), 2500);
  }
  /* how to go to the start point chosen on the map: 'deliver' = delivering on the way, 'direct' = straight there */
  function rtSetApp(m) {
    if (S.rtApp === m) return;
    S.rtApp = m; sset('rtapp', m);
    if (RP.W && !RP.building) { if (S.nav) navReplan(true); else rtPlanFromHere(false); }
    if (S.nav) say(m === 'direct' ? 'まっすぐ開始地点へ向かってください' : '配りながら開始地点へ向かいます');
    rtRender(); draw();
    toast(m === 'direct' ? '開始地点まで、配らずにまっすぐ向かいます' : '開始地点まで、配りながら向かいます', 2500);
  }
  /* the start point = where the user is */
  function rtStartHere() {
    if (S.nav) return;
    RP.start = null;
    if (!S.fix || Date.now() - S.lastFixAt > 60000) {
      if (startGPS()) { S.rtWantHere = true; toast('現在地を取得しています…'); }
    } else centerOnW(hereW());
    if (RP.W && !RP.building) { rtPlanFromHere(false); rtSave(); }
    rtRender(); draw();
  }
  /* load the roads and the houses, build the roads of the ward, restore what was delivered, make the route */
  function rtEnsure(after) {
    loadGraph(function (ok) {
      loadLU(function () {
        if (!ok) { rtRender(); draw(); return; }
        if (RP.W && RP.lv === rtCfg().lv) { rtPrepared(after); return; }
        RP.building = true; rtRender();
        setTimeout(function () {
          try { rtBuild(); } catch (e) { RP.building = false; RP.W = null; rtRender(); return; }
          RP.building = false;
          rtPrepared(after);
        }, 40);
      });
    });
    rtRender();
  }
  function rtPrepared(after) {
    var wasNav = false;
    if (!RP.restored) { RP.restored = true; sdel('rtplan'); sdel('rtsaved'); wasNav = rtRestore(); }
    rtRebuild();
    if (after) after(wasNav);
    if (S.rtWantAt && S.rt && !S.nav) { var w = S.rtWantAt; S.rtWantAt = null; rtPlaceAt(w); }
    rtRender(); draw();
  }

  /* ---- panel ---- */
  function rtOpen() {
    if (!ready) return;
    closeMemoMode();
    if (S.corrMode) closeCorr();
    if (S.sheet) closeSheet();
    S.rt = true; S.selPin = -1;
    rtCfg(); sset('rtcfg', S.rtCfg);
    updateStatus(); updateButtons();
    var want = !!S.rtWantAt;
    rtEnsure(function () { if (!want) rtShowRoute(); });
    if (!want && !S.rtHinted) { S.rtHinted = true; toast('地図を1秒長押しすると、そこを開始地点か目的地にできます', 3500); }
  }
  function rtClose() {
    if (S.nav) return;
    S.rt = false; S.rtWantAt = null;
    rtRender(); updateStatus(); updateButtons(); draw();
  }
  /* the map shows the start of the route (about its first 1.2 km) */
  function rtShowRoute() {
    var R = RP.R;
    if (!R || !R.x.length) return;
    var b = [Infinity, Infinity, -Infinity, -Infinity], v = S.view, lim = scaleLimits();
    for (var i = 0; i < R.x.length && R.s[i] <= 1200; i++) {
      b[0] = Math.min(b[0], R.x[i]); b[1] = Math.min(b[1], R.y[i]); b[2] = Math.max(b[2], R.x[i]); b[3] = Math.max(b[3], R.y[i]);
    }
    [RP.start, RP.goal].forEach(function (q) { if (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); } });
    var top = elRt && !elRt.hidden ? elRt.offsetTop + elRt.offsetHeight + 10 : TOP;
    var aw = Math.max(120, S.cw - 40), ah = Math.max(120, S.ch - top - BOTTOM - 20);
    S.follow = false;
    v.s = Math.min(Math.max(Math.min(aw / Math.max(1, b[2] - b[0]), ah / Math.max(1, b[3] - b[1])), lim[0]), Math.min(lim[1], 2.5));
    v.tx = S.cw / 2 - (b[0] + b[2]) / 2 * v.s;
    v.ty = top + (S.ch - top - BOTTOM) / 2 - (b[1] + b[3]) / 2 * v.s;
    v.touched = true;
    clampView(); updateButtons(); draw();
  }
  function rtSummary() {
    var W = RP.W;
    if (!GRAPH) return graphFailed ? '道路のつながりのデータを読み込めませんでした' : '道路のつながりのデータを読み込み中…';
    if (RP.building || !W) return '板橋区の道路と住居を調べています…';
    if (!RP.R) {
      if (RP.goal) return RP.goalFail ? '目的地までの道が見つかりませんでした' : 'ルートを作れませんでした';
      return RP.noMore ? '配る道が残っていません' + (W.walkedLen >= 1 ? '（記録で通った道を除いています）' : '') : 'ルートを作れませんでした';
    }
    var ch = RP.chunk, h = '', nL = RP.legEnd >= 0 ? RP.legN : 0, rest = RP.R.total - (nL ? RP.legEnd : 0), st;
    if (nL) {
      var ls = rtRouteStats(RP.R, 0, nL);
      h += '開始地点まで配りながら：<b>' + fmtDist(RP.legEnd) + '</b>・約' + fmtDurJa(RP.legEnd / WALK_MPS * 1000) + '・約 <b>' + Math.round(ls.val) + '戸</b><br>';
    }
    st = rtRouteStats(RP.R, nL);
    if (RP.goal) {
      h += (nL ? '開始地点から' : '') + '目的地まで配りながら：ルート <b>' + fmtDist(rest) + '</b>・約' + fmtDurJa(rest / WALK_MPS * 1000) + '・約 <b>' + Math.round(st.val) + '戸</b>';
      if (st.pins) h += '（集合住宅 ' + st.pins + '棟・' + Math.round(st.units) + '戸）';
      h += '<br><span class="izm-sub">目的地に着くと案内が終わります。' + MODE_SUB[S.rtMode] + '</span>';
    } else {
      if (ch) {
        var place = districtAt(W.vx[ch.c], W.vy[ch.c]);
        h += (ch.d >= 80 ? '開始地点から ' + fmtDist(ch.d) + ' 先の' : '') + (place ? '<b>' + esc(place) + '</b>のあたり' : 'このあたり') + 'から配ります<br>';
      }
      h += (nL ? '開始地点から' : '') + '最初の区切り：ルート <b>' + fmtDist(rest) + '</b>・約' + fmtDurJa(rest / WALK_MPS * 1000) + '・約 <b>' + Math.round(st.val) + '戸</b>';
      if (st.pins) h += '（集合住宅 ' + st.pins + '棟・' + Math.round(st.units) + '戸）';
      h += '<br><span class="izm-sub">' + MODE_SUB[S.rtMode] + '</span>';
    }
    if (RP.doneLen >= 1) h += '<br>配った道 <b>' + fmtDist(RP.doneLen) + '</b>・約' + Math.round(RP.doneVal) + '戸<span class="izm-sub">（' + (rtCfg().hist !== 'off' && W.walkedLen >= 1 ? '記録で通った道を含みます。' : '') + 'ルートから外しています）</span>';
    if (!W.valued) h += '<br><span class="izm-sub">' + (luFailed ? '住居のデータを読み込めなかったため、道路の両側に配ります' : '住居のデータを読み込み中…') + '</span>';
    return h;
  }
  function rtRender() {
    if (!S.rt) { elRt.hidden = true; elRt.innerHTML = ''; return; }
    elRt.hidden = S.corrMode || S.memoMode || S.hand;
    if (S.nav) { rtRenderNav(); return; }
    var c = rtCfg(), ready2 = !!RP.W && !RP.building;
    var close = '<button type="button" class="izm-x" data-act="rtclose" aria-label="閉じる">' + ICON.close + '</button>';
    var fresh = S.fix && Date.now() - S.lastFixAt < 60000;
    var h = '<div class="izm-rt-dia"><span>開始地点</span><b class="izm-rt-st">' + (RP.start ? '地図の旗' : fresh ? '現在地' : '地図の真ん中') + '</b>' +
      (RP.start || !fresh ? '<button type="button" class="izm-btn izm-sm" data-act="rtcenter">現在地にする</button>' : '') + close + '</div>';
    if (RP.goal) h += '<div class="izm-rt-dia izm-rt-goal"><span>目的地</span><b class="izm-rt-st">地図のゴール</b>' +
      '<button type="button" class="izm-btn izm-sm" data-act="rtgoaloff">目的地をやめる</button></div>';
    h += '<div class="izm-rt-sum">' + rtSummary() + '</div>';
    if (!GRAPH) {
      if (graphFailed) h += '<div class="izm-row"><button type="button" class="izm-btn izm-sm" data-act="rtretry">もう一度読み込む</button></div>';
      elRt.innerHTML = h;
      return;
    }
    h += '<div class="izm-row izm-rt-hist"><span>配り方</span>' + ['auto', 'right', 'zig'].map(function (m) {
      return '<button type="button" class="izm-btn izm-sm' + (S.rtMode === m ? ' izm-sel' : '') + '" data-act="rtmode' + m + '">' + MODE_NAME[m] + '</button>';
    }).join('') + '</div>';
    if (RP.start) h += '<div class="izm-row izm-rt-hist"><span>開始地点まで</span>' + [['deliver', '配りながら'], ['direct', 'まっすぐ']].map(function (o) {
      return '<button type="button" class="izm-btn izm-sm' + (S.rtApp === o[0] ? ' izm-sel' : '') + '" data-act="rtapp' + o[0] + '">' + o[1] + '</button>';
    }).join('') + '</div>';
    h += '<div class="izm-row izm-rt-hist"><span>通った道</span><select class="izm-rt-hs" aria-label="記録で通ったことのある道の扱い">' +
      [['all', 'すべての記録で外す'], ['date', '日付から後で外す'], ['off', '外さない']].map(function (o) {
        return '<option value="' + o[0] + '"' + (c.hist === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select>' +
      (c.hist === 'date' ? '<input type="date" class="izm-rt-from" value="' + c.from + '" aria-label="この日付から後の記録">' : '') + '</div>';
    h += '<div class="izm-row"><button type="button" class="izm-btn izm-pri" data-act="rtgo"' + (ready2 && RP.R ? '' : ' disabled') + '>案内開始</button>' +
      '<button type="button" class="izm-btn' + (S.rtKinds ? ' izm-sel' : '') + '" data-act="rtkinds">道路の種類</button></div>';
    if (S.rtKinds) h += '<div class="izm-row izm-rt-lv">' + LV_NAME.map(function (nm, i) {
      return '<button type="button" class="izm-btn izm-sm' + ((c.lv >> i) & 1 ? ' izm-sel' : '') + '" data-act="rtlv" data-lv="' + i + '">' + nm + '</button>';
    }).join('') + '</div>';
    if (ready2) {
      h += '<div class="izm-row"><button type="button" class="izm-btn izm-sm" data-act="rtskip">道をなぞって外す</button>' +
        (RP.skip && RP.skip.length ? '<button type="button" class="izm-btn izm-sm" data-act="rtunskip">外した道を戻す（' + RP.skip.length + '本）</button>' : '') + '</div>';
      if (rtHasProgress()) h += '<div class="izm-row"><button type="button" class="izm-btn izm-sm izm-danger" data-act="rtreset">配った道の記録を消す</button></div>';
    }
    elRt.innerHTML = h;
    var hs = elRt.querySelector('.izm-rt-hs'), fr = elRt.querySelector('.izm-rt-from');
    if (hs) hs.addEventListener('change', function () {
      rtCfg().hist = hs.value;
      sset('rtcfg', rtCfg());
      rtRebuild(); rtRender(); draw();
    });
    if (fr) fr.addEventListener('change', function () {
      if (!ymdStart(fr.value)) return;
      rtCfg().from = fr.value;
      sset('rtcfg', rtCfg());
      rtRebuild(); rtRender(); draw();
    });
  }
  var stopAskT = 0, resetAskT = 0;
  function rtAct(act, b) {
    switch (act) {
      case 'route':
        if (!S.rt) rtOpen();
        else if (S.nav) rtShowRoute();
        else rtClose();
        break;
      case 'rtclose': rtClose(); break;
      case 'rtretry': rtEnsure(); break;
      case 'rtcenter': rtStartHere(); break;
      case 'rtkinds': S.rtKinds = !S.rtKinds; rtRender(); break;
      case 'rtlv':
        var c = rtCfg(), bit = 1 << (+b.getAttribute('data-lv') || 0);
        if ((c.lv & ~bit & 7) === 0 && (c.lv & bit)) { toast('道路の種類は1つ以上選んでください'); break; }
        c.lv ^= bit;
        sset('rtcfg', c);
        rtEnsure();
        break;
      case 'rtgo': navStart(); break;
      case 'rtgoaloff': rtGoalOff(); break;
      case 'rtappdeliver': rtSetApp('deliver'); break;
      case 'rtappdirect': rtSetApp('direct'); break;
      case 'rtapp': rtSetApp(S.rtApp === 'direct' ? 'deliver' : 'direct'); break;
      case 'rtmode': rtSetMode(S.rtMode === 'auto' ? 'right' : S.rtMode === 'right' ? 'zig' : 'auto'); break;
      case 'rtmodeauto': rtSetMode('auto'); break;
      case 'rtmoderight': rtSetMode('right'); break;
      case 'rtmodezig': rtSetMode('zig'); break;
      case 'rtvatm': setVoiceAt(S.voiceAt - 10); break;
      case 'rtvatp': setVoiceAt(S.voiceAt + 10); break;
      case 'rtstop':
        if (stopAskT) { clearTimeout(stopAskT); stopAskT = 0; navStop(); break; }
        stopAskT = setTimeout(function () { stopAskT = 0; rtRender(); }, 3500);
        rtRender();
        break;
      case 'rtvoice':
        S.voice = !S.voice; sset('voice', S.voice);
        if (S.voice) say('音声で案内します');
        else if (window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) {} }
        rtRender();
        break;
      case 'rtreset':
        if (resetAskT) {
          clearTimeout(resetAskT); resetAskT = 0;
          RP.done = new Uint8Array(RP.done.length); RP.skip = [];
          rtRebuild(); rtSave(); rtRender(); draw();
          toast('配った道の記録を消して、ルートを作り直しました');
          break;
        }
        b.textContent = '配った道を消す？'; b.classList.add('izm-ask');
        resetAskT = setTimeout(function () { resetAskT = 0; rtRender(); }, 3500);
        break;
      default: return false;
    }
    return true;
  }

  /* ---- guidance ---- */
  function navStart() {
    if (!RP.W || RP.building) return;
    if (!startGPS()) return;
    enableOrientation();
    S.nav = { prog: 0, si: 0, ti: 0, off: 0, lastAt: 0, planAt: 0, said: {}, approach: false, appDist: 0, allDone: false, arrived: false, cred: {} };
    RP.started = false;
    var vo = S.voice;
    S.voice = true; say(vo ? '案内を開始します' : ''); S.voice = vo;   // a word inside the tap lets the iPhone speak later
    if (S.fix && Date.now() - S.lastFixAt < 30000) {
      navReplan(false);
      if (RP.legEnd >= 0) say('配りながら開始地点へ向かいます');
      else if (RP.goal && RP.R) say('配りながら目的地へ向かいます');
    } else { S.nav.planAt = Date.now(); S.nav.approach = true; S.nav.appDist = 0; S.nav.fresh = true; }
    S.follow = !!S.fix;
    if (S.fix) followNow(false);
    if (S.view.s < 2) zoomAt(2 / S.view.s, S.cw / 2, centerY());
    // the walk is kept as a record (記録一覧); a record already going on just goes on
    if (!S.rec) { startRec(); if (S.rec) sset('navrec', 1); }
    requestWake();
    rtSave(); rtRender(); updateButtons(); draw();
    watchKick();
  }
  function navStop() {
    if (!S.nav) return;
    var reached = !!(S.nav.arrived && RP.goal);
    S.nav = null;
    if (reached) RP.goal = null;   // the 目的地 was reached: done with it
    watchStop();
    if (window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) {} }
    // the record started with the guidance ends with it and is saved in 記録一覧
    var saved = false;
    if (sget('navrec', 0) && S.rec) { var before = S.routes.length; stopRec(); saved = S.routes.length > before; }
    sdel('navrec');
    if (!S.rec) releaseWake();
    RP.started = false;
    rtPlanFromHere(false);
    rtSave(); rtRender(); updateButtons(); draw();
    toast('案内を終わりました。' + (reached ? '目的地に着いたので、目的地はやめました。' : '') + (saved ? '歩いた軌跡は記録一覧に保存しました。' : '') + (rtHasProgress() ? '配った道は覚えているので、次はその続きから案内します' : ''), 5000);
  }
  function navReplan(replan) {
    var N = S.nav;
    if (!N) return;
    rtPlanFromHere(true, replan);
    N.prog = 0; N.si = 0; N.ti = 0; N.off = 0; N.lastAt = 0; N.planAt = Date.now(); N.said = {};
    N.approach = false; N.arrived = false; N.allDone = false;
    var R = RP.R;
    if (!R) { if (RP.noMore) { N.allDone = true; N.arrived = true; } return; }
    if (S.fix) {
      var p = hereW(), d0 = Math.sqrt((p[0] - R.x[0]) * (p[0] - R.x[0]) + (p[1] - R.y[0]) * (p[1] - R.y[0])) * graphMpu();
      N.approach = d0 > RT_NEAR_M;
      N.appDist = d0;
      if (!N.approach && RP.legEnd < 0) rtArrivedAtStart();
    }
    rtSaveSoon();
  }
  /* the user is on the route (past the walk to the start point, when there is one): from now on the route is made
     again from where the user is */
  function rtArrivedAtStart() {
    RP.started = true;
    if (RP.start) { RP.start = null; rtSaveSoon(); }
  }
  /* the walk from the user to the start point chosen on the map (delivering on the way) is done */
  function rtLegDone() {
    RP.legEnd = -1; RP.legN = 0;
    rtArrivedAtStart();
    say(RP.goal ? '開始地点に着きました。ここから、配りながら目的地へ向かいます' : '開始地点に着きました。ここから配るルートです');
  }
  function navNext() {
    var N = S.nav, T = RP.T;
    if (!T) return null;
    while (N.ti < T.length - 1 && T[N.ti].s <= N.prog + 1.5) N.ti++;
    return T[N.ti] || null;
  }
  function navNextTurn() {
    var N = S.nav, T = RP.T, t0 = navNext();
    if (!t0) return null;
    for (var k = N.ti; k < T.length; k++) if (T[k].type) return T[k];
    return T[T.length - 1];
  }
  function navMarkDone() {
    var N = S.nav, st = RP.R.steps, changed = false;
    while (N.si < st.length && st[N.si].s1 <= N.prog + 4) {
      var sp = st[N.si];
      if (sp.got && rtMark(sp.w, sp.got)) changed = true;
      RP.W.e[sp.w].passed = true;
      N.si++;
    }
    if (changed) rtSaveSoon();
  }
  /* off the route: a road side still to do counts as delivered when it is walked along (most of it, in its way; a road
     that may be crossed: either way, all its sides) */
  function navCreditOff(p) {
    var N = S.nav, W = RP.W, now = Date.now(), mpu = graphMpu(), lim = 15 / mpu;
    var ids = RT.edgesAround(W, p[0] - lim, p[1] - lim, p[0] + lim, p[1] + lim);
    for (var k = 0; k < ids.length; k++) {
      var i = ids[k], e = W.e[i], sl = RT.sidesLeft(W, i, RP.done);
      if (!sl) continue;
      var pp = e.p, best = 1e18, along = 0, acc = 0, j;
      for (j = 2; j < pp.length; j += 2) {
        var ax = pp[j - 2], ay = pp[j - 1], dx = pp[j] - ax, dy = pp[j + 1] - ay, L2 = dx * dx + dy * dy, L = Math.sqrt(L2);
        var tt = L2 ? Math.max(0, Math.min(1, ((p[0] - ax) * dx + (p[1] - ay) * dy) / L2)) : 0;
        var ex = ax + dx * tt - p[0], ey = ay + dy * tt - p[1], d2 = ex * ex + ey * ey;
        if (d2 < best) { best = d2; along = acc + L * tt; }
        acc += L;
      }
      if (Math.sqrt(best) > lim) continue;
      var Lm = e.len, am = along * mpu;
      [[1, am], [2, Lm - am]].forEach(function (x) {
        var side = x[0], pr = x[1], gives = e.zig ? sl : sl & side;
        if (!gives) return;
        var id = 2 * i + (side === 1 ? 0 : 1), c = N.cred[id];
        if (!c || now - c.t > 120000 || pr < c.m - 8) c = N.cred[id] = { s: pr, m: pr, t: now };
        c.m = Math.max(c.m, pr); c.t = now;
        if (c.s <= Lm * 0.2 + 5 && c.m >= Lm * 0.8 - 5) {
          delete N.cred[id];
          if (rtMark(i, gives)) rtSaveSoon();
        }
      });
    }
  }
  function navOnFix() {
    var N = S.nav, f = S.fix;
    if (!N || !f || !RP.W) return;
    var p = hereW(), raw = toW(f.lat, f.lon), now = Date.now(), q = f.q || 'ok';
    S.walk = (S.walk || []).filter(function (w) { return now - w[2] < 20000; });
    if (q === 'ok') { S.walk.push([raw[0], raw[1], now]); if (S.walk.length > 8) S.walk.shift(); }
    // guiding started before the user's spot was known: the route is made from the first good fix
    if (N.fresh && q === 'ok' && f.acc <= 40) { N.fresh = false; navReplan(false); rtRender(); draw(); return; }
    if (!RP.R && !N.arrived) { navReplan(false); rtRender(); draw(); return; }
    if (N.approach) {
      var R0 = RP.R;
      N.appDist = Math.sqrt((p[0] - R0.x[0]) * (p[0] - R0.x[0]) + (p[1] - R0.y[0]) * (p[1] - R0.y[0])) * graphMpu();
      if (N.appDist <= RT_NEAR_M) {
        N.approach = false; N.planAt = now; N.said = {};
        if (RP.legEnd >= 0) say('ルートに着きました。配りながら開始地点へ向かいます');
        else { rtArrivedAtStart(); say(RP.goal ? 'ルートに着きました。配りながら目的地へ向かいます' : 'ルートの開始地点に着きました'); }
      } else if (!N.said.app) { N.said.app = 1; say(RP.start && RP.legEnd < 0 ? 'ルートの開始地点へ向かってください' : 'ルートの始まりへ向かってください'); }
      rtRender(); draw();
      return;
    }
    if (N.arrived || !RP.R) { rtRender(); draw(); return; }
    if (f.acc > 40 || q === 'jump' || q === 'bad') { rtRender(); draw(); return; }
    var R = RP.R, dt = N.lastAt ? (now - N.lastAt) / 1000 : 5;
    var lo = Math.max(0, N.prog - 30), hi = N.prog + Math.min(200, 15 + 6 * dt), hd = walkHeading();
    var thr = RT_OFF_M + Math.max(0, Math.min(15, f.acc - 15)), m = RT.locate(R, p[0], p[1], lo, hi, hd, N.prog);
    if (!m || m.d > thr) { var m2 = RT.locate(R, raw[0], raw[1], lo, hi, hd, N.prog); if (m2 && m2.d <= thr) m = m2; }
    if (m && m.d <= thr) {
      N.off = 0; N.lastAt = now;
      if (q === 'ok' && m.s > N.prog) N.prog = m.s;
      navMarkDone();
      if (RP.legEnd >= 0 && N.prog >= RP.legEnd - 8) rtLegDone();
      // the end of the route is near: the next part is added
      if (!RP.noMore && RP.R.total - N.prog < RT_EXT_M) rtExtend();
      navSpeak();
    } else if (q === 'ok') {
      navCreditOff(p);
      if (f.acc <= 30) N.off++;
      if (N.off >= 2 && now - N.planAt > 5000) {
        say('ルートから外れました。ルートを計算し直します');
        navReplan(true);
      }
    }
    if (RP.R && !N.arrived && N.prog >= RP.R.total - 12) {
      if (!(!RP.noMore && rtExtend())) {
        N.arrived = true; N.allDone = !RP.goal;
        N.prog = RP.R.total;
        navMarkDone();
        if (RP.legEnd >= 0) { RP.legEnd = -1; RP.legN = 0; rtArrivedAtStart(); }
        say(RP.goal ? '目的地に着きました。お疲れさまでした' : 'ルートの終わりに着きました。配る道が残っていません。お疲れさまでした');
      }
    }
    rtSaveSoon(); rtRender(); draw();
  }
  function turnWord(t) { return t ? (TURN[t.type] || TURN[t.kc] || ['', ''])[1] : ''; }
  /* the voice: each turn once, S.voiceAt metres before it (set in 10 m steps), with the turn after it;
     where 配る／移動だけ changes, when it is reached */
  function turnSay(t) { return t.type === 'UB' ? '折り返して、反対側を配ります' : (TURN[t.type] ? TURN[t.type][1] : '') + 'です'; }
  function navSpeak() {
    var N = S.nav, T = RP.T, t0 = navNext();
    if (!t0 || N.arrived) return;
    if (t0.kc && t0.s - N.prog <= 10 && !N.said[N.planAt + ':' + N.ti + 'k']) {
      N.said[N.planAt + ':' + N.ti + 'k'] = 1;
      say(t0.kc === 'P' ? 'ここから配る区間です' : 'ここから先は移動だけです');
    }
    var t = navNextTurn();
    if (!t || t.type === 'END') return;
    var ki = T.indexOf(t), key = N.planAt + ':' + ki + 't', d = t.s - N.prog;
    if (d > S.voiceAt + 3 || N.said[key]) return;
    N.said[key] = 1;
    var text = (d < 8 ? 'ここで' : Math.max(10, Math.round(d / 10) * 10) + 'メートル先、') + turnSay(t), t2 = null;
    for (var k = ki + 1; k < T.length; k++) if (T[k].type) { t2 = T[k]; break; }
    if (t2) {
      var g = t2.s - t.s, gm = Math.round(g / 10) * 10;
      text += '。その先、' + (t2.type === 'END' ? (g < 10 ? 'すぐゴールです' : gm + 'メートルでゴールです') : (g < 10 ? 'すぐ' : gm + 'メートル進んで') + turnSay(t2));
    }
    say(text);
  }
  function setVoiceAt(m) {
    S.voiceAt = Math.max(10, Math.min(300, m));
    sset('voiceat', S.voiceAt);
    if (S.nav) rtRenderNav();
    toast('曲がる ' + S.voiceAt + ' m 手前で音声で案内します', 1800);
  }
  function fmtTurnDist(m) { return m < 1000 ? Math.max(0, Math.round(m / 5) * 5) + ' m' : (m / 1000).toFixed(1) + ' km'; }
  function rtRenderNav() {
    var N = S.nav, R = RP.R, ic = 'S', dist = '', label = '', sub = '', stale = !S.fix || Date.now() - S.lastFixAt > 30000;
    if (stale) label = S.fix ? '位置情報の更新が止まっています' : '現在地を取得中…';
    else if (N.arrived && RP.goal) { ic = 'END'; label = '目的地に着きました'; sub = '「目的地をやめる」を押すと、ここから続けて配るルートを案内します'; }
    else if (N.arrived) { ic = 'END'; label = 'ルートの終わりに着きました'; sub = '配る道が残っていません'; }
    else if (N.approach || !R) {
      ic = 'GO'; dist = R ? fmtAway(N.appDist) : '';
      label = !R ? (RP.goal && RP.goalFail ? '目的地までの道が見つかりません' : 'ルートを計算中…') : RP.start && RP.legEnd < 0 ? '開始地点へ' : 'ルートへ';
      sub = R ? '地図の白い点線の先からルートが始まります' : '';
    }
    else {
      var t = navNextTurn(), k0 = navNext();
      if (t) {
        ic = t.type || 'S';
        dist = fmtTurnDist(t.s - N.prog);
        label = TURN[t.type][0];
        // the turn after this one
        var t2 = null;
        for (var k = RP.T.indexOf(t) + 1; k < RP.T.length; k++) if (RP.T[k].type) { t2 = RP.T[k]; break; }
        if (t2 && t2.type !== 'END') sub = '次：' + TURN[t2.type][0] + '（さらに' + fmtTurnDist(t2.s - t.s) + '先）';
        // where 配る／移動だけ changes before the turn
        var cur = R.steps[Math.min(N.si, R.steps.length - 1)], line = '';
        if (k0 && k0 !== t && k0.kc) line = fmtTurnDist(k0.s - N.prog) + '先から' + (k0.kc === 'P' ? '配る区間' : '移動だけ（配らない）');
        else if (t.kc === 'P') line = '曲がった先から配る区間';
        else if (t.kc === 'M') line = '曲がった先は移動だけ（配らない）';
        else if (cur && cur.kind === 1) line = 'いまは移動だけの区間（配らない）';
        if (line) sub = line + (sub ? '　' + sub : '');
      }
    }
    if (!elRt.querySelector('.izm-nv')) {
      elRt.innerHTML = '<div class="izm-nv"><div class="izm-nv-ic"></div><div class="izm-nv-tx"><div class="izm-nv-d"></div><div class="izm-nv-t"></div></div>' +
        '<div class="izm-nv-btns"><button type="button" class="izm-btn izm-sm" data-act="rtvoice"></button>' +
        '<button type="button" class="izm-btn izm-sm" data-act="rtmode"></button>' +
        '<button type="button" class="izm-btn izm-sm izm-danger" data-act="rtstop"></button></div></div>' +
        '<div class="izm-sub izm-nv-sub"></div>' +
        '<div class="izm-row izm-nv-va"><span>音声の案内</span><button type="button" class="izm-btn" data-act="rtvatm" aria-label="10 m 近くで案内">−</button>' +
        '<b class="izm-nv-vat"></b><button type="button" class="izm-btn" data-act="rtvatp" aria-label="10 m 遠くで案内">＋</button></div>' +
        '<div class="izm-row izm-nv-more"><button type="button" class="izm-btn izm-sm" data-act="rtskip">道を外す</button>' +
        '<button type="button" class="izm-btn izm-sm" data-act="rtunskip"></button>' +
        '<button type="button" class="izm-btn izm-sm" data-act="rtwatch"></button>' +
        '<button type="button" class="izm-btn izm-sm" data-act="rtapp"></button>' +
        '<button type="button" class="izm-btn izm-sm" data-act="rtgoaloff">目的地をやめる</button></div>' +
        '<div class="izm-nv-p"><div class="izm-nv-bar"><i></i></div><div class="izm-sub izm-nv-pt"></div></div>';
      elRt._ic = '';
    }
    var icEl = elRt.querySelector('.izm-nv-ic'), icKey = ic + (stale ? '-w' : '');
    if (elRt._ic !== icKey) { icEl.innerHTML = ticon(ic); icEl.classList.toggle('izm-nv-wait', stale); elRt._ic = icKey; }
    var dEl = elRt.querySelector('.izm-nv-d');
    dEl.textContent = dist; dEl.hidden = !dist;
    elRt.querySelector('.izm-nv-t').textContent = label;
    var sEl = elRt.querySelector('.izm-nv-sub');
    sEl.textContent = sub; sEl.hidden = !sub;
    var vb = elRt.querySelector('[data-act=rtvoice]');
    vb.textContent = S.voice ? '音声あり' : '音声なし'; vb.classList.toggle('izm-sel', !!S.voice);
    var mb = elRt.querySelector('[data-act=rtmode]');
    if (mb) mb.textContent = MODE_NAME[S.rtMode];
    var va = elRt.querySelector('.izm-nv-vat');
    if (va) va.textContent = '曲がる ' + S.voiceAt + ' m 手前';
    var ub = elRt.querySelector('[data-act=rtunskip]');
    if (ub) { var ns = RP.skip ? RP.skip.length : 0; ub.hidden = !ns; ub.textContent = '外した道を戻す'; }
    var ab = elRt.querySelector('[data-act=rtapp]');
    if (ab) { ab.hidden = !(RP.start && !RP.started) || N.arrived; ab.textContent = S.rtApp === 'direct' ? '配りながら開始地点へ' : 'まっすぐ開始地点へ'; }
    var gb = elRt.querySelector('[data-act=rtgoaloff]');
    if (gb) gb.hidden = !RP.goal;
    var wb = elRt.querySelector('[data-act=rtwatch]');
    if (wb) { var wp = WATCH.on && (!WATCH.audio || WATCH.audio.paused); wb.textContent = WATCH.on ? (wp ? '時計（押して再開）' : '時計に表示中') : '時計に表示'; wb.classList.toggle('izm-sel', WATCH.on && !wp); }
    watchUpdate();
    var sb = elRt.querySelector('[data-act=rtstop]');
    sb.textContent = stopAskT ? '終了する？' : '終了'; sb.classList.toggle('izm-ask', !!stopAskT);
    var pct = R && R.total > 0 ? Math.min(100, N.prog / R.total * 100) : 0;
    var left = R ? Math.max(0, R.total - N.prog) : 0;
    elRt.querySelector('.izm-nv-bar i').style.width = pct.toFixed(1) + '%';
    var ahead = RP.legEnd >= 0 && R ? '開始地点まで ' + fmtDist(Math.max(0, RP.legEnd - N.prog)) + '（配りながら）　' : '';
    ahead += RP.goal ? '目的地まで ' + fmtDist(left) + '・約' + fmtDurJa(left / WALK_MPS * 1000)
      : 'この先のルート ' + fmtDist(left) + '・約' + fmtDurJa(left / WALK_MPS * 1000) + (RP.noMore ? '' : '（続きは近づくと足します）');
    elRt.querySelector('.izm-nv-pt').textContent = '配った道 ' + fmtDist(RP.doneLen) + '・約' + Math.round(RP.doneVal) + '戸　' + ahead;
  }

  /* ---- drawing ---- */
  function stepBox(R, sp) {
    var b = [1e18, 1e18, -1e18, -1e18];
    for (var i = sp.i0; i <= sp.i1; i++) {
      if (R.x[i] < b[0]) b[0] = R.x[i]; if (R.x[i] > b[2]) b[2] = R.x[i];
      if (R.y[i] < b[1]) b[1] = R.y[i]; if (R.y[i] > b[3]) b[3] = R.y[i];
    }
    return b;
  }
  function drawRt(c, x0, y0, x1, y1) {
    var v = S.view;
    // the start point chosen on the map: a green flag (while guiding, until it is reached); the 目的地: a red flag
    function flagMark(q, col) {
      var sx = v.tx + q[0] * v.s, sy = v.ty + q[1] * v.s;
      c.save();
      c.beginPath(); c.arc(sx, sy, 10, 0, Math.PI * 2); c.fillStyle = col; c.fill();
      c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke();
      c.beginPath(); c.moveTo(sx - 3, sy + 5.5); c.lineTo(sx - 3, sy - 5.5); c.lineTo(sx + 5, sy - 3); c.lineTo(sx - 3, sy - 0.5);
      c.lineWidth = 2; c.strokeStyle = '#fff'; c.lineJoin = 'round'; c.stroke();
      c.restore();
    }
    function startMark() {
      if (RP.goal) flagMark(RP.goal, '#e11d48');
      if (RP.start && !(S.nav && RP.started)) flagMark(RP.start, '#16a34a');
    }
    var Wk = RP.W;
    if (Wk && Wk.walkedLen > 0) {
      c.save();
      c.beginPath();
      var anyW = false;
      Wk.e.forEach(function (e) {
        if (!e.walked) return;
        if (!e.bb) {
          e.bb = [1e18, 1e18, -1e18, -1e18];
          for (var q = 0; q < e.p.length; q += 2) {
            e.bb[0] = Math.min(e.bb[0], e.p[q]); e.bb[2] = Math.max(e.bb[2], e.p[q]);
            e.bb[1] = Math.min(e.bb[1], e.p[q + 1]); e.bb[3] = Math.max(e.bb[3], e.p[q + 1]);
          }
        }
        if (e.bb[2] < x0 || e.bb[0] > x1 || e.bb[3] < y0 || e.bb[1] > y1) return;
        var sc = [];
        for (var j = 0; j < e.p.length; j += 2) sc.push([v.tx + e.p[j] * v.s, v.ty + e.p[j + 1] * v.s]);
        // only one side walked: on that side
        offLine(c, sc, e.walked === 1 ? 3.2 : e.walked === 2 ? -3.2 : 0);
        anyW = true;
      });
      if (anyW) { c.lineCap = 'round'; c.setLineDash([1, 6]); c.lineWidth = 3.2; c.strokeStyle = 'rgba(170,180,196,.85)'; c.stroke(); c.setLineDash([]); }
      c.restore();
    }
    // roads taken out of the route by hand: pink dashes
    if (Wk && RP.skip && RP.skip.length) {
      c.save();
      c.beginPath();
      var anyS = false;
      RP.skip.forEach(function (i) {
        var e = Wk.e[i];
        if (!e) return;
        var sc = [];
        for (var j = 0; j < e.p.length; j += 2) sc.push([v.tx + e.p[j] * v.s, v.ty + e.p[j + 1] * v.s]);
        offLine(c, sc, 0);
        anyS = true;
      });
      if (anyS) {
        c.lineCap = 'round'; c.lineJoin = 'round';
        c.lineWidth = 5; c.strokeStyle = 'rgba(0,0,0,.45)'; c.stroke();
        c.setLineDash([6, 5]); c.lineWidth = 3; c.strokeStyle = '#f472b6'; c.stroke(); c.setLineDash([]);
      }
      c.restore();
    }
    var R = RP.R;
    if (!R || !R.steps.length) { startMark(); return; }
    var st = R.steps, N = S.nav, m = 40 / v.s, off = 3.2;
    function vis(sp) { var b = sp.bb || (sp.bb = stepBox(R, sp)); return !(b[2] < x0 - m || b[0] > x1 + m || b[3] < y0 - m || b[1] > y1 + m); }
    function trace(i0, i1, o) {
      var n = i1 - i0 + 1, sx = [], sy = [], j;
      for (j = 0; j < n; j++) { sx.push(v.tx + R.x[i0 + j] * v.s); sy.push(v.ty + R.y[i0 + j] * v.s); }
      for (j = 0; j < n; j++) {
        var ox = 0, oy = 0;
        if (o) {
          var ax = 0, ay = 0, dx, dy, L;
          if (j > 0) { dx = sx[j] - sx[j - 1]; dy = sy[j] - sy[j - 1]; L = Math.sqrt(dx * dx + dy * dy); if (L > 0.01) { ax -= dy / L; ay += dx / L; } }
          if (j < n - 1) { dx = sx[j + 1] - sx[j]; dy = sy[j + 1] - sy[j]; L = Math.sqrt(dx * dx + dy * dy); if (L > 0.01) { ax -= dy / L; ay += dx / L; } }
          var al = Math.sqrt(ax * ax + ay * ay);
          if (al > 0.01) { ox = ax / al * o; oy = ay / al * o; }
        }
        if (j) c.lineTo(sx[j] + ox, sy[j] + oy); else c.moveTo(sx[j] + ox, sy[j] + oy);
      }
    }
    // a pass that delivers one side is drawn on that side (the right of its way), a zigzag in the middle of the road
    function so(sp) { return sp.got === 3 ? 0 : off; }
    function isDone(sp, i) {
      if (!sp.got) return !!(N && i < N.si);
      return (!(sp.got & 1) || !!RP.done[2 * sp.w]) && (!(sp.got & 2) || !!RP.done[2 * sp.w + 1]);
    }
    /* screen points of the route between distances sA and sB (metres), each road side on its own side */
    function stepPt(sp, d) {
      for (var j = sp.i0 + 1; j <= sp.i1; j++) {
        if (R.s[j] >= d || j === sp.i1) {
          var L = R.s[j] - R.s[j - 1], t = L > 0 ? Math.max(0, Math.min(1, (d - R.s[j - 1]) / L)) : 0;
          return [R.x[j - 1] + (R.x[j] - R.x[j - 1]) * t, R.y[j - 1] + (R.y[j] - R.y[j - 1]) * t];
        }
      }
      return [R.x[sp.i0], R.y[sp.i0]];
    }
    function rangePts(sA, sB, wide) {
      var out = [];
      for (var i = 0; i < st.length; i++) {
        var sp = st[i];
        if (sp.s1 <= sA) continue;
        if (sp.s0 >= sB) break;
        var a0 = Math.max(sA, sp.s0), b0 = Math.min(sB, sp.s1), w = [stepPt(sp, a0)], j;
        for (j = sp.i0 + 1; j < sp.i1; j++) if (R.s[j] > a0 && R.s[j] < b0) w.push([R.x[j], R.y[j]]);
        w.push(stepPt(sp, b0));
        var sc = w.map(function (q) { return [v.tx + q[0] * v.s, v.ty + q[1] * v.s]; }), o = wide || (sp.kind === 0 ? so(sp) : 0), n = sc.length;
        for (j = 0; j < n; j++) {
          var ax = 0, ay = 0, dx, dy, L;
          if (j > 0) { dx = sc[j][0] - sc[j - 1][0]; dy = sc[j][1] - sc[j - 1][1]; L = Math.sqrt(dx * dx + dy * dy); if (L > 0.01) { ax -= dy / L; ay += dx / L; } }
          if (j < n - 1) { dx = sc[j + 1][0] - sc[j][0]; dy = sc[j + 1][1] - sc[j][1]; L = Math.sqrt(dx * dx + dy * dy); if (L > 0.01) { ax -= dy / L; ay += dx / L; } }
          var al = Math.sqrt(ax * ax + ay * ay);
          out.push(al > 0.01 && o ? [sc[j][0] + ax / al * o, sc[j][1] + ay / al * o] : sc[j]);
        }
      }
      return out;
    }
    function polyline(pts) { for (var j = 0; j < pts.length; j++) { if (j) c.lineTo(pts[j][0], pts[j][1]); else c.moveTo(pts[j][0], pts[j][1]); } }
    /* small arrow heads along a screen polyline, every `gap` px */
    function chevrons(pts, gap, size) {
      var carry = gap / 2;
      for (var j = 1; j < pts.length; j++) {
        var dx = pts[j][0] - pts[j - 1][0], dy = pts[j][1] - pts[j - 1][1], L = Math.sqrt(dx * dx + dy * dy);
        if (L < 0.01) continue;
        var ux = dx / L, uy = dy / L;
        while (carry <= L) {
          var px = pts[j - 1][0] + ux * carry, py = pts[j - 1][1] + uy * carry;
          c.moveTo(px - ux * size - uy * size * 0.8, py - uy * size + ux * size * 0.8);
          c.lineTo(px + ux * size * 0.5, py + uy * size * 0.5);
          c.lineTo(px - ux * size + uy * size * 0.8, py - uy * size - ux * size * 0.8);
          carry += gap;
        }
        carry -= L;
      }
    }
    c.save();
    c.lineJoin = 'round'; c.lineCap = 'round';
    var i, sp, any;
    // while guiding: the way ahead is drawn thick, the rest of the route thin
    var navMode = !!(N && !N.approach && !N.arrived), tn = navMode ? navNextTurn() : null, tn2 = null;
    if (tn) for (var kk = RP.T.indexOf(tn) + 1; kk < RP.T.length; kk++) if (RP.T[kk].type) { tn2 = RP.T[kk]; break; }
    var aheadEnd = navMode ? Math.min(R.total, N.prog + 1000, Math.max(N.prog + 250, (tn2 ? tn2.s : tn ? tn.s : 0) + 45)) : 0;
    // moves (配らない区間): dashed
    c.beginPath(); any = false;
    for (i = 0; i < st.length; i++) { sp = st[i]; if (sp.kind === 1 && !isDone(sp, i) && vis(sp)) { trace(sp.i0, sp.i1, 0); any = true; } }
    if (any) {
      c.globalAlpha = navMode ? 0.5 : 1;
      c.lineWidth = 4.5; c.strokeStyle = 'rgba(0,0,0,.45)'; c.stroke();
      c.setLineDash([7, 6]); c.lineWidth = navMode ? 2 : 2.4; c.strokeStyle = 'rgba(255,255,255,.88)'; c.stroke(); c.setLineDash([]);
      c.globalAlpha = 1;
    }
    // road sides already walked: green (all of them, also those walked before the route was made again)
    c.beginPath(); any = false;
    var Wd = RP.W;
    if (Wd && RP.done) {
      for (var ei = 0; ei < Wd.e.length; ei++) {
        var dF = RP.done[2 * ei], dB = RP.done[2 * ei + 1];
        if (!dF && !dB) continue;
        var we = Wd.e[ei], q;
        if (!we.bb) {
          we.bb = [1e18, 1e18, -1e18, -1e18];
          for (q = 0; q < we.p.length; q += 2) {
            we.bb[0] = Math.min(we.bb[0], we.p[q]); we.bb[2] = Math.max(we.bb[2], we.p[q]);
            we.bb[1] = Math.min(we.bb[1], we.p[q + 1]); we.bb[3] = Math.max(we.bb[3], we.p[q + 1]);
          }
        }
        if (we.bb[2] < x0 - m || we.bb[0] > x1 + m || we.bb[3] < y0 - m || we.bb[1] > y1 + m) continue;
        var wsc = [];
        for (q = 0; q < we.p.length; q += 2) wsc.push([v.tx + we.p[q] * v.s, v.ty + we.p[q + 1] * v.s]);
        // the right side going from a to b, the other side; both sides of a road: the middle
        var both = (dF || !we.reqF) && (dB || !we.reqB);
        if (both) offLine(c, wsc, 0);
        else { if (dF) offLine(c, wsc, off); if (dB) offLine(c, wsc, -off); }
        any = true;
      }
    }
    if (any) { c.lineWidth = 5.4; c.strokeStyle = 'rgba(0,0,0,.45)'; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#4ade80'; c.stroke(); }
    // road sides to do
    c.beginPath(); any = false;
    for (i = 0; i < st.length; i++) { sp = st[i]; if (sp.kind === 0 && !isDone(sp, i) && vis(sp)) { trace(sp.i0, sp.i1, so(sp)); any = true; } }
    if (any) {
      if (navMode) { c.globalAlpha = 0.55; c.lineWidth = 2.2; c.strokeStyle = '#22d3ee'; c.stroke(); c.globalAlpha = 1; }
      else { c.lineWidth = 5.6; c.strokeStyle = 'rgba(0,0,0,.5)'; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#22d3ee'; c.stroke(); }
    }
    // arrows on the sides to do (planning)
    if (!navMode && v.s >= 0.45) {
      c.beginPath(); any = false;
      for (i = 0; i < st.length; i++) {
        sp = st[i];
        if (sp.kind !== 0 || isDone(sp, i) || !vis(sp)) continue;
        var carry = 30, so0 = so(sp);
        for (var j = sp.i0 + 1; j <= sp.i1; j++) {
          var ax0 = v.tx + R.x[j - 1] * v.s, ay0 = v.ty + R.y[j - 1] * v.s, ax1 = v.tx + R.x[j] * v.s, ay1 = v.ty + R.y[j] * v.s;
          var dx = ax1 - ax0, dy = ay1 - ay0, L = Math.sqrt(dx * dx + dy * dy);
          if (L < 0.01) continue;
          var ux = dx / L, uy = dy / L, nx = -uy * so0, ny = ux * so0;
          while (carry <= L) {
            var px = ax0 + ux * carry + nx, py = ay0 + uy * carry + ny;
            c.moveTo(px - ux * 3.2 - uy * 2.6, py - uy * 3.2 + ux * 2.6); c.lineTo(px + ux * 1.6, py + uy * 1.6); c.lineTo(px - ux * 3.2 + uy * 2.6, py - uy * 3.2 - ux * 2.6);
            any = true;
            carry += 64;
          }
          carry -= L;
        }
      }
      if (any) { c.lineWidth = 1.7; c.strokeStyle = '#05303a'; c.stroke(); }
    }
    if (navMode) {
      // the way ahead: from here through the next turn
      var ahead = rangePts(N.prog, aheadEnd);
      if (ahead.length > 1) {
        c.beginPath(); polyline(ahead);
        c.lineWidth = 12; c.strokeStyle = 'rgba(0,0,0,.55)'; c.stroke();
        c.lineWidth = 8; c.strokeStyle = '#22d3ee'; c.stroke();
        c.beginPath(); chevrons(ahead, 34, 4.2);
        c.lineWidth = 2.4; c.strokeStyle = '#06323d'; c.stroke();
      }
      // the next turn: a big white arrow through the corner; the turn after it: a smaller one
      var turnArrow = function (t, k) {
        if (!t || t.type === 'END' || t.s > aheadEnd + 1) return;
        var isU = t.type === 'U' || t.type === 'UD' || t.type === 'UC' || t.type === 'UB';
        var arr = rangePts(Math.max(N.prog, t.s - (isU ? 12 : 16) * k), Math.min(R.total, t.s + (isU ? 12 : 18) * k), isU ? 9 * k : 0);
        if (arr.length < 2) return;
        var e1 = arr[arr.length - 1], e0 = arr[arr.length - 2];
        for (var q = arr.length - 2; q >= 0; q--) { e0 = arr[q]; if (Math.abs(e1[0] - e0[0]) + Math.abs(e1[1] - e0[1]) > 2) break; }
        var hx = e1[0] - e0[0], hy = e1[1] - e0[1], hl = Math.sqrt(hx * hx + hy * hy) || 1, hw = 11 * k;
        hx /= hl; hy /= hl;
        var tip = [e1[0] + hx * 9 * k, e1[1] + hy * 9 * k];
        c.beginPath(); polyline(arr);
        c.lineWidth = 13 * k; c.strokeStyle = 'rgba(0,0,0,.6)'; c.stroke();
        c.beginPath(); c.moveTo(tip[0], tip[1]); c.lineTo(e1[0] - hy * hw, e1[1] + hx * hw); c.lineTo(e1[0] + hy * hw, e1[1] - hx * hw); c.closePath();
        c.lineWidth = 4 * k; c.strokeStyle = 'rgba(0,0,0,.6)'; c.stroke();
        c.beginPath(); polyline(arr);
        c.lineWidth = 7 * k; c.strokeStyle = '#fff'; c.stroke();
        c.beginPath(); c.moveTo(tip[0], tip[1]); c.lineTo(e1[0] - hy * hw, e1[1] + hx * hw); c.lineTo(e1[0] + hy * hw, e1[1] - hx * hw); c.closePath();
        c.fillStyle = '#fff'; c.fill();
      };
      turnArrow(tn2, 0.72);
      turnArrow(tn, 1);
    }
    // from the user to the start of the route
    if (N && N.approach && S.fix) {
      var up = hereW();
      c.beginPath(); c.moveTo(v.tx + up[0] * v.s, v.ty + up[1] * v.s); c.lineTo(v.tx + R.x[0] * v.s, v.ty + R.y[0] * v.s);
      c.setLineDash([3, 6]); c.lineWidth = 2.6; c.strokeStyle = '#fff'; c.stroke(); c.setLineDash([]);
      c.beginPath(); c.arc(v.tx + R.x[0] * v.s, v.ty + R.y[0] * v.s, 6, 0, Math.PI * 2); c.fillStyle = '#fff'; c.fill();
    }
    // the end of the route (with a 目的地: its red flag instead)
    if (RP.endPt && !RP.goal) {
      var gx = v.tx + RP.endPt[0] * v.s, gy = v.ty + RP.endPt[1] * v.s;
      c.beginPath(); c.arc(gx, gy, 8.5, 0, Math.PI * 2); c.fillStyle = '#fff'; c.fill();
      c.lineWidth = 3; c.strokeStyle = '#22d3ee'; c.stroke();
      c.beginPath(); c.moveTo(gx - 2.5, gy + 4.5); c.lineTo(gx - 2.5, gy - 4.5); c.lineTo(gx + 4, gy - 2.5); c.lineTo(gx - 2.5, gy - 0.5);
      c.lineWidth = 1.8; c.strokeStyle = '#0b3b45'; c.stroke();
    }
    c.restore();
    startMark();
  }

  /* ---------- 手で入力：通った道を指でなぞって記録にする ---------- */
  var HAND = null, handAskT = 0;
  function handColor() { return PAL[sget('cidx', 0) % PAL.length]; }
  function drawHandDraft(c, map) {
    if (HAND.kind === 'skip') {
      // roads to take out of the route: pink, on the middle of the road
      if (HAND.view.length) {
        c.beginPath();
        HAND.view.forEach(function (g) { offLine(c, g.w.map(function (q) { return map(q[0], q[1]); }), 0); });
        c.lineJoin = 'round'; c.lineCap = 'round';
        c.lineWidth = 11; c.strokeStyle = 'rgba(0,0,0,.55)'; c.stroke();
        c.lineWidth = 7; c.strokeStyle = '#f472b6'; c.stroke();
      }
    } else if (HAND.view.length) drawHand(c, HAND.view, handColor(), map, 1);
    var p = HAND.cur;
    if (p && p.length >= 4) {
      c.beginPath();
      for (var j = 0; j < p.length; j += 2) { var q = map(p[j], p[j + 1]); if (j) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }
      c.lineJoin = 'round'; c.lineCap = 'round';
      c.lineWidth = 7; c.strokeStyle = 'rgba(0,0,0,.45)'; c.stroke();
      c.lineWidth = 3.5; c.strokeStyle = '#fff'; c.stroke();
    }
  }
  function handSaveDraft() {
    if (!HAND) return;
    if (!HAND.strokes.length) { sdel('handdraft'); return; }
    sset('handdraft', { v: 1, gd: GRAPH ? GRAPH.date : '', date: HAND.date, s: HAND.strokes });
  }
  function handClean(list) {
    var E = GRAPH ? GRAPH.E : 0;
    if (!Array.isArray(list)) return [];
    return list.map(function (st) {
      return (Array.isArray(st) ? st : []).map(function (w) {
        return (Array.isArray(w) ? w : []).filter(function (m) {
          return m && typeof m.e === 'number' && m.e >= 0 && m.e < E && isFinite(m.d0) && isFinite(m.d1);
        });
      }).filter(function (w) { return w.length; });
    }).filter(function (st) { return st.length; });
  }
  function handUpdate(noSave) {
    var walks = [];
    HAND.strokes.forEach(function (st) { st.forEach(function (w) { walks.push(w); }); });
    HAND.pieces = GRAPH && walks.length ? RT.tracePieces(GRAPH, walks, 0.5) : [];
    HAND.len = 0;
    HAND.view = HAND.pieces.map(function (pc) {
      HAND.len += pc.len * (HAND.kind === 'skip' ? 1 : pc.n);
      var w = [];
      for (var j = 0; j < pc.p.length; j += 2) w.push([pc.p[j], pc.p[j + 1]]);
      return { n: pc.n, w: w };
    });
    if (!noSave && HAND.kind !== 'skip') handSaveDraft();
    handRender(); draw();
  }
  function handRender() {
    if (!S.hand || !HAND) return;
    var n = HAND.strokes.length;
    if (HAND.kind === 'skip') {
      elBanner.innerHTML =
        '<div><b>道を外す</b>　' + (n ? 'なぞった道 <b>' + fmtDist(HAND.len) + '</b>' : 'ルートから外す道を指でなぞってください') + '</div>' +
        '<div class="izm-sub">なぞった道は両側とも配らず、ルートを作り直します。地図は2本指で動かします</div>' +
        '<div class="izm-row izm-hand-row">' +
        '<button type="button" class="izm-btn" data-act="hundo"' + (n ? '' : ' disabled') + '>1つ戻す</button>' +
        '<button type="button" class="izm-btn" data-act="hcancel">やめる</button>' +
        '<button type="button" class="izm-btn izm-pri" data-act="hsave"' + (n ? '' : ' disabled') + '>外す</button></div>';
      elBanner.hidden = false;
      return;
    }
    var msg = !GRAPH ? (graphFailed ? '道路のデータを読み込めませんでした' : '道路のデータを読み込み中…') : n ? 'なぞった道 <b>' + fmtDist(HAND.len) + '</b>' : '通った道を指でなぞってください';
    elBanner.innerHTML =
      '<div><b>手で入力</b>　' + msg + '</div>' +
      '<div class="izm-sub">1回なぞった道は線1本（なぞった向きの右側）、2回なぞった道は線2本（両側）。地図は2本指で動かします</div>' +
      '<div class="izm-row izm-hand-row"><input type="date" class="izm-hand-date" value="' + esc(HAND.date) + '" max="' + ymdToday() + '" aria-label="通った日">' +
      '<button type="button" class="izm-btn" data-act="hundo"' + (n ? '' : ' disabled') + '>1つ戻す</button>' +
      '<button type="button" class="izm-btn" data-act="hcancel">やめる</button>' +
      '<button type="button" class="izm-btn izm-pri" data-act="hsave"' + (n ? '' : ' disabled') + '>保存</button></div>';
    elBanner.hidden = false;
    var di = elBanner.querySelector('.izm-hand-date');
    if (di) di.addEventListener('change', function () { if (ymdStart(di.value)) { HAND.date = di.value; handSaveDraft(); } });
  }
  function handOpen() {
    if (!ready) return;
    if (S.nav) { toast('案内中は手で入力できません。案内を終えてから使ってください', 4000); return; }
    closeMemoMode();
    if (S.corrMode) closeCorr();
    if (S.sheet) closeSheet();
    var sv = sget('handdraft', null);
    S.hand = true; S.follow = false; S.selPin = -1;
    HAND = { date: sv && ymdStart(sv.date) ? sv.date : ymdToday(), strokes: [], pieces: [], view: [], len: 0, cur: null };
    handRender(); updateStatus(); updateButtons(); draw();
    loadGraph(function (ok) {
      if (!S.hand || !HAND) return;
      if (ok && sv && Array.isArray(sv.s) && sv.s.length) {
        if (sv.gd === GRAPH.date) { HAND.strokes = handClean(sv.s); if (HAND.strokes.length) toast('前回の入力の続きです', 2500); }
        else { sdel('handdraft'); toast('道路のデータが新しくなったため、前回の入力は消しました', 4500); }
      }
      handUpdate(true);
    });
  }
  function handClose() {
    S.hand = false; HAND = null;
    clearTimeout(handAskT); handAskT = 0;
    elBanner.hidden = true; elBanner.innerHTML = '';
    updateStatus(); updateButtons();
    if (S.rt) rtRender();
    draw();
  }
  function handCancel(b) {
    if (HAND && HAND.kind === 'skip') { handClose(); return; }
    if (!HAND || !HAND.strokes.length || handAskT) { sdel('handdraft'); handClose(); return; }
    b.textContent = '入力を消す？'; b.classList.add('izm-ask');
    handAskT = setTimeout(function () { handAskT = 0; handRender(); }, 3500);
  }
  function handSave() {
    if (HAND && HAND.kind === 'skip') { skipApply(); return; }
    if (!HAND || !HAND.pieces.length) return;
    var segs = [], dist = 0;
    HAND.pieces.forEach(function (pc) {
      var ll = [], k;
      for (var j = 0; j < pc.p.length; j += 2) {
        var q = toLL(pc.p[j], pc.p[j + 1]), last = ll[ll.length - 1];
        if (!last || last[0] !== q[0] || last[1] !== q[1]) ll.push([q[0], q[1], 0, 0]);
      }
      if (ll.length < 2) return;
      for (k = 1; k < ll.length; k++) dist += hav(ll[k - 1][0], ll[k - 1][1], ll[k][0], ll[k][1]) * pc.n;
      segs.push(ll);
      if (pc.n >= 2) segs.push(ll.slice().reverse().map(function (p) { return p.slice(); }));
    });
    if (!segs.length) return;
    var now = Date.now(), start = HAND.date === ymdToday() ? now : ymdStart(HAND.date) + 12 * 3600000, ci = sget('cidx', 0), id = 'h' + now;
    while (findRoute(id)) id += 'x';
    var r = { v: 1, id: id, hand: 1, start: start, end: start, dist: Math.round(dist), segs: segs, c: ci % PAL.length };
    sset('cidx', ci + 1);
    var i = 0;
    while (i < S.routes.length && S.routes[i].start > start) i++;
    S.routes.splice(i, 0, r);
    S.shown[r.id] = true;
    var ok = sset('routes', S.routes);
    sset('shown', S.shown);
    sdel('handdraft');
    handClose();
    renderList();
    if (S.rt && GRAPH && !S.nav) { rtRebuild(); rtRender(); }
    if (ok) toast('手で入力した記録を保存しました（なぞった道 ' + fmtDist(r.dist) + '）');
    else toast('保存領域がいっぱいのため、ブラウザに保存できませんでした。記録一覧から画像かGPXで書き出してください', 7000);
    draw();
  }
  function handStrokeStart(p) {
    var v = S.view;
    p = unturn(p);
    HAND.cur = [(p.x - v.tx) / v.s, (p.y - v.ty) / v.s];
    HAND.t0 = Date.now();
  }
  function handStrokeMove(p) {
    var v = S.view, c = HAND.cur;
    if (!c) return;
    p = unturn(p);
    var x = (p.x - v.tx) / v.s, y = (p.y - v.ty) / v.s;
    if (Math.abs(x - c[c.length - 2]) * v.s + Math.abs(y - c[c.length - 1]) * v.s < 2) return;
    c.push(x, y);
    draw();
  }
  function handStrokeLen() {
    var c = HAND && HAND.cur, L = 0;
    if (!c) return 0;
    for (var j = 2; j < c.length; j += 2) L += Math.sqrt((c[j] - c[j - 2]) * (c[j] - c[j - 2]) + (c[j + 1] - c[j - 1]) * (c[j + 1] - c[j - 1]));
    return L * S.view.s;
  }
  /* a second finger while drawing: a long line is kept, a short one was the start of moving the map */
  function handStrokeCut() {
    if (!HAND || !HAND.cur) return;
    if (handStrokeLen() >= 60 && Date.now() - HAND.t0 >= 300) handStrokeEnd(); else { HAND.cur = null; draw(); }
  }
  function handStrokeEnd() {
    if (!HAND) return;
    var pts = HAND.cur, px = handStrokeLen();
    HAND.cur = null;
    if (!pts || pts.length < 4 || px < 10) { draw(); return; }
    if (!GRAPH) { toast(graphFailed ? '道路のデータを読み込めなかったため、なぞった線を道に合わせられません' : '道路のデータを読み込み中です。読み込めてから、もう一度なぞってください', 4000); draw(); return; }
    var mpu = GRAPH.mpu, sc = S.view.s;
    function cl(x, a, b) { return Math.max(a, Math.min(b, x)); }
    var o = { tol: cl(30 / sc, 20 / mpu, 80 / mpu), step: cl(8 / sc, 3 / mpu, 20 / mpu), spur: cl(12 / sc, 4 / mpu, 25 / mpu), snap: cl(20 / sc, 6 / mpu, 40 / mpu) };
    var walks = RT.snapTrace(GRAPH, pts, o);
    if (!walks.length) { toast('なぞった所の近くに道路が見つかりませんでした'); draw(); return; }
    HAND.strokes.push(walks);
    handUpdate();
  }
  function handAct(act, b) {
    if (act === 'hand') { handOpen(); return true; }
    if (act === 'rtskip') { skipOpen(); return true; }
    if (act === 'rtunskip') { skipClear(); return true; }
    if (act === 'rtwatch') { watchToggle(); return true; }
    if (!S.hand) return false;
    switch (act) {
      case 'hundo': if (HAND && HAND.strokes.length) { HAND.strokes.pop(); handUpdate(); } return true;
      case 'hsave': handSave(); return true;
      case 'hcancel': handCancel(b); return true;
      case 'fix': case 'list': case 'memo': case 'route':
        toast(HAND && HAND.kind === 'skip' ? '道を外している途中です。「外す」か「やめる」を押してから使ってください' : '手で入力中です。「保存」か「やめる」を押してから使ってください', 3500);
        return true;
    }
    return false;
  }

  /* ---------- 時計に表示：次の曲がり角を、iPhone の「再生中」の表示（Apple Watch の「再生中」）に出す ----------
     A web page cannot send notifications to the watch while it is open on the phone; the watch does show what the
     phone is playing. A silent sound is played and its title is the next turn ("30 m 右"), its picture an arrow. */
  var WATCH = { on: !!sget('watch', false), audio: null, url: '', key: '' };
  function silentWav() {
    var n = 8000, buf = new ArrayBuffer(44 + n), d = new DataView(buf), i;
    function str(o, t) { for (var k = 0; k < t.length; k++) d.setUint8(o + k, t.charCodeAt(k)); }
    str(0, 'RIFF'); d.setUint32(4, 36 + n, true); str(8, 'WAVE'); str(12, 'fmt ');
    d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true);
    d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); str(36, 'data'); d.setUint32(40, n, true);
    for (i = 0; i < n; i++) d.setUint8(44 + i, 128);
    return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  }
  /* must be called inside a tap (the iPhone plays sound only after one) */
  function watchKick() {
    if (!WATCH.on || !S.nav) return;
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') { toast('このブラウザでは時計に表示できません', 3500); return; }
    try {
      if (!WATCH.audio) {
        WATCH.audio = new Audio(silentWav());
        WATCH.audio.loop = true;
        WATCH.audio.setAttribute('playsinline', '');
        var keep = function () { if (WATCH.on && S.nav && WATCH.audio) WATCH.audio.play().catch(function () {}); };
        ['play', 'pause', 'stop'].forEach(function (a) { try { navigator.mediaSession.setActionHandler(a, keep); } catch (e) {} });
      }
      var pr = WATCH.audio.play();
      if (pr && pr.catch) pr.catch(function () { toast('時計に出すには「時計に表示」を押してください', 4000); });
      WATCH.key = '';
      watchUpdate();
    } catch (e) {}
  }
  function watchStop() {
    if (WATCH.audio) { try { WATCH.audio.pause(); } catch (e) {} }
    if ('mediaSession' in navigator) { try { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none'; } catch (e) {} }
    WATCH.key = '';
  }
  function watchToggle() {
    // on, but the sound was stopped (the page was opened again): start it again
    if (WATCH.on && S.nav && (!WATCH.audio || WATCH.audio.paused)) { watchKick(); rtRenderNav(); return; }
    WATCH.on = !WATCH.on;
    sset('watch', WATCH.on);
    if (WATCH.on) {
      watchKick();
      toast('次の曲がり角を、iPhoneとApple Watchの「再生中」に出します。音楽を聴いているときは、音楽が止まります', 6000);
    } else { watchStop(); toast('時計への表示をやめました', 2500); }
    rtRenderNav();
  }
  var WATCH_ARROW = { R: '→', L: '←', SR: '↗', SL: '↖', BR: '↪', BL: '↩', U: '↩', UD: '↩', UC: '↩', UB: '↩', END: '◎', S: '↑' };
  function watchDist(m) { return m < 1000 ? Math.max(0, Math.round(m / 10) * 10) + ' m' : (m / 1000).toFixed(1) + ' km'; }
  function watchPicture(type, dist) {
    var c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = c.height = 300;
    x.fillStyle = '#0b1220'; x.fillRect(0, 0, 300, 300);
    x.fillStyle = '#22d3ee'; x.beginPath(); x.arc(150, 112, 92, 0, Math.PI * 2); x.fill();
    var p = TICON[type] || (type === 'UD' || type === 'UC' || type === 'UB' ? TICON.U : TICON.S), re = /d="([^"]+)"/g, m;
    x.save(); x.translate(150 - 66, 112 - 66); x.scale(5.5, 5.5);
    x.strokeStyle = '#06323d'; x.lineWidth = 2.6; x.lineCap = 'round'; x.lineJoin = 'round';
    while ((m = re.exec(p))) { try { x.stroke(new Path2D(m[1])); } catch (e) {} }
    x.restore();
    x.fillStyle = '#fff'; x.font = 'bold 62px -apple-system, "Hiragino Sans", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(dist, 150, 250);
    return c.toDataURL('image/png');
  }
  function watchUpdate() {
    var N = S.nav;
    if (!WATCH.on || !N || !WATCH.audio || !('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
    var title, artist = '', type = 'S', dist = '';
    if (N.arrived) { title = 'ゴールに着きました'; type = 'END'; }
    else if (N.approach || !RP.R) { dist = RP.R ? watchDist(N.appDist) : ''; title = RP.R ? '開始地点へ ' + dist : 'ルートを計算中'; }
    else {
      var t = navNextTurn();
      if (!t) return;
      type = t.type || 'S';
      dist = watchDist(t.s - N.prog);
      title = (WATCH_ARROW[type] || '') + ' ' + dist + ' ' + ((TURN[type] || ['', ''])[1] || '');
      for (var k = RP.T.indexOf(t) + 1; k < RP.T.length; k++) if (RP.T[k].type) {
        var t2 = RP.T[k];
        artist = '次：' + (WATCH_ARROW[t2.type] || '') + ' ' + ((TURN[t2.type] || ['', ''])[1] || '') + '（さらに' + watchDist(t2.s - t.s) + '）';
        break;
      }
    }
    var key = title + '|' + artist;
    if (key === WATCH.key) return;
    WATCH.key = key;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: title, artist: artist, album: '板橋区マップの案内',
        artwork: [{ src: watchPicture(type, dist), sizes: '300x300', type: 'image/png' }]
      });
      navigator.mediaSession.playbackState = 'playing';
    } catch (e) {}
  }

  /* ---------- 道を外す：ルートの道を指でなぞって、ルートから外す ---------- */
  function skipOpen() {
    if (!ready || !RP.W || !GRAPH) { toast('ルートを作ってから使ってください', 3000); return; }
    closeMemoMode();
    if (S.corrMode) closeCorr();
    if (S.sheet) closeSheet();
    S.hand = true; S.follow = false; S.selPin = -1;
    HAND = { kind: 'skip', strokes: [], pieces: [], view: [], len: 0, cur: null };
    handRender(); updateStatus(); updateButtons(); draw();
  }
  /* the roads of the route under the traced lines (half of the road or more) */
  function skipApply() {
    var W = RP.W, mpu = GRAPH.mpu, near = 5 / mpu, C = 20 / mpu, cells = {}, found = [], len = 0;
    if (!W || !HAND.pieces.length) { handClose(); return; }
    HAND.pieces.forEach(function (pc) {
      for (var j = 2; j < pc.p.length; j += 2) {
        var x0 = pc.p[j - 2], y0 = pc.p[j - 1], dx = pc.p[j] - x0, dy = pc.p[j + 1] - y0, L2 = dx * dx + dy * dy;
        if (!L2) continue;
        var seg = [x0, y0, dx, dy, L2];
        for (var gy = Math.floor((Math.min(y0, y0 + dy) - near) / C); gy <= Math.floor((Math.max(y0, y0 + dy) + near) / C); gy++)
          for (var gx = Math.floor((Math.min(x0, x0 + dx) - near) / C); gx <= Math.floor((Math.max(x0, x0 + dx) + near) / C); gx++)
            (cells[gx + ',' + gy] || (cells[gx + ',' + gy] = [])).push(seg);
      }
    });
    function hit(x, y) {
      var list = cells[Math.floor(x / C) + ',' + Math.floor(y / C)];
      if (!list) return false;
      for (var k = 0; k < list.length; k++) {
        var g = list[k], t = ((x - g[0]) * g[2] + (y - g[1]) * g[3]) / g[4];
        if (t < -0.02 || t > 1.02) continue;
        t = Math.max(0, Math.min(1, t));
        var ex = g[0] + g[2] * t - x, ey = g[1] + g[3] * t - y;
        if (ex * ex + ey * ey <= near * near) return true;
      }
      return false;
    }
    var have = {}, bx = [Infinity, Infinity, -Infinity, -Infinity];
    (RP.skip || []).forEach(function (i) { have[i] = 1; });
    HAND.pieces.forEach(function (pc) {
      for (var j = 0; j < pc.p.length; j += 2) {
        bx[0] = Math.min(bx[0], pc.p[j]); bx[1] = Math.min(bx[1], pc.p[j + 1]); bx[2] = Math.max(bx[2], pc.p[j]); bx[3] = Math.max(bx[3], pc.p[j + 1]);
      }
    });
    RT.edgesAround(W, bx[0] - near, bx[1] - near, bx[2] + near, bx[3] + near).forEach(function (ei) {
      var e = W.e[ei];
      if (have[ei]) return;
      var p = e.p, L = RT.plen(p), cnt = 0, got = 0;
      if (!L) return;
      var step = Math.min(3 / mpu, L / 3), next = step / 2, acc = 0;
      for (var j = 2; j < p.length; j += 2) {
        var x0 = p[j - 2], y0 = p[j - 1], dx = p[j] - x0, dy = p[j + 1] - y0, sl = Math.sqrt(dx * dx + dy * dy);
        if (!sl) continue;
        while (next <= acc + sl) { var t = (next - acc) / sl; cnt++; if (hit(x0 + dx * t, y0 + dy * t)) got++; next += step; }
        acc += sl;
      }
      if (cnt && got >= 0.5 * cnt) { found.push(ei); len += e.len; }
    });
    handClose();
    if (!found.length) { toast('なぞった所に、ルートの道がありませんでした', 3500); return; }
    RP.skip = (RP.skip || []).concat(found);
    skipReplan();
    toast('なぞった道 ' + fmtDist(len) + ' をルートから外しました', 3500);
  }
  function skipClear() {
    if (!RP.skip || !RP.skip.length) return;
    RP.skip = [];
    skipReplan();
    toast('外した道をルートに戻しました', 3000);
  }
  function skipReplan() {
    rtApplyWalked(RP.walked || []);
    rtRecount();
    if (S.nav) navReplan(true); else rtPlanFromHere(false);
    rtSave(); rtRender(); draw();
  }

  /* ---------- route list ---------- */
  function renderList() {
    var add = '<div class="izm-addrow"><button type="button" class="izm-btn" data-act="hand">' + ICON.hand + '<span>通った道を指でなぞって入力</span></button></div>' +
      '<div class="izm-addrow"><button type="button" class="izm-btn' + (S.pastSay ? ' izm-sel' : '') + '" data-act="pastsay"><span>過去に通った道の日付を音声で言う：' + (S.pastSay ? 'あり' : 'なし') + '</span></button></div>';
    if (!S.routes.length) { elList.innerHTML = add + '<div class="izm-empty">保存した記録はありません<br>書き出したGPXファイルがあれば、「GPXから復元」で記録とメモを戻せます</div>'; return; }
    var yr = new Date().getFullYear(), h = add;
    S.routes.forEach(function (r) {
      var on = !!S.shown[r.id], col = r.lim ? LIM_CSS : PAL[(r.c || 0) % PAL.length];
      var day = fmtDay(r.start, new Date(r.start).getFullYear() !== yr);
      var title = r.hand ? day + '（手で入力）' : day + ' ' + hhmm(r.start) + '〜' + hhmm(r.end || r.start);
      var sub = r.hand ? 'なぞった道 ' + fmtDist(r.dist || 0) : fmtDist(r.dist || 0) + '・' + fmtDurJa((r.end || r.start) - r.start) + (r.lim ? '・' + LIM_NAME : '');
      h += '<div class="izm-item" data-id="' + esc(r.id) + '">' +
        '<button type="button" class="izm-item-head" data-act="view"><span class="izm-sw" style="background:' + col + '"></span>' +
        '<span><span class="izm-ttl">' + esc(title) + '</span><br><span class="izm-sub">' + sub + '</span></span>' +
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
    x.fillText(r.hand ? '手で入力　なぞった道 ' + fmtDist(r.dist || 0) : hhmm(r.start) + '〜' + hhmm(r.end || r.start) + '　' + fmtDist(r.dist || 0) + '　' + fmtDurJa((r.end || r.start) - r.start) + (r.lim ? '　' + LIM_NAME : ''), 36, 102);
    return c;
  }
  function dataUrlToBlob(u) {
    var i = u.indexOf(','), bin = atob(u.slice(i + 1)), n = bin.length, a = new Uint8Array(n);
    for (var k = 0; k < n; k++) a[k] = bin.charCodeAt(k);
    return new Blob([a], { type: u.slice(5, u.indexOf(';')) });
  }
  function iso(ms) { return new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z'); }
  var GPX_NS = 'https://amefuto8855-max.github.io/itabashi-map/gpx/1';
  function routeName(r) { return AREA_NAME + ' ' + fmtDay(r.start, true) + ' ' + (r.hand ? '手で入力' : hhmm(r.start)) + (r.lim ? ' ' + LIM_NAME : ''); }
  function trkXml(r, out) {
    out.push('<trk><name>' + esc(routeName(r)) + '</name>');
    out.push('<extensions><izm:start>' + iso(r.start) + '</izm:start><izm:end>' + iso(r.end || r.start) + '</izm:end>' + (r.hand ? '<izm:kind>hand</izm:kind>' : r.lim ? '<izm:kind>house</izm:kind>' : '') + '</extensions>');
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
      '<name>' + esc(name || 'ピン') + '</name><desc>' + esc(m.text) + '</desc><type>memo</type>' +
      '<extensions><izm:id>' + esc(m.id) + '</izm:id><izm:updated>' + iso(m.u || m.t || Date.now()) + '</izm:updated>' +
      '<izm:color>' + memoColor(m.c).k + '</izm:color></extensions></wpt>');
  }
  function pinDatesXml(e, out) {
    var p = e._p, t = p ? (p.k >= 0 && KOUDAN && KOUDAN[p.k] ? koudanText(p)[0] : '総戸数 ' + p.n + '戸') : '';
    out.push('<wpt lat="' + e.lat.toFixed(6) + '" lon="' + e.lon.toFixed(6) + '"><name>' + esc('日付 ' + e.d[0]) + '</name><desc>' + esc((t ? t + '\n' : '') + e.d.join('\n')) + '</desc>' +
      '<type>pindate</type><extensions><izm:dates>' + e.d.join(' ') + '</izm:dates></extensions></wpt>');
  }
  function buildGpx(list, title, memos, dates) {
    var out = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<gpx version="1.1" creator="itabashi map" xmlns="http://www.topografix.com/GPX/1/1" xmlns:izm="' + GPX_NS + '">',
      '<metadata><name>' + esc(title) + '</name><time>' + iso(Date.now()) + '</time></metadata>'
    ];
    (memos || []).forEach(function (m) { wptXml(m, out); });
    (dates || []).forEach(function (e) { pinDatesXml(e, out); });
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
      if (extEl(w, 'dates')) continue;   // the dates of a pin
      var text = '', tags = ['desc', 'cmt', 'name'], idEl = extEl(w, 'id'), desc = firstTag(w, 'desc');
      // a pin without words written by this app: its <name> is not a memo
      if (!(idEl && desc && !cleanText(desc.textContent))) {
        for (var j = 0; j < tags.length && !text; j++) { var el = firstTag(w, tags[j]); if (el) text = cleanText(el.textContent); }
        if (!text) continue;
      }
      var t = gpxTime(firstTag(w, 'time')), u = extTime(w, 'updated'), colEl = extEl(w, 'color');
      var id = idEl ? String(idEl.textContent || '').trim() : '';
      if (t == null) t = now;
      out.push({ id: /^m[0-9a-z]{1,40}$/.test(id) ? id : '', lat: r6(la), lon: r6(lo), text: text, t: t, u: u != null ? u : t,
        c: memoColor(colEl ? String(colEl.textContent || '').trim() : '').k });
    }
    return out;
  }
  function parsePinDates(doc) {
    var list = doc.getElementsByTagName('wpt'), out = [];
    for (var i = 0; i < list.length; i++) {
      var el = extEl(list[i], 'dates');
      if (el) out.push({ lat: parseFloat(list[i].getAttribute('lat')), lon: parseFloat(list[i].getAttribute('lon')), d: String(el.textContent || '').trim().split(/\s+/) });
    }
    return cleanPinDates(out);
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
      var kind = extEl(g.el, 'kind'), rec = { v: 1, id: 'r' + start, start: start, end: Math.max(end, start), dist: dist, segs: segs };
      if (kind && String(kind.textContent || '').trim() === 'hand') { rec.hand = 1; rec.id = 'h' + start; rec.dist = Math.round(dist); }
      if (kind && String(kind.textContent || '').trim() === 'house') rec.lim = 1;
      out.push(rec);
    });
    return { routes: out, memos: parseWpts(doc), dates: parsePinDates(doc) };
  }
  function sameMemo(a, b) {
    if (b.id && a.id === b.id) return true;
    return Math.abs(a.lat - b.lat) < 2e-6 && Math.abs(a.lon - b.lon) < 2e-6 && a.text === b.text &&
      (!!a.text || memoColor(a.c).k === memoColor(b.c).k);   // pins without words: the color tells them apart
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
    var added = 0, dup = 0, bad = 0, madded = 0, mdup = 0, dadded = 0, ddup = 0, pending = list.length;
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
      if (!res || (!res.routes.length && !res.memos.length && !res.dates.length)) { bad++; return; }
      res.dates.forEach(function (e) {
        var p = G ? pinNear(e.lat, e.lon)[0] : null, o = p && pdOf(p);
        if (!o) S.pinDates.some(function (x) { if (x.lat === e.lat && x.lon === e.lon) { o = x; return true; } return false; });
        if (!o) { o = { lat: e.lat, lon: e.lon, d: [] }; S.pinDates.push(o); if (p) pdSet(p, o); }
        var n0 = o.d.length;
        o.d = sortDays(o.d.concat(e.d));
        dadded += o.d.length - n0; ddup += e.d.length - (o.d.length - n0);
      });
      res.memos.forEach(function (m) {
        for (var i = 0; i < S.memos.length; i++) if (sameMemo(S.memos[i], m)) { mdup++; return; }
        if (!m.id || findMemo(m.id)) m.id = newMemoId();
        S.memos.push(m);
        madded++;
      });
      res.routes.forEach(function (r) {
        for (var i = 0; i < S.routes.length; i++) if (sameRoute(S.routes[i], r)) { dup++; return; }
        while (findRoute(r.id)) r.id += 'x';
        if (!r.lim) {
          var ci = sget('cidx', 0);
          r.c = ci % PAL.length;
          sset('cidx', ci + 1);
        }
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
      if (dadded && !sset('pindates', S.pinDates)) saved = false;
      linkPinDates(); if (pdPin) pdFill();
      renderList(); draw();
      var msg = '', skip = dup + mdup + ddup;
      if (dadded) msg = [added ? '記録' + added + '件' : '', madded ? 'メモ' + madded + '件' : '', 'ピンの日付' + dadded + '件'].filter(Boolean).join('と') + 'を復元しました';
      else if (added && madded) msg = '記録' + added + '件とメモ' + madded + '件を復元しました';
      else if (added) msg = added + '件の記録を復元しました';
      else if (madded) msg = madded + '件のメモを復元しました';
      if (msg) { if (skip) msg += '（復元済みの' + skip + '件は飛ばしました）'; }
      else if (ddup) msg = 'どの' + [dup ? '記録' : '', mdup ? 'メモ' : '', 'ピンの日付'].filter(Boolean).join('も') + 'も復元済みです';
      else if (dup && mdup) msg = 'どの記録もメモも復元済みです';
      else if (mdup) msg = 'どのメモも復元済みです';
      else if (dup) msg = 'どの記録も復元済みです';
      else msg = 'GPXファイルを読み込めませんでした';
      if (bad && (added || dup || madded || mdup || dadded || ddup)) msg += '。読めないファイルが' + bad + '件ありました';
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
    if (!S.routes.length && !S.memos.length && !S.pinDates.length) { toast('保存した記録もメモもありません'); return; }
    var list = S.routes.slice().sort(function (a, b) { return a.start - b.start; });
    var memos = S.memos.slice().sort(function (a, b) { return (a.t || 0) - (b.t || 0); });
    saveFile(new Blob([buildGpx(list, AREA_NAME + ' 全記録', memos, S.pinDates)], { type: 'application/gpx+xml' }), '板橋区_全記録_' + fileStamp(Date.now()) + '.gpx');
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
    if (!/^bk/.test(act)) closeBk();
    if (handAct(act, b) || memoAct(act, b) || rtAct(act, b)) return;
    var item = b.closest('.izm-item'), r = item ? findRoute(item.getAttribute('data-id')) : null;
    switch (act) {
      case 'pickcopy': pickCopy(); break;
      case 'pickgoal': if (S.pick) rtGoalAt(S.pick.w); break;
      case 'pickclose': closePick(); break;
      case 'pdadd': pdAdd(); break;
      case 'pddel': pdDel(b.getAttribute('data-day')); break;
      case 'pdclose': pdClose(); break;
      case 'locate': onLocate(); break;
      case 'rec': if (S.rec) stopRec(); else askRec(); break;
      case 'recall': case 'reclim': elDialog.hidden = true; elDialog.innerHTML = ''; startRec(act === 'reclim'); break;
      case 'recno': elDialog.hidden = true; elDialog.innerHTML = ''; break;
      case 'fix': if (S.corrMode) closeCorr(); else openCorr(); break;
      case 'list': if (S.sheet) closeSheet(); else openSheet(); break;
      case 'closelist': closeSheet(); break;
      case 'pastsay':
        S.pastSay = !S.pastSay;
        sset('pastsay', S.pastSay);
        if (S.pastSay && S.rec) pastStart(); else if (S.pastSay) voiceReady();
        renderList();
        toast(S.pastSay ? '記録中に過去に通った道に重なると、通った日付を音声で言います' : '過去に通った道の日付を言わないようにしました', 2600);
        break;
      case 'full': if (S.fs) exitFs(); else enterFs(); break;
      case 'parks':
        S.parksOn = !S.parksOn; S.selPark = -1;
        sset('parks', S.parksOn);
        if (S.parksOn) loadParks(function (ok) { if (!ok) toast('公園のデータを読み込めませんでした', 3000); });
        updateButtons(); draw();
        toast(S.parksOn ? '公園に青いPのピンを表示しました' + (PARKS && !PARKS.length ? '（公園のデータがまだありません）' : '') : '公園のピンを隠しました', 1800);
        break;
      case 'pins':
        S.pinsOn = !S.pinsOn; S.selPin = -1; S.selK = -1;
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
      case 'lu':
        S.luOn = !S.luOn;
        sset('luon', S.luOn);
        if (S.luOn) loadLU(function () { draw(); });
        updateButtons(); draw();
        toast(S.luOn ? '住居を青、住居ではない所（公園・駐車場・駐輪場・店など）を赤で塗りました' + (S.view.s < LU_MIN_K ? '。拡大すると見えます' : '') : '住居の色を消しました', 2600);
        break;
      case 'zin': zoomAt(1.6, S.cw / 2, centerY()); break;
      case 'zout': zoomAt(1 / 1.6, S.cw / 2, centerY()); break;
      case 'bk': if (S.bk) closeBk(); else openBk(); break;
      case 'bkm': setBlackSec(-1); break;
      case 'bkp': setBlackSec(1); break;
      case 'bkoff':
        S.blackAuto = !S.blackAuto;
        sset('blackauto', S.blackAuto);
        blackShow(); blackArm();
        break;
      case 'bktilt':
        S.tilt = !S.tilt;
        sset('tilt', S.tilt);
        if (S.tilt && !S.oriOn) { S.oriAsked = false; enableOrientation(); }
        blackShow();
        break;
      case 'bkclose': closeBk(); break;
      case 'corrcancel': closeCorr(); break;
      case 'corrreset': resetCorr(); break;
      case 'roadfit': setRoadFit(); break;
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
  var ptrs = {}, nPtr = 0, gest = null, lastTap = null, lpT = 0;
  // a finger may wobble this much (px) while holding before the map starts to move (iPhone's own long press allows
  // 10 pt); a hold of LONG_MS without moving more is a long press: the route circle goes there
  var HOLD_SLOP = 12, LONG_MS = 1000;
  function lpClear() { if (lpT) { clearTimeout(lpT); lpT = 0; } }
  function local(e) { var b = cv.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
  function ptrList() { var a = []; for (var k in ptrs) a.push(ptrs[k]); return a; }
  function beginGesture() {
    var a = ptrList(), v = S.view;
    if (a.length >= 2) {
      var p = a[0], q2 = a[1], um = unturn({ x: (p.x + q2.x) / 2, y: (p.y + q2.y) / 2 });
      gest = { type: 'pinch', d0: Math.max(10, Math.hypot(p.x - q2.x, p.y - q2.y)), mx: um.x, my: um.y, s0: v.s, tx0: v.tx, ty0: v.ty, moved: true };
    } else if (a.length === 1) {
      gest = { type: 'pan', sx: a[0].x, sy: a[0].y, tx0: v.tx, ty0: v.ty, moved: gest ? gest.moved : false, t0: Date.now() };
    } else gest = null;
  }
  cv.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    blackCancel();
    try { cv.setPointerCapture(e.pointerId); } catch (er) {}
    if (!ptrs[e.pointerId]) nPtr++;
    ptrs[e.pointerId] = local(e);
    if (nPtr === 1) gest = null;
    S.lastGesture = Date.now();
    lpClear();
    // typing a record by hand: one finger draws (a mouse with shift / option moves the map)
    if (S.hand && HAND && ready && nPtr === 1 && !(e.pointerType === 'mouse' && (e.shiftKey || e.altKey))) {
      gest = { type: 'draw', moved: true, t0: Date.now() };
      if (S.follow) { S.follow = false; updateButtons(); }
      handStrokeStart(ptrs[e.pointerId]);
      return;
    }
    if (gest && gest.type === 'draw') handStrokeCut();
    beginGesture();
    if (nPtr === 1 && ready && !S.memoMode && !S.corrMode && !S.hand) {
      var lp = ptrs[e.pointerId];
      lpT = setTimeout(function () {
        lpT = 0;
        if (!gest || gest.type !== 'pan' || gest.moved || nPtr !== 1) return;
        gest.moved = true; gest.held = true;   // the map does not follow the finger after a long press
        if (navigator.vibrate) { try { navigator.vibrate(30); } catch (er) {} }
        var ul = unturn(lp), lw = [(ul.x - S.view.tx) / S.view.s, (ul.y - S.view.ty) / S.view.s];
        showPick([Math.round(lw[0] * 10) / 10, Math.round(lw[1] * 10) / 10]);
        rtPlaceAt(lw);
      }, LONG_MS);
    }
  });
  cv.addEventListener('pointermove', function (e) {
    if (!ptrs[e.pointerId] || !gest || !ready) return;
    ptrs[e.pointerId] = local(e);
    if (gest.type === 'draw') { if (nPtr === 1 && HAND) handStrokeMove(ptrs[e.pointerId]); return; }
    var v = S.view, a = ptrList();
    if (gest.type === 'pan' && a.length === 1) {
      var dx = a[0].x - gest.sx, dy = a[0].y - gest.sy;
      var far = Math.sqrt(dx * dx + dy * dy) > HOLD_SLOP;
      if (!gest.moved && far) { lpClear(); gest.moved = true; if (S.follow) { S.follow = false; updateButtons(); } }
      if (gest.moved && !gest.held) {
        var cs = Math.cos(ROT), sn = Math.sin(ROT);
        v.tx = gest.tx0 + dx * cs - dy * sn; v.ty = gest.ty0 + dx * sn + dy * cs; v.touched = true; clampView(); draw();
      }
    } else if (gest.type === 'pinch' && a.length >= 2) {
      var d = Math.max(10, Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y));
      var um2 = unturn({ x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 }), mx = um2.x, my = um2.y;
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
    lpClear();
    var p = local(e), g = gest;
    delete ptrs[e.pointerId]; nPtr = Math.max(0, nPtr - 1);
    if (nPtr === 0) {
      if (g && g.type === 'draw') { if (e.type === 'pointerup') handStrokeEnd(); else if (HAND) { HAND.cur = null; draw(); } }
      else if (g && g.type === 'pan' && !g.moved && e.type === 'pointerup' && Date.now() - g.t0 < 500) onTap(p);
      gest = null;
    } else beginGesture();
  }
  cv.addEventListener('pointerup', endPointer);
  cv.addEventListener('pointercancel', endPointer);
  function onTap(p) {
    if (!ready) return;
    if (S.pick) { closePick(); lastTap = null; return; }
    if (S.bk) { closeBk(); lastTap = null; return; }
    var u = unturn(p);
    if (S.memoMode) {
      lastTap = null; ghostUntil = Date.now() + 600;
      openMemoNew((u.x - S.view.tx) / S.view.s, (u.y - S.view.ty) / S.view.s, false);
      return;
    }
    if (S.corrMode) { lastTap = null; applyCorr(u); return; }
    var mh = pickMemo(p);
    if (mh) { lastTap = null; ghostUntil = Date.now() + 600; openMemoView(mh); return; }
    var shut = false;   // the tap closed a label
    if (S.pinsOn) {
      var kh = pickKoudan(p);
      if (kh >= 0) { S.selK = kh === S.selK ? -1 : kh; S.selPin = -1; S.selPark = -1; lastTap = null; draw(); return; }
      if (S.selK >= 0) { S.selK = -1; shut = true; draw(); }
      var hit = pickPin(p);
      if (hit >= 0) { S.selPin = hit === S.selPin ? -1 : hit; S.selPark = -1; lastTap = null; draw(); return; }
      if (S.selPin >= 0) { S.selPin = -1; shut = true; draw(); }
    }
    if (S.parksOn && PARKS) {
      var ph = pickPark(p);
      if (ph >= 0) { S.selPark = ph === S.selPark ? -1 : ph; lastTap = null; draw(); return; }
      if (S.selPark >= 0) { S.selPark = -1; shut = true; draw(); }
    }
    var now = Date.now();
    blackCancel();
    if (lastTap && now - lastTap.t < 330 && Math.hypot(p.x - lastTap.x, p.y - lastTap.y) < 32) {
      lastTap = null;
      zoomAt(2, u.x, u.y);
    } else {
      lastTap = { t: now, x: p.x, y: p.y };
      if (S.rec && !shut && !S.hand) blackT = setTimeout(blackOn, 340);
    }
  }
  cv.addEventListener('wheel', function (e) {
    if (!ready) return;
    var mod = e.ctrlKey || e.metaKey;
    if (!S.fs && !mod) {
      if (!S.wheelHinted) { S.wheelHinted = true; toast('⌘またはCtrlを押しながらスクロールすると拡大・縮小します（全画面ではそのままスクロール）', 4500); }
      return;
    }
    e.preventDefault();
    var p = unturn(local(e)), dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    var k = Math.abs(dy) >= 40 ? (dy < 0 ? 1.25 : 0.8) : Math.exp(-dy * 0.01);
    zoomAt(k, p.x, p.y);
  }, { passive: false });
  root.addEventListener('gesturestart', function (e) { e.preventDefault(); });
  root.addEventListener('contextmenu', function (e) { if (e.target === cv) e.preventDefault(); });

  /* ---------- lifecycle ---------- */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { saveCurrent(); if (RP.restored) rtSave(); }
    else {
      // words cut off when the app went away can block the ones after them
      if ((S.rec || S.nav) && window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) {} }
      if (S.gpsOn) watchGPS();
      if (S.rec || S.nav) requestWake();
      touched(); blackArm();
      tiltUp = null; tiltHi = 0; tiltBack = true;   // back in the app: judged anew
      updateStatus(); draw();
    }
  });
  window.addEventListener('pagehide', saveCurrent);
  window.addEventListener('pagehide', function () { if (RP.restored) rtSave(); });
  window.addEventListener('storage', function (e) {
    if (e.key === null || e.key === KP + 'pindates') { loadPinDates(); if (pdPin) pdFill(); draw(); }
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
    linkPinDates();
    buildLegend();
    tilesIn(TZ_BASE, OB[0], OB[1], OB[2], OB[3]).forEach(function (t) { loadTile(t[0], t[1], t[2]); });
    ready = true;
    if (S.roadsOn) loadRoads();
    if (S.luOn) loadLU(function () { draw(); });
    if (S.parksOn) loadParks();
    loadKoudan();
    loadApts();
    refreshPlace();
    resize(true);
    updateStatus();
    updateButtons();
    if (S.fix) onPos({ coords: { latitude: S.fix.lat, longitude: S.fix.lon, accuracy: S.fix.acc } });
    var rsv = sget('rtward', null);
    if (rsv && rsv.nav) {
      S.rt = true;
      updateStatus(); updateButtons();
      rtEnsure(function (wasNav) {
        if (wasNav) toast('前回は案内の途中でした。「案内開始」を押すと、配った道の続きから案内します', 6000);
      });
    }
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
