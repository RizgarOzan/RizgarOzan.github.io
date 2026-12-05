# Critique log

Screens are taken in headless Chrome at 390×844 (2×), 768×1024 and 1440×900, light and dark, plus a reduced-motion pass. axe-core (WCAG 2.2 AA + best practice) runs on every round.

## Round 1

**What works**
- The first screen at 390 px says who, what and how to reach him before anything else. The correction (20% struck, 4% in red) is the one thing a stranger remembers, and it is a real, checkable story with its denominator.
- Each project gets a different figure (ranked bars, delivery timeline, 1,000-cell grids, landed/dropped tally, before/after strikes). Nothing reads as three identical cards.
- Red appears only where a number was corrected. That rule held across the whole page.
- axe: 0 violations. No console errors, no horizontal overflow at any width.

**What is weak or generic**
1. The hero contact buttons wrap 3 + 1 at 390 px, so LinkedIn sits alone on a row. It looks unplanned.
2. Every "result" paragraph is set in bold serif. On Match3 that is five bold lines in a row, heavy and shouty. Results should read as data, not as emphasis.
3. "Turkish retrieval model (Mursit-Large)" breaks inside the model name.
4. On 1440 px the top bar spans the full window while the content sits in a 1180 px column, so "RO" and the nav float away from the page edges.
5. The red strike on "20%" starts left of the number and touches the hero's vertical divider on desktop.
6. In the desktop two-column layout the notification timeline gets squeezed: label 11rem + value 9.5rem leave a short track, and both wrap. The figures need to lay out by their own width, not the window's.
7. A large empty band between the hero and "Work" on desktop (hero bottom padding plus section top padding).
8. The broken-build grid draws 1,000 outlined red squares; at 390 px it is noisy and close to moiré.

**Fixes for round 2:** 2×2 button grid on phones; results in the display face at text size, medium weight; shorter model label; top bar aligned to the content column; strike starts at the number; container queries for the figures; tighter hero bottom; fainter outline cells.

## Round 2

All eight round-1 items fixed and checked on new screens (390 light, dark and reduced motion; 768; 1440).
- Buttons sit in a 2×2 grid on phones; the email button is the only filled one.
- Results read as data (display face, medium weight) and no longer compete with the headings.
- Figures lay out by their own width (container queries): the timeline has a full-length track in the desktop column.
- Top bar aligned to the 1180 px content column.
- Dark mode: the red becomes #FF7B67 and stays the only accent; the grid paper fades to a faint blue-grey.
- Reduced motion: the strike and the 4% are drawn in their final state, bars are full length.

**Still weak / open**
- The page is long on a phone (about 9,200 px). Every project earns its place, but a reader in a hurry needs the nav; it stays sticky.
- At 768 px the hero is one column with empty space on the right; acceptable, since nobody judges a portfolio on a tablet in portrait.
- No photo. Deliberate: the page is about the work, and there is no professional photo to use.
