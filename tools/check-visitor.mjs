import assert from 'node:assert/strict';
import * as THREE from '../vendor/three/build/three.module.js';
import { install } from '../src/scene/visitor.js';

const room = new THREE.Group();
const blades = Array.from({length:216}, (_,i) => ({
  id:i+1, shape:i%6, metal:Math.floor(i/6)%6, guard:Math.floor(i/36), mark:[0,4,2,8,6],
}));
globalThis.location = {hostname:"localhost"};
globalThis.document = { querySelector: () => null };
globalThis.window = new EventTarget();
let finish;
globalThis.fetch = () => new Promise(resolve => { finish=resolve; });
const refresh=install(room,THREE);
const show=items=>refresh({detail:items});
await show(blades);
assert.equal(room.children.length,1);
const rack=room.children[0];
assert.ok(rack.isMesh);
assert.deepEqual(rack.userData.ids,[1,2,3,4,5]);
const geometry=rack.geometry;
assert.equal(geometry.groups.length,0);
await show(blades);
assert.equal(rack.geometry,geometry);
finish({json:async()=>({items:[]})});
await new Promise(resolve=>setTimeout(resolve,0));
assert.equal(room.children[0],rack);
let freed=0;
geometry.addEventListener('dispose',()=>freed++);
const designs=new Set();
for (const blade of blades) {
  await show([blade]);
  const g=rack.geometry;
  g.computeBoundingBox();
  assert.ok(g.boundingBox.max.z-g.boundingBox.min.z>.12);
  for(const a of Object.values(g.attributes)) assert.ok(a.array.every(Number.isFinite));
  designs.add(JSON.stringify([g.attributes.position.array,g.attributes.color.array]));
}
assert.equal(freed,1);
assert.equal(designs.size,216);
const points=rack.geometry.attributes.position.array.slice();
await show([{...blades[215],mark:[0,2,4,6,8]}]);
assert.notDeepEqual(rack.geometry.attributes.position.array,points);
rack.material.addEventListener('dispose',()=>freed++);
await show([]);
assert.equal(room.children.length,0);
assert.equal(freed,2);
console.log('PASS 216 designs, maker marks, 5 slots, stale response, reuse, disposal');
