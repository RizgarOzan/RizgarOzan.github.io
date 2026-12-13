import * as THREE from 'three';

// Forks sit beyond the ruins. Their light falls on the same shadow map as moonlight.
export function createStorm(world, reduced) {
  const group = new THREE.Group();
  world.outdoor.add(group);
  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
  const ink = document.createElement('canvas');
  ink.width = ink.height = 1024;
  const ctx = ink.getContext('2d');
  const map = new THREE.CanvasTexture(ink);
  const bolt = new THREE.Mesh(new THREE.PlaneGeometry(50, 50),
    new THREE.MeshBasicMaterial({ ...additive, map, fog: false }));
  group.add(bolt);
  let seed = 103;
  const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  function strike() {
    ctx.clearRect(0, 0, 1024, 1024);
    const paths = [];
    function fork(x, y, end, drift, width) {
      const path = new Path2D();
      path.moveTo(x, y);
      let wind = drift;
      for (; y < end; y += 3 + random() * 7) {
        if (random() < .14) wind = drift + random() * 10 - 5;
        x += wind + random() * 12 - 6;
        path.lineTo(x, y);
        if (width > 1 && random() < .078) {
          fork(x, y, y + (end - y) * (.16 + .52 * random()), (random() < .5 ? -1 : 1) * 5, width * .48);
        }
      }
      paths.push([path, width]);
    }
    fork(560, -10, 945, -.45, 3.5);
    ctx.lineJoin = 'round';
    for (const [scale, color, blur] of [[9, '#415aff24', 72], [3, '#729bff74', 22], [1, '#efffff', 6]]) {
      ctx.shadowColor = '#659aff';
      ctx.shadowBlur = blur;
      ctx.strokeStyle = color;
      for (const [path, width] of paths) {
        ctx.lineWidth = width * scale;
        ctx.stroke(path);
      }
    }
    map.needsUpdate = true;
  }

  // Each pair of endpoints shares its speed and wind so drops never wrap mid-streak.
  const drops = [];
  for (let i = 0; i < (world.lite ? 2400 : 4300); i++) {
    const x = random() * 28 - 14, y = random() * 9, z = 6 - random() * 28;
    drops.push(x, y, z, x, y, z);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(drops, 3));
  const rain = new THREE.LineSegments(geometry, new THREE.ShaderMaterial({
    ...additive,
    uniforms: { clock: { value: 0 }, light: { value: 0 } },
    vertexShader: `
      uniform float clock;
      varying float alpha;
      void main() {
        float end = float(gl_VertexID % 2);
        float rate = fract(position.x * 23.7);
        float h = mod(position.y - clock * (7. + 4. * rate), 9.) + end * (.08 + .15 * rate);
        vec3 p = vec3(position.x + h * .19, h, position.z);
        vec4 mv = viewMatrix * vec4(p, 1.);
        alpha = (.025 + .08 * rate) * (1. - end) * smoothstep(1., 5., -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float light;
      varying float alpha;
      void main() { gl_FragColor = vec4(.42,.65,1.,alpha * (1. + light)); }`
  }));
  group.add(rain);
  let epoch, cycle, baseline = 2.6, skyline = false;
  world.ruins.then(() => { skyline = true; });
  function weather(t) {
    if (!world.outdoor.visible || !world.shown) return;
    // Give the opening camera time to settle before the first strike.
    if (skyline) epoch ??= t;
    const elapsed = reduced.matches ? .38 : t - (epoch ?? t) + 4;
    const n = Math.floor(elapsed / 7.6);
    const age = elapsed % 7.6;
    if (skyline && cycle !== n && age < 3) { cycle = n; strike(); }
    const power = Math.min(1, age * 6) * Math.exp(-Math.max(0, age - .36) * 2.1);
    bolt.position.set((n % 2 ? 1 : -1) * Math.min(10, world.camera.aspect * 15), 21, -124);
    bolt.material.opacity = power * (reduced.matches ? .55 : 1);
    bolt.visible = skyline && age < 3 && power > .004;
    rain.material.uniforms.clock.value = elapsed;
    rain.material.uniforms.light.value = power;
    world.moon.intensity = baseline + power * 3;
    world.scene.fog.color.copy(world.skyColors.fog).multiplyScalar(1 + power * .54);
  }
  return enabled => {
    if (enabled && !group.visible) epoch = cycle = undefined;
    if (world.outdoor.visible) baseline = world.moon.intensity;
    group.visible = enabled;
    world.weather = enabled ? weather : null;
  };
}
