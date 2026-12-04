/*
 * Click sparks: a vanilla port of React Bits "ClickSpark" (JS + CSS variant).
 * Source:  https://reactbits.dev/r/ClickSpark-JS-CSS.json
 *          (https://github.com/DavidHDev/react-bits, src/content/Animations/ClickSpark)
 * Author:  David Haz
 * License: MIT + Commons Clause. Copyright (c) 2026 David Haz. Used here as part of this
 *          website only; see CREDITS.md and LICENSES/react-bits.md for the full notice.
 *
 * Kept from the source: one small canvas per burst sized to the burst, the line-shape
 * drawing, the easing table, smoothstep fade, MAX_BURSTS, the per-spark jitter and the
 * rAF loop that stops as soon as no burst is alive.
 * Changed: no React (a plain function on a fixed layer); only the 'line' shape, no glow
 * and no ring (the props this site uses); fired by the caller instead of listening on a
 * root, so a drag on the scene never sparks; off for reduced motion and coarse pointers
 * (the source draws a short reduced burst instead).
 */

const EASINGS = {
  linear: t => t,
  'ease-in': t => t * t,
  'ease-out': t => 1 - Math.pow(1 - t, 3),
  'ease-in-out': t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  spring: t => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2)
};

const MAX_BURSTS = 32;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export function createSparks({
  sparkColor = '#fff',
  sparkSize = 14,
  sparkRadius = 30,
  sparkCount = 8,
  sparkWidth = 2,
  duration = 500,
  easing = 'ease-out',
  extraScale = 1,
  randomness = 0.2,
  zIndex = 8
} = {}) {
  const s = {
    colors: [sparkColor],
    size: Math.max(0, sparkSize),
    radius: Math.max(0, sparkRadius) * Math.max(0, extraScale),
    count: clamp(Math.round(sparkCount), 1, 64),
    width: Math.max(0.5, sparkWidth),
    duration: Math.max(60, duration),
    ease: EASINGS[easing] ?? EASINGS['ease-out'],
    randomness: clamp(randomness, 0, 1)
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('span');
  layer.setAttribute('aria-hidden', 'true');
  Object.assign(layer.style, { position: 'fixed', inset: '0', zIndex: String(zIndex), overflow: 'visible', pointerEvents: 'none' });
  document.body.appendChild(layer);
  const bursts = [];
  let raf = 0;

  const position = (burst, spark, distance) => [
    burst.x + Math.cos(spark.angle) * distance,
    burst.y + Math.sin(spark.angle) * distance
  ];

  const drawSpark = (ctx, burst, spark, elapsed) => {
    const life = s.duration * spark.life;
    const p = elapsed / life;
    if (p >= 1) return false;
    const e = s.ease(clamp(p, 0, 1));
    const distance = s.radius * spark.reach * e;
    const width = s.width * spark.scale;
    const fade = 1 - smoothstep(0.55, 1, p);
    if (fade <= 0) return true;
    ctx.strokeStyle = spark.color;
    const length = s.size * spark.scale * Math.pow(1 - p, 1.6);
    const [x1, y1] = position(burst, spark, distance);
    const [x2, y2] = position(burst, spark, distance + Math.max(0.01, length));
    ctx.lineCap = 'round';
    ctx.globalAlpha = fade;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    return true;
  };

  const remove = burst => {
    clearTimeout(burst.timer);
    burst.canvas.remove();
    const index = bursts.indexOf(burst);
    if (index >= 0) bursts.splice(index, 1);
  };

  const frame = now => {
    raf = 0;
    for (const burst of [...bursts]) {
      const elapsed = now - burst.start;
      const ctx = burst.ctx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, burst.canvas.width, burst.canvas.height);
      ctx.setTransform(burst.ratio, 0, 0, burst.ratio, -burst.left * burst.ratio, -burst.top * burst.ratio);
      let alive = false;
      for (const spark of burst.sparks) {
        if (drawSpark(ctx, burst, spark, elapsed)) alive = true;
      }
      ctx.globalAlpha = 1;
      if (!alive) remove(burst);
    }
    if (bursts.length) raf = requestAnimationFrame(frame);
  };

  const spawn = (clientX, clientY) => {
    if (reduced.matches || document.hidden) return;
    const step = (Math.PI * 2) / s.count;
    const heading = -Math.PI / 2;
    const sparks = Array.from({ length: s.count }, (_, i) => {
      const jitter = (Math.random() - 0.5) * s.randomness;
      return {
        angle: heading + step * i + jitter * step * 0.9,
        reach: 1 + (Math.random() - 0.5) * 0.7 * s.randomness,
        scale: 1 + (Math.random() - 0.5) * 0.8 * s.randomness,
        life: 1 + (Math.random() - 0.5) * 0.5 * s.randomness,
        color: s.colors[i % s.colors.length]
      };
    });
    const reach = s.radius * (1 + 0.35 * s.randomness) + s.size * (1 + 0.4 * s.randomness) + s.width * 2 + 6;
    const box = {
      left: Math.max(clientX - reach, 0),
      top: Math.max(clientY - reach, 0),
      right: Math.min(clientX + reach, window.innerWidth),
      bottom: Math.min(clientY + reach, window.innerHeight)
    };
    if (box.right - box.left < 1 || box.bottom - box.top < 1) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil((box.right - box.left) * ratio);
    canvas.height = Math.ceil((box.bottom - box.top) * ratio);
    Object.assign(canvas.style, {
      position: 'absolute',
      left: `${box.left}px`,
      top: `${box.top}px`,
      width: `${box.right - box.left}px`,
      height: `${box.bottom - box.top}px`,
      display: 'block',
      pointerEvents: 'none'
    });
    layer.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      canvas.remove();
      return;
    }
    const burst = { x: clientX, y: clientY, start: performance.now(), sparks, canvas, ctx, ratio, left: box.left, top: box.top };
    // a plain timer clears it after its longest life, even when frames come late or stop
    burst.timer = setTimeout(() => remove(burst), s.duration * (1 + 0.25 * s.randomness) + 120);
    bursts.push(burst);
    while (bursts.length > MAX_BURSTS) remove(bursts[0]);
    if (!raf) raf = requestAnimationFrame(frame);
  };

  // a tab sent to the background stops rAF: whatever was mid-burst is simply cleared
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    cancelAnimationFrame(raf);
    raf = 0;
    for (const burst of [...bursts]) remove(burst);
  });

  return { spark: spawn, get active() { return bursts.length; }, layer };
}
