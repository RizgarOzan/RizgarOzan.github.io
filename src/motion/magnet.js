/*
 * Magnetic hover: a vanilla port of React Bits "Magnet" (JS + CSS variant).
 * Source:  https://reactbits.dev/r/Magnet-JS-CSS.json
 *          (https://github.com/DavidHDev/react-bits, src/content/Animations/Magnet)
 * Author:  David Haz
 * License: MIT + Commons Clause. Copyright (c) 2026 David Haz. Used here as part of this
 *          website only; see CREDITS.md and LICENSES/react-bits.md for the full notice.
 *
 * Kept from the source: the spring (stiffness 170, damping 16, mass 1, sub-stepped at
 * 120 Hz, snapped to rest under the same epsilons), the smoothstep pull over the padding,
 * maxOffset, and "exclusive" arbitration (only the nearest magnet in reach moves).
 * Changed: no React wrapper. The source measures an untransformed wrapper and moves an
 * inner div; here the element itself moves and its measured box is shifted back by its own
 * current offset, which gives the same rest box without adding markup (the nav links get
 * their text swapped by the language switch). Tilt and scale are left at their defaults
 * (off). Pointer moves are folded into one arbitration per animation frame, hidden
 * elements (a closed panel, a hidden bar) are skipped, and the whole thing only runs for
 * a fine pointer without reduced motion.
 */

const DEFAULT_SPRING = { stiffness: 170, damping: 16, mass: 1 };

