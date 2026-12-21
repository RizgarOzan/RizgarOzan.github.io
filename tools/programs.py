"""Record the field and forge GLSL pairs after building. Requires Playwright and Chrome."""
from functools import partial
import gzip
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def capture():
    # Bypass the previous hints. Record the two sources attached to each real
    # program rather than assuming that the driver links in submission order.
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(root))) as server, sync_playwright() as p:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = p.chromium.launch(channel='chrome', headless=True, args=['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'])
        page = browser.new_page()
        page.set_default_timeout(90000)
        page.clock.set_fixed_time('2026-12-14T01:00:00+03:00')
        page.route('**/programs.bin*', lambda r: r.fulfill(body=gzip.compress(b'[[],[]]')))
        page.add_init_script("""
        const api = WebGL2RenderingContext.prototype;
        const link = api.linkProgram, bind = api.bindAttribLocation, attach = api.attachShader;
        const source = api.shaderSource, text = new WeakMap(), ignore = new WeakSet(), inputs = new WeakMap();
        window.pairs = [];
        api.shaderSource = function(s, body) { text.set(s,body); return source.call(this,s,body); };
        api.bindAttribLocation = function(p,...args) { ignore.add(p); return bind.call(this,p,...args); };
        api.attachShader = function(p,s) {
          if (!inputs.has(p)) inputs.set(p,[]);
          inputs.get(p).push(text.get(s));
          return attach.call(this,p,s);
        };
        api.linkProgram = function(p) {
          const pair = inputs.get(p);
          if (!ignore.has(p) && pair?.length === 2 && pair[0].includes('gl_Position')) pairs.push(pair);
          return link.call(this,p);
        };
        """)
        # A non-empty home hash keeps automatic room preparation off.
        page.goto(f'http://127.0.0.1:{server.server_port}/?debug#/')
        page.wait_for_function("window.__site?.field.state==='home' && [0,1,2,3,4,5,6].every(i=>__site.field.ready(i))")
        page.wait_for_timeout(400)
        field_count = page.evaluate('window.pairs.length')
        page.evaluate("location.hash = '/demirhane'")
        page.wait_for_function("__site.field.state === 'forge' && __site.forge?.group.children.length >= 19 && __site.forge.group.children.some(o => o.userData.detailsReady) && __site.forge.group.children.every(o => !o.userData.landing)")
        pairs = page.evaluate('window.pairs')
        browser.close()
        server.shutdown()
        return pairs, field_count


def pack(pairs, field_count):
    lines = {}

    def encode(source):
        return [lines.setdefault(line, len(lines)) for line in source.split('\n')]

    indices = [[encode(v), encode(f)] for v, f in pairs]
    data = json.dumps([list(lines), indices, field_count], separators=(',', ':')).encode()
    return gzip.compress(data, compresslevel=9, mtime=0)


if __name__ == '__main__':
    pairs, field_count = capture()
    if not pairs:
        raise RuntimeError('No WebGL programs recorded')
    assert 0 < field_count < len(pairs)
    print(field_count, "field programs")
    archive = pack(pairs, field_count)
    (root / 'assets/field/programs.bin').write_bytes(archive)
    print(len(pairs), 'shader pairs in', len(archive), 'bytes')
