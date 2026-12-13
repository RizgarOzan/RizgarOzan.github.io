// Build the distant models from the originals. Uses the same dependencies as parts-lod.mjs.
// Run from the repository root after updating assets: node tools/field-lod.mjs
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { statSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const cache = execSync('npm config get cache', { encoding: 'utf8' }).trim();
const base = readdirSync(join(cache, '_npx')).map((d) => join(cache, '_npx', d, 'node_modules')).find((d) => existsSync(join(d, '@gltf-transform/functions')));
if (!base) throw new Error('run tools/optimize-assets.sh once so npx fetches @gltf-transform/cli');
const require = createRequire(join(base, 'x.js'));
const { NodeIO } = require('@gltf-transform/core');
const { ALL_EXTENSIONS } = require('@gltf-transform/extensions');
const { weld, simplifyPrimitive, meshopt, textureCompress, prune } = require('@gltf-transform/functions');
const { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } = require('meshoptimizer');
const sharp = require('sharp');
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

import { mkdirSync } from 'node:fs';

const dest = 'assets/field';
mkdirSync(dest, { recursive: true });
const jobs = [
  // source, triangle ratio, maximum geometric error, texture size
  ['env/impact-a', .28, .004],
  ['env/ruins-far', 1, 0],
  ['weapons/oathkeeper', .23, .002, 256],
  ['weapons/chaos', 1, 0, 256],
  ['weapons/revolver', .6, .001, 256],
  ['weapons/zangetsu', .62, .001, 256],
  ['weapons/master', .8, .001, 256],
];
for (const [source, ratio, error, size] of jobs) {
  const input = 'assets/' + source + '.glb';
  const output = dest + '/' + source.split('/')[1] + '.glb';
  const doc = await io.read(input);
  // Distant blocks must stay intact. Only their outline is visible in the fog.
  if (source === 'env/ruins-far') {
    const silhouette = doc.createMaterial('stone_far_flat');
    for (const mesh of doc.getRoot().listMeshes()) {
      for (const prim of mesh.listPrimitives()) {
        prim.setMaterial(silhouette);
        for (const key of prim.listSemantics()) if (key !== 'POSITION') prim.setAttribute(key, null);
      }
    }
    await doc.transform(weld());
  }
  if (size) {
    await doc.transform(textureCompress({ encoder: sharp, targetFormat: 'png' }));
    await doc.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 80, resize: [size, size] }));
  }
  if (ratio < 1) {
    await doc.transform(weld());
    for (const mesh of doc.getRoot().listMeshes()) {
      for (const prim of mesh.listPrimitives()) {
        if (prim.getIndices().getCount() > 1200) simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio, error });
      }
    }
  }
  await doc.transform(prune({ keepLeaves: true }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  await io.write(output, doc);
  console.log(output, statSync(input).size, '->', statSync(output).size);
}
