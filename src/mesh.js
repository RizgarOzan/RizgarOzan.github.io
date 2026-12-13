import { restorePlanes } from './planes.js';

// Decompress while downloading. Dispatch complete GLBs to the parser
// without waiting for the remainder. Each GLB stores its length at byte 8.
const waiting = new Map();
let started = false;

export function requestMesh(url) {
  if (!waiting.has(url)) {
    let resolve;
    const promise = new Promise(done => { resolve = done; });
    waiting.set(url, { promise, resolve });
  }
  if (!started) {
    started = true;
    unpack().catch(error => console.warn("Using original models", error)).finally(() => {
      // The loader uses the individual GLB for any absent or damaged entry.
      for (const entry of waiting.values()) entry.resolve(null);
    });
  }
  return waiting.get(url).promise;
}

export function takeMesh(url) {
  return requestMesh(url).finally(() => waiting.delete(url));
}

async function unpack() {
  const response = await fetch('assets/field/scene.bin?v=3');
  if (!response.ok) throw new Error('Scene archive unavailable');
  const reader = response.body.pipeThrough(new DecompressionStream('gzip')).getReader();
  const decoder = new TextDecoder();
  let buffer = new Uint8Array(1024 * 1024), used = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (used + value.length > buffer.length) {
      const next = new Uint8Array(Math.max(buffer.length * 2, used + value.length));
      next.set(buffer.subarray(0, used));
      buffer = next;
    }
    buffer.set(value, used);
    used += value.length;
    while (used) {
      const offset = buffer.subarray(0, used).indexOf(0) + 1;
      if (!offset || used < offset + 12) break;
      const length = new DataView(buffer.buffer).getUint32(offset + 8, true);
      if (length < 12 || length > 8000000) throw new Error('Invalid GLB size');
      const end = offset + length;
      if (used < end) break;
      const [url, planes] = JSON.parse(decoder.decode(buffer.subarray(0, offset - 1)));
      const data = buffer.slice(offset, end);
      restorePlanes(data, planes);
      waiting.get(url)?.resolve(data.buffer);
      buffer.copyWithin(0, end, used);
      used -= end;
    }
  }
}
