import { takeTransfer } from './transfers.js';
import { gltfLoader } from './loader.js';

const original = 'assets/env/forge-fast.glb';

async function unpack(part) {
  const url = 'assets/env/forge-' + part + '.bin?v=1';
  const pending = takeTransfer(url);
  const bytes = pending && await pending;
  const response = bytes ? new Response(bytes) : await fetch(url);
  if (!response.ok) throw new Error('Missing forge ' + part);
  const stream = response.body.pipeThrough(new DecompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function details(base, size, start) {
  const bytes = base.slice(0, size);
  // Switch the scene header to the remaining nodes. Shared views stay in place.
  for (let i = 0; i < start; i++) bytes[i] ^= base[size + i];
  try {
    const delta = await unpack('detail');
    if (delta.length !== size - start) throw new Error('Incomplete forge detail');
    for (let i = 0; i < delta.length; i++) bytes[start + i] |= delta[i];
    return await gltfLoader.parseAsync(bytes.buffer, '');
  } catch {
    const response = await fetch(original);
    const full = new Uint8Array(await response.arrayBuffer());
    if (!response.ok || full.length !== size) throw new Error('Missing forge fallback');
    bytes.set(full.subarray(start), start);
    return gltfLoader.parseAsync(bytes.buffer, '');
  }
}

export async function loadRoom() {
  if (window.DecompressionStream) {
    try {
      const pending = window.roomBytes;
      delete window.roomBytes;
      const base = pending ? new Uint8Array(await pending) : await unpack('core');
      const header = new DataView(base.buffer);
      const size = header.getUint32(8, true);
      const start = 28 + header.getUint32(12, true);
      if (size + start !== base.length) throw new Error('Incomplete forge core');
      const model = await gltfLoader.parseAsync(base.buffer.slice(0, size), '');
      model.details = () => details(base, size, start);
      return model;
    } catch { /* Use the complete GLB if the archive is unavailable. */ }
  }
  return gltfLoader.loadAsync(original);
}
