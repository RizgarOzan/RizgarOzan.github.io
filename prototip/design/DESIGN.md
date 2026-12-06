# Prototype v2: design brief

**Concept (one sentence):** The sword-field site's night, turned into a smith's ledger: the first screen says who Rızgar is and shows the proof; the 3D forge stays one click away.

**Audience:** a recruiter with 10 seconds (name, role, three numbers, CV), then a team lead with 60 seconds (three projects: problem, measured result, links; merged PRs you can click).

**Feeling:** "serious, and a bit of a craftsman": quiet confidence, not a game trailer.

**Art direction: "Moonlit ledger".** Night blue ground, one moon, a low ruin line on the horizon, gold small caps for names, bone serif text. Every measurement is set like an entry in a ledger: number, what it counts, where to check it. Blades appear only as data marks (the bar ends in a point, the hilt is the axis), never as decoration.

**Refuse:** WebGL on the home page, fan-IP weapons, glowing gradients, cards with icons, badge walls, fake stats, anything unfinished shown as finished, auto-playing sound.

**Type:** Cormorant Garamond 500 (display, small caps) + EB Garamond 400/400i/500 (text). Same two families as the live sword site, so it reads as the same person. Scale 1.25: 14 / 16 / 18 (base) / 22.5 / 28 / 35 / 44 / clamp(52–104) name. Measure 60–68ch.

**Colour tokens (night only: the identity is a night scene):**
- `--night` #070a17 (ground), `--night-2` #0d1328 (raised), `--rule` bone at 14%
- `--bone` #e6dcc3 (text), `--mist` #a7b0c8 (secondary), `--gold` #c9b183 (names, the one accent)
- `--ember` #e8925a only for "planned / on the anvil" status, `--steel` #cfd8e6 for data marks
All text pairs are ≥ 4.5:1 on `--night` (mist 8.9:1, gold 9.1:1, ember 7.0:1).

**Motion:** one signature moment, a moonlight glint that crosses the name once on load (transform/opacity, 1.1 s); data blades draw in when scrolled to. Both off under `prefers-reduced-motion`. No sound on the home page; the forge opens muted.

**Numbers:** one source. `data/merged-prs-raw.json` (gh) → `build/build.mjs` → `data/proof.json` + every number in both languages.
