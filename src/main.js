import { overlapRoom } from './scene/transfers.js';
import { gsap } from 'gsap';
import { buildLandscape } from './scene/landscape.js';
import { createWorld } from './scene/world.js';
import { createField } from './scene/field.js';
import { warm, warmPasses } from './scene/warm.js';
import * as ui from './ui.js';
import { clearPrograms, prepareForgePrograms } from './prelink.js';
import { createAudio } from './audio.js';
import { bindSky } from './sky.js';
import { fieldAssets } from './data.js';
import { loadRoom } from './scene/room.js';
import { linkSpeed, prepareModel } from './scene/loader.js';

const body = document.body;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The field is the default view. Only build the renderer once.
export async function start() {
  const canvas = document.getElementById('scene');
  const lite = navigator.connection?.saveData === true || /(^|-)2g$/.test(navigator.connection?.effectiveType)
    || (window.matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 820);

  const maxPR = Math.min(window.devicePixelRatio, lite ? 1.25 : 1.75);
  const canPrefetch = !navigator.connection?.saveData && !/(^|-)2g$/.test(navigator.connection?.effectiveType);
  const prefetchRoom = !lite && !document.hidden && !location.hash && matchMedia('(pointer: fine)').matches;
  // Decode the room alongside the field, before the renderer bakes reflections.
  // On a slow start, avoid decoding both scenes at once. Direct links and
  // explicit requests still take priority over background preparation.
  const deferRoom = prefetchRoom && performance.now() > 3000;
  let earlyRoom = (prefetchRoom && !deferRoom) || ui.wantsForge() ? loadRoom().catch(() => null) : null;
  if (canPrefetch) {
    for (const url of fieldAssets) prepareModel(url);
    // Let the decoder workers start before generating the reflection map.
    await new Promise(r => setTimeout(r, 0));
  }
  const pending = window.landscapeReady;
  delete window.landscapeReady;
  // The worker stops before the synchronous fallback runs. A slow worker
  // must never cause two copies of the city to be built at the same time.
  const landscape = (await pending) || buildLandscape();
  const cameraStart = performance.now();
  const world = createWorld(canvas, { lite, maxPR, reducedMotion, landscape });
  overlapRoom();
  const updateSky = bindSky(world);
  const audio = createAudio();
  // Each project rises into view as its model arrives.
  const field = createField(world, {
    reducedMotion,
    audio,
    onOpened: ui.showEntry,
    onClosing: ui.closing,
  });
  // The room can be ready before the visitor scrolls.
  let forge = null;
  if (new URLSearchParams(location.search).has('debug')) window.__site = { field, world, gsap, get forge() { return forge; } };

  // A tap or click opens; a drag (while a weapon is open) turns it.
  let down = null;
  canvas.addEventListener('pointermove', (e) => field.pointerMove(e.clientX, e.clientY));
  canvas.addEventListener('pointerleave', () => field.pointerLeave());
  // Any input hurries the opening camera move.
  const hurry = () => field.hurry();
  window.addEventListener('keydown', hurry);
  canvas.addEventListener('pointerdown', (e) => {
    hurry();
    down = { x: e.clientX, y: e.clientY };
    field.pointerDown(e.clientX);
  });
  // A cancelled pointer (the browser took the gesture) only ends the drag; it never clicks.
  window.addEventListener('pointercancel', () => { field.pointerUp(); down = null; });
  window.addEventListener('pointerup', (e) => {
    field.pointerUp();
    if (!down || e.target !== canvas) { down = null; return; }
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    down = null;
    if (moved > 6) return;
    if (field.state === 'forge' && forge) {
      field.pointerMove(e.clientX, e.clientY);
      const i = forge.pick(field.ndc);
      if (i >= 0) ui.go(i);
      return;
    }
    if (field.state !== 'home') return;
    const i = field.pickAt(e.clientX, e.clientY);
    if (i >= 0) ui.go(i);
  });
  // Scroll or swipe down into the smithy, back up to the field.
  let wheelLock = 0;
  window.addEventListener('wheel', (e) => {
    if (body.classList.contains('is-list')) return;
    hurry();
    if (e.target.closest?.('.panel, .sources, .palette') || Math.abs(e.deltaY) < 12 || performance.now() < wheelLock) return;
    wheelLock = performance.now() + 900;
    ui.dig(Math.sign(e.deltaY));
    if (ui.wantsForge()) loadForge();
  }, { passive: true });
  let touchY = null;
  canvas.addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; }, { passive: true });
  canvas.addEventListener('touchend', (e) => {
    if (touchY === null) return;
    const dy = touchY - e.changedTouches[0].clientY;
    touchY = null;
    if (Math.abs(dy) > 70) {
      ui.dig(Math.sign(dy));
      if (ui.wantsForge()) loadForge();
    }
  }, { passive: true });
  window.addEventListener('resize', () => { world.resize(); updateSky(); field.relayout(); });
  // The room and module can load together. Keep the decorative weapons
  // off the network until the visitor actually requests the smithy.
  let forgeJob, startWeapons, allowRoomDraw;
  // The room can decode now. Give the first outdoor frame priority on the GPU
  // unless the URL or a visitor has already requested the forge.
  const firstDraw = new Promise(resolve => { allowRoomDraw = resolve; });
  const weaponsWanted = new Promise(resolve => { startWeapons = resolve; });
  function loadForge(background = false) {
    if (!background) { allowRoomDraw(); startWeapons(); }
    if (forgeJob) return;
    const roomDraw = firstDraw.then(() => prepareForgePrograms(world.renderer.getContext()));
    const wait = background && deferRoom ? firstDraw : Promise.resolve();
    const roomLoad = earlyRoom || wait.then(loadRoom).catch(() => null);
    earlyRoom = null;
    forgeJob = wait.then(() => import('./scene/forge.js'))
      .then(({ createForge }) => createForge(world, { audio, reducedMotion, roomLoad, roomDraw, weaponsWanted }))
      .then((f) => {
        forge = f;
        field.attachForge(f);
        ui.attachForge(f);
        if (!background) return f.bladesReady;
      }).catch((err) => {
        forgeJob = null;
        console.error('forge failed to load', err);
        if (ui.wantsForge()) ui.fallback();
      });
  }
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
  window.addEventListener('hashchange', () => { if (!body.classList.contains('is-list') && ui.wantsForge()) loadForge(); });
  window.addEventListener('rz:scene', () => {
    if (ui.wantsForge()) loadForge();
    world.resize();
    updateSky();
    field.relayout();
  });
  if (ui.wantsForge()) loadForge();
  else if (prefetchRoom) loadForge(true);

  // The camera runs alongside the downloads. A single late asset must never
  // keep the other projects or navigation waiting for another landing pass.
  ui.progress(0.3);
  world.upgradeGround(256);
  // Compile pass programs and wait briefly for the first model in parallel.
  // On synchronous drivers, let the in-flight meshes join the first draw
  // before that draw can block decoding on the main thread.
  const first = field.front;
  const cap = new Promise(resolve => setTimeout(resolve, world.parallel ? 100 : 350));
  const programs = Promise.all([
    warm(world, world.scene, { shadows: ['depth'] }),
    warmPasses(world),
  ]).then(() => ui.progress(0.7));
  await Promise.all([programs, Promise.race([first, cap])]);
  world.shown = true;
  ui.progress(1);
  body.classList.remove('is-loading', 'pre-intro', 'pre-ui');
  ui.attach(field, audio);
  // The camera glides while the driver compiles. On a slow first draw
  // open at the final pose instead of spending another frame catching up.
  const intro = field.intro((performance.now() - cameraStart) / 1000);
  if (location.hash.length > 1) field.hurry();
  intro.then(() => ui.introDone());
  field.planted.then(() => audio.preload());
  Promise.all([field.planted, forgeJob]).then(() => clearPrograms(world.renderer.getContext()));
  Promise.all([intro, field.planted, world.ruins])
    .then(() => new Promise((r) => idle(r, { timeout: 1500 })))
    .then(async () => {
      if (document.hidden || body.classList.contains('is-list') || navigator.connection?.saveData) return;
      if (ui.wantsForge()) return;
      await world.upgradeGround(512);
      if (!lite && linkSpeed() >= 3e5 && !body.classList.contains('is-list')) await world.upgradeGround('1k');
    })
    .catch((err) => console.error('startup', err));

  // GSAP advances inside our frame loop, so every tween step lands on a rendered frame.
  gsap.ticker.remove(gsap.updateRoot);
  let last = performance.now();
  let t = 0;
  let clock = gsap.ticker.time;
  let wasBelow = false;

  // Adaptive quality: watch the frame time and trade effects, then resolution, for smoothness.
  // Shadows refresh every other frame; nothing that casts them moves fast.
  const renderer = world.renderer;
  world.quality = { dof: true, fx: true, shadow: true };
  world.windPhase = () => audio.windPhase;
  renderer.shadowMap.autoUpdate = false;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  // a phone keeps its resolution (a soft picture on a sharp screen reads as broken); a desktop may go lower
  const minPR = coarse ? Math.min(maxPR, 1.25) : 0.75;
  let pr = maxPR, frames = 0, spent = 0, avgMs = 0, settleUntil = performance.now() + 4000;
  function adapt(ms) {
    if (performance.now() < settleUntil) return;
    spent += ms; frames++;
    if (frames < 60) return;
    const avg = avgMs = spent / frames;
    frames = 0; spent = 0;
    // First give up the light shafts and wind, then depth of field, then the moon's
    // shadow detail, then resolution; win them back in reverse.
    const q = world.quality;
    const hold = () => { settleUntil = performance.now() + 1500; };
    if (avg > 24 && q.fx) { q.fx = false; hold(); return; }
    if (avg > 24 && q.dof) { q.dof = false; hold(); return; }
    if (avg > 24 && q.shadow) { q.shadow = false; world.setShadowDetail(false); hold(); return; }
    if (avg < 13 && pr === maxPR && !q.shadow) { q.shadow = true; world.setShadowDetail(true); hold(); return; }
    if (avg < 13 && pr === maxPR && !q.dof) { q.dof = true; hold(); return; }
    if (avg < 13 && pr === maxPR && !q.fx) { q.fx = true; hold(); return; }
    const next = avg > 24 ? Math.max(minPR, pr - 0.25) : avg < 13 ? Math.min(maxPR, pr + 0.25) : pr;
    if (next === pr) return;
    pr = next;
    renderer.setPixelRatio(pr);
    world.composer.setPixelRatio?.(pr);
    world.resize();
    hold();
  }
  // ?diag: a small readout of the quality in force (for a screenshot from a phone)
  let diag = null;
  if (new URLSearchParams(location.search).has('diag')) {
    diag = document.createElement('pre');
    diag.style.cssText = 'position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none';
    document.body.appendChild(diag);
    setInterval(() => {
      const q = world.quality;
      diag.textContent = `pr ${pr.toFixed(2)} (dpr ${window.devicePixelRatio}) ${renderer.domElement.width}x${renderer.domElement.height}
fx ${q.fx} dof ${q.dof} shadow ${q.shadow}
frame ${avgMs.toFixed(1)} ms  line ${(linkSpeed() / 1024).toFixed(0)} KB/s`;
    }, 500);
  }
  let tick = 0;
  // If the GPU drops the context (driver reset, too many tabs) the page falls back
  // to the plain list instead of freezing.
  // A frame that throws is skipped; only a run of failures gives up on the scene.
  let lost = false, failures = 0;
  canvas.addEventListener('webglcontextlost', () => {
    if (!lost) { lost = true; ui.fallback(); }
  });
  window.addEventListener('pagehide', event => {
    // Keep the scene alive for Back/Forward cache, release it on a real exit.
    if (event.persisted || lost) return;
    lost = true;
    renderer.dispose();
    renderer.forceContextLoss();
  });


  // No polling while reading the list. Restart once on return, without
  // advancing the camera by the entire time spent away.
  let raf;
  window.addEventListener('rz:scene', () => {
    cancelAnimationFrame(raf);
    last = performance.now();
    raf = requestAnimationFrame(frame);
  });
  function frame() {
    if (lost || body.classList.contains('is-list')) return;
    // Scheduled first, so a throwing tween callback or frame can never stop the loop.
    raf = requestAnimationFrame(frame);
    // A queued animation timestamp may predate a synchronous shader compile.
    const now = performance.now();
    const elapsed = Math.max(0, (now - last) / 1000);
    const dt = Math.min(elapsed, 0.25);
    last = now;
    clock += elapsed;
    try {
      gsap.updateRoot(clock);
      if (lost || document.hidden || body.classList.contains('is-list')) return;
      t += dt;
      world.update(reducedMotion ? 0 : t);
      field.update(t, dt);
      forge?.update(t, dt, { active: field.below || field.state === 'moving', ndc: field.ndc });
      if (field.below !== wasBelow) { wasBelow = field.below; audio.place(wasBelow); body.classList.toggle('is-below', wasBelow); if (wasBelow) ui.descended(); }
      // down in the smithy before it has arrived: a quiet loading line
      const waiting = field.below && !forge;
      if (waiting !== body.classList.contains('forge-wait')) body.classList.toggle('forge-wait', waiting);
      ui.frame();
      canvas.style.cursor = field.state === 'open' ? 'grab' : (field.state === 'home' && field.hovered >= 0) || (field.state === 'forge' && forge?.hovered >= 0) ? 'pointer' : '';
      const hold = world.shadowHold > 0;
      if (hold) world.shadowHold--;
      const still = (field.state === 'home' && field.hovered < 0)
        || (field.state === 'forge' && forge && !forge.hammerMoving);
      renderer.shadowMap.needsUpdate = !hold && tick++ % (still ? 6 : 2) === 0;
      if (!world.paused) world.render(); // warm.js pauses drawing for a frame or two while it uploads
      if (elapsed < 0.2) adapt(elapsed * 1000); // a tab switch is not a slow frame
      failures = 0;
    } catch (err) {
      if (failures++ === 0) console.error(err);
      if (failures > 90) { lost = true; ui.fallback(); }
    }
  }
  // Submit the first frame while the browser is still preparing this paint.
  frame();
  allowRoomDraw();
}
