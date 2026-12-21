import assert from 'node:assert/strict';
import { shouldOverlap, overlapRoom, takeTransfer } from '../src/scene/transfers.js';

const nav = {name:'https://example.test/#/demirhane',responseStart:105};
const resources = [
  {name:'https://example.test/assets/field/scene.bin?v=3',responseStart:370,responseEnd:1180,transferSize:782598},
  {name:'https://example.test/assets/env/forge-core.bin?v=1',responseStart:405,responseEnd:897,transferSize:355000},
];
assert.ok(shouldOverlap(nav,resources));
// Two cold visits to Pages at 20 Mbps. Its compressed JS frees bandwidth earlier.
for (const span of [585,595]) assert.ok(shouldOverlap(nav,resources.map(r=>({...r,responseStart:310,responseEnd:310+span}))));
assert.equal(shouldOverlap(nav,resources.map(r=>({...r,responseStart:310,responseEnd:650}))),false);
for(const connection of [{saveData:true},{effectiveType:'2g'},{effectiveType:'3g'},{downlink:1}])
  assert.equal(shouldOverlap(nav,resources,connection),false);
for(const ms of [5,410])assert.equal(shouldOverlap({...nav,responseStart:ms},resources),false);
for(const end of [456,2600])assert.equal(shouldOverlap(nav,resources.map(o=>({...o,responseEnd:end}))),false);
assert.equal(shouldOverlap(nav,resources.slice(1)),false);
assert.equal(shouldOverlap(nav,resources.map(o=>({...o,transferSize:0}))),false);
globalThis.performance={getEntriesByType:k=>k==='navigation'?[nav]:resources};
globalThis.document={hidden:false};
globalThis.location={hash:''};
const calls=[];
globalThis.fetch=async url=>{
  calls.push(url);
  if(url.includes('leviathan'))throw Error('simulated offline');
  return new Response('test');
};
overlapRoom();
assert.equal(calls.length,0);
location.hash='#/demirhane';
const direct=nav.name;
nav.name='https://example.test/';
overlapRoom();
assert.equal(calls.length,0);
nav.name=direct;
overlapRoom();
assert.equal(new Set(calls).size,3);
assert.equal(calls.length,3);
assert.equal((await takeTransfer(calls[1])).byteLength,4);
assert.equal(takeTransfer(calls[1]),undefined);
assert.equal(await takeTransfer(calls[2]),null);
console.log('PASS connection limits, cache, route, single consumption, failure fallback');
