/* 风知道 handwriting check for the battle.
   You write the whole character freely, any size, anywhere in the box, in any stroke order, joined strokes allowed.
   On Check, the drawing is scaled and centred, then compared by shape with every character the app knows
   (stroke data in strokes.js). It passes when the right character is among the closest matches and close enough.
   Simplified or Traditional both count. */
(function () {
  'use strict';
  var HW = {};
  var N = 48;                 // sample points per character after resampling

  function bbox(pts) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    pts.forEach(function (p) { if (p[0] < x0) x0 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[0] > x1) x1 = p[0]; if (p[1] > y1) y1 = p[1]; });
    return [x0, y0, x1, y1];
  }
  function resample(stroke, step) {           // even spacing along one stroke
    var out = [stroke[0]], acc = 0;
    for (var i = 1; i < stroke.length; i++) {
      var a = out[out.length - 1], b = stroke[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d === 0) continue;
      while (acc + d >= step) {
        var t = (step - acc) / d, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        out.push(p); a = p; d = Math.hypot(b[0] - a[0], b[1] - a[1]); acc = 0;
      }
      acc += d;
    }
    out.push(stroke[stroke.length - 1]);
    return out;
  }
  // normalise: centre the drawing and scale its longer side to 1, keeping proportions
  function normalise(strokes) {
    var all = []; strokes.forEach(function (s) { all = all.concat(s); });
    var b = bbox(all), w = b[2] - b[0], h = b[3] - b[1], sc = Math.max(w, h, 1e-6);
    var cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    var norm = strokes.map(function (s) { return s.map(function (p) { return [(p[0] - cx) / sc, (p[1] - cy) / sc]; }); });
    var len = 0; norm.forEach(function (s) { for (var i = 1; i < s.length; i++) len += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); });
    var step = Math.max(len / (N * 2), 0.01), pts = [];
    norm.forEach(function (s) { if (s.length === 1) pts.push(s[0]); else pts = pts.concat(resample(s, step)); });
    return { pts: pts, aspect: w / Math.max(h, 1e-6), n: strokes.length };
  }
  function nearest(a, B) { var m = 1e9; for (var j = 0; j < B.length; j++) { var dx = a[0] - B[j][0], dy = a[1] - B[j][1], d = dx * dx + dy * dy; if (d < m) m = d; } return Math.sqrt(m); }
  function chamfer(A, B) {
    var s1 = 0, s2 = 0, i;
    for (i = 0; i < A.length; i++) s1 += nearest(A[i], B);
    for (i = 0; i < B.length; i++) s2 += nearest(B[i], A);
    return Math.max(s1 / A.length, s2 / B.length);
  }
  var REF = {};
  function ref(ch) {                         // a character's stroke centre lines, y flipped to screen direction
    if (REF[ch]) return REF[ch];
    var d = window.STROKES && window.STROKES[ch]; if (!d || !d.medians) return null;
    REF[ch] = normalise(d.medians.map(function (s) { return s.map(function (p) { return [p[0], -p[1]]; }); }));
    return REF[ch];
  }
  function dist(drawn, r) {
    var d = chamfer(drawn.pts, r.pts);
    var ar = Math.log((drawn.aspect + 0.15) / (r.aspect + 0.15));       // a little weight on overall proportions
    return d + 0.04 * Math.abs(ar);
  }
  /* strokes: [[ [x,y], ... ], ...] in screen pixels. targets: accepted characters (e.g. simplified and traditional form). */
  HW.check = function (strokes, targets, opts) {
    opts = opts || {};
    strokes = strokes.filter(function (s) { return s.length > 0; });
    if (!strokes.length) return { ok: false, reason: 'empty' };
    var drawn = normalise(strokes), scores = [];
    Object.keys(window.STROKES || {}).forEach(function (ch) { var r = ref(ch); if (r) scores.push({ ch: ch, d: dist(drawn, r) }); });
    scores.sort(function (a, b) { return a.d - b.d; });
    var best = null, rank = 99;
    targets.forEach(function (t) {
      for (var i = 0; i < scores.length; i++) if (scores[i].ch === t) { if (i < rank) { rank = i; best = scores[i]; } break; }
    });
    if (!best) return { ok: false, reason: 'unknown', top: scores.slice(0, 3) };
    var lead = scores[0].d, maxD = opts.maxD || 0.13, topN = opts.topN || 3;
    // pass: the right character is among the closest few, near the leader, and the shapes really are close
    var ok = best.d <= maxD && (rank < topN || best.d <= lead * 1.12);
    return { ok: ok, rank: rank, d: best.d, lead: scores[0], top: scores.slice(0, 3) };
  };

  /* a writing pad: free drawing on a canvas, any size, any order */
  HW.pad = function (box, onStroke) {
    var c = document.createElement('canvas'), g, strokes = [], cur = null, dpr = Math.min(window.devicePixelRatio || 1, 3);
    box.appendChild(c);
    function size() {
      var w = box.clientWidth || 160, h = box.clientHeight || w;
      c.width = w * dpr; c.height = h * dpr; c.style.width = w + 'px'; c.style.height = h + 'px';
      g = c.getContext('2d'); if (!g) return; g.setTransform(dpr, 0, 0, dpr, 0, 0); redraw();
    }
    function redraw() {
      if (!g) return;
      g.clearRect(0, 0, c.width, c.height);
      g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#1d2340';
      g.lineWidth = Math.max(5, (box.clientWidth || 160) / 22);
      strokes.concat(cur ? [cur] : []).forEach(function (s) {
        g.beginPath(); s.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); });
        if (s.length === 1) g.lineTo(s[0][0] + 0.1, s[0][1]); g.stroke();
      });
    }
    function pos(e) { var r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    c.style.touchAction = 'none';
    // iPhone: stop the long-press text selection, magnifier and Copy / Look Up menu while writing
    ['touchstart', 'touchmove', 'touchend', 'gesturestart'].forEach(function (t) { c.addEventListener(t, function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false }); });
    box.addEventListener('touchstart', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });
    c.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    c.addEventListener('selectstart', function (e) { e.preventDefault(); });
    c.addEventListener('pointerdown', function (e) { e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (er) {} cur = [pos(e)]; redraw(); });
    c.addEventListener('pointermove', function (e) { if (!cur) return; var p = pos(e), l = cur[cur.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) >= 1.5) { cur.push(p); redraw(); } });
    function end() { if (!cur) return; strokes.push(cur); cur = null; redraw(); if (onStroke) onStroke(strokes.length); }
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
    size();
    return {
      strokes: function () { return strokes; },
      clear: function () { strokes = []; cur = null; redraw(); },
      undo: function () { strokes.pop(); redraw(); },
      set: function (s) { strokes = s; redraw(); },
      resize: size
    };
  };
  HW._normalise = normalise; HW._ref = ref; HW._dist = dist;
  window.HW = HW;
})();
