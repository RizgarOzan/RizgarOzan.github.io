"""Split the existing GLB without re-encoding vertices or images."""
import gzip
import json
import struct
import shutil
import subprocess
from pathlib import Path

env = Path(__file__).resolve().parents[1] / 'assets/env'
raw = (env / 'forge-fast.glb').read_bytes()
length = struct.unpack_from('<I', raw, 12)[0]
doc = json.loads(raw[20:20 + length])
start = 28 + length
payload = raw[start:]
first = bytearray(len(payload))
rest = bytearray(payload)
core = set("""anvil anvil_blade back_wall board_frame ceiling floor forge_board
forge_coals forge_hammer_mesh forge_hearth side_wall_l side_wall_r stump
chopping_log shaft candle candle_sconce""".split())
assert core <= {m['name'] for m in doc['meshes']}


def include(view):
    v = doc['bufferViews'][view]
    span = v.get('extensions', {}).get('EXT_meshopt_compression', v)
    assert span['buffer'] == 0
    a = span.get('byteOffset', 0)
    b = a + span['byteLength']
    first[a:b] = payload[a:b]
    rest[a:b] = bytes(b - a)


def textures(material):
    for key, value in material.items():
        if key.endswith('Texture'):
            texture = doc['textures'][value['index']]
            image = texture['extensions']['EXT_texture_webp']['source']
            include(doc['images'][image]['bufferView'])
        elif isinstance(value, dict):
            textures(value)


for mesh in doc['meshes']:
    if mesh['name'] in core:
        for primitive in mesh['primitives']:
            for index in [primitive['indices'], *primitive['attributes'].values()]:
                include(doc['accessors'][index]['bufferView'])
            textures(doc['materials'][primitive['material']])


def header(early):
    scene = json.loads(raw[20:20 + length])
    for node in scene['nodes']:
        if 'mesh' in node and (scene['meshes'][node['mesh']]['name'] in core) != early:
            del node['mesh']
    data = json.dumps(scene, separators=(',', ':'), ensure_ascii=False).encode()
    assert len(data) <= length
    return raw[:20] + data.ljust(length) + raw[20 + length:start]


# Keep offsets stable. Zero runs cost little in gzip and shared views travel once.
# The second header also lets the client use the original GLB as a fallback.
patch = bytes(a ^ b for a, b in zip(header(True), header(False)))
for name, data in [('core', header(True) + first + patch), ('detail', rest)]:
    if shutil.which('7z'):
        packed = subprocess.run(['7z', 'a', '-tgzip', '-mx9', '-mfb=258', '-mpass=15', '-si', '-so', 'part.gz'], input=data,
                                stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True).stdout
        packed = packed[:4] + bytes(4) + packed[8:]
    else:
        packed = gzip.compress(data, compresslevel=9, mtime=0)
    (env / f'forge-{name}.bin').write_bytes(packed)
    print(name, len(packed))

base = gzip.decompress((env / 'forge-core.bin').read_bytes())
delta = gzip.decompress((env / 'forge-detail.bin').read_bytes())
assert raw[:start] + bytes(a | b for a, b in zip(base[start:], delta)) == raw
assert bytes(a ^ b for a, b in zip(base, base[len(raw):])) == header(False)
