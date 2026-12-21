import { DatabaseSync } from 'node:sqlite';
import { createServer } from 'node:http';
import { createReadStream, statSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = process.env.SMITH_DATA || join(homedir(), '.portfolio-smith');
mkdirSync(dir, { recursive: true });
const db = new DatabaseSync(join(dir, 'gallery.sqlite'));
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS blades (
 id INTEGER PRIMARY KEY AUTOINCREMENT, owner TEXT UNIQUE NOT NULL,
 shape INTEGER NOT NULL, metal INTEGER NOT NULL, guard INTEGER NOT NULL, mark TEXT NOT NULL
)`);
const list = db.prepare('SELECT id,shape,metal,guard,mark FROM blades WHERE id < ? ORDER BY id DESC LIMIT 13');
const publish = db.prepare('INSERT INTO blades(owner,shape,metal,guard,mark) VALUES (?,?,?,?,?) ON CONFLICT(owner) DO UPDATE SET shape=excluded.shape,metal=excluded.metal,guard=excluded.guard,mark=excluded.mark RETURNING id');
const withdraw = db.prepare('DELETE FROM blades WHERE owner=? AND id=?');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.bin':'application/octet-stream','.glb':'model/gltf-binary','.woff2':'font/woff2','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.pdf':'application/pdf','.json':'application/json','.wasm':'application/wasm','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.mjs':'text/javascript','.ico':'image/x-icon'};
const rates = new Map();
setInterval(()=>rates.clear(),60000).unref();
const server = createServer(async (req,res)=>{
  function reply(status,data) {
    res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});
    res.end(JSON.stringify(data));
  }
  try {
    const url = new URL(req.url,'http://localhost');
    if (url.pathname !== '/api/swords') {
      const name = url.pathname.slice(1) || 'index.html';
      if (!['GET','HEAD'].includes(req.method) || !/^(?:(?:assets|dist|vendor|yazilar)\/[\w./-]+|index\.html|404\.html|og\.jpg|workshop\.js|smith\.(?:js|css))$/.test(name) || name.includes('..')) return reply(404,{});
      const file = join(root,name), type=types[extname(file)];
      const stat=statSync(file,{throwIfNoEntry:false});
      if (!type || !stat?.isFile()) return reply(404,{});
      res.writeHead(200,{'Content-Type':type,'Content-Length':stat.size,'Cache-Control':'no-cache'});
      if(req.method==='HEAD')return res.end();
      return createReadStream(file).on('error',()=>res.destroy()).pipe(res);
    }
    if (req.method==='GET') {
      const before = Number(url.searchParams.get('before') ?? Number.MAX_SAFE_INTEGER);
      if (!Number.isSafeInteger(before)||before<=0) return reply(400,{});
      const rows=list.all(before);
      return reply(200,{items:rows.slice(0,12).map(r=>({...r,mark:JSON.parse(r.mark)})),more:rows.length>12});
    }
    if (!['POST','DELETE'].includes(req.method))return reply(405,{});
    if (req.headers.origin && new URL(req.headers.origin).host!==req.headers.host) return reply(403,{});
    if (req.headers['content-type']!=='application/json')return reply(415,{});
    const ip=req.socket.remoteAddress;
    const count=(rates.get(ip)||0)+1;
    rates.set(ip,count);
    if(count>30)return reply(429,{});
    let body='';
    for await(const part of req){body+=part;if(body.length>1024)return reply(413,{})}
    const {key,shape,metal,guard,mark,id}=JSON.parse(body);
    if(typeof key!=='string'||!/^[a-f0-9]{64}$/.test(key))return reply(400,{});
    const owner=createHash('sha256').update(key).digest('hex');
    if(req.method==='DELETE'){
      if(!Number.isSafeInteger(id)||id<1)return reply(400,{});
      return reply(withdraw.run(owner,id).changes?200:404,{});
    }
    if(![shape,metal,guard].every(n=>Number.isInteger(n)&&n>=0&&n<6)||
       !Array.isArray(mark)||mark.length<2||mark.length>40||new Set(mark).size<2||
       !mark.every(n=>Number.isInteger(n)&&n>=0&&n<9))return reply(400,{});
    return reply(200,publish.get(owner,shape,metal,guard,JSON.stringify(mark)));
  } catch(e){return reply(e instanceof SyntaxError||e instanceof TypeError?400:500,{})}
});
server.listen(Number(process.env.PORT||18488), '127.0.0.1',()=>console.log('Listening on',server.address().port));
