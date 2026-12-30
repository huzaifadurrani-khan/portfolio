/* ============================================================
   Component motion — things that answer the pointer.
   Mouse only, and nothing runs when motion is reduced.
   ============================================================ */
(() => {
'use strict';
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;

const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* A small spring: move() returns true once it has come to rest. */
function spring(stiffness = 0.12, damping = 0.76) {
  let v = 0;
  const s = { x: 0, to: 0, move() {
    v = (v + (s.to - s.x) * stiffness) * damping;
    s.x += v;
    if (Math.abs(v) < 0.01 && Math.abs(s.to - s.x) < 0.01) { s.x = s.to; v = 0; return true; }
    return false;
  } };
  return s;
}

/* ============================================================
   1 · CARDS  — tilt towards the pointer, with a light on them.
   Forms get the light only: fields should hold still.
   ============================================================ */
const GLOW = '.rev,.pcard,.cform,.mcard,.tile,.facts > div,.check__r';
$$(GLOW).forEach(el => {
  el.classList.add('has-glow');
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--gx', `${e.clientX - r.left}px`);
    el.style.setProperty('--gy', `${e.clientY - r.top}px`);
  }, { passive: true });
});

$$('.rev,.pcard,.tile,.facts > div').forEach(el => {
  const rx = spring(), ry = spring(), z = spring();
  let running = false, box = null;
  function run() {
    const still = [rx.move(), ry.move(), z.move()].every(Boolean);
    if (still && !z.to) {
      running = false;
      el.style.transform = '';
      if (el.hasAttribute('data-reveal')) el.style.transform = 'none';   // its CSS start state is shifted down
      el.classList.remove('is-tilting');
      return;
    }
    el.style.transform = `perspective(900px) translateY(${-4 * z.x}px) rotateX(${rx.x}deg) rotateY(${ry.x}deg)`;
    requestAnimationFrame(run);
  }
  const start = () => { if (!running) { running = true; el.classList.add('is-tilting'); requestAnimationFrame(run); } };
  el.addEventListener('pointerenter', () => { box = el.getBoundingClientRect(); z.to = 1; start(); });
  el.addEventListener('pointermove', e => {
    if (e.buttons) { rx.to = ry.to = 0; return; }        // dragging the carousel
    // measured on entry: reading the tilted box back would feed the tilt into itself
    ry.to = ((e.clientX - box.left) / box.width - .5) * 13;
    rx.to = -((e.clientY - box.top) / box.height - .5) * 13;
    start();
  }, { passive: true });
  el.addEventListener('pointerleave', () => { rx.to = ry.to = z.to = 0; start(); });
});

/* ============================================================
   2 · HEADLINES  — letters move aside for the pointer.
   Uses the separate `translate` property, so it never fights the
   reveal animation, which owns `transform`.
   ============================================================ */
const REACH = 150, PUSH = 34;
$$('.hero__title,.friction__h,.deserve__h,.page__h').forEach(title => {
  let letters = null, running = false, mx = 0, my = 0, active = false;
  function measure() {
    letters = $$('.ch', title).map(el => {
      const r = el.getBoundingClientRect();
      return { el, cx: r.left + r.width / 2 + scrollX, cy: r.top + r.height / 2 + scrollY, x: spring(.1, .8), y: spring(.1, .8) };
    });
  }
  function run() {
    let still = true;
    for (const l of letters) {
      const dx = l.cx - (mx + scrollX), dy = l.cy - (my + scrollY), d = Math.hypot(dx, dy) || 1;
      const k = active && d < REACH ? (1 - d / REACH) ** 2 * PUSH : 0;
      l.x.to = dx / d * k; l.y.to = dy / d * k;
      const rest = [l.x.move(), l.y.move()].every(Boolean);
      if (!rest || k) still = false;
      l.el.style.translate = l.x.x || l.y.x ? `${l.x.x.toFixed(2)}px ${l.y.x.toFixed(2)}px` : '';
    }
    if (still && !active) { running = false; letters = null; return; }   // measured again next time
    requestAnimationFrame(run);
  }
  window.addEventListener('pointermove', e => {
    const r = title.getBoundingClientRect();
    mx = e.clientX; my = e.clientY;
    active = mx > r.left - REACH && mx < r.right + REACH && my > r.top - REACH && my < r.bottom + REACH;
    if (!active || running) return;
    if (!letters) measure();
    if (!letters.length) return;
    running = true;
    requestAnimationFrame(run);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { active = false; });
  window.addEventListener('resize', () => { if (!running) letters = null; });
});
})();
