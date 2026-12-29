/* ============================================================
   Pixels — a dot grid that parts around the pointer, and point
   clouds that change shape. Plain canvas and WebGL, no library.
   Nothing here runs when the visitor prefers reduced motion.
   ============================================================ */
(() => {
'use strict';
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

const lerp = (a, b, t) => a + (b - a) * t;
const pointer = { x: -999, y: -999, inside: false };
window.addEventListener('pointermove', e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.inside = true; }, { passive: true });
window.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') pointer.inside = false; });
window.addEventListener('pointercancel', () => { pointer.inside = false; });
document.documentElement.addEventListener('pointerleave', () => { pointer.inside = false; });

/* ============================================================
   1 · DOT GRID
   Takes over the CSS dots of the dark chapters, on the same 26px
   grid. Repaints only while the page scrolls or a dot is moving.
   ============================================================ */
(() => {
  const chapters = [...document.querySelectorAll('.chapter--dark')];
  if (!chapters.length || !window.matchMedia('(hover:hover)').matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'ripples';
  cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  document.documentElement.classList.add('fx-dots');
  const ctx = cv.getContext('2d');

  const GRID = 26, REACH = 170, PUSH = 46;
  let W, H, x = 0, y = 0, force = 0, last = '';
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    last = '';
  }
  size();
  window.addEventListener('resize', size);

  (function draw() {
    requestAnimationFrame(draw);
    const on = pointer.inside;
    if (on && force < 0.02) { x = pointer.x; y = pointer.y; }
    if (on) { x = lerp(x, pointer.x, 0.14); y = lerp(y, pointer.y, 0.14); }
    force = lerp(force, on ? 1 : 0, 0.08);
    if (force < 0.004) force = 0;

    const boxes = chapters.map(c => c.getBoundingClientRect());
    const state = [x.toFixed(1), y.toFixed(1), force.toFixed(3), ...boxes.map(b => b.top.toFixed(1))].join();
    if (state === last) return;
    last = state;

    ctx.clearRect(0, 0, W, H);
    for (const box of boxes) {
      const top = Math.max(0, box.top), end = Math.min(H, box.bottom);
      if (end <= top) continue;
      const still = new Path2D();
      const first = Math.floor((top - box.top) / GRID);
      for (let gy = box.top + first * GRID + GRID / 2; gy < end; gy += GRID) {
        if (gy < top) continue;
        for (let gx = GRID / 2; gx < W; gx += GRID) {
          const dx = gx - x, dy = gy - y, d = Math.hypot(dx, dy);
          if (!force || d > REACH) { still.rect(gx - .5, gy - .5, 1, 1); continue; }
          const k = (1 - d / REACH) ** 2 * force, r = d || 1, s = 1 + k * 2.2;
          ctx.fillStyle = `rgba(255,${Math.round(255 - k * 209)},${Math.round(255 - k * 119)},${0.09 + k * 0.7})`;
          ctx.fillRect(gx + dx / r * k * PUSH - s / 2, gy + dy / r * k * PUSH - s / 2, s, s);
        }
      }
      ctx.fillStyle = 'rgba(255,255,255,.085)';
      ctx.fill(still);
    }
  })();
})();

/* ============================================================
   2 · SHAPES  — each returns a point roughly inside a unit ball
   ============================================================ */
const TAU = Math.PI * 2;
const SHAPES = {
  // loose questions, nothing connected yet
  dust() {
    const a = Math.random() * TAU, z = Math.random() * 2 - 1, r = 0.35 + Math.cbrt(Math.random()) * 0.85, q = Math.sqrt(1 - z * z);
    return [Math.cos(a) * q * r, z * r, Math.sin(a) * q * r];
  },
  // a measured surface
  wave() {
    const n = 90, x = Math.round(Math.random() * n) / n * 2 - 1, z = Math.round(Math.random() * n) / n * 2 - 1;
    return [x * 1.15, Math.sin(x * 5) * Math.cos(z * 4) * 0.26, z * 1.15];
  },
  // a structure: the edges of a cube, with smaller cubes inside
  cube() {
    const s = [0.78, 0.5, 0.24][Math.min(2, (Math.random() * Math.random() * 4) | 0)];
    const p = [Math.random() < .5 ? -s : s, Math.random() < .5 ? -s : s, Math.random() < .5 ? -s : s];
    p[(Math.random() * 3) | 0] = (Math.random() * 2 - 1) * s;
    return p.map(v => v + (Math.random() - .5) * 0.018);
  },
  // something whole that keeps turning
  ring() {
    const a = Math.random() * TAU, b = Math.random() * TAU, r = 0.78 + Math.cos(b) * 0.3;
    return [Math.cos(a) * r, Math.sin(b) * 0.3, Math.sin(a) * r];
  },
  // one line without an end
  knot() {
    const t = Math.random() * TAU, r = 0.3 * (2 + Math.cos(3 * t)), a = Math.random() * TAU, w = 0.1;
    return [Math.cos(2 * t) * r + Math.cos(a) * w, Math.sin(3 * t) * 0.42 + Math.sin(a) * w, Math.sin(2 * t) * r + Math.cos(a) * w];
  },
  helix() {
    const t = Math.random() * 2 - 1, side = Math.random() < .5 ? 0 : Math.PI, a = t * 6 + side;
    if (Math.random() < .22) { const k = Math.random() * 2 - 1, q = Math.round(t * 14) / 14 * 6; return [Math.cos(q) * .5 * k, q / 6, Math.sin(q) * .5 * k]; }
    return [Math.cos(a) * 0.5 + (Math.random() - .5) * .05, t, Math.sin(a) * 0.5 + (Math.random() - .5) * .05];
  }
};
const cloudOf = (name, n) => { const out = new Float32Array(n * 3); for (let i = 0; i < n; i++) out.set(SHAPES[name](), i * 3); return out; };

/* ============================================================
   3 · POINT CLOUD
   data-cloud="ring"            one shape
   data-cloud="dust wave cube"  several; set .progress to move
   between them (0 = first, 1.5 = halfway from second to third)
   ============================================================ */
const VERT = `
attribute vec3 from, to; attribute float rnd;
uniform float mixv, time, force, aspect, dpr, open, tilt; uniform vec2 pointer;
varying float push, pick;
void main(){
  float m = smoothstep(0.0, 1.0, clamp(mixv * 1.5 - rnd * 0.5, 0.0, 1.0));     // points leave one after another
  vec3 p = mix(from, to, m);
  p += normalize(p + 0.001) * sin(m * 3.1416) * (0.15 + rnd * 0.5);            // burst outwards halfway
  p *= 1.0 + (1.0 - open) * (0.6 + rnd * 1.8);
  float a = time * 0.16, c = cos(a), s = sin(a);
  p = vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s);
  float ct = cos(tilt), st = sin(tilt);
  p = vec3(p.x, p.y * ct - p.z * st, p.y * st + p.z * ct);
  float depth = 3.3 - p.z;
  vec2 at = p.xy * 2.45 / depth / vec2(max(aspect, 1.0), 1.0) * vec2(1.0, min(aspect, 1.0));
  vec2 away = (at - pointer) * vec2(aspect, 1.0);
  float d = length(away) + 0.0001;
  push = pow(1.0 - smoothstep(0.0, 0.55, d), 1.5) * force;
  vec2 dir = away / d; dir += vec2(-dir.y, dir.x) * (rnd - 0.5) * 1.2;
  at += dir / vec2(aspect, 1.0) * push * (0.2 + rnd * 0.3);
  pick = step(0.93, rnd);
  gl_Position = vec4(at, 0.0, 1.0);
  gl_PointSize = dpr * (1.0 + rnd * 0.9) * 3.6 / depth * (1.0 + push);
}`;
const FRAG = `
precision mediump float;
uniform vec3 color; uniform float alpha; varying float push, pick;
void main(){ gl_FragColor = vec4(mix(color, vec3(1.0, 0.18, 0.53), clamp(pick + push * 1.4, 0.0, 1.0)), alpha); }`;

function cloud(cv) {
  const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
  if (!gl) return null;
  const build = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, build(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, build(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const N = innerWidth < 760 ? 5000 : 11000;
  const buffer = data => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
  const shapes = cv.dataset.cloud.split(' ').map(s => buffer(cloudOf(s, N)));
  const attr = (name, b, n) => { const l = gl.getAttribLocation(prog, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 0, 0); };
  attr('rnd', buffer(Float32Array.from({ length: N }, Math.random)), 1);
  const u = {};
  ['mixv', 'time', 'force', 'aspect', 'dpr', 'open', 'tilt', 'pointer', 'color', 'alpha'].forEach(n => { u[n] = gl.getUniformLocation(prog, n); });
  const dark = cv.closest('.chapter--light');
  gl.uniform3f(u.color, ...(dark ? [.05, .05, .055] : [.93, .93, .95]));
  const alpha = +(cv.dataset.alpha || (dark ? .62 : .75));

  const api = { progress: 0 };
  let shown = false, at = 0, force = 0, open = 0, px = 0, py = 0, tilt = .3, pair = -1;
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    cv.width = w * dpr; cv.height = h * dpr;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform1f(u.aspect, w / h);
    gl.uniform1f(u.dpr, dpr);
  }
  size();
  window.addEventListener('resize', size);
  new IntersectionObserver(([en]) => { shown = en.isIntersecting; }).observe(cv);

  (function tick(now) {
    requestAnimationFrame(tick);
    if (!shown || !cv.width) return;
    at = lerp(at, api.progress, 0.09);
    const i = Math.min(Math.floor(at), Math.max(0, shapes.length - 2)), t = at - i;
    if (i !== pair) { pair = i; attr('from', shapes[i], 3); attr('to', shapes[i + 1] || shapes[i], 3); }
    const r = cv.getBoundingClientRect();
    const tx = (pointer.x - r.left) / r.width * 2 - 1, ty = 1 - (pointer.y - r.top) / r.height * 2;
    const near = pointer.inside && Math.abs(tx) < 1.3 && Math.abs(ty) < 1.3;
    if (near && force < .02) { px = tx; py = ty; }
    if (near) { px = lerp(px, tx, .16); py = lerp(py, ty, .16); }
    force = lerp(force, near ? 1 : 0, near ? .09 : .045);
    open = lerp(open, 1, .035);
    tilt = lerp(tilt, .34 - (near ? ty * .3 : 0), .05);
    // hold each shape for a while instead of always being between two
    gl.uniform1f(u.mixv, shapes.length > 1 ? Math.min(1, Math.max(0, (t - .22) / .56)) : 0);
    // step back while the next panel's text slides across
    gl.uniform1f(u.alpha, alpha * (1 - (shapes.length > 1 ? .6 * Math.sin(Math.min(1, Math.max(0, t)) * Math.PI) : 0)));
    gl.uniform1f(u.time, now / 1000);
    gl.uniform1f(u.force, force);
    gl.uniform1f(u.open, open);
    gl.uniform1f(u.tilt, tilt);
    gl.uniform2f(u.pointer, px, py);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, N);
  })(performance.now());
  return api;
}

document.querySelectorAll('canvas[data-cloud]').forEach(cv => {
  if (getComputedStyle(cv).display === 'none') return;   // hidden on this screen size: don't build it
  const c = cloud(cv);
  const rail = document.getElementById('methodRail');
  if (c && rail && cv.id === 'methodCloud') rail.addEventListener('phase', e => { c.progress = e.detail; });
});
})();
