import { localNow, daylight } from './clock.js';
import { createStorm } from './scene/storm.js';

// One local clock for the forge, the light and the weather, even after sleep.
export function bindSky(world) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let storm;
  function update() {
    const { hour } = localNow();
    const day = daylight(hour);
    const warmth = Math.pow(Math.sin(day * Math.PI), 1.5) * (hour < 12 ? .45 : .97);
    const sand = hour < 12 ? day * Math.min(1, (12 - hour) / 2) : 0;
    world.setDaylight(day, warmth, sand);
    if (day === 0) storm ??= createStorm(world, reduced);
    storm?.(day === 0);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) update(); });
  setInterval(() => { if (!document.hidden) update(); }, 30000);
  update();
  return update;
}
