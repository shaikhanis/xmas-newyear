/* Holiday Season banner: "Snow Globe World" (Christmas & New Year).
   Self-contained home page hero. No libraries. Add it after the section.

   A glass snow globe on a gold and red lacquer base holds a little Earth
   whose continents glow with golden city lights. Sydney, Agra, Dubai,
   Paris, London and New York stand on it as tiny landmarks. As the world
   turns, each city that reaches the front strikes midnight: it lights up
   and fireworks burst inside the glass. Visitors drag the globe to spin
   it, tap or shake it to swirl the snow, and tap a landmark to open that
   destination. When the countdown reaches midnight the globe spins and the
   sky fills with fireworks.

   Performance: the sky, the glass, the base and the landmarks are painted
   once per resize; each frame only copies those pictures and draws the
   Earth's lights, snow and sparks. It pauses off-screen and in hidden tabs,
   lowers its quality on slow devices, and shows one still picture for
   reduced motion or data saver. The texts, countdown and destination links
   work even where canvas is unavailable. */
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var COLORS = ['#FFD45C', '#FF4D5E', '#3EE08A', '#6FC8FF', '#FFF7E6', '#C9A2FF', '#FF9ED1', '#FF9A3C'];
  var GOLD = 0, RED = 1, GREEN = 2, WHITE = 4;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(v) { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); }
  function easeOut(v) { v = clamp(v, 0, 1); return 1 - Math.pow(1 - v, 3); }
  function seeded(s) {
    return function () {
      s = (s + 0x6D2B79F5) | 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function sheet(w, h) {
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w));
    c.height = Math.max(1, Math.ceil(h));
    return c;
  }
  function rrect(x, a, b, w, h, r) {
    x.beginPath();
    x.moveTo(a + r, b);
    x.arcTo(a + w, b, a + w, b + h, r);
    x.arcTo(a + w, b + h, a, b + h, r);
    x.arcTo(a, b + h, a, b, r);
    x.arcTo(a, b, a + w, b, r);
    x.closePath();
  }
  function radialSprite(size, stops) {
    var c = sheet(size, size), x = c.getContext('2d'), h = size / 2, g = x.createRadialGradient(h, h, 0, h, h, h);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    x.fillStyle = g;
    x.fillRect(0, 0, size, size);
    return c;
  }
  function glowSprite(color) {
    return radialSprite(64, [[0, '#fff'], [0.14, color], [0.42, color + '55'], [1, color + '00']]);
  }

  /* ---------- Landmarks ----------
     Each one is drawn in a unit box: x from 0 to 1 across its width w, y from
     0 at the ground to 1 at its top (h). Pieces are filled one at a time, so
     overlapping parts never cut holes in each other. */

  function poly(x, w, h, p) {
    x.beginPath();
    x.moveTo(p[0] * w, -p[1] * h);
    for (var i = 2; i < p.length; i += 2) x.lineTo(p[i] * w, -p[i + 1] * h);
    x.closePath();
    x.fill();
  }
  function box(x, w, h, x0, y0, x1, y1) { x.fillRect(x0 * w, -y1 * h, (x1 - x0) * w, (y1 - y0) * h); }
  function disc(x, w, h, cx, cy, r) { x.beginPath(); x.arc(cx * w, -cy * h, r * w, 0, TAU); x.fill(); }
  function dome(x, w, h, cx, y0, hw, top) {
    var d = top - y0;
    x.beginPath();
    x.moveTo((cx - hw) * w, -y0 * h);
    x.bezierCurveTo((cx - hw * 1.5) * w, -(y0 + d * 0.45) * h, (cx - hw * 0.45) * w, -(y0 + d * 0.86) * h, cx * w, -top * h);
    x.bezierCurveTo((cx + hw * 0.45) * w, -(y0 + d * 0.86) * h, (cx + hw * 1.5) * w, -(y0 + d * 0.45) * h, (cx + hw) * w, -y0 * h);
    x.closePath();
    x.fill();
  }
  function arch(x, w, h, cx, hw, y0, y1) {
    var sp = y1 - hw * w / h * 1.4;
    x.beginPath();
    x.moveTo((cx - hw) * w, -y0 * h);
    x.lineTo((cx - hw) * w, -sp * h);
    x.quadraticCurveTo((cx - hw) * w, -(sp + (y1 - sp) * 0.7) * h, cx * w, -y1 * h);
    x.quadraticCurveTo((cx + hw) * w, -(sp + (y1 - sp) * 0.7) * h, (cx + hw) * w, -sp * h);
    x.lineTo((cx + hw) * w, -y0 * h);
    x.closePath();
    x.fill();
  }

  var SHELLS = [[0.08, 0.38, 0.27, 0.66], [0.22, 0.55, 0.44, 1], [0.4, 0.7, 0.6, 0.84], [0.55, 0.82, 0.74, 0.62], [0.7, 0.93, 0.87, 0.42]];
  function shell(x, w, h, s) {
    var fill = x.fillStyle;
    x.beginPath();
    x.moveTo(s[0] * w, -0.14 * h);
    x.quadraticCurveTo((s[0] + (s[2] - s[0]) * 0.08) * w, -s[3] * 0.94 * h, s[2] * w, -s[3] * h);
    x.quadraticCurveTo((s[2] + (s[1] - s[2]) * 0.6) * w, -(0.14 + (s[3] - 0.14) * 0.5) * h, s[1] * w, -0.14 * h);
    x.closePath();
    x.fill();
    x.strokeStyle = 'rgba(4,10,30,.6)';                       // seam, so each sail reads on its own
    x.lineWidth = Math.max(1, w * 0.006);
    x.stroke();
    x.fillStyle = fill;
  }
  function tajArches(x, w, h) {
    arch(x, w, h, 0.5, 0.06, 0.07, 0.4);
    [0.3, 0.7].forEach(function (c) {
      arch(x, w, h, c, 0.034, 0.08, 0.24);
      arch(x, w, h, c, 0.034, 0.27, 0.41);
    });
  }
  var BURJ = [0, 0, 0, 0.1, 0.1, 0.1, 0.1, 0.22, 0.2, 0.22, 0.2, 0.36, 0.28, 0.36, 0.28, 0.5, 0.35, 0.5, 0.35, 0.62, 0.41, 0.62, 0.41, 0.74, 0.45, 0.74, 0.45, 0.84, 0.48, 0.84, 0.495, 1,
    0.505, 1, 0.52, 0.86, 0.56, 0.86, 0.56, 0.78, 0.62, 0.78, 0.62, 0.66, 0.68, 0.66, 0.68, 0.54, 0.76, 0.54, 0.76, 0.4, 0.85, 0.4, 0.85, 0.26, 0.93, 0.26, 0.93, 0.14, 1, 0.14, 1, 0];

  // In the order midnight reaches them.
  var LANDMARKS = [
    {
      key: 'sydney', city: 'Sydney', aspect: 1.9, rel: 0.32,
      tint: ['rgba(255,236,205,.9)', 'rgba(255,252,250,.8)'], glow: 'rgba(255,215,240,.9)',
      shape: function (x, w, h) {
        poly(x, w, h, [0, 0, 1, 0, 0.98, 0.14, 0.02, 0.14]);
        SHELLS.forEach(function (s) { shell(x, w, h, s); });
      },
      lit: function (x, w, h) {
        x.strokeStyle = 'rgba(150,120,150,.45)';
        x.lineWidth = Math.max(0.8, w * 0.004);
        SHELLS.forEach(function (s) {
          for (var k = 1; k < 4; k++) {
            var bx = s[0] + (s[1] - s[0]) * k / 4;
            x.beginPath();
            x.moveTo(bx * w, -0.14 * h);
            x.quadraticCurveTo((bx + s[2]) / 2 * w, -s[3] * 0.72 * h, s[2] * w, -s[3] * h);
            x.stroke();
          }
        });
        x.fillStyle = 'rgba(255,232,170,.95)';
        for (var i = 0.05; i < 0.94; i += 0.034) box(x, w, h, i, 0.035, i + 0.017, 0.09);
      }
    },
    {
      key: 'taj', city: 'India', aspect: 1.4, rel: 0.47,
      tint: ['rgba(255,226,180,.88)', 'rgba(255,246,228,.66)'], glow: 'rgba(255,220,160,.9)',
      shape: function (x, w, h) {
        poly(x, w, h, [0, 0, 1, 0, 0.97, 0.06, 0.03, 0.06]);
        poly(x, w, h, [0.22, 0.06, 0.78, 0.06, 0.78, 0.42, 0.74, 0.46, 0.26, 0.46, 0.22, 0.42]);
        box(x, w, h, 0.4, 0.06, 0.6, 0.5);
        box(x, w, h, 0.39, 0.46, 0.61, 0.55);
        dome(x, w, h, 0.5, 0.54, 0.115, 0.9);
        box(x, w, h, 0.496, 0.86, 0.504, 1);
        disc(x, w, h, 0.5, 0.95, 0.009);
        [0.3, 0.7].forEach(function (c) {
          box(x, w, h, c - 0.04, 0.44, c + 0.04, 0.51);
          dome(x, w, h, c, 0.5, 0.04, 0.63);
          box(x, w, h, c - 0.003, 0.6, c + 0.003, 0.67);
        });
        [0.05, 0.95].forEach(function (c) {
          poly(x, w, h, [c - 0.02, 0.06, c + 0.02, 0.06, c + 0.015, 0.62, c - 0.015, 0.62]);
          [0.22, 0.4, 0.58].forEach(function (y) { box(x, w, h, c - 0.028, y, c + 0.028, y + 0.014); });
          dome(x, w, h, c, 0.62, 0.024, 0.71);
        });
      },
      dark: function (x, w, h) { x.fillStyle = 'rgba(0,0,12,.4)'; tajArches(x, w, h); },
      lit: function (x, w, h) { x.fillStyle = 'rgba(255,206,120,.95)'; tajArches(x, w, h); }
    },
    {
      key: 'burj', city: 'Dubai', aspect: 0.24, rel: 1,
      tint: ['rgba(170,215,255,.72)', 'rgba(255,255,255,.5)'], glow: 'rgba(170,215,255,.95)',
      shape: function (x, w, h) { poly(x, w, h, BURJ); },
      lit: function (x, w, h) {
        x.fillStyle = 'rgba(215,236,255,.42)';
        for (var y = 0.02; y < 0.86; y += 0.016) box(x, w, h, 0, y, 1, y + 0.005);
        x.fillStyle = 'rgba(255,255,255,.92)';
        box(x, w, h, 0.492, 0, 0.508, 0.99);
        box(x, w, h, 0.29, 0, 0.305, 0.5);
        box(x, w, h, 0.7, 0, 0.715, 0.6);
      }
    },
    {
      key: 'eiffel', city: 'Paris', aspect: 0.62, rel: 0.84,
      tint: ['rgba(255,186,70,.9)', 'rgba(255,226,140,.72)'], glow: 'rgba(255,200,90,.95)',
      shape: function (x, w, h) {
        x.beginPath();
        x.moveTo(0, 0);
        x.quadraticCurveTo(0.28 * w, -0.16 * h, 0.39 * w, -0.42 * h);
        x.lineTo(0.465 * w, -0.78 * h);
        x.lineTo(0.485 * w, -0.93 * h);
        x.lineTo(0.495 * w, -0.93 * h);
        x.lineTo(0.497 * w, -h);
        x.lineTo(0.503 * w, -h);
        x.lineTo(0.505 * w, -0.93 * h);
        x.lineTo(0.515 * w, -0.93 * h);
        x.lineTo(0.535 * w, -0.78 * h);
        x.lineTo(0.61 * w, -0.42 * h);
        x.quadraticCurveTo(0.72 * w, -0.16 * h, w, 0);
        x.lineTo(0.83 * w, 0);
        x.quadraticCurveTo(0.5 * w, -0.38 * h, 0.17 * w, 0);
        x.closePath();
        x.fill();
        box(x, w, h, 0.2, 0.16, 0.8, 0.2);
        box(x, w, h, 0.36, 0.42, 0.64, 0.45);
        box(x, w, h, 0.47, 0.86, 0.53, 0.9);
      },
      lit: function (x, w, h) {
        var step = Math.max(3, w * 0.06), k;
        x.strokeStyle = 'rgba(255,240,180,.5)';
        x.lineWidth = Math.max(0.7, w * 0.008);
        x.beginPath();
        for (k = -h; k < w + h; k += step) {
          x.moveTo(k, 0); x.lineTo(k + h, -h);
          x.moveTo(k, 0); x.lineTo(k - h, -h);
        }
        x.stroke();
        x.fillStyle = 'rgba(255,248,210,.95)';
        box(x, w, h, 0.2, 0.16, 0.8, 0.175);
        box(x, w, h, 0.36, 0.42, 0.64, 0.43);
      }
    },
    {
      key: 'bigben', city: 'London', aspect: 0.24, rel: 0.68,
      tint: ['rgba(255,200,110,.86)', 'rgba(255,230,170,.66)'], glow: 'rgba(255,210,120,.9)',
      shape: function (x, w, h) {
        box(x, w, h, 0.12, 0, 0.88, 0.6);
        box(x, w, h, 0.04, 0.6, 0.96, 0.75);
        box(x, w, h, 0.1, 0.75, 0.9, 0.82);
        poly(x, w, h, [0.06, 0.82, 0.94, 0.82, 0.6, 0.93, 0.5, 1, 0.4, 0.93]);
        poly(x, w, h, [0.03, 0.75, 0.13, 0.75, 0.08, 0.87]);
        poly(x, w, h, [0.87, 0.75, 0.97, 0.75, 0.92, 0.87]);
      },
      dark: function (x, w, h) { x.fillStyle = 'rgba(255,236,190,.2)'; disc(x, w, h, 0.5, 0.675, 0.3); },
      lit: function (x, w, h) {
        var cx = 0.5 * w, cy = -0.675 * h, r = 0.3 * w, k, a;
        x.fillStyle = 'rgba(255,248,226,.98)';
        disc(x, w, h, 0.5, 0.675, 0.3);
        x.strokeStyle = '#3A2A10';
        x.lineCap = 'round';
        x.lineWidth = Math.max(0.8, w * 0.025);
        x.beginPath();
        for (k = 0; k < 12; k++) {
          a = k / 12 * TAU;
          x.moveTo(cx + Math.sin(a) * r * 0.78, cy - Math.cos(a) * r * 0.78);
          x.lineTo(cx + Math.sin(a) * r * 0.92, cy - Math.cos(a) * r * 0.92);
        }
        x.stroke();
        x.lineWidth = Math.max(1, w * 0.045);                  // both hands on twelve: midnight
        x.beginPath();
        x.moveTo(cx, cy); x.lineTo(cx, cy - r * 0.72);
        x.stroke();
        x.fillStyle = 'rgba(255,224,150,.9)';
        for (var y = 0.08; y < 0.56; y += 0.06) {
          box(x, w, h, 0.28, y, 0.36, y + 0.034);
          box(x, w, h, 0.64, y, 0.72, y + 0.034);
        }
        box(x, w, h, 0.2, 0.765, 0.8, 0.805);
      }
    },
    {
      key: 'liberty', city: 'New York', aspect: 0.42, rel: 0.6,
      tint: ['rgba(130,232,190,.62)', 'rgba(205,255,232,.48)'], glow: 'rgba(150,240,200,.9)',
      shape: function (x, w, h) {
        poly(x, w, h, [0.14, 0, 0.86, 0, 0.8, 0.1, 0.74, 0.1, 0.72, 0.42, 0.28, 0.42, 0.26, 0.1, 0.2, 0.1]);
        box(x, w, h, 0.25, 0.42, 0.75, 0.46);
        poly(x, w, h, [0.37, 0.46, 0.63, 0.46, 0.6, 0.6, 0.62, 0.76, 0.56, 0.81, 0.44, 0.81, 0.39, 0.72, 0.41, 0.6]);
        poly(x, w, h, [0.4, 0.74, 0.32, 0.7, 0.33, 0.62, 0.41, 0.65]);
        disc(x, w, h, 0.5, 0.845, 0.075);
        x.strokeStyle = x.fillStyle;
        x.lineWidth = Math.max(1, w * 0.022);
        x.lineCap = 'round';
        x.beginPath();
        for (var k = -2; k <= 2; k++) {
          var a = -Math.PI / 2 + k * 0.38;
          x.moveTo(0.5 * w + Math.cos(a) * w * 0.06, -0.845 * h + Math.sin(a) * w * 0.06);
          x.lineTo(0.5 * w + Math.cos(a) * w * 0.16, -0.845 * h + Math.sin(a) * w * 0.16);
        }
        x.stroke();
        poly(x, w, h, [0.55, 0.79, 0.61, 0.79, 0.69, 0.95, 0.655, 0.965]);
        poly(x, w, h, [0.635, 0.955, 0.715, 0.95, 0.7, 0.975, 0.645, 0.98]);
      },
      lit: function (x, w, h) {
        x.fillStyle = 'rgba(255,236,180,.85)';
        for (var y = 0.16; y < 0.38; y += 0.07) {
          box(x, w, h, 0.36, y, 0.42, y + 0.04);
          box(x, w, h, 0.47, y, 0.53, y + 0.04);
          box(x, w, h, 0.58, y, 0.64, y + 0.04);
        }
      }
    }
  ];

  // Paints one landmark, unlit (moonlit navy) or lit (flood lights and glow).
  function landmarkSprite(def, w, h, dpr, lit) {
    var pad = Math.ceil(Math.max(12, h * 0.05)), cw = w + pad * 2, ch = h + pad * 2;
    var c = sheet(cw * dpr, ch * dpr), x = c.getContext('2d'), g;
    x.scale(dpr, dpr);
    x.translate(pad, pad + h);
    g = x.createLinearGradient(0, -h, 0, 0);
    g.addColorStop(0, '#182C5E');
    g.addColorStop(1, '#0A1838');
    x.fillStyle = g;
    def.shape(x, w, h);
    x.globalCompositeOperation = 'source-atop';               // later paint stays inside the shape
    if (lit) {
      g = x.createLinearGradient(0, 0, 0, -h);
      g.addColorStop(0, def.tint[0]);
      g.addColorStop(1, def.tint[1]);
      x.fillStyle = g;
      x.fillRect(-pad, -h - pad, cw, ch);
      def.lit(x, w, h);
    } else {
      g = x.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, 'rgba(140,175,255,.22)');
      g.addColorStop(0.55, 'rgba(140,175,255,0)');
      x.fillStyle = g;
      x.fillRect(-pad, -h - pad, cw, ch);
      if (def.dark) def.dark(x, w, h);
      return { img: c, pad: pad };
    }
    var c2 = sheet(c.width, c.height), y = c2.getContext('2d');
    y.shadowColor = def.glow;
    y.shadowBlur = 9 * dpr;
    y.drawImage(c, 0, 0);
    return { img: c2, pad: pad };
  }

  /* ---------- World map ----------
     Rough coastlines as [longitude, latitude, ...] outlines. The globe shows
     land as a field of golden city lights, so small inaccuracies never show. */

  var LAND = [
    // North America
    [-168, 66, -162, 70, -156, 71, -140, 70, -128, 70, -115, 68, -100, 68, -95, 72, -85, 70, -80, 63, -90, 58, -94, 59, -85, 55, -79, 55, -77, 60, -70, 59, -64, 60, -60, 55, -56, 52, -60, 47, -66, 45, -70, 43, -74, 40, -76, 35, -81, 31, -80, 26, -82, 26, -84, 30, -90, 29, -94, 29, -97, 26, -97, 22, -95, 19, -90, 21, -87, 21, -88, 16, -84, 15, -83, 10, -80, 8, -78, 9, -80, 7, -84, 9, -86, 12, -91, 14, -95, 16, -100, 17, -105, 20, -106, 23, -110, 24, -112, 28, -114, 31, -117, 32, -120, 34, -123, 38, -124, 42, -124, 47, -127, 50, -131, 54, -136, 58, -141, 60, -147, 61, -152, 59, -158, 57, -163, 55, -158, 58, -162, 60, -166, 62, -165, 64],
    // Greenland
    [-73, 78, -60, 82, -40, 83, -22, 82, -18, 77, -22, 70, -32, 68, -40, 65, -44, 60, -50, 62, -53, 66, -55, 70, -60, 75, -68, 77],
    // Cuba, Hispaniola
    [-85, 22, -80, 23, -74, 20, -78, 20],
    [-74, 19.8, -69, 19.5, -68.5, 18.3, -72, 18],
    // South America
    [-80, 9, -75, 11, -72, 12, -64, 10, -60, 8, -55, 6, -51, 4, -50, 0, -44, -2, -38, -4, -35, -7, -35, -10, -39, -15, -39, -20, -42, -23, -48, -26, -49, -29, -53, -34, -58, -35, -57, -38, -62, -39, -65, -42, -65, -46, -68, -50, -69, -53, -71, -54, -74, -50, -75, -46, -73, -40, -73, -35, -71, -30, -71, -24, -70, -18, -76, -14, -77, -10, -80, -6, -81, -4, -80, -1, -80, 2, -78, 4, -77, 7],
    // Europe
    [-10, 36, -9, 43, -2, 43.5, -1, 46, -4, 48, 2, 51, 5, 53, 8, 54, 8, 57, 10, 58, 12, 56, 13, 55, 18, 55, 21, 57, 24, 59, 22, 60, 22, 63, 25, 65, 21, 66, 17, 63, 18, 60, 16, 57, 12, 58, 10, 59, 6, 58, 5, 61, 8, 63, 13, 66, 16, 69, 20, 70, 26, 71, 31, 70, 40, 68, 44, 68, 50, 69, 60, 69, 60, 55, 50, 47, 48, 46, 46, 44, 40, 44, 38, 46, 35, 45, 33, 44.5, 30, 46, 29, 45, 28, 43, 28, 41, 26, 40.5, 24, 40, 23, 38, 21, 38, 20, 40, 19, 42, 16, 43, 14, 45, 13, 45.5, 12, 44, 14, 42, 16, 40, 16, 38, 15, 40, 12, 42, 10, 44, 8, 44, 6, 43, 3, 43, 3, 42, 1, 41, 0, 39, -1, 37, -5, 36],
    // Britain, Ireland, Iceland
    [-5, 50, 1, 51, 1.7, 52.7, 0, 53.5, -1.5, 55, -2, 57, -3, 58.6, -5, 58.5, -6, 56.5, -5, 55, -3, 54.5, -3.2, 53.4, -4.5, 52.8, -5, 51.7, -3, 51.4],
    [-10, 51.5, -6, 52, -6, 54, -7.5, 55.3, -10, 54.2],
    [-24, 64, -22, 66.4, -15, 66.5, -13.5, 65, -18, 63.4],
    // Africa, Madagascar
    [-17, 21, -16, 24, -13, 28, -10, 30, -9, 33, -6, 35.8, -2, 35, 3, 37, 10, 37.3, 11, 33, 15, 32, 20, 30.5, 25, 31.5, 32, 31.3, 34, 28, 37, 22, 38, 18, 43, 12.5, 51, 12, 51, 10, 48, 5, 42, -1, 40, -5, 39, -10, 41, -15, 35, -20, 35, -24, 33, -26, 32, -29, 28, -33, 25, -34, 20, -35, 18, -32, 15, -27, 12, -17, 12, -12, 13, -8, 12, -5, 9, -1, 9, 4, 6, 4.5, 2, 6, -3, 5, -8, 4.5, -12, 7, -15, 11, -17, 14, -16, 18],
    [44, -25, 47, -25, 50, -15, 49, -12, 44, -16],
    // Arabia
    [35, 28, 35, 32, 36, 35, 38, 36, 44, 37, 48, 30, 50, 26, 51, 24, 56, 26, 56, 24, 59, 22, 55, 17, 52, 16, 45, 13, 43, 13, 40, 20, 37, 24],
    // Asia
    [26, 40, 27, 37, 36, 36.5, 44, 37, 48, 30, 51, 27.5, 57, 25.5, 62, 25, 67, 24.5, 68, 23.5, 72, 22, 80, 22, 88, 22, 92, 21, 94, 18, 97, 16, 98, 10, 100, 7, 101, 3, 104, 1.5, 103, 5, 101, 7, 100, 13, 103, 12, 106, 9, 109, 12, 108, 16, 106, 19, 108, 21, 112, 21.5, 117, 23, 121, 28, 122, 31, 120, 35, 122, 37, 119, 38, 121, 40, 125, 40, 126, 37, 129, 35, 129, 38, 130, 42, 135, 43, 140, 48, 141, 53, 137, 54, 135, 55, 140, 59, 148, 59, 155, 59, 160, 61, 163, 60, 160, 54, 162, 56, 164, 60, 172, 62, 180, 65, 180, 69, 170, 70, 160, 70, 150, 71, 140, 72, 130, 71, 120, 73, 113, 74, 105, 77, 95, 76, 85, 74, 80, 73, 70, 73, 65, 70, 60, 69, 60, 55, 50, 47, 48, 46, 46, 44, 40, 44, 41, 41, 36, 41, 30, 41],
    // India, Sri Lanka
    [68, 23.5, 70, 21, 73, 17, 74, 13, 76, 9, 77, 8, 80, 10, 80, 13, 82, 16, 85, 19, 87, 21, 89, 22, 88, 24, 80, 24],
    [79.8, 8, 80, 6, 81.8, 6.5, 81.5, 8.5],
    // Japan, Philippines
    [130, 31, 132, 34, 135, 34, 140, 35, 141, 38, 142, 41, 141, 43, 145, 44, 142, 45.5, 140, 42, 139, 39, 137, 37, 133, 35.5, 130, 33.5],
    [120, 18, 122, 18, 124, 13, 126, 8, 125, 6, 122, 7, 121, 12, 120, 15],
    // Borneo, Sumatra, Java, New Guinea
    [109, 2, 110, -2, 114, -4, 117, -1, 119, 1, 117, 7, 115, 5, 111, 2],
    [95, 5.5, 98, 4, 104, -2, 106, -6, 103, -5, 100, -1, 96, 3],
    [105, -6, 111, -6.8, 114, -7.6, 108, -7.8],
    [131, -1, 138, -1.5, 145, -4, 150, -10, 146, -8, 141, -9, 138, -8, 135, -4, 132, -2.5],
    // Australia, Tasmania, New Zealand
    [114, -22, 114, -26, 115, -34, 118, -35, 123, -34, 129, -31.5, 134, -32.5, 138, -35, 140, -38, 146, -39, 150, -37, 153, -32, 153, -25, 150, -22, 146, -19, 145, -15, 143, -11, 141, -13, 140, -17, 136, -15, 137, -12, 132, -11, 130, -13, 127, -14, 123, -17, 121, -19],
    [145, -41, 148, -41, 148, -43, 146, -43.5],
    [173, -35, 175, -37, 178, -38, 176, -41, 175, -41.5, 174, -39],
    [172, -41, 174, -41.5, 171, -44, 169, -46.5, 166.5, -46, 168, -44]
  ];

  var D2R = Math.PI / 180;

  function inside(p, lon, lat) {
    var hit = false;
    for (var i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
      var xi = p[i], yi = p[i + 1], xj = p[j], yj = p[j + 1];
      if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) hit = !hit;
    }
    return hit;
  }
  function bounds(p) {
    var b = [999, 999, -999, -999];
    for (var i = 0; i < p.length; i += 2) {
      b[0] = Math.min(b[0], p[i]); b[1] = Math.min(b[1], p[i + 1]);
      b[2] = Math.max(b[2], p[i]); b[3] = Math.max(b[3], p[i + 1]);
    }
    return b;
  }
  // Evenly spaced points on land, as cos/sin of latitude and longitude.
  function landDots(step) {
    var found = [], boxes = LAND.map(bounds), r = seeded(7), lat, k, p;
    for (lat = -56; lat <= 80; lat += step) {
      var count = Math.max(1, Math.round(360 * Math.cos(lat * D2R) / step));
      for (k = 0; k < count; k++) {
        var lon = -180 + (k + 0.5) * 360 / count;
        for (p = 0; p < LAND.length; p++) {
          var b = boxes[p];
          if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue;
          if (inside(LAND[p], lon, lat)) { found.push(lat, lon); break; }
        }
      }
    }
    var n = found.length / 2, d = { n: n, c: new Float32Array(n), s: new Float32Array(n), l: new Float32Array(n), r: new Float32Array(n) };
    for (k = 0; k < n; k++) {
      d.c[k] = Math.cos(found[k * 2] * D2R);
      d.s[k] = Math.sin(found[k * 2] * D2R);
      d.l[k] = found[k * 2 + 1] * D2R;
      d.r[k] = r();
    }
    return d;
  }

  /* ---------- Snow globe ---------- */

  // Same order as LANDMARKS. nudge moves a landmark sideways (times Earth radius)
  // so that close neighbours such as Paris and London do not overlap.
  var CITIES = [
    { lat: -33.86, lon: 151.21, nudge: 0 },
    { lat: 27.17, lon: 78.04, nudge: 0.05 },
    { lat: 25.2, lon: 55.27, nudge: -0.07 },
    { lat: 48.86, lon: 2.35, nudge: 0.13 },
    { lat: 51.5, lon: -0.12, nudge: -0.14 },
    { lat: 40.69, lon: -74.04, nudge: 0 }
  ];
  CITIES.forEach(function (c) { c.c = Math.cos(c.lat * D2R); c.s = Math.sin(c.lat * D2R); c.l = c.lon * D2R; });

  var QUALITY = [
    { dpr: 1, snow: 0.5, cap: 500, step: 3.4, round: false },
    { dpr: 1.5, snow: 0.75, cap: 800, step: 2.7, round: true },
    { dpr: 2, snow: 1, cap: 1100, step: 2.25, round: true }
  ];
  var AUTO = 0.16;                                   // radians per second: one turn in about 40 s

  function wrap(a) { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; }
  function pileY(x) { return 0.64 + 0.045 * Math.cos(x * 2.4) - 0.025 * Math.cos(x * 5 + 1); }
  function bokehSprite(rgb) {
    return radialSprite(96, [[0, 'rgba(' + rgb + ',.3)'], [0.68, 'rgba(' + rgb + ',.26)'], [0.84, 'rgba(' + rgb + ',.55)'], [0.9, 'rgba(' + rgb + ',.2)'], [1, 'rgba(' + rgb + ',0)']]);
  }
  function glowAt(x, gx, gy, rad, rgb, a) {
    var g = x.createRadialGradient(gx, gy, 0, gx, gy, rad);
    g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    x.fillStyle = g;
    x.fillRect(gx - rad, gy - rad, rad * 2, rad * 2);
  }
  function tinyPine(x, px, base, h) {
    for (var i = 0; i < 3; i++) {
      var tb = base - i * h * 0.27, tt = tb - h * 0.48, hw = h * (0.3 - i * 0.07);
      x.fillStyle = '#0E5A33';
      x.beginPath(); x.moveTo(px, tt); x.lineTo(px + hw, tb); x.lineTo(px - hw, tb); x.closePath(); x.fill();
      x.fillStyle = '#F4F8FF';
      x.beginPath(); x.moveTo(px, tt); x.lineTo(px + hw * 0.36, tt + h * 0.15); x.lineTo(px - hw * 0.36, tt + h * 0.15); x.closePath(); x.fill();
    }
    ['#FFD45C', '#FF4D5E', '#6FC8FF', '#FFD45C', '#FF4D5E'].forEach(function (c, k) {
      x.fillStyle = c;
      x.beginPath();
      x.arc(px + (k % 2 ? 1 : -1) * h * (0.06 + k * 0.025), base - h * (0.12 + k * 0.13), h * 0.028, 0, TAU);
      x.fill();
    });
    x.fillStyle = '#FFE9A0';
    x.beginPath(); x.arc(px, base - h * 1.02, h * 0.045, 0, TAU); x.fill();
  }
  function tinyGift(x, gx, base, s, box, ribbon) {
    x.fillStyle = box;
    x.fillRect(gx - s / 2, base - s, s, s);
    x.fillStyle = 'rgba(0,0,0,.18)';
    x.fillRect(gx + s * 0.12, base - s, s * 0.38, s);
    x.fillStyle = ribbon;
    x.fillRect(gx - s * 0.08, base - s, s * 0.16, s);
    x.fillRect(gx - s / 2, base - s * 0.6, s, s * 0.14);
    x.beginPath();
    x.ellipse(gx - s * 0.18, base - s * 1.08, s * 0.2, s * 0.1, 0.4, 0, TAU);
    x.ellipse(gx + s * 0.18, base - s * 1.08, s * 0.2, s * 0.1, -0.4, 0, TAU);
    x.fill();
  }

  function start(host, festive) {
    var stage = host.querySelector('.sg-stage') || host;
    var canvas = host.querySelector('.sg-canvas'), ctx = canvas && canvas.getContext && canvas.getContext('2d');
    if (!ctx) return null;
    var content = host.querySelector('.sg-content'), slot = host.querySelector('.sg-slot');
    var chips = Array.prototype.slice.call(host.querySelectorAll('[data-sg-city]'));

    var GLOWS = COLORS.map(glowSprite);
    var WARM = radialSprite(128, [[0, 'rgba(255,205,110,.9)'], [0.3, 'rgba(255,165,60,.34)'], [1, 'rgba(255,170,70,0)']]);
    var DOT = radialSprite(32, [[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(240,248,255,.85)'], [1, 'rgba(220,235,255,0)']]);
    var BOKEH = ['255,205,110', '255,90,100', '90,230,150', '220,235,255'].map(bokehSprite);

    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    var saver = !!(navigator.connection && navigator.connection.saveData);
    var lowPower = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
    var quality = lowPower ? 1 : 2;

    var W = 0, H = 0, dpr = 1, wide = true, cx = 0, cy = 0, R = 100, ex = 0, ey = 0, re = 50, unit = 0.5, dotR = 1;
    var bg = null, glass = null, base = null, pile = null, sprites = [], dots = null, dotsStep = 0, G = null, lights = [];
    var rot = -CITIES[0].l - 0.6, vel = AUTO, tilt = 0.36, cT = 1, sT = 0, focus = -1, hoverPin = -1, drag = null, resumeAt = 0;
    var prevA = CITIES.map(function (c) { return wrap(c.l + rot); }), pins = [null, null, null, null, null, null];
    var party = { i: -1, t: 0 }, queue = [], flakes = [], outside = [], bokeh = [];
    var energy = 0, wobbleT = 0.35, idle = 0, t = 0, nextBg = 3.5, PX = 0, PY = 0, PZ = 0;
    var CAP = 1100, cap = QUALITY[quality].cap, head = 0;
    var P = { x: new Float32Array(CAP), y: new Float32Array(CAP), vx: new Float32Array(CAP), vy: new Float32Array(CAP), life: new Float32Array(CAP), max: new Float32Array(CAP), size: new Float32Array(CAP), drag: new Float32Array(CAP), grav: new Float32Array(CAP), color: new Uint8Array(CAP), inner: new Uint8Array(CAP) };
    var raf = 0, running = false, last = 0, onScreen = true, timer = 0, work = 0, frames = 0;

    function Q() { return QUALITY[quality]; }
    function isStill() { return motion.matches || saver; }
    function chipFor(i) { for (var k = 0; k < chips.length; k++) if (+chips[k].getAttribute('data-sg-city') === i) return chips[k]; return null; }

    /* ----- Layout and painted pieces ----- */

    function fit() {
      var b = stage.getBoundingClientRect();
      if (!b.width || !b.height) return false;
      var first = !bg, oldR = R;
      W = b.width;
      H = b.height;
      dpr = Math.min(window.devicePixelRatio || 1, Q().dpr);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      wide = W >= 1000;
      cap = Q().cap;
      head %= cap;
      var s = slot && slot.getBoundingClientRect();
      if (s && s.width) {
        R = s.width / 2 * 0.94;
        cx = s.left - b.left + s.width / 2;
        cy = s.top - b.top + s.width / 2;
      } else {
        R = Math.min(W, H) * 0.28;
        cx = W * 0.72;
        cy = H * 0.42;
      }
      re = R * 0.56;
      ex = cx;
      ey = cy - R * 0.08;
      unit = R / 200;
      var step = Q().step * (R < 150 ? 1.3 : 1);
      if (step !== dotsStep) { dots = landDots(step); dotsStep = step; }
      dotR = Math.max(0.7, re * step * D2R * 0.3);
      G = {
        interior: radial(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R, [[0, 'rgba(90,140,255,.16)'], [1, 'rgba(4,10,40,.42)']]),
        atmos: radial(ex, ey, re * 0.92, ex, ey, re * 1.22, [[0, 'rgba(110,180,255,.45)'], [1, 'rgba(110,180,255,0)']]),
        ocean: radial(ex - re * 0.35, ey - re * 0.4, re * 0.05, ex, ey, re, [[0, '#2F6AD0'], [0.5, '#123A8C'], [1, '#061440']]),
        shade: radial(ex - re * 0.2, ey - re * 0.25, re * 0.5, ex, ey, re, [[0, 'rgba(2,6,25,0)'], [0.55, 'rgba(2,6,25,0)'], [1, 'rgba(2,6,25,.6)']]),
        spec: radial(ex - re * 0.42, ey - re * 0.48, 0, ex - re * 0.42, ey - re * 0.48, re * 0.55, [[0, 'rgba(255,255,255,.2)'], [1, 'rgba(255,255,255,0)']])
      };
      paintBg();
      paintGlass();
      paintBase();
      paintPile();
      sprites = LANDMARKS.map(function (d) {
        var h = re * 0.6 * (0.5 + 0.5 * d.rel), w = h * d.aspect;
        return { w: w, h: h, s: outlined(landmarkSprite(d, w, h, dpr, true)) };
      });
      if (first || Math.abs(oldR - R) > 1) seedSnow();
      if (isStill()) stillFrame();
      draw();
      return true;
    }
    // A dark rim so a landmark stands out from the golden land behind it.
    function outlined(sp) {
      var c = sheet(sp.img.width, sp.img.height), x = c.getContext('2d');
      x.shadowColor = 'rgba(2,8,30,.95)';
      x.shadowBlur = 3 * dpr;
      x.drawImage(sp.img, 0, 0);
      x.drawImage(sp.img, 0, 0);
      x.shadowColor = 'transparent';
      x.drawImage(sp.img, 0, 0);
      return { img: c, pad: sp.pad };
    }
    function radial(x0, y0, r0, x1, y1, r1, stops) {
      var g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
      stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
      return g;
    }

    function paintBg() {
      var sd = Math.min(dpr, 1.5), c = sheet(W * sd, H * sd), x = c.getContext('2d'), r = seeded(5), g, i;
      x.scale(sd, sd);
      g = x.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#04071A');
      g.addColorStop(0.55, '#0B1640');
      g.addColorStop(1, '#1B1033');
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
      glowAt(x, cx, cy - R * 1.3, R * 3.4, '255,210,150', 0.16);     // light from above onto the globe
      glowAt(x, cx, cy, R * 2.1, '70,110,255', 0.22);
      glowAt(x, wide ? W * 0.16 : W * 0.5, H * 0.18, Math.max(W, H) * 0.5, '160,60,170', 0.12);
      var stars = Math.min(420, Math.round(W * H / 3000));
      for (i = 0; i < stars; i++) {
        x.fillStyle = ['rgba(255,255,255,', 'rgba(200,225,255,', 'rgba(255,236,200,'][Math.floor(r() * 3)] + (0.2 + r() * 0.55).toFixed(2) + ')';
        x.beginPath();
        x.arc(r() * W, Math.pow(r(), 1.3) * H * 0.85, r() < 0.05 ? 1.5 : 0.4 + r() * 0.9, 0, TAU);
        x.fill();
      }
      x.save();                                                // warm pool and shadow under the base
      x.translate(cx, cy + R * 1.42);
      x.scale(1, 0.16);
      g = x.createRadialGradient(0, 0, 0, 0, 0, R * 1.6);
      g.addColorStop(0, 'rgba(255,190,120,.26)');
      g.addColorStop(1, 'rgba(255,190,120,0)');
      x.fillStyle = g;
      x.fillRect(-R * 2, -R * 2, R * 4, R * 4);
      g = x.createRadialGradient(0, 0, 0, 0, 0, R * 1.05);
      g.addColorStop(0, 'rgba(0,0,8,.75)');
      g.addColorStop(1, 'rgba(0,0,8,0)');
      x.fillStyle = g;
      x.fillRect(-R * 2, -R * 2, R * 4, R * 4);
      x.restore();
      g = x.createRadialGradient(W * 0.55, H * 0.5, Math.min(W, H) * 0.3, W * 0.55, H * 0.5, Math.max(W, H) * 0.8);
      g.addColorStop(0, 'rgba(0,0,10,0)');
      g.addColorStop(1, 'rgba(0,0,10,.5)');
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
      bg = c;
    }

    function paintGlass() {
      var S = Math.ceil(R * 2.2), c = sheet(S * dpr, S * dpr), x = c.getContext('2d'), g;
      x.scale(dpr, dpr);
      x.translate(S / 2, S / 2);
      g = x.createRadialGradient(0, 0, R * 0.55, 0, 0, R);    // refraction darkens toward the rim, then a bright edge
      g.addColorStop(0, 'rgba(10,20,50,0)');
      g.addColorStop(0.75, 'rgba(10,20,50,.12)');
      g.addColorStop(0.93, 'rgba(160,200,255,.14)');
      g.addColorStop(1, 'rgba(235,245,255,.45)');
      x.fillStyle = g;
      x.beginPath();
      x.arc(0, 0, R, 0, TAU);
      x.fill();
      x.strokeStyle = 'rgba(220,235,255,.4)';
      x.lineWidth = Math.max(1, R * 0.008);
      x.stroke();
      x.save();                                                // big soft reflection, upper left
      x.rotate(-0.75);
      g = x.createRadialGradient(0, -R * 0.62, 0, 0, -R * 0.62, R * 0.42);
      g.addColorStop(0, 'rgba(255,255,255,.34)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.beginPath();
      x.ellipse(0, -R * 0.62, R * 0.42, R * 0.15, 0, 0, TAU);
      x.fill();
      x.restore();
      x.strokeStyle = 'rgba(255,255,255,.7)';                  // crisp highlights along the rim
      x.lineCap = 'round';
      x.lineWidth = R * 0.022;
      x.beginPath();
      x.arc(0, 0, R * 0.93, Math.PI * 1.08, Math.PI * 1.32);
      x.stroke();
      x.lineWidth = R * 0.012;
      x.beginPath();
      x.arc(0, 0, R * 0.93, Math.PI * 1.37, Math.PI * 1.43);
      x.stroke();
      x.fillStyle = 'rgba(255,255,255,.95)';
      x.beginPath();
      x.arc(-R * 0.5, -R * 0.62, R * 0.022, 0, TAU);
      x.fill();
      x.strokeStyle = 'rgba(255,200,130,.3)';                  // the warm base light reflected, lower right
      x.lineWidth = R * 0.02;
      x.beginPath();
      x.arc(0, 0, R * 0.94, Math.PI * 0.06, Math.PI * 0.3);
      x.stroke();
      x.fillStyle = 'rgba(255,255,255,.06)';                   // a faint window reflection, upper right
      x.save();
      x.rotate(0.5);
      rrect(x, R * 0.12, -R * 0.86, R * 0.16, R * 0.22, R * 0.03);
      x.fill();
      rrect(x, R * 0.31, -R * 0.82, R * 0.12, R * 0.2, R * 0.03);
      x.fill();
      x.restore();
      glass = { img: c, s: S };
    }

    function paintBase() {
      var bw = R * 2.1, bh = R * 0.7, c = sheet(bw * dpr, bh * dpr), x = c.getContext('2d'), er = 0.16, g;
      x.scale(dpr, dpr);
      x.translate(bw / 2, -R * 0.8);
      x.scale(R, R);                                           // from here on, units are the globe radius
      var gold = x.createLinearGradient(-0.95, 0, 0.95, 0);
      gold.addColorStop(0, '#6E4A0C');
      gold.addColorStop(0.28, '#F2CD74');
      gold.addColorStop(0.45, '#FFF2C2');
      gold.addColorStop(0.62, '#D9A63E');
      gold.addColorStop(1, '#5E3E08');
      x.fillStyle = gold;                                      // foot
      x.beginPath();
      x.ellipse(0, 1.31, 0.92, 0.92 * er, 0, 0, TAU);
      x.fill();
      x.fillRect(-0.92, 1.22, 1.84, 0.09);
      function body() {
        x.beginPath();
        x.moveTo(-0.6, 0.92);
        x.bezierCurveTo(-0.62, 1.08, -0.84, 1.12, -0.88, 1.23);
        x.ellipse(0, 1.23, 0.88, 0.88 * er, 0, Math.PI, 0, true);
        x.bezierCurveTo(0.84, 1.12, 0.62, 1.08, 0.6, 0.92);
        x.ellipse(0, 0.92, 0.6, 0.6 * er, 0, 0, Math.PI, false);
        x.closePath();
      }
      g = x.createLinearGradient(-0.88, 0, 0.88, 0);           // red lacquer
      g.addColorStop(0, '#45070F');
      g.addColorStop(0.28, '#C01D36');
      g.addColorStop(0.42, '#EE4A60');
      g.addColorStop(0.6, '#A8172E');
      g.addColorStop(1, '#36050C');
      x.fillStyle = g;
      body();
      x.fill();
      x.save();
      body();
      x.clip();
      g = x.createLinearGradient(-0.5, 0, -0.2, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, 'rgba(255,255,255,.22)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(-1, 0.8, 2, 0.6);
      x.restore();
      x.strokeStyle = gold;                                    // gold pinstripe
      x.lineWidth = 0.012;
      x.beginPath();
      x.ellipse(0, 1.17, 0.8, 0.8 * er, 0, 0.05 * Math.PI, 0.95 * Math.PI);
      x.stroke();
      x.fillStyle = gold;                                      // collar holding the glass
      x.beginPath();
      x.moveTo(-0.58, 0.84);
      x.lineTo(-0.61, 0.93);
      x.ellipse(0, 0.93, 0.61, 0.61 * er, 0, Math.PI, 0, true);
      x.lineTo(0.58, 0.84);
      x.ellipse(0, 0.84, 0.58, 0.58 * er, 0, 0, Math.PI, false);
      x.closePath();
      x.fill();
      x.fillStyle = 'rgba(90,50,5,.45)';
      for (var k = 0; k <= 16; k++) {
        var th = Math.PI * (0.06 + 0.88 * k / 16);
        x.beginPath();
        x.arc(Math.cos(th) * 0.6, 0.885 + Math.sin(th) * 0.6 * er, 0.008, 0, TAU);
        x.fill();
      }
      x.fillStyle = '#2A0409';                                 // engraved plaque
      rrect(x, -0.46, 1.03, 0.92, 0.14, 0.035);
      x.fill();
      x.strokeStyle = gold;
      x.lineWidth = 0.01;
      x.stroke();
      x.save();
      x.scale(1 / R, 1 / R);
      x.fillStyle = '#F6D58A';
      x.font = '600 ' + Math.max(8, R * 0.064).toFixed(1) + 'px "SG Roman", Georgia, serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText('SEASON’S GREETINGS · ' + festive.year, 0, 1.103 * R);
      x.restore();
      base = { img: c, w: bw, h: bh };
      lights = [];                                             // fairy lights along the collar
      for (k = 0; k < 9; k++) {
        var a = Math.PI * (0.1 + 0.8 * k / 8);
        lights.push([cx + Math.cos(a) * 0.6 * R, cy + (0.965 + Math.sin(a) * 0.6 * er) * R]);
      }
    }

    function paintPile() {
      var S = Math.ceil(R * 2), c = sheet(S * dpr, S * dpr), x = c.getContext('2d'), g, u, r = seeded(13);
      x.scale(dpr, dpr);
      x.translate(S / 2, S / 2);
      x.scale(R, R);
      x.beginPath();
      x.arc(0, 0, 0.985, 0, TAU);
      x.clip();
      var gold = x.createLinearGradient(-0.1, 0, 0.1, 0);       // the Earth's little gold stand
      gold.addColorStop(0, '#7A520E');
      gold.addColorStop(0.5, '#FFF0B0');
      gold.addColorStop(1, '#8A5C0E');
      x.fillStyle = gold;
      x.fillRect(-0.02, 0.46, 0.04, 0.22);
      g = x.createLinearGradient(0, 0.55, 0, 1);                // snow bank
      g.addColorStop(0, '#FFFFFF');
      g.addColorStop(0.5, '#DDE8FA');
      g.addColorStop(1, '#9FB6DE');
      x.fillStyle = g;
      x.beginPath();
      x.moveTo(-1, 1.1);
      for (u = -1; u <= 1.001; u += 0.04) x.lineTo(u, pileY(u));
      x.lineTo(1, 1.1);
      x.closePath();
      x.fill();
      x.fillStyle = gold;
      x.beginPath();
      x.ellipse(0, pileY(0) + 0.005, 0.07, 0.018, 0, 0, TAU);
      x.fill();
      [[-0.62, 0.22], [-0.46, 0.15], [0.48, 0.18], [0.66, 0.13]].forEach(function (p) { tinyPine(x, p[0], pileY(p[0]) + 0.012, p[1]); });
      tinyGift(x, 0.27, pileY(0.27) + 0.01, 0.07, '#D7192F', '#FFD45C');
      tinyGift(x, -0.26, pileY(-0.26) + 0.01, 0.055, '#138A52', '#FFD45C');
      tinyGift(x, 0.35, pileY(0.35) + 0.012, 0.045, '#E9B949', '#C8102E');
      x.fillStyle = 'rgba(255,255,255,.9)';                    // glitter
      for (u = 0; u < 60; u++) {
        var gx = r() * 1.8 - 0.9, gy = pileY(gx) + 0.02 + r() * 0.3;
        x.beginPath();
        x.arc(gx, gy, 0.004 + r() * 0.005, 0, TAU);
        x.fill();
      }
      pile = { img: c, s: S };
    }

    function seedSnow() {
      var nIn = Math.round((wide ? 360 : 240) * Q().snow), nOut = Math.round((wide ? 90 : 50) * Q().snow), i;
      flakes = [];
      for (i = 0; i < nIn; i++) {
        var a = rand(0, TAU), rr = Math.sqrt(Math.random()) * 0.9, f = { x: Math.cos(a) * rr, y: Math.sin(a) * rr, vx: 0, vy: 0, d: rand(-1, 1), s: Math.random(), set: false };
        if (f.y > pileY(f.x)) { f.y = pileY(f.x); f.set = true; }
        flakes.push(f);
      }
      outside = [];
      for (i = 0; i < nOut; i++) outside.push(newOut(true));
      bokeh = [];
      for (i = 0; i < (wide ? 12 : 7); i++) {
        bokeh.push({ x: rand(bokehX(), W), y: rand(0, H), r: rand(10, 34) * (wide ? 1 : 0.75), c: Math.floor(rand(0, 4)), a: rand(0.18, 0.42), p: rand(0, TAU), vx: rand(-4, 4), vy: rand(-6, -1) });
      }
    }
    function bokehX() { return wide ? W * 0.5 : 0; }            // keep them away from the text
    function newOut(any) {
      var z = Math.random();
      return { x: rand(-20, W + 20), y: any ? rand(-20, H) : rand(-30, -8), z: z, vy: 14 + z * 30, w: rand(0.4, 1), p: rand(0, TAU), r: 0.8 + z * 2.2 };
    }

    /* ----- Fireworks ----- */

    function spawn(x, y, vx, vy, life, size, color, drag, grav, inner) {
      var k = head;
      head = (head + 1) % cap;
      P.x[k] = x; P.y[k] = y; P.vx[k] = vx; P.vy[k] = vy;
      P.life[k] = P.max[k] = life; P.size[k] = size; P.color[k] = color;
      P.drag[k] = drag; P.grav[k] = grav; P.inner[k] = inner ? 1 : 0;
    }
    function burst(x, y, reach, inner) {
      var n = inner ? 44 : Math.min(110, Math.round(cap / 9)), kind = Math.random(), i, a, s;
      var c1 = Math.floor(rand(0, COLORS.length)), c2 = Math.random() < 0.5 ? WHITE : GOLD, sz = inner ? 1.3 : 1.8, g = 30 * unit;
      if (kind < 0.3) {
        for (i = 0; i < n; i++) {
          a = i / n * TAU; s = (i % 2 ? 1 : 0.55) * reach;
          spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, rand(0.9, 1.3), sz, i % 2 ? c1 : c2, 2, g, inner);
        }
      } else if (kind < 0.48) {
        for (i = 0; i < n; i++) {
          a = rand(0, TAU); s = Math.sqrt(Math.random()) * reach * 0.7;
          spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, rand(1.4, 2.4), sz * 0.8, GOLD, 1.6, g * 1.6, inner);
        }
      } else {
        for (i = 0; i < n; i++) {
          a = rand(0, TAU); s = Math.pow(Math.random(), 0.42) * reach;
          spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, rand(0.9, 1.5), sz, i % 5 ? c1 : c2, 1.9, g, inner);
        }
      }
    }

    /* ----- Snow inside the glass (units: globe radius, y down) ----- */

    function shake(a) {
      if (isStill()) return;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        if (f.set) {
          if (Math.random() < a * 1.1) { f.set = false; f.vy = -rand(0.5, 1.4) * a; f.vx = rand(-0.7, 0.7) * a; }
        } else {
          f.vx += rand(-0.6, 0.6) * a;
          f.vy -= rand(0, 0.9) * a;
        }
      }
    }
    function snowInside(dt) {
      var k = Math.exp(-1.6 * dt), g = 0.11 * dt;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        if (f.set) continue;
        f.vx = f.vx * k + Math.sin(t * 0.8 + f.y * 6 + f.d * 3) * 0.035 * dt;
        f.vy = f.vy * k + g;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        var rr = f.x * f.x + f.y * f.y;
        if (rr > 0.92) {                                       // bounce softly off the glass
          var m = Math.sqrt(0.92 / rr), nx = f.x * m / 0.959, ny = f.y * m / 0.959, dot = f.vx * nx + f.vy * ny;
          f.x *= m;
          f.y *= m;
          if (dot > 0) { f.vx -= 1.5 * dot * nx; f.vy -= 1.5 * dot * ny; }
        }
        var ys = pileY(f.x);
        if (f.y > ys) { f.y = ys; f.set = true; f.vx = f.vy = 0; }
      }
    }

    /* ----- The midnight story ----- */

    function celebrate(i) {
      party.i = i;
      party.t = 0;
      chips.forEach(function (c) { c.classList.toggle('sg-on', +c.getAttribute('data-sg-city') === i); });
      [0.15, 0.7, 1.3].forEach(function (d) {
        queue.push({ at: t + d, fn: function () {
          var p = pins[i];
          if (p) burst(p.bx + rand(-0.15, 0.15) * re, p.top - rand(0.06, 0.18) * re, re * 0.32, true);
        } });
      });
    }
    function grandFinale() {                                    // the countdown reached midnight
      vel = 2.6;
      resumeAt = t + 3;
      wobbleT = 0;
      shake(1);
      for (var k = 0; k < 12; k++) {
        queue.push({ at: t + k * 0.3, fn: function () { burst(rand(W * 0.1, W * 0.9), rand(H * 0.08, H * 0.4), R * 0.6, false); } });
      }
    }

    /* ----- Update ----- */

    function update(dt) {
      t += dt;
      idle += dt;
      var i;
      if (focus >= 0) {
        rot += wrap(-CITIES[focus].l - rot) * Math.min(1, dt * 3.5);
        vel = 0;
      } else if (!drag) {
        if (t > resumeAt) vel += (AUTO - vel) * Math.min(1, dt * 0.9);
        else vel *= Math.exp(-dt * 1.5);
        rot += vel * dt;
      }
      for (i = 0; i < CITIES.length; i++) {                     // a city reaching the front strikes midnight
        var a = wrap(CITIES[i].l + rot);
        if (focus < 0 && prevA[i] < 0 && a >= 0 && a - prevA[i] < 1) celebrate(i);
        prevA[i] = a;
      }
      if (party.i >= 0 && (party.t += dt) > 3.2) party.i = -1;
      tilt = 0.36 + Math.sin(t * 0.25) * 0.035;
      for (i = queue.length - 1; i >= 0; i--) if (t >= queue[i].at) queue.splice(i, 1)[0].fn();
      wobbleT += dt;
      if (wobbleT > 0.35 && wobbleT - dt <= 0.35 && t < 2) shake(0.9);     // the opening shake
      if (idle > 18) { idle = 0; wobbleT = 0; shake(0.8); }
      if (energy > 0.03) { shake(Math.min(0.9, energy)); energy = 0; }
      snowInside(dt);
      for (i = 0; i < outside.length; i++) {
        var o = outside[i];
        o.y += o.vy * dt;
        o.x += (8 + Math.sin(t * o.w + o.p) * 10) * dt;
        if (o.y > H + 10) outside[i] = newOut(false);
        else if (o.x > W + 20) o.x = -20;
      }
      bokeh.forEach(function (b) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        var x0 = bokehX();
        if (b.y < -b.r) { b.y = H + b.r; b.x = rand(x0, W); }
        if (b.x < x0 - b.r) b.x = W + b.r; else if (b.x > W + b.r) b.x = x0 - b.r;
      });
      if (wide && (nextBg -= dt) <= 0) {
        burst(clamp(cx + rand(-1.7, 1.7) * R, W * 0.45, W - 30), rand(H * 0.08, Math.max(H * 0.1, cy - R * 1.05)), R * 0.55, false);
        nextBg = rand(4.5, 8);
      }
      for (i = 0; i < CAP; i++) {
        if (P.life[i] <= 0) continue;
        P.life[i] -= dt;
        var d = Math.exp(-P.drag[i] * dt);
        P.vx[i] *= d;
        P.vy[i] = P.vy[i] * d + P.grav[i] * dt;
        P.x[i] += P.vx[i] * dt;
        P.y[i] += P.vy[i] * dt;
      }
    }

    /* ----- Drawing ----- */

    function sprite(img, x, y, r, a) {
      ctx.globalAlpha = a;
      ctx.drawImage(img, x - r, y - r, r * 2, r * 2);
    }
    function project(c, s, l) {
      var a = l + rot, x = c * Math.sin(a), z0 = c * Math.cos(a);
      PX = ex + x * re;
      PY = ey - (s * cT - z0 * sT) * re;
      PZ = s * sT + z0 * cT;
    }

    function drawParticles(inner) {
      ctx.lineCap = 'round';
      for (var i = 0; i < CAP; i++) {
        if (P.life[i] <= 0 || P.inner[i] !== inner) continue;
        var fade = P.life[i] / P.max[i], col = P.color[i], sz = P.size[i];
        ctx.globalAlpha = fade * fade * (2 - fade);
        ctx.strokeStyle = COLORS[col];
        ctx.lineWidth = sz;
        ctx.beginPath();
        ctx.moveTo(P.x[i], P.y[i]);
        ctx.lineTo(P.x[i] - P.vx[i] * 0.05, P.y[i] - P.vy[i] * 0.05);
        ctx.stroke();
        ctx.drawImage(GLOWS[col], P.x[i] - sz * 3.2, P.y[i] - sz * 3.2, sz * 6.4, sz * 6.4);
      }
      ctx.globalAlpha = 1;
    }

    function drawEarth() {
      var i, k, j, d = dots, r = dotR, round = Q().round;
      cT = Math.cos(tilt);
      sT = Math.sin(tilt);
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = G.atmos;
      ctx.beginPath();
      ctx.arc(ex, ey, re * 1.22, 0, TAU);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = G.ocean;
      ctx.beginPath();
      ctx.arc(ex, ey, re, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(150,200,255,.14)';                // latitude and longitude lines
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (var lat = -60; lat <= 60; lat += 30) {
        var lc = Math.cos(lat * D2R), ls = Math.sin(lat * D2R), pen = false;
        for (j = 0; j <= 64; j++) {
          project(lc, ls, j / 64 * TAU);
          if (PZ > 0) { if (pen) ctx.lineTo(PX, PY); else ctx.moveTo(PX, PY); pen = true; } else pen = false;
        }
      }
      for (k = 0; k < 12; k++) {
        pen = false;
        for (j = 0; j <= 32; j++) {
          var la = (j / 32 - 0.5) * Math.PI;
          project(Math.cos(la), Math.sin(la), k * Math.PI / 6);
          if (PZ > 0) { if (pen) ctx.lineTo(PX, PY); else ctx.moveTo(PX, PY); pen = true; } else pen = false;
        }
      }
      ctx.stroke();
      var bands = [new Path2D(), new Path2D(), new Path2D(), new Path2D()], sparks = [];
      for (i = 0; i < d.n; i++) {                               // land as golden city lights
        project(d.c[i], d.s[i], d.l[i]);
        if (PZ <= 0.02) continue;
        var b = bands[PZ > 0.7 ? 3 : PZ > 0.45 ? 2 : PZ > 0.22 ? 1 : 0];
        if (round) { b.moveTo(PX + r, PY); b.arc(PX, PY, r, 0, TAU); } else b.rect(PX - r, PY - r, r * 2, r * 2);
        if (d.r[i] > 0.982 && PZ > 0.25) sparks.push(PX, PY, d.r[i]);
      }
      ctx.fillStyle = '#FFD98A';
      [0.28, 0.5, 0.72, 0.95].forEach(function (a, n) { ctx.globalAlpha = a; ctx.fill(bands[n]); });
      ctx.globalAlpha = 1;
      ctx.fillStyle = G.shade;
      ctx.beginPath();
      ctx.arc(ex, ey, re, 0, TAU);
      ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = G.spec;
      ctx.fill();
      for (i = 0; i < sparks.length; i += 3) {
        var tw = Math.pow(Math.max(0, Math.sin(t * 2.2 + sparks[i + 2] * 900)), 6);
        if (tw > 0.05) sprite(GLOWS[GOLD], sparks[i], sparks[i + 1], (2 + 3 * tw) * unit + 1, tw);
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      drawPins();
    }

    function pinLight(i) {
      if (i === focus || i === hoverPin) return 1;
      if (i === party.i) return smooth(party.t / 0.4) * (1 - smooth((party.t - 2.8) / 0.4));
      return 0;
    }
    function drawPins() {
      var list = [], i;
      for (i = 0; i < CITIES.length; i++) {
        var c = CITIES[i];
        project(c.c, c.s, c.l);
        var k = smooth((PZ - 0.08) / 0.32);
        pins[i] = null;
        if (k <= 0.01 || !sprites[i]) continue;
        var on = pinLight(i), sp = sprites[i], sc = (0.6 + 0.4 * PZ) * (1 + 0.22 * on), w = sp.w * sc, h = sp.h * sc;
        var bx = PX + c.nudge * re * PZ, by = PY - re * 0.05 * k;
        pins[i] = { x: PX, y: PY, z: PZ, k: k, on: on, bx: bx, by: by, w: w, h: h, top: by - h };
        list.push(i);
      }
      list.sort(function (a, b) { return pins[a].z - pins[b].z; });
      list.forEach(function (i) {
        var p = pins[i], sp = sprites[i], pad = sp.s.pad * (p.w / sp.w);
        ctx.globalCompositeOperation = 'lighter';
        sprite(GLOWS[GOLD], p.x, p.y, (3 + 5 * p.on) * unit + 2, p.k * 0.9);
        if (p.on > 0.01) sprite(WARM, p.bx, p.by - p.h * 0.45, Math.max(p.w, p.h) * 0.9, p.on * 0.7 * p.k);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = p.k;
        ctx.strokeStyle = 'rgba(255,214,120,.85)';
        ctx.lineWidth = Math.max(1, unit);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.bx, p.by);
        ctx.stroke();
        ctx.globalAlpha = p.k;
        ctx.drawImage(sp.s.img, p.bx - p.w / 2 - pad, p.by - p.h - pad, p.w + pad * 2, p.h + pad * 2);
        ctx.globalAlpha = 1;
      });
    }

    function drawFlakes(front) {
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        if ((f.d >= 0) !== front) continue;
        sprite(DOT, cx + f.x * R, cy + f.y * R, ((0.9 + f.s * 1.7) * unit + 0.5) * (f.set ? 0.8 : 1), front ? 0.92 : 0.55);
      }
      ctx.globalAlpha = 1;
    }

    function drawPill(x, y, txt, hot, a) {
      if (a <= 0.01) return;
      var fs = Math.round(clamp(10 + 3 * unit, 11, 15));
      ctx.font = '600 ' + fs + 'px Poppins, "Segoe UI", system-ui, sans-serif';
      var pw = ctx.measureText(txt).width + fs * 1.8, ph = fs * 2.2, px = clamp(x - pw / 2, 6, W - pw - 6), py = y - ph;
      ctx.globalAlpha = a;
      ctx.fillStyle = hot ? '#FFD45C' : 'rgba(6,18,48,.9)';
      rrect(ctx, px, py, pw, ph, ph / 2);
      ctx.fill();
      ctx.strokeStyle = hot ? '#FFF3C4' : 'rgba(255,214,120,.85)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = hot ? '#2A1A00' : '#FFE9A8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, px + pw / 2, py + ph / 2 + 0.5);
      ctx.globalAlpha = 1;
    }
    function drawLabels() {
      var i = focus >= 0 ? focus : hoverPin, p;
      if (i >= 0 && (p = pins[i])) {
        var chip = chipFor(i), name = chip && chip.getAttribute('data-sg-label') || LANDMARKS[i].city;
        drawPill(p.bx, p.top - 10 * unit - 4, 'Explore ' + name + '  →', true, p.k);
      } else if (party.i >= 0 && (p = pins[party.i])) {
        drawPill(p.bx, p.top - 10 * unit - 4 + (1 - pinLight(party.i)) * 6, '✦  Happy New Year, ' + LANDMARKS[party.i].city + '!', false, pinLight(party.i) * p.k);
      }
    }

    function draw() {
      if (!bg) return;
      var i;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(bg, 0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      bokeh.forEach(function (b) { sprite(BOKEH[b.c], b.x, b.y, b.r, b.a * (0.75 + 0.25 * Math.sin(t * 0.8 + b.p))); });
      drawParticles(0);
      ctx.globalCompositeOperation = 'source-over';
      for (i = 0; i < outside.length; i++) if (outside[i].z < 0.8) sprite(DOT, outside[i].x, outside[i].y, outside[i].r, 0.3 + outside[i].z * 0.45);

      var intro = isStill() ? 1 : easeOut(t / 1.1), foot = cy + R * 1.42;
      var wob = wobbleT < 2.2 ? Math.sin(wobbleT * 13) * Math.exp(-wobbleT * 2.4) * 0.055 : 0;
      ctx.save();
      ctx.translate(cx, foot + (1 - intro) * R * 0.12);
      ctx.rotate(wob);
      ctx.scale(0.92 + 0.08 * intro, 0.92 + 0.08 * intro);
      ctx.translate(-cx, -foot);
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.985, 0, TAU);
      ctx.clip();
      ctx.fillStyle = G.interior;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      drawFlakes(false);                                        // snow behind the Earth
      drawEarth();
      ctx.drawImage(pile.img, cx - pile.s / 2, cy - pile.s / 2, pile.s, pile.s);
      ctx.globalCompositeOperation = 'lighter';
      drawParticles(1);
      ctx.globalCompositeOperation = 'source-over';
      drawFlakes(true);
      ctx.restore();
      ctx.drawImage(glass.img, cx - glass.s / 2, cy - glass.s / 2, glass.s, glass.s);
      ctx.drawImage(base.img, cx - base.w / 2, cy + R * 0.8, base.w, base.h);
      ctx.globalCompositeOperation = 'lighter';
      lights.forEach(function (L, k) {
        var on = 0.5 + 0.5 * Math.sin(t * 3 - k * 0.9);
        sprite(GLOWS[[GOLD, RED, GREEN, WHITE][k % 4]], L[0], L[1], (4 + 3 * on) * unit + 1.5, 0.55 + 0.45 * on);
      });
      ctx.globalCompositeOperation = 'source-over';
      drawLabels();
      ctx.restore();

      for (i = 0; i < outside.length; i++) if (outside[i].z >= 0.8) sprite(DOT, outside[i].x, outside[i].y, outside[i].r * 2, 0.4);
      ctx.globalAlpha = 1;
    }

    // One finished picture for reduced motion and data saver.
    function stillFrame() {
      t = 4;
      rot = -CITIES[3].l + 0.25;
      party.i = -1;
      wobbleT = 99;
      nextBg = 99;
    }

    /* ----- Loop ----- */

    function frame(now) {
      raf = requestAnimationFrame(frame);
      var delta = now - last;
      if (delta < 14) return;
      last = now;
      var t0 = performance.now();
      update(Math.min(delta / 1000, 0.05));
      draw();
      work += performance.now() - t0;
      if (++frames === 90) {                                     // slow device: step down quality
        if (work / frames > 11 && quality > 0) { quality--; fit(); }
        work = 0;
        frames = 0;
      }
    }
    function play() {
      if (running || !bg || isStill() || !onScreen || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function pause() {
      running = false;
      cancelAnimationFrame(raf);
    }
    function refit() {
      clearTimeout(timer);
      timer = setTimeout(function () { if (fit()) play(); }, 120);
    }

    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(refit);
      ro.observe(stage);
      if (content) ro.observe(content);
      if (slot) ro.observe(slot);
    } else window.addEventListener('resize', refit);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[entries.length - 1].isIntersecting;
        if (onScreen) play(); else pause();
      }).observe(stage);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else play(); });
    if (motion.addEventListener) motion.addEventListener('change', function () { if (isStill()) { pause(); fit(); } else play(); });

    /* ----- Touch: spin, shake, and tap a landmark ----- */

    function local(e) {
      var b = stage.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    }
    function pinAt(p) {
      for (var i = CITIES.length - 1; i >= 0; i--) {
        var q = pins[i];
        if (q && q.k > 0.5 && Math.abs(p[0] - q.bx) < Math.max(q.w / 2, 14) && p[1] > q.top - 6 && p[1] < q.y + 8) return i;
      }
      return -1;
    }
    if (slot) {
      slot.addEventListener('pointerdown', function (e) {
        var p = local(e);
        drag = { x: p[0], y: p[1], moved: 0, last: performance.now() };
        idle = 0;
        try { slot.setPointerCapture(e.pointerId); } catch (err) { /* not needed */ }
      });
      slot.addEventListener('pointermove', function (e) {
        var p = local(e);
        if (drag) {
          var dx = p[0] - drag.x, dy = p[1] - drag.y, now = performance.now(), dt = Math.max(0.008, (now - drag.last) / 1000);
          drag.x = p[0];
          drag.y = p[1];
          drag.last = now;
          drag.moved += Math.abs(dx) + Math.abs(dy);
          rot += dx / re;
          vel = clamp(dx / re / dt, -5, 5);
          energy += (Math.abs(dx) + Math.abs(dy)) / R * 0.35;
          idle = 0;
          resumeAt = t + 2.5;
          if (drag.moved > 30) used();
          if (!running) draw();
        } else if (fine.matches) {
          var h = pinAt(p);
          if (h !== hoverPin) {
            hoverPin = h;
            slot.style.cursor = h >= 0 ? 'pointer' : '';
            if (!running) draw();
          }
        }
      });
      slot.addEventListener('pointerup', function (e) {
        if (!drag) return;
        var tap = drag.moved < 8, p = local(e);
        drag = null;
        if (!tap) return;
        var i = pinAt(p), chip = i >= 0 ? chipFor(i) : null;
        if (chip) { chip.click(); return; }                     // a landmark opens its destination link
        wobbleT = 0;
        idle = 0;
        shake(0.85);
        used();
        askMotion();
      });
      slot.addEventListener('pointercancel', function () { drag = null; });
      slot.addEventListener('pointerleave', function () {
        if (hoverPin >= 0) { hoverPin = -1; slot.style.cursor = ''; if (!running) draw(); }
      });
    }
    chips.forEach(function (a) {
      var i = +a.getAttribute('data-sg-city');
      var on = function () { focus = i; idle = 0; if (!running) { rot = -CITIES[i].l; draw(); } };
      var off = function () { if (focus === i) { focus = -1; resumeAt = t + 1.5; vel = 0; if (!running) draw(); } };
      a.addEventListener('pointerenter', on);
      a.addEventListener('pointerleave', off);
      a.addEventListener('focus', on);
      a.addEventListener('blur', off);
    });
    if (document.fonts && document.fonts.load) document.fonts.load('600 20px "SG Roman"').then(refit, function () {});

    // Shaking a phone swirls the snow. iOS asks permission, so it is requested
    // only after the visitor has tapped the globe.
    var asked = false, coarse = window.matchMedia('(pointer: coarse)');
    function used() { host.classList.add('sg--used'); }
    function onMotion(e) {
      var a = e.acceleration;
      if (!running || !a) return;
      var m = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
      if (m < 12) return;
      energy += Math.min(0.6, (m - 12) / 25);
      idle = 0;
      if (wobbleT > 1.2) wobbleT = 0;
      used();
    }
    function listenMotion() { window.addEventListener('devicemotion', onMotion); }
    function askMotion() {
      if (asked || !coarse.matches || !window.DeviceMotionEvent || typeof DeviceMotionEvent.requestPermission !== 'function') return;
      asked = true;
      DeviceMotionEvent.requestPermission().then(function (r) { if (r === 'granted') listenMotion(); }, function () {});
    }
    if (window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission !== 'function' && coarse.matches) listenMotion();

    fit();
    play();
    return { finale: function () { if (running) grandFinale(); } };
  }

  /* ---------- Year, countdown and New Year texts ---------- */

  // Until 15 January the banner celebrates the year that has just begun;
  // otherwise it counts down to the next one.
  function festiveInfo() {
    var now = new Date(), y = now.getFullYear(), celebrate = now.getMonth() === 0 && now.getDate() <= 15;
    var year = celebrate ? y : y + 1;
    return { year: year, target: new Date(year, 0, 1, 0, 0, 0).getTime(), celebrate: celebrate };
  }

  function setupTexts(host, info, getScene) {
    var each = function (sel, fn) { Array.prototype.forEach.call(host.querySelectorAll(sel), fn); };
    each('[data-sg-year]', function (el) { el.textContent = String(info.year); });
    var cells = {}, still = window.matchMedia('(prefers-reduced-motion: reduce)');
    each('[data-sg]', function (el) { cells[el.getAttribute('data-sg')] = el; });

    function celebrate() {
      host.classList.add('sg--celebrate');
      each('[data-sg-new]', function (el) { el.textContent = el.getAttribute('data-sg-new'); });
    }
    function pad(v) { return v < 10 ? '0' + v : String(v); }
    function tick() {
      var ms = info.target - Date.now();
      if (ms <= 0) {
        celebrate();
        var scene = getScene();
        if (scene) scene.finale();
        return;
      }
      var s = Math.floor(ms / 1000), vals = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
      Object.keys(vals).forEach(function (k) {
        var el = cells[k], txt = pad(vals[k]);
        if (!el || el.textContent === txt) return;
        el.textContent = txt;
        if (el.animate && !still.matches && !document.hidden) {
          el.animate([{ transform: 'translateY(-35%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
        }
      });
      setTimeout(tick, 1000 - (Date.now() % 1000) + 15);
    }
    if (info.celebrate) celebrate();
    else tick();
  }

  function init() {
    var host = document.getElementById('sg-holiday');
    if (!host) return;
    var info = festiveInfo(), scene = null;
    setupTexts(host, info, function () { return scene; });
    scene = start(host, info);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
