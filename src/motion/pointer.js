// Desktop pointer effects, fetched on the first mouse move (never on touch or with reduced
// motion, see fx.js): gold click sparks (React Bits ClickSpark) and a small magnetic pull on
// the header links, the CV and the contact icons (React Bits Magnet). Credits: CREDITS.md.
import { createSparks } from './spark.js';
import { magnet, resetMagnets } from './magnet.js';

// what pulls: the top links, the quick links (CV among them), the contact icons, About's CV
const MAGNETS = '.top-nav .link, .quick .link, .contact .icons a, [data-cv]';
// what sparks when clicked (the scene itself sparks from main.js, on a click, not a drag)
const SPARKS = '.index button, .top-nav .link, .quick .link, .contact .icons a, .entry .btn, .panel-close, .step, .up';

export function start() {
  const gold = getComputedStyle(document.documentElement).getPropertyValue('--gold').trim() || '#c9b183';
  const sparks = createSparks({ sparkColor: gold });
  document.querySelectorAll(MAGNETS).forEach((el) => magnet(el, { padding: 24, magnetStrength: 8, maxOffset: 6 }));
  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    if (event.target.closest?.(SPARKS)) sparks.spark(event.clientX, event.clientY);
  }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) resetMagnets(); });
  return { spark: sparks.spark, reset: resetMagnets };
}
