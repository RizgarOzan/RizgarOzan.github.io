import { prelink } from './prelink.js';
import { fieldAssets } from './data.js';
import { requestMesh } from './mesh.js';
import { init } from './ui.js';

// Keep navigation and the list available if the WebGL module fails.
// Continue the two priority preloads from the document once WebGL is available.
// The browser can fetch the rest while the renderer starts and the first
// meshes decode. Save-data and 2G keep the loader's sequential queue.
let requested = false;
function prefetchField() {
  if (requested || navigator.connection?.saveData || /(^|-)2g$/.test(navigator.connection?.effectiveType)) return;
  requested = true;
  if (window.DecompressionStream) prelink(document.getElementById('scene').getContext('webgl2'));
  for (const asset of fieldAssets) {
    if (window.DecompressionStream) { requestMesh(asset); continue; }
    const link = document.createElement('link');
    Object.assign(link, { rel: 'preload', as: 'fetch', href: asset, crossOrigin: 'anonymous', fetchPriority: 'low' });
    document.head.appendChild(link);
  }
}
let scene;
init(async () => {
  const module = import('./main.js');
  prefetchField();
  const { start } = await module;
  // The reader may have taken the exit while the module was in flight.
  if (document.body.classList.contains('is-list')) return;
  if (!scene) {
    // Leave bandwidth for the engine first. The maps can transfer while
    // WebGL compiles the outdoor materials and generates reflections.
    for (const channel of ['diff', 'nor_gl', 'arm']) {
      const ground = document.createElement('link');
      Object.assign(ground, { rel: 'preload', as: 'fetch', href: 'assets/textures/brown_mud_rocks_01/' + channel + '_256.webp', crossOrigin: 'anonymous' });
      document.head.appendChild(ground);
    }
    scene = start();
  }
  await scene;
});
