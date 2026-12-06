# Critique log, prototype v2 (6 Dec 2026)

Screenshots: `/workspace/sirket-plan/portfolyo-site/prototip/shots/r1`, `r2`, `r3` (390 / 768 / 1440, axe each round).

## Round 1 (own look + Gemini `gemini-4-neon-high`, raw: `prototip/gemini-elestiri-r1.md`)
Scores from Gemini: recruiter 10 s 6/10, lead 60 s 7.5/10. What was wrong:
- Name broke onto two lines at 1440 and pushed the credentials and the forge link below the fold.
- Email was the primary button; recruiters open the CV. The specialty sat only in `<title>`.
- CSS moon disc and a blocky SVG ruin line read as hand-coded decoration (Gemini: "LLM decoration").
- Phone: `1,000/1,000` collided with its caption; the nav was hidden; the PR column of the table was hidden.
- "On the anvil" as three equal columns looked like shipped work (and like the banned three-card row).
- Cormorant hairlines at 13–15 px uppercase broke up on navy.
- Blade bars: stray brown grip, 14 px point ate short bars.

## Round 2: fixes
- Name on one line; specialty in the kicker; CV (PDF) primary; email second.
- Moon + ruins replaced by one real frame of the forge scene (own procedural swords, no fan IP), as the door to `/forge/` (Gemini's idea d). 13 KB WebP.
- Merged-upstream strip and credentials moved under the three numbers: everything the brief asks for is inside 1440×900.
- Anvil: one column, dashed ember rules and status tags, dimmer copy, "Done when / Starts only if" gates.
- Micro labels in EB Garamond 500; Cormorant only at display sizes.
- Blades: guard = axis, 8 px point, faint 10% ticks.
- Phone: scrollable nav with a fade, PR table rows stacked (PR links stay), numbers on their own column.
- Glint on the name removed (Gemini: gimmicky); the signature motion is the forge frame rising in, then blades drawing in on scroll. Both off under reduced motion.
- Experience moved above the roadmap and into the nav.

## Round 3: fixes
- TR: `1.000/1.000` in Turkish number format; `GitHub`/`LinkedIn` marked `lang="en"` (Turkish uppercase turned i into İ).
- 768: the nav wrapped into four lines; the scroll nav now starts at 1020 px.

Rejected from Gemini: none of its points added facts; nothing needed rejecting. "Hero duplicates #work" kept on purpose: the brief requires the three projects on the first screen; the hero gives one line, #work gives the detail.

## What I'd still change
- Cormorant's old-style figures (154 with a descending 5) are on-brand but a lining-figure cut would scan faster for a recruiter; the subset font lacks `lnum`.
- The CV PDFs linked here are older than this page (156/40, June 2027, 300-question run). They must be rebuilt from `data/proof.json` before this goes live.
