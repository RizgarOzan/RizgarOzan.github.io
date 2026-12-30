<a href="https://rizgarozan.github.io"><img src="og.jpg" width="100%" alt="A moonlit field of swords in front of a ruined kingdom: the landing view of rizgarozan.github.io"></a>

# rizgarozan.github.io

The portfolio opens in a 3D field. Select any of the seven swords to open its project.
Scroll down to visit the smithy, where the anvil holds my current work and the board
lists my open source contributions.

The sky follows my clock in Ankara, with thunderstorms at night and windblown sand in the morning, and the board guesses where I probably am
(at school, asleep, or at the anvil). The hammer only swings when I'm likely to be working.
The Turkish articles are in the HTML. JavaScript handles the English translation and search.

**Public site:** https://rizgarozan.github.io

**Engineering case studies:** [Engineering Evidence Lab](https://rizgarozan.github.io/engineering-evidence-lab/) — nine interactive reports, real screenshots, reproducible checks and separate source code.

## How it's built

- The scene uses three.js r170 and GSAP. The build script bundles the modules with esbuild.
- `src/portfolio.js` initializes navigation and loads the scene immediately. The forge has a separate bundle that loads on the way down.
- `styles.css` is shared with the forge prototype. The homepage adds `portfolio.css`.
- Models are meshopt-compressed GLBs with WebP textures. The weapons are fan models from
  Sketchfab, kept as they are apart from cleanup, scale and texture fixes. The
  smithy and the craters are generated in Blender by the scripts in `tools/blender/`.
- The build packs eight outdoor GLBs into one gzip stream at `assets/field/scene.bin`.
  It checks that the compact vertex layouts in `tools/planes.mjs` round-trip exactly.
  The browser restores the original attribute bytes and hands each model to the parser as
  it arrives. Older browsers and failed downloads fall back to the individual GLBs.
  Run `node tools/build.mjs` after replacing a mesh. If the archive format changes,
  update the query string in both `index.html` and `src/mesh.js`.
- The towers, bridge and flags form a single indexed mesh in src/scene/citadel.js.
- On browsers with parallel shader compilation, src/prelink.js starts linking GLSL
  while the engine downloads. The build script integrates this with WebGLProgram.
  Only identical sources with default attribute binding can match.
  Missing, stale or corrupt hints fall back to the usual Three.js compilation.
  After a shader, material or engine change, build first and run python tools/programs.py
  with Playwright and Chrome installed. Bump the programs.bin query in index.html
  and src/prelink.js when publishing a new set of hints.
- Outdoor models appear as they load. The smithy warms up its shaders in batches (`src/scene/warm.js`). When frame times rise,
  it reduces light shafts, depth of field, shadow detail and finally resolution.

### Loading the scene

The field loads automatically. The project directory and articles are in the HTML.
Choose List to pause rendering or visit `#projeler` to start in reading mode. Browsers
without JavaScript or WebGL can still display the articles and CV. Each project has a
direct link, such as `#/nobet`.

The field uses smaller meshes and textures until a visitor opens a project. Small touchscreens
use a pixel ratio up to 1.25. On 2G connections and with data saving enabled, the scene
requests individual models in priority order. Audio loads only when enabled.

## Working on it

```sh
node tools/build.mjs              # bundle src/ into dist/ (run after any change in src/)
sh tools/optimize-assets.sh       # compress new GLBs: light copies, -hd copies, the smithy
python tools/programs.py          # refresh optional hints after shader changes
node tools/field-lod.mjs          # rebuild the field copies after model changes
sh tools/fonts.sh <4 ttf files>   # subset the web fonts into assets/fonts/
sh tools/cv/build.sh              # print the two CV pages to PDF
```

Blender scripts run headless, e.g.
`blender -b --factory-startup -P tools/blender/ruins.py`. Any static server works for local
testing; the site uses only relative paths. Add `?debug` for a console hook, `?diag` for an
on-screen quality readout, `?lang=en` for English.

## Credits

Weapon models from Sketchfab, used under their authors' licenses (also listed on the site,
under “kaynaklar” at the bottom of the page):

| Model | Author | License |
|---|---|---|
| [Buster Sword](https://sketchfab.com/3d-models/final-fantasy-7-buster-sword-9b931e7276c54c25ba919393f23500e4) | Dharvey296 | CC BY 4.0 |
| [Rebellion](https://sketchfab.com/3d-models/rebellion-sword-game-asset-devil-may-cry-5-07a2646d166b469daa6bf41028d5e4cc) | ScreamingHomie | CC BY-NC 4.0 |
| [Master Sword](https://sketchfab.com/3d-models/master-sword-legend-of-zelda-fan-art-1e6d1805959b4ed3b7ad92fdee480ef6) | Yogensia | CC BY-NC-SA 4.0 |
| [Tensa Zangetsu](https://sketchfab.com/3d-models/tensa-zangetsu-27a18833edf44f25800d470c54067cb5) | JohnHB | CC BY 4.0 |
| [Oathkeeper](https://sketchfab.com/3d-models/oblivion-and-oathkeeper-23d699c6ebb846259b0edbdedaa47efc) | chek360 | CC BY 4.0 |
| [Revolver (gunblade)](https://sketchfab.com/3d-models/gunblade-from-ffviii-66562b7ae1744c7a80f68d67af8f25f0) | nikexz | CC BY 4.0 |
| [Pure Nail](https://sketchfab.com/3d-models/hollow-knight-pure-nail-5ff6de0de67d498987a0c8cc534dee03) | João Desager | CC BY 4.0 |
| [Leviathan Axe](https://sketchfab.com/3d-models/leviathan-axe-09974baf271e498f94a92e284217d56e) | Sky_Hunter | CC BY 4.0 |
| [Blades of Chaos](https://sketchfab.com/3d-models/blades-of-chaos-from-god-of-war-a914101b147a4d86a440e76acc946bc8) | John Machine | CC BY 4.0 |

The weapon designs and names belong to their games and publishers; this site is
non-commercial. Ground and stone textures from [Poly Haven](https://polyhaven.com) (CC0, see
`assets/textures/CREDITS.txt`). Sound recordings are listed in `assets/audio/CREDITS.txt`. Fonts:
Cormorant Garamond and EB Garamond (SIL Open Font License). three.js (MIT) and GSAP (GreenSock
standard license) are vendored in `vendor/`.
