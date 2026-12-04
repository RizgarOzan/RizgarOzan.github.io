/*
 * Line-by-line rise for panel prose: a vanilla port of React Bits "SplitText" (JS + CSS
 * variant), driven by GSAP's own SplitText plugin (vendor/gsap/SplitText.js, GSAP
 * standard "no charge" license, https://gsap.com/standard-license).
 * Source:  https://reactbits.dev/r/SplitText-JS-CSS.json
 *          (https://github.com/DavidHDev/react-bits, src/content/TextAnimations/SplitText)
 * Author:  David Haz
 * License: MIT + Commons Clause. Copyright (c) 2026 David Haz. Used here as part of this
 *          website only; see CREDITS.md and LICENSES/react-bits.md for the full notice.
 *
 * Kept from the source: the default "rise" look (from opacity 0, y 40 to opacity 1, y 0),
 * power3.out, duration 1.25 s, a 50 ms stagger spread from the start with
 * gsap.utils.distribute, the line split with smartWrap and a mask per line, the
 * fromTo/immediateRender timeline that ends in a clearProps set, and the rule that it
 * only splits once the fonts have loaded.
 * Changed: no React, no ScrollTrigger (it plays when a panel opens, the "load" trigger),
 * the blocks share one stagger so the lines run down the panel (each block is split on its
 * own and left unsplit if its split would change its height), no hover effects or
 * loop. aria is left alone (lines keep whole words, so the text reads the same), and when
 * the rise is done the split is reverted, so the page goes back to its plain markup.
 * A plain timer finishes it if frames stop coming (GSAP only advances inside the scene's
 * render loop, which a background tab or a very slow GPU can hold up), and if the first
 * frames come more than 250 ms apart the words are shown at once.
 */
// gsap comes from the caller (fx.js): importing it here would split it out of the shared
// chunk the first view already preloads, into one more request.
import { SplitText } from '../../vendor/gsap/SplitText.js';

const DEFAULT_FROM = { opacity: 0, y: 40 };
const DEFAULT_TO = { opacity: 1, y: 0 };

export function riseLines(gsap, blocks, { delay = 50, duration = 1.25, ease = 'power3.out', onDone } = {}) {
  gsap.registerPlugin(SplitText);
  const targets = blocks.filter(Boolean);
  if (!targets.length || (document.fonts && document.fonts.status !== 'loaded')) return null;
  const splits = [];
  const risen = [];
  let tl = null;
  let guard = 0;
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(guard);
    window.removeEventListener('resize', finish);
    if (tl) {
      tl.progress(1);
      tl.kill();
    }
    // The language switch writes new text into these blocks before anyone hears of it:
    // then a split's lines are gone and reverting would bring the old words back.
    for (const split of splits) if (split.lines[0]?.isConnected) split.revert();
    risen.forEach((el) => el.classList.remove('is-rising'));
    onDone?.();
  };

  try {
    // One split per block, so a block whose split would not keep its height is left alone:
    // SplitText measures with every word wrapped, which can move a line break by a word
    // (seen at 1024 px with text-wrap: pretty), and the page must not jump.
    for (const el of targets) {
      const before = el.offsetHeight;
      const split = new SplitText(el, {
        type: 'lines',
        smartWrap: true,
        mask: 'lines',
        linesClass: 'split-line',
        reduceWhiteSpace: false,
        aria: 'none',
      });
      el.classList.add('is-rising');
      if (!split.lines.length || Math.abs(el.offsetHeight - before) > 1) {
        split.revert();
        el.classList.remove('is-rising');
        continue;
      }
      splits.push(split);
      risen.push(el);
    }
    const pieces = splits.flatMap((split) => split.lines);
    if (!pieces.length) { finish(); return null; }
    tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(
      pieces,
      { ...DEFAULT_FROM, willChange: 'transform, opacity' },
      { ...DEFAULT_TO, duration, ease, stagger: gsap.utils.distribute({ each: delay / 1000, from: 'start' }), immediateRender: true },
      0
    );
    tl.set(pieces, { clearProps: 'transform,filter,willChange' });
    guard = setTimeout(finish, (duration + (delay / 1000) * (pieces.length - 1)) * 1000 + 400);
    window.addEventListener('resize', finish);
    // Like the title decode (fx.js): if the first frames come late, this machine cannot show
    // the rise, so the words are shown at once instead of waiting hidden for the timer.
    let frames = 0;
    let lastFrame = performance.now();
    const watch = (now) => {
      if (done) return;
      if (now - lastFrame > 250) { finish(); return; }
      lastFrame = Math.max(lastFrame, now);
      if (++frames < 8) requestAnimationFrame(watch);
    };
    requestAnimationFrame(watch);
    setTimeout(() => { if (!frames) finish(); }, 300);
  } catch (err) {
    console.warn('line reveal skipped', err);
    finish();
    return null;
  }
  return { finish, get done() { return done; } };
}
