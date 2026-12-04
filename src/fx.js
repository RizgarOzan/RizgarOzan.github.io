import { gsap } from 'gsap';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const alphabet = 'ABCÇDEFGĞHIİKLMNOÖPRSŞTUÜVYZ';
const decodes = new Map();

export function finishDecode(element) {
  if (element) decodes.get(element)?.();
  else for (const restore of decodes.values()) restore();
}

export function decodeHeading(element, duration, { stagger, fixed = false, number } = {}) {
  if (!element || reduced.matches) return;
  finishDecode(element);
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const runs = [];
  const range = document.createRange();
  let count = 0;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.data;
    const offsets = Array.from(original, (letter) => /\p{L}/u.test(letter) ? count++ : -1);
    const widths = fixed ? offsets.map((offset, i) => {
      if (offset < 0) return 0;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      return range.getBoundingClientRect().width;
    }) : [];
    runs.push({ node, original, offsets, widths });
  }

  const label = element.getAttribute('aria-label');
  element.setAttribute('aria-label', element.textContent);
  const finalNumber = number?.textContent;
  if (number) number.setAttribute('aria-label', finalNumber);
  for (const run of runs) {
    if (!fixed) continue;
    run.visual = Array.from(run.original, (letter, i) => {
      if (run.offsets[i] < 0) return document.createTextNode(letter);
      const glyph = document.createElement('span');
      glyph.style.cssText = `display:inline-block;width:${run.widths[i]}px`;
      glyph.textContent = letter;
      return glyph;
    });
    run.marker = document.createComment('');
    run.node.replaceWith(run.marker, ...run.visual);
  }
  const start = performance.now();
  const step = stagger ?? duration / Math.max(count * 1.5, 1);
  let frame, done = false, last = start;
  // The letters must land on the real words even when frames don't come: a slow GPU
  // can hold one frame for seconds (the forge descent), a background tab stops rAF.
  const guard = setTimeout(() => restore(), duration + 150);
  const restore = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(frame);
    clearTimeout(guard);
    for (const run of runs) {
      if (run.visual) {
        run.marker.replaceWith(run.node);
        run.visual.forEach((node) => node.remove());
      } else run.node.data = run.original;
    }
    if (label === null) element.removeAttribute('aria-label');
    else element.setAttribute('aria-label', label);
    if (number) {
      number.textContent = finalNumber;
      number.removeAttribute('aria-label');
    }
    decodes.delete(element);
  };
  decodes.set(element, restore);
  const tick = (now) => {
    const elapsed = now - start;
    // a frame that came this late means the machine can't show the effect: show the words
    if (reduced.matches || elapsed >= duration || now - last > 120) { restore(); return; }
    last = now;
    for (const run of runs) {
      const letters = Array.from(run.original, (letter, i) => {
        const offset = run.offsets[i];
        return offset < 0 || elapsed >= duration - (count - 1 - offset) * step
          ? letter : alphabet[Math.floor(Math.random() * alphabet.length)];
      });
      if (run.visual) run.visual.forEach((node, i) => { node.textContent = letters[i]; });
      else run.node.data = letters.join('');
    }
    if (number) number.textContent = String(Math.floor(Number(finalNumber) * elapsed / duration)).padStart(2, '0');
    frame = requestAnimationFrame(tick);
  };
  tick(start);
}

export function countStats(entry) {
  if (reduced.matches) return;
  const cleanup = [];
  for (const number of entry.querySelectorAll('.stats b')) {
    const total = Number(number.textContent);
    number.setAttribute('aria-label', String(total));
    const counter = { value: 0 };
    const finish = () => {
      number.textContent = String(total);
      number.removeAttribute('aria-label');
    };
    const tween = gsap.to(counter, {
      value: total, duration: 0.9, ease: 'power3.out',
      onUpdate: () => { number.textContent = String(Math.round(counter.value)); },
      onComplete: finish,
    });
    cleanup.push(() => { tween.kill(); finish(); });
  }
  return () => cleanup.forEach((finish) => finish());
}

export function initPointerEffects() {
  const cv = document.querySelector('.q-cv');
  let active;
  let frame = 0;
  let x, y;
  function reset() {
    active?.style.removeProperty('--shift-x');
    active?.style.removeProperty('--shift-y');
    active = null;
  }
  function update() {
    frame = 0;
    if (!fine.matches || reduced.matches) { reset(); return; }
    const button = document.querySelector('body.is-open .entry.is-active .btn.primary');
    const next = [cv, button].find((candidate) => {
      if (!candidate) return false;
      const box = candidate.getBoundingClientRect();
      return box.width && Math.hypot(x - box.left - box.width / 2, y - box.top - box.height / 2) <= 60;
    });
    if (next !== active) reset();
    if (!next) return;
    active = next;
    const box = next.getBoundingClientRect();
    next.style.setProperty('--shift-x', `${(x - box.left - box.width / 2) / 15}px`);
    next.style.setProperty('--shift-y', `${(y - box.top - box.height / 2) / 15}px`);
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
