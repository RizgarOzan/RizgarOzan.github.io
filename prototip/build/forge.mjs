// Builds prototip/forge/ from the live site's own scene code, without touching it:
// copies ../src and ../index.html to a temp dir, applies the patches below, bundles with esbuild.
//  - fan-made weapon models (Final Fantasy, Zelda, DMC, Kingdom Hearts, Bleach, Hollow Knight, God of War)
//    are replaced by blades built in code (procedural geometry, nobody's IP)
//  - only verified projects stand in the field; private/unverified ones are gone
//  - sound starts OFF; storage keys are prefixed so the prototype and the live site don't share state
//  - English first (the portfolio's default), Turkish on ?lang=tr or a stored choice
//  - numbers on the forge's open-source board come from data/proof.json (same source as the portfolio)
//  - heavy files (environment models, textures, audio) are loaded from the live site's root assets/
// Usage: node prototip/build/forge.mjs   (from the repo root; fetches esbuild through npx)
import { execSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const proto = join(dirname(fileURLToPath(import.meta.url)), '..');
const repo = join(proto, '..');
const out = join(proto, 'forge');
const tmp = mkdtempSync(join(tmpdir(), 'forge-'));
cpSync(join(repo, 'src'), join(tmp, 'src'), { recursive: true });
const proof = JSON.parse(readFileSync(join(proto, 'data/proof.json'), 'utf8'));
const P = proof.per_repo;

function patch(file, pairs) {
  const p = join(tmp, file);
  let s = readFileSync(p, 'utf8');
  for (const [a, b, all] of pairs) {
    const hit = typeof a === 'string' ? s.includes(a) : a.test(s);
    if (!hit) throw new Error(`${file}: patch target not found: ${String(a).slice(0, 80)}`);
    s = all ? s.split(a).join(b) : s.replace(a, b);
  }
  writeFileSync(p, s);
}
const UP = '../../';
// every asset path in the scene code points at the live site's root
for (const f of ['src/scene/world.js', 'src/scene/field.js', 'src/scene/forge.js', 'src/audio.js', 'src/i18n.js']) {
  const p = join(tmp, f);
  writeFileSync(p, readFileSync(p, 'utf8').replace(/(['"`])assets\//g, `$1${UP}assets/`).replace(/href="yazilar\//g, `href="${UP}yazilar/`));
}

// ---------- data: verified projects only, own blades, no fan credits ----------
patch('src/data.js', [
  [/export const entries = \[[\s\S]*?\n\];/, `export const entries = [
  { slug: 'turkish-rag-eval', label: 'Turkish RAG Eval', weapon: 'forged-0', accent: '#cfd8e6', pose: { lean: -9, pitch: 5, yaw: 18 }, sink: 0.3, hd: false },
  { slug: 'lockstep-tactics', label: 'Lockstep Tactics', weapon: 'forged-1', accent: '#f2e6c4', pose: { lean: 7, pitch: 2, yaw: -10 }, sink: 0.3, hd: false },
  { slug: 'match3-lab', label: 'Match3 Lab', weapon: 'forged-2', accent: '#e2614c', pose: { lean: -6, pitch: 3, yaw: 12 }, sink: 0.28, hd: false },
  { slug: 'tmp-glyph-audit', label: 'TMP Glyph Audit', weapon: 'forged-3', accent: '#a7c4ff', pose: { lean: 8, pitch: 4, yaw: -15 }, sink: 0.26, hd: false },
  { slug: 'gizli', label: 'Şu an örste', place: 'forge', station: 'anvil', accent: '#ff8a4c' },
  { slug: 'acik-kaynak', label: 'Açık kaynak', place: 'forge', station: 'board', accent: '#e6c56e' },
];`],
  ["export const rack = ['purenail'];", 'export const rack = [];'],
  [/export const credits = \[[\s\S]*?\n\];/, 'export const credits = [];'],
]);

// ---------- blades built in code instead of fan models ----------
patch('src/scene/field.js', [
  [/export async function loadWeapon\(id, priority\) \{[\s\S]*?\n\}/, `export async function loadWeapon(id) {
  return { build: () => forgeBlade(id), update: null };
}

// A plain arming sword, varied per id: tip at y = 0 (it goes into the ground), pommel on top.
// Steel blade with a ridge, iron guard, wrapped grip, brass pommel. Nobody's character, nobody's game.
const bladeMats = {};
function mat(key, opts) { return (bladeMats[key] ||= new THREE.MeshStandardMaterial(opts)); }
function forgeBlade(id) {
  const n = Number(String(id).split('-')[1]) || 0;
  const r = (k) => seeded(n * 7.7 + k);
  const L = 0.95 + 0.28 * r(1), W = 0.055 + 0.03 * r(2), T = 0.012, tip = 0.14 + 0.1 * r(3);
  const steel = mat('steel', { color: 0x8d96a6, metalness: 1, roughness: 0.42 });
  const iron = mat('iron', { color: 0x4a4f5a, metalness: 0.9, roughness: 0.5 });
  const grip = mat('grip', { color: 0x2b1d14, metalness: 0, roughness: 0.85 });
  const brass = mat('brass', { color: 0xb89660, metalness: 1, roughness: 0.38 });
  const g = new THREE.Group();
  // blade: a flat diamond section, tapering to a point
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(W / 2, tip); s.lineTo(W / 2 * (0.86 + 0.1 * r(4)), L); s.lineTo(-W / 2 * (0.86 + 0.1 * r(4)), L); s.lineTo(-W / 2, tip); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: T, bevelEnabled: true, bevelThickness: T * 0.6, bevelSize: W * 0.12, bevelSegments: 1 });
  geo.translate(0, 0, -T / 2); geo.computeVertexNormals();
  const blade = new THREE.Mesh(geo, steel); g.add(blade);
  // guard: straight or slightly swept
  const gw = 0.2 + 0.12 * r(5);
  const guard = new THREE.Mesh(new THREE.BoxGeometry(gw, 0.028, 0.04), iron); guard.position.y = L + 0.014; g.add(guard);
  if (r(6) > 0.5) for (const sx of [-1, 1]) { const q = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), iron); q.position.set(sx * gw / 2, L + 0.014, 0); g.add(q); }
  const gl = 0.16 + 0.08 * r(7);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.019, gl, 12), grip); handle.position.y = L + 0.028 + gl / 2; g.add(handle);
  const pommel = new THREE.Mesh(r(8) > 0.5 ? new THREE.SphereGeometry(0.032, 16, 12) : new THREE.CylinderGeometry(0.03, 0.03, 0.03, 8), brass);
  pommel.position.y = L + 0.028 + gl + 0.022; g.add(pommel);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.scale.setScalar(1.25);
  return g;
}`],
]);

// the smithy names its rack blades and loads a fan axe for the chopping log: our blade there, no names
patch('src/scene/forge.js', [
  ["const RACK_NAMES = { oathkeeper: 'Oathkeeper', purenail: 'Pure Nail', chaos: 'Blades of Chaos' };", 'const RACK_NAMES = {};'],
  ["loadWeapon('leviathan', 15)", "loadWeapon('forged-9', 15)"],
  ["console.error('leviathan failed'", "console.error('log blade failed'"],
]);

// ---------- sound off by default, own storage keys ----------
patch('src/audio.js', [
  ["const KEY = 'kilic-ses';", "const KEY = 'proto2-forge-sound';"],
  ['let enabled = true;', 'let enabled = false;'],
  ["enabled = localStorage.getItem(KEY) !== 'off';", "enabled = localStorage.getItem(KEY) === 'on';"],
]);
patch('src/ui.js', [
  ["let stored = true;\n  try { stored = localStorage.getItem('kilic-ses') !== 'off'; }", "let stored = false;\n  try { stored = localStorage.getItem('proto2-forge-sound') === 'on'; }"],
  ["return localStorage.getItem(k) === '1';", "return localStorage.getItem('proto2-' + k) === '1';"],
  ["localStorage.setItem(k, '1');", "localStorage.setItem('proto2-' + k, '1');"],
]);

// ---------- English first, shared language key with the portfolio ----------
const repoRows = proof.shown.slice(0, 5).map((r) => `<li><b>${r.label}</b><span>${r.count} PR</span><em>${r.example.title.replace(/</g, '&lt;').replace(/'/g, '&#39;')}</em></li>`).join('');
patch('src/i18n.js', [
  ["const STORE = 'rz-lang';", "const STORE = 'proto2-lang';"],
  ["start = localStorage.getItem(STORE) === 'en' ? 'en' : 'tr'; } catch { start = 'tr'; }", "start = localStorage.getItem(STORE) === 'tr' ? 'tr' : 'en'; } catch { start = 'en'; }"],
  ["if (next === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');", "if (next === 'tr') u.searchParams.set('lang', 'tr'); else u.searchParams.delete('lang');"],
  [/'oss\.stats': '[^\n]*',/, `'oss.stats': '<span><b>${proof.headline_merged}</b> merged PRs</span><span><b>${proof.headline_repos}</b> projects</span><span>counted ${proof.asof}</span>',`],
  [/'oss\.repos': `[\s\S]*?`,/, `'oss.repos': '${repoRows}',`],
  ['I graduate in June 2027.', 'I graduate in 2027.'],
  [/'credits\.fine': '[^\n]*',/, `'credits.fine': 'The swords are built in code (procedural geometry) for this prototype; the fan-made models of the live site are gone. Textures from Poly Haven (CC0). Sound sources are <a href="${UP}assets/audio/CREDITS.txt">listed separately</a>. Fonts: Cormorant Garamond and EB Garamond (OFL). The scene runs on three.js and GSAP.',`],
  ["brand: 'I build games, tools and AI systems.',", "brand: 'The forge: a WebGL case study, prototype v2.',\n  'nav.back': '← Portfolio',\n  'study': STUDY_EN,"],
  ['const EN = {', `const STUDY_EN = '<b>How this scene loads.</b> Scene code in three bundles instead of thirty requests; the smithy loads only when you scroll down; the swords are built in code, so they cost no download. Sound stays off until you turn it on.';\nconst EN = {`],
]);

// ---------- bundle ----------
rmSync(join(out, 'dist'), { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const vendor = join(repo, 'vendor');
const q = (p) => JSON.stringify(p);
execSync(['npx --yes esbuild@0.28.2 src/main.js src/i18n.js',
  '--bundle --format=esm --splitting --minify --target=es2020', `--outdir=${q(join(out, 'dist'))}`, '--entry-names=[name] --chunk-names=[name]-[hash]',
  `--alias:three=${q(join(vendor, 'three/build/three.module.js'))}`,
  `--alias:three/addons=${q(join(vendor, 'three/examples/jsm'))}`,
  `--alias:gsap=${q(join(vendor, 'gsap/index.js'))}`,
  '--external:meshopt-decoder', '--legal-comments=none --log-level=warning'].join(' '), { cwd: tmp, stdio: 'inherit' });

// ---------- page ----------
let html = readFileSync(join(repo, 'index.html'), 'utf8');
const rep = (a, b, all) => {
  const hit = typeof a === 'string' ? html.includes(a) : a.test(html);
  if (!hit) throw new Error(`index.html: target not found: ${String(a).slice(0, 80)}`);
  html = all ? html.split(a).join(b) : html.replace(a, b);
};
// private / unverified projects out of the field
for (const slug of ['suspicious-delicacies', 'bilim-dedektifi', 'code-enigma']) {
  rep(new RegExp(`\\n\\s*<article class="entry" id="${slug}">[\\s\\S]*?</article>`), '');
}
// fan renders out (the smithy render is ours)
rep(/\n\s*<img class="thumb" src="assets\/thumbs\/(?!forge)[^"]+"[^>]*>/g, '');
rep(/(src|href)="assets\//g, `$1="${UP}assets/`);
rep(/href="yazilar\//g, `href="${UP}yazilar/`);
rep("'<link rel=\"stylesheet\" href=\"styles.css?v=' + VERSION + '\">'", `'<link rel="stylesheet" href="${UP}styles.css?v=' + VERSION + '"><link rel="stylesheet" href="forge.css?v=' + VERSION + '">'`);
rep("'./vendor/three/examples/jsm/libs/meshopt_decoder.module.js'", `'${UP}vendor/three/examples/jsm/libs/meshopt_decoder.module.js'`);
rep('<link rel="modulepreload" href="vendor/', `<link rel="modulepreload" href="${UP}vendor/`);
rep('<noscript><link rel="stylesheet" href="styles.css">', `<noscript><link rel="stylesheet" href="${UP}styles.css">`);
rep('data-sound-toggle aria-pressed="true">Ses açık</button>', 'data-sound-toggle aria-pressed="false">Ses kapalı</button>');
rep('content="https://rizgarozan.github.io/og.jpg"', 'content="https://rizgarozan.github.io/prototip/img/og.jpg"');
rep(/<meta property="og:image:alt" content="[^"]*">/, '<meta property="og:image:alt" content="Moonlit ruins and plain steel swords planted in the ground">');
rep('<title>Rızgar Ozan</title>', '<title>The forge · Rızgar Ozan (prototype v2)</title>\n<meta name="robots" content="noindex">');
rep('<a class="link" href="#/demirhane" data-i18n="nav.forge">Demirhane</a>', `<a class="link back" href="../" data-i18n="nav.back">← Portfolyo</a>\n    <a class="link" href="#/demirhane" data-i18n="nav.forge">Demirhane</a>`);
rep('<span class="brand-line" data-i18n="brand">Oyunlar, araçlar ve yapay zekâ sistemleri geliştiriyorum.</span>', '<span class="brand-line" data-i18n="brand">Demirhane: bir WebGL vaka çalışması, prototip v2.</span>');
rep('<html lang="tr">', '<html lang="tr" class="proto2-forge">');
// numbers on the forge's board: the same source as the portfolio
rep(/<!-- measured with gh on 2026-11-09[\s\S]*?-->\n\s*/, '');
rep(/<p class="stats" data-i18n="oss.stats">[\s\S]*?<\/p>/, `<p class="stats" data-i18n="oss.stats"><span><b>${proof.headline_merged}</b> birleşen PR</span><span><b>${proof.headline_repos}</b> proje</span><span>${proof.asof} sayımı</span></p>`);
rep(/<ul class="repos" lang="en" data-i18n="oss.repos">[\s\S]*?<\/ul>/, `<ul class="repos" lang="en" data-i18n="oss.repos">${repoRows}</ul>`);
rep('Haziran 2027’de mezun oluyorum.', '2027’de mezun oluyorum.');
rep(/<p class="fine" data-i18n="credits.fine">[\s\S]*?<\/p>/, `<p class="fine" data-i18n="credits.fine">Kılıçlar bu prototip için kodla üretildi (prosedürel geometri); canlı sitedeki hayran yapımı modeller çıkarıldı. Dokular Poly Haven’dan (CC0). Ses kaynakları <a href="${UP}assets/audio/CREDITS.txt">ayrıca listelendi</a>. Yazı tipleri Cormorant Garamond ve EB Garamond (OFL), sahne three.js ve GSAP ile çalışıyor.</p>`);
// the case-study note, bottom left
rep('<details class="sources" id="referanslar">', `<p class="study" data-i18n="study"><b>Bu sahne nasıl yükleniyor.</b> Sahne kodu otuz istek yerine üç pakette; demirhane yalnız aşağı kaydırınca yükleniyor; kılıçlar kodla üretildiği için indirme maliyeti yok. Sesi siz açana kadar ses yok.</p>\n<details class="sources" id="referanslar">`);
writeFileSync(join(out, 'index.html'), html);
rmSync(tmp, { recursive: true, force: true });
for (const f of readdirSync(join(out, 'dist'))) console.log(`forge/dist/${f}  ${(statSync(join(out, 'dist', f)).size / 1024).toFixed(0)} KB`);