const smoothstep = (edge0, edge1, value) => {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

const registry = new Set();
const field = { pointer: null, owner: null };
let detach = null;
let pending = 0;

const reach = (rect, pointer) => {
  const dx = pointer.x - (rect.left + rect.width / 2);
  const dy = pointer.y - (rect.top + rect.height / 2);
  const outside = Math.hypot(Math.max(0, Math.abs(dx) - rect.width / 2), Math.max(0, Math.abs(dy) - rect.height / 2));
  return { dx, dy, outside };
};

const visible = (el) => el.isConnected && (el.checkVisibility
  ? el.checkVisibility({ visibilityProperty: true, opacityProperty: true })
  : el.getClientRects().length > 0);

const arbitrate = () => {
  pending = 0;
  let winner = null;
  let nearest = Infinity;
  let closest = Infinity;
  for (const entry of registry) {
    const s = entry.settings;
    let near = null;
    if (field.pointer && !entry.reduce.matches && visible(entry.el)) {
      near = reach(entry.rest(), field.pointer);
      if (near.outside > s.padding) near = null;
    }
    if (!near) continue;
    const center = Math.hypot(near.dx, near.dy);
    if (near.outside < nearest || (near.outside === nearest && center < closest)) {
      winner = entry;
      nearest = near.outside;
      closest = center;
    }
  }
  const previous = field.owner;
  field.owner = winner;
  if (previous && previous !== winner) previous.wake();
  if (winner) winner.wake();
};

const schedule = () => { if (!pending) pending = requestAnimationFrame(arbitrate); };

const attach = () => {
  const onPointerMove = event => {
    if (event.pointerType === 'touch') return;
    field.pointer = { x: event.clientX, y: event.clientY };
    schedule();
  };
  const onLeave = () => {
    field.pointer = null;
    schedule();
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', schedule, { passive: true, capture: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  window.addEventListener('blur', onLeave);
  return () => {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('scroll', schedule, { capture: true });
    document.documentElement.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('blur', onLeave);
  };
};

export function magnet(el, { padding = 100, magnetStrength = 2, maxOffset, spring } = {}) {
  const settings = {
    padding: Math.max(0, padding),
    strength: Math.max(0.1, magnetStrength),
    maxOffset,
    stiffness: Math.max(1, spring?.stiffness ?? DEFAULT_SPRING.stiffness),
    damping: Math.max(0, spring?.damping ?? DEFAULT_SPRING.damping),
    mass: Math.max(0.01, spring?.mass ?? DEFAULT_SPRING.mass)
  };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const current = { x: 0, y: 0 };
  const velocity = { x: 0, y: 0 };
  let active = false;
  let raf = 0;
  let last = 0;
  let settle = 0;

  // the box the element has at rest (what the source's untransformed wrapper reports)
  const rest = () => {
    const r = el.getBoundingClientRect();
    return { left: r.left - current.x, top: r.top - current.y, width: r.width, height: r.height };
  };

  const solve = (target, dt) => {
    let resting = true;
    Object.keys(current).forEach(key => {
      const force = settings.stiffness * (target[key] - current[key]) - settings.damping * velocity[key];
      velocity[key] += (force / settings.mass) * dt;
      current[key] += velocity[key] * dt;
      if (Math.abs(target[key] - current[key]) > 0.05 || Math.abs(velocity[key]) > 0.05) resting = false;
    });
    return resting;
  };

  const measure = () => {
    const target = { x: 0, y: 0 };
    if (reduce.matches || !field.pointer || field.owner !== entry) return { target, engaged: false };
    const { dx, dy, outside } = reach(rest(), field.pointer);
    if (outside > settings.padding) return { target, engaged: false };
    const pull = settings.padding > 0 ? 1 - smoothstep(settings.padding * 0.5, settings.padding, outside) : 1;
    let x = (dx / settings.strength) * pull;
    let y = (dy / settings.strength) * pull;
    if (settings.maxOffset !== undefined && settings.maxOffset !== null) {
      const length = Math.hypot(x, y);
      if (length > settings.maxOffset) {
        x *= settings.maxOffset / length;
        y *= settings.maxOffset / length;
      }
    }
    target.x = x;
    target.y = y;
    return { target, engaged: true };
  };

  const apply = () => {
    const { x, y } = current;
    // at rest the inline transform goes away entirely: nothing is left mid-way
    if (Math.abs(x) < 0.01 && Math.abs(y) < 0.01) el.style.removeProperty('transform');
    else el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  };

  const frame = now => {
    raf = 0;
    // the source caps a step at 1/30 s; a slow GPU (a frame every half second) would then
    // take seconds to settle, so the spring keeps real time up to 0.25 s per frame
    // (still sub-stepped at 120 Hz below, which keeps it stable)
    const dt = last ? Math.min((now - last) / 1000, 0.25) : 1 / 60;
    last = now;
    const { target, engaged } = measure();
    if (engaged !== active) {
      active = engaged;
      if (engaged) el.setAttribute('data-magnet-active', '');
      else el.removeAttribute('data-magnet-active');
      // let go: whatever the frames do, it is back at rest within a second
      clearTimeout(settle);
      if (!engaged) settle = setTimeout(() => { if (!active) reset(); }, 1000);
    }
    const steps = Math.ceil(dt / (1 / 120));
    let resting = true;
    for (let i = 0; i < steps; i++) resting = solve(target, dt / steps);
    if (resting) {
      Object.keys(current).forEach(key => {
        current[key] = target[key];
        velocity[key] = 0;
      });
    }
    apply();
    if (!resting) raf = requestAnimationFrame(frame);
    else last = 0;
  };

  function wake() {
    if (!raf) raf = requestAnimationFrame(frame);
  }

  // Back to rest at once, without a spring (reduced motion switched on, a hidden tab).
  function reset() {
    clearTimeout(settle);
    cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
    current.x = current.y = velocity.x = velocity.y = 0;
    active = false;
    el.removeAttribute('data-magnet-active');
    el.style.removeProperty('transform');
  }

  const entry = { el, settings, reduce, wake, reset, rest };
  registry.add(entry);
  if (!detach) detach = attach();
  return entry;
}

export function resetMagnets() {
  field.pointer = null;
  field.owner = null;
  for (const entry of registry) entry.reset();
}
