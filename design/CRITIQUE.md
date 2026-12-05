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

## Round 3: outside review (Codex, harsh-reviewer prompt), then fixes

22 findings. Accepted and fixed:
- Precision of claims: the notification result now says "reach `sent` at a mock provider", not "arrived"; the hero names the subset (answers where retrieval missed the right passage) and drops "1 of 25 stands"; Pentarch says the agent "is told to ask" and routines ask through a Yes button (its README calls the hook a blocklist, not a sandbox); FAQ bot and TMP Glyph Audit lines say what is checked, not more; playcal's figure says "median 12.6 s end to end, most of it the reload".
- Chart labels: named the MiniLM baseline and the RRF hybrid, put the metric and question set in the caption, units on every timeline tick, removed the striped fill that looked like individual failures, Match3 figure says "greedy bot" and names the laptop CPU.
- Bars no longer depend on JavaScript: the class that hides them is set only after the observer exists, and never under reduced motion.
- The red "4%" now arrives 0.55 s after load instead of 1.15 s, so nobody reads "20%" alone.
- QR page: the quiet zone is part of the SVG (4 modules), so it scales with the code.
- Dark-mode hover on the email button: text uses the paper colour on the red, not white.
- Phone table: counts read "23 merged"; header "Example PR". Repeated "Source" / "PyPI" links carry the project name for screen readers.
- 404: plain copy, links to home and to the project list. OG image added (1200×630).

Rejected, with reason:
- "Per-repo PR counts are unaudited": they were counted with `gh pr list --state merged` per repository on 5 Dec 2026; the full list is committed as `design/merged-prs-2026-12-05.txt` so anyone can check.
- "Internship details and certificate IDs are unsupported": they come from his CV and the issued certificate files; the reviewer only had the README set.
- "Cut the manifesto line": shortened instead. The correction is the page's one memorable idea and now fits, with its explanation, in the first phone screen.

After the fixes: axe 0 violations at 390 px, no console errors or overflow at 390/768/1440, every external link answers 200 (LinkedIn blocks bots with 999), the QR on /qr/ and both PNGs decode to https://rizgarozan.github.io/.
