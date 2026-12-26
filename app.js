
(function () {
  "use strict";
  var P = "itbM";
  var root = document.getElementById(P);
  if (!root || root.getAttribute("data-ready")) { return; }
  root.setAttribute("data-ready", "1");
  var BASE = root.getAttribute("data-base") || (document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/[^\/]*$/, "") : "");
  var ICONS = {"help": "<circle cx=\"12\" cy=\"12\" r=\"9.2\"/><path d=\"M9.2 9.5a2.8 2.8 0 1 1 4.4 2.3c-1 .7-1.6 1.2-1.6 2.3\"/><path d=\"M12 17v.01\"/>", "torii": "<path d=\"M3.5 6.2c3.2.9 13.8.9 17 0M5.2 9.6h13.6M7.4 6.9v13.6M16.6 6.9v13.6M12 9.6V7.2\"/>", "monument": "<path d=\"M8.6 20.5V8.2L12 4.6l3.4 3.6v12.3M6 20.5h12M10.6 11.2h2.8M10.6 14.4h2.8\"/>", "tower": "<path d=\"M12 3v2.6M12 5.6 8.2 20.5M12 5.6l3.8 14.9M9.6 15h4.8M10.6 10.2h2.8M6.5 20.5h11\"/>", "ferris": "<circle cx=\"12\" cy=\"9.5\" r=\"6\"/><path d=\"M12 3.5v12M6 9.5h12M7.8 5.3l8.4 8.4M16.2 5.3l-8.4 8.4M9.2 20.5 12 9.5l2.8 11M7.2 20.5h9.6\"/>", "tree": "<circle cx=\"12\" cy=\"9\" r=\"5.5\"/><path d=\"M12 14.5V21M8.5 21h7\"/>", "dumbbell": "<path d=\"M7 7v10M4 9.5v5M17 7v10M20 9.5v5M7 12h10\"/>", "book": "<path d=\"M12 6.5C10 5 7 4.6 4 5v13c3-.4 6 0 8 1.5 2-1.5 5-1.9 8-1.5V5c-3-.4-6 0-8 1.5zM12 6.5v13\"/>", "balloon": "<path d=\"M12 3.5c2.9 0 5 2.2 5 5 0 3.3-2.7 6-5 6s-5-2.7-5-6c0-2.8 2.1-5 5-5z\"/><path d=\"M12 14.5l-.9 1.6h1.8zM12 16.1c0 1.6 1.4 2.4 0 4.4\"/>", "museum": "<path d=\"M3.5 9 12 4.5 20.5 9M5.5 9.5v8M9.8 9.5v8M14.2 9.5v8M18.5 9.5v8M3.5 20h17\"/>", "paw": "<circle cx=\"8.3\" cy=\"7.6\" r=\"1.7\"/><circle cx=\"15.7\" cy=\"7.6\" r=\"1.7\"/><circle cx=\"5\" cy=\"12\" r=\"1.5\"/><circle cx=\"19\" cy=\"12\" r=\"1.5\"/><path d=\"M12 11.5c-2.8 0-4.8 3-4.8 5.1 0 1.5 1.3 2.2 2.6 1.7 1.5-.6 2.9-.6 4.4 0 1.3.5 2.6-.2 2.6-1.7 0-2.1-2-5.1-4.8-5.1z\"/>", "landmark": "<path d=\"M4 9.5c3-.5 5-2 8-5 3 3 5 4.5 8 5M6.5 9.5V19M17.5 9.5V19M4 19.5h16M9.5 14h5\"/>", "people": "<circle cx=\"9\" cy=\"8\" r=\"2.8\"/><circle cx=\"16.5\" cy=\"9\" r=\"2.2\"/><path d=\"M3.8 19c.6-3.4 2.6-5.3 5.2-5.3s4.6 1.9 5.2 5.3M14.6 14.1c2.4-.4 4.6 1.1 5.2 4.6\"/>", "bubble": "<path d=\"M4.5 5.5h15v10h-9l-4 3.5v-3.5h-2z\"/><path d=\"M8 9.5h8M8 12.5h5\"/>", "pin": "<path d=\"M12 20.5s-6-5.3-6-10.5a6 6 0 0 1 12 0c0 5.2-6 10.5-6 10.5z\"/><circle cx=\"12\" cy=\"10\" r=\"2.2\"/>", "route": "<circle cx=\"6\" cy=\"18\" r=\"2\"/><circle cx=\"18\" cy=\"6\" r=\"2\"/><path d=\"M8 18h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16\"/>", "share": "<circle cx=\"17.5\" cy=\"5.5\" r=\"2.2\"/><circle cx=\"6.5\" cy=\"12\" r=\"2.2\"/><circle cx=\"17.5\" cy=\"18.5\" r=\"2.2\"/><path d=\"M8.5 10.9l7-4.2M8.5 13.1l7 4.2\"/>", "phone": "<path d=\"M6.5 4.5h2.7l1.4 3.6-1.8 1.2a10.5 10.5 0 0 0 5.9 5.9l1.2-1.8 3.6 1.4v2.7a1.5 1.5 0 0 1-1.6 1.5C10.4 18.4 5.6 13.6 5 6.1a1.5 1.5 0 0 1 1.5-1.6z\"/>", "copy": "<rect x=\"8.5\" y=\"8.5\" width=\"11\" height=\"11\" rx=\"1.6\"/><path d=\"M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5\"/>", "search": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/><path d=\"M15 15l5 5\"/>", "locate": "<circle cx=\"12\" cy=\"12\" r=\"3.5\"/><circle cx=\"12\" cy=\"12\" r=\"7.5\"/><path d=\"M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22\"/>", "close": "<path d=\"M6.5 6.5l11 11M17.5 6.5l-11 11\"/>", "star": "<path d=\"M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z\"/>", "expand": "<path d=\"M4.5 9V4.5H9M19.5 9V4.5H15M4.5 15v4.5H9M19.5 15v4.5H15\"/>", "shrink": "<path d=\"M9 4.5V9H4.5M15 4.5V9h4.5M9 19.5V15H4.5M15 19.5V15h4.5\"/>", "print": "<path d=\"M7 9V4.5h10V9M7 17H5.5A1.5 1.5 0 0 1 4 15.5v-5A1.5 1.5 0 0 1 5.5 9h13a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H17\"/><path d=\"M7 14h10v6H7z\"/>", "sliders": "<path d=\"M4 7h9M17 7h3M4 17h3M11 17h9\"/><circle cx=\"15\" cy=\"7\" r=\"2\"/><circle cx=\"9\" cy=\"17\" r=\"2\"/>", "map": "<path d=\"M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2z\"/><path d=\"M9 4.5v13M15 6.5v13\"/>", "walk": "<circle cx=\"13.5\" cy=\"4.5\" r=\"1.7\"/><path d=\"M10 20.5l1.8-5.5 2.7 2.6v2.9M9 12.2l1.6-3.6 3 .8 1.7 2.8 2.7 1M11.8 15l-1-4.6\"/>", "rings": "<circle cx=\"12\" cy=\"12\" r=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"5.5\"/><circle cx=\"12\" cy=\"12\" r=\"9\"/>", "link": "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>", "chevron": "<path d=\"M9 6l6 6-6 6\"/>", "check": "<path d=\"M5 12.5l4.5 4.5L19 7.5\"/>", "list": "<path d=\"M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.5M4.5 12h.5M4.5 17.5h.5\"/>", "layers": "<path d=\"M12 4l8.5 4.5L12 13 3.5 8.5z\"/><path d=\"M3.5 12.5L12 17l8.5-4.5M3.5 16.5L12 21l8.5-4.5\"/>", "train": "<circle class=\"c-gk-bg\" cx=\"12\" cy=\"12\" r=\"11.5\" fill=\"#fff\" stroke=\"none\"/><path d=\"M12 14.2Q8.59 11.09 4.37 9.38Q2.47 8.7 3.7 6.98A11 11 0 0 1 10.37 3.32L12 7.6L13.63 3.32A11 11 0 0 1 20.3 6.98Q21.53 8.7 19.63 9.38Q15.41 11.09 12 14.2z\" fill=\"#2f9e44\" stroke=\"none\"/><path d=\"M12 13.8c.1 2.3-.2 4.4-.8 6.4\" fill=\"none\" stroke=\"#2f9e44\" stroke-width=\"1.8\"/>", "bus": "<rect x=\"5\" y=\"3.5\" width=\"14\" height=\"14.5\" rx=\"2.5\"/><path d=\"M5 11.5h14M8 6.6h8M7.6 18v2.5M16.4 18v2.5\"/><path d=\"M8.4 14.8h.01M15.6 14.8h.01\" stroke-width=\"2.6\"/>", "up": "<path d=\"M12 18V6M6.5 11.5L12 6l5.5 5.5\"/>", "down": "<path d=\"M12 6v12M6.5 12.5L12 18l5.5-5.5\"/>", "flag": "<path d=\"M5.5 21V4.5M5.5 5c4-2 7 2 13 0v8c-6 2-9-2-13 0\"/>", "umbrella": "<path d=\"M3.5 12.5a8.5 8.5 0 0 1 17 0z\"/><path d=\"M12 12.5v6a2 2 0 0 1-4 0M12 3.5V4\"/>", "stroller": "<path d=\"M12.5 4.5v7h7.5a7.5 7.5 0 0 0-7.5-7.5z\"/><path d=\"M3.5 7.5H6l1.6 4h12.4a5 5 0 0 1-5 5h-4.5a5 5 0 0 1-3.3-1.3\"/><circle cx=\"9\" cy=\"19.2\" r=\"1.6\"/><circle cx=\"16.5\" cy=\"19.2\" r=\"1.6\"/>", "yen": "<path d=\"M7 4.5l5 7 5-7M12 11.5V20M8 12.5h8M8 16h8\"/>", "laptop": "<rect x=\"5\" y=\"5.5\" width=\"14\" height=\"9.5\" rx=\"1.3\"/><path d=\"M3 18.5h18\"/>", "wifi": "<path d=\"M3.8 9.6a11.6 11.6 0 0 1 16.4 0M6.9 12.9a7.2 7.2 0 0 1 10.2 0M10 16.1a2.9 2.9 0 0 1 4 0\"/><path d=\"M12 19.2v.01\" stroke-width=\"2.8\"/>", "parking": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3.5\"/><path d=\"M10 16.5v-9h3.2a2.7 2.7 0 0 1 0 5.4H10\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M12 7.5V12l3 2\"/>", "drink": "<path d=\"M6.5 8.5h11l-1.3 10.6a1.6 1.6 0 0 1-1.6 1.4H9.4a1.6 1.6 0 0 1-1.6-1.4z\"/><path d=\"M7 12.5h10M13 8.5l1.6-5h3\"/>", "smoke": "<rect x=\"3\" y=\"14\" width=\"15\" height=\"4\" rx=\"1\"/><path d=\"M14.5 14v4M20.5 14v4M17.5 11c0-1.6 2-1.6 2-3.2S17.5 6.2 17.5 4.6\"/>", "moon": "<path d=\"M19.5 14.6A7.6 7.6 0 1 1 9.4 4.5a6.1 6.1 0 0 0 10.1 10.1z\"/>", "flower": "<path d=\"M7.5 5l2.2 2.5L12 4.5l2.3 3 2.2-2.5v4.6a4.5 4.5 0 0 1-9 0z\"/><path d=\"M12 14.1V21M12 18.2c-1.6-1.8-3.6-2.1-5.1-1.7M12 17.2c1.6-1.8 3.6-2.1 5.1-1.7\"/>", "shop": "<path d=\"M4 9.5l1.6-5h12.8L20 9.5\"/><path d=\"M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0\"/><path d=\"M5.5 12v7.5h13V12M10 19.5v-4.5h4v4.5\"/>", "home": "<path d=\"M4 11.5L12 5l8 6.5M6.5 9.5v10h11v-10\"/>", "ext": "<path d=\"M13.5 4.5h6v6M19.5 4.5l-8 8M17 13.5V18a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 18V9a1.5 1.5 0 0 1 1.5-1.5H11\"/>", "tag": "<path d=\"M4.5 12.3V5.5a1 1 0 0 1 1-1h6.8l7.2 7.2a1 1 0 0 1 0 1.4l-5.9 5.9a1 1 0 0 1-1.4 0z\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.3\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 11v5.5M12 7.8v.01\"/>", "play": "<path d=\"M8.5 5.8v12.4l9.8-6.2z\"/>", "mug": "<path d=\"M5.5 8h9.5v11a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19z\"/><path d=\"M15 10h2a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2h-2M5.5 8a2.6 2.6 0 0 1 3.3-2.5 3 3 0 0 1 5.4.4A2.2 2.2 0 0 1 15 8M8.8 11.5v5.5M11.7 11.5v5.5\"/>", "fish": "<path d=\"M4.5 12c2.5-3.4 5.5-5 8.6-5 3.2 0 5.8 1.7 7.4 5-1.6 3.3-4.2 5-7.4 5-3.1 0-6.1-1.6-8.6-5z\"/><path d=\"M4.5 12 2.5 9M4.5 12l-2 3\"/><path d=\"M16.6 11h.01\" stroke-width=\"2.6\"/>", "udon": "<path d=\"M3.5 12h17a8.5 8.5 0 0 1-17 0z\"/><path d=\"M8.5 20.5h7M13.5 3.5 9.5 12M18.5 4.5 13.5 12\"/>", "ramen": "<path d=\"M3.5 12h17a8.5 8.5 0 0 1-17 0z\"/><path d=\"M8.5 20.5h7M8.5 9.5c-1-1.2 1-2.1 0-3.5M12 9.5c-1-1.2 1-2.1 0-3.5M15.5 9.5c-1-1.2 1-2.1 0-3.5\"/>", "dumpling": "<path d=\"M3.5 15c1.5-4.6 4.8-7.2 8.5-7.2s7 2.6 8.5 7.2c-2.6 1.6-5.4 2.4-8.5 2.4S6.1 16.6 3.5 15z\"/><path d=\"M7.6 10.8l.9 2M10.6 9l.4 2.2M13.4 9l-.4 2.2M16.4 10.8l-.9 2\"/>", "grill": "<circle cx=\"12\" cy=\"11\" r=\"7\"/><path d=\"M5.6 8.5h12.8M5 11h14M5.6 13.5h12.8M8.5 17.2 7 20.5M15.5 17.2l1.5 3.3\"/>", "cutlery": "<path d=\"M7 3.5v5.5a2 2 0 0 0 2 2v9.5M11 3.5V9a2 2 0 0 1-2 2M9 3.5v5\"/><path d=\"M17.5 20.5v-17c-2.2 1.6-3.2 4.2-3.2 7.2v3.3h3.2\"/>", "curry": "<path d=\"M3 14.5h18a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 14.5z\"/><path d=\"M5.5 14.5c.6-3.2 2.4-5 5-5 2 0 3.3 1 4 2.6.9-.6 2.1-.8 3.3-.4M10.5 7.5c-.8-1.1.8-1.9 0-3.2\"/>", "teppan": "<path d=\"M3 17.5h14\"/><ellipse cx=\"9.5\" cy=\"14\" rx=\"6\" ry=\"2.5\"/><path d=\"M14.5 11.5l2.6-2.6 1.6 1.6-2.6 2.6zM17.9 9.7 21 6.6\"/>", "plate": "<circle cx=\"13.5\" cy=\"12\" r=\"7\"/><circle cx=\"13.5\" cy=\"12\" r=\"3.5\"/><path d=\"M3.5 3.5v5a1.5 1.5 0 0 0 1.5 1.5v10.5M3.5 3.5v5\"/>", "coffee": "<path d=\"M4.5 10h11.5v4.5a5 5 0 0 1-5 5h-1.5a5 5 0 0 1-5-5z\"/><path d=\"M16 11.5h1.5a2.5 2.5 0 0 1 0 5H16M8.5 7.5c-.8-1 .8-1.8 0-3M12.5 7.5c-.8-1 .8-1.8 0-3\"/>", "bento": "<rect x=\"3.5\" y=\"6\" width=\"17\" height=\"12\" rx=\"2\"/><path d=\"M12 6v12M12 12h8.5\"/><circle cx=\"7.7\" cy=\"12\" r=\"1.7\"/>", "swap": "<path d=\"M8 4.5v15M4.5 8 8 4.5 11.5 8M16 19.5v-15M12.5 16l3.5 3.5 3.5-3.5\"/>", "menu": "<path d=\"M4 6.5h16M4 12h16M4 17.5h16\"/>", "camera": "<path d=\"M4.5 8h3.2l1.7-2.5h5.2L16.3 8h3.2a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z\"/><circle cx=\"12\" cy=\"13.2\" r=\"3.4\"/>", "plug": "<path d=\"M9 3.5v4.5M15 3.5v4.5M6.5 8h11v2.5a5.5 5.5 0 0 1-11 0zM12 16v4.5\"/>", "scissors": "<circle cx=\"6.5\" cy=\"17.5\" r=\"2.8\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"2.8\"/><path d=\"M8.4 15.4 18.6 3.5M15.6 15.4 5.4 3.5\"/>", "bath": "<path d=\"M3.5 13.5c0 4.1 3.8 7 8.5 7s8.5-2.9 8.5-7\"/><path d=\"M8 11c-1.1-1.4 1.1-2.4 0-3.8s1.1-2.4 0-3.8M12 11c-1.1-1.4 1.1-2.4 0-3.8s1.1-2.4 0-3.8M16 11c-1.1-1.4 1.1-2.4 0-3.8s1.1-2.4 0-3.8\"/>", "target": "<circle cx=\"11\" cy=\"13\" r=\"7.5\"/><circle cx=\"11\" cy=\"13\" r=\"3.6\"/><path d=\"M11 13 19.5 4.5M16.2 4.5h3.3v3.3\"/>", "sofa": "<path d=\"M5.5 11V8a2.5 2.5 0 0 1 2.5-2.5h8A2.5 2.5 0 0 1 18.5 8v3\"/><path d=\"M3.5 12.5a1.8 1.8 0 0 1 3.6 0v2.5h9.8v-2.5a1.8 1.8 0 0 1 3.6 0V17a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17z\"/><path d=\"M6 18.5v2M18 18.5v2\"/>", "rail": "<path d=\"M7 17h10a2 2 0 0 0 2-2V7a3.5 3.5 0 0 0-3.5-3.5h-7A3.5 3.5 0 0 0 5 7v8a2 2 0 0 0 2 2z\"/><path d=\"M5 10.8h14M10 6.4h4M8.6 17l-2.2 3.5M15.4 17l2.2 3.5M5.2 20.5h13.6\"/><path d=\"M8.6 13.9h.01M15.4 13.9h.01\" stroke-width=\"2.6\"/>", "zip": "<path d=\"M6 5h12M6 9.5h12M12 9.5V20\"/>", "bag": "<path d=\"M5.4 8.6h13.2l1.1 11.6H4.3zM8.5 11V7.2a3.5 3.5 0 0 1 7 0V11\"/>", "bed": "<path d=\"M3.6 5.8v13.4M3.6 16h16.8v3.2M20.4 16v-2.6a3 3 0 0 0-3-3h-7V16M5.4 12.4a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0\"/>", "bulb": "<path d=\"M9.2 17.6h5.6M10.2 20.6h3.6M12 3.4a6 6 0 0 0-3.6 10.8c.6.5.9 1.1.9 1.8v1.6h5.4V16c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3.4z\"/>", "lantern": "<path d=\"M9.2 4.2h5.6M12 2.4v1.8M9.2 19.8h5.6M12 19.8v1.8M9.6 4.4C6.7 6 5.6 9 5.6 12s1.1 6 4 7.6h4.8c2.9-1.6 4-4.6 4-7.6s-1.1-6-4-7.6zM6.1 9.2h11.8M6.1 14.8h11.8\"/>", "road": "<path d=\"M9.2 4.5 4.5 19.5M14.8 4.5l4.7 15M12 4.8v2.7M12 10.6v3.2M12 17v2.5\"/>", "history": "<path d=\"M4.7 13.2a7.6 7.6 0 1 0 1.9-6.3L4.4 9.2M4.4 4.9v4.3h4.3M12 8.1v4.2l2.9 1.7\"/>", "wheel": "<circle cx=\"10.4\" cy=\"4.4\" r=\"1.7\"/><path d=\"M10.4 8.2v5.9h5.3l2.5 4.9M10.4 10.8h4.5M7.7 11.7a4.9 4.9 0 1 0 6.7 5.9\"/>", "split": "<path d=\"M9 7.5 4.5 12 9 16.5M15 7.5l4.5 4.5-4.5 4.5\"/>", "plus": "<path d=\"M12 5.5v13M5.5 12h13\"/>", "minus": "<path d=\"M5.5 12h13\"/>", "near": "<path d=\"M12 21.2S5.2 15.4 5.2 9.9a6.8 6.8 0 0 1 13.6 0c0 5.5-6.8 11.3-6.8 11.3z\"/><path d=\"M12 6.1l1.25 2.55 2.8.4-2.03 1.98.48 2.8L12 12.5l-2.5 1.33.48-2.8L7.95 9.05l2.8-.4z\" fill=\"currentColor\" stroke-width=\"1\"/>"};
  var COURSES = [{"key": "akatsuka", "label": "赤塚で半日", "ids": ["6-01", "5-01", "5-02", "1-1-12", "7-3-02", "7-3-01"], "text": "赤塚植物園・板橋区立美術館・郷土資料館・都立赤塚公園の4施設が徒歩圏に集まっていて、無料〜低額で半日過ごせます。近くには東京大仏（乗蓮寺）や松月院もあります。"}];
  var CFG = {"mapName": "板橋区民のためのシティホットスポットMAP", "wide": true, "groupZoom": true, "meZoomOut": 3, "kyokaUrl": "https://www.city.itabashi.tokyo.jp/kenko/eisei/shokuhin/1051220.html", "attr": "<a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener\">© OpenStreetMap contributors</a>", "syn": [["寿司", "寿司", "すし", "鮨"], ["すし", "すし", "寿司", "鮨"], ["鮨", "鮨", "すし", "寿司"], ["蕎麦", "蕎麦", "そば"], ["そば", "そば", "蕎麦"], ["饂飩", "饂飩", "うどん"], ["拉麺", "拉麺", "ラーメン"], ["焼き肉", "焼き肉", "焼肉"], ["焼肉", "焼肉", "焼き肉"], ["焼き鳥", "焼き鳥", "焼鳥", "やきとり"], ["焼鳥", "焼鳥", "焼き鳥", "やきとり"], ["やきとり", "やきとり", "焼き鳥", "焼鳥"], ["喫茶", "喫茶", "カフェ"], ["カフェ", "カフェ", "喫茶", "珈琲", "コーヒー"], ["コーヒー", "コーヒー", "珈琲", "カフェ", "喫茶"], ["珈琲", "珈琲", "コーヒー", "カフェ", "喫茶"], ["餃子", "餃子", "ぎょうざ", "ギョーザ", "ギョウザ"], ["飲み屋", "飲み屋", "居酒屋", "バー", "スナック"], ["惣菜", "惣菜", "総菜", "そうざい", "デリ"], ["総菜", "総菜", "惣菜", "そうざい"], ["出前", "出前", "配達", "宅配", "デリバリー"], ["宅配", "宅配", "配達", "出前", "デリバリー"], ["デリバリー", "デリバリー", "配達", "宅配", "出前"], ["パスタ", "パスタ", "イタリアン"], ["ピザ", "ピザ", "ピッツァ", "イタリアン"], ["定食", "定食", "食堂"], ["もんじゃ", "もんじゃ", "鉄板焼", "お好み焼"], ["たこ焼", "たこ焼", "タコ焼"], ["美容院", "美容院", "美容室", "美容"], ["ヘアサロン", "ヘアサロン", "美容室", "美容"], ["床屋", "床屋", "理容"], ["散髪", "散髪", "理容", "美容"], ["鍼灸", "鍼灸", "はり", "きゅう"], ["整体", "整体", "マッサージ", "指圧"], ["風呂", "風呂", "銭湯", "浴場", "サウナ"], ["温泉", "温泉", "銭湯", "スパ", "浴場"], ["百貨店", "百貨店", "デパート"], ["デパート", "デパート", "百貨店"], ["祭り", "祭り", "まつり", "祭"], ["まつり", "まつり", "祭り", "祭"], ["コンセント", "コンセント", "電源"], ["電源", "電源", "コンセント"], ["スタバ", "スターバックス"], ["マック", "マクドナルド"], ["マクド", "マクドナルド"], ["ミスド", "ミスタードーナツ"], ["ケンタ", "ケンタッキー"], ["サイゼ", "サイゼリヤ"], ["雨の日", "屋内"], ["夜景", "夜景", "展望"], ["展望台", "展望台", "展望"], ["ペット", "ペット", "犬"], ["お参り", "寺", "神社"], ["初詣", "初詣", "寺", "神社"], ["中華そば", "中華そば", "ラーメン"], ["ラーメン", "ラーメン", "拉麺", "中華そば"], ["公衆浴場", "銭湯", "浴場"], ["お風呂", "銭湯", "浴場", "サウナ"], ["コワーキング", "コワーキング", "学習席", "pc席"], ["ハンバーガー", "ハンバーガー", "バーガー", "マクドナルド", "ゼッテリア", "ロッテリア"], ["バーガー", "バーガー", "マクドナルド", "ゼッテリア", "ロッテリア"], ["バー", "バー"]], "condKeys": ["ドリンクバー", "Wi-Fiあり", "電源あり", "喫煙できる", "駐車場あり"], "purposes": [{"key": "live", "label": "暮らす", "short": "暮らす", "name": "暮らしの施設", "desc": "公園・運動・区の施設・美容・銭湯", "pre": "23区と周辺・", "icon": "home", "color": "#37606f", "cats": ["1", "2", "3", "4", "8", "11", "12", "13", "14"], "kinds": [["g:park", "公園・遊び場", 0, "公園・緑地・庭園・遊び場"], ["g:kids", "児童館・ひろば", 0, "児童館・児童センター・区民ひろば"], ["g:sport", "運動", 0, "体育館・プール・グラウンド・ジム"], ["g:ku", "区の施設", 0, "図書館・集会室・ホール・区役所など"], ["l:shop", "商店街", 0, "商店街・商店通り"], ["g:beauty", "美容・マッサージ", 0, "美容室・理容室・ネイル・エステ・マッサージ・整体・接骨院（板橋区）"], ["g:bath", "銭湯・サウナ", 0, "銭湯・サウナ・スーパー銭湯など（板橋区。ほかの区は、知られた銭湯だけ）"]], "view": {"b": [[35.737, 139.615], [35.795, 139.745]], "zmin": 12}, "sub": {"g:park": [["l:park", "公園", 0, "公園"], ["l:green", "緑地・庭園・農園", 0, "緑地・庭園・霊園・区民農園"], ["l:play", "遊び場", 0, "ボール遊び広場・児童遊園・校庭開放など"]], "g:kids": [["l:jidokan", "児童館", 0, "児童館・児童センター"], ["l:hiroba", "区民ひろば", 0, "豊島区の区民ひろば（地域の交流施設）"]], "g:sport": [["l:pool", "体育館・プール", 0, "区や市の体育館・温水プール"], ["l:field", "グラウンド・コート", 0, "野球場・テニスコート・運動場・陸上競技場など"], ["l:gym", "ジム", 0, "民間ジム・24時間ジム・総合スポーツクラブ・女性専用ジム・ゴルフ練習場・クライミングジム"], ["l:studio", "パーソナル・ヨガ・格闘技", 0, "パーソナルジム・ヨガ・ピラティス・格闘技ジム"]], "g:ku": [["l:library", "図書館・学び", 0, "図書館・生涯学習センター"], ["l:meeting", "集会室・会議室", 0, "地域センター・公民館・区民館・区民センターなど"], ["l:hall", "ホール", 0, "ホール・文化会館"], ["l:gov", "手続き・相談", 0, "区役所・区民事務所・健康福祉センターなど"]], "g:beauty": [["l:biyo", "美容室", 0, "美容室・ヘアサロン・まつげエクステなど（区の一覧の美容所と、いたばしPayの加盟店）"], ["l:riyo", "理容室", 0, "床屋・バーバー（区の一覧の理容所と、いたばしPayの加盟店）"], ["l:nail", "ネイル・エステ", 0, "ネイル・エステ・脱毛・よもぎ蒸しなど（いたばしPayの加盟店）"], ["l:massage", "マッサージ・指圧", 0, "マッサージ・指圧・はり・きゅうの施術所（区の割引券を使える所と、いたばしPayの加盟店）"], ["l:seitai", "整体・接骨院", 0, "整体・もみほぐし・リラクゼーションと、接骨院・整骨院（いたばしPayの加盟店）"]], "g:bath": [["l:sento", "銭湯", 0, "銭湯（区の一覧の普通公衆浴場）"], ["l:sauna", "サウナ・スパ", 0, "サウナ・スーパー銭湯・スパなど（区の一覧のその他の公衆浴場）"]]}, "conds": [], "condMax": 7, "lkind": true, "xname": "^(公衆電話|観光案内標識)のWi-Fi"}, {"key": "food", "label": "食べる", "short": "食べる", "name": "飲食店", "desc": "居酒屋・和食・中華・カフェ", "pre": "板橋と周辺・", "icon": "cutlery", "color": "#d9480f", "cats": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113"], "kinds": [["g:nomu", "居酒屋・バー", 0, "居酒屋・焼き鳥・大衆酒場・バー"], ["g:wa", "和食・そば", 0, "和食・すし・そば・うどん"], ["g:chu", "中華・ラーメン", 0, "中華料理・餃子・ラーメン"], ["g:yo", "焼肉・洋食・アジア", 0, "焼肉・韓国・洋食・イタリアン・カレー・エスニック"], ["g:tei", "定食・ファストフード", 0, "ファミレス・食堂・牛丼・バーガー"], ["g:cafe", "カフェ・甘いもの", 0, "カフェ・パン・スイーツ"], ["g:motte", "持ち帰り・その他", 0, "弁当・惣菜・出前と、店名で料理がわからない店"]], "conds": ["deal", "togo", "wkend", "morning", "late", "kidsmenu"], "co": 1, "unit": "店", "view": {"b": [[35.737, 139.615], [35.795, 139.745]], "zmin": 12}, "sub": {"g:nomu": [["f:izakaya", "居酒屋", 0, "居酒屋・小料理"], ["f:yakitori", "焼き鳥・もつ", 0, "焼き鳥・もつ焼き・串焼き"], ["f:taishu", "大衆酒場・立ち飲み", 0, "大衆酒場・立ち飲み"], ["f:bar", "バー・スナック", 0, "バー・スナック・ラウンジ・ビールの店"]], "g:wa": [["f:washoku", "和食・すし", 0, "和食・すし・天ぷら・お好み焼き"], ["f:soba", "そば・うどん", 0, "そば・うどん"]], "g:chu": [["f:chuka", "中華", 0, "中華料理・餃子"], ["f:ramen", "ラーメン", 0, "ラーメン"]], "g:yo": [["f:yakiniku", "焼肉・韓国", 0, "焼肉・ホルモン・ステーキ・韓国料理"], ["f:yoshoku", "洋食・イタリアン", 0, "洋食・イタリアン・フレンチ"], ["f:asia", "アジア・カレー", 0, "カレー・インド・タイ・ベトナムなど"]], "g:tei": [["f:famires", "ファミレス・食堂", 0, "ファミリーレストラン・食堂・定食"], ["f:fast", "牛丼・バーガー", 0, "牛丼・ハンバーガー・フライドチキンなど"]], "g:cafe": [["f:cafe", "カフェ・喫茶", 0, "カフェ・喫茶店"], ["f:pan", "パン", 0, "パン屋・ベーカリー"], ["f:sweets", "スイーツ", 0, "ケーキ・和菓子・アイス・クレープなど"]], "g:motte": [["f:bento", "弁当・惣菜", 0, "弁当・惣菜・唐揚げなどの持ち帰りの店"], ["f:delivery", "配達・出前", 0, "出前・宅配・仕出し・高齢者向けの配食"], ["f:etc", "その他", 0, "店名で料理がわからない店など"]]}, "condMax": 7}, {"key": "out", "label": "出かける", "short": "出かける", "name": "お出かけ先", "desc": "寺社・史跡・博物館・庭園・買い物", "pre": "23区・", "icon": "camera", "color": "#7b1fa2", "cats": ["5", "6", "7", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30"], "tags": ["観光:寺社", "観光:史跡・文化財", "観光:博物館・美術館", "観光:庭園・公園", "観光:名所", "観光:動物園・水族館・植物園", "観光:遊園地・テーマパーク", "観光:展望・タワー", "観光:買い物", "観光:ホテル"], "kinds": [["g:tera", "寺・教会など", 0, "寺・不動・観音・教会・モスクなど"], ["o:jinja", "神社", 0, "神社・稲荷・八幡など"], ["o:shiseki", "史跡・文化財", 0, "古い建物・遺跡・石碑・名木など"], ["g:museum", "博物館・記念館", 0, "博物館・科学館・記念館・資料館"], ["o:art", "美術館", 0, "美術館・ギャラリー"], ["g:nature", "庭園・公園・動物園", 0, "庭園・公園・霊園・動物園・水族館・植物園"], ["g:town", "街・劇場・遊園地", 0, "名所・市場・劇場・展望台・遊園地・ホテル"], ["g:shop", "買い物・商店街", 0, "商店街・横丁・商業施設・百貨店・老舗の店"]], "view": {"b": [[35.58, 139.64], [35.79, 139.88]], "zmax": 12}, "sub": {"g:tera": [["o:tera", "寺", 0, "寺・不動・観音など"], ["o:church", "教会・モスクなど", 0, "教会・モスク・廟など"]], "g:museum": [["o:museum", "博物館・科学館", 0, "博物館・科学館・展示館"], ["o:memo", "記念館・資料館", 0, "記念館・資料館・郷土資料館・展示コーナー"]], "g:nature": [["o:garden", "庭園・公園", 0, "庭園・公園・霊園"], ["o:zoo", "動物園・水族館・植物園", 0, "動物園・水族館・植物園"]], "g:town": [["o:town", "街・名所", 0, "名所・市場・観光案内所"], ["o:theater", "劇場・ホール", 0, "劇場・寄席・ホール・国技館"], ["o:tower", "展望・タワー", 0, "展望台・タワー"], ["o:amuse", "遊園地・テーマパーク", 0, "遊園地・テーマパーク"], ["o:hotel", "ホテル・旅館", 0, "歴史のあるホテル・旅館など"]], "g:shop": [["o:street", "商店街・横丁", 0, "商店街・横丁・問屋街・市場の通り"], ["o:mall", "商業施設・百貨店", 0, "商業施設・百貨店・複合施設"], ["o:shinise", "老舗の店", 0, "創業の古い店（そば・洋食・和菓子・道具など）"]]}, "condMax": 6, "conds": ["mame"]}, {"key": "stay", "label": "目的別", "short": "目的別", "name": "目的別の場所", "desc": "PC作業・雨の日・子ども・花・祭り", "pre": "23区と周辺・", "icon": "target", "color": "#0e7490", "cats": [], "cross": 1, "kinds": [["q:study", "PC作業・自習", 0, "学習席・PC席のある場所、無料Wi-Fiが使える施設、Wi-Fiや電源がある飲食店（飲食店は、わかる店だけ）"], ["q:rain", "雨の日に過ごす", 0, "屋内で過ごせる場所（区役所などの窓口、予約して借りる集会室は除く）"], ["q:kids", "子どもと遊ぶ", 0, "子連れ向けの場所と、児童館・子育てひろば・児童遊園"], ["q:season", "花・紅葉を見る", 0, "梅・桜・ツツジ・バラ・アジサイ・紅葉などの名所"], ["q:ev", "祭り・行事", 0, "祭り・縁日・市・花火・花の行事などがある場所（時期は例年の目安）"], ["q:walk", "散歩・体を動かす", 0, "公園・緑地・庭園と、体育館・プール・グラウンド・ジム"], ["q:night", "夜に過ごす", 0, "夜21時以降も開いている施設と、深夜営業の飲食店（わかる所だけ）"]], "sub": {"q:season": [["q:snow", "見頃が近い", 0, "今月か来月に見頃を迎える花や紅葉のある場所（時期は例年の目安）"], ["t:季節:梅", "梅", 0, "梅の名所"], ["t:季節:桜", "桜", 0, "桜の名所"], ["t:季節:ツツジ", "ツツジ", 0, "ツツジの名所"], ["t:季節:バラ", "バラ", 0, "バラの名所"], ["t:季節:アジサイ", "アジサイ", 0, "アジサイの名所"], ["t:季節:紅葉", "紅葉", 0, "紅葉の名所"]], "q:ev": [["q:evnow", "今月・来月の行事", 0, "今月か来月に行事がある場所（時期は例年の目安）"], ["q:evmon", "毎月ある市", 0, "骨董市・手作り市など、毎月ある市の場所"]]}, "conds": ["free", "pub", "wifi", "park", "drink", "smoke"], "condMax": 6, "view": {"b": [[35.737, 139.615], [35.795, 139.745]], "zmin": 12}}], "tutPurp": "food", "tutCond": "togo", "condMax": 5, "tutKind": "g:chu", "kgroups": {"g:park": {"any": ["l:park", "l:green", "l:play"]}, "g:kids": {"any": ["l:jidokan", "l:hiroba"]}, "g:sport": {"any": ["l:pool", "l:field", "l:gym", "l:studio"]}, "g:ku": {"any": ["l:library", "l:meeting", "l:hall", "l:gov"]}, "g:beauty": {"any": ["l:biyo", "l:riyo", "l:nail", "l:massage", "l:seitai"]}, "g:bath": {"any": ["l:sento", "l:sauna"]}, "g:nomu": {"any": ["f:izakaya", "f:yakitori", "f:taishu", "f:bar"]}, "g:wa": {"any": ["f:washoku", "f:soba"]}, "g:chu": {"any": ["f:chuka", "f:ramen"]}, "g:yo": {"any": ["f:yakiniku", "f:yoshoku", "f:asia"]}, "g:tei": {"any": ["f:famires", "f:fast"]}, "g:cafe": {"any": ["f:cafe", "f:pan", "f:sweets"]}, "g:motte": {"any": ["f:bento", "f:delivery", "f:etc"]}, "g:tera": {"any": ["o:tera", "o:church"]}, "g:museum": {"any": ["o:museum", "o:memo"]}, "g:nature": {"any": ["o:garden", "o:zoo"]}, "g:town": {"any": ["o:town", "o:theater", "o:tower", "o:amuse", "o:hotel"]}, "g:shop": {"any": ["o:street", "o:mall", "o:shinise"]}}, "cgroups": [{"name": "自然", "color": "#2f7d3b", "cats": ["1", "6", "24", "25"]}, {"name": "文化", "color": "#7b1fa2", "cats": ["5", "7", "21", "22", "23", "26", "27", "28", "29", "30"]}, {"name": "体を動かす", "color": "#1565c0", "cats": ["2"]}, {"name": "暮らし", "color": "#56707c", "cats": ["3", "8", "11", "12"]}, {"name": "子ども", "color": "#c2185b", "cats": ["4"]}], "caticon": {"21": "torii", "22": "monument", "26": "tower", "27": "ferris", "28": "camera"}, "subicon": {"7-1": "tower", "7-2": "ferris", "7-3": "torii", "7-4": "monument"}, "oldpurp": {"play": ["live", "g:park"], "sport": ["live", "g:sport"], "book": ["live", "l:library"], "kids": ["live", "g:kids"], "room": ["live", "g:ku"], "shop": ["live", "l:shop"], "wifi": ["live", ""], "see": ["out", ""], "kanko": ["out", ""]}, "oldkind": {"c:1": "g:park", "s:4-1": "g:kids", "c:3": "l:library", "s:8-2": "l:library", "c:2": "g:sport", "s:8-1": "g:ku", "s:8-3": "l:green", "s:4-2": "l:meeting", "c:11": "l:shop", "c:12": "l:gov", "t:観光:史跡・文化財": "o:shiseki", "t:観光:名所": "g:town", "s:7-4": "o:shiseki", "t:観光:博物館・美術館": "g:museum", "c:5": "g:museum", "t:観光:庭園・公園": "o:garden", "t:観光:動物園・水族館・植物園": "o:zoo", "c:6": "o:zoo", "t:観光:展望・タワー": "o:tower", "t:観光:遊園地・テーマパーク": "o:amuse", "s:7-1": "o:tower", "s:7-2": "o:amuse", "s:1-1": "g:park", "s:1-2": "l:play", "s:2-1": "l:pool", "s:2-2": "l:field", "s:2-3": "l:gym", "s:2-4": "l:gym", "s:2-5": "l:gym", "s:2-6": "l:studio", "s:2-7": "l:gym", "s:2-8": "l:studio", "s:2-9": "l:studio", "s:2-10": "l:field", "s:11-1": "l:shop", "s:11-2": "l:shop", "s:11-5": "l:shop", "g:izakaya": "g:nomu", "g:chuka": "f:chuka", "g:bento": "g:motte", "g:other": "f:etc", "c:101": "g:nomu", "s:101-1": "f:bar", "s:101-2": "f:izakaya", "c:102": "f:washoku", "s:102-1": "f:washoku", "c:103": "f:soba", "s:103-1": "f:soba", "c:104": "f:ramen", "s:104-1": "f:ramen", "c:105": "f:chuka", "s:105-1": "f:chuka", "c:106": "f:yakiniku", "s:106-1": "f:yakiniku", "c:107": "f:yoshoku", "s:107-1": "f:yoshoku", "s:107-2": "f:yoshoku", "c:108": "f:asia", "s:108-1": "f:asia", "s:108-2": "f:asia", "c:109": "f:washoku", "s:109-1": "f:washoku", "s:110-1": "f:fast", "s:110-2": "f:famires", "c:111": "f:cafe", "s:111-1": "f:cafe", "c:112": "g:motte", "s:112-7": "f:delivery", "s:112-8": "f:delivery", "s:112-9": "f:delivery", "c:113": "f:etc", "s:113-1": "f:etc", "s:112-1": "f:bento", "s:112-2": "f:bento", "s:112-3": "f:bento", "s:112-4": "f:bento", "s:112-5": "f:bento", "s:112-6": "f:bento", "g:learn": "l:library", "g:shop": "l:shop", "g:gov": "l:gov", "g:shiseki": "o:shiseki", "g:garden": "o:garden", "g:zoo": "o:zoo", "g:view": "g:town", "g:room": "g:ku", "g:fun": "g:town"}, "fscene": {"g:park": {"color": "#2e7d32", "shape": "park"}, "g:kids": {"color": "#d81b60", "shape": "jidokan"}, "g:sport": {"color": "#1e88e5", "shape": "gym"}, "g:ku": {"color": "#6a3fb5", "shape": "gov"}, "l:shop": {"color": "#ef6c00", "shape": "shop"}, "g:beauty": {"color": "#00897b", "shape": "biyo"}, "g:bath": {"color": "#c62828", "shape": "sento"}, "g:nomu": {"color": "#c62828", "shape": "izakaya"}, "g:wa": {"color": "#1565c0", "shape": "washoku"}, "g:chu": {"color": "#ef6c00", "shape": "ramen"}, "g:yo": {"color": "#ad1457", "shape": "yakiniku"}, "g:tei": {"color": "#6a1b9a", "shape": "famires"}, "g:cafe": {"color": "#6d4c41", "shape": "cafe"}, "g:motte": {"color": "#00897b", "shape": "bento"}, "f:etc": {"color": "#00897b", "shape": "etc"}, "g:tera": {"color": "#5d4037", "shape": "tera"}, "o:jinja": {"color": "#d84315", "shape": "jinja"}, "o:shiseki": {"color": "#827717", "shape": "shiseki"}, "g:museum": {"color": "#6a1b9a", "shape": "museum"}, "o:art": {"color": "#c2185b", "shape": "art"}, "g:nature": {"color": "#2e7d32", "shape": "garden"}, "g:town": {"color": "#1565c0", "shape": "town"}, "g:shop": {"color": "#00838f", "shape": "mall"}}, "fparent": {"l:park": "g:park", "l:green": "g:park", "l:play": "g:park", "l:jidokan": "g:kids", "l:hiroba": "g:kids", "l:pool": "g:sport", "l:field": "g:sport", "l:gym": "g:sport", "l:studio": "g:sport", "l:library": "g:ku", "l:meeting": "g:ku", "l:hall": "g:ku", "l:gov": "g:ku", "l:biyo": "g:beauty", "l:riyo": "g:beauty", "l:massage": "g:beauty", "l:sento": "g:bath", "l:sauna": "g:bath", "f:izakaya": "g:nomu", "f:yakitori": "g:nomu", "f:taishu": "g:nomu", "f:bar": "g:nomu", "f:washoku": "g:wa", "f:soba": "g:wa", "f:chuka": "g:chu", "f:ramen": "g:chu", "f:yakiniku": "g:yo", "f:yoshoku": "g:yo", "f:asia": "g:yo", "f:famires": "g:tei", "f:fast": "g:tei", "f:cafe": "g:cafe", "f:pan": "g:cafe", "f:sweets": "g:cafe", "f:bento": "g:motte", "f:delivery": "g:motte", "f:etc": "g:motte", "o:tera": "g:tera", "o:church": "g:tera", "o:museum": "g:museum", "o:memo": "g:museum", "o:garden": "g:nature", "o:zoo": "g:nature", "o:town": "g:town", "o:theater": "g:town", "o:tower": "g:town", "o:amuse": "g:town", "l:nail": "g:beauty", "l:seitai": "g:beauty", "o:hotel": "g:town", "o:street": "g:shop", "o:mall": "g:shop", "o:shinise": "g:shop"}, "fcatcol": {"101": "#c62828", "102": "#1565c0", "103": "#1565c0", "104": "#ef6c00", "105": "#ef6c00", "106": "#ad1457", "107": "#ad1457", "108": "#ad1457", "109": "#1565c0", "110": "#6a1b9a", "111": "#6d4c41", "112": "#00897b", "113": "#00897b"}, "lcatcol": {"1": "#2e7d32", "2": "#1e88e5", "3": "#6a3fb5", "4": "#d81b60", "8": "#6a3fb5", "11": "#ef6c00", "12": "#6a3fb5", "13": "#00897b", "14": "#c62828"}, "ocatcol": {"21": "#d84315", "7": "#d84315", "22": "#827717", "23": "#6a1b9a", "5": "#6a1b9a", "24": "#2e7d32", "25": "#2e7d32", "6": "#2e7d32", "28": "#1565c0", "26": "#1565c0", "27": "#1565c0", "29": "#00838f", "30": "#1565c0"}, "deals": {"checked": "2026-12-01", "items": [{"b": "丸亀製麺", "m": "丸亀製麺", "n": "釜揚げうどんの日", "r": "毎月1日（1月1日を除く）", "md": [1], "x": ["01-01"], "t": "釜揚げうどんが半額（店内飲食のみ）", "u": "https://gourmet.watch.impress.co.jp/docs/news/2136655.html", "s": "グルメ Watch（2026年8月31日）"}, {"b": "ピザハット", "m": "ピザハット", "n": "ハットの日", "r": "毎月8日・9日・10日", "md": [8, 9, 10], "t": "持ち帰りで、対象のMサイズピザが810円から（一部の店を除く）", "u": "https://gourmet.watch.impress.co.jp/docs/news/2154049.html", "s": "グルメ Watch（2026年11月6日）"}, {"b": "築地銀だこ", "m": "築地銀だこ", "n": "8のつく日", "r": "毎月8日・18日・28日", "md": [8, 18, 28], "t": "銀だこスタンプカードのスタンプが2倍", "u": "https://gourmet.watch.impress.co.jp/docs/news/2152492.html", "s": "グルメ Watch（2026年10月30日）"}, {"b": "ケンタッキーフライドチキン", "m": "ケンタッキー|KFC", "n": "とりの日", "r": "毎月28日", "md": [28], "t": "「とりの日パック」（オリジナルチキン4ピースとナゲット5ピース）を、単品で買うより安く販売（デリバリーは対象外）", "u": "https://gourmet.watch.impress.co.jp/docs/news/2149422.html", "s": "グルメ Watch（2026年10月20日）"}, {"b": "いきなり！ステーキ", "m": "いきなり！?\\s*ステーキ", "n": "肉の日", "r": "毎月29日", "md": [29], "t": "食事1回で、2回分の肉マネークーポン（公式アプリの肉マイレージ会員、値引き後の会計500円以上）", "u": "https://www.hokkaido-np.co.jp/article/1362565/", "s": "ペッパーフードサービスの発表（2026年9月）"}, {"b": "ドミノ・ピザ", "m": "ドミノ", "n": "Black Fridayドミノ・スロット", "r": "2026年11月20日〜12月6日", "from": "2026-11-20", "to": "2026-12-06", "t": "ハズレなしのスロットで、その場でクーポンが当たる（1日3回まで、一部の店を除く）", "u": "https://resemom.jp/release/prtimes/20261119/231053.html", "s": "ドミノ・ピザ ジャパンの発表（2026年11月19日）"}]}, "qicon": {"q:study": "laptop", "q:rain": "umbrella", "q:kids": "stroller", "q:season": "flower", "q:walk": "walk", "q:night": "moon", "q:snow": "flower", "q:ev": "lantern", "q:evnow": "lantern", "q:evmon": "lantern"}};
  var SKELETON = "<section class=\"c-guide needs-js\" aria-labelledby=\"itbM-guide-h\"><div class=\"c-guide-head\"><h3 class=\"c-guide-h\" id=\"itbM-guide-h\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 11v5.5M12 7.8v.01\"/></svg>板橋区民のためのシティホットスポットMAPの使い方</h3><button type=\"button\" class=\"c-guide-tg\" data-act=\"guide\" aria-expanded=\"true\" aria-controls=\"itbM-guide-b\"><span>閉じる</span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M9 6l6 6-6 6\"/></svg></button></div><div class=\"c-guide-body\" id=\"itbM-guide-b\"><p class=\"c-guide-lead\">23区と周辺の暮らしの施設、板橋と周辺の飲食店、23区のお出かけ先を、1つの地図と一覧から探せます。</p><ol class=\"c-guide-steps\"><li><span class=\"c-guide-n\">1</span><b>探す</b><span class=\"c-guide-d\">暮らす・食べる・出かける・目的別を選び、種類や条件で絞る</span></li><li><span class=\"c-guide-n\">2</span><b>見る</b><span class=\"c-guide-d\">ピンか一覧で詳しい情報</span></li><li><span class=\"c-guide-n\">3</span><b>残す・送る</b><span class=\"c-guide-d\">コースにまとめて共有</span></li></ol><div class=\"c-guide-row\"><button type=\"button\" class=\"c-guide-try\" data-act=\"tutorial\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M8.5 5.8v12.4l9.8-6.2z\"/></svg><span class=\"c-guide-try-t\">30秒で試す</span></button><button type=\"button\" class=\"c-guide-more\" data-act=\"guidebtns\" aria-expanded=\"false\" aria-controls=\"itbM-guide-l\">地図のボタンの説明<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M9 6l6 6-6 6\"/></svg></button></div><ul class=\"c-guide-list\" id=\"itbM-guide-l\" hidden><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M7 3.5v5.5a2 2 0 0 0 2 2v9.5M11 3.5V9a2 2 0 0 1-2 2M9 3.5v5\"/><path d=\"M17.5 20.5v-17c-2.2 1.6-3.2 4.2-3.2 7.2v3.3h3.2\"/></svg></span><b>地図</b><span>検索欄の下の段の「暮らす・食べる・出かける・目的別」から選ぶ（開いたときは「食べる」）。選んだ地図の場所だけが出る。別の地図を押すと入れ替わり、同じものをもう一度押すと最初の画面（おすすめの場所だけ）に戻る</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.5M4.5 12h.5M4.5 17.5h.5\"/></svg></span><b>種類</b><span>地図を選ぶと、地図の上（地図のボタンの下）に出る段。最初は全部の種類のピンが出ていて、押すたびにその種類のピンを隠す・出す。長押しすると、押した種類だけを出す。「すべて」で全部を隠す・全部を出す。1つだけ出しているときは、2段目に施設や料理（ジム・ラーメン・神社など）が出て、さらに絞れる</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 7h9M17 7h3M4 17h3M11 17h9\"/><circle cx=\"15\" cy=\"7\" r=\"2\"/><circle cx=\"9\" cy=\"17\" r=\"2\"/></svg></span><b>条件</b><span>種類の下の段。無料・Wi-Fi・テイクアウトなどの条件とエリアで絞る。条件は1つずつ選ぶ。数字は当てはまる件数。PC作業・雨の日・子ども・花・祭り・夜などは、目的別の種類から選ぶ</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/><path d=\"M15 15l5 5\"/></svg></span><b>検索</b><span>いちばん上の検索欄に、名前・駅・やりたいことを入れて探す</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"11\" cy=\"13\" r=\"7.5\"/><circle cx=\"11\" cy=\"13\" r=\"3.6\"/><path d=\"M11 13 19.5 4.5M16.2 4.5h3.3v3.3\"/></svg></span><b>目的で選ぶ</b><span>切り替わるカードのうち「8か所」のように数が付いたものと、「目的別」のパネルの「目的から探す」。押すと、当てはまる場所だけが番号つきのピンで出て、同じ番号の一覧が出る。一覧を閉じると、押す前の地図に戻る</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"5.5\"/><circle cx=\"12\" cy=\"12\" r=\"9\"/></svg></span><b>ピンの見分け方</b><span>金色の縁は「おすすめ」の場所で、写真があれば写真で出る。暮らすのピンは施設の形（公園は木、児童館は家、ジムはダンベル、図書館は本など）で、色は種類（公園・緑、子ども、運動、図書館や区の施設、商店街、美容・マッサージ、銭湯・サウナなど）ごと。飲食店のピンは料理の形（提灯・串・ジョッキ・丼・カップなど）で、色は場面（飲む・ごはん・麺と軽食・カフェと甘いもの・持ち帰りと配達）ごと。出かけるのピンは名所の形（寺は本堂、神社は鳥居、美術館は額縁、庭園は松など）で、色は種類（寺社、史跡・文化財、博物館・美術館、自然、街・劇場・遊園地・ホテル、買い物・商店街）ごと。おすすめの写真のピンは、四角が区・都・国などの施設、丸がほかの場所。広く見ているときは、おすすめと主な場所（区の主な施設、写真のある観光地、飲食店など）だけが出て、拡大するか絞り込むと小さな場所も出る</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 2.5v5M10 20.5L11.2 7.5h1.6L14 20.5M10.6 14h2.8M7 20.5h10\"/></svg></span><b>ランドマーク</b><span>スカイツリー・雷門・東京都庁などの絵と名前。広く見ているときは、場所の見当がつくように大きく出る。町まで拡大すると、ほかのピンの下に小さく薄く出る。「地図の表示」の「ランドマーク」で消せる</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4.7 13.2a7.6 7.6 0 1 0 1.9-6.3L4.4 9.2M4.4 4.9v4.3h4.3M12 8.1v4.2l2.9 1.7\"/></svg></span><b>場所のくわしい情報</b><span>ピンを押すと出る。「ストリートビュー」は、場所の前の道の景色をGoogleマップで開く。「空から今と昔」は、1936年ごろからの空中写真を、いまの写真と左右に並べて見くらべる。板橋区の施設・公園などには、バリアフリーと子連れの設備も出る</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4.5 9V4.5H9M19.5 9V4.5H15M4.5 15v4.5H9M19.5 15v4.5H15\"/></svg></span><b>メニュー</b><span>検索欄の左の三本線。自分のコース・行った場所・一覧・文字の大きさ・共有・使い方と、ブログの記事に戻るボタン</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"3.5\"/><circle cx=\"12\" cy=\"12\" r=\"7.5\"/><path d=\"M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22\"/></svg></span><b>現在地</b><span>いまいる場所と向きを地図に出す</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle class=\"c-gk-bg\" cx=\"12\" cy=\"12\" r=\"11.5\" fill=\"#fff\" stroke=\"none\"/><path d=\"M12 14.2Q8.59 11.09 4.37 9.38Q2.47 8.7 3.7 6.98A11 11 0 0 1 10.37 3.32L12 7.6L13.63 3.32A11 11 0 0 1 20.3 6.98Q21.53 8.7 19.63 9.38Q15.41 11.09 12 14.2z\" fill=\"#2f9e44\" stroke=\"none\"/><path d=\"M12 13.8c.1 2.3-.2 4.4-.8 6.4\" fill=\"none\" stroke=\"#2f9e44\" stroke-width=\"1.8\"/></svg></span><b>電車・バスで行く</b><span>都営交通（都営地下鉄・都バス・東京さくらトラム・日暮里・舎人ライナー）だけで行く経路と時刻を時刻表から調べるか、JR・私鉄・地下鉄・バスのすべてで行く経路と所要時間の目安を調べる。画面の上で切り替える。場所の詳しい情報にある「都営で行く」「電車・バスで行く」からも使える</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"13.5\" cy=\"4.5\" r=\"1.7\"/><path d=\"M10 20.5l1.8-5.5 2.7 2.6v2.9M9 12.2l1.6-3.6 3 .8 1.7 2.8 2.7 1M11.8 15l-1-4.6\"/></svg></span><b>徒歩圏</b><span>選んだ場所や現在地から、徒歩5・10・20分の範囲を出す</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 21.2S5.2 15.4 5.2 9.9a6.8 6.8 0 0 1 13.6 0c0 5.5-6.8 11.3-6.8 11.3z\"/><path d=\"M12 6.1l1.25 2.55 2.8.4-2.03 1.98.48 2.8L12 12.5l-2.5 1.33.48-2.8L7.95 9.05l2.8-.4z\" fill=\"currentColor\" stroke-width=\"1\"/></svg></span><b>近くのおすすめ</b><span>現在地か、指定した場所のまわりから、行く価値のある場所を12か所ずつ、番号つきのピンと一覧で出す。場所は、駅・町の名前・郵便番号・地図にある場所の名前で探すか、地図を押して決める。歩く時間と、食べる・出かける・暮らすを選べる。場所のくわしい画面の「この近くのおすすめ」からも開ける</span></li><li><span class=\"c-guide-ic is-sss\"><span class=\"c-sss-t\">SSS</span></span><b>知ると暮らしが変わる場所</b><span>知っているかどうかで暮らしの質が大きく変わる場所だけを、都内全体から選んだ一覧。日本で出版された本が集まる国立国会図書館など。選んだ理由・料金・使える人・はじめ方が出る</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 4l8.5 4.5L12 13 3.5 8.5z\"/><path d=\"M3.5 12.5L12 17l8.5-4.5M3.5 16.5L12 21l8.5-4.5\"/></svg></span><b>地図の表示</b><span>背景の地図（航空写真・淡色地図・標準地図）を切り替える。鉄道の路線・駅・バス停・バスの路線（都営バスなど）・公衆トイレ・無料Wi-Fiは初めから重ねて出していて、押すと消せる（駅・バスの路線・公衆トイレ・無料Wi-Fiは拡大すると、バス停はさらに拡大すると出る）。バス停を押すと、そこに止まる路線を太い線で出す。バスの路線の線を押すと、その線を通る系統を、始発から終着まで入るように地図を引いて出す</span></li><li><span class=\"c-guide-ic c-cp-gi\"><span class=\"c-cp-p\" aria-hidden=\"true\">P</span></span><b>地域通貨・ポイント還元・商品券</b><span>板橋区民が使える地域通貨・ポイント還元・プレミアム付き商品券のキャンペーンを、実施中→開催予定→利用期間中の順に出す。押すと、使える区・市へ地図を動かして境目を囲み、対象者・申請の流れ・もらえる金額などを全部出す。締切を過ぎたものは自動で隠れる</span></li><li><span class=\"c-guide-ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M9.2 17.6h5.6M10.2 20.6h3.6M12 3.4a6 6 0 0 0-3.6 10.8c.6.5.9 1.1.9 1.8v1.6h5.4V16c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3.4z\"/></svg></span><b>東京23区の豆知識</b><span>メニューの「東京23区の豆知識」か、地図の区の名前を押すと開く。区ごとの話・23区くらべ・行事・年表・電車ときっぷ・連絡先を見られる。豆知識のある場所は、ピンを押すと、豆知識・行事・近くの老舗・歩いて行ける場所が出る</span></li></ul><p class=\"c-guide-note\">営業時間や料金は、公式ページで確かめてください。</p></div></section><div class=\"c-bar needs-js\"><button type=\"button\" class=\"c-stat\" data-act=\"course\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5.5 21V4.5M5.5 5c4-2 7 2 13 0v8c-6 2-9-2-13 0\"/></svg><span>自分のコース</span><b class=\"c-stat-course\">0</b><span>か所</span></button><button type=\"button\" class=\"c-stat\" data-act=\"gotoindex\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg><span>行った場所</span><b class=\"c-stat-went\">0</b><span>/2675か所</span></button><div class=\"c-textsize\" role=\"group\" aria-label=\"文字の大きさ\"><span class=\"c-textsize-lb\">文字</span><button type=\"button\" data-act=\"text\" data-size=\"1\" aria-pressed=\"true\">標準</button><button type=\"button\" data-act=\"text\" data-size=\"2\" aria-pressed=\"false\">大きく</button></div><button type=\"button\" class=\"c-sharebtn\" data-act=\"sharemap\" aria-haspopup=\"dialog\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"17.5\" cy=\"5.5\" r=\"2.2\"/><circle cx=\"6.5\" cy=\"12\" r=\"2.2\"/><circle cx=\"17.5\" cy=\"18.5\" r=\"2.2\"/><path d=\"M8.5 10.9l7-4.2M8.5 13.1l7 4.2\"/></svg><span>共有</span></button></div><div class=\"c-sharemenu\" role=\"dialog\" aria-label=\"共有する\" hidden><div class=\"c-sharemenu-head\"><p class=\"c-sharemenu-h\">共有する<span class=\"c-sharemenu-t\"></span></p><button type=\"button\" class=\"c-sharemenu-x\" data-act=\"shareclose\" aria-label=\"閉じる\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6.5 6.5l11 11M17.5 6.5l-11 11\"/></svg></button></div><div class=\"c-snsgrid\"><a class=\"c-sns c-sns-line\" data-sns=\"line\" href=\"#\" target=\"_blank\" rel=\"noopener\"><span class=\"c-sns-dot\"></span>LINE</a><a class=\"c-sns c-sns-x\" data-sns=\"x\" href=\"#\" target=\"_blank\" rel=\"noopener\"><span class=\"c-sns-dot\"></span>X</a><a class=\"c-sns c-sns-fb\" data-sns=\"facebook\" href=\"#\" target=\"_blank\" rel=\"noopener\"><span class=\"c-sns-dot\"></span>Facebook</a><a class=\"c-sns c-sns-th\" data-sns=\"threads\" href=\"#\" target=\"_blank\" rel=\"noopener\"><span class=\"c-sns-dot\"></span>Threads</a><a class=\"c-sns c-sns-bs\" data-sns=\"bluesky\" href=\"#\" target=\"_blank\" rel=\"noopener\"><span class=\"c-sns-dot\"></span>Bluesky</a><a class=\"c-sns c-sns-hb\" data-sns=\"hatena\" href=\"#\" target=\"_blank\" rel=\"noopener\"><span class=\"c-sns-dot\"></span>はてな<wbr>ブックマーク</a></div><div class=\"c-sharemore\"><button type=\"button\" data-act=\"sharecopy\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"8.5\" y=\"8.5\" width=\"11\" height=\"11\" rx=\"1.6\"/><path d=\"M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5\"/></svg>リンクをコピー</button><button type=\"button\" data-act=\"sharenative\" hidden><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"17.5\" cy=\"5.5\" r=\"2.2\"/><circle cx=\"6.5\" cy=\"12\" r=\"2.2\"/><circle cx=\"17.5\" cy=\"18.5\" r=\"2.2\"/><path d=\"M8.5 10.9l7-4.2M8.5 13.1l7 4.2\"/></svg>ほかのアプリ</button></div></div><div class=\"c-stage needs-js\"><div class=\"c-map\" role=\"region\" aria-label=\"スポットと飲食店の地図\"></div><div class=\"c-cross\" aria-hidden=\"true\" hidden></div><div class=\"c-top\"><div class=\"c-purposes\" role=\"group\" aria-label=\"地図を選ぶ\"></div><div class=\"c-searchbox\" hidden><label class=\"c-search\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/><path d=\"M15 15l5 5\"/></svg><input type=\"search\" class=\"c-q\" placeholder=\"名前・駅・やりたいことで探す\" aria-label=\"スポットを探す\" autocomplete=\"off\" enterkeyhint=\"search\"></label></div><button type=\"button\" class=\"c-round c-searchbtn\" data-act=\"search\" aria-expanded=\"false\" aria-label=\"名前・駅・やりたいことで探す\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/><path d=\"M15 15l5 5\"/></svg></button><button type=\"button\" class=\"c-round\" data-act=\"full\" aria-pressed=\"false\" aria-label=\"地図を大きく表示\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4.5 9V4.5H9M19.5 9V4.5H15M4.5 15v4.5H9M19.5 15v4.5H15\"/></svg></button></div><div class=\"c-conds\" role=\"group\" aria-label=\"種類と条件で絞る\"></div><div class=\"c-legend\" role=\"group\" aria-label=\"絞り込みの条件\" hidden></div><div class=\"c-side\"><button type=\"button\" class=\"c-round c-full2\" data-act=\"full\" aria-pressed=\"false\" aria-label=\"地図を大きく表示\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4.5 9V4.5H9M19.5 9V4.5H15M4.5 15v4.5H9M19.5 15v4.5H15\"/></svg></button><button type=\"button\" class=\"c-round\" data-act=\"locate\" aria-label=\"現在地を表示\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"3.5\"/><circle cx=\"12\" cy=\"12\" r=\"7.5\"/><path d=\"M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22\"/></svg></button><button type=\"button\" class=\"c-round c-cpbtn\" data-act=\"camp\" aria-pressed=\"false\" aria-label=\"地域通貨・ポイント還元・商品券のキャンペーン\" title=\"地域通貨・ポイント還元・商品券\"><span class=\"c-cp-p\" aria-hidden=\"true\">P</span></button><button type=\"button\" class=\"c-round c-rtbtn\" data-act=\"rt\" aria-pressed=\"false\" aria-label=\"電車・バスで行く経路を調べる\" title=\"電車・バスで行く\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle class=\"c-gk-bg\" cx=\"12\" cy=\"12\" r=\"11.5\" fill=\"#fff\" stroke=\"none\"/><path d=\"M12 14.2Q8.59 11.09 4.37 9.38Q2.47 8.7 3.7 6.98A11 11 0 0 1 10.37 3.32L12 7.6L13.63 3.32A11 11 0 0 1 20.3 6.98Q21.53 8.7 19.63 9.38Q15.41 11.09 12 14.2z\" fill=\"#2f9e44\" stroke=\"none\"/><path d=\"M12 13.8c.1 2.3-.2 4.4-.8 6.4\" fill=\"none\" stroke=\"#2f9e44\" stroke-width=\"1.8\"/></svg></button><button type=\"button\" class=\"c-round\" data-act=\"rings\" aria-pressed=\"false\" aria-label=\"徒歩圏を表示\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"13.5\" cy=\"4.5\" r=\"1.7\"/><path d=\"M10 20.5l1.8-5.5 2.7 2.6v2.9M9 12.2l1.6-3.6 3 .8 1.7 2.8 2.7 1M11.8 15l-1-4.6\"/></svg></button><button type=\"button\" class=\"c-round c-nrbtn\" data-act=\"nr\" aria-pressed=\"false\" aria-label=\"近くのおすすめ（現在地か、指定した場所のまわり）\" title=\"近くのおすすめ\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 21.2S5.2 15.4 5.2 9.9a6.8 6.8 0 0 1 13.6 0c0 5.5-6.8 11.3-6.8 11.3z\"/><path d=\"M12 6.1l1.25 2.55 2.8.4-2.03 1.98.48 2.8L12 12.5l-2.5 1.33.48-2.8L7.95 9.05l2.8-.4z\" fill=\"currentColor\" stroke-width=\"1\"/></svg></button><button type=\"button\" class=\"c-round c-sssbtn\" data-act=\"sss\" aria-pressed=\"false\" aria-label=\"SSS：知ると暮らしが変わる場所の一覧\" title=\"知ると暮らしが変わる場所\"><span class=\"c-sss-t\" aria-hidden=\"true\">SSS</span></button><button type=\"button\" class=\"c-round c-trbtn\" data-act=\"trmenu\" aria-expanded=\"false\" aria-label=\"地図の表示を切り替える（背景の地図・ランドマーク・鉄道とバス停・バスの路線・公衆トイレ・無料Wi-Fi）\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 4l8.5 4.5L12 13 3.5 8.5z\"/><path d=\"M3.5 12.5L12 17l8.5-4.5M3.5 16.5L12 21l8.5-4.5\"/></svg></button><button type=\"button\" class=\"c-round c-zoom\" data-act=\"zin\" aria-label=\"拡大\">＋</button><button type=\"button\" class=\"c-round c-zoom\" data-act=\"zout\" aria-label=\"縮小\">−</button></div><div class=\"c-trmenu\" role=\"group\" aria-label=\"地図の表示\" hidden><p class=\"c-trmenu-h\">背景の地図</p><div class=\"c-basemenu\" role=\"group\" aria-label=\"背景の地図\"><button type=\"button\" data-act=\"base\" data-base=\"photo\" aria-pressed=\"true\"><span class=\"c-sw c-sw-photo\"></span>航空写真</button><button type=\"button\" data-act=\"base\" data-base=\"pale\" aria-pressed=\"false\"><span class=\"c-sw c-sw-pale\"></span>淡色地図</button><button type=\"button\" data-act=\"base\" data-base=\"std\" aria-pressed=\"false\"><span class=\"c-sw c-sw-std\"></span>標準地図</button></div><p class=\"c-trmenu-h\">地図に重ねて表示</p><button type=\"button\" data-act=\"tr\" data-k=\"lm\" aria-pressed=\"false\"><span class=\"c-trsw c-trsw-lm\"><svg viewBox=\"0 0 48 48\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M18 46L21.7 20h4.6L30 46z\" fill=\"#8fb0cb\"/><path d=\"M24 45V21M19.6 38.500l8-5.500M28.400 38.500l-8-5.500M20.700 30.500l6-4.500M27.300 30.500l-6-4.500\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"/><path d=\"M18.200 16.500h11.600l-2 5h-7.600z\" fill=\"#4f7698\"/><path d=\"M21.800 11h4.400v6h-4.400z\" fill=\"#8fb0cb\"/><path d=\"M19.700 8.400h8.600l-1.400 3.400h-5.800z\" fill=\"#4f7698\"/><path d=\"M23.100 1h1.800v8h-1.800z\" fill=\"#4f7698\"/></svg></span><span class=\"c-trtx\">ランドマーク<small>スカイツリー・雷門など</small></span></button><button type=\"button\" data-act=\"tr\" data-k=\"l\" aria-pressed=\"false\"><span class=\"c-trsw c-trsw-l\"></span><span class=\"c-trtx\">鉄道の路線</span></button><button type=\"button\" data-act=\"tr\" data-k=\"s\" aria-pressed=\"false\"><span class=\"c-trsw c-trsw-s\"></span><span class=\"c-trtx\">駅<small>拡大すると表示</small></span></button><button type=\"button\" data-act=\"tr\" data-k=\"b\" aria-pressed=\"false\"><span class=\"c-trsw c-trsw-b\"></span><span class=\"c-trtx\">バス停<small>さらに拡大すると表示</small></span></button><button type=\"button\" data-act=\"tr\" data-k=\"bl\" aria-pressed=\"false\"><span class=\"c-trsw c-trsw-bl\"></span><span class=\"c-trtx\">バスの路線<small>都営バスなど・拡大すると表示</small></span></button><button type=\"button\" data-act=\"tr\" data-k=\"w\" aria-pressed=\"false\"><span class=\"c-trsw c-trsw-w\"><i class=\"c-wc\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"7.3\" cy=\"4.6\" r=\"2.3\"/><rect x=\"5\" y=\"8\" width=\"4.6\" height=\"12.6\" rx=\"1.6\"/><circle cx=\"16.7\" cy=\"4.6\" r=\"2.3\"/><path d=\"M16.7 7.8L20.6 16h-2.2v4.6H15V16h-2.2z\"/></svg></i></span><span class=\"c-trtx\">公衆トイレ<small>拡大すると表示</small></span></button><button type=\"button\" data-act=\"tr\" data-k=\"wf\" aria-pressed=\"false\"><span class=\"c-trsw c-trsw-wf\"><i class=\"c-wf\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4.2 9.7A11 11 0 0 1 19.8 9.7\"/><path d=\"M7.05 12.55A7 7 0 0 1 16.95 12.55\"/><path d=\"M9.9 15.4A3 3 0 0 1 14.1 15.4\"/><circle class=\"d\" cx=\"12\" cy=\"17.6\" r=\"1.7\"/></svg></i></span><span class=\"c-trtx\">無料Wi-Fi<small>23区・拡大すると表示</small></span></button><p class=\"c-trmenu-src\">出典：「国土数値情報（<a href=\"https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2025.html\" target=\"_blank\" rel=\"noopener\">鉄道データ</a>・<a href=\"https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-P11-2022.html\" target=\"_blank\" rel=\"noopener\">バス停留所データ</a>）」（国土交通省）を加工して作成。鉄道は2025年度、バス停は2022年度のデータです。</p><p class=\"c-trmenu-src c-bl-src\" hidden></p><p class=\"c-trmenu-src c-wc-src\" hidden></p><p class=\"c-trmenu-src c-wf-src\" hidden></p></div><div class=\"c-ringinfo\" aria-live=\"polite\" hidden></div><div class=\"c-rail\" aria-label=\"地図に出ている場所\"></div><button type=\"button\" class=\"c-round c-scrolldown\" data-act=\"gotoindex\" aria-label=\"地図の下の一覧へ進む\" title=\"下へ進む\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 6v12M6.5 12.5L12 18l5.5-5.5\"/></svg></button><div class=\"c-sheet\" role=\"region\" aria-label=\"選んだ場所の情報\" hidden></div><div class=\"c-taghint\" role=\"status\" hidden><span>暮らす・食べる・出かける・目的別を押すと、その地図の場所が出ます</span><button type=\"button\" data-act=\"taghintx\" aria-label=\"閉じる\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6.5 6.5l11 11M17.5 6.5l-11 11\"/></svg></button></div><div class=\"c-tut\" hidden><div class=\"c-tut-dim\"></div><div class=\"c-tut-dim\"></div><div class=\"c-tut-dim\"></div><div class=\"c-tut-dim\"></div><div class=\"c-tut-block\" hidden></div><div class=\"c-tut-ring\"></div><div class=\"c-tut-pop\" role=\"dialog\" aria-labelledby=\"itbM-tut-t\"><p class=\"c-tut-step\"></p><p class=\"c-tut-text\" id=\"itbM-tut-t\" aria-live=\"polite\"></p><div class=\"c-tut-acts\"><button type=\"button\" class=\"c-tut-skip\" data-act=\"tutskip\">スキップ</button><button type=\"button\" class=\"c-tut-done\" data-act=\"tutdone\" hidden>終わる</button></div></div></div></div><div class=\"c-index needs-js\"><div class=\"c-index-head\"><h3 class=\"c-index-h\">一覧から探す</h3><p class=\"c-index-count\"></p></div><p class=\"c-index-note\">地図と同じ条件で絞り込まれます。町名やエリアを開くと、分類の順に並んでいます。行を押すと、詳しい情報が開きます。</p><p class=\"c-index-empty\" hidden>条件に合う場所が見つかりませんでした。言葉を短くするか、条件を外してください。</p><div class=\"c-groups\"></div></div>";

  function $(s, b) { return (b || root).querySelector(s); }
  function $$(s, b) { return Array.prototype.slice.call((b || root).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(name, cls) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + (cls ? ' class="' + cls + '"' : "") + ">" + (ICONS[name] || "") + "</svg>";
  }
  function norm(s) {
    s = String(s == null ? "" : s);
    if (s.normalize) { s = s.normalize("NFKC"); }
    return s.toLowerCase()
      .replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); })
      .replace(/[\s\u3000]+/g, "");
  }
  // 検索の言葉に分ける（「(」や「・」のような記号だけのものは使わない）
  var ONLY_SIGN = /^[!-\/:-@\[-`{-\u00bf\u2010-\u206f\u2190-\u27bf\u3001-\u3004\u3008-\u3020\u30fb]*$/;
  function words(q) { return String(q || "").replace(/[\u3000]/g, " ").split(/\s+/).map(norm).filter(function (w) { return !ONLY_SIGN.test(w); }); }
  function facet(t) { return t.slice(0, t.indexOf(":")); }
  function label(t) { return t.slice(t.indexOf(":") + 1); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function md(s) { var p = String(s || "").split("-"); return p.length === 3 ? Number(p[1]) + "/" + Number(p[2]) : ""; }
  function jdate(s) { var p = String(s || "").split("-"); return p.length === 3 ? p[0] + "年" + Number(p[1]) + "月" + Number(p[2]) + "日" : ""; }
  function debounce(fn, ms) {
    var t = 0;
    return function () { var a = arguments, self = this; clearTimeout(t); t = setTimeout(function () { fn.apply(self, a); }, ms); };
  }
  function meters(a, b) {
    var r = Math.PI / 180;
    var x = Math.sin((b.lat - a.lat) * r / 2), y = Math.sin((b.lng - a.lng) * r / 2);
    var h = x * x + Math.cos(a.lat * r) * Math.cos(b.lat * r) * y * y;
    return 12742000 * Math.asin(Math.sqrt(h));
  }
  function walkMin(m) { return Math.max(1, Math.ceil(m / 80)); }
  function fmtDist(m) {
    return m < 1000 ? "約" + Math.max(10, Math.round(m / 10) * 10) + "m" : "約" + (m / 1000).toFixed(1) + "km";
  }
  var store = {
    mem: null, // 「？」の案内で試しているあいだは、端末に書かず、ここに書く（試したことを、自分の記録に残さないため）
    get: function (k, def) {
      if (store.mem && store.mem[k] !== undefined) { return JSON.parse(store.mem[k]); }
      try { var v = window.localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; }
    },
    set: function (k, v) {
      if (store.mem && k !== "itbx-m-help-v1") { store.mem[k] = JSON.stringify(v); return; }
      try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    },
  };
  var toastEl = null, toastTimer = 0;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "c-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      root.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    root.classList.add("is-toast");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-on");
      toastTimer = setTimeout(function () { root.classList.remove("is-toast"); }, 350); // 消え終わってから、隠していた吹き出しを出す
    }, 2600);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) { return navigator.clipboard.writeText(text); }
    return new Promise(function (res, rej) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0"; ta.style.top = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) { res(); } else { rej(new Error("copy")); }
    });
  }
  function pageUrl(anchor) { return location.href.split("#")[0] + (anchor ? "#" + anchor : ""); }
  function flash(el) {
    el.classList.remove("is-flash");
    void el.offsetWidth;
    el.classList.add("is-flash");
    setTimeout(function () { el.classList.remove("is-flash"); }, 1600);
  }

  var appMark = null, appHooks = { enter: null };
  function appEnter() {
    if (!appMark && root.parentNode) { appMark = document.createComment(P); root.parentNode.insertBefore(appMark, root); }
    if (root.parentNode !== document.body) { document.body.appendChild(root); }
    root.classList.remove("is-inline");
    root.classList.add("is-app");
    root.style.width = ""; root.style.marginLeft = ""; root.style.maxWidth = "";
    document.documentElement.classList.add(P + "-lock");
    if (appHooks.enter) { appHooks.enter(); }
  }
  function appExit() {
    root.classList.remove("is-app");
    root.classList.add("is-inline");
    document.documentElement.classList.remove(P + "-lock");
    if (appMark && appMark.parentNode) { appMark.parentNode.insertBefore(root, appMark.nextSibling); }
    root.style.width = ""; root.style.marginLeft = ""; root.style.maxWidth = "";
    try { root.scrollIntoView({ block: "center" }); } catch (e) {}
  }
  // 二次元コードの短いリンク（#k=番号,番号…）は、コースの共有リンクの形に直してから読む
  function kLink() {
    var m = /^#k=([\w.,-]{1,600})$/.exec(location.hash);
    if (m) { try { window.history.replaceState(null, "", location.pathname + location.search + "#c=" + encodeURIComponent(JSON.stringify({ k: m[1].split(",").filter(Boolean) }))); } catch (e) {} }
  }
  kLink();
  // ---- 二次元コード（QRコード）を作る。文字は1バイトずつ、誤り訂正はM（15%まで欠けても読める）。長すぎるときは空を返す ----
  // 規格（JIS X 0510／ISO/IEC 18004）の手順どおり：データ → 誤り訂正 → 並べる → 8通りの模様のうち、読みにくい形がいちばん少ないものを選ぶ
  var QR_EC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28],
    QR_BL = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21];
  function qrMake(text) {
    var by = [], i, j, k, v, raw, cap, bits = [], EX = [], LG = [], size, M, F, n, len;
    text = unescape(encodeURIComponent(text));
    for (i = 0; i < text.length; i++) { by.push(text.charCodeAt(i)); }
    function rawBits(x) {
      var r = (16 * x + 128) * x + 64, a;
      if (x >= 2) { a = Math.floor(x / 7) + 2; r -= (25 * a - 10) * a - 55; if (x >= 7) { r -= 36; } }
      return r;
    }
    for (v = 1; v < QR_EC.length; v++) {
      raw = Math.floor(rawBits(v) / 8);
      cap = raw - QR_EC[v] * QR_BL[v];
      if (4 + (v < 10 ? 8 : 16) + by.length * 8 <= cap * 8) { break; }
    }
    if (v >= QR_EC.length) { return null; }
    function push(x, l) { for (var b = l - 1; b >= 0; b--) { bits.push((x >>> b) & 1); } }
    push(4, 4);
    push(by.length, v < 10 ? 8 : 16);
    by.forEach(function (x) { push(x, 8); });
    push(0, Math.min(4, cap * 8 - bits.length));
    push(0, (8 - bits.length % 8) % 8);
    for (i = 236; bits.length < cap * 8; i ^= 236 ^ 17) { push(i, 8); }
    var data = [];
    for (i = 0; i < bits.length; i += 8) { for (k = 0, j = 0; j < 8; j++) { k = k << 1 | bits[i + j]; } data.push(k); }
    // 誤り訂正（リード・ソロモン符号）
    for (i = 0, k = 1; i < 255; i++) { EX[i] = k; LG[k] = i; k <<= 1; if (k & 256) { k ^= 285; } }
    function mul(a, b) { return a && b ? EX[(LG[a] + LG[b]) % 255] : 0; }
    var ec = QR_EC[v], gen = [1];
    for (i = 0; i < ec; i++) {
      gen.push(0);
      for (j = gen.length - 1; j > 0; j--) { gen[j] = gen[j - 1] ^ mul(gen[j], EX[i]); }
      gen[0] = mul(gen[0], EX[i]);
    }
    gen.reverse(); // 高い次数から
    var nb = QR_BL[v], shortN = nb - raw % nb, shortL = Math.floor(raw / nb) - ec, D = [], E = [], out = [], p = 0;
    for (i = 0; i < nb; i++) {
      var d = data.slice(p, p + shortL + (i < shortN ? 0 : 1)), r = [], f;
      p += d.length;
      for (j = 0; j < ec; j++) { r.push(0); }
      for (j = 0; j < d.length; j++) {
        f = d[j] ^ r.shift();
        r.push(0);
        for (k = 0; k < ec; k++) { r[k] ^= mul(gen[k + 1], f); }
      }
      D.push(d); E.push(r);
    }
    for (i = 0; i <= shortL; i++) { for (j = 0; j < nb; j++) { if (i < D[j].length) { out.push(D[j][i]); } } }
    for (i = 0; i < ec; i++) { for (j = 0; j < nb; j++) { out.push(E[j][i]); } }
    // 目印を置く（F＝模様をかけない所）
    size = v * 4 + 17;
    M = []; F = [];
    for (i = 0; i < size; i++) { M.push([]); F.push([]); for (j = 0; j < size; j++) { M[i].push(0); F[i].push(0); } }
    function set(y, x, on) { M[y][x] = on ? 1 : 0; F[y][x] = 1; }
    for (i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [3, size - 4], [size - 4, 3]].forEach(function (c) {
      for (var dy = -4; dy <= 4; dy++) { for (var dx = -4; dx <= 4; dx++) { var q = Math.max(Math.abs(dy), Math.abs(dx)), y = c[0] + dy, x = c[1] + dx; if (y >= 0 && y < size && x >= 0 && x < size) { set(y, x, q !== 2 && q !== 4); } } }
    });
    if (v > 1) {
      var na = Math.floor(v / 7) + 2, st = Math.floor((v * 8 + na * 3 + 5) / (na * 4 - 4)) * 2, al = [6];
      for (k = size - 7; al.length < na; k -= st) { al.splice(1, 0, k); }
      al.forEach(function (y, a) {
        al.forEach(function (x, b) {
          if ((a === 0 && b === 0) || (a === 0 && b === na - 1) || (a === na - 1 && b === 0)) { return; }
          for (var dy = -2; dy <= 2; dy++) { for (var dx = -2; dx <= 2; dx++) { set(y + dy, x + dx, Math.max(Math.abs(dy), Math.abs(dx)) !== 1); } }
        });
      });
    }
    function fmt(mask) {
      var x = mask, c = x, b, z; // 誤り訂正 M の印は 00
      for (b = 0; b < 10; b++) { c = c << 1 ^ (c >>> 9) * 1335; }
      b = (x << 10 | c) ^ 21522;
      function bit(q) { return (b >>> q) & 1; }
      for (z = 0; z <= 5; z++) { set(z, 8, bit(z)); }
      set(7, 8, bit(6)); set(8, 8, bit(7)); set(8, 7, bit(8));
      for (z = 9; z < 15; z++) { set(8, 14 - z, bit(z)); }
      for (z = 0; z < 8; z++) { set(8, size - 1 - z, bit(z)); }
      for (z = 8; z < 15; z++) { set(size - 15 + z, 8, bit(z)); }
      set(size - 8, 8, 1);
    }
    fmt(0);
    if (v >= 7) {
      for (i = 0, k = v; i < 12; i++) { k = k << 1 ^ (k >>> 11) * 7973; }
      k = v << 12 | k;
      for (i = 0; i < 18; i++) { set(size - 11 + i % 3, Math.floor(i / 3), (k >>> i) & 1); set(Math.floor(i / 3), size - 11 + i % 3, (k >>> i) & 1); }
    }
    // データを右下から、2列ずつ上下に折り返して置く
    for (n = 0, len = out.length * 8, i = size - 1; i >= 1; i -= 2) {
      if (i === 6) { i = 5; }
      for (j = 0; j < size; j++) {
        for (k = 0; k < 2; k++) {
          var cx = i - k, cy = ((i + 1) & 2) === 0 ? size - 1 - j : j;
          if (!F[cy][cx] && n < len) { M[cy][cx] = (out[n >>> 3] >>> (7 - (n & 7))) & 1; n++; }
        }
      }
    }
    var MK = [function (y, x) { return (x + y) % 2; }, function (y) { return y % 2; }, function (y, x) { return x % 3; }, function (y, x) { return (x + y) % 3; },
      function (y, x) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2; }, function (y, x) { return x * y % 2 + x * y % 3; }, function (y, x) { return (x * y % 2 + x * y % 3) % 2; }, function (y, x) { return ((x + y) % 2 + x * y % 3) % 2; }];
    function flip(m) { for (var y = 0; y < size; y++) { for (var x = 0; x < size; x++) { if (!F[y][x] && MK[m](y, x) === 0) { M[y][x] ^= 1; } } } }
    function score() {
      var s = 0, dark = 0, y, x, a, b;
      function line(get) {
        for (var u = 0; u < size; u++) {
          var run = 0, c = -1, h = "";
          for (var w = 0; w < size; w++) { var g = get(u, w); h += g; if (g === c) { run++; if (run === 5) { s += 3; } else if (run > 5) { s++; } } else { c = g; run = 1; } }
          h = "0000" + h + "0000";
          for (w = h.indexOf("1011101"); w !== -1; w = h.indexOf("1011101", w + 1)) { if (h.slice(w - 4, w) === "0000") { s += 40; } if (h.slice(w + 7, w + 11) === "0000") { s += 40; } }
        }
      }
      line(function (u, w) { return M[u][w]; });
      line(function (u, w) { return M[w][u]; });
      for (y = 0; y < size; y++) { for (x = 0; x < size; x++) { a = M[y][x]; dark += a; if (y && x) { b = a + M[y - 1][x] + M[y][x - 1] + M[y - 1][x - 1]; if (b === 0 || b === 4) { s += 3; } } } }
      return s + Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
    }
    var best = 0, low = 1e9;
    for (i = 0; i < 8; i++) { flip(i); fmt(i); k = score(); if (k < low) { low = k; best = i; } flip(i); }
    flip(best); fmt(best);
    return M;
  }
  function qrSvg(text) {
    var m = qrMake(text), d = "", n, y, x, w;
    if (!m) { return ""; }
    n = m.length;
    for (y = 0; y < n; y++) { for (x = 0; x < n; x++) { if (!m[y][x]) { continue; } for (w = 1; x + w < n && m[y][x + w]; w++) {} d += "M" + (x + 4) + " " + (y + 4) + "h" + w + "v1h-" + w + "z"; x += w; } }
    return '<svg class="c-qr-s" viewBox="0 0 ' + (n + 8) + " " + (n + 8) + '" role="img" aria-label="リンクの二次元コード" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h' + (n + 8) + "v" + (n + 8) + 'H0z"/><path fill="#111" d="' + d + '"/></svg>';
  }
  // 記事のページ（.html）や共有リンクで開いたときは、最初から画面いっぱいにする
  if (/\.html$/.test(location.pathname) || new RegExp("^#(c=|" + P + "-)").test(location.hash)) { appEnter(); }
  var WIDE_GUT = 16, WIDE_MAX = 1920, WIDE_MIN_GAIN = 24;
  function widen() {
    var s = root.style;
    s.width = ""; s.marginLeft = ""; s.maxWidth = "";
    if (root.classList.contains("is-app") || root.classList.contains("is-inline")) { return; }
    var vw = document.documentElement.clientWidth, r = root.getBoundingClientRect();
    var w = Math.min(vw - 2 * WIDE_GUT, WIDE_MAX);
    if (w - r.width < WIDE_MIN_GAIN) { return; }
    var x0 = r.left + (window.pageXOffset || 0);
    s.maxWidth = "none";
    s.width = Math.round(w) + "px";
    s.marginLeft = Math.round((vw - w) / 2 - x0) + "px";
    for (var a = root.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
      if (window.getComputedStyle(a).overflowX !== "visible") { a.style.overflow = "visible"; }
    }
  }
  if (CFG.wide) {
    widen();
    var rewiden = debounce(widen, 100), lastW = {};
    window.addEventListener("resize", rewiden);
    if (window.ResizeObserver) {
      [document.documentElement, root.parentElement].forEach(function (el, k) {
        if (!el) { return; }
        new ResizeObserver(function () { var cw = el.clientWidth; if (cw !== lastW[k]) { lastW[k] = cw; rewiden(); } }).observe(el);
      });
    }
  }

  function giveUp() {
    root.classList.remove("is-js", "is-app", "is-inline");
    root.classList.add("is-nojs");
    document.documentElement.classList.remove(P + "-lock");
    if (appMark && appMark.parentNode) { appMark.parentNode.insertBefore(root, appMark.nextSibling); }
    root.innerHTML = '<p class="c-fail">地図を読み込めませんでした。通信の状態を確かめて、ページを読み込み直してください。</p>';
  }
  function addLink(id, rel, href, sri) {
    if (document.getElementById(id)) { return; }
    var l = document.createElement("link");
    l.id = id; l.rel = rel; l.href = href;
    if (sri !== undefined) { l.crossOrigin = ""; if (sri) { l.integrity = sri; } }
    document.head.appendChild(l);
  }
  function loadScript(url, sri) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = url; s.crossOrigin = ""; if (sri) { s.integrity = sri; }
      s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  var LF = "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/";
  addLink(P + "-f1", "preconnect", "https://fonts.googleapis.com");
  addLink(P + "-f2", "preconnect", "https://fonts.gstatic.com", "");
  addLink(P + "-f3", "stylesheet", "https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700;900&display=swap");
  addLink(P + "-lf", "stylesheet", LF + "leaflet.css", "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=");
  function cssReady() {
    // スタイルが届く前に地図を組み立てると大きさがずれるので、届くまで待つ
    return new Promise(function (res) {
      var links = document.querySelectorAll('link[rel="stylesheet"]'), l = null;
      for (var i = 0; i < links.length; i++) { if (/\/app\.css(\?|$)/.test(links[i].href)) { l = links[i]; } }
      if (!l || l.sheet) { res(); return; }
      l.addEventListener("load", res);
      l.addEventListener("error", res);
      setTimeout(res, 8000);
    });
  }
  // 区（市）ごとのファイル（idx.json と d/区のコード.json）から、最初に映る区と、共有リンクの場所の区の分だけを読む。
  // idx.json が読めないときは、前の形（data.json と kanko.json）で全部を読む
  function getJSON(u) { return fetch(BASE + u).then(function (r) { if (!r.ok) { throw new Error(u); } return r.json(); }); }
  var QIDX_P = null;
  function qIndex() {
    // 検索と共有リンクに使う目次（場所ごとの id・区・名前）。使うときに1回だけ読む
    // 読めなかったときは、次に使うときに読み直す
    if (!QIDX_P) { QIDX_P = getJSON("q.json").then(function (j) { return j && j.q ? j : { q: [] }; }, function () { QIDX_P = null; return { q: [] }; }); }
    return QIDX_P;
  }
  function hashState() {
    if (location.hash.indexOf("#c=") !== 0) { return {}; }
    try { var o = JSON.parse(decodeURIComponent(location.hash.slice(3))); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; }
  }
  function boxHit(bb, s, w, n, e) { return !!bb && bb[0] <= n && bb[2] >= s && bb[1] <= e && bb[3] >= w; }
  function firstCodes(X) {
    // 最初の画面は、まん中にある区（板橋区）だけで出す。画面に映るほかの区は、出したあとに ensureView で読む
    var one = X.files.filter(function (f) { return f[0] === "13119"; });
    if (one.length) { return ["13119"]; }
    return X.files.filter(function (f) { return boxHit(f[3], 35.74, 139.64, 35.79, 139.73); }).map(function (f) { return f[0]; });
  }
  function codesOfIds(X, ids) {
    return qIndex().then(function (Q) {
      var want = {}, codes = {};
      ids.forEach(function (id) { want[id] = 1; });
      Q.q.forEach(function (e) {
        if (!want[e[0]]) { return; }
        X.files.forEach(function (f) { if (f[1] === X.meta.areas[e[1]]) { codes[f[0]] = 1; } });
      });
      return Object.keys(codes);
    });
  }
  // 端末の見分け：hand＝スマホ・タブレット版、desk＝PC版（くわしくは start の中の「スマホ・タブレット版とPC版」）
  var DEV_KEY = "itbx-m-dev-v1";
  function handAuto() {
    var ua = navigator.userAgent || "", co = false;
    try { co = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches); } catch (e) {}
    return co || /iPhone|iPod|iPad|Android/.test(ua) || (/Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1) ? "hand" : "desk";
  }
  function devPick() { var p = store.get(DEV_KEY, ""); return p === "hand" || p === "desk" ? p : ""; }
  function bootData() {
    return getJSON("idx.json").then(function (X) {
      if (!X || X.v !== 2 || !X.files) { throw new Error("idx"); }
      var st = hashState(), codes = firstCodes(X), ids = [], al = X.al || {};
      if (typeof st.s === "string") { ids.push(st.s); }
      if (Array.isArray(st.k)) { ids = ids.concat(st.k.filter(function (x) { return typeof x === "string"; })); }
      if (location.hash.indexOf("#" + P + "-") === 0) { ids.push(location.hash.slice(P.length + 2)); }
      ids = ids.map(function (id) { return al[id] || id; });
      if (typeof st.a === "string") { X.files.forEach(function (f) { if (f[1] === st.a) { codes.push(f[0]); } }); }
      return (ids.length ? codesOfIds(X, ids) : Promise.resolve([])).then(function (more) {
        var want = codes.concat(more).filter(function (c, i, a) { return a.indexOf(c) === i; });
        // スマホ・タブレット版で、リンクなしで開いたとき（最初の画面は「食べる」）は、板橋区の飲食店だけを先に読む。残りは、要るときに読む
        // （開き直したときの「食べる」だけのリンクも同じ。検索・場所・コースなどが入っているリンクのときは、全部を読む）
        var lite = !!X.pt && (devPick() || handAuto()) === "hand" && (!location.hash || (st.u === "food" && Object.keys(st).every(function (k) { return "uopyeb".indexOf(k) !== -1; })));
        return Promise.all(want.map(function (c) { return getJSON("d/" + c + (lite && X.pt[c] ? "a" : "") + ".json").then(function (j) { return [c, j.items || []]; }); })).then(function (parts) {
          var D = { meta: X.meta, items: [] };
          X.loaded = {};
          X.part = {};
          parts.forEach(function (p) { (lite && X.pt[p[0]] ? X.part : X.loaded)[p[0]] = 1; p[1].forEach(function (o) { D.items.push(o); }); });
          return { D: D, K: null, X: X };
        });
      });
    }).catch(function () {
      return Promise.all([getJSON("data.json"), getJSON("kanko.json").catch(function () { return null; })]).then(function (a) { return { D: a[0], K: a[1], X: null }; });
    });
  }
  Promise.all([
    bootData(),
    window.L && window.L.map ? null : loadScript(LF + "leaflet.js", "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=").catch(function () { return null; }),
    cssReady(),
  ]).then(function (a) {
    root.classList.remove("is-nojs");
    root.classList.add("is-js");
    root.innerHTML = SKELETON;
    try { start(a[0].D, a[0].K, a[0].X); } catch (e) { if (window.console) { window.console.error(e); } giveUp(); }
  }, giveUp);

  // 東京23区の観光スポット（kanko.json）を、地図のデータに足す
  var KK = { src: [], made: "" };
  var KK_PURP = { key: "kanko", label: "観光", short: "観光", name: "東京23区の観光スポット", icon: "camera", color: "#8a6a00", cats: [], tags: [], kinds: [], wide: true, pre: "東京23区・" };
  function kkMerge(D, K) {
    try {
      if (!K || K.v !== 1 || !K.items || !K.items.length) { return false; }
      var M = D.meta, aI = {}, tI = {}, lI = {}, byI = {};
      M.areas.forEach(function (v, i) { aI[v] = i; });
      M.tags.forEach(function (v, i) { tI[v] = i; });
      M.labels.forEach(function (v, i) { lI[v] = i; });
      D.items.forEach(function (o) { byI[o.i] = o; });
      var areas = M.areas.slice(), tags = M.tags.slice(), labels = M.labels.slice();
      function idx(map, arr, v) { if (map[v] === undefined) { map[v] = arr.length; arr.push(v); } return map[v]; }
      var aMap = K.areas.map(function (v) { return idx(aI, areas, v); });
      var tMap = K.tags.map(function (v) { return idx(tI, tags, v); });
      var lMap = K.labels.map(function (v) { return idx(lI, labels, v); });
      var add = K.items.filter(function (o) { return !byI[o.i]; }).map(function (o) {
        var x = {};
        Object.keys(o).forEach(function (k) { x[k] = o[k]; });
        x.a = aMap[o.a];
        x.tg = o.tg.map(function (k) { return tMap[k]; });
        x.sp = (o.sp || []).map(function (s) { return [lMap[s[0]], s[1]]; });
        x.kk = 1;
        return x;
      });
      var same = K.same.filter(function (s) { return byI[s[0]]; });
      // ここから先は失敗しない書き換えだけ
      areas.slice(M.areas.length).forEach(function (v) { M.areas.push(v); });
      tags.slice(M.tags.length).forEach(function (v) { M.tags.push(v); });
      labels.slice(M.labels.length).forEach(function (v) { M.labels.push(v); });
      K.facets.forEach(function (f) { if (!M.facets.some(function (g) { return g[0] === f[0]; })) { M.facets.push(f); } });
      Object.keys(K.cats).forEach(function (c) { if (!M.cats[c]) { M.cats[c] = K.cats[c]; } });
      same.forEach(function (s) {
        var o = byI[s[0]];
        s[1].forEach(function (k) { var t = tMap[k]; if (o.tg.indexOf(t) === -1) { o.tg.push(t); } });
      });
      add.forEach(function (o) { D.items.push(o); });
      KK_PURP.tags = K.kinds.map(function (k) { return "観光:" + k[0]; });
      KK_PURP.kinds = K.kinds.map(function (k) { return ["t:観光:" + k[0], k[1], k[2], k[3]]; });
      
      KK.src = K.src || [];
      KK.made = K.made || "";
      return true;
    } catch (e) {
      if (window.console) { window.console.error(e); }
      return false;
    }
  }
  function kkSetup(kk) {
    // 区ごとのファイルのときの、観光の目的の設定（kanko.json を足すときの kkMerge の後半と同じ）
    if (!kk || !kk.kinds || !kk.kinds.length) { return; }
    KK_PURP.tags = kk.kinds.map(function (k) { return "観光:" + k[0]; });
    KK_PURP.kinds = kk.kinds.map(function (k) { return ["t:観光:" + k[0], k[1], k[2], k[3]]; });
    
    KK.src = kk.src || [];
    KK.made = kk.made || "";
  }
  function start(D, K, X) {
    // まとめた場所・番号の変わった場所：前の番号 → 今の番号（保存したコース・行った記録・共有リンクを、今の場所につなぐ）
    var ALIAS = (X && X.al) || {};
    function idNow(id) { return typeof id === "string" && Object.prototype.hasOwnProperty.call(ALIAS, id) ? ALIAS[id] : id; }
    if (K) { kkMerge(D, K); }
    if (X) { kkSetup(X.kk); }
    var M = D.meta, TAGS = M.tags, LABELS = M.labels, CATS = M.cats, AREAS = M.areas, KANA = M.kana;
    (CFG.cgroups || []).forEach(function (g) { g.cats.forEach(function (c) { if (CATS[c]) { CATS[c].color = g.color; } }); });
    Object.keys(CFG.caticon || {}).forEach(function (c) { if (CATS[c]) { CATS[c].icon = CFG.caticon[c]; } });
    Object.keys(CFG.fcatcol || {}).forEach(function (c) { if (CATS[c]) { CATS[c].color = CFG.fcatcol[c]; } });
    Object.keys(CFG.lcatcol || {}).forEach(function (c) { if (CATS[c]) { CATS[c].color = CFG.lcatcol[c]; } });
    Object.keys(CFG.ocatcol || {}).forEach(function (c) { if (CATS[c]) { CATS[c].color = CFG.ocatcol[c]; } });
    var NICHE = {};
    M.facets.forEach(function (f) { NICHE[f[0]] = f[1] === 1; });
    var CAT_IDS = Object.keys(CATS).sort(function (a, b) { return Number(a) - Number(b); });
    var CAT_RANK = {};
    CAT_IDS.forEach(function (c, i) { CAT_RANK[c] = i; });
    function kana(t) { return KANA[t] || t; }

    var NO_INDEX = { "情報源": 1, "状態": 1, "Wi-Fiの場所": 1 };
    // 期間のあるお知らせ（wh：[始まる日, 終わる日, 状態, 文]）。文は終わる日まで出し、状態（休館中など）は期間の間だけ付ける
    var TODAY = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
    function whNow(list) {
      var r = { s: "", t: [] };
      (list || []).forEach(function (w) {
        if (w[1] && TODAY > w[1]) { return; }
        if (w[3]) { r.t.push(w[3]); }
        if (!r.s && w[2] && (!w[0] || TODAY >= w[0])) { r.s = w[2]; }
      });
      return r;
    }
    function mkItem(o, i) {
      var tags = o.tg.map(function (k) { return TAGS[k]; });
      var set = {}, wh = whNow(o.wh);
      tags.forEach(function (t) { set[t] = 1; });
      var it = {
        id: o.i, i: i, cat: o.c, sub: o.s || "", name: o.n, official: o.on || "", aka: o.k || "", town: o.t, area: AREAS[o.a], addr: o.ad || "",
        lat: typeof o.y === "number" ? o.y : null, lng: typeof o.x === "number" ? o.x : null,
        approx: !!(o.f & 1), thin: !!(o.f & 2), listOnly: !!(o.f & 4), coarse: !!(o.f & 8), filled: !!(o.f & 16), mappos: !!(o.f & 32), nosrc: !!(o.f & 64), block: !!(o.f & 128), study: !!(o.f & 256), posSrc: o.pq || null, lead: o.ld || "",
        specs: (o.sp || []).map(function (s) { return [LABELS[s[0]], s[1]]; }), tags: tags, set: set,
        url: o.u || "", sources: o.so || [], phones: o.ph || [], telNote: o.tn || "", status: wh.s || o.st || "", sameAs: o.sa || "",
        notices: wh.t.concat(o.no || []), related: o.re || [], unknown: (o.un || []).map(function (k) { return LABELS[k]; }), checked: o.ck || M.date,
        twin: o.dk || "",
      };
      it.has = function (t) { return set[t] === 1; };
      it.pin = it.lat !== null && !it.sameAs;
      it.oh = o.oh || null;
      it.shut = (o.wh || []).filter(function (w) { return /^(休館中|工事中|休止中)$/.test(w[2] || ""); }); // 閉まる期間
      it.st = o.sd || null;
      it.rk = o.rk || null;
      it.ofc = o.of || 0;
      it.kd = o.kd || "";
      it.gq = o.gq === 1 ? o.n + " " + (o.ad || "") : o.gq || ""; // 1＝「名前 住所」
      it.gm = it.gq ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(it.gq) : o.gu || "";
      it.g = typeof o.g === "number" ? o.g : -1;
      it.food = Number(o.c) >= 100;
      it.kk = !!o.kk;
      it.pk = o.pk || 0;
      it.os = o.os || "";
      it.kn = !!o.kn;
      it.md = o.md || "";
      it.lq = typeof o.lq === "number" ? o.lq : -1;
      it.mk = !!o.mk;
      it.bf = o.bf || null;
      it.em = o.em || null;
      it.sk = o.sk || "";
      it.mn = !!o.mn;
      if (it.mn) { it.wd = o.wd || ""; }
      if (it.kk) { it.wp = o.wp || ""; it.wd = o.wd || ""; it.ks = o.ks || []; it.ul = o.ul || ""; }
      return it;
    }
    var items = D.items.map(mkItem);
    var byId = {};
    items.forEach(function (it) { byId[it.id] = it; });
    root.addEventListener("error", function (e) {
      var t = e.target, f = t && t.tagName === "IMG" && t.closest ? t.closest(".c-photo") : null;
      if (!f) { return; }
      var fb = t.getAttribute("data-fb");
      if (fb && t.getAttribute("src") !== fb) { t.removeAttribute("srcset"); t.setAttribute("src", fb); return; }
      f.parentNode.removeChild(f);
    }, true);
    var pins = items.filter(function (it) { return it.pin; });
    (function () {
      // 使い方の説明と「行った場所」の数を、足した観光スポットの分も入れた数にする
      var nk = X ? X.n.kanko : items.filter(function (it) { return it.tags.some(function (t) { return t.indexOf("観光:") === 0; }); }).length, lead = $(".c-guide-lead"), w = $(".c-stat-went");
      if (lead) { lead.textContent = "23区と周辺の暮らしの施設、板橋と周辺の飲食店、23区のお出かけ先、あわせて" + (X ? X.n.all : items.length).toLocaleString("ja-JP") + "か所を、1つの地図と一覧から探せます。"; }
      if (w && w.nextElementSibling) { w.nextElementSibling.textContent = "/" + (X ? X.n.all : items.length) + "か所"; }
    })();

    function spec(it, names) {
      for (var k = 0; k < it.specs.length; k++) { if (names.indexOf(it.specs[k][0]) !== -1) { return it.specs[k][1]; } }
      return "";
    }
    function tagWords(it) {
      return it.tags.filter(function (t) { return !NO_INDEX[facet(t)] && !/:なし$/.test(t); }).map(function (t) {
        var f = facet(t), v = label(t);
        return f === "駐車場" || f === "駐輪場" ? f + v : f === "最寄り駅" ? v + "駅" : v;
      }).join("\u0001");
    }
    function addText(it) {
      it.text = norm([it.name, it.official, it.aka, it.addr, it.area, it.town, it.lead, spec(it, ["できること", "補足"]), spec(it, ["文化財"]), tagWords(it),
        CATS[it.cat].name, M.subs[it.sub] || ""].join("\u0001").replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, "$1"));
      it.near = it.sk ? norm(it.sk) : ""; // 近くの老舗などの名前。店の名前を入れたときだけ当てる（「ラーメン」で神社が出ないように）
    }
    items.forEach(addText);

    var SYN = {};
    [
      ["プール", "プール", "水泳"], ["水泳", "水泳", "プール"], ["泳ぐ", "水泳", "プール"],
      ["ジム", "ジム", "筋トレ", "トレーニング"], ["筋トレ", "筋トレ", "ジム", "トレーニング"], ["トレーニング", "トレーニング", "筋トレ", "ジム"],
      ["自習", "自習", "学習席", "勉強"], ["勉強", "勉強", "学習席", "自習"], ["パソコン", "pc", "パソコン"],
      ["子ども", "子ども", "子連れ", "児童", "こども"], ["こども", "こども", "子ども", "子連れ", "児童"], ["子供", "子ども", "子連れ", "児童", "子供"],
      ["キッズ", "キッズ", "子ども", "子連れ"], ["赤ちゃん", "赤ちゃん", "乳幼児", "授乳", "おむつ"], ["ベビー", "ベビー", "乳幼児", "授乳", "おむつ"],
      ["雨", "雨", "屋内"], ["タダ", "無料"], ["bbq", "bbq", "バーベキュー"], ["バーベキュー", "バーベキュー", "bbq"],
      ["バスケ", "バスケ"], ["wifi", "wi-fi", "wifi"], ["ワイファイ", "wi-fi"], ["花見", "花見", "桜"], ["お花見", "桜", "花見"],
      ["買い物", "買い物", "商店街", "商店会"], ["商店街", "商店街", "商店会", "商店通り"], ["会議室", "会議室", "貸室"],
      ["体育館", "体育館", "体育室"], ["散歩", "散歩", "公園", "緑地", "緑道"], ["遊具", "遊具", "遊び場"],
      ["お寺", "寺"], ["寺院", "寺"], ["史跡", "史跡", "旧跡", "遺跡", "文化財"], ["歴史", "歴史", "史跡", "文化財"],
    ].concat(CFG.syn || []).forEach(function (r) { SYN[norm(r[0])] = r.slice(1).map(norm); });
    // 「ラーメン屋」「パン屋さん」のように「屋」を付けた言葉でも、料理の名前で探す
    [["ラーメン"], ["中華", "中国料理"], ["寿司"], ["すし"], ["鮨"], ["そば"], ["蕎麦"], ["うどん"], ["焼肉"], ["焼き肉"], ["焼鳥", "焼き鳥", "やきとり"], ["焼き鳥", "焼鳥", "やきとり"], ["カレー"], ["とんかつ"], ["天ぷら"],
      ["お好み焼き"], ["餃子"], ["牛丼"], ["定食"], ["弁当", "惣菜"], ["おにぎり"], ["唐揚げ", "からあげ"], ["ハンバーガー"], ["パン", "ベーカリー", "ブーランジェリー"], ["ケーキ", "洋菓子", "パティスリー"], ["和菓子"], ["お菓子", "菓子"],
      ["団子", "だんご"], ["たい焼き", "鯛焼き"], ["コーヒー"]].forEach(function (r) {
      ["屋", "屋さん"].forEach(function (y) {
        var k = norm(r[0] + y), a = [k];
        if (isSyn(k)) { return; }
        r.forEach(function (x) { altsOf(norm(x)).forEach(function (w) { if (a.indexOf(w) === -1) { a.push(w); } }); });
        SYN[k] = a;
      });
    });
    var WORD_CH = /[0-9a-zぁ-ゖー々〆ヵヶ\u3400-\u9fff]/;
    function wordAt(tx, a) {
      for (var q = tx.indexOf(a); q !== -1; q = tx.indexOf(a, q + 1)) { if (q === 0 || !WORD_CH.test(tx.charAt(q - 1))) { return true; } }
      return false;
    }
    // 「〜駅」の検索：最寄り駅（タグと、地図に出す最寄り駅）が同じ駅か、名前・説明に、その駅名が頭から出てくる場所だけに当てる
    function stationHit(it, a) {
      var stem = a.slice(0, -1);
      if (!it._stn) {
        it._stn = it.tags.filter(function (t) { return facet(t) === "最寄り駅"; }).map(function (t) { return norm(label(t)); });
        if (it.st && it.st[0]) { it._stn.push(norm(it.st[0])); }
      }
      if (it._stn.indexOf(stem) !== -1) { return true; }
      return [it.name, it.official, it.aka, it.lead].some(function (x) { return !!x && wordAt(norm(x), a); });
    }
    function isSyn(w) { return Object.prototype.hasOwnProperty.call(SYN, w); }
    function altsOf(w) { return isSyn(w) ? SYN[w] : [w]; }
    // 「すし」「そば」「バー」のような短いかなの言葉は、「サイエンスショー」「ハンバーガー」の途中に当たらないように、前がかなでない所だけを見る
    var KANA3 = /^[ぁ-ゖー]{1,3}$/, KANA1 = /[ぁ-ゖー]/, BAR = /(^|[^かる])ばー(?![ぁ-ゖー])/;
    function kanaAt(tx, a) {
      for (var q = tx.indexOf(a); q !== -1; q = tx.indexOf(a, q + 1)) { if (q === 0 || !KANA1.test(tx.charAt(q - 1))) { return true; } }
      return false;
    }
    function match(it, w) {
      var gen = isSyn(w), alts = altsOf(w);
      for (var k = 0; k < alts.length; k++) {
        var a = alts[k];
        if (a === "ばー") { if (BAR.test(it.text.replace(/どりんくばー/g, ""))) { return true; } continue; }
        if (gen && KANA3.test(a)) { if (kanaAt(it.text, a)) { return true; } continue; }
        if (a.length >= 2 && a.charAt(a.length - 1) === "駅") { if (stationHit(it, a)) { return true; } continue; }
        if (it.text.indexOf(a) !== -1 || (!gen && it.near && it.near.indexOf(a) !== -1)) { return true; }
      }
      var cm = CHOME.exec(w);
      return !!cm && chomeHit(it, cm);
    }
    // 「成増3丁目」「西新宿二丁目」：住所は「成増3-13-1」の形なので、町名と丁目の数字で見る
    var CHOME = /^(.+?)([0-9]{1,2}|[一二三四五六七八九十]{1,2})丁目$/, KNUM = { "一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9, "十": 10 };
    function chomeHit(it, m) {
      if (it._ad === undefined) { it._ad = norm(it.addr).replace(/([0-9]+)丁目/g, "$1-"); }
      var n = /[0-9]/.test(m[2]) ? m[2] : m[2].length === 2 ? 10 + KNUM[m[2].charAt(1)] : KNUM[m[2]], t = m[1] + n, i = it._ad.indexOf(t), c = it._ad.charAt(i + t.length);
      return i !== -1 && (i === 0 || /[区市町、]/.test(it._ad.charAt(i - 1))) && !/[0-9]/.test(c);
    }

    var STUDY = ["学習・PC:学習席・自習スペース", "学習・PC:PC席", "学習・PC:持ち込みPC席"];
    var PARK = ["駐車場:あり", "駐車場:有料", "駐車場:無料", "駐車場:無料の時間あり"];
    function anyOf(it, list) { for (var k = 0; k < list.length; k++) { if (it.has(list[k])) { return true; } } return false; }
    function addBadges(it) {
      var b = [];
      if (it.has("料金:無料")) { b.push(["yen", "無料"]); }
      if (it.has("子連れ:子連れ向け")) { b.push(["stroller", "子連れ"]); }
      if (it.has("時間・天候:屋内")) { b.push(["home", "屋内"]); }
      if (anyOf(it, STUDY)) { b.push(["laptop", "自習・PC"]); }
      if (it.has("設備:TOKYO FREE Wi-Fi") || it.has("設備:区の無料Wi-Fi")) { b.push(["wifi", "無料Wi-Fi"]); } else if (it.has("学習・PC:Wi-Fi")) { b.push(["wifi", "Wi-Fi"]); }
      if (anyOf(it, PARK)) { b.push(["parking", "駐車場"]); }
      if (it.has("時間・天候:24時間")) { b.push(["moon", "24時間"]); } else if (it.has("時間・天候:夜21時以降も開いている")) { b.push(["moon", "夜21時以降も"]); }
      it.badges = b;
    }
    items.forEach(addBadges);
    function badgeHTML(it, compact) {
      if (!it.badges.length) { return ""; }
      return '<span class="c-bds' + (compact ? " is-compact" : "") + '">' + it.badges.map(function (x) {
        return '<span class="c-bd"' + (compact ? ' title="' + x[1] + '"' : "") + ">" + icon(x[0]) + '<span class="c-bd-t">' + x[1] + "</span></span>";
      }).join("") + "</span>";
    }
    function statusOf(it) {
      if (it.sameAs) { return ["旧名", "is-old"]; }
      var s = it.status;
      if (!s) { return null; }
      if (/^(閉[店館園]|閉[鎖園]中|休[館園止場]中|工事中)$/.test(s)) { return [s, "is-closed"]; }
      if (s === "一部休止") { return ["一部休止中", "is-part"]; }
      if (s === "一時移転中") { return [s, "is-part"]; }
      if (s === "休館のお知らせ") { return ["休館のお知らせあり", "is-part"]; }
      if (s === "要確認") { return ["状態は要確認", "is-unk"]; }
      return [s, "is-unk"];
    }
    function statusHTML(it) {
      var s = statusOf(it);
      return s ? '<span class="c-stt ' + s[1] + '">' + esc(s[0]) + "</span>" : "";
    }

    // 23区の名前と、名前を置く位置（区の形の重心）。地図の文字と、東京23区の豆知識で使う
    var KU23 = [["千代田区", 35.6877, 139.7547], ["中央区", 35.6711, 139.7772], ["港区", 35.653, 139.738], ["新宿区", 35.7011, 139.709], ["文京区", 35.7175, 139.7473], ["台東区", 35.7155, 139.7859], ["墨田区", 35.7123, 139.8155], ["江東区", 35.666, 139.8167], ["品川区", 35.6116, 139.7255], ["目黒区", 35.63, 139.6883], ["大田区", 35.5675, 139.7275], ["世田谷区", 35.6397, 139.6351], ["渋谷区", 35.6679, 139.6963], ["中野区", 35.7109, 139.6624], ["杉並区", 35.6968, 139.6254], ["豊島区", 35.7315, 139.7116], ["北区", 35.7659, 139.7289], ["荒川区", 35.7399, 139.7813], ["板橋区", 35.7726, 139.6765], ["練馬区", 35.7478, 139.6177], ["足立区", 35.7788, 139.7951], ["葛飾区", 35.7533, 139.8557], ["江戸川区", 35.6926, 139.8757]];
    var SEASON = { "梅": [2, 3], "桜": [3, 4], "ツツジ": [4, 5], "バラ": [5, 6, 10, 11], "アジサイ": [6, 7], "夏の水遊び": [7, 8], "紅葉": [11, 12], "水鳥": [11, 12, 1, 2], "モクレン": [3, 4] };
    var mon = new Date().getMonth() + 1, mon2 = mon % 12 + 1;
    function inSeason(it) {
      return it.tags.some(function (t) {
        if (facet(t) !== "季節") { return false; }
        var ms = SEASON[label(t)] || [];
        return ms.indexOf(mon) !== -1 || ms.indexOf(mon2) !== -1;
      });
    }
    var WIFI = ["学習・PC:Wi-Fi", "条件:Wi-Fiあり", "設備:TOKYO FREE Wi-Fi", "設備:区の無料Wi-Fi"], PARK2 = PARK.concat(["条件:駐車場あり"]);
    // ---- 今日のお得：チェーン店のクーポン・キャンペーンの決まった日（CFG.deals）に、店名が合う店 ----
    var DEALS = ((CFG.deals && CFG.deals.items) || []).map(function (d) {
      var o = {};
      for (var k in d) { o[k] = d[k]; }
      o.re = new RegExp(d.m);
      return o;
    });
    function dealDay(off) {
      var t = new Date(Date.now() + 9 * 3600e3 + (off || 0) * 864e5), m = t.getUTCMonth() + 1, d = t.getUTCDate();
      var md = (m < 10 ? "0" : "") + m + "-" + (d < 10 ? "0" : "") + d;
      return { y: t.getUTCFullYear(), m: m, d: d, md: md, ymd: t.getUTCFullYear() + "-" + md };
    }
    function dealOn(d, day) {
      if ((d.from && day.ymd < d.from) || (d.to && day.ymd > d.to)) { return false; }
      if (d.x && d.x.indexOf(day.md) !== -1) { return false; }
      if (d.md) { return d.md.indexOf(day.d) !== -1; }
      return !!(d.from && d.to);
    }
    function dealsOf(it) {
      if (!isFd(it)) { return []; }
      if (!it._dls) { it._dls = DEALS.filter(function (d) { return d.re.test(it.name); }); }
      var day = dealDay(0);
      return it._dls.filter(function (d) { return !d.to || d.to >= day.ymd; });
    }
    function dealToday(it) {
      var ds = dealsOf(it), day = dealDay(0);
      for (var i = 0; i < ds.length; i++) { if (dealOn(ds[i], day)) { return ds[i]; } }
      return null;
    }
    // 次にお得な店がある日（地図に入っている店で）
    function dealNext() {
      for (var off = 1; off <= 40; off++) {
        var day = dealDay(off), names = [];
        DEALS.forEach(function (d) {
          if (dealOn(d, day) && items.some(function (it) { return isFd(it) && d.re.test(it.name); })) { names.push(d.b); }
        });
        if (names.length) { return day.m + "月" + day.d + "日（" + names.join("・") + "）"; }
      }
      return "";
    }
    function dealHTML(it) {
      var ds = dealsOf(it);
      if (!ds.length) { return ""; }
      var td = dealToday(it), ck = String((CFG.deals && CFG.deals.checked) || "").split("-");
      return '<div class="c-deal' + (td ? " is-today" : "") + '">' + ds.map(function (d) {
        return '<p class="c-deal-h">' + icon("tag") + (d === td ? "今日のお得" : "お得な日") + "：" + esc(d.r) + "</p>" +
          '<p class="c-deal-n">' + esc(d.b) + "「" + esc(d.n) + "」</p>" + '<p class="c-deal-t">' + esc(d.t) + "</p>" +
          '<p class="c-deal-s">出典：<a href="' + esc(d.u) + '" target="_blank" rel="noopener">' + esc(d.s) + "</a></p>";
      }).join("") + '<p class="c-deal-note">' + (ck.length === 3 ? +ck[0] + "年" + +ck[1] + "月" + +ck[2] + "日に確かめた、チェーン全体の決まりです。" : "") +
        "店によっては実施しないことや、内容が変わることがあります。行く前に、店や公式の案内で確かめてください。</p></div>";
    }
    var PRESETS = [
      { key: "rain", label: "雨の日", icon: "umbrella", test: function (it) { return it.has("時間・天候:屋内"); }, say: "屋内の場所" },
      { key: "kids", label: "子連れ", icon: "stroller", test: function (it) { return it.has("子連れ:子連れ向け"); }, say: "子連れ向けの場所" },
      { key: "free", label: "無料", icon: "yen", test: function (it) { return it.has("料金:無料"); }, say: "無料で使える場所" },
      { key: "pub", label: "区や都の施設", icon: "home", test: isPub, say: "区・都・国などの施設" },
      { key: "study", label: "勉強・PC作業", icon: "laptop", test: function (it) { return it.study; }, say: "勉強やPC作業ができる場所",
        title: "勉強やPC作業ができる場所を、暮らす・食べる・出かけるの全部から出します（学習席・PC席のある場所、無料Wi-Fiが使える施設、Wi-Fiや電源がある飲食店。飲食店は、わかる店だけ）" },
      { key: "wifi", label: "Wi-Fi", icon: "wifi", test: function (it) { return anyOf(it, WIFI); }, say: "Wi-Fiが使える場所", title: "Wi-Fiが使える場所（飲食店は、わかる店だけ）" },
      { key: "park", label: "駐車場", icon: "parking", test: function (it) { return anyOf(it, PARK2); }, say: "駐車場のある場所", title: "駐車場のある場所（飲食店は、わかる店だけ）" },
      { key: "night", label: "夜も開いている", icon: "moon", test: function (it) { return it.has("時間・天候:夜21時以降も開いている") || it.has("時間・天候:24時間"); }, say: "夜21時以降も開いている場所", title: "夜21時以降も開いている施設（飲食店は入りません）" },
      { key: "season", label: "見頃が近い", icon: "flower", test: inSeason, say: "今月から来月に見頃を迎える花や紅葉のある場所（時期は例年の目安）" },
      { key: "mame", label: "豆知識あり", icon: "bulb", only: 1, test: function (it) { return it.mk; }, say: "豆知識・行事・老舗の情報がある場所", title: "豆知識・行事・近くの老舗・歩いて行ける場所の情報がある場所" },
      { key: "drink", label: "ドリンクバー", icon: "drink", test: function (it) { return it.has("条件:ドリンクバー"); }, say: "ドリンクバーのある店", title: "ドリンクバーのある店（わかる店だけ）" },
      { key: "deal", label: "今日のお得", icon: "tag", only: 1, test: function (it) { return !!dealToday(it); }, say: "今日クーポンやキャンペーンがある店", title: "今日クーポンやキャンペーンがある店（チェーン店の、決まった日のものだけ）" },
      { key: "togo", label: "テイクアウト", icon: "bento", only: 1, test: function (it) { return it.has("条件:テイクアウト"); }, say: "テイクアウトできる店", title: "テイクアウトできる店（わかる店だけ）" },
      { key: "wkend", label: "土日祝も営業", icon: "flag", only: 1, test: function (it) { return it.has("条件:土日祝も営業"); }, say: "土日祝も営業している店", title: "土日祝も営業している店（わかる店だけ）" },
      { key: "morning", label: "朝営業", icon: "clock", only: 1, test: function (it) { return it.has("条件:朝営業"); }, say: "朝から開いている店", title: "朝から開いている店（わかる店だけ）" },
      { key: "late", label: "深夜営業", icon: "moon", only: 1, test: function (it) { return it.has("条件:深夜営業"); }, say: "深夜も開いている店", title: "深夜も開いている店（わかる店だけ）" },
      { key: "kidsmenu", label: "キッズメニュー", icon: "stroller", only: 1, test: function (it) { return it.has("条件:キッズメニュー"); }, say: "キッズメニューのある店", title: "キッズメニューのある店（わかる店だけ）" },
      { key: "smoke", label: "喫煙できる", icon: "smoke", test: function (it) { return it.has("条件:喫煙できる"); }, say: "喫煙できる店", title: "店内で喫煙できる店（わかる店だけ）" },
    ];
    var PRESET = {};
    PRESETS.forEach(function (p) { PRESET[p.key] = p; });
    // 3つの地図に共通の条件（勉強・PC作業）を選んでいるか
    function allKey() {
      for (var k = 0; k < S.presets.length; k++) { if (PRESET[S.presets[k]] && PRESET[S.presets[k]].all) { return S.presets[k]; } }
      return "";
    }
    function allOn() { return !!allKey(); }
    // 当てはまる場所のある区で、まだ読み込んでいない区（読み込みに失敗した区は、もう一度は読まない）
    var ALLTRY = {};
    function allMiss() {
      var k = allKey();
      if (!X || !k) { return []; }
      return X.files.filter(function (f) { return f[5] && f[5][k] > 0 && !LOADED[f[0]] && !ALLTRY[f[0]]; }).map(function (f) { return f[0]; });
    }
    // 左のパネルの一覧に出す、勉強・PC作業ができる理由
    var ST_WHY = [["laptop", "学習席", ["学習・PC:学習席・自習スペース"]], ["laptop", "持ち込みPC席", ["学習・PC:持ち込みPC席"]], ["plug", "電源", ["学習・PC:電源", "条件:電源あり"]],
      ["wifi", "Wi-Fi", WIFI], ["laptop", "PC席", ["学習・PC:PC席"]]];
    function stWhy(it) {
      return ST_WHY.filter(function (w) { return anyOf(it, w[2]); }).slice(0, 3).map(function (w) {
        return '<span class="c-sb-tag">' + icon(w[0]) + esc(w[1]) + "</span>";
      }).join("");
    }

    var CONDS = true;
    function firstMon(y, m) { var d = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(); return 1 + (8 - d) % 7; }
    function equinox(y, base) { return Math.floor(base + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4)); }
    function baseHol(y, m, d) {
      if (m === 1) { return d === 1 || d === firstMon(y, 1) + 7; }
      if (m === 2) { return d === 11 || d === 23; }
      if (m === 3) { return d === equinox(y, 20.8431); }
      if (m === 4) { return d === 29; }
      if (m === 5) { return d >= 3 && d <= 5; }
      if (m === 7) { return d === firstMon(y, 7) + 14; }
      if (m === 8) { return d === 11; }
      if (m === 9) { return d === firstMon(y, 9) + 14 || d === equinox(y, 23.2488); }
      if (m === 10) { return d === firstMon(y, 10) + 7; }
      if (m === 11) { return d === 3 || d === 23; }
      return false;
    }
    function ymd(t) { var d = new Date(t); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCDay()]; }
    function holAt(t) {
      var a = ymd(t), k, b;
      if (baseHol(a[0], a[1], a[2])) { return true; }
      for (k = 1; k < 7; k++) {
        b = ymd(t - k * 864e5);
        if (!baseHol(b[0], b[1], b[2])) { break; }
        if (b[3] === 0) { return true; }
      }
      var p = ymd(t - 864e5), n = ymd(t + 864e5);
      return a[3] !== 0 && baseHol(p[0], p[1], p[2]) && baseHol(n[0], n[1], n[2]);
    }
    var NOW = null;
    function nowInfo() {
      var t = Date.now() + 9 * 3600e3, d = new Date(t), day0 = t - (t % 864e5), pd = new Date(day0 - 864e5);
      NOW = { wd: (d.getUTCDay() + 6) % 7, min: d.getUTCHours() * 60 + d.getUTCMinutes(), hol: holAt(day0), phol: holAt(day0 - 864e5),
        week: Math.ceil(d.getUTCDate() / 7), pweek: Math.ceil(pd.getUTCDate() / 7) };
      return NOW;
    }
    function spansOn(oh, wd, hol, week) {
      var cur = null;
      for (var k = 0; k < oh.length; k++) {
        var r = oh[k];
        if ((hol && (r[0] & 128)) || ((r[0] & (1 << wd)) && (!r[1] || (r[1] & (1 << (week - 1)))))) { cur = r[2]; }
      }
      return cur || [];
    }
    // 年末年始（12月29日〜1月3日）は、ふだんの営業時間と違う店が多い
    function newYear() { var m = TODAY.slice(5); return m >= "12-29" || m <= "01-03"; }
    function openNow(it) {
      var cs = it.oh ? statusOf(it) : null;
      if (!it.oh || (cs && cs[1] === "is-closed")) { return false; }
      var j = NOW || nowInfo(), s = spansOn(it.oh, j.wd, j.hol, j.week), k;
      for (k = 0; k < s.length; k += 2) { if (s[k] <= j.min && j.min < s[k + 1]) { return true; } }
      s = spansOn(it.oh, (j.wd + 6) % 7, j.phol, j.pweek);
      for (k = 0; k < s.length; k += 2) { if (s[k] <= j.min + 1440 && j.min + 1440 < s[k + 1]) { return true; } }
      return false;
    }
    var CT = {};
    function condFn(key) {
      if (CT[key]) { return CT[key]; }
      var f;
      if (key === "now") { f = openNow; }
      else if (key.indexOf("st:") === 0) { var st = "最寄り駅:" + key.slice(3); f = function (it) { return it.has(st); }; }
      else if (key.indexOf("co:") === 0) { var co = "運営会社:" + key.slice(3); f = function (it) { return it.has(co); }; }
      else { var tg = "条件:" + key; f = function (it) { return it.has(tg); }; }
      CT[key] = f;
      return f;
    }
    function condOk(key) {
      return typeof key === "string" && key.indexOf("co:") === 0 && TAGS.indexOf("運営会社:" + key.slice(3)) !== -1;
    }
    function condSay(key, k) {
      if (key === "now") { return "いま営業中の" + k + "店を表示しています"; }
      if (key.indexOf("st:") === 0) { return "最寄り駅が" + key.slice(3) + "駅の" + k + "店を表示しています"; }
      if (key.indexOf("co:") === 0) { return key.slice(3) + "が運営する" + k + "店を表示しています"; }
      return "「" + key + "」の" + k + "店を表示しています";
    }
    function condOfTag(t) { return facet(t) === "運営会社" ? "co:" + label(t) : ""; }

    var stage = $(".c-stage"), rail = $(".c-rail"), sheet = $(".c-sheet"), info = $(".c-ringinfo"), cross = $(".c-cross");
    var chips = $(".c-purposes"), legend = $(".c-legend"), baseMenu = $(".c-basemenu"), qIn = $(".c-q"), groupsEl = $(".c-groups");
    var topBar = $(".c-top"), searchBox = $(".c-searchbox"), searchBtn = $(".c-searchbtn"), shareMenu = $(".c-sharemenu");
    var KEY = { fav: "itbx-m-favs-v1", went: "itbx-m-went-v1", base: "itbx-m-base-v1", text: "itbx-m-text-v1", start: "itbx-m-start-v1", tr: "itbx-m-tr-v1",
      guide: "itbx-m-guide-v1", tut: "itbx-m-tut-v1", taghint: "itbx-m-taghint-v1", rtsys: "itbx-m-rtsys-v1" };
    (function () {
      // 前の2つの地図で残したコースと「行った」の記録を引き継ぐ
      try {
        var ls = window.localStorage;
        if (ls.getItem(KEY.fav) === null) {
          var f = [];
          ["c", "f"].forEach(function (k) { var a = store.get("itbx-" + k + "-favs-v1", []); if (Array.isArray(a)) { f = f.concat(a); } });
          if (f.length) { store.set(KEY.fav, f); }
        }
        if (ls.getItem(KEY.went) === null) {
          var w = {}, n = 0;
          ["c", "f"].forEach(function (k) { var o = store.get("itbx-" + k + "-went-v1", {}); if (o && typeof o === "object" && !Array.isArray(o)) { for (var id in o) { w[id] = o[id]; n++; } } });
          if (n) { store.set(KEY.went, w); }
        }
      } catch (e) {}
    })();
    try { window.localStorage.removeItem("itbx-m-gacha-v1"); } catch (e) {} // やめた機能（おでかけガチャ）の記録
    var BASES = ["photo", "pale", "std"];
    var RINGS = [[400, "徒歩5分"], [800, "徒歩10分"], [1600, "徒歩20分"]];
    var RAIL_MAX = 40;
    var ink = "#22302a";
    function okBase(b) { return BASES.indexOf(b) === -1 ? "photo" : b; }
    // 左にパネルを置く並べ方にする横幅。スマホを横に向けたとき（iPhoneのSafariで667〜852px）も、地図が見えるように左右に並べる
    function isWide() { return root.getBoundingClientRect().width >= 640; }
    // ==== スマホ・タブレット版（hand）とPC版（desk） ====
    // hand＝いま近くで1件決める地図、desk＝広く見比べて予定を作る地図。場所と機能は同じで、最初に出す量と順番を変える。
    // 指で操作する端末（iPhone・iPad・Androidと、主な操作が指のほかの端末）は hand、マウスかトラックパッドが主な端末は desk にする。
    // iPadのSafariは自分を「Macintosh」と名乗るので、同時に触れる指の数で見分ける。画面の横幅（isWide）は、並べ方だけに使う。
    // メニューの「見せ方」で選んだ版があれば、選んだ版を優先する（KEY.dev。端末に合わせたままなら空）
    KEY.dev = DEV_KEY;
    var DV = { auto: handAuto(), pick: devPick() };
    function isHand() { return (DV.pick || DV.auto) === "hand"; }

    var favs = store.get(KEY.fav, []);
    var went = store.get(KEY.went, {});
    if (!Array.isArray(favs)) { favs = []; }
    if (!went || typeof went !== "object" || Array.isArray(went)) { went = {}; }
    (function () {
      var f0 = JSON.stringify(favs), w0 = JSON.stringify(went), w = {};
      favs = favs.map(idNow);
      favs = favs.filter(function (id, i) { return (X || byId[id]) && favs.indexOf(id) === i; });
      Object.keys(went).forEach(function (id) { var n = idNow(id); if (!w[n] || w[n] < went[id]) { w[n] = went[id]; } });
      went = w;
      if (JSON.stringify(favs) !== f0) { store.set(KEY.fav, favs); }
      if (JSON.stringify(went) !== w0) { store.set(KEY.went, went); }
    })();
    var st0 = readHash() || {};
    var S = {
      q: "", ws: [], area: "", town: "", sta: "", tag: "", presets: [], hint: null, hidden: [], purp: "", kind: "", off: [], cond: "", rings: false, panel: null, back: null,
      base: okBase(st0.b || store.get(KEY.base, "photo")),
      text: store.get(KEY.text, 1) === 2 ? 2 : 1,
      startHere: store.get(KEY.start, false) === true,
    };
    var pos = null, origin = null, me = null, ready = false, visSet = {};
    // 目的のカード（1枚で、いくつかの場所を出すおすすめ）：by・list＝目的、pl＝場所、num＝番号を付けるピン（ID → 番号）、row＝一覧の並び、ret＝閉じたときに戻す地図、v＝一覧に戻るときの地図の位置
    var TH = { by: {}, list: [], pl: {}, num: null, row: [], pg: 0, all: false, base: null, ret: null, v: null, wait: "", none: { key: "", label: "読み込んでいます", ids: [] } };

    root.classList.remove("is-nojs");
    root.classList.add("is-js");

    function rich(text) {
      var out = "", p = 0, re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g, m;
      function plain(s) { return esc(s).replace(/(番地|所在地)?要確認/g, function (x) { return '<mark class="c-tbc">' + x + "</mark>"; }); }
      while ((m = re.exec(text))) {
        out += plain(text.slice(p, m.index));
        out += byId[m[1]] ? '<a href="#' + P + "-" + m[1] + '" data-act="rel" data-id="' + m[1] + '">' + esc(m[2]) + "</a>" : esc(m[2]);
        p = m.index + m[0].length;
      }
      return out + plain(text.slice(p));
    }

    var L = window.L;
    var BASE_URL = {
      pale: "https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png",
      std: "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
      photo: "https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg",
    };
    function setBaseLayer(map, kind) {
      if (map._itbxBase) { map.removeLayer(map._itbxBase); }
      map._itbxBase = L.tileLayer(BASE_URL[kind] || BASE_URL.pale, {
        minZoom: 5, maxZoom: 18, maxNativeZoom: 18,
        attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>',
      }).addTo(map);
      map._itbxBase.bringToBack();
    }
    var map = null;
    var mapEl = $(".c-map");
    if (L && L.map) {
      map = L.map(mapEl, { zoomControl: false, scrollWheelZoom: true, wheelPxPerZoomLevel: 120, wheelDebounceTime: 60, attributionControl: true, zoomSnap: 0.5 });
      map.setView([35.766, 139.684], 13);
      // Leaflet は、拡大・縮小の動きの途中で頼まれた移動を無視する。動きが終わってから、最後に頼まれた1回だけを行う
      (function () {
        var sv = map.setView, next = null;
        map.setView = function (c, z, o) {
          if (!this._animatingZoom) { next = null; return sv.call(this, c, z, o); }
          next = [c, z, o];
          return this;
        };
        map.on("zoomend", function () {
          setTimeout(function () { var n = next; next = null; if (n && map._mapPane) { map.setView(n[0], n[1], n[2]); } }, 0);
        });
      })();
      setBaseLayer(map, S.base);
      if (window.ResizeObserver) { new ResizeObserver(debounce(function () { map.invalidateSize(); }, 80)).observe(mapEl); }
      map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
      if (CFG.attr) {
        map.attributionControl.addAttribution(CFG.attr);
        map.on("resize", trAttrH);
        setTimeout(trAttrH, 0);
      }
      var pageScrollAt = 0;
      window.addEventListener("scroll", function () { pageScrollAt = Date.now(); }, { passive: true });
      stage.addEventListener("wheel", function (e) {
        if (!mapEl.contains(e.target) || stage.classList.contains("is-full")) { return; }
        if (Date.now() - pageScrollAt < 400) { e.stopPropagation(); }
      }, { capture: true, passive: true });
    } else {
      mapEl.classList.add("c-map-off");
      mapEl.innerHTML = '<p class="c-map-off-msg">地図を読み込めませんでした。通信の状態を確かめて、ページを読み込み直してください。下の一覧は使えます。</p>';
    }
    var baseNow = S.base;
    var pinState = {}, ringLayer = null, courseLayer = null, pinLayer = null;
    var NEAR_ZOOM = 14;
    var units = [], unitOf = {}, gmapU = {};
    function addUnits(list) {
      list.forEach(function (it) {
        var u;
        if (it.g >= 0 && M.gp && M.gp[it.g]) {
          u = gmapU[it.g];
          if (!u) {
            u = gmapU[it.g] = { key: "g" + it.g, lat: M.gp[it.g][0], lng: M.gp[it.g][1], members: [], vis: [], sig: "" };
            units.push(u);
          }
        } else {
          u = { key: it.id, lat: it.lat, lng: it.lng, members: [], vis: [], sig: "" };
          units.push(u);
        }
        u.members.push(it);
        unitOf[it.id] = u;
      });
      snFresh();
      if (pinLayer) { pinLayer.redraw(); }
    }
    addUnits(pins);
    function shown(u) { return u.vis.length ? u.vis : u.members; }
    function groupColor(v) {
      var c = CATS[v[0].cat].color;
      for (var k = 1; k < v.length; k++) { if (CATS[v[k].cat].color !== c) { return ink; } }
      return c;
    }
    function unitTitle(u) {
      var v = shown(u);
      if (v.length === 1) { return v[0].name; }
      return v.length + "か所のピンが重なっています：" + v.slice(0, 3).map(function (it) { return it.name; }).join("、") + (v.length > 3 ? "ほか" : "");
    }
    function unitState(u) {
      var v = shown(u), st = { sel: false, hot: false, went: true, dim: true };
      v.forEach(function (it) {
        var p = pinState[it.id] || {};
        if (p["is-sel"]) { st.sel = true; }
        if (p["is-hot"]) { st.hot = true; }
        if (!p["is-went"]) { st.went = false; }
        if (!p["is-dim"]) { st.dim = false; }
      });
      var nm = TH.num || (HD && HD.num);
      if (nm) {
        var nb = v.map(function (it) { return nm[it.id] || 0; }).filter(Boolean).sort(function (a, b) { return a - b; });
        if (nb.length === 1) { st.no = v.filter(function (it) { return nm[it.id]; })[0]; }
        if (nb.length) { st.nb = nb.length > 2 ? nb[0] + (TH.num ? "…" : "〜" + nb[nb.length - 1]) : nb.join("・"); }
      }
      return st;
    }
    function rkOf(it) { return it && it.rk ? it.rk[0] : 2; }
    // 区・都・国などの施設か（運営のタグ。観光地は名前か公式ページの住所から。寺社は入れない）
    function isPub(it) {
      if (it._pub !== undefined) { return it._pub; }
      var v = it.tags.some(function (t) { return /^運営:(.+区立|.+市立|東京都|国|埼玉県)$/.test(t); });
      if (!v && it.kk && it.cat !== "21") {
        v = (/国立|都立|区立|市立|県立|東京都/.test(it.name) && !/指定/.test(it.name)) || /\.go\.jp|\.lg\.jp|city\.[a-z]+\.tokyo\.jp|tokyo-park\.or\.jp/.test(it.url || "");
      }
      return (it._pub = v);
    }
    // ピンの段：1＝おすすめ（★）、2＝主な場所（◎：口コミ100件以上・区の主な施設・記事のある観光地・飲食店）、3＝小さな場所
    var MAIN_CAT = { "3": 1, "5": 1, "6": 1 }, MAIN_SUB = { "1-1": 1, "2-1": 1 }, Z_MID = 12, Z_ALL = 14;
    function tierOf(it) {
      if (it._tier) { return it._tier; }
      var t;
      if (it.pk) { t = 1; }
      else if (+it.cat >= 100) { t = 2; }
      else if (it.kk) { t = it.wp ? 2 : 3; }
      else if (it.mn) { t = 2; }
      else if (it.cat === "14") { t = 2; }
      else { t = rkOf(it) === 1 || (isPub(it) && (MAIN_CAT[it.cat] || MAIN_SUB[it.sub])) ? 2 : 3; }
      return (it._tier = t);
    }
    function unitTier(u) { var v = shown(u), t = 3; for (var k = 0; k < v.length; k++) { t = Math.min(t, tierOf(v[k])); } return t; }
    function narrowed() { return !!(S.kind || kindNar() || S.cond || S.presets.length || S.ws.length || S.area || S.town || S.sta || S.tag || S.hint); }
    // 小さな場所は、ズーム14以上で、しかも地図に写っている横幅が4km以下のときに出す（絞り込んでいるときは、いつも出す）。
    // スマホの縦の画面は、ズーム14で横3km前後なので今までどおり。PCの広い画面では、同じくらいの範囲まで拡大したときに出す
    var SMALL_W = 4000, VW = { w: -1 };
    function viewW() {
      if (!map) { return 0; }
      if (VW.w < 0) { var vb = map.getBounds(), vl = vb.getCenter().lat; VW.w = map.distance([vl, vb.getWest()], [vl, vb.getEast()]); }
      return VW.w;
    }
    function tierShow(t, z, nar) { return !!TH.num || t === 1 || (t === 2 && (nar || z >= Z_MID)) || (t === 3 && (nar || (z >= Z_ALL && viewW() <= SMALL_W))); }
    function iconOf(it) { return (CFG.subicon && CFG.subicon[it.sub]) || CATS[it.cat].icon; }
    function unitStyle(u, st) {
      var v = shown(u), multi = v.length > 1, big = st.sel || st.hot, s = multi ? null : statusOf(v[0]);
      return {
        radius: st.sel ? 9.5 : st.hot ? 8.5 : multi ? 7.5 : tierOf(v[0]) === 1 ? 7.5 : tierOf(v[0]) === 3 ? 4 : 5.5,
        color: big ? ink : st.went ? "#1d6b45" : !multi && tierOf(v[0]) === 1 ? GOLD : "#ffffff",
        weight: big ? 3 : multi || st.went || tierOf(v[0]) === 1 ? 2.5 : 1.5,
        sq: !multi && isPub(v[0]),
        fillColor: multi ? groupColor(v) : s && s[1] === "is-closed" ? "#9aa3a0" : CATS[v[0].cat].color,
        fillOpacity: st.dim ? 0.3 : !multi && !big && tierOf(v[0]) === 3 ? 0.6 : v.every(function (it) { return it.approx; }) ? 0.8 : 1,
        opacity: st.dim ? 0.45 : 1,
      };
    }
    function applyUnit() { if (pinLayer) { pinLayer.redraw(); } }
    function big(st) { return st.sel || st.hot; }
    function refreshUnits() {
      units.forEach(function (u) { u.vis = u.members.filter(function (it) { return visSet[it.id]; }); });
      snFresh();
      if (pinLayer) { pinLayer.redraw(); }
    }

    // ---- ピンは1枚の canvas に描く。ピンの形は、色・絵柄・状態ごとに1回だけ作って使い回す ----
    var SPR = {}, SVGI = {}, drawn = [];
    var PIN_FONT = '"Zen Maru Gothic","Hiragino Maru Gothic ProN","Hiragino Sans","Yu Gothic","Noto Sans JP",sans-serif';
    var SDPR = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3);
    function svgImg(name) {
      var img = SVGI[name];
      if (img) { return img; }
      img = SVGI[name] = new Image();
      img.onload = function () { SPR = {}; if (pinLayer) { pinLayer.redraw(); } };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#fff" ' +
        'stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" color="#fff">' + (ICONS[name] || "") + "</svg>");
      return img;
    }
    function pinLook(u, st) {
      var v = shown(u), multi = v.length > 1, it0 = v[0], s = multi ? null : statusOf(it0), rk = multi ? 2 : tierOf(it0);
      var approx = v.every(function (it) { return it.approx; }), closed = !!(s && s[1] === "is-closed");
      if (v.every(isFd)) {
        var fk = foodOf(v), zf = st.sel || st.hot || st.nb || isNear() ? 1 : map.getZoom() >= 13 ? 0.62 : 0.5;
        return {
          fk: fk, c: fColor(fk), n: multi ? v.length : 0, ic: "", sq: false, ph: "",
          sc: (st.sel ? 1.3 : st.hot ? 1.15 : st.dim ? 0.85 : 1) * zf,
          a: st.dim ? 0.35 : closed ? 0.62 : approx ? 0.9 : 1, ring: st.sel ? "sel" : "white", dash: false, gray: closed, went: st.went, part: !!(s && s[1] === "is-part"),
        };
      }
      if (!(!multi && it0.pk) && S.purp === "out" && v.every(isOk)) { var oc = outOf(v); return shapeLook(oc, oColor(oc), v, st, rk, closed, approx, s); }
      // おすすめの場所は写真のピン。番号を付けるとき（目的の一覧）は、重なって読めなくなるので、ふつうの形にそろえる
      if ((st.nb || !(!multi && it0.pk)) && v.every(isLk)) {
        var lk = liveOf(v), zl = st.sel || st.hot || st.nb || isNear() ? 1 : map.getZoom() >= 13 ? 0.62 : 0.5;
        return {
          fk: lk, c: lColor(lk), n: multi ? v.length : 0, ic: "", sq: false, ph: "",
          sc: (st.sel ? 1.3 : st.hot ? 1.15 : st.dim ? 0.85 : rk === 3 ? 0.84 : 1) * zl,
          a: st.dim ? 0.35 : closed ? 0.62 : approx ? 0.9 : 1, ring: st.sel ? "sel" : multi && v.some(function (it) { return it.pk; }) ? "star" : "white",
          dash: false, gray: closed, went: st.went, part: !!(s && s[1] === "is-part"),
        };
      }
      if ((st.nb || !(!multi && it0.pk)) && v.every(isOk)) { var oc2 = outOf(v); return shapeLook(oc2, oColor(oc2), v, st, rk, closed, approx, s); }
      return {
        c: multi ? groupColor(v) : CATS[it0.cat].color, ic: multi ? "" : iconOf(it0), n: multi ? v.length : 0,
        sq: !multi && isPub(it0), ph: !multi && rk === 1 ? pinPhoto(it0) : "",
        sc: (st.sel ? 1.45 : st.hot ? 1.25 : st.dim ? 0.8 : rk === 1 ? 1.2 : rk === 3 ? 0.72 : 1) * (st.sel || st.hot || st.nb || isNear() ? 1 : map.getZoom() >= 13 ? 0.86 : map.getZoom() >= Z_MID ? 0.72 : 0.62),
        a: st.dim ? 0.35 : closed ? 0.62 : rk === 3 && !st.sel && !st.hot ? 0.72 : approx ? 0.88 : 1,
        ring: st.sel ? "sel" : multi ? "group" : rk === 1 ? "star" : "white",
        dash: approx && !st.sel, gray: closed, went: st.went, part: !!(s && s[1] === "is-part"),
      };
    }
    // 飲食店のピンの形（32×32の中の図形）。f＝塗る形、s＝線で描く形［形, 太さ］、d＝白い線の模様
    var FSHAPE = {
      izakaya: { f: "M11.5 3.5h9a1 1 0 0 1 1 1v2h-11v-2a1 1 0 0 1 1-1zM9 7.5h14c2.6 2.4 4 5.4 4 8.75s-1.4 6.35-4 8.75H9c-2.6-2.4-4-5.4-4-8.75s1.4-6.35 4-8.75zM10.5 26h11v1.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z",
        d: "M6.3 12.2c6.3 1 13.1 1 19.4 0M5.4 16.3c7 1 14.2 1 21.2 0M6.3 20.4c6.3 1 13.1 1 19.4 0" },
      yakitori: { f: "M9.5 17.5l5 5l-5 5l-5-5zM16 11l5 5l-5 5l-5-5zM22.5 4.5l5 5l-5 5l-5-5z", s: [["M3.5 28.5L28.5 3.5", 2]] },
      taishu: { f: "M8 11h13v14.5a2.5 2.5 0 0 1-2.5 2.5h-8A2.5 2.5 0 0 1 8 25.5zM6.8 9.8C5.6 7.4 7.4 4.8 10 5.1C11 3.2 13.6 2.5 15.4 3.8C17.3 2.5 20 3.2 20.8 5.3C23.2 5.4 24.6 7.8 23.6 9.8Z",
        s: [["M21 14.5h2.5a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H21", 2.6]], d: "M11.5 14.5v9.5M15.5 14.5v9.5" },
      bar: { f: "M5 6h22L16 17.5ZM10.5 26.2h11a1.4 1.4 0 0 1 0 2.8h-11a1.4 1.4 0 0 1 0-2.8zM21.6 4.2a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0-4.8 0z", s: [["M16 17v9.5", 2.4]], d: "M8.6 9.4h14.8" },
      washoku: { f: "M11 18h10a4.5 4.5 0 0 1 0 9H11a4.5 4.5 0 0 1 0-9zM4.5 13.2C8 9 20 8.3 27.6 11.6c.9.4 1 1.6.2 2.1C21 18 9.5 18 5.3 15.6c-.9-.5-1.3-1.6-.8-2.4z",
        k: "M13.6 8h4.8v20h-4.8z" },
      chuka: { f: "M3.5 21.5C5 13.5 10.5 9 16 9s11 4.5 12.5 12.5c.2 1-.5 1.9-1.5 2.1C20 25.2 12 25.2 5 23.6c-1-.2-1.7-1.1-1.5-2.1z",
        d: "M9.6 13.4l1.8 3.4M13.6 11.2l1 3.6M18.4 11.2l-1 3.6M22.4 13.4l-1.8 3.4" },
      yakiniku: { f: "M4.6 22.4C2.4 17 6.4 10.6 12.6 9.6c5-.8 9.4 2.4 9.4 7c0 6.2-6.2 11.2-12.2 10.8c-2.3-.2-4.3-2.1-5.2-5zM22.3 5.2a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0zM24.8 7.7a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0z",
        s: [["M19 13.2L25.4 6.8", 3.4]], d: "M8.8 18.4c.6-3.4 3-5.4 6-5.6" },
      yoshoku: { f: "M4.6 7.2C11.6 3.6 20.4 3.6 27.4 7.2L16.8 28.4c-.4.8-1.2.8-1.6 0z",
        d: "M6.6 10.6c6-2.8 12.8-2.8 18.8 0M12.4 14.6a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0M17.6 16.4a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0M14.4 21a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0" },
      asia: { f: "M9.2 10.8c3.6-.6 6 1.6 7.2 5.4c1.3 4.1 4.4 7.6 10.4 9.2c.9.2.9 1.4 0 1.6C19.6 29 11.6 26.6 8.6 21.2c-1.8-3.2-2-6.8-.6-9.6c.3-.5.7-.7 1.2-.8zM5.4 11.2c.6-2.6 4.6-3.6 7.4-1.6c-1.6 2.2-5.4 3.2-7.4 1.6z",
        s: [["M9.4 9.2c-.4-2.6.6-4.6 3-6", 2]], d: "M11 14.6c.8 4.2 3 7.6 7.4 9.8" },
      famires: { f: "M6.5 3.5h1.7v6.3h1.3V3.5h1.7v6.3h1.3V3.5h1.7v7.6a4 4 0 0 1-2.5 3.7V27.5a1.2 1.2 0 0 1-2.4 0V14.8A4 4 0 0 1 6.5 11.1zM20 4.2c0-.6.6-1 1.2-.7c2.9 1.6 4.4 5.6 4.4 11.6V16h-3V27.4a1.3 1.3 0 0 1-2.6 0z" },
      ramen: { f: "M3.5 15h25c0 6.6-5.1 11.6-12.5 11.6S3.5 21.6 3.5 15zM11.5 27.2h9v1.6a.8.8 0 0 1-.8.8h-7.4a.8.8 0 0 1-.8-.8z",
        s: [["M17.5 12.5L27.5 3", 2], ["M21 13.2L29 6.2", 2], ["M7.8 11.5c-1.4-1.4 1.4-2.8 0-4.4", 1.7], ["M12 11.5c-1.4-1.4 1.4-2.8 0-4.4", 1.7]],
        d: "M5.6 18.4c2.4 1.4 4.8-1.4 7.2 0s4.8 1.4 7.2 0s4.8-1.4 7.2 0" },
      soba: { s: [["M4 5.2L28 9.6", 2.2], ["M4 9.2L28 12.4", 2.2], ["M10.6 11.4c-1.7 2.4 1.7 4.8 0 7.2s1.7 4.8 0 7.6", 2.4], ["M14.2 11.8c-1.7 2.4 1.7 4.8 0 7.2s1.7 4.8 0 7.8", 2.4],
        ["M17.8 12c-1.7 2.4 1.7 4.8 0 7.2s1.7 4.8 0 7.8", 2.4], ["M21.4 12.3c-1.7 2.4 1.7 4.8 0 7.2s1.7 4.8 0 7.4", 2.4]] },
      fast: { f: "M5 14.2C5 8.6 10 5 16 5s11 3.6 11 9.2c0 .5-.4.8-.9.8H5.9c-.5 0-.9-.3-.9-.8zM4.5 16.6h23a1.6 1.6 0 0 1 0 3.2h-23a1.6 1.6 0 0 1 0-3.2zM5.5 21.4h21v2.6a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3z",
        d: "M11 9.6l1.2-.6M15.4 8.2h1.3M19.6 9l1.2.6" },
      cafe: { f: "M6 12.5h16v6.5a8 8 0 0 1-16 0zM3.5 28.4h21a1.2 1.2 0 0 1 0 2.4h-21a1.2 1.2 0 0 1 0-2.4z",
        s: [["M22 15h1.6a3 3 0 0 1 0 6H22", 2.4], ["M11 9.5c-1.5-1.6 1.5-3.2 0-5", 1.7], ["M16 9.5c-1.5-1.6 1.5-3.2 0-5", 1.7]] },
      pan: { f: "M7 28V15.6c-2.9-1-3.6-4.8-1.2-7.2C8.6 5.6 12.4 4.5 16 4.5s7.4 1.1 10.2 3.9c2.4 2.4 1.7 6.2-1.2 7.2V28z",
        d: "M9.6 25.4V15.9c-1.9-.9-2-3.2-.4-4.6c1.9-1.7 4.4-2.4 6.8-2.4s4.9.7 6.8 2.4c1.6 1.4 1.5 3.7-.4 4.6v9.5z" },
      sweets: { f: "M4 27.5v-9.5L22.5 10.5l5.5 2.5v14.5zM21.5 2.8c2.4 0 3.9 1.5 3.9 3.4c0 2.3-2.3 4.1-3.9 5c-1.6-.9-3.9-2.7-3.9-5c0-1.9 1.5-3.4 3.9-3.4z", d: "M4.6 22.2h22.8" },
      bento: { f: "M5 10h22a2.5 2.5 0 0 1 2.5 2.5v12a3 3 0 0 1-3 3h-21a3 3 0 0 1-3-3v-12A2.5 2.5 0 0 1 5 10z", s: [["M6 7.2L27 4.6", 1.7]],
        d: "M17 11v15.6M17 18.6h11.5M8 18.8a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0" },
      delivery: { f: "M4 24a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM21 24a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM3.6 21c-.3-3 1.7-5.4 4.7-5.4h7.2c1 0 1.8.8 1.8 1.8v1.4h3.4l1.4-8.6h2.6l2.4 10.4c1.6.5 2.8 1.6 3.2 3.2zM3.4 7.4h10.8a1 1 0 0 1 1 1v5.4a1 1 0 0 1-1 1H3.4a1 1 0 0 1-1-1V8.4a1 1 0 0 1 1-1z",
        s: [["M20.4 9h4.4", 2.2]], d: "M6.7 24a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M23.7 24a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M2.8 10.2h12" },
      // 暮らすのピンの形
      park: { f: "M16 3.5c3.2 0 5.8 2.2 6.4 5.2c2.6.6 4.6 3 4.6 5.8c0 3.3-2.7 6-6 6H11c-3.3 0-6-2.7-6-6c0-2.8 2-5.2 4.6-5.8C10.2 5.7 12.8 3.5 16 3.5zM14.3 20h3.4v5.6h-3.4zM9 27h14a1.3 1.3 0 0 1 0 2.6H9A1.3 1.3 0 0 1 9 27z",
        d: "M16 20v-5.2M16 17.2l-3-2.4M16 16.2l3-2.6" },
      green: { f: "M15.2 17.5C8.5 18 4.5 14 4.2 7.6c6.6-.4 10.6 3.4 11 9.9zM16.8 14.2c.3-6.6 4.3-10.6 11-10.8c-.1 6.6-4.1 10.8-11 10.8zM7 28.8c1.8-2.6 5.2-4 9-4s7.2 1.4 9 4z",
        s: [["M16 26V13.5", 2.4]], d: "M7 10.2c2.6 1.6 5 3.8 7.2 6.4M25 6.4c-2.4 1.6-4.4 3.6-6.2 6" },
      jidokan: { f: "M16 3.5L29 14.2c.6.5.2 1.5-.6 1.5H26V27a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 6 27V15.7H3.6c-.8 0-1.2-1-.6-1.5z",
        d: "M16 13.4l1.6 3.3l3.6.5l-2.6 2.5l.6 3.6L16 21.6l-3.2 1.7l.6-3.6l-2.6-2.5l3.6-.5z" },
      hiroba: { f: "M7.4 9a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0zM4.5 25.5v-5.2c0-3.6 2.9-6.3 6.5-6.3s6.5 2.7 6.5 6.3v5.2a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1zM19 11.8a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0-6.2 0zM19 26.5v-5.2c0-1-.1-1.8-.4-2.5c.9-1.9 2.8-3 4.9-3c3.1 0 5.4 2.4 5.4 5.6v4.2a.9.9 0 0 1-.9.9z" },
      play: { f: "M5 6.8h9a1 1 0 0 1 1 1v1.8H4V7.8a1 1 0 0 1 1-1zM13.5 10.6c2.6 0 4 2 5.4 5.2l3 7c.8 1.9 2.4 3 4.4 3h1.6v3h-2c-3.3 0-5.8-1.8-7.1-4.8l-3-7c-1-2.3-1.6-3-2.3-3.2z",
        s: [["M6.5 28.5V11M11.5 28.5V11M6.5 15h5M6.5 19.5h5M6.5 24h5", 2]] },
      pool: { f: "M18.6 8.2a3.3 3.3 0 1 0 6.6 0a3.3 3.3 0 1 0-6.6 0zM3 18.6c2.2 0 3.3-1.6 5.5-1.6s3.3 1.6 5.5 1.6s3.3-1.6 5.5-1.6s3.3 1.6 5.5 1.6s3.3-1.6 4-1.6v3.6c-.7 0-1.8 1.6-4 1.6s-3.3-1.6-5.5-1.6s-3.3 1.6-5.5 1.6s-3.3-1.6-5.5-1.6s-3.3 1.6-5.5 1.6zM3 25c2.2 0 3.3-1.6 5.5-1.6s3.3 1.6 5.5 1.6s3.3-1.6 5.5-1.6s3.3 1.6 5.5 1.6s3.3-1.6 4-1.6v3.6c-.7 0-1.8 1.6-4 1.6s-3.3-1.6-5.5-1.6s-3.3 1.6-5.5 1.6s-3.3-1.6-5.5-1.6s-3.3 1.6-5.5 1.6z",
        s: [["M6.5 14.6l6.8-4.6l5 3.4", 2.8]] },
      field: { f: "M13.34 17.66A8 6 -45 1 1 24.66 6.34A8 6 -45 1 1 13.34 17.66zM22.4 25a3 3 0 1 0 6 0a3 3 0 1 0-6 0z", s: [["M13.6 17.4L5 26", 3.2]],
        d: "M15.6 15.6l6.4-6.4M17.8 16.8l5.4-5.4M14.4 13.2l5.4-5.4M14.6 10.6l5.8 5.8M17 8.4l5.8 5.8" },
      gym: { f: "M8.5 9.5h2.6a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H8.5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1zM20.9 9.5h2.6a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-2.6a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1zM3.9 12h1.8a.8.8 0 0 1 .8.8v6.4a.8.8 0 0 1-.8.8H3.9a.8.8 0 0 1-.8-.8v-6.4a.8.8 0 0 1 .8-.8zM26.3 12h1.8a.8.8 0 0 1 .8.8v6.4a.8.8 0 0 1-.8.8h-1.8a.8.8 0 0 1-.8-.8v-6.4a.8.8 0 0 1 .8-.8z",
        s: [["M12 16h8", 2.8]] },
      studio: { f: "M16 11.5c5.8 0 10 4.2 10 9.4c0 2.9-1.3 5.4-3.4 7.1H9.4C7.3 26.3 6 23.8 6 20.9c0-5.2 4.2-9.4 10-9.4z", s: [["M11.2 12.4V9.4a4.8 4.8 0 0 1 9.6 0v3", 2.8]],
        d: "M10.2 20.2c.3-2.4 2-4.2 4.6-4.8" },
      library: { f: "M3.5 8.2c4.4-1.4 8.6-.9 11.6 1.6V26c-3-2.3-7.2-2.8-11.6-1.5zM28.5 8.2c-4.4-1.4-8.6-.9-11.6 1.6V26c3-2.3 7.2-2.8 11.6-1.5z",
        d: "M6.5 12.6c2.2-.4 4.6-.2 6.4.6M6.5 16.2c2.2-.4 4.6-.2 6.4.6M6.5 19.8c2.2-.4 4.6-.2 6.4.6M25.5 12.6c-2.2-.4-4.6-.2-6.4.6M25.5 16.2c-2.2-.4-4.6-.2-6.4.6M25.5 19.8c-2.2-.4-4.6-.2-6.4.6" },
      meeting: { f: "M4 4h10.5a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H9.2L5.6 18.6v-3.1H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM17.5 16.5H28a2 2 0 0 1 2 2V26a2 2 0 0 1-2 2h-1.6v2.8l-3.4-2.8h-5.5a2 2 0 0 1-2-2v-7.5a2 2 0 0 1 2-2z",
        d: "M5.8 9.8h.01M9.25 9.8h.01M12.7 9.8h.01M19.3 22.3h.01M22.75 22.3h.01M26.2 22.3h.01", dw: 2.4 },
      hall: { f: "M3 5.5h26v3.2H3zM3.5 9.6h7c-.4 6 .6 11.6 3 17H3.5zM28.5 9.6h-7c.4 6-.6 11.6-3 17h10zM3 27.6h26v2.4H3z", d: "M6.6 11v14.2M25.4 11v14.2" },
      gov: { f: "M16 3l13 6.4v2.2H3V9.4zM5 13h3v11H5zM11 13h3v11h-3zM18 13h3v11h-3zM24 13h3v11h-3zM3 25.5h26v3H3z" },
      shop: { f: "M3.5 4.5h25l1.5 6.5a3.5 3.5 0 0 1-7 0a3.5 3.5 0 0 1-7 0a3.5 3.5 0 0 1-7 0a3.5 3.5 0 0 1-7 0zM5 16.5h22V28H5z",
        d: "M9 5v6M16 5v6M23 5v6M14 27.5v-6h4v6M7.6 19h4v3.6h-4zM20.4 19h4v3.6h-4z" },
      biyo: { f: "M5 24.5a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0zM18 24.5a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0zM7.6 19.2L11.6 21.6L25.4 4L23.4 2.4zM24.4 19.2L20.4 21.6L6.6 4L8.6 2.4z",
        d: "M7.8 24.5a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0M20.8 24.5a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0" },
      riyo: { f: "M11.5 3.5h9a1.5 1.5 0 0 1 1.5 1.5v2.2H10V5a1.5 1.5 0 0 1 1.5-1.5zM11 8.4h10v15.2H11zM9.5 24.8h13v1.8a1.9 1.9 0 0 1-1.9 1.9h-9.2a1.9 1.9 0 0 1-1.9-1.9z",
        d: "M11.4 13l9.2-3.6M11.4 17.6l9.2-3.6M11.4 22.2l9.2-3.6" },
      massage: { f: "M8.6 15.2V8.4a1.9 1.9 0 0 1 3.8 0v5.4h.5V5.6a1.9 1.9 0 0 1 3.8 0v8.2h.5V6.8a1.9 1.9 0 0 1 3.8 0v7.6h.5V9.6a1.9 1.9 0 0 1 3.8 0v8.6c0 6-4.1 10.3-9.8 10.3c-3.8 0-6.4-1.8-8.3-5l-3-5.1c-.8-1.4-.4-3 .9-3.7c1.3-.7 2.7-.3 3.5.9z",
        d: "M13.4 21.8c1.6 1.2 4.6 1.2 6.2 0" },
      nail: { f: "M13 3h6a1 1 0 0 1 1 1v5.8h-8V4a1 1 0 0 1 1-1zM11.5 10.6h9v2.4h-9zM9.5 13.8h13a2.5 2.5 0 0 1 2.5 2.5v10.7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 7 27V16.3a2.5 2.5 0 0 1 2.5-2.5z",
        d: "M11.2 17.6v7.6", dw: 2 },
      seitai: { f: "M8 13.6h16v4.8H8zM3.6 12.4a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1-6.8 0zM3.6 19.6a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1-6.8 0zM21.6 12.4a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1-6.8 0zM21.6 19.6a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1-6.8 0z" },
      sento: { f: "M4.6 16.6c.9 0 1.6.5 2 1.2c1.7 2.9 5 4.6 9.4 4.6s7.7-1.7 9.4-4.6c.4-.7 1.1-1.2 2-1.2c1.3 0 2.2 1.2 1.8 2.5C27.6 24.6 22.4 28.5 16 28.5S4.4 24.6 2.8 19.1c-.4-1.3.5-2.5 1.8-2.5z",
        s: [["M10.5 14.5c-1.6-2 1.6-3.4 0-5.4s1.6-3.4 0-5.4M16 14.5c-1.6-2 1.6-3.4 0-5.4s1.6-3.4 0-5.4M21.5 14.5c-1.6-2 1.6-3.4 0-5.4s1.6-3.4 0-5.4", 2.6]] },
      sauna: { f: "M13.2 6.4a2.8 2.8 0 0 1 5.6 0v12.4a5.6 5.6 0 1 1-5.6 0z", s: [["M6.5 15c-1.5-1.8 1.5-3 0-4.8s1.5-3 0-4.8M25.5 15c-1.5-1.8 1.5-3 0-4.8s1.5-3 0-4.8", 2.2]],
        d: "M16 9.2v13" },
      // 出かけるのピンの形
      tera: { f: "M2.5 13.2c2.6-.3 5-1.4 6.8-3.3L16 4.2l6.7 5.7c1.8 1.9 4.2 3 6.8 3.3v1.9h-27zM6.5 16.6h19v9.2h-19zM4 27.2h24v2.4H4z", d: "M11 17.6v7.2M16 17.6v7.2M21 17.6v7.2" },
      jinja: { f: "M2.5 5.6c4.4 1.5 22.6 1.5 27 0v3.4c-4.4 1.3-22.6 1.3-27 0zM6 12.4h20v2.6H6zM8.2 9.6h2.9v19.2H8.2zM20.9 9.6h2.9v19.2h-2.9zM14.7 9.8h2.6v2.8h-2.6z" },
      church: { f: "M14.8 2h2.4v3h2.8v2.3h-2.8v3h-2.4v-3H12V5h2.8zM16 11.2l8.5 6.8v11H7.5V18z", d: "M14 29v-4.6a2 2 0 0 1 4 0V29M16 16.4v3.2" },
      shiseki: { f: "M9.5 7L16 3.5L22.5 7v17H9.5zM6 25h20v3.8H6z", d: "M13.4 10v11M16 10v11M18.6 10v7" },
      museum: { f: "M12 3.5h8v2.6c0 .7-.5 1.3-1.1 1.5c4 1.6 6.6 5.6 6.6 10.2c0 4.6-3 8.3-7 9.8h-5c-4-1.5-7-5.2-7-9.8c0-4.6 2.6-8.6 6.6-10.2c-.6-.2-1.1-.8-1.1-1.5zM11 28.4h10v1.8H11z",
        d: "M9.6 15h12.8M8.8 19.6h14.4" },
      art: { f: "M3.5 6h25v20h-25z", d: "M6.8 9.2h18.4v13.6H6.8zM8.8 21l4.6-5.4l3.4 3.6l2.6-2.6l3.8 4.4M19.6 12.6a1.6 1.6 0 1 0 .01 0" },
      memo: { f: "M8 3.5h10.5L25 10v17a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 27V5A1.5 1.5 0 0 1 8 3.5z", d: "M18.5 3.8V10H24.7M10 15h12M10 19h12M10 23h8" },
      garden: { f: "M10.5 6.8c0-1.9 2.4-3.3 5.5-3.3s5.5 1.4 5.5 3.3s-2.4 3.2-5.5 3.2s-5.5-1.3-5.5-3.2zM5 14.2c0-2 2.8-3.4 6.4-3.4h9.2c3.6 0 6.4 1.4 6.4 3.4s-2.8 3.2-6.4 3.2h-9.2C7.8 17.4 5 16.2 5 14.2zM2.5 21.3c0-1.9 2.6-3.1 5.8-3.1h7c3.2 0 5.8 1.2 5.8 3.1s-2.6 3.1-5.8 3.1h-7c-3.2 0-5.8-1.2-5.8-3.1zM13 28.6h13v1.8H13z",
        s: [["M19.6 29v-5.4c0-3 1-5.6 2.6-8", 3]] },
      zoo: { f: "M16 15.5c4.5 0 8.5 4 8.5 7.6c0 2.6-2 4-4.4 4c-1.6 0-2.6-.8-4.1-.8s-2.5.8-4.1.8c-2.4 0-4.4-1.4-4.4-4c0-3.6 4-7.6 8.5-7.6zM4.4 14.5a2.6 3.2 0 1 0 5.2 0a2.6 3.2 0 1 0-5.2 0zM9.2 8.6a2.8 3.4 0 1 0 5.6 0a2.8 3.4 0 1 0-5.6 0zM17.2 8.6a2.8 3.4 0 1 0 5.6 0a2.8 3.4 0 1 0-5.6 0zM22.4 14.5a2.6 3.2 0 1 0 5.2 0a2.6 3.2 0 1 0-5.2 0z" },
      theater: { f: "M3.5 9h25v4.2a2.8 2.8 0 0 0 0 5.6V23h-25v-4.2a2.8 2.8 0 0 0 0-5.6z",
        d: "M21 10.6v1.4M21 14.2v1.4M21 17.8v1.4M21 21.2v.6M12.5 12.2l1.2 2.4l2.6.4l-1.9 1.8l.5 2.6l-2.4-1.2l-2.4 1.2l.5-2.6l-1.9-1.8l2.6-.4z" },
      town: { f: "M14.8 3.5h2.4v25h-2.4zM17.2 6h8.3l3 3.2l-3 3.2h-8.3zM14.8 14h-8.3l-3 3.2l3 3.2h8.3zM11 28h10v2H11z", d: "M19.5 9.2h4.5M8.5 17.2h4.5" },
      tower: { f: "M15.3 2.5h1.4l.4 5h-2.2zM14.4 8h3.2l1.6 7.6h-6.4zM11.6 16.4h8.8v2.2h-8.8zM12.6 19.2h6.8l4.4 10h-3.6l-2.4-5.4h-3.6l-2.4 5.4H8.2z", d: "M15 10.5l2 2.4M17 10.5l-2 2.4" },
      amuse: { f: "M16 16l-6.6 12.6h3l3.6-7.2l3.6 7.2h3zM7 28.4h18v2H7zM14.1 4.4a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0zM25.5 15.8a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0zM2.7 15.8a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0zM22.2 7.7a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0zM6 7.7a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0zM22.2 23.9a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0zM6 23.9a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0z",
        s: [["M27.4 15.8a11.4 11.4 0 1 1-22.8 0a11.4 11.4 0 1 1 22.8 0", 2.2], ["M16 4.4v11.4M4.6 15.8h22.8M7.9 7.7l16.2 16.2M24.1 7.7L7.9 23.9", 1.3]] },
      mall: { f: "M5 11.2h22l1.7 15.6a1.7 1.7 0 0 1-1.7 1.9H5a1.7 1.7 0 0 1-1.7-1.9z", s: [["M10.8 14V8.8a5.2 5.2 0 0 1 10.4 0V14", 2.5]], d: "M7.4 24.4h17.2" },
      shinise: { f: "M2.5 5h27v3h-27zM4.2 9.2h7v16.6h-7zM12.5 9.2h7v16.6h-7zM20.8 9.2h7v16.6h-7z", d: "M7.7 13.4v6M16 13.4v6M24.3 13.4v6" },
      street: { f: "M2.8 9.4C7.4 5.2 24.6 5.2 29.2 9.4v5.2H2.8zM4.6 14.6h3.6v14H4.6zM23.8 14.6h3.6v14h-3.6z", s: [["M16 18.4v2.6M16 25v3", 2.4]], d: "M7.2 11h17.6" },
      hotel: { f: "M2.8 7.2h3.2v9.6h23.2v10.6H26v-3.8H6v3.8H2.8zM7.8 11.8a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0zM14.6 10h10.2a4.4 4.4 0 0 1 4.4 4.4v1.2H14.6z" },
      etc: { f: "M5 22.5C5 16 10 11 16 11s11 5 11 11.5zM14 8.6a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM3.5 24h25a1.5 1.5 0 0 1 0 3h-25a1.5 1.5 0 0 1 0-3z", d: "M9.4 19.6c.4-2.8 2.4-4.8 5-5.4" },
    };
    var FP2 = {};
    function p2(d) { return FP2[d] || (FP2[d] = new Path2D(d)); }
    // x：左上を図形の左上に合わせた描画先。px：図形の大きさ、ow：白い縁の太さ（どちらも画面の点）
    function drawFoodShape(x, key, col, px, ow, sel, dpr) {
      var sh = FSHAPE[key] || FSHAPE.etc, k = px / 32, fs = sh.f ? [p2(sh.f)] : [];
      var ss = (sh.s || []).map(function (q) { return [p2(q[0]), q[1]]; });
      x.save();
      x.scale(k, k);
      x.lineJoin = "round";
      x.lineCap = "round";
      function edge(w, c, shadow) {
        x.save();
        if (shadow) { x.shadowColor = "rgba(0,0,0,.38)"; x.shadowBlur = 3 * dpr; x.shadowOffsetY = 1 * dpr; }
        x.strokeStyle = c;
        x.fillStyle = c;
        fs.forEach(function (p) { x.lineWidth = w + 1; x.stroke(p); x.fill(p); });
        ss.forEach(function (q) { x.lineWidth = q[1] + w; x.stroke(q[0]); });
        x.restore();
      }
      if (sel) { edge(2 * (ow + 2.2) / k, sel, true); edge(2 * ow / k, "#fff", false); } else { edge(2 * ow / k, "#fff", true); }
      x.fillStyle = col;
      x.strokeStyle = col;
      fs.forEach(function (p) { x.lineWidth = 1; x.stroke(p); x.fill(p); });
      ss.forEach(function (q) { x.lineWidth = q[1]; x.stroke(q[0]); });
      if (sh.k) { x.save(); fs.forEach(function (p) { x.clip(p); }); x.fillStyle = "rgba(25,25,25,.55)"; x.fill(p2(sh.k)); x.restore(); }
      if (sh.d && px >= 20) { x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = sh.dw || (px >= 30 ? 1.3 : 1.6); x.stroke(p2(sh.d)); }
      x.restore();
    }
    function foodSvg(key, col) {
      var sh = FSHAPE[key] || FSHAPE.etc, a = ' stroke-linecap="round" stroke-linejoin="round"';
      return '<svg class="c-fic" viewBox="0 0 32 32" aria-hidden="true">' +
        (sh.f ? '<path d="' + sh.f + '" fill="' + col + '" stroke="' + col + '" stroke-width="1"' + a + "/>" : "") +
        (sh.s || []).map(function (q) { return '<path d="' + q[0] + '" fill="none" stroke="' + col + '" stroke-width="' + q[1] + '"' + a + "/>"; }).join("") +
        (sh.k ? '<path d="' + sh.k + '" fill="#191919" fill-opacity=".55"/>' : "") +
        (sh.d ? '<path d="' + sh.d + '" fill="none" stroke="#fff" stroke-width="' + (sh.dw || 1.5) + '"' + a + "/>" : "") + "</svg>";
    }
    function foodOf(v) {
      // 同じ場所に店がいくつかあるときは、いちばん多い料理の形
      var c = {}, best = "etc", bn = 0;
      for (var i = 0; i < v.length; i++) { var k = foodKind(v[i]); c[k] = (c[k] || 0) + 1; if (c[k] > bn) { bn = c[k]; best = k; } }
      return best;
    }
    function foodSprite(o) {
      var key = ["F", o.fk, o.c, o.sc, o.ring, o.a, o.gray ? 1 : 0, o.went ? 1 : 0, o.part ? 1 : 0, o.n].join("|"), s = SPR[key];
      if (s) { return s; }
      var px = Math.round(32 * o.sc), ow = px >= 26 ? 2.2 : px >= 19 ? 1.8 : 1.5, big = px >= 22, e = px / 2;
      var pad = Math.ceil(ow + (o.ring === "sel" || o.ring === "star" ? 2.4 : 0) + (big ? 9 : 4)), size = px + pad * 2, cv = document.createElement("canvas");
      cv.width = cv.height = Math.ceil(size * SDPR);
      var x = cv.getContext("2d"), c = size / 2, bx = c + e * 0.8, by = c - e * 0.8;
      x.scale(SDPR, SDPR);
      x.globalAlpha = o.a;
      x.save();
      x.translate(pad, pad);
      drawFoodShape(x, o.fk, o.gray ? "#9aa3a0" : o.c, px, ow, o.ring === "sel" ? ink : o.ring === "star" ? GOLD : "", SDPR);
      x.restore();
      x.globalAlpha = 1;
      if (o.n && big) {
        // 同じ場所にある店の数
        x.beginPath(); x.arc(bx, by, 8.5, 0, 7); x.fillStyle = "#fff"; x.fill();
        x.beginPath(); x.arc(bx, by, 7, 0, 7); x.fillStyle = ink; x.fill();
        x.fillStyle = "#fff"; x.font = "900 11px " + PIN_FONT; x.textAlign = "center"; x.textBaseline = "middle";
        x.fillText(String(o.n), bx, by + 0.5);
      }
      if (o.part && big) {
        x.beginPath(); x.arc(c - e * 0.8, by, 6, 0, 7); x.fillStyle = "#fff"; x.fill();
        x.beginPath(); x.arc(c - e * 0.8, by, 4.4, 0, 7); x.fillStyle = "#e8590c"; x.fill();
      }
      if (o.went && big) {
        var gx = c + e * 0.8, gy = c + e * 0.8;
        x.beginPath(); x.arc(gx, gy, 8.5, 0, 7); x.fillStyle = "#fff"; x.fill();
        x.beginPath(); x.arc(gx, gy, 7, 0, 7); x.fillStyle = "#1d6b45"; x.fill();
        x.beginPath(); x.moveTo(gx - 3.4, gy + 0.1); x.lineTo(gx - 1, gy + 2.5); x.lineTo(gx + 3.4, gy - 2.4);
        x.lineWidth = 1.8; x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = "#fff"; x.stroke();
      }
      s = SPR[key] = { cv: cv, size: size, r: e };
      return s;
    }
    var GOLD = "#d4a017", PHI = {};
    function pinPhoto(it) { var x = KKM && KKM[it.id]; return x && x.p ? kkThumb(x.p, 120) : ""; }
    function phImg(url) {
      var im = PHI[url];
      if (im) { return im; }
      im = PHI[url] = new Image();
      im.onload = function () {
        Object.keys(SPR).forEach(function (k) { if (k.indexOf(url) !== -1) { delete SPR[k]; } });
        if (pinLayer) { pinLayer.redraw(); }
      };
      im.onerror = function () { im.bad = true; };
      im.src = url;
      return im;
    }
    function rr(x, a, b, w, h, q) {
      // 角の丸い四角の線（beginPath はしない）
      x.moveTo(a + q, b); x.lineTo(a + w - q, b); x.quadraticCurveTo(a + w, b, a + w, b + q); x.lineTo(a + w, b + h - q);
      x.quadraticCurveTo(a + w, b + h, a + w - q, b + h); x.lineTo(a + q, b + h); x.quadraticCurveTo(a, b + h, a, b + h - q);
      x.lineTo(a, b + q); x.quadraticCurveTo(a, b, a + q, b); x.closePath();
    }
    function shapePath(x, c, r, sq) {
      x.beginPath();
      if (sq) { rr(x, c - r, c - r, r * 2, r * 2, r * 0.36); } else { x.arc(c, c, r, 0, 7); }
    }
    function pinSprite(o) {
      if (o.fk) { return foodSprite(o); }
      var im = o.ph ? phImg(o.ph) : null, photo = !!(im && im.complete && im.naturalWidth && !im.bad);
      var key = [o.c, o.ic, o.n, o.sc, o.ring, o.a, o.dash, o.gray, o.went, o.part, o.sq ? 1 : 0, photo ? o.ph : ""].join("|"), s = SPR[key];
      if (s) { return s; }
      var r = (o.n ? 17 : photo ? 19 : 16) * o.sc, size = Math.ceil(r * 2 + 34), cv = document.createElement("canvas");
      cv.width = cv.height = Math.ceil(size * SDPR);
      var x = cv.getContext("2d"), c = size / 2, k = o.sc;
      x.scale(SDPR, SDPR);
      x.globalAlpha = o.a;
      // 輪（外から順に）と影。おすすめは金色の輪
      var rings = o.ring === "sel" ? [[6, ink], [3, "#fff"]] : o.ring === "star" ? [[5.5, GOLD], [2.5, "#fff"]] : o.ring === "group" ? [[5, o.c], [2.5, "#fff"]] : o.dash ? [[1.5, o.c]] : [[2.5, "#fff"]];
      rings.forEach(function (g, i) {
        x.save();
        if (i === 0) { x.shadowColor = "rgba(0,0,0,.32)"; x.shadowBlur = 8 * k; x.shadowOffsetY = 3 * k; }
        shapePath(x, c, r + g[0] * k, o.sq);
        x.fillStyle = g[1];
        x.fill();
        x.restore();
      });
      shapePath(x, c, r, o.sq);
      x.fillStyle = o.gray ? "#9aa3a0" : o.c;
      x.fill();
      if (photo) {
        x.save();
        shapePath(x, c, r, o.sq);
        x.clip();
        var iw0 = im.naturalWidth, ih0 = im.naturalHeight, m = Math.min(iw0, ih0);
        x.drawImage(im, (iw0 - m) / 2, (ih0 - m) / 2, m, m, c - r, c - r, r * 2, r * 2);
        x.restore();
      }
      if (o.dash) {
        x.setLineDash([3 * k, 2.5 * k]);
        x.lineWidth = 2 * k;
        x.strokeStyle = "rgba(255,255,255,.95)";
        shapePath(x, c, r - k, o.sq);
        x.stroke();
        x.setLineDash([]);
      }
      if (o.n) {
        x.fillStyle = "#fff";
        x.font = "900 " + Math.round(14 * k) + "px " + PIN_FONT;
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.fillText(String(o.n), c, c + 0.5);
      } else if (!photo) {
        var si = svgImg(o.ic);
        if (si.complete && si.naturalWidth) { var iw = r * 1.2; x.drawImage(si, c - iw / 2, c - iw / 2, iw, iw); }
      }
      if (o.part) {
        x.globalAlpha = 1;
        x.beginPath(); x.arc(c + 13.5, c - 13.5, 7.5, 0, 7); x.fillStyle = "#fff"; x.fill();
        x.beginPath(); x.arc(c + 13.5, c - 13.5, 5.5, 0, 7); x.fillStyle = "#e8590c"; x.fill();
      }
      if (o.went) {
        x.globalAlpha = 1;
        x.beginPath(); x.arc(c + 13.5, c + 13.5, 10.5, 0, 7); x.fillStyle = "#fff"; x.fill();
        x.beginPath(); x.arc(c + 13.5, c + 13.5, 8.5, 0, 7); x.fillStyle = "#1d6b45"; x.fill();
        x.beginPath(); x.moveTo(c + 9.6, c + 13.6); x.lineTo(c + 12.4, c + 16.3); x.lineTo(c + 17.4, c + 10.6);
        x.lineWidth = 2; x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = "#fff"; x.stroke();
      }
      s = SPR[key] = { cv: cv, size: size, r: r };
      return s;
    }
    function drawDot(ctx, p, o) {
      ctx.beginPath();
      if (o.sq) { var q = o.radius * 0.92; rr(ctx, p.x - q, p.y - q, q * 2, q * 2, q * 0.42); } else { ctx.arc(p.x, p.y, o.radius, 0, 7); }
      ctx.globalAlpha = o.fillOpacity;
      ctx.fillStyle = o.fillColor;
      ctx.fill();
      ctx.globalAlpha = o.opacity;
      ctx.lineWidth = o.weight;
      ctx.strokeStyle = o.color;
      ctx.stroke();
    }
    function putSprite(ctx, sp, p, a) { ctx.globalAlpha = a || 1; ctx.drawImage(sp.cv, p.x - sp.size / 2, p.y - sp.size / 2, sp.size, sp.size); }
    // 目的の一覧と同じ番号を、ピンの左上に付ける
    function putNum(ctx, p, r, t) {
      var x = p.x - r * 0.8, y = p.y - r * 0.8, w;
      ctx.globalAlpha = 1;
      ctx.font = "900 12px " + PIN_FONT;
      w = Math.max(18, ctx.measureText(t).width + 9);
      ctx.beginPath(); rr(ctx, x - w / 2 - 1.5, y - 10.5, w + 3, 21, 10.5); ctx.fillStyle = "#fff"; ctx.fill();
      ctx.beginPath(); rr(ctx, x - w / 2, y - 9, w, 18, 9); ctx.fillStyle = ink; ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t, x, y + 0.5);
    }
    // ---- ランドマーク：ほとんどの人が知っている建物などの絵と名前（tools/split/landmark.json → lm.json）。場所の見当をつけるための目印 ----
    // 出し方は3段階。0＝区や都の全体を見ているとき（ズーム14未満）：ピンの上に、大きく出す。1＝ズーム14〜15未満と、番号つきのピンを出しているとき：
    // ピンの下に出す。2＝町まで拡大したとき（ズーム15以上）：ピンの下に、小さく薄く出す。1と2は、ほかのピンの邪魔にならないようにするため。
    // ランドマークどうしが重なるときは、よく知られている方（一覧の順）だけを出す
    var LM = { d: 0, it: [], img: {}, sp: {}, key: "", lay: [], s: 0, fz: 0, hide: {}, cx: null, ku: null, kuT: 0 };
    function lmOn() { return LM.d === 2 && trOn.lm !== false; }
    function lmLv() { var z = map.getZoom(); return z >= 15 ? 2 : z >= NEAR_ZOOM || TH.num ? 1 : 0; }
    function lmFresh() {
      LM.key = "";
      if (pinLayer) { pinLayer.redraw(); }
      if (LM.ku) { LM.ku(); }
    }
    function lmLoad() {
      if (LM.d || !map) { return; }
      LM.d = 1;
      getJSON("lm.json").then(function (j) {
        var soon = debounce(function () { if (pinLayer) { pinLayer.redraw(); } }, 30);
        Object.keys(j.ic).forEach(function (k) {
          var im = LM.img[k] = new Image();
          im.onload = soon;
          im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="144" height="144">' + j.ic[k] + "</svg>");
        });
        LM.it = j.it.map(function (r, i) { return { i: i, k: r[0], n: r[1], lat: r[2], lng: r[3], t: r[4], id: r[5], a: r[6], w: (j.w[r[0]] || 46) / 48 }; });
        LM.d = 2;
        lmFresh();
      }, function () { LM.d = 3; });
    }
    // このズームで出すランドマークと、名前を置く場所（絵の下・右・左・上のうち、ほかのランドマークと重ならず、区の名前にもなるべく重ならない所）
    function lmLayout() {
      var z = map.getZoom(), lv = lmLv(), key = z + "/" + lv + (TH.num ? "n" : ""), box = [], ku, x, s, th;
      if (LM.key === key) { return LM.lay; }
      LM.key = key;
      LM.s = s = lv === 2 ? 25 : TH.num ? 28 : Math.min(lv ? 36 : 44, z < 11 ? 30 : z < 12 ? 35 : z < 13 ? 40 : 44);
      LM.fz = lv === 2 ? 11 : z < 11 ? 11.5 : z < 12 || lv ? 12 : 13;
      LM.lay = [];
      th = LM.fz + 3;
      x = LM.cx || (LM.cx = document.createElement("canvas").getContext("2d"));
      x.font = lmFont(lv);
      ku = kuBoxes(z);
      function hit(b) { return box.some(function (q) { return b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]; }); }
      if (z >= 8.5) {
        LM.it.forEach(function (m) {
          if ((m.t === 2 && z < 12) || (m.t === 3 && z < 12.5)) { return; }
          var p = map.project([m.lat, m.lng], z), hw = s * m.w / 2, ic = [p.x - hw + 1.5, p.y - s + 1, p.x + hw - 1.5, p.y - 1], w = x.measureText(m.n).width, q, i, b, best = null, a;
          if (hit(ic)) { return; }
          q = [[0, th / 2 + 2], [hw + 5 + w / 2, -s * 0.42], [-hw - 5 - w / 2, -s * 0.42], [0, -s - th / 2 - 2]];
          for (i = 0; i < 4; i++) {
            b = [p.x + q[i][0] - w / 2 - 2, p.y + q[i][1] - th / 2, p.x + q[i][0] + w / 2 + 2, p.y + q[i][1] + th / 2];
            if (hit(b)) { continue; }
            a = overlap(b, ku) + i;
            if (!best || a < best.a) { best = { a: a, x: q[i][0], y: q[i][1], b: b }; }
          }
          if (!best) { return; }
          box.push(ic, best.b);
          LM.lay.push({ m: m, hw: hw, x: best.x, y: best.y, w: w, bx: [ic, best.b] });
        });
      }
      // 区の名前は、ランドマークの絵と名前をよけて置く
      clearTimeout(LM.kuT);
      LM.kuT = setTimeout(function () { if (LM.ku) { LM.ku(); } }, 0);
      return LM.lay;
    }
    // 四角 b と、四角の並び list の重なりの広さ
    function overlap(b, list) {
      return list.reduce(function (n, q) { return n + Math.max(0, Math.min(b[2], q[2]) - Math.max(b[0], q[0])) * Math.max(0, Math.min(b[3], q[3]) - Math.max(b[1], q[1])); }, 0);
    }
    // 区の名前が、ずらさないときに占める四角（文字の大きさは、app.css の c-kulbl と同じ）
    function kuBoxes(z) {
      var r = Math.round(z), f = r <= 11 ? 11 : r === 12 ? 13 : 15;
      if (r < 11 || r > 15) { return []; }
      return KU23.map(function (k) { var p = map.project([k[1], k[2]], z), w = k[0].length * f * 0.56 + 1, h = f / 2 + 1; return [p.x - w, p.y - h, p.x + w, p.y + h]; });
    }
    function lmFont(lv) { return (lv === 2 ? "700 " : "900 ") + LM.fz + "px " + PIN_FONT; }
    // 絵に白い縁を付ける（航空写真の上でも形がわかるように）。影も初めに付けておき、地図を描くたびに計算しない
    function lmSprite(k, s, lv) {
      var key = k + s + "/" + lv, sp = LM.sp[key], im = LM.img[k], pad = lv ? 7 : 13, size = s + pad * 2, W = Math.ceil(size * SDPR), a, b, c, x;
      if (sp) { return sp; }
      if (!im || !im.complete || !im.naturalWidth) { return null; }
      function cv() { var c = document.createElement("canvas"); c.width = c.height = W; return c; }
      function rim(x, col, r) {
        var c = cv(), y = c.getContext("2d"), i;
        y.drawImage(a, 0, 0);
        y.globalCompositeOperation = "source-in";
        y.fillStyle = col;
        y.fillRect(0, 0, W, W);
        for (i = 0; i < 20; i++) { x.drawImage(c, Math.cos(i * Math.PI / 10) * r * SDPR, Math.sin(i * Math.PI / 10) * r * SDPR); }
      }
      a = cv();
      a.getContext("2d").drawImage(im, pad * SDPR, pad * SDPR, s * SDPR, s * SDPR);
      b = cv();
      x = b.getContext("2d");
      if (lv < 2) { rim(x, "#40524a", 3); }
      rim(x, "#fff", lv < 2 ? 2.2 : 1.6);
      x.drawImage(a, 0, 0);
      if (!lv) {
        c = cv();
        x = c.getContext("2d");
        x.shadowColor = "rgba(0,0,0,.4)";
        x.shadowBlur = 5 * SDPR;
        x.shadowOffsetY = 1.5 * SDPR;
        x.drawImage(b, 0, 0);
        b = c;
      }
      sp = LM.sp[key] = { cv: b, size: size, pad: pad };
      return sp;
    }
    // 自分のピンが地図に出ているか（1か所だけのピンのとき。いくつか重なったピンは、別に出す）
    function lmPin(m, z, nar) {
      var u = m.id ? unitOf[m.id] : null, v = u ? u.vis : [], st;
      if (!v.some(function (it) { return it.id === m.id; })) { return null; }
      st = unitState(u);
      return st.sel || st.hot || st.nb || tierShow(unitTier(u), z, nar) ? { u: u, st: st, one: v.length === 1 } : null;
    }
    function lmDraw(ctx, b, lv) {
      var z = map.getZoom(), nar = narrowed(), s;
      lmLayout();
      s = LM.s;
      LM.lay.forEach(function (o) {
        var m = o.m, p = map.latLngToLayerPoint([m.lat, m.lng]), own, x, y, sp;
        if (p.x < b.min.x - 90 || p.x > b.max.x + 90 || p.y < b.min.y - 40 || p.y > b.max.y + 70) { return; }
        own = lmPin(m, z, nar);
        // 選んだピン・番号つきのピンになっているときは、ピンの方を見せる
        if (!lv && own && (own.st.sel || own.st.hot)) { return; }
        x = p.x + o.x; y = p.y + o.y;
        if (!lv || !own) {
          sp = lmSprite(m.k, s, lv);
          if (sp) {
            ctx.globalAlpha = lv === 2 ? 0.62 : TH.num ? 0.72 : 1;
            ctx.drawImage(sp.cv, p.x - sp.size / 2, p.y - s - sp.pad, sp.size, sp.size);
            drawn.push([null, p.x, p.y - s / 2, s / 2 + 3, null, m, [p.x - o.hw - 3, p.y - s - 3, p.x + o.hw + 3, p.y + 3]]);
          }
        } else {
          // 自分のピンが出ているとき：絵は出さず、名前だけをピンの下に添える
          x = p.x; y = p.y + (near0(own) ? 27 : 14);
        }
        ctx.font = lmFont(lv);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineJoin = "round";
        ctx.globalAlpha = lv === 2 || TH.num ? 0.88 : 1;
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = lv === 2 ? 3 : 4;
        ctx.strokeText(m.n, x, y);
        ctx.fillStyle = lv === 2 || TH.num ? "#4d5c54" : ink;
        ctx.fillText(m.n, x, y);
        drawn.push([null, x, y, LM.fz / 2 + 4, null, m, [x - o.w / 2 - 2, y - LM.fz / 2 - 2, x + o.w / 2 + 2, y + LM.fz / 2 + 2]]);
      });
      ctx.globalAlpha = 1;
      function near0(own) { return isNear() || own.st.nb; }
    }
    // 広く見ているとき：ランドマークの場所のふつうのピンは、絵に代わりをさせるので描かない
    function lmHide() {
      LM.hide = {};
      if (!lmOn() || lmLv()) { return; }
      lmLayout().forEach(function (o) {
        var u = o.m.id ? unitOf[o.m.id] : null;
        if (u && u.vis.length === 1 && u.vis[0].id === o.m.id) { LM.hide[u.key] = 1; }
      });
    }
    // 押したとき：場所の詳しい画面を開き、閉じると元の地図に戻る。番号つきの一覧を出しているときは、一覧を閉じないように、名前だけを出す
    function lmGo(m) {
      if (thOn()) {
        if (m.id && visSet[m.id]) { select(m.id, { fromMap: true }); } else { toast(m.n + "（" + m.a + "）"); }
      } else if (!m.id) {
        toast(m.n + "（" + m.a + "）");
        if (map.getZoom() < 14) { viewPoint(m.lat, m.lng, 14); }
      } else if (selId() !== m.id) { osuGo(m.id, ""); }
    }
    function drawPins(ctx, b) {
      drawn = [];
      if (!map) { return; }
      var nw = map.layerPointToLatLng(b.min.subtract([40, 40])), se = map.layerPointToLatLng(b.max.add([40, 40]));
      var n = nw.lat, w = nw.lng, s = se.lat, e = se.lng, near = isNear();
      var lm = lmOn(), lz = lm ? lmLv() : 0;
      if (lz) { lmDraw(ctx, b, lz); }
      if (atMax()) { drawKids(ctx, n, w, s, e); return; }
      lmHide();
      var lv = [[], [], [], [], []], z = map.getZoom(), nar = narrowed(), hd = !!(HD && HD.num), hdot = hd && !nar, sn = SN && snWant() ? snAt(z) : null, dk = !!SEEN && !isHand(), rtOnly = typeof RT !== "undefined" && RT && !!RT.res && rtIn();
      if (rtOnly) { sn = null; }
      if (SN && !!sn !== SN.on) { SN.on = !!sn; SN.sig = ""; setTimeout(function () { trSync(); wcSync(); wfSync(); if (LM.ku) { LM.ku(); } }, 0); }
      var cp = CM && coursePanel(), only = cp && cp.type === "cmp";
      (rtOnly ? [] : only ? CM.ids.map(function (id) { return byId[id]; }).filter(function (it) { return it && it.pin; }).map(function (it) { return { key: it.id, lat: it.lat, lng: it.lng, members: [it], vis: [it] }; }) : units).forEach(function (u) {
        if (!u.vis.length || u.lat > n || u.lat < s || u.lng < w || u.lng > e) { return; }
        var st = unitState(u), v = shown(u), multi = v.length > 1, t = unitTier(u), fu = v.every(isFd) || (!(v.length === 1 && v[0].pk) && (v.every(isLk) || v.every(isOk)));
        // 広く見ているときは、おすすめと主な場所だけ（選んだピン・強調したピンは、いつも出す）
        if (!st.sel && !st.hot && !only && (LM.hide[u.key] || !tierShow(t, z, nar) || (sn && !SN.one[u.key]))) { return; }
        // 描く順：小さな場所 → 主な場所 → おすすめ → 強調 → 選んだピン（あとに描くほど上）
        lv[st.sel ? 4 : st.hot || st.nb ? 3 : !multi && t === 1 ? 2 : !multi && t === 3 ? 0 : 1].push([u, st, multi ? 2 : t, fu]);
      });
      lv.forEach(function (list, i) {
        if (lm && !lz && i === 3) { lmDraw(ctx, b, 0); }
        if (sn && i === 3) { snDraw(ctx, b, sn); }
        list.forEach(function (x) {
          var u = x[0], st = x[1], p = map.latLngToLayerPoint([u.lat, u.lng]);
          if (hd && (st.nb || st.sel)) {
            // 番号を付けた場所と選んだ場所は、同じ位置に店が重なっていても、その店の形で出す
            var one = shown(u).filter(function (it) { return st.sel ? (pinState[it.id] || {})["is-sel"] : HD.num[it.id]; }).slice(0, 1);
            if (one.length) { u = { key: u.key, lat: u.lat, lng: u.lng, members: u.members, vis: one }; }
          }
          if (hdot && !st.nb && !st.sel && !st.hot && !(shown(u).length === 1 && shown(u)[0].pk)) {
            // スマホ・タブレット版の最初の画面：番号を付けた場所のほかは、種類の色の薄い点にする（写真つきのおすすめは残す。種類や条件で絞ったときは、ふつうのピン）
            drawDot(ctx, p, { radius: 4, fillColor: pinLook(u, st).c, fillOpacity: 0.62, color: "#ffffff", weight: 1.2, opacity: 0.8 });
            drawn.push([u, p.x, p.y, 13, null]);
          } else if (st.nb || (!TH.num && (near || x[2] === 1 || x[3]))) {
            var lk0 = pinLook(u, st);
            if (hd && !st.nb && !st.sel && !st.hot) { lk0.sc *= 0.72; } // 番号を付けた場所が目立つように、ほかは小さくする
            var sp = pinSprite(lk0);
            // PC版：詳しい画面を開いて見た場所は、薄くする（まだ見ていない場所が目立つように）
            putSprite(ctx, sp, p, dk && !st.sel && !st.hot && !st.nb && shown(u).every(function (it) { return SEEN[it.id]; }) ? 0.45 : 1);
            if (st.nb) { putNum(ctx, p, sp.r, String(st.nb)); }
            drawn.push([x[0], p.x, p.y, sp.r + 10, st.no || null]);  // 外側の輪と、指で押すときのゆとり
          } else {
            var o = unitStyle(u, st);
            drawDot(ctx, p, o);
            drawn.push([u, p.x, p.y, o.radius + 6, null]);
          }
        });
      });
      ctx.globalAlpha = 1;
    }
    function drawKids(ctx, n, w, s, e) {
      // いちばん拡大したときは、重なったピンを少しずつずらし、もとの位置まで線を引く
      var lay = spreadLayout(), sel = selId(), list = [];
      pins.forEach(function (it) {
        var q = lay.pos[it.id];
        if (!q || !visSet[it.id] || q.lat > n || q.lat < s || q.lng < w || q.lng > e) { return; }
        list.push([it, q, map.latLngToLayerPoint([it.lat, it.lng]), map.latLngToLayerPoint([q.lat, q.lng])]);
      });
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = ink;
      ctx.fillStyle = ink;
      list.forEach(function (x) {
        if (!x[1].moved) { return; }
        ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.moveTo(x[2].x, x[2].y); ctx.lineTo(x[3].x, x[3].y); ctx.stroke();
        ctx.globalAlpha = 0.7;
        ctx.beginPath(); ctx.arc(x[2].x, x[2].y, 3, 0, 7); ctx.fill();
      });
      list.sort(function (x, y) { return (x[0].id === sel) - (y[0].id === sel); });
      list.forEach(function (x) {
        var k = { members: [x[0]], vis: [x[0]] }, sk = unitState(k), sp = pinSprite(pinLook(k, sk));
        putSprite(ctx, sp, x[3]);
        if (sk.nb) { putNum(ctx, x[3], sp.r, String(sk.nb)); }
        drawn.push([null, x[3].x, x[3].y, sp.r + 10, x[0]]);
      });
      ctx.globalAlpha = 1;
    }
    function pinHit(e) {
      if (!map || !drawn.length) { return null; }
      var pt = map.mouseEventToLayerPoint(e);
      for (var k = drawn.length - 1; k >= 0; k--) {
        var d = drawn[k], dx = d[1] - pt.x, dy = d[2] - pt.y, q = d[6];
        if (q ? pt.x >= q[0] && pt.x <= q[2] && pt.y >= q[1] && pt.y <= q[3] : dx * dx + dy * dy <= d[3] * d[3]) { return d; }
      }
      return null;
    }
    // 押した所にある、区の名前（地図に出ているときだけ。指でも押しやすいように、文字のまわりも少し入れる）
    function kuHit(e) {
      if (!e || typeof e.clientX !== "number") { return ""; }
      var a = $$(".c-kulbl span", mapEl), best = "", bd = 1e9;
      a.forEach(function (el) {
        var r = el.getBoundingClientRect(), px = 6, py = Math.max(6, (34 - r.height) / 2);
        if (!r.width || e.clientX < r.left - px || e.clientX > r.right + px || e.clientY < r.top - py || e.clientY > r.bottom + py) { return; }
        var d = Math.abs(e.clientX - (r.left + r.right) / 2) + Math.abs(e.clientY - (r.top + r.bottom) / 2);
        if (d < bd) { bd = d; best = el.textContent; }
      });
      return best;
    }
    function hookPins() {
      var pane = map.getPane("mapPane"), tip = null, hov = null, raf = 0, last = null, touchy = false;
      // 指で押したあとにも mousemove が来るので、指のときは名前の表示を出さない
      mapEl.addEventListener("pointerdown", function (e) { touchy = e.pointerType === "touch"; }, true);
      function tipOff() { if (tip) { map.closeTooltip(tip); tip = null; } hov = null; }
      mapEl.addEventListener("click", function (e) {
        if (!(e.target === mapEl || pane.contains(e.target)) || (map.dragging && map.dragging.moved())) { return; }
        if (e.target.closest && e.target.closest(".c-wc, .c-wf")) { return; }
        var d = pinHit(e);
        if (!d) {
          // ピンのない所で区の名前を押したとき：区の豆知識。経路などの地点を地図で選んでいるときと、駅・バス停などを押したときは除く
          var ku = !RT.pick && !(e.target.closest && e.target.closest(".leaflet-interactive")) ? kuHit(e) : "";
          if (ku) { e.stopPropagation(); e.preventDefault(); tipOff(); mmOpen("ward", ku); }
          return;
        }
        // 経路の出発・到着を地図で選んでいるとき：1つの場所のピンならその場所を選ぶ。いくつかまとまったピンは、押した地点を選ぶ
        if (RT.pick) {
          if (d[7]) { return; }
          var one = d[4] || (d[0] && d[0].vis && d[0].vis.length === 1 ? d[0].vis[0] : null) || (d[5] && byId[d[5].id]);
          if (!one && !d[5]) { return; }
          e.stopPropagation();
          e.preventDefault();
          tipOff();
          rtPickEnd(one ? null : L.latLng(d[5].lat, d[5].lng), one ? "" : d[5].n, one);
          return;
        }
        e.stopPropagation();
        e.preventDefault();
        tipOff();
        if (d[7]) { snGo(d[7]); } else if (d[5]) { lmGo(d[5]); } else if (d[4]) { select(d[4].id, { fromMap: true }); } else { pickAt(d[0]); }
      }, true);
      mapEl.addEventListener("mousemove", function (e) {
        last = e;
        if (raf) { return; }
        raf = L.Util.requestAnimFrame(function () {
          raf = 0;
          var d = last && (last.target === mapEl || pane.contains(last.target)) && !(last.target.closest && last.target.closest(".c-wc")) && !map._animatingZoom && !(map.dragging && map.dragging.moving()) ? pinHit(last) : null;
          var key = d ? (d[7] ? "n" + d[7].m[0].k : d[5] ? "m" + d[5].i : d[4] ? "s" + d[4].id : d[0].key) : null;
          mapEl.style.cursor = d || (!touchy && last && kuHit(last)) ? "pointer" : "";
          if (key === hov) { return; }
          tipOff();
          hov = key;
          if (d && !touchy) {
            tip = L.tooltip({ direction: "top", offset: [0, -Math.round(d[3] - 3)], opacity: 0.95 })
              .setLatLng(map.layerPointToLatLng(L.point(d[1], d[2]))).setContent(esc(d[7] ? snTitle(d[7]) : d[5] ? d[5].n + "（" + d[5].a + "）" : d[4] ? d[4].name : unitTitle(d[0])));
            map.openTooltip(tip);
          }
        });
      });
      mapEl.addEventListener("mouseleave", function () { tipOff(); mapEl.style.cursor = ""; });
      map.on("movestart zoomstart", tipOff);
    }
    var PinCanvas = map ? L.Canvas.extend({
      _initContainer: function () {
        var c = this._container = document.createElement("canvas");
        c.style.pointerEvents = "none";
        this._ctx = c.getContext("2d");
      },
      _destroyContainer: function () {
        L.Util.cancelAnimFrame(this._redrawRequest);
        delete this._ctx;
        L.DomUtil.remove(this._container);
        delete this._container;
      },
      _updatePaths: function () {
        if (this._postponeUpdatePaths) { return; }
        this._redrawBounds = null;
        this._redraw();
      },
      _draw: function () {
        if (!this._map || !this._bounds) { return; }
        this._ctx.save();
        drawPins(this._ctx, this._bounds);
        this._ctx.restore();
      },
      redraw: function () {
        if (this._map && !this._redrawRequest) {
          this._redrawBounds = null;
          this._redrawRequest = L.Util.requestAnimFrame(this._redraw, this);
        }
        return this;
      },
    }) : null;
    if (map) {
      ringLayer = L.layerGroup().addTo(map);
      courseLayer = L.layerGroup().addTo(map);
      var pinPane = map.createPane("itbxPins");
      pinPane.style.zIndex = 590;
      pinPane.style.pointerEvents = "none";
      Object.keys(CATS).forEach(function (c) { svgImg(CATS[c].icon); });
      pinLayer = new PinCanvas({ pane: "itbxPins", padding: 0.3 }).addTo(map);
      hookPins();
      // ---- 23区の名前を地図に文字で出す（ズーム11〜15。ピンより上に重ねるが、押したときはピンが反応する）。位置は国土数値情報（行政区域）の区の形の重心 ----
      (function () {
        var kp = map.createPane("itbxKu");
        kp.style.zIndex = 592;
        kp.style.pointerEvents = "none";
        var km = KU23.map(function (k) {
          return L.marker([k[1], k[2]], { pane: "itbxKu", interactive: false, keyboard: false,
            icon: L.divIcon({ className: "c-kulbl", html: "<span>" + esc(k[0]) + "</span>", iconSize: [0, 0] }) });
        }), kl = L.layerGroup(km), MV = [[0, 0, 0]];
        // ランドマークに重なる区の名前を、重なりの少ない所まで少しずらす。ほかの区に入らないように、ずらすのは区の大きさ（面積と同じ広さの円の半径）の半分まで
        var KA = { "千代田区": 11.7, "中央区": 10.2, "港区": 20.4, "新宿区": 18.2, "文京区": 11.3, "台東区": 10.1, "墨田区": 13.8, "江東区": 43, "品川区": 22.8, "目黒区": 14.7, "大田区": 61.9, "世田谷区": 58, "渋谷区": 15.1, "中野区": 15.6, "杉並区": 34.1,
          "豊島区": 13, "北区": 20.6, "荒川区": 10.2, "板橋区": 32.2, "練馬区": 48.1, "足立区": 53.2, "葛飾区": 34.8, "江戸川区": 49.9 };
        [8, 14, 22, 32, 46].forEach(function (r) { [[0, 1], [0, -1], [1, 0], [-1, 0], [0.8, 0.7], [-0.8, 0.7], [0.8, -0.7], [-0.8, -0.7]].forEach(function (d) { MV.push([d[0] * r, d[1] * r, r]); }); });
        LM.ku = function () {
          if (!map.hasLayer(kl)) { return; }
          var z = map.getZoom(), box = [], mpp = 156543 * Math.cos(35.7 * Math.PI / 180) / Math.pow(2, z);
          if (lmOn()) { lmLayout().forEach(function (o) { box.push(o.bx[0], o.bx[1]); }); }
          if (SN && SN.on) { snAt(z).forEach(function (c) { box.push([c.x - c.r - 2, c.y - c.r - 2, c.x + c.r + 2, c.y + c.r + 2]); if (c.q) { box.push([c.x + c.q[0], c.y + c.q[1], c.x + c.q[2], c.y + c.q[3]]); } }); }
          km.forEach(function (m, n) {
            var el = m.getElement(), sp = el && el.firstChild, w, h, p, best = null, lim;
            if (!sp) { return; }
            w = sp.offsetWidth / 2 + 1; h = sp.offsetHeight / 2;
            p = map.project(m.getLatLng(), z);
            lim = Math.sqrt((KA[KU23[n][0]] || 15) / Math.PI) * 500 / mpp;
            MV.forEach(function (d) {
              if (d[2] > lim) { return; }
              var b = [p.x + d[0] - w, p.y + d[1] - h, p.x + d[0] + w, p.y + d[1] + h], a = overlap(b, box) + (d[2] || 0) * 0.5;
              if (!best || a < best.a) { best = { a: a, d: d, b: b }; }
            });
            box.push(best.b);
            sp.style.left = Math.round(best.d[0]) + "px";
            sp.style.top = Math.round(best.d[1]) + "px";
          });
        };
        function kuZoom() {
          var z = Math.round(map.getZoom());
          if (z >= 11 && z <= 15) {
            kp.setAttribute("data-z", String(Math.min(z, 13)));
            if (!map.hasLayer(kl)) { kl.addTo(map); }
          } else if (map.hasLayer(kl)) { map.removeLayer(kl); }
          LM.ku();
        }
        map.on("zoomend", kuZoom);
        kuZoom();
      })();
      map.on("move zoom viewreset resize", function () { VW.w = -1; });
      map.on("moveend", function () { syncPins(); });
      map.on("moveend", debounce(function () {
        if (S.rings && ringMode() === "center") { drawRings(); } else { buildRail(); }
      }, 180));
    }
    function isNear() { return map.getZoom() >= NEAR_ZOOM; }
    function syncDots() { if (pinLayer) { pinLayer.redraw(); } }
    function syncPins() {
      if (!map) { return; }
      stage.classList.toggle("is-far", !isNear());
      if (pinLayer) { pinLayer.redraw(); }
    }
    var SPREAD = !!(CFG.groupZoom && map), SPREAD_D = 36, kidOf = {}, layout = null;
    function atMax() { return SPREAD && map.getZoom() >= map.getMaxZoom() - 0.01; }
    function spreadLayout() {
      var Z = map.getMaxZoom(), v = pins.filter(function (it) { return visSet[it.id]; });
      var sig = Z + ":" + v.map(function (it) { return it.id; }).join(",");
      if (layout && layout.sig === sig) { return layout; }
      var D = SPREAD_D, seen = {};
      var P = v.map(function (it) {
        var q = map.project([it.lat, it.lng], Z), k = Math.round(q.x) + "," + Math.round(q.y), j = seen[k] = (seen[k] || 0) + 1;
        var a = j * 2.39996, r = j > 1 ? 1.5 * Math.sqrt(j) : 0;
        return { it: it, x: q.x + Math.cos(a) * r, y: q.y + Math.sin(a) * r, x0: q.x, y0: q.y };
      });
      function cell(gx, gy) { return gx * 4194304 + gy; }
      function push() {
        var grid = new Map(), moved = 0;
        P.forEach(function (q, i) { var k = cell(Math.floor(q.x / D), Math.floor(q.y / D)), c = grid.get(k); if (c) { c.push(i); } else { grid.set(k, [i]); } });
        P.forEach(function (q, i) {
          var gx = Math.floor(q.x / D), gy = Math.floor(q.y / D);
          for (var dx = -1; dx <= 1; dx++) {
            for (var dy = -1; dy <= 1; dy++) {
              var c = grid.get(cell(gx + dx, gy + dy));
              if (!c) { continue; }
              for (var n = 0; n < c.length; n++) {
                var j = c[n];
                if (j <= i) { continue; }
                var o = P[j], ex = o.x - q.x, ey = o.y - q.y, d2 = ex * ex + ey * ey;
                if (d2 >= D * D) { continue; }
                var d = Math.sqrt(d2) || 0.001, m = (D - d) / 2 + 0.05;
                ex /= d; ey /= d;
                q.x -= ex * m; q.y -= ey * m; o.x += ex * m; o.y += ey * m;
                moved++;
              }
            }
          }
        });
        return moved;
      }
      var all = P, near = new Map();
      P.forEach(function (q, i) { var k = cell(Math.floor(q.x0 / D), Math.floor(q.y0 / D)), c = near.get(k); if (c) { c.push(i); } else { near.set(k, [i]); } });
      var busy = {};
      P.forEach(function (q, i) {
        var gx = Math.floor(q.x0 / D), gy = Math.floor(q.y0 / D), hit = false;
        for (var dx = -1; dx <= 1 && !hit; dx++) {
          for (var dy = -1; dy <= 1 && !hit; dy++) {
            (near.get(cell(gx + dx, gy + dy)) || []).forEach(function (j) {
              if (j !== i) { var ex = P[j].x0 - q.x0, ey = P[j].y0 - q.y0; if (ex * ex + ey * ey < D * D) { hit = true; } }
            });
          }
        }
        if (!hit) { return; }
        for (dx = -4; dx <= 4; dx++) { for (dy = -4; dy <= 4; dy++) { (near.get(cell(gx + dx, gy + dy)) || []).forEach(function (j) { busy[j] = 1; }); } }
      });
      P = all.filter(function (q, i) { return busy[i]; });
      for (var t = 0; t < 60; t++) {
        P.forEach(function (q) { q.x += (q.x0 - q.x) * 0.04; q.y += (q.y0 - q.y) * 0.04; });
        if (!push() && t > 0) { break; }
      }
      for (t = 0; t < 80 && push(); t++) {}
      P = all;
      layout = { sig: sig, pos: {} };
      P.forEach(function (q) {
        var ll = map.unproject(L.point(q.x, q.y), Z);
        layout.pos[q.it.id] = { lat: ll.lat, lng: ll.lng, moved: Math.abs(q.x - q.x0) + Math.abs(q.y - q.y0) > 4 };
      });
      return layout;
    }
    var PICK_MAX = 40;
    function pickAt(u) {
      if (SPREAD && u.vis.length > 1) { viewPoint(u.lat, u.lng, map.getMaxZoom()); return; }
      var R = isNear() ? 22 : 14, p0 = map.latLngToContainerPoint([u.lat, u.lng]), hit = [];
      units.forEach(function (x) {
        if (!x.vis.length) { return; }
        if (x === u) { hit.push(x); return; }
        var p = map.latLngToContainerPoint([x.lat, x.lng]);
        if (Math.abs(p.x - p0.x) <= R && Math.abs(p.y - p0.y) <= R && p.distanceTo(p0) <= R) { hit.push(x); }
      });
      var list = [];
      hit.forEach(function (x) { x.vis.forEach(function (it) { list.push(it); }); });
      if (!list.length) { list = shown(u).slice(); }
      if (list.length === 1) { select(list[0].id, { fromMap: true }); return; }
      list.sort(function (a, b) { return meters(u, a) - meters(u, b) || CAT_RANK[a.cat] - CAT_RANK[b.cat] || a.i - b.i; });
      openPick(list.map(function (it) { return it.id; }), hit.length === 1 ? "same" : "near");
    }
    function openPick(ids, kind) {
      var list = ids.map(function (id) { return byId[id]; }).filter(Boolean), more = list.length - PICK_MAX;
      var h = headHTML(ink, "pin", kind === "same" ? "同じ点に重なっているピン" : "近くで重なっているピン", list.length + "か所");
      h += '<p class="c-pick-note">' + (kind === "same" ? "地図の同じ点に、" : "押した所の近くに、") + list.length +
        "か所のピンが重なっています。見たい場所を選んでください。</p>";
      h += '<ul class="c-pick">' + list.slice(0, PICK_MAX).map(function (it) {
        var c = CATS[it.cat];
        return '<li><button type="button" class="c-pick-btn" data-act="select" data-id="' + it.id + '" style="--c:' + c.color + '">' +
          '<span class="c-item-pict">' + icon(c.icon) + '</span><span class="c-pick-txt"><span class="c-pick-meta">' +
          esc(c.short + "・" + (it.area === "板橋区" && it.town !== "板橋区内" ? it.town : it.area)) + statusHTML(it) + "</span>" +
          '<span class="c-pick-name">' + esc(it.name) + "</span>" + badgeHTML(it, true) + "</span></button></li>";
      }).join("") + "</ul>";
      if (more > 0) { h += '<p class="c-note">ほかに' + more + "か所あります。地図を拡大すると、ピンが分かれて見えます。</p>"; }
      showPanel({ type: "pick", ids: ids, kind: kind }, h);
    }
    // 出ている場所の全部が入るように、地図を合わせる
    function fitSeen(n) {
      var vp = visible().filter(function (it) { return it.pin; });
      if (vp.length) { fitTo(qNear(vp)); } else if (n) { toast("条件に合う" + n + "件は、地図に位置がない場所です。一覧で見られます。"); }
    }
    function fitTo(list) {
      if (!map || !list.length) { return; }
      var pts = list.map(function (it) { return [it.lat, it.lng]; }), pd = mapPad();
      if (pts.length === 1) { viewPoint(pts[0][0], pts[0][1], 15); return; }
      map.fitBounds(pts, { paddingTopLeft: [pd.l, pd.t], paddingBottomRight: [pd.r, pd.b], maxZoom: 15 });
    }
    function pinClass(id, cls, on) {
      var st = pinState[id] || (pinState[id] = {});
      if (!!st[cls] === !!on) { return; }
      st[cls] = !!on;
      if (unitOf[id]) { applyUnit(unitOf[id]); }
      if (kidOf[id]) { applyUnit(kidOf[id]); }
    }
    function selId() { return S.panel && S.panel.type === "item" ? S.panel.id : null; }
    function coursePanel() {
      var p = S.panel;
      if (p && p.type === "item") { p = S.back; }
      return p && (p.type === "course" || p.type === "shared" || p.type === "cmp") ? p : null;
    }
    function courseIds() {
      var p = coursePanel();
      return p ? (p.type === "course" ? favs : p.type === "cmp" ? CM.ids : p.ids) : null;
    }
    function paintPin(id) {
      var ids = courseIds();
      pinClass(id, "is-went", !!went[id]);
      pinClass(id, "is-sel", selId() === id);
      pinClass(id, "is-dim", !!ids && ids.indexOf(id) === -1);
    }
    function mapsQuery(it) {
      if (it.gq) { return it.gq; }
      var a = it.addr.replace(/[（(].*$/, "").trim();
      return it.name + " " + (/\d/.test(a) ? a : it.area);
    }
    function routeHref(it) {
      if (it.pin && !it.approx) { return "https://www.google.com/maps/dir/?api=1&destination=" + it.lat + "," + it.lng; }
      return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(mapsQuery(it));
    }

    var townCount = {}, areaCount = {};
    function countAreas() {
      // 区（市）ごと・町名ごとの件数。区ごとのファイルのときは、目次（idx.json）にある全体の数
      townCount = {};
      areaCount = {};
      if (X) {
        X.files.forEach(function (f) { areaCount[f[1]] = f[2]; f[4].forEach(function (t) { townCount[f[1] + "/" + t[0]] = t[1]; }); });
        return;
      }
      items.forEach(function (it) {
        var k = it.area + "/" + it.town;
        areaCount[it.area] = (areaCount[it.area] || 0) + 1;
        townCount[k] = (townCount[k] || 0) + 1;
      });
    }
    countAreas();
    function fileOfArea(a) {
      if (!X) { return null; }
      for (var k = 0; k < X.files.length; k++) { if (X.files[k][1] === a) { return X.files[k]; } }
      return null;
    }
    function areaList() { return X ? X.files.map(function (f) { return f[1]; }) : AREAS.filter(function (a) { return areaCount[a]; }); }
    function townsOf(a) {
      var f = fileOfArea(a);
      if (f) { return f[4].map(function (t) { return t[0]; }); }
      return Object.keys(townCount).filter(function (k) { return k.indexOf(a + "/") === 0; }).map(function (k) { return k.slice(a.length + 1); })
        .sort(function (x, y) { return (x === a + "内") - (y === a + "内") || kana(x).localeCompare(kana(y), "ja"); });
    }
    function townLabel(a, t) { return t === a + "内" ? "町名の記載がない場所" : t; }
    var areaOpts = '<option value="">エリア：すべて</option>' + areaList().map(function (a) {
      return '<option value="' + esc(a) + '">' + esc(a) + "（" + areaCount[a] + "）</option>";
    }).join("");
    // 開いている地図（目的）の場所がある区・市だけを、その地図の件数で並べる（件数は目次 idx.json の区ごとの数）
    function areaOptsFor(p) {
      if (!p) { return areaOpts; }
      return '<option value="">エリア：すべて</option>' + areaList().map(function (a) {
        var f = fileOfArea(a), n = f && f[5] && typeof f[5][p.key] === "number" ? f[5][p.key]
          : items.filter(function (it) { return it.area === a && inPurp(it, p); }).length;
        return [a, n];
      }).filter(function (e) { return e[1] > 0 || e[0] === S.area; }).map(function (e) {
        return '<option value="' + esc(e[0]) + '">' + esc(e[0]) + "（" + e[1] + "）</option>";
      }).join("");
    }
    var PURPS = CFG.purposes, PURP = {};
    PURPS.forEach(function (p) { PURP[p.key] = p; });
    var LK_SUB = { "1-2": "play", "4-2": "meeting", "2-1": "pool", "2-2": "field", "2-10": "field", "2-3": "gym", "2-4": "gym", "2-5": "gym", "2-7": "gym",
      "2-6": "studio", "2-8": "studio", "2-9": "studio", "8-2": "library", "8-3": "green",
      "13-1": "biyo", "13-2": "riyo", "13-3": "massage", "13-4": "nail", "13-5": "seitai", "13-6": "seitai", "14-1": "sento", "14-2": "sauna",
      "2-11": "gym", "8-4": "gov", "8-5": "gov" };
    var LK_CAT = { "1": "park", "2": "pool", "3": "library", "4": "jidokan", "8": "meeting", "11": "shop", "12": "gov", "13": "biyo", "14": "sento" };
    var LK_HALL = { "12-w18": 1, "12-w19": 1, "12-w21": 1 }, LK_WIFI = /^(公衆電話|観光案内標識)のWi-Fi/;
    // 出かけるの観光スポットと同じ場所の、22区の施設（twin）：目的別では、観光スポットの方だけを出す
    function twinShown(it) { var w = it.twin && byId[it.twin]; return !!w && w !== it; }
    function inPurp(it, p) {
      if (p.cross) { return !(twinShown(it) && inPurp(byId[it.twin], p)) && p.kinds.some(function (k) { return kindMatch(it, k[0]); }); }
      if (p.lkind && LK_CAT[it.cat] && !liveKind(it)) { return false; }
      return p.cats.indexOf(it.cat) !== -1 || (!!p.tags && p.tags.some(function (t) { return it.has(t); }));
    }
    function purpOf(it) {
      var i;
      for (i = 0; i < PURPS.length; i++) { if (!PURPS[i].cross && !PURPS[i].tags && inPurp(it, PURPS[i])) { return PURPS[i].key; } }
      for (i = 0; i < PURPS.length; i++) { if (!PURPS[i].cross && inPurp(it, PURPS[i])) { return PURPS[i].key; } }
      return "";
    }
    // 目的別の種類：勉強・PC作業、雨の日（屋内）、子連れ向け、花や紅葉の名所、散歩・運動、夜
    var Q_FLOWER = ["梅", "桜", "ツツジ", "バラ", "アジサイ", "紅葉", "モクレン"];
    function qMatch(it, q) {
      if (LK_CAT[it.cat] && !liveKind(it)) { return false; }
      if (q === "study") { return !!it.study; }
      // 雨の日：屋内の場所。ただし、区役所・出張所・保健所などの窓口と、予約して借りる集会室・高齢者向けの施設は除く
      if (q === "rain") {
        if (!it.has("時間・天候:屋内")) { return false; }
        var lkr = LK_CAT[it.cat] ? liveKind(it) : "";
        return lkr !== "gov" && lkr !== "meeting";
      }
      // 子どもと遊ぶ：子連れ向けの場所と、児童館・子育てひろば・児童遊園などの子どもの遊び場
      if (q === "kids") {
        if (it.has("子連れ:子連れ向け")) { return true; }
        var lkk = LK_CAT[it.cat] ? liveKind(it) : "";
        return lkk === "play" || lkk === "jidokan" || lkk === "hiroba";
      }
      if (q === "season" || q === "snow") {
        return Q_FLOWER.some(function (f) { return it.has("季節:" + f) && (q === "season" || (SEASON[f] || []).indexOf(mon) !== -1 || (SEASON[f] || []).indexOf(mon2) !== -1); });
      }
      // 祭り・行事：行事のある場所（em は行事の月。0 は毎月ある市）
      if (q === "ev") { return !!it.em; }
      if (q === "evnow") { return !!it.em && (it.em.indexOf(mon) !== -1 || it.em.indexOf(mon2) !== -1); }
      if (q === "evmon") { return !!it.em && it.em.indexOf(0) !== -1; }
      if (q === "walk") {
        var lk = LK_CAT[it.cat] ? liveKind(it) : "";
        if (lk) { return lk === "park" || (lk === "green" && it.sub !== "8-3") || ((lk === "pool" || lk === "field" || lk === "gym" || lk === "studio") && it.sub !== "2-10"); }
        return typeof OK_TAG !== "undefined" && !isFd(it) && outKind(it) === "garden";
      }
      if (q === "night") { return it.has("時間・天候:夜21時以降も開いている") || it.has("時間・天候:24時間") || (isFd(it) && it.has("条件:深夜営業")); }
      return false;
    }
    PURPS.forEach(function (p) { p.n = X && X.pn && typeof X.pn[p.key] === "number" ? X.pn[p.key] : items.filter(function (it) { return inPurp(it, p); }).length; });
    var CO_PURP = (PURPS.filter(function (p) { return p.co; })[0] || {}).key || "";
    function nWord(p) { return p.n.toLocaleString("ja-JP") + (p.unit || "か所"); }
    chips.innerHTML = PURPS.map(function (p) {
      return '<button type="button" class="c-purp" data-act="purp" data-key="' + p.key + '" aria-pressed="false" aria-label="' + esc(p.label + "（" + p.name + "・" + nWord(p) + "）") +
        '" title="' + esc(p.name) + '" style="--c:' + p.color + '"><span class="c-purp-ic">' + icon(p.icon) + '</span><span class="c-purp-l">' + esc(p.label) + '</span><span class="c-purp-s">' + esc(p.short) + "</span></button>";
    }).join("");
    legend.innerHTML = '<button type="button" class="c-chip is-mine" data-act="course" aria-pressed="false">' + icon("flag") + '自分のコース<span class="c-chip-n c-course-n">0</span></button>';
    // 最初の画面：目的を選ぶまで、地図にピンを出さない
    var homeEl = document.createElement("div");
    homeEl.className = "c-home";
    homeEl.setAttribute("role", "group");
    homeEl.setAttribute("aria-label", "地図を選ぶ");
    function keyHTML() {
      return '<div class="c-key" role="group" aria-label="地図のピンの見方"><ul class="c-key-l">' +
        '<li><span class="c-key-pin is-star"></span>金色の縁：おすすめ</li>' +
        '<li><span class="c-key-pin is-small"></span>小さな場所：拡大すると出る</li></ul>' +
        '<p class="c-key-t">ほかのピンは、種類の形と色です（種類のボタンが見本）。おすすめのピンは、四角が区・都・国の施設です。</p></div>';
    }
    homeEl.innerHTML = '<p class="c-home-h">何を探しますか？</p><div class="c-home-grid">' + PURPS.map(function (p) {
      return '<button type="button" class="c-homebtn" data-act="purp" data-key="' + p.key + '" style="--c:' + p.color + '"><span class="c-home-ic">' + icon(p.icon) + "</span><b>" + esc(p.label) + "</b>" +
        '<span class="c-home-d">' + esc(p.desc || "") + '</span><span class="c-home-n">' + esc(p.pre || "") + nWord(p) + "</span></button>";
    }).join("") + "</div>";
    stage.appendChild(homeEl);
    function curPurp() { return S.purp ? PURP[S.purp] || null : null; }
    function atHome() { return !S.purp && !S.ws.length && !S.tag && !S.hint && !S.cond; }
    function setPurp(key) {
      S.purp = key; S.sta = ""; S.kind = ""; S.off = []; S.presets = []; S.cond = ""; S.tag = ""; S.hint = null;
      // 区を選んだまま別の地図に替えたとき：替えた地図の場所が1つもない区なら、区の絞り込みを外す
      var fa = key && S.area && X ? fileOfArea(S.area) : null;
      if (!key || (fa && fa[5] && !(fa[5][key] > 0))) { S.area = ""; S.town = ""; }
    }
    var FK_BREAD = /パン|ベーカリー|ブーランジェリー|Bakery|bakery|ベーグル|Bagel|GOPAN|サンメリー|アンテンドゥ|コパン/,
      FK_SWEET = /菓子|製菓|パティスリー|Pâtisserie|ケーキ|スイーツ|Sweets|クレープ|たい焼|アイス|ドーナツ|甘味|餅|団子|シフォン|CHIFFON|ガトー|サーティワン|おやつ|cookee|クッキー|マカロン/,
      FK_YAKI = /焼鳥|焼き鳥|やきとり|鳥貴族|串焼|もつ|ホルモン/, FK_TACHI = /立ち?飲|酒場|大衆/, FK_KOREA = /韓国|ポチャ|ソウル|K-FOOD|コリア|Korean|サムギョプサル|チョンサ|ぱにぱに/;
    // 「その他」の分類の店：店名でわかるものだけ振り分ける
    var FK_ETC = [[/ビール|BEER|Beer|\bALE|Tap ?Room|Taproom|ビアパブ/, "bar"], [/中華|餃子|珍来/, "chuka"], [/ホルモン|焼肉/, "yakiniku"], [/焼鳥|鳥市/, "yakitori"], [/酒処/, "izakaya"],
      [/からあげ|唐揚|弁当|おかず|DELI|惣菜|彩食/, "bento"], [/とんかつ|鰻/, "washoku"], [/銀のさら/, "delivery"], [/ドイツ|レストラン|キッチン|ダイニング|食堂/, "yoshoku"], [/カフェ|Cafe|cafe|CAFE|珈琲|コーヒー/, "cafe"]];
    var FK_SUB = { "101-1": "bar", "102-1": "washoku", "109-1": "washoku", "105-1": "chuka", "106-1": "yakiniku", "107-1": "yoshoku", "107-2": "yoshoku",
      "104-1": "ramen", "103-1": "soba", "110-1": "fast", "111-1": "cafe", "112-7": "delivery", "112-8": "delivery", "112-9": "delivery" };
    var FK_CAT = { 101: "izakaya", 102: "washoku", 103: "soba", 104: "ramen", 105: "chuka", 106: "yakiniku", 107: "yoshoku", 108: "asia", 109: "washoku", 110: "famires", 111: "cafe", 112: "bento" };
    function isFd(it) { return +it.cat >= 100; }
    function foodKind(it) {
      if (it._fk !== undefined) { return it._fk; }
      var s = it.sub || "", n = it.name || "", k = "", sw = s === "113-1" || s === "111-1" || s === "110-1";
      if (isFd(it)) {
        if (sw && (FK_BREAD.test(n) || it.has("施設の種類:パン"))) { k = "pan"; }
        else if (sw && (FK_SWEET.test(n) || it.has("施設の種類:和菓子・洋菓子"))) { k = "sweets"; }
        else if (s === "101-2") { k = FK_YAKI.test(n) ? "yakitori" : FK_TACHI.test(n) ? "taishu" : "izakaya"; }
        else if (s === "108-1" || s === "108-2") { k = FK_KOREA.test(n) ? "yakiniku" : "asia"; }
        else if (s === "110-2") { k = FK_KOREA.test(n) ? "yakiniku" : "famires"; }
        else if (FK_SUB[s]) { k = FK_SUB[s]; }
        else if (s.indexOf("112-") === 0) { k = "bento"; }
        else if (s === "113-1" || it.cat === "113") {
          k = "etc";
          for (var i = 0; i < FK_ETC.length; i++) { if (FK_ETC[i][0].test(n)) { k = FK_ETC[i][1]; break; } }
        } else { k = FK_CAT[it.cat] || "etc"; }
      }
      return (it._fk = k);
    }
    function liveKind(it) {
      if (it._lk !== undefined) { return it._lk; }
      var c = it.cat, s = it.sub || "", k = "";
      if (LK_CAT[c]) {
        // 都の無料Wi-Fiの分類：公衆電話・案内標識のWi-Fiは外し、ホールと公園は振り分ける
        if (c === "12") { k = LK_WIFI.test(it.name) ? "" : LK_HALL[it.id] ? "hall" : /公園/.test(it.name) ? "park" : "gov"; }
        else if (s === "1-1") { k = it.has("施設の種類:公園") ? "park" : "green"; }
        else if (s === "4-1") { k = it.has("施設の種類:児童館") ? "jidokan" : it.has("施設の種類:地域の交流施設") ? "hiroba" : "play"; }
        else if (s === "8-1") { k = it.has("施設の種類:ホール") ? "hall" : "meeting"; }
        else { k = LK_SUB[s] || LK_CAT[c]; }
      }
      return (it._lk = k);
    }
    function isLk(it) { return !!liveKind(it); }
    function lColor(lk) { var f = CFG.fscene[kParent("l:" + lk) || "l:" + lk]; return f ? f.color : "#5f6b73"; }
    function liveOf(v) {
      var c = {}, best = "", bn = 0;
      for (var i = 0; i < v.length; i++) { var k = liveKind(v[i]); c[k] = (c[k] || 0) + 1; if (c[k] > bn) { bn = c[k]; best = k; } }
      return best;
    }
    var OK_TAG = [["観光:買い物", "shopx"], ["観光:ホテル", "hotel"], ["観光:寺社", "jisha"], ["観光:史跡・文化財", "shiseki"], ["観光:博物館・美術館", "museum"], ["観光:庭園・公園", "garden"], ["観光:名所", "meisho"],
      ["観光:動物園・水族館・植物園", "zoo"], ["観光:展望・タワー", "tower"], ["観光:遊園地・テーマパーク", "amuse"]];
    var OK_SUB = { "7-1": "tower", "7-2": "amuse", "7-3": "jisha", "7-4": "shiseki" };
    var OK_CAT = { "5": "museum", "6": "zoo", "21": "jisha", "22": "shiseki", "23": "museum", "24": "zoo", "25": "garden", "26": "tower", "27": "amuse", "28": "meisho", "29": "shopx", "30": "hotel" };
    var OK_JINJA = /神社|宮|稲荷|八幡|天神|大神|権現|明神/, OK_TERA = /寺|院|堂|不動|観音|大師|閻魔|地蔵|帝釈天|庵|軒/,
      OK_ART = /美術館|アート|ギャラリー|Gallery|ART|Art|DESIGN|版画館|彫塑館|絵本館|尚蔵館|集古館|絵画館|民藝館|永青文庫|COMPLEX/,
      OK_MEMO = /記念館|資料館|文学館|郷土|ふるさと|旧居|記念室|史料館|歴史館|民家園|しょうけい館|昭和館|文庫|顕彰|紹介展示|展示コーナー/,
      OK_THEATER = /劇場|シアター|座$|演舞場|能楽堂|末広亭|国技館|文化会館|ホール|グローブ座|青年館|九段会館|ACT/;
    function outKind(it) {
      if (it._ok !== undefined) { return it._ok; }
      var b = "", n = it.name || "";
      for (var i = 0; i < OK_TAG.length; i++) { if (it.has(OK_TAG[i][0])) { b = OK_TAG[i][1]; break; } }
      if (!b) { b = OK_SUB[it.sub] || OK_CAT[it.cat] || ""; }
      var k = b === "jisha" ? (OK_JINJA.test(n) ? "jinja" : OK_TERA.test(n) ? "tera" : "church")
        : b === "shopx" ? (it.sub === "29-2" || it.has("施設の種類:老舗の店") ? "shinise" : "mall")
        : b === "museum" ? (OK_ART.test(n) || it.has("施設の種類:美術館") ? "art" : OK_MEMO.test(n) ? "memo" : "museum")
        : b === "meisho" ? (it.has("施設の種類:商店街・横丁") ? "street" : it.has("施設の種類:商業施設・百貨店") ? "mall" : OK_THEATER.test(n) || it.has("施設の種類:劇場・ホール") ? "theater" : OK_MEMO.test(n) ? "memo" : "town") : b;
      return (it._ok = k);
    }
    function isOk(it) { return !!outKind(it); }
    function oColor(oc) { var f = CFG.fscene[kParent("o:" + oc) || "o:" + oc]; return f ? f.color : "#6a1b9a"; }
    function outOf(v) {
      var c = {}, best = "", bn = 0;
      for (var i = 0; i < v.length; i++) { var k = outKind(v[i]); c[k] = (c[k] || 0) + 1; if (c[k] > bn) { bn = c[k]; best = k; } }
      return best;
    }
    // 形で描くピンの見た目（暮らす・出かける）
    function shapeLook(code, col, v, st, rk, closed, approx, s) {
      var multi = v.length > 1, zl = st.sel || st.hot || st.nb || isNear() ? 1 : map.getZoom() >= 13 ? 0.62 : 0.5;
      return {
        fk: code, c: col, n: multi ? v.length : 0, ic: "", sq: false, ph: "",
        sc: (st.sel ? 1.3 : st.hot ? 1.15 : st.dim ? 0.85 : rk === 3 ? 0.84 : 1) * zl,
        a: st.dim ? 0.35 : closed ? 0.62 : approx ? 0.9 : 1, ring: st.sel ? "sel" : multi && v.some(function (it) { return it.pk; }) ? "star" : "white",
        dash: false, gray: closed, went: st.went, part: !!(s && s[1] === "is-part"),
      };
    }
    function kParent(k) { return (CFG.fparent && CFG.fparent[k]) || ""; }
    function fColor(fk) { var f = CFG.fscene[kParent("f:" + fk) || "f:etc"]; return f ? f.color : "#78909c"; }
    function allKinds(p) {
      if (!p) { return []; }
      var a = p.kinds.slice();
      if (p.sub) { Object.keys(p.sub).forEach(function (k) { a = a.concat(p.sub[k]); }); }
      return a;
    }
    function kindIc(k) {
      if (k.indexOf("q:") === 0) { return icon((CFG.qicon && CFG.qicon[k]) || "pin"); }
      var f = CFG.fscene && CFG.fscene[k];
      if (f) { return foodSvg(f.shape, f.color); }
      return k.indexOf("f:") === 0 ? foodSvg(k.slice(2), fColor(k.slice(2))) : k.indexOf("l:") === 0 ? foodSvg(k.slice(2), lColor(k.slice(2))) : k.indexOf("o:") === 0 ? foodSvg(k.slice(2), oColor(k.slice(2))) : "";
    }
    function kindMatch(it, k) {
      var t = k.charAt(0);
      if (t === "g") {
        var g = CFG.kgroups && CFG.kgroups[k];
        return !!g && g.any.some(function (x) { return kindMatch(it, x); }) && !(g.not || []).some(function (x) { return kindMatch(it, x); });
      }
      if (t === "i") { return it.id === k.slice(2); }
      if (t === "f") { return foodKind(it) === k.slice(2); }
      if (t === "l") { return liveKind(it) === k.slice(2); }
      if (t === "o") { return outKind(it) === k.slice(2); }
      if (t === "q") { return qMatch(it, k.slice(2)); }
      return t === "c" ? it.cat === k.slice(2) : t === "s" ? it.sub === k.slice(2) : it.has(k.slice(2));
    }
    function kindOk(it) { return kindMatch(it, S.kind); }
    function kindValid(k) { return allKinds(curPurp()).some(function (x) { return x[0] === k; }); }
    function kindName(k) { var x = allKinds(curPurp() || PURP[CFG.tutPurp]).filter(function (y) { return y[0] === k; })[0]; return x ? x[1] : ""; }
    function countVis() { var k = 0; for (var id in visSet) { if (visSet[id]) { k++; } } return k; }
    function unitWord() {
      var p = curPurp(), k, fd = false;
      // 検索の結果には、選んでいる目的のほかの場所も入る。全部が飲食店のときだけ「店」
      if (S.ws.length) {
        for (k in visSet) { if (visSet[k] && byId[k]) { if (!isFd(byId[k])) { return "か所"; } fd = true; } }
        return fd ? "店" : "か所";
      }
      return p && p.unit && !allOn() ? p.unit : "か所";
    }

    var condsEl = $(".c-conds"), condSels = [];
    stage.classList.add("has-conds");
    var kindsEl = document.createElement("div");
    kindsEl.className = "c-kinds";
    kindsEl.setAttribute("role", "group");
    kindsEl.setAttribute("aria-label", "種類で絞る");
    kindsEl.hidden = true;
    condsEl.parentNode.insertBefore(kindsEl, condsEl);
    var kinds2El = document.createElement("div");
    kinds2El.className = "c-kinds is-sub";
    kinds2El.setAttribute("role", "group");
    kinds2El.setAttribute("aria-label", "種類の中でさらに絞る");
    kinds2El.hidden = true;
    condsEl.parentNode.insertBefore(kinds2El, condsEl);
    var coN = {};
    items.forEach(function (it) { it.tags.forEach(function (t) { if (facet(t) === "運営会社") { coN[label(t)] = (coN[label(t)] || 0) + 1; } }); });
    var coOpts = Object.keys(coN).sort(function (a, b) { return coN[b] - coN[a] || a.localeCompare(b, "ja"); }).map(function (v) {
      return '<option value="co:' + esc(v) + '">' + esc(v) + "（" + coN[v] + "）</option>";
    }).join("");
    condsEl.innerHTML =
      '<button type="button" class="c-chip c-count" data-act="clear" hidden><b class="c-count-n"></b><span class="c-count-u">か所</span>' + icon("close") + '<span class="c-vh">条件を外して、最初の画面に戻る</span></button>' +
      '<button type="button" class="c-chip is-tagf" data-act="untag" hidden>' + icon("tag") + '<span class="c-tagf-t"></span>' + icon("close") + "</button>" +
      '<button type="button" class="c-chip is-staf" data-act="unsta" hidden>' + icon("rail") + '<span class="c-staf-t"></span>' + icon("close") + '<span class="c-vh">の絞り込みを外す</span></button>' +
      PRESETS.map(function (p) {
        return '<button type="button" class="c-chip c-cond" data-act="preset" data-key="' + p.key + '" aria-pressed="false"' + (p.title ? ' title="' + esc(p.title) + '"' : "") + ">" +
          icon(p.icon) + "<span>" + esc(p.label) + '</span><span class="c-chip-n"></span></button>';
      }).join("") +
      '<label class="c-chip c-selchip c-condsel c-cochip" hidden>' + icon("shop") + '<select class="c-csel" data-k="co" aria-label="運営会社で絞る"><option value="">運営会社</option>' + coOpts + "</select></label>" +
      '<label class="c-chip c-selchip c-areachip">' + icon("pin") + '<select class="c-areasel" aria-label="区・市で絞り込む">' + areaOpts + "</select></label>" +
      '<label class="c-chip c-selchip c-townchip" hidden><select class="c-townsel" aria-label="町名で絞り込む"></select></label>';
    var areaSel = $(".c-areasel", condsEl), coChip = $(".c-cochip", condsEl), townSel = $(".c-townsel", condsEl), townChip = $(".c-townchip", condsEl), townFor = null;
    function fillTowns() {
      // 2段目：選んだ区（市）の町名。地図を開いているときは、その地図の場所がある町だけを、その地図の件数で出す
      var p = curPurp(), sig = S.area + "|" + (p ? p.key : "") + "|" + items.length;
      if (townFor === sig) { return; }
      townFor = sig;
      var cnt = null;
      if (S.area && p) {
        cnt = {};
        items.forEach(function (it) { if (it.area === S.area && inPurp(it, p)) { cnt[it.town] = (cnt[it.town] || 0) + 1; } });
      }
      townSel.innerHTML = S.area ? '<option value="">' + esc(S.area) + "の町名：すべて</option>" + townsOf(S.area).filter(function (t) {
        return !cnt || cnt[t] > 0 || t === S.town;
      }).map(function (t) {
        return '<option value="' + esc(t) + '">' + esc(townLabel(S.area, t)) + "（" + (cnt ? cnt[t] || 0 : townCount[S.area + "/" + t] || 0) + "）</option>";
      }).join("") : "";
      townSel.value = S.town || "";
    }
    function fillCo() {
      // 運営会社の選択肢を、読み込んだ場所から作り直す
      var s = $('.c-csel[data-k="co"]', condsEl);
      if (!s) { return; }
      var n = {}, v = s.value;
      items.forEach(function (it) { it.tags.forEach(function (t) { if (facet(t) === "運営会社") { n[label(t)] = (n[label(t)] || 0) + 1; } }); });
      s.innerHTML = '<option value="">運営会社</option>' + Object.keys(n).sort(function (a, b) { return n[b] - n[a] || a.localeCompare(b, "ja"); }).map(function (x) {
        return '<option value="co:' + esc(x) + '">' + esc(x) + "（" + n[x] + "）</option>";
      }).join("");
      s.value = v;
    }
    condSels = $$(".c-csel", condsEl);
    condSels.forEach(function (s) {
      s.addEventListener("change", function () {
        S.cond = s.value || "";
        S.hint = null;
        if (S.panel && S.panel.type !== "item") { closePanel(); }
        apply(false);
        condToast();
      });
    });
    function condToast() { if (S.cond) { toast(condSay(S.cond, countVis())); } }
    var rowSig = null;
    function kindChip(k) {
      return '<button type="button" class="c-chip c-kind" data-act="kind" data-key="' + esc(k[0]) + '" aria-pressed="false" title="' + esc(k[3] || k[1]) + '">' + kindIc(k[0]) + esc(k[1]) + '<span class="c-chip-n"></span></button>';
    }
    function kindTog(k) {
      var f = CFG.fscene && CFG.fscene[k[0]], c = f ? f.color : (curPurp() || {}).color || "#22302a";
      return '<button type="button" class="c-chip c-kind is-tog" data-act="kind" data-key="' + esc(k[0]) + '" aria-pressed="true" title="' + esc((k[3] || k[1]) + "。押すと隠す・出す") + '" style="--c:' + c + '">' +
        kindIc(k[0]) + esc(k[1]) + '<span class="c-chip-n"></span></button>';
    }
    // 出している1段目の種類（全部オンのときは全部）。1つだけのときは、その種類
    function kindsOn(p) { return p ? p.kinds.filter(function (k) { return S.off.indexOf(k[0]) === -1; }) : []; }
    function kindSolo(p) { var on = kindsOn(p); return p && on.length === 1 ? on[0][0] : ""; }
    function kindOn(it) {
      var p = curPurp();
      if (!p || !S.off.length) { return true; }
      for (var i = 0; i < p.kinds.length; i++) { if (S.off.indexOf(p.kinds[i][0]) === -1 && kindMatch(it, p.kinds[i][0])) { return true; } }
      return false;
    }
    function kindNar() { var p = curPurp(); return !!p && S.off.length > 0 && p.kinds.length - S.off.length <= 1; }
    // 種類の1段目：0.7秒以上の長押しで、押した種類だけを出す（短く押したときは、隠す・出すの切り替え）
    var KLP = { t: 0, b: null, x: 0, y: 0, done: 0 };
    function klpStop() { clearTimeout(KLP.t); KLP.t = 0; if (KLP.b) { KLP.b.classList.remove("is-hold"); } KLP.b = null; }
    kindsEl.addEventListener("pointerdown", function (e) {
      var b = e.target.closest ? e.target.closest(".c-kind.is-tog") : null;
      KLP.done = 0;
      if (!b || (e.pointerType === "mouse" && e.button !== 0)) { return; }
      klpStop();
      KLP.b = b; KLP.x = e.clientX; KLP.y = e.clientY;
      b.classList.add("is-hold");
      KLP.t = setTimeout(function () {
        var p = curPurp(), key = b.getAttribute("data-key");
        klpStop();
        if (!p || !key) { return; }
        KLP.done = Date.now();
        S.off = p.kinds.map(function (k) { return k[0]; }).filter(function (k) { return k !== key; });
        S.kind = ""; S.hint = null;
        if (S.panel && S.panel.type !== "item") { closePanel(); }
        apply(false);
        if (navigator.vibrate) { try { navigator.vibrate(15); } catch (e2) {} }
        toast("「" + kindName(key) + "」だけを出しています" + (p.sub && p.sub[key] && p.sub[key].length >= 2 ? "。下の段で、さらに絞れます" : ""));
        if (T && T.step === 2 && key === CFG.tutKind) { setTimeout(function () { if (T && T.step === 2) { tutGo(3); } }, 700); }
      }, 700);
    });
    kindsEl.addEventListener("pointermove", function (e) { if (KLP.b && (Math.abs(e.clientX - KLP.x) > 8 || Math.abs(e.clientY - KLP.y) > 8)) { klpStop(); } });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) { kindsEl.addEventListener(t, klpStop); });
    kindsEl.addEventListener("scroll", klpStop, { passive: true });
    kindsEl.addEventListener("contextmenu", function (e) { if (e.target.closest && e.target.closest(".c-kind.is-tog")) { e.preventDefault(); } });
    // 長押しのあとの click は、隠す・出すの切り替えにしない
    kindsEl.addEventListener("click", function (e) {
      if (KLP.done && Date.now() - KLP.done < 1500) { KLP.done = 0; e.stopPropagation(); e.preventDefault(); }
    }, true);
    function condPin(k) { return k === "deal" ? 2 : PRESET[k].all ? 1 : 0; }
    // 条件の並び（当てはまる場所の多い順）。場所のデータが増えるまでは、同じ答えを使い回す
    var CORD = {};
    function condOrd(p) {
      var c = p && CORD[p.key], base, allow, ord = {};
      if (!p) { return ord; }
      if (c && c.n === items.length) { return c.o; }
      base = items.filter(function (it) { return inPurp(it, p); });
      allow = p.conds || null;
      PRESETS.map(function (q) { var k = 0; for (var i = 0; i < base.length; i++) { if (q.test(base[i])) { k++; } } return { key: q.key, n: k }; })
        .filter(function (e) { return PRESET[e.key].all || (e.n > 0 && e.n < base.length && (allow ? allow.indexOf(e.key) !== -1 : !PRESET[e.key].only)); })
        .sort(function (a, b) { return condPin(b.key) - condPin(a.key) || b.n - a.n; }).slice(0, p.condMax || CFG.condMax || 5)
        .forEach(function (e, i) { ord[e.key] = i + 1; });
      CORD[p.key] = { n: items.length, o: ord };
      return ord;
    }
    function paintTop(n, f) {
      var p = curPurp(), home = atHome(), plain = !S.ws.length && !S.tag && !S.hint, num = !isHand(); // 種類と条件の件数は、PC版にだけ出す
      stage.classList.toggle("is-home", home);
      $$(".c-purp", chips).forEach(function (b) { b.setAttribute("aria-pressed", S.purp === b.getAttribute("data-key") ? "true" : "false"); });
      var kinds = p && plain && !allOn() ? p.kinds : [];
      kindsEl.hidden = kinds.length < 2;
      stage.classList.toggle("has-kinds", !kindsEl.hidden);
      var sig = p ? p.key : "";
      if (sig !== rowSig) {
        // 目的が変わったときだけ、種類のボタンと条件の並びを作り直す（条件は当てはまる場所の多い順）
        rowSig = sig;
        kindsEl.innerHTML = p && p.kinds.length >= 2 ? '<button type="button" class="c-chip c-kind c-kall" data-act="kindall" data-key="" aria-pressed="true" title="全部の種類を隠す・出す">すべて<span class="c-chip-n"></span></button>' +
          p.kinds.map(kindTog).join("") : "";
        kindsEl.scrollLeft = 0;
        areaSel.innerHTML = areaOptsFor(p);
        areaSel.value = S.area || "";
        var ord = condOrd(p);
        $$(".c-cond", condsEl).forEach(function (b) { var o = ord[b.getAttribute("data-key")]; b.style.order = o || 90; b.setAttribute("data-show", o ? "1" : "0"); });
        coChip.hidden = !(p && p.co);
        condsEl.scrollLeft = 0;
      }
      if (kindsEl.hidden) { kinds2El.hidden = true; kinds2El.removeAttribute("data-scene"); }
      if (!kindsEl.hidden) {
        var kc = {}, all = 0, ak = allKinds(p);
        if (num) { items.forEach(function (it) {
          if (!pass(it, false, false, true)) { return; }
          all++;
          for (var i = 0; i < ak.length; i++) { if (kindMatch(it, ak[i][0])) { kc[ak[i][0]] = (kc[ak[i][0]] || 0) + 1; } }
        }); }
        // 2段目：1段目で1つだけ出している種類の中の、施設や料理
        var sc2 = kindSolo(p), subs = sc2 && p.sub && p.sub[sc2] && p.sub[sc2].length >= 2 ? p.sub[sc2] : null;
        if (subs && kinds2El.getAttribute("data-scene") !== sc2) {
          kinds2El.setAttribute("data-scene", sc2);
          kinds2El.innerHTML = subs.map(kindChip).join("");
          kinds2El.scrollLeft = 0;
        }
        kinds2El.hidden = !subs;
        $$(".c-kind", kindsEl).concat(subs ? $$(".c-kind", kinds2El) : []).forEach(function (b) {
          var key = b.getAttribute("data-key"), tog = b.classList.contains("is-tog"), on = !key ? !S.off.length : tog ? S.off.indexOf(key) === -1 : S.kind === key, k = key ? kc[key] || 0 : all;
          b.setAttribute("aria-pressed", on ? "true" : "false");
          $(".c-chip-n", b).textContent = num ? k : "";
          b.classList.toggle("is-zero", num && k === 0 && !on);
        });
      }
      var had2 = stage.classList.contains("has-kinds2");
      stage.classList.toggle("has-kinds2", !kinds2El.hidden);
      if (had2 === kinds2El.hidden) { requestAnimationFrame(sideFit); }
      root.classList.toggle("has-mk", !kindsEl.hidden && !home);
      root.classList.toggle("has-mk2", !kinds2El.hidden && !kindsEl.hidden && !home);
      condsEl.hidden = home || !!S.ws.length;
      var cnt = $(".c-count", condsEl);
      cnt.hidden = !f;
      $(".c-count-n", cnt).textContent = n;
      $(".c-count-u", cnt).textContent = unitWord();
      var tf = $(".is-tagf", condsEl);
      tf.hidden = !S.tag;
      if (S.tag) { $(".c-tagf-t", tf).textContent = tagText(S.tag); }
      var sf = $(".is-staf", condsEl);
      sf.hidden = !S.sta;
      $(".c-staf-t", sf).textContent = S.sta ? S.sta + "駅" : "";
      // 条件の件数は、選んでいる条件を外したときの件数（条件は1つずつ選ぶので）
      var pool = num && p && plain ? items.filter(function (it) { return pass(it, false, false, false, true); }) : [], poolA = null;
      $$(".c-cond", condsEl).forEach(function (b) {
        var key = b.getAttribute("data-key"), act = S.presets.indexOf(key) !== -1, k = 0, t = PRESET[key].test, pl = pool;
        b.hidden = !(act || (p && plain && b.getAttribute("data-show") === "1"));
        b.setAttribute("aria-pressed", act ? "true" : "false");
        if (!num) { $(".c-chip-n", b).textContent = ""; b.classList.remove("is-zero"); }
        if (!num || b.hidden) { return; }
        if (PRESET[key].all && p && plain) {
          if (!poolA) { poolA = items.filter(function (it) { return pass(it, true, false, true, true); }); }
          pl = poolA;
        }
        for (var i = 0; i < pl.length; i++) { if (t(pl[i])) { k++; } }
        // ほかに絞っていなければ、まだ読み込んでいない区の分も入れた全体の数
        if (PRESET[key].all && p && plain && !S.area && !S.town && !S.cond && X && X.pn && typeof X.pn[key] === "number") { k = Math.max(k, X.pn[key]); }
        $(".c-chip-n", b).textContent = k;
        b.classList.toggle("is-zero", k === 0 && !act);
      });
      var co = S.cond.indexOf("co:") === 0;
      condSels.forEach(function (s) { s.value = co ? S.cond : ""; s.parentNode.classList.toggle("is-on", co); });
      areaSel.value = S.area || "";
      areaSel.parentNode.classList.toggle("is-on", !!S.area);
      fillTowns();
      townSel.value = S.town || "";
      townChip.hidden = !S.area;
      townChip.classList.toggle("is-on", !!S.town);
      appTop(home, n, f);
    }

    function sortKey(a, b) { return CAT_RANK[a.cat] - CAT_RANK[b.cat] || a.i - b.i; }
    function rowHTML(it) {
      var c = CATS[it.cat], tel = firstTel(it);
      var acts = "";
      if (it.url) { acts += '<a class="c-mini" href="' + esc(it.url) + '" target="_blank" rel="noopener" aria-label="' + esc(it.name) + "の" + linkWord(it) + '（新しいタブ）" title="' + linkWord(it) + '">' + icon("ext") + "</a>"; }
      if (it.gm) { acts += '<a class="c-mini" href="' + esc(it.gm) + '" target="_blank" rel="noopener" aria-label="' + esc(it.name) + 'のgMap施設情報（新しいタブ）" title="gMap施設情報">' + icon("pin") + "</a>"; }
      if (tel) { acts += '<a class="c-mini" href="tel:' + esc(tel[1]) + '" aria-label="' + esc(it.name) + "に電話（" + esc(tel[1]) + '）" title="電話 ' + esc(tel[1]) + '">' + icon("phone") + "</a>"; }
      return '<li class="c-row" id="' + P + "-" + it.id + '" data-id="' + it.id + '" style="--c:' + c.color + '">' +
        '<div class="c-row-top"><button type="button" class="c-row-btn" data-act="row" data-id="' + it.id + '" aria-expanded="false">' +
        '<span class="c-item-pict">' + icon(c.icon) + "</span>" +
        '<span class="c-row-txt"><span class="c-row-meta">' + esc(c.short + "・" + (it.area === "板橋区" && it.town !== "板橋区内" ? it.town : it.area)) + statusHTML(it) + "</span>" +
        '<span class="c-row-name">' + esc(it.name) + "</span>" + badgeHTML(it, false) + "</span>" +
        '<span class="c-row-side"><span class="c-row-went" hidden></span><span class="c-row-dist" hidden></span>' + icon("chevron", "c-row-chev") + "</span></button>" +
        (acts ? '<span class="c-row-acts">' + acts + "</span>" : "") + "</div>" +
        '<div class="c-row-more" hidden></div></li>';
    }
    function gkey(it) { return it.area + "/" + it.town; }
    var groups = [], grpOf = {}, rowEl = {}, grpEl = {}, wardEl = {}, listOn0 = null;
    // 「町から探す」の一覧は、開くまで作らない（全部の町を作ると要素が1万3千を超え、画面のほかの操作までiPhoneで遅くなるため）。
    // 開くと区の行を作り、区を開くと町の行を作る。閉じているあいだは直さず、開いたときにまとめて直す
    var IX = { built: false, w: {}, dirty: true, n: 0, np: 0, nl: 0, t: 0 };
    function ixLive() { return !!(sbTowns && sbTowns.open && IX.built); }
    function ixSync() {
      if (!sbTowns || !sbTowns.open) { return; }
      ixBuild();
      if (IX.dirty) { ixPaint(); paintWent(); paintDist(); }
    }
    function ixSoon() { clearTimeout(IX.t); IX.t = setTimeout(function () { paintFavs(); paintWent(); paintDist(); }, 0); }
    function wardLoaded(a) { var f = fileOfArea(a); return !f || !!LOADED[f[0]]; }
    function grpHTML(g) {
      return '<details class="c-grp" data-area="' + esc(g.area) + '">' +
        '<summary class="c-grp-h"><span class="c-grp-name">' + esc(g.label) + '</span><span class="c-grp-n"><b>' + g.n + "</b>件</span>" +
        '<span class="c-grp-prog">行った <b>0</b>/' + g.n + '</span><span class="c-grp-bar" aria-hidden="true"><i></i></span>' + icon("chevron", "c-grp-chev") + "</summary>" +
        '<section class="c-sub"><ul class="c-rows"></ul></section></details>';
    }
    function hookGrp(el) {
      grpEl[el.getAttribute("data-area")] = el;
      el.addEventListener("toggle", function () { if (el.open) { buildRows(grpOf[el.getAttribute("data-area")]); } });
    }
    function mkGrp(a, t) {
      var g = { area: a + "/" + t, ward: a, town: t, label: townLabel(a, t), n: townCount[a + "/" + t] || 0, ids: [], built: false };
      groups.push(g);
      grpOf[g.area] = g;
      return g;
    }
    areaList().forEach(function (a) { townsOf(a).forEach(function (t) { mkGrp(a, t); }); });
    function ixBuild() {
      if (IX.built) { return; }
      IX.built = true;
      groupsEl.innerHTML = areaList().map(function (a) {
        return '<details class="c-ward" data-ward="' + esc(a) + '"><summary class="c-ward-h"><span class="c-ward-name">' + esc(a) + '</span><span class="c-ward-n"></span>' +
          icon("chevron", "c-grp-chev") + '</summary><div class="c-ward-body"></div></details>';
      }).join("");
      $$(".c-ward", groupsEl).forEach(function (el) {
        var a = el.getAttribute("data-ward");
        wardEl[a] = el;
        el.addEventListener("toggle", function () {
          if (!el.open) { return; }
          if (!IX.w[a]) { wardBuild(a); ixPaint(); ixSoon(); }
          if (!wardLoaded(a)) { ensureArea(a, function () { apply(false); }); }
        });
      });
    }
    // 1つの区の、町の行を作る
    function wardBuild(a) {
      var b = wardEl[a] && $(".c-ward-body", wardEl[a]);
      if (!b || IX.w[a]) { return; }
      IX.w[a] = 1;
      b.innerHTML = groups.filter(function (g) { return g.ward === a; }).map(grpHTML).join("");
      $$(".c-grp", b).forEach(hookGrp);
    }
    function listAdd(list) {
      var touched = {};
      list.forEach(function (it) {
        var g = grpOf[gkey(it)];
        if (!g) {
          g = mkGrp(it.area, it.town);
          if (IX.w[it.area]) {
            var b = $(".c-ward-body", wardEl[it.area]);
            b.insertAdjacentHTML("beforeend", grpHTML(g));
            hookGrp(b.lastElementChild);
          }
        }
        g.ids.push(it.id);
        touched[g.area] = g;
      });
      Object.keys(touched).forEach(function (k) {
        var g = touched[k];
        if (!X) { g.n = g.ids.length; }
        if (g.built) { g.built = false; buildRows(g); }
      });
    }
    function buildRows(g) {
      if (!g || g.built) { return; }
      var el = grpEl[g.area], ul = el && $(".c-rows", el);
      if (!ul) { return; }
      if (!wardLoaded(g.ward)) {
        ul.innerHTML = '<li class="c-rows-wait">読み込んでいます…</li>';
        ensureArea(g.ward, function () { buildRows(g); });
        return;
      }
      g.built = true;
      var list = g.ids.map(function (id) { return byId[id]; }).filter(Boolean).sort(sortKey);
      ul.innerHTML = list.map(rowHTML).join("");
      $$(".c-row", ul).forEach(function (r) {
        var id = r.getAttribute("data-id");
        rowEl[id] = r;
        r.hidden = listOn0 ? !listOn0[id] : false;
      });
      ixSoon();
    }
    listAdd(items);

    // ---- 区ごとのファイルを、地図に映っている区の分だけ読み込む ----
    var LOADED = X ? X.loaded || {} : {}, LOADING = {}, PART = X ? X.part || {} : {}; // PART＝飲食店だけを読んである区
    function loadCodes(codes, cb) {
      var want = codes.filter(function (c, i) { return !LOADED[c] && codes.indexOf(c) === i; });
      if (!want.length) { if (cb) { cb(); } return; }
      Promise.all(want.map(function (c) {
        if (!LOADING[c]) { LOADING[c] = getJSON("d/" + c + (PART[c] ? "b" : "") + ".json").then(function (j) { return j.items || []; }, function () { delete LOADING[c]; return null; }); }
        return LOADING[c].then(function (list) { return [c, list]; });
      })).then(function (parts) {
        var add = [];
        parts.forEach(function (p) { if (p[1] && !LOADED[p[0]]) { LOADED[p[0]] = 1; delete PART[p[0]]; add = add.concat(p[1]); } });
        if (add.length) { addChunk(add); }
        if (cb) { cb(); }
      });
    }
    function ensureArea(a, cb) {
      var f = a ? fileOfArea(a) : null;
      if (f) { loadCodes([f[0]], cb); } else if (cb) { cb(); }
    }
    function ensureIds(ids, cb) {
      var miss = ids.filter(function (id) { return !byId[id]; });
      if (!X || !miss.length) { cb(); return; }
      // 目次（q.json）を読めなかったときは、飲食店だけを読んである区の残りから探す
      codesOfIds(X, miss).then(function (codes) { loadCodes(codes.length ? codes : Object.keys(PART), cb); });
    }
    // 四角い範囲にかかる区のうち、まだ読んでいない区。スマホ・タブレット版で「食べる」などを選んでいるときは、選んだ地図の場所がある区だけにする
    function boxCodes(s, w, n, e) {
      var k = isHand() && S.purp && !allOn() && !S.ws.length && !S.hint ? S.purp : "";
      return X.files.filter(function (f) {
        return !LOADED[f[0]] && boxHit(f[3], s, w, n, e) && !(k && ((k === "food" && PART[f[0]]) || (f[5] && !(f[5][k] > 0))));
      }).map(function (f) { return f[0]; });
    }
    function ensureView() {
      if (!X || !map) { return; }
      var b = map.getBounds().pad(0.15);
      loadCodes(boxCodes(b.getSouth(), b.getWest(), b.getNorth(), b.getEast()));
    }
    var VOCAB = null, QTX = null;
    function ensureQuery(done) {
      // 検索：目次から、言葉に当てはまる場所のある区を読み込む（種類やタグの言葉のときは、全部の区）
      if (!X || !S.ws.length) { QT.done = S.ws.join(" "); if (done) { done(); } return; }
      var ws = S.ws.slice(), sig = ws.join(" ");
      qIndex().then(function (Q) {
        if (S.ws.join(" ") !== sig) { return; }
        if (!VOCAB) {
          VOCAB = norm(Object.keys(CATS).map(function (c) { return CATS[c].name; })
            .concat(Object.keys(M.subs).map(function (k) { return M.subs[k]; }), TAGS.map(function (t) { return label(t); })).join(" "));
          QTX = Q.q.map(function (e) { return norm(e[2] + " " + e[3] + " " + AREAS[e[1]]); });
        }
        var alts = ws.map(function (w) { var cm = CHOME.exec(w); return cm ? [cm[1].replace(/^.*[区市]/, "") || cm[1]] : altsOf(w); }), codes = {};
        if (alts.some(function (al) { return al.some(function (a) { return VOCAB.indexOf(a) !== -1; }); })) {
          X.files.forEach(function (f) { codes[f[0]] = 1; });
        } else {
          Q.q.forEach(function (e, k) {
            if (!alts.every(function (al) { return al.some(function (a) { return QTX[k].indexOf(a) !== -1; }); })) { return; }
            var f = fileOfArea(AREAS[e[1]]);
            if (f) { codes[f[0]] = 1; }
          });
        }
        loadCodes(Object.keys(codes), function () { if (S.ws.join(" ") === sig) { QT.done = sig; apply(true); if (done) { done(); } } });
      });
    }
    function addChunk(raw) {
      var add = [];
      raw.forEach(function (o) {
        if (byId[o.i]) { return; }
        var it = mkItem(o, items.length);
        items.push(it);
        byId[it.id] = it;
        add.push(it);
      });
      if (!add.length) { return; }
      add.forEach(addText);
      add.forEach(addBadges);
      var np = add.filter(function (it) { return it.pin; });
      np.forEach(function (it) { pins.push(it); });
      addUnits(np);
      if (!X) { countAreas(); }
      listAdd(add);
      fillCo();
      apply(false);
      drawCourse();
    }

    function linkWord(it) { return it.ul || (it.has("情報源:公式ページ未確認") ? "案内ページ" : "公式ページ"); }
    function wpUrl(t) { return "https://ja.wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_")); }
    // 観光スポットの写真と説明（kanko_more.json）。観光スポットを初めて開いたときに読み込む
    var KKM = null, KKM_P = null;
    function kkMore() {
      if (!KKM_P) {
        KKM_P = fetch(BASE + "kanko_more.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
          .then(function (j) { KKM = j && j.v === 1 && j.items ? j.items : {}; return KKM; });
      }
      return KKM_P;
    }
    // ピンと一覧に写真を出すために読む。スマホ・タブレット版の「食べる」では使わないので、ほかの地図を選ぶまで読まない
    var KKM_B = false;
    function kkBoot() {
      if (KKM_B || !ready || (isHand() && S.purp === "food" && !S.ws.length && !S.hint)) { return; }
      KKM_B = true;
      kkMore().then(function () { if (pinLayer) { pinLayer.redraw(); } sbBuild(); });
    }
    function kkTarget(it) { return it.kk || it.pk || it.tags.some(function (t) { return t.indexOf("観光:") === 0; }); }
    function kkThumb(p, w, host) {
      var base = "https://" + (host || "upload") + ".wikimedia.org/wikipedia/commons/", dir = p[0].charAt(0) + "/" + p[0] + "/";
      return w && w < p[2] ? base + "thumb/" + dir + p[1] + "/" + w + "px-" + (p[8] || p[1]) : base + dir + p[1];
    }
    function kkPhotoHTML(it, x) {
      var p = x.p, ws = [500, 960].filter(function (w) { return w < p[2]; });
      var set = ws.map(function (w) { return kkThumb(p, w) + " " + w + "w"; });
      if (ws.length < 2) { set.push(kkThumb(p, 0) + " " + p[2] + "w"); }
      var page = "https://commons.wikimedia.org/wiki/File:" + p[1];
      return '<figure class="c-photo"><a href="' + esc(page) + '" target="_blank" rel="noopener" aria-label="' + esc(it.name) + 'の写真をWikimedia Commonsで見る（新しいタブ）">' +
        '<img src="' + esc(kkThumb(p, ws[0] || 0)) + '" srcset="' + esc(set.join(", ")) + '" sizes="(min-width: 700px) 420px, 100vw" width="' + p[2] + '" height="' + p[3] + '"' +
        ' alt="' + esc(it.name) + 'の写真" loading="lazy" decoding="async"' + (p[7] ? ' data-fb="' + esc(kkThumb(p, p[7], "thumb")) + '"' : "") + "></a>" +
        "<figcaption>写真：" + esc(p[4]) + "（" + (p[6] ? '<a href="' + esc(p[6]) + '" target="_blank" rel="noopener">' + esc(p[5]) + "</a>" : esc(p[5])) + "）／" +
        '<a href="' + esc(page) + '" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure>';
    }
    function kkAboutHTML(it, x) {
      var t = x.w || it.wp;
      return '<div class="c-about"><p>' + esc(x.d) + '</p><p class="c-about-src"><a href="' + esc(wpUrl(t)) + '" target="_blank" rel="noopener">ウィキペディアで続きを読む</a>' +
        "<span>出典：ウィキペディア「" + esc(t) + '」の冒頭（<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ja" target="_blank" rel="noopener">CC BY-SA 4.0</a>）</span></p></div>';
    }
    function kkPart(it, kind) {
      if (!kkTarget(it)) { return ""; }
      if (KKM === null) {
        kkMore().then(kkFill);
        return '<div class="c-kkm" data-kkm="' + kind + '" data-id="' + esc(it.id) + '"></div>';
      }
      var x = KKM[it.id];
      if (!x) { return ""; }
      return kind === "photo" ? (x.p ? kkPhotoHTML(it, x) : "") : (x.d ? kkAboutHTML(it, x) : "");
    }
    function kkHasAbout(it) { return !!(KKM && kkTarget(it) && KKM[it.id] && KKM[it.id].d); }
    function kkFill() {
      $$(".c-kkm", root).forEach(function (el) {
        var it = byId[el.getAttribute("data-id")], kind = el.getAttribute("data-kkm"), h = it ? kkPart(it, kind) : "";
        if (h && kind === "about") {
          var lead = el.parentNode.querySelector(".c-lead");
          if (lead) { lead.parentNode.removeChild(lead); }
        }
        if (h) { el.insertAdjacentHTML("afterend", h); }
        el.parentNode.removeChild(el);
      });
    }
    // ---- 東京23区の豆知識（mame.json）：場所ごとの豆知識・行事・近くの老舗・歩いて行ける場所と、「東京23区の豆知識」のページ ----
    // 読み込むのは、豆知識のある場所を開いたとき・ページを開いたとき・最初の画面の「今日の豆知識」を出すとき
    var MM = null, MM_P = null;
    function mmLoad() {
      if (!MM_P) {
        MM_P = getJSON("mame.json").then(function (j) { MM = j && j.v === 1 && j.items ? j : null; return MM; }, function () { return null; })
          .then(function (j) { if (!j) { MM_P = null; } return j; });
      }
      return MM_P;
    }
    // 場所の名前を、押すと場所を開く文字にする。文の途中で折り返せるように、ボタンでなくリンクにする（href は場所の共有リンクと同じ形）
    function mmLink(id, h) { return '<a class="c-mmk" href="#' + P + "-" + esc(id) + '" data-act="select" data-id="' + esc(id) + '">' + h + "</a>"; }
    // [[場所のid|名前]] を、場所のリンクにする
    function mmRich(t) {
      return esc(t).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, function (a, id, n) {
        return mmLink(id, n);
      });
    }
    function mmList(a) { return '<ul class="c-mm-l">' + a.map(function (t) { return "<li>" + mmRich(t) + "</li>"; }).join("") + "</ul>"; }
    // 行事の月：0 は毎月。続いた月は「4〜5月」、離れた月は「1・5・9月」
    function mmMonth(ms) {
      if (ms.indexOf(0) !== -1) { return "毎月"; }
      return (ms.length === 2 && ms[1] === ms[0] % 12 + 1 ? ms.join("〜") : ms.join("・")) + "月";
    }
    function mmNear(ms) { return ms.indexOf(mon) !== -1 ? "今月" : ms.indexOf(mon2) !== -1 ? "来月" : ""; }
    function mmEvLi(e, id) {
      var nr = mmNear(e[0]), nm = id && MM.names[id];
      return '<li><span class="c-mm-m' + (nr ? " is-near" : "") + '">' + esc(mmMonth(e[0])) + (nr ? "<small>" + nr + "</small>" : "") + "</span>" +
        '<div class="c-mm-tx"><b>' + esc(e[1]) + "</b><span>" + esc(e[2]) + "</span>" +
        (nm ? mmLink(id, esc(nm[0]) + "（" + esc(nm[1]) + "）") : "") + "</div></li>";
    }
    // 店：[名前, 何の店か, 創業, ひとこと, 町名, 地図にピンがあればid]
    function mmShopLi(r) {
      var q = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(r[0] + " " + r[4]);
      return "<li>" + (r[5] ? mmLink(r[5], esc(r[0])) :
        '<a class="c-mmk" href="' + esc(q) + '" target="_blank" rel="noopener" title="Googleマップで探す">' + esc(r[0]) + "</a>") +
        '<span class="c-mm-w">' + esc([r[1], r[2]].filter(Boolean).join("・")) + "</span>" + (r[3] ? '<span class="c-mm-n">' + esc(r[3]) + "</span>" : "") + "</li>";
    }
    function mmShops(list, max) {
      return '<ul class="c-mm-s">' + list.slice(0, max).map(mmShopLi).join("") + "</ul>" +
        (list.length > max ? '<details class="c-mm-more"><summary>ほかの' + (list.length - max) + "店を見る" + icon("chevron") + '</summary><ul class="c-mm-s">' + list.slice(max).map(mmShopLi).join("") + "</ul></details>" : "");
    }
    var MM_SRC = "豆知識・行事・老舗・歩く時間は、『地球の歩き方 東京23区 2024-2025』（2023年）に載っている事実などをもとに、このブログで文章を書いたものです。店や行事は変わっていることがあるので、行く前に確かめてください。";
    function mmHTML(it) {
      var x = MM && MM.items[it.id], h = "";
      if (!x) { return ""; }
      if (x.mm) { h += '<section class="c-mm is-fact"><h5 class="c-mm-h">' + icon("bulb") + "豆知識</h5>" + mmList(x.mm) + "</section>"; }
      if (x.ev) {
        var ev = x.ev.slice().sort(function (a, b) { return (mmNear(b[0]) ? 1 : 0) - (mmNear(a[0]) ? 1 : 0); });
        h += '<section class="c-mm"><h5 class="c-mm-h">' + icon("lantern") + '行事<small>時期は例年の目安</small></h5><ul class="c-mm-e">' + ev.map(function (e) { return mmEvLi(e); }).join("") + "</ul></section>";
      }
      if (x.rs) { h += '<section class="c-mm"><h5 class="c-mm-h">' + icon("bag") + "近くの老舗・名物の店<small>2023年5月時点</small></h5>" + mmShops(x.rs, 5) + "</section>"; }
      if (x.wk) {
        var wk = x.wk.filter(function (w) { return MM.names[w[0]]; });
        if (wk.length) {
          h += '<section class="c-mm"><h5 class="c-mm-h">' + icon("walk") + 'ここから歩いて行ける場所</h5><ul class="c-mm-g">' + wk.map(function (w) {
            return '<li><button type="button" class="c-mm-go" data-act="select" data-id="' + esc(w[0]) + '"><span>' + esc(MM.names[w[0]][0]) + "</span><small>徒歩約" + w[1] + "分</small></button></li>";
          }).join("") + "</ul></section>";
        }
      }
      return h ? h + '<p class="c-mm-src">' + MM_SRC + "</p>" : "";
    }
    function mmPart(it) {
      if (!it.mk) { return ""; }
      if (MM) { return mmHTML(it); }
      mmLoad().then(mmFill);
      return '<div class="c-mmw" data-id="' + esc(it.id) + '"></div>';
    }
    function mmFill() {
      $$(".c-mmw", root).forEach(function (el) {
        var it = byId[el.getAttribute("data-id")], h = it && MM ? mmHTML(it) : "";
        if (h) { el.insertAdjacentHTML("afterend", h); }
        el.parentNode.removeChild(el);
      });
      $$(".c-mm-tixbox", root).forEach(function (el) { if (!el.firstChild) { el.innerHTML = mmTixBox(); } });
    }
    // 1日乗り放題のきっぷ（値段は、都と交通局・JRの発表で確かめたもの）
    function mmTix() {
      // 期間のあるきっぷ（5つ目が最後の日）は、終わったら出さない
      function cur(t, i) { return !t[i] || TODAY <= t[i]; }
      return '<ul class="c-mm-t">' + MM.tix.filter(function (t) { return cur(t, 4); }).map(function (t) {
        return "<li><b>" + esc(t[0]) + '</b><span class="c-mm-yen">大人' + esc(t[1]) + (t[2] ? "・小児" + esc(t[2]) : "") + "</span><span>" + esc(t[3]) + "</span></li>";
      }).join("") + '</ul><p class="c-mm-src">' + jdate(MM.made) + "に確かめた値段です。出典：" + MM.tixsrc.filter(function (s) { return cur(s, 2); }).map(function (s) {
        return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a>";
      }).join("、") + "</p>";
    }
    function mmTixBox() { return MM ? '<details class="c-mm-more c-mm-tix"><summary>1日乗り放題のきっぷ' + icon("chevron") + "</summary>" + mmTix() + "</details>" : ""; }

    // ---- 「東京23区の豆知識」のページ（左のパネル・スマホは下のパネル） ----
    var MMT = [["ward", "区ごと"], ["rank", "23区くらべ"], ["ev", "行事"], ["hist", "年表"], ["trans", "電車ときっぷ"], ["num", "東京の数字"], ["help", "連絡先"]];
    function mmSec(ic, t, body, small) {
      return body ? '<section class="c-mm"><h5 class="c-mm-h">' + icon(ic) + esc(t) + (small ? "<small>" + esc(small) + "</small>" : "") + "</h5>" + body + "</section>" : "";
    }
    function mmWardBtn(a, tx) { return '<button type="button" class="c-mmk" data-act="mame" data-tab="ward" data-k="' + esc(a) + '">' + esc(tx || a) + "</button>"; }
    // 区の行事・老舗・年表を、場所ごとの豆知識から集める
    function mmEvents(test) {
      var a = [], seen = {};
      Object.keys(MM.items).forEach(function (id) {
        (MM.items[id].ev || []).forEach(function (e) {
          // 同じ区の、同じ説明の行事は1回だけ出す（入谷朝顔まつりは、2つのピンに付いている）
          var w = (MM.names[id] || [])[1], k = [e[1], e[2], w].join("|");
          if (test(e, w) && !seen[k]) { seen[k] = 1; a.push([e, id]); }
        });
      });
      MM.evx.forEach(function (e) { if (test(e, e[3])) { a.push([e, ""]); } });
      return a.sort(function (x, y) { return (x[0][0][0] || 13) - (y[0][0][0] || 13); });
    }
    function mmEvUl(a) { return a.length ? '<ul class="c-mm-e">' + a.map(function (x) { return mmEvLi(x[0], x[1]); }).join("") + "</ul>" : ""; }
    function mmOld(a) {
      var seen = {}, l = [];
      Object.keys(MM.items).forEach(function (id) {
        (MM.items[id].rs || []).forEach(function (r) {
          var y = parseInt(r[2], 10);
          if (r[4].indexOf(a) !== 0 || !y || seen[r[0]]) { return; }
          seen[r[0]] = 1;
          l.push([y, r]);
        });
      });
      return l.sort(function (x, y) { return x[0] - y[0]; }).map(function (x) { return x[1]; });
    }
    function mmWard(a) {
      var d = MM.ward[a] || { g: "", t: [] };
      var h = '<div class="c-mmp-top"><label class="c-mmp-sel"><span class="c-vh">区を選ぶ</span><select class="c-mmsel">' + KU23.map(function (k) {
        return '<option value="' + esc(k[0]) + '"' + (k[0] === a ? " selected" : "") + ">" + esc(k[0]) + "</option>";
      }).join("") + "</select>" + icon("chevron") + '</label><span class="c-mmp-g">' + esc(d.g) + "</span></div>";
      h += mmList(d.t);
      var rk = [];
      MM.rank.forEach(function (r) { r[1].forEach(function (x, i) { if (x[0] === a) { rk.push('<li><b>' + (i + 1) + "位</b>" + esc(r[0]) + (x[1] ? "<small>" + esc(x[1]) + "</small>" : "") + "</li>"); } }); });
      h += mmSec("list", "23区の中の順位", rk.length ? '<ul class="c-mm-r">' + rk.join("") + "</ul>" : "");
      var ev = mmEvents(function (e, w) { return w === a; }), nw = ev.filter(function (x) { return mmNear(x[0][0]); }).sort(function (x, y) { return (mmNear(x[0][0]) === "今月" ? 0 : 1) - (mmNear(y[0][0]) === "今月" ? 0 : 1); }), ot = ev.filter(function (x) { return !mmNear(x[0][0]); });
      h += mmSec("lantern", nw.length ? "今月・来月の行事" : "行事", nw.length ? mmEvUl(nw) + (ot.length ? '<details class="c-mm-more"><summary>ほかの' + ot.length + "件の行事を見る" + icon("chevron") + "</summary>" + mmEvUl(ot) + "</details>" : "") : mmEvUl(ot), "時期は例年の目安");
      var old = mmOld(a);
      h += mmSec("bag", "創業の古い店", old.length ? mmShops(old, 5) : "", "2023年5月時点");
      var hs = [];
      MM.hist.forEach(function (g) { g[1].forEach(function (x) { if (x[2] && x[2].indexOf(a) !== -1) { hs.push(x); } }); });
      h += mmSec("clock", a + "の年表", hs.length ? mmHistUl(hs) : "");
      if (d.b) { h += mmSec("bus", "コミュニティバス", '<p class="c-mm-p">' + esc(d.b) + "</p>", "2023年5月時点"); }
      return h + '<button type="button" class="c-btn is-main c-mmp-map" data-act="mamemap" data-k="' + esc(a) + '">' + icon("map") + esc(a) + "の「出かける」を地図に出す</button>";
    }
    function mmHistUl(l) { return '<ol class="c-mm-y">' + l.map(function (x) { return "<li><b>" + esc(x[0]) + "</b><span>" + mmRich(x[1]) + "</span></li>"; }).join("") + "</ol>"; }
    function mmBody(tab, k) {
      var h = "";
      if (tab === "ward") { return mmWard(k); }
      if (tab === "rank") {
        h = MM.rank.map(function (r) {
          return '<section class="c-mm"><h5 class="c-mm-h">' + esc(r[0]) + "<small>" + esc(r[3]) + '</small></h5><ol class="c-mm-k">' + r[1].map(function (x, i) {
            return "<li><b>" + (i + 1) + "位</b>" + mmWardBtn(x[0]) + "<span>" + esc(x[1]) + "</span></li>";
          }).join("") + "</ol>" + (r[2] ? '<p class="c-mm-p">' + esc(r[2]) + "</p>" : "") + "</section>";
        }).join("");
        return h + mmSec("map", "23区の分け方", '<dl class="c-mm-d">' + MM.group.map(function (g) { return "<div><dt>" + esc(g[0]) + "</dt><dd>" + esc(g[1]) + "</dd></div>"; }).join("") + "</dl>");
      }
      if (tab === "ev") {
        var m = Number(k) || mon, ms = "";
        for (var i = 1; i <= 12; i++) { ms += '<button type="button" class="c-mm-mb" data-act="mame" data-tab="ev" data-k="' + i + '" aria-pressed="' + (i === m ? "true" : "false") + '">' + i + "月" + (i === mon ? "<small>今月</small>" : "") + "</button>"; }
        h = '<div class="c-mm-ms" role="group" aria-label="月を選ぶ">' + ms + "</div>";
        h += mmSec("flower", m + "月の季節の目安", mmList(MM.mon[m] || []));
        h += mmSec("lantern", m + "月の行事", mmEvUl(mmEvents(function (e) { return e[0].indexOf(m) !== -1; })), "時期は例年の目安");
        return h + mmSec("flag", "毎月ある市", mmEvUl(mmEvents(function (e) { return e[0].indexOf(0) !== -1; })));
      }
      if (tab === "hist") { return '<p class="c-mm-p">下線の名前を押すと、地図で場所を出します。</p>' + MM.hist.map(function (g) { return '<section class="c-mm"><h5 class="c-mm-h">' + esc(g[0]) + "</h5>" + mmHistUl(g[1]) + "</section>"; }).join(""); }
      if (tab === "trans") {
        return mmSec("tag", "1日乗り放題のきっぷ", mmTix()) + MM.trans.map(function (g) { return mmSec("rail", g[0], mmList(g[1])); }).join("") +
          MM.sta.map(function (g) { return mmSec("people", g[0], '<ol class="c-mm-l is-num">' + g[1].map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ol>", g[2]); }).join("");
      }
      if (tab === "num") { return MM.num.map(function (g) { return mmSec("bulb", g[0], mmList(g[1])); }).join(""); }
      return MM.help.map(function (g) {
        return '<section class="c-mm c-mm-help"><h5 class="c-mm-h">' + esc(g[0]) + "</h5>" +
          '<p class="c-mm-tel"><a href="tel:' + esc(g[1].replace(/-/g, "")).replace("#", "%23") + '">' + icon("phone") + esc(g[1]) + "</a>" + (g[2] ? '<a href="tel:' + esc(g[2].replace(/-/g, "")) + '">' + icon("phone") + esc(g[2]) + "</a>" : "") + "</p>" +
          '<p class="c-mm-p">' + esc(g[3]) + (g[4] ? ' 出典：<a class="c-mmk" href="' + esc(g[4]) + '" target="_blank" rel="noopener">' + esc(g[5]) + "</a>" : "") + "</p></section>";
      }).join("") + '<p class="c-mm-src">電話番号と受付時間は、' + jdate(MM.made) + "に公式ページで確かめました。</p>";
    }
    function mmWardNow() {
      // 地図の真ん中に近い区。地図を広く見ているときは板橋区
      if (!map || map.getZoom() < 12) { return "板橋区"; }
      var c = map.getCenter(), b = KU23[0], bd = 1e12;
      KU23.forEach(function (k) { var d = meters(c, { lat: k[1], lng: k[2] }); if (d < bd) { bd = d; b = k; } });
      return b[0];
    }
    function mmOpen(tab, k, top) {
      var t = MMT.filter(function (x) { return x[0] === tab; })[0] || MMT[0];
      if (t[0] === "ward" && !KU23.some(function (x) { return x[0] === k; })) { k = mmWardNow(); }
      var h = headHTML("#8a6a00", "bulb", "東京23区の豆知識", t[0] === "ward" ? k : t[1]);
      h += '<div class="c-mmp-tabs" role="group" aria-label="豆知識の種類">' + MMT.map(function (x) {
        return '<button type="button" class="c-pill" data-act="mame" data-tab="' + x[0] + '" aria-pressed="' + (x[0] === t[0] ? "true" : "false") + '">' + x[1] + "</button>";
      }).join("") + "</div>";
      h += '<div class="c-mmp">' + (MM ? mmBody(t[0], k) + (t[0] === "help" || t[0] === "trans" ? "" : '<p class="c-mm-src">' + MM_SRC + "</p>") : '<p class="c-mm-p">読み込んでいます。</p>') + "</div>";
      var tl = $(".c-mmp-tabs", sheet), sx = tl && S.panel && S.panel.type === "mame" ? tl.scrollLeft : -1;
      showPanel({ type: "mame", tab: t[0], k: k || "" }, h);
      tl = $(".c-mmp-tabs", sheet);
      if (tl) {
        if (sx >= 0) { tl.scrollLeft = sx; }
        var on = $('[aria-pressed="true"]', tl);
        if (on && (on.offsetLeft < tl.scrollLeft || on.offsetLeft + on.offsetWidth > tl.scrollLeft + tl.clientWidth)) { tl.scrollLeft = on.offsetLeft - 18; }
      }
      if (top) { sheet.scrollTop = top; }
      if (!MM) {
        mmLoad().then(function (j) {
          if (!S.panel || S.panel.type !== "mame") { return; }
          if (j) { mmOpen(S.panel.tab, S.panel.k, top); } else { $(".c-mmp", sheet).innerHTML = '<p class="c-mm-p">読み込めませんでした。通信の状態を確かめて、もう一度開いてください。</p>'; }
        });
      }
    }
    // 目的別の「祭り・行事」だけを出しているか（一覧に、行事の名前を添える）
    function mmEvMode() { return S.purp === "stay" && !S.ws.length && (/^q:ev/.test(S.kind) || kindSolo(PURP.stay) === "q:ev"); }
    function mmEvTag(it) {
      if (!MM || !it.em || !MM.items[it.id] || !MM.items[it.id].ev) { return ""; }
      var ev = MM.items[it.id].ev.slice().sort(function (a, b) { return (mmNear(b[0]) === "今月" ? 2 : mmNear(b[0]) ? 1 : 0) - (mmNear(a[0]) === "今月" ? 2 : mmNear(a[0]) ? 1 : 0); });
      if (S.kind === "q:evmon") { ev = ev.filter(function (e) { return e[0].indexOf(0) !== -1; }); }
      if (S.kind === "q:evnow") { ev = ev.filter(function (e) { return !!mmNear(e[0]); }); }
      return ev.slice(0, 2).map(function (e) { return '<span class="c-sb-tag">' + icon("lantern") + esc(mmMonth(e[0]) + " " + e[1]) + "</span>"; }).join("");
    }
    // 地図の位置を、何から出したか。posSrc：gsi＝国土地理院の住所検索、isj＝位置参照情報、gsimap＝国土地理院の地図、bf＝いたばしバリアフリーマップ、
    // ku＝同じ建物の区の施設、st＝最寄駅、[番号, 名前, 区]＝区のオープンデータ。書いていないときは none（決めていなければ、おおよそかどうかだけ）を出す
    var CCBY = '<a href="https://creativecommons.org/licenses/by/4.0/deed.ja" target="_blank" rel="noopener">CC BY 4.0</a>';
    function posText(it, none) {
      if (!it.pin) { return ""; }
      var q = it.posSrc, gmap = '<a href="https://maps.gsi.go.jp/" target="_blank" rel="noopener">国土地理院の地図</a>';
      var ap = it.coarse ? "町の中心で、実際の場所とはずれます。" : it.block ? "住所の街区（番地）の代表点で、おおよその位置です。" : "町丁目の代表点で、おおよその位置です。";
      if (q === "st") { return "地図の位置は、最寄駅の近くに置いた、おおよその位置です。"; }
      if (q === "ku") { return "地図の位置は、同じ建物にある区の施設の位置です。"; }
      if (q === "isj") { return "地図の位置は、" + ap + '「<a href="https://nlftp.mlit.go.jp/isj/" target="_blank" rel="noopener">位置参照情報</a>」（国土交通省）を加工して作成しました。'; }
      if (q === "gsi") { return it.approx || it.coarse ? "地図の位置は、国土地理院の住所検索で出した、" + ap : "地図の位置は、国土地理院の住所検索で住所から出した位置です。"; }
      if (q === "gsimap") { return it.approx ? "地図の位置は、資料の説明をもとに" + gmap + "で決めた、おおよその位置です。" : "地図の位置は、" + gmap + "で場所を確かめた位置です。"; }
      if (q === "bf") {
        return '地図の位置は、板橋区「<a href="' + esc((M.bf || {}).u || "") + '" target="_blank" rel="noopener">いたばしバリアフリーマップ</a>」のデータ（' + CCBY + "）の緯度・経度です。";
      }
      if (q && typeof q === "object") {
        return "地図の位置は、" + esc(q[2] || "板橋区") + 'のオープンデータ「<a href="https://catalog.data.metro.tokyo.lg.jp/dataset/' + esc(q[0]) + '" target="_blank" rel="noopener">' + esc(q[1]) +
          "</a>」（東京都オープンデータカタログ、" + CCBY + "）の緯度・経度です。";
      }
      if (it.mappos) { return "地図の位置は、区の文化財マップから読み取った、おおよその位置です。"; }
      return none !== undefined ? none : it.approx ? "地図の位置は、" + ap : "";
    }
    function posAddr(it) { return posText(it, it.approx ? "地図の位置は、住所から出したおおよその位置です。" : ""); }
    function posGsi(it) { return posText(it, it.coarse || it.approx ? undefined : "地図の位置は、住所から国土地理院の住所検索で出した位置です。"); }
    function kkSrcHTML(it) {
      var a = [];
      it.ks.forEach(function (k) {
        if (k === "wd" && it.wd) {
          a.push('<a href="https://www.wikidata.org/wiki/' + esc(it.wd) + '" target="_blank" rel="noopener">Wikidata</a>（CC0）');
        } else if (k === "wp" && it.wp) {
          a.push('<a href="' + esc(wpUrl(it.wp)) + '" target="_blank" rel="noopener">ウィキペディア「' + esc(it.wp) + "」</a>");
        } else if (typeof k === "number" && KK.src[k]) {
          var s = KK.src[k];
          a.push('<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + "</a>" +
            (s.lic ? "（" + (s.licUrl ? '<a href="' + esc(s.licUrl) + '" target="_blank" rel="noopener">' + esc(s.lic) + "</a>" : esc(s.lic)) + "、加工して掲載）" : ""));
        }
      });
      var lk = LF && LF.src && it.lq >= 0 ? LF.src[it.lq] : null;  // 同じ場所の区の施設の、住所や説明を使ったとき
      if (lk && lk[5] === "ku") { a.push('<a href="' + esc(lk[1]) + '" target="_blank" rel="noopener">' + esc(lk[3]) + "「" + esc(lk[0]) + "」</a>（" + CCBY + "、加工して掲載）"); }
      var h = "東京23区の観光スポットとして、" + jdate(KK.made || M.date) + "に集めた情報です。" + (a.length ? "出典：" + a.join("、") + "。" : "");
      h += posAddr(it);
      return '<div class="c-src">' + icon("info") + "<p>" + h + "</p></div>";
    }
    function firstTel(it) {
      for (var k = 0; k < it.phones.length; k++) { if (!it.phones[k][3]) { return it.phones[k]; } }
      return null;
    }
    function tagText(t) {
      var f = facet(t), v = label(t);
      if (f === "最寄り駅") { return v + "駅"; }
      if (f === "支払い") { return v + "が使える"; }
      if (f === "運営会社") { return "運営：" + v; }
      if (f === "駐車場" || f === "駐輪場") { return f + " " + v; }
      if (f === "料金" && v === "要確認") { return "料金は要確認"; }
      if (f === "駅から") { return v === "バス停が近い" ? v : "駅から" + v; }
      if (f === "持ち物" && v !== "手ぶらでよい") { return "持ち物 " + v; }
      if (f === "予約" && v === "予約・申し込みが必要なものあり") { return "予約が必要なものあり"; }
      return v;
    }
    function tagBtn(t) {
      return '<li><button type="button" class="c-tag" data-act="tag" data-tag="' + esc(t) + '" title="' + esc(facet(t)) + "：" + esc(label(t)) + '">' + esc(tagText(t)) + "</button></li>";
    }
    function tagsHTML(it) {
      var main = [], niche = [];
      it.tags.forEach(function (t) {
        var f = facet(t);
        if (NO_INDEX[f]) { return; }
        if (it.food && f === "最寄り駅") { return; }
        if (f === "条件" && CFG.condKeys.indexOf(label(t)) === -1) { return; }
        (NICHE[f] ? niche : main).push(t);
      });
      if (!main.length && !niche.length) { return ""; }
      var h = '<div class="c-tags"><p class="c-tags-h">' + icon("tag") + "タグ<span>押すと、同じタグの場所だけを表示します</span></p><ul>" + main.map(tagBtn).join("") + "</ul>";
      if (niche.length) { h += '<details class="c-niche"><summary>ほかの情報（' + niche.length + "）" + icon("chevron") + "</summary><ul>" + niche.map(tagBtn).join("") + "</ul></details>"; }
      return h + "</div>";
    }
    function srcLinks(it) {
      var srcs = [it.url].concat(it.sources).filter(Boolean);
      if (!srcs.length) { return ""; }
      return "出典：" + srcs.map(function (u, k) {
        return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + (k === 0 && it.url ? linkWord(it) : "資料" + (k + 1)) + "</a>";
      }).join("、") + "。";
    }
    var LF = (X && X.lf) || null, LF_KIND = { "13-1": "美容所", "13-2": "理容所", "13-3": "施術所", "14-1": "公衆浴場（普通公衆浴場）", "14-2": "公衆浴場（その他の公衆浴場）" };
    function srcHTML(it) {
      if (it.kk) { return kkSrcHTML(it); }
      if (it.mn) {
        // 豆知識に合わせて足した場所：事実は本、位置はWikidataか、区の資料など
        return '<div class="c-src">' + icon("info") + "<p>" + (it.mk ? "説明・最寄駅・2023年5月の案内も、豆知識と同じ本に載っている事実などをもとにしています。" :
          "説明・最寄駅・2023年5月の案内は、『地球の歩き方 東京23区 2024-2025』（2023年）に載っている事実などをもとに、このブログで文章を書きました。") +
          "時間・休み・料金は変わっていることがあるので、行く前に公式ページなどで確かめてください。" +
          posText(it, it.approx ? "地図の位置は、おおよその位置です。" : it.wd ? '地図の位置は、<a href="https://www.wikidata.org/wiki/' + esc(it.wd) + '" target="_blank" rel="noopener">Wikidata</a>（CC0）によります。' : "地図の位置は、公開されている住所や区の資料から出した位置です。") +
          "</p></div>";
      }
      if (it.lq >= 0 && LF && LF.src && LF.src[it.lq] && it.sub === "3-9") {
        var lb2 = LF.src[it.lq];
        return '<div class="c-src">' + icon("info") + "<p>区・市・町・村を代表する図書館として載せています。名前と所在地は、国立国会図書館の「" + esc(lb2[0]) + "」（" + jdate(lb2[2]) + "版）によります。" +
          (it.specs.some(function (s) { return /^(時間|休み)$/.test(s[0]); }) ? "開館時間・休館日は公式ページのもので、変わることがあります。" : "開館時間・休館日は載っていないので、公式ページで確かめてください。") +
          posGsi(it) +
          '出典：<a href="' + esc(lb2[1]) + '" target="_blank" rel="noopener">国立国会図書館</a>。</p></div>';
      }
      if (it.lq >= 0 && LF && LF.src && LF.src[it.lq] && LF.src[it.lq][5] === "ku") {
        var lk = LF.src[it.lq];
        return '<div class="c-src">' + icon("info") + "<p>" + esc(lk[3]) + "が公開している「" + esc(lk[0]) + "」（" + jdate(lk[2]) + "更新）に載っている施設です。" +
          "開いている時間・休み・料金は、行く前に区のホームページで確かめてください。" +
          posAddr(it) +
          '出典：<a href="' + esc(lk[1]) + '" target="_blank" rel="noopener">' + esc(lk[3]) + "（東京都オープンデータカタログ）</a>" +
          (lk[4] ? "（" + esc(lk[4]) + "）" : "") + "を加工して作成。</p></div>";
      }
      if (it.lq >= 0 && LF && LF.src && LF.src[it.lq]) {
        var lz = LF.src[it.lq];
        return '<div class="c-src">' + icon("info") + "<p>板橋区の「" + esc(lz[0]) + "」（" + jdate(lz[2]) + "現在）に載っている" + esc(LF_KIND[it.sub] || "施設") + "です。" +
          "営業時間・休み・料金は載っていないので、行く前に確かめてください。" +
          posGsi(it) +
          '出典：<a href="' + esc(lz[1]) + '" target="_blank" rel="noopener">板橋区公式ホームページ</a>。</p></div>';
      }
      if (it.nosrc) {
        if (it.ofc) {
          // ofc 4：Wi-Fi・電源が使えるチェーン店として足した店（店名・住所・設備はチェーンの店舗検索、位置は国土地理院の住所検索）
          return '<div class="c-src">' + icon("info") + "<p>" + (it.ofc === 4 ? "店名・住所と、Wi-Fi・電源があるかどうか" : it.ofc === 3 ? "店名と住所" : it.ofc === 2 ? "設備" : "営業時間と設備") + "は、" + jdate(it.checked) + "にチェーンの公式の店舗ページで確かめた情報です。" +
            (it.ofc === 4 ? "営業時間は載せていないので、行く前に公式ページで確かめてください。" : "") +
            posText(it, it.approx ? "地図の位置は、住所の近くの番地や駅から出したおおよその位置です。" : "") +
            (it.url ? '出典：<a href="' + esc(it.url) + '" target="_blank" rel="noopener">公式ページ</a>。' : "") + "</p></div>";
        }
        if (it.os) {
          return '<div class="c-src">' + icon("info") + "<p>OpenStreetMapに登録されている店です（" + jdate(it.checked) + "時点）。ジャンルは店名と登録内容から分けました。" +
            posAddr(it) +
            '出典：<a href="https://www.openstreetmap.org/' + esc(it.os) + '" target="_blank" rel="noopener">OpenStreetMap</a>' +
            '（© OpenStreetMap contributors、<a href="https://opendatacommons.org/licenses/odbl/" target="_blank" rel="noopener">ODbL</a>）。</p></div>';
        }
        if (it.md) {
          return '<div class="c-src">' + icon("info") + "<p>厚生労働省の食品衛生申請等システムで、" + jdate(it.md) +
            "に営業許可を受けた店です。ジャンルは店名から分けました。" + posAddr(it) +
            '出典：<a href="https://ifas.mhlw.go.jp/faspub/_link.do" target="_blank" rel="noopener">食品衛生申請等システム</a>（厚生労働省）のオープンデータ。</p></div>';
        }
        if (it.tags.indexOf("支払い:いたばしPay") !== -1 && !it.ofc && !it.os && !it.md && !it.kd) {
          return '<div class="c-src">' + icon("info") + "<p>いたばしPayの加盟店の一覧に載っている店です。いたばしPayが使えるかどうかや営業時間は、行く前にお店で確かめてください。" +
            posAddr(it) + "</p></div>";
        }
        if (it.kd && CFG.kyokaUrl) {
          return '<div class="c-src">' + icon("info") + "<p>板橋区の食品営業許可施設一覧で、" + jdate(it.kd) +
            "に営業許可を受けた店です。ジャンルは店名" + (it.kn ? "" : "や店の紹介ページ") + "から分けました。" + posAddr(it) +
            '出典：<a href="' + esc(CFG.kyokaUrl) + '" target="_blank" rel="noopener">板橋区公式ホームページ</a>。</p></div>';
        }
        return "";
      }
      var h = "";
      if (it.listOnly || it.has("情報源:一覧の情報")) {
        h = jdate(M.date) + "時点の一覧の情報です。" + srcLinks(it);
      } else if (it.has("情報源:公式ページ未確認")) {
        h = (it.url ? "施設ごとの公式ページが見つからないため、区の案内ページと一覧の情報を載せています（" : "公式ページが見つからず、一覧の情報だけを載せています（") +
          jdate(M.date) + "時点）。" + srcLinks(it);
      } else {
        h = jdate(it.checked) + "に" + (it.has("情報源:掲載サイトの情報") ? "掲載サイト" : "公式ページなど") + "で確かめた情報です。";
        if (it.filled) { h += "一部の項目は、" + jdate(M.date) + "時点の一覧の情報で補いました。"; }
        h += srcLinks(it);
      }
      if (it.unknown.length) { h += "確かめられなかった項目：" + it.unknown.map(esc).join("、") + "。"; }
      h += posText(it);
      return '<div class="c-src">' + icon("info") + "<p>" + h + "</p></div>";
    }
    // ---- バリアフリー・子連れの設備：板橋区「いたばしバリアフリーマップ」のオープンデータ ----
    // it.bf の c＝ある設備の記号、n＝「なし」の設備の記号、s＝どこの情報か、t＝データの備考（記号は tools/bf/build.py と同じ）
    var BF_ROW = [
      ["入口", "a段差のない入口|b段差のある入口|cスロープ|d自動ドア|e誘導チャイム"],
      ["トイレ", "j車いす対応トイレ|kオストメイト対応トイレ|l大型シート|m着替え台|i幼児用のいす|g音声の案内|f一般のトイレ（男女別）|F一般のトイレ（男女共用）"],
      ["移動", "p車いす対応エレベーター|nエレベーター|oエスカレーター|G車いすの貸し出し"],
      ["駐車場", "r障がい者用|s一般用"],
      ["子連れ", "u授乳できる場所|tおむつ交換台|vベビーベッド|wキッズスペース|xベビーカーの貸し出し"],
      ["案内", "A点字ブロック|z点字の案内|y点字のメニュー|B音声の案内|C電光掲示板|D手話での対応|J外国語の案内"],
      ["そのほか", "E補助犬の受け入れ|IAED|H緊急時の警報設備|K車いすで使える公衆電話"],
    ];
    var BF_NO = { j: "車いす対応トイレ", t: "おむつ交換台", u: "授乳できる場所", r: "障がい者用駐車場", p: "エレベーター" };
    function bfPart(it) {
      var b = it.bf, m = M.bf || {};
      if (!b) { return ""; }
      function on(c) { return b.c.indexOf(c) !== -1; }
      function row(t, d, cls) { return "<div" + (cls ? ' class="' + cls + '"' : "") + "><dt>" + t + "</dt><dd>" + d + "</dd></div>"; }
      var kids = !/[^tuvwx]/.test(b.c);
      var h = BF_ROW.map(function (r) {
        var a = r[1].split("|").filter(function (x) { return on(x.charAt(0)) && !(x.charAt(0) === "n" && on("p")); })
          .map(function (x) { return x.charAt(0) === "b" && on("a") ? "段差のある入口もあり" : x.slice(1); });
        return a.length ? row(r[0], a.join("、")) : "";
      }).join("");
      if (b.n) { h += row("ないもの", b.n.split("").map(function (c) { return BF_NO[c]; }).filter(Boolean).join("、"), "is-no"); }
      if (b.t) { h += row("補足", esc(b.t)); }
      return '<section class="c-mm c-bf"><h5 class="c-mm-h">' + icon(kids ? "stroller" : "wheel") + (kids ? "子連れの設備" : "バリアフリー・子連れの設備") + '</h5><dl class="c-dl">' + h + "</dl>" +
        '<p class="c-mm-src">' + esc(b.s || "") + '今の設備と違うことがあるので、必要な設備は行く前に施設へ確かめてください。出典：板橋区「<a href="' + esc(m.u || "") +
        '" target="_blank" rel="noopener">いたばしバリアフリーマップ</a>」のデータ（' + jdate(m.d) + '更新、<a href="https://creativecommons.org/licenses/by/4.0/deed.ja" target="_blank" rel="noopener">CC BY 4.0</a>）を加工。</p></section>';
    }

    // Googleマップのストリートビュー（場所の前の道の景色）。位置がおおよその場所は、違う所が出るので付けない
    function svHref(it) { return "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" + it.lat.toFixed(6) + "%2C" + it.lng.toFixed(6); }

    // ---- 空から見た今と昔：国土地理院の年代別の空中写真を、いまの写真と左右に並べて見くらべる ----
    // 場所の説明の中では、写真に触れて境目を左右に動かす。写真を押すと大きく開いて、動かす・拡大するもできる
    // [地理院タイルの名前, 拡張子, いちばん細かいズーム, 目盛りの年, 撮った時期]
    var AP_T = [["ort_riku10", "png", 18, "1936", "1936〜42年ごろ"], ["ort_USA10", "png", 17, "1945", "1945〜50年"], ["ort_old10", "png", 17, "1961", "1961〜69年"],
      ["gazo1", "jpg", 17, "1974", "1974〜78年"], ["gazo2", "jpg", 17, "1979", "1979〜83年"], ["gazo3", "jpg", 17, "1984", "1984〜86年"], ["gazo4", "jpg", 17, "1987", "1987〜90年"]];
    var AP = { k: 1, v: null, b: null, io: null, el: null, from: null };
    function apOk(it) { return !!(map && it.pin && !it.coarse); }
    function apTimes() {
      return '<div class="c-ap-t" role="group" aria-label="昔の写真の年">' + AP_T.map(function (t, i) {
        return '<button type="button" class="c-ap-y" data-act="apt" data-k="' + i + '" aria-pressed="' + (i === AP.k ? "true" : "false") + '" aria-label="' + t[4] + 'の写真">' + t[3] + "</button>";
      }).join("") + "</div>";
    }
    function apNote(it) {
      return '<p class="c-mm-src">' + (it.approx ? "丸印は、おおよその位置です。" : "") + '写真：<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院</a>の空中写真（地理院タイル）。' +
        "「いま」は最新の写真で、撮った年は場所によって違います。<span class=\"c-ap-old\"" + (AP.k ? " hidden" : "") + ">1936〜42年ごろの写真は、白く塗られた所や、写っていない所があります。</span></p>";
    }
    function apPart(it) {
      return '<section class="c-mm c-ap"><h5 class="c-mm-h">' + icon("history") + "空から見た今と昔<small>境目を左右に動かして見くらべる</small></h5>" +
        '<div class="c-ap-v" data-id="' + it.id + '"></div>' + apTimes() + apNote(it) + "</section>";
    }
    // box に、昔の写真（左）といまの写真（右）を重ねた地図を作る。big は、大きく開いた画面
    function apMake(box, it, big, z) {
      var v = { x: 0.5, old: null }, d = null, moved = false;
      box.innerHTML = '<div class="c-ap-m"></div><p class="c-ap-none" hidden></p><span class="c-ap-l is-old"></span><span class="c-ap-l is-now">いま</span>' +
        '<div class="c-ap-d"><button type="button" class="c-ap-k" role="slider" aria-label="昔の写真といまの写真の境目" aria-valuemin="0" aria-valuemax="100">' + icon("split") + "</button></div>" +
        (big ? "" : '<button type="button" class="c-ap-x" data-act="apbig">' + icon("expand") + "大きく見る</button>");
      var none = $(".c-ap-none", box), lo = $(".c-ap-l.is-old", box), ln = $(".c-ap-l.is-now", box), line = $(".c-ap-d", box), knob = $(".c-ap-k", box);
      var m = v.map = L.map($(".c-ap-m", box), { zoomControl: false, attributionControl: false, dragging: big, touchZoom: big, doubleClickZoom: big, scrollWheelZoom: big, boxZoom: false,
        keyboard: big, minZoom: 13, maxZoom: 18, fadeAnimation: false, zoomAnimation: big });
      var pane = m.createPane("itbxold"), bg = document.createElement("div"), now;
      pane.style.zIndex = 300;
      bg.className = "c-ap-bg";
      pane.appendChild(bg);
      m.setView([it.lat, it.lng], z || 17, { animate: false });
      function draw() {
        var s = m.getSize(), a = m.containerPointToLayerPoint([0, 0]), cx = Math.round(s.x * v.x);
        pane.style.clip = "rect(" + a.y + "px," + (a.x + cx) + "px," + (a.y + s.y) + "px," + a.x + "px)";
        L.DomUtil.setPosition(bg, a);
        bg.style.width = s.x + "px";
        bg.style.height = s.y + "px";
        line.style.left = cx + "px";
        none.style.width = cx + "px";
        knob.setAttribute("aria-valuenow", Math.round(v.x * 100));
        knob.setAttribute("aria-valuetext", "昔の写真が" + Math.round(v.x * 100) + "%");
        lo.classList.toggle("is-hide", cx < lo.offsetWidth + 14);
        ln.classList.toggle("is-hide", s.x - cx < ln.offsetWidth + 14);
      }
      function count(l) { var c = l && l.getContainer && l.getContainer(); return c ? c.querySelectorAll("img.leaflet-tile-loaded").length : 0; }
      v.set = function (x) { v.x = Math.max(0, Math.min(1, x)); draw(); };
      v.time = function (k) {
        var t = AP_T[k], prev = v.old, l = L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/" + t[0] + "/{z}/{x}/{y}." + t[1], { pane: "itbxold", minZoom: 10, maxZoom: 18, maxNativeZoom: t[2] });
        function drop() { if (prev) { m.removeLayer(prev); prev = null; } }
        v.old = l;
        lo.textContent = t[4];
        none.hidden = true;
        l.on("load", function () {
          drop();
          if (v.old !== l) { return; }
          none.textContent = count(now) ? "この時期の写真は、ここにはありません" : "写真を読み込めませんでした";
          none.hidden = count(l) > 0;
        });
        l.addTo(m);
        setTimeout(drop, 3000);
        draw();
      };
      now = L.tileLayer(BASE_URL.photo, { minZoom: 5, maxZoom: 18, maxNativeZoom: 18 }).addTo(m);
      L.marker([it.lat, it.lng], { interactive: false, keyboard: false, icon: L.divIcon({ className: "c-ap-p" + (it.approx ? " is-approx" : ""), iconSize: it.approx ? [58, 58] : [24, 24] }) }).addTo(m);
      m.on("move zoom viewreset resize", draw);
      v.time(AP.k);
      // 境目を動かす。場所の説明の中では写真のどこからでも、大きく開いた画面ではつまみから
      box.addEventListener("pointerdown", function (e) {
        var k = e.target.closest(".c-ap-k");
        moved = false;
        if ((e.pointerType === "mouse" && e.button) || (!k && (big || e.target.closest("button")))) { return; }
        d = { id: e.pointerId, x: e.clientX, v: v.x, on: false };
      });
      box.addEventListener("pointermove", function (e) {
        if (!d || e.pointerId !== d.id) { return; }
        if (!d.on) {
          if (Math.abs(e.clientX - d.x) < 5) { return; }
          d.on = moved = true;
          box.classList.add("is-drag");
          try { box.setPointerCapture(d.id); } catch (x) {}
        }
        v.set(d.v + (e.clientX - d.x) / (box.clientWidth || 1));
      });
      function up(e) { if (d && e.pointerId === d.id) { d = null; box.classList.remove("is-drag"); } }
      box.addEventListener("pointerup", up);
      box.addEventListener("pointercancel", up);
      box.addEventListener("click", function (e) {
        if (moved) { moved = false; e.stopPropagation(); return; }
        if (!big && !e.target.closest("button")) { apBig($(".c-ap-x", box)); }
      });
      knob.addEventListener("keydown", function (e) {
        var x = { ArrowLeft: v.x - 0.05, ArrowDown: v.x - 0.05, ArrowRight: v.x + 0.05, ArrowUp: v.x + 0.05, Home: 0, End: 1 }[e.key];
        if (x === undefined) { return; }
        e.preventDefault();
        e.stopPropagation();
        v.set(x);
      });
      return v;
    }
    function apTime(k) {
      if (!AP_T[k]) { return; }
      AP.k = k;
      [AP.v, AP.b].forEach(function (v) { if (v) { v.time(k); } });
      $$(".c-ap-y", stage).forEach(function (b) { b.setAttribute("aria-pressed", Number(b.getAttribute("data-k")) === k ? "true" : "false"); });
      $$(".c-ap-old", stage).forEach(function (s) { s.hidden = k !== 0; });
    }
    // 写真は、説明を下へ送って見えたときに読み込む
    function apInit() {
      var box = $(".c-ap-v", sheet), it = box && byId[box.getAttribute("data-id")];
      if (!it) { return; }
      function go() {
        if (AP.io) { AP.io.disconnect(); AP.io = null; }
        if (!AP.v && box.offsetWidth) { AP.v = apMake(box, it, false); }
      }
      if (!window.IntersectionObserver) { setTimeout(go, 300); return; }
      AP.io = new IntersectionObserver(function (en) { if (en.some(function (e) { return e.isIntersecting; })) { go(); } }, { root: sheet, rootMargin: "80px 0px" });
      AP.io.observe(box);
    }
    // 拡大・縮小の動きの途中で閉じても、消した地図を Leaflet が動かそうとしないようにする
    function apDrop(v) {
      v.map._animatingZoom = false;
      v.map.remove();
    }
    function apOff() {
      if (!AP) { return; }
      apClose();
      if (AP.io) { AP.io.disconnect(); AP.io = null; }
      if (AP.v) { apDrop(AP.v); AP.v = null; }
    }
    function apBig(from) {
      var box = $(".c-ap-v", sheet), it = box && byId[box.getAttribute("data-id")], el = AP.el;
      if (!it || AP.b) { return; }
      if (!el) {
        el = AP.el = document.createElement("div");
        el.className = "c-apx";
        el.setAttribute("role", "dialog");
        el.setAttribute("aria-modal", "true");
        el.setAttribute("aria-labelledby", P + "-apx-h");
        stage.appendChild(el);
      }
      el.innerHTML = '<div class="c-ap-v is-big"></div><div class="c-apx-top"><h3 class="c-apx-h" id="' + P + '-apx-h">' + esc(it.name) + '</h3><button type="button" class="c-apx-b" data-act="apx" aria-label="閉じる">' + icon("close") + "</button></div>" +
        '<div class="c-apx-bot"><div class="c-apx-side"><button type="button" class="c-apx-b" data-act="apzin" aria-label="拡大">' + icon("plus") + '</button><button type="button" class="c-apx-b" data-act="apzout" aria-label="縮小">' + icon("minus") +
        '</button><button type="button" class="c-apx-b" data-act="aphome" aria-label="場所を真ん中に戻す">' + icon("locate") + '</button></div><div class="c-apx-foot">' + apTimes() + apNote(it) + "</div></div>";
      el.hidden = false;
      AP.from = from || null;
      AP.at = it;
      AP.b = apMake($(".c-ap-v", el), it, true, 17);
      if (AP.v) { AP.b.set(AP.v.x); }
      try { $('[data-act="apx"]', el).focus({ preventScroll: true }); } catch (e) {}
    }
    function apClose() {
      if (!AP.b) { return; }
      if (AP.v) { AP.v.set(AP.b.x); }
      apDrop(AP.b);
      AP.b = null;
      AP.el.hidden = true;
      AP.el.innerHTML = "";
      var f = AP.from;
      AP.from = null;
      if (f && document.contains(f) && f.offsetParent) { try { f.focus({ preventScroll: true }); } catch (e) {} }
    }
    function apClick(act, b) {
      if (act === "apt") { apTime(Number(b.getAttribute("data-k"))); return true; }
      if (act === "apbig") { apBig(b); return true; }
      if (act === "apx") { apClose(); return true; }
      if (act === "apgo") {
        // 説明の中の写真まで送る。スマホでは、パネルを大きくしてから
        var sec = $(".c-ap", sheet), hd = $(".c-sh-head", sheet);
        if (!sec) { return true; }
        if (narrow()) { setSnap("full"); }
        setTimeout(function () {
          if (!document.contains(sec)) { return; }
          sheet.scrollTo({ top: sheet.scrollTop + sec.getBoundingClientRect().top - sheet.getBoundingClientRect().top - (hd ? hd.offsetHeight : 0) - 6, behavior: "smooth" });
        }, 30);
        return true;
      }
      if (!AP.b) { return false; }
      if (act === "apzin") { AP.b.map.zoomIn(); return true; }
      if (act === "apzout") { AP.b.map.zoomOut(); return true; }
      if (act === "aphome") { AP.b.map.setView([AP.at.lat, AP.at.lng], 17); return true; }
      return false;
    }
    function actsHTML(it, ctx) {
      var a = [], tel = firstTel(it);
      if (ctx !== "sheet" && it.pin) { a.push('<button type="button" class="c-act is-main" data-act="focus" data-id="' + it.id + '">' + icon("map") + "地図で見る</button>"); }
      if (it.url) { a.push('<a class="c-act" href="' + esc(it.url) + '" target="_blank" rel="noopener">' + icon("ext") + linkWord(it) + "</a>"); }
      if (it.kk && it.wp) { a.push('<a class="c-act" href="' + esc(wpUrl(it.wp)) + '" target="_blank" rel="noopener">' + icon("book") + "ウィキペディア</a>"); }
      if (it.gm) { a.push('<a class="c-act" href="' + esc(it.gm) + '" target="_blank" rel="noopener">' + icon("pin") + "gMap施設情報</a>"); }
      if (it.pin && !it.approx) { a.push('<a class="c-act" href="' + esc(svHref(it)) + '" target="_blank" rel="noopener" title="場所の前の道の景色を、Googleマップで見る">' + icon("road") + "ストリートビュー</a>"); }
      if (ctx === "sheet" && apOk(it)) { a.push('<button type="button" class="c-act" data-act="apgo">' + icon("history") + "空から今と昔</button>"); }
      if (tel) { a.push('<a class="c-act" href="tel:' + esc(tel[1]) + '">' + icon("phone") + "電話</a>"); }
      a.push('<a class="c-act" href="' + esc(routeHref(it)) + '" target="_blank" rel="noopener">' + icon("route") + "経路</a>");
      if (it.pin) {
        a.push('<button type="button" class="c-act" data-act="rtto" data-id="' + it.id + '">' + icon("train") + "都営で行く</button>");
        a.push('<button type="button" class="c-act" data-act="rttoall" data-id="' + it.id + '">' + icon("route") + "電車・バスで行く</button>");
      }
      a.push('<button type="button" class="c-act c-fav" data-act="fav" data-id="' + it.id + '" aria-pressed="false">' + icon("star") + "<span>コースに入れる</span></button>");
      if (ctx === "sheet" && cmUse()) { a.push('<button type="button" class="c-act c-cmp-a" data-act="cmp" data-id="' + it.id + '" aria-pressed="' + (cmHas(it.id) ? "true" : "false") + '">' + icon("list") + "<span>くらべる候補に入れる</span></button>"); }
      a.push('<button type="button" class="c-act c-went" data-act="went" data-id="' + it.id + '" aria-pressed="false">' + icon("check") + "<span>行った</span></button>");
      a.push('<button type="button" class="c-act" data-act="share" data-id="' + it.id + '" aria-label="' + esc(it.name) + 'のリンクを共有">' + icon("share") + "</button>");
      return '<div class="c-item-acts">' + a.join("") + "</div>";
    }
    function detailHTML(it, ctx) {
      var h = kkPart(it, "photo"), flags = "";
      if (ctx === "sheet") {
        flags += statusHTML(it);
      }
      if (it.approx && it.pin) { flags += '<span class="c-stt is-unk">' + (it.coarse ? "位置は町の中心" : "位置はおおよそ") + "</span>"; }
      if (it.has("情報源:公式ページ未確認")) { flags += '<span class="c-stt is-unk">公式ページ未確認</span>'; }
      if (flags) { h += '<p class="c-flags">' + flags + "</p>"; }
      if (ctx === "sheet") { h += badgeHTML(it, false); }
      if (it.addr) { h += '<p class="c-item-addr">' + icon("pin") + "<span>" + rich(it.addr) + "</span></p>"; }
      if (it.st && it.pin) {
        h += '<p class="c-item-addr c-item-st">' + icon("rail") + "<span>" + esc(it.st[0]) + "駅まで" + fmtDist(it.st[1]) + "・徒歩" + walkMin(it.st[1]) + "分" +
          '<small>（直線距離から出した目安）</small></span></p>';
      }
      h += kkPart(it, "about");
      if (it.official) { h += '<p class="c-official">公式の名前：' + esc(it.official) + "</p>"; }
      if (!it.pin && !it.sameAs) { h += '<p class="c-item-nomap">地図に載せる位置の情報がありません。「経路」は名前と住所で探します。</p>'; }
      if (it.lead && !kkHasAbout(it)) { h += '<p class="c-lead">' + rich(it.lead) + "</p>"; }
      if (it.sameAs && byId[it.sameAs]) {
        h += '<p class="c-notice"><b>お知らせ</b>今の名前は<a href="#' + P + "-" + it.sameAs + '" data-act="rel" data-id="' + it.sameAs + '">' + esc(byId[it.sameAs].name) + "</a>です。詳しくはそちらの項目を見てください。</p>";
      }
      it.notices.forEach(function (n) { h += '<p class="c-notice"><b>お知らせ</b>' + rich(n) + "</p>"; });
      h += actsHTML(it, ctx);
      h += mmPart(it);
      if (it.specs.length) {
        h += '<dl class="c-dl">' + it.specs.map(function (s) {
          var x = "";
          if (s[0] === "営業時間" && it.oh) {
            x = openNow(it) ? '<span class="c-open is-on">' + (newYear() ? "ふだんなら営業中" : "いま営業中") + "</span>" : '<span class="c-open">いまは営業時間外</span>';
            if (newYear()) { x += '<span class="c-open">年末年始は変わることがあります</span>'; }
          }
          return "<div><dt>" + esc(s[0]) + "</dt><dd>" + rich(s[1]) + x + "</dd></div>";
        }).join("") + "</dl>";
      }
      if (it.phones.length) {
        h += '<div class="c-tels">' + it.phones.map(function (p) {
          var num = p[3] ? "<b>" + esc(p[1]) + "</b>" : '<a href="tel:' + esc(p[1]) + '">' + icon("phone") + esc(p[1]) + "</a>";
          return '<p class="c-tel"><span class="c-tel-lb">' + esc(p[0]) + "</span>" + num + (p[2] ? '<span class="c-tel-note">' + esc(p[2]) + "</span>" : "") + "</p>";
        }).join("") + (it.telNote ? '<p class="c-tel-note">' + esc(it.telNote) + "</p>" : "") + "</div>";
      }
      h += bfPart(it);
      if (ctx === "sheet" && apOk(it)) { h += apPart(it); }
      h += tagsHTML(it);
      var rel = it.related.filter(function (r) { return byId[r[0]]; });
      if (rel.length) {
        h += '<p class="c-rel"><b>あわせて行くなら（直線距離）</b>' + rel.map(function (r) {
          var far = it.approx || byId[r[0]].approx;
          return '<a href="#' + P + "-" + r[0] + '" data-act="rel" data-id="' + r[0] + '">' + esc(byId[r[0]].name) + '</a><span class="c-rel-d">' + fmtDist(r[1]) + (far ? "（位置はおおよそ）" : "") + "</span>";
        }).join('<span class="c-sep">、</span>') + "</p>";
      }
      h += srcHTML(it);
      return h;
    }

    // 選んでいるコース（S.hint）。「t-」で始まるものは目的のカード（データを読み終えるまでは、何も出さない）
    function hint() {
      if (!S.hint) { return null; }
      return thOn() ? thNow() || TH.none : COURSES.filter(function (c) { return c.key === S.hint; })[0];
    }
    function pass(it, skipCats, skipCond, skipKind, skipPreset) {
      var k, h = hint();
      if (S.ws.length) {
        // 検索は、目的や条件にかかわらず全部の場所から探す（出かけるの観光スポットと同じ場所の22区の施設は、観光スポットの方だけ）
        if (twinShown(it)) { return false; }
        for (k = 0; k < S.ws.length; k++) { if (!match(it, S.ws[k])) { return false; } }
        return true;
      }
      if (h) { return h.k ? thHas(h, it) : h.ids.indexOf(it.id) !== -1; }
      if (S.area && it.area !== S.area) { return false; }
      if (S.town && it.town !== S.town) { return false; }
      if (S.sta && stName(it) !== S.sta) { return false; }
      if (S.tag && !it.has(S.tag)) { return false; }
      if (!skipPreset) { for (k = 0; k < S.presets.length; k++) { if (!PRESET[S.presets[k]].test(it)) { return false; } } }
      if (!skipCats && S.purp && !inPurp(it, PURP[S.purp]) && !allOn()) { return false; }
      if (!skipCats && !skipKind && S.purp && !allOn()) {
        if (S.off.length && !kindOn(it)) { return false; }
        if (S.kind && !kindOk(it)) { return false; }
      }
      if (!skipCond && S.cond && !condFn(S.cond)(it)) { return false; }
      return true;
    }
    function filtering() { return !!(S.purp || S.ws.length || S.area || S.town || S.sta || S.tag || S.presets.length || S.kind || S.hint || S.cond); }
    function visible() { return items.filter(function (it) { return visSet[it.id]; }); }
    // 地図（暮らす・食べる・出かける・目的別）を開いたら、その地図の場所のある区のデータを、少しあとで全部読み込む。
    // 件数や種類ごとの数を、最初の画面の数とそろえるため（近くの区は、地図を動かしたときに先に読み込む）
    var PURP_ALL = {};
    function purpAll() {
      var k = S.purp;
      if (!X || !k || PURP_ALL[k] || isHand()) { return; } // スマホ・タブレット版は、件数を出さないので、見ている所の区だけを読む
      PURP_ALL[k] = 1;
      setTimeout(function () {
        var miss = X.files.filter(function (f) { return f[5] && f[5][k] > 0 && !LOADED[f[0]]; }).map(function (f) { return f[0]; });
        if (miss.length) { loadCodes(miss); }
      }, 1200);
    }
    function ixPaint() {
      IX.dirty = !ixLive();
      if (IX.dirty) { return; }
      var f = filtering(), home = atHome(), listOn = listOn0 || {}, n = IX.n, np = IX.np, nl = IX.nl;
      Object.keys(rowEl).forEach(function (id) { var h = !listOn[id]; if (rowEl[id].hidden !== h) { rowEl[id].hidden = h; } });
      var wardK = {};
      groups.forEach(function (g) {
        var k = 0;
        g.ids.forEach(function (id) { if (listOn[id]) { k++; } });
        g.k = wardLoaded(g.ward) ? k : f ? 0 : g.n;
        wardK[g.ward] = (wardK[g.ward] || 0) + g.k;
        if (f && g.k && nl <= 80) { wardBuild(g.ward); } // 当てはまる場所が少ないときは、町まで開いて見せる
      });
      groups.forEach(function (g) {
        var el = grpEl[g.area], k = g.k;
        if (!el) { return; }
        el.hidden = k === 0;
        $(".c-grp-n b", el).textContent = k;
        if (f && k && nl <= 80) { el.open = true; if (wardEl[g.ward]) { wardEl[g.ward].open = true; } }
        if (g.built) { $$(".c-sub", el).forEach(function (s) { s.hidden = !$$(".c-row", s).some(function (x) { return !x.hidden; }); }); }
      });
      Object.keys(wardEl).forEach(function (a) {
        // 読み込んでいない区は、閉じたまま出しておく（開くと読み込む）
        var w = wardEl[a], ld = wardLoaded(a), k = wardK[a] || 0, fr = fileOfArea(a);
        var pk = allKey() || S.purp, pc = fr && fr[5] && pk && !S.ws.length && !S.tag && !S.hint && typeof fr[5][pk] === "number" ? fr[5][pk] : null;
        var only = pc !== null && ((!S.kind && !S.off.length) || allOn()) && !S.cond && (!S.presets.length || allOn()) && !S.area && !S.town;
        if (!ld && only) { k = pc; }
        w.hidden = ld ? k === 0 : pc === 0;
        w.classList.toggle("is-wait", !ld);
        $(".c-ward-n", w).innerHTML = ld || !f || only ? "<b>" + k + "</b>件" : "開くと読み込みます";
      });
      $(".c-index-count").innerHTML = home ? "全" + (X ? X.n.all : items.length) + "件（地図には、おすすめの場所を出しています。暮らす・食べる・出かける・目的別を選ぶと、ほかの場所も出ます）" : "条件に合う場所 <b>" + n + "</b>件（地図に載っているのは" + np + "件）";
      $(".c-index-empty").hidden = nl > 0;
    }
    function apply(fit) {
      if (!thOn()) {
        TH.ret = null; TH.num = null; TH.v = null;
        // 場所を開いたまま別の地図に替えたとき：「一覧に戻る」を残さない
        if (S.back && S.back.type === "theme") {
          S.back = null;
          var bk0 = $(".c-back", sheet);
          if (bk0) { bk0.parentNode.removeChild(bk0); }
        }
      }
      stage.classList.toggle("is-th", thOn()); // 目的の一覧を出しているときは、トイレとWi-Fiのピンを隠す
      if (!nrOn()) { nrOff(); }
      paintHintBtns();
      if (atHome() && (S.area || S.town || S.sta || S.presets.length || S.kind || S.off.length)) { S.area = ""; S.town = ""; S.sta = ""; S.presets = []; S.kind = ""; S.off = []; }
      purpAll();
      var am = allMiss();
      if (am.length) {
        var fit0 = fit;
        fit = false;
        am.forEach(function (c) { ALLTRY[c] = 1; });
        loadCodes(am, function () { if (allOn()) { apply(fit0); } });
      }
      var home = atHome(), listOn = {};
      visSet = {};
      if (S.cond === "now") { nowInfo(); }
      var n = 0, np = 0, nl = 0;
      items.forEach(function (it) {
        var on = pass(it, false);
        if (on) { listOn[it.id] = true; nl++; }
        if (on && (!home || it.pk)) { visSet[it.id] = true; n++; if (it.pin) { np++; } }
      });
      refreshUnits();
      syncDots();
      syncPins();
      var f = filtering();
      listOn0 = listOn;
      IX.n = n; IX.np = np; IX.nl = nl;
      ixPaint();
      paintSearch();
      paintTop(n, f);
      if (selId() && !visSet[selId()]) { closePanel(); }
      if (fit && qTyping()) { PS.fitq = true; } // スマホ：打っているあいだは地図を動かさず、一覧を下げたときに結果へ合わせる
      else if (fit && qLater()) { qFitSoon(); } // PC：1文字ごとに地図が動くと見ていた所を見失うので、打ち終わってから合わせる
      else if (fit) { fitSeen(n); }
      if (S.rings) { drawRings(); } else { paintDist(); buildRail(); }
      sbBuild();
      saveHash();
      kkBoot();
      if (HB) { hbSoon(); }
    }
    function showFor(it) {
      // 地図に出ていない場所を選んだときは、その場所の目的に切り替える
      S.q = ""; S.ws = []; qIn.value = "";
      setPurp(purpOf(it));
      S.area = ""; S.town = ""; S.sta = "";
      apply(false);
    }
    function clearFilters(keepQ) {
      if (!keepQ) { S.q = ""; S.ws = []; qIn.value = ""; }
      S.area = ""; S.town = ""; S.sta = ""; S.tag = ""; S.presets = []; S.hint = null; S.hidden = []; S.purp = ""; S.kind = ""; S.off = []; S.cond = "";
      apply(false);
    }

    var cards = {};
    var hotId = null, io = null;
    sheet.addEventListener("change", function (e) { var q = e.target.closest ? e.target.closest(".c-mmsel") : null; if (q) { mmOpen("ward", q.value); } });
    function cardHTML(it) {
      var c = CATS[it.cat];
      return '<button type="button" class="c-card' + (selId() === it.id ? " is-sel" : "") + '" data-act="select" data-id="' + it.id + '" style="--c:' + c.color + '">' +
        '<span class="c-card-pict">' + icon(c.icon) + "</span>" +
        '<span class="c-card-body"><span class="c-card-cat">' + esc(c.short + "・" + (it.area === "板橋区" && it.town !== "板橋区内" ? it.town : it.area)) + statusHTML(it) + "</span>" +
        '<span class="c-card-name">' + esc(it.name) + "</span>" + badgeHTML(it, true) +
        '<span class="c-card-dist" hidden></span></span><span class="c-card-went"' + (went[it.id] ? "" : " hidden") + ">" + icon("check") + "行った</span></button>";
    }
    function buildRail() {
      if (!map) { rail.hidden = true; return; }
      if (atHome()) { rail.innerHTML = ""; cards = {}; return; }
      var b = map.getBounds().pad(0.02), c = map.getCenter();
      var from = S.rings && origin ? origin : (pos || { lat: c.lat, lng: c.lng });
      var zr = map.getZoom(), nr = narrowed();
      var list = pins.filter(function (it) { return visSet[it.id] && b.contains([it.lat, it.lng]) && tierShow(tierOf(it), zr, nr); });
      list.forEach(function (it) { it._d = meters(from, it); });
      list.sort(function (x, y) { return x._d - y._d; });
      var more = list.length - RAIL_MAX;
      list = list.slice(0, RAIL_MAX);
      var nvis = 0;
      for (var k in visSet) { if (visSet[k]) { nvis++; } }
      var msg = "";
      if (!list.length) {
        msg = nvis ? "この範囲には、条件に合う場所がありません。地図を動かすか縮小してください。" : "条件に合う場所がありません。条件を外してください。";
      }
      rail.innerHTML = list.map(cardHTML).join("") +
        (more > 0 ? '<p class="c-rail-more">この範囲にはほかに' + more + "件あります。地図を拡大すると絞れます。</p>" : "") +
        (msg ? '<p class="c-rail-empty">' + msg + "</p>" : "");
      cards = {};
      $$(".c-card", rail).forEach(function (el) { cards[el.getAttribute("data-id")] = el; });
      if (io) { io.disconnect(); }
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            var id = e.target.getAttribute("data-id");
            if (e.isIntersecting && e.intersectionRatio >= 0.9) {
              if (hotId && hotId !== id) { pinClass(hotId, "is-hot", false); if (cards[hotId]) { cards[hotId].classList.remove("is-hot"); } }
              hotId = id;
              pinClass(id, "is-hot", true);
              e.target.classList.add("is-hot");
            }
          });
        }, { root: rail, threshold: [0.9] });
        $$(".c-card", rail).forEach(function (el) { io.observe(el); });
      }
      paintDist();
      if (T) { tutPlace(); }
    }

    function paintDist() {
      var from = S.rings ? origin : pos;
      var mode = S.rings ? ringMode() : "me";
      var word = { spot: "", me: "現在地から", center: "地図の中心から" }[mode];
      function lab(it) {
        if (!from || !it.pin || (mode === "spot" && it.id === selId())) { return ""; }
        var mm = meters(from, it);
        return word + (mm > 2400 ? fmtDist(mm) : "徒歩" + walkMin(mm) + "分") + (it.approx ? "（位置はおおよそ）" : "");
      }
      Object.keys(cards).forEach(function (id) {
        var el = $(".c-card-dist", cards[id]), t = lab(byId[id]);
        el.textContent = t; el.hidden = !t;
      });
      if (!ixLive()) { IX.dirty = true; return; }
      Object.keys(rowEl).forEach(function (id) {
        var r = rowEl[id];
        if (r.hidden) { return; }
        var el = $(".c-row-dist", r), t = lab(byId[id]);
        if (el.textContent !== t) { el.textContent = t; }
        el.hidden = !t;
      });
    }

    function ringMode() {
      var id = selId();
      if (id && byId[id].pin) { return "spot"; }
      if (pos) { return "me"; }
      return "center";
    }
    function ringCenter() {
      var m = ringMode();
      if (m === "spot") { var it = byId[selId()]; return { lat: it.lat, lng: it.lng }; }
      if (m === "me") { return pos; }
      var c = map.getCenter();
      return { lat: c.lat, lng: c.lng };
    }
    function drawRings() {
      if (!map) { return; }
      ringLayer.clearLayers();
      if (!S.rings) { info.hidden = true; cross.hidden = true; origin = null; paintDist(); buildRail(); return; }
      var c = ringCenter();
      origin = c;
      var kx = 111320 * Math.cos(c.lat * Math.PI / 180);
      RINGS.forEach(function (r, i) {
        L.circle([c.lat, c.lng], { radius: r[0], color: "#e39b00", weight: i === 1 ? 2.5 : 1.5, dashArray: "6 7", fillColor: "#f0aa00", fillOpacity: 0.045, interactive: false }).addTo(ringLayer);
        L.marker([c.lat, c.lng - r[0] / kx], { icon: L.divIcon({ className: "c-ringlb", html: "<span>" + r[1] + "</span>", iconSize: [0, 0] }), interactive: false, keyboard: false }).addTo(ringLayer);
      });
      cross.hidden = ringMode() !== "center";
      var skip = ringMode() === "spot" ? selId() : null;
      var vis = pins.filter(function (it) { return visSet[it.id] && it.id !== skip; });
      var n = RINGS.map(function (r) { return vis.filter(function (it) { return meters(c, it) <= r[0]; }).length; });
      var from = {
        spot: esc(byId[selId()] ? byId[selId()].name : "") + "から",
        me: "現在地から",
        center: narrow() ? "地図の中心から" : "地図の中心から（地図を動かすと変わります）",
      }[ringMode()];
      // 消すボタンも付ける（スマホ版では、出したボタンが「もっと」の中にあって、消し方がわからないため）
      info.innerHTML = '<p class="c-ri-t">' + from + "<br>徒歩" + ["5分", "10分", "20分"].map(function (t, i) { return "<span>" + t + " <b>" + n[i].toLocaleString("ja-JP") + "</b>" + unitWord() + "</span>"; }).join(" ") + "</p>" +
        '<button type="button" class="c-ri-x" data-act="ringsoff" aria-label="徒歩圏の表示を消す">' + icon("close") + "</button>";
      info.hidden = false;
      buildRail();
    }
    function setRings(on) {
      S.rings = on;
      $('.c-round[data-act="rings"]', stage).setAttribute("aria-pressed", on ? "true" : "false");
      var b = $('[data-act="ringhere"]', sheet);
      if (b) { b.setAttribute("aria-pressed", on ? "true" : "false"); }
      drawRings();
      // 3つの輪が読める大きさに合わせる（引きすぎると輪の名前が重なり、寄りすぎると輪が画面の外に出る）
      if (on && map && (map.getZoom() > 14 || map.getZoom() < 13.5)) { map.setZoom(14); }
      requestAnimationFrame(sideFit); // 件数の札に、現在地の吹き出しを重ねない
    }

    function headHTML(color, ic, small, title) {
      return '<div class="c-sh-head"><span class="c-item-pict" style="--c:' + color + '">' + icon(ic) + "</span>" +
        '<div class="c-sh-title"><p class="c-sh-cat">' + small + '</p><h4 class="c-sh-name">' + esc(title) + "</h4></div>" +
        '<button type="button" class="c-sh-x" data-act="close" aria-label="閉じる">' + icon("close") + "</button></div>";
    }
    // 地図のボタン「近くのおすすめ」「SSS」：一覧を出しているあいだは、押した形にする
    function paintHintBtns() {
      [["nr", "t-near"], ["sss", "t-sss"]].forEach(function (x) { var b = $('.c-round[data-act="' + x[0] + '"]', stage); if (b) { b.setAttribute("aria-pressed", S.hint === x[1] ? "true" : "false"); } });
    }
    function paintPanelState() {
      if (hpBtn) { hpBtn.setAttribute("aria-expanded", S.panel && S.panel.type === "help" ? "true" : "false"); }
      var own = !!S.panel && S.panel.type === "course";
      var rb = $('[data-act="rt"]', stage);
      if (rb) { rb.setAttribute("aria-pressed", S.panel && S.panel.type === "route" ? "true" : "false"); }
      stage.classList.toggle("has-rt", !!S.panel && S.panel.type === "route");
      stage.classList.toggle("is-cmp", !!S.panel && S.panel.type === "cmp");
      cmPaint();
      paintHintBtns();
      $('.c-chip[data-act="course"]', legend).setAttribute("aria-pressed", own ? "true" : "false");
      var cpb = $('[data-act="camp"]', stage);
      if (cpb) { cpb.setAttribute("aria-pressed", S.panel && (S.panel.type === "camp" || S.panel.type === "campitem") ? "true" : "false"); }
    }
    var PGRP = { campitem: "camp" };
    function pType(p) { return p ? PGRP[p.type] || p.type : ""; }
    // 中身を作り直しても、キーボードで選んでいるボタンを離さない（focusKey で覚え、作り直したあと focusBack で戻す）
    function focusKey(box) {
      var a = document.activeElement;
      if (!a || a === box || !box.contains(a) || !a.getAttribute("data-act")) { return ""; }
      return ["data-act", "data-id", "data-v", "data-k", "data-key"].map(function (k) { return a.hasAttribute(k) ? "[" + k + '="' + a.getAttribute(k).replace(/["\\]/g, "\\$&") + '"]' : ""; }).join("");
    }
    function focusBack(box, key) {
      var a = key ? $(key, box) : null;
      if (a) { try { a.focus({ preventScroll: true }); } catch (e) {} }
    }
    function showPanel(p, html) {
      if (HP && HP.quiet && /^(cmp|camp|campitem|course|route|mame|item)$/.test(p.type)) { return; }
      var prev = selId(), bk = S.panel && S.panel.type === "item" && S.back && S.back.type === p.type ? S.back : null,
        up = bk ? bk.snap === "full" : p.type === "item" && isHand() ? false : pType(S.panel) === pType(p) && PS.snap === "full" && !PS.up;
      if (narrow() && document.activeElement === qIn) { qIn.blur(); } // 検索の途中で開いたら、画面のキーボードをしまう
      apOff();
      if (p.type !== "route") { rtLeave(); }
      if (p.type !== "camp" && p.type !== "campitem") { cpLeave(); }
      if (p.type !== "item") { S.back = null; }
      if (hintEl && !hintEl.hidden) { hintHide(); }
      if (HD.on && !S.panel && map) { HD.ret = { c: map.getCenter(), z: map.getZoom(), mv: false }; }
      var fk = S.panel && S.panel.type === p.type ? focusKey(sheet) : "";
      S.panel = p;
      sheet.innerHTML = html;
      sheet.hidden = false;
      if (fk) { focusBack(sheet, fk); }
      stage.classList.add("has-sheet");
      if (narrow()) { setSnap(up ? "full" : "half"); } else { pcOpen(true); }
      sheet.scrollTop = bk && bk.top && (up || !narrow()) ? bk.top : 0;
      if (prev && prev !== selId()) {
        pinClass(prev, "is-sel", false);
        if (cards[prev]) { cards[prev].classList.remove("is-sel"); }
      }
      paintPanelState();
      paintFavs();
      paintWent();
      drawCourse();
      if (HB) { hbSoon(); rowNavSheet(); }
    }
    function closePanel() {
      var prev = selId();
      apOff();
      rtLeave();
      cpLeave();
      S.panel = null;
      S.back = null;
      sheet.hidden = true;
      sheet.innerHTML = "";
      stage.classList.remove("has-sheet");
      if (narrow()) { setSnap(PS.base || (atHome() ? "half" : "peek")); }
      if (prev) {
        pinClass(prev, "is-sel", false);
        if (cards[prev]) { cards[prev].classList.remove("is-sel"); }
      }
      paintPanelState();
      drawCourse();
      if (S.rings) { drawRings(); }
      if (OS) { OS.ret = null; }
      if (DK) { DK.ret = null; DK.nav = null; CM.ret = null; }
    }
    function nearList(it) {
      return pins.filter(function (x) { return x.id !== it.id && visSet[x.id]; }).map(function (x) {
        return { it: x, m: meters(it, x) };
      }).sort(function (a, b) { return a.m - b.m; }).slice(0, 3);
    }
    function openItem(it, lab) {
      var c = CATS[it.cat];
      var h = headHTML(c.color, c.icon, esc(c.short + "・" + (it.area === "板橋区" && it.town !== "板橋区内" ? it.town : it.area)), it.name).replace('<button type="button" class="c-sh-x"', dkNavHTML(it.id) + '<button type="button" class="c-sh-x"');
      if (S.back) {
        h += '<button type="button" class="c-back" data-act="back">' + icon(S.back.type === "theme" || S.back.type === "cmp" ? "list" : S.back.type === "pick" ? "pin" : S.back.type === "mame" ? "bulb" : "flag") +
          (S.back.type === "theme" ? "「" + esc(hint().label) + "」の一覧に戻る" : S.back.type === "mame" ? "豆知識のページに戻る" : S.back.type === "course" ? "自分のコースに戻る" : S.back.type === "pick" ? "重なっているピンの一覧に戻る" : S.back.type === "cmp" ? "比較表に戻る" : "共有されたコースに戻る") + "</button>";
      }
      if (lab) { h += '<p class="c-sh-label">' + icon("star") + esc(lab) + "</p>"; }
      // スマホ・タブレット版は要点を5行まで（SSSの説明とお得な日の説明は「くわしく」の中）
      h += isHand() ? smHTML(it) : sssPart(it) + dealHTML(it) + itemBody(it);
      h += '<p class="c-sig">板橋QOL 児玉ユースケ</p>';
      showPanel({ type: "item", id: it.id }, h);
      seenAdd(it.id);
      apInit();
    }
    function dkNavHTML(id) {
      var l = DK && DK.nav, i = l ? l.indexOf(id) : -1, u = isFd(byId[id]) ? "店" : "場所";
      function b(d, t, key) {
        var j = i + d, x = l[j] && byId[l[j]];
        return '<button type="button" class="c-sh-nv' + (d < 0 ? " is-prev" : "") + '" data-act="dknav" data-d="' + d + '"' + (x ? ' title="' + t + u + "（" + key + "キー）：" + esc(x.name) + '"' : " disabled") + ' aria-label="' + t + u + '">' + icon("chevron") + "</button>";
      }
      return i < 0 ? "" : '<span class="c-sh-nvs" role="group" aria-label="一覧の ' + (i + 1).toLocaleString("ja-JP") + "番目（全" + l.length.toLocaleString("ja-JP") + '）">' + b(-1, "前の", "←") + b(1, "次の", "→") + "</span>";
    }
    function dkGo(d) {
      var l = DK.nav, i = l ? l.indexOf(selId()) : -1, x = i < 0 ? "" : l[i + d];
      if (!x || !byId[x]) { return false; }
      select(x, { nav: true });
      var b = $('.c-sh-nv[data-d="' + d + '"]', sheet);
      if (b && !b.disabled) { try { b.focus({ preventScroll: true }); } catch (e) {} }
      return true;
    }
    // 場所の説明の全部
    function itemBody(it) {
      var h = "";
      h += detailHTML(it, "sheet");
      if (it.pin) {
        h += '<button type="button" class="c-sh-ring" data-act="ringhere" aria-pressed="' + (S.rings ? "true" : "false") + '">' + icon("walk") + "徒歩5〜20分の範囲を表示</button>" +
          '<button type="button" class="c-sh-ring" data-act="nrhere" data-id="' + esc(it.id) + '">' + icon("near") + "この近くのおすすめ</button>";
        var near = nearList(it);
        if (near.length) {
          h += '<div class="c-near"><p class="c-near-h">地図に出ている近くの場所（直線距離から出した目安）</p><ul>' + near.map(function (n) {
            return '<li><button type="button" data-act="select" data-id="' + n.it.id + '" style="--c:' + CATS[n.it.cat].color + '"><span class="c-near-dot"></span>' +
              '<span class="c-near-txt"><span class="c-near-name">' + esc(n.it.name) + '</span><span class="c-near-d">' + fmtDist(n.m) + "・徒歩" + walkMin(n.m) + "分" +
              (n.it.approx || it.approx ? "（位置はおおよそ）" : "") + "</span></span></button></li>";
          }).join("") + "</ul></div>";
        }
      }
      return h;
    }
    function viewAt(it) {
      if (!map || !it.pin) { return; }
      viewPoint(it.lat, it.lng, Math.max(map.getZoom(), 15));
    }
    function viewPoint(lat, lng, z) {
      var W = stage.clientWidth, H = stage.clientHeight, pd = mapPad();
      var xv = (pd.l + W - pd.r) / 2, yv = (pd.t + H - pd.b) / 2;
      var p = map.project([lat, lng], z).add([Math.round(W / 2 - xv), Math.round(H / 2 - yv)]);
      map.setView(map.unproject(p, z), z);
    }
    function select(id, opt) {
      id = idNow(id);
      var it = byId[id];
      if (!it) {
        if (X && !(opt && opt.retry)) {
          var o2 = { retry: true };
          for (var k0 in (opt || {})) { o2[k0] = opt[k0]; }
          ensureIds([id], function () { if (byId[id]) { select(id, o2); } });
        }
        return;
      }
      opt = opt || {};
      if (OS && !opt.osu) { OS.ret = null; }
      if (!it.pin) { openRow(it, true); return; }
      var ids = courseIds();
      var back = ids && ids.indexOf(id) !== -1 ? (S.panel.type === "item" ? S.back : S.panel) : null;
      var pk = S.panel && S.panel.type === "pick" ? S.panel : S.panel && S.panel.type === "item" && S.back && S.back.type === "pick" ? S.back : null;
      if (!back && pk && pk.ids.indexOf(id) !== -1) { back = pk; }
      if (!back && S.panel && S.panel.type === "mame") { back = { type: "mame", tab: S.panel.tab, k: S.panel.k, top: sheet.scrollTop }; }
      var hw = HD.on, dr = hw || !ready || !map ? null : !S.panel ? (opt.fromMap || opt.list ? { c: map.getCenter(), z: map.getZoom(), mv: false } : null) : S.panel.type === "item" ? DK.ret : null;
      if (!visSet[id] || (isHand() && atHome())) { HD.keep = true; showFor(it); HD.keep = false; }
      // 目的の一覧を出しているとき：場所を閉じたら、一覧に戻る
      if (thNow()) {
        if (S.panel && S.panel.type === "theme") { TH.v = { c: map.getCenter(), z: map.getZoom() }; }
        if (!back) { back = { type: "theme", top: S.panel && S.panel.type === "theme" ? sheet.scrollTop : S.back && S.back.type === "theme" ? S.back.top : 0, snap: S.back && S.back.type === "theme" ? S.back.snap : "" }; }
      }
      if (back && S.panel && S.panel.type !== "item") { back.top = sheet.scrollTop; back.snap = PS.up ? "half" : PS.snap; }
      S.back = back;
      // 横に広い画面：一覧から開いた場所は、一覧に戻らなくても、同じ並びの前と次へ進める
      if (!opt.nav) {
        var nv = !isWide() ? null : back && back.type === "theme" ? TH.row.map(function (x) { return x.o ? (x.o.it ? x.o.it.id : x.o.id) : ""; }).filter(function (i) { return byId[i]; }) : opt.list && !isHand() ? DK.ids : null;
        DK.nav = nv && nv.length > 1 && nv.indexOf(id) !== -1 ? nv : null;
      }
      openItem(it, opt.label);
      DK.ret = dr;
      if (!hw) { HD.ret = null; } // リンクから開いたときなど、近い3件を出していなかったとき：閉じたら、場所のまわりの3件にする
      pinClass(id, "is-sel", true);
      if (pinLayer) { pinLayer.redraw(); }
      viewAt(it);
      if (cards[id]) {
        cards[id].classList.add("is-sel");
        if (!opt.fromRail) { rail.scrollTo({ left: cards[id].offsetLeft - 12, behavior: "smooth" }); }
      }
      if (S.rings) { drawRings(); }
      if (T && T.step === 3) { setTimeout(function () { if (T && T.step === 3 && !sheet.hidden) { tutGo(4); } }, 350); }
    }
    function openHint(cs) {
      var list = cs.ids.map(function (id) { return byId[id]; }).filter(Boolean);
      showPanel({ type: "hint", key: cs.key }, headHTML("#e39b00", "walk", "周遊のヒント", cs.label) +
        '<p class="c-course-t">' + esc(cs.text) + '</p><div class="c-near"><p class="c-near-h">入っている場所</p><ul>' + list.map(function (it) {
          return '<li><button type="button" data-act="select" data-id="' + it.id + '" style="--c:' + CATS[it.cat].color + '"><span class="c-near-dot"></span><span class="c-near-name">' + esc(it.name) + "</span></button></li>";
        }).join("") + "</ul></div>" +
        '<button type="button" class="c-btn" data-act="adopt" data-ids="' + cs.ids.join(",") + '">' + icon("flag") + list.length + "か所を自分のコースに入れる</button>");
    }

    function openRow(it, scroll) {
      sbTownsOpen(true);
      var g0 = grpOf[gkey(it)];
      if (g0) {
        if (wardEl[g0.ward]) { wardBuild(g0.ward); wardEl[g0.ward].open = true; }
        buildRows(g0);
      }
      var r = rowEl[it.id];
      if (!r) { return; }
      if (scroll && root.classList.contains("is-app")) {
        if (S.panel) { closePanel(); }
        if (narrow()) { setSnap("full"); } else { pcOpen(true); }
      }
      if (r.hidden) { clearFilters(); }
      var g = r.closest(".c-grp");
      if (g && !g.open) { g.open = true; }
      var more = $(".c-row-more", r), btn = $(".c-row-btn", r);
      if (more.hidden) {
        more.innerHTML = detailHTML(it, "list");
        more.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        r.classList.add("is-open");
        paintFavs();
        paintWent();
      }
      if (scroll) {
        r.scrollIntoView({ behavior: "smooth", block: "start" });
        flash(r);
      }
    }
    function toggleRow(it) {
      var r = rowEl[it.id], more = $(".c-row-more", r);
      if (more.hidden) { openRow(it, false); return; }
      more.hidden = true;
      more.innerHTML = "";
      $(".c-row-btn", r).setAttribute("aria-expanded", "false");
      r.classList.remove("is-open");
    }

    function stopsOf(ids) { return ids.map(function (id) { return byId[id]; }).filter(function (it) { return it && it.pin; }); }
    function routePoints(stops, own) {
      var pts = [];
      if (own && S.startHere && pos) { pts.push({ lat: pos.lat, lng: pos.lng, me: true }); }
      return pts.concat(stops);
    }
    function legText(m) { return fmtDist(m) + "・徒歩" + walkMin(m) + "分"; }
    function gmapsLinks(stops, own) {
      var Q = (own && S.startHere ? ["me"] : []).concat(stops.map(function (s) { return s.approx ? encodeURIComponent(mapsQuery(s)) : s.lat + "," + s.lng; }));
      var links = [];
      if (!stops.length) { return links; }
      if (Q.length === 1) { Q = ["me"].concat(Q); }
      var shift = Q[0] === "me" ? 0 : 1;
      for (var i = 0; i < Q.length - 1; i += 10) {
        var seg = Q.slice(i, i + 11);
        var o = seg[0], d = seg[seg.length - 1], w = seg.slice(1, -1);
        links.push({
          url: "https://www.google.com/maps/dir/?api=1" + (o === "me" ? "" : "&origin=" + o) + "&destination=" + d +
            (w.length ? "&waypoints=" + w.join("%7C") : "") + "&travelmode=walking",
          label: (o === "me" ? "現在地" : (i + shift) + "か所目") + "から" + (i + seg.length - 1 + shift) + "か所目まで",
        });
      }
      return links;
    }
    // 閉店・閉館などで地図から外した場所は、コースからも外す（場所の目次が読めているときだけ）
    function favTidy(cb) {
      qIndex().then(function (Q) {
        var have = {}, n = favs.length;
        Q.q.forEach(function (e) { have[e[0]] = 1; });
        if (Q.q.length > 1000) { favs = favs.filter(function (id) { return byId[id] || have[id]; }); }
        if (favs.length !== n) {
          store.set(KEY.fav, favs);
          paintFavs();
          toast("閉店・閉館などで地図から外した" + (n - favs.length) + "か所を、コースから外しました");
        }
        cb();
      });
    }
    function openCourse(shared, refit, again) {
      var own = !shared;
      var ids = own ? favs : shared;
      if (X && !again && ids.some(function (id) { return !byId[id]; })) {
        ensureIds(ids, function () { if (own) { favTidy(function () { openCourse(shared, refit, true); }); } else { openCourse(shared, refit, true); } });
        return;
      }
      var keep = S.panel && S.panel.type === (own ? "course" : "shared") ? sheet.scrollTop : 0;
      var stops = stopsOf(ids);
      var nomap = ids.map(function (id) { return byId[id]; }).filter(function (it) { return it && !it.pin; });
      var h = headHTML(ink, "flag", own ? "保存した場所を順番に回る" : "共有されたコース", own ? "自分のコース" : "コースの見本");
      if (!own) {
        h += '<p class="c-shared">共有されたコースを表示しています。自分のコースに入れると、並べ替えや印刷ができます。</p>' +
          '<button type="button" class="c-btn" data-act="adopt" data-ids="' + ids.join(",") + '">' + icon("flag") + "自分のコースに入れる</button>";
      }
      var lost = ids.filter(function (id) { return !byId[id]; }).length;
      if (lost) { h += '<p class="c-note">' + lost + "か所は、いま読み込めませんでした。通信の状態を確かめて、もう一度開いてください。</p>"; }
      if (!ids.length) {
        h += '<p class="c-empty">まだ場所が入っていません。各スポットの「コースに入れる」を押すと、押した順に並び、地図に番号と道順の線が出ます。</p>';
        if (own && COURSES.length) {
          h += '<p class="c-filt-h">周遊のヒント</p><div class="c-filt-chips">' + COURSES.map(function (c) {
            return '<button type="button" class="c-chip is-course" data-act="hint" data-key="' + c.key + '" aria-pressed="false">' + icon("walk") + esc(c.label) + "</button>";
          }).join("") + "</div>";
        }
      }
      if (stops.length) {
        if (own) {
          h += '<button type="button" class="c-sh-ring c-start" data-act="start" aria-pressed="' + (S.startHere ? "true" : "false") + '">' + icon("locate") + "現在地から出発する</button>";
        }
        var pts = routePoints(stops, own), total = 0;
        h += '<ol class="c-route">';
        pts.forEach(function (p, i) {
          if (i > 0) {
            var m = meters(pts[i - 1], p);
            total += m;
            h += '<li class="c-leg">' + legText(m) + "</li>";
          }
          if (p.me) {
            h += '<li class="c-stop is-me"><span class="c-stop-n">' + icon("locate") + '</span><span class="c-stop-main"><span class="c-stop-name">現在地</span></span></li>';
            return;
          }
          var n = stops.indexOf(p) + 1;
          h += '<li class="c-stop"><span class="c-stop-n">' + n + '</span><span class="c-stop-main">' +
            '<button type="button" class="c-stop-name" data-act="select" data-id="' + p.id + '">' + esc(p.name) + "</button>" +
            (went[p.id] ? '<span class="c-stop-went">行った ' + md(went[p.id]) + "</span>" : "") + "</span>";
          if (own) {
            h += '<span class="c-stop-tools">' +
              '<button type="button" data-act="up" data-id="' + p.id + '" aria-label="' + esc(p.name) + 'を1つ前へ"' + (n === 1 ? " disabled" : "") + ">" + icon("up") + "</button>" +
              '<button type="button" data-act="down" data-id="' + p.id + '" aria-label="' + esc(p.name) + 'を1つ後ろへ"' + (n === stops.length ? " disabled" : "") + ">" + icon("down") + "</button>" +
              '<button type="button" data-act="unfav" data-id="' + p.id + '" aria-label="' + esc(p.name) + 'をコースから外す">' + icon("close") + "</button></span>";
          }
          h += "</li>";
        });
        h += "</ol>";
        if (pts.length > 1) {
          h += '<p class="c-route-total">合計 <b>' + fmtDist(total) + "</b>・徒歩 <b>" + walkMin(total) + "</b>分" +
            "<span>直線距離から出した目安です。実際の道のりは長くなります。</span></p>";
        }
        if (own && S.startHere && !pos) { h += '<p class="c-note">現在地を取得すると、出発地点に入ります。</p>'; }
        var links = gmapsLinks(stops, own);
        h += '<div class="c-route-go">' + links.map(function (l) {
          return '<a class="c-btn is-main" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + icon("route") +
            "Googleマップで道順を見る" + (links.length > 1 ? "（" + l.label + "）" : "") + "</a>";
        }).join("") + "</div>";
        h += '<p class="c-note">Googleマップは、1回の案内で経由地を9か所まで扱えます。スマホのブラウザで開くと、経由地が3か所までになることがあります。</p>';
      } else if (ids.length) {
        h += '<p class="c-empty">地図に位置がある場所を入れると、道順と距離が出ます。</p>';
      }
      if (own && ids.length) {
        h += '<div class="c-route-acts"><button type="button" class="c-btn" data-act="print">' + icon("print") + "おでかけメモを印刷</button>" +
          '<button type="button" class="c-btn" data-act="sharecourse">' + icon("share") + "コースを共有</button></div>" + qrBlock(ids, "同じコース");
      }
      if (nomap.length) {
        h += '<div class="c-near"><p class="c-near-h">地図に位置がないため、道順に入れていない場所</p><ul>' + nomap.map(function (it) {
          return '<li><button type="button" data-act="index" data-id="' + it.id + '" style="--c:' + CATS[it.cat].color + '"><span class="c-near-dot"></span><span class="c-near-name">' + esc(it.name) + "</span></button>" +
            (own ? '<button type="button" class="c-link" data-act="unfav" data-id="' + it.id + '">外す</button>' : "") + "</li>";
        }).join("") + "</ul></div>";
      }
      showPanel(own ? { type: "course" } : { type: "shared", ids: ids }, h);
      if (refit === false) { sheet.scrollTop = keep; } else { fitTo(routePoints(stops, own)); }
    }
    function refreshCourse() {
      if (S.panel && S.panel.type === "course") { openCourse(null, false); } else { drawCourse(); }
    }
    function drawCourse() {
      if (!map) { return; }
      courseLayer.clearLayers();
      pins.forEach(function (it) { paintPin(it.id); });
      var cp = coursePanel();
      if (!cp) { return; }
      var stops = stopsOf(courseIds());
      var line = routePoints(stops, cp.type === "course").map(function (p) { return [p.lat, p.lng]; });
      if (line.length > 1 && cp.type !== "cmp") {
        L.polyline(line, { color: "#fff", weight: 8, opacity: 0.85, lineCap: "round", lineJoin: "round", interactive: false }).addTo(courseLayer);
        L.polyline(line, { color: ink, weight: 4, opacity: 0.9, dashArray: "1 10", lineCap: "round", interactive: false }).addTo(courseLayer);
      }
      stops.forEach(function (it, i) {
        L.marker([it.lat, it.lng], {
          icon: L.divIcon({ className: "c-num", html: "<span>" + (i + 1) + "</span>", iconSize: [24, 24], iconAnchor: [-6, 30] }),
          interactive: false, keyboard: false, zIndexOffset: 2500,
        }).addTo(courseLayer);
      });
    }
    function toggleFav(id) {
      var i = favs.indexOf(id);
      if (i === -1) { favs.push(id); toast("コースに入れました（" + favs.length + "か所目）"); } else { favs.splice(i, 1); toast("コースから外しました"); }
      store.set(KEY.fav, favs);
      paintFavs();
      refreshCourse();
    }
    function moveFav(id, d) {
      var stopIds = stopsOf(favs).map(function (it) { return it.id; });
      var tgt = stopIds[stopIds.indexOf(id) + d];
      var i = favs.indexOf(id), j = favs.indexOf(tgt);
      if (i === -1 || !tgt) { return; }
      favs[i] = tgt;
      favs[j] = id;
      store.set(KEY.fav, favs);
      refreshCourse();
      var b = $('[data-act="' + (d < 0 ? "up" : "down") + '"][data-id="' + id + '"]', sheet);
      if (!b || b.disabled) { b = $('[data-act="select"][data-id="' + id + '"]', sheet); }
      if (b) { b.focus(); }
    }
    function paintFavs() {
      $$('[data-act="fav"]').forEach(function (b) {
        var on = favs.indexOf(b.getAttribute("data-id")) !== -1;
        b.setAttribute("aria-pressed", on ? "true" : "false");
        var t = $("span", b);
        if (t) { t.textContent = on ? "コースから外す" : "コースに入れる"; }
      });
      $(".c-stat-course").textContent = favs.length;
      $(".c-course-n", legend).textContent = favs.length;
    }

    function grpCount(g) { return { all: g.n, n: g.ids.filter(function (id) { return went[id]; }).length }; }
    function paintWent() {
      $$('[data-act="went"]').forEach(function (b) {
        var d = went[b.getAttribute("data-id")];
        b.setAttribute("aria-pressed", d ? "true" : "false");
        var t = $("span", b);
        if (t) { t.textContent = d ? "行った " + md(d) : "行った"; }
      });
      Object.keys(cards).forEach(function (id) { $(".c-card-went", cards[id]).hidden = !went[id]; });
      pins.forEach(function (it) { pinClass(it.id, "is-went", !!went[it.id]); });
      if (ixLive()) { Object.keys(rowEl).forEach(function (id) {
        var s = $(".c-row-went", rowEl[id]);
        var on = !!went[id];
        if (s.hidden === on) { s.hidden = !on; }
        if (on) { s.textContent = "行った " + md(went[id]); }
      });
      groups.forEach(function (g) {
        var el = grpEl[g.area], c;
        if (!el) { return; }
        c = grpCount(g);
        $(".c-grp-prog b", el).textContent = c.n;
        $(".c-grp-bar i", el).style.width = (c.all ? Math.round(c.n / c.all * 100) : 0) + "%";
        el.classList.toggle("is-done", c.all > 0 && c.n === c.all);
      }); } else { IX.dirty = true; }
      $(".c-stat-went").textContent = Object.keys(went).filter(function (id) { return X || byId[id]; }).length;
    }
    function toggleWent(id) {
      var it = byId[id];
      if (went[id]) {
        delete went[id];
        toast("「行った」の記録を外しました");
      } else {
        went[id] = today();
        var msg = "行った日を記録しました（" + md(went[id]) + "）";
        var g = groups.filter(function (x) { return x.area === gkey(it); })[0];
        if (g) {
          var c = grpCount(g);
          if (c.all > 1 && c.n === c.all) { msg = g.label + "の" + c.all + "か所をすべて回りました"; }
        }
        toast(msg);
      }
      store.set(KEY.went, went);
      paintWent();
      refreshCourse();
    }

    function setBase(kind, keep) {
      S.base = okBase(kind);
      if (keep !== false) { store.set(KEY.base, S.base); }
      if (map && S.base !== baseNow) { setBaseLayer(map, S.base); baseNow = S.base; }
      stage.setAttribute("data-base", S.base);
      $$('[data-act="base"]', baseMenu).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-base") === S.base ? "true" : "false"); });
      saveHash();
    }
    function menu(el, on) {
      if (!el || el === baseMenu) { return; }
      el.hidden = !on;
      var btn = el === legend ? $(".c-filterbtn", topBar) : el === trMenu ? $('[data-act="trmenu"]') : $('[data-act="basemenu"]');
      if (btn) { btn.setAttribute("aria-expanded", on ? "true" : "false"); }
    }

    var trMenu = $(".c-trmenu");
    var TR = null, trBusy = false, trWait = [], TR_KEYS = ["l", "s", "b"], ST_ZOOM = 14, BUS_ZOOM = 15, LBL_ZOOM = 15;
    var trOn = store.get(KEY.tr, {});
    if (!trOn || typeof trOn !== "object" || Array.isArray(trOn)) { trOn = {}; }
    TR_KEYS.forEach(function (k) { if (typeof trOn[k] !== "boolean") { trOn[k] = true; } });
    if (typeof trOn.w !== "boolean") { trOn.w = true; }
    if (typeof trOn.wf !== "boolean") { trOn.wf = true; }
    if (typeof trOn.bl !== "boolean") { trOn.bl = true; }
    if (typeof trOn.lm !== "boolean") { trOn.lm = true; }
    var trLineU = null, trLineO = null, trSt = [], trBus = [], trStG = null, trBusG = null, trLblG = null, trAttr = false;
    var trLR = null, trLR2 = null, trPtR = null, trGot = { r: {}, b: {} }, trTB = {}, trFailAt = 0, trSoon = 0;
    // スマホ・タブレット版は、駅・バス停・バスの路線・トイレとWi-Fiを、PC版より拡大してから出す
    function wcZoom() { return isHand() ? 17 : SN.on ? SN_Z : ST_ZOOM; }
    function stZoom() { return isHand() ? 15 : SN.on ? SN_Z : ST_ZOOM; }
    function busZoom() { return isHand() ? 17 : BUS_ZOOM; }
    function blZoom() { return isHand() ? 17 : BL_ZOOM; }
    function trAny() { return TR_KEYS.some(function (k) { return !!trOn[k]; }); }
    function trLL(y, x) { return L.latLng((TR.o[0] + y) / 1e5, (TR.o[1] + x) / 1e5); }
    function trLoad(done) {
      if (TR) { done(); return; }
      if (!map) { return; }
      trWait.push(done);
      if (trBusy) { return; }
      trBusy = true;
      fetch(BASE + "tr/i.json").then(function (r) { if (!r.ok) { throw new Error("tr"); } return r.json(); }).then(function (j) {
        TR = j;
        trBusy = false;
        trBuild();
        var w = trWait;
        trWait = [];
        w.forEach(function (f) { f(); });
      }, function () { trBusy = false; trWait = []; toast("鉄道とバス停のデータを読み込めませんでした"); });
    }
    function trBuild() {
      ["itbxTrL", "itbxTrL2", "itbxTrP", "itbxTrT"].forEach(function (name, k) {
        var pane = map.createPane(name);
        pane.style.zIndex = [350, 351, 450, 460][k];
        if (k !== 2) { pane.style.pointerEvents = "none"; }
      });
      trLR = L.canvas({ pane: "itbxTrL", padding: 0.5 });
      trLR2 = L.canvas({ pane: "itbxTrL2", padding: 0.5 });
      trPtR = L.canvas({ pane: "itbxTrP", padding: 0.3, tolerance: 5 });
      trLineU = L.layerGroup();
      trLineO = L.layerGroup();
      trStG = L.layerGroup().addTo(map);
      trBusG = L.layerGroup().addTo(map);
      trLblG = L.layerGroup().addTo(map);
      map.on("moveend", trSync);
      map.on("resize", trAttrH);
    }
    // 区画（"行_列"）の範囲
    function trBox(kind, k) {
      var id = kind + k;
      if (!trTB[id]) {
        var p = k.split("_"), r = Number(p[0]), c = Number(p[1]), o = TR.o, sz = kind === "r" ? TR.rt : TR.bt;
        trTB[id] = L.latLngBounds([(o[0] + r * sz[0]) / 1e5, (o[1] + c * sz[1]) / 1e5], [(o[0] + (r + 1) * sz[0]) / 1e5, (o[1] + (c + 1) * sz[1]) / 1e5]);
      }
      return trTB[id];
    }
    // 映っている範囲に掛かる区画のうち、まだ読んでいないものを読む
    function trNeed(kind, b) {
      (kind === "r" ? TR.r : TR.b).forEach(function (k) {
        if (!trGot[kind][k] && trBox(kind, k).intersects(b)) { trGet(kind, k); }
      });
    }
    function trGet(kind, k) {
      trGot[kind][k] = 1;
      fetch(BASE + "tr/" + kind + "/" + k + ".json").then(function (r) { if (!r.ok) { throw new Error("tr"); } return r.json(); }).then(function (j) {
        if (kind === "r") { trAddR(j); } else { trAddB(j); }
        if (!trSoon) { trSoon = setTimeout(function () { trSoon = 0; trSync(); }, 60); }
      }, function () {
        delete trGot[kind][k];
        if (Date.now() - trFailAt > 15000) { trFailAt = Date.now(); toast("鉄道とバス停のデータの一部を読み込めませんでした"); }
      });
    }
    function trAddR(j) {
      (j.g || []).forEach(function (a) {
        var ln = TR.L[a[0]], y = a[1], x = a[2], ll = [trLL(y, x)];
        for (var i = 3; i < a.length; i += 2) { y += a[i]; x += a[i + 1]; ll.push(trLL(y, x)); }
        trLineU.addLayer(L.polyline(ll, { renderer: trLR, color: "#ffffff", weight: 6.5, opacity: 0.8, interactive: false, lineCap: "round", lineJoin: "round" }));
        trLineO.addLayer(L.polyline(ll, { renderer: trLR2, color: ln[1], weight: 3.5, opacity: 1, interactive: false, dashArray: ln[2] ? "8 6" : null, lineCap: ln[2] ? "butt" : "round", lineJoin: "round" }));
      });
      (j.s || []).forEach(function (s) {
        var o = { ll: trLL(s[1], s[2]), m: null, lb: null };
        o.mk = function (key) {
          if (key === "lb") {
            return L.marker(o.ll, { pane: "itbxTrT", interactive: false, keyboard: false,
              icon: L.divIcon({ className: "c-tr-lbl", html: "<span>" + esc(s[0]) + "</span>", iconSize: [0, 0] }) });
          }
          var names = [];
          s[3].forEach(function (k) { var n = TR.L[k] ? TR.L[k][0] : ""; if (n && names.indexOf(n) === -1) { names.push(n); } });
          var m = L.circleMarker(o.ll, { renderer: trPtR, radius: 6, color: "#1f2a24", weight: 2.5, fillColor: "#ffffff", fillOpacity: 1, bubblingMouseEvents: false });
          m.bindTooltip("<b>" + esc(s[0]) + (s[4] ? "停留場" : "駅") + "</b><br>" + esc(names.join("、")), { direction: "top", offset: [0, -7], className: "c-tr-tip" });
          return m;
        };
        trSt.push(o);
      });
    }
    function trAddB(j) {
      (j.b || []).forEach(function (s) {
        var o = { ll: trLL(s[1], s[2]), m: null };
        o.mk = function () {
          var ops = (s[3] || []).map(function (k) { return TR.bo[k]; }), rts = s[4] || [], key = s[1] + "," + s[2];
          var m = L.circleMarker(o.ll, { renderer: trPtR, radius: 4.5, color: "#ffffff", weight: 1.5, fillColor: "#c2410c", fillOpacity: 1, bubblingMouseEvents: false });
          var tip = "<b>" + esc(s[0]) + "</b>（バス停）" + (ops.length ? "<br>" + esc(ops.join("、")) : "") +
            (rts.length ? '<br><span class="c-tr-rts">' + esc(rts.join("、")) + (s[5] ? "ほか" + s[5] + "系統" : "") + "</span>" : "");
          busMarkEv(m, o.ll, tip, key, s[0]);
          return m;
        };
        trBus.push(o);
      });
    }
    function trPut(list, key, on, b, group) {
      list.forEach(function (o) {
        var want = on && b.contains(o.ll), m = o[key];
        if (want) {
          if (!m) { m = o[key] = o.mk(key); }
          if (!group.hasLayer(m)) { group.addLayer(m); }
        } else if (m && group.hasLayer(m)) {
          group.removeLayer(m);
        }
      });
    }
    function trSync() {
      if (!TR || !map) { return; }
      var z = map.getZoom(), view = map.getBounds(), b = view.pad(0.3);
      var ln = !!trOn.l, st = !!trOn.s && z >= stZoom(), bus = !!trOn.b && z >= busZoom();
      if (ln || st) { trNeed("r", b); }
      if (bus) { trNeed("b", b); }
      [trLineU, trLineO].forEach(function (g) {
        if (ln && !map.hasLayer(g)) { g.addTo(map); }
        if (!ln && map.hasLayer(g)) { map.removeLayer(g); }
      });
      trPut(trSt, "m", st, b, trStG);
      trPut(trSt, "lb", st && z >= LBL_ZOOM, b, trLblG);
      trPut(trBus, "m", bus, b, trBusG);
      if (!bus && busTipKey && busTipKey.charAt(0) !== "n") { busTipOff(); }
      map.getPane("itbxTrP").style.pointerEvents = st || bus ? "" : "none";
      var any = trAny();
      if (any !== trAttr) {
        if (any) { map.attributionControl.addAttribution(TR.src); } else { map.attributionControl.removeAttribution(TR.src); }
        trAttr = any;
        trAttrH();
      }
    }
    // バスの路線・公衆トイレ・無料Wi-Fiの出典。2つ以上出しているときは1つの文にまとめて、地図をふさぐ行数を減らす（全部の出典は「地図の表示」の中に書いてある）
    var credNow = "";
    function credSet() {
      var a = [[blAttrOn, "バスの路線（東京都交通局ほか）", blAttr], [wcAttrOn, "公衆トイレ", wcAttr], [wfAttrOn, "無料Wi-Fi", wfAttr]].filter(function (x) { return x[0]; }),
        t = !a.length ? "" : a.length === 1 ? a[0][2] : a.map(function (x) { return x[1]; }).join("・") + "：出典は「地図の表示」の中";
      if (t !== credNow) {
        if (credNow) { map.attributionControl.removeAttribution(credNow); }
        if (t) { map.attributionControl.addAttribution(t); }
        credNow = t;
      }
      trAttrH();
    }
    function trAttrH() {
      var ac = map.attributionControl && map.attributionControl.getContainer(), h = ac ? ac.offsetHeight : 0;
      stage.style.setProperty("--attrh", (h > 18 ? h : 14) + "px");
    }
    function trPaint() {
      $$('[data-act="tr"]', trMenu || root).forEach(function (b) { b.setAttribute("aria-pressed", trOn[b.getAttribute("data-k")] ? "true" : "false"); });
      var btn = $('[data-act="trmenu"]');
      if (btn) { btn.classList.toggle("is-on", trAny() || !!trOn.w || !!trOn.wf || !!trOn.bl || !!trOn.lm); }
    }
    function trToggle(k) {
      trOn[k] = !trOn[k];
      store.set(KEY.tr, trOn);
      trPaint();
      if (k === "lm") {
        if (trOn.lm && LM.d === 3) { LM.d = 0; }
        lmLoad();
        lmFresh();
        return;
      }
      if (k === "w") {
        wcSync();
        if (trOn.w && map && map.getZoom() < wcZoom()) { toast("公衆トイレは、地図を拡大すると表示されます"); }
        return;
      }
      if (k === "wf") {
        wfSync();
        if (trOn.wf && map && map.getZoom() < wcZoom()) { toast("無料Wi-Fiは、地図を拡大すると表示されます"); }
        return;
      }
      if (k === "bl") {
        if (!trOn.bl) { blSelOff(); }
        blSync();
        if (trOn.bl && map && map.getZoom() < blZoom()) { toast("バスの路線は、地図を拡大すると表示されます"); }
        return;
      }
      if (k === "b") { blSync(); }
      if (!trOn[k]) { trSync(); return; }
      trLoad(function () {
        trSync();
        var z = map.getZoom();
        if (k === "s" && z < stZoom()) { toast("駅は、地図を拡大すると表示されます"); }
        if (k === "b" && z < busZoom()) { toast("バス停は、地図をさらに拡大すると表示されます"); }
      });
    }

    // ---- バスの路線：都営バスなどのGTFS（bl/）。停留所から次の停留所までの線を、地図を拡大したときに出す ----
    // bl/i.json：{o, bt, t:[区画], src:[[名前, 提供者, ライセンス, 出典ページ]], R:[[src, 系統名, 色]], P:[系統パターンごとの R],
    //             B:[系統パターンごとに 南, 西, 北, 東（線の範囲）], E:[系統パターンごとに 始発, 終着（N の番号）], N:[停留所の名前]}
    // bl/t/<区画>.json：{s:[[線の番号, 系統パターンの数, p..., y0, x0, dy, dx, ...]], d:[直線で結んだ線（同じ形）], b:[[y, x, p...]], n:[[名前, y, x, p...]]}
    // 線は停留所ごとに1点で始め・終えるので、区画をまたいでもつながる。点線にはせず、どの線も同じ実線で引く
    var BL = null, blBusy = false, blFailAt = 0, blGot = {}, blTB = {}, blSeg = {}, blStop = {}, blExtra = [], blSoon = 0;
    var blGU = null, blG = null, blHiG = null, blExG = null, blRU = null, blR = null, blHiR = null, blPtR = null;
    var blAttr = "", blAttrOn = false, blHiKey = null, blHiSet = null, blSel = null, BL_ZOOM = 14, BL_COLOR = "#c2410c";
    function blLL(y, x) { return L.latLng((BL.o[0] + y) / 1e5, (BL.o[1] + x) / 1e5); }
    function blLoad() {
      if (BL || blBusy || !map || Date.now() - blFailAt < 20000) { return; }
      blBusy = true;
      fetch(BASE + "bl/i.json").then(function (r) { if (!r.ok) { throw new Error("bl"); } return r.json(); }).then(function (j) {
        BL = j;
        blBusy = false;
        // 線の白い縁 → 線 → 太くした線 の順に重ねる（区画ごとに足しても、縁が線の上に来ないように、縁と線で別の層にする）
        ["itbxBlU", "itbxBl", "itbxBlH", "itbxBlP"].forEach(function (name, k) {
          var pane = map.createPane(name);
          pane.style.zIndex = [346, 347, 352, 449][k];
          pane.style.pointerEvents = "none";
        });
        blRU = L.canvas({ pane: "itbxBlU", padding: 0.5 });
        blR = L.canvas({ pane: "itbxBl", padding: 0.5 });
        blHiR = L.canvas({ pane: "itbxBlH", padding: 0.5 });
        blPtR = L.canvas({ pane: "itbxBlP", padding: 0.3, tolerance: 5 });
        blGU = L.layerGroup();
        blG = L.layerGroup();
        blHiG = L.layerGroup();
        blExG = L.layerGroup().addTo(map);
        var names = [];
        (j.src || []).forEach(function (s) { if (names.indexOf(s[1]) === -1) { names.push(s[1]); } });
        // 地図の右下は短く（全部の出典は「地図の表示」のメニューに書く）
        blAttr = "バスの路線：" + esc(names[0] || "") + (names.length > 1 ? "ほか" : "");
        var el = $(".c-bl-src", trMenu || root);
        if (el) { el.innerHTML = blSrcHtml(); el.hidden = false; }
        blSync();
      }, function () { blBusy = false; blFailAt = Date.now(); });
    }
    function blBox(k) {
      if (!blTB[k]) {
        var p = k.split("_"), r = Number(p[0]), c = Number(p[1]), o = BL.o, sz = BL.bt;
        blTB[k] = L.latLngBounds([(o[0] + r * sz[0]) / 1e5, (o[1] + c * sz[1]) / 1e5], [(o[0] + (r + 1) * sz[0]) / 1e5, (o[1] + (c + 1) * sz[1]) / 1e5]);
      }
      return blTB[k];
    }
    function blNeed(b) {
      (BL.t || []).forEach(function (k) {
        if (!blGot[k] && blBox(k).intersects(b)) { blGet(k); }
      });
    }
    function blGet(k) {
      blGot[k] = 1;
      fetch(BASE + "bl/t/" + k + ".json").then(function (r) { if (!r.ok) { throw new Error("bl"); } return r.json(); }).then(function (j) {
        blAdd(j);
        if (!blSoon) { blSoon = setTimeout(function () { blSoon = 0; blSync(); }, 60); }
      }, function () {
        delete blGot[k];
        if (Date.now() - blFailAt > 15000) { blFailAt = Date.now(); toast("バスの路線のデータの一部を読み込めませんでした"); }
      });
    }
    // 線を重ねる（白い縁と線）
    function blDraw(g, R1, R2, multi, w) {
      if (!multi.length) { return; }
      g[0].addLayer(L.polyline(multi, { renderer: R1, color: "#ffffff", weight: w[0], opacity: w[2], interactive: false, lineCap: "round", lineJoin: "round" }));
      g[1].addLayer(L.polyline(multi, { renderer: R2, color: BL_COLOR, weight: w[1], opacity: w[3], interactive: false, lineCap: "round", lineJoin: "round" }));
    }
    function blAdd(j) {
      var multi = [];
      ["s", "d"].forEach(function (kind) {
        (j[kind] || []).forEach(function (a) {
          if (blSeg[a[0]]) { return; }
          var n = a[1], y = a[2 + n], x = a[3 + n], ll = [blLL(y, x)];
          for (var i = 4 + n; i < a.length; i += 2) { y += a[i]; x += a[i + 1]; ll.push(blLL(y, x)); }
          blSeg[a[0]] = { p: a.slice(2, 2 + n), ll: ll, bb: L.latLngBounds(ll) };
          multi.push(ll);
        });
      });
      blDraw([blGU, blG], blRU, blR, multi, [4.5, 2.2, 0.6, 0.85]);
      (j.b || []).forEach(function (a) {
        var key = a[0] + "," + a[1], cur = blStop[key] || (blStop[key] = []);
        a.slice(2).forEach(function (p) { if (cur.indexOf(p) === -1) { cur.push(p); } });
      });
      (j.n || []).forEach(function (a) {
        var key = "n" + a[1] + "," + a[2];
        if (blStop[key]) { return; }
        blStop[key] = a.slice(3);
        var o = { ll: blLL(a[1], a[2]), m: null };
        o.mk = function () {
          var m = L.circleMarker(o.ll, { renderer: blPtR, radius: 4.5, color: "#ffffff", weight: 1.5, fillColor: BL_COLOR, fillOpacity: 1, bubblingMouseEvents: false });
          busMarkEv(m, o.ll, function () { return blExHtml(a[0], blStop[key]); }, key, a[0]);
          return m;
        };
        blExtra.push(o);
      });
      if (blHiSet) { blHiDraw(); }
    }
    // 系統パターンの、事業者（データの名前）と系統名
    function blOps(ps) {
      var out = [];
      ps.forEach(function (p) {
        var r = BL.R[BL.P[p]], s = r && BL.src[r[0]];
        if (s && out.indexOf(s[0]) === -1) { out.push(s[0]); }
      });
      return out;
    }
    function blRts(ps) {
      var out = [];
      ps.forEach(function (p) { var r = BL.R[BL.P[p]]; if (r && out.indexOf(r[1]) === -1) { out.push(r[1]); } });
      return out;
    }
    function blExHtml(name, ps) {
      var ops = blOps(ps), rts = blRts(ps);
      return "<b>" + esc(name) + "</b>（バス停）" + (ops.length ? "<br>" + esc(ops.join("、")) : "") +
        (rts.length ? '<br><span class="c-tr-rts">' + esc(rts.slice(0, 12).join("、")) + (rts.length > 12 ? "ほか" + (rts.length - 12) + "系統" : "") + "</span>" : "");
    }
    function blTipAdd(key, name) {
      var ps = BL && trOn.bl && map && map.hasLayer(blG) ? blStop[key] : null;
      if (!ps || !ps.length) { return ""; }
      return '<br><span class="c-tr-bl">太い線：' + esc(name) + "に止まる" + esc(blOps(ps).join("・")) + "の路線</span>";
    }
    // バス停の吹き出し：指で押したときは、地図のほかの所かほかのバス停を押すまで出しておき、そのあいだ止まる系統の線を太くする
    // （印に結びつけた吹き出しは、指を離したときに消えることがあるため、地図に出す）。PCはマウスを乗せているあいだだけ
    var busTipNow = null, busTipKey = null, busTipBl = false;
    function busTipOff() {
      if (busTipNow) { map.closeTooltip(busTipNow); busTipNow = null; }
      if (busTipKey) { blHiOff(busTipKey); busTipKey = null; }
      busTipBl = false;
    }
    function busTip(ll, base, key, name) {
      busTipOff();
      if (blSel) { blSelOff(); }
      var add = blTipAdd(key, name);
      busTipNow = L.tooltip({ direction: "top", offset: [0, -6], className: "c-tr-tip", opacity: 0.95 }).setLatLng(ll).setContent(base + add);
      map.openTooltip(busTipNow);
      busTipKey = key;
      busTipBl = !!add;
      if (add) { blHi(key); }
    }
    function busMarkEv(m, ll, tip, key, name) {
      function open() { busTip(ll, typeof tip === "function" ? tip() : tip, key, name); }
      // 経路の出発・到着を地図で選んでいるときは、押したバス停を選ぶ
      m.on("click", function () { if (RT.pick) { rtPickEnd(ll, name + "（バス停）"); } else { open(); } });
      m.on("mouseover", function () { if (!wcTouch && !RT.pick) { open(); } });
      m.on("mouseout", function () { if (!wcTouch && busTipKey === key) { busTipOff(); } });
    }
    function blHi(key) {
      var ps = blStop[key];
      if (!ps || !ps.length || !blHiG) { return; }
      blHiKey = key;
      blHiSet = {};
      ps.forEach(function (p) { blHiSet[p] = 1; });
      blHiDraw();
    }
    function blHiOff(key) {
      if (blHiKey !== key) { return; }
      blHiKey = null;
      blHiSet = null;
      if (blHiG) { blHiG.clearLayers(); }
    }
    function blHiDraw() {
      blHiG.clearLayers();
      if (!blHiSet) { return; }
      var multi = [];
      Object.keys(blSeg).forEach(function (id) {
        var s = blSeg[id];
        for (var i = 0; i < s.p.length; i++) { if (blHiSet[s.p[i]]) { multi.push(s.ll); return; } }
      });
      blDraw([blHiG, blHiG], blHiR, blHiR, multi, [8, 4.5, 0.9, 1]);
    }
    // ---- 線を押したとき：押した線（重なって見える線も）を通る系統を全部、始発から終着まで太く出し、全部が入るまで地図を引く ----
    function blPatBox(p) {
      var B = BL.B, o = BL.o, i = p * 4;
      if (!B || B.length < i + 4 || !(B[i] || B[i + 1] || B[i + 2] || B[i + 3])) { return null; }
      return [[(o[0] + B[i]) / 1e5, (o[1] + B[i + 1]) / 1e5], [(o[0] + B[i + 2]) / 1e5, (o[1] + B[i + 3]) / 1e5]];
    }
    // 押した所の下にある線（指は16px、マウスは10pxまで）。いちばん近い線と、そこから4px以内に重なって見える線を全部返す
    // 地図を引いて線を消しているあいだは、出している系統の線だけ
    function blHitSegs(e) {
      var tol = wcTouch ? 16 : 10, cp = e.containerPoint, all = map.hasLayer(blG), hits = [], dmin = Infinity;
      var box = L.latLngBounds(map.containerPointToLatLng(cp.subtract([tol, tol])), map.containerPointToLatLng(cp.add([tol, tol])));
      Object.keys(blSeg).forEach(function (id) {
        var s = blSeg[id];
        if (!s.bb.intersects(box)) { return; }
        if (!all && !(blHiKey === "sel" && s.p.some(function (p) { return blHiSet[p]; }))) { return; }
        var prev = null, best = Infinity;
        for (var i = 0; i < s.ll.length; i++) {
          var q = map.latLngToContainerPoint(s.ll[i]);
          if (prev) { best = Math.min(best, L.LineUtil.pointToSegmentDistance(cp, prev, q)); }
          prev = q;
        }
        if (best <= tol) { hits.push({ d: best, s: s }); dmin = Math.min(dmin, best); }
      });
      return hits.filter(function (h) { return h.d <= dmin + 4; }).map(function (h) { return h.s; });
    }
    function blSelect(segs) {
      var rs = {}, rl = [], ps = {}, box = null, far = {};
      segs.forEach(function (seg) { seg.p.forEach(function (p) { var r = BL.P[p]; if (!rs[r]) { rs[r] = 1; rl.push(r); } }); });
      BL.P.forEach(function (r, p) {
        if (!rs[r]) { return; }
        ps[p] = 1;
        var b = blPatBox(p);
        if (!b) { return; }
        box = box ? [[Math.min(box[0][0], b[0][0]), Math.min(box[0][1], b[0][1])], [Math.max(box[1][0], b[1][0]), Math.max(box[1][1], b[1][1])]] : b;
        // 系統ごとに、いちばん長い系統パターンの始発・終着を案内に使う
        var sz = (b[1][0] - b[0][0]) + (b[1][1] - b[0][1]);
        if (!far[r] || sz > far[r].sz) { far[r] = { sz: sz, p: p }; }
      });
      if (!box) { return; }
      if (busTipKey) { busTipOff(); }
      var bounds = L.latLngBounds(box);
      blSel = { b: bounds };
      blHiKey = "sel";
      blHiSet = ps;
      blNeed(bounds.pad(0.05));
      blSync();
      blHiDraw();
      var pd = mapPad();
      map.flyToBounds(bounds, { paddingTopLeft: [pd.l + 16, pd.t + 16], paddingBottomRight: [pd.r + 16, pd.b + 16], duration: 0.8 });
      var name = function (r) { return BL.R[r][1]; };
      if (rl.length === 1) {
        var f = far[rl[0]], N = BL.N || [], E = BL.E || [];
        var a = f && N[E[f.p * 2]], z = f && N[E[f.p * 2 + 1]];
        toast(name(rl[0]) + (a && z ? "：" + (a === z ? a + "発着" : a + "〜" + z) : "の始発〜終着"));
      } else {
        toast(rl.slice(0, 3).map(name).join("・") + (rl.length > 3 ? "ほか（" + rl.length + "系統）" : "") + "の始発〜終着");
      }
    }
    function blSelOff() {
      if (!blSel) { return; }
      blSel = null;
      if (blHiKey === "sel") { blHiKey = null; blHiSet = null; if (blHiG) { blHiG.clearLayers(); } }
      blSync();
    }
    function blMapClick(e) {
      if (RT.pick) { return; }
      if (busTipKey) { busTipOff(); }
      if (!BL || !trOn.bl || !blG || (!map.hasLayer(blG) && !blSel)) { return; }
      var segs = blHitSegs(e);
      if (segs.length) { blSelect(segs); } else { blSelOff(); }
    }
    // 出典：配っている所（公共交通オープンデータセンター・GTFSデータリポジトリ）とライセンスごとにまとめ、同じ提供者の路線は「」を続ける
    function blSrcHtml() {
      var LIC = { "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/deed.ja", "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/deed.ja" };
      var groups = [], gix = {}, odpt = false;
      (BL.src || []).forEach(function (s) {
        var page = s[3] || "", via = /odpt\.org/.test(page) ? "公共交通オープンデータセンター" : /gtfs-data\.jp/.test(page) ? "GTFSデータリポジトリ" : "";
        if (via === "公共交通オープンデータセンター") { odpt = true; }
        var gk = via + "|" + (s[2] || "");
        if (!gix[gk]) { gix[gk] = { via: via, page: page, lic: s[2] || "", orgs: [], by: {} }; groups.push(gix[gk]); }
        var g = gix[gk];
        if (!g.by[s[1]]) { g.by[s[1]] = []; g.orgs.push(s[1]); }
        if (s[0] !== s[1] && g.by[s[1]].indexOf(s[0]) === -1) { g.by[s[1]].push(s[0]); }
      });
      var d = /^(\d{4})(\d\d)(\d\d)$/.exec(BL.made || "");
      return "バスの路線：" + groups.map(function (g) {
        var who = g.orgs.map(function (o) { return esc(o) + g.by[o].map(function (l) { return "「" + esc(l) + "」"; }).join(""); }).join("・");
        var lic = g.lic ? (LIC[g.lic] ? '<a href="' + LIC[g.lic] + '" target="_blank" rel="noopener">' + esc(g.lic) + "</a>" : esc(g.lic)) : "";
        var via = g.via ? '<a href="' + esc(g.page) + '" target="_blank" rel="noopener">' + g.via + "</a>" : "";
        return who + (via || lic ? "（" + [via, lic].filter(Boolean).join("、") + "）" : "");
      }).join("、") + "のGTFSを加工して作成" + (d ? "（" + d[1] + "年" + Number(d[2]) + "月" + Number(d[3]) + "日時点）" : "") +
        "。停留所から次の停留所までを、データにある経路の形で結んでいます。形のデータがない区間は、停留所どうしを直線で結んでいます。正確・完全とは限りません。" +
        "この地図の表示内容について、" + (odpt ? "交通事業者・" : "") + "提供元へ問い合わせないでください。" +
        "国際興業バス・東武バス・西武バスなど、自由に使える形でデータを公開していない事業者の路線は出していません。";
    }
    function blSync() {
      if (!map) { return; }
      var z = map.getZoom(), on = !!trOn.bl && z >= blZoom(), sel = !!trOn.bl && !!blSel;
      if (!BL) { if (on) { blLoad(); } return; }
      var b = map.getBounds().pad(0.3);
      if (on) { blNeed(b); }
      if (sel) { blNeed(blSel.b.pad(0.05)); }
      // 線を押して出した系統は、地図を引いて（ズーム14より下で）ほかの線を消しても出しておく
      [blGU, blG, blHiG].forEach(function (g, k) {
        var show = k === 2 ? on || sel : on;
        if (show && !map.hasLayer(g)) { g.addTo(map); }
        if (!show && map.hasLayer(g)) { map.removeLayer(g); }
      });
      var ex = on && !!trOn.b && z >= busZoom();
      trPut(blExtra, "m", ex, b, blExG);
      if (busTipKey && ((!on && busTipBl) || (!ex && busTipKey.charAt(0) === "n"))) { busTipOff(); }
      map.getPane("itbxBlP").style.pointerEvents = ex ? "" : "none";
      if ((on || sel) !== blAttrOn) {
        blAttrOn = on || sel;
        credSet();
      }
    }
    if (map) {
      map.on("moveend", blSync);
      map.on("click", blMapClick);
      setTimeout(blSync, 250);
    }

    // ---- 公衆トイレ：区・市のオープンデータ（toilet.json）。どの地図でも、拡大したときに小さな灰色の印で出す ----
    var WC = null, wcBusy = false, wcFailAt = 0, wcG = null, wcList = [], wcAttr = "", wcAttrOn = false, wcTipNow = null, wcTouch = false;
    var WC_AREAS = ["板橋区", "練馬区", "北区", "豊島区", "千代田区", "中央区", "港区", "新宿区", "文京区", "台東区", "墨田区", "江東区",
      "品川区", "目黒区", "大田区", "世田谷区", "渋谷区", "中野区", "杉並区", "荒川区", "足立区", "葛飾区", "江戸川区", "和光市", "戸田市", "朝霞市"];
    var WC_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="7.3" cy="4.6" r="2.3"/><rect x="5" y="8" width="4.6" height="12.6" rx="1.6"/><circle cx="16.7" cy="4.6" r="2.3"/><path d="M16.7 7.8L20.6 16h-2.2v4.6H15V16h-2.2z"/></svg>';
    function wcLoad() {
      if (WC || wcBusy || !map || Date.now() - wcFailAt < 20000) { return; }
      wcBusy = true;
      fetch(BASE + "toilet.json").then(function (r) { if (!r.ok) { throw new Error("wc"); } return r.json(); }).then(function (j) {
        WC = j;
        wcBusy = false;
        map.createPane("itbxWc").style.zIndex = 455;
        map.createPane("itbxWcP").style.zIndex = 595;
        wcG = L.layerGroup().addTo(map);
        wcList = (j.p || []).map(function (p) {
          var o = { ll: L.latLng(p[0] / 1e5, p[1] / 1e5), m: null };
          o.mk = function () { return wcMk(p, o.ll); };
          return o;
        });
        var names = [];
        (j.src || []).forEach(function (s) { if (names.indexOf(s[0]) === -1) { names.push(s[0]); } });
        // 区・市が多いときは、地図の下の出典を短くする（区・市ごとの出典は「地図の表示」の中に全部書く）
        wcAttr = "公衆トイレ：" + (names.length > 7 ? "各区・市のオープンデータ（出典は「地図の表示」の中）" : esc(names.join("・")));
        var el = $(".c-wc-src", trMenu || root);
        if (el) { el.innerHTML = wcSrcHtml(names); el.hidden = false; }
        wcSync();
      }, function () { wcBusy = false; wcFailAt = Date.now(); });
    }
    function wcHtml(p) {
      var nm = p[2], fl = p[3], eq = [];
      if (fl & 1) { eq.push("車いす用"); }
      if (fl & 2) { eq.push("乳幼児用の設備"); }
      if (fl & 4) { eq.push("オストメイト対応"); }
      return "<b>" + esc(nm) + "</b>" + (/トイレ|便所/.test(nm) ? "" : "のトイレ") +
        (p[6] ? '<br><span class="c-tr-rts">' + esc(p[6]) + "</span>" : "") +
        (eq.length ? "<br>" + esc(eq.join("・")) : "") + (p[4] ? "<br>使える時間 " + esc(p[4]) : "") + (fl & 8 ? '<br><span class="c-tr-rts">位置はおおよそ（番地まで）</span>' : "");
    }
    // 名前の吹き出し：指で押したときは、地図のほかの所を押すまで出しておく（印に結びつけると、指を離したときに消えることがあるため）
    function wcTipOff() { if (wcTipNow) { map.closeTooltip(wcTipNow); wcTipNow = null; } }
    function wcTip(p, ll) {
      wcTipOff();
      wfTipOff();
      wcTipNow = L.tooltip({ direction: "top", offset: p[7] ? [-15, 6] : [0, -9], className: "c-tr-tip", opacity: 0.95 }).setLatLng(ll).setContent(wcHtml(p));
      map.openTooltip(wcTipNow);
    }
    // 公園のピンの位置に置いたトイレは、ピンの左下（中心から左へ15・下へ15ピクセル）に添え、ピンより上に出す
    function wcMk(p, ll) {
      var m = L.marker(ll, { pane: p[7] ? "itbxWcP" : "itbxWc", keyboard: false,
        icon: L.divIcon({ className: "c-wc" + (p[7] ? " is-onpin" : ""), html: WC_SVG, iconSize: [17, 17], iconAnchor: p[7] ? [23.5, -6.5] : [8.5, 8.5] }) });
      m.on("click", function () { wcTip(p, ll); });
      m.on("mouseover", function () { if (!wcTouch) { wcTip(p, ll); } });
      m.on("mouseout", function () { if (!wcTouch) { wcTipOff(); } });
      return m;
    }
    function wcSrcHtml(names) {
      var lics = [], by = {};
      (WC.src || []).forEach(function (s) {
        var lic = s[3] || "", t = esc(s[0] + "「" + String(s[1] || "").replace(/^【[^】]*】/, "") + "」");
        if (!by[lic]) { by[lic] = []; lics.push(lic); }
        by[lic].push(s[2] ? '<a href="' + esc(s[2]) + '" target="_blank" rel="noopener">' + t + "</a>" : t);
      });
      var d = /^(\d+)-(\d+)-(\d+)$/.exec(WC.date || ""), miss = WC_AREAS.filter(function (a) { return names.indexOf(a) === -1; });
      return "公衆トイレ：" + lics.map(function (lic) {
        return by[lic].join("・") + (lic ? "（" + esc(/PDL/.test(lic) ? "公共データ利用規約 第1.0版" : lic) + "）" : "");
      }).join("、") + "を加工して作成。" + (WC.fix || WC.blk ? "位置の一部は、国土地理院の住所検索" + (WC.blk ? "と、位置参照情報（国土交通省）" : "") + "で、住所から決めています。" : "") +
        (d ? "データは" + d[1] + "年" + Number(d[2]) + "月" + Number(d[3]) + "日に取得しました。" : "") +
        (miss.length ? esc(miss.join("・")) + "は、公衆トイレの公開データがないか、取得できなかったため出していません。" : "");
    }
    function wcSync() {
      if (!map) { return; }
      var on = !!trOn.w && map.getZoom() >= wcZoom();
      if (!WC) { if (on) { wcLoad(); } return; }
      trPut(wcList, "m", on, map.getBounds().pad(0.3), wcG);
      if (!on) { wcTipOff(); }
      if (on !== wcAttrOn) {
        wcAttrOn = on;
        credSet();
      }
    }
    if (map) {
      map.on("moveend", wcSync);
      mapEl.addEventListener("pointerdown", function (e) { wcTouch = e.pointerType === "touch"; }, true);
      setTimeout(wcSync, 200);
    }

    // ---- 無料Wi-Fi：23区の、都・区・国が用意している無料Wi-Fi（wifispot.json）。公衆トイレと同じ大きさの印で、どの地図でも、拡大したときに出す ----
    // 施設のピンの位置に置いたものは、ピンの右下（中心から右へ15・下へ15ピクセル）に添える（公衆トイレは左下）
    // 公衆電話・案内標識・街頭のものは数が多いので、もっと拡大したとき（WF_ZOOM2）に出す。使える人が決まっている所だけの印は、白くする
    var WF = null, wfBusy = false, wfFailAt = 0, wfG = null, wfList = [], wfList2 = [], wfAttr = "", wfAttrOn = false, WF_ZOOM2 = 16, wfTipNow = null;
    var WF_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.2 9.7A11 11 0 0 1 19.8 9.7"/><path d="M7.05 12.55A7 7 0 0 1 16.95 12.55"/><path d="M9.9 15.4A3 3 0 0 1 14.1 15.4"/><circle class="d" cx="12" cy="17.6" r="1.7"/></svg>';
    function wfLoad() {
      if (WF || wfBusy || !map || Date.now() - wfFailAt < 20000) { return; }
      wfBusy = true;
      fetch(BASE + "wifispot.json").then(function (r) { if (!r.ok) { throw new Error("wf"); } return r.json(); }).then(function (j) {
        WF = j;
        wfBusy = false;
        map.createPane("itbxWf").style.zIndex = 456;
        map.createPane("itbxWfP").style.zIndex = 596;
        wfG = L.layerGroup().addTo(map);
        // 長く休館している所は、その間だけ出さない（e[4]：始まり-終わり。日本の日付で比べる）
        var today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10).replace(/-/g, "");
        (j.p || []).forEach(function (p) {
          p[3] = p[3].filter(function (e) { var t = String(e[4] || "").split("-"); return !(t[1] && t[0] <= today && today <= t[1]); });
          if (!p[3].length) { return; }
          var o = { ll: L.latLng(p[0] / 1e5, p[1] / 1e5), m: null };
          o.mk = function () { return wfMk(p, o.ll); };
          (p[2] & 2 ? wfList2 : wfList).push(o);
        });
        wfAttr = "無料Wi-Fi：都・各区など（出典は「地図の表示」の中）";
        var el = $(".c-wf-src", trMenu || root);
        if (el) { el.innerHTML = wfSrcHtml(); el.hidden = false; }
        wfSync();
      }, function () { wfBusy = false; wfFailAt = Date.now(); });
    }
    // p：[緯度, 経度, 1 ピンに添える＋2 街頭のもの, [[名前, Wi-Fiの名前（WF.net の番号）, 使える所, 使える人（WF.who の番号）, 休みの期間], ...]]
    function wfLimited(p) { return p[3].every(function (e) { return e[3]; }); }
    function wfHtml(p) {
      var es = p[3], many = es.length > 1;
      return (many ? "<b>無料Wi-Fi</b>（" + es.length + "か所）<br>" : "") + es.slice(0, 5).map(function (e) {
        var n = WF.net[e[1]] || ["", ""], sub = [e[2], e[3] ? WF.who[e[3]] : ""].filter(Boolean);
        return "<b>" + esc(e[0]) + "</b>" + (many ? "" : "の無料Wi-Fi") + '<br><span class="c-tr-rts">' + esc(n[0]) + "（" + esc(n[1]) + "）</span>" +
          (sub.length ? "<br>" + sub.map(esc).join("<br>") : "");
      }).join("<br>") + (es.length > 5 ? "<br>ほか" + (es.length - 5) + "か所" : "");
    }
    function wfTipOff() { if (wfTipNow) { map.closeTooltip(wfTipNow); wfTipNow = null; } }
    function wfTip(p, ll) {
      wfTipOff();
      wcTipOff();
      wfTipNow = L.tooltip({ direction: "top", offset: p[2] & 1 ? [15, 6] : [0, -9], className: "c-tr-tip", opacity: 0.95 }).setLatLng(ll).setContent(wfHtml(p));
      map.openTooltip(wfTipNow);
    }
    function wfMk(p, ll) {
      var on = p[2] & 1;
      var m = L.marker(ll, { pane: on ? "itbxWfP" : "itbxWf", keyboard: false,
        icon: L.divIcon({ className: "c-wf" + (on ? " is-onpin" : "") + (wfLimited(p) ? " is-lim" : ""), html: WF_SVG, iconSize: [17, 17], iconAnchor: on ? [-6.5, -6.5] : [8.5, 8.5] }) });
      m.on("click", function () { wfTip(p, ll); });
      m.on("mouseover", function () { if (!wcTouch) { wfTip(p, ll); } });
      m.on("mouseout", function () { if (!wcTouch) { wfTipOff(); } });
      return m;
    }
    // 出典：場所の一覧に使った案内のページ（1）と、位置に使ったオープンデータ（2）に分けて書く。古い一覧には、いつの情報かを付ける
    function wfSrcHtml() {
      function names(use) {
        return (WF.src || []).filter(function (s) { return s[5] & use; }).map(function (s) {
          var d = /^(\d+)-(\d+)/.exec(s[4] || "");
          return '<a href="' + esc(s[2]) + '" target="_blank" rel="noopener" title="' + esc(s[1]) + '">' + esc(s[0]) + "</a>" +
            (use === 1 && d && s[4] < "2025-07" ? "（" + d[1] + "年" + Number(d[2]) + "月の情報）" : "");
        }).join("・");
      }
      var d = /^(\d+)-(\d+)-(\d+)$/.exec(WF.date || "");
      return "無料Wi-Fi：都・区・国が用意している無料Wi-Fiの場所です。" +
        '<i class="c-wf is-lim" aria-hidden="true">' + WF_SVG + "</i>の所は、部屋を借りた人や子どもなど、使える人が決まっています。" +
        "災害のときだけ使えるもの、終了・休館中のもの、入所や通所の施設、バスの車内は出していません。使えるかどうかは、その場の案内で確かめてください。" +
        "場所は、" + names(1) + "の案内をもとに、" + (d ? d[1] + "年" + Number(d[2]) + "月" + Number(d[3]) + "日に" : "") + "まとめました。" +
        "位置は、" + names(2) + "のオープンデータ（公衆無線LANアクセスポイント一覧など、" +
        '<a href="https://creativecommons.org/licenses/by/4.0/deed.ja" target="_blank" rel="noopener">CC BY 4.0</a>）と、国土地理院の住所検索を加工して作成しました。';
    }
    function wfSync() {
      if (!map) { return; }
      var z = map.getZoom(), on = !!trOn.wf && z >= wcZoom(), b = map.getBounds().pad(0.3);
      if (!WF) { if (on) { wfLoad(); } return; }
      trPut(wfList, "m", on, b, wfG);
      trPut(wfList2, "m", on && z >= WF_ZOOM2, b, wfG);
      if (!on) { wfTipOff(); }
      if (on !== wfAttrOn) {
        wfAttrOn = on;
        credSet();
      }
    }
    if (map) {
      map.on("moveend", wfSync);
      setTimeout(wfSync, 220);
    }

    // ---- 都営交通だけで行く経路案内 ----
    // 時刻表：東京都交通局・公共交通オープンデータセンターのGTFS（CC BY 4.0）を toei.json に縮めたもの
    var TO = null, toWait = null, toDays = {}, toDayKeys = [], rtLayer = null, rtBar = null;
    var RT = { from: null, to: null, mode: "dep", date: "", time: "", res: null, sel: 0, pick: "", edit: "", q: "", sug: [], busy: "", msg: "", compact: false };
    var EP = [3, 2, 1, 0];               // 乗り場まで・乗り場からの分（地下鉄・ライナー・路面電車・バス）
    var CHG = [2, 2, 2, 1];              // 同じ駅・停留所での乗り換えの分
    var ACC_M = 1000, RAIL_M = 2000, FOOT_M = 500, RT_K = 6, RT_INF = 1e9, LONG_WALK = 15;
    function toWalk(m) { return Math.max(1, Math.round(m * 1.3 / 80)); }
    function rtHM(t) { return Math.floor(t / 60) % 24 + ":" + pad(t % 60); }
    function rtDur(d) { return d >= 60 ? Math.floor(d / 60) + "時間" + (d % 60 ? d % 60 + "分" : "") : d + "分"; }
    function rtMin(s) { var p = String(s || "").split(":"); return p.length >= 2 ? Number(p[0]) * 60 + Number(p[1]) : 0; }
    function rtDate(ds, add) {
      var d = new Date(Date.UTC(Number(ds.slice(0, 4)), Number(ds.slice(5, 7)) - 1, Number(ds.slice(8, 10)) + (add || 0)));
      return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
    }
    function rtNowSet() {
      var d = new Date();
      RT.date = today();
      RT.time = pad(d.getHours()) + ":" + pad(d.getMinutes());
    }
    var KR = { "あ": "a", "い": "i", "う": "u", "え": "e", "お": "o", "か": "ka", "き": "ki", "く": "ku", "け": "ke", "こ": "ko", "さ": "sa", "し": "shi", "す": "su", "せ": "se", "そ": "so",
      "た": "ta", "ち": "chi", "つ": "tsu", "て": "te", "と": "to", "な": "na", "に": "ni", "ぬ": "nu", "ね": "ne", "の": "no", "は": "ha", "ひ": "hi", "ふ": "fu", "へ": "he", "ほ": "ho",
      "ま": "ma", "み": "mi", "む": "mu", "め": "me", "も": "mo", "や": "ya", "ゆ": "yu", "よ": "yo", "ら": "ra", "り": "ri", "る": "ru", "れ": "re", "ろ": "ro", "わ": "wa", "を": "o", "ん": "n",
      "が": "ga", "ぎ": "gi", "ぐ": "gu", "げ": "ge", "ご": "go", "ざ": "za", "じ": "ji", "ず": "zu", "ぜ": "ze", "ぞ": "zo", "だ": "da", "ぢ": "ji", "づ": "zu", "で": "de", "ど": "do",
      "ば": "ba", "び": "bi", "ぶ": "bu", "べ": "be", "ぼ": "bo", "ぱ": "pa", "ぴ": "pi", "ぷ": "pu", "ぺ": "pe", "ぽ": "po", "ゔ": "vu", "ぁ": "a", "ぃ": "i", "ぅ": "u", "ぇ": "e", "ぉ": "o" };
    function kr(s) {
      var out = "", dbl = false;
      for (var i = 0; i < s.length; i++) {
        var c = s.charAt(i), y = s.charAt(i + 1), r = KR[c];
        if (c === "っ") { dbl = true; continue; }
        if (!r) { if (c !== "ー") { out += c; } dbl = false; continue; }
        if ((y === "ゃ" || y === "ゅ" || y === "ょ") && r.slice(-1) === "i") {
          var v = { "ゃ": "a", "ゅ": "u", "ょ": "o" }[y];
          r = /^(shi|chi|ji)$/.test(r) ? r.slice(0, -1) + v : r.slice(0, -1) + "y" + v;
          i++;
        }
        if (dbl) { out += r.slice(0, 2) === "ch" ? "t" : r.charAt(0); dbl = false; }
        out += r;
      }
      return out;
    }
    function rk(s) { return String(s || "").toLowerCase().replace(/[^a-z]/g, "").replace(/m(?=[bmp])/g, "n").replace(/ou/g, "o").replace(/oo/g, "o").replace(/uu/g, "u"); }
    function toLoad() {
      if (TO) { return Promise.resolve(TO); }
      if (!toWait) {
        toWait = fetch(BASE + "toei.json").then(function (r) { if (!r.ok) { throw new Error("toei"); } return r.json(); })
          .then(function (j) { TO = toPrep(j); return TO; }, function (e) { toWait = null; throw e; });
      }
      return toWait;
    }
    function toPrep(j) {
      var n = j.stops.length / 4, lat = new Float64Array(n), lng = new Float64Array(n), nm = new Int32Array(n), kd = new Uint8Array(n), i, k;
      for (i = 0; i < n; i++) {
        nm[i] = j.stops[4 * i];
        lat[i] = (j.o[0] + j.stops[4 * i + 1]) / 1e5;
        lng[i] = (j.o[1] + j.stops[4 * i + 2]) / 1e5;
        kd[i] = j.stops[4 * i + 3];
      }
      var GY = 0.005, GX = 0.006, grid = {};
      for (i = 0; i < n; i++) {
        var gk = Math.floor(lat[i] / GY) + ":" + Math.floor(lng[i] / GX);
        (grid[gk] || (grid[gk] = [])).push(i);
      }
      // 乗り換えで歩ける駅・停留所の組（直線500m以内）
      var kx = Math.cos(35.7 * Math.PI / 180) * 111320, ky = 110574, off = new Int32Array(n + 1), to = [], w = [];
      for (i = 0; i < n; i++) {
        off[i] = to.length;
        var gy = Math.floor(lat[i] / GY), gx = Math.floor(lng[i] / GX);
        for (var dy = -1; dy <= 1; dy++) {
          for (var dx = -1; dx <= 1; dx++) {
            var c = grid[(gy + dy) + ":" + (gx + dx)];
            if (!c) { continue; }
            for (k = 0; k < c.length; k++) {
              var q = c[k];
              if (q === i) { continue; }
              var ex = (lng[q] - lng[i]) * kx, ey = (lat[q] - lat[i]) * ky, d = Math.sqrt(ex * ex + ey * ey);
              if (d <= FOOT_M) { to.push(q); w.push(toWalk(d) + Math.ceil((EP[kd[i]] + EP[kd[q]]) / 2) + 1); }
            }
          }
        }
      }
      off[n] = to.length;
      // 名前で選ぶための駅・停留所の一覧
      var lineAt = [], ents = [], byKey = {};
      for (i = 0; i < n; i++) { lineAt.push([]); }
      j.pats.forEach(function (p) { p[1].forEach(function (s) { if (lineAt[s].indexOf(p[0]) === -1) { lineAt[s].push(p[0]); } }); });
      for (i = 0; i < n; i++) {
        var name = j.names[nm[i]], rail = kd[i] < 3, key = (rail ? "r:" : "b:") + name, e = byKey[key];
        if (e && meters({ lat: e.lat0, lng: e.lng0 }, { lat: lat[i], lng: lng[i] }) > 1500) {
          key += ":" + Math.round(lat[i] * 50) + ":" + Math.round(lng[i] * 50);
          e = byKey[key];
        }
        if (!e) {
          e = byKey[key] = { name: name, rail: rail, ss: [], lines: [], lat0: lat[i], lng0: lng[i], kana: j.kana[nm[i]] || "", tram: false };
          ents.push(e);
        }
        e.ss.push(i);
        if (kd[i] === 2) { e.tram = true; }
        lineAt[i].forEach(function (li) { if (e.lines.indexOf(li) === -1) { e.lines.push(li); } });
      }
      ents.forEach(function (e) {
        var y = 0, x = 0;
        e.ss.forEach(function (s) { y += lat[s]; x += lng[s]; });
        e.lat = y / e.ss.length;
        e.lng = x / e.ss.length;
        e.title = e.name + (e.rail && !e.tram && !/駅$/.test(e.name) ? "駅" : "");
        var labs = e.lines.map(function (li) { return j.lines[li][0]; });
        e.sub = e.rail ? labs.join("・") : "都バス " + labs.slice(0, 4).join("・") + (labs.length > 4 ? "ほか" : "");
        e.key = norm(e.name);
        e.kkey = norm(e.kana);
        e.rkey = rk(e.kkey ? kr(e.kkey) : (j.en && j.en[nm[e.ss[0]]]) || "");
      });
      return { j: j, n: n, lat: lat, lng: lng, nm: nm, kd: kd, grid: grid, GY: GY, GX: GX, fpOff: off, fpTo: new Int32Array(to), fpW: new Int32Array(w), ents: ents };
    }
    // その日に走る便だけで、追い越しのない系統の組を作る
    function toDay(si) {
      if (toDays[si]) { return toDays[si]; }
      var j = TO.j, act = {}, rs = [], i, k;
      j.sets[si].forEach(function (s) { act[s] = 1; });
      j.pats.forEach(function (P, pi) {
        var seq = P[1], vecs = P[2], hs = P[3], fl = P[4], nop = P[5] || [], n = seq.length, w = hs.length > 1 ? 4 : 3, t = 0, trips = [];
        for (k = 0; k < fl.length; k += w) {
          t += fl[k];
          if (!act[fl[k + 2]]) { continue; }
          var v = vecs[fl[k + 1]], a = new Int32Array(n), d = new Int32Array(n), c = t;
          a[0] = d[0] = t;
          for (i = 1; i < n; i++) { var e = v[i - 1], hop = e % 100; a[i] = c + hop; d[i] = a[i] + (e - hop) / 100; c = d[i]; }
          trips.push({ a: a, d: d, h: w === 4 ? hs[fl[k + 3]] : hs[0] });
        }
        if (!trips.length) { return; }
        var groups = [];
        trips.forEach(function (tr) {
          for (var g = 0; g < groups.length; g++) {
            var last = groups[g][groups[g].length - 1], ok = true;
            for (i = 0; i < n; i++) { if (tr.a[i] < last.a[i] || tr.d[i] < last.d[i]) { ok = false; break; } }
            if (ok) { groups[g].push(tr); return; }
          }
          groups.push([tr]);
        });
        groups.forEach(function (g) { rs.push({ p: pi, li: P[0], seq: seq, nop: nop, trips: g }); });
      });
      var nR = rs.length, nS = TO.n, rSeq = new Int32Array(nR + 1), rTrip = new Int32Array(nR + 1), rTime = new Int32Array(nR + 1), rLine = new Int32Array(nR);
      var tS = 0, tT = 0, tX = 0;
      rs.forEach(function (r, x) {
        rSeq[x] = tS; rTrip[x] = tT; rTime[x] = tX; rLine[x] = r.li;
        tS += r.seq.length; tT += r.trips.length; tX += r.seq.length * r.trips.length;
      });
      rSeq[nR] = tS; rTrip[nR] = tT; rTime[nR] = tX;
      var seq = new Int32Array(tS), nop = new Uint8Array(tS), arr = new Int32Array(tX), dep = new Int32Array(tX), head = new Int32Array(tT), cnt = new Int32Array(nS + 1);
      rs.forEach(function (r, x) {
        var n = r.seq.length, b = rSeq[x];
        for (i = 0; i < n; i++) { seq[b + i] = r.seq[i]; cnt[r.seq[i] + 1]++; }
        r.nop.forEach(function (q) { nop[b + q] = 1; });
        r.trips.forEach(function (tr, y) { var o = rTime[x] + y * n; arr.set(tr.a, o); dep.set(tr.d, o); head[rTrip[x] + y] = tr.h; });
      });
      for (i = 0; i < nS; i++) { cnt[i + 1] += cnt[i]; }
      var srR = new Int32Array(tS), srPos = new Int32Array(tS), fill = cnt.slice(0, nS);
      rs.forEach(function (r, x) { for (i = 0; i < r.seq.length; i++) { var z = fill[r.seq[i]]++; srR[z] = x; srPos[z] = i; } });
      var D = { nR: nR, rSeq: rSeq, rTrip: rTrip, rTime: rTime, rLine: rLine, seq: seq, nop: nop, arr: arr, dep: dep, head: head, srOff: cnt, srR: srR, srPos: srPos };
      toDays[si] = D;
      toDayKeys.push(si);
      if (toDayKeys.length > 3) { delete toDays[toDayKeys.shift()]; }
      return D;
    }
    function rtChg(s) { return CHG[TO.kd[s]]; }
    function rtFoot(a, b) {
      if (a === b) { return rtChg(a); }
      for (var f = TO.fpOff[a]; f < TO.fpOff[a + 1]; f++) { if (TO.fpTo[f] === b) { return TO.fpW[f]; } }
      return RT_INF;
    }
    // RAPTOR：乗った回数ごとに、いちばん早く着く経路
    function toRaptor(D, A, t0, B) {
      var nS = TO.n, INF = RT_INF, k, i, x;
      var tauV = [null], tauR = [new Int32Array(nS).fill(INF)], pv = [null], pr = [new Int32Array(nS).fill(-1)];
      var best = new Int32Array(nS).fill(INF), bestR = new Int32Array(nS).fill(INF), isM = new Uint8Array(nS), marked = [];
      var eg = new Int32Array(nS).fill(-1), tgt = INF, found = [];
      A.forEach(function (a) {
        var t = t0 + a.w;
        if (t < tauR[0][a.s]) { tauR[0][a.s] = t; bestR[a.s] = t; if (!isM[a.s]) { isM[a.s] = 1; marked.push(a.s); } }
      });
      B.forEach(function (b) { if (eg[b.s] < 0 || b.w < eg[b.s]) { eg[b.s] = b.w; } });
      var Q = new Int32Array(D.nR).fill(-1);
      for (k = 1; k <= RT_K && marked.length; k++) {
        var tv = new Int32Array(nS).fill(INF), tr = new Int32Array(nS).fill(INF), pvk = new Int32Array(nS * 4), prk = new Int32Array(nS).fill(-1), prev = tauR[k - 1];
        tauV.push(tv); tauR.push(tr); pv.push(pvk); pr.push(prk);
        var routes = [];
        for (i = 0; i < marked.length; i++) {
          var p = marked[i];
          isM[p] = 0;
          for (x = D.srOff[p]; x < D.srOff[p + 1]; x++) {
            var r0 = D.srR[x], ps = D.srPos[x];
            if (Q[r0] < 0) { Q[r0] = ps; routes.push(r0); } else if (ps < Q[r0]) { Q[r0] = ps; }
          }
        }
        marked = [];
        var vm = [];
        for (i = 0; i < routes.length; i++) {
          var r = routes[i], s0 = D.rSeq[r], n = D.rSeq[r + 1] - s0, m = D.rTrip[r + 1] - D.rTrip[r], tb = D.rTime[r], t = -1, bp = -1;
          for (var q = Q[r]; q < n; q++) {
            var st = D.seq[s0 + q];
            if (t >= 0) {
              var a = D.arr[tb + t * n + q];
              if (a < best[st] && a < tgt) {
                if (tv[st] === INF) { vm.push(st); }
                tv[st] = a; best[st] = a;
                pvk[st * 4] = r; pvk[st * 4 + 1] = t; pvk[st * 4 + 2] = bp; pvk[st * 4 + 3] = q;
              }
            }
            var rr = prev[st];
            if (rr < INF && q < n - 1 && !D.nop[s0 + q] && (t < 0 || rr <= D.dep[tb + t * n + q])) {
              var lo = 0, hi = t < 0 ? m : t;
              while (lo < hi) { var mid = (lo + hi) >> 1; if (D.dep[tb + mid * n + q] >= rr) { hi = mid; } else { lo = mid + 1; } }
              if (lo < (t < 0 ? m : t)) { t = lo; bp = q; }
            }
          }
          Q[r] = -1;
        }
        for (i = 0; i < vm.length; i++) {
          var p2 = vm[i], v = tv[p2], c = v + rtChg(p2);
          if (eg[p2] >= 0 && v + eg[p2] < tgt) { tgt = v + eg[p2]; found[k] = p2; }
          if (c < tr[p2] && c < bestR[p2]) { tr[p2] = c; bestR[p2] = c; prk[p2] = p2; if (!isM[p2]) { isM[p2] = 1; marked.push(p2); } }
          for (var f = TO.fpOff[p2]; f < TO.fpOff[p2 + 1]; f++) {
            var q2 = TO.fpTo[f], c2 = v + TO.fpW[f];
            if (c2 < tr[q2] && c2 < bestR[q2]) { tr[q2] = c2; bestR[q2] = c2; prk[q2] = p2; if (!isM[q2]) { isM[q2] = 1; marked.push(q2); } }
          }
        }
      }
      return { pv: pv, pr: pr, found: found };
    }
    function rtTimes(D, rd) {
      var n = D.rSeq[rd.r + 1] - D.rSeq[rd.r], o = D.rTime[rd.r] + rd.t * n;
      rd.dep = D.dep[o + rd.bp];
      rd.arr = D.arr[o + rd.ap];
    }
    function rtBuild(D, res, k, A, B) {
      var p = res.found[k], rides = [], kk;
      for (kk = k; kk >= 1; kk--) {
        var b4 = p * 4, rd = { r: res.pv[kk][b4], t: res.pv[kk][b4 + 1], bp: res.pv[kk][b4 + 2], ap: res.pv[kk][b4 + 3] };
        rd.bs = D.seq[D.rSeq[rd.r] + rd.bp];
        rd.as = D.seq[D.rSeq[rd.r] + rd.ap];
        rides.unshift(rd);
        if (kk > 1) { p = res.pr[kk - 1][rd.bs]; if (p < 0) { return null; } }
      }
      var acc = null, egr = null, i;
      A.forEach(function (a) { if (a.s === rides[0].bs && (!acc || a.w < acc.w)) { acc = a; } });
      B.forEach(function (b) { if (b.s === rides[rides.length - 1].as && (!egr || b.w < egr.w)) { egr = b; } });
      if (!acc || !egr) { return null; }
      rides.forEach(function (rd) { rtTimes(D, rd); });
      // 着く時刻は変えずに、できるだけ遅く出る便へ寄せる
      for (i = rides.length - 2; i >= 0; i--) {
        var a0 = rides[i], b0 = rides[i + 1], limit = b0.dep - rtFoot(a0.as, b0.bs);
        var n = D.rSeq[a0.r + 1] - D.rSeq[a0.r], m = D.rTrip[a0.r + 1] - D.rTrip[a0.r], tb = D.rTime[a0.r], lo = a0.t, hi = m - 1;
        while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (D.arr[tb + mid * n + a0.ap] <= limit) { lo = mid; } else { hi = mid - 1; } }
        a0.t = lo;
        rtTimes(D, a0);
      }
      var walk = acc.w + egr.w, maxW = Math.max(acc.w, egr.w);
      for (i = 0; i + 1 < rides.length; i++) {
        if (rides[i].as !== rides[i + 1].bs) { var fw = rtFoot(rides[i].as, rides[i + 1].bs); walk += fw; maxW = Math.max(maxW, fw); }
      }
      return {
        rides: rides, acc: acc, eg: egr, dep: rides[0].dep - acc.w, arr: rides[rides.length - 1].arr + egr.w, walk: walk, maxW: maxW,
        key: rides.map(function (rd) { return rd.r + "." + rd.t + "." + rd.bp + "." + rd.ap; }).join("|"),
      };
    }
    function rtQuery(D, A, B, t0) {
      var res = toRaptor(D, A, t0, B), out = [];
      for (var k = 1; k <= RT_K; k++) {
        if (res.found[k] == null) { continue; }
        var jn = rtBuild(D, res, k, A, B);
        if (jn) { out.push(jn); }
      }
      return out;
    }
    function rtTidy(list) {
      var seen = {}, out = [];
      list.forEach(function (x) { if (!seen[x.key]) { seen[x.key] = 1; out.push(x); } });
      out = out.filter(function (y) {
        return !out.some(function (x) {
          if (x === y) { return false; }
          var ge = x.dep >= y.dep && x.arr <= y.arr && x.rides.length <= y.rides.length && x.walk <= y.walk;
          var gt = x.dep > y.dep || x.arr < y.arr || x.rides.length < y.rides.length || x.walk < y.walk;
          return ge && (gt || x.key < y.key);
        });
      });
      out.sort(function (a, b) { return a.arr - b.arr || a.rides.length - b.rides.length || b.dep - a.dep; });
      return out.slice(0, 4);
    }
    function rtSearchDep(D, A, B, t0) {
      var all = [], t = t0;
      for (var g = 0; g < 3; g++) {
        var js = rtQuery(D, A, B, t);
        if (!js.length) { break; }
        all = all.concat(js);
        if (rtTidy(all).length >= 3) { break; }
        t = Math.min.apply(null, js.map(function (x) { return x.dep; })) + 1;
      }
      return rtTidy(all);
    }
    function rtSearchArr(D, A, B, T) {
      function ok(d) { return rtQuery(D, A, B, d).filter(function (x) { return x.arr <= T; }); }
      var lo = T - 240, hi = T;
      if (!ok(lo).length) { lo = T - 600; if (!ok(lo).length) { return []; } }
      while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (ok(mid).length) { lo = mid; } else { hi = mid; } }
      return rtTidy(ok(lo));
    }
    function rtNear(pt) {
      var out = [], gy = Math.floor(pt.lat / TO.GY), gx = Math.floor(pt.lng / TO.GX), s, i;
      for (var dy = -4; dy <= 4; dy++) {
        for (var dx = -4; dx <= 4; dx++) {
          var c = TO.grid[(gy + dy) + ":" + (gx + dx)];
          if (!c) { continue; }
          for (i = 0; i < c.length; i++) {
            s = c[i];
            var m = meters(pt, { lat: TO.lat[s], lng: TO.lng[s] });
            if (m <= ACC_M || (TO.kd[s] < 3 && m <= RAIL_M)) { out.push({ s: s, m: m }); }
          }
        }
      }
      if (!out.length) {
        var all = [];
        for (s = 0; s < TO.n; s++) { all.push({ s: s, m: meters(pt, { lat: TO.lat[s], lng: TO.lng[s] }) }); }
        all.sort(function (a, b) { return a.m - b.m; });
        out = all.slice(0, 6).filter(function (a) { return a.m <= 8000; });
      }
      out.forEach(function (a) { a.w = (a.m < 50 ? 0 : toWalk(a.m)) + EP[TO.kd[a.s]]; });
      return out;
    }
    // 運行日：toei.json の期間の外は、同じ曜日の種類（平日・土曜・日曜休日）の日で代える
    function rtType(ds) {
      var d = new Date(Date.UTC(Number(ds.slice(0, 4)), Number(ds.slice(5, 7)) - 1, Number(ds.slice(8, 10)))), wd = d.getUTCDay(), mo = d.getUTCMonth() + 1, dd = d.getUTCDate();
      if (wd === 0 || TO.j.hol.indexOf(ds.replace(/-/g, "")) !== -1 || (mo === 12 && dd >= 30) || (mo === 1 && dd <= 3)) { return 2; }
      return wd === 6 ? 1 : 0;
    }
    function rtSet(ds) {
      var r = rtSet0(ds), e = TO.j.ends && TO.j.ends.t;
      if (e && ds.replace(/-/g, "") > e) {
        r.note = (r.note ? r.note : "") + "地下鉄・都電・日暮里・舎人ライナーの時刻表は" + Number(e.slice(0, 4)) + "年" + Number(e.slice(4, 6)) + "月" + Number(e.slice(6, 8)) + "日までのため、その先はいまのダイヤで案内しています。ダイヤが変わると実際と異なります。";
      }
      return r;
    }
    function rtSet0(ds) {
      var j = TO.j, d0 = j.d0.slice(0, 4) + "-" + j.d0.slice(4, 6) + "-" + j.d0.slice(6, 8);
      var k = Math.round((Date.UTC(Number(ds.slice(0, 4)), Number(ds.slice(5, 7)) - 1, Number(ds.slice(8, 10))) - Date.UTC(Number(d0.slice(0, 4)), Number(d0.slice(5, 7)) - 1, Number(d0.slice(8, 10)))) / 864e5);
      if (k >= 0 && k < j.cal.length) { return { si: j.cal[k], note: "" }; }
      var ty = rtType(ds), x;
      if (k < 0) {
        for (x = 0; x < j.cal.length - 1; x++) { if (rtType(rtDate(d0, x)) === ty) { break; } }
        return { si: j.cal[x], note: "過去の日付のため、いまの時刻表の同じ曜日のダイヤで案内しています。" };
      }
      for (x = j.cal.length - 1; x > 0; x--) { if (rtType(rtDate(d0, x)) === ty) { break; } }
      return { si: j.cal[x], note: "時刻表データの期間より先の日付のため、同じ曜日のダイヤで案内しています。ダイヤが変わると実際と異なります。" };
    }
    function rtRun(mode, ds, t) {
      var A = rtNear(RT.from), B = rtNear(RT.to), list = [], sd = ds, ss, D;
      if (!A.length || !B.length) {
        RT.res = { list: [], none: !A.length ? "from" : "to", ds: ds, mode: mode, t: t };
        return;
      }
      if (t < 180) {
        ss = rtSet(rtDate(ds, -1));
        D = toDay(ss.si);
        list = mode === "dep" ? rtSearchDep(D, A, B, t + 1440) : rtSearchArr(D, A, B, t + 1440);
        if (list.length) { sd = rtDate(ds, -1); }
      }
      if (!list.length) {
        sd = ds;
        ss = rtSet(ds);
        D = toDay(ss.si);
        list = mode === "dep" ? rtSearchDep(D, A, B, t) : rtSearchArr(D, A, B, t);
      }
      RT.res = { D: D, list: list, note: ss.note, ds: sd, mode: mode, t: t, walkM: meters(RT.from, RT.to) };
      RT.sel = 0;
    }
    // 調べている間に、行き先や「都営交通」「電車・バスすべて」を変えたら、前の結果は使わない
    var goTok = 0;
    function rtDrop() { goTok++; RT.res = null; RT.busy = ""; }
    function rtGo(mode, ds, t) {
      if (RT.from && RT.from.locating) { return; }
      if (!RT.from || !RT.to) {
        RT.edit = !RT.from ? "from" : "to";
        rtPaintForm(true);
        return;
      }
      if (mode == null) { rtNowSet(); RT.mode = "dep"; }
      mode = mode || RT.mode;
      ds = ds || RT.date;
      t = t == null ? rtMin(RT.time) : t;
      if (RT.sys === "all") { rtLower(); netGo(); return; }
      var gk = ++goTok;
      RT.busy = TO ? "経路を調べています" : "時刻表を読み込んでいます";
      RT.msg = "";
      RT.edit = "";
      rtLower();
      rtPaintForm();
      rtPaintRes();
      toLoad().then(function () {
        setTimeout(function () {
          if (gk !== goTok) { return; }
          try { rtRun(mode, ds, t); } catch (e) { if (window.console) { window.console.error(e); } RT.res = null; RT.msg = "経路を調べられませんでした。"; }
          RT.busy = "";
          RT.compact = !!(RT.res && RT.res.list && RT.res.list.length);
          rtPaintForm();
          rtPaintRes();
          rtDraw(true);
          rtSee();
        }, 20);
      }, function () {
        if (gk !== goTok) { return; }
        RT.busy = "";
        RT.msg = "時刻表のデータを読み込めませんでした。通信の状態を確かめて、もう一度押してください。";
        rtPaintRes();
      });
    }
    function rtShift(dir) {
      var R = RT.res;
      if (!R || !R.list.length) { return; }
      var ds = R.ds, t;
      if (dir > 0) {
        t = Math.max.apply(null, R.list.map(function (x) { return x.dep; })) + 1;
        RT.mode = "dep";
      } else {
        t = Math.min.apply(null, R.list.map(function (x) { return x.arr; })) - 1;
        RT.mode = "arr";
      }
      while (t >= 1440) { t -= 1440; ds = rtDate(ds, 1); }
      while (t < 0) { t += 1440; ds = rtDate(ds, -1); }
      RT.date = ds;
      RT.time = pad(Math.floor(t / 60)) + ":" + pad(t % 60);
      rtGo(RT.mode, ds, t);
    }

    // ---- 画面 ----
    function rtStopName(s) {
      var nmS = TO.j.names[TO.nm[s]], k = TO.kd[s];
      return k <= 1 && !/駅$/.test(nmS) ? nmS + "駅" : nmS;
    }
    function rtInk(hex) {
      var h = String(hex || "").replace("#", "");
      if (h.length !== 6) { return "#fff"; }
      var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
      return 0.299 * r + 0.587 * g + 0.114 * b > 160 ? "#1f2a24" : "#fff";
    }
    function rtChip(li) {
      var ln = TO.j.lines[li];
      return '<span class="c-rt-chip" style="--c:' + esc(ln[1]) + ";--t:" + rtInk(ln[1]) + '">' + icon(ln[2] === 3 ? "bus" : "train") + esc(ln[2] === 3 ? ln[0] : ln[0].replace(/（.*）$/, "")) + "</span>";
    }
    function rtPtHTML(k) {
      var p = rtShow(RT[k]), lb = k === "from" ? "出発" : "到着", on = RT.edit === k;
      var val = p ? '<span class="c-rt-name">' + esc(p.name) + "</span>" + (p.sub ? '<span class="c-rt-sub">' + esc(p.sub) + "</span>" : "") :
        '<span class="c-rt-ph">' + (k === "from" ? "出発する場所を選ぶ" : "行き先を選ぶ") + "</span>";
      var h = '<div class="c-rt-pt is-' + k + (on ? " is-edit" : "") + '"><span class="c-rt-lb">' + lb + "</span>" +
        (on ? '<input type="search" class="c-rt-q" placeholder="' + (k === "from" ? "出発の駅・場所" : "行き先の駅・場所") + '" aria-label="' + lb + 'する場所を名前か郵便番号で探す" autocomplete="off" enterkeyhint="search" value="' + esc(RT.q) + '">' :
          '<button type="button" class="c-rt-val" data-act="rtedit" data-k="' + k + '">' + val + "</button>") + "</div>";
      if (on) {
        h += '<div class="c-rt-pick"><ul class="c-rt-sug"></ul>' +
          '<div class="c-rt-quick"><button type="button" class="c-act" data-act="rtme" data-k="' + k + '">' + icon("locate") + "現在地</button>" +
          '<button type="button" class="c-act" data-act="rtmap" data-k="' + k + '">' + icon("map") + "地図をタップして選ぶ</button>" +
          (p ? '<button type="button" class="c-act" data-act="rtedit" data-k="' + k + '">「' + esc(p.name) + "」のまま変えない</button>" : "") + "</div>" +
          '<p class="c-rt-hint">停留所の名前や郵便番号（例：173-0004）でも探せます。住所では探せません。</p></div>';
      }
      return h;
    }
    function rtWhenText() {
      var p = RT.date.split("-"), wd = "日月火水木金土".charAt(new Date(Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2]))).getUTCDay());
      return Number(p[1]) + "月" + Number(p[2]) + "日（" + wd + "）" + RT.time.replace(/^0/, "") + (RT.mode === "arr" ? "までに到着" : "に出発");
    }
    function rtFormHTML() {
      if (RT.compact && RT.from && RT.to && !RT.edit) {
        return '<div class="c-rt-form is-compact"><button type="button" class="c-rt-sum" data-act="rtexpand" aria-label="出発と到着を変える">' +
          '<span class="c-rt-sumrow"><span class="c-rt-lb">出発</span><b>' + esc(rtShow(RT.from).name) + "</b></span>" +
          '<span class="c-rt-sumrow is-to"><span class="c-rt-lb">到着</span><b>' + esc(rtShow(RT.to).name) + "</b></span>" +
          '<span class="c-rt-sumwhen">' + (RT.sys === "all" ? icon("route") + "所要時間の目安" : icon("train") + "都営交通の時刻表で調べた経路") + '<span class="c-rt-sumgo">変える</span></span></button></div>';
      }
      return '<div class="c-rt-form">' + rtPtHTML("from") +
        '<div class="c-rt-mid"><button type="button" class="c-rt-swap" data-act="rtswap" aria-label="出発と到着を入れ替える">' + icon("swap") + "</button></div>" + rtPtHTML("to") +
        (RT.from && RT.to && !RT.edit ? '<button type="button" class="c-btn is-main c-rt-go" data-act="rtgo">' + icon("search") + "経路を調べる</button>" : "") + "</div>";
    }
    function rtLegsHTML(J) {
      var D = RT.res.D, h = '<ol class="c-rt-legs">';
      function node(t, name, cls, c, u) {
        return '<li class="c-rt-node' + (cls ? " " + cls : "") + '"' + (c ? ' style="--c:' + esc(c) + '"' : "") + '><span class="c-rt-t">' + (t == null ? "" : rtHM(t)) + '</span><span class="c-rt-dot"></span><span class="c-rt-pl">' + esc(name) + (u ? '<span class="c-rt-u">' + u + "</span>" : "") + "</span></li>";
      }
      function walk(w, m, what) {
        if (!w) { return ""; }
        if (m < 50) { return '<li class="c-rt-walk"><span class="c-rt-t"></span><span class="c-rt-bar"></span><span class="c-rt-tx">' + icon("walk") + (what ? "乗り換え" : "乗り場・出口との行き来") + " 約" + w + "分</span></li>"; }
        var long = w > LONG_WALK;
        return '<li class="c-rt-walk' + (long ? " is-long" : "") + '"><span class="c-rt-t"></span><span class="c-rt-bar"></span><span class="c-rt-tx">' + icon("walk") +
          (what || "徒歩") + " 約" + w + "分" + (m ? "（" + fmtDist(m * 1.3) + "）" : "") + (long ? '<em class="c-rt-warn">歩く時間が長い区間です</em>' : "") + "</span></li>";
      }
      h += node(J.dep, RT.from.name, "is-end");
      h += walk(J.acc.w, J.acc.m);
      J.rides.forEach(function (rd, i) {
        var ln = TO.j.lines[D.rLine[rd.r]], hd = TO.j.heads[D.head[D.rTrip[rd.r] + rd.t]], nst = rd.ap - rd.bp;
        h += node(rd.dep, rtStopName(rd.bs), "", ln[1], "発");
        h += '<li class="c-rt-ride" style="--c:' + esc(ln[1]) + '"><span class="c-rt-t"></span><span class="c-rt-bar"></span><span class="c-rt-tx">' + rtChip(D.rLine[rd.r]) +
          (hd ? '<span class="c-rt-hd">' + esc(hd) + "行き</span>" : "") + '<small>' + nst + (ln[2] === 3 ? "停留所" : "駅") + "先・" + rtDur(rd.arr - rd.dep) + "</small></span></li>";
        h += node(rd.arr, rtStopName(rd.as), "", ln[1], "着");
        var nx = J.rides[i + 1];
        if (nx) {
          if (nx.bs === rd.as) {
            h += '<li class="c-rt-walk is-chg"><span class="c-rt-t"></span><span class="c-rt-bar"></span><span class="c-rt-tx">同じ' + (TO.kd[rd.as] === 3 ? "停留所" : "駅") + "で乗り換え・待ち " + (nx.dep - rd.arr) + "分</span></li>";
          } else {
            var fw = rtFoot(rd.as, nx.bs);
            h += walk(fw, meters({ lat: TO.lat[rd.as], lng: TO.lng[rd.as] }, { lat: TO.lat[nx.bs], lng: TO.lng[nx.bs] }), "乗り換えで徒歩");
          }
        }
      });
      h += walk(J.eg.w, J.eg.m);
      h += node(J.arr, RT.to.name, "is-end");
      return h + "</ol>";
    }
    function rtResHTML() {
      if (RT.sys === "all") { return netResHTML(); }
      if (RT.busy) { return '<p class="c-rt-msg is-busy">' + esc(RT.busy) + "</p>"; }
      if (RT.msg) { return '<p class="c-rt-msg is-warn">' + esc(RT.msg) + "</p>"; }
      var R = RT.res, h = "";
      if (!R) { return ""; }
      if (R.none) { return '<p class="c-rt-msg is-warn">' + (R.none === "from" ? "出発地" : "到着地") + "の近く（8km以内）に、都営交通の駅・停留所がありません。</p>"; }
      if (R.note) { h += '<p class="c-note c-rt-note">' + esc(R.note) + "</p>"; }
      var wm = R.walkM, ww = toWalk(wm), fast = R.list.length ? Math.min.apply(null, R.list.map(function (x) { return x.arr - x.dep; })) : RT_INF;
      if (ww <= 30) { h += '<p class="c-rt-walkall">' + icon("walk") + "歩くと約" + ww + "分（" + fmtDist(wm * 1.3) + "）" + (ww <= fast ? "。都営交通を使うより早く着きます" : "") + "</p>"; }
      if (!R.list.length) {
        return h + '<p class="c-rt-msg is-warn">' + (R.mode === "dep" ? "この時刻からは" : "この時刻までに着く") + "都営交通だけの経路が見つかりませんでした。終電・終バスの後や、始発より前の時刻かもしれません。時刻を変えて調べてください。</p>";
      }
      function lo(f) { return Math.min.apply(null, R.list.map(f)); }
      function hi(f) { return Math.max.apply(null, R.list.map(f)); }
      function fA(x) { return x.arr; }
      function fR(x) { return x.rides.length; }
      function fW(x) { return x.walk; }
      var minArr = lo(fA) < hi(fA) ? lo(fA) : -1, minRide = lo(fR) < hi(fR) ? lo(fR) : -1, minWalk = lo(fW) < hi(fW) ? lo(fW) : -1;
      R.list.forEach(function (J, i) {
        var on = i === RT.sel, tags = [];
        if (R.list.length > 1) {
          if (J.arr === minArr) { tags.push("早い"); }
          if (J.rides.length === minRide) { tags.push("乗り換え少"); }
          if (J.walk === minWalk) { tags.push("歩き少"); }
        }
        h += '<div class="c-rt-opt' + (on ? " is-on" : "") + '"><button type="button" class="c-rt-head" data-act="rtopt" data-i="' + i + '" aria-expanded="' + (on ? "true" : "false") + '">' +
          '<span class="c-rt-tm"><b>' + rtHM(J.dep) + '</b><span class="c-rt-u">発</span><b>' + rtHM(J.arr) + '</b><span class="c-rt-u">着</span>' +
          (tags.length ? '<span class="c-rt-tags">' + tags.map(function (t) { return "<i>" + t + "</i>"; }).join("") + "</span>" : "") + "</span>" +
          '<span class="c-rt-meta">' + rtDur(J.arr - J.dep) + "・" + (J.rides.length > 1 ? "乗り換え" + (J.rides.length - 1) + "回" : "乗り換えなし") + "・徒歩" + J.walk + "分" +
          (J.maxW > LONG_WALK ? '<em class="c-rt-warn">歩く時間が長い</em>' : "") + "</span>" +
          '<span class="c-rt-chips">' + J.rides.map(function (rd) { return rtChip(R.D.rLine[rd.r]); }).join('<span class="c-rt-sep"></span>') + "</span></button>";
        if (on) { h += rtLegsHTML(J); }
        h += "</div>";
      });
      h += '<div class="c-rt-more"><button type="button" class="c-btn" data-act="rtprev">' + icon("up") + "前の時刻</button>" +
        '<button type="button" class="c-btn" data-act="rtnext">' + icon("down") + "後の時刻</button></div>";
      return h;
    }
    function rtSrcHTML() {
      if (RT.sys === "all") { return netSrcHTML() + zipSrcHTML(); }
      var made = TO ? TO.j.made : "";
      return '<p class="c-rt-src">時刻表：東京都交通局・<a href="https://www.odpt.org/" target="_blank" rel="noopener">公共交通オープンデータセンター</a>のGTFS' +
        '（<a href="https://creativecommons.org/licenses/by/4.0/deed.ja" target="_blank" rel="noopener">CC BY 4.0</a>）を加工して作成' +
        (made ? "（" + Number(made.slice(0, 4)) + "年" + Number(made.slice(4, 6)) + "月" + Number(made.slice(6, 8)) + "日時点）" : "") +
        "。正確・完全とは限りません。この地図の表示内容について、東京都交通局へ問い合わせないでください。運賃と遅れは出ません。徒歩の時間は直線距離から出した目安です。</p>" + zipSrcHTML();
    }

    // ---- 電車・バスすべて（時刻表なし）：国土数値情報の鉄道・バス停から作った tr/net.json で、所要時間の目安を出す ----
    var NET = null, netWait = null, BUSC = "#3f7f5f";
    var NW = { walk: 80, bend: 1.3, busV: 13000 / 60, busBend: 1.35, busWait: 7, pChg: 2, accR: 1200, accBus: 800, chgR: 500, cbR: 300, bbR: 250 };
    var NKX = Math.cos(35.7 * Math.PI / 180) * 111320, NKY = 110574;
    RT.sys = store.get(KEY.rtsys, "toei") === "all" ? "all" : "toei";
    function rtSys(s) {
      RT.sys = s === "all" ? "all" : "toei";
      store.set(KEY.rtsys, RT.sys);
      rtDrop();
      RT.sel = 0;
      RT.compact = false;
      RT.msg = "";
    }
    // 電車・バスすべてのときは、駅に置きかえる前の場所で調べる
    function rtShow(p) { return RT.sys === "all" && p && p.orig ? p.orig : p; }
    function rtSysHTML() {
      return '<div class="c-rt-sys" role="group" aria-label="使う乗り物">' +
        '<button type="button" data-act="rtsys" data-s="toei" aria-pressed="' + (RT.sys === "all" ? "false" : "true") + '">都営交通<small>時刻表で調べる</small></button>' +
        '<button type="button" data-act="rtsys" data-s="all" aria-pressed="' + (RT.sys === "all" ? "true" : "false") + '">電車・バスすべて<small>時刻表なしの目安</small></button></div>';
    }
    function netLoad() {
      if (NET) { return Promise.resolve(NET); }
      if (!netWait) {
        netWait = fetch(BASE + "tr/net.json").then(function (r) { if (!r.ok) { throw new Error("net"); } return r.json(); })
          .then(function (j) { NET = netPrep(j); return NET; }, function (e) { netWait = null; throw e; });
      }
      return netWait;
    }
    function netPrep(j) {
      var o = j.o, nS = j.S.length, nP = j.P.length, nB = j.B.length, n = nS + nP + nB, i;
      var N = { j: j, nS: nS, nP: nP, nB: nB, lat: new Float64Array(n), lng: new Float64Array(n), ride: [], thr: [], plats: [], brt: [], loop: [] };
      for (i = 0; i < nS; i++) { N.lat[i] = (o[0] + j.S[i][1]) / 1e5; N.lng[i] = (o[1] + j.S[i][2]) / 1e5; N.plats.push([]); }
      for (i = 0; i < nP; i++) { N.lat[nS + i] = (o[0] + j.P[i][2]) / 1e5; N.lng[nS + i] = (o[1] + j.P[i][3]) / 1e5; N.ride.push([]); N.thr.push([]); }
      for (i = 0; i < nB; i++) { N.lat[nS + nP + i] = (o[0] + j.B[i][1]) / 1e5; N.lng[nS + nP + i] = (o[1] + j.B[i][2]) / 1e5; N.brt.push([]); }
      j.P.forEach(function (p, k) { N.plats[p[1]].push(k); });
      j.E.forEach(function (e) { N.ride[e[0]].push(e[1], e[2]); N.ride[e[1]].push(e[0], e[2]); });
      j.T.forEach(function (t) { N.thr[t[0]].push(t[1]); N.thr[t[1]].push(t[0]); });
      j.R.forEach(function (r, k) { r[2].forEach(function (b) { N.brt[b].push(k); }); });
      N.toeiL = j.L.map(function (l) { return /^(都営|都電)|^日暮里・舎人ライナー/.test(l[0]); });
      N.toeiR = j.R.map(function (r) { return j.BO[r[0]] === "都営バス"; });
      // 環状の路線（どの駅もとなりが2つ）
      var deg = {}, cnt = {};
      j.P.forEach(function (p, k) { cnt[p[0]] = (cnt[p[0]] || 0) + 1; if (N.ride[k].length === 4) { deg[p[0]] = (deg[p[0]] || 0) + 1; } });
      j.L.forEach(function (l, li) { N.loop[li] = cnt[li] > 2 && deg[li] === cnt[li]; });
      // 近くを探す格子（駅と停留所）
      N.GY = 0.005; N.GX = 0.006; N.grid = {};
      function put(id) { var gk = Math.floor(N.lat[id] / N.GY) + ":" + Math.floor(N.lng[id] / N.GX); (N.grid[gk] || (N.grid[gk] = [])).push(id); }
      for (i = 0; i < nS; i++) { put(i); }
      for (i = 0; i < nB; i++) { put(nS + nP + i); }
      // 駅名の書き方（路面電車だけの駅には「駅」を付けない）と、名前で探す候補
      N.stLabel = [];
      N.ents = [];
      j.S.forEach(function (s, k) {
        var tramOnly = N.plats[k].length && N.plats[k].every(function (p) { return j.L[j.P[p][0]][3] === 2; });
        N.stLabel.push(/駅$/.test(s[0]) || tramOnly ? s[0] : s[0] + "駅");
        var lines = [];
        N.plats[k].forEach(function (p) { var nm = j.L[j.P[p][0]][0]; if (lines.indexOf(nm) < 0) { lines.push(nm); } });
        N.ents.push({ title: N.stLabel[k], sub: lines.slice(0, 3).join("・") + (lines.length > 3 ? "ほか" : ""), key: norm(s[0]), rail: 1, lat: N.lat[k], lng: N.lng[k], nst: k,
          toei: lines.length > 0 && lines.every(isToeiLine) });
      });
      j.B.forEach(function (b, k) {
        var ops = [];
        N.brt[k].forEach(function (r) { var nm = j.BO[j.R[r][0]]; if (ops.indexOf(nm) < 0) { ops.push(nm); } });
        N.ents.push({ title: b[0], sub: "バス停（" + ops.slice(0, 2).join("・") + (ops.length > 2 ? "ほか" : "") + "）", key: norm(b[0]), rail: 0, lat: N.lat[nS + nP + k], lng: N.lng[nS + nP + k] });
      });
      return N;
    }
    function nD(a, b) { var dy = (NET.lat[a] - NET.lat[b]) * NKY, dx = (NET.lng[a] - NET.lng[b]) * NKX; return Math.sqrt(dy * dy + dx * dx); }
    function nDP(id, p) { var dy = (NET.lat[id] - p.lat) * NKY, dx = (NET.lng[id] - p.lng) * NKX; return Math.sqrt(dy * dy + dx * dx); }
    function nWalk(m) { return m * NW.bend / NW.walk; }
    function netEach(lat, lng, r, fn) {
      var N = NET, gy = Math.floor(lat / N.GY), gx = Math.floor(lng / N.GX), ry = Math.ceil(r / NKY / N.GY), rx = Math.ceil(r / NKX / N.GX), dy, dx, i;
      for (dy = -ry; dy <= ry; dy++) {
        for (dx = -rx; dx <= rx; dx++) {
          var c = N.grid[(gy + dy) + ":" + (gx + dx)];
          if (!c) { continue; }
          for (i = 0; i < c.length; i++) {
            var id = c[i], a = (N.lat[id] - lat) * NKY, b = (N.lng[id] - lng) * NKX, m = Math.sqrt(a * a + b * b);
            if (m <= r) { fn(id, m); }
          }
        }
      }
    }
    function nhPush(H, c0, v) {
      var c = H.c, n = H.n, i = c.length;
      c.push(c0); n.push(v);
      while (i > 0) {
        var p = (i - 1) >> 1;
        if (c[p] <= c0) { break; }
        c[i] = c[p]; n[i] = n[p]; i = p;
      }
      c[i] = c0; n[i] = v;
    }
    function nhPop(H) {
      var c = H.c, n = H.n, top = n[0], topc = c[0], lc = c.pop(), ln = n.pop(), len = c.length;
      if (len) {
        var i = 0;
        for (;;) {
          var l = 2 * i + 1, r = l + 1, m = l;
          if (l >= len) { break; }
          if (r < len && c[r] < c[l]) { m = r; }
          if (c[m] >= lc) { break; }
          c[i] = c[m]; n[i] = n[m]; i = m;
        }
        c[i] = lc; n[i] = ln;
      }
      H.k = topc;
      return top;
    }
    // 経路をさがす。opt.pB：電車に乗るたびの重み（分）、opt.pBus：バスに乗るたびの重み、opt.noBus：バスを使わない、opt.toei：都営交通だけ
    // B を渡さないときは、A からどこまで何分で行けるか（tm）を返す（opt.cmax：探す重みの上限）
    function netRoute(A, B, opt) {
      var N = NET, j = N.j, nS = N.nS, base = nS + N.nP, M = base + N.nB, DEST = M, i;
      var cost = new Float64Array(M + 1), tm = new Float64Array(M + 1), prev = new Int32Array(M + 1), how = new Int32Array(M + 1), done = new Uint8Array(M + 1);
      for (i = 0; i <= M; i++) { cost[i] = Infinity; prev[i] = -2; }
      var H = { c: [], n: [], k: 0 }, destP = {}, destB = {}, u, tu, cu, tf = !!opt.toei;
      function lineOK(p) { return !tf || N.toeiL[j.P[p][0]]; }
      function relax(v, t, c, from, h) {
        if (c < cost[v] - 1e-9) { cost[v] = c; tm[v] = t; prev[v] = from; how[v] = h; nhPush(H, c, v); }
      }
      // 長く歩く区間は、10分を超えた分を重く数える（歩くより乗るほうを選びやすくする）
      function wpen(t) { return t > 10 ? (t - 10) * 0.7 : 0; }
      // 駅は、乗り場（路線ごとの駅の位置）まで歩く
      function platsNear(pt, r, fn) {
        netEach(pt.lat, pt.lng, r + 400, function (id) {
          if (id >= nS) { return; }
          var ps = N.plats[id];
          for (var x = 0; x < ps.length; x++) { var m = nDP(nS + ps[x], pt); if (m <= r) { fn(ps[x], m); } }
        });
      }
      if (B) {
        platsNear(B, NW.accR, function (p, m) { if (lineOK(p)) { destP[nS + p] = nWalk(m) + 1; } });
        if (B.nst != null && N.plats[B.nst]) { N.plats[B.nst].forEach(function (p) { if (lineOK(p)) { destP[nS + p] = 1; } }); }
        if (!opt.noBus) { netEach(B.lat, B.lng, NW.accBus, function (id, m) { if (id >= base) { destB[id] = nWalk(m); } }); }
      }
      platsNear(A, NW.accR, function (p, m) {
        if (!lineOK(p)) { return; }
        var tw = nWalk(m) + 1, t = tw + j.L[j.P[p][0]][2] / 10;
        relax(nS + p, t, t + opt.pB + wpen(tw), -1, 8);
      });
      if (A.nst != null && N.plats[A.nst]) {
        N.plats[A.nst].forEach(function (p) { if (!lineOK(p)) { return; } var t = 1 + j.L[j.P[p][0]][2] / 10; relax(nS + p, t, t + opt.pB, -1, 8); });
      }
      if (!opt.noBus) { netEach(A.lat, A.lng, NW.accBus, function (id, m) { if (id >= base) { var t = nWalk(m); relax(id, t, t + wpen(t), -1, 1); } }); }
      function near(v, m) {
        var t;
        if (v === u) { return; }
        if (v < nS) {
          if (u < nS) { t = nWalk(m) + 2; relax(v, tu + t, cu + t + NW.pChg + wpen(t), u, 2); }
          else if (m <= NW.cbR) { t = nWalk(m) + 1; relax(v, tu + t, cu + t + NW.pChg + wpen(t), u, 2); }
        } else if (v >= base && !opt.noBus) {
          if (u < nS ? m <= NW.cbR : m <= NW.bbR) { t = nWalk(m) + (u < nS ? 1 : 0); relax(v, tu + t, cu + t + NW.pChg + wpen(t), u, 2); }
        }
      }
      while (H.c.length) {
        u = nhPop(H);
        cu = H.k;
        if (done[u] || cu > cost[u] + 1e-9) { continue; }
        if (opt.cmax && cu > opt.cmax) { break; }
        done[u] = 1;
        if (u === DEST) { break; }
        tu = tm[u];
        if (u < nS) {
          // 乗り換え：駅の中を歩いて、別の路線の乗り場へ
          var ps = N.plats[u];
          for (i = 0; i < ps.length; i++) {
            var p = ps[i];
            if (!lineOK(p)) { continue; }
            var w = j.L[j.P[p][0]][2] / 10 + 0.7 * nWalk(nD(u, nS + p)) + 1;
            relax(nS + p, tu + w, cu + w + opt.pB, u, 3);
          }
          netEach(N.lat[u], N.lng[u], NW.chgR, near);
        } else if (u < base) {
          var p0 = u - nS, rd = N.ride[p0], th = N.thr[p0];
          if (destP[u] != null) { relax(DEST, tu + destP[u], cu + destP[u] + wpen(destP[u]), u, 9); }
          for (i = 0; i < rd.length; i += 2) { relax(nS + rd[i], tu + rd[i + 1] / 10, cu + rd[i + 1] / 10, u, 4); }
          for (i = 0; i < th.length; i++) { if (lineOK(th[i])) { relax(nS + th[i], tu, cu, u, 5); } }
          var c0 = j.P[p0][1], wa = 0.7 * nWalk(nD(u, c0)) + 1;
          relax(c0, tu + wa, cu + wa, u, 6);
        } else {
          if (destB[u] != null) { relax(DEST, tu + destB[u], cu + destB[u] + wpen(destB[u]), u, 7); }
          if (!opt.noBus) {
            var rts = N.brt[u - base];
            for (var q = 0; q < rts.length; q++) {
              if (how[u] === 1000 + rts[q] || (tf && !N.toeiR[rts[q]])) { continue; }
              var st = j.R[rts[q]][2];
              for (var z = 0; z < st.length; z++) {
                var b2 = base + st[z];
                if (b2 === u) { continue; }
                var bt = NW.busWait + Math.max(1.5, nD(u, b2) * NW.busBend / NW.busV);
                relax(b2, tu + bt, cu + bt + opt.pBus, u, 1000 + rts[q]);
              }
            }
          }
          netEach(N.lat[u], N.lng[u], NW.cbR, near);
        }
      }
      if (!B) { return { tm: tm, cost: cost }; }
      if (cost[DEST] === Infinity) { return null; }
      var path = [], v = DEST;
      while (v >= 0) { path.push(v); v = prev[v]; }
      path.reverse();
      return netLegs(path, tm, how, A, B);
    }
    // 方面：降りる駅の先へ、いちばんまっすぐ進んだ終点。環状の路線は、山手線だけ外回り・内回り
    function netDir(ps) {
      var N = NET, j = N.j, n = ps.length, li = j.P[ps[0]][0], dm = j.L[li][4];
      if (n < 2) { return ""; }
      if (N.loop[li]) {
        if (j.L[li][0] !== "JR山手線") { return ""; }
        var cnt = 0, a0 = ps[0], a1 = ps[1];
        j.P.forEach(function (p) { if (p[0] === li) { cnt++; } });
        return ((a1 - a0 + cnt) % cnt === 1) ? "外回り" : "内回り";
      }
      var prevP = ps[n - 2], cur = ps[n - 1], seen = {};
      seen[prevP] = 1;
      for (var g = 0; g < 300; g++) {
        seen[cur] = 1;
        var rd = N.ride[cur], best = -1, bc = -2, vx = N.lng[N.nS + cur] - N.lng[N.nS + prevP], vy = N.lat[N.nS + cur] - N.lat[N.nS + prevP];
        for (var k = 0; k < rd.length; k += 2) {
          var q = rd[k];
          if (seen[q]) { continue; }
          var wx = N.lng[N.nS + q] - N.lng[N.nS + cur], wy = N.lat[N.nS + q] - N.lat[N.nS + cur];
          var cs = (vx * wx + vy * wy) / ((Math.sqrt(vx * vx + vy * vy) * Math.sqrt(wx * wx + wy * wy)) || 1);
          if (cs > bc) { bc = cs; best = q; }
        }
        if (best < 0) { break; }
        prevP = cur;
        cur = best;
      }
      if (cur === ps[n - 1] || N.ride[cur].length !== 2) { return ""; }
      var tn = j.S[j.P[cur][1]][0];
      return dm && dm[tn] ? dm[tn] : tn + "方面";
    }
    // 道のりを、徒歩・電車・バスの区間にまとめる
    function netLegs(path, tm, how, A, B) {
      var N = NET, j = N.j, nS = N.nS, base = nS + N.nP, legs = [], cur = null, i;
      function walk(m, w, mid) {
        var last = legs[legs.length - 1];
        if (last && last.k === "walk") { last.m += m; last.w += w; return; }
        legs.push({ k: "walk", m: m, w: w, mid: mid });
      }
      for (i = 0; i < path.length; i++) {
        var u = i ? path[i - 1] : -1, v = path[i], h = how[v], dt = tm[v] - (u >= 0 ? tm[u] : 0);
        if (h === 8) {
          var m8 = nDP(v, A), w8 = nWalk(m8) + 1, wt = j.L[j.P[v - nS][0]][2] / 10;
          if (A.nst === j.P[v - nS][1]) { m8 = 0; w8 = 1; legs.push({ k: "in", w: 1 }); } else { walk(m8, w8, 0); }
          cur = { k: "rail", li: j.P[v - nS][0], ps: [v - nS], w: wt, wait: wt };
          legs.push(cur);
        } else if (h === 1) { walk(nDP(v, A), dt, 0); }
        else if (h === 9) { cur = null; if (B.nst === j.P[u - nS][1]) { legs.push({ k: "in", w: dt }); } else { walk(nDP(u, B), dt, 0); } }
        else if (h === 3) {
          cur = { k: "rail", li: j.P[v - nS][0], ps: [v - nS], w: dt, wait: j.L[j.P[v - nS][0]][2] / 10 };
          legs.push(cur);
        } else if (h === 4) { cur.ps.push(v - nS); cur.w += dt; }
        else if (h === 5) {
          cur = { k: "rail", li: j.P[v - nS][0], ps: [v - nS], w: 0, wait: 0, thru: 1 };
          legs.push(cur);
        } else if (h === 6) { cur.w += dt; cur = null; }
        else if (h === 2) { walk(v < nS && u < nS ? nD(u, v) : nD(u, v), dt, 1); }
        else if (h >= 1000) {
          var a = u - base, b = v - base, rs = [];
          N.brt[a].forEach(function (r) { if (N.brt[b].indexOf(r) >= 0) { rs.push(r); } });
          if (rs.indexOf(h - 1000) < 0) { rs.unshift(h - 1000); }
          legs.push({ k: "bus", a: a, b: b, rs: rs, w: dt, wait: NW.busWait });
        } else if (h === 7) { walk(nDP(u, B), dt, 0); }
      }
      var J = { legs: legs, total: tm[path[path.length - 1]], rides: 0, walk: 0, maxW: 0, bus: 0, key: "" };
      legs.forEach(function (g) {
        if (g.k === "in") { return; }
        if (g.k === "walk") { J.walk += g.w; J.maxW = Math.max(J.maxW, g.w); }
        else if (g.k === "rail") {
          if (!g.thru) { J.rides++; J.key += "r" + j.P[g.ps[0]][1] + ">"; }
          g.dir = netDir(g.ps);
          J.key += j.P[g.ps[g.ps.length - 1]][1] + "|";
        } else { J.rides++; J.bus++; J.key += "b" + g.a + ">" + g.b + "|"; }
      });
      J.walk = Math.round(J.walk);
      return J;
    }
    function netRun() {
      var A = rtShow(RT.from), B = rtShow(RT.to), list = [], seen = {};
      [{ pB: 3, pBus: 5 }, { pB: 3, pBus: 5, noBus: 1 }, { pB: 12, pBus: 14 }].forEach(function (o) {
        var J = netRoute(A, B, o);
        if (J && J.rides && !seen[J.key]) { seen[J.key] = 1; list.push(J); }
      });
      list.sort(function (a, b) { return a.total - b.total || a.rides - b.rides; });
      RT.res = { net: 1, list: list.slice(0, 3), walkM: meters(A, B) };
      if (!list.length) {
        var nearA = 0, nearB = 0;
        netEach(A.lat, A.lng, NW.accR, function () { nearA = 1; });
        netEach(B.lat, B.lng, NW.accR, function () { nearB = 1; });
        RT.res.none = !nearA ? "from" : !nearB ? "to" : "x";
      }
      RT.sel = 0;
    }
    function netGo() {
      var gk = ++goTok;
      RT.busy = NET ? "経路を調べています" : "駅とバス停のデータを読み込んでいます";
      RT.msg = "";
      RT.edit = "";
      rtPaintForm();
      rtPaintRes();
      netLoad().then(function () {
        setTimeout(function () {
          if (gk !== goTok) { return; }
          try { netRun(); } catch (e) { if (window.console) { window.console.error(e); } RT.res = null; RT.msg = "経路を調べられませんでした。"; }
          RT.busy = "";
          RT.compact = !!(RT.res && RT.res.list && RT.res.list.length);
          rtPaintForm();
          rtPaintRes();
          rtDraw(true);
          rtSee();
        }, 20);
      }, function () {
        if (gk !== goTok) { return; }
        RT.busy = "";
        RT.msg = "駅とバス停のデータを読み込めませんでした。通信の状態を確かめて、もう一度押してください。";
        rtPaintRes();
      });
    }
    // 電車・バスすべてのときは、最寄りの駅に置きかえず、選んだ場所のまま調べる
    function netResolveGo() {
      ["from", "to"].forEach(function (k) {
        var p = RT[k];
        if (p && p.wait && !p.locating) { RT[k] = p.src; }
      });
      RT.busy = "";
      if (RT.from && RT.from.locating) { if (rtIn()) { rtPaintForm(); } return; }
      if (!rtIn()) { return; }
      if (RT.from && RT.to) { rtGo(); return; }
      if (RT.edit && RT.q) { rtPaintRes(); return; }
      RT.edit = !RT.from ? "from" : "to";
      rtPaintForm(true);
      rtPaintRes();
      rtDraw(false);
    }
    // 都営の路線か（都営地下鉄・都電荒川線＝東京さくらトラム・日暮里・舎人ライナー）。イチョウの印は都営だけに付ける
    function isToeiLine(name) { return /^(都営|都電|東京さくらトラム|日暮里・舎人ライナー)/.test(String(name || "")); }
    function netChip(li) {
      var ln = NET.j.L[li];
      return '<span class="c-rt-chip" style="--c:' + esc(ln[1]) + ";--t:" + rtInk(ln[1]) + '">' + icon(isToeiLine(ln[0]) ? "train" : "rail") + esc(ln[0].replace(/（.*）$/, "")) + "</span>";
    }
    function netBusNames(g) {
      var j = NET.j, by = {}, ops = [];
      g.rs.forEach(function (r) {
        var op = j.BO[j.R[r][0]];
        if (!by[op]) { by[op] = []; ops.push(op); }
        by[op].push(j.R[r][1]);
      });
      return ops.map(function (op) { return { op: op, rts: by[op] }; });
    }
    function netBusChip(g) {
      var x = netBusNames(g)[0];
      return '<span class="c-rt-chip" style="--c:' + BUSC + ';--t:#fff">' + icon("bus") + esc(x.op.replace(/のコミュニティバス$/, "コミュニティバス")) + "</span>";
    }
    function netLegsHTML(J, fn, tn) {
      var N = NET, j = N.j, items = [], h = "";
      function nodeHTML(x) {
        return '<li class="c-rt-node' + (x.cls ? " " + x.cls : "") + '"' + (x.c ? ' style="--c:' + esc(x.c) + '"' : "") + '><span class="c-rt-t"></span><span class="c-rt-dot"></span><span class="c-rt-pl">' + esc(x.name) + (x.u ? '<span class="c-rt-u">' + x.u + "</span>" : "") + "</span></li>";
      }
      function node(name, cls, c, u) {
        var last = items[items.length - 1];
        if (h) { items.push(h); h = ""; }
        else if (last && typeof last === "object" && last.name === name) {
          last.cls = last.cls || cls; last.c = last.c || c; last.u = last.u || u;
          return "";
        }
        items.push({ name: name, cls: cls, c: c, u: u });
        return "";
      }
      function walk(g, what) {
        var w = Math.max(1, Math.round(g.w)), long = w > LONG_WALK;
        return '<li class="c-rt-walk' + (long ? " is-long" : "") + '"><span class="c-rt-t"></span><span class="c-rt-bar"></span><span class="c-rt-tx">' + icon("walk") +
          what + " 約" + w + "分" + (g.m >= 50 ? "（" + fmtDist(g.m * NW.bend) + "）" : "") + (long ? '<em class="c-rt-warn">歩く時間が長い区間です</em>' : "") + "</span></li>";
      }
      node(fn || rtShow(RT.from).name, "is-end");
      J.legs.forEach(function (g, i) {
        var nx = J.legs[i + 1];
        if (g.k === "in") { return; }
        if (g.k === "walk") {
          h += walk(g, g.mid ? "乗り換えで徒歩" : "徒歩");
          return;
        }
        if (g.k === "rail") {
          var ln = j.L[g.li], nst = g.ps.length - 1;
          if (g.thru) {
            h += '<li class="c-rt-walk is-chg"><span class="c-rt-t"></span><span class="c-rt-bar"></span><span class="c-rt-tx">' + esc(ln[0]) + "に直通（乗ったまま）</span></li>";
          } else {
            node(N.stLabel[j.P[g.ps[0]][1]], "", ln[1], "乗る");
          }
          h += '<li class="c-rt-ride" style="--c:' + esc(ln[1]) + '"><span class="c-rt-t"></span><span class="c-rt-bar"></span><span class="c-rt-tx">' + netChip(g.li) +
            (g.dir ? '<span class="c-rt-hd">' + esc(g.dir) + "</span>" : "") + "<small>" + nst + "駅先・約" + Math.max(1, Math.round(g.w)) + "分" +
            (g.wait ? "（待ち約" + Math.round(g.wait) + "分を含む）" : "") + "</small></span></li>";
          if (!(nx && nx.k === "rail" && nx.thru)) { node(N.stLabel[j.P[g.ps[g.ps.length - 1]][1]], "", ln[1], "降りる"); }
          return;
        }
        var names = netBusNames(g);
        node(j.B[g.a][0], "", BUSC, "乗る");
        h += '<li class="c-rt-ride" style="--c:' + BUSC + '"><span class="c-rt-t"></span><span class="c-rt-bar"></span><span class="c-rt-tx">' + netBusChip(g) +
          "<small>約" + Math.max(1, Math.round(g.w)) + "分（待ち約" + g.wait + "分を含む）</small>" +
          names.map(function (x) { return '<span class="c-rt-rts">' + esc(x.op) + "：" + esc(x.rts.slice(0, 6).join("・")) + (x.rts.length > 6 ? "ほか" : "") + "</span>"; }).join("") + "</span></li>";
        node(j.B[g.b][0], "", BUSC, "降りる");
      });
      node(tn || rtShow(RT.to).name, "is-end");
      if (h) { items.push(h); }
      return '<ol class="c-rt-legs">' + items.map(function (x) { return typeof x === "object" ? nodeHTML(x) : x; }).join("") + "</ol>";
    }
    function netResHTML() {
      if (RT.busy) { return '<p class="c-rt-msg is-busy">' + esc(RT.busy) + "</p>"; }
      if (RT.msg) { return '<p class="c-rt-msg is-warn">' + esc(RT.msg) + "</p>"; }
      var R = RT.res, h = "";
      if (!R || !R.net) { return ""; }
      var A = rtShow(RT.from), B = rtShow(RT.to);
      var ww = Math.max(1, Math.round(nWalk(R.walkM))), fast = R.list.length ? Math.min.apply(null, R.list.map(function (x) { return x.total; })) : Infinity;
      if (ww <= 30) { h += '<p class="c-rt-walkall">' + icon("walk") + "歩くと約" + ww + "分（" + fmtDist(R.walkM * NW.bend) + "）" + (ww <= fast ? "。電車やバスを使うより早く着きます" : "") + "</p>"; }
      if (R.none) {
        return h + '<p class="c-rt-msg is-warn">' + (R.none === "from" ? "出発地の近く（1.2km以内）に、駅・バス停がありません。" : R.none === "to" ? "到着地の近く（1.2km以内）に、駅・バス停がありません。" : "電車・バスを使う経路が見つかりませんでした。") + "</p>";
      }
      function lo(f) { return Math.min.apply(null, R.list.map(f)); }
      function hi(f) { return Math.max.apply(null, R.list.map(f)); }
      function fT(x) { return Math.round(x.total); }
      function fR(x) { return x.rides; }
      function fW(x) { return x.walk; }
      var minT = lo(fT) < hi(fT) ? lo(fT) : -1, minR = lo(fR) < hi(fR) ? lo(fR) : -1, minW = lo(fW) < hi(fW) ? lo(fW) : -1;
      R.list.forEach(function (J, i) {
        var on = i === RT.sel, tags = [];
        if (R.list.length > 1) {
          if (fT(J) === minT) { tags.push("早い"); }
          if (J.rides === minR) { tags.push("乗り換え少"); }
          if (J.walk === minW) { tags.push("歩き少"); }
          if (!J.bus && R.list.some(function (x) { return x.bus; })) { tags.push("バスなし"); }
        }
        h += '<div class="c-rt-opt' + (on ? " is-on" : "") + '"><button type="button" class="c-rt-head" data-act="rtopt" data-i="' + i + '" aria-expanded="' + (on ? "true" : "false") + '">' +
          '<span class="c-rt-tm"><span class="c-rt-u">約</span><b>' + rtDur(Math.max(1, Math.round(J.total))) + '</b><span class="c-rt-u">（目安）</span>' +
          (tags.length ? '<span class="c-rt-tags">' + tags.map(function (t) { return "<i>" + t + "</i>"; }).join("") + "</span>" : "") + "</span>" +
          '<span class="c-rt-meta">' + (J.rides > 1 ? "乗り換え" + (J.rides - 1) + "回" : J.rides ? "乗り換えなし" : "歩くだけ") + "・徒歩" + J.walk + "分" +
          (J.maxW > LONG_WALK ? '<em class="c-rt-warn">歩く時間が長い</em>' : "") + "</span>" +
          '<span class="c-rt-chips">' + J.legs.filter(function (g) { return (g.k === "rail" && !g.thru) || g.k === "bus"; }).map(function (g) { return g.k === "rail" ? netChip(g.li) : netBusChip(g); }).join('<span class="c-rt-sep"></span>') + "</span></button>";
        if (on) { h += netLegsHTML(J); }
        h += "</div>";
      });
      h += '<p class="c-note c-rt-est">時刻表を使わない目安です。発車の時刻、待ち時間、快速・急行が止まる駅は分かりません。バスは、乗る系統と降りる停留所を、乗り場の案内で確かめてください。</p>' +
        '<a class="c-act c-rt-gm" href="https://www.google.com/maps/dir/?api=1&amp;origin=' + A.lat.toFixed(6) + "," + A.lng.toFixed(6) + "&amp;destination=" + B.lat.toFixed(6) + "," + B.lng.toFixed(6) +
        '&amp;travelmode=transit" target="_blank" rel="noopener">' + icon("ext") + "Googleマップで時刻を確かめる</a>";
      return h;
    }
    function netSrcHTML() {
      var v = NET ? NET.j.ver : "";
      return '<p class="c-rt-src">駅・路線・バス停：「<a href="https://nlftp.mlit.go.jp/ksj/" target="_blank" rel="noopener">国土数値情報</a>（鉄道・バス停留所）」（国土交通省）を加工して作成' +
        (v ? "（" + esc(v) + "）" : "") + "。所要時間は、駅と駅・停留所と停留所の距離から出した目安で、時刻表は使っていません。バスの系統は2022年度の調べで、止まる順番と本数は分かりません。運賃と遅れは出ません。</p>";
    }
    function netDraw(fit) {
      if (!rtLayer) { rtLayer = L.layerGroup().addTo(map); }
      rtLayer.clearLayers();
      var pts = [], R = RT.res, J = R && R.net && R.list && R.list[RT.sel], N = NET;
      function walkLine(a, b) {
        L.polyline([a, b], { color: "#fff", weight: 7, opacity: 0.9, lineCap: "round", interactive: false }).addTo(rtLayer);
        L.polyline([a, b], { color: ink, weight: 3.5, opacity: 0.95, dashArray: "1 8", lineCap: "round", interactive: false }).addTo(rtLayer);
      }
      function stops(ll, col) {
        ll.forEach(function (p, i) {
          var end = i === 0 || i === ll.length - 1;
          L.circleMarker(p, { radius: end ? 6 : 3, color: end ? ink : col, weight: end ? 2.5 : 1.5, fillColor: "#fff", fillOpacity: 1, interactive: false }).addTo(rtLayer);
          pts.push({ lat: p[0], lng: p[1] });
        });
      }
      var A = rtShow(RT.from), B = rtShow(RT.to);
      if (J && N && A && B) {
        var prev = [A.lat, A.lng];
        J.legs.forEach(function (g) {
          var ll, col;
          if (g.k === "rail") {
            col = N.j.L[g.li][1];
            ll = g.ps.map(function (p) { return [N.lat[N.nS + p], N.lng[N.nS + p]]; });
            if (!g.thru) { walkLine(prev, ll[0]); }
            L.polyline(ll, { color: "#fff", weight: 10, opacity: 0.9, lineCap: "round", lineJoin: "round", interactive: false }).addTo(rtLayer);
            L.polyline(ll, { color: col, weight: 6, opacity: 1, lineCap: "round", lineJoin: "round", interactive: false }).addTo(rtLayer);
          } else if (g.k === "bus") {
            var base = N.nS + N.nP;
            col = BUSC;
            ll = [[N.lat[base + g.a], N.lng[base + g.a]], [N.lat[base + g.b], N.lng[base + g.b]]];
            walkLine(prev, ll[0]);
            L.polyline(ll, { color: "#fff", weight: 10, opacity: 0.9, lineCap: "round", interactive: false }).addTo(rtLayer);
            L.polyline(ll, { color: col, weight: 5, opacity: 1, dashArray: "10 7", lineCap: "round", interactive: false }).addTo(rtLayer);
          } else { return; }
          stops(ll, col);
          prev = ll[ll.length - 1];
        });
        walkLine(prev, [B.lat, B.lng]);
      }
      [["from", "出発"], ["to", "到着"]].forEach(function (x) {
        var p = rtShow(RT[x[0]]);
        if (!p || p.lat == null) { return; }
        pts.push(p);
        L.marker([p.lat, p.lng], { icon: L.divIcon({ className: "c-rtpt is-" + x[0], html: "<span>" + x[1] + "</span>", iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: 3500 }).addTo(rtLayer);
      });
      if (fit && pts.length) { rtFit(pts); }
    }
    function rtLeave() {
      if (!RT) { return; }
      if (RT.pick) { rtPickStop(); }
      if (rtLayer) { rtLayer.clearLayers(); }
      if (rtIn() && RT.res && pinLayer) { setTimeout(function () { pinLayer.redraw(); }, 0); } // 隠していたピンを戻す
    }
    function rtIn() { return S.panel && S.panel.type === "route" && !sheet.hidden; }
    // ---- 最寄りの駅：1km以内に都営の鉄道駅があれば駅、なければ都バスの停留所も含めていちばん近い乗り場 ----
    var NEAR_RAIL_M = 1000, NEAR_MAX_M = 8000, geoSt = "";
    try {
      if (navigator.permissions && navigator.permissions.query) {
        navigator.permissions.query({ name: "geolocation" }).then(function (st) {
          geoSt = st.state;
          st.onchange = function () { geoSt = st.state; };
          if (geoSt === "granted" && !pos && HD && HD.on && HD.b && !HD.mv) { locateMe(true); }
        }, function () {});
      }
    } catch (e) {}
    function rtNearSt(pt) {
      if (!TO.entOf) {
        TO.entOf = new Int32Array(TO.n);
        TO.ents.forEach(function (e, i) { e.ss.forEach(function (s) { TO.entOf[s] = i; }); });
      }
      var sR = -1, mR = RT_INF, sA = -1, mA = RT_INF, s, m;
      for (s = 0; s < TO.n; s++) {
        m = meters(pt, { lat: TO.lat[s], lng: TO.lng[s] });
        if (m < mA) { mA = m; sA = s; }
        if (TO.kd[s] < 3 && m < mR) { mR = m; sR = s; }
      }
      if (sR >= 0 && mR <= NEAR_RAIL_M) { return { e: TO.ents[TO.entOf[sR]], m: mR }; }
      return sA >= 0 ? { e: TO.ents[TO.entOf[sA]], m: mA } : null;
    }
    // 場所・現在地 → 最寄りの駅（遠すぎるときは null）
    function rtStPt(p, k) {
      var r = rtNearSt(p);
      if (!r || r.m > NEAR_MAX_M) { return null; }
      return { lat: r.e.lat, lng: r.e.lng, name: r.e.title, me: p.me ? 1 : 0,
        sub: (p.me ? "現在地" : p.name) + (k === "from" ? "から" : "まで") + fmtDist(r.m) + "／" + r.e.sub };
    }
    // 最寄りの駅を調べているあいだの表示
    function rtWait(p, k) { return { wait: k, lat: p.lat, lng: p.lng, name: p.name, sub: "最寄りの駅を調べています", src: p, me: p.me ? 1 : 0 }; }
    var rtTok = 0;
    function rtResolveGo() {
      var tk = ++rtTok;
      if (RT.sys === "all") { netResolveGo(); return; }
      RT.busy = "最寄りの駅を調べています";
      RT.msg = "";
      if (rtIn()) { rtPaintForm(); rtPaintRes(); }
      toLoad().then(function () {
        if (tk !== rtTok) { return; }
        ["from", "to"].forEach(function (k) {
          var p = RT[k];
          if (p && p.wait && !p.locating) {
            var st = rtStPt(p.src, k);
            if (st) { st.orig = p.src; }
            RT[k] = st || (p.me && k === "from" ? null : p.src);
          }
        });
        if (RT.from && RT.from.locating) { if (rtIn()) { rtPaintForm(); } return; }
        RT.busy = "";
        if (!rtIn()) { return; }
        if (RT.from && RT.to) { rtGo(); return; }
        if (RT.edit && RT.q) { rtPaintRes(); return; }
        RT.edit = !RT.from ? "from" : "to";
        rtPaintForm(true);
        rtPaintRes();
        rtDraw(false);
      }, function () {
        if (tk !== rtTok) { return; }
        ["from", "to"].forEach(function (k) { var p = RT[k]; if (p && p.wait && !p.locating) { RT[k] = p.src; } });
        RT.busy = "";
        RT.msg = "時刻表のデータを読み込めませんでした。通信の状態を確かめて、もう一度押してください。";
        if (rtIn()) { rtPaintForm(); rtPaintRes(); }
      });
    }
    function rtSetNear(k, p) {
      RT[k] = rtWait(p, k);
      RT.compact = false;
      RT.edit = "";
      RT.q = "";
      rtDrop();
      rtResolveGo();
    }
    // 現在地を有効にしていれば、出発に現在地の最寄りの駅を入れる
    function rtMeFrom() {
      if (T && T.hp) { return; } // 案内では、出発も名前で入れてもらう
      if (RT.from && !RT.from.me) { return; }
      if (geoSt === "granted" && navigator.geolocation) {
        RT.from = { wait: "from", locating: 1, me: 1, name: "現在地", sub: "現在地を調べています" };
        rtDrop();
        navigator.geolocation.getCurrentPosition(function (q) {
          pos = { lat: q.coords.latitude, lng: q.coords.longitude };
          locateMe(true);
          if (!RT.from || !RT.from.locating) { return; }
          RT.from = rtWait({ lat: pos.lat, lng: pos.lng, name: "現在地", me: 1 }, "from");
          rtResolveGo();
        }, function () {
          if (!RT.from || !RT.from.locating) { return; }
          RT.from = null;
          RT.busy = "";
          if (rtIn()) { RT.edit = "from"; rtPaintForm(true); rtPaintRes(); }
        }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 });
      } else if (pos) {
        RT.from = rtWait({ lat: pos.lat, lng: pos.lng, name: "現在地", me: 1 }, "from");
        rtDrop();
      }
    }
    function rtOpen(dest) {
      if (RT.pick) { rtPickStop(); }
      if (dest) { RT.to = dest.id ? rtWait(dest, "to") : dest; rtDrop(); RT.compact = false; }
      if (dest || !RT.from) { rtMeFrom(); }
      if (!RT.date) { rtNowSet(); }
      var wait = !!((RT.from && RT.from.wait) || (RT.to && RT.to.wait));
      RT.edit = !RT.from ? "from" : !RT.to ? "to" : "";
      RT.q = "";
      if (wait) { RT.busy = "最寄りの駅を調べています"; RT.msg = ""; }
      var h = (RT.sys === "all" ? headHTML("#3d6b8c", "route", "JR・私鉄・地下鉄・バス（時刻表なしの目安）", "電車・バスで行く") :
        headHTML("#0079c2", "train", "地下鉄・都バス・都電・ライナー", "都営交通で行く")) +
        '<div class="c-rt">' + rtSysHTML() + rtFormHTML() + '<div class="c-rt-res" aria-live="polite">' + rtResHTML() + '</div><div class="c-mm-tixbox">' + mmTixBox() + '</div><div class="c-rt-srcbox">' + rtSrcHTML() + "</div></div>";
      showPanel({ type: "route" }, h);
      if (!MM) { mmLoad().then(mmFill); }
      rtSug();
      if (RT.edit) { rtFocus(); rtRaise(); }
      (RT.sys === "all" ? netLoad() : toLoad()).then(function () {
        var sb = $(".c-rt-srcbox", sheet);
        if (sb && rtIn()) { sb.innerHTML = rtSrcHTML(); }
        rtSug();
      }, function () {});
      if (wait) { rtResolveGo(); } else if (RT.from && RT.to && !RT.res) { rtGo(); } else { rtDraw(!!RT.res); }
    }
    // スマホ：出発・到着を名前で選んでいるあいだは、パネルを上まで広げ、選んでいる欄をパネルの上に寄せる
    // （キーボードが出ても、入力欄と候補の一覧が隠れないように）。経路を調べたら元の高さに戻す
    function rtRaise() {
      if (!narrow() || !RT.edit || !rtIn()) { return; }
      if (PS.snap !== "full") { RT.raised = true; setSnap("full"); }
      requestAnimationFrame(function () {
        var row = $(".c-rt-pt.is-edit", sheet), head = $(".c-sh-head", sheet), pick = $(".c-rt-pick", sheet), hh = head ? head.offsetHeight : 0;
        if (!row) { return; }
        // 候補がまだ少なくても欄をパネルの上まで寄せられるように、候補の場所の高さを、広げたパネルの高さに合わせて取っておく
        if (pick) { pick.style.minHeight = Math.max(0, (PS.px || sheet.clientHeight) - hh - row.offsetHeight - 24) + "px"; }
        // 出発は初めから上のほうにあるので寄せない（「都営交通」「電車・バスすべて」の切り替えを見えたままにする）。到着は上に寄せる
        if (RT.edit === "from" && !RT.q) { sheet.scrollTop = 0; }
        else { sheet.scrollTop += row.getBoundingClientRect().top - sheet.getBoundingClientRect().top - hh - 6; }
      });
    }
    function rtLower() {
      if (RT.raised && narrow() && rtIn()) {
        if (PS.snap === "full") { setSnap("half"); }
        sheet.scrollTop = 0;
      }
      RT.raised = false;
    }
    // スマホで結果が出たら、「都営交通」「電車・バスすべて」の切り替えの分だけ送って、経路の時刻が見える位置にする
    function rtSee() {
      var f = $(".c-rt-form.is-compact", sheet), head = $(".c-sh-head", sheet);
      if (!f || !narrow() || !rtIn() || PS.snap !== "half") { return; }
      sheet.scrollTop += f.getBoundingClientRect().top - sheet.getBoundingClientRect().top - (head ? head.offsetHeight : 0) - 8;
    }
    // 指で操作する端末では、開いただけではキーボードを出さない。名前を打って1つ目を選んだとき（RT.kb）は、続けて打てるように次の欄へ移す
    function rtFocus() {
      var q = $(".c-rt-q", sheet);
      if (q && (RT.kb || !(window.matchMedia && window.matchMedia("(pointer: coarse)").matches))) { try { q.focus({ preventScroll: true }); } catch (e) {} }
      RT.kb = false;
    }
    function rtPaintForm(focus) {
      var f = $(".c-rt-form", sheet);
      if (!f || !rtIn()) { return; }
      var d = document.createElement("div");
      d.innerHTML = rtFormHTML();
      f.parentNode.replaceChild(d.firstChild, f);
      rtSug();
      if (focus && RT.edit) { rtFocus(); }
      if (RT.edit) { rtRaise(); }
    }
    function rtPaintRes() {
      var r = $(".c-rt-res", sheet);
      if (r && rtIn()) { r.innerHTML = rtResHTML(); }
    }
    // ---- 郵便番号：zip.json（tools/zip/build.py）で、郵便番号の地域の代表の位置を引く ----
    var ZIP = null, zipWait = null;
    function zipLoad() {
      if (ZIP) { return Promise.resolve(ZIP); }
      if (!zipWait) {
        zipWait = fetch(BASE + "zip.json").then(function (r) { if (!r.ok) { throw new Error("zip"); } return r.json(); })
          .then(function (j) { ZIP = j; return ZIP; }, function (e) { zipWait = null; throw e; });
      }
      return zipWait;
    }
    // 郵便番号らしい入力（「173-0004」「〒1730004」「173」など、3〜7けたの数字）なら数字だけを返す
    function zipQ(q) {
      var w = norm(q).replace(/^〒/, "").replace(/[-‐‑–—―ー−]/g, "");
      return /^\d{3,7}$/.test(w) ? w : "";
    }
    function zipFmt(c) { var t = String(c); while (t.length < 7) { t = "0" + t; } return t.slice(0, 3) + "-" + t.slice(3); }
    // 入力した数字で始まる郵便番号（番号の小さい順に12件まで）
    function zipFind(d) {
      var Z = ZIP.Z, u = Math.pow(10, 7 - d.length), lo = Number(d) * u, hi = (Number(d) + 1) * u, a = 0, b = Z.length, m, out = [];
      while (a < b) { m = (a + b) >> 1; if (Z[m][0] < lo) { a = m + 1; } else { b = m; } }
      for (; a < Z.length && Z[a][0] < hi && out.length < 12; a++) {
        out.push({ z: { code: zipFmt(Z[a][0]), name: ZIP.A[Z[a][1]], lat: Z[a][2] / 1e5, lng: Z[a][3] / 1e5 } });
      }
      return out;
    }
    function zipSrcHTML() {
      var d = ZIP && ZIP.made ? ZIP.made.split("-") : null;
      return '<p class="c-rt-src">郵便番号：日本郵便「郵便番号データ」' + (d ? "（" + Number(d[0]) + "年" + Number(d[1]) + "月" + Number(d[2]) + "日時点）" : "") +
        '。郵便番号の地域の位置は、<a href="https://github.com/geolonia/japanese-addresses" target="_blank" rel="noopener">Geolonia 住所データ</a>' +
        '（<a href="https://creativecommons.org/licenses/by/4.0/deed.ja" target="_blank" rel="noopener">CC BY 4.0</a>）の町丁目の代表点から出した目安です。</p>';
    }
    // ents＝駅と停留所の一覧（渡さないときは、経路の画面で選んでいる方）
    function rtFind(q, ents) {
      var w = norm(q), out = [], rq = /[ぁ-ゖ]/.test(w) ? rk(kr(w)) : /^[a-z][a-z' \-]*$/.test(w) ? rk(w) : "";
      if (!ents) { ents = RT.sys === "all" ? (NET && NET.ents) : (TO && TO.ents); }
      if (!w || !ents) { return out; }
      if (rq.length < 2) { rq = ""; }
      if (RT.sys !== "all" && NET && ents === (TO && TO.ents)) {
        NET.ents.forEach(function (e) {
          var i1 = e.rail && !e.toei ? e.key.indexOf(w) : -1;
          if (i1 < 0 || ents.some(function (t) { return t.rail && t.title === e.title; })) { return; }
          out.push({ nt: e, sc: (i1 === 0 ? 0.05 : 3.05) + e.key.length / 100 });
        });
      }
      ents.forEach(function (e) {
        var i1 = e.key.indexOf(w), i2 = e.kkey ? e.kkey.indexOf(w) : -1;
        if (i2 < 0 && rq && e.rkey) { i2 = e.rkey.indexOf(rq); }
        if (i1 < 0 && i2 < 0) { return; }
        out.push({ e: e, sc: (i1 === 0 || i2 === 0 ? 0 : 3) + (e.rail ? 0 : 1) + e.key.length / 100 });
      });
      pins.forEach(function (it) {
        var key = norm(it.name), i1 = key.indexOf(w);
        if (i1 < 0) { return; }
        out.push({ it: it, sc: (i1 === 0 ? 1.5 : 4.5) + key.length / 100 });
      });
      // まだ読んでいない区の場所は、目次（q.json）の名前で探す。選んだときに、位置を読む
      (RT_IX || []).forEach(function (e) {
        if (byId[e[0]]) { return; }
        var key = norm(e[2]), i1 = key.indexOf(w);
        if (i1 < 0) { return; }
        out.push({ ix: e, sc: (i1 === 0 ? 1.5 : 4.5) + key.length / 100 });
      });
      out.sort(function (a, b) { return a.sc - b.sc; });
      return out.slice(0, 12);
    }
    var RT_IX = null;
    function rtSug() {
      var ul = $(".c-rt-sug", sheet);
      if (!ul) { return; }
      if (!RT.q) { RT.sug = []; ul.innerHTML = ""; return; }
      if (X && !RT_IX) { qIndex().then(function (Q) { if (Q.q.length && !RT_IX) { RT_IX = Q.q; if (rtIn() && RT.q) { rtSug(); } } }); }
      var zq = zipQ(RT.q);
      if (zq) {
        if (!ZIP) {
          RT.sug = [];
          ul.innerHTML = '<li class="c-rt-sugmsg">郵便番号の一覧を読み込んでいます</li>';
          zipLoad().then(function () {
            var sb = $(".c-rt-srcbox", sheet);
            if (sb && rtIn()) { sb.innerHTML = rtSrcHTML(); }
            if (zipQ(RT.q)) { rtSug(); }
          }, function () {
            var u = $(".c-rt-sug", sheet);
            if (u && zipQ(RT.q)) { u.innerHTML = '<li class="c-rt-sugmsg">郵便番号の一覧を読み込めませんでした。通信の状態を確かめてください。</li>'; }
          });
          return;
        }
        RT.sug = zipFind(zq);
        ul.innerHTML = RT.sug.length ? RT.sug.map(function (x, i) {
          return '<li><button type="button" data-act="rtset" data-i="' + i + '">' + icon("zip") +
            '<span class="c-rt-sugt"><b>〒' + esc(x.z.code) + "</b><small>" + esc(x.z.name) + "</small></span></button></li>";
        }).join("") : '<li class="c-rt-sugmsg">' + (zq.length === 7 ? "この郵便番号は見つかりませんでした。" : "この番号で始まる郵便番号は見つかりませんでした。") +
          "東京都と、周りの埼玉県・千葉県・神奈川県の郵便番号で探せます。</li>";
        return;
      }
      if (!(RT.sys === "all" ? NET : TO)) { ul.innerHTML = '<li class="c-rt-sugmsg">駅と停留所の一覧を読み込んでいます</li>'; return; }
      RT.sug = rtFind(RT.q);
      // 都営の駅に当てはまるものがないときだけ、ほかの鉄道の駅の一覧も読む（通信を増やさないため）
      if (RT.sys !== "all" && !NET && !RT.sug.some(function (x) { return x.e && x.e.rail; })) { netLoad().then(function () { if (rtIn() && RT.q) { rtSug(); } }, function () {}); }
      ul.innerHTML = RT.sug.length ? RT.sug.map(function (x, i) {
        if (x.nt) {
          return '<li><button type="button" data-act="rtset" data-i="' + i + '">' + icon("rail") + '<span class="c-rt-sugt"><b>' + esc(x.nt.title) + "</b><small>" + esc(x.nt.sub) + "（近くの都営の駅・停留所から）</small></span></button></li>";
        }
        var t = x.e ? x.e.title : x.it ? x.it.name : x.ix[2], s = x.e ? x.e.sub : x.it ? CATS[x.it.cat].short + "（地図の場所）" : AREAS[x.ix[1]] + "（地図の場所）";
        return '<li><button type="button" data-act="rtset" data-i="' + i + '">' + icon(x.e ? (x.e.rail ? (RT.sys === "all" && !x.e.toei ? "rail" : "train") : "bus") : "pin") +
          '<span class="c-rt-sugt"><b>' + esc(t) + "</b><small>" + esc(s) + "</small></span></button></li>";
      }).join("") : '<li class="c-rt-sugmsg">見つかりませんでした。駅名・停留所名は一部だけでも探せます。郵便番号でも探せます。</li>';
    }
    function rtSetPt(k, p) {
      RT[k] = p;
      RT.compact = false;
      RT.edit = "";
      RT.q = "";
      rtDrop();
      if (!rtIn()) { return; }
      if (RT.from && RT.to) { rtGo(); return; }
      RT.edit = !RT.from ? "from" : "to";
      rtPaintForm(true);
      rtDraw(false);
    }
    function rtChoose(x) {
      var k = RT.edit;
      if (!k || !x) { return; }
      RT.kb = document.activeElement === $(".c-rt-q", sheet) || !!RT.q;
      if (x.nt) { rtSetNear(k, { lat: x.nt.lat, lng: x.nt.lng, name: x.nt.title, sub: x.nt.sub }); }
      else if (x.e) { rtSetPt(k, { lat: x.e.lat, lng: x.e.lng, name: x.e.title, sub: x.e.sub, nst: x.e.nst }); }
      else if (x.z) { rtSetNear(k, { lat: x.z.lat, lng: x.z.lng, name: "〒" + x.z.code + " " + x.z.name, sub: "郵便番号の地域" }); }
      else if (x.ix) {
        ensureIds([x.ix[0]], function () {
          var it = byId[x.ix[0]];
          if (!rtIn()) { return; }
          if (it && it.lat !== null) { rtSetNear(k, { lat: it.lat, lng: it.lng, name: it.name, sub: CATS[it.cat].short, id: it.id }); }
          else { toast("「" + x.ix[2] + "」の位置を読み込めませんでした"); }
        });
      }
      else { rtSetNear(k, { lat: x.it.lat, lng: x.it.lng, name: x.it.name, sub: CATS[x.it.cat].short, id: x.it.id }); }
    }
    function rtMe(k) {
      if (!navigator.geolocation) { toast("このブラウザでは現在地を取得できません"); return; }
      toast("現在地を取得しています");
      navigator.geolocation.getCurrentPosition(function (p) {
        pos = { lat: p.coords.latitude, lng: p.coords.longitude };
        locateMe(true);
        rtSetNear(k, { lat: pos.lat, lng: pos.lng, name: "現在地", me: 1 });
      }, function () { toast("現在地を取得できませんでした。ブラウザで位置情報の利用を許可してください。"); },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
    }
    function rtPickStart(k) {
      RT.pick = k;
      RT.edit = "";
      sheet.hidden = true;
      stage.classList.remove("has-sheet");
      stage.classList.add("is-rtpick");
      if (!rtBar) {
        rtBar = document.createElement("div");
        rtBar.className = "c-rtbar";
        rtBar.setAttribute("role", "status");
        stage.appendChild(rtBar);
      }
      rtBar.innerHTML = "<span>地図をタップして、" + (k === "near" ? "中心にする場所" : k === "from" ? "出発する場所" : "行き先") + "を選んでください</span>" +
        '<button type="button" data-act="rtpickx">やめる</button>';
      rtBar.hidden = false;
    }
    function rtPickStop() {
      RT.pick = "";
      stage.classList.remove("is-rtpick");
      if (rtBar) { rtBar.hidden = true; }
    }
    function rtPickEnd(ll, name, it) {
      var k = RT.pick;
      PS.pickAt = Date.now();
      rtPickStop();
      if (k === "near") {
        NR.find = false;
        if (it) { nrGo({ lat: it.lat, lng: it.lng, name: it.name, id: it.id, set: 1 }); }
        else if (ll) { nrGo({ lat: ll.lat, lng: ll.lng, name: name || "地図で選んだ地点", set: 1 }); }
        else if (nrOn()) { nrPanel(0); }
        return;
      }
      if (it && k) {
        // 場所のピン：場所の名前で、最寄りの駅を調べてから
        RT[k] = rtWait({ lat: it.lat, lng: it.lng, name: it.name, sub: CATS[it.cat].short, id: it.id }, k);
        rtDrop();
      } else if (ll && k) { RT[k] = { lat: ll.lat, lng: ll.lng, name: name || "地図で選んだ地点" }; rtDrop(); }
      rtOpen();
    }
    function rtDraw(fit) {
      if (!map) { return; }
      if (pinLayer) { pinLayer.redraw(); }
      if (RT.sys === "all") { netDraw(fit); return; }
      if (!rtLayer) { rtLayer = L.layerGroup().addTo(map); }
      rtLayer.clearLayers();
      var pts = [], R = RT.res, J = R && R.list && R.list[RT.sel];
      function walkLine(a, b) {
        L.polyline([a, b], { color: "#fff", weight: 7, opacity: 0.9, lineCap: "round", interactive: false }).addTo(rtLayer);
        L.polyline([a, b], { color: ink, weight: 3.5, opacity: 0.95, dashArray: "1 8", lineCap: "round", interactive: false }).addTo(rtLayer);
      }
      if (J && RT.from && RT.to) {
        var D = R.D, prev = [RT.from.lat, RT.from.lng];
        J.rides.forEach(function (rd) {
          var ln = TO.j.lines[D.rLine[rd.r]], ll = [], q;
          for (q = rd.bp; q <= rd.ap; q++) { var s = D.seq[D.rSeq[rd.r] + q]; ll.push([TO.lat[s], TO.lng[s]]); }
          walkLine(prev, ll[0]);
          L.polyline(ll, { color: "#fff", weight: 10, opacity: 0.9, lineCap: "round", lineJoin: "round", interactive: false }).addTo(rtLayer);
          L.polyline(ll, { color: ln[1], weight: 6, opacity: 1, lineCap: "round", lineJoin: "round", interactive: false }).addTo(rtLayer);
          ll.forEach(function (p, i) {
            var end = i === 0 || i === ll.length - 1;
            L.circleMarker(p, { radius: end ? 6 : 3, color: end ? ink : ln[1], weight: end ? 2.5 : 1.5, fillColor: "#fff", fillOpacity: 1, interactive: false }).addTo(rtLayer);
            pts.push({ lat: p[0], lng: p[1] });
          });
          prev = ll[ll.length - 1];
        });
        walkLine(prev, [RT.to.lat, RT.to.lng]);
      }
      [["from", "出発"], ["to", "到着"]].forEach(function (x) {
        var p = RT[x[0]];
        if (!p || p.lat == null) { return; }
        pts.push(p);
        L.marker([p.lat, p.lng], { icon: L.divIcon({ className: "c-rtpt is-" + x[0], html: "<span>" + x[1] + "</span>", iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: 3500 }).addTo(rtLayer);
      });
      if (fit && pts.length) { rtFit(pts); }
    }
    function rtFit(pts) {
      var pd = mapPad(), ll = pts.map(function (p) { return [p.lat, p.lng]; });
      if (ll.length === 1) { viewPoint(ll[0][0], ll[0][1], 15); return; }
      // 「出発」「到着」の札（点の上に出る）が、検索欄や右のボタンに隠れないように、上と左右を広めにあける
      map.fitBounds(ll, { paddingTopLeft: [pd.l + 14, pd.t + 26], paddingBottomRight: [pd.r + 14, pd.b], maxZoom: 16 });
    }
    function rtClick(act, b) {
      var k = b.getAttribute("data-k");
      if (act === "rt") {
        menu(legend, false);
        if (rtIn()) { closePanel(); return; }
        toStage();
        rtOpen();
      } else if (act === "rtto" || act === "rttoall") {
        var it = byId[b.getAttribute("data-id")];
        if (!it || !it.pin) { return; }
        rtSys(act === "rttoall" ? "all" : "toei");
        toStage();
        rtOpen({ lat: it.lat, lng: it.lng, name: it.name, sub: CATS[it.cat].short, id: it.id });
      } else if (act === "rtsys") {
        if (b.getAttribute("data-s") === RT.sys) { return; }
        rtSys(b.getAttribute("data-s"));
        rtOpen();
      } else if (act === "rtexpand") {
        RT.compact = false;
        rtPaintForm();
      } else if (act === "rtedit") {
        RT.edit = RT.edit === k ? "" : k;
        RT.q = "";
        rtPaintForm(true);
      } else if (act === "rtme") { rtMe(k); }
      else if (act === "rtmap") { rtPickStart(k); }
      else if (act === "rtpickx") { rtPickEnd(null); }
      else if (act === "rtset") { rtChoose(RT.sug[Number(b.getAttribute("data-i"))]); }
      else if (act === "rtswap") {
        var f = RT.from;
        RT.from = RT.to; RT.to = f; rtDrop();
        if (RT.from && RT.to) { rtGo(); } else { rtPaintForm(); rtPaintRes(); rtDraw(false); }
      } else if (act === "rtmode") {
        RT.mode = b.getAttribute("data-m") === "arr" ? "arr" : "dep";
        if (RT.res) { rtGo(); } else { rtPaintForm(); }
      } else if (act === "rtnow") {
        rtNowSet();
        RT.mode = "dep";
        if (RT.from && RT.to) { rtGo(); } else { rtPaintForm(); }
      } else if (act === "rtgo") { rtGo(); }
      else if (act === "rtopt") {
        var i = Number(b.getAttribute("data-i"));
        RT.sel = i;
        rtPaintRes();
        rtDraw(true);
        var o = $$(".c-rt-opt", sheet)[i];
        if (o && o.scrollIntoView) { o.scrollIntoView({ block: "nearest" }); }
      } else if (act === "rtprev" || act === "rtnext") { rtShift(act === "rtnext" ? 1 : -1); }
    }
    root.addEventListener("focusin", function (e) {
      var t = e.target;
      if (t && t.classList && t.classList.contains("c-rt-q")) { rtRaise(); }
    });
    root.addEventListener("input", function (e) {
      var t = e.target;
      if (t && t.classList && t.classList.contains("c-rt-q")) { var q0 = !!RT.q; RT.q = t.value; rtSug(); if (q0 !== !!RT.q) { rtRaise(); } }
    });
    root.addEventListener("change", function (e) {
      var t = e.target;
      if (!t || !t.classList) { return; }
      if (t.classList.contains("c-rt-date")) { RT.date = t.value || today(); if (RT.res) { rtGo(); } }
      else if (t.classList.contains("c-rt-time")) { RT.time = t.value || "00:00"; if (RT.res) { rtGo(); } }
    });
    root.addEventListener("keydown", function (e) {
      var t = e.target;
      if (e.key === "Enter" && !isIme(e) && t && t.classList && t.classList.contains("c-rt-q")) {
        e.preventDefault();
        if (RT.sug.length) { rtChoose(RT.sug[0]); }
      }
    });
    if (map) { map.on("click", function (e) { if (RT.pick) { rtPickEnd(e.latlng); } }); }


    // ---- 地域通貨・ポイント還元・プレミアム付き商品券（camp.json）。区・市の境目は area.json ----
    var CP = null, cpBy = {}, cpBusy = false, cpFailAt = 0, cpWait = [], cpArea = null, cpAreaBusy = false, cpAreaWait = [], cpLine = null, cpAttr = "", cpFrom = null;
    var CP_ST = { now: "実施中", soon: "開催予定", use: "利用期間中" };
    var CP_ISLE = 35.2; // これより南は、東京の島
    function cpLoad(cb) {
      if (CP) { if (cb) { cb(); } return; }
      if (cb) { cpWait.push(cb); }
      if (cpBusy || Date.now() - cpFailAt < 15000) { return; }
      cpBusy = true;
      fetch(BASE + "camp.json").then(function (r) { if (!r.ok) { throw new Error("camp"); } return r.json(); }).then(function (j) {
        CP = j;
        cpBusy = false;
        cpBy = {};
        (j.items || []).forEach(function (it) { cpBy[it.n] = it; });
        var w = cpWait;
        cpWait = [];
        w.forEach(function (f) { f(); });
        if (S.presets.indexOf("deal") !== -1) { sbBuild(); }
      }, function () {
        cpBusy = false;
        cpFailAt = Date.now();
        if (cpWait.length) { toast("キャンペーンの情報を読み込めませんでした。少し待ってから、もう一度押してください"); }
        cpWait = [];
      });
    }
    function cpToday() { var t = new Date(Date.now() + 9 * 3600e3); return t.getUTCFullYear() + "-" + pad(t.getUTCMonth() + 1) + "-" + pad(t.getUTCDate()); }
    function cpDays(a, b) {
      return Math.round((Date.UTC(+b.slice(0, 4), +b.slice(5, 7) - 1, +b.slice(8, 10)) - Date.UTC(+a.slice(0, 4), +a.slice(5, 7) - 1, +a.slice(8, 10))) / 864e5);
    }
    // ページを開いた日の状態：隠す（null）・実施中・開催予定・利用期間中
    function cpState(it, td) {
      if (it.end && td > it.end) { return null; }
      // 終わりの日がわからないものは、調べた年度が終わったら出さない（いつまでも「実施中」「開催予定」にしない）
      if (!it.end && CP && CP.date && td > (+CP.date.slice(0, 4) + (+CP.date.slice(5, 7) >= 4 ? 1 : 0)) + "-03-31") { return null; }
      if (it.g === "soon") { return it.start && td >= it.start ? "now" : "soon"; }
      if (it.g === "now") { return it.sale && td > it.sale ? "use" : "now"; }
      return "use";
    }
    function cpMD(d, td) { return (d.slice(0, 4) !== td.slice(0, 4) ? +d.slice(0, 4) + "年" : "") + +d.slice(5, 7) + "月" + +d.slice(8, 10) + "日"; }
    // 次の締切：実施中は、今日より後の締切のうちいちばん近いもの（販売・申込の締切があるものは、利用の締切を除く）
    function cpNext(it, st, td) {
      if (st === "soon") { return it.start ? { d: it.start, t: cpMD(it.start, td) + "から" } : { d: "9999", t: "時期は未定" }; }
      if (st === "use") {
        // 申込が終わったあとに残っている締切（当選した人のチャージなど）は、利用の期限より先に出す
        var y = null, u = it.end ? "利用は" + cpMD(it.end, td) + "まで" : "利用の期限は未掲載";
        (it.dl || []).forEach(function (e) { if (!y && e[0] >= td && e[1] && !/利用|申込|販売/.test(e[1])) { y = e; } });
        return y ? { d: y[0], n: cpDays(td, y[0]), t: y[1] + "は" + cpMD(y[0], td) + "まで、" + u } : { d: it.end || "9999", t: u };
      }
      var x = null;
      (it.dl || []).forEach(function (e) { if (!x && e[0] >= td && !(it.sale && /利用/.test(e[1] || ""))) { x = e; } });
      if (!x) { return { d: "9999", t: "終了日は未掲載" }; }
      var n = cpDays(td, x[0]);
      return { d: x[0], n: n, t: (x[1] ? x[1] + "は" : "") + cpMD(x[0], td) + "まで（" + (n ? "あと" + n + "日" : "今日まで") + "）" };
    }
    function cpRows() {
      var td = cpToday(), out = [];
      ((CP && CP.items) || []).forEach(function (it) {
        var st = cpState(it, td);
        if (st) { out.push({ it: it, st: st, nx: cpNext(it, st, td) }); }
      });
      var go = { now: 0, soon: 1, use: 2 };
      out.sort(function (a, b) { return go[a.st] - go[b.st] || a.it.d - b.it.d || (a.nx.d < b.nx.d ? -1 : a.nx.d > b.nx.d ? 1 : 0) || a.it.n - b.it.n; });
      return out;
    }
    function cpDealBtn() {
      if (!CP) { cpLoad(); }
      var n = CP ? cpRows().length : 0;
      return '<button type="button" class="c-cp-deal" data-act="campls"><span class="c-cp-p" aria-hidden="true">P</span><span>地域通貨・ポイント還元・商品券のキャンペーン' +
        (n ? "（" + n + "件）" : "") + "</span></button>";
    }
    function cpHead(small, title) {
      return '<div class="c-sh-head"><span class="c-item-pict c-cp-pict"><span class="c-cp-p" aria-hidden="true">P</span></span>' +
        '<div class="c-sh-title"><p class="c-sh-cat">' + esc(small) + '</p><h4 class="c-sh-name">' + esc(title) + "</h4></div>" +
        '<button type="button" class="c-sh-x" data-act="close" aria-label="閉じる">' + icon("close") + "</button></div>";
    }
    function cpNote() {
      return '<p class="c-cp-note">' + (CP.date ? esc(jdate(CP.date)) + "時点で調べた情報です。" : "") +
        "締切を過ぎたものは、自動で隠しています。内容が変わったり、予算や売り切れで早く終わったりすることがあるので、申し込む前に公式の案内で確かめてください。</p>";
    }
    function cpList() {
      cpLineOff();
      var rows = cpRows(), t = String(CP.t || ""), k = t.indexOf(" "), h = cpHead(k > 0 ? t.slice(0, k) : "板橋区民が使える", k > 0 ? t.slice(k + 1) : "地域通貨・ポイント還元・商品券");
      if (!rows.length) { h += '<p class="c-cp-empty">今出せるキャンペーンはありません。</p>'; }
      ["now", "soon", "use"].forEach(function (g) {
        var a = rows.filter(function (r) { return r.st === g; });
        if (!a.length) { return; }
        h += '<h5 class="c-cp-g"><span class="c-cp-stb is-' + g + '">' + CP_ST[g] + "</span><small>" + a.length + "件</small></h5>" +
          (g === "use" ? '<p class="c-cp-gn">販売・申込の締切を過ぎたものです。買った人・当選した人は、期限まで使えます。</p>' : "") +
          '<ul class="c-cp-rows">' + a.map(function (r) {
            var it = r.it;
            return '<li><button type="button" class="c-cp-row" data-act="campitem" data-n="' + it.n + '">' +
              '<span class="c-cp-name">' + esc(it.name) + "</span>" +
              '<span class="c-cp-meta"><span class="c-cp-area">' + esc(it.area) + "</span>" + esc(it.kind || "") + "</span>" +
              '<span class="c-cp-sum">' + esc(it.sum || "") + "</span>" +
              (it.wr ? '<span class="c-cp-wr">' + esc(it.wr) + "</span>" : "") +
              '<span class="c-cp-due' + (r.nx.n != null && r.nx.n <= 7 ? " is-near" : "") + '">' + esc(r.nx.t) + "</span></button></li>";
          }).join("") + "</ul>";
      });
      h += cpNote();
      h += '<p class="c-sig">板橋QOL 児玉ユースケ</p>';
      showPanel({ type: "camp" }, h);
    }
    function cpText(s) {
      var h = esc(s || "");
      h = h.replace(/https?:\/\/[^\s　（）「」、]+/g, function (u) { return '<a href="' + u + '" target="_blank" rel="noopener">' + u + "</a>"; });
      h = h.replace(/【(\d+)】/g, function (m, n) {
        var x = cpBy[n];
        return x && cpState(x, cpToday()) ? '<button type="button" class="c-cp-ref" data-act="campitem" data-n="' + n + '">「' + esc(x.lab) + "」</button>" : x ? "「" + esc(x.lab) + "」" : m;
      });
      return h.replace(/\n/g, "<br>");
    }
    function cpItem(n) {
      var it = cpBy[n];
      if (!it) { return; }
      var td = cpToday(), st = cpState(it, td) || "use", nx = cpNext(it, st, td);
      var h = cpHead(it.area + "・" + (it.kind || ""), it.name) +
        '<button type="button" class="c-back" data-act="campls">' + icon("list") + "キャンペーンの一覧に戻る</button>" +
        '<p class="c-cp-state"><span class="c-cp-stb is-' + st + '">' + CP_ST[st] + '</span><span class="c-cp-due' + (nx.n != null && nx.n <= 7 ? " is-near" : "") + '">' + esc(nx.t) + "</span></p>" +
        (it.wr ? '<p class="c-cp-wr">' + esc(it.wr) + "</p>" : "");
      var rows = [["実施", it.org], ["種類", it.kind], ["状態（" + (CP.date ? jdate(CP.date) : "") + "時点）", !CP.date || st === (cpState(it, CP.date) || "use") ? it.st : ""], ["期間", it.per], ["締切", it.close],
        ["対象者", it.who], ["申請の流れ", it.how], ["もらえる金額", it.amt], ["窓口・詳細", it.info], ["補足", it.note], ["確認元", it.src]];
      h += '<dl class="c-cp-dl">' + rows.filter(function (r) { return r[1]; }).map(function (r) {
        return "<div><dt>" + esc(r[0]) + "</dt><dd>" + cpText(r[1]) + "</dd></div>";
      }).join("") + "</dl>" + cpNote() +
        '<p class="c-cp-note">地図の区・市の境目は、「<a href="https://nlftp.mlit.go.jp/ksj/" target="_blank" rel="noopener">国土数値情報（行政区域）</a>」（国土交通省）を加工して作成しています。</p>';
      h += '<p class="c-sig">板橋QOL 児玉ユースケ</p>';
      showPanel({ type: "campitem", n: n }, h);
      cpGo(it);
    }
    // 区・市の境目（area.json）を線で囲み、区・市が見えるように地図を動かす
    function cpAreaLoad(cb) {
      if (cpArea) { cb(); return; }
      cpAreaWait.push(cb);
      if (cpAreaBusy) { return; }
      cpAreaBusy = true;
      fetch(BASE + "area.json").then(function (r) { if (!r.ok) { throw new Error("area"); } return r.json(); }).then(function (j) {
        cpArea = j;
        cpAreaBusy = false;
        // 地図の右下は、鉄道・バス停と同じ文にする（同じ文は1つにまとまる）。詳しい出典は詳しい表示の下に出す
        cpAttr = '「<a href="https://nlftp.mlit.go.jp/ksj/" target="_blank" rel="noopener">国土数値情報</a>」（国土交通省）を加工';
        var w = cpAreaWait;
        cpAreaWait = [];
        w.forEach(function (f) { f(); });
      }, function () { cpAreaBusy = false; cpAreaWait = []; });
    }
    function cpRing(r) {
      var out = [], y = 0, x = 0;
      for (var i = 0; i + 1 < r.length; i += 2) {
        if (i === 0) { y = r[0]; x = r[1]; } else { y += r[i]; x += r[i + 1]; }
        out.push([y / 1e4, x / 1e4]);
      }
      return out;
    }
    function cpLineOff() {
      if (cpLine && map) { map.removeLayer(cpLine); map.attributionControl.removeAttribution(cpAttr); trAttrH(); }
      cpLine = null;
    }
    function cpGo(it) {
      if (!map) { return; }
      cpAreaLoad(function () {
        if (!S.panel || S.panel.type !== "campitem" || S.panel.n !== it.n) { return; }
        var a = cpArea.a && cpArea.a[it.area];
        cpLineOff();
        if (!a) { return; }
        if (!map.getPane("itbxCp")) { var pn = map.createPane("itbxCp"); pn.style.zIndex = 420; pn.style.pointerEvents = "none"; }
        var rings = (a.r || []).map(cpRing);
        cpLine = L.layerGroup([
          L.polygon(rings, { pane: "itbxCp", interactive: false, color: "#fff", weight: 7, opacity: 0.85, fill: false }),
          L.polygon(rings, { pane: "itbxCp", interactive: false, color: "#c026d3", weight: 3.5, opacity: 1, fillColor: "#c026d3", fillOpacity: 0.07 })
        ]).addTo(map);
        map.attributionControl.addAttribution(cpAttr);
        trAttrH();
        // 東京の島へ動かすときは、いま見ている場所を覚えておき、閉じたときに戻す（遠くて、自分では戻りにくいため）
        if (a.b[0] >= CP_ISLE) { cpFrom = null; }
        else if (map.getCenter().lat >= CP_ISLE) { cpFrom = { c: map.getCenter(), z: map.getZoom(), t: Date.now() + 1200 }; }
        var pd = mapPad();
        map.flyToBounds([[a.b[0], a.b[1]], [a.b[2], a.b[3]]], { paddingTopLeft: [pd.l + 14, pd.t + 14], paddingBottomRight: [pd.r + 14, pd.b + 14], duration: 0.8 });
      });
    }
    function cpLeave() {
      var f = cpFrom;
      cpLineOff();
      cpFrom = null;
      if (f && map && (Date.now() < f.t || map.getCenter().lat < CP_ISLE)) { map.setView(f.c, f.z, { animate: false }); }
    }
    function cpClick(act, b) {
      if (act === "camp" && S.panel && (S.panel.type === "camp" || S.panel.type === "campitem")) { closePanel(); return; }
      if (act === "camp" || act === "campls") { menu(legend, false); cpLoad(cpList); return; }
      if (act === "campitem") { var n = +b.getAttribute("data-n"); cpLoad(function () { cpItem(n); }); }
    }

    // ---- その日・その時刻に開いているか：「休み」「時間・休み」「時間」の文を読む ----
    // 名所や史跡でも、受付のある建物
    var IN_BLD = /センター|会館|図書館|文庫|館$|館（|役所|資料室|記念室/;
    // いまの様子：[印, 分]。"now" 開いている（分＝閉まる時刻）、"soon" このあと開く（分＝開く時刻）、"done" 今日はもう終わり、"shut" 今日は休み、
    // "maybe" 休みかもしれない日、"open" 開く日（時刻はわからない）、"any" いつでも行ける、"" わからない。cl＝おすすめの一覧などの、休みの日の決まり
    // 3つ目が1のとき：2023年5月の案内だけをもとにした様子。選ぶ・外すのには使うが、「○時まで」のような言葉では出さない
    function specOld(it, re) {
      var now = false, old = false;
      it.specs.forEach(function (s) {
        if (s[0] === "2023年5月の案内") { if (s[1].split("／").some(function (q) { return re.test(q.slice(0, 2)); })) { old = true; } }
        else if (re.test(s[0])) { now = true; }
      });
      return old && !now ? 1 : 0;
    }
    // 休館中・一部休止中などの札がある場所も、3つ目を1にする（「開いている」と札が食い違わないように）
    function nowOf(it, J, cl, j) {
      var r = nowRaw(it, J, cl, j);
      if (!r[2] && r[0] && r[0] !== "shut" && statusOf(it)) { r[2] = 1; }
      return r;
    }
    function nowRaw(it, J, cl, j) {
      var off, R, h, k, od = 0;
      if (it.shut.some(function (w) { return (!w[0] || J.day >= w[0]) && (!w[1] || J.day <= w[1]); }) || osuClosed(cl, j, false)) { return ["shut", 0]; }
      if (cl && cl.q && cl.q.some(function (r) { return thIn(r, j.md); })) { return ["maybe", 0]; }
      if (it.oh) {
        if (openNow(it)) {
          h = spansOn(it.oh, J.wd, J.hol, J.week);
          for (k = 0; k < h.length; k += 2) { if (h[k] <= J.min && J.min < h[k + 1]) { return ["now", h[k + 1]]; } }
          return ["now", 0];
        }
        h = spansOn(it.oh, J.wd, J.hol, J.week);
        if (!h.length) { return ["shut", 0]; }
      } else {
        off = specTx(it, /休み/).trim();
        R = off ? it._off || (it._off = offRule(off)) : null;
        if (!cl && R && offOn(R, J)) { return ["shut", 0, specOld(it, /休み/)]; }
        // 博物館・図書館などは、年末年始に開いていると書いてあるときだけ、開く日とする
        if (!cl && ((J.mo === 12 && J.dd >= 29) || (J.mo === 1 && J.dd <= 3)) && !(R && R.nyx) && !/無休|年末年始も|元日も/.test(off) && (IN_BLD.test(it.name || "") || /^(museum|art|memo|library|pool)$/.test(outKind(it) || liveKind(it)))) { return ["shut", 0]; }
        h = hrsOn(specTx(it, /^時間/).trim(), J);
        od = specOld(it, /^時間/);
      }
      if (h && h.length) {
        for (k = 0; k < h.length; k += 2) {
          if (J.min >= h[k] && J.min < h[k + 1] - 20) { return ["now", h[k + 1], od]; }
          if (J.min < h[k]) { return ["soon", h[k], od]; }
        }
        return ["done", 0, od];
      }
      return [cl ? (cl.a ? "any" : "open") : "", 0];
    }
    var WD7 = "月火水木金土日";
    // 日時（ミリ秒）の、日本の時刻での曜日・祝日・第何週・分・月日
    function dayAt(ms) {
      var t = ms + 9 * 3600e3, d = new Date(t), day0 = t - (t % 864e5), p = new Date(day0 - 864e5);
      function lastDay(x) { return new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0)).getUTCDate(); }
      return { wd: (d.getUTCDay() + 6) % 7, min: d.getUTCHours() * 60 + d.getUTCMinutes(), hol: holAt(day0), week: Math.ceil(d.getUTCDate() / 7),
        phol: holAt(day0 - 864e5), pweek: Math.ceil(p.getUTCDate() / 7), lw: d.getUTCDate() + 7 > lastDay(d), plw: p.getUTCDate() + 7 > lastDay(p), last: d.getUTCDate() === lastDay(d),
        mo: d.getUTCMonth() + 1, dd: d.getUTCDate(), day: d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()) };
    }
    function specTx(it, re) {
      var out = "";
      it.specs.forEach(function (s) {
        if (re.test(s[0])) { out += s[1] + " "; }
        // 「2023年5月の案内」は、時間・休み・料金を「／」でつないだ1行
        else if (s[0] === "2023年5月の案内") { s[1].split("／").forEach(function (q) { if (re.test(q.slice(0, 2))) { out += q.slice(3) + " "; } }); }
      });
      return out;
    }
    // 「月〜金曜」「第1・第3土曜」→ [[曜日（月0〜日6）, 第何週の並び（""は毎週、"L"は最終）, 祝日のとき, 月], …]
    function wdList(x, n, mo) {
      var o = [], D = WD7;
      x.replace(/(第[\d第・]+|最終|月末の)?([月火水木金土日])曜?(?:〜([月火水木金土日]))?/g, function (a, k, b, c) {
        var i = D.indexOf(b), j = c ? D.indexOf(c) : i, w = k || n || "";
        w = !w ? "" : /\d/.test(w) ? w.replace(/\D/g, "") : "L";
        for (; ; i = (i + 1) % 7) { o.push([i, w, "", mo || 0]); if (i === j) { break; } }
      });
      return o;
    }
    // 「休み」「時間・休み」の文を1度だけ読んで、休みの決まりの形にする。w：休みの曜日（祝日のとき "s" は翌日に振り替え、"o" は開く）、
    // only：開く曜日、ex：「第3月曜は開館」、hol：祝日も休み、after：祝日の翌日が休み、rg：日付の範囲、ny：年末年始、end：月末日
    function offRule(text) {
      var R = { w: [], only: null, ex: [], hol: false, after: false, rg: [], ny: /年末・?年始(?!（?\d)/.test(text), nyx: false, end: false, mo: "" }, s, bare, m;
      var DAY = "(?:第[\\d第・]+)?[月火水木金土日](?:曜)?", LIST = DAY + "(?:[・〜]" + DAY + ")*", DAYS = "((?:" + LIST + "|祝日)(?:・(?:" + LIST + "|祝日))*)";
      // 日付の範囲・日付（「3/15〜4/30は9:00〜17:30」のような、時刻の説明の範囲は読まない）
      s = text.replace(/(\d{1,2})[\/月](\d{1,2})日?(?:〜|から)(?:翌年?)?(?:(\d{1,2})[\/月])?(\d{1,2})日?(は[^。]{0,8}休|は|まで)?/g, function (a, m1, d1, m2, d2, ha) {
        if (ha !== "は" && !/夏季のみ/.test(text)) { R.rg.push([+m1 * 100 + +d1, (+(m2 || m1)) * 100 + +d2]); }
        return "";
      });
      R.nyx = R.rg.some(function (r) { return r[0] >= 1220 && r[1] <= 115; });
      s = s.replace(/\d{1,2}[\/月]\d{1,2}日?と\d{1,2}[\/月]\d{1,2}日?は開[館園室]/g, "").replace(/(^|[・、。 ])(\d{1,2})[\/月](\d{1,2})日?(?=$|[・、。 ])/g, function (a, b, m0, d) { R.rg.push([+m0 * 100 + +d, +m0 * 100 + +d]); return b; })
        .replace(/(^|[・、。 ])(\d{1,2})月(?=休)/g, function (a, b, m0) { R.rg.push([+m0 * 100 + 1, +m0 * 100 + 31]); return b; });
      s = s.replace(/曜日/g, "曜").replace(/毎週|毎月|原則|日曜に当たらない/g, "").replace(/(^|[^月火水木金土日曜祝])([月火水木金土日]{3,6})(?=$|[ （。])/g, function (a, b, c) { return b + c.split("").join("曜・") + "曜"; })
        .replace(/土日祝日?/g, "土曜・日曜・祝日").replace(/日月祝/g, "日曜・月曜・祝日").replace(/日祝日?|日・祝日?(?!も)/g, "日曜・祝日").replace(/土日(?!祝)/g, "土曜・日曜").replace(/祝・?休日|国民の祝日|祝祭日/g, "祝日")
        .replace(/(第\d+[月火水木金土日])曜から([月火水木金土日])曜(?:まで)?/g, "$1〜$2曜");
      // 「8月は休みなし」「7・8月は毎日開館」
      s.replace(/((?:\d{1,2}[・〜])*\d{1,2}月)は(?:休みなし|無休|毎日)/g, function (a, l) { R.mo += l; return a; });
      s.replace(/(?:(\d{1,2})月の?)?第([\d第・]+)([月火水木金土日])曜は開[館園室]/g, function (a, mo, n, d) { R.ex = R.ex.concat(wdList(d, "第" + n, +mo)); return a; });
      bare = s.replace(/（[^（）]*）/g, "").replace(/（[^（）]*）/g, "");
      if (!/[月火水木金土日]曜|祝日|月末/.test(bare)) { bare = s.replace(/[（）]/g, "・"); }
      bare.split("。").forEach(function (q) {
        // 建物の一部だけの休み・時刻だけの説明は読まない
        if (/^[^曜（]*(事務所|センター|炊事棟|図書室|スタジオ|プール|ルーム|射場|広場|トイレ|窓口|旧宅|特別展|体育館|売店)[^曜]{0,24}は/.test(q) || /終了|時刻|午前中|貸し?出し/.test(q)) { return; }
        // 「月曜が祝日のときは開館し、翌日が休館」「月曜と祝日が重なったときは」
        m = q.match(/([月火水木金土日])曜(?:が[^。]*?(?:祝|休)|は祝日|と祝日が)/);
        if (m) { R.w.forEach(function (w) { if (w[0] === WD7.indexOf(m[1])) { w[2] = /翌|直後|次の|[月火水木金土日]曜(?:が|は)?休/.test(q) ? "s" : "o"; } }); return; }
        // 初めに「月〜金曜 10:00〜」「火・木・第1第3土 10:00〜」とあれば、その曜日だけ開く。「第4土曜のみ」も同じ
        if (!R.only && !/曜以外|平日/.test(q) && (new RegExp("^" + DAYS + " \\d{1,2}:\\d{2}").test(q) || new RegExp(DAYS + "のみ").test(q))) {
          R.only = [];
          q.replace(new RegExp(DAYS + "(?: \\d{1,2}:\\d{2}|のみ)", "g"), function (a, l) { R.only = R.only.concat(wdList(l.replace(/祝日/g, ""))); if (/祝日/.test(l)) { R.oh = true; } return a; });
        }
        if (/も開[館園室]/.test(q)) { if (R.only) { R.only = R.only.concat(wdList(q)); } return; }
        if (/^第[\d第・]+[月火水木金土日]曜は開[館園室]/.test(q)) { return; }
        // 「土曜・日曜・祝日 9:00〜18:00」のような、開いている時刻の並びを外してから、休みの曜日を読む
        q = q.replace(/(?:(?:平日|祝日|(?:第[\d第・]+)?[月火水木金土日](?:曜)?)[・〜、]?)+(?: ?|は|の)\d{1,2}:\d{2}(?:〜(?:翌)?\d{1,2}:\d{2})?(?:・\d{1,2}:\d{2}〜\d{1,2}:\d{2})*(?:まで|から)?/g, "").replace(new RegExp(LIST + "のみ(?:開館)?", "g"), "");
        q.replace(/(?:(\d{1,2})月の?)?((?:第[\d第・]+|最終週?の?|月末の)?)((?:[月火水木金土日](?:曜)?[・〜])*[月火水木金土日])曜/g, function (a, mo, n, d) { R.w = R.w.concat(wdList(d.replace(/曜/g, ""), n, +mo)); return a; });
        if (/(^|[・、：とや ])祝日(?=$|[・、と]|休|は休|など|他|を除く)/.test(q.replace(/祝日の翌平?日/g, ""))) { R.hol = true; }
        if (/祝日の翌/.test(q)) { R.after = true; }
        if (/月末日|月末(?=$|[・、と])/.test(q)) { R.end = true; }
      });
      // 休みの曜日のすぐ後ろのかっこの「祝日の場合は翌日」「祝日は開館」
      s.replace(/((?:(?:第[\d第・]+|最終週?の?|月末の)?[月火水木金土日]曜?(?:[・と、〜]|(?=曜?(?:以外)?[^（。]{0,2}（)))+)曜?(?:以外)?[^（。]{0,2}（([^（）]*)）/g, function (a, l, p) {
        var h = !/祝|休日|振替/.test(p) ? "" : /祝日も休/.test(p) ? "c" : /前週|翌週/.test(p) ? "o" : /翌|直後|次の|振替$|も$|前|(?:なら|は)[月火水木金土日][曜・]/.test(p) ? "s" : /開|営業|除く|変更/.test(p) ? "o" : "";
        if (h) { wdList(l.replace(/曜/g, "")).forEach(function (d) { R.w.forEach(function (w) { if (w[0] === d[0] && !w[2]) { w[2] = h; } }); }); }
        return a;
      });
      // 「第2月曜と翌日」
      s.replace(/(第[\d第・]+)([月火水木金土日])曜と(?:その)?翌日/g, function (a, n, d) { R.nx = (R.nx || []).concat(wdList(d, n)); return a; });
      // 同じ曜日が2度出てくるとき（「月曜以外 〜。休館日：月曜（祝日の場合は翌日）」）は、祝日の決まりをそろえる
      R.w.forEach(function (w) { if (!w[2]) { R.w.forEach(function (v) { if (v[0] === w[0] && v[1] === w[1] && v[2]) { w[2] = v[2]; } }); } });
      return R;
    }
    // 決まりから、その日が休みか。J：曜日・祝日・第何週・月日（前の日の分は p のつくもの）、lw：月の最後の7日、last：月末日
    function offOn(R, J) {
      function hit(w, wd, wk, l) { return w[0] === wd && (!w[1] || (w[1] === "L" ? l : w[1].indexOf(String(wk)) !== -1)) && (!w[3] || w[3] === J.mo); }
      function today(w) { return hit(w, J.wd, J.week, J.lw); }
      var md = J.mo * 100 + J.dd, pw = (J.wd + 6) % 7;
      if (R.rg.some(function (r) { return r[0] <= r[1] ? md >= r[0] && md <= r[1] : md >= r[0] || md <= r[1]; })) { return true; }
      if (R.ny && ((J.mo === 12 && J.dd >= 29) || (J.mo === 1 && J.dd <= 3))) { return true; }
      if (R.ex.some(today) || (R.mo && monHit(R.mo, J))) { return false; }
      if (R.only && !(R.oh && J.hol) && !R.only.some(today)) { return true; }
      if (R.w.some(function (w) { return today(w) && !(J.hol && (w[2] === "s" || w[2] === "o")); })) { return true; }
      if (!J.hol && J.phol && (R.after || R.w.some(function (w) { return w[2] === "s" && hit(w, pw, J.pweek, J.plw); }))) { return true; }
      if (R.nx && R.nx.some(function (w) { return hit(w, pw, J.pweek, J.plw); })) { return true; }
      if (R.hol && J.hol) { return true; }
      return R.end && !!J.last && J.wd < 5 && !J.hol;
    }
    // 「平日」「土日祝」「月〜土」「金曜」などが、その日に当たるか（曜日の言葉がなければ null）
    function dayHit(p, J) {
      p = p.replace(/曜日/g, "曜").replace(/祝休日|休日/g, "祝日").replace(/[\d・〜]+月(?!曜)|毎日|月額/g, "").replace(/平日/g, "平#").replace(/([^月火水木金土・〜、 祝日曜]|\d)日(?!曜|祝)/g, "$1").replace(/平#/g, "平日");
      if (/以外|除く/.test(p)) { return null; }
      if (/平日/.test(p)) { return (J.wd < 5 && !J.hol) || (/土曜/.test(p) && J.wd === 5) || (/日曜|日祝/.test(p) && J.wd === 6); }
      var o = wdList(p.replace(/祝日?/g, "").replace(/曜/g, "")), h = /祝/.test(p);
      if (!o.length && !h) { return null; }
      return (h && J.hol) || o.some(function (w) { return w[0] === J.wd && (!w[1] || w[1].indexOf(String(J.week)) !== -1); });
    }
    // 「4〜10月」「3・11月」「12〜2月」が、その月に当たるか（月の言葉がなければ null）
    function monHit(p, J) {
      var r = null;
      p.replace(/((?:\d{1,2}[・〜])*\d{1,2})月(?!曜|〜土|〜金|・)/g, function (a, l) {
        r = r || l.split("・").some(function (x) { var q = x.split("〜"), a0 = +q[0], b0 = +(q[1] || q[0]); return a0 <= b0 ? J.mo >= a0 && J.mo <= b0 : J.mo >= a0 || J.mo <= b0; });
        return a;
      });
      return r;
    }
    // その日の開いている時刻（分）。「平日 9:00〜20:00、土日祝 9:00〜18:00」「3〜11月 10:00〜16:30」「（11〜2月は16:00まで）」を読み分ける
    function hrsOn(text, J) {
      if (/^(いつでも入れる|常時開[園放]|24時間)/.test(text)) { return null; }
      var best = null, bs = -1, m, last = -1, skip = -1, rej = -1, re = /([^、。（）]*?)(\d{1,2}):(\d{2})〜(?:翌)?(\d{1,2}):(\d{2})(頃?)/g;
      while ((m = re.exec(text))) {
        // 「9:00〜21:30。中高生向けの「i-youth」は平日 13:00〜21:00、土曜 〜」：建物の一部だけの時間は、その文の終わりまで読まない
        if (best && /[^\d〜・、 曜日祝]は(平日|土日|[月火水木金土日](曜|〜))/.test(m[1]) && text.slice(last, m.index + 1).indexOf("。") !== -1) { skip = text.indexOf("。", re.lastIndex); if (skip < 0) { skip = text.length; } }
        if (m.index < skip) { continue; }
        // 祝日は、「月〜金曜 〜、土曜・日曜・祝日 〜」のうち、祝日と書いてある方の時間にする
        var p = m[1].replace(/^・/, ""), d = dayHit(p, J), k = monHit(p, J), sc = (d ? J.hol && /祝|休日/.test(p) ? 4 : 2 : 0) + (k ? 1 : 0), a = +m[2] * 60 + +m[3], b = +m[4] * 60 + +m[5];
        if (/^(頃?は(休|閉|昼)|を除く|の間)/.test(text.slice(re.lastIndex))) { continue; }
        if (b <= a) { b += 1440; }
        // 「11:30〜14:00・17:00〜22:00」のような、昼休みをはさむ2つ目の時間
        if (best && last === m.index && /^・$/.test(m[1])) { best.push(a, b); last = re.lastIndex; continue; }
        if (rej === m.index && /^・$/.test(m[1])) { rej = re.lastIndex; continue; }  // 読まなかった曜日の、2つ目の時間
        if (d === false || k === false) { rej = re.lastIndex; continue; }
        if (best && /入館|入場|受付|窓口|スタッフ|プール|事務所|朱印|ショップ|カフェ/.test(p)) { continue; }
        if (sc > bs) { best = [a, b]; bs = sc; last = re.lastIndex; }
      }
      if (!best) { return null; }
      text.replace(/([^、。（）]{1,16})は(\d{1,2}):(\d{2})まで/g, function (x, p, h, mi) {
        if (/入[館園場室]|受付|中学生|小学生|中高生|展示室|宅/.test(p)) { return x; }
        var d = dayHit(p, J), k = monHit(p, J);
        if ((d === true && k !== false) || (k === true && d !== false)) { best[best.length - 1] = +h * 60 + +mi; }
        return x;
      });
      return best;
    }

    function stateObj(full) {
      var st = {};
      if (S.q.trim()) { st.q = S.q.trim(); }
      if (S.area) { st.a = S.area; }
      if (S.town) { st.t = S.town; }
      if (S.sta) { st.e = S.sta; }
      if (S.tag) { st.g = S.tag; }
      if (S.presets.length) { st.p = S.presets.slice(); }
      if (S.hint && !nrOn()) { st.h = S.hint; } // 近くのおすすめは、リンクに残さない（中心にした場所がわかってしまうため）
      if (S.purp) { st.u = S.purp; }
      if (S.kind) { st.y = S.kind; }
      if (S.off.length) { st.o = S.off.slice(); }
      if (S.cond) { st.c = S.cond; }
      if (S.base !== "photo") { st.b = S.base; }
      if (full) {
        if (S.rings) { st.r = 1; }
        if (selId()) { st.s = selId(); }
      }
      return st;
    }
    function hashOf(st) { return Object.keys(st).length ? "#c=" + encodeURIComponent(JSON.stringify(st)) : ""; }
    function saveHash() {
      if (!ready || (T && T.hp)) { return; }
      var h = hashOf(stateObj(false));
      if (!h && location.hash.indexOf("#c=") !== 0) { return; }
      try { window.history.replaceState(window.history.state, "", location.pathname + location.search + h); } catch (e) {}
    }
    function readHash() {
      if (location.hash.indexOf("#c=") !== 0) { return null; }
      try {
        var o = JSON.parse(decodeURIComponent(location.hash.slice(3)));
        if (!o || typeof o !== "object") { return null; }
        if (typeof o.s === "string") { o.s = idNow(o.s); }
        if (Array.isArray(o.k)) { o.k = o.k.map(idNow); }
        return o;
      } catch (e) { return null; }
    }
    function shareUrl(st) { return location.href.split("#")[0] + hashOf(st); }

    function setText(n) {
      S.text = n === 2 ? 2 : 1;
      store.set(KEY.text, S.text);
      root.classList.toggle("is-large", S.text === 2);
      $$('[data-act="text"]').forEach(function (b) { b.setAttribute("aria-pressed", Number(b.getAttribute("data-size")) === S.text ? "true" : "false"); });
      fitPlaceholder();
    }

    function printMemo() {
      var stops = stopsOf(favs);
      var nomap = favs.map(function (id) { return byId[id]; }).filter(function (it) { return it && !it.pin; });
      var list = stops.concat(nomap);
      if (!list.length) { return; }
      var pts = routePoints(stops, true), total = 0;
      for (var i = 1; i < pts.length; i++) { total += meters(pts[i - 1], pts[i]); }
      var html = "<h1>おでかけメモ</h1>" + printDay(pts.length > 1 ? "\u3000合計 " + fmtDist(total) + "・徒歩" + walkMin(total) + "分（直線距離から出した目安）" : "");
      list.forEach(function (it, k) {
        var lines = [];
        if (it.addr) { lines.push("所在地：" + it.addr); }
        var fee = spec(it, ["料金"]), tm = spec(it, ["時間", "時間・休み"]), off = spec(it, ["休み"]), tel = firstTel(it);
        if (fee) { lines.push("料金：" + fee); }
        if (tm) { lines.push("時間：" + tm); }
        if (off) { lines.push("休み：" + off); }
        if (tel) { lines.push(tel[0] + "：" + tel[1]); }
        if (went[it.id]) { lines.push("行った日：" + went[it.id].replace(/-/g, "/")); }
        var stt = statusOf(it), tx = document.createElement("div");
        it.notices.forEach(function (n) { tx.innerHTML = rich(n); lines.unshift("お知らせ：" + tx.textContent); });
        if (stt) { lines.unshift(stt[0]); }
        var next = k < stops.length - 1 ? stops[k + 1] : null;
        if (next) { lines.push("次の場所まで " + legText(meters(it, next))); }
        html += '<div class="p-row"><div class="p-no">' + (it.pin ? k + 1 : "") + '</div><div class="p-box"></div><div><p class="p-name">' + esc(it.name) + "</p>" +
          lines.map(function (l) { return '<p class="p-line">' + esc(l) + "</p>"; }).join("") + "</div></div>";
      });
      printBox(html + printQr(list.map(function (it) { return it.id; })));
    }
    function printDay(x) { var d = new Date(); return '<p class="p-date">' + d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日に印刷" + x + "</p>"; }
    function printQr(ids) {
      var q = ids.length ? qrSvg(kUrl(ids)) : "";
      return q ? '<div class="p-qr">' + q + "<p>スマホのカメラで読み取ると、同じ場所がスマホの地図で開きます</p></div>" : "";
    }
    function printBox(html) {
      var box = document.getElementById(P + "-print");
      if (!box) { box = document.createElement("div"); box.id = P + "-print"; document.body.appendChild(box); }
      box.innerHTML = html;
      var doc = document.documentElement;
      doc.classList.add("itbM-printing");
      // 印刷用の見た目（印刷のときだけ効く）は、次に画面を触るまで残す。スマホは、印刷の画面で紙の大きさを変えると作り直すので、すぐに外すと地図のほうが印刷される
      var evs = ["pointerdown", "keydown"], done = function () {
        doc.classList.remove("itbM-printing");
        window.removeEventListener("afterprint", done);
        evs.forEach(function (n) { window.removeEventListener(n, done, true); });
      };
      if (window.matchMedia && window.matchMedia("(hover: hover)").matches) { window.addEventListener("afterprint", done); }
      setTimeout(function () { evs.forEach(function (n) { window.addEventListener(n, done, true); }); }, 0);
      window.print();
    }

    function full(on) {
      stage.classList.toggle("is-full", on);
      $$('[data-act="full"]').forEach(function (b) {
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.setAttribute("aria-label", on ? "地図を元の大きさに戻す" : "地図を大きく表示");
        b.innerHTML = icon(on ? "shrink" : "expand");
      });
      document.documentElement.style.overflow = on ? "hidden" : "";
      if (map) { setTimeout(function () { map.invalidateSize(); }, 60); }
    }
    var heading = null, headAcc = 0, headOn = false, headRaf = 0;
    function screenAngle() {
      var o = window.screen && window.screen.orientation;
      if (o && typeof o.angle === "number") { return o.angle; }
      return typeof window.orientation === "number" ? window.orientation : 0;
    }
    function onOrient(e) {
      var h = null;
      if (typeof e.webkitCompassHeading === "number" && !isNaN(e.webkitCompassHeading)) { h = e.webkitCompassHeading; }
      else if (e.absolute && typeof e.alpha === "number") { h = 360 - e.alpha; }
      if (h === null) { return; }
      heading = ((h + screenAngle()) % 360 + 360) % 360;
      if (!headRaf) { headRaf = window.requestAnimationFrame(paintHeading); }
    }
    function paintHeading() {
      headRaf = 0;
      var el = me && me.getElement(), c = el && el.querySelector(".c-me-cone");
      if (!c || heading === null) { return; }
      headAcc += ((heading - headAcc) % 360 + 540) % 360 - 180;
      el.classList.add("has-dir");
      c.style.transform = "rotate(" + headAcc.toFixed(1) + "deg)";
    }
    function listenHeading() {
      if (headOn) { return; }
      headOn = true;
      window.addEventListener("ondeviceorientationabsolute" in window ? "deviceorientationabsolute" : "deviceorientation", onOrient);
    }
    function startHeading(quiet) {
      var D = window.DeviceOrientationEvent;
      if (headOn || !D) { return; }
      if (typeof D.requestPermission !== "function") { listenHeading(); return; }
      D.requestPermission().then(function (r) {
        if (r === "granted") { listenHeading(); } else if (!quiet) { toast("向きを出すには、「動きと方向」へのアクセスを許可してください"); }
      }, function () {});
    }
    function locateMe(quiet) {
      if (!navigator.geolocation) { toast("このブラウザでは現在地を取得できません"); return; }
      startHeading(quiet);
      navigator.geolocation.getCurrentPosition(function (p) {
        pos = { lat: p.coords.latitude, lng: p.coords.longitude };
        if (map) {
          if (me) { me.setLatLng([pos.lat, pos.lng]); } else {
            me = L.marker([pos.lat, pos.lng], { icon: L.divIcon({ className: "c-me", html: '<span class="c-me-cone"></span><span class="c-me-dot"></span>', iconSize: [16, 16] }),
              title: "現在地", zIndexOffset: 3000, keyboard: false, interactive: false }).addTo(map);
            me.on("add", paintHeading);
          }
          paintHeading();
          if (HD.on && sheet.hidden && (!quiet || (HD.b && (HD.b.st || HD.b.me) && !HD.mv))) { hdGo({ lat: pos.lat, lng: pos.lng, me: 1, q: quiet ? 1 : 0 }); if (narrow() && PS.snap === "peek") { setSnap("half"); hdFit(); } }
          else if (!quiet) { map.setView([pos.lat, pos.lng], CFG.meZoomOut != null ? map.getMaxZoom() - CFG.meZoomOut : 14); }
        }
        locAsk(false);
        if (S.rings) { drawRings(); } else { buildRail(); }
        sbBuild();
        if (!quiet) { toast("現在地を表示しました"); }
        refreshCourse();
      }, function () { if (T) { T.gerr = 1; } toast("現在地を取得できませんでした。ブラウザで位置情報の利用を許可してください。"); },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 });
    }

    function searchOpen(on) {
      if (on) { qIn.focus(); } else if (document.activeElement === qIn) { qIn.blur(); }
    }
    function paintSearch() { searchBtn.classList.toggle("is-on", !!S.q); }

    var SNS = {
      line: function (t, u) { return "https://social-plugins.line.me/lineit/share?url=" + encodeURIComponent(u); },
      x: function (t, u) { return "https://x.com/intent/post?text=" + encodeURIComponent(t) + "&url=" + encodeURIComponent(u); },
      facebook: function (t, u) { return "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(u); },
      threads: function (t, u) { return "https://www.threads.com/intent/post?text=" + encodeURIComponent(t + " " + u); },
      bluesky: function (t, u) { return "https://bsky.app/intent/compose?text=" + encodeURIComponent(t + " " + u); },
      hatena: function (t, u) { return "https://b.hatena.ne.jp/add?mode=confirm&url=" + encodeURIComponent(u) + "&title=" + encodeURIComponent(t); },
    };
    var MAP_NAME = CFG.mapName, shareNow = null;
    function shareOpen(anchor, label, text, url, byKey) {
      if (shareNow && shareNow.anchor === anchor) { shareClose(); return; }
      shareClose();
      shareNow = { anchor: anchor, text: text, url: url };
      $(".c-sharemenu-t", shareMenu).textContent = label;
      $$(".c-sns", shareMenu).forEach(function (a) { a.href = SNS[a.getAttribute("data-sns")](text, url); });
      $('[data-act="sharenative"]', shareMenu).hidden = !navigator.share;
      // PC版とタブレット：スマホのカメラで読み取る二次元コードも出す
      var qb = $(".c-qr", shareMenu), qs = cmUse() && (!isHand() || stage.clientHeight >= 430) ? qrSvg(url) : "";
      if (!qb) { qb = document.createElement("div"); qb.className = "c-qr is-menu"; $(".c-sharemenu-head", shareMenu).insertAdjacentElement("afterend", qb); }
      qb.hidden = !qs;
      qb.innerHTML = qs ? qs + "<p>スマホのカメラで読み取ると、スマホで開けます</p>" : "";
      var box = anchor.closest(".c-stage") || root;
      if (shareMenu.parentNode !== box) { box.appendChild(shareMenu); }
      shareMenu.hidden = false;
      shareMenu.scrollTop = 0;
      var br = box.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
      var mw = shareMenu.offsetWidth, mh = shareMenu.offsetHeight, gap = 8;
      var left = Math.min(Math.max(gap, ar.right - br.left - mw), br.width - mw - gap);
      var top = ar.bottom - br.top + gap;
      if (top + mh > br.height - gap && ar.top - br.top - gap - mh >= gap) { top = ar.top - br.top - gap - mh; }
      top = Math.max(gap, Math.min(top, br.height - mh - gap));
      shareMenu.style.left = left + "px";
      shareMenu.style.top = top + "px";
      if (anchor.hasAttribute("aria-expanded")) { anchor.setAttribute("aria-expanded", "true"); }
      if (byKey) { $(".c-sns", shareMenu).focus(); }
    }
    function shareClose(refocus) {
      if (!shareNow) { return; }
      var a = shareNow.anchor;
      shareNow = null;
      shareMenu.hidden = true;
      if (a.hasAttribute("aria-expanded")) { a.setAttribute("aria-expanded", "false"); }
      if (refocus && document.contains(a)) { a.focus(); }
    }
    document.addEventListener("click", function (e) { if (shareNow && !root.contains(e.target)) { shareClose(); } });

    var guide = $(".c-guide"), tut = $(".c-tut"), tagHint = $(".c-taghint"), tagHintTimer = 0, T = null;
    // ---- ホーム画面に置く（アプリのように使う）案内 ----
    var A2E = (function () {
      var ua = navigator.userAgent || "", touch = (navigator.maxTouchPoints || 0) > 1;
      var standalone = window.navigator.standalone === true;
      try { standalone = standalone || window.matchMedia("(display-mode: standalone)").matches; } catch (e) {}
      var ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch), iphone = /iPhone|iPod/.test(ua), android = /Android/.test(ua);
      var inapp = /Line\/|FBAN|FBAV|Instagram|YJApp|GSA\/|Twitter|MicroMessenger|KAKAOTALK/i.test(ua) || (android && /; wv\)/.test(ua));
      var br = /CriOS/.test(ua) ? "chrome" : /EdgiOS|EdgA/.test(ua) ? "edge" : /FxiOS|Firefox/.test(ua) ? "firefox" : /SamsungBrowser/.test(ua) ? "samsung"
        : /OPR\/|OPiOS/.test(ua) ? "opera" : iphone || ipad ? "safari" : android && /Chrome\//.test(ua) ? "chrome" : "other";
      var sv = +((ua.match(/Version\/(\d+)/) || [])[1] || 0);
      var dev = iphone ? "iphone" : ipad ? "ipad" : android ? "android" : "";
      var v = dev === "iphone" ? (br === "safari" ? (sv >= 26 ? "ios26" : "ios18") : br === "chrome" ? "iosc" : "other")
        : dev === "ipad" ? (br === "safari" ? (sv >= 26 ? "ipad26" : "ipad18") : br === "chrome" ? "iosc" : "other")
        : dev === "android" ? (br === "chrome" ? "andc" : br === "samsung" ? "sam" : "other") : "ios26";
      if (inapp) { v = dev === "android" ? "andc" : dev === "ipad" ? "ipad26" : "ios26"; }
      return { show: !!dev && !standalone, inapp: inapp, v: v, dev: dev, app: standalone };
    })();
    var A2V = {
      ios26: { t: "iPhoneのSafari（iOS 26）", s: [["dots", "画面右下の「…」を押します。「…」がないときは、画面下の共有ボタン（四角から上向きの矢印）を押して、3へ進みます。"],
        ["menuB:共有", "「共有」を押します。"], ["sheet", "「表示を増やす」を押します。"], ["list", "「ホーム画面に追加」を押します。"], ["dlgI", "「追加」を押します。"]] },
      ios18: { t: "iPhoneのSafari（iOS 18まで）", s: [["shareB", "画面下の共有ボタン（四角から上向きの矢印）を押します。"],
        ["list", "「ホーム画面に追加」を押します。見つからないときは、上へずらします。"], ["dlgI", "「追加」を押します。"]] },
      iosc: { t: "iPhone・iPadのChrome", s: [["shareA", "アドレスバーの右の共有ボタン（四角から上向きの矢印）を押します。"],
        ["list", "「ホーム画面に追加」を押します。見つからないときは「表示を増やす」を押します。"], ["dlgI", "「追加」を押します。"]] },
      ipad26: { t: "iPadのSafari（iPadOS 26）", s: [["shareT", "画面上の共有ボタン（四角から上向きの矢印）を押します。"], ["sheet", "「表示を増やす」を押します。"],
        ["list", "「ホーム画面に追加」を押します。"], ["dlgI", "「追加」を押します。"]] },
      ipad18: { t: "iPadのSafari（iPadOS 18まで）", s: [["shareT", "画面上の共有ボタン（四角から上向きの矢印）を押します。"],
        ["list", "「ホーム画面に追加」を押します。見つからないときは、上へずらします。"], ["dlgI", "「追加」を押します。"]] },
      andc: { t: "AndroidのChrome", s: [["kebab", "画面右上の「︙」を押します。"],
        ["menuT:ホーム画面に追加", "「ホーム画面に追加」を押します。「アプリをインストール」と出たときは「アプリをインストール」を押します。"], ["dlgA", "「追加」か「インストール」を押します。"]] },
      sam: { t: "Galaxyのブラウザ（Samsung Internet）", s: [["burger", "画面右下の「≡」を押します。"], ["menuB:ページを追加", "「ページを追加」を押します。"],
        ["samSheet", "「ホーム画面」を押します。"], ["dlgA", "「追加」を押します。"]] },
      other: { t: "Edge・Firefoxなど、ほかのブラウザ", s: [["", "ブラウザのメニュー（「︙」「≡」「…」など）か、共有ボタンを開きます。"],
        ["", "「ホーム画面に追加」「ページを追加」「電話に追加」などを押します。"], ["", "見つからないときは、Safari（AndroidはChrome）で開き直してから追加してください。"]] },
    };
    var A2T = [["iphone", "iPhone", ["ios26", "ios18", "iosc"]], ["ipad", "iPad", ["ipad26", "ipad18", "iosc"]], ["android", "Android", ["andc", "sam"]], ["other", "ほか", ["other"]]];
    // 手順の図（画面の簡単な絵。押す場所をオレンジの輪で囲む）
    function a2Pic(code) {
      if (!code) { return ""; }
      var i = code.indexOf(":"), k = i > 0 ? code.slice(0, i) : code, lab = i > 0 ? code.slice(i + 1) : "";
      var HL = "#e8590c", F = "#22302a", G = "#d3dcd6", W = "#eef2ef";
      var tx = function (x, y, s, size, anchor, col) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 8.5) + '" font-weight="700" text-anchor="' + (anchor || "start") + '" fill="' + (col || F) + '">' + esc(s) + "</text>"; };
      var ring = function (cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + HL + '" stroke-width="2.6"/>'; };
      var share = function (cx, cy) { return '<path d="M' + (cx - 3.6) + " " + (cy - 1.6) + "v6.2h7.2v-6.2M" + cx + " " + (cy + 1.2) + "v-7.4M" + (cx - 2.6) + " " + (cy - 3.6) + "L" + cx + " " + (cy - 6.2) + "l2.6 2.6" + '" fill="none" stroke="' + F + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'; };
      var page = function (y0) { return '<rect x="13" y="' + y0 + '" width="70" height="5" rx="2.5" fill="' + W + '"/><rect x="13" y="' + (y0 + 11) + '" width="56" height="5" rx="2.5" fill="' + W + '"/><rect x="13" y="' + (y0 + 22) + '" width="64" height="5" rx="2.5" fill="' + W + '"/>'; };
      var rows = function (x, y, w, n, gap) { var o = ""; for (var r = 0; r < n; r++) { o += '<rect x="' + x + '" y="' + (y + r * gap) + '" width="' + (w - (r % 2) * 10) + '" height="4.5" rx="2.2" fill="' + G + '"/>'; } return o; };
      var hlRow = function (x, y, w, s, plus) {
        return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="13" rx="4" fill="#fdebe0" stroke="' + HL + '" stroke-width="1.6"/>' +
          (plus ? '<rect x="' + (x + 4) + '" y="' + (y + 3) + '" width="7" height="7" rx="1.8" fill="none" stroke="' + F + '" stroke-width="1.1"/><path d="M' + (x + 7.5) + " " + (y + 4.6) + "v3.8M" + (x + 5.6) + " " + (y + 6.5) + 'h3.8" stroke="' + F + '" stroke-width="1.1"/>' : "") +
          tx(x + (plus ? 14 : 5), y + 9.4, s, s.length > 6 ? 7 : 7.6);
      };
      var o = "";
      if (k === "dots") {
        o = page(30) + '<rect x="10" y="108" width="58" height="14" rx="7" fill="' + W + '" stroke="' + G + '"/>' + rows(17, 113, 30, 1, 0) +
          '<circle cx="79" cy="115" r="7.5" fill="' + W + '" stroke="' + G + '"/><path d="M75.6 115h.01M79 115h.01M82.4 115h.01" stroke="' + F + '" stroke-width="2.2" stroke-linecap="round"/>' + ring(79, 115, 10);
      } else if (k === "shareB") {
        o = '<rect x="10" y="9" width="76" height="12" rx="6" fill="' + W + '"/>' + page(30) + '<rect x="3" y="104" width="90" height="1" fill="' + G + '"/>' +
          [18, 33, 63, 78].map(function (x) { return '<rect x="' + (x - 3.5) + '" y="111" width="7" height="7" rx="1.6" fill="none" stroke="' + G + '" stroke-width="1.5"/>'; }).join("") + share(48, 115) + ring(48, 114, 9.5);
      } else if (k === "shareT") {
        o = '<rect x="12" y="9" width="52" height="12" rx="6" fill="' + W + '"/>' + share(78, 16) + ring(78, 15, 9.5) + page(34) + page(68);
      } else if (k === "shareA") {
        o = '<rect x="8" y="8" width="80" height="16" rx="8" fill="' + W + '" stroke="' + G + '"/>' + rows(14, 14, 40, 1, 0) + share(77, 17) + ring(77, 16, 8.6) + page(34) + page(68);
      } else if (k === "kebab") {
        o = '<rect x="8" y="9" width="62" height="14" rx="7" fill="' + W + '" stroke="' + G + '"/>' + '<path d="M80 11.6h.01M80 16h.01M80 20.4h.01" stroke="' + F + '" stroke-width="2.4" stroke-linecap="round"/>' + ring(80, 16, 8.6) + page(34) + page(68);
      } else if (k === "burger") {
        o = '<rect x="10" y="9" width="76" height="12" rx="6" fill="' + W + '"/>' + page(30) + '<rect x="3" y="104" width="90" height="1" fill="' + G + '"/>' +
          [18, 33, 48, 63].map(function (x) { return '<rect x="' + (x - 3.5) + '" y="111" width="7" height="7" rx="1.6" fill="none" stroke="' + G + '" stroke-width="1.5"/>'; }).join("") +
          '<path d="M74.5 111.6h7M74.5 115h7M74.5 118.4h7" stroke="' + F + '" stroke-width="1.6" stroke-linecap="round"/>' + ring(78, 115, 9.5);
      } else if (k === "menuB") {
        o = page(16) + '<rect x="24" y="50" width="64" height="54" rx="9" fill="#fff" stroke="' + G + '"/>' + rows(31, 57, 46, 3, 9) + hlRow(28, 86, 56, lab, false) +
          '<rect x="10" y="110" width="58" height="12" rx="6" fill="' + W + '"/><circle cx="79" cy="116" r="6.5" fill="' + W + '"/>';
      } else if (k === "menuT") {
        o = '<rect x="8" y="9" width="62" height="14" rx="7" fill="' + W + '"/>' + page(36) + '<rect x="18" y="26" width="72" height="58" rx="8" fill="#fff" stroke="' + G + '"/>' + rows(25, 33, 52, 3, 9) + hlRow(21, 64, 66, lab, false);
      } else if (k === "sheet") {
        o = '<rect x="3" y="30" width="90" height="100" rx="14" fill="#f7f9f8" stroke="' + G + '"/>' + rows(12, 38, 52, 1, 0) +
          [16, 37, 58, 79].map(function (x) { return '<rect x="' + (x - 8) + '" y="50" width="16" height="16" rx="4.5" fill="' + G + '"/>'; }).join("") +
          [16, 37, 58].map(function (x) { return '<circle cx="' + x + '" cy="86" r="8" fill="' + W + '" stroke="' + G + '"/>'; }).join("") +
          '<circle cx="79" cy="86" r="8" fill="' + W + '" stroke="' + G + '"/><path d="M75.6 84.4l3.4 3.4l3.4-3.4" fill="none" stroke="' + F + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
          ring(79, 86, 10.6) + tx(90, 108, "表示を増やす", 7.4, "end");
      } else if (k === "list") {
        o = '<rect x="3" y="20" width="90" height="110" rx="14" fill="#f7f9f8" stroke="' + G + '"/>' + rows(12, 32, 60, 5, 10) + hlRow(9, 86, 78, "ホーム画面に追加", true) + rows(12, 108, 50, 2, 10);
      } else if (k === "dlgI") {
        o = '<rect x="3" y="18" width="90" height="112" rx="14" fill="#f7f9f8" stroke="' + G + '"/>' + rows(11, 29, 22, 1, 0) +
          '<rect x="58" y="23" width="28" height="15" rx="7.5" fill="#fdebe0" stroke="' + HL + '" stroke-width="1.6"/>' + tx(72, 33.6, "追加", 8.4, "middle") +
          '<rect x="12" y="50" width="22" height="22" rx="5.5" fill="' + G + '"/><rect x="40" y="55" width="44" height="12" rx="4" fill="#fff" stroke="' + G + '"/>' + rows(12, 84, 70, 2, 10);
      } else if (k === "dlgA") {
        o = page(16) + '<rect x="8" y="40" width="80" height="58" rx="9" fill="#fff" stroke="' + G + '"/>' + rows(15, 48, 46, 1, 0) +
          '<rect x="15" y="58" width="66" height="12" rx="3" fill="' + W + '" stroke="' + G + '"/>' + rows(28, 84, 18, 1, 0) +
          '<rect x="54" y="78" width="28" height="15" rx="7.5" fill="#fdebe0" stroke="' + HL + '" stroke-width="1.6"/>' + tx(68, 88.6, "追加", 8.4, "middle");
      } else if (k === "samSheet") {
        o = page(16) + '<rect x="3" y="58" width="90" height="72" rx="14" fill="#f7f9f8" stroke="' + G + '"/>' + rows(12, 68, 56, 2, 11) + hlRow(9, 92, 78, "ホーム画面", false) + rows(12, 116, 44, 1, 0);
      }
      return '<svg class="c-a2-pic" viewBox="0 0 96 132" aria-hidden="true" focusable="false"><rect x="2" y="1.5" width="92" height="129" rx="15" fill="#fff" stroke="#9aa59e" stroke-width="2"/>' + o + "</svg>";
    }
    var A2 = { el: null, tab: "", v: "", from: null };
    function a2Build() {
      if (A2.el) { return A2.el; }
      var el = document.createElement("div");
      el.className = "c-a2";
      el.hidden = true;
      el.innerHTML = '<div class="c-a2-scrim" data-a2="close"></div><section class="c-a2-box" role="dialog" aria-modal="true" aria-labelledby="itbM-a2-h">' +
        '<div class="c-a2-head"><h3 class="c-a2-h" id="itbM-a2-h">ホーム画面に置く</h3><button type="button" class="c-a2-x" data-a2="close" aria-label="閉じる">' + icon("close") + "</button></div>" +
        '<div class="c-a2-body"><p class="c-a2-lead">ホーム画面にアイコンを置くと、次から1回押すだけで地図が開きます。アプリストアからのダウンロードも、会員登録もいりません。</p>' +
        '<div class="c-a2-inapp"' + (A2E.inapp ? "" : " hidden") + '><p><b>アプリの中では、ホーム画面に追加できません。</b>LINE・X・Instagram・Yahoo! JAPANアプリなどの中で開いているときは、メニューの「ブラウザで開く」「Safariで開く」などで開き直してから、下の手順に進んでください。</p>' +
        '<button type="button" class="c-a2-copy" data-a2="copy">' + icon("link") + "地図のURLをコピー</button></div>" +
        '<div class="c-a2-tabs" role="tablist" aria-label="端末を選ぶ">' + A2T.map(function (t) {
          return '<button type="button" class="c-a2-tab" role="tab" data-a2="tab" data-k="' + t[0] + '" aria-selected="false">' + esc(t[1]) + "</button>";
        }).join("") + "</div>" +
        '<div class="c-a2-pane" role="tabpanel"></div>' +
        '<p class="c-a2-done">ホーム画面にアイコンが出たら完了です。次からはアイコンを押すだけで、地図が開きます。</p>' +
        '<p class="c-a2-note">画面の表示は、OSやブラウザの版によって違うことがあります。</p></div></section>';
      el.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); a2Close(); } });
      stage.appendChild(el);
      return (A2.el = el);
    }
    function a2Paint() {
      var el = A2.el, t = A2T.filter(function (x) { return x[0] === A2.tab; })[0] || A2T[0];
      $$(".c-a2-tab", el).forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-k") === t[0] ? "true" : "false"); });
      var v = t[2].indexOf(A2.v) !== -1 ? A2.v : t[2][0], d = A2V[v], alt = t[2].filter(function (x) { return x !== v; });
      $(".c-a2-pane", el).innerHTML = '<p class="c-a2-vt">' + esc(d.t) + '</p><ol class="c-a2-steps">' + d.s.map(function (s, i) {
        return '<li class="' + (s[0] ? "" : "is-text") + '">' + a2Pic(s[0]) + '<span class="c-a2-n">' + (i + 1) + '</span><span class="c-a2-tx">' + esc(s[1]) + "</span></li>";
      }).join("") + "</ol>" + (alt.length ? '<p class="c-a2-alt"><span>ほかの場合：</span>' + alt.map(function (x) {
        return '<button type="button" class="c-a2-altb" data-a2="var" data-v="' + x + '">' + esc(A2V[x].t) + "</button>";
      }).join("") + "</p>" : "");
    }
    function a2Open(from) {
      if (T) { return; }
      drawerOpen(false);
      a2Build();
      A2.from = from || null;
      A2.v = A2E.v;
      A2.tab = (A2T.filter(function (t) { return t[2].indexOf(A2E.v) !== -1; })[0] || A2T[0])[0];
      a2Paint();
      A2.el.hidden = false;
      $(".c-a2-body", A2.el).scrollTop = 0;
      try { $(".c-a2-x", A2.el).focus({ preventScroll: true }); } catch (e) {}
    }
    function a2Close() {
      if (!A2.el || A2.el.hidden) { return; }
      A2.el.hidden = true;
      var f = A2.from;
      A2.from = null;
      if (HP.a2) { HP.a2 = false; hpOpen("a2"); return; } // 「？」の一覧から開いたときは、一覧に戻る
      if (f && document.contains(f) && f.offsetParent) { try { f.focus({ preventScroll: true }); } catch (e) {} }
    }
    function a2Copy() {
      var u = location.href.split("#")[0], ok = function () { toast("URLをコピーしました。Safari（AndroidはChrome）に貼り付けて開いてください"); };
      var old = function () {
        var ta = document.createElement("textarea");
        ta.value = u; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); ok(); } catch (e) { toast("コピーできませんでした。アドレスを長押ししてコピーしてください"); }
        document.body.removeChild(ta);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(u).then(ok, old); } else { old(); }
    }
    root.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-a2]") : null;
      if (!b || !root.contains(b)) { return; }
      var a = b.getAttribute("data-a2");
      if (a === "open") { a2Open(b); }
      else if (a === "iapp") { var sk = A2E.inapp ? "" : A2E.v === "ios26" ? "ios26" : A2E.v === "andc" ? "andc" : ""; if (sk) { a2sOpen(b, sk); } else { a2Open(b); } }
      else if (a === "close") { a2Close(); }
      else if (a === "tab") { A2.tab = b.getAttribute("data-k"); A2.v = ""; a2Paint(); }
      else if (a === "var") { A2.v = b.getAttribute("data-v"); a2Paint(); }
      else if (a === "copy") { a2Copy(); }
    });
    // 使い方の説明：流れの説明と「30秒で試す」を1行にまとめ、空いた場所に、ホーム画面に置く案内を目立つように入れる
    (function () {
      if (!guide) { return; }
      var steps = $(".c-guide-steps", guide), tryB = $(".c-guide-try", guide);
      if (!steps || !tryB) { return; }
      guide.classList.add("is-a2");
      var tutRow = document.createElement("div");
      tutRow.className = "c-guide-tut";
      steps.parentNode.insertBefore(tutRow, steps);
      tutRow.appendChild(steps);
      tutRow.appendChild(tryB);
      var card = document.createElement("div");
      card.className = "c-a2card";
      card.hidden = !A2E.show;
      card.innerHTML = '<span class="c-a2card-ic"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M12 8.6v6.8M8.6 12h6.8"/></svg></span>' +
        '<span class="c-a2card-tx"><b>この地図を、アプリのように使えます</b><span>ホーム画面に置くと、次から1回押すだけで開けます。</span></span>' +
        '<button type="button" class="c-a2card-go" data-a2="open">置き方を見る</button>';
      tutRow.parentNode.insertBefore(card, tutRow);
    })();

    function guideOpen(on) {
      if (!guide) { return; }
      var tg = $('[data-act="guide"]', guide);
      $(".c-guide-body", guide).hidden = !on;
      guide.classList.toggle("is-closed", !on);
      tg.setAttribute("aria-expanded", on ? "true" : "false");
      tg.setAttribute("aria-label", on ? "使い方の案内を閉じる" : "使い方の案内を開く");
      $("span", tg).textContent = on ? "閉じる" : "開く";
    }
    function paintTry() {
      var t = guide && $(".c-guide-try-t", guide);
      if (t) { t.textContent = store.get(KEY.tut, 0) ? "もう一度試す" : "30秒で試す"; }
    }
    function hideTagHint() { if (tagHint) { tagHint.hidden = true; } clearTimeout(tagHintTimer); }
    function showTagHint() {
      if (!tagHint || T || root.classList.contains("is-app") || store.get(KEY.taghint, 0) || S.panel) { return; }
      store.set(KEY.taghint, 1);
      tagHint.hidden = false;
      tagHintTimer = setTimeout(hideTagHint, 9000);
    }
    var CATS_TUT = true;
    var TUT = [null,
      { no: 1, get: function () { return atHome() ? $('.c-homebtn[data-key="' + CFG.tutPurp + '"]', homeEl) : $('.c-purp[data-key="' + CFG.tutPurp + '"]', chips); },
        text: function () { var p = PURP[CFG.tutPurp]; return "「" + p.label + "」を押してみてください。" + p.name + "だけが地図に出ます。"; } },
      { no: 1, get: function () { var c = $('.c-kind[data-key="' + CFG.tutKind + '"]', kindsEl); return c && !kindsEl.hidden ? c : null; },
        text: function () { var k = kindName(CFG.tutKind); return "地図の上の「" + k + "」を押してみてください。" + k + "の店のピンが隠れます。もう一度押すと、また出ます。長押しすると、" + k + "の店だけを出せます。"; } },
      { no: 2, get: function () { return $(".c-map"); },
        text: function () { return SN && snWant() ? "地図の円の数字は、駅ごとの店の数です。円を押して近づき、出てきたピンを押してみてください。住所や営業時間などの詳しい情報が開きます。" : "地図のピンを押してみてください。住所や営業時間などの詳しい情報が開きます。"; } },
      { no: 3, get: function () { return sheet.hidden ? null : $(".c-sum:not([hidden]) .c-sum-a", sheet) || $(".c-item-acts", sheet); }, block: true,
        text: function () { return "行きたい場所は「コースに入れる」でまとめられます。" + ($(".c-sum-a", sheet) ? "「くわしく」を押すと、残りの説明や「共有」のボタンが出ます。" : "「共有」を押すと、LINEなどで送れます。"); } },
    ];
    function tutStart() {
      if (T) { return; }
      drawerOpen(false);
      if (!map) { toast("地図を表示できないため、試せません"); return; }
      shareClose();
      searchOpen(false);
      menu(legend, false);
      menu(trMenu, false);
      hideTagHint();
      root.classList.add("is-tut");
      T = { step: 0, snap: stateObj(false), rings: S.rings, view: [map.getCenter(), map.getZoom()] };
      if (S.panel) { closePanel(); }
      if (S.rings) { setRings(false); }
      clearFilters();
      chips.scrollLeft = 0;
      if (condsEl) { condsEl.scrollLeft = 0; }
      toStage();
      tut.hidden = false;
      tutGo(1);
    }
    function tutGo(n) {
      if (!T) { return; }
      T.step = n;
      var st = TUT[n];
      if (n === 3) { rail.scrollLeft = 0; }
      if (CATS_TUT && (n === 1 || n === 2)) {
        var cc = st.get(), row = cc && cc.closest(".c-areas, .c-conds, .c-kinds");
        if (row) {
          var ar = row.getBoundingClientRect(), cr = cc.getBoundingClientRect();
          if (cr.left < ar.left || cr.right > ar.right - 24) { row.scrollLeft += cr.left - ar.left - 8; }
        }
      }
      if (n === 4) {
        sheet.scrollTop = 0;
        var acts = $(".c-sum:not([hidden]) .c-sum-a", sheet) || $(".c-item-acts", sheet), hd = $(".c-sh-head", sheet);
        if (acts) {
          var shr = sheet.getBoundingClientRect(), ar = acts.getBoundingClientRect(), hh = hd ? hd.offsetHeight : 0;
          if (ar.bottom > shr.bottom - 8) { sheet.scrollTop += ar.top - shr.top - hh - 8; }
        }
      }
      var el = st.get();
      if (!el) { tutEnd(); return; }
      $(".c-tut-step", tut).textContent = st.no + "/3";
      $(".c-tut-text", tut).textContent = st.text();
      $('[data-act="tutdone"]', tut).hidden = !st.block;
      $(".c-tut-block", tut).hidden = !st.block;
      T.t0 = Date.now();
      tutRun();
      try { (st.block ? $('[data-act="tutdone"]', tut) : el).focus({ preventScroll: true }); } catch (e) {}
    }
    // 下のパネルがせり上がり終わるまで（0.7秒）は、囲みの位置を合わせ続ける
    function tutRun() {
      if (!T) { return; }
      tutPlace();
      if (Date.now() - T.t0 < 700) { requestAnimationFrame(tutRun); }
    }
    function tutPut(el, x, y, w, h) {
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.width = Math.max(0, w) + "px";
      el.style.height = Math.max(0, h) + "px";
    }
    function tutPlace() {
      if (!T || !T.step) { return; }
      var el = TUT[T.step].get();
      if (!el) { return; }
      var sr = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), pad = 6, W = sr.width, H = sr.height;
      var x1 = Math.max(0, r.left - sr.left - pad), y1 = Math.max(0, r.top - sr.top - pad);
      var x2 = Math.max(x1, Math.min(W, r.right - sr.left + pad)), y2 = Math.max(y1, Math.min(H, r.bottom - sr.top + pad));
      var d = $$(".c-tut-dim", tut);
      tutPut(d[0], 0, 0, W, y1);
      tutPut(d[1], 0, y2, W, H - y2);
      tutPut(d[2], 0, y1, x1, y2 - y1);
      tutPut(d[3], x2, y1, W - x2, y2 - y1);
      tutPut($(".c-tut-ring", tut), x1, y1, x2 - x1, y2 - y1);
      tutPut($(".c-tut-block", tut), x1, y1, x2 - x1, y2 - y1);
      var pop = $(".c-tut-pop", tut), pw = pop.offsetWidth, ph = pop.offsetHeight, g = 14;
      var top = y2 + g;
      if (top + ph > H - 8) { top = y1 - g - ph; }
      if (top < 8) { top = Math.max(8, Math.min(H - ph - 8, y2 + g)); }
      pop.style.left = Math.max(8, Math.min(x1, W - pw - 8)) + "px";
      pop.style.top = top + "px";
    }
    function tutEnd() {
      if (!T) { return; }
      var t = T;
      T = null;
      root.classList.remove("is-tut");
      tut.hidden = true;
      menu(legend, false);
      closePanel();
      takeState(t.snap);
      apply(false);
      if (t.rings) { setRings(true); }
      map.setView(t.view[0], t.view[1], { animate: false });
      store.set(KEY.tut, 1);
      store.set(KEY.taghint, 1);
      paintTry();
      if (HP.tut) { HP.tut = false; hpOpen("tut"); return; } // 「？」の一覧から始めたときは、一覧に戻る
      toast("地図を元の表示に戻しました");
      var tb = guide && !$(".c-guide-body", guide).hidden ? $('[data-act="tutorial"]', guide) : null;
      if (tb) { try { tb.focus({ preventScroll: true }); } catch (e) {} }
    }
    function tutRe() { if (T) { tutPlace(); } }
    window.addEventListener("resize", tutRe);
    [chips, rail, sheet, condsEl].forEach(function (el) { if (el) { el.addEventListener("scroll", tutRe, { passive: true }); } });
    if (window.ResizeObserver) { new ResizeObserver(tutRe).observe(stage); }

    var PH = [qIn.getAttribute("placeholder"), "名前や種類で探す"];
    function fitPlaceholder() {
      var fs = parseFloat(window.getComputedStyle(qIn).fontSize) || 16;
      qIn.setAttribute("placeholder", qIn.clientWidth < PH[0].length * fs ? PH[1] : PH[0]);
    }
    window.addEventListener("resize", debounce(fitPlaceholder, 150));
    // 日本語の変換を決めるEnterか（変換中のEnterで、検索や候補の決定をしない）。Safariは変換を決めたあとに keyCode 229 のEnterを出す
    function isIme(e) { return !!e.isComposing || e.keyCode === 229; }
    // 日本語入力の途中に残ったローマ字（「とｎ」「とんｋ」）では探さない（1文字ごとに「0か所」が出て、一覧と地図が落ち着かないため）
    var QT = { comp: false, now: false, t: 0, l: 0, done: "" };
    // 言葉に当てはまる場所のある区を、まだ読み込んでいる途中か（途中で「0か所」と言い切らないため）
    function qWait() { return !!X && S.ws.length > 0 && QT.done !== S.ws.join(" "); }
    // 半角の英字だけの言葉（cafe など）は、Androidでは変換の途中として届くので、止めずに探す
    function qHalf(v) { return QT.comp && /[ａ-ｚＡ-Ｚ]$|[ぁ-んァ-ヶー一-龠々][a-zA-Z]{1,3}$/.test(v); }
    function qLater() { return !narrow() && S.ws.length > 0 && !QT.now && document.activeElement === qIn; }
    function qFitSoon() {
      clearTimeout(QT.t);
      QT.t = setTimeout(function () { if (S.ws.length && !S.panel) { fitSeen(visible().length); } }, 700);
    }
    function qRun(done) {
      clearTimeout(QT.t);
      S.q = qIn.value;
      S.ws = words(S.q);
      if (S.ws.length) { qLeave(); }
      apply(true);
      // スマホ：打っているあいだは、結果の一覧を検索欄のすぐ下に出す（下に置くと、画面のキーボードに隠れる）
      if (narrow() && document.activeElement === qIn && sheet.hidden) {
        if (S.ws.length) { if (PS.snap !== "full") { setSnap("full"); PS.typed = true; } }
        else if (PS.typed) { PS.typed = false; setSnap(PS.home || HD.on ? "half" : "peek"); }
      }
      // ほかの区のデータ（全部で約1.3MB）を読むのは、打つ手が止まってから。かな・英字の1文字だけのときは、検索キーを押すまで読まない（1文字ごとに読むと、通信も画面も重くなるため）
      clearTimeout(QT.l);
      if (done || QT.now || !S.ws.length || document.activeElement !== qIn) { ensureQuery(done); }
      else if (S.ws.length === 1 && /^[ぁ-んァ-ヶーa-z0-9]$/.test(S.ws[0])) { QT.done = S.ws[0]; }
      else { QT.l = setTimeout(ensureQuery, 500); }
    }
    var qSoon = debounce(function () { if (qIn.value !== S.q && !qHalf(qIn.value)) { QT.now = false; qRun(); } }, 180);
    qIn.addEventListener("input", qSoon);
    qIn.addEventListener("compositionstart", function () { QT.comp = true; });
    qIn.addEventListener("compositionend", function () { QT.comp = false; qSoon(); });
    // 検索キー：スマホは、地図と一覧の画面にする。当てはまる場所が1つだけなら、場所を開く
    function qEnter() {
      if (!words(qIn.value).length) { return; }
      QT.comp = false;
      QT.now = true;
      qRun(function () {
        var a = S.ws.length && !S.panel ? visible() : [];
        if (a.length === 1) { select(a[0].id, { list: true }); }
      });
      PS.typed = false;
      if (narrow() && !atHome() && sheet.hidden) { setSnap("half"); }
    }
    // スマホ・タブレット版で検索の結果に地図を合わせるとき：遠くの結果まで入れて引くと、近くの結果が小さく固まって見えないので、近いまとまりに合わせる
    function qNear(vp) {
      var f = isHand() && S.ws.length ? pos || HD.b : null, d, lim;
      if (!f || vp.length < 4) { return vp; }
      d = vp.map(function (it) { return meters(f, it); }).sort(function (a, b) { return a - b; });
      lim = Math.max(2000, d[2] * 2);
      return vp.filter(function (it) { return meters(f, it) <= lim; });
    }
    function qTyping() { return narrow() && S.ws.length > 0 && (document.activeElement === qIn || PS.typed); }
    // 検索を始めたら、開いている画面（場所・一覧・経路・キャンペーンなど）を閉じて、検索の結果を出す
    function qLeave() {
      var r = TH.ret, st;
      if (thOn()) {
        // 目的の一覧を出していたときは、一覧を開く前の目的に戻してから探す
        TH.ret = null;
        S.hint = null;
        if (r) { st = JSON.parse(r.s); st.q = S.q; takeState(st); }
      }
      if (S.panel) { closePanel(); }
    }
    qIn.addEventListener("keydown", function (e) { if (e.key === "Enter" && !isIme(e)) { e.preventDefault(); qIn.blur(); qEnter(); } });
    areaSel.addEventListener("change", function () {
      S.area = areaSel.value || "";
      S.town = "";
      S.hint = null;
      if (S.panel && S.panel.type !== "item") { closePanel(); }
      ensureArea(S.area, function () { apply(true); });
    });
    townSel.addEventListener("change", function () {
      S.town = townSel.value || "";
      S.hint = null;
      if (S.panel && S.panel.type !== "item") { closePanel(); }
      apply(true);
    });
    function toStage() {
      if (stage.classList.contains("is-full") || root.classList.contains("is-app")) { return; }
      var r = stage.getBoundingClientRect();
      if (r.top < -10 || r.bottom > window.innerHeight + 10) { stage.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
    root.addEventListener("click", function (e) {
      var tgt = e.target;
      if (shareNow) {
        if (tgt.closest(".c-sns")) { shareClose(); return; }
        if (!tgt.closest(".c-sharemenu") && tgt.closest("[data-act]") !== shareNow.anchor) { shareClose(); }
      }
      if (!searchBox.hidden && !qIn.value && !tgt.closest(".c-top")) { searchOpen(false); }
      if (tagHint && !tagHint.hidden && !tgt.closest(".c-taghint")) { hideTagHint(); }
      if (!legend.hidden && !tgt.closest(".c-legend") && !tgt.closest('[data-act="filters"]')) { menu(legend, false); }
      if (!baseMenu.hidden && !tgt.closest(".c-basemenu") && !tgt.closest('[data-act="basemenu"]')) { menu(baseMenu, false); }
      if (trMenu && !trMenu.hidden && !tgt.closest(".c-trmenu") && !tgt.closest('[data-act="trmenu"]')) { menu(trMenu, false); }
      if (!moreBox.hidden && !tgt.closest(".c-morebox") && !tgt.closest('[data-act="hdside"]')) { moreOpen(false); }
      var b = tgt.closest("[data-act]");
      if (!b || !root.contains(b)) { return; }
      var act = b.getAttribute("data-act"), id = b.getAttribute("data-id");
      if (act.slice(0, 4) === "camp") { cpClick(act, b); return; }
      if (act.slice(0, 2) === "rt") { rtClick(act, b); return; }
      if (act.slice(0, 2) === "nr") { nrClick(act, b); return; }
      if (act.slice(0, 2) === "hd") { hdClick(act); return; }
      if (act === "dev") { dvSet(b.getAttribute("data-v")); return; }
      if (appClick(act, b)) { return; }
      if (act === "select") { if (b.tagName === "A") { e.preventDefault(); } select(id, { fromRail: b.classList.contains("c-card"), list: pbase.contains(b) }); }
      else if (act === "row") { toggleRow(byId[id]); }
      else if (act === "close") { panelX(); }
      else if (act === "back") { backTo(); }
      else if (act.slice(0, 2) === "th") { thClick(act, b, e); }
      else if (act === "sss") { if (S.hint === "t-sss" && S.panel && S.panel.type === "theme") { panelX(); } else { sssOpen(); } }
      else if (act === "sssg") {
        sssSet(Number(b.getAttribute("data-g")) || 0);
        TH.row = thSort(SSS.t);
        thNums();
        apply(false);
        sssPanel(0);
        thFit();
        var sg = $('.c-pill[data-g="' + SSS.gi + '"]', sheet);
        if (sg) { try { sg.focus({ preventScroll: true }); } catch (x) {} if (sg.scrollIntoView) { sg.scrollIntoView({ block: "nearest", inline: "center" }); } }
      }
      else if (act === "clear") { clearFilters(); closePanel(); toast("条件を外しました"); }
      else if (act === "preset") {
        var key = b.getAttribute("data-key"), pi = S.presets.indexOf(key);
        S.presets = pi === -1 ? [key] : [];
        S.hint = null;
        if (PRESET[key].all) { S.kind = ""; }
        if (S.panel && S.panel.type !== "item") { closePanel(); }
        apply(true);
        if (pi === -1) { toast(PRESET[key].say + (PRESET[key].all ? "を、暮らす・食べる・出かけるの全部から" : "を") + "表示しています"); }
        if (T && T.step === 2 && key === CFG.tutCond && pi === -1) { setTimeout(function () { if (T && T.step === 2) { menu(legend, false); tutGo(3); } }, 700); }
      }
      else if (act === "tag") {
        var t = b.getAttribute("data-tag"), ck = condOfTag(t);
        S.q = ""; S.ws = []; qIn.value = "";
        S.area = ""; S.town = ""; S.sta = ""; S.presets = []; S.hint = null; S.hidden = []; S.kind = ""; S.off = []; S.cond = "";
        if (ck) { S.tag = ""; S.cond = ck; S.purp = CO_PURP; } else { S.tag = t; S.purp = ""; }
        closePanel();
        apply(true);
        toStage();
        var nn = items.filter(function (it) { return visSet[it.id]; }).length;
        toast(ck ? condSay(ck, nn) : "「" + tagText(t) + "」のタグが付いた" + nn + "か所を表示しています");
      }
      else if (act === "cond") {
        var kk = b.getAttribute("data-key");
        S.cond = S.cond === kk ? "" : kk;
        S.hint = null;
        if (S.panel && S.panel.type !== "item") { closePanel(); }
        apply(false);
        condToast();
        if (T && T.step === 2 && CATS_TUT && CONDS && kk === CFG.tutCond && S.cond === kk) { setTimeout(function () { if (T && T.step === 2) { tutGo(3); } }, 700); }
      }
      else if (act === "untag") { S.tag = ""; apply(true); }
      else if (act === "unsta") { S.sta = ""; apply(false); if (!startView()) { fitTo(visible().filter(function (it) { return it.pin; })); } }
      else if (act.indexOf("ap") === 0 && apClick(act, b)) { return; }
      else if (act === "hint") {
        menu(legend, false);
        var hk = b.getAttribute("data-key");
        S.hint = S.hint === hk ? null : hk;
        S.area = ""; S.town = ""; S.sta = ""; S.purp = ""; S.kind = ""; S.off = []; S.presets = []; S.cond = ""; S.tag = "";
        apply(true);
        if (S.hint) { openHint(hint()); fitTo(visible().filter(function (it) { return it.pin; })); } else { closePanel(); }
      }
      else if (act === "filters") {
        menu(legend, legend.hidden);
        if (T && T.step === 1 && !CATS_TUT && !legend.hidden) { setTimeout(function () { if (T && T.step === 1) { tutGo(2); } }, 200); }
      }
      else if (act === "filtclear") {
        S.presets = []; S.area = ""; S.town = ""; S.sta = ""; S.hint = null;
        if (S.panel && S.panel.type === "hint") { closePanel(); }
        apply(true);
      }
      else if (act === "purp") {
        var pk2 = b.getAttribute("data-key"), pp = PURP[pk2], was = S.purp === pk2, fromHome = b.classList.contains("c-homebtn");
        if (!pp) { return; }
        setPurp(was ? "" : pk2);
        if (S.panel && S.panel.type !== "item") { closePanel(); }
        apply(false);
        if (HD.on && !was) {
          // スマホ・タブレット版：いま見ている所のまま、選んだ地図の近い3件を出す
          if (narrow()) { setSnap("half"); }
          hdFit();
          return;
        }
        toast(was ? "おすすめの場所だけを出しています" : (S.area ? S.area + "の" : "") + pp.name + "を出しています" + (items.some(function (it) { return inPurp(it, pp) && tierOf(it) === 3; }) ? "。拡大すると、小さな場所も出ます" : ""));
        if (!was && map && pp.view) {
          var vb = L.latLngBounds(pp.view.b), zz = map.getZoom();
          if (!vb.contains(map.getCenter()) || (pp.view.zmin && zz < pp.view.zmin) || (pp.view.zmax && zz > pp.view.zmax)) { map.flyToBounds(vb, { duration: 0.7 }); }
        }
        if (fromHome) { var tb = $('.c-purp[data-key="' + pk2 + '"]', chips); if (tb) { try { tb.focus({ preventScroll: true }); } catch (e3) {} } }
        if (T && T.step === 1 && pk2 === CFG.tutPurp && !was) { setTimeout(function () { if (T && T.step === 1) { tutGo(2); } }, 700); }
      }
      else if (act === "kind") {
        var kk2 = b.getAttribute("data-key"), kp = curPurp(), msg = "";
        if (!kp || !kk2) { return; }
        if (b.classList.contains("is-tog")) {
          // 1段目：押すたびに隠す・出す
          var oi = S.off.indexOf(kk2);
          if (oi === -1) { S.off.push(kk2); } else { S.off.splice(oi, 1); }
          S.kind = "";
          msg = "「" + kindName(kk2) + "」" + (oi === -1 ? "を隠しました" : "を出しました");
        } else {
          // 2段目：その種類だけにする（もう一度押すと戻る）
          S.kind = S.kind === kk2 ? "" : kk2;
        }
        S.hint = null;
        if (S.panel && S.panel.type !== "item") { closePanel(); }
        apply(false);
        if (msg) {
          toast(msg + "。長押しすると「" + kindName(kk2) + "」だけを出せます");
        } else if (S.kind) {
          toast(kindName(S.kind) + "の" + countVis() + unitWord() + "を表示しています" +
            (S.kind === "l:library" && OS.lib ? "。一覧の「今日のおすすめ」に、区・市・町・村を代表する図書館を出しています" : ""));
        }
        if (T && T.step === 2 && kk2 === CFG.tutKind) { setTimeout(function () { if (T && T.step === 2) { tutGo(3); } }, 700); }
      }
      else if (act === "kindall") {
        var ka = curPurp();
        if (!ka) { return; }
        S.off = S.off.length ? [] : ka.kinds.map(function (k) { return k[0]; });
        S.kind = "";
        S.hint = null;
        if (S.panel && S.panel.type !== "item") { closePanel(); }
        apply(false);
        toast(S.off.length ? "すべての種類を隠しました。出したい種類を押してください" : "すべての種類を出しました");
      }
      else if (act === "purpall") {
        S.hidden = []; S.kind = ""; S.off = []; S.cond = "";
        S.hint = null;
        if (S.panel && S.panel.type !== "item") { closePanel(); }
        apply(false);
        toast("すべての場所を表示しています");
      }
      else if (act === "course") {
        menu(legend, false);
        if (S.panel && S.panel.type === "course") { closePanel(); return; }
        if (filtering()) { clearFilters(); }
        toStage();
        openCourse(null, true);
      }
      else if (act === "fav") { toggleFav(id); }
      else if (act === "summore") { smMore(); }
      else if (act === "cmp") { cmToggle(id); }
      else if (act === "cmpgo") { cmOpen(); }
      else if (act === "cmpclear") { CM.ids = []; cmSave(); if (S.panel && S.panel.type === "cmp") { panelX(); } toast("くらべる候補を全部外しました"); }
      else if (act === "cmpcourse") { cmCourse(); }
      else if (act === "cmpprint") { cmPrint(); }
      else if (act === "unfav") { if (favs.indexOf(id) !== -1) { toggleFav(id); } }
      else if (act === "up") { moveFav(id, -1); }
      else if (act === "down") { moveFav(id, 1); }
      else if (act === "start") {
        S.startHere = !S.startHere;
        store.set(KEY.start, S.startHere);
        if (S.startHere && !pos) { locateMe(true); }
        refreshCourse();
      }
      else if (act === "adopt") {
        var add = (b.getAttribute("data-ids") || "").split(",").filter(function (x) { return byId[x] && favs.indexOf(x) === -1; });
        favs = favs.concat(add);
        store.set(KEY.fav, favs);
        paintFavs();
        toast(add.length ? add.length + "か所をコースに入れました" : "すべてコースに入っています");
        if (S.hint) { S.hint = null; apply(false); }
        openCourse(null, true);
      }
      else if (act === "went") { toggleWent(id); }
      else if (act === "gotoindex") { $(".c-index").scrollIntoView({ behavior: "smooth", block: "start" }); }
      else if (act === "index") { openRow(byId[id], true); }
      else if (act === "basemenu") { menu(baseMenu, baseMenu.hidden); }
      else if (act === "base") { setBase(b.getAttribute("data-base")); menu(baseMenu, false); }
      else if (act === "trmenu") { menu(trMenu, trMenu.hidden); if (!trMenu.hidden) { wcLoad(); wfLoad(); } }
      else if (act === "tr") { trToggle(b.getAttribute("data-k")); }
      else if (act === "search") { searchOpen(searchBox.hidden, true); }
      else if (act === "guide") {
        var gon = $(".c-guide-body", guide).hidden;
        guideOpen(gon);
        store.set(KEY.guide, gon ? 0 : 1);
      }
      else if (act === "guidebtns") {
        var gl = $(".c-guide-list", guide), gshow = gl.hidden;
        gl.hidden = !gshow;
        b.setAttribute("aria-expanded", gshow ? "true" : "false");
      }
      else if (act === "tutorial") { tutStart(); }
      else if (act === "tutskip" || act === "tutdone") { tutEnd(); }
      else if (act === "taghintx") { hideTagHint(); }
      else if (act === "sharemap") { shareOpen(b, "表示中の地図", MAP_NAME, shareUrl(stateObj(true)), e.detail === 0); }
      else if (act === "sharecourse") {
        var sc = { k: favs.slice(0, 30) };
        if (S.base !== "photo") { sc.b = S.base; }
        shareOpen(b, "自分のコース", "自分のコース｜" + MAP_NAME, sc.b ? shareUrl(sc) : kUrl(sc.k), e.detail === 0);
      }
      else if (act === "shareclose") { shareClose(true); }
      else if (act === "sharecopy") {
        var su = shareNow ? shareNow.url : "";
        shareClose();
        if (su) { copy(su).then(function () { toast("リンクをコピーしました"); }, function () { toast("リンクをコピーできませんでした"); }); }
      }
      else if (act === "sharenative") {
        var sn = shareNow;
        shareClose();
        if (sn && navigator.share) { navigator.share({ title: sn.text, url: sn.url }).catch(function () {}); }
      }
      else if (act === "text") { setText(Number(b.getAttribute("data-size"))); }
      else if (act === "print") { printMemo(); }
      else if (act === "share") {
        var si = byId[id];
        if (si) { shareOpen(b, si.name, si.name + "｜" + MAP_NAME, pageUrl(P + "-" + id), e.detail === 0); }
      }
      else if (act === "rings" || act === "ringhere") { setRings(!S.rings); }
      else if (act === "ringsoff") { setRings(false); }
      else if (act === "locate") { locateMe(false); }
      else if (act === "full") { full(!stage.classList.contains("is-full")); }
      else if (act === "zin" || act === "zout") { if (map) { hdMove(); if (act === "zin") { map.zoomIn(); } else { map.zoomOut(); } } }
      else if (act === "focus") { e.preventDefault(); toStage(); select(id); }
      else if (act === "rel") {
        e.preventDefault();
        var x = byId[id];
        if (!x) { return; }
        if (x.pin && b.closest(".c-sheet")) { select(id); }
        else if (x.pin && !b.closest(".c-groups")) { toStage(); select(id); }
        else { openRow(x, true); }
      }
    });
    // ← → キー：一覧から開いた場所の、前と次（地図・文字の欄・見くらべのつまみを操作しているときは、しない）
    document.addEventListener("keydown", function (e) {
      if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !DK.nav || sheet.hidden || (T && !T.keys)) { return; }
      var t = document.activeElement;
      if (t && t !== document.body && !(T && T.keys && HP.el.contains(t)) && !(sheet.contains(t) && !t.closest("input, select, textarea, .c-ap-v, [role=slider]"))) { return; }
      if (dkGo(e.key === "ArrowLeft" ? -1 : 1)) { e.preventDefault(); }
    });
    // 場所の画面から、開く前に見ていた一覧へ戻る
    function backTo() {
      var bk = S.back;
      if (bk && bk.type === "theme") { thBack(); }
      else if (bk && bk.type === "mame") { mmOpen(bk.tab, bk.k, bk.top); }
      else if (bk && bk.type === "pick") { openPick(bk.ids, bk.kind); }
      else if (bk && bk.type === "cmp") { cmOpen(); }
      else if (bk) { openCourse(bk.type === "course" ? null : bk.ids, true); }
    }
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") { return; }
      if (T) { if (T.hp) { hpEnd("list"); } else { tutEnd(); } return; }
      if (AP.b) { apClose(); return; }
      if (RT.pick) { rtPickEnd(null); return; }
      if (!drawer.hidden) { drawerOpen(false); menuBtn.focus(); return; }
      if (shareNow) { shareClose(true); return; }
      if (!moreBox.hidden) { moreOpen(false); moreBtn.focus(); return; }
      if (document.activeElement === qIn) {
        // 検索欄のEsc：検索をやめる（ブラウザに任せると、文字だけが消えて絞り込みが残る）。変換の取り消しのEscでは何もしない
        if (isIme(e) || QT.comp) { return; }
        e.preventDefault();
        if (qIn.value || S.ws.length) { qClear(true); } else { qIn.blur(); }
        return;
      }
      if (!legend.hidden) { menu(legend, false); if ($(".c-filterbtn", topBar)) { $(".c-filterbtn", topBar).focus(); } }
      else if (trMenu && !trMenu.hidden) { menu(trMenu, false); $('[data-act="trmenu"]').focus(); }
      else if (hbDepth()) {
        // 「戻る」と同じ順で、いちばん上に開いているものを1つ閉じる。場所を閉じたら、開いた一覧の行に戻る
        var sid = selId(), rb;
        hbClose();
        hbSoon();
        rb = sid ? $$('[data-act="select"][data-id="' + sid + '"]', sheet.hidden ? sbList : sheet).filter(function (x) { return x.offsetParent; })[0] : null;
        if (rb) { try { rb.focus({ preventScroll: true }); } catch (e2) {} }
      }
      else if (stage.classList.contains("is-full")) { full(false); }
    });

    function takeState(st) {
      S.q = typeof st.q === "string" ? st.q : "";
      S.ws = words(S.q);
      if (qIn.value !== S.q) { qIn.value = S.q; }
      S.area = typeof st.a === "string" && areaCount[st.a] ? st.a : "";
      if (!S.area && typeof st.t === "string" && townCount["板橋区/" + st.t]) { S.area = "板橋区"; }
      S.town = typeof st.t === "string" && S.area && townCount[S.area + "/" + st.t] ? st.t : "";
      S.tag = typeof st.g === "string" && TAGS.indexOf(st.g) !== -1 ? st.g : "";
      S.presets = Array.isArray(st.p) ? st.p.filter(function (k, i) { return PRESET[k] && st.p.indexOf(k) === i; }) : [];
      S.hint = COURSES.some(function (c) { return c.key === st.h; }) || (/^t-\w+$/.test(st.h) && st.h !== "t-near" && (TH.by[st.h.slice(2)] || !TH.list.length)) ? st.h : null;
      S.hidden = [];
      var u0 = Array.isArray(st.u) ? st.u[0] : st.u;
      if (typeof u0 === "string" && !PURP[u0] && CFG.oldpurp && CFG.oldpurp[u0]) {
        var o0 = CFG.oldpurp[u0];
        st.y = typeof st.y === "string" && CFG.oldkind[st.y] ? CFG.oldkind[st.y] : o0[1];
        u0 = o0[0];
      } else if (typeof st.y === "string" && CFG.oldkind && CFG.oldkind[st.y]) { st.y = CFG.oldkind[st.y]; }
      S.purp = typeof u0 === "string" && PURP[u0] ? u0 : "";
      S.sta = S.purp === "food" && typeof st.e === "string" && /^[^<>"'&]{1,20}$/.test(st.e) ? st.e : "";
      if (S.presets.length > 1) { S.presets = S.presets.slice(0, 1); }
      takeKinds(st);
      S.cond = condOk(st.c) && curPurp() && curPurp().co ? st.c : "";
    }
    // 隠した種類（o）と2段目（y）。古いリンクの「種類だけ」（y）は、その種類だけを出す形に、
    // 暮らす・出かけるの条件（雨の日・子連れ・見頃・夜・勉強・PC作業）は、目的別の種類に直す
    var Q_OLD = { study: "q:study", rain: "q:rain", kids: "q:kids", season: "q:season", night: "q:night" };
    function takeKinds(st) {
      S.kind = ""; S.off = [];
      var p0 = curPurp(), y0 = typeof st.y === "string" ? st.y : "", ps = S.presets[0];
      if (ps && PURP.stay && (Q_OLD[ps] || (S.purp !== "food" && PURP.stay.conds.indexOf(ps) !== -1)) && S.purp !== "stay") {
        S.purp = "stay"; p0 = PURP.stay; y0 = "";
        if (Q_OLD[ps]) { S.presets = []; y0 = Q_OLD[ps]; if (ps === "season") { y0 = "q:snow"; } }
      }
      if (!p0) { return; }
      var ids = p0.kinds.map(function (k) { return k[0]; });
      if (Array.isArray(st.o)) { S.off = st.o.filter(function (k, i) { return ids.indexOf(k) !== -1 && st.o.indexOf(k) === i; }); }
      if (!y0 || !kindValid(y0)) { return; }
      var top = ids.indexOf(y0) !== -1 ? y0 : "", par = "";
      if (!top) { Object.keys(p0.sub || {}).forEach(function (g) { if (p0.sub[g].some(function (k) { return k[0] === y0; })) { par = g; } }); }
      if (!Array.isArray(st.o)) { S.off = ids.filter(function (k) { return k !== (top || par); }); }
      if (par && kindSolo(p0) === par) { S.kind = y0; }
    }
    // リンクの指定なしで開いたとき：選んだ地図の範囲（飲食店は板橋区）に合わせる。
    // 全部の店が入る大きさだと、スマホでは引きすぎて店のピンが1つも出ないので、ピンが出る大きさより引かない
    function startView() {
      if (HD.on) { hdStart(); return true; }
      var v = curPurp() && curPurp().view;
      if (!v || !v.b) { return false; }
      var pd = mapPad(), b = L.latLngBounds(v.b), z = map.getBoundsZoom(b, false, L.point(pd.l + pd.r, pd.t + pd.b));
      z = Math.max(z, 12.5);
      map.setView(map.unproject(map.project(b.getCenter(), z).add([(pd.r - pd.l) / 2, (pd.b - pd.t) / 2]), z), z, { animate: false });
      return true;
    }
    // リンクの場所や一覧が、もう地図にないとき。案内を出したうえで、ふだんの最初の画面（「食べる」）にする
    function startOver() {
      if (!map || !atHome() || !PURP.food) { return; }
      setPurp("food");
      startFood = true;
      apply(false);
      if (!startView()) { fitTo(visible().filter(function (it) { return it.pin; })); }
    }
    function openFromState(st) {
      if (!map) { return; }
      var vp = visible().filter(function (it) { return it.pin; });
      if (st === st0 && (startFood || HD.on)) { if (!startView()) { fitTo(vp); } }
      else if (filtering() && vp.length) { fitTo(vp); }
      var ks = Array.isArray(st.k) ? st.k.filter(function (x, i) { return byId[x] && st.k.indexOf(x) === i; }) : [];
      if (Array.isArray(st.k) && st.k.length && !ks.length) {
        startOver();
        toast("リンクの場所は、今の地図にはありません");
      } else if (ks.length) {
        openCourse(ks, true);
      } else if (thOn()) {
        thLink(st.s);
      } else if (S.hint) {
        openHint(hint());
      } else if (typeof st.s === "string" && byId[st.s]) {
        select(st.s);
      }
      if (st.r === 1) { setRings(true); }
    }
    // ---- 全画面の画面：上に検索欄と目的、スマホは下から引き出すパネル、PCは左のパネル ----
    var side = $(".c-side"), PS = { snap: "half", base: "half", home: true, px: 0 };
    var panel = document.createElement("div");
    panel.className = "c-panel";
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-label", "一覧と詳しい情報");
    panel.innerHTML = '<div class="c-panel-grip" role="button" tabindex="0" aria-label="パネルの大きさを変える"></div><div class="c-panel-body"><div class="c-panel-base"></div></div>';
    var pgrip = $(".c-panel-grip", panel), pbody = $(".c-panel-body", panel), pbase = $(".c-panel-base", panel);
    var lhead = document.createElement("div");
    lhead.className = "c-lhead";
    lhead.innerHTML = '<div class="c-lhead-top"><span class="c-lhead-ic"></span><p class="c-lhead-t"><b class="c-lhead-name"></b><span class="c-lhead-n"></span></p>' +
      '<button type="button" class="c-lhead-x" data-act="clear" aria-label="条件を外して、最初の画面に戻る">' + icon("close") + "</button></div>";
    lhead.appendChild(condsEl);
    pbase.appendChild(homeEl);
    pbase.appendChild(lhead);
    pbase.appendChild($(".c-index"));
    var sigEl = document.createElement("p");
    sigEl.className = "c-sig c-sig-base";
    sigEl.textContent = "板橋QOL 児玉ユースケ";
    pbase.appendChild(sigEl);
    pbody.appendChild(sheet);
    stage.appendChild(panel);
    // 検索欄：メニュー・入力・消すボタン
    stage.insertBefore(chips, topBar.nextSibling);
    var menuBtn = document.createElement("button");
    menuBtn.type = "button";
    menuBtn.className = "c-menubtn";
    menuBtn.setAttribute("data-act", "menu");
    menuBtn.setAttribute("aria-label", "メニューを開く");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.innerHTML = icon("menu");
    topBar.insertBefore(menuBtn, topBar.firstChild);
    var qx = document.createElement("button");
    qx.type = "button";
    qx.className = "c-qx";
    qx.setAttribute("data-act", "qclear");
    qx.setAttribute("aria-label", "検索の言葉を消す");
    qx.innerHTML = icon("close");
    qx.hidden = true;
    topBar.insertBefore(qx, searchBox.nextSibling);
    searchBox.hidden = false;
    qIn.addEventListener("input", function () { qx.hidden = !qIn.value; });
    var qxF = false; // ×を押したとき、検索の欄に打っている途中だったか
    qx.addEventListener("pointerdown", function () { qxF = document.activeElement === qIn; });
    // 現在地・経路・拡大縮小は右下へ
    var fab = document.createElement("div");
    fab.className = "c-fab";
    ["camp", "rt", "locate", "zin", "zout"].forEach(function (a) { var b = $('[data-act="' + a + '"]', side); if (b) { fab.appendChild(b); } });
    stage.appendChild(fab);
    // 現在地が出ていない間は、現在地のボタンを青くして「現在地を有効にしてください」の吹き出しを添える。現在地が出たら元に戻す
    var locBtn = $('[data-act="locate"]', fab);
    if (locBtn) {
      var locTip = document.createElement("span");
      locTip.className = "c-locask";
      locTip.textContent = "現在地を有効にしてください";
      locBtn.appendChild(locTip);
      locAsk(!pos && !!navigator.geolocation);
    }
    function locAsk(on) {
      if (!locBtn) { return; }
      locBtn.classList.toggle("is-ask", on);
      locBtn.setAttribute("aria-label", on ? "現在地を有効にしてください" : "現在地を表示");
      if (TIP) { TIP.i = 0; tipRun(); }
    }
    // iPhone・Androidのブラウザで開いたときだけ、左上（分類のボタンの下）に、ホーム画面に置く案内の青いボタンを出す
    // （ホーム画面のアイコンから開いたときは出さない）。iOS 26のSafariとAndroidのChromeは画像の手順、ほかは今までの案内を開く
    if ((A2E.dev === "iphone" || A2E.dev === "android") && !A2E.app) {
      var iappBtn = document.createElement("button");
      iappBtn.type = "button";
      iappBtn.className = "c-iapp";
      iappBtn.setAttribute("data-a2", "iapp");
      iappBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M12 8.6v6.8M8.6 12h6.8"/></svg>' +
        (A2E.dev === "android" ? "<span>Androidでホーム画面に<br>アイコンを置けます！</span>" : "<span>iPhoneで全画面表示・<br>アプリ化できます！</span>");
      stage.appendChild(iappBtn);
    }
    // 画像の手順：押す場所を赤い丸で囲んだ画面を、1枚ずつ出す（iOS 26のSafariは画面写真、AndroidのChromeはChromeの画面に似せた絵）
    var A2S = { el: null, k: "", i: 0, from: null, x0: null };
    var A2S_SETS = {
      ios26: { h: "全画面表示・アプリ化の手順", img: "a2/ios26-", end: "これで星のアイコンが追加されます", s: [
        ["まず、Safariで地図を開きます。\n次に、画面の下の「≡」を押します。", 960, 756, "Safariの画面の下にある、アドレスの左の「≡」を赤い丸で囲んだ画面"],
        ["「共有」を押します。", 960, 994, "「≡」を押すと出るメニューで、「共有」を赤い丸で囲んだ画面"],
        ["右下の「表示を増やす」を押します。", 960, 886, "共有の画面で、右下の「表示を増やす」を赤い丸で囲んだ画面"],
        ["「ホーム画面に追加」を押し、次の画面で「追加」を押します。", 960, 1430, "共有の画面を広げたところで、「ホーム画面に追加」を赤い丸で囲んだ画面"],
      ] },
      andc: { h: "ホーム画面にアイコンを置く手順", img: "a2/android-", end: "これでホーム画面にアイコンが追加されます", s: [
        ["まず、Chromeで地図を開きます。\n次に、画面右上の「⋮」を押します。", 960, 932, "Chromeの画面の右上にある「⋮」を赤い丸で囲んだ絵"],
        ["「インストールしてショートカットを作成」を押します。\n「ホーム画面に追加」と出るときは、押して4へ進みます。", 960, 1606, "「⋮」を押すと出るメニューで、「インストールしてショートカットを作成」を赤い丸で囲んだ絵"],
        ["「ショートカットを作成」を押します。", 960, 746, "「インストール」と「ショートカットを作成」が並んだ画面で、「ショートカットを作成」を赤い丸で囲んだ絵"],
        ["名前を確かめて「追加」を押します。\n次の画面が出たら、「追加」（機種によっては「自動的に追加」）を押します。", 960, 578, "名前を入れる画面で、「追加」を赤い丸で囲んだ絵"],
      ] },
    };
    function a2sSteps() { return A2S_SETS[A2S.k] ? A2S_SETS[A2S.k].s : []; }
    function a2sBuild() {
      if (A2S.el) { return A2S.el; }
      var el = document.createElement("div");
      el.className = "c-a2s";
      el.hidden = true;
      el.innerHTML = '<div class="c-a2-scrim" data-a2s="close"></div><section class="c-a2s-box" role="dialog" aria-modal="true" aria-labelledby="itbM-a2s-h">' +
        '<div class="c-a2s-head"><h3 class="c-a2s-h" id="itbM-a2s-h"></h3><button type="button" class="c-a2-x" data-a2s="close" aria-label="閉じる">' + icon("close") + "</button></div>" +
        '<p class="c-a2s-tx" aria-live="polite"><span class="c-a2s-n"></span><span class="c-a2s-t"></span></p>' +
        '<div class="c-a2s-fig"><p class="c-a2s-end" hidden></p></div>' +
        '<div class="c-a2s-nav"><button type="button" class="c-a2s-b" data-a2s="prev">戻る</button><span class="c-a2s-dots" aria-hidden="true"></span>' +
        '<button type="button" class="c-a2s-b is-go" data-a2s="next">次へ</button></div></section>';
      el.addEventListener("click", function (e) {
        var b = e.target && e.target.closest ? e.target.closest("[data-a2s]") : null;
        if (!b) { return; }
        var a = b.getAttribute("data-a2s");
        if (a === "close") { a2sClose(); }
        else if (a === "prev") { a2sGo(A2S.i - 1); }
        else if (a === "next") { if (A2S.i >= a2sSteps().length - 1) { a2sClose(); } else { a2sGo(A2S.i + 1); } }
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { e.stopPropagation(); a2sClose(); }
        else if (e.key === "ArrowRight") { a2sGo(A2S.i + 1); }
        else if (e.key === "ArrowLeft") { a2sGo(A2S.i - 1); }
      });
      // 画像を左右にずらしても、前後の手順へ進める
      var fig = $(".c-a2s-fig", el);
      fig.addEventListener("touchstart", function (e) { A2S.x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
      fig.addEventListener("touchend", function (e) {
        if (A2S.x0 === null || !e.changedTouches.length) { return; }
        var dx = e.changedTouches[0].clientX - A2S.x0;
        A2S.x0 = null;
        if (Math.abs(dx) >= 48) { a2sGo(A2S.i + (dx < 0 ? 1 : -1)); }
      }, { passive: true });
      stage.appendChild(el);
      return (A2S.el = el);
    }
    // 手順の組（iOS 26のSafari・AndroidのChrome）を入れる。画像は、手順を開いたときに全部読み込む（次の手順へすぐ進めるように）
    function a2sSet(k) {
      var el = A2S.el, set = A2S_SETS[k];
      if (!el || !set || A2S.k === k) { return; }
      A2S.k = k;
      $(".c-a2s-h", el).textContent = set.h;
      var fig = $(".c-a2s-fig", el), end = $(".c-a2s-end", el);
      end.textContent = set.end;
      $$(".c-a2s-img", el).forEach(function (im) { im.parentNode.removeChild(im); });
      set.s.forEach(function (st, i) {
        var im = document.createElement("img");
        im.className = "c-a2s-img";
        im.setAttribute("data-i", String(i));
        im.width = st[1];
        im.height = st[2];
        im.alt = st[3];
        im.decoding = "async";
        im.hidden = true;
        im.src = BASE + set.img + (i + 1) + ".webp";
        fig.insertBefore(im, end);
      });
      $(".c-a2s-dots", el).innerHTML = set.s.map(function () { return "<i></i>"; }).join("");
    }
    function a2sGo(i) {
      var el = A2S.el, steps = a2sSteps(), n = steps.length;
      if (!el || i < 0 || i >= n) { return; }
      A2S.i = i;
      $(".c-a2s-n", el).textContent = (i + 1) + "/" + n;
      $(".c-a2s-t", el).textContent = steps[i][0];
      $$(".c-a2s-img", el).forEach(function (im) { im.hidden = Number(im.getAttribute("data-i")) !== i; });
      $(".c-a2s-end", el).hidden = i !== n - 1;
      $$(".c-a2s-dots i", el).forEach(function (d, k) { d.className = k === i ? "is-on" : ""; });
      $('[data-a2s="prev"]', el).disabled = i === 0;
      $('[data-a2s="next"]', el).textContent = i === n - 1 ? "閉じる" : "次へ";
    }
    function a2sOpen(from, k) {
      if (T || !A2S_SETS[k]) { return; }
      drawerOpen(false);
      var el = a2sBuild();
      a2sSet(k);
      A2S.from = from || null;
      a2sGo(0);
      el.hidden = false;
      try { $('[data-a2s="next"]', el).focus({ preventScroll: true }); } catch (e) {}
    }
    function a2sClose() {
      if (!A2S.el || A2S.el.hidden) { return; }
      A2S.el.hidden = true;
      var f = A2S.from;
      A2S.from = null;
      if (f && document.contains(f) && f.offsetParent) { try { f.focus({ preventScroll: true }); } catch (e) {} }
    }
    // PCで左のパネルを閉じる・開くつまみ
    var pcTg = document.createElement("button");
    pcTg.type = "button";
    pcTg.className = "c-panel-tg";
    pcTg.setAttribute("data-act", "pctoggle");
    pcTg.setAttribute("aria-expanded", "true");
    pcTg.setAttribute("aria-label", "左のパネルを閉じる");
    pcTg.innerHTML = icon("chevron");
    stage.appendChild(pcTg);
    // メニュー：コース・行った場所・一覧・文字・共有・使い方・記事に戻る
    var drawer = document.createElement("div");
    drawer.className = "c-drawer";
    drawer.hidden = true;
    drawer.innerHTML = '<div class="c-drawer-scrim" data-act="menu"></div><nav class="c-drawer-box" aria-label="メニュー">' +
      '<div class="c-drawer-head"><p class="c-drawer-t">' + esc(CFG.mapName) + '</p><button type="button" class="c-drawer-x" data-act="menu" aria-label="メニューを閉じる">' + icon("close") + "</button></div>" +
      '<div class="c-drawer-main"></div><div class="c-drawer-foot"><button type="button" class="c-drawer-exit" data-act="exitapp">' + icon("shrink") + "地図を閉じて、ブログの記事を見る</button><p class=\"c-sig\">板橋QOL 児玉ユースケ</p></div></nav>";
    var dmain = $(".c-drawer-main", drawer), dbar = $(".c-bar");
    dmain.appendChild(dbar);
    var dlist = document.createElement("button");
    dlist.type = "button";
    dlist.className = "c-drawer-list";
    dlist.setAttribute("data-act", "listall");
    dlist.innerHTML = icon("list") + "<span>町から探す（区・町ごとの一覧）</span>";
    dbar.insertBefore(dlist, $(".c-textsize", dbar));
    var dmame = document.createElement("button");
    dmame.type = "button";
    dmame.className = "c-drawer-list";
    dmame.setAttribute("data-act", "mame");
    dmame.innerHTML = icon("bulb") + "<span>東京23区の豆知識（区・行事・年表）</span>";
    dbar.insertBefore(dmame, $(".c-textsize", dbar));
    if (guide) { dmain.appendChild(guide); }
    stage.appendChild(drawer);
    // 記事に戻ったときに出す、地図を開くボタン
    var launch = document.createElement("div");
    launch.className = "c-launch";
    launch.innerHTML = '<p class="c-launch-h">' + esc(CFG.mapName) + '</p><p class="c-launch-d">' + esc(($(".c-guide-lead") || {}).textContent || "") + "</p>" +
      '<button type="button" class="c-btn is-main c-launch-go" data-act="enterapp">' + icon("expand") + "地図を画面いっぱいに開く</button><p class=\"c-sig\">板橋QOL 児玉ユースケ</p>";
    root.insertBefore(launch, root.firstChild);
    if (!root.classList.contains("is-app")) { root.classList.add("is-inline"); }
    // ---- 左のパネル（スマホは下のパネル）の中身 ----
    // 最初の画面：目的のボタン・今日のおすすめ・近くの場所・よく使う条件・町から探す
    // 目的を選んだあと：種類と条件・今日のおすすめ（選んだ地図に合う場所）・地図に出ている場所・町から探す
    KEY.sort = "itbx-m-sort-v1";
    var SB = { sort: /^(near|st|open|kind|name|stn)$/.test(store.get(KEY.sort, "rec")) ? store.get(KEY.sort, "rec") : "rec", max: 50, often: "" };
    function sbSec(cls, tag, lab) {
      var el = document.createElement(tag || "section");
      el.className = cls;
      if (lab) { el.setAttribute("aria-label", lab); }
      return el;
    }
    var sbPick = sbSec("c-sb-pick", "section", "今日のおすすめ"), sbNear = sbSec("c-sb-near", "section", "近くの場所"),
      sbMm = sbSec("c-sb-mm", "section", "東京23区の豆知識"), sbOften = sbSec("c-sb-often", "section", "よく使う条件"), sbList = sbSec("c-sb-list", "section", "地図に出ている場所"), sbTowns = sbSec("c-sb-towns", "details");
    var sbTh = sbSec("c-sb-th", "section", "目的から探す"), sbHd = sbSec("c-sb-hd", "section", "近い3件"), sbKt = sbSec("c-sb-kt", "section", "件数表");
    sbHd.hidden = true;
    sbKt.hidden = true;
    pbase.insertBefore(sbHd, pbase.firstChild);
    sbTh.hidden = true;
    sbPick.hidden = true;
    sbMm.hidden = true;
    sbList.hidden = true;
    sbTowns.innerHTML = '<summary class="c-sb-towns-h"><span class="c-sb-h">町から探す</span><span class="c-sb-towns-d">区・町ごとの一覧</span>' +
      icon("chevron", "c-sb-chev") + '</summary><div class="c-sb-towns-b"></div>';
    (function () {
      var ix = $(".c-index", pbase);
      pbase.insertBefore(sbTowns, ix);
      $(".c-sb-towns-b", sbTowns).appendChild(ix);
    })();
    // パネルの中身の順。スマホ・タブレット版は、おすすめを先に。PC版は、件数表と一覧を先に
    function sbOrder() { (isHand() ? [sbKt, sbPick, sbTh, sbMm, sbNear, sbOften, sbList] : [sbKt, sbList, sbPick, sbTh, sbMm, sbNear, sbOften]).forEach(function (el) { pbase.insertBefore(el, sbTowns); }); }
    sbOrder();
    function sbTownsOpen(on) { if (sbTowns && on && !sbTowns.open) { sbTowns.open = true; ixSync(); } }
    sbTowns.addEventListener("toggle", ixSync);
    // ピンの見方は、メニューの「使い方」へ
    if (guide) {
      var sbKeyEl = document.createElement("div");
      sbKeyEl.className = "c-guide-key";
      sbKeyEl.innerHTML = '<p class="c-guide-key-h">ピンの見方</p>' + keyHTML();
      var sbKeyAt = $(".c-guide-tut", guide) || $(".c-guide-steps", guide);
      if (sbKeyAt && sbKeyAt.parentNode) { sbKeyAt.parentNode.insertBefore(sbKeyEl, sbKeyAt.nextSibling); }
    }

    // 種類の名前・形（ピンと同じ形と色）
    var KLAB = {};
    PURPS.forEach(function (p) {
      (p.kinds || []).forEach(function (k) { KLAB[k[0]] = k[1]; });
      Object.keys(p.sub || {}).forEach(function (s) { p.sub[s].forEach(function (k) { KLAB[k[0]] = k[1]; }); });
    });
    function sbKindKey(it) {
      if (isFd(it)) { return "f:" + foodKind(it); }
      if (S.purp === "out" && isOk(it)) { return "o:" + outKind(it); }
      if (isLk(it)) { return "l:" + liveKind(it); }
      if (isOk(it)) { return "o:" + outKind(it); }
      return "";
    }
    function sbIcon(it) {
      var k = sbKindKey(it), t = k.charAt(0), v = k.slice(2);
      if (t === "f") { return foodSvg(v, fColor(v)); }
      if (t === "l") { return foodSvg(v, lColor(v)); }
      if (t === "o") { return foodSvg(v, oColor(v)); }
      return '<span class="c-sb-dot" style="--c:' + CATS[it.cat].color + '">' + icon(iconOf(it)) + "</span>";
    }
    function sbKind(it) { var k = sbKindKey(it); return (k && k !== "f:etc" && KLAB[k]) || CATS[it.cat].short; }
    // 最寄駅：公式の案内（「駅名」徒歩○分）があればそれ、なければ直線距離から出した目安
    var SB_ST = /「([^」]+)」[^／]*?(?:徒歩|下車)\s*約?(\d+)分/;
    function sbStation(it) {
      for (var i = 0; i < it.specs.length; i++) {
        if (it.specs[i][0] !== "最寄駅") { continue; }
        var m = SB_ST.exec(it.specs[i][1] || "");
        // 「」の前が「バス」のものは停留所の名前なので、駅としては出さない
        if (m && !/バス[^「」]{0,14}$/.test(m.input.slice(0, m.index))) { return m[1].replace(/駅$/, "") + "駅 徒歩" + m[2] + "分"; }
      }
      if (it.st && it.st[0]) { return String(it.st[0]).replace(/駅$/, "") + "駅 " + (it.st[1] > 2400 ? fmtDist(it.st[1]) : "徒歩" + walkMin(it.st[1]) + "分"); }
      return "";
    }
    // 営業時間がわかる店だけ：営業中・準備中（今日このあと開く）・営業時間外
    function sbOpen(it) {
      if (!it.oh) { return ""; }
      if (openNow(it)) { return '<span class="c-sb-open is-on">' + (newYear() ? "ふだんなら営業中" : "営業中") + "</span>"; }
      var j = NOW || nowInfo(), s = spansOn(it.oh, j.wd, j.hol, j.week);
      for (var k = 0; k < s.length; k += 2) { if (s[k] > j.min) { return '<span class="c-sb-open">準備中</span>'; } }
      return '<span class="c-sb-open">営業時間外</span>';
    }
    function sbPhoto(it) {
      var x = KKM && KKM[it.id], p = x && x.p;
      if (!p) { return ""; }
      return '<img class="c-sb-ph" src="' + esc(kkThumb(p, 120)) + '" alt="" width="52" height="52" loading="lazy" decoding="async" title="' +
        esc("写真：" + p[4] + "（" + p[5] + "）／Wikimedia Commons") + '"' + (p[7] ? ' data-fb="' + esc(kkThumb(p, p[7], "thumb")) + '"' : "") + ">";
    }
    function sbRowHTML(it, d, ck) {
      var meta = [esc(sbKind(it))], st = sbStation(it), sub = sbOpen(it) + statusHTML(it), dist = "";
      if (st) { meta.push(esc(st)); }
      if (typeof d === "number") {
        dist = '<span class="c-sb-d" title="現在地からの直線距離の目安' + (it.approx ? "（位置はおおよそ）" : "") + '"><small>現在地から</small>' + (d > 2400 ? fmtDist(d) : "徒歩" + walkMin(d) + "分") + "</span>";
      }
      // 条件の印：選んだ地図の条件のうち、当てはまるもの（選んでいる条件は、全部の行に当てはまるので出さない）
      if (allKey() === "study") { sub += stWhy(it); }
      else if (mmEvMode()) { sub += mmEvTag(it); }
      else {
        (ck || []).filter(function (k) { return PRESET[k] && S.presets.indexOf(k) === -1 && PRESET[k].test(it); }).slice(0, 3).forEach(function (k) {
          sub += '<span class="c-sb-tag">' + icon(PRESET[k].icon) + esc(PRESET[k].label) + "</span>";
        });
      }
      return '<li><button type="button" class="c-sb-row' + (it.pk ? " is-pk" : "") + '" data-act="select" data-id="' + esc(it.id) + '">' +
        '<span class="c-sb-ic">' + sbIcon(it) + "</span>" +
        '<span class="c-sb-tx"><span class="c-sb-name">' + (it.pk ? icon("star", "c-sb-star") : "") + esc(it.name) + "</span>" +
        '<span class="c-sb-meta">' + meta.join("・") + "</span>" + (sub ? '<span class="c-sb-sub">' + sub + "</span>" : "") + "</span>" +
        dist + sbPhoto(it) + "</button></li>";
    }

    // 地図で見えている範囲（PCは左のパネルの右側。スマホは上の検索欄より下の全体）
    function sbView() {
      var W = stage.clientWidth, H = stage.clientHeight, pd = mapPad(), l = narrow() ? 0 : Math.max(0, pd.l - 18), t = Math.max(0, pd.t - 14);
      if (W - l < 60 || H - t < 60) { return map.getBounds(); }
      return L.latLngBounds(map.containerPointToLatLng([l, t]), map.containerPointToLatLng([W, H]));
    }
    // 地図の見えている部分の真ん中（スマホでは、下のパネルに隠れている部分を除く）
    function seeMid() { return narrow() ? hdMid() : sbView().getCenter(); }
    // 地図に出ている場所の一覧
    // 検索の「おすすめ順」：名前に言葉が入っている場所を先に、説明だけに入っている場所をあとにする
    function qLate(it) {
      var t = it._nn || (it._nn = norm(it.name));
      return S.ws.every(function (w) { return altsOf(w).some(function (a) { return t.indexOf(a) !== -1; }); }) ? 0 : 1;
    }
    function sbBuild() {
      if (!sbList || !SB) { return; }
      sbHotSet(null);
      nowInfo();
      hdSync();
      ktPaint();
      var home = atHome();
      osuSync();
      sbThPaint();
      sbMmPaint(home);
      sbNear.hidden = !home;
      sbOften.hidden = !home;
      sbList.hidden = home;
      if (home) { sbNearPaint(); sbOftenPaint(); return; }
      var fk = focusKey(sbList);
      if (HD.on) { sbList.innerHTML = hdListHTML(); focusBack(sbList, fk); return; }
      var bound = !!map && !(S.ws.length || S.hint || S.tag), vb = bound ? sbView() : null, zr = map ? map.getZoom() : 0, nr = narrowed();
      var list = [], small = 0;
      items.forEach(function (it) {
        if (!visSet[it.id]) { return; }
        if (bound) {
          if (!it.pin || !vb.contains([it.lat, it.lng])) { return; }
          if (!tierShow(tierOf(it), zr, nr)) { small++; return; }
        }
        list.push(it);
      });
      // スマホ・タブレット版で検索したとき：近さは、現在地か、探す前に見ていた所から測る（結果に合わせて引いた地図の真ん中では、近い順にならない）
      var c = vb ? vb.getCenter() : map ? map.getCenter() : null, was = isHand() && S.ws.length && HD.b ? HD.b : null, from = pos || was || (c ? { lat: c.lat, lng: c.lng } : null), qw = S.ws.length > 0;
      list.forEach(function (it) { it._sd = from && it.pin ? meters(from, it) : 1e12; it._qn = qw ? qLate(it) : 0; });
      if (isHand() && SB.sort === "near") { list.sort(function (x, y) { return x._sd - y._sd; }); }
      else if (isHand()) { list.sort(function (x, y) { return x._qn - y._qn || (qw ? 0 : tierOf(x) - tierOf(y)) || x._sd - y._sd; }); }
      var n = list.length, more = n - SB.max;
      var ck = $$('.c-cond[data-show="1"]', condsEl).map(function (e) { return e.getAttribute("data-key"); });
      // 検索の途中（ほかの区のデータを読んでいるあいだ）は、件数がまだ増えることを書く
      var h = "", lt = qw && qWait() ? "ほかの区を検索中…" : qw && isHand() ? "並び順" : !bound ? "当てはまる場所" : isHand() ? "地図に出ている場所" : "地図の範囲";
      if (qw && !n) { DK.ids = []; } // 検索して0件のときは、並び順のボタンを出さない
      else if (!isHand()) { h = dkList(list, lt, bound ? small : 0, ck); }
      else {
        // 検索の件数は、すぐ上の見出しに出ている
        h = '<div class="c-sb-lh"><p class="c-sb-h">' + lt +
          (qw ? "" : '<span class="c-sb-n"><b>' + n.toLocaleString("ja-JP") + "</b>" + esc(unitWord()) + "</span>") + "</p>" +
          '<div class="c-sb-sort" role="group" aria-label="並び順">' +
          '<button type="button" data-sb="sort" data-v="rec" aria-pressed="' + (SB.sort === "near" ? "false" : "true") + '">おすすめ順</button>' +
          '<button type="button" data-sb="sort" data-v="near" aria-pressed="' + (SB.sort === "near" ? "true" : "false") + '">近い順</button></div></div>';
        if (SB.sort === "near" && n) { h += '<p class="c-sb-from">' + (pos ? "現在地" : was ? "探す前に見ていた所" : "地図の中心") + "から近い順（直線距離）</p>"; }
        h += '<ul class="c-sb-rows">' + list.slice(0, SB.max).map(function (it) { return sbRowHTML(it, pos && it.pin ? meters(pos, it) : null, ck); }).join("") + "</ul>";
        if (more > 0) { h += '<p class="c-sb-more">ほかに' + more.toLocaleString("ja-JP") + "件あります。地図を拡大すると絞れます。</p>"; }
        else if (bound && small) { h += '<p class="c-sb-more">拡大すると、小さな場所' + small + "件も出ます。</p>"; }
      }
      if (!n && !(bound && small)) {
        var dn = S.presets.indexOf("deal") !== -1 && !countVis() ? dealNext() : "";
        h += dn ? '<p class="c-sb-empty">今日は、クーポンやキャンペーンがある店がありません。次は' + esc(dn) + "です。</p>" :
          bound && countVis() ? '<p class="c-sb-empty">この範囲には、条件に合う場所がありません。地図を動かすか縮小してください。</p>' : sbNoneHTML();
      }
      if (S.presets.indexOf("deal") !== -1) { h = cpDealBtn() + h; }
      if (mmEvMode()) {
        // 祭り・行事を出しているとき：行事の名前を添えるために豆知識のデータを読み、行事カレンダーへの入口を出す
        h = '<button type="button" class="c-btn c-mm-cal" data-act="mame" data-tab="ev">' + icon("lantern") + "行事カレンダーを見る</button>" + h;
        if (!MM && !SB.mme) { SB.mme = 1; mmLoad().then(function (j) { if (j && mmEvMode()) { sbBuild(); } }); }
      }
      sbList.innerHTML = h;
      focusBack(sbList, fk);
    }

    // 当てはまる場所が0件のとき：次に押せるもの（言葉を1つ減らした探し方・Googleマップ・条件を外すボタン）を出す
    function sbNoneHTML() {
      var q = S.q.replace(/\s+/g, " ").trim(), w, a = [], h;
      if (!S.ws.length) {
        return '<div class="c-sb-none"><p class="c-sb-empty">条件に合う場所がありません。</p>' +
          (S.presets.length || S.cond || S.tag || S.area || S.town || S.sta ? '<button type="button" class="c-act" data-act="condoff">' + icon("close") + "条件を外す</button>" : "") + "</div>";
      }
      if (qWait()) { return '<p class="c-sb-empty" role="status">「' + esc(q) + "」を探しています…</p>"; }
      function hit(t) {
        var ws = words(t);
        return items.some(function (it) { return ws.every(function (x) { return match(it, x); }); }) || (!!QTX && QTX.some(function (tx) { return ws.every(function (x) { return altsOf(x).some(function (y) { return tx.indexOf(y) !== -1; }); }); }));
      }
      w = q.split(" ").filter(function (x) { return words(x).length; });
      if (w.length > 1) {
        a = w.map(function (x, i) { return w.filter(function (y, j) { return j !== i; }).join(" "); }).filter(hit);
        if (!a.length && w.length > 2) { a = w.filter(hit); }
      }
      h = '<div class="c-sb-none"><p class="c-sb-empty">' + (w.length > 1 ? "「" + esc(w.join("」と「")) + "」の全部に当てはまる場所は、この地図にありません。" : "「" + esc(q) + "」に当てはまる場所は、この地図にありません。名前の一部や、「ラーメン」「公園」のような種類の言葉でも探せます。") + "</p>";
      if (a.length) {
        h += '<p class="c-sb-none-h">言葉を減らして探す</p>' + a.slice(0, 3).map(function (x) { return '<button type="button" class="c-act" data-act="qset" data-q="' + esc(x) + '">' + icon("search") + esc(x) + "</button>"; }).join("");
      }
      return h + '<p class="c-sb-none-h">ほかの地図で探す</p><a class="c-act" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) + '" target="_blank" rel="noopener">' + icon("pin") + "Googleマップで「" + esc(q) + "」を探す</a></div>";
    }

    // ---- 今日のおすすめ：数秒ごとに切り替わるカードと、パネルの一覧 ----
    // 1回に12枚を選ぶ（場所9枚と、いくつかの場所をまとめて出す目的のカード3枚）。pick.json（tools/split/split.py が作る）の it＝場所、ev＝行事と見頃の時期、lib＝代表する図書館、th＝目的のカード。
    // 飲食店は pick.json に入れず、読み込んである個人の店から、載せてある条件（土日祝も営業・テイクアウトなど）を理由にして選ぶ
    KEY.osu = "itbx-m-osu-v1";
    var OS_N = 12, OS_NEAR = 30, OS_LEAD = { e: 30, s: 0, m: 7, w: 3 }, OS_HQ = { lat: 35.7512, lng: 139.7093 }; // OS_HQ＝板橋区役所
    // 選んでいる地図ごとの内訳：fd＝飲食店、near＝近い出かけ先・公共施設、go＝近い出かけ先、a＝特に行くべき100か所、b＝板橋区の公共施設、ev＝行事と見頃
    var OS_MIX = { food: [["fd", 3], ["near", 2], ["a", 2], ["ev", 1]], out: [["go", 3], ["a", 3], ["ev", 2]], live: [["b", 5], ["go", 3]], home: [["near", 2], ["a", 3], ["b", 2], ["ev", 1]] };
    var OS_GO = { 1: 1, 5: 1, 6: 1, 7: 1, 21: 1, 22: 1, 23: 1, 24: 1, 25: 1, 26: 1, 27: 1, 28: 1 };
    // 店の種類の言い方：店名からわかるもの（OS_FN）と、データの種類（OS_FS）。出前だけの店や、種類がわからない店は勧めない
    var OS_FN = { yakitori: "焼き鳥・もつ焼きの店", taishu: "酒場", sweets: "スイーツの店", pan: "パン屋" };
    var OS_FS = { "101-1": "バー・スナック", "101-2": "居酒屋・小料理店", "102-1": "和食の店", "103-1": "そば・うどん店", "104-1": "ラーメン店", "105-1": "中華料理店", "106-1": "焼肉・肉料理の店",
      "107-1": "イタリアン・フレンチの店", "107-2": "洋食店", "108-1": "アジア料理の店", "108-2": "カレー店", "109-1": "鉄板焼き・お好み焼きの店", "110-1": "軽食の店", "110-2": "食堂・レストラン", "111-1": "カフェ・喫茶店",
      "112-1": "弁当店", "112-3": "唐揚げ・とんかつ店", "112-4": "海鮮丼店", "112-5": "惣菜店" };
    var OS_SAKE = { izakaya: 1, yakitori: 1, taishu: 1, bar: 1 };
    // 個人の店として勧めない名前：店名がわからない店、区立や施設の中の店、支店・本店（「〇〇店」で終わる名前で、前が地名や駅前のもの）
    var OS_NG = /不明|区立|福祉|病院|センター|大学|イオン|[支本分]店$|(?:板橋|成増|大山|ときわ台|常盤台|志村|坂上|丁目|蓮根|西台|高島平|赤塚|練馬|浮間|舟渡|仲宿|町|小豆沢|前野|徳丸|坂下|区役所|大谷口|東京|駅|口|前)\s*店$/;
    // 名前の幅（全角を1、半角を0.5と数える）
    function osuLen(t) { for (var i = 0, w = 0; i < t.length; i++) { w += t.charCodeAt(i) < 0x2000 ? 0.5 : 1; } return w; }
    var OS = { d: 0, it: [], lib: null, sets: {}, key: null, cur: null, el: null, mk: null, ready: false, gone: false, all: false, ret: null, sig: "",
      timer: 0, swT: 0, wait: 0, t0: 0, left: 0, hold: 0, stop: false, off: false, mv: false, mvT: 0, watch: 0, sw: null, ate: 0, adv: false };

    function osuMem() {
      var m = store.get(KEY.osu, null);
      return { x: m && typeof m.x === "string" ? m.x : "", s: m && m.s && typeof m.s === "object" ? m.s : {}, t: m && m.t && typeof m.t === "object" ? m.t : {} };
    }
    // 出した場所を、日付（通し番号）といっしょに7日間だけ覚える
    function osuSaw(id, n) {
      var m = osuMem();
      Object.keys(m.s).forEach(function (k) { if (!(n - m.s[k] < 7)) { delete m.s[k]; } });
      m.s[id] = n;
      store.set(KEY.osu, m);
    }
    function osuLoad() {
      if (OS.d) { return; }
      OS.d = 1;
      fetch(BASE + "pick.json").then(function (r) { if (!r.ok) { throw new Error("pick"); } return r.json(); }).then(function (j) {
        function obj(r) { return { id: r[0], n: r[1], a: r[2], c: r[3], lat: r[4], lng: r[5], f: r[6], h: r[7], s: r[8], p: r[9] || null, cl: r[10] || null, nt: r[11] || 17, st: r[12] || "", ev: [] }; }
        OS.it = (j.it || []).map(obj);
        (j.ev || []).forEach(function (e) { if (OS.it[e[0]]) { OS.it[e[0]].ev.push({ t: e[1], r: e[2], l: e[3], h: e[4], s: e[5] }); } });
        OS.lib = j.lib && j.lib.it && j.lib.it.length ? { t: j.lib.t || "おすすめの場所", it: j.lib.it.map(obj) } : null;
        thTake(j.th);
        sssTake(j.sss);
        OS.d = 2;
        sssFill();
        thWaited();
        osuSync();
      }, function () { OS.d = 3; thWaited(); });
    }

    // ---- 日付：今日（日本時間）、行事・見頃の時期、休みの日 ----
    function osuDate() {
      var t = Date.now() + 9 * 3600e3, d = new Date(t), d0 = t - (t % 864e5), w = nowInfo(), m = d.getUTCMonth() + 1, dd = d.getUTCDate();
      return { n: Math.round(d0 / 864e5), y: d.getUTCFullYear(), m: m, md: m * 100 + dd, ymd: d.getUTCFullYear() * 1e4 + m * 100 + dd, h: d.getUTCHours(),
        wd: w.wd, wk: w.week, hol: w.hol, phol: w.phol, pwk: w.pweek, last: new Date(d0 + 864e5).getUTCDate() === 1 };
    }
    function osuDn(y, md) { return Math.round(Date.UTC(y, Math.floor(md / 100) - 1, md % 100) / 864e5); }
    // y年m月の第n○曜（n＝-1は最後、wd＝月曜が0）の日。ないときは0
    function osuNth(y, m, n, wd) {
      var first = Math.round(Date.UTC(y, m - 1, 1) / 864e5), len = new Date(Date.UTC(y, m, 0)).getUTCDate();
      var d = 1 + (wd - (new Date(first * 864e5).getUTCDay() + 6) % 7 + 7) % 7;
      if (n < 0) { while (d + 7 <= len) { d += 7; } } else { d += (n - 1) * 7; }
      return d > len ? 0 : first + d - 1;
    }
    // 行事・見頃が、出す時期か（行事は始まる30日前から最終日まで、見頃は期間中だけ、毎月の市は7日前から、毎週の市は3日前から）。d＝始まるまでの日数
    function osuWhen(e, j) {
      var r = e.r, lead = OS_LEAD[e.t] || 0, best = null, y, i, k;
      function put(a, b) { if (a && b >= j.n && a - j.n <= lead && (!best || a < best.a)) { best = { a: a, b: b, d: a - j.n }; } }
      if (r[0] === "r") {
        for (y = j.y - 1; y <= j.y + 1; y++) {
          if ((r[3] === 1 && y % 2 === 0) || (r[3] === 2 && y % 2 !== 0)) { continue; }
          put(osuDn(y, r[1]), osuDn(r[2] < r[1] ? y + 1 : y, r[2]));
        }
      } else if (r[0] === "y") {
        for (y = j.y; y <= j.y + 1; y++) {
          for (i = 0; i < r[1].length; i++) {
            k = osuNth(y, r[1][i], r[2], r[3]);
            if (k) { put(k + (r[4] || 0), k + (r.length > 5 ? r[5] : r[4] || 0)); }
          }
        }
      } else if (r[0] === "m") {
        for (y = 0; y < 2; y++) {
          for (i = 0; i < r[1].length; i++) { k = osuNth(j.m + y > 12 ? j.y + 1 : j.y, (j.m + y - 1) % 12 + 1, r[1][i], r[2]); put(k, k); }
        }
      } else if (r[0] === "w") { k = j.n + (r[1] - j.wd + 7) % 7; put(k, k); }
      return best;
    }
    // 休みの日か。定休日が祝日なら開いて次の平日が休みになる場所が多いので、どちらの日も休みとして扱う。
    // late＝閉まる時刻を過ぎたあと（次の休みに行く場所として勧めるので、曜日の休みは見ない）
    function osuClosed(c, j, late) {
      if (!c) { return false; }
      if (c.x && c.x.some(function (r) { return j.ymd >= r[0] && j.ymd <= r[1]; })) { return true; }
      function yr(r) { return r[0] > r[1] ? j.md >= r[0] || j.md <= r[1] : j.md >= r[0] && j.md <= r[1]; }
      if ((c.n && yr(c.n)) || (c.y && c.y.some(yr))) { return true; }
      if (late) { return false; }
      var pw = (j.wd + 6) % 7, w = c.w || 0;
      if ((c.h && j.hol) || (w & (1 << j.wd)) || (j.phol && (w & (1 << pw)))) { return true; }
      // m＝第○曜（mm は、いくつかあるとき）、d＝第○曜の何日あと
      function mo(m) { return (m[1] === j.wd && m[0].indexOf(j.wk) !== -1) || (j.phol && m[1] === pw && m[0].indexOf(j.pwk) !== -1); }
      if ((c.m && mo(c.m)) || (c.mm && c.mm.some(mo)) || (c.d && c.d.some(function (r) { return osuNth(j.y, j.m, r[0], r[1]) + r[2] === j.n; }))) { return true; }
      return !!(c.l && j.last);
    }

    // ---- 12か所を選ぶ ----
    // 図書館を絞り込んでいるか（暮らすの2段目「図書館・学び」、タグ「施設の種類:図書館」、検索の言葉に「図書館」）
    function libMode() {
      if (atHome()) { return false; }
      if (S.kind === "l:library") { return true; }
      if (S.tag && /図書館/.test(S.tag)) { return true; }
      return S.ws.some(function (w) { return /図書館/.test(w); });
    }
    function osuNar() { return !!(S.purp === "stay" || S.kind || S.off.length || S.cond || S.presets.length || S.area || S.town || S.tag); }
    function osuKey() {
      var lb = libMode();
      if (!lb && (S.ws.length || S.hint)) { return ""; }
      return (atHome() ? "home" : lb ? "lib" : [S.purp, S.kind, S.off.join(","), S.cond, S.presets.join(","), S.area, S.town, S.tag].join("|")) + (pos ? "@" : "");
    }
    function osuShuf(a) { for (var i = a.length - 1; i > 0; i--) { var q = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[q]; a[q] = t; } return a; }
    // 飲食店を勧める理由（載せてある条件だけ。味や評判のデータはない）。時刻と曜日に合う理由を先にする
    function osuFdWhy(it, j) {
      var w = [], we = j.wd >= 5 || j.hol;
      if (it.has("条件:朝営業")) { w.push(["朝から開く", "朝も営業", j.h >= 5 && j.h < 10 ? 9 : 2]); }
      if (it.has("条件:深夜営業")) { w.push(["深夜も開く", "深夜も営業", j.h >= 20 || j.h < 4 ? 9 : 2]); }
      if (it.has("条件:土日祝も営業")) { w.push(["土日祝も開く", "土日祝も営業", we || j.wd === 4 ? 8 : 5]); }
      if (it.has("条件:テイクアウト") && (it.sub || "").indexOf("112-") !== 0) { w.push(["持ち帰りできる", "持ち帰りできる", j.h >= 11 && j.h < 21 ? 6 : 4]); }
      if (it.has("支払い:いたばしPay")) { w.push(["いたばしPayが使える", "いたばしPayが使える", 1]); }
      return w.sort(function (a, b) { return b[2] - a[2]; });
    }
    function osuFood(j) {
      var sake = j.h >= 16 || j.h < 4, out = [];
      items.forEach(function (it) {
        if (!isFd(it) || !it.pin || it.approx || !it.has("条件:個人店") || it.has("条件:チェーン店") || OS_NG.test(it.name) || osuLen(it.name) > 16) { return; }
        var k = foodKind(it), s = statusOf(it), fn = OS_FN[k] || OS_FS[it.sub];
        if (!fn || (OS_SAKE[k] && !sake) || (s && s[1] === "is-closed") || (it.oh && !openNow(it))) { return; }
        var w = osuFdWhy(it, j);
        if (w.length) { out.push({ id: it.id, fd: it, fn: fn, why: w, k: k, lat: it.lat, lng: it.lng }); }
      });
      return out;
    }
    // カードの中身。l＝勧める理由（1行目）、n＝名前、h＝ひとこと、s＝説明（PCだけ）、g＝種類（続けて出さないため）
    function osuCard(o, j, e) {
      var it = o.fd || byId[o.id], c = { id: o.id, lat: o.lat, lng: o.lng, p: o.p || null, e: !!e }, m = pos && typeof o.lat === "number" ? meters(pos, o) : 1e9, near = m <= 2400;
      if (o.fd) {
        var st = sbStation(it), late = !it.oh && (j.h >= 22 || j.h < 5), rest = o.why.slice(1, 3).map(function (w) { return w[1]; });
        c.n = it.name.replace(/\s+/g, " ");
        c.c = it.cat; c.k = o.k; c.g = "f" + o.k;
        c.l = late ? "次の外食に・" + it.area : near ? "現在地から徒歩" + walkMin(m) + "分" : it.area + (st ? "・" + st : "");
        c.h = o.why[0][0] + o.fn;
        c.w = o.why[0][0].length;
        c.s = "個人のお店です。" + (rest.length ? rest.join("・") + "。" : "");
        return c;
      }
      c.n = o.n; c.c = o.c; c.g = o.c === "5" ? "23" : o.c === "25" ? "1" : o.c;
      if (e) { c.l = e.l + "・" + o.a; c.h = e.h; c.s = e.s || (o.h && o.h !== e.h ? o.h : ""); return c; }
      c.l = j.h >= o.nt || j.h < 5 ? "次の休みに・" + (near ? "徒歩" + walkMin(m) + "分" : o.a) : near ? "現在地から徒歩" + walkMin(m) + "分" : o.a + (o.st ? "・" + o.st : "");
      c.h = o.h; c.s = o.s;
      return c;
    }
    function osuMake(avoid) {
      // 近さは現在地から測る。現在地が使えないときは、町が見えるくらいまで拡大した地図の真ん中から。区の全体が見えるときは、板橋区と周り（6km以内）の全部から選ぶ
      var lb = libMode(), vc = !pos && map && (lb || viewW() <= 6000) ? (lb && isHand() && S.ws.length && HD.b) || seeMid() : null, base = pos || vc;
      var j = osuDate(), mem = osuMem().s, used = {}, hooks = {}, got = [], food = null, evs = null, no = avoid || {}, th = thPick(j, no), nar = !lb && osuNar(),
        sx = lb ? null : sssPick(j, no, nar ? function (o) { var it = byId[o.id]; return !!it && pass(it, false); } : null), N = OS_N - th.length - (sx ? 1 : 0);
      if (sx) { used[sx.id] = 1; } // SSSの1枚に出す場所は、ほかのカードに出さない
      function dist(o) { return typeof o.lat === "number" ? meters(base || OS_HQ, o) : 1e9; }
      function late(o) { return j.h >= (o.nt || 17) || j.h < 5; }
      function free(o) { return !used[o.id] && !went[o.id]; }
      function old(o, days) { return !no[o.id] && !(j.n - mem[o.id] < days); }
      function put(o, e) {
        var c = osuCard(o, j, e);
        if (hooks[c.h]) { return false; }
        hooks[c.h] = 1; used[o.id] = 1;
        got.push(c);
        return true;
      }
      function evList() {
        if (!evs) {
          evs = [];
          OS.it.forEach(function (o) {
            var b = null;
            o.ev.forEach(function (e) {
              if (osuClosed(e.t === "s" ? o.cl : o.cl && o.cl.x ? { x: o.cl.x } : null, j, late(o))) { return; }
              var w = osuWhen(e, j);
              if (w && (!b || w.d < b.w.d)) { b = { o: o, e: e, w: w }; }
            });
            if (b) { evs.push(b); }
          });
          osuShuf(evs).sort(function (a, b) { return Math.max(0, a.w.d) - Math.max(0, b.w.d); });
        }
        return evs;
      }
      function take(k, n) {
        var a, i, c;
        if (n < 1) { return; }
        if (k === "ev") {
          a = evList().filter(function (x) { return free(x.o); });
          c = a.filter(function (x) { return old(x.o, 2); });
          a = osuShuf((c.length >= n ? c : a).slice(0, Math.max(8, n * 3)));
          for (i = 0; i < a.length && n > 0; i++) { if (put(a[i].o, a[i].e)) { n--; } }
          return;
        }
        if (k === "fd") { a = food || (food = osuFood(j)); }
        else { a = OS.it.filter(function (o) { return o.h && (k === "a" ? o.f & 1 : k === "b" ? o.f & 2 : k === "go" ? OS_GO[o.c] : true) && !osuClosed(o.cl, j, late(o)); }); }
        a = a.filter(free);
        // 7日以内に出した場所は、ほかに足りないときだけ使う
        c = a.filter(function (o) { return old(o, 7); });
        if (c.length >= n) { a = c; }
        if (k !== "a") {
          a.forEach(function (o) { o._d = dist(o); });
          c = base ? [] : a.filter(function (o) { return k === "fd" || k === "b" || o._d <= 6000; });
          if (c.length >= n * 3) { a = c; }
          else { a.sort(function (x, y) { return x._d - y._d; }); a = a.slice(0, k === "fd" ? 60 : OS_NEAR); }
        }
        osuShuf(a);
        // 飲食店は、時刻や曜日に合う理由のある店が先に出やすいようにする
        if (k === "fd") { a.forEach(function (o) { o._w = Math.pow(Math.random(), 1 / o.why[0][2]); }); a.sort(function (x, y) { return y._w - x._w; }); }
        for (i = 0; i < a.length && n > 0; i++) { if (put(a[i])) { n--; } }
      }
      if (lb) {
        // 区・市・町・村を代表する図書館を、現在地（なければ地図の真ん中）から近い順に。工事などで長く休んでいる図書館は出さない
        var lt = OS.lib ? OS.lib.it.filter(function (o) { return !(o.cl && o.cl.x && osuClosed({ x: o.cl.x }, j)); }).sort(function (x, y) { return dist(x) - dist(y); }).slice(0, OS_N).map(function (o) { var c = osuCard(o, j); c.t = 1; return c; }) : [];
        // 1枚目は、SSSの図書館（国立国会図書館など）
        var ls = lt.length ? sssPick(j, no, function (o) { return o.g === 0; }) : null;
        if (ls) { ls = sssCard(ls); ls.t = 1; lt = [ls].concat(lt.filter(function (c) { return c.id !== ls.id; }).slice(0, OS_N - 1)); }
        return lt;
      }
      if (osuNar()) {
        // 目的別・絞り込み中：条件に合う場所だけ
        var ok = function (o) { var it = byId[o.id]; return !!it && pass(it, false); };
        evList();
        evs = evs.filter(function (x) { return ok(x.o); });
        food = S.purp === "food" || S.purp === "stay" ? osuFood(j).filter(ok) : [];
        var keep = OS.it;
        OS.it = keep.filter(ok);
        take("ev", 3); take("near", N - got.length); take("fd", N - got.length);
        OS.it = keep;
      } else {
        (OS_MIX[S.purp] || OS_MIX.home).forEach(function (x) { take(x[0], x[1]); });
        ["near", "a", "b", "ev"].forEach(function (k) { take(k, N - got.length); });
      }
      // 目的のカードは2・6・10枚目、SSSの1枚は4枚目に入れる
      got = osuOrder(got);
      th.map(function (t, i) { return [TH_AT[i], thCard(t, j, used)]; }).concat(sx ? [[3, sssCard(sx)]] : []).sort(function (a, b) { return a[0] - b[0]; })
        .forEach(function (x) { got.splice(Math.min(x[0], got.length), 0, x[1]); });
      return got;
    }
    // 並び：1枚目は写真のある場所。同じ種類を2枚続けない
    function osuOrder(a) {
      var out = [], last = "", i, k;
      osuShuf(a);
      while (a.length) {
        k = -1;
        for (i = 0; i < a.length; i++) { if (a[i].g !== last && (out.length || a[i].p)) { k = i; break; } }
        if (k < 0) { k = 0; }
        last = a[k].g;
        out.push(a.splice(k, 1)[0]);
      }
      return out;
    }

    // ---- カード ----
    function osuCalm() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
    // 読む時間：2秒＋文字数÷8（5〜8秒）
    function osuMs(c) { return c.th ? 8000 : 1000 * Math.max(5, Math.min(8, 2 + (c.l.length + c.n.length + c.h.length + (narrow() ? 0 : c.s.length)) / 8)); }
    // ほかの操作や案内の途中か（途中ならカードを隠して止める）
    function osuBusy() {
      return !root.classList.contains("is-app") || !!T || !drawer.hidden || !!RT.pick || !!shareNow || (A2.el && !A2.el.hidden) || (A2S.el && !A2S.el.hidden) || (tagHint && !tagHint.hidden) || (S.panel && !sheet.hidden) || S.rings ||
        !legend.hidden || (trMenu && !trMenu.hidden) || (S.ws.length && !libMode()) || document.activeElement === qIn || (isHand() ? !HD.on || (narrow() && PS.snap === "peek") : narrow() && PS.snap !== "peek");
    }
    function osuBox(e) {
      if (!e || e.hidden || !e.getClientRects().length || getComputedStyle(e).visibility === "hidden") { return null; }
      var r = e.getBoundingClientRect(), s = stage.getBoundingClientRect();
      return r.width && r.height ? { l: r.left - s.left, t: r.top - s.top, r: r.right - s.left, b: r.bottom - s.top } : null;
    }
    // 置く場所：スマホは下のパネルのすぐ上（「現在地を有効にしてください」の吹き出しが出ている間は、吹き出しの上）、PCは地図の左下。
    // 右のボタンの列に重なるときは幅をせまくする。入りきらないときは false
    function osuPlace() {
      if (HD.dock) { return true; } // スマホ・タブレット版：3件目の場所に入れてあるので、置く場所を決めなくてよい
      var el = OS.el, H = stage.clientHeight, W = stage.clientWidth, nar = narrow(), l, r, b, h, x;
      var loc = osuBox($(".c-locask", stage)), side0 = osuBox(side), top = 0;
      if (nar) {
        l = 10; r = W - 10; b = H - (PS.px || 0);
        x = osuBox($(".leaflet-control-attribution", stage));
        if (x) { b = Math.min(b, x.t); }
        b -= 6;
        $$(".c-fab .c-round", stage).forEach(function (e) { var q = osuBox(e); if (q) { r = Math.min(r, q.l - 8); } });
        if (loc) { b = Math.min(b, loc.t - 8); }
      } else {
        x = stage.classList.contains("is-pcclosed") ? null : osuBox($(".c-panel", stage));
        l = x ? x.r + 16 : 14; r = Math.min(W - 80, l + 400); b = H - 24;
      }
      function fit(w) {
        el.style.width = Math.round(w) + "px";
        el.classList.toggle("is-wide", !nar);
        el.classList.toggle("is-s", nar && w < 270);
        el.classList.toggle("is-xs", nar && w < 215);
        h = el.offsetHeight;
      }
      fit(r - l);
      if (!nar && loc && loc.l < r + 8 && loc.r > l && loc.t < b && loc.b > b - h) { b = loc.t - 10; }
      if (nar && side0 && side0.b + 6 > b - h && side0.l - 8 < r) { r = side0.l - 8; fit(r - l); }
      [topBar, chips, kindsEl, $(".c-kinds.is-sub", stage), $(".c-iapp", stage)].forEach(function (e) { var q = osuBox(e); if (q && q.l < r && q.r > l) { top = Math.max(top, q.b); } });
      el.style.left = Math.round(l) + "px";
      el.style.bottom = Math.round(H - b) + "px";
      if (r - l < (nar ? 150 : 270) || b - h < top + 6) { return false; } // せまい窓では、文字とボタンが重なるので出さない（同じ中身は「今日のおすすめ」の一覧にある）
      x = osuBox(hintEl);
      return !(x && x.l < r && x.r > l && x.t < b && x.b > b - h);
    }
    // 今のカードの場所を、地図の上で光らせる。地図に出ていない場所は、小さな丸い印も出す（地図は動かさない）
    function osuMark(c) {
      if (OS.mk) { map.removeLayer(OS.mk); OS.mk = null; }
      if (!c || typeof c.lat !== "number") { return; }
      var it = byId[c.id], seen = !!(it && it.pin && visSet[c.id] && tierShow(tierOf(it), map.getZoom(), narrowed())), k = CATS[c.c];
      OS.mk = L.marker([c.lat, c.lng], { icon: L.divIcon({ className: "c-osu-mk", html: "<i></i>" + (seen || !k ? "" : '<span style="--c:' + k.color + '">' + icon(k.icon) + "</span>"), iconSize: [0, 0] }),
        interactive: !seen, keyboard: false, zIndexOffset: 2600 }).addTo(map);
      if (!seen) { OS.mk.on("click", function () { osuGo(c.id); }); }
    }
    function osuPaint() {
      var c = OS.cur.set[OS.cur.i], el = OS.el, ph = $(".c-osu-ph", el), cr = $(".c-osu-cr", el), p = HD.dock ? null : c.p, n = $(".c-osu-n", el);
      el.classList.toggle("is-th", !!c.th);
      el.classList.toggle("is-sss", !!c.sss);
      $(".c-osu-l", el).textContent = c.l;
      n.firstChild.textContent = c.n;
      n.classList.toggle("is-long", osuLen(c.n) > 12);
      // 飲食店のひとことは、理由と店の種類の間でだけ折り返す
      $(".c-osu-h", el).innerHTML = c.w ? esc(c.h.slice(0, c.w)) + "<wbr>" + esc(c.h.slice(c.w)) : esc(c.h);
      $(".c-osu-h", el).classList.toggle("is-w", !!c.w);
      $(".c-osu-s", el).textContent = c.s;
      if (HD.dock) { $(".c-osu-h", el).textContent = (c.th ? c.l : c.l.split("・")[0]) + "・" + c.h; }
      if (p) {
        ph.innerHTML = '<img src="' + esc(kkThumb(p, 250)) + '" alt="" width="' + p[2] + '" height="' + p[3] + '" decoding="async"' + (p[7] ? ' data-fb="' + esc(kkThumb(p, p[7], "thumb")) + '"' : "") + ">";
        cr.title = "写真：" + p[4] + "（" + p[5] + "）／Wikimedia Commons";
        cr.innerHTML = '<span class="c-osu-au">写真：<a href="' + esc("https://commons.wikimedia.org/wiki/File:" + p[1]) + '" target="_blank" rel="noopener">' + esc(p[4]) + '</a></span><span class="c-osu-li">（' +
          (p[6] ? '<a href="' + esc(p[6]) + '" target="_blank" rel="noopener">' + esc(p[5]) + "</a>" : esc(p[5])) + "）</span>";
      } else { osuPict(ph, c); cr.innerHTML = ""; }
      osuCnt(ph, c);
      cr.hidden = !p;
      el.classList.toggle("is-nophoto", !p);
      var nx = OS.cur.set[OS.cur.i + 1];
      if (nx && nx.p && !HD.dock) { (new Image()).src = kkThumb(nx.p, 250); }
      osuMark(c);
      if (c.th) { thSaw(c.th.k, osuDate().n); } else { osuSaw(c.id, osuDate().n); }
      osuNowRow();
    }
    // 目的のカード：写真の下の端に、場所の数を書く
    function osuCnt(ph, c) {
      if (c.sss && c.p) { ph.insertAdjacentHTML("beforeend", '<span class="c-osu-cnt is-sss">' + SSS_B + "</span>"); }
      if (c.th) { ph.insertAdjacentHTML("beforeend", '<span class="c-osu-cnt">' + esc(c.cnt) + "</span>"); }
    }
    // 写真のない場所は、種類の絵を出す
    function osuPict(ph, c) {
      var k = CATS[c.c];
      if (c.th) { ph.innerHTML = thPict(c.th, "c-osu-ic"); return; }
      if (c.sss) { ph.innerHTML = '<span class="c-osu-ic is-sss">' + SSS_B + "</span>"; return; }
      ph.innerHTML = c.k ? '<span class="c-osu-ic is-food">' + foodSvg(c.k, fColor(c.k)) + "</span>" : k ? '<span class="c-osu-ic" style="--c:' + esc(k.color) + '">' + icon(k.icon) + "</span>" : "";
    }
    // 時間を数え直す
    function osuTime() {
      var el = OS.el, bar = $(".c-osu-bar i", el);
      clearTimeout(OS.timer);
      OS.left = osuMs(OS.cur.set[OS.cur.i]);
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
      bar.style.animationDuration = OS.left + "ms";
      el.classList.add("is-paused");
      osuRun();
    }
    function osuRun() {
      var el = OS.el;
      if (!el) { return; }
      var halt = OS.hold || OS.stop || OS.off || OS.mv || document.hidden || osuCalm(), on = !el.classList.contains("is-paused");
      if (halt && on) {
        clearTimeout(OS.timer);
        OS.left = Math.max(800, OS.left - (Date.now() - OS.t0));
        el.classList.add("is-paused");
      } else if (!halt && !on) {
        el.classList.remove("is-paused");
        OS.t0 = Date.now();
        clearTimeout(OS.timer);
        OS.timer = setTimeout(function () { osuStep(1, true); }, OS.left);
      }
    }
    function osuStep(d, auto) {
      var c = OS.cur, el = OS.el, n;
      if (!c || !el) { return; }
      n = c.set.length;
      if (auto && c.i + d >= n) { c.end = true; osuHide(); return; }
      if (auto) { OS.old = c.set[c.i].id; OS.oat = Date.now(); } // 押そうとした瞬間に切り替わったら、切り替わる前の場所を開く
      c.i = (c.i + d + n) % n;
      if (osuCalm()) { osuPaint(); osuTime(); return; }
      el.classList.add("is-swap");
      clearTimeout(OS.timer);
      clearTimeout(OS.swT);
      OS.swT = setTimeout(function () { if (OS.el === el && OS.cur && OS.cur.i >= 0) { osuPaint(); el.classList.remove("is-swap"); osuTime(); osuWatch(); } }, 180);
    }
    function osuHide() {
      clearTimeout(OS.timer);
      clearTimeout(OS.swT);
      clearInterval(OS.watch);
      OS.watch = 0;
      if (OS.el && OS.el.parentNode) { OS.el.parentNode.removeChild(OS.el); }
      OS.el = null;
      hdUndock();
      OS.hold = 0;
      OS.adv = false;
      if (map) { osuMark(null); }
      osuNowRow();
    }
    function osuWatch() {
      if (!OS.el) { return; }
      var off = !!osuBusy() || !osuPlace();
      if (off !== OS.off) {
        // カードから場所を開いて閉じたあとは、次のカードから続ける
        if (!off && OS.adv) {
          OS.adv = false;
          if (OS.cur.i + 1 >= OS.cur.set.length) { OS.cur.end = true; osuHide(); return; }
          OS.cur.i++;
          osuPaint();
          osuTime();
        }
        OS.off = off;
        OS.el.classList.toggle("is-off", off);
        if (map) { osuMark(off ? null : OS.cur.set[OS.cur.i]); }
      }
      osuRun();
    }
    // カードを出す（出せる場所が3か所に満たないとき、12枚を出し終えたあと、×を押した日は出さない）
    function osuShow() {
      var c = OS.cur;
      if (OS.el || !map || !OS.ready || OS.gone || !c || c.end || c.set.length < 3) { return; }
      var slot = null;
      if (isHand()) {
        if (!HD.on) { return; }
        slot = hdSlot();
        if (!slot) { clearTimeout(OS.wait); OS.wait = setTimeout(osuShow, 1000); return; }
      }
      if (osuBusy()) { clearTimeout(OS.wait); OS.wait = setTimeout(osuShow, 1000); return; }
      var el = OS.el = document.createElement("aside"), btn = function (k, lab, path) { return '<button type="button" class="c-osu-b is-' + k + '" data-os="' + k + '" aria-label="' + lab + '"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + path + "</svg></button>"; };
      el.className = "c-osu is-off";
      el.setAttribute("aria-label", "おすすめの場所");
      el.innerHTML = '<div class="c-osu-bar" aria-hidden="true"><i></i></div><div class="c-osu-ph"></div><div class="c-osu-tx"><p class="c-osu-l"></p>' +
        '<button type="button" class="c-osu-n" data-os="go"><span></span></button><p class="c-osu-h"></p><p class="c-osu-s"></p><p class="c-osu-cr"></p></div>' +
        btn("x", "おすすめを閉じる（今日はもう出しません）", '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>') + '<div class="c-osu-ctl">' + btn("prev", "前のおすすめ", '<path d="M14.5 6l-6 6 6 6"/>') +
        btn("pause", "切り替えを止める", '<path class="is-ps" d="M9 6.5v11M15 6.5v11"/><path class="is-pl" d="M8.5 6l9 6-9 6z"/>') + btn("next", "次のおすすめ", '<path d="M9.5 6l6 6-6 6"/>') + "</div>";
      el.addEventListener("click", function (e) {
        if (Date.now() - OS.ate < 400) { return; }
        if (e.target.closest("a")) { return; }
        var b = e.target.closest("[data-os]"), a = b ? b.getAttribute("data-os") : "go";
        if (a === "x") {
          var m = osuMem();
          m.x = osuYmd();
          store.set(KEY.osu, m);
          OS.gone = true;
          osuHide();
          toast("今日はもう出しません。" + (narrow() ? "下" : "左") + "のパネルの「今日のおすすめ」から見られます");
        } else if (a === "pause") {
          OS.stop = !OS.stop;
          b.setAttribute("aria-label", OS.stop ? "切り替えを動かす" : "切り替えを止める");
          el.classList.toggle("is-stop", OS.stop);
          OS.hold = 0;
          osuRun();
        } else if (a === "prev") { osuStep(-1); }
        else if (a === "next") { osuStep(1); }
        else { osuGo(OS.old && Date.now() - OS.oat < 650 ? OS.old : OS.cur.set[OS.cur.i].id); }
      });
      el.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); osuStep(e.key === "ArrowLeft" ? -1 : 1); } });
      el.addEventListener("error", function (e) {
        var t = e.target;
        if (!t || t.tagName !== "IMG") { return; }
        var fb = t.getAttribute("data-fb");
        if (fb && t.getAttribute("src") !== fb) { t.setAttribute("src", fb); return; }
        osuPict($(".c-osu-ph", el), OS.cur.set[OS.cur.i]);
        osuCnt($(".c-osu-ph", el), OS.cur.set[OS.cur.i]);
        $(".c-osu-cr", el).hidden = true;
      }, true);
      // 触れている間・マウスを乗せている間・キーボードで選んでいる間は止める
      // （指で押したあとにも、マウスを乗せたときと同じ合図が来るので、マウスのときだけ見る）
      el.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { OS.hold = 1; osuRun(); } });
      el.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { OS.hold = 0; osuRun(); } });
      el.addEventListener("focusin", function (e) {
        var kb = false;
        try { kb = e.target.matches(":focus-visible"); } catch (x) {}
        if (kb) { OS.hold = 1; osuRun(); }
      });
      el.addEventListener("focusout", function (e) { if (!el.contains(e.relatedTarget)) { OS.hold = 0; osuRun(); } });
      // 左右に払うと、前後のカードに移る
      el.addEventListener("touchstart", function (e) { var t = e.touches[0]; OS.sw = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, d: 0 } : null; OS.hold = 1; osuRun(); }, { passive: true });
      el.addEventListener("touchmove", function (e) {
        if (!OS.sw) { return; }
        var t = e.touches[0], dx = t.clientX - OS.sw.x;
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(t.clientY - OS.sw.y)) { OS.sw.d = dx; el.style.transform = "translateX(" + Math.max(-60, Math.min(60, dx)) + "px)"; }
      }, { passive: true });
      ["touchend", "touchcancel"].forEach(function (k) {
        el.addEventListener(k, function () {
          var d = OS.sw ? OS.sw.d : 0;
          OS.sw = null; OS.hold = 0;
          el.style.transform = "";
          if (Math.abs(d) > 8) { OS.ate = Date.now(); }
          if (Math.abs(d) > 36) { osuStep(d < 0 ? 1 : -1); } else { osuRun(); }
        });
      });
      if (slot) { hdDock(slot, el); } else { stage.appendChild(el); }
      OS.off = true; OS.hold = 0; OS.stop = false;
      if (c.i < 0) { c.i = 0; }
      osuPaint();
      osuTime();
      OS.watch = setInterval(osuWatch, 400);
      osuWatch();
    }
    function osuYmd() { return String(osuDate().ymd); }

    // ---- 場所を開く・元の地図に戻る ----
    function osuGo(id, lab) {
      if (id.indexOf("th:") === 0) {
        if (OS.el && OS.cur && OS.cur.set[OS.cur.i] && OS.cur.set[OS.cur.i].id === id) { OS.adv = true; }
        thOpen(id.slice(3));
        osuWatch();
        return;
      }
      OS.ret = map && !thOn() ? { id: id, s: JSON.stringify(stateObj(false)), c: map.getCenter(), z: map.getZoom(), mv: false } : null;
      if (OS.el && OS.cur && OS.cur.set[OS.cur.i] && OS.cur.set[OS.cur.i].id === id) { OS.adv = true; }
      select(id, { label: typeof lab === "string" ? lab : "今日のおすすめから", osu: 1 });
      osuWatch();
      // 区のデータを読み込めなくて場所を開けなかったときは、元に戻す
      setTimeout(function () { if (OS.ret && !S.panel) { OS.ret = null; } }, 8000);
    }
    function osuKeep() { return OS.ret && selId() === OS.ret.id ? OS.ret : null; }
    // おすすめから開いた場所を閉じたら、見ていた地図（種類・条件・位置）に戻す。自分で地図を動かしていたら、位置は変えない
    function osuBack(r) {
      OS.ret = null;
      if (r) {
        if (JSON.stringify(stateObj(false)) !== r.s) { takeState(JSON.parse(r.s)); apply(false); }
        if (!r.mv && map) { map.setView(r.c, r.z); }
      }
      osuSync();
    }

    // ---- 地図の種類や条件が変わったら、12か所を選び直す ----
    function osuSync() {
      if (OS.d !== 2) { osuLoad(); osuList(); return; }
      if (OS.ret || TH.ret) { return; }
      var k = osuKey(), c = OS.sets[k];
      if (k !== OS.key) {
        OS.key = k;
        OS.all = false;
        osuHide();
        OS.cur = k ? c || (OS.sets[k] = osuNew()) : null;
        clearTimeout(OS.wait);
        OS.wait = setTimeout(osuShow, 1500);
      } else if (c && c.i < 0 && c.few && c.n !== items.length) {
        // 区のデータの読み込みの途中で選んで足りなかったときは、データが増えたら選び直す
        OS.cur = OS.sets[k] = osuNew();
      }
      osuList();
    }
    function osuNew(avoid) {
      var a = osuMake(avoid);
      return { set: a, i: -1, end: false, n: items.length, no: Math.random(), few: a.length < OS_N || (S.purp === "food" && !a.some(function (x) { return x.k; })) };
    }

    // パネルの「今日のおすすめ」：カードに出す12枚の一覧（動かない）
    function osuList() {
      var c = OS.cur, set = c ? c.set : [], lb = set.length && set[0].t, n = OS.all || set.length <= 4 ? set.length : 3;
      if (!set.length) { sbPick.hidden = true; sbPick.innerHTML = ""; OS.sig = ""; return; }
      sbPick.hidden = false;
      var sig = [c.no, n, set.filter(function (x) { return byId[x.id]; }).length].join("|");
      if (OS.sig === sig) { return; }
      OS.sig = sig;
      sbPick.innerHTML = '<p class="c-sb-h">今日のおすすめ</p>' + (lb ? '<p class="c-sb-from">' + esc(OS.lib.t) + "（" + (pos ? "現在地" : "地図の中心") + "から近い順）</p>" : "") +
        '<ul class="c-sb-rows">' + set.slice(0, n).map(function (x, i) {
          var it = byId[x.id], k = CATS[x.c];
          return '<li><button type="button" class="c-sb-row c-os-row" data-sb="osgo" data-id="' + esc(x.id) + '" data-i="' + i + '"><span class="c-sb-ic">' +
            (x.th ? thPict(x.th, "c-th-i") : x.sss ? '<span class="c-th-i is-sss">' + SSS_B + "</span>" : it ? sbIcon(it) : k ? '<span class="c-sb-dot" style="--c:' + k.color + '">' + icon(k.icon) + "</span>" : "") + '</span><span class="c-sb-tx"><span class="c-sb-name">' + esc(x.n) + "</span>" +
            '<span class="c-os-h">' + esc(x.h) + '</span><span class="c-sb-meta">' + esc(x.l) + "</span></span>" + (x.th ? '<span class="c-th-c"><b>' + thCount(x.th) + "</b>" + thUnit(x.th) + "</span>" : "") + "</button></li>";
        }).join("") + "</ul>" +
        (set.length > n || !lb ? '<div class="c-sb-pk-acts">' + (set.length > n ? '<button type="button" class="c-sb-pk-nx" data-sb="osmore">残り' + (set.length - n) + (lb ? "か所" : "件") + "を見る</button>" : "") +
          (lb || set.length < OS_N ? "" : '<button type="button" class="c-sb-pk-nx" data-sb="osnew">別のおすすめ</button>') + "</div>" : "");
      osuNowRow();
    }
    function osuNowRow() {
      var c = OS.cur, id = OS.el && c && c.i >= 0 && c.set[c.i] ? c.set[c.i].id : "";
      $$(".c-os-row", sbPick).forEach(function (b) { b.classList.toggle("is-now", b.getAttribute("data-id") === id); });
    }
    // ---- 目的のカード：1枚で、いくつかの場所を出すおすすめ（tools/split/theme.json → pick.json の th） ----
    // 押すと、地図は当てはまる場所だけになり（番号つきのピン）、パネルに同じ番号の一覧を出す。一覧を閉じると、押す前の地図に戻る
    var TH_N = 12, TH_DAYS = 5, TH_AT = [1, 5, 9], TH_COL = PURP.stay ? PURP.stay.color : "#0e7490";
    // 選んでいる地図ごとの、3枚の内訳
    var TH_MIX = { food: ["food", "food", "out"], out: ["out", "out", "out"], live: ["live", "live", "out"], home: ["food", "out", "live"] };
    function thOn() { return typeof S.hint === "string" && S.hint.indexOf("t-") === 0; }
    function thNow() { return thOn() ? TH.by[S.hint.slice(2)] || null : null; }
    function thTake(j) {
      var by = {}, pl = (j && j.pl) || {};
      OS.it.forEach(function (o) { by[o.id] = o; });
      ((j && j.it) || []).forEach(function (t) {
        t.id = "t-" + t.k;
        t.label = t.n;
        t.q = t.q || [];
        t.has = {};
        t.mem = [];
        t.memN = 0;
        if (t.r) { t.re = t.r.nm ? new RegExp(t.r.nm) : null; t.xe = t.r.xn ? new RegExp(t.r.xn) : null; }
        (t.i || t.ids || []).forEach(function (x) { t.has[t.i ? x[0] : x] = 1; });
        // 場所：おすすめの一覧（OS.it）にあれば、名前と休みの違いだけを重ねる
        (t.i || []).forEach(function (x) {
          var id = x[0], w = pl[id], r = by[id];
          if (TH.pl[id]) { return; }
          if (w && w.length > 2) { TH.pl[id] = { id: id, n: w[0], a: w[1], c: w[2], lat: w[3], lng: w[4], cl: w[5] || null, st: w[6], p: w[7] || null }; }
          else if (r) { TH.pl[id] = { id: id, n: (w && w[0]) || r.n, a: r.a, c: r.c, lat: r.lat, lng: r.lng, cl: w && w[1] !== -1 ? w[1] || null : r.cl, st: r.st, p: r.p }; }
        });
        TH.by[t.k] = t;
        TH.list.push(t);
      });
    }
    // 場所が目的に当てはまるか（出かけるは場所の一覧、食べる・暮らすはタグ・分類・区・名前の条件か、場所の一覧）
    function thHas(t, it) {
      var r = t.r;
      if (!r) { return !!t.has[it.id]; }
      return it.pin && (t.m !== "food" || it.food) && (!r.tg || r.tg.every(function (g) { return it.has(g); })) && (!r.c || r.c.indexOf(it.cat) !== -1) &&
        (!r.ar || r.ar.indexOf(it.area) !== -1) && (!t.re || t.re.test(it.name)) && !(t.xe && t.xe.test(it.name));
    }
    // 目的の場所：o＝場所、w＝ひとこと。食べる・暮らすは、読み込んである区の分だけ（区のデータが増えたら、増えた分だけを調べる）
    function thPlaces(t) {
      if (t.rows) { return t.rows(); }
      if (t.i) { return t.i.filter(function (x) { return TH.pl[x[0]]; }).map(function (x) { return { o: TH.pl[x[0]], w: x[1] }; }); }
      for (; t.memN < items.length; t.memN++) { if (items[t.memN].pin && thHas(t, items[t.memN])) { t.mem.push(items[t.memN]); } }
      return t.mem.map(function (it) { return { o: { id: it.id, n: it.name.replace(/\s+/g, " "), a: it.area, c: it.cat, lat: it.lat, lng: it.lng, it: it }, w: "" }; });
    }
    function thLate(t, j) { return j.h >= (t.nt || 17) || j.h < 5; }
    // 今日の様子："open" 開く日、"shut" 休み、"maybe" 祝日の前後など、休みかもしれない日、"any" いつでも行ける、"now"・"not" 営業時間の中・外、"" わからない
    function thState(t, o, j, late) {
      var it = o.it || byId[o.id], s = it ? statusOf(it) : null;
      if (s && s[1] === "is-closed") { return "shut"; }
      if (o.it) { return o.it.oh ? (openNow(o.it) ? "now" : "not") : ""; }
      if (!o.cl) { return t.al ? "any" : ""; }
      if (!osuClosed(o.cl, j, late)) { return o.cl.a ? "any" : o.cl.q && o.cl.q.some(function (r) { return thIn(r, j.md); }) ? "maybe" : "open"; }
      return !late && (j.hol || j.phol) && !osuClosed(o.cl, j, true) ? "maybe" : "shut";
    }
    function thUnit(t) { return t.m === "food" ? "軒" : "か所"; }
    function thCount(t) { return t.c || t.i.length; }
    function thIn(r, md) { return r[0] > r[1] ? md >= r[0] || md <= r[1] : md >= r[0] && md <= r[1]; }
    function thSeason(t, j) { return !t.p || t.p.some(function (r) { return thIn(r, j.md); }); }
    // カードに出してよいか：時期・時刻が合い、「無料」を確かめてから半年以内で、行ける場所が3か所以上あるもの
    function thReady(t, j, ok) {
      if (!thSeason(t, j) || (t.of && thIn(t.of, j.md))) { return false; }
      if (t.h && !(t.h[0] > t.h[1] ? j.h >= t.h[0] || j.h < t.h[1] : j.h >= t.h[0] && j.h < t.h[1])) { return false; }
      if (t.ck && j.n - Math.round(Date.UTC(+t.ck.slice(0, 4), +t.ck.slice(5, 7) - 1, +t.ck.slice(8)) / 864e5) > 183) { return false; }
      var late = t.i && thLate(t, j), n = 0;
      thPlaces(t).forEach(function (x) {
        var s = thState(t, x.o, j, late);
        if (s === "open" || s === "any" || s === "now" || (!s && !t.i)) { if (!ok || ok(x.o)) { n++; } }
      });
      return n >= 3;
    }
    // 出す目的を3つまで選ぶ。時期のある目的（桜・七福神など）が出る時期なら、1つは必ず入れる。5日以内に出した目的は、ほかに足りないときだけ使う
    function thPick(j, no) {
      if (!TH.list.length || libMode()) { return []; }
      var m = osuMem().t, stay = S.purp === "stay", on = {}, got = [], used = {}, slots, pool, ses;
      var nar = !!(S.kind || S.cond || S.presets.length || S.area || S.town || S.tag || (!stay && S.off.length));
      var ok = nar ? function (o) { var it = o.it || byId[o.id]; return !!it && pass(it, false); } : null;
      if (stay) { PURP.stay.kinds.forEach(function (k) { if (S.off.indexOf(k[0]) === -1) { on[k[0].slice(2)] = 1; } }); }
      pool = TH.list.filter(function (t) { return (!stay || t.q.some(function (q) { return on[q]; })) && thReady(t, j, ok); });
      slots = stay || nar ? ["", "", ""] : (TH_MIX[S.purp] || TH_MIX.home).slice();
      function day(t) { return typeof m[t.k] === "number" ? m[t.k] : -1e9; }
      function add(t, k) { used[t.k] = 1; got.push(t); slots.splice(k, 1); }
      function slot(t) { var k = slots.indexOf(t.m); return k !== -1 ? k : slots.indexOf(""); }
      // 「別のおすすめ」を押したときは、今出ている目的（no）を、ほかにあるかぎり使わない
      function other(a) { var b = a.filter(function (t) { return !no["th:" + t.k]; }); return b.length ? b : a; }
      ses = osuShuf(other(pool.filter(function (t) { return t.p && slot(t) !== -1; }))).sort(function (x, y) { return day(x) - day(y); });
      if (ses.length) { add(ses[0], slot(ses[0])); }
      while (slots.length) {
        var k = slots[0], a = other(pool.filter(function (t) { return !used[t.k] && (!k || t.m === k); })), b = a.filter(function (t) { return !(j.n - day(t) < TH_DAYS); });
        if (!a.length) { slots.shift(); continue; }
        if (b.length) {
          // 朝・深夜のように、出す時刻が短い目的（8時間まで）は、選ばれやすくする
          b.forEach(function (t) { t._w = Math.pow(Math.random(), t.h && (t.h[1] - t.h[0] + 24) % 24 <= 8 ? 1 / 3 : 1); });
          b.sort(function (x, y) { return y._w - x._w; });
        } else { b = a.sort(function (x, y) { return day(x) - day(y); }); }
        add(b[0], 0);
      }
      return osuShuf(got);
    }
    function thSaw(k, n) {
      var m = osuMem();
      Object.keys(m.t).forEach(function (q) { if (!(n - m.t[q] < 30)) { delete m.t[q]; } });
      m.t[k] = n;
      store.set(KEY.osu, m);
    }
    function thAreas(t) {
      var c = {}, a;
      if (t.a) { return t.a.length === 1 ? t.a[0] : t.a.indexOf("板橋区") !== -1 ? "板橋区と近く" : t.a.slice(0, 2).join("・") + "など"; }
      t.i.forEach(function (x) { var o = TH.pl[x[0]]; if (o) { c[o.a] = (c[o.a] || 0) + 1; } });
      a = Object.keys(c).sort(function (x, y) { return c[y] - c[x]; });
      return a.slice(0, 2).join("・") + (a.length > 2 ? "など" : "");
    }
    // カードの中身。l＝いちばん近い場所か、今日開いている数か、時期、h＝場所の名前、cnt＝場所の数
    function thCard(t, j, seen) {
      var late = !!t.i && !t.al && thLate(t, j), all = thPlaces(t), n = thCount(t), u = thUnit(t), max = narrow() ? 14 : 18, ok, near = null, w, ph;
      var c = { id: "th:" + t.k, th: t, n: t.n, g: "th", s: t.s, p: null, cnt: n + u, c: "" };
      all.forEach(function (x) { x.s = thState(t, x.o, j, late); if (pos) { x.d = meters(pos, x.o); } });
      ok = all.filter(function (x) { return x.s !== "shut" && x.s !== "not" && x.s !== "maybe"; });
      if (pos) { ok.forEach(function (x) { if (!near || x.d < near.d) { near = x; } }); if (!t.ol) { ok.sort(function (x, y) { return x.d - y.d; }); } }
      else if (!t.i) { osuShuf(ok); }
      if (near && near.d < 3e4) {
        w = near.d > 2400 ? fmtDist(near.d) : "徒歩" + walkMin(near.d) + "分";
        c.l = "近いのは" + near.o.n + "・" + w;
        if (osuLen(c.l) > 15) { c.l = "いちばん近い所まで" + w; }
      } else if (t.pl) { c.l = t.pl; }
      else if (!t.i) { c.l = t.m === "live" && thLate(t, j) ? "次の休みに・" + n + u : thAreas(t) + "の" + n + u; }
      else if (t.al) { c.l = thAreas(t) + "の" + n + u; }
      else { w = ok.filter(function (x) { return x.s === "open" || x.s === "any"; }).length; c.l = (late ? "次の休みに・" + n : "今日は" + w) + "か所" + (late ? "" : "開いています"); }
      c.h = (function () {
        var v = ok.slice(0, 7).map(function (x) { return x.o.n; }), i, q, x;
        for (i = 0; i < v.length; i++) { for (q = i + 1; q < v.length; q++) { x = v[i] + "・" + v[q] + " ほか" + (n - 2) + u; if (v[i].slice(0, 2) !== v[q].slice(0, 2) && osuLen(x) <= max) { return x; } } } // 同じチェーンの店は並べない
        for (i = 0; i < v.length; i++) { x = v[i] + " ほか" + (n - 1) + u; if (osuLen(x) <= max) { return x; } }
        return (v[0] || t.n) + " ほか" + (n - 1) + u;
      })();
      // 写真は1枚だけ。ほかのカードに出す場所とは別のものを選ぶ
      if (t.i) {
        ph = ok.map(function (x) { return [x.o, thPhoto(x.o)]; }).filter(function (x) { return x[1] && !seen[x[0].id]; });
        if (ph.length) { w = ph[Math.floor(Math.random() * Math.min(ph.length, 8))]; seen[w[0].id] = 1; c.p = w[1]; c.pid = w[0].id; }
      }
      return c;
    }
    function thPhoto(o) { return o.p || (KKM && KKM[o.id] && KKM[o.id].p) || null; }
    function thPict(t, cls) {
      return t.m === "out" ? '<span class="' + cls + '" style="--c:' + esc(TH_COL) + '">' + icon(t.ic || "target") + "</span>" :
        '<span class="' + cls + ' is-food">' + foodSvg(t.ic, t.m === "food" ? fColor(t.ic) : lColor(t.ic)) + "</span>";
    }

    // ---- 一覧を開く・閉じる ----
    function thBase() {
      if (pos) { return { p: { lat: pos.lat, lng: pos.lng }, t: "現在地" }; }
      if (viewW() <= 6000) { var c = seeMid(); return { p: { lat: c.lat, lng: c.lng }, t: "地図の真ん中" }; }
      return { p: OS_HQ, t: "板橋区役所" };
    }
    function thSort(t) {
      var a = thPlaces(t);
      a.forEach(function (x) { x.d = meters(TH.base.p, x.o); });
      if (!t.ol) { a.sort(function (x, y) { return x.d - y.d; }); }
      return a;
    }
    // 一覧に出す分：14か所までは全部、それより多いときは12か所ずつ
    function thPart() {
      var n = TH.row.length, t = thNow();
      return n <= 14 || TH.all || (t && t.all) ? [0, n] : [TH.pg * TH_N, Math.min(n, (TH.pg + 1) * TH_N)];
    }
    function thNums() {
      var r = thPart();
      TH.num = {};
      for (var i = r[0]; i < r[1]; i++) { TH.num[TH.row[i].o.id] = i + 1; }
      if (pinLayer) { pinLayer.redraw(); }
    }
    function thFit() {
      var r = thPart();
      fitTo(TH.row.slice(r[0], r[1]).map(function (x) { return x.o; }));
    }
    function thOpen(k, opt) {
      var t = TH.by[k], miss;
      opt = opt || {};
      if (!t || !map) { return; }
      if (!thOn()) { TH.ret = opt.link ? null : { s: JSON.stringify(stateObj(false)), c: map.getCenter(), z: map.getZoom(), m: seeMid() }; }
      TH.base = thBase();
      TH.pg = 0; TH.all = false; TH.v = null;
      S.q = ""; S.ws = []; qIn.value = "";
      S.area = ""; S.town = ""; S.sta = ""; S.tag = ""; S.presets = []; S.hidden = []; S.purp = ""; S.kind = ""; S.off = []; S.cond = "";
      S.hint = t.id;
      TH.row = thSort(t);
      thNums();
      apply(false);
      thPanel(0);
      thFit();
      // 当てはまる場所のある区のデータを読み込む（ピンと詳しい画面に使う。食べる・暮らすは、一覧も作り直す）
      miss = (t.a || TH.row.map(function (x) { return x.o.a; })).map(function (a) { var f = a && fileOfArea(a); return f ? f[0] : ""; }).filter(function (c, i, a) { return c && !LOADED[c] && a.indexOf(c) === i; });
      if (miss.length) {
        loadCodes(miss, function () {
          if (S.hint !== t.id) { return; }
          var fresh = S.panel && S.panel.type === "theme" && !TH.v, top = sheet.scrollTop;
          if (!t.i) { TH.row = thSort(t); thNums(); }
          if (fresh) { thPanel(top); if (!t.i && !TH.pg) { thFit(); } }
          sel();
        });
      } else { sel(); }
      // リンクに場所も入っているとき：一覧の範囲に合わせる動きが終わってから、その場所を開く
      function sel() {
        if (opt.sel) { setTimeout(function () { if (S.hint === t.id && byId[opt.sel] && visSet[opt.sel]) { select(opt.sel); } }, 450); }
      }
    }
    // 共有のリンクから開いたとき。目的のデータ（pick.json）を読み終えるまで待つ
    function thLink(sel) {
      if (OS.d !== 2 && OS.d !== 3) { TH.wait = { sel: sel }; osuLoad(); return; }
      if (thNow()) { thOpen(S.hint.slice(2), { link: 1, sel: sel }); return; }
      S.hint = null;
      apply(false);
      startOver();
      toast("リンクの一覧は、今は出していません");
    }
    function thWaited() {
      var w = TH.wait;
      TH.wait = "";
      if (w && w.sss) { if (SSS.it.length) { sssOpen(); } else { toast("一覧を読み込めませんでした。ページを開き直してください"); } return; }
      if (w && thOn()) { thLink(w.sel); }
    }
    // 一覧から開いた場所などを閉じて、一覧に戻る（地図の位置も、場所を開く前に戻す）
    function thBack() {
      var b = S.back, v = TH.v;
      TH.v = null;
      thPanel(b && b.type === "theme" ? b.top : 0);
      if (v) { map.setView(v.c, v.z); }
    }
    // 一覧を閉じて、押す前の地図（種類・条件・位置）に戻す
    function thClose() {
      var r = TH.ret;
      TH.ret = null;
      S.hint = null;
      if (r) {
        HD.keep = true;
        takeState(JSON.parse(r.s));
        apply(false);
        HD.keep = false;
        map.setView(r.c, r.z);
      } else {
        // 共有のリンクから開いたとき：ふつうに開いたときの最初の画面（食べる）にする
        if (PURP.food) { setPurp("food"); }
        HD.keep = true;
        apply(false);
        HD.keep = false;
        if (!startView()) { fitTo(visible().filter(function (it) { return it.pin; })); }
      }
      osuSync();
    }
    // パネルの×とEscキー
    function panelX() {
      var osk = osuKeep(), p = S.panel ? S.panel.type : "", hw = HD.on, dr = p === "cmp" || (S.back && S.back.type === "cmp") ? CM.ret : DK.ret;
      if (thNow() && p !== "theme" && p !== "themes") { thBack(); return; }
      if (p === "help" && hpLeave()) { return; }
      closePanel();
      if (thOn()) { thClose(); } else { osuBack(osk); }
      if (dr && !osk && !dr.mv && !HD.on && !thOn()) { map.setView(dr.c, dr.z); } // PC版：一覧や地図から開いた場所を閉じたら、開く前の地図に戻す（自分で動かしていたら、戻さない）
      if (HD.on && hw && map) {
        // 近い3件から開いた場所を閉じたら、3件が見えていた所へ戻す。開いている間に地図を動かしていたら、いま見えている所から選び直す
        var hr = HD.ret;
        HD.ret = null;
        if (hr && !hr.mv) { map.setView(hr.c, hr.z); } else { HD.mv = true; hdSync(); }
      }
    }
    function thClick(act, b, e) {
      var t = thNow();
      if (act === "th") { thOpen(b.getAttribute("data-k")); }
      else if (act === "thall") { thAll(); }
      else if (!t) { return; }
      else if (act === "thshare") { shareOpen(b, t.n, t.n + "｜" + MAP_NAME, shareUrl({ h: t.id }), e.detail === 0); }
      else if (act === "thmore" || act === "thpage") {
        var from = TH.row.length ? thPart()[1] : 0;
        if (act === "thmore") { TH.all = true; } else { TH.pg = Math.max(0, TH.pg + (b.getAttribute("data-d") === "-1" ? -1 : 1)); }
        var top = sheet.scrollTop;
        thNums();
        thPanel(act === "thmore" ? top : 0);
        thFit();
        if (act === "thmore") { var r = $$(".c-th-r", sheet)[from]; if (r) { try { r.focus({ preventScroll: true }); } catch (x) {} } }
      }
    }

    // ---- 一覧（番号・写真・名前・ひとこと・最寄駅・今日の様子） ----
    function thMark(t, x, j, late) {
      var o = x.o, it = o.it || byId[o.id], s = thState(t, o, j, false), c = it ? statusOf(it) : null;
      if (c && c[1] !== "is-unk") { return statusHTML(it); }
      if (o.it) { return sbOpen(o.it); }
      if (s === "shut") { return '<span class="c-sb-open">今日は休み</span>'; }
      if (s === "maybe") { return '<span class="c-sb-open">今日は休みかもしれません</span>'; }
      return s === "open" && !late ? '<span class="c-sb-open is-on">今日は開く日</span>' : "";
    }
    function thWhy(t, o) {
      var it = o.it, a = [];
      if (!it) { return ""; }
      if (t.m === "food") { return [sbKind(it)].concat(osuFdWhy(it, osuDate()).slice(0, 2).map(function (w) { return w[1]; })).join("・"); }
      (t.tk || []).forEach(function (g) { if (it.has(g)) { a.push(g.slice(g.indexOf(":") + 1)); } });
      return a.concat([it.addr || it.area + it.town]).join("・");
    }
    function thRow(t, x, no, j, late) {
      var o = x.o, it = byId[o.id], p = thPhoto(o), k = CATS[o.c], m = [], st = o.st || (o.it ? sbStation(o.it) : "");
      if (pos) { var d = meters(pos, o); m.push("現在地から" + (d > 2400 ? fmtDist(d) : "徒歩" + walkMin(d) + "分")); }
      if (st) { m.push(st); }
      if (!st || !pos) { m.push(o.a); }
      return '<li><button type="button" class="c-th-r" data-act="select" data-id="' + esc(o.id) + '"><span class="c-th-ph">' +
        (p ? '<img src="' + esc(kkThumb(p, 120)) + '" alt="" width="56" height="56" loading="lazy" decoding="async" title="' + esc("写真：" + p[4] + "（" + p[5] + "）／Wikimedia Commons") + '"' +
          (p[7] ? ' data-fb="' + esc(kkThumb(p, p[7], "thumb")) + '"' : "") + ">" : it ? sbIcon(it) : k ? '<span class="c-sb-dot" style="--c:' + k.color + '">' + icon(k.icon) + "</span>" : "") +
        '</span><b class="c-th-no">' + no + '</b><span class="c-th-tx"><span class="c-th-nm">' + esc(o.n) + '</span><span class="c-th-why">' + esc(x.w || thWhy(t, o)) + '</span><span class="c-th-mt">' + "<span>" + esc(m.join("・")) + "</span>" + thMark(t, x, j, late) + "</span></span></button></li>";
    }
    // スマホ：一覧の1行目が早く見えるように、「共有」は見出しの×の左に置く
    function thHead(h) {
      return narrow() ? h.replace('<button type="button" class="c-sh-x"', '<button type="button" class="c-sh-x c-th-shi" data-act="thshare" aria-label="一覧を共有">' + icon("share") + '</button><button type="button" class="c-sh-x"') : h;
    }
    function thPanel(top) {
      var t = thNow();
      if (t.near) { nrPanel(top); return; }
      if (t === SSS.t) { sssPanel(top); return; }
      var j = osuDate(), n = TH.row.length, r = thPart(), u = thUnit(t), late = !!t.i && thLate(t, j), on = 0, kn = 0, h;
      TH.row.forEach(function (x) { var s = thState(t, x.o, j, false); if (t.i && s) { on += s === "open" || s === "any" ? 1 : 0; kn += s === "any" ? 0 : 1; } });
      h = thHead(headHTML(TH_COL, "target", "目的で選ぶ", t.n)) + '<p class="c-course-t">' + esc(t.s) + "</p>";
      if (kn >= 3 && !late) {
        h += '<p class="c-th-day">' + (on === n ? "今日（" + j.m + "月" + (j.md % 100) + "日）は、" + n + "か所とも開く日です。" : on ? "今日（" + j.m + "月" + (j.md % 100) + "日）は、" + n + "か所のうち" + on + "か所が開く日です。" : "今日（" + j.m + "月" + (j.md % 100) + "日）は、休みの所が多い日です。") + "</p>";
      }
      if (t.of && thIn(t.of, j.md)) { h += '<p class="c-th-day">年末年始は、休みの施設がほとんどです。</p>'; }
      else if (t.m === "food" && newYear()) { h += '<p class="c-th-day">年末年始は、休みの店や、時間を変える店が多い時期です。</p>'; }
      if (!n) { h += '<p class="c-th-day">読み込んでいます…</p>'; }
      h += '<div class="c-th-bar"><p class="c-th-or">' + (t.ol ? esc(t.ol) + n + u : esc(TH.base.t) + "から近い順") + (r[1] - r[0] < n ? (narrow() ? "・" : "<br>") + (r[0] + 1) + "〜" + r[1] + u + "目（全" + n + u + "）" : "") +
        "</p>" + (narrow() ? "" : '<button type="button" class="c-act c-th-sh" data-act="thshare">' + icon("share") + "共有</button>") + "</div>";
      h += '<ol class="c-th-l">' + TH.row.slice(r[0], r[1]).map(function (x, i) { return thRow(t, x, r[0] + i + 1, j, late); }).join("") + "</ol>";
      if (r[1] - r[0] < n) {
        h += '<div class="c-sb-pk-acts">' + (n <= 28 ? '<button type="button" class="c-sb-pk-nx" data-act="thmore">残り' + (n - r[1]) + u + "も出す</button>" :
          (r[0] ? '<button type="button" class="c-sb-pk-nx" data-act="thpage" data-d="-1">前の' + TH_N + u + "</button>" : "") +
          (r[1] < n ? '<button type="button" class="c-sb-pk-nx" data-act="thpage" data-d="1">次の' + Math.min(TH_N, n - r[1]) + u + "</button>" : "")) + "</div>";
      }
      if (t.ck) { h += '<p class="c-th-ck">「無料」は、' + (t.ct || t.ck.slice(0, 4) + "年" + (+t.ck.slice(5, 7)) + "月" + (+t.ck.slice(8)) + "日") + "に公式の案内で確かめました。変わることがあるので、行く前に各場所の公式ページを見てください。</p>"; }
      else if (!t.al) { h += '<p class="c-th-ck">' + (t.m === "food" ? "営業時間と休みは変わることがあります。行く前に、店の案内で確かめてください。" : "時間・休み・料金は変わることがあります。行く前に、各場所の公式ページを見てください。") + "</p>"; }
      h += '<div class="c-th-end">' + (t.i && n <= 18 ? '<button type="button" class="c-btn" data-act="adopt" data-ids="' + esc(TH.row.map(function (x) { return x.o.id; }).join(",")) + '">' + icon("flag") + n + "か所を自分のコースに入れる</button>" : "") +
        '<button type="button" class="c-btn" data-act="thall">' + icon("target") + "ほかの目的を見る</button></div>";
      showPanel({ type: "theme", k: t.k }, h);
      sheet.scrollTop = top || 0;
    }
    // 目的の行（「目的から探す」と、全部の目的の一覧）
    function thLine(t) {
      var v = t.i ? t.i.map(function (x) { return (TH.pl[x[0]] || {}).n; }).filter(Boolean).slice(0, 2).join("・") + "など" : thAreas(t);
      return '<li><button type="button" class="c-sb-row c-th-t" data-act="th" data-k="' + esc(t.k) + '"><span class="c-sb-ic">' + thPict(t, "c-th-i") + '</span><span class="c-sb-tx"><span class="c-sb-name">' + esc(t.n) + "</span>" +
        '<span class="c-sb-meta">' + esc(t.pl ? t.pl : v) + '</span></span><span class="c-th-c"><b>' + thCount(t) + "</b>" + thUnit(t) + "</span></button></li>";
    }
    function thAll() {
      var j = osuDate(), top = 0;
      function g(lab, f) { var a = TH.list.filter(f); return a.length ? '<p class="c-sb-h c-th-g">' + lab + '<span class="c-sb-n"><b>' + a.length + '</b>件</span></p><ul class="c-sb-rows">' + a.map(thLine).join("") + "</ul>" : ""; }
      showPanel({ type: "themes" }, headHTML(TH_COL, "target", "目的で選ぶ", "目的の一覧（" + TH.list.length + "件）") + '<p class="c-course-t">選ぶと、当てはまる場所だけを地図に出し、番号順の一覧にします。</p>' +
        (SSS.it.length ? '<ul class="c-sb-rows"><li><button type="button" class="c-sb-row c-th-t" data-act="sss"><span class="c-sb-ic"><span class="c-th-i is-sss">' + SSS_B + '</span></span><span class="c-sb-tx"><span class="c-sb-name">知ると暮らしが変わる場所</span><span class="c-sb-meta">都内全体から選んだ、国立国会図書館など</span></span><span class="c-th-c"><b>' + SSS.it.length + "</b>か所</span></button></li></ul>" : "") +
        g("今の時期", function (t) { return t.p && thSeason(t, j); }) + g("出かける", function (t) { return !t.p && t.m === "out"; }) + g("食べる", function (t) { return !t.p && t.m === "food"; }) +
        g("暮らす", function (t) { return !t.p && t.m === "live"; }) + g("ほかの時期", function (t) { return t.p && !thSeason(t, j); }));
      sheet.scrollTop = top;
    }
    // 目的別の地図のパネル：「目的から探す」（選んでいる種類に合う目的を5件と、全部を見るボタン）
    function sbThPaint() {
      var on = {}, a, j, sig;
      if (S.purp !== "stay" || S.ws.length || S.tag || S.hint || !TH.list.length) { sbTh.hidden = true; return; }
      PURP.stay.kinds.forEach(function (k) { if (S.off.indexOf(k[0]) === -1) { on[k[0].slice(2)] = 1; } });
      j = osuDate();
      a = TH.list.filter(function (t) { return t.q.some(function (q) { return on[q]; }) && thSeason(t, j); });
      a = a.filter(function (t) { return t.p; }).concat(a.filter(function (t) { return !t.p; }));
      // 梅・桜・紅葉を選んでいるときは、時期でなくても、その目的を先頭に出す
      if (S.kind) { a = TH.list.filter(function (t) { return t.kd === S.kind; }).concat(a.filter(function (t) { return t.kd !== S.kind; })); }
      sbTh.hidden = !a.length;
      sig = a.map(function (t) { return t.k; }).join(",");
      if (TH.sig === sig) { return; }
      TH.sig = sig;
      sbTh.innerHTML = '<p class="c-sb-h">目的から探す</p><ul class="c-sb-rows">' + a.slice(0, 5).map(thLine).join("") + '</ul><div class="c-sb-pk-acts"><button type="button" class="c-sb-pk-nx" data-act="thall">目的の一覧を見る（' + TH.list.length + "件）</button></div>";
    }
    // ---- SSS：知っているかどうかで、暮らしの質が大きく変わる場所だけの一覧（tools/split/sss.json → pick.json の sss） ----
    // 都内全体から選んだもの。地図のボタン・切り替わるカード・場所の詳しい画面から見られる
    var SSS = { it: [], by: {}, g: [], ck: "", gi: 0, t: { k: "sss", id: "t-sss", n: "知ると暮らしが変わる場所", label: "知ると暮らしが変わる場所", m: "out", ol: "1", all: 1, q: [], i: [], has: {}, mem: [], memN: 0 } };
    var SSS_B = '<span class="c-sss-t">SSS</span>';
    SSS.t.rows = function () { return SSS.it.filter(function (o) { return SSS.t.has[o.id]; }).map(function (o) { return { o: o, w: o.h }; }); };
    function sssTake(j) {
      if (!j || !j.it || !j.it.length) { return; }
      SSS.g = j.g;
      SSS.ck = j.ck;
      SSS.it = j.it.map(function (r) {
        return (SSS.by[r[0]] = { id: r[0], n: r[1], a: r[2], c: r[3], lat: r[4], lng: r[5], cl: r[6] || null, st: r[7], p: r[8] || null, g: r[9], h: r[10], y: r[11], fee: r[12], who: r[13], how: r[14] });
      });
      TH.by.sss = SSS.t;
      sssSet(0);
    }
    // 分類で絞る（0＝全部、1から＝分類の番号）
    function sssSet(g) {
      SSS.gi = g;
      SSS.t.has = {};
      SSS.t.i = SSS.it.filter(function (o) { return !g || o.g === g - 1; }).map(function (o) { SSS.t.has[o.id] = 1; return [o.id, o.h]; });
    }
    function sssDay() { var d = SSS.ck.split("-"); return d[0] + "年" + (+d[1]) + "月" + (+d[2]) + "日"; }
    // 切り替わるカードに入れる1枚。7日以内に出した場所は、ほかにあるかぎり使わない
    function sssPick(j, no, ok) {
      var m = osuMem().s, a = SSS.it.filter(function (o) { return !went[o.id] && (!ok || ok(o)) && !osuClosed(o.cl && o.cl.x ? { x: o.cl.x } : null, j, true); }), b;
      if (!a.length) { return null; }
      b = a.filter(function (o) { return !no[o.id] && !(j.n - m[o.id] < 7); });
      if (b.length) { return b[Math.floor(Math.random() * b.length)]; }
      b = a.filter(function (o) { return !no[o.id]; });
      return (b.length ? b : a).sort(function (x, y) { return (m[x.id] || 0) - (m[y.id] || 0); })[0];
    }
    function sssCard(o) {
      var d = pos ? meters(pos, o) : 1e9;
      return { id: o.id, sss: 1, lat: o.lat, lng: o.lng, p: thPhoto(o), e: false, n: o.n, c: o.c, g: "sss", l: "知ると暮らしが変わる・" + (d <= 2400 ? "徒歩" + walkMin(d) + "分" : o.a), h: o.h, s: o.y };
    }
    // 場所の詳しい画面：選んだ理由・料金・使える人・はじめ方
    function sssPart(it) {
      var o = SSS.by[it.id];
      if (!o) { return ""; }
      function row(a, b) { return b ? "<div><dt>" + a + "</dt><dd>" + esc(b) + "</dd></div>" : ""; }
      return '<section class="c-sss" aria-label="知ると暮らしが変わる場所"><p class="c-sss-h">' + SSS_B + "知ると暮らしが変わる場所</p>" +
        '<p class="c-sss-w">' + esc(o.h) + '</p><p class="c-sss-y">' + esc(o.y) + '</p><dl class="c-sss-d">' + row("料金", o.fee) + row("使える人", o.who) + row("はじめ方", o.how) + "</dl>" +
        '<p class="c-sss-ck">' + sssDay() + "に、公式の案内で確かめました。</p>" +
        (S.hint === "t-sss" ? "" : '<button type="button" class="c-act c-sss-go" data-act="sss">' + icon("list") + "同じランクの" + SSS.it.length + "か所を見る</button>") + "</section>";
    }
    // 一覧のデータを読み終える前に開いていた場所の画面に、SSSの欄を入れる
    function sssFill() {
      var it = selId() && byId[selId()], hd = $(".c-sh-head", sheet), h = it && hd && !$(".c-sss", sheet) ? sssPart(it) : "", su = $(".c-sum:not([hidden])", sheet), dm = $(".c-dm", sheet);
      if (!h) { return; }
      if (su) {
        // スマホ・タブレット版の要点は、作り直す
        if (dm) { dm.parentNode.removeChild(dm); }
        su.insertAdjacentHTML("afterend", smHTML(it));
        su.parentNode.removeChild(su);
        paintFavs();
        cmPaint();
        if (narrow() && PS.snap === "half") { setSnap("half"); }
      } else if (dm) { dm.insertAdjacentHTML("afterbegin", h); }
      else { hd.insertAdjacentHTML("afterend", h); }
    }
    function sssOpen() {
      if (!SSS.it.length) {
        osuLoad();
        toast(OS.d === 3 ? "一覧を読み込めませんでした。ページを開き直してください" : "一覧を読み込んでいます");
        if (OS.d !== 3) { TH.wait = { sss: 1 }; }
        return;
      }
      sssSet(0);
      toStage();
      thOpen("sss");
    }
    function sssPanel(top) {
      var t = SSS.t, j = osuDate(), J = dayAt(Date.now()), n = SSS.it.length, cnt = {}, h;
      SSS.it.forEach(function (o) { cnt[o.g] = (cnt[o.g] || 0) + 1; });
      function pill(i, lab, k) { return '<button type="button" class="c-pill" data-act="sssg" data-g="' + i + '" aria-pressed="' + (SSS.gi === i ? "true" : "false") + '">' + esc(lab) + "<small>" + k + "</small></button>"; }
      h = thHead(headHTML("#8a6400", "star", "東京都の全体から、" + n + "か所だけ", t.n).replace(icon("star"), SSS_B)) +
        '<p class="c-course-t">知っているかどうかで、暮らしの質が大きく変わる場所だけを選びました。</p>' +
        '<div class="c-mmp-tabs c-pills" role="group" aria-label="分類で絞る">' + pill(0, "すべて", n) + SSS.g.map(function (g, i) { return cnt[i] ? pill(i + 1, g, cnt[i]) : ""; }).join("") + "</div>" +
        (narrow() ? "" : '<div class="c-th-bar"><p class="c-th-or">番号は、地図のピンと同じです</p><button type="button" class="c-act c-th-sh" data-act="thshare">' + icon("share") + "共有</button></div>") +
        '<ol class="c-th-l">' + TH.row.map(function (x, i) {
          var o = x.o, it = byId[o.id], p = thPhoto(o), k = CATS[o.c], m = [], v = it ? nowOf(it, J, o.cl, j) : [osuClosed(o.cl, j, false) ? "shut" : "", 0];
          if (o.fee) { m.push(o.fee); }
          if (pos) { var d = meters(pos, o); m.push(d > 2400 ? "現在地から" + fmtDist(d) : "徒歩" + walkMin(d) + "分"); }
          m.push(o.st && /駅/.test(o.st) ? o.st : o.a);
          return '<li><button type="button" class="c-th-r" data-act="select" data-id="' + esc(o.id) + '"><span class="c-th-ph">' + nrPict(it, p, k) + '</span><b class="c-th-no">' + (i + 1) + '</b><span class="c-th-tx"><span class="c-th-nm">' + esc(o.n) +
            '</span><span class="c-th-why is-sss">' + esc(o.h) + '</span><span class="c-th-mt"><span>' + esc(m.join("・")) + "</span>" + nrMark(v) + "</span></span></button></li>";
        }).join("") + "</ol>" +
        '<details class="c-sss-how"><summary>選んだ基準</summary><ol><li>ほかで同じことをすると高くつくか、ほかではできない</li><li>だれでも使える（条件がある場所は、使える人を書いています）</li><li>一度きりでなく、何度も役に立つ</li><li>内容を、公式の案内で確かめられた</li></ol></details>' +
        '<p class="c-th-ck">' + sssDay() + "に、公式の案内で確かめました。時間・休み・料金・条件は変わることがあるので、行く前に各場所の公式ページを見てください。</p>";
      showPanel({ type: "theme", k: "sss" }, h);
      sheet.scrollTop = top || 0;
    }

    // ---- 近くのおすすめ：現在地か、指定した場所（駅・町の名前・郵便番号・場所の名前・地図で選んだ地点）のまわりから、12か所ずつ出す ----
    // 点の高い順に並べる。点＝場所の値打ち（SSS、いまの時期の行事、おすすめの一覧、目的のカード、種類と写真・豆知識の有無）－ 歩く時間 ＋ いまの様子。
    // 同じ種類が続かないように、選ぶたびに同じ種類の点を下げる。中心にした場所の位置は、リンクにも、この端末にも残さない
    var NR = { b: null, min: 20, kind: "all", pg: 0, list: [], n: {}, busy: false, find: false, q: "", sug: [], tk: 0, lay: null, wide: false, far: false, up: false };
    var NR_PER = 12, NR_LAB = { all: "すべて", eat: "食べる", go: "出かける", live: "暮らす" };
    // 種類ごとの点。ここにない種類（美容室・ジムなど）は出さない
    var NR_K = { museum: 30, art: 30, memo: 26, zoo: 32, tower: 34, amuse: 26, garden: 24, town: 20, street: 24, mall: 22, theater: 12, shinise: 26, jinja: 13, tera: 13, church: 9, shiseki: 9,
      park: 16, green: 15, play: 6, library: 23, pool: 20, field: 8, sento: 26, sauna: 20, jidokan: 12, hiroba: 10, hall: 6, shop: 22 };
    // 暗くなったら向かない種類
    var NR_DARK = { garden: 1, jinja: 1, tera: 1, church: 1, shiseki: 1, park: 1, green: 1, play: 1, field: 1, memo: 1 };
    // 月ごとの、暗くなる時刻（分）
    var DARK_AT = [0, 1015, 1045, 1075, 1100, 1125, 1140, 1140, 1115, 1075, 1035, 1000, 990];
    // 理由に使わない説明（「東京都品川区にある博物館」のような種類と区だけのものと、名前の読みがなだけのもの）
    var NR_DULL = /^(東京都?)?([^、。]{1,6}[区市])?([^、。]{0,8})?(にある|の)[^、。]{1,14}$|^[ぁ-ゖァ-ヶー・\s]+$/;
    TH.by.near = { k: "near", id: "t-near", n: "近くのおすすめ", label: "近くのおすすめ", m: "out", near: 1, ol: "1", all: 1, q: [], i: [], has: {}, mem: [], memN: 0, rows: function () { return TH.row; } };
    function nrOn() { return S.hint === "t-near"; }
    // 一覧から離れたとき：中心の印と円を消す
    function nrOff() {
      if (!NR.b) { return; }
      NR.tk++;
      NR.b = null;
      NR.busy = false;
      if (NR.lay) { NR.lay.clearLayers(); }
    }
    function nrOpen() {
      var c;
      if (!map) { return; }
      toStage();
      NR.find = false;
      if (pos) { nrGo({ lat: pos.lat, lng: pos.lng, name: "現在地", me: 1 }); }
      else {
        // ほかの一覧を出していて地図が広く引かれているときは、一覧を開く前の地図の真ん中
        c = (thOn() && TH.ret && TH.ret.m) || seeMid();
        nrGo({ lat: c.lat, lng: c.lng, name: "地図の真ん中", mid: 1 });
      }
      // 位置情報を許可してあるときは、いまの位置を取り直す
      if (geoSt === "granted") { nrMe(true); }
    }
    function nrMe(quiet) {
      if (!navigator.geolocation) { toast("このブラウザでは現在地を取得できません。「場所を指定」から探せます"); return; }
      if (!quiet) { toast("現在地を取得しています"); }
      navigator.geolocation.getCurrentPosition(function (p) {
        var b = NR.b;
        pos = { lat: p.coords.latitude, lng: p.coords.longitude };
        locateMe(true);
        // 開いたときの自動の取り直しでは、地図の真ん中から出しているときか、80m以上動いていたときだけ、選び直す（場所を開いているときや、名前を入れているときは変えない）
        if (nrOn() && (!quiet || (b && S.panel && S.panel.type === "theme" && !NR.find && (b.mid || (b.me && meters(b, pos) > 80))))) { NR.find = false; nrGo({ lat: pos.lat, lng: pos.lng, name: "現在地", me: 1 }); }
      }, function () { if (!quiet) { toast("現在地を取得できませんでした。ブラウザで位置情報の利用を許可するか、「場所を指定」から探してください"); } },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
    }
    // b＝中心にする場所 { lat, lng, name, me, mid, id }
    function nrGo(b) {
      NR.hold = null;
      var tk = ++NR.tk, r = 2700, dy = r / NKY, dx = r / NKX;
      if (!thOn()) { TH.ret = { s: JSON.stringify(stateObj(false)), c: map.getCenter(), z: map.getZoom(), m: seeMid() }; }
      if (S.rings) { setRings(false); }
      S.q = ""; S.ws = []; qIn.value = "";
      S.area = ""; S.town = ""; S.sta = ""; S.tag = ""; S.presets = []; S.hidden = []; S.purp = ""; S.kind = ""; S.off = []; S.cond = "";
      S.hint = "t-near";
      NR.b = b; NR.pg = 0; NR.busy = true; NR.list = []; NR.n = {}; NR.wide = false; NR.far = false;
      TH.row = []; TH.num = {}; TH.pg = 0; TH.all = true; TH.v = null; TH.by.near.has = {};
      TH.base = { p: b, t: b.name };
      apply(false);
      nrDraw();
      nrPanel(0);
      nrFit();
      osuLoad();
      // まわりの区のデータと、おすすめの一覧・豆知識を読み終えてから選ぶ
      function safe(p) { return Promise.resolve(p).then(null, function () { return null; }); }
      Promise.all([new Promise(function (f) { loadCodes(X ? X.files.filter(function (q) { return boxHit(q[3], b.lat - dy, b.lng - dx, b.lat + dy, b.lng + dx); }).map(function (q) { return q[0]; }) : [], f); }),
        nrPicks(), safe(mmLoad()), safe(kkMore())]).then(function () {
        if (tk !== NR.tk || !nrOn()) { return; }
        NR.busy = false;
        nrCalc();
        nrShow(true);
      });
    }
    function nrPicks() {
      return new Promise(function (f) {
        var n = 0, t;
        if (OS.d === 2 || OS.d === 3) { f(); return; }
        t = setInterval(function () { if (OS.d === 2 || OS.d === 3 || ++n > 60) { clearInterval(t); f(); } }, 120);
      });
    }
    // 理由の書ける場所：SSS、いまの時期の行事と見頃、おすすめの一覧、目的のカード。id → { w: 理由, q: 点, cl: 休みの日の決まり, nt: 勧める時刻の終わり, h: 出す時刻 }
    function nrKnow(j) {
      var K = {};
      function put(id, w, q, o) { var x = K[id]; if (!x) { K[id] = { w: w, q: q, cl: o ? o.cl : null }; } else { if (q > x.q) { x.w = w; x.q = q; } if (!x.cl && o) { x.cl = o.cl; } } }
      OS.it.forEach(function (o) {
        if (o.h) { put(o.id, o.h, o.f & 1 ? 58 : 44, o); }
        o.ev.forEach(function (e) { var w = osuWhen(e, j); if (w) { put(o.id, e.l + "：" + e.h, 64 - Math.min(24, Math.max(0, w.d)), o); } });
      });
      TH.list.forEach(function (t) {
        if (!t.i || !thSeason(t, j) || (t.of && thIn(t.of, j.md))) { return; }
        t.i.forEach(function (x) { if (x[1] && TH.pl[x[0]]) { put(x[0], x[1], t.p ? 48 : 40, TH.pl[x[0]]); } });
      });
      // SSS：だれでも訪ねて使える場所は上に、窓口（働く・困ったとき・住む）と、使える人が限られる場所は中ほどに出す
      SSS.it.forEach(function (o) { put(o.id, o.h, /^(働く|困った|住む)/.test(SSS.g[o.g] || "") || (o.who && !/だれでも|歳から|高校生から|中学生以下/.test(o.who)) ? 58 : 84, o); K[o.id].w = o.h; K[o.id].sss = 1; });
      return K;
    }
    function nrKind(it) { return isFd(it) ? "f:" + foodKind(it) : isOk(it) ? outKind(it) : liveKind(it); }
    // w＝理由（あると点を上げ、ないと下げる。寺社と史跡は、理由のないものが多いので、大きく下げる）
    function nrQ(it, k, w) {
      var q = NR_K[k] || 0, t = tierOf(it);
      if (!q) { return 0; }
      return q + (t === 1 ? 20 : t === 3 && k !== "shop" ? -8 : 0) + (it.wp ? 6 : 0) + (KKM && KKM[it.id] && KKM[it.id].p ? 5 : 0) + (w ? 6 : /^(jinja|tera|church|shiseki|town)$/.test(k) ? -14 : -4);
    }
    // 理由：豆知識 → 説明の1文目 → 使える設備
    function nrWhy(it, k) {
      var m = MM && MM.items[it.id], w = "", f, a;
      if (m && m.mm) { m.mm.some(function (t) { if (t.length >= 10 && t.length <= 64 && !/時点|休館|めぐりの一つ/.test(t)) { w = t.replace(/。$/, ""); } return !!w; }); }
      if (w) { return w; }
      f = (it.lead || "").split("。")[0].replace(/（[^）]*）/g, "");
      if (f.length >= 8 && !NR_DULL.test(f)) { return f; }
      if (k !== "library" && k !== "jinja" && k !== "tera" && it.has("料金:無料") && NR_K[k] > 14) { return "無料で入れる" + (KLAB[(isOk(it) ? "o:" : "l:") + k] || "場所"); }
      if (k === "library") {
        a = [["学習・PC:Wi-Fi", "Wi-Fi"], ["学習・PC:電源", "電源"], ["学習・PC:持ち込みPC席", "パソコンの席"], ["学習・PC:学習席・自習スペース", "学習の席"]].filter(function (x) { return it.has(x[0]); }).map(function (x) { return x[1]; });
        return a.length ? a.join("・") + "がある図書館" : "";
      }
      return "";
    }
    function nrCalc() {
      var b = NR.b, j = osuDate(), J = dayAt(Date.now()), K = nrKnow(j), dark = J.min > DARK_AT[J.mo] - 10 || J.min < 330, all = [], seen = {}, food = {}, mins, use;
      osuFood(j).forEach(function (o) { food[o.id] = o; });
      pins.forEach(function (it) {
        var m = meters(b, it), k, x, q, g, s, nm, w, f, v, base;
        if (m > (NR.far ? 12000 : 2480) || it.id === b.id || it.approx || twinShown(it) || it.listOnly) { return; }
        s = statusOf(it);
        if (s && (s[1] === "is-closed" || s[1] === "is-old")) { return; }
        k = nrKind(it);
        x = K[it.id];
        if (isFd(it)) {
          f = food[it.id];
          if (!f) { return; }
          q = 27 + f.why[0][2] * 0.8 + (it.oh ? 3 : 0); w = f.why[0][0] + f.fn; g = "eat";
        } else {
          // 児童館・ホール・遊び場のように、使う人が限られる種類は、一覧にある場所でも点を少し下げる
          w = x ? x.w : nrWhy(it, k);
          q = Math.max(x ? x.q - (x.q < 58 ? Math.max(0, 24 - (NR_K[k] || 0)) * 0.6 : 0) : 0, nrQ(it, k, w));
          if (q < 5) { return; }
          g = k === "shinise" && !/いせ辰/.test(it.name) ? "eat" : isOk(it) ? "go" : "live";
        }
        base = q;
        nm = it.name.replace(/（[^）]*）|\s/g, "");
        if (seen[nm]) { return; }
        seen[nm] = 1;
        s = nowOf(it, J, x ? x.cl : null, j);
        v = s[0];
        if (dark && !isFd(it) && (NR_DARK[k] || k === "town") && !(it.has("時間・天候:夜21時以降も開いている") || it.has("時間・天候:24時間")) && (v === "" || v === "any" || v === "open")) { s = [v === "" || v === "any" ? "dark" : "done", 0]; }
        else if (v === "open" && J.min >= 1020) { s = ["done", 0]; }
        v = s[0];
        q += { now: 6, open: 3, any: 3, soon: 1, maybe: -12, done: -30, dark: -24, shut: -60 }[v] || 0;
        if (inSeason(it)) { q += 4; }
        if (went[it.id]) { q -= 40; }
        all.push({ o: { id: it.id, n: it.name, a: it.area, c: it.cat, lat: it.lat, lng: it.lng, it: it }, w: w || "", k: k.slice(0, 2) === "f:" ? "f" : k === "tera" ? "jinja" : k, kd: k, g: g, q0: base, v: q - m / 80 * 1.2, m: m, s: s, sss: !!(x && x.sss) });
      });
      // 選んだ時間の範囲に少ないときは、30分まで広げる。それでもないときは、いちばん近い所から出す
      function within(n, th) { return all.filter(function (x) { return x.m <= n * 80 && x.q0 >= th; }); }
      mins = NR.min;
      use = within(mins, 16);
      NR.wide = false;
      if (use.length < 8 && mins === 20 && !NR.keep) { if (within(30, 16).length > use.length) { mins = 30; NR.wide = true; use = within(30, 16); } }
      if (use.length < 5) { use = within(mins, 5); }
      if (NR.far) { use = all.filter(function (x) { return x.q0 >= 14; }).sort(function (x, y) { return x.m - y.m; }).slice(0, NR_PER); }
      NR.use = mins;
      NR.n = { all: use.length, eat: 0, go: 0, live: 0 };
      use.forEach(function (x) { NR.n[x.g]++; });
      if (NR.kind !== "all" && !NR.n[NR.kind] && !NR.pick) { NR.kind = "all"; }
      use = NR.kind === "all" ? use : use.filter(function (x) { return x.g === NR.kind; });
      if (NR.far) { NR.list = use; }
      else {
        NR.list = [];
        while (use.length && NR.list.length < NR_PER * 6) {
          var c = {}, g = {}, i, n, bi, bv, v;
          for (n = 0; n < NR_PER && use.length; n++) {
            bi = 0; bv = -1e9;
            for (i = 0; i < use.length; i++) {
              v = use[i].v - (use[i].k === "f" ? 0 : 8) * (c[use[i].k] || 0) - (use[i].k === "f" ? 7 : 0) * (c[use[i].kd] || 0) - (NR.kind === "all" ? 4 : 0) * (g[use[i].g] || 0);
              if (v > bv) { bv = v; bi = i; }
            }
            v = use.splice(bi, 1)[0];
            c[v.k] = (c[v.k] || 0) + 1;
            if (v.kd !== v.k) { c[v.kd] = (c[v.kd] || 0) + 1; }
            g[v.g] = (g[v.g] || 0) + 1;
            NR.list.push(v);
          }
        }
      }
      if (NR.n.all < 3 && !NR.far && !NR.keep) { NR.far = true; nrFar(); }
    }
    // 30分の範囲にほとんどないとき（多摩地区など）：もう少し広い範囲の区のデータを読み、近い順に出す
    function nrFar() {
      var tk = NR.tk, b = NR.b, dy = 9000 / NKY, dx = 9000 / NKX;
      NR.busy = true;
      loadCodes(X ? X.files.filter(function (q) { return boxHit(q[3], b.lat - dy, b.lng - dx, b.lat + dy, b.lng + dx); }).map(function (q) { return q[0]; }) : [], function () {
        if (tk !== NR.tk || !nrOn()) { return; }
        NR.busy = false;
        nrCalc();
        nrShow(true);
      });
    }
    // 今のページの12か所を、番号つきのピンにする
    function nrShow(fit) {
      if (NR.busy) { nrPaint(); return; }
      TH.row = NR.list.slice(NR.pg * NR_PER, (NR.pg + 1) * NR_PER);
      TH.by.near.has = {};
      TH.row.forEach(function (x) { TH.by.near.has[x.o.id] = 1; });
      thNums();
      apply(false);
      nrDraw();
      if (S.panel && S.panel.type === "theme") { nrPaint(); }
      if (fit) { nrFit(); }
    }
    function nrFit() {
      var h = NR.hold;
      NR.hold = null;
      if (h) { map.setView(h.c, h.z, { animate: false }); return; } // 「？」の案内のあと：見ていた地図の位置のまま
      var b = NR.b, pd = mapPad(), pts = TH.row.map(function (x) { return [x.o.lat, x.o.lng]; }).concat([[b.lat, b.lng]]);
      if (pts.length === 1) { viewPoint(b.lat, b.lng, 14); return; }
      map.fitBounds(pts, { paddingTopLeft: [pd.l, pd.t + 14], paddingBottomRight: [pd.r, pd.b], maxZoom: 16 });
    }
    // 中心の印と、歩ける範囲の円
    function nrDraw() {
      var b = NR.b;
      if (!b || !map) { return; }
      if (!NR.lay) { NR.lay = L.layerGroup().addTo(map); }
      NR.lay.clearLayers();
      if (!NR.far) { L.circle([b.lat, b.lng], { radius: (NR.busy ? NR.min : NR.use) * 80, color: "#e39b00", weight: 2.5, dashArray: "6 7", fillColor: "#f0aa00", fillOpacity: 0.05, interactive: false }).addTo(NR.lay); }
      if (!b.me) { L.marker([b.lat, b.lng], { icon: L.divIcon({ className: "c-rtpt is-nr", html: "<span>ここから</span>", iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: 3500 }).addTo(NR.lay); }
    }

    function nrPict(it, p, k) {
      return p ? '<img src="' + esc(kkThumb(p, 120)) + '" alt="" width="56" height="56" loading="lazy" decoding="async" title="' + esc("写真：" + p[4] + "（" + p[5] + "）／Wikimedia Commons") + '"' +
        (p[7] ? ' data-fb="' + esc(kkThumb(p, p[7], "thumb")) + '"' : "") + ">" : it ? sbIcon(it) : k ? '<span class="c-sb-dot" style="--c:' + k.color + '">' + icon(k.icon) + "</span>" : "";
    }
    function nrHM(m) { m = Math.round(m) % 1440; return Math.floor(m / 60) + ":" + pad(m % 60); }
    // いまの様子の印
    function nrMark(v) {
      if (v[2]) { return ""; }
      var t = v[0] === "now" ? (newYear() ? "ふだんなら" : "") + "開いている" + (v[1] ? "・" + (v[1] >= 1440 ? "翌" : "") + nrHM(v[1]) + "まで" : "") : v[0] === "soon" ? nrHM(v[1]) + "から" : v[0] === "done" ? "今日はもう終わり" : v[0] === "shut" ? "今日は休み" :
        v[0] === "maybe" ? "今日は休みかもしれません" : v[0] === "open" ? "今日は開く日" : "";
      return t ? '<span class="c-sb-open' + (v[0] === "now" || v[0] === "open" ? " is-on" : "") + '">' + t + "</span>" : "";
    }
    function nrRow(x, i) {
      var o = x.o, it = o.it, m = [x.m > 3200 ? fmtDist(x.m) : "徒歩" + walkMin(x.m) + "分", sbKind(it)];
      return '<li><button type="button" class="c-th-r" data-act="select" data-id="' + esc(o.id) + '"><span class="c-th-ph">' + nrPict(it, thPhoto(o), CATS[o.c]) + '</span><b class="c-th-no">' + (i + 1) + '</b><span class="c-th-tx"><span class="c-th-nm">' +
        (x.sss ? SSS_B + " " : "") + esc(o.n) + '</span><span class="c-th-why is-2">' + esc(x.w || (it.addr || it.area + it.town)) + '</span><span class="c-th-mt"><span>' + esc(m.join("・")) + "</span>" + (went[o.id] ? '<span class="c-sb-open">行った</span>' : "") + nrMark(x.s) + "</span></span></button></li>";
    }
    function nrForm() {
      var b = NR.b || {}, un = !b.me && !b.id && !b.set;
      return '<div class="c-nr-b" role="group" aria-label="どこのまわりから探すか"><button type="button" class="c-nr-bt' + (un && !NR.find ? " is-ask" : "") + '" data-act="nrme" aria-pressed="' + (b.me ? "true" : "false") + '">' + icon("locate") + "現在地</button>" +
        '<button type="button" class="c-nr-bt" data-act="nrfind" aria-expanded="' + (NR.find ? "true" : "false") + '" aria-controls="itbM-nr-f">' + icon("search") + "<span>場所を<wbr>指定</span></button>" +
        '<button type="button" class="c-nr-bt" data-act="nrmap">' + icon("pin") + "<span>地図で<wbr>選ぶ</span></button></div>" +
        '<div class="c-nr-f" id="itbM-nr-f"' + (NR.find ? "" : " hidden") + '><input type="text" class="c-nr-q" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="中心にする場所" placeholder="駅・町の名前・郵便番号・場所の名前" value="' + esc(NR.q) + '">' +
        '<ul class="c-rt-sug c-nr-sug"></ul></div>';
    }
    function nrRes() {
      var b = NR.b, h, nm = "<b>" + esc(b.name) + "</b>", n = NR.list.length, pg = Math.ceil(n / NR_PER);
      function pill(act, v, lab, on, off) { return '<button type="button" class="c-pill" data-act="' + act + '" data-v="' + v + '" aria-pressed="' + (on ? "true" : "false") + '"' + (off ? " disabled" : "") + ">" + lab + "</button>"; }
      if (NR.busy) { return '<p class="c-nr-at" role="status">' + nm + "のまわりから、おすすめを選んでいます…</p>"; }
      h = NR.far ? '<p class="c-nr-at" role="status">' + nm + "の近くには、載せている場所が少ないので、近い順に出しています。この地図は、23区が中心です。</p>" :
        '<div class="c-nr-at"><span>' + nm + 'から</span><label class="c-nr-m"><select class="c-nr-min" aria-label="歩く時間">' + [10, 20, 30].map(function (m) { return '<option value="' + m + '"' + (NR.use === m ? " selected" : "") + ">徒歩" + m + "分</option>"; }).join("") +
        '</select>' + icon("chevron") + '</label><span role="status">まで・' + NR.n[NR.kind] + "か所</span></div>";
      if (NR.wide) { h += '<p class="c-nr-nt">徒歩20分の範囲には少ないので、30分まで広げています。</p>'; }
      if (!NR.far) {
        h += '<div class="c-mmp-tabs c-pills" role="group" aria-label="種類">' + ["all", "eat", "go", "live"].map(function (k) { return pill("nrk", k, NR_LAB[k] + "<small>" + NR.n[k] + "</small>", NR.kind === k, k !== "all" && k !== "eat" && !NR.n[k]); }).join("") + "</div>";
      }
      if (n) { h += '<ol class="c-th-l">' + TH.row.map(nrRow).join("") + "</ol>"; }
      else if (NR.far) { h = '<p class="c-nr-at" role="status">' + nm + "の近くには、載せている場所がありません。</p><p class=\"c-nr-nt\">この地図は、東京23区と、板橋区の周りの場所を載せています。「場所を指定」で、東京の駅や町を選んでください。</p>"; }
      else { h += '<p class="c-nr-nt">' + (NR.kind === "eat" ? "飲食店は、板橋区とその周りだけを載せています。この範囲には、おすすめできる店がありません。" : "この範囲には、おすすめできる場所がありません。歩く時間を延ばすか、別の場所を指定してください。") + "</p>"; }
      if (pg > 1) { h += '<button type="button" class="c-btn c-nr-nx" data-act="nrnext">' + icon("near") + (NR.pg + 1 < pg ? "ほかのおすすめを見る（あと" + (n - (NR.pg + 1) * NR_PER) + "か所）" : "最初の12か所に戻る") + "</button>"; }
      h += '<p class="c-th-ck">' + (NR.kind !== "eat" && !NR.n.eat ? "飲食店は、板橋区とその周りだけを載せています。" : "") + "歩く時間は、直線距離から出した目安です。開いているかどうかは、載せている時間と休みから判定しています。変わることがあるので、行く前に公式の案内で確かめてください。</p>";
      return h;
    }
    function nrPanel(top) {
      showPanel({ type: "theme", k: "near" }, headHTML("#c2410c", "near", "現在地か、選んだ場所から", "近くのおすすめ") + '<div class="c-nr">' + nrForm() + '<div class="c-nr-r">' + nrRes() + "</div></div>");
      sheet.scrollTop = top || 0;
      if (NR.find) { nrSug(); }
    }
    // 結果だけを描き直す（入力欄は、そのまま）
    function nrPaint() {
      var r = $(".c-nr-r", sheet), f = $(".c-nr", sheet), d, bt, ix = -1;
      if (!r || !f) { nrPanel(0); return; }
      if (r.contains(document.activeElement)) { ix = $$("button", r).indexOf(document.activeElement); }
      r.innerHTML = nrRes();
      if (ix >= 0 && ix < 7) { bt = $$("button", r)[ix]; if (bt) { try { bt.focus({ preventScroll: true }); } catch (e) {} } }
      d = $(".c-nr-b", f);
      if (d) { d.outerHTML = nrForm().split('<div class="c-nr-f"')[0]; }
    }

    // ---- 中心にする場所を、名前や郵便番号で探す ----
    // 町の名前（zip.json の町の一覧）。「大山町12-3」のように番地が付いていても、町までで探す
    function townFind(q) {
      var w = norm(q).replace(/^東京都/, "").replace(/([0-9]|[一二三四五六七八九十]+丁目).*$/, ""), out = [], c = map.getCenter();
      if (!ZIP || w.length < 2) { return out; }
      if (!ZIP.T) {
        ZIP.T = [];
        ZIP.Z.forEach(function (z) { if (!ZIP.T[z[1]]) { var n = ZIP.A[z[1]]; ZIP.T[z[1]] = { n: n, k: norm(n), t: norm(n.replace(/^.*?[区市町村]/, "")), lat: z[2] / 1e5, lng: z[3] / 1e5 }; } });
        ZIP.T = ZIP.T.filter(Boolean);
      }
      ZIP.T.forEach(function (t) {
        if (t.k.indexOf(w) < 0) { return; }
        out.push({ t: t, sc: (t.t === w || t.k === w ? 0.2 : t.t.indexOf(w) === 0 || t.k.indexOf(w) === 0 ? 2 : 5) + (/県/.test(t.n) ? 4 : 0) + Math.min(1, meters(c, t) / 40000) }); // 同じ名前の町は、いまの地図に近い方を先に
      });
      return out.sort(function (a, b) { return a.sc - b.sc; }).slice(0, 6);
    }
    function nrSug() {
      var ul = $(".c-nr-sug", sheet), zq, wait = false;
      if (!ul) { return; }
      function again() { if (nrOn() && NR.find && NR.q) { nrSug(); } }
      if (!NR.q.trim()) { NR.sug = []; ul.innerHTML = ""; return; }
      if (X && !RT_IX) { qIndex().then(function (Q) { if (Q.q.length && !RT_IX) { RT_IX = Q.q; again(); } }); }
      if (!ZIP) { wait = true; zipLoad().then(again, function () {}); }
      zq = zipQ(NR.q);
      if (zq) { NR.sug = ZIP ? zipFind(zq) : []; }
      else {
        if (!NET && !NR.nf) { wait = true; netLoad().then(again, function () { NR.nf = 1; again(); }); }
        // 「大山駅」「とうきょうえき」のように、駅まで入れたときは、駅を外した名前で鉄道の駅を探して、先に出す
        var ents = NET ? NET.ents : [], q2 = NR.q.trim().replace(/(駅|えき|エキ)$/, ""), st = rtFind(NR.q, ents), has = {};
        if (q2 && q2 !== NR.q.trim()) {
          st = rtFind(q2, ents.filter(function (e) { return e.rail; })).filter(function (x) { return x.e; }).map(function (x) { return { e: x.e, sc: x.sc - 3 }; }).concat(st);
          st = st.filter(function (x) { var k = x.e ? x.e.title + x.e.sub : ""; if (!k) { return true; } if (has[k]) { return false; } has[k] = 1; return true; });
        }
        NR.sug = st.concat(townFind(NR.q)).sort(function (a, b) { return a.sc - b.sc; }).slice(0, 12);
      }
      ul.innerHTML = NR.sug.map(function (x, i) {
        var t = x.z ? "〒" + x.z.code : x.t ? x.t.n : x.e ? x.e.title : x.it ? x.it.name : x.ix[2], s = x.z ? x.z.name : x.t ? "町" : x.e ? x.e.sub : x.it ? CATS[x.it.cat].short + "（地図の場所）" : AREAS[x.ix[1]] + "（地図の場所）";
        return '<li><button type="button" data-act="nrset" data-i="' + i + '">' + icon(x.z ? "zip" : x.t ? "home" : x.e ? (x.e.rail ? "rail" : "bus") : "pin") + '<span class="c-rt-sugt"><b>' + esc(t) + "</b><small>" + esc(s) + "</small></span></button></li>";
      }).join("") + (wait ? '<li class="c-rt-sugmsg">駅と町の一覧を読み込んでいます</li>' : NR.sug.length ? "" : '<li class="c-rt-sugmsg">' + (/^[ぁ-ゖー\s]+$/.test(NR.q) ? "漢字で入れると見つかります。" : "見つかりませんでした。駅名・町の名前・場所の名前は、一部だけでも探せます。") + "</li>");
    }
    function nrSet(x) {
      if (!x) { return; }
      function go(p) {
        NR.find = false; NR.q = "";
        if (document.activeElement && sheet.contains(document.activeElement)) { document.activeElement.blur(); }
        if (NR.up && narrow()) { setSnap("half"); }
        NR.up = false;
        p.set = 1;
        nrGo(p);
      }
      if (x.z) { go({ lat: x.z.lat, lng: x.z.lng, name: x.z.name }); }
      else if (x.t) { go({ lat: x.t.lat, lng: x.t.lng, name: x.t.n }); }
      else if (x.e) { go({ lat: x.e.lat, lng: x.e.lng, name: x.e.title }); }
      else if (x.it) { go({ lat: x.it.lat, lng: x.it.lng, name: x.it.name, id: x.it.id }); }
      else {
        ensureIds([x.ix[0]], function () {
          var it = byId[x.ix[0]];
          if (!nrOn()) { return; }
          if (it && it.lat !== null) { go({ lat: it.lat, lng: it.lng, name: it.name, id: it.id }); } else { toast("「" + x.ix[2] + "」の位置を読み込めませんでした"); }
        });
      }
    }
    function nrClick(act, b) {
      var it, q;
      if (act === "nr") { if (nrOn() && S.panel && S.panel.type === "theme") { panelX(); } else { nrOpen(); } }
      else if (act === "nrhere") {
        it = byId[b.getAttribute("data-id")];
        if (it && it.pin) { toStage(); NR.find = false; nrGo({ lat: it.lat, lng: it.lng, name: it.name, id: it.id }); }
      }
      else if (!nrOn()) { return; }
      else if (act === "nrme") { nrMe(); }
      else if (act === "nrfind") {
        NR.find = !NR.find;
        NR.q = "";
        nrPanel(0);
        q = $(".c-nr-q", sheet);
        if (NR.find && q) { try { q.focus({ preventScroll: true }); } catch (e) {} }
      }
      else if (act === "nrmap") { rtPickStart("near"); }
      else if (act === "nrset") { nrSet(NR.sug[Number(b.getAttribute("data-i"))]); }
      else if (act === "nrk") { NR.kind = b.getAttribute("data-v"); NR.pick = 1; NR.pg = 0; nrCalc(); nrShow(true); }
      else if (act === "nrnext") { NR.pg = (NR.pg + 1) * NR_PER < NR.list.length ? NR.pg + 1 : 0; nrShow(true); sheet.scrollTop = 0; }
    }
    // 名前を入れるとき：スマホはパネルを上まで広げて、キーボードに隠れないようにする
    root.addEventListener("focusin", function (e) {
      var t = e.target;
      if (t && t.classList && t.classList.contains("c-nr-q") && narrow() && PS.snap !== "full") { NR.up = true; setSnap("full"); }
    });
    root.addEventListener("input", function (e) {
      var t = e.target;
      if (t && t.classList && t.classList.contains("c-nr-q")) { NR.q = t.value; nrSug(); }
    });
    root.addEventListener("change", function (e) {
      var t = e.target, q;
      if (!t || !t.classList || !t.classList.contains("c-nr-min") || !nrOn()) { return; }
      NR.min = Number(t.value) || 20;
      NR.keep = 1;
      NR.pg = 0;
      nrCalc();
      nrShow(true);
      q = $(".c-nr-min", sheet);
      if (q) { try { q.focus({ preventScroll: true }); } catch (x) {} }
    });
    root.addEventListener("keydown", function (e) {
      var t = e.target;
      if (e.key === "Enter" && !isIme(e) && t && t.classList && t.classList.contains("c-nr-q")) { e.preventDefault(); nrSet(NR.sug[0]); }
    });
    // ---- スマホ・タブレット版の最初の画面：いま見ている所から近い3件 ----
    // 中心は、現在地か、地図の真ん中。近い順に3件ずつ、3回分（9件）まで出し、あとは「歩いて10分」の一覧へ送る。3件は番号つきのピン、ほかの場所は薄い点にする。
    // 閉まっているとわかる場所と、歩いて行く店ではない所（配食・仕出し・出前専門）は外す。暮らす・出かける・目的別は、1回の3件で同じ種類が重ならないようにする。
    // 地図を指で動かすと、真ん中から近い3件に変わる。中心にした場所の位置は、リンクにも、この端末にも残さない
    var HD = { on: false, keep: false, b: null, key: "", pg: 0, list: [], num: null, n10: 0, sig: "", mv: false, t0: 0, ret: null, mk: null, dock: null, more: 0, r: 900, bad: {}, w: false, want: false };
    var HD_PER = 3, HD_PAGES = 3, HD_10 = 800, HD_WAIT = 9000, HD_NG = { "112-7": 1, "112-8": 1, "112-9": 1 };
    var HD_T = { food: ["近くの店", "現在地から近い店"], live: ["近くの施設", "現在地から近い施設"], out: ["近くのお出かけ先", "現在地から近いお出かけ先"], stay: ["近くで過ごせる場所", "現在地の近くで過ごせる場所"] };
    // 種類や条件で絞っているときも、絞った中の近い3件を出す（検索・区や町・タグ・目的の一覧のときは出さない）
    function hdOn() { return isHand() && !!map && !!S.purp && !allOn() && (!T || !!T.hp) && !(S.ws.length || S.area || S.town || S.sta || S.tag || S.hint); }
    // 地図の見えている部分の真ん中
    function hdMid() {
      var pd = mapPad(), c = map.containerPointToLatLng([(pd.l + stage.clientWidth - pd.r) / 2, (pd.t + stage.clientHeight - pd.b) / 2]);
      return { lat: c.lat, lng: c.lng };
    }
    // 開いたときの中心：板橋区で、店がいちばん多い駅のまわり（駅から300mまでの店の真ん中）
    function hdBase() {
      var c = {}, m = "", k;
      pins.forEach(function (it) {
        if (!isFd(it) || !it.st || it.area !== "板橋区") { return; }
        var o = c[it.st[0]] || (c[it.st[0]] = { n: 0, a: 0, lat: 0, lng: 0 });
        o.n++;
        if (it.st[1] <= 300) { o.a++; o.lat += it.lat; o.lng += it.lng; }
      });
      for (k in c) { if (c[k].a && (!m || c[k].n > c[m].n)) { m = k; } }
      return m ? { lat: c[m].lat / c[m].a, lng: c[m].lng / c[m].a, st: 1 } : hdMid();
    }
    // 場所の種類。いくつにも当てはまるときは、隠していない種類を先に使う（隠した種類の名前を、札に出さない）
    function hdKind(it, p) {
      var a = p.kinds.filter(function (k) { return kindMatch(it, k[0]); });
      return a.filter(function (k) { return S.off.indexOf(k[0]) === -1; })[0] || a[0] || ["", ""];
    }
    function hdCalc() {
      var b = HD.b, p = curPurp(), fd = p.key === "food", j = osuDate(), J = dayAt(Date.now()), K = OS.d === 2 ? nrKnow(j) : {}, all = [], top, g, ks, got, ps, i, x, a;
      nowInfo();
      HD.n10 = 0;
      pins.forEach(function (it) {
        var m, s;
        if (!visSet[it.id] || it.listOnly || twinShown(it)) { return; }
        m = meters(b, it);
        if (m > 15000) { return; }
        s = statusOf(it);
        if (s && (s[1] === "is-closed" || s[1] === "is-old")) { return; }
        if (m <= HD_10) { HD.n10++; }
        if (it.approx || (fd && HD_NG[it.sub])) { return; }
        all.push({ it: it, m: m });
      });
      all.sort(function (c, d) { return c.m - d.m; });
      // 店のほかは、主な場所から選ぶ（歩いて20分に3件ないときは、小さな場所も入れる）
      if (!fd) {
        top = all.filter(function (c) { return tierOf(c.it) < 3; });
        if (top.length >= HD_PER && top[HD_PER - 1].m <= 1600) { all = top; }
      }
      HD.list = [];
      for (g = 0; g < HD_PAGES; g++) {
        ks = {}; got = []; a = 0;
        for (ps = fd ? 1 : 0; ps < 2 && got.length < HD_PER; ps++) {
          for (i = 0; i < all.length && got.length < HD_PER; i++) {
            x = all[i];
            if (x.u) { continue; }
            if (!x.k) { x.k = fd ? ["f", ""] : hdKind(x.it, p); }
            if (!ps && (ks[x.k[0]] || x.m > 1600)) { continue; }
            x.kn = K[x.it.id];
            x.w = isFd(x.it) ? "" : x.kn ? x.kn.w : nrWhy(x.it, nrKind(x.it));
            x.s = nowOf(x.it, J, x.kn ? x.kn.cl : null, j);
            x.u = 1;
            // 出かける：理由の書けない寺社や史跡、使う人が限られる場所は外す
            if (p.key === "out" && !x.kn && nrQ(x.it, nrKind(x.it), x.w) < (x.w ? 8 : 14)) { continue; }
            if (x.s[0] === "shut" || x.s[0] === "done" || (x.it.oh && !openNow(x.it))) { continue; }
            ks[x.k[0]] = 1;
            got.push(x);
          }
        }
        got.sort(function (c, d) { return c.m - d.m; });
        HD.list = HD.list.concat(got);
      }
    }
    // 1行の中身：種類・いまの様子・理由
    function hdMeta(x) {
      var it = x.it, p = curPurp(), a = [], t = x.s[1] ? (x.s[1] >= 1440 ? "翌" : "") + nrHM(x.s[1]) : "";
      if (isFd(it)) {
        a.push(esc(p.key === "stay" && x.k[1] ? x.k[1] : sbKind(it)));
        if (it.oh) {
          a.push('<em class="is-on">' + (newYear() ? "ふだんなら" : "") + (t ? t + "まで" : "") + "営業中</em>");
          p.conds.forEach(function (k) { if (a.length < 3 && PRESET[k] && k !== "deal" && PRESET[k].test(it)) { a.push(esc(PRESET[k].label)); } });
        } else { a.push("営業時間は店に確認"); }
        return a.join("・");
      }
      if (x.s[2]) { }
      else if (x.s[0] === "now") { a.push('<em class="is-on">' + (newYear() ? "ふだんなら" : "") + (t ? t + "まで" : "開いている") + "</em>"); }
      else if (x.s[0] === "soon") { a.push("<em>" + t + "から</em>"); }
      a.push(esc(p.key === "stay" && x.k[1] ? x.k[1] : sbKind(it)));
      if (x.w) { a.push(esc(x.w)); }
      return a.join("・");
    }
    // 見出し：[地図の真ん中から, 現在地から]。種類を1つだけ出しているときは、種類の名前にする
    function hdTitle() {
      var p = curPurp(), k = S.kind || kindSolo(p), n = k ? kindName(k) : "";
      if (!n) { return HD_T[p.key] || ["近くの場所", "現在地から近い場所"]; }
      if (p.key === "stay" && /^q:(study|rain|kids|season|walk|night)$/.test(k)) { return ["近くで" + n, "現在地の近くで" + n]; }
      return ["近くの" + n, "現在地から近い" + n];
    }
    function hdPage() { return HD.list.slice(HD.pg * HD_PER, (HD.pg + 1) * HD_PER); }
    function hdRow(x, i) {
      var it = x.it;
      return '<li><button type="button" class="c-hd-r" data-act="select" data-id="' + esc(it.id) + '"><span class="c-hd-ic">' + sbIcon(it) + '<b class="c-hd-no">' + (HD.pg * HD_PER + i + 1) + "</b></span>" +
        '<span class="c-hd-tx"><span class="c-hd-nm">' + esc(it.name) + '</span><span class="c-hd-mt">' + hdMeta(x) + '</span></span><span class="c-hd-d">' + (x.m > 3200 ? "<b>" + esc(fmtDist(x.m)) + "</b>" : "徒歩<b>" + walkMin(x.m) + "</b>分") + "</span></button></li>";
    }
    function hdNums(two) {
      HD.num = {};
      (HD.w ? [] : hdPage()).forEach(function (x, i) { if (!two || i < HD_PER - 1) { HD.num[x.it.id] = HD.pg * HD_PER + i + 1; } });
      if (pinLayer) { pinLayer.redraw(); }
    }
    function hdPaint() {
      var p = curPurp(), u = p.unit || "か所", a = hdPage(), n = HD.list.length, from = HD.pg * HD_PER + 1, more = n > (HD.pg + 1) * HD_PER, st = a[0] && HD.list[0].m < 1500 && HD.list[0].it.st, again = !!HD.dock, t = hdTitle(), pz = S.presets[0] && PRESET[S.presets[0]], f = document.activeElement, fk = f && sbHd.contains(f) ? f.getAttribute("data-act") : "";
      if (again) { osuHide(); }
      function btn(act, lab, cls) { return '<button type="button" class="c-hd-b' + (cls || "") + '" data-act="' + act + '">' + lab + "</button>"; }
      st = st ? String(st[0]).replace(/駅$/, "") + "駅" : "";
      st = pz ? pz.label + (st ? "・" + st : "") : st + (st && st.length < 6 ? "のまわり" : "");
      sbHd.innerHTML = '<div class="c-hd-h"><div class="c-hd-t"><p class="c-hd-n"><span>' + t[HD.b.me ? 1 : 0] + "</span><small>" + (HD.pg ? from + "〜" + (from + a.length - 1) + "番目" : esc(st)) + "</small></p>" +
        (HD.w ? '<p class="c-hd-no10">読み込んでいます…</p>' : HD.n10 ? '<button type="button" class="c-hd-all" data-act="hdall">歩いて10分に<b>' + HD.n10.toLocaleString("ja-JP") + "</b>" + esc(u) + icon("chevron") + "</button>" :
          a.length ? '<p class="c-hd-no10">歩いて10分の範囲には、載せている' + (u === "店" ? "店" : "場所") + "がありません</p>" : "") + "</div>" +
        (HD.pg ? btn("hdprev", "前へ", " is-sub") : "") + (HD.w ? "" : more ? btn("hdnext", "ほかの" + Math.min(HD_PER, n - (HD.pg + 1) * HD_PER) + (u === "店" ? "店" : "件")) : HD.pg && HD.n10 ? btn("hdall", "全部を見る") : "") + "</div>" +
        (HD.w ? '<ul class="c-hd-l is-wait" aria-hidden="true"><li></li><li></li><li></li></ul>' : a.length ? '<ol class="c-hd-l" start="' + from + '">' + a.map(hdRow).join("") + "</ol>" : '<p class="c-hd-no10">' + (HD.b.me && !narrowed() && !S.off.length ? (S.purp === "food" ? "現在地の近くには、載せている店がありません。店を載せているのは、板橋区とまわりの区・市です。" : "現在地の近くには、載せている場所がありません。載せているのは、東京23区とまわりの市の場所です。") : "近くには、いま出せる場所がありません。地図を動かすか、上の種類を選んでください。") + "</p>");
      if (fk) { f = $('[data-act="' + fk + '"]', sbHd) || $(".c-hd-b", sbHd); if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} } }
      HD.t0 = Date.now();
      hdNums();
      hdMark();
      if (again && OS.cur && OS.cur.i >= 0 && OS.cur.i + 1 < OS.cur.set.length) { OS.cur.i++; }
      clearTimeout(OS.wait);
      OS.wait = setTimeout(osuShow, HD_WAIT + 200);
    }
    // 中心の印：現在地のときは青い点があり、開いた直後は見出しに駅の名前があるので出さない
    function hdMark() {
      if (HD.mk) { map.removeLayer(HD.mk); HD.mk = null; }
      if (!HD.on || !HD.b || HD.b.me || HD.b.st) { return; }
      HD.mk = L.marker([HD.b.lat, HD.b.lng], { icon: L.divIcon({ className: "c-hd-c", html: "<i></i>", iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: 1500 }).addTo(map);
    }
    // 3件と中心が、地図の見えている部分に入る大きさにする
    function hdFit() {
      var b = HD.b, a = hdPage(), pd, hw, hh, z, c;
      if (!HD.on || !b) { return; }
      HD.want = HD.w; // 読み込んでいる間は動かさず、そろったら合わせる
      if (HD.w) { return; }
      pd = mapPad();
      hw = Math.max(40, (stage.clientWidth - pd.l - pd.r) / 2 - 16);
      hh = Math.max(40, (stage.clientHeight - pd.t - pd.b) / 2 - 16);
      function inside(x) { var q = map.project([x.it.lat, x.it.lng], z); return Math.abs(q.x - c.x) <= hw && Math.abs(q.y - c.y) <= hh; }
      for (z = 16.5; z > 12; z -= 0.5) { c = map.project([b.lat, b.lng], z); if (a.every(inside)) { break; } }
      viewPoint(b.lat, b.lng, z);
    }
    // 近い3件に要る区のデータを読む。まず中心から900m（歩いて10分の一覧が入る範囲）、次の3件までに足りなければ、8kmまで広げる
    // 開いたときに自動で使う現在地（q）では2kmまでに1件もなければ、現在地をやめて、いつもの駅のまわりから始める（現在地のボタンを押したときは、どこでも現在地へ動く）
    var HD_R = 900, HD_RMAX = 8000, HD_RQ = 2000;
    // 中心から m メートルの範囲の、まだ読んでいない区（読めなかった区は除く）
    function hdMiss(m) {
      if (!X || !HD.b) { return []; }
      var dy = m / NKY, dx = m / NKX;
      return boxCodes(HD.b.lat - dy, HD.b.lng - dx, HD.b.lat + dy, HD.b.lng + dx).filter(function (q) { return !HD.bad[q]; });
    }
    function hdFar(a) { return a.reduce(function (m, x) { return Math.max(m, x.m); }, 0); }
    // いまの3件が、あとから読む区のせいで入れ替わるかもしれないか（true の間は「読み込んでいます」と出し、地図も動かさない）
    function hdWaits() { var a = hdPage(); return hdMiss(a.length < HD_PER ? HD.r : hdFar(a)).length > 0; }
    function hdLoad() {
      if (!X || !HD.b) { return; }
      var n = HD_PER * Math.min(HD_PAGES, HD.pg + 2), c;
      for (;;) {
        c = hdMiss(HD.r);
        if (c.length) { break; }
        if (HD.b.q && ((HD.list[0] && HD.list[0].m <= HD.r) || HD.r >= HD_RQ)) {
          HD.b.q = 0;
          if (!HD.list[0] || HD.list[0].m > HD_RQ) { hdGo(hdBase()); return; }
        }
        if ((HD.list.length >= n && hdFar(HD.list) <= HD.r) || HD.r >= HD_RMAX) { return; }
        HD.r = Math.min(HD.b.q ? HD_RQ : HD_RMAX, HD.r * 2);
      }
      loadCodes(c, function () { c.forEach(function (q) { if (!LOADED[q]) { HD.bad[q] = 1; } }); HD.sig = ""; hdSync(); });
    }
    function hdGo(b, keep) {
      HD.b = b; HD.mv = false; HD.ret = null; HD.sig = "";
      if (!keep) { HD.pg = 0; }
      hdSync();
      hdFit();
    }
    // 開いたとき：位置情報を許可してあれば現在地から、なければ店がいちばん多い駅のまわりから始める
    function hdStart() {
      hdGo(pos ? { lat: pos.lat, lng: pos.lng, me: 1, q: 1 } : hdBase());
      if (!pos && geoSt === "granted") { locateMe(true); }
    }
    function hdSync() {
      var on = hdOn(), was = HD.on, c, sig, fk, fit = false;
      if (on !== was) {
        HD.on = on;
        stage.classList.toggle("is-hd", on);
        sbHd.hidden = !on;
        if (!on) {
          if (HD.dock) { osuHide(); }
          HD.num = null; HD.sig = ""; HD.ret = null;
          hdMark();
          if (pinLayer) { pinLayer.redraw(); }
          if (sheet.hidden && narrow()) { setSnap(atHome() ? "half" : "peek"); }
        }
      }
      if (!on) { return; }
      fk = [S.purp, S.off.join(","), S.kind, S.cond, S.presets.join(",")].join("|");
      if (HD.key !== fk) { fit = was && HD.key.split("|")[0] === S.purp; HD.key = fk; HD.pg = 0; HD.more = 0; }
      if (!HD.b) { HD.b = hdBase(); }
      // 検索などをやめて戻ったときと、指で地図を動かしたあとは、いま見えている所の真ん中から選び直す（keep：開く前の地図に、このあと戻すとき）
      if (!was && ready && sheet.hidden && !HD.keep) { fit = true; if (!sbView().contains([HD.b.lat, HD.b.lng])) { HD.mv = true; } }
      if (HD.mv && sheet.hidden) {
        HD.mv = false;
        hdX.hidden = true;
        c = hdMid();
        if (meters(c, HD.b) > 12) { HD.b = c; HD.pg = 0; HD.more = 0; } else { hdMark(); }
      }
      c = [HD.b.lat.toFixed(5), HD.b.lng.toFixed(5), S.purp].join("|");
      if (HD.rk !== c) { HD.rk = c; HD.r = HD_R; HD.bad = {}; }
      sig = [HD.b.lat.toFixed(5), HD.b.lng.toFixed(5), HD.b.me ? 1 : 0, fk, items.length, OS.d === 2 ? 1 : 0, Math.floor((NOW || nowInfo()).min / 10), TODAY].join("|");
      if (sig !== HD.sig) {
        HD.sig = sig;
        hdCalc();
        HD.pg = Math.min(HD.pg, Math.max(0, Math.ceil(HD.list.length / HD_PER) - 1));
        HD.w = hdWaits();
        hdPaint();
        hdLoad();
        if (HD.want && !HD.w) { HD.want = false; fit = true; }
      }
      if (!was && sheet.hidden && narrow()) { setSnap("half"); }
      if (fit && ready && sheet.hidden) { hdFit(); }
    }
    // 歩いて10分の場所の一覧（パネルの下の方）
    function hdListHTML() {
      var p = curPurp(), u = p.unit || "か所", max = 30 * (HD.more + 1), l = [];
      pins.forEach(function (it) { var m = visSet[it.id] ? meters(HD.b, it) : 1e9; if (m <= HD_10 && !it.listOnly && !twinShown(it)) { l.push([m, it]); } });
      l.sort(function (a, b) { return a[0] - b[0]; });
      if (!l.length) { return ""; }
      return '<div class="c-sb-lh"><p class="c-sb-h">歩いて10分の' + (u === "店" ? "店" : "場所") + '<span class="c-sb-n"><b>' + l.length.toLocaleString("ja-JP") + "</b>" + esc(u) + "</span></p></div>" +
        '<p class="c-sb-from">' + (HD.b.me ? "現在地" : "地図の真ん中") + "から近い順（直線距離の目安）</p>" +
        '<ul class="c-sb-rows">' + l.slice(0, max).map(function (x) { return sbRowHTML(x[1], null, p.conds).replace("</button></li>", '<span class="c-sb-d">徒歩' + walkMin(x[0]) + "分</span></button></li>"); }).join("") + "</ul>" +
        (l.length > max ? '<button type="button" class="c-btn c-hd-mr" data-act="hdmore">あと' + (l.length - max) + esc(u) + "を見る</button>" : "");
    }
    function hdClick(act) {
      if (act === "hdnext" || act === "hdprev") {
        HD.pg = Math.max(0, Math.min(Math.ceil(HD.list.length / HD_PER) - 1, HD.pg + (act === "hdnext" ? 1 : -1)));
        HD.w = hdWaits();
        hdPaint();
        hdFit();
        hdLoad();
      } else if (act === "hdall") {
        if (narrow()) { setSnap("full"); } else { pcOpen(true); }
        setTimeout(function () { pbase.scrollTop = Math.max(0, sbList.offsetTop - lhead.offsetHeight - 4); }, 30);
      } else if (act === "hdmore") { HD.more++; sbBuild(); }
      else if (act === "hdside") { moreOpen(moreBox.hidden); }
    }
    // 指（かホイール）で地図を動かし始めたとき：選び直す合図を立て、動かしている間は、中心の印を画面の真ん中に出す
    // ==== PC版：広く見比べて予定を作る地図 ====
    // 1) 食べる：広く見ているときは、店のピンの代わりに、駅ごとの店の数を円で出す（SN）
    // 2) 件数表：食べるは駅×種類、ほかは区×種類（KT）。数を押すと、押した所の場所だけを地図と一覧に出す
    // 3) 一覧：並べ替え・広い表・見た場所の印（DK・SEEN）

    // ---- 1) 駅ごとの数字 ----
    // 店を「いちばん近い駅」でまとめる。円の大きさと数字が、店の数。近すぎる駅は1つにまとめて「大山 ほか2駅」と書く。押すと、1店ずつのピンが見える大きさまで近づく
    var SN = { on: false, by: null, n: 0, z: -1, lay: null, one: {}, hot: "" }, SN_Z = 15, SN_MIN = 80, SN_COL = "#c2410c";
    function stName(it) { return it.st && it.st[0] ? String(it.st[0]).replace(/駅$/, "") : ""; }
    function snFresh() { if (SN) { SN.by = null; SN.lay = null; SN.z = -1; } }
    function snBy() {
      if (SN.by) { return SN.by; }
      var o = {}, n = 0;
      units.forEach(function (u) {
        u.vis.forEach(function (it) {
          var k = stName(it), g = o[k] || (o[k] = { k: k, n: 0, lat: 0, lng: 0, its: [], us: {} });
          g.n++; g.lat += it.lat; g.lng += it.lng; g.its.push(it); g.us[u.key] = 1; n++;
        });
      });
      SN.n = n;
      SN.by = Object.keys(o).map(function (k) { var g = o[k]; g.lat /= g.n; g.lng /= g.n; return g; }).sort(function (a, b) { return b.n - a.n || (a.k < b.k ? -1 : 1); });
      return SN.by;
    }
    function snWant() {
      if (isHand() || S.purp !== "food" || allOn() || TH.num || S.hint || S.ws.length || S.sta || map.getZoom() >= SN_Z || courseIds()) { return false; }
      snBy();
      return SN.n >= SN_MIN;
    }
    function snR(n) { return Math.min(36, 9 + Math.sqrt(n)); }
    // ズームごとの円の並び（地図の座標）。重なる円は、大きい方にまとめる。店が1〜2軒だけの駅は、数字にせずふつうのピンで出す
    function snAt(z) {
      if (SN.lay && SN.z === z) { return SN.lay; }
      var cs = snBy().map(function (g) { var p = map.project([g.lat, g.lng], z); return { n: g.n, m: [g], x: p.x, y: p.y, r: snR(g.n) }; }), i, j, a, b, d, best, bi, bj;
      for (;;) {
        best = 0.8;
        bi = -1;
        for (i = 0; i < cs.length; i++) {
          for (j = i + 1; j < cs.length; j++) {
            a = cs[i]; b = cs[j];
            d = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y)) / (a.r + b.r);
            if (d < best) { best = d; bi = i; bj = j; }
          }
        }
        if (bi === -1) { break; }
        a = cs[bi]; b = cs[bj];
        a.x = (a.x * a.n + b.x * b.n) / (a.n + b.n);
        a.y = (a.y * a.n + b.y * b.n) / (a.n + b.n);
        a.n += b.n;
        a.m = a.m.concat(b.m).sort(function (p, q) { return q.n - p.n; });
        a.r = snR(a.n);
        cs.splice(bj, 1);
      }
      cs.sort(function (p, q) { return q.n - p.n; });
      SN.one = {};
      SN.lay = cs.filter(function (c) {
        if (c.n > 2) { return true; }
        c.m.forEach(function (g) { Object.keys(g.us).forEach(function (k) { SN.one[k] = 1; }); });
        return false;
      });
      SN.z = z;
      return SN.lay;
    }
    // 円の名前：店のいちばん多い駅。「成増」と「地下鉄成増」のように、同じ名前の駅は1つに数える
    function snName(c) {
      var a = [];
      c.m.forEach(function (g) { var k = g.k.replace(/^地下鉄/, ""); if (a.indexOf(k) === -1) { a.push(k); } });
      return (a.length === 1 && c.m.length > 1 ? a[0] : c.m[0].k) + (a.length > 1 ? " ほか" + (a.length - 1) + "駅" : "");
    }
    function snTitle(c) {
      return (c.m.length > 1 ? c.m.slice(0, 4).map(function (g) { return g.k; }).join("・") + (c.m.length > 4 ? "など" + c.m.length + "駅" : "") : c.m[0].k + "駅") + "のまわり " + c.n.toLocaleString("ja-JP") + "店（押すと、" +
        (c.m.length > 1 ? "駅ごとに分かれます" : "1店ずつ出ます") + "）";
    }
    function snDraw(ctx, b, cs) {
      var o = map.getPixelOrigin(), put = [], i, lms = drawn.filter(function (d) { return d[6]; }).map(function (d) { return d[6]; }), CL = cs.map(function (c) { return [c.x - o.x, c.y - o.y, c.r]; });
      function free(q) {
        var m, x, y;
        for (m = 0; m < CL.length; m++) {
          x = Math.max(q[0], Math.min(CL[m][0], q[2])) - CL[m][0];
          y = Math.max(q[1], Math.min(CL[m][1], q[3])) - CL[m][1];
          if (x * x + y * y < (CL[m][2] + 1) * (CL[m][2] + 1)) { return false; }
        }
        return !put.concat(lms).some(function (p) { return q[0] < p[2] && q[2] > p[0] && q[1] < p[3] && q[3] > p[1]; });
      }
      ctx.globalAlpha = 1;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      cs.forEach(function (c, m) {
        var x = CL[m][0], y = CL[m][1], r = c.r, hot = SN.hot && c.m.some(function (g) { return g.k === SN.hot; });
        if (x < b.min.x - 60 || x > b.max.x + 60 || y < b.min.y - 60 || y > b.max.y + 60) { return; }
        ctx.beginPath(); ctx.arc(x, y, r + (hot ? 4.5 : 2), 0, 7); ctx.fillStyle = hot ? ink : "#fff"; ctx.fill();
        if (hot) { ctx.beginPath(); ctx.arc(x, y, r + 2, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); }
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = SN_COL; ctx.fill();
        ctx.font = "900 " + (r < 12.5 ? 11.5 : r < 16 ? 12.5 : r < 22 ? 14.5 : 16.5) + "px " + PIN_FONT;
        ctx.fillStyle = "#fff";
        ctx.fillText(c.n.toLocaleString("ja-JP"), x, y + 0.5);
        drawn.push([null, x, y, r + 3, null, null, null, c]);
      });
      // 駅の名前：円の下・上・右・左のうち、ほかの円や名前に重ならない所に出す。空いた所がなければ出さない（カーソルを合わせると出る）
      ctx.font = "800 12.5px " + PIN_FONT;
      cs.forEach(function (c, m) {
        var x = CL[m][0], y = CL[m][1], r = c.r, t = snName(c), w = ctx.measureText(t).width / 2 + 3, k, q, at;
        if (x < b.min.x - 60 || x > b.max.x + 60 || y < b.min.y - 60 || y > b.max.y + 60) { return; }
        at = [[x, y + r + 11], [x, y - r - 11], [x + r + w + 3, y], [x - r - w - 3, y]];
        for (k = 0; k < at.length; k++) {
          q = [at[k][0] - w, at[k][1] - 8, at[k][0] + w, at[k][1] + 8];
          if (!free(q)) { continue; }
          put.push(q);
          c.q = [q[0] - x, q[1] - y, q[2] - x, q[3] - y];
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 4;
          ctx.strokeText(t, at[k][0], at[k][1]);
          ctx.fillStyle = ink;
          ctx.fillText(t, at[k][0], at[k][1]);
          drawn.push([null, at[k][0], at[k][1], 9, null, null, q, c]);
          return;
        }
        c.q = null;
      });
      // 円の並びが変わったら、区の名前を円に重ならない所へずらす
      i = map.getZoom() + "|" + cs.map(function (c) { return c.m[0].k + c.n + (c.q ? Math.round(c.q[0]) + "," + Math.round(c.q[1]) : ""); }).join(" ");
      if (SN.sig !== i) { SN.sig = i; if (LM.ku) { setTimeout(LM.ku, 0); } }
    }
    // 押した駅の店が入る大きさまで近づく（駅から遠い店に引っぱられないように、近い方から9割の店で決める）
    function snGo(c) {
      var pts = [], pd = mapPad(), b, z, p;
      c.m.forEach(function (g) {
        g.its.map(function (it) { return [meters(g, it), it]; }).sort(function (p1, p2) { return p1[0] - p2[0]; }).slice(0, Math.max(1, Math.ceil(g.n * 0.9))).forEach(function (x) { pts.push([x[1].lat, x[1].lng]); });
      });
      b = L.latLngBounds(pts);
      z = map.getBoundsZoom(b, false, L.point(pd.l + pd.r, pd.t + pd.b));
      z = c.m.length > 1 ? Math.max(map.getZoom() + 1, z) : Math.max(SN_Z, Math.min(16.5, z));
      p = b.getCenter();
      viewPoint(p.lat, p.lng, z);
    }

    // ---- 2) 件数表 ----
    // 集めた範囲が、区によって違う種類。表の「–」を「ない」と読み違えないように、表の下に書く
    var KT_NOTE = { food: "板橋区の外は、おもに電源やWi-Fiがある店だけを載せています。", live: "美容・マッサージは板橋区だけ、銭湯・サウナはほぼ板橋区だけを載せています。", stay: "PC作業・自習は、板橋区とまわりの区・市だけを調べています。" };
    var KT = { key: "", t0: 0, R: {}, all: null, sort: "", open: false, wait: false }, KT_N = 8;
    // 表をたたんでいるときの行の数。画面の高さが足りないときは、下の一覧も見えるように減らす
    // 表に出す駅（区）の数。画面の低いノートPCでも、表の下の一覧が1行は見えるようにする（見えないと、一覧があることに気づけないため）
    function ktN() { var h = stage.clientHeight; return narrow() ? KT_N : h < 600 ? 2 : h < 680 ? 3 : h < 760 ? 4 : h < 820 ? 5 : h < 960 ? 6 : KT_N; }
    function ktOn() { var p = curPurp(); return !isHand() && !!p && !allOn() && !(S.ws.length || S.tag || S.hint) && p.kinds.length > 1; }
    function ktFood() { return S.purp === "food"; }
    // 行ごと・種類ごとの数。種類・駅・区の絞り込みは外して数える（条件の絞り込みは残す）
    function ktCalc() {
      var p = curPurp(), fd = ktFood(), ks = p.kinds, key = [p.key, S.presets.join(","), S.cond, items.length, TODAY].join("|"), keep = [S.area, S.town, S.sta], R = {}, all;
      if (KT.key === key) { return; }
      if (KT.key.split("|")[0] !== p.key) { KT.t0 = Date.now(); }
      KT.key = key;
      function row(k) { return { k: k, n: 0, c: ks.map(function () { return 0; }) }; }
      all = row("");
      S.area = S.town = S.sta = "";
      items.forEach(function (it) {
        if (!pass(it, false, false, true)) { return; }
        var k = fd ? stName(it) : it.area, r = R[k] || (R[k] = row(k)), i;
        r.n++; all.n++;
        for (i = 0; i < ks.length; i++) { if (kindMatch(it, ks[i][0])) { r.c[i]++; all.c[i]++; } }
      });
      S.area = keep[0]; S.town = keep[1]; S.sta = keep[2];
      // まだ読み込んでいない区は、合計だけを目次から出す
      KT.wait = false;
      if (X) {
        X.files.forEach(function (f) {
          var n = f[5] && f[5][p.key];
          if (!n || LOADED[f[0]]) { return; }
          KT.wait = true;
          if (!fd && !S.presets.length && !S.cond) { R[f[1]] = { k: f[1], n: n, c: null }; all.n += n; }
        });
      }
      KT.R = R;
      KT.all = all;
    }
    // いま選んでいる行と種類。種類をいくつか隠しているとき・町や種類の中まで絞っているときは、同じ数の欄がないので、行だけを選んだ形にする（c＝null）
    function ktSel() {
      var c = kindSolo(curPurp());
      return { r: ktFood() ? S.sta : S.area, c: S.town || S.kind || (ktFood() && S.area) || (S.off.length && !c) ? null : c };
    }
    function ktHTML() {
      ktCalc();
      var p = curPurp(), fd = ktFood(), ks = p.kinds, u = p.unit || "か所", sel = ktSel(), si = -1, NR0 = ktN(), L0, rest, L1, mx, h, w = fd ? "駅" : "区", rgb = p.color.replace("#", "").match(/../g).map(function (x) { return parseInt(x, 16); }).join(",");
      ks.forEach(function (k, i) { if (k[0] === KT.sort) { si = i; } });
      L0 = Object.keys(KT.R).map(function (k) { return KT.R[k]; });
      // 数の少ない駅や、23区の外の小さな市町は「ほか」にまとめる
      function keep(r) { return (r.k && r.k === sel.r) || (fd ? r.k && r.n >= 5 : /区$/.test(r.k) || r.n >= 30); }
      rest = L0.filter(function (r) { return !keep(r); });
      L0 = L0.filter(keep).sort(function (a, b) {
        if (si >= 0) { return (b.c ? b.c[si] : -1) - (a.c ? a.c[si] : -1) || b.n - a.n; }
        return (fd ? 0 : (b.k === "板橋区") - (a.k === "板橋区")) || b.n - a.n;
      });
      L1 = KT.open ? L0 : L0.slice(0, NR0);
      if (!KT.open && sel.r && !L1.some(function (r) { return r.k === sel.r; })) { L1 = L1.slice(0, NR0 - 1).concat(L0.filter(function (r) { return r.k === sel.r; })); }
      mx = ks.map(function (k, i) { return L0.reduce(function (m, r) { return r.c ? Math.max(m, r.c[i]) : m; }, 1); });
      function name(k) { return fd ? k + "駅" : k; }
      function cell(r, i) {
        var n = i < 0 ? r.n : r.c ? r.c[i] : -1, on = sel.r === r.k && sel.c === (i < 0 ? "" : ks[i][0]) && (r.k || i >= 0), lb;
        if (n < 0) { return '<td class="is-wait">…</td>'; }
        if (!n) { return '<td class="is-0">–</td>'; }
        lb = (r.k ? name(r.k) : "全部の" + w) + "の" + (i < 0 ? p.name : ks[i][1]) + " " + n.toLocaleString("ja-JP") + u;
        return "<td" + (i < 0 ? ' class="is-n"' : "") + '><button type="button" data-sb="kt" data-r="' + esc(r.k) + '" data-c="' + (i < 0 ? "" : ks[i][0]) + '" aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + esc(lb) + '" title="' + esc(lb) + '"' +
          (i >= 0 && r.k ? ' style="--a:' + (0.04 + 0.5 * n / mx[i]).toFixed(2) + '"' : "") + ">" + n.toLocaleString("ja-JP") + "</button></td>";
      }
      function tr(r, cls) { return "<tr" + (cls || (r.k && r.k === sel.r) ? ' class="' + (cls || "is-sel") + '"' : "") + ' data-k="' + esc(r.k) + '"><th scope="row">' + (r.k ? esc(r.k) : "すべて") + "</th>" + cell(r, -1) + ks.map(function (k, i) { return cell(r, i); }).join("") + "</tr>"; }
      function hd(k, i) {
        var on = i === si;
        return '<th scope="col" aria-sort="' + (on ? "descending" : "none") + '"' + (i >= 0 && !kindSolo(p) && S.off.indexOf(k[0]) !== -1 ? ' class="is-off"' : "") + '><button type="button" data-sb="ktsort" data-v="' + (i < 0 ? "" : k[0]) + '" title="' + esc((i < 0 ? "合計" : k[1]) + "の多い順に並べる") + '">' +
          (i < 0 ? "合計" : '<span class="c-kt-v">' + esc(k[1]).replace(/・/g, "・<wbr>") + "</span>" + kindIc(k[0])) + "</button></th>";
      }
      h = '<div class="c-kt-h"><p class="c-sb-h">' + w + "と種類で見る" + '</p><p class="c-kt-s">' + (KT.wait ? (Date.now() - KT.t0 < 15000 ? "読み込んでいます…" : "読み込めていない区があります。ページを開き直すと出ることがあります") : fd ? "数を押すと、押した店だけが出ます。地図の円も駅ごとの数です" : "数を押すと、押した場所だけが地図と一覧に出ます") + "</p></div>" +
        '<table class="c-kt" style="--rgb:' + rgb + '"><caption class="c-vh">' + (fd ? "いちばん近い駅" : "区") + "と種類ごとの" + (u === "店" ? "店" : "場所") + "の数。色が濃いほど、同じ種類の中で多い" + w + '</caption><thead><tr><td></td>' +
        hd(null, -1) + ks.map(hd).join("") + "</tr></thead><tbody>" + tr(KT.all, "is-all") + L1.map(function (r) { return tr(r); }).join("");
      if (KT.open && rest.length) {
        h += '<tr class="is-rest"><th scope="row">ほか' + rest.length + (fd ? "駅" : "か所") + "</th><td>" + rest.reduce(function (s, r) { return s + r.n; }, 0).toLocaleString("ja-JP") + "</td>" +
          ks.map(function (k, i) { var n = rest.reduce(function (s, r) { return s + (r.c ? r.c[i] : 0); }, 0); return "<td>" + (n || "–") + "</td>"; }).join("") + "</tr>";
      }
      h += "</tbody></table>";
      if (L0.length > NR0) { h += '<button type="button" class="c-kt-m" data-sb="ktmore" aria-expanded="' + (KT.open ? "true" : "false") + '">' + (KT.open ? "表をたたむ" : "残り" + (L0.length - NR0) + (fd ? "駅" : "区・市") + "も出す") + icon("chevron") + "</button>"; }
      if (KT_NOTE[p.key] && (KT.open || narrow() || stage.clientHeight >= 680)) { h += '<p class="c-kt-s is-note">' + KT_NOTE[p.key] + "</p>"; }
      return h;
    }
    function ktPaint() {
      var on = ktOn(), h, f, t;
      sbKt.hidden = !on;
      if (!on) { sbKt.innerHTML = ""; KT.html = ""; return; }
      h = ktHTML();
      if (h === KT.html && sbKt.firstChild) { return; }
      KT.html = h;
      f = document.activeElement && sbKt.contains(document.activeElement) ? document.activeElement : null;
      t = f ? "[data-sb=\"" + f.getAttribute("data-sb") + "\"]" + ["data-r", "data-c", "data-v"].map(function (a) { return f.hasAttribute(a) ? "[" + a + '="' + f.getAttribute(a) + '"]' : ""; }).join("") : "";
      sbKt.innerHTML = '<button type="button" class="c-skip" data-act="ktskip">件数表を飛ばして、一覧へ</button>' + h;
      if (t) { f = $(t, sbKt); if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} } }
    }
    // 数を押したとき：押した駅（区）と種類だけにする。同じ数をもう一度押すと、全部に戻す
    function ktGo(r, c) {
      var p = curPurp(), fd = ktFood(), sel = ktSel(), n;
      if (!p) { return; }
      if (sel.r === r && sel.c === c) { r = ""; c = ""; }
      S.kind = ""; S.hint = null; S.tag = ""; S.town = "";
      S.off = c ? p.kinds.map(function (k) { return k[0]; }).filter(function (k) { return k !== c; }) : [];
      if (fd) { S.sta = r; } else { S.area = r; }
      if (S.panel && S.panel.type !== "item") { closePanel(); }
      DK.lim = 0;
      function go() {
        if (r || c) { apply(true); } else { apply(false); if (!startView()) { fitTo(visible().filter(function (it) { return it.pin; })); } }
        n = countVis();
        toast(r || c ? (r ? (fd ? r + "駅" : r) + "の" : "") + (c ? "「" + kindName(c) + "」" : p.name) + n.toLocaleString("ja-JP") + unitWord() + "だけを出しています" : "全部の" + p.name + "を出しています");
      }
      if (!fd && r) { ensureArea(r, go); } else { go(); }
    }

    // ---- 3) 一覧 ----
    // 見た場所：詳しい画面を開いた場所を、この端末にだけ残す（新しい順に300か所まで）。PC版の一覧とピンに印を付ける
    KEY.seen = "itbx-m-seen-v1";
    var SEEN = {}, DK = { lim: 0, wide: false, ret: null, sig: "", ids: [], nav: null }, DK_N = 30;
    (function () { var a = store.get(KEY.seen, []); if (Array.isArray(a)) { a.forEach(function (id) { if (typeof id === "string") { SEEN[idNow(id)] = 1; } }); } })();
    function seenAdd(id) {
      var a = store.get(KEY.seen, []);
      SEEN[id] = 1;
      a = (Array.isArray(a) ? a : []).filter(function (x) { return x !== id; });
      a.unshift(id);
      store.set(KEY.seen, a.slice(0, 300));
    }
    function seenClear() { SEEN = {}; store.set(KEY.seen, []); if (pinLayer) { pinLayer.redraw(); } sbBuild(); }
    // 最寄り駅：[駅の名前, 徒歩○分, 並べ替えに使う距離]。公式の案内に最寄駅があれば、案内の方を出す
    function dkSt(it) {
      if (it._ds) { return it._ds; }
      var t = sbStation(it), m = /^(.+)駅 (.+)$/.exec(t), n = m ? /^徒歩(\d+)分$/.exec(m[2]) : null;
      return (it._ds = m ? [m[1], m[2], n ? +n[1] * 80 : it.st ? it.st[1] : 1e8] : ["", "", 1e9]);
    }
    var DK_SORT = [["rec", "おすすめ順"], ["near", "近い順"], ["st", "駅から近い順"], ["open", "開いている順"], ["kind", "種類の順"], ["name", "名前の順"]];
    // いまの様子：[並べる順, 短い言葉, 開いているか]
    function dkNow(it, J, K, j) {
      var x, t;
      if (isFd(it) && !it.oh) { return [3, "", 0]; }
      x = nowOf(it, J, K[it.id] ? K[it.id].cl : null, j);
      if (x[2]) { return [3, "", 0]; }
      t = x[1] ? (x[1] >= 1440 ? "翌" : "") + nrHM(x[1]) : "";
      if (x[0] === "now") { return [0, (newYear() ? "ふだんなら" : "") + (t ? t + "まで" : "開いている"), 1]; }
      if (x[0] === "soon") { return [1, t + "から", 0]; }
      if (x[0] === "any" || x[0] === "open") { return [2, x[0] === "any" ? "いつでも" : "今日は開く日", 0]; }
      if (x[0] === "maybe") { return [4, "休みかも", 0]; }
      if (x[0] === "done") { return [5, "今日は終わり", 0]; }
      if (x[0] === "shut") { return [6, "今日は休み", 0]; }
      return [3, "", 0];
    }
    function dkSort(list, by) {
      var nk = function (it) { return it._nk || (it._nk = it.name.replace(/^[【】「」『』（）()＃#＆&★☆◯〇●・*\s-]+/, "")); }, nm = function (a, b) { return nk(a).localeCompare(nk(b), "ja"); }, sd = function (a, b) { return a._sd - b._sd; }, w = function (it) { return dkSt(it)[2]; };
      if (by === "near") { list.sort(sd); }
      else if (by === "st") { list.sort(function (a, b) { return w(a) - w(b) || sd(a, b); }); }
      else if (by === "stn") { list.sort(function (a, b) { return dkSt(a)[0].localeCompare(dkSt(b)[0], "ja") || w(a) - w(b); }); }
      else if (by === "name") { list.sort(nm); }
      else if (by === "kind") { list.sort(function (a, b) { return sbKind(a).localeCompare(sbKind(b), "ja") || sd(a, b); }); }
      else if (by === "open") { list.sort(function (a, b) { return a._nw[0] - b._nw[0] || tierOf(a) - tierOf(b) || sd(a, b); }); }
      else { list.sort(function (a, b) { return a._qn - b._qn || tierOf(a) - tierOf(b) || sd(a, b); }); }
    }
    function dkTags(it, ck) {
      return (ck || []).filter(function (k) { return PRESET[k] && S.presets.indexOf(k) === -1 && PRESET[k].test(it); });
    }
    function dkRow(it, ck) {
      var st = dkSt(it), tg = dkTags(it, ck), nw = it._nw;
      return '<li><button type="button" class="c-sb-row c-dk-r' + (SEEN[it.id] ? " is-seen" : "") + '" data-act="select" data-id="' + esc(it.id) + '"><span class="c-sb-ic">' + sbIcon(it) + "</span>" +
        '<span class="c-sb-tx"><span class="c-sb-name">' + (it.pk ? icon("star", "c-sb-star") : "") + esc(it.name) + "</span>" +
        '<span class="c-dk-m">' + (SEEN[it.id] ? '<span class="c-dk-seen">見た</span>' : "") + '<span class="c-dk-k">' + esc(sbKind(it)) + "</span>" + statusHTML(it) + (nw && nw[1] ? '<span class="c-dk-nw' + (nw[2] ? " is-on" : "") + '">' + esc(nw[1]) + "</span>" : "") +
        tg.map(function (k) { return '<span class="c-dk-i" title="' + esc(PRESET[k].label) + '">' + icon(PRESET[k].icon) + '<span class="c-vh">' + esc(PRESET[k].label) + "</span></span>"; }).join("") + "</span></span>" +
        (st[0] ? '<span class="c-dk-st"><b>' + esc(st[0]) + "</b>" + esc(st[1]) + "</span>" : "") + sbPhoto(it) + "</button>" + cmPlus(it) + "</li>";
    }
    var DK_COL = [["name", "名前"], ["kind", "種類"], ["stn", "最寄り駅"], ["st", "徒歩"], ["open", "いまの様子"]];
    function dkTable(list, ck) {
      var fd = ktFood();
      return '<table class="c-dt"><thead><tr><th scope="col"><span class="c-vh">くらべる候補</span></th>' + DK_COL.map(function (c) {
        var on = SB.sort === c[0];
        return '<th scope="col" aria-sort="' + (on ? "ascending" : "none") + '"><button type="button" data-sb="sort" data-v="' + (on ? "rec" : c[0]) + '" title="' + (on ? "おすすめ順に戻す" : c[1] + "で並べ替える") + '">' + c[1] + icon("chevron") + "</button></th>";
      }).join("") + "<th scope=\"col\">" + (fd ? "条件" : "料金") + "</th></tr></thead><tbody>" + list.map(function (it) {
        var nw = it._nw, fee = fd ? "" : cmTx(it, /^料金/);
        return '<tr data-act="select" data-id="' + esc(it.id) + '"' + (SEEN[it.id] ? ' class="is-seen"' : "") + '><td class="is-pl">' + cmPlus(it) + '</td><td class="is-nm"><button type="button" data-act="select" data-id="' + esc(it.id) + '"><span class="c-sb-ic">' + sbIcon(it) + "</span><span>" + esc(it.name) + "</span></button>" +
          (SEEN[it.id] ? '<span class="c-dk-seen">見た</span>' : "") + "</td><td>" + esc(sbKind(it)) + "</td><td>" + esc(dkSt(it)[0]) + '</td><td class="is-num">' + esc(dkSt(it)[1].replace("徒歩", "")) + "</td><td" + (nw && nw[2] ? ' class="is-on"' : "") + ">" + (nw ? esc(nw[1]) : "") +
          "</td><td>" + (fd ? dkTags(it, ck).map(function (k) { return '<span class="c-dk-t">' + icon(PRESET[k].icon) + esc(PRESET[k].label) + "</span>"; }).join("") : '<span class="c-dk-fee" title="' + fee.replace(/<[^>]*>/g, "") + '">' + fee + "</span>") + "</td></tr>";
      }).join("") + "</tbody></table>";
    }
    // PC版の一覧。t＝見出し、small＝拡大すると出る小さな場所の数
    function dkList(list, t, small, ck) {
      var n = list.length, j = osuDate(), J = dayAt(Date.now()), K = OS.d === 2 ? nrKnow(j) : {}, sig = [S.purp, S.off.join(","), S.kind, S.cond, S.presets.join(","), S.area, S.town, S.sta, S.q, S.hint, S.tag].join("|"), max, seen, h, by = SB.sort;
      if (DK.sig !== sig) { DK.sig = sig; DK.lim = 0; }
      max = DK_N + DK.lim;
      if (by === "open") { list.forEach(function (it) { it._nw = dkNow(it, J, K, j); }); }
      dkSort(list, by);
      DK.ids = list.map(function (it) { return it.id; });
      if (by !== "open") { list.slice(0, max).forEach(function (it) { it._nw = dkNow(it, J, K, j); }); }
      seen = list.filter(function (it) { return SEEN[it.id]; }).length;
      h = '<div class="c-sb-lh"><p class="c-sb-h">' + t + '<span class="c-sb-n"><b>' + n.toLocaleString("ja-JP") + "</b>" + esc(unitWord()) + "</span></p>" +
        '<label class="c-dk-s"><span class="c-vh">並び順</span><select class="c-dk-sel">' + DK_SORT.concat(by === "stn" ? [["stn", "駅の名前の順"]] : []).map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === by ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>" + icon("chevron") + "</label>" +
        '<button type="button" class="c-dk-w" data-sb="wide" aria-pressed="' + (DK.wide ? "true" : "false") + '">' + (DK.wide ? "元の幅に戻す" : "表で見る") + "</button></div>";
      if (seen) { h += '<p class="c-sb-from">見た' + (unitWord() === "店" ? "店" : "場所") + seen + "・まだ見ていない" + (unitWord() === "店" ? "店" : "場所") + (n - seen).toLocaleString("ja-JP") + '<button type="button" class="c-dk-x" data-sb="seenx">見た印を消す</button></p>'; }
      if (by === "near" && n) { h += '<p class="c-sb-from">' + (pos ? "現在地" : "地図の中心") + "から近い順（直線距離）</p>"; }
      if (by === "open" && n) { h += '<p class="c-sb-from">時間がわかる' + (unitWord() === "店" ? "店" : "場所") + "だけ、いまの様子を出しています。行く前に確かめてください</p>"; }
      h += DK.wide && !narrow() ? dkTable(list.slice(0, max), ck) : '<ul class="c-sb-rows">' + list.slice(0, max).map(function (it) { return dkRow(it, ck); }).join("") + "</ul>";
      if (n > max) { h += '<button type="button" class="c-btn c-hd-mr" data-sb="dkmore">あと' + (n - max).toLocaleString("ja-JP") + esc(unitWord()) + "のうち、次の" + Math.min(50, n - max) + esc(unitWord()) + "を出す</button>"; }
      if (small) { h += '<p class="c-sb-more">拡大すると、小さな場所' + small + "件も出ます。</p>"; }
      return h;
    }
    // パネルの幅を変えても、地図の見えている部分の真ん中が変わらないようにする
    function dkWide(on) {
      var c = map ? hdMid() : null, z = map ? map.getZoom() : 0;
      DK.wide = !!on;
      stage.classList.toggle("is-pcwide", DK.wide);
      if (c) { map.setView(map.getCenter(), z, { animate: false }); viewPoint(c.lat, c.lng, z); }
      sideFit();
      sbBuild();
    }

    // ==== くらべる候補（5か所まで）と比較表：PC版とタブレットで使う ====
    // 候補は、この端末にだけ残す（KEY.cmp）。比較表は、載せてある料金・時間・休み・駅からの徒歩などを、場所ごとに縦に並べる。
    // どの場所にも載せていない項目は、行ごと出さずに、表の下にまとめて書く
    KEY.cmp = "itbx-m-cmp-v1";
    var CM = { ids: [], ret: null }, CM_MAX = 5;
    (function () { var a = store.get(KEY.cmp, []); if (Array.isArray(a)) { CM.ids = a.filter(function (id, i) { return typeof id === "string" && a.indexOf(id) === i; }).map(idNow).slice(0, CM_MAX); } })();
    var cmBar = document.createElement("div");
    cmBar.className = "c-cmbar";
    cmBar.setAttribute("role", "region");
    cmBar.setAttribute("aria-label", "くらべる候補");
    cmBar.hidden = true;
    panel.appendChild(cmBar);
    function cmUse() { return !isHand() || isWide(); }
    function cmHas(id) { return CM.ids.indexOf(id) !== -1; }
    // 一覧の行の右に付ける「＋」（入れた場所は「✓」）
    function cmPlus(it) {
      var on = cmHas(it.id);
      return '<button type="button" class="c-cmp" data-act="cmp" data-id="' + esc(it.id) + '" aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + esc(it.name) + 'をくらべる候補に入れる" title="くらべる候補に入れる（5か所まで）">' + icon("plus") + icon("check") + "</button>";
    }
    function cmToggle(id) {
      var i = CM.ids.indexOf(id);
      if (i !== -1) { CM.ids.splice(i, 1); toast("くらべる候補から外しました"); }
      else if (CM.ids.length >= CM_MAX) { toast("くらべる候補は" + CM_MAX + "か所までです。「くらべる」を開いて、いらない場所を外してください"); return; }
      else { CM.ids.push(id); toast("くらべる候補に入れました（" + CM.ids.length + "か所目）"); }
      cmSave();
      if (S.panel && S.panel.type === "cmp") { cmOpen(true); }
    }
    function cmSave() { store.set(KEY.cmp, CM.ids); cmPaint(); }
    function cmPaint() {
      if (!CM) { return; }
      $$('[data-act="cmp"]', root).forEach(function (b) {
        var on = cmHas(b.getAttribute("data-id"));
        b.setAttribute("aria-pressed", on ? "true" : "false");
        if (b.classList.contains("c-cmp-a")) { $("span", b).textContent = on ? "くらべる候補から外す" : "くらべる候補に入れる"; }
      });
      var n = CM.ids.length, was = cmBar.hidden;
      cmBar.hidden = !n || !cmUse() || !!(S.panel && S.panel.type === "cmp");
      cmBar.innerHTML = cmBar.hidden ? "" : "<p>くらべる候補 <b>" + n + "</b>か所" + (n < 2 ? "<small>もう1か所選ぶと、くらべられます</small>" : "") + "</p>" +
        (n > 1 ? '<button type="button" class="c-btn is-main" data-act="cmpgo">くらべる</button>' : "") + '<button type="button" class="c-cm-t" data-act="cmpclear">' + (n > 1 ? "全部外す" : "外す") + "</button>";
      if (was !== cmBar.hidden && narrow()) { setSnap(PS.snap); }
    }
    function cmOpen(again) {
      if (!CM.ids.length) { if (S.panel && S.panel.type === "cmp") { panelX(); } return; }
      ensureIds(CM.ids, function () {
        var list = CM.ids.map(function (id) { return byId[id]; }).filter(Boolean), first = !(S.panel && S.panel.type === "cmp"), top = again ? sheet.scrollTop : 0, left = again && $(".c-cm-w", sheet) ? $(".c-cm-w", sheet).scrollLeft : 0;
        if (!list.length) { toast("候補の場所を読み込めませんでした。通信の状態を確かめてください"); return; }
        // 閉じたときに戻す地図：場所の画面から開いたときは、場所を開く前の地図
        if (first && map) { CM.ret = S.panel && S.panel.type === "item" && DK.ret ? DK.ret : { c: map.getCenter(), z: map.getZoom(), mv: false }; }
        var ret = CM.ret;
        kkMore().then(function () {
          if (first && S.panel && S.panel.type === "cmp") { return; }
          showPanel({ type: "cmp" }, cmHTML(list));
          if (!S.panel || S.panel.type !== "cmp") { return; }
          CM.ret = ret;
          if (narrow()) { setSnap("full"); }
          fitTo(list.filter(function (it) { return it.pin; }));
          sheet.scrollTop = top;
          if (left) { $(".c-cm-w", sheet).scrollLeft = left; }
        });
      });
    }
    // 載せてある情報。2023年5月の案内しかないときは、時点を添える
    var CM_OLD = "2023年5月の案内";
    function cmTx(it, re, max) {
      var t = "", old = specOld(it, re);
      it.specs.forEach(function (s) { if (s[0] !== CM_OLD && re.test(s[0])) { t += (t ? " " : "") + s[1]; } });
      if (!t && old) { t = specTx(it, re).replace(/。?今の案内は.*$/, "").trim(); }
      t = t.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, "$1");
      if (max && t.length > max) { t = t.slice(0, max - 1) + "…"; }
      return t ? esc(t) + (old ? "<small>（2023年5月）</small>" : "") : "";
    }
    // 営業時間がわかる店の、休みの曜日
    function cmOff(it) {
      var d = [], w, k, on;
      for (w = 0; w < 7; w++) { on = false; for (k = 1; k <= 5; k++) { if (spansOn(it.oh, w, false, k).length) { on = true; } } if (!on) { d.push(WD7.charAt(w)); } }
      return d.length === 7 ? "" : d.length ? d.join("・") + "曜" : "決まった休みの曜日なし";
    }
    function cmRows(list) {
      var j = osuDate(), J = dayAt(Date.now()), K = OS.d === 2 ? nrKnow(j) : {}, fdAll = list.every(isFd), mn = 1e9, R = [], none = [];
      list.forEach(function (it) { mn = Math.min(mn, dkSt(it)[2]); });
      function row(lab, f, ask) {
        var c = list.map(f);
        if (!c.some(function (x) { return x; })) { none.push(lab); return; }
        R.push([lab, c.map(function (x) { return x || '<span class="is-none">' + (ask || "載せていません") + "</span>"; })]);
      }
      row("種類", function (it) { return esc(sbKind(it)); });
      row("いま", function (it) { var n = dkNow(it, J, K, j), s = statusOf(it); return s && s[1] !== "is-unk" ? statusHTML(it) : n[1] ? '<span' + (n[2] ? ' class="is-good"' : "") + ">" + esc(n[1]) + "</span>" : ""; }, "わかりません");
      row("料金", function (it) { var t = cmTx(it, /^料金/, 90); return /^(入場|入園|入館|参拝は)?無料/.test(t) ? '<span class="is-good">' + t + "</span>" : t; });
      row(fdAll ? "営業時間" : "時間", function (it) { return cmTx(it, /^(営業)?時間/, 120); }, fdAll ? "店に確認" : "");
      row("休み", function (it) { return cmTx(it, /^休み/, 80) || (it.oh ? cmOff(it) : ""); }, fdAll ? "店に確認" : "");
      row("最寄り駅", function (it) { var s = dkSt(it); return s[0] ? esc(s[0]) + '駅<br><b class="c-cm-b' + (list.length > 1 && s[2] === mn ? " is-good" : "") + '">' + esc(s[1]) + "</b>" : ""; });
      if (pos) { row("現在地から", function (it) { var m = it.pin ? meters(pos, it) : 0; return m ? '<b class="c-cm-b">' + (m > 2400 ? fmtDist(m) : "徒歩" + walkMin(m) + "分") + "</b>" : ""; }); }
      row("条件・設備", function (it) {
        return PRESETS.filter(function (p) { return !p.all && p.key !== "deal" && p.key !== "mame" && p.key !== "season" && p.test(it); }).map(function (p) { return '<span class="c-dk-t">' + icon(p.icon) + esc(p.label) + "</span>"; }).join("") +
          (it.has("支払い:いたばしPay") ? '<span class="c-dk-t">いたばしPay</span>' : "");
      });
      row("予約・利用条件", function (it) { return [cmTx(it, /^予約/, 60), cmTx(it, /^利用条件/, 60)].filter(Boolean).join("<br>"); });
      row("住所", function (it) { return esc(it.addr || it.area + it.town); });
      row("リンク", function (it) {
        return (it.url ? '<a href="' + esc(it.url) + '" target="_blank" rel="noopener">' + linkWord(it) + "</a>" : "") + '<a href="' + esc(routeHref(it)) + '" target="_blank" rel="noopener">経路</a>' + (isFd(it) ? '<a href="' + esc("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapsQuery(it))) + '" target="_blank" rel="noopener">Googleマップ</a>' : "");
      });
      return { r: R, none: none };
    }
    function cmHTML(list) {
      var o = cmRows(list), n = list.length, u = list.every(isFd) ? "店" : "か所";
      return headHTML(ink, "list", "候補を横にならべて見る", n + u + "をくらべる") +
        '<div class="c-cm-w" tabindex="0" role="region" aria-label="比較表"><table class="c-cm"><thead><tr><td></td>' + list.map(function (it, i) {
          var p = KKM && KKM[it.id] && KKM[it.id].p;
          return '<th scope="col"><span class="c-cm-top"><b class="c-cm-no">' + (i + 1) + '</b><button type="button" class="c-cm-x" data-act="cmp" data-id="' + esc(it.id) + '" aria-pressed="true" aria-label="' + esc(it.name) + 'を候補から外す" title="候補から外す">' + icon("close") + "</button></span>" +
            (p ? '<img class="c-cm-ph" src="' + esc(kkThumb(p, 250)) + '" alt="" loading="lazy" decoding="async" title="' + esc("写真：" + p[4] + "（" + p[5] + "）／Wikimedia Commons") + '">' : '<span class="c-cm-ic">' + sbIcon(it) + "</span>") +
            '<button type="button" class="c-cm-nm" data-act="select" data-id="' + esc(it.id) + '">' + esc(it.name) + "</button></th>";
        }).join("") + "</tr></thead><tbody>" + o.r.map(function (r) { return '<tr><th scope="row">' + r[0] + "</th>" + r[1].map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" +
        (o.none.length ? '<p class="c-note">' + o.none.join("・") + "は、" + (n > 1 ? "どの" + (u === "店" ? "店" : "場所") + "も" : "") + "載せていません。</p>" : "") +
        '<p class="c-note">時間・休み・料金は変わることがあります。行く前に、公式ページ' + (u === "店" ? "か店" : "") + "で確かめてください。" + cmCred(list) + "</p>" +
        '<div class="c-route-acts"><button type="button" class="c-btn is-main" data-act="cmpcourse">' + icon("flag") + "この" + n + u + 'でコースを作る</button><button type="button" class="c-btn" data-act="cmpprint">' + icon("print") + '比較表を印刷</button><button type="button" class="c-btn" data-act="cmpclear">候補を全部外す</button></div>' +
        qrBlock(CM.ids, "同じ" + n + u);
    }
    function cmCred(list) {
      var a = list.map(function (it) { return KKM && KKM[it.id] && KKM[it.id].p; }).filter(Boolean).map(function (p) { return p[4] + "（" + p[5] + "）"; });
      return a.length ? "写真：" + esc(a.join("、")) + "／Wikimedia Commons" : "";
    }
    // スマホへ送る二次元コード。場所の番号だけの短いリンク（#k=番号,番号…）にする
    function kUrl(ids) { return location.href.split("#")[0] + "#k=" + ids.join(","); }
    function qrBlock(ids, what) {
      var q = cmUse() && ids.length ? qrSvg(kUrl(ids)) : "";
      return q ? '<div class="c-qr">' + q + '<div><p class="c-qr-h">スマホに送る</p><p>スマホのカメラで読み取ると、' + esc(what) + "がスマホの地図で開きます。</p></div></div>" : "";
    }
    function cmCourse() {
      var add = CM.ids.filter(function (id) { return byId[id] && favs.indexOf(id) === -1; });
      favs = favs.concat(add);
      store.set(KEY.fav, favs);
      paintFavs();
      openCourse(null);
      toast(add.length ? "コースに" + add.length + "か所を入れました" : "候補は、もうコースに入っています");
    }
    function cmPrint() {
      var list = CM.ids.map(function (id) { return byId[id]; }).filter(Boolean), o = cmRows(list);
      if (!list.length) { return; }
      printBox("<h1>くらべる表</h1>" + printDay("") + '<table class="p-cm"><thead><tr><th></th>' + list.map(function (it, i) { return "<th>" + (i + 1) + "　" + esc(it.name) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        o.r.filter(function (r) { return r[0] !== "リンク" && r[0] !== "いま"; }).map(function (r) { return "<tr><th>" + r[0] + "</th>" + r[1].map(function (c) { return "<td>" + c.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<\/span><span class="c-dk-t">/g, "、") + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</tbody></table><p class=\"p-line\">時間・休み・料金は変わることがあります。行く前に確かめてください。</p>" + printQr(CM.ids));
    }

    // ---- スマホ・タブレット版の場所の画面：まず5行までの要点と、よく使うボタンだけを出す。残り（写真・設備・空から今と昔など）は「くわしく」で開く ----
    // 店の今日の営業時間
    function smDay(it, J) {
      var s = spansOn(it.oh, J.wd, J.hol, J.week), a = [], k;
      if (s.length === 2 && s[0] === 0 && s[1] === 1440) { return "24時間"; }
      for (k = 0; k < s.length; k += 2) { a.push(nrHM(s[k]) + "〜" + (s[k + 1] >= 1440 ? "翌" : "") + nrHM(s[k + 1])); }
      return a.join("、");
    }
    // ひとこと：おすすめの一覧のひとこと、なければ説明の1文目
    function smWhy(it, k) {
      var t = k ? k.w || "" : "";
      if (!t && it.lead) { t = it.lead.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, "$1").split("。")[0]; if (/確かめてください|載っている(店|施設)/.test(t)) { t = ""; } }
      return t.length > 64 ? t.slice(0, 63) + "…" : t;
    }
    function smPhoto(it) {
      var p = KKM && KKM[it.id] && KKM[it.id].p, o;
      if (!p) { o = OS.it.filter(function (x) { return x.id === it.id; })[0]; p = o && o.p; }
      return p || null;
    }
    function smHTML(it) {
      var j = osuDate(), J = dayAt(Date.now()), k = OS.d === 2 ? nrKnow(j)[it.id] : null, x = nowOf(it, J, k ? k.cl : null, j), fd = isFd(it), sss = SSS.by[it.id], L = [], st = dkSt(it), p = smPhoto(it), t, a, m, q;
      function add(ic, html, cls) { if (html && L.length < 5) { L.push("<li" + (cls ? ' class="' + cls + '"' : "") + ">" + icon(ic) + "<span>" + html + "</span></li>"); } }
      if (it.notices.length) { add("info", statusHTML(it) + rich(it.notices[0]), "is-warn"); } else if (statusHTML(it)) { add("info", statusHTML(it)); }
      if (sss) { L.push('<li class="is-sss">' + SSS_B + "<span><b>" + esc(sss.h) + "</b></span></li>"); }
      if (fd) {
        t = it.oh ? smDay(it, J) : "";
        a = !it.oh ? "" : x[0] === "now" ? '<b class="is-on">' + (newYear() ? "ふだんなら営業中" : "いま営業中") + "</b>" : "<b>" + (x[0] === "shut" ? "今日は休み" : x[0] === "soon" ? "いまは準備中" : "いまは営業時間外") + "</b>";
        add("clock", it.oh ? a + (t && x[0] !== "shut" ? "・今日は" + t : "") : "営業時間は店に確認");
      } else {
        t = cmTx(it, /^時間/, 44);
        q = cmTx(it, /^休み/, 28);
        a = x[2] ? "" : x[0] === "now" ? '<b class="is-on">' + (newYear() ? "ふだんなら" : "いま") + "開いている</b>" : x[0] === "soon" ? "<b>今日は" + nrHM(x[1]) + "から</b>" : x[0] === "done" ? "<b>今日はもう終わり</b>" : x[0] === "shut" && !it.notices.length ? "<b>今日は休み</b>" : "";
        add("clock", [a, t, q ? "休み：" + q : ""].filter(Boolean).join("・"));
      }
      m = pos && it.pin ? meters(pos, it) : 0;
      add("rail", [st[0] ? esc(st[0]) + "駅 " + esc(st[1]) : "", m ? "現在地から" + (m > 2400 ? fmtDist(m) : "徒歩" + walkMin(m) + "分") : ""].filter(Boolean).join("・"));
      if (!fd) { add(sss && !sss.fee ? "people" : "yen", !sss ? cmTx(it, /^料金/, 44) : sss.fee ? esc([sss.fee, sss.who].filter(Boolean).join("・")) : sss.who ? "使える人：" + esc(sss.who) : ""); }
      if (fd) {
        a = dealsOf(it);
        add("tag", a.length ? (dealToday(it) ? "<b>今日のお得</b>" : "お得な日") + "：" + a.map(function (d) { return esc(d.r + "「" + d.n + "」"); }).join("、") : "");
        a = ["togo", "wkend", "morning", "late", "kidsmenu", "wifi", "park", "drink", "smoke"].filter(function (r) { return PRESET[r] && PRESET[r].test(it); }).map(function (r) { return esc(PRESET[r].label); });
        if (it.has("支払い:いたばしPay")) { a.unshift("いたばしPay"); }
        add("check", a.slice(0, 6).join("・"));
      } else if (sss) { add("check", esc(sss.how.split("。")[0])); } else { add("bulb", esc(smWhy(it, k))); }
      add("pin", rich(it.addr || it.area + it.town));
      q = firstTel(it);
      a = '<a class="c-btn is-main" href="' + esc(routeHref(it)) + '" target="_blank" rel="noopener">' + icon("route") + '経路を開く</a><button type="button" class="c-btn c-fav" data-act="fav" data-id="' + esc(it.id) + '" aria-pressed="false">' + icon("star") + "<span>コースに入れる</span></button>" +
        (cmUse() ? '<button type="button" class="c-btn c-cmp-a" data-act="cmp" data-id="' + esc(it.id) + '" aria-pressed="' + (cmHas(it.id) ? "true" : "false") + '">' + icon("list") + "<span>くらべる候補に入れる</span></button>" : "") +
        (it.url ? '<a class="c-btn" href="' + esc(it.url) + '" target="_blank" rel="noopener">' + icon("ext") + linkWord(it) + "</a>" : q ? '<a class="c-btn" href="tel:' + esc(q[1]) + '">' + icon("phone") + "電話</a>" :
          '<a class="c-btn" href="' + esc(it.gm || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapsQuery(it))) + '" target="_blank" rel="noopener">' + icon("pin") + "Googleマップ</a>") +
        '<button type="button" class="c-btn" data-act="summore">くわしく' + icon("chevron") + "</button>";
      return '<div class="c-sum"><div class="c-sum-b">' + (p ? '<img class="c-sum-ph" src="' + esc(kkThumb(p, 250)) + '" alt="" loading="lazy" decoding="async"' + (p[7] ? ' data-fb="' + esc(kkThumb(p, p[7], "thumb")) + '"' : "") + ">" : "") + '<ul class="c-sum-l">' + L.join("") + "</ul></div>" +
        (p ? '<p class="c-sum-c">写真：' + esc(p[4] + "（" + p[5] + "）") + "／Wikimedia Commons</p>" : "") + '<div class="c-sum-a">' + a + '</div></div><div class="c-dm" tabindex="-1" hidden></div>';
    }
    // 低い画面で「経路を開く」まで入らないときは、要点の写真を省く（写真は「くわしく」に出る）
    function smFit(su, H) {
      var k = stage.clientWidth + "x" + H, b = $(".c-sum-a", su);
      if (su.getAttribute("data-fit") === k || !b) { return; }
      su.setAttribute("data-fit", k);
      su.classList.remove("is-tight");
      if (24 + b.firstElementChild.getBoundingClientRect().bottom - sheet.getBoundingClientRect().top + sheet.scrollTop + 4 > Math.round(H * 0.7)) { su.classList.add("is-tight"); }
    }
    // 「くわしく」：要点と入れ替えて、全部の説明を出す
    function smMore() {
      if (narrow() && PS.snap !== "full") { setSnap("full"); PS.up = 1; } else { smOpen(); }
      var m = $(".c-dm", sheet);
      if (m && !m.hidden) { try { m.focus({ preventScroll: true }); } catch (e) {} }
    }
    // 要点 → 全部の説明
    function smOpen() {
      var it = byId[selId()], m = $(".c-dm", sheet), s = $(".c-sum", sheet);
      if (!it || !m || !s || s.hidden) { return; }
      if (!m.firstChild) { m.innerHTML = sssPart(it) + dealHTML(it) + itemBody(it); }
      m.hidden = false;
      s.hidden = true;
      paintFavs();
      paintWent();
      cmPaint();
      apInit();
    }
    // 全部の説明 → 要点
    function smShut() {
      var m = $(".c-dm", sheet), s = $(".c-sum", sheet);
      if (!m || !s || m.hidden) { return; }
      m.hidden = true;
      s.hidden = false;
      s.removeAttribute("data-fit");
    }

    var hdX = document.createElement("div");
    hdX.className = "c-hd-x";
    hdX.hidden = true;
    stage.appendChild(hdX);
    function hdMove() {
      var pd;
      if (HD.ret) { HD.ret.mv = true; }
      if (DK.ret) { DK.ret.mv = true; }
      if (CM.ret) { CM.ret.mv = true; }
      HD.want = false;
      if (!HD.on) { return; }
      HD.mv = true;
      if (!sheet.hidden || !hdX.hidden) { return; }
      pd = mapPad();
      hdX.style.left = Math.round((pd.l + stage.clientWidth - pd.r) / 2) + "px";
      hdX.style.top = Math.round((pd.t + stage.clientHeight - pd.b) / 2) + "px";
      hdX.hidden = false;
      if (HD.mk) { map.removeLayer(HD.mk); HD.mk = null; }
    }
    // 入れ替わるおすすめのカードは、3件目の場所に入れる（最初の3件を9秒出したあと）。入れ替わっている間は、地図の3番のピンを薄い点に戻す
    function hdSlot() {
      if (!HD.on || HD.pg || HD.mv || HD.dock || !sheet.hidden || osuCalm() || (narrow() && PS.snap === "peek") || Date.now() - HD.t0 < HD_WAIT) { return null; }
      return $$(".c-hd-l>li", sbHd)[HD_PER - 1] || null;
    }
    function hdDock(li, el) {
      HD.dock = li;
      li.classList.add("is-dock");
      el.classList.add("is-dock");
      li.appendChild(el);
      OS.ate = Date.now();
      hdNums(true);
    }
    function hdUndock() {
      if (!HD.dock) { return; }
      HD.dock.classList.remove("is-dock");
      HD.dock = null;
      if (HD.on) { hdNums(); }
    }

    // ---- 右上の「もっと」（スマホ・タブレット版）：近くのおすすめ・SSS・徒歩圏・地図の表示をまとめる ----
    var moreBtn = document.createElement("button"), moreBox = document.createElement("div");
    moreBtn.type = "button";
    moreBtn.className = "c-round c-morebtn";
    moreBtn.setAttribute("data-act", "hdside");
    moreBtn.setAttribute("aria-expanded", "false");
    moreBtn.setAttribute("aria-label", "もっと（近くのおすすめ・SSS・徒歩圏・地図の表示）");
    moreBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="5.5" cy="12" r="1.9" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.9" fill="currentColor" stroke="none"/></svg><span class="c-more-t">もっと</span>';
    moreBox.className = "c-morebox";
    moreBox.setAttribute("role", "group");
    moreBox.setAttribute("aria-label", "ほかの機能");
    moreBox.hidden = true;
    var MORE = [["nr", "近くのおすすめ", "駅や町を選んで探す"], ["sss", "SSS", "知ると暮らしが変わる場所"], ["rings", "徒歩圏", "5・10・20分の範囲を出す"], ["trmenu", "地図の表示", "背景・路線・バス停・トイレ"]];
    MORE.forEach(function (m) {
      var b = $('[data-act="' + m[0] + '"]', side), s = document.createElement("span");
      if (!b) { return; }
      s.className = "c-round-t";
      s.innerHTML = "<b>" + m[1] + "</b><small>" + m[2] + "</small>";
      b.appendChild(s);
    });
    function moreOpen(on) {
      moreBox.hidden = !on;
      moreBtn.setAttribute("aria-expanded", on ? "true" : "false");
      stage.classList.toggle("is-more", on);
      if (on) { hintHide(); }
    }
    moreBox.addEventListener("click", function () { setTimeout(function () { moreOpen(false); }, 0); });

    // ---- 案内の吹き出し（スマホ・タブレット版は1つずつ）：現在地 → ホーム画面に置く、を10秒ごとに入れ替える ----
    var TIP = { i: 0, t: 0 };
    function tipRun() {
      var l = [], k;
      clearTimeout(TIP.t);
      if (isHand()) {
        if (locBtn && locBtn.classList.contains("is-ask")) { l.push("loc"); }
        if ($(".c-iapp", stage)) { l.push("ia"); }
        k = l.length ? l[TIP.i++ % l.length] : "";
        if (l.length > 1) { TIP.t = setTimeout(tipRun, 10000); }
      }
      stage.classList.toggle("is-tip-loc", k === "loc");
      stage.classList.toggle("is-tip-ia", k === "ia");
    }

    // ---- 版の切り替え（メニューの「見せ方」） ----
    var dvBox = document.createElement("div");
    dvBox.className = "c-textsize c-devsw";
    dvBox.setAttribute("role", "group");
    dvBox.setAttribute("aria-label", "見せ方（端末に合わせて自動で選んでいます）");
    dvBox.innerHTML = '<span class="c-textsize-lb">見せ方</span><button type="button" data-act="dev" data-v="hand">スマホ版</button><button type="button" data-act="dev" data-v="desk">PC版</button>';
    dbar.insertBefore(dvBox, $(".c-textsize", dbar).nextSibling);
    function dvPaint() {
      var h = isHand();
      root.classList.toggle("is-hand", h);
      root.classList.toggle("is-desk", !h);
      sbOrder();
      cmPaint();
      if (h) { DK.wide = false; stage.classList.remove("is-pcwide"); }
      $$("button", dvBox).forEach(function (b) { b.setAttribute("aria-pressed", (b.getAttribute("data-v") === "hand") === h ? "true" : "false"); });
      // 右上のボタン：スマホ・タブレット版は「もっと」の中へ、PC版は元の列へ
      if (moreBtn.parentNode !== side) { side.appendChild(moreBtn); side.appendChild(moreBox); }
      moreBtn.hidden = !h;
      moreOpen(false);
      (h ? MORE.map(function (m) { return m[0]; }) : ["rings", "nr", "sss", "trmenu"]).forEach(function (a) {
        var b = $('[data-act="' + a + '"]', side);
        if (b) { if (h) { moreBox.appendChild(b); } else { side.insertBefore(b, moreBtn); } }
      });
      TIP.i = 0;
      tipRun();
    }
    function dvSet(v) {
      if (v !== "hand" && v !== "desk") { return; }
      drawerOpen(false);
      if (v === (isHand() ? "hand" : "desk")) { return; }
      DV.pick = v === DV.auto ? "" : v;
      store.set(KEY.dev, DV.pick);
      osuHide();
      if (S.panel) { closePanel(); }
      dvPaint();
      apply(false);
      if (HD.on) { hdFit(); } else { ensureView(); }
      trSync();
      wcSync();
      wfSync();
      sideFit();
      clearTimeout(OS.wait);
      OS.wait = setTimeout(osuShow, 1500);
      toast(v === "hand" ? "スマホ版に切り替えました。近い3件から出します" : "PC版に切り替えました。全部のピンと一覧を出します");
    }

    function osuBoot() {
      if (!map) { return; }
      OS.gone = osuMem().x === osuYmd();
      map.on("movestart zoomstart", function () { OS.mv = true; clearTimeout(OS.mvT); osuRun(); });
      map.on("moveend zoomend", function () { clearTimeout(OS.mvT); OS.mvT = setTimeout(function () { OS.mv = false; osuRun(); }, 3000); });
      map.on("zoomend", function () { if (OS.el && !OS.off) { osuMark(OS.cur.set[OS.cur.i]); } });
      map.on("dragstart", function () { if (OS.ret) { OS.ret.mv = true; } hdMove(); });
      mapEl.addEventListener("touchstart", function (e) { if (e.touches.length > 1) { hdMove(); } }, { passive: true });
      mapEl.addEventListener("wheel", hdMove, { passive: true });
      document.addEventListener("visibilitychange", osuRun);
      window.addEventListener("resize", debounce(osuWatch, 150));
      var go = function () { setTimeout(function () { OS.ready = true; osuShow(); }, 3000); };
      if ("IntersectionObserver" in window) {
        var io2 = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io2.disconnect(); go(); } }, { threshold: 0.5 });
        io2.observe(stage);
      } else { go(); }
    }

    // 今日の豆知識（最初の画面）：場所の豆知識を1つずつ出す。mame.json は、画面が落ち着いてから読み込む
    // 出かけるの地図では、豆知識のページへの入口だけを出す
    function sbMmTabs() {
      return '<div class="c-mmp-tabs is-home">' + [["ward", "区ごとの話"], ["rank", "23区くらべ"], ["ev", mon + "月の行事"], ["hist", "年表"], ["trans", "電車ときっぷ"]].map(function (t) {
        return '<button type="button" class="c-pill" data-act="mame" data-tab="' + t[0] + '">' + t[1] + "</button>";
      }).join("") + "</div>";
    }
    function sbMmPaint(home) {
      if (!home) {
        var out = S.purp === "out" && !S.ws.length;
        sbMm.hidden = !out;
        if (out && SB.mmp !== "out") { SB.mmp = "out"; sbMm.innerHTML = '<p class="c-sb-h">東京23区の豆知識</p>' + sbMmTabs(); }
        return;
      }
      if (!MM) {
        sbMm.hidden = true;
        if (!SB.mmw) { SB.mmw = 1; setTimeout(function () { mmLoad().then(function (j) { if (j) { sbMmPaint(atHome()); } }); }, 1200); }
        return;
      }
      if (!SB.mm) {
        SB.mm = [];
        Object.keys(MM.items).forEach(function (id) {
          (MM.items[id].mm || []).forEach(function (t) { if (t.length >= 18 && t.length <= 90 && MM.names[id] && !/時点|休館|めぐりの一つ/.test(t)) { SB.mm.push([id, t]); } });
        });
        for (var i = SB.mm.length - 1; i > 0; i--) { var q = Math.floor(Math.random() * (i + 1)), x = SB.mm[i]; SB.mm[i] = SB.mm[q]; SB.mm[q] = x; }
        SB.mmi = 0;
      }
      sbMm.hidden = !SB.mm.length;
      if (!SB.mm.length || SB.mmp === SB.mmi) { return; }
      SB.mmp = SB.mmi;
      var c = SB.mm[SB.mmi % SB.mm.length], n = MM.names[c[0]];
      sbMm.innerHTML = '<p class="c-sb-h">今日の豆知識</p><div class="c-mm is-fact"><p class="c-mm-q">' + icon("bulb") + "<b>" + esc(n[0]) + "</b><small>" + esc(n[1]) + '</small></p><p class="c-mm-p">' + mmRich(c[1]) + "</p></div>" +
        '<div class="c-sb-pk-acts"><button type="button" class="c-sb-pk-go" data-sb="mmgo" data-id="' + esc(c[0]) + '">地図で見る</button><button type="button" class="c-sb-pk-nx" data-sb="mmnext">次へ</button></div>' +
        sbMmTabs();
    }

    // 近くの場所（最初の画面）：現在地から近い場所を、暮らす・食べる・出かけるごとに2か所ずつ（目的別は重なるので出さない）
    function sbNearPaint() {
      if (!pos) {
        sbNear.innerHTML = '<p class="c-sb-h">近くの場所</p><button type="button" class="c-sb-loc" data-sb="locate">' + icon("locate") + "現在地から近い場所を見る</button>" +
          '<p class="c-sb-note">現在地は、近い場所を出すために、この画面の中だけで使います。</p>';
        return;
      }
      var h = '<p class="c-sb-h">近くの場所<span class="c-sb-n">現在地から</span></p>';
      PURPS.forEach(function (p) {
        var c = [];
        items.forEach(function (it) {
          if (p.cross || !it.pin || it.approx || !inPurp(it, p)) { return; }
          var s = statusOf(it);
          if (s && s[1] === "is-closed") { return; }
          c.push([meters(pos, it), it]);
        });
        if (!c.length) { return; }
        c.sort(function (x, y) { return x[0] - y[0]; });
        h += '<p class="c-sb-nh" style="--c:' + p.color + '">' + icon(p.icon) + esc(p.label) + '</p><ul class="c-sb-rows">' +
          c.slice(0, 2).map(function (x) { return sbRowHTML(x[1], x[0]); }).join("") + "</ul>";
      });
      sbNear.innerHTML = h;
    }

    // よく使う条件（最初の画面）：押すと、その地図をその条件で出す
    var SB_OFTEN = [["stay", ["q:rain", "q:kids", "q:study", "q:snow", "q:evnow"]], ["food", ["togo", "late"]]];
    function oftenOk(p, k) { return k.indexOf("q:") === 0 ? items.some(function (it) { return kindMatch(it, k); }) : !!PRESET[k] && items.some(function (it) { return inPurp(it, p) && PRESET[k].test(it); }); }
    function oftenLab(k) { return k.indexOf("q:") === 0 ? [CFG.qicon[k] || "pin", KLAB[k] || "", "「" + (KLAB[k] || "") + "」の場所"] : [PRESET[k].icon, PRESET[k].label, PRESET[k].say]; }
    function sbOftenPaint() {
      if (SB.often) { if (!sbOften.firstChild) { sbOften.innerHTML = SB.often; } return; }
      var h = "";
      SB_OFTEN.forEach(function (g) {
        var p = PURP[g[0]];
        if (!p) { return; }
        var ks = g[1].filter(function (k) { return oftenOk(p, k); });
        if (!ks.length) { return; }
        h += '<div class="c-sb-og"><span class="c-sb-op" style="--c:' + p.color + '">' + icon(p.icon) + esc(p.label) + '</span><span class="c-sb-oc">' +
          ks.map(function (k) {
            var ol = oftenLab(k);
            return '<button type="button" class="c-chip c-sb-chip" data-sb="often" data-p="' + p.key + '" data-k="' + k + '" title="' + esc(p.label + "の地図で、" + ol[2] + "を出します") + '">' +
              icon(ol[0]) + "<span>" + esc(ol[1]) + "</span></button>";
          }).join("") + "</span></div>";
      });
      SB.often = h ? '<p class="c-sb-h">よく使う条件</p>' + h : " ";
      sbOften.innerHTML = SB.often;
    }

    // 一覧の行に重ねたピンを目立たせる
    var sbHot = null;
    function sbHotSet(id) {
      if (sbHot === id) { return; }
      if (sbHot) { pinClass(sbHot, "is-hot", false); }
      sbHot = id;
      if (id) { pinClass(id, "is-hot", true); }
      // 店を駅ごとの数字の円にまとめているときは、同じ駅の円を目立たせる
      var k = SN && SN.on && id && byId[id] && isFd(byId[id]) ? stName(byId[id]) : "";
      if (SN && SN.hot !== k) { SN.hot = k; if (pinLayer) { pinLayer.redraw(); } }
    }
    pbase.addEventListener("mouseover", function (e) {
      var r = e.target.closest ? e.target.closest(".c-sb-row, .c-dt tr[data-id]") : null;
      sbHotSet(r ? r.getAttribute("data-id") : null);
    });
    pbase.addEventListener("mouseleave", function () { sbHotSet(null); });
    // 件数表の駅にカーソルを合わせると、地図の同じ駅の円を目立たせる
    sbKt.addEventListener("mouseover", function (e) {
      var r = e.target.closest ? e.target.closest("tr[data-k]") : null, k = r && ktFood() ? r.getAttribute("data-k") : "";
      if (SN.hot !== k) { SN.hot = k; if (pinLayer) { pinLayer.redraw(); } }
    });
    sbKt.addEventListener("mouseleave", function () { if (SN.hot) { SN.hot = ""; if (pinLayer) { pinLayer.redraw(); } } });
    pbase.addEventListener("change", function (e) {
      if (!e.target.classList || !e.target.classList.contains("c-dk-sel")) { return; }
      SB.sort = e.target.value;
      store.set(KEY.sort, SB.sort);
      sbBuild();
      var q = $(".c-dk-sel", sbList);
      if (q) { try { q.focus({ preventScroll: true }); } catch (e2) {} }
    });
    pbase.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-sb]") : null;
      if (!b || !pbase.contains(b)) { return; }
      var a = b.getAttribute("data-sb");
      if (a === "sort") {
        SB.sort = b.getAttribute("data-v") || "rec";
        store.set(KEY.sort, SB.sort);
        sbBuild();
      } else if (a === "kt") {
        ktGo(b.getAttribute("data-r"), b.getAttribute("data-c"));
      } else if (a === "ktsort") {
        KT.sort = b.getAttribute("data-v");
        ktPaint();
      } else if (a === "ktmore") {
        KT.open = !KT.open;
        ktPaint();
      } else if (a === "wide") {
        dkWide(!DK.wide);
      } else if (a === "dkmore") {
        DK.lim += 50;
        sbBuild();
      } else if (a === "seenx") {
        seenClear();
      } else if (a === "osgo") {
        osuGo(b.getAttribute("data-id"));
      } else if (a === "osmore") {
        OS.all = true;
        osuList();
      } else if (a === "osnew") {
        // 今の12か所を外して選び直し、カードも出し直す
        var os0 = {};
        OS.cur.set.forEach(function (x) { os0[x.id] = 1; });
        osuHide();
        OS.cur = OS.sets[OS.key] = osuNew(os0);
        OS.gone = false;
        OS.ready = true;
        osuList();
        osuShow();
      } else if (a === "mmnext") {
        SB.mmi++;
        sbMmPaint(atHome());
      } else if (a === "mmgo") {
        select(b.getAttribute("data-id"), { label: "今日の豆知識から" });
      } else if (a === "locate") {
        locateMe(true);
      } else if (a === "often") {
        var pk = b.getAttribute("data-p"), k = b.getAttribute("data-k");
        if (!PURP[pk] || (!PRESET[k] && k.indexOf("q:") !== 0)) { return; }
        setPurp(pk);
        if (k.indexOf("q:") === 0) {
          // 目的別の種類：その種類だけを出す（見頃が近いは、花・紅葉を見るの2段目）
          var qg = kParent(k) || (PURP[pk].sub && Object.keys(PURP[pk].sub).filter(function (g) { return PURP[pk].sub[g].some(function (x) { return x[0] === k; }); })[0]) || k;
          S.off = PURP[pk].kinds.map(function (x) { return x[0]; }).filter(function (x) { return x !== qg; });
          if (qg !== k) { S.kind = k; }
        } else { S.presets = [k]; }
        if (S.panel && S.panel.type !== "item") { closePanel(); }
        apply(true);
        toast(oftenLab(k)[2] + "を表示しています");
      }
    });
    // 写真が読めないときは、予備の画像、それもだめなら写真を外す
    pbase.addEventListener("error", function (e) {
      var t = e.target;
      if (!t || t.tagName !== "IMG" || !t.closest || !t.closest(".c-sb-pick, .c-sb-list, .c-sb-near")) { return; }
      var fb = t.getAttribute("data-fb");
      if (fb && t.getAttribute("src") !== fb) { t.setAttribute("src", fb); return; }
      t.parentNode.removeChild(t);
    }, true);
    sheet.addEventListener("error", function (e) {
      var t = e.target, fb = t && t.tagName === "IMG" && t.closest && t.closest(".c-th-ph") ? t.getAttribute("data-fb") : null;
      if (fb === null && !(t && t.closest && t.closest(".c-th-ph"))) { return; }
      if (fb && t.getAttribute("src") !== fb) { t.setAttribute("src", fb); return; }
      var r = t.closest("[data-id]"), o = r && TH.pl[r.getAttribute("data-id")], k = o && CATS[o.c];
      t.parentNode.innerHTML = k ? '<span class="c-sb-dot" style="--c:' + k.color + '">' + icon(k.icon) + "</span>" : "";
    }, true);
    if (map) { map.on("moveend", debounce(sbBuild, 200)); }


    function narrow() { return !isWide(); }
    function snapPx(s) { return snapPx0(s) + (s !== "full" && typeof cmBar !== "undefined" && cmBar && !cmBar.hidden ? cmBar.offsetHeight : 0); }
    function snapPx0(s) {
      var H = stage.clientHeight, sr = stage.getBoundingClientRect(), top = topBar.getBoundingClientRect().bottom - sr.top + 8;
      if (s === "full") { return Math.max(160, Math.round(H - top)); }
      var su = s === "half" && isHand() && !sheet.hidden ? $(".c-sum:not([hidden])", sheet) : null;
      if (su) { smFit(su, H); return Math.min(Math.round(H - top), Math.max(260, Math.min(Math.round(H * 0.7), 24 + su.offsetTop + su.offsetHeight + 12))); }
      if (s === "half" && HD && HD.on && sheet.hidden) { return Math.min(Math.round(H - top), Math.round(H * 0.64), 24 + sbHd.offsetHeight + 8); }
      if (s === "half") {
        var hh = Math.round(H * 0.5), pn = $(".c-panel"), gr = $(".c-home-grid", homeEl);
        if (PS.home && sheet.hidden && pn && gr && gr.offsetHeight) { hh = Math.max(hh, Math.min(Math.round(H * 0.68), Math.round(gr.getBoundingClientRect().bottom - pn.getBoundingClientRect().top + 14))); }
        return Math.min(Math.round(H - top), Math.max(260, hh));
      }
      var el = !sheet.hidden ? $(".c-sh-head", sheet) : PS.home ? $(".c-home-h", homeEl) : HD && HD.on ? $(".c-hd-h", sbHd) : lhead;
      return Math.max(84, Math.min(24 + (el ? el.offsetHeight : 60) + 4, Math.round(H * 0.45)));
    }
    // 地図の右のボタン（上の列と下の列）の並べ方。高さが足りないときは、
    // 横にずらす（tight）→ 上の列を2列にする（grid）→ 横一列にする（row）→ 上の列を隠す（fab・fabrow）→ 両方隠す（none）の順に変える
    var FLOATS = ["tight", "grid", "row", "fab", "fabrow", "none"];
    function sideFit() {
      if (!side || typeof fab === "undefined" || !fab) { return; }
      var nar = narrow(), mode = "", H = stage.clientHeight, W = stage.clientWidth, y0 = stage.getBoundingClientRect().top, gt = 0;
      function btm(e) { return e && !e.hidden && e.getClientRects().length ? e.getBoundingClientRect().bottom - y0 : 0; }
      function cnt(e) { return [].filter.call(e.children, function (x) { return getComputedStyle(x).display !== "none"; }).length; }
      function len(n, z, g) { return n * z + Math.max(0, n - 1) * g; }
      if (root.classList.contains("is-app") && H > 0) {
        var z = nar ? 44 : 46, ns = cnt(side), nf = cnt(fab), head = Math.max(nar ? btm(topBar) : 0, btm(chips)), rows = Math.max(head, btm(kindsEl), btm(kinds2El)),
          base = H - (nar ? (PS.px || 0) + 12 : 28), at = nar ? head + 12 : 12, up = nar ? head + 4 : 12, colF = up + len(nf, z, 8) <= base, line = base - z >= rows + 4;
        if (at + len(ns, z, 8) + 6 <= base - len(nf, 50, 10)) { mode = ""; }
        else if (nar && colF && at + len(ns, z, 8) <= base) { mode = "tight"; }
        else if (colF && rows + 6 + len(Math.ceil(ns / 2), z, 8) <= base) { mode = "grid"; gt = rows + 6; }
        else if (nar && line && W >= 480) { mode = "row"; }
        else if (colF) { mode = "fab"; }
        else if (nar && line) { mode = "fabrow"; }
        else { mode = "none"; }
      }
      FLOATS.forEach(function (k) { stage.classList.toggle("is-" + k, k === mode); });
      stage.style.setProperty("--gt", Math.round(gt) + "px");
      balOver();
      // ボタンの列が動き終わってから、もう一度確かめる
      clearTimeout(balTimer);
      balTimer = setTimeout(balOver, 320);
    }
    // 「現在地を有効にしてください」の吹き出しと「iPhoneで全画面表示」のボタンは、ほかのボタンや種類の段に重なるとき・スマホで詳しい情報を開いているときは隠す
    var balTimer = 0;
    function balOver() {
      var app = root.classList.contains("is-app"), s = stage.getBoundingClientRect(), sh = narrow() && !sheet.hidden;
      [["is-locover", ".c-locask"], ["is-iaover", ".c-iapp"]].forEach(function (x) {
        var t = app ? $(x[1], stage) : null, r = t ? t.getBoundingClientRect() : null;
        stage.classList.toggle(x[0], !!r && r.width > 0 && (sh || r.left < s.left || r.top < s.top + 2 || $$(".c-side .c-round, .c-fab > .c-round, .c-purposes, .c-kinds, .c-top, .c-panel, .c-ringinfo", stage).some(function (e) {
          var q = e.getBoundingClientRect();
          return !e.contains(t) && !e.closest(".c-lhead") && q.width > 0 && getComputedStyle(e).visibility !== "hidden" && q.left < r.right - 2 && q.right > r.left + 2 && q.top < r.bottom - 2 && q.bottom > r.top + 2;
        })));
      });
    }
    window.addEventListener("resize", function () { requestAnimationFrame(sideFit); });
    function setSnap(s) {
      var was = PS.snap;
      requestAnimationFrame(sideFit);
      ["peek", "half", "full"].forEach(function (k) { stage.classList.toggle("ps-" + k, narrow() && k === s); });
      if (!narrow()) { stage.style.removeProperty("--ph"); PS.px = 0; return; }
      // 場所の要点は、パネルをいちばん上まで上げると全部の説明に、半分に下げると要点に替わる
      if (HB) { hbSoon(); }
      if (isHand() && selId()) { if (s === "full") { smOpen(); } else if (s === "half") { smShut(); } }
      // 下げたら、見出しから見えるように先頭へ戻す
      if (was === "full" && s !== "full") { (sheet.hidden ? pbase : sheet).scrollTop = 0; }
      PS.snap = s;
      PS.up = 0;
      if (sheet.hidden) { PS.base = s; }
      PS.px = snapPx(s);
      stage.style.setProperty("--ph", PS.px + "px");
      if (s !== "full" && PS.fitq && sheet.hidden && document.activeElement !== qIn) {
        // 検索の一覧を下げた：結果のピンが見えるように、地図を合わせる
        PS.fitq = false; PS.typed = false;
        if (S.ws.length) { var fq = visible().filter(function (it) { return it.pin; }); if (fq.length) { fitTo(qNear(fq)); } }
      }
    }
    function pcOpen(on) {
      stage.classList.toggle("is-pcclosed", !on);
      pcTg.setAttribute("aria-expanded", on ? "true" : "false");
      pcTg.setAttribute("aria-label", on ? "左のパネルを閉じる" : "左のパネルを開く");
    }
    // 地図の見えている範囲（検索欄・目的の段・パネル・右のボタンをよけた範囲）
    function mapPad() {
      var sr = stage.getBoundingClientRect(), t = 0, l = 0, b = 0;
      (HD && HD.on ? [topBar, chips, kindsEl] : [topBar, chips]).forEach(function (el) {
        if (!el || el.offsetParent === null) { return; }
        var r = el.getBoundingClientRect();
        if (!r.height || (!narrow() && el === topBar && !stage.classList.contains("is-pcclosed"))) { return; }
        t = Math.max(t, r.bottom - sr.top);
      });
      if (narrow()) { b = PS.px || panel.offsetHeight; }
      else if (!stage.classList.contains("is-pcclosed")) { l = panel.offsetWidth; }
      return { t: t + 14, l: l + 18, r: 66, b: b + 14 };
    }
    function appTop(home, n, f) {
      var p = curPurp(), name = "", ic = "";
      if (S.ws.length) { name = "「" + S.q.trim() + "」の検索結果"; ic = icon("search"); }
      else if (S.hint && hint()) { name = hint().label; ic = icon("walk"); }
      else if (S.tag) { name = tagText(S.tag); ic = icon("tag"); }
      else if (p && allOn()) { name = PRESET[allKey()].say; ic = icon(PRESET[allKey()].icon); }
      else if (p) { name = p.name; ic = icon(p.icon); }
      else { name = "条件に合う場所"; ic = icon("list"); }
      $(".c-lhead-ic", lhead).innerHTML = ic;
      $(".c-lhead-ic", lhead).style.setProperty("--c", p && !S.ws.length && !S.tag && !S.hint && !allOn() ? p.color : "var(--ink)");
      $(".c-lhead-name", lhead).textContent = name;
      var np = 0;
      for (var id in visSet) { if (visSet[id] && byId[id] && byId[id].pin) { np++; } }
      if (isHand() && p && !narrowed() && !S.off.length && !allOn()) { n = np = p.n; }
      $(".c-lhead-n", lhead).innerHTML = !n && qWait() ? "探しています…" : "<b>" + n.toLocaleString("ja-JP") + "</b>" + esc(unitWord()) + (np < n ? "（地図に出ているのは" + np + "）" : "");
      if (home !== PS.home) {
        PS.home = home;
        if (sheet.hidden) { setSnap(home ? "half" : "peek"); }
      }
    }
    function appList() {
      if (S.panel) { closePanel(); }
      if (narrow()) { setSnap("full"); } else { pcOpen(true); }
      sbTownsOpen(true);
      var ix = sbTowns || $(".c-index", pbase);
      setTimeout(function () { pbase.scrollTop = Math.max(0, ix.offsetTop - (PS.home ? 0 : lhead.offsetHeight) - 8); }, 30);
    }
    function drawerOpen(on) {
      drawer.hidden = !on;
      if (on && hintEl && !hintEl.hidden) { hintHide(); } // 地図のボタンの案内は、メニューの上に残さない
      menuBtn.setAttribute("aria-expanded", on ? "true" : "false");
      if (on) { try { $(".c-drawer-x", drawer).focus({ preventScroll: true }); } catch (e) {} }
    }
    // スマホのパネル：つまみ・見出しを上下にドラッグして、小・中・大の3段階に合わせる
    var drag = null, eatClick = false;
    panel.addEventListener("pointerdown", function (e) {
      if (!narrow() || (e.button && e.button > 0)) { return; }
      var h = e.target.closest(".c-panel-grip, .c-lhead-top, .c-home-h, .c-sh-head, .c-hd-h");
      if (!h || (h !== pgrip && e.target.closest("button, a, select, input"))) { return; }
      dragOn(e.pointerId, e.clientY, h === pgrip);
    });
    function dragOn(id, y, grip) {
      drag = { id: id, y: y, h0: panel.getBoundingClientRect().height, moved: false, grip: grip, hist: [{ y: y, t: Date.now() }] };
    }
    function dragTo(y) {
      var dy = y - drag.y;
      if (!drag.moved) {
        if (Math.abs(dy) < 8) { return false; }
        drag.moved = true;
        panel.classList.add("is-drag");
      }
      drag.hist.push({ y: y, t: Date.now() });
      if (drag.hist.length > 6) { drag.hist.shift(); }
      var hmax = snapPx("full"), hmin = Math.min(snapPx("peek"), 84);
      PS.px = Math.max(hmin, Math.min(hmax, drag.h0 - dy));
      stage.style.setProperty("--ph", PS.px + "px");
      return true;
    }
    window.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) { return; }
      var was = drag.moved;
      if (!dragTo(e.clientY)) { return; }
      if (!was) { try { panel.setPointerCapture(drag.id); } catch (x) {} }
      if (e.cancelable) { e.preventDefault(); }
    }, { passive: false });
    // 中身を指で上下になぞったとき：いちばん上まで上がっていなければ先にパネルを上げ、中身の先頭で下へなぞったらパネルを下げる
    // （低いパネルの小さな窓の中で、中身だけが動くのを防ぐ）。横に送る段（条件・種類など）を横へなぞったときは、段を動かす
    var inner = null;
    function xRow(t, top) {
      for (; t && t !== top && t.nodeType === 1; t = t.parentNode) {
        if (t.scrollWidth > t.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(t).overflowX)) { return true; }
      }
      return false;
    }
    panel.addEventListener("touchstart", function (e) {
      var t = e.target, sc = sheet.hidden ? pbase : sheet;
      inner = null;
      if (!narrow() || e.touches.length !== 1 || drag || !t.closest || t.closest("input, select, textarea, .c-ap-v, .c-panel-grip, .c-lhead-top, .c-home-h, .c-sh-head, .c-hd-h")) { return; }
      inner = { x: e.touches[0].clientX, y: e.touches[0].clientY, sc: sc, on: false, wide: xRow(t, sc) };
    }, { passive: true });
    panel.addEventListener("touchmove", function (e) {
      if (!inner || e.touches.length !== 1) { return; }
      var t = e.touches[0], dx = t.clientX - inner.x, dy = t.clientY - inner.y;
      if (!inner.on) {
        if (!dx && !dy) { return; }
        if (document.activeElement === qIn) { qIn.blur(); } // 検索の結果を送り始めたら、画面のキーボードをしまう
        if ((inner.wide && Math.abs(dx) > Math.abs(dy)) || (dy <= 0 ? PS.snap === "full" : inner.sc.scrollTop > 0)) { inner = null; return; }
        inner.on = true;
        dragOn("t", inner.y, false);
      }
      if (e.cancelable) { e.preventDefault(); }
      dragTo(t.clientY);
    }, { passive: false });
    ["touchend", "touchcancel"].forEach(function (k) {
      panel.addEventListener(k, function () { if (inner && inner.on) { dragEnd({ pointerId: "t" }); } inner = null; });
    });
    function dragEnd(e) {
      if (!drag || e.pointerId !== drag.id) { return; }
      var d = drag;
      drag = null;
      panel.classList.remove("is-drag");
      if (!d.moved) {
        if (d.grip) { setSnap(PS.snap === "full" ? "half" : PS.snap === "half" ? "full" : "half"); }
        else if (HD.on && PS.snap === "peek" && sheet.hidden) { setSnap("half"); }
        return;
      }
      eatClick = true;
      setTimeout(function () { eatClick = false; }, 60);
      // 速さは、離す直前の動きから出す（上向きが正）
      var now = Date.now(), h = PS.px, s0 = d.hist[0];
      for (var i = d.hist.length - 1; i >= 0; i--) { if (now - d.hist[i].t <= 120) { s0 = d.hist[i]; } }
      var v = now - s0.t > 0 ? (s0.y - (d.hist[d.hist.length - 1] || s0).y) / (now - s0.t) : 0;
      var cand = ["peek", "half", "full"].map(function (s) { return { s: s, px: snapPx(s) }; });
      function near(l) { return l.reduce(function (a, c) { return Math.abs(c.px - h) < Math.abs(a.px - h) ? c : a; }); }
      // 48pxより動かしたか、はじいたときは、動かした向きの次の高さへ進める（少しだけ動かしたときは、元の高さに戻す）
      var pick = near(cand), mv = h - d.h0, up = Math.abs(v) > 0.6 ? v > 0 : mv > 0, list;
      if (Math.abs(v) > 0.6 || Math.abs(mv) > 48) {
        list = cand.filter(function (c) { return up ? c.px > d.h0 + 4 : c.px < d.h0 - 4; });
        if (list.length) { pick = near(list); }
      }
      setSnap(pick.s);
    }
    window.addEventListener("pointerup", dragEnd);
    window.addEventListener("pointercancel", dragEnd);
    root.addEventListener("click", function (e) { if (eatClick) { eatClick = false; e.stopPropagation(); e.preventDefault(); } }, true);
    pgrip.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSnap(PS.snap === "full" ? "half" : PS.snap === "half" ? "full" : "half"); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setSnap(PS.snap === "peek" ? "half" : "full"); }
      else if (e.key === "ArrowDown") { e.preventDefault(); setSnap(PS.snap === "full" ? "half" : "peek"); }
    });
    window.addEventListener("resize", debounce(function () { setSnap(PS.snap); }, 120));
    // スマホで地図の何もないところを押したら、パネルを小さくして地図を広く見せる
    if (map) {
      map.on("click", function (e) {
        if (!narrow() || RT.pick || Date.now() - (PS.pickAt || 0) < 400 || (e.sourceTarget && e.sourceTarget !== map)) { return; }
        if (PS.snap !== "peek" && !(PS.home && sheet.hidden)) { setSnap("peek"); }
      });
    }
    appHooks.enter = function () {
      setTimeout(function () { if (map) { map.invalidateSize(); } setSnap(PS.snap); }, 40);
      if (!isHand()) { setTimeout(hintShow, 1500); }
    };
    // ---- 機能の場所を知らせる吹き出し：ページを開くたび（更新するたび）に1つずつ、全部を2周したら出さない ----
    KEY.hint = "itbx-m-hint-v1";
    var HINTS = [
      { t: function () { return !sheet.hidden ? null : PS.home ? (narrow() ? $(".c-home-h", homeEl) : $(".c-home-grid", homeEl)) : kindsEl.hidden ? null : kindsEl; },
        x: function () { return PS.home ? "目的別を選ぶと、PC作業・雨の日・子どもと遊ぶ・花・夜などから探せます" : "種類のボタンを押すとピンを隠す・出す、長押しすると押した種類だけを出せます"; } },
      { t: function () { return $('[data-act="rt"]', fab); }, x: function () { return "都営交通の時刻表での経路と、JR・私鉄・地下鉄・バスすべてでの所要時間の目安を、切り替えて調べられます。出発地・目的地は駅名・停留所名で探します"; } },
      { t: function () { return $('[data-act="nr"]', side); }, x: function () { return "近くのおすすめ：現在地か、駅・町の名前・地図で選んだ場所のまわりから、行く価値のある場所を出せます"; } },
      { t: function () { return $('[data-act="sss"]', side); }, x: function () { return "SSS：知っているかどうかで暮らしが変わる場所だけを、都内全体から選んだ一覧です"; } },
      { t: function () { return $('[data-act="rings"]', side); }, x: function () { return "徒歩5・10・20分の範囲と、範囲の中の件数を出せます"; } },
      { t: function () { return menuBtn; }, x: function () { return "区ごとの話・行事・年表は、メニューの「東京23区の豆知識」から。地図の区の名前を押しても開きます"; } },
      { t: function () { return menuBtn; }, x: function () { return "場所を「コースに入れる」と、メニューの「自分のコース」で道順・印刷・共有ができます"; } },
      { t: function () { return menuBtn; }, x: function () { return "場所の「行った」で日付を残せます。町ごとの回った数はメニューの「行った場所」から"; } },
      { t: function () { return menuBtn; }, x: function () { return "文字は、メニューの「文字」で大きくできます"; } },
      { t: function () { return menuBtn; }, x: function () { return "記事やコメント欄へは、メニューの「地図を閉じて、ブログの記事を見る」で戻れます"; } },
    ];
    // スマホ・タブレット版の案内：1行か2行で読める長さにする
    var HINTS_H = [
      { t: function () { return moreBtn.hidden ? null : moreBtn; }, x: function () { return "「もっと」に、近くのおすすめ・SSS・徒歩圏・地図の表示があります"; } },
      { t: function () { return kindsEl.hidden ? null : kindsEl; }, x: function () { return "種類のボタンは、長押しすると押した種類だけを出せます"; } },
      { t: function () { return HD.on && narrow() ? $(".c-hd-h", sbHd) : null; }, x: function () { return "地図を動かすと、真ん中から近い3件に変わります"; } },
      { t: function () { return $('[data-act="rt"]', fab); }, x: function () { return "都営・JR・私鉄・バスの行き方を調べるボタンです"; } },
      { t: function () { return menuBtn; }, x: function () { return "メニューで、文字を大きくしたり、PC版に切り替えたりできます"; } },
      { t: function () { return menuBtn; }, x: function () { return "区ごとの話と行事は、メニューの「東京23区の豆知識」にあります"; } },
      { t: function () { return menuBtn; }, x: function () { return "「コースに入れる」を押した場所は、メニューの「自分のコース」に並びます"; } },
    ];
    var hintEl = null, hintTimer = 0, hintDone = false;
    function hintHide() {
      clearTimeout(hintTimer);
      if (hintEl) { hintEl.hidden = true; }
      hintOverlap();
    }
    function hintShow() {
      if (hintDone || T || thOn() || !root.classList.contains("is-app") || !drawer.hidden || RT.pick) { return; }
      var n = Number(store.get(KEY.hint, 0)) || 0, HL = isHand() ? HINTS_H : HINTS;
      if (n >= HL.length * 2) { hintDone = true; return; }
      if (isHand() && (!sheet.hidden || !moreBox.hidden || (narrow() && PS.snap === "full"))) { hintTimer = setTimeout(hintShow, 8000); return; }
      // まだ「？」を使ったことがない人には、ほかの案内より先に、1回だけ知らせる
      if (!Object.keys(HP.seen).length && hpBtn.offsetParent !== null) {
        HP.seen._h = 1;
        store.set(KEY.help, HP.seen);
        hintDone = true;
        hintPlace(hpBtn, "「？」に、できることの一覧があります。1つずつ、本物の画面で試せます");
        return;
      }
      for (var k = 0; k < HL.length; k++) {
        var h = HL[(n + k) % HL.length], el = h.t();
        if (!el || el.offsetParent === null) { continue; }
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) { continue; }
        hintDone = true;
        store.set(KEY.hint, n + k + 1);
        hintPlace(el, h.x());
        return;
      }
    }
    function hintPlace(el, text) {
      if (!hintEl) {
        hintEl = document.createElement("div");
        hintEl.setAttribute("role", "status");
        hintEl.innerHTML = '<p class="c-hintpop-t"></p><button type="button" class="c-hintpop-x" data-act="hintx" aria-label="閉じる">' + icon("close") + '</button><span class="c-hintpop-ar" aria-hidden="true"></span>';
        stage.appendChild(hintEl);
      }
      $(".c-hintpop-t", hintEl).textContent = text;
      hintEl.className = "c-hintpop";
      hintEl.hidden = false;
      hintEl.style.maxWidth = "";
      var sr = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), W = sr.width, H = sr.height, lim = W - 8, sb = !side.contains(el) && !fab.contains(el) ? osuBox(side) : null;
      // 右のボタンの列にかからない幅と場所にする
      if (sb && sb.l >= 224) { lim = sb.l - 8; hintEl.style.maxWidth = Math.min(300, lim - 8) + "px"; }
      var cx = r.left + r.width / 2 - sr.left, cy = r.top + r.height / 2 - sr.top, bw = hintEl.offsetWidth, bh = hintEl.offsetHeight, g = 12, x, y, sd;
      if (cx > W * 0.6 && r.width < W * 0.3 && r.left - sr.left - bw - g >= 8) { sd = "left"; x = r.left - sr.left - bw - g; y = cy - bh / 2; }
      else if (!narrow() && r.right - sr.left < W * 0.45 && W - (r.right - sr.left) - g - bw >= 8) { sd = "right"; x = r.right - sr.left + g; y = cy - bh / 2; }
      else if (cy < H * 0.45) { sd = "below"; x = cx - bw / 2; y = r.bottom - sr.top + g; }
      else { sd = "above"; x = cx - bw / 2; y = r.top - sr.top - bh - g; }
      x = Math.max(8, Math.min(lim - bw, x));
      y = Math.max(8, Math.min(H - bh - 8, y));
      hintEl.style.left = Math.round(x) + "px";
      hintEl.style.top = Math.round(y) + "px";
      hintEl.classList.add("is-" + sd);
      var ar = $(".c-hintpop-ar", hintEl);
      var side2 = sd === "left" || sd === "right";
      ar.style.left = side2 ? "" : Math.round(Math.max(16, Math.min(bw - 16, cx - x))) + "px";
      ar.style.top = side2 ? Math.round(Math.max(12, Math.min(bh - 12, cy - y))) + "px" : "";
      clearTimeout(hintTimer);
      hintTimer = setTimeout(hintHide, 7000);
      hintOverlap();
    }
    // 案内の吹き出しと重なる「iPhoneで全画面表示」のボタン・現在地の吹き出しは、案内の吹き出しが消えるまで隠す
    function hintOverlap() {
      var hr = hintEl && !hintEl.hidden ? hintEl.getBoundingClientRect() : null;
      [["is-hintia", ".c-iapp"], ["is-hintloc", ".c-locask"]].forEach(function (x) {
        var el = $(x[1], stage), r = el && hr ? el.getBoundingClientRect() : null;
        stage.classList.toggle(x[0], !!r && r.width > 0 && (isHand() || (r.left < hr.right && r.right > hr.left && r.top < hr.bottom && r.bottom > hr.top)));
      });
    }
    root.addEventListener("pointerdown", function (e) { if (hintEl && !hintEl.hidden && !hintEl.contains(e.target)) { hintHide(); } }, true);
    window.addEventListener("resize", hintHide);
    function qClear(focus) {
      clearTimeout(QT.t);
      clearTimeout(QT.l);
      qIn.value = ""; qx.hidden = true; S.q = ""; S.ws = [];
      PS.typed = false; PS.fitq = false;
      apply(false);
      if (focus) { qIn.focus(); }
      if (narrow() && sheet.hidden) { setSnap(PS.home || HD.on ? "half" : "peek"); }
    }
    function appClick(act, b) {
      if (act === "help" || act.slice(0, 2) === "hp") { return hpClick(act, b); }
      if (act === "hintx") { hintHide(); return true; }
      if (act === "dknav") { dkGo(Number(b.getAttribute("data-d"))); return true; }
      if (act === "qset") { qIn.value = b.getAttribute("data-q"); qIn.blur(); qEnter(); return true; }
      if (act === "condoff") { S.presets = []; S.cond = ""; S.tag = ""; S.area = ""; S.town = ""; S.sta = ""; apply(true); toast("条件を外しました"); return true; }
      if (act === "ktskip") { var kr = $('.c-sb-rows [data-act="select"]', sbList); if (kr) { kr.focus(); } return true; }
      if (b.closest(".c-drawer") && (act === "course" || act === "tutorial" || act === "gotoindex")) { drawerOpen(false); }
      if (act === "menu") { drawerOpen(drawer.hidden); return true; }
      if (act === "listall" || act === "gotoindex") { drawerOpen(false); appList(); return true; }
      if (act === "mame") {
        drawerOpen(false);
        var mt = b.getAttribute("data-tab") || "ward", mk = b.getAttribute("data-k") || "", same = S.panel && S.panel.type === "mame" && S.panel.tab === mt;
        // 行事の月を選び直したときは、見ている高さのまま
        mmOpen(mt, mk, same && mt === "ev" ? Math.min(sheet.scrollTop, 60) : 0);
        return true;
      }
      if (act === "mamemap") {
        var ma = b.getAttribute("data-k");
        closePanel();
        setPurp("out");
        S.area = ma; S.town = "";
        ensureArea(ma, function () { apply(true); toast(ma + "の「出かける」の場所を出しています"); });
        return true;
      }
      if (act === "exitapp") { drawerOpen(false); appExit(); return true; }
      if (act === "enterapp") { appEnter(); return true; }
      if (act === "pctoggle") { pcOpen(stage.classList.contains("is-pcclosed")); return true; }
      // スマホで結果を見たあとに×を押したときは、画面のキーボードを出さない
      if (act === "qclear") { qClear(!narrow() || qxF); return true; }
      if (act === "row") {
        var it = byId[b.getAttribute("data-id")];
        if (it && it.pin) { select(it.id); return true; }
      }
      return false;
    }

    // ==== 「？」：できることの一覧と、本物の画面で1つずつ試す案内 ====
    // 項目（hpDefs）ごとに、押す所（g）・言葉（x）・できたかどうか（ok）を順に並べる。
    // 試しているあいだの保存は端末に書かず（store.mem）、終わったら、始める前の状態に全部戻す（hpSave・hpBack）
    KEY.help = "itbx-m-help-v1";
    var HP = { seen: store.get(KEY.help, {}) || {}, from: null, shut: false, tut: false, a2: false, quiet: false, zp: false, top: 0, tm: 0, el: null, l: null, by: {} };
    var HPG = [["pick", "地図を選ぶ・しぼる"], ["find", "探す"], ["see", "場所の説明を見る"], ["go", "行き方を調べる"], ["know", "お得・豆知識"], ["keep", "残す・送る"], ["set", "見た目・そのほか"]];
    var HP_ROW = ".c-purposes, .c-kinds, .c-conds, .c-mmp-tabs, .c-ap-t, .c-sb-lh";
    // 出ていて押せるもののうち、最初の1つ
    function hpA(sel, box) {
      return $$(sel, box || stage).filter(function (e) { var r = e.getClientRects()[0]; return !!r && r.width > 1 && r.height > 1; })[0] || null;
    }
    function hpF(sel) { return function () { return hpA(sel); }; }
    // 近くの場所（大山駅のまわりの店）を1つ選んで開く。full：スマホ・タブレット版で「くわしく」まで開く
    function hpSpot(w) {
      var b = hdBase();
      return pins.filter(function (it) { return it.area === "板橋区" && isFd(it) && it.addr && apOk(it) && (!w || w(it)); })
        .sort(function (x, y) { return meters(b, x) - meters(b, y); })[0] || null;
    }
    function hpItem(full, w) {
      return function () {
        var it = hpSpot(w);
        if (!it) { return; }
        T.id0 = it.id;
        select(it.id, { list: true });
        if (full && isHand()) { smMore(); }
      };
    }
    // PC版：一覧の1行目の場所を開く
    function hpList1() { sbBuild(); T.id0 = DK.ids[0]; if (T.id0) { select(T.id0, { list: true }); } }
    function hpCourse(n) {
      return function () {
        var b = hdBase();
        favs = pins.filter(function (it) { return it.area === "板橋区" && isFd(it) && it.addr; }).sort(function (x, y) { return meters(b, x) - meters(b, y); }).filter(function (it, i) { return i % 7 === 0; }).slice(0, n).map(function (it) { return it.id; });
        T.f0 = favs[0];
        paintFavs();
        openCourse(null, true);
        if (narrow()) { setSnap("full"); }
      };
    }
    function hpHandF() { return isHand(); }
    function hpDeskF() { return !isHand(); }
    function hpMenu() { return { g: function () { return menuBtn; }, x: "左上の三本線を押して、メニューを開いてください。", ok: function () { return !drawer.hidden; } }; }
    function hpMore() { return { on: hpHandF, g: function () { return moreBtn; }, x: "右上の「もっと」を押してください。", ok: function () { return !moreBox.hidden; } }; }
    // 右のボタン（スマホ・タブレット版は「もっと」の中）
    function hpSide(act, name, ok) { return { g: hpF('.c-side [data-act="' + act + '"]'), x: function () { return (isHand() ? "「" + name + "」を" : "右の列の、丸で囲んだ「" + name + "」のボタンを") + "押してください。"; }, ok: ok }; }
    function hpFill(q, s) { q.value = s; q.dispatchEvent(new Event("input", { bubbles: true })); }
    function hpRow1() { return $(".c-sheet .c-th-l", stage) ? hpA(".c-sheet .c-th-l [data-act=\"select\"]") : hpA(".c-sheet [data-act=\"select\"]"); }
    function hpMid() { var pd = mapPad(); return L.point((pd.l + stage.clientWidth - pd.r) / 2, (pd.t + stage.clientHeight - pd.b) / 2); }
    // 地図の見えている所（右のボタンと、上の段をよけた四角）
    function hpMapBox() {
      // 経路の地点を地図で選んでいるとき（スマホ）：パネルが隠れているので、上の帯より下の全部
      if (RT.pick && narrow() && rtBar) { var rb = rtBar.getBoundingClientRect().bottom - stage.getBoundingClientRect().top + 14; return { x: 10, y: rb, w: stage.clientWidth - 20, h: stage.clientHeight - rb - 44 }; }
      var pd = mapPad(), k = kindsEl.offsetParent ? kindsEl.getBoundingClientRect().bottom - stage.getBoundingClientRect().top + 8 : 0; return { x: pd.l, y: Math.max(pd.t, k), w: stage.clientWidth - pd.r - pd.l, h: stage.clientHeight - pd.b - Math.max(pd.t, k) };
    }
    function hpNearest(list) {
      var c = map.containerPointToLatLng(hpMid());
      return (list || []).filter(function (o) { return o.m && o.m._map; }).sort(function (a, b) { return c.distanceTo(a.ll) - c.distanceTo(b.ll); })[0] || null;
    }
    function hpTrOn(ks, at) { return function () { ks.forEach(function (k) { if (!trOn[k]) { trToggle(k); } }); var b = at || hdBase(); if (HD.on && at) { HD.b = { lat: at.lat, lng: at.lng, me: false }; HD.sig = ""; hdSync(); } viewPoint(b.lat, b.lng, 17); if (narrow()) { setSnap("peek"); } }; }
    // バスの案内を始める所：バス停とバスの路線の線があって、店のピンが少ない（板橋区東山町・環七通り）
    var HP_BUS = { lat: 35.75332, lng: 139.68563 };
    // バスの路線の線の上で、ピンやバス停から離れた点を探す
    function hpBusPt() {
      if (!BL || !blG || !map.hasLayer(blG)) { return null; }
      if (T.bp) { return { ll: T.bp, r: 20 }; }
      var b = hpMapBox(), c = L.point(b.x + b.w / 2, b.y + b.h / 2), x, y, p, best = null, bd = 1e9, d;
      var off = trBus.concat(trSt).filter(function (o) { return o.m && o.m._map; }).map(function (o) { return map.latLngToContainerPoint(o.ll); });
      function pin(q) { var l = map.containerPointToLayerPoint(q); return drawn.some(function (e) { var x = e[1] - l.x, y = e[2] - l.y, m = (e[3] || 0) + 12; return x * x + y * y < m * m; }); }
      for (y = b.y + 20; y < b.y + b.h - 20; y += 10) {
        for (x = b.x + 20; x < b.x + b.w - 20; x += 10) {
          p = L.point(x, y);
          d = p.distanceTo(c);
          if (d >= bd || off.some(function (q) { return q.distanceTo(p) < 26; }) || pin(p)) { continue; }
          if (blHitSegs({ containerPoint: p }).length) { best = p; bd = d; }
        }
      }
      if (!best) { return null; }
      T.bp = map.containerPointToLatLng(best);
      return { ll: T.bp, r: 20 };
    }
    // 描いたピンの、今の位置（重なりを避けて、ずらして描いたピンは、ずらした位置）
    function hpAt(it) {
      var i, e;
      for (i = drawn.length - 1; i >= 0; i--) {
        e = drawn[i];
        if (e[4] === it || (e[0] && e[0].vis && e[0].vis.indexOf(it) !== -1)) { return { p: map.layerPointToContainerPoint(L.point(e[1], e[2])), r: Math.max(24, Math.min(32, e[3])) }; }
      }
      return null;
    }
    // 描いたものから、点（地図の左上から測った位置）までの、いちばん近い距離（60まで）
    function hpFree(p, me) {
      var q = map.containerPointToLayerPoint(p);
      return drawn.reduce(function (m, e) { return e === me ? m : Math.min(m, Math.sqrt((e[1] - q.x) * (e[1] - q.x) + (e[2] - q.y) * (e[2] - q.y))); }, 60);
    }
    // 押すピン：スマホ・タブレット版は番号「1」、PC版は、まわりのピンと重ならないもの
    function hpPin() {
      var b, c, best = null, bs = -1e9;
      if (map._animatingZoom) { return null; }
      if (HD.on && HD.list[0]) { return hpAt(HD.list[0].it); }
      if (T.pn) { return hpAt(T.pn); }
      if (SN.on) { return null; }
      b = hpMapBox(); c = hpMid();
      drawn.forEach(function (e) {
        var it = e[4] || (e[0] && e[0].vis && e[0].vis[0]), p, k;
        if (!it) { return; }
        p = map.layerPointToContainerPoint(L.point(e[1], e[2]));
        if (p.x < b.x + 40 || p.x > b.x + b.w - 40 || p.y < b.y + 40 || p.y > b.y + b.h - 40) { return; }
        k = hpFree(p, e) * 10 - p.distanceTo(c);
        if (k > bs) { bs = k; best = it; }
      });
      T.pn = best;
      return best ? hpAt(best) : null;
    }
    // 押す区の名前：見えている名前のうち、ピンといちばん重なっていないもの
    function hpWard() {
      if (map._animatingZoom) { return null; }
      var sr = stage.getBoundingClientRect(), b = hpMapBox(), c = hpMid(), a = $$(".c-kulbl span", mapEl).map(function (e) {
        var r = e.getBoundingClientRect();
        return { e: e, w: r.width, p: L.point((r.left + r.right) / 2 - sr.left, (r.top + r.bottom) / 2 - sr.top) };
      }).filter(function (o) { return T.wd ? o.e.textContent === T.wd : o.w > 0 && o.p.x > b.x + 30 && o.p.x < b.x + b.w - 30 && o.p.y > b.y + 24 && o.p.y < b.y + b.h - 24; });
      if (T.wd) { return a[0] ? a[0].e : null; }
      a.forEach(function (o) { o.k = hpFree(o.p) * 4 - o.p.distanceTo(c) / 4; });
      a.sort(function (x, y) { return y.k - x.k; });
      if (!a[0]) { return null; }
      T.wd = a[0].e.textContent;
      return a[0].e;
    }
    // 種類の下の段の、1つ目のボタン
    function hpSub() {
      var b = T.sk ? hpA('.c-kinds.is-sub .c-kind[data-key="' + T.sk + '"]') : hpA(".c-kinds.is-sub .c-kind"), n;
      if (b && !T.sk) { T.sk = b.getAttribute("data-key"); n = $(".c-chip-n", b); T.sl = b.textContent.replace(n ? n.textContent : "", "").trim(); }
      return b;
    }
    function hpCircle() {
      if (!SN.on || !SN.lay || map._animatingZoom) { return null; }
      var b = hpMapBox(), a = SN.lay.map(function (c) { return { c: c, p: map.latLngToContainerPoint(map.unproject([c.x, c.y], SN.z)) }; }).filter(function (o) { return o.p.x > b.x + 40 && o.p.x < b.x + b.w - 40 && o.p.y > b.y + 40 && o.p.y < b.y + b.h - 40; }).sort(function (x, y) { return y.c.n - x.c.n; })[0];
      return a ? { ll: map.unproject([a.c.x, a.c.y], SN.z), r: a.c.r + 6 } : null;
    }
    function hpDefs() {
      var F = hpF, sel = '.c-sheet [data-act="', H = hpHandF, D = hpDeskF;
      function dm(s) { return function () { return hpA((isHand() ? ".c-dm " : ".c-sheet ") + s); }; }
      return [
        // ---- 地図を選ぶ・しぼる
        { id: "purp", g: "pick", ic: "map", t: "地図の種類を替える", d: "暮らす・食べる・出かける・目的別の4つ", s: [
          { g: F('.c-purp[data-key="out"]'), x: "「出かける」を押してください。", ok: function () { return S.purp === "out"; } },
          { g: F('.c-purp[data-key="food"]'), x: "観光・公園・美術館などの場所に替わりました。「食べる」を押すと、飲食店に戻ります。", ok: function () { return S.purp === "food"; } },
          { g: F(".c-purposes"), x: "選んでいるボタンをもう一度押すと、4つの地図のおすすめだけが出る、最初の画面になります。" }] },
        { id: "hide", g: "pick", ic: "minus", t: "種類のピンを隠す・出す", d: "種類のボタンを短く押す", s: [
          { g: F('.c-kind[data-key="g:nomu"]'), x: "「居酒屋・バー」を、短く押してください。", ok: function () { return S.off.indexOf("g:nomu") !== -1; } },
          { g: F('.c-kind[data-key="g:nomu"]'), x: "居酒屋とバーのピンが消えました。もう一度押すと、戻ります。", ok: function () { return S.off.indexOf("g:nomu") === -1; } },
          { g: F(".c-kinds"), x: "いくつでも隠せます。左端の「すべて」は、全部を隠すか、全部を出すボタンです。" }] },
        { id: "only", g: "pick", ic: "target", t: "1つの種類だけを出す", d: "種類のボタンを0.7秒以上押し続ける", s: [
          { g: F('.c-kind[data-key="g:wa"]'), x: "「和食・そば」を、0.7秒以上押し続けてください。", ok: function () { return kindSolo(curPurp()) === "g:wa"; } },
          { g: F('[data-act="kindall"]'), x: "和食・そばの店だけになりました。「すべて」を押すと、全部の種類に戻ります。", ok: function () { return !S.off.length; } },
          { g: F(".c-kinds"), x: "1つだけにしたときに下の段が出る種類では、料理や施設の名前でさらに細かく選べます。" }] },
        { id: "sub", g: "pick", ic: "cutlery", t: "料理や施設の名前でしぼる", d: "1つの種類だけを出したとき、下の段で選ぶ", pre: function () {
          S.off = curPurp().kinds.map(function (k) { return k[0]; }).filter(function (k) { return k !== "g:wa"; });
          apply(true);
        }, s: [
          { g: hpSub, x: function () { return "下の段の「" + (T.sl || "") + "」を押してください。"; }, ok: function () { return !!S.kind; } },
          { g: hpSub, x: function () { return "「" + (T.sl || "") + "」の店だけになりました。もう一度押すと、和食・そばの全部に戻ります。"; }, ok: function () { return !S.kind; } },
          { g: F(".c-kinds"), x: "上の段の「すべて」を押すと、全部の種類に戻ります。" }] },
        { id: "cond", g: "pick", ic: "sliders", t: "条件でしぼる", d: "テイクアウト・土日祝も営業・朝営業など", s: [
          { snap: "full", g: F('.c-cond[data-key="togo"]'), x: "「テイクアウト」を押してください。", ok: function () { return S.presets[0] === "togo"; } },
          { snap: "full", g: F('.c-cond[data-key="togo"]'), x: "持ち帰りできる店だけになりました。もう一度押すと、元に戻ります。", ok: function () { return !S.presets.length; } },
          { snap: "full", g: F(".c-conds"), x: "条件は1つずつ選びます。出てくる条件は、「暮らす」「出かける」などの地図ごとに違います。" }] },
        { id: "area", g: "pick", ic: "flag", t: "区・市でしぼる", d: "見たい区や市の場所だけを出す", s: [
          { snap: "full", g: F(".c-areasel"), x: "「エリア」を押して、好きな区か市を1つ選んでください。", ok: function () { return !!S.area; } },
          { g: F(".c-lhead"), x: function () { return S.area + "の場所だけになりました。" + (S.area === "板橋区" ? "町の名前でも、さらにしぼれます。" : "") + "戻すときは、同じ「エリア」のいちばん上を選びます。"; } }] },
        { id: "co", g: "pick", ic: "shop", t: "運営会社でしぼる", d: "同じ会社の店をまとめて出す", on: function () { var c = $(".c-cochip", condsEl); return !!c && !!$(".c-csel", c) && $(".c-csel", c).options.length > 2; }, s: [
          { snap: "full", g: F('.c-csel[data-k="co"]'), x: "「運営会社」を押して、会社を1つ選んでください。", ok: function () { var c = $('.c-csel[data-k="co"]', condsEl); return !!c && !!c.value; } },
          { g: F(".c-lhead"), x: "店の名前が違っていても、同じ会社の店ならまとめて出ます。" }] },
        { id: "circle", g: "pick", ic: "rail", t: "駅の円から店を探す", d: "円の数字は、駅のまわりの店の数", on: D, s: [
          { g: hpCircle, x: "円を押してください。駅のまわりに近づきます。", ok: function () { return map.getZoom() > T.z0 + 0.4; }, w: 1100 },
          { x: "店のピンが1つずつ出ました。マウスのホイールを手前に回すと、円の数字に戻ります。" }] },
        { id: "zoom", g: "pick", ic: "plus", t: "地図に近づく・離れる", d: function () { return isHand() ? "2本の指で広げる・つまむ" : "ホイールか、「＋」と「−」のボタン"; }, s: [
          { on: H, snap: "peek", free: 1, g: hpMapBox, x: "2本の指を地図に置いて、広げてください。続けて2回たたいても近づけます。", ok: function () { return map.getZoom() >= T.z0 + 0.4; } },
          { on: H, free: 1, g: hpMapBox, x: "近づきました。2本の指でつまむと、広い範囲に戻ります。", ok: function () { return map.getZoom() <= T.z1 - 0.4; } },
          { on: D, g: F('[data-act="zin"]'), x: "「＋」を押してください。", ok: function () { return map.getZoom() >= T.z0 + 0.4; } },
          { on: D, g: F('[data-act="zout"]'), x: "近づきました。「−」を押すと、広い範囲に戻ります。", ok: function () { return map.getZoom() <= T.z1 - 0.4; } },
          { x: "近づくほど、小さな場所や、バス停・公衆トイレの印も出てきます。" }] },
        { id: "clear", g: "pick", ic: "close", t: "しぼり込みを全部外す", d: "最初の画面に戻る", pre: function () { S.presets = ["togo"]; apply(true); }, s: [
          { snap: "full", g: F('.c-lhead [data-act="clear"]'), x: "テイクアウトの店だけを出しています。「×」を押してください。", ok: function () { return atHome(); } },
          { snap: "half", g: function () { return hpA(".c-home-grid") || hpA(".c-purposes"); }, x: "全部外れて、4つの地図のおすすめだけが出る、最初の画面に戻りました。" }] },
        { id: "look", g: "pick", ic: "pin", t: "ピンの形と色の見分け方", d: "形は場所の種類、色は分類", pre: function () { setPurp("out"); S.area = "板橋区"; apply(false); viewPoint(35.7806, 139.6417, 14.5); if (narrow()) { setSnap("peek"); } }, s: [
          { g: hpMapBox, next: 1, x: "ピンの形は、場所の種類です。寺は本堂、神社は鳥居、美術館は額縁の形をしています。" },
          { g: hpMapBox, next: 1, x: "金色の縁のピンは、おすすめの場所です。写真がある場所は、写真のピンになります。" },
          { g: hpMapBox, x: "広く見ているときは、おすすめと主な場所だけが出ます。近づくと、小さな場所も出てきます。" }] },
        // ---- 探す
        { id: "search", g: "find", ic: "search", t: "言葉で探す", d: "店の名前・駅・料理・やりたいこと", s: [
          { g: F(".c-search"), x: "検索欄に「大山 ラーメン」と入れてください。", go: ["代わりに入れる", function () { qIn.value = "大山 ラーメン"; qx.hidden = false; qIn.blur(); qEnter(); }], ok: function () { return S.ws.length > 0 && !qWait() && countVis() > 0 && Date.now() - T.ky > 1500; } },
          { snap: "full", g: F('.c-sb-list .c-sb-rows [data-act="select"]'), x: "当てはまる場所が並びました。1行目を押すと、説明が開きます。", ok: function () { return !!selId(); } },
          { g: function () { return qx.hidden ? null : qx; }, x: "検索をやめるときは、検索欄の「×」を押します。", ok: function () { return !S.ws.length; } },
          { g: F(".c-search"), x: "言葉は、空白で区切ると、いくつでも重ねられます。" }] },
        { id: "near3", g: "find", ic: "near", t: "近くの店を3つずつ見る", d: "次の3つ・前の3つに進む", on: H, s: [
          { snap: "half", g: F('[data-act="hdnext"]'), x: "「ほかの3店」を押してください。", ok: function () { return HD.pg > 0; } },
          { g: F('[data-act="hdprev"]'), x: "次に近い3店に替わりました。「前へ」を押すと戻ります。", ok: function () { return HD.pg === 0; } },
          { free: 1, g: hpMapBox, x: "地図を指で動かしてください。動かした先の、近い3店に替わります。", ok: function () { return !!HD.b && HD.b !== T.b0 && !HD.mv; }, w: 900 },
          { g: function () { return hpA(".c-hd-h", sbHd); }, x: "現在地のボタンを押すと、今いる場所に近い3店になります。" }] },
        { id: "near10", g: "find", ic: "walk", t: "歩いて10分の店を全部見る", d: "近い順の一覧を開く", on: H, s: [
          { snap: "half", g: F('[data-act="hdall"]'), x: "店の数を押してください。", ok: function () { return T.hit > 0; } },
          { g: F(".c-sb-list .c-sb-rows li"), x: "歩いて10分の範囲にある店が、近い順に並びました。行を押すと、説明が開きます。" }] },
        { id: "kt", g: "find", ic: "list", t: "駅と種類の件数表から探す", d: "表の数を押すと、当てはまる店だけになる", on: D, s: [
          { g: F('[data-sb="kt"][data-r="大山"][data-c="g:chu"]'), x: "「大山」の行と「中華・ラーメン」の列の数を押してください。", ok: function () { return S.sta === "大山"; } },
          { g: F('[data-sb="kt"][data-r="大山"][data-c="g:chu"]'), x: "大山駅のまわりの、中華とラーメンの店だけになりました。同じ数をもう一度押すと、戻ります。", ok: function () { return !S.sta; } },
          { g: F(".c-sb-kt"), x: "表の見出しの「カフェ」などを押すと、押した種類の多い順に、駅が並び替わります。" }] },
        { id: "sort", g: "find", ic: "swap", t: "一覧を並べ替える", d: "おすすめ順・近い順など", pre: function () { SB.sort = "rec"; if (isHand()) { qIn.value = "カフェ"; qx.hidden = false; qEnter(); } }, s: [
          { on: D, g: F(".c-dk-sel"), x: "並び順を、「近い順」に替えてください。", ok: function () { return SB.sort === "near"; } },
          { on: D, g: F(".c-dk-sel"), x: "地図の真ん中から近い順に並びました。「開いている順」や「駅から近い順」も選べます。" },
          { on: H, snap: "full", g: F('[data-sb="sort"][data-v="near"]'), x: "「カフェ」の検索結果を出しています。「近い順」を押してください。", ok: function () { return SB.sort === "near"; } },
          { on: H, snap: "full", g: F('[data-sb="sort"][data-v="rec"]'), x: "近い順に並びました。「おすすめ順」を押すと、戻ります。", ok: function () { return SB.sort !== "near"; } },
          { on: H, snap: "full", g: F(".c-sb-list .c-sb-lh"), x: "並べ替えのボタンは、検索したときや、区・市でしぼったときに出ます。" }] },
        { id: "wide", g: "find", ic: "expand", t: "一覧を表で見る", d: "パネルを広げて、住所や時間まで並べる", on: D, s: [
          { g: F('[data-sb="wide"]'), x: "「表で見る」を押してください。", ok: function () { return !!DK.wide; } },
          { g: F('[data-sb="wide"]'), x: "一覧が、横に広い表になりました。「元の幅に戻す」を押してください。", ok: function () { return !DK.wide; } },
          { g: F('[data-sb="wide"]'), x: "表の見出しを押すと、押した項目の順に並び替わります。" }] },
        { id: "next", g: "find", ic: "chevron", t: "一覧の次の店・前の店へ進む", d: "説明を閉じずに、順に見ていく", on: D, pre: hpList1, s: [
          { g: F('.c-sheet [data-act="dknav"][data-d="1"]'), x: "右向きのボタンを押してください。一覧の次の店に進みます。", ok: function () { return !!selId() && selId() !== T.id0; } },
          { g: F('.c-sheet [data-act="dknav"][data-d="-1"]'), x: "次の店の説明に替わりました。左向きのボタンで、前の店に戻ります。", ok: function () { return selId() === T.id0; } },
          { g: F(".c-sh-head"), x: "キーボードの「→」と「←」でも進めます。" }] },
        { id: "cmp", g: "find", ic: "split", t: "2〜5か所をくらべる", d: "時間・料金・駅からの近さを横に並べる", on: D, s: [
          { g: function () { return $$('.c-sb-list [data-act="cmp"]', stage)[0]; }, x: "1行目の「＋」を押してください。", ok: function () { return CM.ids.length >= 1; } },
          { g: function () { return $$('.c-sb-list [data-act="cmp"]', stage)[1]; }, x: "2行目の「＋」も押してください。", ok: function () { return CM.ids.length >= 2; } },
          { g: F('[data-act="cmpgo"]'), x: "「くらべる」を押してください。", ok: function () { return !!S.panel && S.panel.type === "cmp"; } },
          { x: "選んだ場所が横に並びました。5か所まで入れられて、印刷もできます。" }] },
        { id: "seen", g: "find", ic: "check", t: "「見た」の印を消す", d: "説明を開いた店に付く印を、全部外す", on: D, pre: function () { sbBuild(); SEEN = {}; DK.ids.slice(0, 2).forEach(function (id) { SEEN[id] = 1; }); sbBuild(); }, s: [
          { g: F('[data-sb="seenx"]'), x: "説明を開いた店には、一覧と地図で「見た」とわかる印が付きます。「見た印を消す」を押してください。", ok: function () { return !Object.keys(SEEN).length; } },
          { g: F(".c-sb-list .c-sb-lh"), x: "印が全部消えました。印は、同じ店を2回見ないための目印に使えます。" }] },
        { id: "towns", g: "find", ic: "home", t: "町から探す", d: "区・町ごとの一覧を開く", s: [
          hpMenu(),
          { g: F('.c-drawer [data-act="listall"]'), x: "「町から探す」を押してください。", ok: function () { return drawer.hidden && sbTowns.open; } },
          { snap: "full", g: F('.c-ward[data-ward="板橋区"] > summary'), x: "「板橋区」を開いてください。", ok: function () { return !!wardEl["板橋区"] && wardEl["板橋区"].open; } },
          { snap: "full", g: F('.c-grp[data-area="板橋区/板橋"] > summary'), x: "「板橋」を開いてください。", ok: function () { var e = grpEl["板橋区/板橋"]; return !!e && e.open; } },
          { snap: "full", g: F('.c-grp[data-area="板橋区/板橋"]'), x: "板橋の場所が、種類ごとに並びました。行を押すと、説明が開きます。" }] },
        { id: "th", g: "find", ic: "target", t: "目的から探す", d: "無料の展望台・24時間の店など", s: [
          { g: F('.c-purp[data-key="stay"]'), x: "「目的別」を押してください。", ok: function () { return S.purp === "stay"; } },
          { snap: "full", g: F('.c-sb-th [data-act="th"]'), x: function () { var e = hpA('.c-sb-th [data-act="th"] .c-sb-name'); return "「" + (e ? e.textContent : "目的") + "」を押してください。"; }, ok: function () { return !!thNow(); } },
          { g: F(".c-sheet"), x: "当てはまる場所だけが、番号の付いたピンと一覧で出ました。「×」を押すと、元の地図に戻ります。" }] },
        { id: "sss", g: "find", ic: "star", t: "知ると暮らしが変わる場所を見る", d: "都内から選んだSSSの一覧", s: [
          hpMore(),
          hpSide("sss", "SSS", function () { return S.hint === "t-sss" && !!hpRow1(); }),
          { g: hpRow1, x: "1行目を押してください。", ok: function () { return !!selId(); } },
          { g: F(".c-sheet"), x: "選んだ理由・料金・使える人・はじめ方がわかります。説明を閉じると、一覧に戻ります。" }] },
        { id: "nr", g: "find", ic: "near", t: "好きな駅や町のおすすめを出す", d: "現在地か、指定した場所のまわり", s: [
          hpMore(),
          hpSide("nr", "近くのおすすめ", function () { return nrOn(); }),
          { g: F('[data-act="nrfind"]'), x: "「場所を指定」を押してください。", ok: function () { return NR.find; } },
          { snap: "full", g: F(".c-nr-f"), x: "「赤羽」と入れて、出てきた候補を押してください。", go: ["代わりに入れる", function () { var q = $(".c-nr-q", sheet); if (q) { hpFill(q, "赤羽"); } }], ok: function () { return nrOn() && !NR.find && !!NR.b && !!NR.b.set; } },
          { snap: "half", g: F(".c-sheet"), x: function () { return "「" + (NR.b ? NR.b.name : "") + "」のまわりのおすすめに替わりました。歩く時間や、「食べる」「出かける」でもしぼれます。"; } }] },
        { id: "pk", g: "find", ic: "star", t: "今日のおすすめを見る", d: "日替わりの場所と、季節の行事", s: [
          { snap: "full", g: F('[data-sb="osnew"]'), x: "「別のおすすめ」を押してください。", ok: function () { return T.hit > 0; } },
          { snap: "full", g: F(".c-sb-pick"), x: "おすすめが入れ替わりました。行を押すと、説明が開きます。" }] },
        // ---- 場所の説明を見る
        { id: "pin", g: "see", ic: "pin", t: "ピンを押して説明を開く", d: "住所・時間・料金などを見る", pre: function () { if (!HD.on) { var b = hdBase(); viewPoint(b.lat, b.lng, 17); } }, s: [
          { snap: "half", g: hpPin, x: function () { return HD.on ? "番号「1」のピンを押してください。" : "丸で囲んだピンを押してください。"; }, ok: function () { return !!selId() || (!!S.panel && S.panel.type === "pick"); } },
          { g: F(".c-sheet"), x: "説明が開きました。「×」を押すと閉じます。" }] },
        { id: "more", g: "see", ic: "info", t: "全部の説明を出す", d: "要点から、くわしい説明に替える", on: H, pre: hpItem(false), s: [
          { snap: "half", g: F(sel + 'summore"]'), x: "「くわしく」を押してください。", ok: function () { return !!hpA(".c-dm"); } },
          { x: "住所・時間・昔の写真・近くの場所まで出ました。スマホでは、パネルを上に払っても同じです。" }] },
        { id: "panel", g: "see", ic: "up", t: "下のパネルを上げ下げする", d: "地図を広く見る・一覧を広く見る", on: narrow, s: [
          { snap: "half", free: 1, g: F(".c-panel-grip"), x: "パネルの上の線を、上に払ってください。", ok: function () { return PS.snap === "full"; } },
          { free: 1, g: F(".c-panel-grip"), x: "一覧が広がりました。下に払うと、低くなります。", ok: function () { return PS.snap !== "full"; } },
          { g: F(".c-panel-grip"), x: "もう一度下に払うと、地図がいちばん広く見えます。" }] },
        { id: "ap", g: "see", ic: "history", t: "空から今と昔をくらべる", d: "1936年ごろからの空中写真", pre: hpItem(true), s: [
          { g: dm('[data-act="apgo"]'), x: "「空から今と昔」を押してください。", ok: function () { return T.hit > 0; }, w: 900 },
          { g: F(".c-sheet .c-ap-v"), x: "真ん中のつまみを、左右に動かしてください。左が昔、右が今の写真です。", ok: function () { var k = hpA(".c-sheet .c-ap-k"), v = k ? Number(k.getAttribute("aria-valuenow")) : NaN; if (T.av === undefined) { T.av = v; } return Math.abs(v - T.av) >= 6; } },
          { g: F('.c-sheet [data-act="apt"][data-k="0"]'), x: "昔の写真の年代も選べます。いちばん古い年代を押してください。", ok: function () { return AP.k === 0; } },
          { g: F('.c-sheet [data-act="apbig"]'), x: "「大きく見る」を押してください。", ok: function () { return !!AP.b; } },
          { g: F('[data-act="apx"]'), x: "画面いっぱいに広がりました。閉じるボタンを押してください。", ok: function () { return !AP.b; } },
          { g: F(".c-sheet .c-ap-v"), x: "写真は、板橋区のほか、都内のほとんどの場所の説明に付いています。" }] },
        { id: "gmap", g: "see", ic: "star", t: "口コミや写真を見る", d: "Googleマップの施設情報を開く", pre: hpItem(true, function (it) { return !!it.gm; }), s: [
          { g: function () { return $$((isHand() ? ".c-dm " : ".c-sheet ") + "a.c-act", stage).filter(function (a) { return /gMap/.test(a.textContent) && a.getClientRects().length; })[0]; }, x: "「gMap施設情報」を押すと、Googleマップが別の画面で開きます。", next: 1, ok: function () { return T.hit > 0; }, w: 1500 },
          { x: "口コミ・写真・営業時間・電話番号を確かめられます。" }] },
        { id: "sv", g: "see", ic: "camera", t: "前の道の景色を見る", d: "Googleマップのストリートビュー", pre: hpItem(true, function (it) { return +it.cat >= 100; }), s: [
          { g: function () { return $$((isHand() ? ".c-dm " : ".c-sheet ") + "a.c-act", stage).filter(function (a) { return /ストリートビュー/.test(a.textContent) && a.getClientRects().length; })[0]; }, x: "「ストリートビュー」を押すと、Googleマップが別の画面で開き、前の道の景色が出ます。", next: 1, ok: function () { return T.hit > 0; }, w: 1500 },
          { x: "行く前に、店の入り口や道の様子を確かめるときに使えます。" }] },
        { id: "around", g: "see", ic: "near", t: "見ている場所の近くを探す", d: "まわりのおすすめを一覧で出す", pre: hpItem(true), s: [
          { g: F(sel + 'nrhere"]'), x: "「この近くのおすすめ」を押してください。", ok: function () { return nrOn(); } },
          { g: F(".c-sheet"), x: "見ていた場所のまわりのおすすめが、番号の付いたピンと一覧で出ました。" }] },
        { id: "tag", g: "see", ic: "tag", t: "同じ料理・種類の場所を出す", d: "説明の中の、札の形の言葉を押す", pre: hpItem(true, function (it) { return it.tags && it.tags.length > 0; }), s: [
          { g: F(sel + 'tag"]'), x: function () { var e = hpA(sel + 'tag"]'); return "「" + (e ? e.textContent.trim() : "") + "」を押してください。"; }, ok: function () { return !!(S.tag || S.cond); } },
          { g: F(".c-lhead"), x: "同じ札が付いた場所だけが、地図と一覧に出ました。" }] },
        { id: "back", g: "see", ic: "chevron", t: "「戻る」で1つずつ閉じる", d: "ブログから出ずに、前の画面へ戻る", back: 1, pre: hpItem(false), s: [
          { free: 1, x: function () { return "ブラウザの「戻る」を押してください。" + (isHand() ? "iPhoneでは、画面の左端から右へ払っても同じです。" : ""); }, next: 1, ok: function () { return sheet.hidden; } },
          { x: function () { return (sheet.hidden ? "説明だけが閉じて、地図に戻りました。" : "説明だけが閉じて、地図に戻ります。") + "何も開いていないときに「戻る」を押すと、ブログから出ます。"; } }] },
        { id: "keys", g: "see", ic: "swap", t: "キーボードで動かす", d: "矢印のキーと、Escキー", on: D, keys: 1, pre: hpList1, s: [
          { free: 1, g: F(".c-sh-head"), x: "キーボードの「→」を押してください。", ok: function () { return !!selId() && selId() !== T.id0; } },
          { free: 1, g: F(".c-sh-head"), x: "一覧の次の店に進みました。「←」を押すと、前の店に戻ります。", ok: function () { return selId() === T.id0; } },
          { g: F(".c-sh-head"), x: "「Esc」を押すと、開いているものが1つずつ閉じます。" }] },
        // ---- 行き方を調べる
        { id: "loc", g: "go", ic: "locate", t: "今いる場所を出す", d: "現在地と、向いている方向", s: [
          { g: F('.c-fab [data-act="locate"], .c-side [data-act="locate"]'), x: "現在地のボタンを押してください。位置情報を使ってよいか聞かれたら、「許可」を選びます。", next: 1, ok: function () { return T.hit > 0 && (T.gerr || pos !== T.p0 || (!!pos && Date.now() - T.hitAt > 1500)); }, w: 1200 },
          { fin: function () { return !!pos; }, x: function () { return pos ? "青い点が、今いる場所です。近い順の一覧も、今いる場所から測った順になります。" : "今いる場所は出ませんでした。出すときは、ブラウザの設定で、位置情報の利用を許可してください。"; } }] },
        { id: "route", g: "go", ic: "route", t: "Googleマップで経路を出す", d: "歩き・電車・車での行き方", pre: hpItem(false), s: [
          { g: function () { return hpA(".c-sum-a a.is-main") || $$(".c-sheet a.c-act", stage).filter(function (a) { return a.textContent.trim() === "経路" && a.getClientRects().length; })[0]; }, x: function () { return "「" + (hpA(".c-sum-a a.is-main") ? "経路を開く" : "経路") + "」を押すと、選んだ場所までの経路が、Googleマップで開きます。"; }, next: 1, ok: function () { return T.hit > 0; }, w: 1500 },
          { x: "出発地は、Googleマップの画面で変えられます。" }] },
        { id: "rt", g: "go", ic: "train", t: "都営交通の時刻を調べる", d: "都営地下鉄・都バスなどだけで行く経路", pre: function () { RT.sys = "toei"; RT.from = null; RT.to = null; RT.res = null; RT.date = ""; RT.compact = false; }, s: [
          { g: F('[data-act="rt"]'), x: "イチョウの形のボタンを押してください。", ok: function () { return !!S.panel && S.panel.type === "route"; } },
          { snap: "full", g: F(".c-rt-form"), x: "出発に「板橋区役所前」と入れて、出てきた候補を押してください。", go: ["代わりに入れる", function () { hpRt("板橋区役所前"); }], ok: function () { return !!RT.from && !RT.from.wait; } },
          { snap: "full", g: F(".c-rt-form"), x: "行き先に「神保町」と入れて、出てきた候補を押してください。", go: ["代わりに入れる", function () { hpRt("神保町"); }], ok: function () { return !!RT.to && !RT.to.wait; } },
          { snap: "full", g: function () { return hpA('[data-act="rtgo"]') || hpA(".c-rt"); }, x: function () { return hpA('[data-act="rtgo"]') ? "「経路を調べる」を押してください。" : "経路を調べています。"; }, ok: function () { return !!RT.res && !RT.busy; }, w: 900 },
          { g: F(".c-rt-res"), x: "今からの経路が、早く着く順に出ました。結果の下の「1日乗り放題のきっぷ」を押すと、値段と乗れる範囲がわかります。" }] },
        { id: "rtall", g: "go", ic: "rail", t: "電車・バス全部で調べる", d: "JR・私鉄・地下鉄・バスの所要時間の目安", pre: function () { RT.sys = "toei"; RT.from = null; RT.to = null; RT.res = null; RT.compact = false; }, s: [
          { g: F('[data-act="rt"]'), x: "イチョウの形のボタンを押してください。", ok: function () { return !!S.panel && S.panel.type === "route"; } },
          { g: F('[data-act="rtsys"][data-s="all"]'), x: "「電車・バスすべて」を押してください。", ok: function () { return RT.sys === "all"; } },
          { g: F(".c-rt-form"), x: "出発と行き先を入れると、JR・私鉄・地下鉄・バスを使った経路と、かかる時間の目安が出ます。" }] },
        { id: "rtmap", g: "go", ic: "target", t: "出発地や行き先を地図で選ぶ", d: "駅や場所の名前がわからないとき", pre: function () { RT.sys = "toei"; RT.from = null; RT.to = null; RT.res = null; RT.compact = false; }, s: [
          { g: F('[data-act="rt"]'), x: "イチョウの形のボタンを押してください。", ok: function () { return !!S.panel && S.panel.type === "route"; } },
          { g: F('[data-act="rtmap"]'), x: "「地図をタップして選ぶ」を押してください。", ok: function () { return !!RT.pick; } },
          { g: hpMapBox, x: "出発する場所を、地図で押してください。", ok: function () { return !!RT.from; } },
          { g: F(".c-rt-form"), x: "押した所が、出発地に入りました。行き先も、同じように地図で選べます。" }] },
        { id: "rings", g: "go", ic: "walk", t: "歩いて行ける範囲を出す", d: "5分・10分・20分の輪", s: [
          hpMore(),
          hpSide("rings", "徒歩圏", function () { return S.rings; }),
          { g: F(".c-ri-x"), x: "歩いて5分・10分・20分の輪と、輪の中の数が出ました。「×」を押すと消えます。", ok: function () { return !S.rings; } },
          { x: "場所の説明にある「徒歩5〜20分の範囲を表示」を押すと、選んだ場所が輪の真ん中になります。" }] },
        { id: "stop", g: "go", ic: "bus", t: "バス停に止まる路線を見る", d: "地図のバス停を押す", pre: hpTrOn(["b", "bl"], HP_BUS), s: [
          { g: function () { if (T.bs) { return { ll: T.bs, r: 18 }; } if (!BL || !blG) { return null; } var o = hpNearest(trBus.filter(function (q) { var p = map.latLngToContainerPoint(q.ll), b = hpMapBox(); return p.x > b.x + 20 && p.x < b.x + b.w - 20 && p.y > b.y + 40 && p.y < b.y + b.h - 20; })); if (o) { T.bs = o.ll; } return o ? { ll: o.ll, r: 18 } : null; }, x: "バス停の、だいだい色の丸を押してください。", ok: function () { return !!busTipKey; }, w: 900 },
          { x: "バス停の名前と路線の名前が出て、通る道が太い線になりました。" }] },
        { id: "bl", g: "go", ic: "route", t: "バスの路線を端から端まで見る", d: "地図の、バスの路線の線を押す", pre: hpTrOn(["b", "bl"], HP_BUS), s: [
          { g: hpBusPt, x: "道に沿った、バスの路線の線を押してください。", ok: function () { return !!blSel; }, w: 1500 },
          { x: "押した路線の、始発から終着までが入る広さになりました。地図の何もない所を押すと、線の強調が消えます。" }] },
        { id: "wc", g: "go", ic: "info", t: "公衆トイレを探す", d: "地図に近づくと、印が出る", pre: hpTrOn(["w"]), s: [
          { g: function () { return hpMark(wcList); }, x: "公衆トイレの印を押してください。", ok: function () { return !!wcTipNow; } },
          { x: "名前と、車いす用などの設備が出ます。暮らす・食べる・出かけるの、どの地図でも使えます。" }] },
        { id: "wf", g: "go", ic: "wifi", t: "無料Wi-Fiを探す", d: "都・区・国が用意しているWi-Fi", pre: hpTrOn(["wf"]), s: [
          { g: function () { return hpMark(wfList.concat(wfList2)); }, x: "Wi-Fiの印を押してください。", ok: function () { return !!wfTipNow; } },
          { x: "Wi-Fiの名前と、用意している所が出ます。使える人が決まっている所の印は、白い色です。" }] },
        // ---- お得・豆知識
        { id: "camp", g: "know", ic: "yen", t: "ポイント還元・商品券を見る", d: "板橋区民が使えるキャンペーン", s: [
          { g: F('.c-cpbtn'), x: "「P」を押してください。", ok: function () { return !!hpA(sel + 'campitem"]'); } },
          { g: F(sel + 'campitem"]'), x: "1つ目のキャンペーンを押してください。", ok: function () { return !!S.panel && S.panel.type === "campitem"; } },
          { g: F(".c-sheet"), x: "対象の人・期間・申し込み方・もらえる金額が出ます。使える区や市は、地図の上で囲まれます。" }] },
        { id: "mame", g: "know", ic: "bulb", t: "東京23区の豆知識を読む", d: "区ごとの話・行事・年表・連絡先", s: [
          hpMenu(),
          { g: F('.c-drawer [data-act="mame"]'), x: "「東京23区の豆知識」を押してください。", ok: function () { return !!S.panel && S.panel.type === "mame"; } },
          { g: function () { return $$('.c-mmp-tabs [data-act="mame"]', sheet).filter(function (b) { return b.textContent === "行事"; })[0]; }, x: "「行事」を押してください。", ok: function () { return !!S.panel && S.panel.tab === "ev"; } },
          { g: F(".c-sheet"), x: "月ごとの祭りや行事が出ました。場所の名前を押すと、地図で開きます。" }] },
        { id: "ward", g: "know", ic: "flag", t: "区の名前から豆知識を開く", d: "地図の区の名前を押す", pre: function () { viewPoint(35.73, 139.68, 12); if (narrow()) { setSnap("peek"); } }, s: [
          { g: hpWard, x: function () { return "地図の「" + (T.wd || "板橋区") + "」の文字を押してください。"; }, ok: function () { return !!S.panel && S.panel.type === "mame"; } },
          { g: F(".c-sheet"), x: function () { return (T.wd || "選んだ区") + "の話と行事が開きました。ほかの区の名前でも、同じように開きます。"; } }] },
        // ---- 残す・送る
        { id: "fav", g: "keep", ic: "flag", t: "コースに入れて、道順を作る", d: "行きたい場所をまとめる", pre: function () { favs = []; hpItem(false)(); }, s: [
          { g: F(sel + 'fav"]'), x: "「コースに入れる」を押してください。", ok: function () { return favs.length > 0; } },
          hpMenu(),
          { g: F('.c-drawer [data-act="course"]'), x: "「自分のコース」を押してください。", ok: function () { return !!S.panel && S.panel.type === "course"; } },
          { g: F(".c-sheet"), x: "入れた順に並びます。「Googleマップで道順を見る」を押すと、入れた順に回る道順が出ます。" }] },
        { id: "order", g: "keep", ic: "swap", t: "コースの順番を変える・外す", d: "上下のボタンと、外すボタン", pre: hpCourse(3), s: [
          { g: F(sel + 'down"]:not([disabled])'), x: "1番目の、下向きのボタンを押してください。", ok: function () { return favs[0] !== T.f0; } },
          { g: F(sel + 'unfav"]'), x: "1番目と2番目が入れ替わりました。1番目の「×」を押すと、コースから外れます。", ok: function () { return favs.length === 2; } },
          { g: F(sel + 'start"]'), x: "「現在地から出発する」を押すと、今いる場所から始まる道順になります。" }] },
        { id: "print", g: "keep", ic: "print", t: "おでかけメモを印刷する", d: "コースの場所を紙にまとめる", pre: hpCourse(3), s: [
          { g: F(sel + 'print"]'), x: "「おでかけメモを印刷」を押すと、印刷の画面が開きます。", next: 1, ok: function () { return T.hit > 0; }, w: 1200 },
          { x: "住所・料金・時間と、行った印を付ける四角が並びます。印刷の画面で、PDFにもできます。" }] },
        { id: "csh", g: "keep", ic: "share", t: "コースを友だちに送る", d: "回る順番も、一緒に伝える", pre: hpCourse(3), s: [
          { g: F(sel + 'sharecourse"]'), x: "「コースを共有」を押してください。", ok: function () { return !!shareNow; } },
          { g: function () { return shareMenu.hidden ? null : shareMenu; }, x: "送った相手は、同じ順番のコースを地図で見られます。" }] },
        { id: "went", g: "keep", ic: "check", t: "行った印を付ける", d: "行った日を残す", pre: hpItem(true, function (it) { return !went[it.id]; }), s: [
          { g: dm('[data-act="went"]'), x: "「行った」を押してください。", ok: function () { return !!went[T.id0]; } },
          { g: dm('[data-act="went"]'), x: "今日の日付が付きました。もう一度押すと、外れます。", ok: function () { return !went[T.id0]; } },
          { x: "行った場所のピンには印が付きます。町ごとの数は、メニューの「行った場所」で見られます。" }] },
        { id: "share", g: "keep", ic: "share", t: "場所のリンクを送る", d: "LINE・X・メールなどで知らせる", pre: hpItem(true), s: [
          { g: dm('[data-act="share"]'), x: "共有のボタンを押してください。", ok: function () { return !!shareNow; } },
          { g: F('[data-act="sharecopy"]'), x: "LINEやXに、直接送れます。「リンクをコピー」を押してください。", ok: function () { return !shareNow; } },
          { x: function () { return "コピーしたリンクを開くと、同じ場所の説明が開きます。" + ($(".c-qr", shareMenu) && !$(".c-qr", shareMenu).hidden ? "共有の画面の二次元コードを読むと、スマホで開けます。" : ""); } }] },
        { id: "smap", g: "keep", ic: "link", t: "今の地図をそのまま送る", d: "選んだ種類や条件も一緒に伝える", s: [
          hpMenu(),
          { g: F('.c-drawer [data-act="sharemap"]'), x: "「共有」を押してください。", ok: function () { return !!shareNow; } },
          { g: function () { return shareMenu.hidden ? null : shareMenu; }, x: "送った相手には、選んでいる地図の種類や条件のまま、同じ画面が開きます。" }] },
        // ---- 見た目・そのほか
        { id: "base", g: "set", ic: "layers", t: "背景の地図を替える", d: "航空写真・淡色地図・標準地図", s: [
          hpMore(),
          hpSide("trmenu", "地図の表示", function () { return !trMenu.hidden; }),
          { g: function () { if (!T.bn) { T.bn = S.base === "std" ? "photo" : "std"; } return hpA('.c-trmenu [data-base="' + T.bn + '"]'); }, x: function () { return "「" + (T.bn === "photo" ? "航空写真" : "標準地図") + "」を押してください。"; }, ok: function () { return S.base === T.bn; } },
          { x: "背景が替わりました。選んだ背景は、次に開いたときも同じです。" }] },
        { id: "tr", g: "set", ic: "rail", t: "路線やバス停などを消す・出す", d: "駅・トイレ・Wi-Fi・ランドマークも", s: [
          hpMore(),
          hpSide("trmenu", "地図の表示", function () { return !trMenu.hidden; }),
          { g: F('.c-trmenu [data-act="tr"][data-k="l"]'), x: function () { return "「鉄道の路線」を押してください。線が" + (T.l0 ? "消えます。" : "出ます。"); }, ok: function () { return !!trOn.l !== T.l0; } },
          { g: F('.c-trmenu [data-act="tr"][data-k="l"]'), x: "もう一度押すと、戻ります。", ok: function () { return !!trOn.l === T.l0; } },
          { x: "駅・バス停・バスの路線・公衆トイレ・無料Wi-Fi・ランドマークも、1つずつ消せます。" }] },
        { id: "text", g: "set", ic: "expand", t: "文字を大きくする", d: "標準と大きくの2つ", pre: function () { if (S.text === 2) { setText(1); } }, s: [
          hpMenu(),
          { g: F('.c-drawer [data-act="text"][data-size="2"]'), x: "「大きく」を押してください。", ok: function () { return S.text === 2; } },
          { g: F('.c-drawer [data-act="text"][data-size="1"]'), x: "文字が大きくなりました。「標準」を押すと、戻ります。", ok: function () { return S.text === 1; } },
          { x: "選んだ大きさは、次に開いたときも同じです。" }] },
        { id: "dev", g: "set", ic: "phone", t: "スマホ版とPC版を切り替える", d: "見せ方を、自分で選ぶ", s: [
          hpMenu(),
          { g: function () { return hpA('.c-drawer [data-act="dev"][data-v="' + (T.h0 ? "desk" : "hand") + '"]'); }, x: function () { return "「" + (T.h0 ? "PC版" : "スマホ版") + "」を押してください。"; }, ok: function () { return isHand() !== T.h0; }, w: 900 },
          { x: function () { return (T.h0 ? "PC版" : "スマホ版") + "の見せ方に替わりました。一覧に戻ると、元の見せ方に戻ります。"; } }] },
        { id: "fold", g: "set", ic: "shrink", t: "左のパネルをたたむ", d: "地図を画面いっぱいに見る", on: isWide, s: [
          { g: F('[data-act="pctoggle"]'), x: "パネルの端の、左向きのボタンを押してください。", ok: function () { return stage.classList.contains("is-pcclosed"); } },
          { g: F('[data-act="pctoggle"]'), x: "地図が広くなりました。もう一度押すと、パネルが戻ります。", ok: function () { return !stage.classList.contains("is-pcclosed"); } },
          { x: "たたんでいるときにピンを押すと、パネルが自動で戻ります。" }] },
        { id: "a2", g: "set", ic: "phone", t: "ホーム画面にアイコンを置く", d: "スマホ・タブレットで、1回押すだけで開く", v: "見る", on: function () { return !!$(".c-a2card-go", drawer) || !!$(".c-iapp", stage); }, run: function () { var g = $(".c-a2card-go", drawer); HP.a2 = !!g; (g || $(".c-iapp", stage)).click(); } },
        { id: "blog", g: "set", ic: "book", t: "ブログの記事に戻る", d: "地図を閉じて、記事やコメントを見る", s: [
          hpMenu(),
          { g: F('.c-drawer [data-act="exitapp"]'), info: 1, x: "「地図を閉じて、ブログの記事を見る」を押すと、記事に戻ります。記事の中のボタンで、また地図を開けます。" }] }
      ];
    }
    // 公衆トイレ・Wi-Fiの印：始める所に近く、ほかの場所と重ならないものを1つ選び、見える所まで地図を動かす
    function hpMark(list) {
      var b = hdBase(), o = T.mk, v;
      if (!o) {
        v = visible();
        o = T.mk = list.filter(function (x) { return meters(b, x.ll) < 3000; }).sort(function (x, y) { return meters(b, x.ll) - meters(b, y.ll); })
          .filter(function (x) { return !v.some(function (it) { return Math.abs(it.lat - x.ll.lat) < 0.0005 && Math.abs(it.lng - x.ll.lng) < 0.0006; }); })[0] || null;
        T.mt = 0;
      }
      if (!o || map._animatingZoom) { return null; }
      var p = map.latLngToContainerPoint(o.ll), x = hpMapBox();
      if (p.x < x.x + 20 || p.x > x.x + x.w - 20 || p.y < x.y + 20 || p.y > x.y + x.h - 20) {
        // 見える所に入っていないとき（パネルの高さが変わったあとなど）は、地図を合わせ直す
        if (Date.now() - T.mt > 900) { T.mt = Date.now(); viewPoint(o.ll.lat, o.ll.lng, 17); }
        return null;
      }
      return o.m && o.m._map && o.m.getElement ? o.m.getElement() : null;
    }
    function hpRt(s) { var q = $(".c-rt-q", sheet); if (q) { hpFill(q, s); } }
    function hpAll() {
      if (!HP.l) { HP.l = hpDefs(); HP.l.forEach(function (d) { HP.by[d.id] = d; }); }
      return HP.l;
    }
    function hpItems() { return hpAll().filter(function (d) { return !d.on || d.on(); }); }
    function hpTx(x) { return typeof x === "function" ? x() : x || ""; }

    // ---- 「？」のボタン（検索欄の右端）と、メニューの行
    var hpBtn = document.createElement("button");
    hpBtn.type = "button";
    hpBtn.className = "c-hpbtn";
    hpBtn.setAttribute("data-act", "help");
    hpBtn.setAttribute("aria-label", "できることの一覧（1つずつ試せます）");
    hpBtn.title = "できることの一覧";
    hpBtn.innerHTML = icon("help");
    topBar.appendChild(hpBtn);
    (function () {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "c-drawer-list";
      b.setAttribute("data-act", "help");
      b.innerHTML = icon("help") + "<span>できることの一覧（1つずつ試せます）</span>";
      dbar.insertBefore(b, dmame.nextSibling);
    })();

    // ---- 一覧
    function hpOpen(id) {
      var l = hpItems(), n = l.filter(function (d) { return HP.seen[d.id]; }).length, h, o, r;
      if (!id) { HP.from = hpWas(); HP.shut = isWide() && stage.classList.contains("is-pcclosed"); }
      if (RT.pick) { rtPickStop(); }
      drawerOpen(false);
      h = headHTML("#1d6b45", "help", "1つずつ、本物の画面で試す", "できること");
      h += '<div class="c-hp"><p class="c-hp-n"><b>' + l.length + "</b>個のうち、<b>" + n + "</b>個を試しました。試しているあいだの操作は、自分のコースや記録には残りません。</p>" +
        '<button type="button" class="c-hp-1st" data-act="hptut">' + icon("play") + "<span><b>はじめての人へ</b><small>主な操作を、30秒でまとめて試す</small></span></button>" +
        '<div class="c-hp-tabs" role="group" aria-label="見たいまとまりへ進む">' + HPG.map(function (g) { return '<button type="button" class="c-pill" data-act="hpg" data-k="' + g[0] + '">' + g[1] + "</button>"; }).join("") + "</div>";
      HPG.forEach(function (g) {
        var a = l.filter(function (d) { return d.g === g[0]; });
        if (!a.length) { return; }
        h += '<section class="c-hp-g" data-k="' + g[0] + '" aria-label="' + g[1] + '"><h5 class="c-hp-h">' + g[1] + '</h5><ul class="c-hp-l">' + a.map(function (d) {
          var s = !!HP.seen[d.id];
          return '<li><button type="button" class="c-hp-r' + (s ? " is-seen" : "") + '" data-act="hpgo" data-id="' + d.id + '"><span class="c-hp-ic">' + icon(d.ic) + '</span><span class="c-hp-tx"><b>' + esc(d.t) + "</b><small>" + esc(hpTx(d.d)) + '</small></span><span class="c-hp-st">' + (s ? icon("check") + (d.v ? "見た" : "試した") : d.v || "試す") + "</span></button></li>";
        }).join("") + "</ul></section>";
      });
      o = hpAll().filter(function (d) { return l.indexOf(d) === -1 && d.id !== "a2" && d.id !== "co"; });
      if (o.length) { h += '<p class="c-hp-o">' + (isHand() ? "PC版" : "スマホ・タブレット版") + "だけでできること：" + o.map(function (d) { return esc(d.t); }).join("／") + "。メニューの「見せ方」で切り替えると、試せます。</p>"; }
      showPanel({ type: "help" }, h + "</div>");
      if (narrow()) { setSnap("full"); }
      stage.style.setProperty("--hph", ($(".c-sh-head", sheet) || sheet).offsetHeight + "px");
      hpBtn.setAttribute("aria-expanded", "true");
      sheet.scrollTop = id ? HP.top : 0;
      r = id ? $('.c-hp-r[data-id="' + id + '"]', sheet) : null;
      if (r) { try { r.focus({ preventScroll: true }); } catch (e) {} hpSee(r); }
    }

    // 「？」を押す前に開いていた画面。一覧を閉じたら、開き直す（目的・近くのおすすめの一覧は、panelX が戻す）
    function hpWas() {
      var p = S.panel, k = p ? p.type : "";
      if (k === "item") { return function () { if (byId[p.id]) { select(p.id, { list: true }); } }; }
      if (k === "course") { return function () { openCourse(null, false); }; }
      if (k === "route") { return function () { rtOpen(); }; }
      if (k === "mame") { return function () { mmOpen(p.tab, p.k); }; }
      if (k === "camp") { return function () { cpLoad(cpList); }; }
      if (k === "campitem") { return function () { cpLoad(function () { cpItem(p.n); }); }; }
      if (k === "cmp") { return function () { cmOpen(); }; }
      return null;
    }
    function hpLeave() {
      var f = HP.from, c = HP.shut;
      HP.from = null; HP.shut = false; HP.quiet = false;
      if (!f && !c) { return false; }
      closePanel();
      if (f) { f(); } else { pcOpen(false); } // PC版：パネルをたたんでいたら、たたんだ形に戻す
      return true;
    }

    // ---- 始める前の状態を覚える・戻す
    function hpCopy(o) { var c = {}, k; for (k in o) { c[k] = o[k]; } return c; }
    function hpSave() {
      return { st: stateObj(false), hid: S.hidden.slice(), c: map.getCenter(), z: map.getZoom(), rings: S.rings, text: S.text, base: S.base, tr: JSON.stringify(trOn), favs: favs.slice(), went: JSON.stringify(went),
        sort: SB.sort, kt: [KT.open, KT.sort], cmp: CM.ids.slice(), dev: DV.pick, shut: stage.classList.contains("is-pcclosed"), rt: hpCopy(RT), start: S.startHere, ap: AP.k, hb: HD.b, hd: HD.on && HD.b ? { b: HD.b, pg: HD.pg } : null, towns: !!sbTowns.open, os: hpCopy(OS.sets), ok: OS.key, oc: OS.cur, oa: OS.all, og: OS.gone, qd: QT.done, seen: hpCopy(SEEN), snap: PS.base,
        // 目的・SSS・近くのおすすめの一覧を出していたとき
        th: thOn() ? { k: S.hint.slice(2), ret: TH.ret, nr: nrOn() && NR.b ? { b: NR.b, min: NR.min, kind: NR.kind } : null } : null };
    }
    // 開いているものを全部閉じる
    function hpShut() {
      if (A2.el && !A2.el.hidden) { a2Close(); }
      if (A2S.el && !A2S.el.hidden) { a2sClose(); }
      if (AP.b) { apClose(); }
      if (RT.pick) { rtPickStop(); }
      drawerOpen(false);
      shareClose();
      moreOpen(false);
      menu(legend, false);
      menu(trMenu, false);
      hintHide();
      if (document.activeElement === qIn) { qIn.blur(); }
      busTipOff(); wcTipOff(); wfTipOff(); blSelOff();
      if (S.panel) { closePanel(); }
      if (thOn()) { thClose(); if (S.panel) { closePanel(); } }
      if (S.rings) { setRings(false); }
      if (DK.wide) { dkWide(false); }
      clearTimeout(QT.t);
      clearTimeout(QT.l);
      PS.typed = false; PS.fitq = false;
    }
    function hpBack(s) {
      var k, tr, th = s.th, r = th && th.ret;
      hpShut();
      if (DV.pick !== s.dev) { DV.pick = s.dev; dvPaint(); }
      favs = s.favs; went = JSON.parse(s.went); S.startHere = s.start;
      SB.sort = s.sort; KT.open = s.kt[0]; KT.sort = s.kt[1]; KT.key = "";
      CM.ids = s.cmp; SEEN = s.seen; cmPaint();
      for (k in s.rt) { RT[k] = s.rt[k]; }
      AP.k = s.ap;
      if (S.text !== s.text) { setText(s.text); }
      if (S.base !== s.base) { setBase(s.base, false); }
      tr = JSON.parse(s.tr);
      for (k in trOn) { if (!!trOn[k] !== !!tr[k]) { trToggle(k); } }
      trOn = tr;
      trPaint();
      if (!s.towns && sbTowns.open) { sbTowns.open = false; }
      HD.keep = true;
      HD.b = s.hb; HD.mv = false; HD.sig = ""; HD.ret = null;
      OS.sets = s.os; OS.key = s.ok; OS.cur = s.oc; OS.all = s.oa; OS.gone = s.og; OS.sig = "";
      QT.done = s.qd;
      takeState(r ? JSON.parse(r.s) : s.st);
      S.hidden = s.hid;
      qx.hidden = !qIn.value;
      apply(false);
      HD.keep = false;
      if (HD.on && s.hd && s.hd.pg) { HD.pg = s.hd.pg; HD.w = hdWaits(); hdPaint(); }
      paintFavs(); paintWent();
      if (isWide()) { pcOpen(!s.shut); }
      if (r) { map.setView(r.c, r.z, { animate: false }); }
      if (th) {
        if (th.nr) { NR.min = th.nr.min; NR.kind = th.nr.kind; nrGo(th.nr.b); NR.hold = { c: s.c, z: s.z }; } else if (th.k === "sss") { sssOpen(); } else { thOpen(th.k); }
      }
      map.stop();
      if (s.rings) { setRings(true); }
      map.setView(s.c, s.z, { animate: false });
      if (narrow()) { pbase.scrollTop = 0; setSnap(s.snap || (atHome() || HD.on ? "half" : "peek")); }
      store.mem = null; // ここから先は、いつもどおり端末に書く（戻している途中に書いた分は捨てる）
      saveHash();
    }
    // どの項目も、「食べる」の地図を大山駅のまわり（PC版は板橋区の全体）で出した画面から始める
    function hpStage() {
      hpShut();
      qIn.value = ""; qx.hidden = true; S.q = ""; S.ws = [];
      setPurp("food");
      S.area = ""; S.town = ""; S.hidden = [];
      KT.open = false; KT.sort = ""; CM.ids = []; cmPaint();
      if (sbTowns.open) { sbTowns.open = false; }
      if (HD.b || isHand()) { HD.b = hdBase(); HD.mv = false; HD.pg = 0; HD.sig = ""; }
      apply(false);
      if (isWide()) { pcOpen(true); }
      pbase.scrollTop = 0;
      if (HD.on) { setSnap("half"); hdFit(); } else { startView(); }
    }

    // ---- 1つの項目を進める
    // 地図を、動きを付けずにすぐ移す（近づく動きは次のコマから始まるので、あとから合わせた位置が、動きの行き先で上書きされるため）
    function hpStill(f) {
      var o = map.options, t = o.zoomAnimationThreshold;
      o.zoomAnimationThreshold = -1;
      try { f(); } finally { o.zoomAnimationThreshold = t; }
    }
    // 地図が近づく（離れる）動きを頼まれているときは、終わってから。動きは次のコマで始まり、動きの途中で頼まれた移動は、終わったあとに行われる
    if (map && map._tryAnimatedZoom) {
      (function () {
        var f = map._tryAnimatedZoom;
        map._tryAnimatedZoom = function () { var r = f.apply(this, arguments); if (r) { HP.zp = true; } return r; };
        map.on("zoomend", function () { HP.zp = false; });
      })();
    }
    function hpCalm(f) {
      var done = false;
      if (!map || (!map._animatingZoom && !HP.zp)) { f(); return; }
      function go() { if (!done) { done = true; HP.zp = false; f(); } }
      map.once("zoomend", function () { setTimeout(function () { if (!done) { done = true; hpCalm(f); } }, 0); });
      setTimeout(go, 2500); // 動きが始まらないとき（画面が隠れているなど）
    }
    function hpStart(id) {
      var d = hpAll() && HP.by[id];
      if (!d) { return; }
      if (map && (map._animatingZoom || HP.zp)) { hpCalm(function () { hpStart(id); }); return; }
      if (T) { return; }
      if (S.panel && S.panel.type === "help") { HP.top = sheet.scrollTop; }
      if (d.run) { hpSeen(id); closePanel(); d.run(); return; }
      if (!map) { toast("地図を表示できないため、試せません"); return; }
      if (S.panel) { closePanel(); }
      var s = hpSave();
      store.mem = {};
      T = { hp: d, i: -1, st: null, step: 0, snap: s, keys: d.keys, back: d.back, hit: 0, hitAt: 0, ky: 0, h0: isHand(), p0: pos };
      root.classList.add("is-hpt");
      osuHide();
      hpBuild();
      try { hpStill(function () { hpStage(); if (d.pre) { d.pre(); } }); } catch (e) { hpEnd("list"); toast("選んだ項目は、今は試せません"); return; }
      T.z0 = T.z1 = map.getZoom();
      T.b0 = HD.b;
      T.l0 = !!trOn.l;
      HP.el.hidden = false;
      hpGo(0);
      clearInterval(HP.tm);
      HP.tm = setInterval(hpTick, 100);
    }
    function hpSeen(id) {
      if (HP.seen[id]) { return; }
      HP.seen[id] = 1;
      store.set(KEY.help, HP.seen);
    }
    // to："list" は一覧へ、"next" は次の項目へ、"again" はもう一度
    function hpEnd(to) {
      var t = T, l, i, k;
      if (!t || !t.hp) { return; }
      clearInterval(HP.tm);
      T = null;
      HP.quiet = true;
      HP.el.hidden = true;
      root.classList.remove("is-hpt");
      hpCalm(function () {
        try { hpStill(function () { hpBack(t.snap); }); } finally { store.mem = null; } // 途中で止まっても、端末への保存は必ず元に戻す
        if (to === "again") { hpStart(t.hp.id); return; }
        if (to === "next") {
          l = hpItems(); i = l.indexOf(t.hp);
          for (k = 1; k < l.length; k++) { if (!l[(i + k) % l.length].run && !HP.seen[l[(i + k) % l.length].id]) { hpStart(l[(i + k) % l.length].id); return; } }
        }
        if (to) { hpOpen(t.hp.id); }
      });
    }
    function hpBuild() {
      if (HP.el) { return; }
      var e = HP.el = document.createElement("div");
      e.className = "c-tut c-hpt";
      e.innerHTML = '<div class="c-tut-dim"></div><div class="c-tut-dim"></div><div class="c-tut-dim"></div><div class="c-tut-dim"></div><div class="c-tut-block"></div><div class="c-tut-ring"></div>' +
        '<div class="c-tut-pop" role="dialog" aria-labelledby="itbM-hpt-h"><p class="c-hpt-h"><b id="itbM-hpt-h"></b><span></span></p><p class="c-tut-text" aria-live="polite"></p><div class="c-tut-acts"></div></div>';
      stage.appendChild(e);
      // 丸で囲んだ所のほかを押したとき：囲みを光らせて、押す所を知らせる
      $$(".c-tut-dim", e).forEach(function (d) {
        d.addEventListener("click", function () { var r = $(".c-tut-ring", e); r.classList.remove("is-hey"); void r.offsetWidth; r.classList.add("is-hey"); });
      });
      document.addEventListener("click", function (ev) {
        if (!T || !T.hp || !T.at || e.contains(ev.target)) { return; }
        if (T.at === 1 || (T.at.contains && T.at.contains(ev.target))) { T.hit++; T.hitAt = Date.now(); }
      }, true);
      qIn.addEventListener("input", function () { if (T) { T.ky = Date.now(); } });
      // 案内をやめたあとに、案内の中で頼んだ読み込みが終わっても、一覧の上に画面を開かない（次に何かを押すまで）
      ["pointerdown", "keydown", "click"].forEach(function (k) { document.addEventListener(k, function () { HP.quiet = false; }, true); });
      window.addEventListener("popstate", function () { HP.quiet = false; }, true);
    }
    function hpGo(i) {
      var a = T.hp.s, st, last, n, m;
      while (a[i] && a[i].on && !a[i].on()) { i++; }
      if (!a[i]) { hpEnd("list"); return; }
      last = !a.slice(i + 1).some(function (x) { return !x.on || x.on(); });
      T.i = i; T.st = st = a[i]; T.last = last; T.okAt = 0; T.at = null; T.hit = 0; T.t0 = Date.now(); T.sn = 0; T.gone = false;
      T.z1 = map.getZoom();
      if (st.snap && narrow()) { setSnap(st.snap); }
      n = a.slice(0, i).filter(function (x) { return !x.on || x.on(); }).length;
      m = a.filter(function (x) { return !x.on || x.on(); }).length - 1;
      $(".c-hpt-h b", HP.el).textContent = T.hp.t;
      $(".c-hpt-h span", HP.el).innerHTML = last ? (T.skip || st.info || (st.fin && !st.fin()) ? "おわり" : icon("check") + "できました") : n + 1 + "／" + Math.max(1, m);
      if (last) { hpSeen(T.hp.id); }
      HP.el.className = "c-tut c-hpt is-wait" + (st.free ? " is-free" : "") + (last ? " is-last" : "");
      hpActs();
      T.tx = null;
      hpTick();
      try { $(last ? '[data-act="hplist"]' : '[data-act="hpquit"]', HP.el).focus({ preventScroll: true }); } catch (e) {}
    }
    function hpActs() {
      var st = T.st, b = function (act, t, cls) { return '<button type="button" class="' + cls + '" data-act="' + act + '">' + t + "</button>"; };
      $(".c-tut-acts", HP.el).innerHTML = T.last ? b("hpagain", "もう一度", "c-tut-skip") + b("hpnext1", "次を試す", "c-tut-skip") + b("hplist", "一覧に戻る", "c-tut-done") :
        b("hpquit", "やめる", "c-tut-skip") + (st.go ? b("hpdo", st.go[0], "c-tut-done") : "") + (st.next || T.gone ? b("hpnext", "次へ", "c-tut-done") : "");
    }
    // 0.1秒ごと：囲む所の位置を合わせ、できていたら次へ進む
    function hpTick() {
      if (!T || !T.hp) { return; }
      var st = T.st, now = Date.now(), g, x;
      if (!T.last && !T.okAt && st.ok && st.ok()) { T.okAt = now; HP.el.classList.add("is-ok"); }
      if (T.okAt && now - T.okAt >= (T.at ? st.w || 650 : 0)) { hpGo(T.i + 1); return; }
      g = st.g ? st.g() : null;
      if (T.okAt && !g) { return; } // できたあとに、囲んでいたものが消えたとき
      if (st.g && !g) {
        // 読み込みを待つ。6秒たっても出ないときは、先に進めるようにする
        HP.el.classList.add("is-none");
        if (now - T.t0 > 900) { hpText(now - T.t0 > 6000 ? "まだ出ていません。通信の状態によっては、出ないことがあります。" : "準備しています…"); }
        if (!T.last && !T.gone && now - T.t0 > 6000) { T.gone = true; hpActs(); }
        if (T.last) { hpText(hpTx(st.x)); }
        hpPut(null);
        return;
      }
      HP.el.classList.toggle("is-none", !g);
      if (T.gone) { T.gone = false; hpActs(); }
      if (!T.at) { T.at = g && g.nodeType ? g : 1; }
      if (g && g.nodeType) { T.at = g; if (now > T.sn && !T.okAt) { T.sn = now + 400; hpSee(g); } }
      x = hpTx(st.x);
      if (!T.okAt) { hpText(x); }
      hpPut(g);
    }
    function hpText(x) { if (T.tx !== x) { T.tx = x; $(".c-tut-text", HP.el).textContent = x; HP.el.classList.remove("is-wait"); } }
    // まとまりのボタンの段の高さ（上に貼り付くスマホ・タブレット版だけ）
    function hpTabH(e) { return e && getComputedStyle(e).position === "sticky" ? e.offsetHeight : 0; }
    // 囲むものが、横に長い段や、パネルの中で隠れていたら、見える所まで送る
    function hpSee(el) {
      var row = el.closest(HP_ROW), box = el.parentElement, a, b, hd, hh, bot, sr = stage.getBoundingClientRect();
      while (box && box !== stage && !(box.scrollHeight > box.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(box).overflowY))) { box = box.parentElement; }
      if (row && row !== el && row.scrollWidth > row.clientWidth + 2) {
        a = el.getBoundingClientRect(); b = row.getBoundingClientRect();
        if (a.left < b.left + 2 || a.right > b.right - 34) { row.scrollLeft += a.left - b.left - Math.max(10, (b.width - a.width) / 2); }
      }
      if (!box || box === stage) { box = narrow() ? el.closest(".c-sheet, .c-panel-base") : null; }
      if (!box || box === el) { return; }
      b = box.getBoundingClientRect();
      hd = box === sheet ? $(".c-sh-head", sheet) : box === pbase && getComputedStyle(lhead).position === "sticky" ? lhead : null;
      hh = hd && !hd.contains(el) ? hd.offsetHeight : 0;
      if (box === sheet && el.closest(".c-hp-g")) { hh += hpTabH($(".c-hp-tabs", sheet)); }
      bot = Math.min(b.bottom, sr.bottom) - 8;
      a = el.getBoundingClientRect();
      if (a.top < b.top + hh + 2 || a.bottom > bot) {
        box.scrollTop += a.top - b.top - hh - Math.max(8, Math.min(90, (bot - b.top - hh - a.height) / 3));
        a = el.getBoundingClientRect();
        // 半分の高さに入らないときは、パネルを上げる
        if (narrow() && T && a.height < 200 && a.bottom > bot + 4 && PS.snap !== "full" && (box === sheet || box === pbase)) { setSnap("full"); }
      }
    }
    function hpPut(g) {
      var sr = stage.getBoundingClientRect(), W = sr.width, H = sr.height, vv = window.visualViewport, pad = 6, r = null, x1 = 0, y1 = 0, x2 = 0, y2 = 0, p, bx, c, d = $$(".c-tut-dim", HP.el), pop = $(".c-tut-pop", HP.el), pw, ph, top, left, gp = 14, VH = H, sd;
      if (g && (g.ll || g.p)) { p = g.p || map.latLngToContainerPoint(g.ll); r = { l: p.x - g.r, t: p.y - g.r, r: p.x + g.r, b: p.y + g.r }; }
      else if (g && g.nodeType) {
        c = g.getBoundingClientRect();
        r = { l: c.left - sr.left, t: c.top - sr.top, r: c.right - sr.left, b: c.bottom - sr.top };
        // パネルからはみ出して見えない分は、囲みに入れない
        bx = g.closest(".c-sheet, .c-panel-base, .c-purposes, .c-kinds, .c-conds");
        if (bx) { c = bx.getBoundingClientRect(); r.l = Math.max(r.l, c.left - sr.left); r.r = Math.min(r.r, c.right - sr.left); r.t = Math.max(r.t, c.top - sr.top); r.b = Math.min(r.b, c.bottom - sr.top); }
      } else if (g) { r = { l: g.x, t: g.y, r: g.x + g.w, b: g.y + g.h }; }
      if (r) {
        x1 = Math.max(3, r.l - pad); y1 = Math.max(3, r.t - pad);
        x2 = Math.max(x1, Math.min(W - 3, r.r + pad)); y2 = Math.max(y1, Math.min(H - 3, r.b + pad));
        tutPut(d[0], 0, 0, W, y1); tutPut(d[1], 0, y2, W, H - y2); tutPut(d[2], 0, y1, x1, y2 - y1); tutPut(d[3], x2, y1, W - x2, y2 - y1);
        tutPut($(".c-tut-ring", HP.el), x1, y1, x2 - x1, y2 - y1);
        tutPut($(".c-tut-block", HP.el), x1, y1, x2 - x1, y2 - y1);
      } else { tutPut(d[0], 0, 0, W, H); [1, 2, 3].forEach(function (i) { tutPut(d[i], 0, 0, 0, 0); }); }
      $(".c-tut-block", HP.el).hidden = !(r && (T.last || (T.st.next && !T.st.ok) || T.okAt));
      // 案内の札：囲みの下か上。画面のキーボードが出ているときは、キーボードより上に置く
      if (vv && vv.height < window.innerHeight - 80) { VH = Math.max(200, Math.min(H, vv.offsetTop + vv.height - sr.top)); }
      pw = pop.offsetWidth; ph = pop.offsetHeight;
      if (!r) { left = (W - pw) / 2; top = narrow() ? VH - ph - 14 : VH - ph - 40; if (narrow() && T.st.free) { top = Math.max(120, H - (PS.px || 0) - ph - 14); } }
      else if (y2 - y1 > VH * 0.45 || (y2 + gp + ph > VH - 6 && y1 - gp - ph < 6)) {
        // 囲みが大きいとき：囲みの中か、横に置く
        // 横に置けるときは横（少しなら囲みに重ねる）。置けないときは、囲みの中の下のほう
        sd = narrow() ? 0 : W - x2 - gp - 8 >= pw ? 1 : x1 - gp - 8 >= pw * 0.8 ? -1 : 0;
        left = sd > 0 ? x2 + gp : sd < 0 ? Math.max(8, x1 - gp - pw) : Math.max(8, Math.min(x1 + 10, W - pw - 8));
        top = sd ? Math.max(8, Math.min(y1 + 20, VH - ph - 8)) : VH - ph - 12;
      } else {
        left = Math.max(8, Math.min(x1, W - pw - 8));
        top = y2 + gp + ph <= VH - 6 ? y2 + gp : y1 - gp - ph;
      }
      pop.style.left = Math.round(left) + "px";
      pop.style.top = Math.round(Math.max(6, top)) + "px";
    }
    function hpClick(act, b) {
      if (act === "help") {
        if (T) { return true; }
        if (S.panel && S.panel.type === "help") { panelX(); } else { hpOpen(); }
      } else if (act === "hptut") { HP.tut = true; tutStart(); }
      else if (act === "hpgo") { hpStart(b.getAttribute("data-id")); }
      else if (act === "hpg") {
        var s = $('.c-hp-g[data-k="' + b.getAttribute("data-k") + '"]', sheet), hd = $(".c-sh-head", sheet), tb = $(".c-hp-tabs", sheet);
        if (s) { sheet.scrollTop += s.getBoundingClientRect().top - sheet.getBoundingClientRect().top - hd.offsetHeight - hpTabH(tb); }
      } else if (act === "hpdo") { T.ky = 0; T.st.go[1](); }
      else if (act === "hpnext") { T.skip = true; hpGo(T.i + 1); }
      else if (act === "hpnext1") { hpEnd("next"); }
      else if (act === "hpagain") { hpEnd("again"); }
      else if (act === "hpquit" || act === "hplist") { hpEnd("list"); }
      return true;
    }

    var startFood = false;
    dvPaint();
    takeState(st0);
    // 開いた直後は「食べる」を選んだ状態にする。URLに地図の状態（#c=…）やスポットへのリンクがあるときは、そちらに従う
    if (location.hash.indexOf("#c=") !== 0 && location.hash.indexOf("#" + P + "-") !== 0 && atHome() && PURP.food) { setPurp("food"); startFood = true; }
    guideOpen(!store.get(KEY.guide, 0));
    paintTry();
    if (tagHint && CFG.tagHint && !store.get(KEY.taghint, 0) && !store.get(KEY.tut, 0) && "IntersectionObserver" in window) {
      var hio = new IntersectionObserver(function (es) {
        if (es.some(function (en) { return en.isIntersecting; })) { hio.disconnect(); setTimeout(showTagHint, 700); }
      }, { threshold: 0.6 });
      hio.observe(stage);
    }
    setText(S.text);
    setBase(S.base, !st0.b);
    paintFavs();
    apply(false);
    paintWent();
    setSnap(atHome() || HD.on ? "half" : "peek");
    setTimeout(hintShow, isHand() ? 21000 : 1800);

    osuBoot();
    ready = true;
    ensureQuery();
    kkBoot();
    if (X && map) { map.on("moveend", debounce(ensureView, 150)); setTimeout(ensureView, 300); }
    if (map) {
      stage.classList.toggle("is-far", map.getZoom() < 14);
      setTimeout(function () { map.invalidateSize(); buildRail(); openFromState(st0); }, 60);
      trPaint();
      if (trAny()) { setTimeout(function () { trLoad(trSync); }, 120); }
      if (trOn.lm) { setTimeout(lmLoad, 60); }
      // 文字の形（ウェブフォント）を読み終えたら、ランドマークの名前の幅を測り直す
      if (document.fonts && document.fonts.addEventListener) { document.fonts.addEventListener("loadingdone", debounce(lmFresh, 200)); }
    }
    // ---- マウスで操作する画面：横にあふれた段（種類・条件・豆知識の見出しなど）を、左右の矢印のボタンで送れるようにする ----
    // 指やトラックパッドは横になぞって送れるが、縦のホイールだけのマウスでは、右に切れたボタンに届かないため。wheel＝段の上でホイールを回したときも横に送る
    var rowMq = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;
    function rowNav(el, wheel) {
      if (!el || el.rowNav || !el.parentNode) { return; }
      el.rowNav = 1;
      function mk(d) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "c-rownav " + (d < 0 ? "is-prev" : "is-next");
        b.setAttribute("aria-label", d < 0 ? "左の続きを出す" : "右の続きを出す");
        b.tabIndex = -1; // キーボードでは、Tabで段の中のボタンへそのまま進めるので、矢印は飛ばす
        b.innerHTML = icon("chevron");
        b.hidden = true;
        b.addEventListener("click", function (e) {
          e.stopPropagation();
          el.scrollBy({ left: d * Math.max(140, el.clientWidth * 0.7), behavior: "smooth" });
        });
        el.parentNode.insertBefore(b, el.nextSibling);
        return b;
      }
      var pv = mk(-1), nx = mk(1);
      function paint() {
        var on = !!rowMq && rowMq.matches && !!el.offsetParent, over = on ? el.scrollWidth - el.clientWidth : 0, y;
        pv.hidden = !(over > 2 && el.scrollLeft > 2);
        nx.hidden = !(over > 2 && el.scrollLeft < over - 2);
        if (pv.hidden && nx.hidden) { return; }
        var c1 = [].filter.call(el.children, function (c) { return c.offsetHeight > 0; })[0]; // 段の中のボタンの高さの真ん中に合わせる
        y = (c1 ? c1.offsetTop + (c1.offsetParent === el ? el.offsetTop : 0) + c1.offsetHeight / 2 : el.offsetTop + el.offsetHeight / 2) - 17;
        pv.style.top = nx.style.top = y + "px";
        pv.style.left = el.offsetLeft + 4 + "px";
        nx.style.left = el.offsetLeft + el.offsetWidth - 38 + "px";
      }
      el.addEventListener("scroll", paint, { passive: true });
      if (window.ResizeObserver) { new ResizeObserver(paint).observe(el); }
      if (window.MutationObserver) { new MutationObserver(function () { requestAnimationFrame(paint); }).observe(el, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["hidden"] }); }
      window.addEventListener("resize", debounce(paint, 120));
      if (wheel) {
        el.addEventListener("wheel", function (e) {
          if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY) || el.scrollWidth <= el.clientWidth + 2) { return; }
          e.preventDefault();
          el.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 16 : 1);
        }, { passive: false });
      }
      paint();
    }
    rowNav(kindsEl, true);
    if (kinds2El) { rowNav(kinds2El, true); }
    rowNav(condsEl, false);
    function rowNavSheet() { $$(".c-mmp-tabs", sheet).forEach(function (el) { rowNav(el, false); }); }

    // ==== 戻る操作（ブラウザの戻るボタン・スマホの画面の端から戻る操作） ====
    // 地図は画面いっぱいに出るので、場所や一覧を開いているときに「戻る」を押した人は、ブログを離れたいのではなく、開いているものを閉じたい。
    // 何かを開くたびに履歴を1つ積み（state の itbM が段の数）、「戻る」のたびに、いちばん上に開いているものを1つ閉じる。
    // ×で閉じて余った履歴は、次に開いたときに使い回す。何も開いていないときの「戻る」は、ページを離れる。
    var HB = { i: 0, go: false, at: 0, t: 0 };
    function hbOver() {
      return !!(T || (A2.el && !A2.el.hidden) || (A2S.el && !A2S.el.hidden) || AP.b || RT.pick || !drawer.hidden || shareNow || !moreBox.hidden || !legend.hidden || (trMenu && !trMenu.hidden));
    }
    // 開いているものの数（検索の結果・場所や一覧・全部の説明・広げた一覧や表・メニューなどの重なり）
    function hbDepth() {
      var n = 0, dm;
      if (!root.classList.contains("is-app")) { return 0; }
      if (S.ws.length) { n++; }
      if (S.rings) { n++; }
      if (!sheet.hidden) {
        dm = $(".c-dm", sheet);
        n += 1 + (S.back ? 1 : 0) + (narrow() && isHand() && dm && !dm.hidden ? 1 : 0);
      } else if (narrow() ? PS.snap === "full" && !PS.typed : DK.wide) { n++; }
      return n + (hbOver() ? 1 : 0);
    }
    function hbClose() {
      var dm = $(".c-dm", sheet);
      if (T && !(T.back && !sheet.hidden)) { if (T.hp) { hpEnd("list"); } else { tutEnd(); } }
      else if (A2.el && !A2.el.hidden) { a2Close(); }
      else if (A2S.el && !A2S.el.hidden) { a2sClose(); }
      else if (AP.b) { apClose(); }
      else if (RT.pick) { rtPickEnd(null); }
      else if (!drawer.hidden) { drawerOpen(false); }
      else if (shareNow) { shareClose(); }
      else if (!moreBox.hidden) { moreOpen(false); }
      else if (!legend.hidden) { menu(legend, false); }
      else if (trMenu && !trMenu.hidden) { menu(trMenu, false); }
      else if (!sheet.hidden) {
        if (narrow() && isHand() && dm && !dm.hidden) { setSnap("half"); }
        else if (S.back) { backTo(); }
        else { panelX(); }
      }
      else if (narrow() && PS.snap === "full" && !PS.typed) { setSnap("half"); }
      else if (!narrow() && DK.wide) { dkWide(false); }
      else if (S.rings) { setRings(false); }
      else if (S.ws.length) { qIn.blur(); qClear(false); }
    }
    function hbState() { var st = window.history.state; return st && typeof st.itbM === "number" ? st.itbM : -1; }
    function hbSync() {
      var d = HB.go ? hbDepth() : 0;
      // 検索欄を押したときは、文字を打つ前に積んでおく（Safariは、画面を触ってから10秒より後に積んだ履歴を「戻る」で飛ばすため）
      if (HB.go && !d && document.activeElement === qIn) { d = 1; }
      if (HB.i >= d) { return; }
      try {
        if (hbState() < 0) { window.history.replaceState({ itbM: 0 }, "", location.href); HB.i = 0; }
        while (HB.i < d) { window.history.pushState({ itbM: HB.i + 1 }, "", location.href); HB.i++; }
      } catch (e) {}
    }
    function hbSoon() { clearTimeout(HB.t); HB.t = setTimeout(hbSync, 60); }
    HB.i = Math.max(0, hbState());
    // 履歴は、画面を1度でも触ったあとに積む（触る前に積んだ履歴は、ブラウザが「戻る」で飛ばすため）
    ["pointerup", "click", "keyup"].forEach(function (k) { document.addEventListener(k, function () { HB.go = true; hbSoon(); }, true); });
    window.addEventListener("popstate", function () {
      var i = hbState(), was = HB.i;
      HB.i = Math.max(0, i);
      if (i < 0 || i >= was) { return; } // 記事の中のリンクで動いたとき・「進む」のとき
      HB.at = Date.now();
      if (hbDepth()) { hbClose(); saveHash(); hbSoon(); }
      else { window.history.go(-i - 1); }
    });
    window.addEventListener("hashchange", function () {
      if (Date.now() - HB.at < 400) { HB.at = 0; saveHash(); return; } // 「戻る」で何かを閉じたときの、履歴のURLの違い
      kLink();
      var st = readHash();
      if (!st) {
        if (location.hash.indexOf("#" + P + "-") === 0) { fromAnchor(); }
        return;
      }
      ready = false;
      if (!sheet.hidden) { closePanel(); }
      if (S.rings) { setRings(false); }
      takeState(st);
      if (st.b) { setBase(st.b, false); }
      apply(false);
      ready = true;
      stage.scrollIntoView({ block: "start" });
      // リンクの場所が、まだ読んでいない区にあるときは、読んでから開く
      ensureIds((Array.isArray(st.k) ? st.k : []).concat(st.s || []).filter(function (id) { return typeof id === "string"; }), function () { openFromState(st); });
    });
    function fromAnchor() {
      var id = idNow(location.hash.slice(P.length + 2));
      ensureIds([id], function () {
        var it = byId[id];
        if (!it) {
          startOver();
          qIndex().then(function (Q) {
            toast(Q.q.length && !Q.q.some(function (e) { return e[0] === id; }) ? "リンクの場所は、今の地図にはありません" : "リンクの場所を読み込めませんでした。通信の状態を確かめてください");
          });
          return;
        }
        setTimeout(function () {
          if (it.pin) { stage.scrollIntoView({ block: "start" }); select(it.id); } else { openRow(it, true); }
        }, 300);
      });
    }
    if (location.hash.indexOf("#" + P + "-") === 0) { fromAnchor(); }
  }
})();
