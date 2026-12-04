import { gsap } from 'gsap';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const flat = () => document.body.matches('.is-list, .no-webgl');
const alphabet = 'ABCÇDEFGĞHIİKLMNOÖPRSŞTUÜVYZ';
let restoreHeading;

export function finishDecode() {
  restoreHeading?.();
}

export function decodeHeading(heading) {
  finishDecode();
  if (!heading || reduced.matches) return;
  const label = heading.getAttribute('aria-label');
  heading.setAttribute('aria-label', heading.textContent);
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let order = 0;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.data;
    const offsets = Array.from(original, (letter) => /\p{L}/u.test(letter) ? order++ : -1);
    nodes.push({ node, original, offsets });
  }
  const stagger = Math.min(18, 420 / Math.max(order, 1));
  const start = performance.now();
  let frame;
  restoreHeading = () => {
    cancelAnimationFrame(frame);
    for (const { node, original } of nodes) node.data = original;
    if (label === null) heading.removeAttribute('aria-label');
    else heading.setAttribute('aria-label', label);
    restoreHeading = null;
  };
  const tick = (now) => {
    const elapsed = now - start;
    if (reduced.matches || elapsed >= 420) { finishDecode(); return; }
    for (const { node, original, offsets } of nodes) {
      node.data = Array.from(original, (letter, i) => offsets[i] < 0 || offsets[i] * stagger <= elapsed
        ? letter : alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
    }
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}

export function countStats(entry) {
  if (reduced.matches) return;
  for (const number of entry.querySelectorAll('.stats b')) {
    const total = Number(number.textContent);
    number.setAttribute('aria-label', String(total));
    const counter = { value: 0 };
    const finish = () => {
      number.textContent = String(total);
      number.removeAttribute('aria-label');
    };
    gsap.to(counter, {
      value: total, duration: 0.9, ease: 'power3.out',
      onUpdate: () => { number.textContent = String(Math.round(counter.value)); },
      onComplete: finish,
    });
  }
}

export function initPointerEffects() {
  let active = null;
  let frame = 0;
  let x, y;
  const cv = document.querySelector('.q-cv');
  const reset = () => {
    if (!active) return;
    active.style.removeProperty('--shift-x');
    active.style.removeProperty('--shift-y');
    active.style.removeProperty('--tilt-x');
    active.style.removeProperty('--tilt-y');
    active.classList.remove('is-pointed');
    active = null;
  };
  function update() {
    frame = 0;
    if (!fine.matches || reduced.matches) { reset(); return; }
    const target = document.elementFromPoint(x, y);
    const tilt = flat() && target?.closest('.thumb-frame, .writings a');
    const panelButton = !flat() && document.querySelector('body.is-open .entry.is-active .btn.primary');
    const button = !tilt && [cv, panelButton].find((candidate) => {
      if (!candidate) return false;
      const box = candidate.getBoundingClientRect();
      const distance = Math.hypot(x - box.left - box.width / 2, y - box.top - box.height / 2);
      return box.width && distance <= 60;
    });
    const next = tilt || button;
    if (next !== active) reset();
    if (next) {
      active = next;
      const box = next.getBoundingClientRect();
      const dx = x - (box.left + box.width / 2);
      const dy = y - (box.top + box.height / 2);
      if (tilt) {
        next.style.setProperty('--tilt-x', `${-12 * dy / box.height}deg`);
        next.style.setProperty('--tilt-y', `${12 * dx / box.width}deg`);
        next.style.setProperty('--glare-x', `${x - box.left}px`);
        next.style.setProperty('--glare-y', `${y - box.top}px`);
        next.classList.add('is-pointed');
      } else {
        next.style.setProperty('--shift-x', `${dx / 15}px`);
        next.style.setProperty('--shift-y', `${dy / 15}px`);
      }
    }
    if (flat()) {
      document.body.style.setProperty('--mx', `${x}px`);
      document.body.style.setProperty('--my', `${y}px`);
    }
  }
  window.addEventListener('pointermove', (event) => {
    if (!fine.matches || reduced.matches) return;
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = requestAnimationFrame(update);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', reset);
  reduced.addEventListener('change', reset);
}
