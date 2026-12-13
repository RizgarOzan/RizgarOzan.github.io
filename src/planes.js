// Inverse of tools/planes.mjs. Restore the original quantised bytes in
// place before handing the self-contained model to GLTFLoader.
export function restorePlanes(data, planes) {
  for (const [at, count, stride, width, lag] of planes) {
    const bytes = data.subarray(at, at + count * stride);
    const src = new Uint8Array(bytes);
    for (let j = 0; j < stride; j++) for (let i = 0; i < count; i++) {
      bytes[i * stride + j] = src[(j - j % width) * count + i * width + j % width];
    }
    if (!lag) continue;
    const values = stride === 8 ? new Uint16Array(bytes.buffer, bytes.byteOffset, bytes.length / 2) : bytes;
    const step = lag * stride / values.BYTES_PER_ELEMENT;
    for (let k = step; k < values.length; k++) values[k] += values[k - step];
  }
}
