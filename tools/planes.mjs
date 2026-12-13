// Pick a lossless layout per buffer view. For repeated vertex data, gzip
// often finds longer matches in byte planes than in the meshopt stream.
import { gzipSync } from 'node:zlib';
import { MeshoptDecoder } from '../vendor/three/examples/jsm/libs/meshopt_decoder.module.js';
import { restorePlanes } from '../src/planes.js';
await MeshoptDecoder.ready;

function compressView(x, src) {
  const { count, byteStride: stride } = x;
  const raw = Buffer.alloc(count * stride);
  MeshoptDecoder.decodeGltfBuffer(raw, count, stride, src, x.mode, x.filter);
  let best = gzipSync(src).length - 60;
  let choice;
  for (const lag of [0, 1, 2, 4, 8]) {
    const delta = Buffer.from(raw);
    const step = lag * stride;
    if (step) {
      if (stride === 8) {
        for (let i = step; i < raw.length; i += 2) delta.writeUInt16LE((raw.readUInt16LE(i) - raw.readUInt16LE(i - step)) & 65535, i);
      } else {
        for (let i = step; i < raw.length; i++) delta[i] -= raw[i - step];
      }
    }
    for (const width of lag ? [1] : [1, 2, stride]) {
      const data = Buffer.alloc(raw.length);
      for (let j = 0; j < stride; j++) for (let i = 0; i < count; i++) {
        data[(j - j % width) * count + i * width + j % width] = delta[i * stride + j];
      }
      const bytes = gzipSync(data, { level: 9 }).length;
      if (bytes < best) {
        choice = { data, raw, params: [count, stride, width, lag] };
        best = bytes;
      }
    }
  }
  return choice;
}

export function packMesh(file) {
  const jsonEnd = 20 + file.readUInt32LE(12);
  const doc = JSON.parse(file.subarray(20, jsonEnd));
  const binary = file.subarray(jsonEnd + 8);
  const parts = [], planes = [];
  let size = 0;
  for (const view of doc.bufferViews) {
    const x = view.extensions?.EXT_meshopt_compression;
    const source = x || view;
    const at = source.byteOffset || 0;
    let part = binary.subarray(at, at + source.byteLength);
    const pick = x?.mode === 'ATTRIBUTES' && part.length > 400 ? compressView(x, part) : null;
    if (pick) {
      const check = Buffer.from(pick.data);
      restorePlanes(check, [[0, ...pick.params]]);
      if (!check.equals(pick.raw)) throw new Error('Vertex round trip failed');
      planes.push([size, ...pick.params]);
      part = pick.data;
      delete view.extensions.EXT_meshopt_compression;
      if (!Object.keys(view.extensions).length) delete view.extensions;
      view.buffer = 0;
      view.byteOffset = size;
      view.byteStride = x.byteStride;
    } else source.byteOffset = size;
    const pad = (4 - part.length % 4) % 4;
    parts.push(part, Buffer.alloc(pad));
    size += part.length + pad;
  }
  doc.buffers[0].byteLength = size;
  const json = Buffer.from(JSON.stringify(doc));
  const jsonSize = (json.length + 3) & ~3;
  const header = Buffer.alloc(jsonSize + 28, 32);
  file.copy(header, 0, 0, 20);
  header.writeUInt32LE(header.length + size, 8);
  header.writeUInt32LE(jsonSize, 12);
  json.copy(header, 20);
  header.writeUInt32LE(size, 20 + jsonSize);
  header.writeUInt32LE(0x004e4942, 24 + jsonSize);
  for (const p of planes) p[0] += header.length;
  return { body: Buffer.concat([header, ...parts]), planes };
}
