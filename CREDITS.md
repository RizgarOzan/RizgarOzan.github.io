# Animation credits

The small interface effects on this site are ported from open-licensed sources, not written
from scratch. Each port keeps the source's algorithm, easing and timing and changes only what
a vanilla JS site without React needs. Every file starts with a header naming its source.
Model, texture, sound and font credits are in [README.md](README.md#credits).

All four effects stay off with `prefers-reduced-motion: reduce`, and the content stays fully
visible. The hover and pointer effects need a fine pointer (`hover: hover` and
`pointer: fine`), so touch screens never get them. The pointer code is fetched only on the
first mouse move. The line reveal is fetched on an idle moment after the opening shot. The first
view does not carry either.

| Effect | Source | Author | License | Used in |
|---|---|---|---|---|
| Gold click sparks | [React Bits ClickSpark](https://reactbits.dev/r/ClickSpark-JS-CSS.json) ([repo](https://github.com/DavidHDev/react-bits)) | David Haz | MIT + Commons Clause | `src/motion/spark.js`, `src/motion/pointer.js`, `src/main.js` |
| Magnetic links | [React Bits Magnet](https://reactbits.dev/r/Magnet-JS-CSS.json) ([repo](https://github.com/DavidHDev/react-bits)) | David Haz | MIT + Commons Clause | `src/motion/magnet.js`, `src/motion/pointer.js` |
| Panel prose rising line by line | [React Bits SplitText](https://reactbits.dev/r/SplitText-JS-CSS.json) ([repo](https://github.com/DavidHDev/react-bits)) on GSAP [SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) 3.13.0 | David Haz; GSAP plugin by Jack Doyle / GreenSock | MIT + Commons Clause; GSAP Standard "no charge" license | `src/motion/lines.js`, `vendor/gsap/SplitText.js`, `src/fx.js`, `src/ui.js`, `styles.css` (`.is-rising`) |
| Underline drawn on hover | [Codrops Line Hover Styles](https://github.com/codrops/LineHoverStyles), `link--metis` ([article](https://tympanus.net/codrops/?p=53312)) | Codrops | MIT | `styles.css` (`.index button::after`, `.top-nav .link::before`, `.quick .link::before`) |

Full license texts: [LICENSES/react-bits.md](LICENSES/react-bits.md) and
[LICENSES/codrops-line-hover-styles.txt](LICENSES/codrops-line-hover-styles.txt). GSAP's
license is at https://gsap.com/standard-license, and its notice stays at the top of
`vendor/gsap/SplitText.js`. The React Bits code is used here only as part of this website.
It is not offered as components on their own, as its Commons Clause asks.

## What was changed

**ClickSpark** (`src/motion/spark.js`)
- Kept: one small canvas per burst sized to the burst, the line shape, the easing table
  (ease-out by default), the smoothstep fade from 55% of the life, the per-spark jitter of
  angle, reach, scale and life, `MAX_BURSTS` 32, and a rAF loop that stops when no burst is
  alive. The default props are kept (8 sparks, size 14, radius 30, width 2, 500 ms) except the
  colour, which is the site's `--gold`.
- Changed: plain function, no React. It draws only the `line` shape, without glow or ring.
  Instead of listening on a root element, it is fired by the caller. A click on the scene
  sparks from `main.js` only when the pointer moved less than 6 px, so dragging a sword never
  sparks. Header, index and panel buttons spark on a mouse press. Touch and keyboard never
  spark. It is fully off with reduced motion, where the source drew a short reduced burst
  instead. Each burst also has a plain timer that removes its canvas after its longest life,
  so a slow or stopped frame loop never leaves one on screen.

**Magnet** (`src/motion/magnet.js`)
- Kept: the spring (stiffness 170, damping 16, mass 1, sub-stepped at 120 Hz, snapped to rest
  under the same 0.05 epsilons), the smoothstep pull over the padding, `maxOffset`, and
  exclusive arbitration, where only the nearest magnet in reach moves.
- Changed: no wrapper markup. The source measures an untransformed wrapper and moves an inner
  div. Here the element itself moves, and its measured box is shifted back by its own offset,
  which gives the same rest box. Wrappers would not survive the language switch, which rewrites
  the nav links' contents. Props for small links: padding 24, strength 8, maxOffset 6 (the
  source defaults, 100 and 2, would throw a nav link about 50 px). Tilt and scale stay at their
  defaults (off). Pointer moves are folded into one arbitration per frame. Hidden elements,
  such as the bar under an open panel, are skipped. The source caps a spring step at 1/30 s. Here a
  step may be up to 0.25 s, still sub-stepped at 120 Hz, so a slow GPU does not stretch the
  settle over seconds. A plain timer puts a released link back at rest within 1 s. The inline
  transform is removed at rest.
- Replaces the earlier hand-written CV and button pull (`initPointerEffects` and its
  `--shift-x` CSS rule).

**SplitText** (`src/motion/lines.js`)
- Kept: the default "rise" look (from opacity 0 and y 40 to opacity 1 and y 0), `power3.out`,
  1.25 s, a 50 ms stagger spread from the start with `gsap.utils.distribute`, a line split with
  `smartWrap` and a mask per line, the `fromTo` with `immediateRender` and the closing
  `clearProps` set, and the rule that it splits only once the fonts have loaded.
- Changed: no React and no ScrollTrigger. It plays when a panel opens, which is the source's
  `load` trigger. The summary and the prose paragraphs of one entry share one stagger, so the lines run
  down the panel. Each block is split on its own and left unsplit if the split changes its
  height. SplitText measures with every word wrapped, and at 1024 px that moved one break and
  added a line to the summary. Split lines are `white-space: nowrap`, so they never wrap again. No hover effects, no loop. `aria` is left alone because lines keep whole words.
  When the rise ends, the split is reverted and the page goes back to its plain markup. On a
  language switch mid-rise it only stops: the switch has already replaced the text, and a
  revert would bring the old words back. Safety: a plain timer ends it if frames stop, since
  GSAP advances only inside the scene's render loop. If the first frames come more than 250 ms
  apart, the words are shown at once, the same rule as the title decode. Titles (`h2`) are not
  split, so the decode and small caps stay as they were.
- `vendor/gsap/SplitText.js` is the unmodified 3.13.0 ES module from the `gsap` npm package. It is
  registered on the site's vendored GSAP core (3.12.5). `gsap` is passed in by `src/fx.js` so the
  shared chunk the first view preloads stays the same.

**Line Hover Styles, metis** (`styles.css`)
- Kept: the line starts at `scale3d(0, 1, 1)` with its origin on the right, grows to full width
  with the origin on the left on hover, and runs a plain 0.3 s `transform` transition. When the
  pointer leaves, the line exits to the right.
- Changed: on the project bar it is the existing `::after` line in each sword's own colour, also
  driven by the 3D hover (`.is-hot`) and the open project (`aria-current`). On the header and quick
  links it is a 1 px gold line under the text, for fine pointers only, and it also shows on
  keyboard focus. The boxed CV link has no underline.

## Considered and left out

- **React Bits TargetCursor.** It hides the system cursor and draws its own corner brackets.
  The scene already sets its own cursor every frame (`grab` on an open sword, `pointer` over a
  blade), and a second cursor would fight it. It would also be one more always-on rAF loop.
- **Lenis smooth scroll.** The scene has no document scroll to smooth. `body` is
  `overflow: hidden`, and a wheel or swipe is a single step (`ui.dig()`, with a 900 ms lock) that
  sends the camera into the forge. Lenis would intercept those wheel events and add a
  dependency for nothing. List mode scrolls natively, and that should stay plain.
- **React Bits BlurText**, and the SplitText "blur" look. The design rules exclude glow and
  blur on text.
