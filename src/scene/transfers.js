const pending = new Map();

// Use the union of the concurrent transfers, not the sum of their durations.
// Only opt in near the measured 100 ms / 20 Mbps profile.
export function shouldOverlap(nav, resources, connection) {
  if (!nav || nav.responseStart < 80 || nav.responseStart > 300 ||
      connection?.saveData || (connection?.effectiveType && connection.effectiveType !== '4g') ||
      (connection?.downlink ?? 10) < 3) return false;
  const files = ['scene.bin', 'forge-core.bin'].map(name =>
    resources.find(r => r.name.split('?')[0].endsWith('/' + name)));
  if (files.some(r => !r || !r.transferSize || r.responseEnd <= r.responseStart)) return false;
  const start = Math.min(...files.map(r => r.responseStart));
  const end = Math.max(...files.map(r => r.responseEnd));
  const mbps = (files[0].transferSize + files[1].transferSize) * .008 / (end - start);
  return mbps >= 9 && mbps <= 17.5 && end - start >= 520;
}

export function overlapRoom() {
  const nav = performance.getEntriesByType('navigation')[0];
  if (!nav || new URL(nav.name).hash !== '#/demirhane' || location.hash !== '#/demirhane' ||
      document.hidden || !shouldOverlap(nav, performance.getEntriesByType('resource'), navigator.connection)) return;
  for (const url of ['assets/env/forge-detail.bin?v=1', 'assets/weapons/purenail.glb', 'assets/weapons/leviathan.glb']) {
    pending.set(url, fetch(url).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null));
  }
}

export function takeTransfer(url) {
  const bytes = pending.get(url);
  pending.delete(url);
  return bytes;
}
