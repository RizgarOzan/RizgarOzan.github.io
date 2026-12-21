// Bundle the HTML interface separately from the automatically loaded scene and forge.
// Keep the decoder external so its worker functions retain their source.
// Usage: node tools/build.mjs        (fetches esbuild once through npx)
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// The static host does not gzip GLB responses. Pack only first-view meshes.
import { packMesh } from './planes.mjs';
import { gzipSync, gunzipSync } from 'node:zlib';
// The citadel is built in the browser. Only the plaza and project meshes travel.
const field = ['field/impact-a', 'weapons/buster', 'weapons/rebellion', 'field/chaos',
  'field/oathkeeper', 'field/revolver', 'field/zangetsu', 'field/master'];
const blocks = field.map(path => {
  const url = 'assets/' + path + '.glb';
  const { body, planes } = packMesh(readFileSync(join(root, url)));
  return Buffer.concat([Buffer.from(JSON.stringify([url, planes]) + '\0'), body]);
});
const sceneFile = join(root, 'assets/field/scene.bin');
const scene = Buffer.concat(blocks);
const packed = gzipSync(scene, { level: 9 });
// Keep a smaller lossless archive only while every decoded byte matches.
let reuse = false;
try {
  const existing = readFileSync(sceneFile);
  reuse = existing.length < packed.length && gunzipSync(existing).equals(scene);
} catch { /* A missing or invalid archive is rebuilt below. */ }
if (!reuse) writeFileSync(sceneFile, packed);
const vendor = join(root, 'vendor');

const q = (p) => JSON.stringify(p);
// Hook only the link step, leaving the vendored engine intact.
const stock = readFileSync(join(vendor, 'three/build/three.module.js'), 'utf8');
const start = stock.indexOf('const glVertexShader = WebGLShader(');
const end = stock.indexOf('function onFirstUse(', start);
if (start < 0 || end < start || !stock.includes('const program = gl.createProgram();')) {
  throw new Error('Review the WebGLProgram prelink hook for this Three.js version');
}
const link = stock.slice(start,end).replace('const glVertexShader','glVertexShader').replace('const glFragmentShader','glFragmentShader');
const linked = stock.slice(0,start).replace('const program = gl.createProgram();','let program;') + `
  let glVertexShader, glFragmentShader;
  const cached = parameters.index0AttributeName === undefined && !parameters.morphTargets
    && takeProgram(gl, vertexGlsl, fragmentGlsl);
  if (cached) {
    ({ program, vs: glVertexShader, fs: glFragmentShader } = cached);
  } else {
    program = gl.createProgram();
    ${link}
  }
` + stock.slice(end);
const engine = join(root, 'dist', 'engine-' + process.pid + '.js');
writeFileSync(engine, "import { takeProgram } from '../src/prelink.js';\n" + linked, { flag: 'wx' });
try {
execSync([(process.env.ESBUILD_BINARY_PATH ? q(process.env.ESBUILD_BINARY_PATH) : 'npx --yes esbuild@0.28.2') + ' main=src/portfolio.js',
  '--bundle --format=esm --splitting --minify --target=es2020 --outdir=dist --entry-names=[name] --chunk-names=[name]-[hash]',
  `--alias:three=${q(engine)}`,
  `--alias:three/addons=${q(join(vendor, 'three/examples/jsm'))}`,
  `--alias:gsap=${q(join(vendor, 'gsap/index.js'))}`,
  // the meshopt decoder builds its workers from its own functions' source text, which minifying
  // breaks: it stays a separate, untouched file (index.html maps the specifier to vendor/)
  '--external:meshopt-decoder',
  '--legal-comments=none --log-level=warning'].join(' '), { cwd: root, stdio: 'inherit' });
 } finally { rmSync(engine); }
// The landing scene and its shared chunks start in one round trip. Keep the
// forge lazy. Replace the old hints only after a successful build.
const dist = join(root, 'dist');
const chunks = new Set();
const generated = new Set();
function visit(name, preload = true) {
  if (generated.has(name) && (!preload || chunks.has(name))) return;
  generated.add(name);
  if (preload) chunks.add(name);
  const code = readFileSync(join(dist, name), 'utf8');
  for (const match of code.matchAll(/"\.\/((?:chunk|main|forge|storm|visitor)-[A-Z0-9]+\.js)"/g)) {
    visit(match[1], preload && !/^(forge|storm|visitor)-/.test(match[1]));
  }
}
visit('main.js');
const page = join(root, 'index.html');
const html = readFileSync(page, 'utf8');
const files = Array.from(chunks).filter(f => f !== 'main.js').map(f => 'dist/' + f);
const forge = [...generated].find(name => name.startsWith('forge-'));
if (!forge) throw new Error('Missing forge module');
const head = html.replace(/const forgeModule = .*?;/, "const forgeModule = 'dist/" + forge + "';").replace(/const sceneModules = .*?;/, 'const sceneModules = ' + JSON.stringify(files) + ';');
if (!head.includes('const sceneModules = ') || !files.length) throw new Error('Missing scene preload hints');
// Keep the first paint independent of stylesheet round trips.
const css = ['styles.css', 'portfolio.css'].map(name => readFileSync(join(root, name), 'utf8')).join('\n');
const compiler = process.env.ESBUILD_BINARY_PATH ? q(process.env.ESBUILD_BINARY_PATH) : 'npx --yes esbuild@0.28.2';
execSync(compiler + ' --bundle --minify --target=es2020 --outfile=dist/landscape.js --log-level=warning', {
  cwd: root, input: `import {buildLandscape} from './src/scene/landscape.js';
    const data = buildLandscape();
    postMessage(data, Object.values(data).map(array => array.buffer));
    close();`,
});
const styles = execSync(compiler + ' --loader=css --minify-whitespace --charset=utf8', {
  cwd: root, input: css, encoding: 'utf8',
}).trim();
const block = /<style id="site-css">[\s\S]*?<\/style>/;
if (!block.test(head) || !styles) throw new Error('Missing site styles');
writeFileSync(page, head.replace(block, () => '<style id="site-css">' + styles + '</style>'));
for (const name of readdirSync(dist)) {
  if (/^(chunk|main|forge|storm|visitor)-[A-Z0-9]+\.js$/.test(name) && !generated.has(name)) rmSync(join(dist, name));
}
for (const f of readdirSync(join(root, 'dist'))) console.log(`dist/${f}  ${(statSync(join(root, 'dist', f)).size / 1024).toFixed(0)} KB`);
