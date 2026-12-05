# Design brief

**Concept, one sentence:** a lab notebook of an engineer who checks his own numbers; every claim on the page comes with the measurement behind it, and the corrections are left visible in red pen.

**Audience:** senior engineers and recruiters, mostly reading on a phone (390 px is the main viewport) for under a minute.

**The one feeling:** "this person can be trusted with a number."

## Art direction: "corrected lab notebook"

- Cool graph paper, blue-black ink, one correction red. The red only ever marks a number that was wrong first and fixed after measuring (hero: 20% → 4%, Match3: 94% → 60%).
- Every project shows its own result as a small, purpose-made figure built from the README numbers: ranked bars for retrieval quality, timelines for delivery, a 1,000-cell grid for 1,000 matches. No two projects use the same figure.
- Plain left-aligned column on mobile; on wide screens a two-column grid where the project facts sit beside the figure.

**Refused:** 3D scenes, gradients, glow, cards with shadows, icon tiles, centred hero with two buttons, eyebrow labels in capitals, numbered section markers, stat counters without context, any number that isn't in a public README or GitHub's own PR list.

## Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#F2F4F6` | `#10151D` | page |
| `--paper-2` | `#E5E9EE` | `#19202B` | figure panels |
| `--rule` | `#C9D1DB` | `#2E3848` | hairlines, grid paper |
| `--ink` | `#172033` | `#E4E9F0` | text, bars |
| `--ink-2` | `#475366` | `#A6B1C0` | secondary text |
| `--red` | `#BE2A1C` | `#FF7B67` | corrections only |

Contrast (light): ink on paper 14.6:1, ink-2 on paper 7.1:1, red on paper 5.4:1.

## Type

- Display and figures: **Bricolage Grotesque** (variable weight), tabular numerals in figures.
- Text: **Source Serif 4**, 400/600 and italic.
- Scale ratio 1.25 on a 17 px base (18 px from 768 px), sizes in `clamp()`. Body measure capped at 64ch.
- Both self-hosted, latin + latin-ext subsets (ı ğ ş İ are in the name and the Turkish titles).

## Motion

1. Signature: on load the red pen strikes "20%" and writes "4%" (≈1.1 s total, once).
2. Figure bars draw from zero when they scroll into view (transform only, 700 ms, ease-out).

Both are off under `prefers-reduced-motion`; the final state is shown at once. Without JavaScript everything is visible.
