/* ============================================================
   Pixels — point clouds that change shape and part around the
   pointer. Plain canvas and WebGL, no library.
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
   1 · SHAPES  — each returns a point roughly inside a unit ball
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
   2 · POINT CLOUD
   data-cloud="ring"            one shape
   data-cloud="dust wave cube"  several; set .progress to move
   between them (0 = first, 1.5 = halfway from second to third)
   ============================================================ */
const VERT = `
attribute vec3 from, to; attribute float rnd;
uniform float mixv, time, force, aspect, dpr, open, tilt; uniform vec2 pointer, swipe;
varying float push, pick;
void main(){
  // the old shape crumbles into loose grains, then the same grains build the next one
  float late = fract(rnd * 91.7) * 0.22;                                       // not all at once
  float crumble = smoothstep(late, late + 0.3, mixv), gather = smoothstep(0.48 + late, 0.78 + late, mixv);
  vec3 h = fract(sin(vec3(rnd, rnd + 0.37, rnd + 0.71) * vec3(127.1, 311.7, 269.5)) * 43758.55) * 2.0 - 1.0;
  vec3 grain = h * (0.55 + 0.45 * abs(h.yzx)) * vec3(1.25, 1.0, 1.0);
  grain += sin(time * (0.5 + rnd) + h.zxy * 6.28) * 0.05;                      // they float while loose
  vec3 p = mix(mix(from, grain, crumble), to, gather);
  p *= 1.0 + (1.0 - open) * (0.6 + rnd * 1.8);
  float a = time * 0.16, c = cos(a), s = sin(a);
  p = vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s);
  float ct = cos(tilt), st = sin(tilt);
  p = vec3(p.x, p.y * ct - p.z * st, p.y * st + p.z * ct);
  float depth = 3.3 - p.z;
  vec2 at = p.xy * 2.45 / depth / vec2(max(aspect, 1.0), 1.0) * vec2(1.0, min(aspect, 1.0));
  vec2 away = (at - pointer) * vec2(aspect, 1.0);
  float d = length(away) + 0.0001;
  push = pow(1.0 - smoothstep(0.0, 0.31, d), 1.5) * force;                       // light
  float hit = pow(1.0 - smoothstep(0.0, 0.42, d), 1.2);                          // only a moving pointer throws
  float power = length(swipe);
  at += (swipe + vec2(-swipe.y, swipe.x) * (fract(rnd * 57.3) - 0.5) * 1.8 + away / d * power * 0.4) / vec2(aspect, 1.0) * hit * (0.08 + rnd * rnd * 0.4);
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
  ['mixv', 'time', 'force', 'aspect', 'dpr', 'open', 'tilt', 'pointer', 'swipe', 'color', 'alpha'].forEach(n => { u[n] = gl.getUniformLocation(prog, n); });
  const dark = cv.closest('.chapter--light');
  gl.uniform3f(u.color, ...(dark ? [.05, .05, .055] : [.93, .93, .95]));
  const alpha = +(cv.dataset.alpha || (dark ? .62 : .75));

  const api = { progress: 0 };
  let shown = false, at = 0, force = 0, open = 0, px = 0, py = 0, sx = 0, sy = 0, tilt = .3, pair = -1;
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
    // how far the pointer runs ahead of the light is how hard it swipes; the throw fades slowly
    const ax = near ? (tx - px) * r.width / r.height * 1.6 : 0, ay = near ? (ty - py) * 1.6 : 0, a = Math.hypot(ax, ay);
    const hard = a > .12, cap = Math.min(1, 1 / (a || 1));
    sx = lerp(sx, hard ? ax * cap : 0, hard ? .3 : .035); sy = lerp(sy, hard ? ay * cap : 0, hard ? .3 : .035);
    if (near) { px = lerp(px, tx, .16); py = lerp(py, ty, .16); }
    force = lerp(force, near ? 1 : 0, near ? .09 : .045);
    open = lerp(open, 1, .035);
    tilt = lerp(tilt, .34 - (near ? ty * .3 : 0), .05);
    // hold each shape for a while instead of always being between two
    gl.uniform1f(u.mixv, shapes.length > 1 ? Math.min(1, Math.max(0, (t - .14) / .72)) : 0);
    // step back while the next panel's text slides across
    gl.uniform1f(u.alpha, alpha * (1 - (shapes.length > 1 ? .35 * Math.sin(Math.min(1, Math.max(0, t)) * Math.PI) : 0)));
    gl.uniform1f(u.time, now / 1000);
    gl.uniform1f(u.force, force);
    gl.uniform1f(u.open, open);
    gl.uniform1f(u.tilt, tilt);
    gl.uniform2f(u.pointer, px, py);
    gl.uniform2f(u.swipe, sx, sy);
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
