/* Holiday Season banner: "Follow the Midnight" (Christmas & New Year).
   Self-contained home page hero. No libraries. Add it after the section.

   The story: New Year's midnight travels around the world. One by one the
   Sydney Opera House, the Taj Mahal, the Burj Khalifa, the Eiffel Tower,
   Big Ben and the Statue of Liberty light up, fireworks burst above each
   city, a dotted flight route hops to the next one, and every loop ends with
   the new year written in fireworks. Santa's plane crosses now and then, a
   garland of lights hangs along the top, snow falls, and the skyline is
   mirrored in the harbour. Visitors can click or tap the sky to launch their
   own firework, and the scene tilts slightly with the mouse.

   Performance: the sky, the land and every landmark are painted once per
   resize; each frame only copies those pictures and draws the moving lights.
   It pauses off-screen and in hidden tabs, lowers its quality on slow
   devices, and shows one still picture for reduced motion or data saver.
   The countdown and texts work even where canvas is unavailable. */
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var COLORS = ['#FFD45C', '#FF4D5E', '#3EE08A', '#6FC8FF', '#FFF7E6', '#C9A2FF', '#FF9ED1', '#FF9A3C'];
  var GOLD = 0, RED = 1, GREEN = 2, BLUE = 3, WHITE = 4, PINK = 6;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(v) { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); }
  function easeOut(v) { v = clamp(v, 0, 1); return 1 - Math.pow(1 - v, 3); }
  function easeBack(v) { v = clamp(v, 0, 1) - 1; return 1 + 2.4 * v * v * v + 1.4 * v * v; }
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

  /* ---------- Small sprites ---------- */

  function flakeSprite() {
    var c = sheet(64, 64), x = c.getContext('2d');
    x.translate(32, 32);
    x.strokeStyle = '#F6FBFF';
    x.lineCap = 'round';
    x.lineWidth = 2.6;
    x.shadowColor = 'rgba(190,225,255,.95)';
    x.shadowBlur = 5;
    x.beginPath();
    for (var k = 0; k < 6; k++) {
      x.save();
      x.rotate(k / 6 * TAU);
      x.moveTo(0, 0); x.lineTo(0, -24);
      x.moveTo(0, -11); x.lineTo(-7, -18);
      x.moveTo(0, -11); x.lineTo(7, -18);
      x.moveTo(0, -18); x.lineTo(-4, -23);
      x.moveTo(0, -18); x.lineTo(4, -23);
      x.restore();
    }
    x.stroke();
    return c;
  }

  function glintSprite() {
    var c = sheet(64, 64), x = c.getContext('2d'), g;
    x.translate(32, 32);
    g = x.createRadialGradient(0, 0, 0, 0, 0, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.15, 'rgba(255,244,214,.6)');
    g.addColorStop(1, 'rgba(255,230,170,0)');
    x.fillStyle = g;
    x.fillRect(-32, -32, 64, 64);
    x.fillStyle = '#fff';
    x.beginPath();
    x.moveTo(0, -32); x.lineTo(2.4, 0); x.lineTo(0, 32); x.lineTo(-2.4, 0); x.closePath();
    x.moveTo(-32, 0); x.lineTo(0, 2.4); x.lineTo(32, 0); x.lineTo(0, -2.4); x.closePath();
    x.fill();
    return c;
  }

  // Glossy tree bauble; the hanging ring sits at (48, 4).
  function baubleSprite(hi, mid, lo) {
    var c = sheet(96, 112), x = c.getContext('2d'), g = x.createRadialGradient(34, 48, 3, 48, 64, 46);
    g.addColorStop(0, hi);
    g.addColorStop(0.42, mid);
    g.addColorStop(1, lo);
    x.fillStyle = g;
    x.beginPath();
    x.arc(48, 64, 44, 0, TAU);
    x.fill();
    x.strokeStyle = 'rgba(255,236,170,.85)';
    x.lineWidth = 3.4;
    x.lineCap = 'round';
    x.setLineDash([0.1, 7.5]);
    x.beginPath();
    x.ellipse(48, 64, 43, 11, 0, 0, Math.PI);
    x.stroke();
    x.setLineDash([]);
    x.fillStyle = 'rgba(255,255,255,.55)';
    x.beginPath();
    x.ellipse(31, 46, 6.5, 15, 0.7, 0, TAU);
    x.fill();
    var cg = x.createLinearGradient(37, 0, 59, 0);
    cg.addColorStop(0, '#9A6A12');
    cg.addColorStop(0.45, '#FFF0B0');
    cg.addColorStop(1, '#B8801C');
    x.fillStyle = cg;
    x.fillRect(38, 12, 20, 12);
    x.strokeStyle = '#E2A92C';
    x.lineWidth = 2.5;
    x.beginPath();
    x.arc(48, 8, 4.5, 0, TAU);
    x.stroke();
    return c;
  }

  function planeSprite() {
    var k = 4, c = sheet(150 * k, 56 * k), x = c.getContext('2d');
    x.scale(k, k);
    function shape(pts, fill) {
      x.fillStyle = fill;
      x.beginPath();
      pts.forEach(function (p, i) { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); });
      x.closePath();
      x.fill();
    }
    shape([[44, 18], [26, 3], [12, 3], [20, 25]], '#C8102E');            // tail fin
    shape([[28, 6], [12, 3], [15, 11], [36, 13]], '#FFD45C');            // gold fin stripe
    shape([[62, 28], [40, 14], [36, 14], [48, 29]], '#B9C7DE');          // far wing
    var body = x.createLinearGradient(0, 16, 0, 38);
    body.addColorStop(0, '#FFFFFF');
    body.addColorStop(0.55, '#EEF3FF');
    body.addColorStop(1, '#FFC98A');
    x.fillStyle = body;
    x.beginPath();
    x.moveTo(12, 23);
    x.bezierCurveTo(30, 18, 95, 16, 122, 18);
    x.bezierCurveTo(136, 20, 146, 25, 148, 29);
    x.bezierCurveTo(146, 34, 134, 37, 118, 37);
    x.lineTo(60, 37);
    x.bezierCurveTo(40, 36, 22, 30, 12, 23);
    x.fill();
    x.fillStyle = '#C8102E';
    x.beginPath();
    x.moveTo(30, 28);
    x.bezierCurveTo(60, 31, 110, 31, 146, 30);
    x.lineTo(145, 32);
    x.bezierCurveTo(110, 33.5, 60, 34, 36, 31);
    x.fill();
    x.fillStyle = '#138A52';
    x.fillRect(40, 33.2, 90, 0.9);
    x.fillStyle = '#FFD98A';
    for (var i = 0; i < 26; i++) {
      x.beginPath();
      x.arc(44 + i * 3.1, 23.8, 0.85, 0, TAU);
      x.fill();
    }
    shape([[132, 22.5], [140, 24.5], [143, 27], [133, 26.5]], '#0B1D4A');   // cockpit
    shape([[56, 31], [92, 31], [66, 54], [54, 54]], '#E3EAF6');          // near wing
    shape([[54, 54], [66, 54], [68, 52], [55, 52]], '#FFD45C');
    x.fillStyle = '#CBD6E8';
    x.beginPath();
    x.ellipse(78, 41, 10, 4, 0, 0, TAU);
    x.fill();
    x.fillStyle = '#0B1D4A';
    x.beginPath();
    x.ellipse(87.5, 41, 1.6, 3.6, 0, 0, TAU);
    x.fill();
    shape([[22, 27], [40, 27], [26, 37], [15, 37]], '#DCE5F3');          // tailplane
    return c;
  }

  // Santa waving from the plane, drawn in the plane's own frame (260 wide).
  function drawSanta(c, t, bubble) {
    var PW = 260, PH = 97;
    c.save();
    c.translate(PW * 0.02, -PH * 0.28);
    c.fillStyle = 'rgba(5,12,35,.28)';
    c.beginPath();
    c.ellipse(6, 12, 24, 5, 0, 0, TAU);
    c.fill();
    c.save();                                                  // waving arm
    c.translate(-7, 0);
    c.rotate(-0.22 + Math.sin(t * 8) * 0.52);
    c.strokeStyle = '#B7192C';
    c.lineWidth = 9;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, 4);
    c.lineTo(-8, -5);
    c.lineTo(-11, -16);
    c.stroke();
    c.fillStyle = '#FFF7E8';
    c.beginPath();
    c.arc(-11, -19, 5.2, 0, TAU);
    c.fill();
    c.restore();
    c.fillStyle = '#8D1526';
    c.beginPath();
    c.ellipse(7, 5, 18, 14, -0.08, 0, TAU);
    c.fill();
    var coat = c.createLinearGradient(-7, -4, 17, 15);
    coat.addColorStop(0, '#F0444B');
    coat.addColorStop(0.55, '#C91832');
    coat.addColorStop(1, '#8D1526');
    c.fillStyle = coat;
    c.beginPath();
    c.ellipse(7, 4, 15, 13, -0.08, 0, TAU);
    c.fill();
    c.fillStyle = '#FFF7E8';
    c.fillRect(4, -7, 5, 23);
    c.fillStyle = '#E8B54A';
    c.fillRect(2, 5, 10, 4);
    c.fillStyle = '#FFF3D6';
    c.beginPath();
    c.ellipse(7, -14, 11, 12, 0, 0, TAU);
    c.fill();
    c.fillStyle = '#E9AE86';
    c.beginPath();
    c.ellipse(7, -17, 8, 8, 0, 0, TAU);
    c.fill();
    c.fillStyle = '#FFF';                                      // beard
    c.beginPath();
    c.moveTo(0, -16);
    c.quadraticCurveTo(-1, -8, 2, -5);
    c.quadraticCurveTo(3, -1, 7, 0);
    c.quadraticCurveTo(12, -2, 14, -8);
    c.lineTo(14, -16);
    c.closePath();
    c.fill();
    c.beginPath();                                             // hat brim
    c.moveTo(-2, -20);
    c.quadraticCurveTo(-3, -33, 8, -31);
    c.quadraticCurveTo(20, -31, 18, -19);
    c.closePath();
    c.fill();
    c.fillStyle = '#D51D35';
    c.beginPath();
    c.moveTo(-3, -21);
    c.quadraticCurveTo(-1, -32, 9, -33);
    c.quadraticCurveTo(18, -32, 17, -25);
    c.lineTo(7, -21);
    c.closePath();
    c.fill();
    c.fillStyle = '#FFF';
    c.beginPath();
    c.arc(18, -27, 4, 0, TAU);
    c.fill();
    c.fillStyle = '#6C2A1D';
    c.beginPath();
    c.arc(10, -18, 1, 0, TAU);
    c.fill();
    c.fillStyle = '#D77C6C';
    c.beginPath();
    c.arc(15, -14, 1.8, 0, TAU);
    c.fill();
    c.restore();
    if (!bubble) return;
    var bx = PW * 0.22, by = -PH * 0.8;
    c.save();
    c.fillStyle = 'rgba(8,24,58,.92)';
    c.strokeStyle = '#FFE5A0';
    c.lineWidth = 1.5;
    rrect(c, bx, by, 132, 36, 10);
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(bx + 15, by + 34);
    c.lineTo(bx + 9, by + 43);
    c.lineTo(bx + 28, by + 35);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = '#FFF2C9';
    c.font = 'bold 18px Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('Ho ho ho!', bx + 66, by + 18);
    c.restore();
  }

  // A soft curtain of northern light, built once from thin vertical strokes.
  function auroraSprite(seed, low, high) {
    var w = 1200, h = 360, c = sheet(w, h), x = c.getContext('2d'), r = seeded(seed);
    var p1 = r() * TAU, p2 = r() * TAU, p3 = r() * TAU;
    for (var i = 0; i < w; i += 2) {
      var u = i / w, edge = Math.sin(u * Math.PI);
      var base = h * 0.74 + Math.sin(u * 7 + p1) * 34 + Math.sin(u * 19 + p2) * 12;
      var tall = 120 + Math.sin(u * 11 + p3) * 60 + Math.sin(u * 29 + p1) * 20;
      var a = edge * (0.4 + 0.6 * Math.pow(Math.sin(u * 13 + p2) * 0.5 + 0.5, 2));
      var g = x.createLinearGradient(0, base, 0, base - tall);
      g.addColorStop(0, 'rgba(' + low + ',0)');
      g.addColorStop(0.08, 'rgba(' + low + ',' + (0.55 * a).toFixed(3) + ')');
      g.addColorStop(0.45, 'rgba(' + low + ',' + (0.2 * a).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + high + ',0)');
      x.fillStyle = g;
      x.fillRect(i, base - tall, 2, tall + 6);
    }
    return c;
  }

  function flame(c, x, y, h, sway) {
    var w = h * 0.36;
    c.fillStyle = '#FF9A1F';
    c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(x - w * 1.25, y - h * 0.28, x - w * 0.3 + sway, y - h * 0.7, x + sway * 1.5, y - h);
    c.bezierCurveTo(x + w * 0.3 + sway, y - h * 0.7, x + w * 1.25, y - h * 0.28, x, y);
    c.fill();
    c.fillStyle = '#FFF0B0';
    c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(x - w * 0.6, y - h * 0.18, x - w * 0.12, y - h * 0.44, x + sway, y - h * 0.62);
    c.bezierCurveTo(x + w * 0.12, y - h * 0.44, x + w * 0.6, y - h * 0.18, x, y);
    c.fill();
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

  /* ---------- Snowy land ---------- */

  function pine(x, cx, base, h, color, snow) {
    for (var i = 0; i < 3; i++) {
      var tb = base - i * h * 0.26, tt = tb - h * 0.5, hw = h * (0.3 - i * 0.07);
      x.fillStyle = color;
      x.beginPath();
      x.moveTo(cx, tt); x.lineTo(cx + hw, tb); x.lineTo(cx - hw, tb);
      x.closePath();
      x.fill();
      if (snow) {
        x.fillStyle = snow;
        x.beginPath();
        x.moveTo(cx, tt); x.lineTo(cx + hw * 0.34, tt + h * 0.16); x.lineTo(cx - hw * 0.34, tt + h * 0.16);
        x.closePath();
        x.fill();
      }
    }
  }

  function chalet(x, cx, base, w, h, WARM) {
    var roof = w * 0.46;
    x.fillStyle = '#1C3668';
    x.fillRect(cx - w / 2, base - h, w, h);
    x.fillStyle = 'rgba(0,0,0,.22)';
    x.fillRect(cx + w * 0.08, base - h, w * 0.42, h);
    x.fillStyle = '#152B55';
    x.fillRect(cx + w * 0.18, base - h - roof * 0.9, w * 0.12, roof * 0.7);
    x.fillStyle = '#E6F0FF';
    x.beginPath();
    x.moveTo(cx - w / 2 - 5, base - h + 3); x.lineTo(cx, base - h - roof); x.lineTo(cx + w / 2 + 5, base - h + 3);
    x.closePath();
    x.fill();
    x.fillStyle = '#AFC4E8';
    x.beginPath();
    x.moveTo(cx, base - h - roof); x.lineTo(cx + w / 2 + 5, base - h + 3); x.lineTo(cx + 3, base - h + 3);
    x.closePath();
    x.fill();
    [-0.22, 0.22].forEach(function (f) {
      var wx = cx + w * f, wy = base - h * 0.55, s = Math.max(4, w * 0.11);
      x.globalAlpha = 0.6;
      x.drawImage(WARM, wx - s * 2.4, wy - s * 2.4, s * 4.8, s * 4.8);
      x.globalAlpha = 1;
      x.fillStyle = '#FFCB66';
      x.fillRect(wx - s / 2, wy - s / 2, s, s);
      x.fillStyle = '#1C3668';
      x.fillRect(wx - 0.5, wy - s / 2, 1, s);
    });
  }

  /* ---------- Banner ---------- */

  var QUALITY = [
    { dpr: 1, slice: 6, snow: 0.5, cap: 700 },
    { dpr: 1.5, slice: 3, snow: 0.75, cap: 1100 },
    { dpr: 2, slice: 2, snow: 1, cap: 1600 }
  ];
  var CITY_T = 3.2, FINALE_T = 5.6, DIM_T = 1.6;

  function start(host, festive) {
    var stage = host.querySelector('.hb-stage') || host;
    var canvas = host.querySelector('.hb-canvas'), ctx = canvas && canvas.getContext && canvas.getContext('2d');
    if (!ctx) return null;
    var content = host.querySelector('.hb-content');

    var GLOWS = COLORS.map(glowSprite);
    var WARM = radialSprite(128, [[0, 'rgba(255,205,110,.9)'], [0.3, 'rgba(255,165,60,.34)'], [1, 'rgba(255,170,70,0)']]);
    var COOL = radialSprite(128, [[0, 'rgba(230,242,255,.85)'], [0.3, 'rgba(160,205,255,.26)'], [1, 'rgba(140,180,255,0)']]);
    var DOT = radialSprite(32, [[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(240,248,255,.85)'], [1, 'rgba(220,235,255,0)']]);
    var BOKEH = radialSprite(64, [[0, 'rgba(255,255,255,.5)'], [0.55, 'rgba(235,245,255,.3)'], [0.82, 'rgba(225,238,255,.08)'], [1, 'rgba(220,235,255,0)']]);
    var FLAKE = flakeSprite(), GLINT = glintSprite(), PLANE = planeSprite();
    var BAUBLES = [baubleSprite('#FF9A9A', '#E3263B', '#6A0818'), baubleSprite('#FFF3B8', '#E2A92C', '#7A4E08'), baubleSprite('#8CF5C4', '#18A46C', '#03321F')];

    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    var saver = !!(navigator.connection && navigator.connection.saveData);
    var lowPower = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
    var quality = lowPower ? 1 : 2;

    var W = 0, H = 0, dpr = 1, wide = true, unit = 1, horizon = 0, x0 = 0, x1 = 0, maxH = 0, R = 200, M = 16;
    var cr = { l: 0, r: 0, t: 0, b: 0 };
    var marks = [], sky = null, land = null, quay = null, rb = null, rctx = null, waterGrad = null;
    var garland = null, baubles = [], snow = [], glints = [], dust = [], rockets = [], flashes = [], crackles = [], queue = [];
    var textFx = null, shoot = null, nextShoot = 4, nextAmbient = 3, t = 0;
    var plane = { on: false, x: 0, wait: 2.5, spawn: 0 }, PW = 180, PH = 67;
    var ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    var n = LANDMARKS.length;
    var lit = new Float32Array(n), litTo = new Float32Array(n), label = new Float32Array(n).fill(-1);
    var hov = new Float32Array(n), shown = new Float32Array(n), hover = -1, lastCheer = 0;
    var skyFlash = 0, flashCol = GOLD, trail = { x: -99, y: -99 };
    var AURORA = [auroraSprite(3, '110,255,190', '120,140,255'), auroraSprite(9, '90,220,255', '210,120,255')];
    var spots = Array.prototype.slice.call(host.querySelectorAll('[data-hb-spot]'));
    var route = new Float32Array(n), routeA = new Float32Array(n);
    var seq = { phase: 'wait', i: -1, time: 0, wait: 1.1 };
    var CAPMAX = 1600, cap = QUALITY[quality].cap, head = 0;
    var P = { x: new Float32Array(CAPMAX), y: new Float32Array(CAPMAX), vx: new Float32Array(CAPMAX), vy: new Float32Array(CAPMAX), life: new Float32Array(CAPMAX), max: new Float32Array(CAPMAX), size: new Float32Array(CAPMAX), drag: new Float32Array(CAPMAX), grav: new Float32Array(CAPMAX), color: new Uint8Array(CAPMAX) };
    var raf = 0, running = false, last = 0, onScreen = true, timer = 0, lastTap = 0, work = 0, frames = 0;

    function Q() { return QUALITY[quality]; }
    function isStill() { return motion.matches || saver; }

    /* ----- Layout and painted layers ----- */

    function fit() {
      var b = stage.getBoundingClientRect();
      if (!b.width || !b.height) return false;
      var wasWide = wide, first = !sky;
      W = b.width;
      H = b.height;
      dpr = Math.min(window.devicePixelRatio || 1, Q().dpr);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      wide = W >= 1000;
      cap = Q().cap;
      head %= cap;
      var c = content ? content.getBoundingClientRect() : b;
      cr = { l: c.left - b.left, r: c.right - b.left, t: c.top - b.top, b: c.bottom - b.top };
      if (wide) {
        unit = clamp(H / 850, 0.62, 1.15);
        horizon = Math.round(H * 0.86);
        x0 = Math.max(cr.r + W * 0.03, W * 0.4);
        x1 = W - W * 0.025;
        maxH = Math.min(horizon - H * 0.2, H * 0.6);
      } else {
        unit = clamp(W / 760, 0.45, 1);
        horizon = Math.round(H - clamp(H * 0.07, 26, 56));
        x0 = W * 0.03;
        x1 = W * 0.97;
        maxH = clamp(horizon - cr.b - 10, 70, H * 0.42);
      }
      R = (wide ? 230 : 250) * unit;
      PW = wide ? clamp(W * 0.085, 120, 210) : clamp(W * 0.2, 80, 130);
      PH = PW * 56 / 150;
      layoutMarks();
      placeSpots();
      paintSky();
      paintLand();
      paintQuay();
      makeGarland();
      makeReflection();
      if (first || wasWide !== wide) seedSnow();
      if (isStill()) stillFrame();
      draw();
      return true;
    }

    function layoutMarks() {
      var span = x1 - x0, gap = clamp(span * 0.012, 4, 20), sum = 0;
      LANDMARKS.forEach(function (d) { sum += d.rel * d.aspect; });
      var mh = Math.max(20, Math.min(maxH, (span - gap * (n - 1)) / sum));
      gap = Math.min((span - sum * mh) / (n - 1), gap * 4);
      var x = x0 + (span - sum * mh - gap * (n - 1)) / 2;
      marks = LANDMARKS.map(function (d) {
        var h = d.rel * mh, w = h * d.aspect, m = { def: d, w: w, h: h, left: x, cx: x + w / 2, base: horizon, top: horizon - h };
        x += w + gap;
        m.dark = landmarkSprite(d, w, h, dpr, false);
        m.lit = landmarkSprite(d, w, h, dpr, true);
        return m;
      });
      // Points inside the Eiffel Tower for its famous sparkle
      var e = marks[3], img = e.dark.img, data = img.getContext('2d').getImageData(0, 0, img.width, img.height).data, r = seeded(4);
      e.sparks = [];
      for (var k = 0; k < 900 && e.sparks.length < 46; k++) {
        var px = Math.floor(r() * img.width), py = Math.floor(r() * img.height);
        if (data[(py * img.width + px) * 4 + 3] > 200) e.sparks.push([px / dpr - e.dark.pad, py / dpr - e.dark.pad - e.h, r() * TAU]);
      }
    }

    // Each landmark is a real link: an invisible box over it, taken from the HTML.
    function placeSpots() {
      spots.forEach(function (a) {
        var m = marks[+a.getAttribute('data-hb-spot')];
        if (!m) { a.style.display = 'none'; return; }
        m.spotText = (a.textContent || '').trim() || m.def.city;
        var w = Math.max(m.w + 12, 44), h = m.h + 16;
        a.style.cssText = 'left:' + (m.cx - w / 2).toFixed(1) + 'px;top:' + (m.top - 14).toFixed(1) + 'px;width:' + w.toFixed(1) + 'px;height:' + h.toFixed(1) + 'px';
      });
    }
    function setHover(i) {
      if (hover === i) return;
      hover = i;
      if (i >= 0 && running && performance.now() - lastCheer > 500) {
        lastCheer = performance.now();
        var m = marks[i];
        launch(m.cx, cityBurstY(m), m.base - m.h * 0.6, 1);
      }
      if (!running) draw();
    }

    function paintSky() {
      var sd = Math.min(dpr, 1.5), c = sheet((W + M * 2) * sd, (H + M * 2) * sd), x = c.getContext('2d'), r = seeded(8), i, g;
      x.scale(sd, sd);
      x.translate(M, M);
      g = x.createLinearGradient(0, -M, 0, H + M);
      g.addColorStop(0, '#020722');
      g.addColorStop(0.36, '#071A4C');
      g.addColorStop(0.7, '#123C8E');
      g.addColorStop(horizon / H, '#2E5EB6');
      g.addColorStop(1, '#0B2459');
      x.fillStyle = g;
      x.fillRect(-M, -M, W + M * 2, H + M * 2);
      // Festive colour in the sky: a rose glow and a teal glow
      [[wide ? x0 + (x1 - x0) * 0.7 : W * 0.75, H * 0.3, 'rgba(190,70,190,.2)'], [wide ? x0 + (x1 - x0) * 0.2 : W * 0.2, H * 0.2, 'rgba(30,170,210,.14)']].forEach(function (n) {
        var rg = x.createRadialGradient(n[0], n[1], 0, n[0], n[1], Math.max(W, H) * 0.42);
        rg.addColorStop(0, n[2]);
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = rg;
        x.fillRect(-M, -M, W + M * 2, H + M * 2);
      });
      var stars = Math.min(520, Math.round(W * horizon / 2400));
      for (i = 0; i < stars; i++) {
        var sx = r() * W, sy = Math.pow(r(), 1.4) * horizon * 0.9, big = r() < 0.05;
        x.fillStyle = ['rgba(255,255,255,', 'rgba(200,225,255,', 'rgba(255,236,200,'][Math.floor(r() * 3)] + (0.25 + r() * 0.6).toFixed(2) + ')';
        x.beginPath();
        x.arc(sx, sy, big ? 1.7 : 0.45 + r() * 1, 0, TAU);
        x.fill();
      }
      // Faraway snowy mountains along the horizon
      var peaks = [], px;
      for (px = -M; px <= W + M; px += 6) {
        peaks.push([px, horizon - H * (0.05 + 0.05 * Math.abs(Math.sin(px * 0.006 + 1)) + 0.03 * Math.abs(Math.sin(px * 0.017 + 2)))]);
      }
      x.fillStyle = 'rgba(32,70,150,.55)';
      x.beginPath();
      x.moveTo(-M, horizon);
      peaks.forEach(function (p) { x.lineTo(p[0], p[1]); });
      x.lineTo(W + M, horizon);
      x.closePath();
      x.fill();
      x.strokeStyle = 'rgba(210,228,255,.28)';
      x.lineWidth = 1.5;
      x.beginPath();
      peaks.forEach(function (p, k) { if (k) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); });
      x.stroke();
      // City glow along the horizon
      x.save();
      x.translate(wide ? (x0 + x1) / 2 : W / 2, horizon);
      x.scale(1, 0.32);
      g = x.createRadialGradient(0, 0, 0, 0, 0, (x1 - x0) * 0.7);
      g.addColorStop(0, 'rgba(255,196,120,.42)');
      g.addColorStop(1, 'rgba(255,170,90,0)');
      x.fillStyle = g;
      x.fillRect(-W, -H * 3, W * 2, H * 6);
      x.restore();
      // Moon
      var mx = wide ? x0 + (x1 - x0) * 0.14 : W - 40, my = wide ? H * 0.2 : 74, mr = wide ? clamp(H * 0.045, 22, 40) : 20;
      x.globalAlpha = 0.85;
      x.drawImage(COOL, mx - mr * 5, my - mr * 5, mr * 10, mr * 10);
      x.globalAlpha = 1;
      g = x.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, mr * 0.1, mx, my, mr);
      g.addColorStop(0, '#FFFEF6');
      g.addColorStop(0.75, '#F6F0D6');
      g.addColorStop(1, '#E3D9B4');
      x.fillStyle = g;
      x.beginPath();
      x.arc(mx, my, mr, 0, TAU);
      x.fill();
      x.fillStyle = 'rgba(150,140,110,.13)';
      [[-0.3, -0.2, 0.22], [0.25, 0.15, 0.16], [-0.05, 0.4, 0.12], [0.35, -0.35, 0.1]].forEach(function (k) {
        x.beginPath();
        x.arc(mx + k[0] * mr, my + k[1] * mr, k[2] * mr, 0, TAU);
        x.fill();
      });
      sky = c;
      glints = [];
      for (i = 0; i < (wide ? 26 : 14); i++) glints.push({ x: rand(wide ? x0 : 0, W), y: rand(10, horizon * 0.6), s: rand(7, 17), p: rand(0, TAU), w: rand(0.5, 1.2) });
    }

    function paintLand() {
      var c = sheet((W + M * 2) * dpr, (horizon + 4) * dpr), x = c.getContext('2d'), r = seeded(21), i, px;
      x.scale(dpr, dpr);
      x.translate(M, 0);
      var end = wide ? x0 + (x1 - x0) * 0.06 : 0;
      if (wide) {                                              // snowy hills under the story
        [[0.13, 0.05, '#163470', '#0D2250'], [0.08, 0.035, '#0F2858', '#091B42']].forEach(function (L, layer) {
          var top = function (q) {
            var u = (q + M) / (end + M);
            return horizon - H * (L[0] * (0.55 + 0.45 * Math.sin(u * 2.6 + layer * 1.7)) + 0.012 * Math.sin(q * 0.03)) * (1 - smooth((u - 0.7) / 0.3));
          };
          var g = x.createLinearGradient(0, horizon - H * L[0], 0, horizon);
          g.addColorStop(0, L[2]);
          g.addColorStop(1, L[3]);
          x.fillStyle = g;
          x.beginPath();
          x.moveTo(-M, horizon);
          for (px = -M; px <= end; px += 6) x.lineTo(px, top(px));
          x.lineTo(end, horizon);
          x.closePath();
          x.fill();
          x.strokeStyle = 'rgba(225,238,255,' + (layer ? 0.75 : 0.4) + ')';
          x.lineWidth = layer ? 2.4 : 1.6;
          x.beginPath();
          for (px = -M; px <= end; px += 6) { if (px > -M) x.lineTo(px, top(px)); else x.moveTo(px, top(px)); }
          x.stroke();
          for (i = 0; i < (layer ? 16 : 26); i++) {
            px = -M + r() * (end + M);
            var ph = (layer ? 30 : 18) * unit * (0.7 + r() * 0.6);
            pine(x, px, top(px) + 4, ph, layer ? '#0A1E46' : '#17346C', layer ? '#DCE8FA' : 'rgba(220,235,255,.55)');
          }
          if (layer === 0) {
            [0.18, 0.46, 0.7].forEach(function (f) {
              var hx = -M + f * (end + M);
              chalet(x, hx, top(hx) + 6, 38 * unit, 28 * unit, WARM);
            });
          }
        });
      }
      // Little pines in the gaps between landmarks
      marks.forEach(function (m, k) {
        var next = marks[k + 1];
        var gx = next ? (m.left + m.w + next.left) / 2 : m.left + m.w + 14;
        if (!next && gx > W - 6) return;
        pine(x, gx, horizon + 2, clamp(maxH * 0.11, 12, 40), '#0C214C', 'rgba(220,235,255,.6)');
      });
      // Snow bank along the shore
      x.fillStyle = '#C9D9F2';
      x.beginPath();
      x.moveTo(-M, horizon + 1);
      for (px = -M; px <= W + M; px += 10) x.lineTo(px, horizon - 2 - Math.abs(Math.sin(px * 0.05)) * 3);
      x.lineTo(W + M, horizon + 1);
      x.closePath();
      x.fill();
      marks.forEach(function (m) { x.drawImage(m.dark.img, m.left - m.dark.pad, m.base - m.h - m.dark.pad, m.w + m.dark.pad * 2, m.h + m.dark.pad * 2); });
      land = c;
    }

    function paintQuay() {
      var c = sheet((W + M * 2) * dpr, 10 * dpr), x = c.getContext('2d');
      x.scale(dpr, dpr);
      var g = x.createLinearGradient(0, 2, 0, 9);
      g.addColorStop(0, '#0C1A3E');
      g.addColorStop(1, 'rgba(12,26,62,0)');
      x.fillStyle = g;
      x.fillRect(0, 3, W + M * 2, 7);
      x.fillStyle = '#EAF2FF';
      x.fillRect(0, 2, W + M * 2, 1.4);
      for (var px = 6, k = 0; px < W + M * 2; px += 15, k++) {
        x.globalAlpha = 0.5;
        x.drawImage(k % 3 ? WARM : COOL, px - 6, -2, 12, 12);
        x.globalAlpha = 1;
        x.fillStyle = k % 3 ? '#FFD98A' : '#E8F2FF';
        x.beginPath();
        x.arc(px, 4, 1.3, 0, TAU);
        x.fill();
      }
      quay = c;
      waterGrad = ctx.createLinearGradient(0, horizon, 0, H);
      waterGrad.addColorStop(0, 'rgba(6,22,62,.22)');
      waterGrad.addColorStop(1, 'rgba(2,9,30,.86)');
    }

    function makeGarland() {
      var sw0 = wide ? 250 : 170, count = Math.max(3, Math.round(W / sw0)), sw = (W + 40) / count;
      var sag = wide ? clamp(H * 0.05, 22, 42) : clamp(W * 0.05, 14, 26), y0 = -5, path = [], bulbs = [], lows = [], k, j, u;
      for (k = 0; k < count; k++) {
        var ax = -20 + k * sw;
        for (j = k ? 1 : 0; j <= 20; j++) { u = j / 20; path.push(ax + sw * u, y0 + sag * 4 * u * (1 - u)); }
        var nb = Math.max(4, Math.round(sw / (wide ? 34 : 28)));
        for (j = 0; j < nb; j++) {
          u = (j + 0.5) / nb;
          bulbs.push({ x: ax + sw * u, y: y0 + sag * 4 * u * (1 - u) + 3, c: [GOLD, RED, GREEN, BLUE, WHITE][bulbs.length % 5], p: bulbs.length * 0.7 });
        }
        lows.push([ax + sw / 2, y0 + sag]);
      }
      garland = { path: path, bulbs: bulbs };
      baubles = [];
      if (wide) {
        lows.filter(function (l) { return l[0] > x0 + 40 && l[0] < W - 60; }).slice(-3).forEach(function (l, i) {
          baubles.push({ x: l[0], y: l[1], len: [40, 18, 54][i] * unit, r: clamp(H * 0.024, 12, 22), img: BAUBLES[i % 3], p: rand(0, TAU) });
        });
      }
    }

    function makeReflection() {
      var hy = Math.round(horizon * dpr);
      rb = sheet(Math.ceil(canvas.width / 2), Math.ceil((canvas.height - hy) / 2));
      rctx = rb.getContext('2d');
    }

    function seedSnow() {
      var count = Math.round((wide ? 170 : 100) * Q().snow);
      snow = [];
      for (var i = 0; i < count; i++) snow.push(newFlake(true));
    }
    function newFlake(any) {
      var z = Math.pow(Math.random(), 1.6);
      return { x: rand(-30, W + 30), y: any ? rand(-20, H) : rand(-40, -10), z: z, r: 1.1 + z * 3.4, s: 7 + z * 13, vy: 16 + z * 50, w: rand(0.4, 1.1), p: rand(0, TAU), rot: rand(0, TAU), spin: rand(-0.8, 0.8), kind: z > 0.8 ? 2 : z > 0.5 ? 1 : 0 };
    }

    /* ----- Fireworks ----- */

    function spawn(x, y, vx, vy, life, size, color, drag, grav) {
      var k = head;
      head = (head + 1) % cap;
      P.x[k] = x; P.y[k] = y; P.vx[k] = vx; P.vy[k] = vy;
      P.life[k] = P.max[k] = life; P.size[k] = size; P.color[k] = color;
      P.drag[k] = drag; P.grav[k] = grav;
    }
    function burst(x, y, k) {
      var reach = R * (k || 1) * rand(0.85, 1.1), count = clamp(Math.round(cap / 11), 60, 140), kind = Math.random(), i, a, s;
      var c1 = Math.floor(rand(0, COLORS.length)), c2 = Math.random() < 0.5 ? WHITE : GOLD;
      flashes.push({ x: x, y: y, life: 0.32, color: c1, r: reach * 1.25 });
      skyFlash = Math.min(0.55, skyFlash + 0.25);
      flashCol = c1;
      if (kind < 0.18) {                                        // willow: long gold fall
        for (i = 0; i < count; i++) {
          a = rand(0, TAU); s = Math.sqrt(Math.random()) * reach * 0.7;
          spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, rand(1.8, 3), 1.5, GOLD, 1.6, 52 * unit);
        }
      } else if (kind < 0.36) {                                 // double ring
        for (i = 0; i < count; i++) {
          a = i / count * TAU; s = (i % 2 ? 1 : 0.55) * reach;
          spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, rand(1, 1.45), 1.9, i % 2 ? c1 : c2, 2, 26 * unit);
        }
      } else if (kind < 0.5) {                                  // five-point star
        var rot = rand(-0.3, 0.3) - Math.PI / 2;
        for (i = 0; i < count; i++) {
          var u = i / count * 10, seg = Math.floor(u), f = u - seg;
          var r0 = seg % 2 ? 0.42 : 1, r1 = seg % 2 ? 1 : 0.42, a0 = rot + seg / 10 * TAU, a1 = rot + (seg + 1) / 10 * TAU;
          spawn(x, y, (Math.cos(a0) * r0 * (1 - f) + Math.cos(a1) * r1 * f) * reach * 0.95, (Math.sin(a0) * r0 * (1 - f) + Math.sin(a1) * r1 * f) * reach * 0.95, rand(1.1, 1.4), 2, i % 4 ? c1 : GOLD, 2, 14 * unit);
        }
      } else if (kind < 0.6) {                                  // heart
        for (i = 0; i < count; i++) {
          a = i / count * TAU;
          var hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
          spawn(x, y, hx / 17 * reach * 0.9, hy / 17 * reach * 0.9, rand(1.1, 1.4), 2, i % 5 ? (Math.random() < 0.5 ? RED : PINK) : WHITE, 2, 12 * unit);
        }
      } else {                                                  // peony, some with a glitter finish
        for (i = 0; i < count; i++) {
          a = rand(0, TAU); s = Math.pow(Math.random(), 0.42) * reach;
          spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, rand(1, 1.6), 2, i % 5 ? c1 : c2, 1.9, 30 * unit);
        }
        if (kind > 0.8) crackles.push({ x: x, y: y, wait: 0.75, r: reach * 0.5 });
      }
    }
    function launch(x, y, from, k) {
      var y0 = from || horizon;
      rockets.push({ x: x, y: y0, y1: y, vy: -Math.max(260, (y0 - y) / 0.85), vx: rand(-14, 14), k: k || 1 });
    }
    function skyTop() { return wide ? H * 0.1 : Math.max(24, cr.b - 30); }
    function cityBurstY(m) { return Math.max(skyTop(), m.top - rand(40, 130) * unit); }

    function sampleText(str, fs) {
      var cw = Math.ceil(fs * str.length * 0.9 + 20), ch = Math.ceil(fs * 1.4), c = sheet(cw, ch), x = c.getContext('2d'), pts = [];
      x.fillStyle = '#fff';
      x.font = '600 ' + fs + 'px "HB Roman", Georgia, serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(str, cw / 2, ch / 2);
      var data = x.getImageData(0, 0, cw, ch).data, step = Math.max(2, Math.round(fs / 22));
      for (var y = 0; y < ch; y += step) {
        for (var xx = 0; xx < cw; xx += step) {
          if (data[(y * cw + xx) * 4 + 3] > 140) pts.push({ x: xx - cw / 2, y: y - ch / 2, c: Math.random() < 0.3 ? WHITE : GOLD, p: rand(0, TAU) });
        }
      }
      while (pts.length > 560) pts.splice(Math.floor(Math.random() * pts.length), 1);
      return pts;
    }
    function startTextFx() {
      var fs = wide ? Math.min(H * 0.2, (x1 - x0) * 0.24) : Math.min(W * 0.2, maxH * 0.55);
      var cx = wide ? (x0 + x1) / 2 : W / 2, cy = wide ? Math.max(H * 0.27, fs * 0.7 + H * 0.08) : horizon - maxH * 0.6;
      textFx = { t: 0, cx: cx, cy: cy, pts: sampleText(String(festive.year), Math.round(fs)) };
    }

    /* ----- The midnight sequence ----- */

    function enterCity(i) {
      var m = marks[i];
      seq.phase = 'city';
      seq.i = i;
      seq.time = 0;
      litTo[i] = 1;
      label[i] = 0;
      [0.1, 0.65, 1.25].forEach(function (d, k) {
        queue.push({ at: t + d, x: m.cx + rand(-0.4, 0.4) * Math.max(m.w, 60 * unit), y: cityBurstY(m), from: m.base - m.h * (k === 1 ? 0.95 : 0.4), k: k === 1 ? 1.1 : 0.85 });
      });
    }
    function enterFinale() {
      seq.phase = 'finale';
      seq.time = 0;
      startTextFx();
      for (var k = 0; k < 7; k++) {
        var m = marks[Math.floor(Math.random() * n)];
        queue.push({ at: t + 1.2 + rand(0, 3), x: m.cx + rand(-30, 30), y: cityBurstY(m), from: horizon, k: 0.8 });
      }
    }
    function updateSequence(dt) {
      seq.time += dt;
      if (seq.phase === 'wait') {
        if (seq.time >= seq.wait) enterCity(0);
      } else if (seq.phase === 'city') {
        var i = seq.i;
        if (i < n - 1 && seq.time > 0.9) { routeA[i] = 1; route[i] = easeOut((seq.time - 0.9) / (CITY_T - 1.1)); }
        if (seq.time >= CITY_T) { if (i < n - 1) enterCity(i + 1); else enterFinale(); }
      } else if (seq.phase === 'finale') {
        if (seq.time >= FINALE_T) { seq.phase = 'dim'; seq.time = 0; litTo.fill(0); }
      } else if (seq.phase === 'dim') {
        for (var k = 0; k < n; k++) routeA[k] = Math.max(0, routeA[k] - dt / DIM_T);
        if (seq.time >= DIM_T) { seq.phase = 'wait'; seq.time = 0; seq.wait = 0.6; route.fill(0); routeA.fill(0); }
      }
      for (var j = 0; j < n; j++) {
        lit[j] += (litTo[j] - lit[j]) * Math.min(1, dt * (litTo[j] ? 3 : 1.6));
        if (label[j] >= 0) { label[j] += dt; if (label[j] > 3) label[j] = -1; }
      }
    }

    // Called when the countdown reaches midnight while the page is open.
    function grandFinale() {
      if (!marks.length) return;
      litTo.fill(1);
      startTextFx();
      for (var k = 0; k < 14; k++) {
        var m = marks[k % n];
        queue.push({ at: t + k * 0.28, x: m.cx, y: cityBurstY(m), from: horizon, k: 1 });
      }
      seq.phase = 'finale';
      seq.time = -4;
    }

    /* ----- Update ----- */

    function update(dt) {
      t += dt;
      ptr.x += (ptr.tx - ptr.x) * Math.min(1, dt * 2.5);
      ptr.y += (ptr.ty - ptr.y) * Math.min(1, dt * 2.5);
      skyFlash = Math.max(0, skyFlash - dt * 1.3);
      for (var hv = 0; hv < n; hv++) hov[hv] += ((hover === hv ? 1 : 0) - hov[hv]) * Math.min(1, dt * 6);
      updateSequence(dt);
      var wind = 10 + Math.sin(t * 0.23) * 14, i, k;
      for (i = 0; i < snow.length; i++) {
        var f = snow[i];
        f.y += f.vy * dt;
        f.x += (wind * (0.3 + f.z) + Math.sin(t * f.w + f.p) * 15 * (0.4 + f.z)) * dt;
        f.rot += f.spin * dt;
        if (f.y > H + 24) snow[i] = newFlake(false);
        else if (f.x > W + 40) f.x = -40;
      }
      if (shoot) {
        shoot.life += dt;
        shoot.x += shoot.vx * dt;
        shoot.y += shoot.vy * dt;
        if (shoot.life > shoot.max) { shoot = null; nextShoot = rand(6, 12); }
      } else if ((nextShoot -= dt) <= 0) {
        shoot = { x: rand(wide ? x0 + (x1 - x0) * 0.4 : W * 0.4, W), y: rand(16, wide ? H * 0.2 : 90), vx: -rand(520, 700) * unit, vy: rand(150, 230) * unit, life: 0, max: rand(0.9, 1.3) };
      }
      if ((nextAmbient -= dt) <= 0 && seq.phase !== 'finale') {
        var ax = rand(wide ? x0 : W * 0.06, wide ? x1 : W * 0.94);
        launch(ax, rand(skyTop(), Math.max(skyTop() + 10, horizon - maxH * 0.9)), horizon, 0.7);
        nextAmbient = rand(2.6, 5) * (wide ? 1 : 1.4);
      }
      for (i = queue.length - 1; i >= 0; i--) {
        if (t >= queue[i].at) { launch(queue[i].x, queue[i].y, queue[i].from, queue[i].k); queue.splice(i, 1); }
      }
      for (i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i];
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        for (k = 0; k < 2; k++) spawn(r.x, r.y - r.vy * dt * k / 2, rand(-8, 8), rand(8, 26), rand(0.15, 0.3), 1.1, GOLD, 1, 20);
        if (r.y <= r.y1) { burst(r.x, r.y, r.k); rockets.splice(i, 1); }
      }
      for (i = crackles.length - 1; i >= 0; i--) {
        var c = crackles[i];
        if ((c.wait -= dt) > 0) continue;
        for (k = 0; k < 34; k++) {
          var a = rand(0, TAU), d = rand(0.3, 1) * c.r;
          spawn(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d, rand(-30, 30), rand(-30, 30), rand(0.2, 0.55), 1, WHITE, 3, 10);
        }
        crackles.splice(i, 1);
      }
      for (i = flashes.length - 1; i >= 0; i--) if ((flashes[i].life -= dt) <= 0) flashes.splice(i, 1);
      for (i = 0; i < CAPMAX; i++) {
        if (P.life[i] <= 0) continue;
        P.life[i] -= dt;
        var drag = Math.exp(-P.drag[i] * dt);
        P.vx[i] *= drag;
        P.vy[i] = P.vy[i] * drag + P.grav[i] * dt;
        P.x[i] += P.vx[i] * dt;
        P.y[i] += P.vy[i] * dt;
      }
      if (textFx && (textFx.t += dt) > 5) textFx = null;
      updatePlane(dt);
    }

    /* ----- Santa's plane ----- */

    function planeY(px) {
      if (!wide) return cr.b + Math.max(PH * 0.9, (horizon - cr.b) * 0.22) + Math.sin(px * 0.012) * 5;
      return H * 0.3 + Math.sin(px * 0.004) * H * 0.022 - (px - x0) / (W - x0 + 1) * H * 0.06;
    }
    function planeAngle(px) { return Math.atan((planeY(px + 6) - planeY(px)) / 6); }
    function tailAt(px) {
      var a = planeAngle(px), lx = -PW * 0.43, ly = -PH * 0.08;
      return [px + lx * Math.cos(a) - ly * Math.sin(a), planeY(px) + lx * Math.sin(a) + ly * Math.cos(a)];
    }
    function planeStart() { return wide ? x0 - PW * 0.2 : -PW; }
    function updatePlane(dt) {
      for (var i = dust.length - 1; i >= 0; i--) {
        dust[i].life += dt;
        dust[i].y += dust[i].v * dt;
        if (dust[i].life > dust[i].max) dust.splice(i, 1);
      }
      if (!plane.on) {
        if ((plane.wait -= dt) <= 0) { plane.on = true; plane.x = planeStart(); }
        return;
      }
      plane.x += Math.max(80, W * 0.07) * dt;
      plane.spawn += dt * 16;
      while (plane.spawn >= 1) {
        plane.spawn--;
        var p = tailAt(plane.x);
        dust.push({ x: p[0] - rand(0, 20), y: p[1] + rand(-4, 4), v: rand(5, 16), r: rand(2.2, 5) * (PW / 200), life: 0, max: rand(0.8, 1.8), star: Math.random() < 0.25 });
      }
      if (plane.x > W + PW * 3) { plane.on = false; plane.wait = rand(8, 13); }
    }

    /* ----- Drawing ----- */

    function sprite(img, x, y, r, a) {
      ctx.globalAlpha = a;
      ctx.drawImage(img, x - r, y - r, r * 2, r * 2);
    }

    function drawPlane() {
      var fade = wide ? smooth((plane.x - planeStart()) / (PW * 1.2)) : 1;
      if (plane.on) {
        var trail = Math.min(PW * 2.4, plane.x - planeStart()), upper = [], lower = [], i, tip = tailAt(plane.x);
        if (trail > 4) {
          for (i = 0; i <= 24; i++) {
            var u = i / 24, p = tailAt(plane.x - u * trail), half = (0.8 + u * 5) * (PW / 200);
            upper.push(p[0], p[1] - half);
            lower.unshift(p[0], p[1] + half);
          }
          var g = ctx.createLinearGradient(tip[0], 0, upper[upper.length - 2], 0);
          g.addColorStop(0, 'rgba(255,240,200,.9)');
          g.addColorStop(0.3, 'rgba(255,210,130,.45)');
          g.addColorStop(1, 'rgba(170,210,255,0)');
          ctx.globalAlpha = fade;
          ctx.fillStyle = g;
          ctx.beginPath();
          for (i = 0; i < upper.length; i += 2) ctx.lineTo(upper[i], upper[i + 1]);
          for (i = 0; i < lower.length; i += 2) ctx.lineTo(lower[i], lower[i + 1]);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.globalCompositeOperation = 'lighter';
      dust.forEach(function (d) {
        var a = Math.sin(d.life / d.max * Math.PI) * 0.9;
        if (d.star) sprite(GLINT, d.x, d.y, d.r * 2.2, a);
        else sprite(GLOWS[GOLD], d.x, d.y, d.r, a);
      });
      ctx.globalCompositeOperation = 'source-over';
      if (!plane.on) return;
      var s = PW / 260;
      ctx.save();
      ctx.translate(plane.x, planeY(plane.x));
      ctx.rotate(planeAngle(plane.x));
      ctx.globalAlpha = fade;
      ctx.drawImage(PLANE, -PW / 2, -PH / 2, PW, PH);
      ctx.scale(s, s);
      drawSanta(ctx, t, wide);
      ctx.globalCompositeOperation = 'lighter';
      sprite(GLOWS[GOLD], 120, 2, 20, 0.55 * fade);
      sprite(GLOWS[RED], -23, 45, 6, 0.9 * fade);
      if (Math.sin(t * 7) > 0.7) sprite(GLOWS[WHITE], -112, -45, 11, fade);
      ctx.restore();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }

    function routeCurve(i, lo) {
      var a = marks[i], b = marks[i + 1], ax = a.cx + lo, ay = a.top - 8, bx = b.cx + lo, by = b.top - 8;
      var cy = Math.min(ay, by) - clamp(Math.abs(bx - ax) * 0.55, 24, 120 * unit);
      if (!wide) cy = Math.max(cy, cr.b - 6);
      return [ax, ay, (ax + bx) / 2, cy, bx, by];
    }
    function qpt(c, u) {
      var m = 1 - u;
      return [m * m * c[0] + 2 * m * u * c[2] + u * u * c[4], m * m * c[1] + 2 * m * u * c[3] + u * u * c[5]];
    }
    function drawRoutes(lo) {
      ctx.lineWidth = Math.max(1.2, 1.8 * unit);
      ctx.lineCap = 'round';
      ctx.setLineDash([3 * unit + 1, 7 * unit + 2]);
      ctx.lineDashOffset = -t * 26;
      for (var i = 0; i < n - 1; i++) {
        if (routeA[i] <= 0.01 || route[i] <= 0) continue;
        var c = routeCurve(i, lo), steps = 28, end = route[i], p;
        ctx.globalAlpha = routeA[i] * 0.85;
        ctx.strokeStyle = '#FFD98A';
        ctx.beginPath();
        for (var k = 0; k <= steps; k++) {
          p = qpt(c, end * k / steps);
          if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
        }
        ctx.stroke();
        if (end < 1) {                                          // tiny plane at the head of the route
          var q = qpt(c, Math.max(0, end - 0.02)), ang = Math.atan2(p[1] - q[1], p[0] - q[0]), s = 6 * unit + 3;
          ctx.setLineDash([]);
          ctx.globalCompositeOperation = 'lighter';
          sprite(GLOWS[GOLD], p[0], p[1], s * 2.2, routeA[i]);
          ctx.globalCompositeOperation = 'source-over';
          ctx.save();
          ctx.translate(p[0], p[1]);
          ctx.rotate(ang);
          ctx.globalAlpha = routeA[i];
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.moveTo(s, 0); ctx.lineTo(-s * 0.6, -s * 0.75); ctx.lineTo(-s * 0.25, 0); ctx.lineTo(-s * 0.6, s * 0.75);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          ctx.setLineDash([3 * unit + 1, 7 * unit + 2]);
        }
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    function drawLabel(m, lt, lo, hot) {
      var a = hot ? 1 : smooth(lt / 0.35) * (1 - smooth((lt - 2.4) / 0.5));
      if (a <= 0.01) return;
      var fs = Math.round(clamp(9 + 5 * unit, 10, 15));
      var txt = hot ? 'Explore ' + m.spotText + '  \u2192' : '\u2726  Happy New Year, ' + m.def.city + '!';
      ctx.font = '600 ' + fs + 'px Poppins, "Segoe UI", system-ui, sans-serif';
      var pw = ctx.measureText(txt).width + fs * 1.8, ph = fs * 2.2;
      var x = clamp(m.cx + lo - pw / 2, 6, W - pw - 6), y = m.top - ph - 14 * unit - 6 + (1 - a) * 8;
      if (!wide) y = Math.max(y, cr.b + 2);
      ctx.globalAlpha = a;
      ctx.fillStyle = hot ? '#FFD45C' : 'rgba(6,18,48,.88)';
      rrect(ctx, x, y, pw, ph, ph / 2);
      ctx.fill();
      ctx.strokeStyle = hot ? '#FFF3C4' : 'rgba(255,214,120,.85)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = hot ? '#2A1A00' : '#FFE9A8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, x + pw / 2, y + ph / 2 + 0.5);
      ctx.globalAlpha = 1;
    }

    // Live touches on lit landmarks: Burj light wave, Eiffel sparkle and beacon,
    // Big Ben's glowing clock, the Liberty torch and Sydney's coloured sails.
    function drawEffects(lo) {
      var m, a, k;
      ctx.globalCompositeOperation = 'lighter';
      m = marks[2];                                             // Burj: aviation light always blinks
      sprite(GLOWS[RED], m.cx + lo, m.top + 2, 4 + 4 * unit, Math.sin(t * 3.2) > 0.55 ? 1 : 0.25);
      sprite(GLOWS[RED], marks[3].cx + lo, marks[3].top + 2, 3 + 3 * unit, Math.sin(t * 3.2 + 2) > 0.55 ? 0.9 : 0.2);
      if ((a = shown[2]) > 0.02) {
        var v = (t * 0.42) % 1, bw = m.w * (1 - v * 0.85) * 1.6;
        ctx.globalAlpha = a * 0.85 * Math.sin(v * Math.PI);
        ctx.drawImage(COOL, m.cx + lo - bw / 2, m.base - m.h * v * 0.92 - 10 * unit, bw, 20 * unit);
      }
      m = marks[3];
      if ((a = shown[3]) > 0.02) {
        m.sparks.forEach(function (s) {
          var tw = Math.pow(Math.max(0, Math.sin(t * 5 + s[2] * 7)), 14);
          if (tw > 0.05) sprite(GLINT, m.left + lo + s[0], m.base + s[1], 4 + 4 * unit, tw * a);
        });
        ctx.save();
        ctx.translate(m.cx + lo, m.top + m.h * 0.08);
        for (k = 0; k < 2; k++) {
          var dir = Math.cos(t * 0.9 + k * Math.PI), L = Math.min(W * 0.25, 260 * unit) * dir;
          if (Math.abs(dir) < 0.05) continue;
          var g = ctx.createLinearGradient(0, 0, L, 0);
          g.addColorStop(0, 'rgba(255,240,190,.5)');
          g.addColorStop(1, 'rgba(255,240,190,0)');
          ctx.globalAlpha = a * Math.abs(dir) * 0.55;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(0, -1.2);
          ctx.lineTo(L, -10 * unit);
          ctx.lineTo(L, 10 * unit);
          ctx.lineTo(0, 1.2);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      m = marks[4];
      if ((a = shown[4]) > 0.02) sprite(WARM, m.cx + lo, m.base - m.h * 0.675, m.w * 0.9, a * (0.55 + 0.1 * Math.sin(t * 2)));
      m = marks[0];
      if ((a = shown[0]) > 0.02) {
        var hue = Math.sin(t * 0.7) * 0.5 + 0.5;
        sprite(GLOWS[PINK], m.left + lo + m.w * 0.45, m.base - m.h * 0.55, m.w * 0.42, a * 0.16 * hue);
        sprite(GLOWS[BLUE], m.left + lo + m.w * 0.6, m.base - m.h * 0.5, m.w * 0.38, a * 0.16 * (1 - hue));
      }
      ctx.globalCompositeOperation = 'source-over';
      m = marks[5];
      var tx = m.left + lo + m.w * 0.675, ty = m.base - m.h * 0.985, fl = 0.85 + 0.1 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23);
      a = Math.max(0.35, shown[5]);
      ctx.globalCompositeOperation = 'lighter';
      sprite(WARM, tx, ty - 3, (14 + 22 * shown[5]) * unit * fl, a);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = a;
      flame(ctx, tx, ty, (7 + 5 * shown[5]) * unit * fl + 2, Math.sin(t * 5) * 0.8);
      ctx.globalAlpha = 1;
    }

    function drawTextFx() {
      var f = textFx, tt = f.t;
      if (tt < 0.6) {                                           // the rocket climbing
        var ry = horizon + (f.cy - horizon) * easeOut(tt / 0.6);
        ctx.globalCompositeOperation = 'lighter';
        sprite(GLOWS[GOLD], f.cx, ry, 10, 1);
        for (var k = 1; k < 6; k++) sprite(GLOWS[GOLD], f.cx + rand(-2, 2), ry + k * 9, 6 - k, 0.6 - k * 0.1);
        ctx.globalCompositeOperation = 'source-over';
        return;
      }
      var e = easeBack((tt - 0.6) / 0.9), fall = Math.max(0, tt - 3.4), fade = 1 - smooth(fall / 1.4), r = 2.6 + 2.6 * unit;
      ctx.globalCompositeOperation = 'lighter';
      if (tt - 0.6 < 0.3) sprite(GLOWS[WHITE], f.cx, f.cy, R * 1.4, (1 - (tt - 0.6) / 0.3) * 0.6);
      for (var i = 0; i < f.pts.length; i++) {
        var p = f.pts[i], tw = 0.75 + 0.25 * Math.sin(t * 9 + p.p);
        sprite(GLOWS[p.c], f.cx + p.x * e, f.cy + p.y * e + fall * fall * 60 * unit, r * tw, fade);
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }

    function reflect(lo) {
      var hy = Math.round(horizon * dpr), wp = canvas.height - hy, src = Math.min(hy, wp * 1.6), step = Q().slice, y;
      if (wp < 4 || !rb.height) return;
      rctx.setTransform(1, 0, 0, -1, 0, rb.height);
      rctx.drawImage(canvas, 0, hy - src, canvas.width, src, 0, 0, rb.width, rb.height);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 0.6;
      for (y = 0; y < rb.height; y += step) {
        var h = Math.min(step, rb.height - y), k = y / rb.height;
        var off = (Math.sin(y * 0.35 + t * 2.4) * (0.6 + k * 4) + Math.sin(y * 0.11 - t * 1.3) * k * 3) * dpr;
        ctx.drawImage(rb, 0, y, rb.width, h, off, hy + y * 2, canvas.width, h * 2);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, horizon, W, H - horizon);
      // Golden columns of reflected light under the lit landmarks
      ctx.globalCompositeOperation = 'lighter';
      var wh = H - horizon;
      marks.forEach(function (m, i) {
        if (shown[i] < 0.03) return;
        for (var j = 0; j < 6; j++) {
          var yy = horizon + 4 + j * wh / 6.5, ww = m.w * (0.55 - j * 0.05) + 10;
          ctx.globalAlpha = shown[i] * 0.3 * (0.55 + 0.45 * Math.sin(t * 3 + j * 1.7 + i));
          ctx.drawImage(WARM, m.cx + lo - ww / 2 + Math.sin(t * 2 + j) * 3, yy, ww, Math.max(2, wh / 14));
        }
      });
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }

    function drawSnow(kinds, ox) {
      for (var i = 0; i < snow.length; i++) {
        var f = snow[i];
        if (kinds.indexOf(f.kind) < 0) continue;
        var fx = f.x + ox * (0.5 + f.z);
        if (f.kind === 0) sprite(DOT, fx, f.y, f.r, 0.4 + f.z * 0.5);
        else if (f.kind === 2) sprite(BOKEH, fx, f.y, f.r * 2.4, 0.55);
        else {
          var c = Math.cos(f.rot) * dpr, s = Math.sin(f.rot) * dpr;
          ctx.globalAlpha = 0.85;
          ctx.setTransform(c, s, -s, c, fx * dpr, f.y * dpr);
          ctx.drawImage(FLAKE, -f.s / 2, -f.s / 2, f.s, f.s);
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
    }

    function drawGarland() {
      var p = garland.path, i;
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#163A2A';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (i = 0; i < p.length; i += 2) { if (i) ctx.lineTo(p[i], p[i + 1]); else ctx.moveTo(p[i], p[i + 1]); }
      ctx.stroke();
      baubles.forEach(function (b) {
        var ang = Math.sin(t * 1.2 + b.p) * 0.07, ex = b.x + Math.sin(ang) * b.len, ey = b.y + Math.cos(ang) * b.len, s = b.r / 44;
        ctx.strokeStyle = 'rgba(226,185,90,.85)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(-ang);
        ctx.drawImage(b.img, -48 * s, -4 * s, 96 * s, 112 * s);
        ctx.restore();
      });
      var bulbs = garland.bulbs, r = wide ? 3.6 : 3, on = [];
      for (i = 0; i < bulbs.length; i++) {
        var b = bulbs[i], at = 0.25 + b.x / W * 1.1;          // bulbs switch on one by one at the start
        on[i] = t >= at + 0.3 ? 1 : t < at ? 0 : (Math.sin(t * 60 + i) > 0 ? 1 : 0.2);
        ctx.globalAlpha = 0.45 + 0.55 * on[i];
        ctx.fillStyle = '#1F2A24';
        ctx.fillRect(b.x - 1.6, b.y - 3, 3.2, 3);
        ctx.fillStyle = COLORS[b.c];
        ctx.beginPath();
        ctx.ellipse(b.x, b.y + r, r * 0.75, r * 1.15, 0, 0, TAU);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'lighter';
      for (i = 0; i < bulbs.length; i++) {
        var q = bulbs[i];
        if (on[i]) sprite(GLOWS[q.c], q.x, q.y + r, r * 3.4, on[i] * (0.45 + 0.55 * Math.pow(Math.sin(t * 2.4 - q.p) * 0.5 + 0.5, 2)));
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }

    function draw() {
      if (!sky) return;
      var i, lo = -ptr.x * 12, so = -ptr.x * 6;
      for (i = 0; i < n; i++) shown[i] = Math.max(lit[i], hov[i]);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(sky, -M + so, -M - ptr.y * 4, W + M * 2, H + M * 2);

      ctx.globalCompositeOperation = 'lighter';
      drawAurora();
      if (skyFlash > 0.01) {                                    // fireworks light up the sky
        ctx.globalAlpha = skyFlash * 0.16;
        ctx.fillStyle = COLORS[flashCol];
        ctx.fillRect(0, 0, W, horizon);
      }
      glints.forEach(function (g) {
        var a = Math.pow(Math.max(0, Math.sin(t * g.w + g.p)), 8);
        if (a > 0.02) sprite(GLINT, g.x + so, g.y, g.s, a);
      });
      if (shoot) {
        var sa = Math.sin(shoot.life / shoot.max * Math.PI), tx = shoot.x - shoot.vx * 0.28, ty = shoot.y - shoot.vy * 0.28;
        var sg = ctx.createLinearGradient(shoot.x, shoot.y, tx, ty);
        sg.addColorStop(0, 'rgba(255,255,255,.95)');
        sg.addColorStop(1, 'rgba(160,200,255,0)');
        ctx.globalAlpha = sa;
        ctx.strokeStyle = sg;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shoot.x, shoot.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        sprite(GLINT, shoot.x, shoot.y, 13, sa);
      }
      marks.forEach(function (m, k) {                           // halo behind lit landmarks
        if (shown[k] > 0.02) sprite(WARM, m.cx + lo, m.base - m.h * 0.3, Math.max(m.w, m.h * 0.6) * (0.95 + hov[k] * 0.3), shown[k] * 0.5 + hov[k] * 0.3);
      });
      ctx.globalCompositeOperation = 'source-over';

      drawSnow([0], -ptr.x * 4);

      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      flashes.forEach(function (f) { sprite(GLOWS[f.color], f.x, f.y, f.r * (1.25 - f.life), f.life / 0.32 * 0.55); });
      for (i = 0; i < CAPMAX; i++) {
        if (P.life[i] <= 0 || P.y[i] > horizon) continue;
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
      rockets.forEach(function (r) { sprite(GLOWS[GOLD], r.x, r.y, 8, 1); });
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;

      drawPlane();

      ctx.drawImage(land, -M + lo, 0, W + M * 2, horizon + 4);
      marks.forEach(function (m, k) {
        if (shown[k] <= 0.01) return;
        ctx.globalAlpha = shown[k];
        ctx.drawImage(m.lit.img, m.left - m.lit.pad + lo, m.base - m.h - m.lit.pad, m.w + m.lit.pad * 2, m.h + m.lit.pad * 2);
      });
      ctx.globalAlpha = 1;
      drawEffects(lo);
      drawRoutes(lo);
      if (textFx) drawTextFx();

      reflect(lo);
      var qp = t < 2 ? smooth((t - 0.3) / 1.5) : 1;            // shore lights run in at the start
      if (qp > 0) ctx.drawImage(quay, 0, 0, quay.width * qp, quay.height, -M + lo, horizon - 3, (W + M * 2) * qp, 10);
      marks.forEach(function (m, k) { if (label[k] >= 0 && k !== hover) drawLabel(m, label[k], lo); });
      if (hover >= 0) drawLabel(marks[hover], 1, lo, true);

      drawSnow([1, 2], -ptr.x * 18);
      if (t < 1.8) {                                           // dusk turning to night as it opens
        ctx.globalAlpha = (1 - smooth(t / 1.8)) * 0.6;
        ctx.fillStyle = '#01040F';
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
      }
      drawGarland();
    }

    function drawAurora() {
      var ax = wide ? x0 - (x1 - x0) * 0.15 : -W * 0.1, aw = wide ? (W - x0) * 1.3 : W * 1.2, h = wide ? H * 0.5 : H * 0.42;
      for (var k = 0; k < 2; k++) {
        var sh = 1 + 0.08 * Math.sin(t * 0.3 + k * 2);
        ctx.globalAlpha = (k ? 0.34 : 0.44) + 0.1 * Math.sin(t * (k ? 0.21 : 0.15) + k * 2);
        ctx.drawImage(AURORA[k], ax + Math.sin(t * (k ? 0.045 : 0.06) + k * 3) * aw * 0.05 + (k ? aw * 0.1 : 0), h - h * sh, aw, h * sh);
      }
    }

    // One finished picture for reduced motion and data saver.
    function stillFrame() {
      lit.fill(1);
      litTo.fill(1);
      route.fill(1);
      routeA.fill(1);
      routeA[n - 1] = 0;
      label.fill(-1);
      plane.on = true;
      plane.x = wide ? x0 + (x1 - x0) * 0.5 : W * 0.62;
      dust = [];
      t = 6;
      seq.phase = 'still';
      P.life.fill(0);
      rockets = []; flashes = []; queue = []; crackles = []; textFx = null; nextAmbient = 99;
      [marks[1], marks[3], marks[5]].forEach(function (m) { burst(m.cx, cityBurstY(m), 0.9); });
      for (var k = 0; k < 16; k++) update(0.035);              // let the bursts open up
      flashes = [];
      skyFlash = 0;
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
      if (running || !sky || isStill() || !onScreen || document.hidden) return;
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
    } else window.addEventListener('resize', refit);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[entries.length - 1].isIntersecting;
        if (onScreen) play(); else pause();
      }).observe(stage);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else play(); });
    var onMotion = function () {
      if (isStill()) { pause(); fit(); host.classList.add('hb--still'); }
      else { host.classList.remove('hb--still'); seq.phase = 'wait'; seq.time = 0; litTo.fill(0); label.fill(-1); play(); }
    };
    if (motion.addEventListener) motion.addEventListener('change', onMotion);
    if (isStill()) host.classList.add('hb--still');
    spots.forEach(function (a) {
      var i = +a.getAttribute('data-hb-spot'), off = function () { if (hover === i) setHover(-1); };
      a.addEventListener('pointerenter', function () { setHover(i); });
      a.addEventListener('pointerleave', off);
      a.addEventListener('focus', function () { setHover(i); });
      a.addEventListener('blur', off);
    });
    if (spots.length) host.classList.add('hb--spots');

    stage.addEventListener('pointermove', function (e) {
      if (!fine.matches || !W) return;
      var b = stage.getBoundingClientRect();
      ptr.tx = clamp((e.clientX - b.left) / b.width * 2 - 1, -1, 1);
      ptr.ty = clamp((e.clientY - b.top) / b.height * 2 - 1, -1, 1);
      var px = e.clientX - b.left, py = e.clientY - b.top, dx = px - trail.x, dy = py - trail.y;
      if (running && py < horizon && dx * dx + dy * dy > 70 && !(content && content.contains(e.target))) {
        trail.x = px;                                          // gold dust follows the mouse
        trail.y = py;
        for (var k = 0; k < 2; k++) spawn(px + rand(-3, 3), py + rand(-3, 3), rand(-30, 30), rand(-40, 10), rand(0.4, 0.8), 1.1, Math.random() < 0.65 ? GOLD : WHITE, 2.5, 60);
      }
    }, { passive: true });
    stage.addEventListener('pointerleave', function () { ptr.tx = 0; ptr.ty = 0; });
    stage.addEventListener('click', function (e) {               // a tap, not a scroll
      if (!running || (content && content.contains(e.target)) || (e.target.closest && e.target.closest('a'))) return;
      var now = performance.now();
      if (now - lastTap < 150) return;
      lastTap = now;
      var b = stage.getBoundingClientRect(), x = e.clientX - b.left, y = Math.min(e.clientY - b.top, horizon - 20);
      burst(x, y, 0.9);
      host.classList.add('hb--tapped');
    });
    if (document.fonts && document.fonts.load) document.fonts.load('600 40px "HB Roman"').then(refit, function () {});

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
    each('[data-hb-year]', function (el) { el.textContent = String(info.year); });
    var cells = {}, still = window.matchMedia('(prefers-reduced-motion: reduce)');
    each('[data-hb]', function (el) { cells[el.getAttribute('data-hb')] = el; });

    function celebrate() {
      host.classList.add('hb--celebrate');
      each('[data-hb-new]', function (el) { el.textContent = el.getAttribute('data-hb-new'); });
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
    var host = document.getElementById('hb-holiday');
    if (!host) return;
    var info = festiveInfo(), scene = null;
    setupTexts(host, info, function () { return scene; });
    scene = start(host, info);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
