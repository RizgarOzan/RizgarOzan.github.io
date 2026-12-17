// Speculative links are local to this WebGL context. An exact source
// match hands ownership to Three.js, which checks the program as usual.
const queues = new WeakMap();
export function takeProgram(gl, vertex, fragment) {
  const queue = queues.get(gl);
  const index = queue?.findIndex(item => item.vertex === vertex && item.fragment === fragment);
  if (index >= 0) return queue.splice(index, 1)[0];
}

export function clearPrograms(gl) {
  for (const item of queues.get(gl) || []) {
    gl.deleteProgram(item.program);
    gl.deleteShader(item.vs);
    gl.deleteShader(item.fs);
  }
  queues.delete(gl);
}

export async function prelink(gl) {
  if (!gl?.getExtension('KHR_parallel_shader_compile') || queues.has(gl)) return;
  const queue = [];
  queues.set(gl, queue);
  try {
    const pending = window.shaderSources;
    delete window.shaderSources;
    let sources = await pending;
    if (!pending) {
      const response = await fetch('assets/field/programs.bin?v=3');
      if (!response.ok) return;
      sources = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
    }
    if (!sources) return;
    const [lines, pairs] = sources;
    if (queues.get(gl) !== queue || gl.isContextLost()) return;
    function shader(type, text) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, text);
      gl.compileShader(shader);
      return shader;
    }
    const expand = ids => ids.map(i => lines[i]).join('\n');
    for (const [v,f] of pairs) {
      const vertex = expand(v), fragment = expand(f);
      const program = gl.createProgram();
      const vs = shader(gl.VERTEX_SHADER,vertex), fs = shader(gl.FRAGMENT_SHADER,fragment);
      gl.attachShader(program,vs);
      gl.attachShader(program,fs);
      gl.linkProgram(program);
      queue.push({vertex,fragment,program,vs,fs});
    }
    gl.flush();
  } catch {
    clearPrograms(gl);
  }
}
