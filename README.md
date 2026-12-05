# rizgarozan.github.io

My portfolio: the projects I've published, the measurement behind each claim, and the pull
requests I've had merged into other people's projects.

**Live:** https://rizgarozan.github.io · **QR code:** https://rizgarozan.github.io/qr/

## How it's built

Plain HTML and CSS, about 15 lines of JavaScript, two self-hosted fonts. No build step, no
framework, no tracking. Every figure on the page is HTML/CSS or inline SVG drawn from numbers in
the linked project READMEs, so it stays sharp on a phone and readable without JavaScript.

| Path | What |
|---|---|
| `index.html`, `style.css`, `main.js` | the site |
| `qr/` | QR code page, a plain QR PNG and a phone lock-screen image |
| `yazilar/` | two write-ups in Turkish |
| `assets/cv/` | CV in English and Turkish |
| `design/` | design brief, references, critique notes |

Run it with any static server, e.g. `python3 -m http.server`.

The previous version (a three.js scene) is kept on the `yedek-20261205` branch.

## Credits

Fonts: [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) and
[Source Serif 4](https://github.com/adobe-fonts/source-serif), both SIL Open Font License
(`assets/fonts/OFL-*.txt`).
