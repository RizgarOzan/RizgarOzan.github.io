import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {once} from 'node:events';
import {fileURLToPath} from 'node:url';

const data=mkdtempSync(join(tmpdir(),'smith-test-'));
async function run(check){
  const server=spawn(process.execPath,[fileURLToPath(new URL('./smith-server.mjs',import.meta.url))],
    {env:{...process.env,PORT:'0',SMITH_DATA:data},windowsHide:true});
  try{
    const [out]=await once(server.stdout,'data',{signal:AbortSignal.timeout(5000)});
    const url='http://127.0.0.1:'+String(out).trim().split(' ').at(-1)+'/api/swords';
    await check(async(method='GET',body,status=200,query='')=>{
      const res=await fetch(url+query,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      assert.equal(res.status,status);
      return res.json();
    });
  } finally {server.kill();await once(server,'exit')}
}
const blade={key:'a'.repeat(64),shape:0,metal:1,guard:2,mark:[2,5,3]};
await run(async call=>{
  await call('POST',{...blade,mark:[1,1]},400);
  await call('POST',{...blade,shape:6},400);
  await call('POST',{...blade,mark:[0,'<svg>']},400);
  const {id}=await call('POST',blade);
  assert.equal((await call('POST',{...blade,metal:2})).id,id);
  await call('DELETE',{id,key:'b'.repeat(64)},404);
  for(let i=1;i<=12;i++)await call('POST',{...blade,key:String(i).padStart(64,'0')});
});
await run(async call=>{
  const {items,more}=await call();
  assert.equal(items.length,12);
  assert.ok(more);
  const next=await call('GET',undefined,200,'?before='+items.at(-1).id);
  assert.deepEqual(next,{items:[{id:1,shape:0,metal:2,guard:2,mark:[2,5,3]}],more:false});
  await call('DELETE',{id:1,key:blade.key});
  assert.equal((await call()).more,false);
});
console.log('PASS validation, ownership, updates, restart, pagination, withdrawal');
