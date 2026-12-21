// Local coordinates in metres. A single opaque surface for the oak rails,
// brass fittings, faceted blades and inlaid maker marks.
function build(items, {Color, BufferGeometry, Float32BufferAttribute}) {
  const positions = [], colors = [];
  const c = new Color();
  let x = 0;
  function tri(a,b,d,tint) {
    c.setHex(tint);
    for (const p of [a,b,d]) {
      positions.push(x+p[0],p[1],p[2]);
      colors.push(c.r,c.g,c.b,1);
    }
  }
  function quad(a,b,d,e,tint) {
    tri(a,b,d,tint); tri(a,d,e,tint);
  }
  // Sweep a diamond cross section down the blade or around a fitting.
  function sweep(rows, palette) {
    let prev;
    for (const [u,y,z,w,h] of rows) {
      const r = [[u-w,y,z],[u,y,z+h],[u+w,y,z],[u,y,z-h]];
      if (prev) for (let j=0;j<4;j++) {
        const k=(j+1)%4;
        quad(prev[j],prev[k],r[k],r[j],palette[j%2]);
      }
      prev=r;
    }
  }
  const gold=[0xffd281,0xb76829], wood=[0x703821,0x321919];
  function stud(y,z,w,palette) {
    sweep([[0,y-w,z,0,0],[0,y,z,w,w*.57],[0,y+w,z,0,0]],palette);
  }
  function strip(a,b,z,r,tint) {
    const dx=b[0]-a[0], dy=b[1]-a[1], len=Math.hypot(dx,dy);
    if (!len) return;
    const u=dy*r/len, v=-dx*r/len;
    quad([a[0]-u,a[1]-v,z],[a[0]+u,a[1]+v,z],[b[0]+u,b[1]+v,z],[b[0]-u,b[1]-v,z],tint);
  }
  for(const y of [-.12,.19]) {
    sweep([[0,y-.054,0,0,0],[0,y-.04,0,1.04,.036],[0,y+.04,0,1.04,.036],[0,y+.054,0,0,0]],wood);
    for(const side of [-1,1]) { x=side*.984; stud(y,.02,.023,gold); }
    x=0;
  }
  const metals=[[0xd2edff,0x799ac4],[0xffcc82,0xb05b32],[0xb3aeff,0x594c90],[0x96ffbd,0x237660],[0xffb6aa,0xb15162],[0x97eaff,0x357fc6]];
  items.forEach(({shape,metal,guard,mark},i)=>{
    x=(i-(items.length-1)*.5)*.39;
    const steel=metals[metal], w=[.054,.068,.028,.07,.06,.072][shape], bend=shape===1?.058:0;
    const profiles=[
      [[-.432,0],[-.28,1.14],[-.16,1.03],[.03,.56],[.136,.75]],
      [[-.432,0],[-.317,1],[-.238,.51],[-.16,1],[-.075,.51],[.005,.95],[.136,.58]],
      [[-.425,0],[-.41,.78],[-.397,1],[.102,1],[.136,.61]],
    ];
    const blade=shape>=3 ? profiles[shape-3].map(([y,r])=>[0,y,.087,r*w,r ? .023 : 0]) : [[bend,-.432,.087,0,0],[bend*.43,-.327,.087,w,.024],
      [0,-.13,.087,w*.86,.018],[0,.136,.087,w*.74,.022],[0,.18,.087,0,0]];
    sweep(blade,steel);
    for (const side of [-1,1]) {
      const edge=blade.map(([u,y,z,r,h])=>[[u+side*r,y,z+.001],[u+side*r*.76,y,z+h*.24+.002]]);
      for (let j=1;j<edge.length;j++) {
        const [a,b]=edge[j-1], [d,e]=edge[j];
        if (side>0) quad(b,a,d,e,0xffe2b1);
        else quad(a,b,e,d,0xd6f5ff);
      }
    }
    // Narrow fuller and luminous inlay, following the raised central ridge.
    strip([0,-.21],[0,.111],.114,.006,0x302338);
    strip([0,-.175],[0,.09],.115,.0028,steel[0]);
    sweep([[0,.15,.087,0,0],[0,.18,.087,.026,.023],[0,.365,.087,.023,.02],[0,.39,.087,0,0]],wood);
    for(let j=0;j<6;j++) stud(.216+j*.025,.092,.027,j%2?wood:gold);
    stud(.371,.09,.047,gold);
    for(const side of [-1,1]) {
      const h=[-.061,-.012,.061,-.087,.092,0][guard];
      const a=[0,.16], b=[side*.102,.16+h*.25], d=[side*.153,.16+h];
      if (guard===3) strip([side*.066,.144],[side*.103,.084],.118,.012,0xffbd64);
      if (guard===4) strip([side*.08,.173],[side*.098,.26],.118,.011,0xffda89);
      if (guard===5) strip([side*.128,.11],[side*.128,.21],.118,.013,0xffd98c);
      for(const [p,q] of [[a,b],[b,d]]) {
        strip(p,q,.116,.021,0xa95322);
        strip(p,q,.117,.012,0xffd789);
      }
      const save=x; x+=d[0];stud(d[1],.116,.023,gold);x=save;
    }
    stud(.16,.123,.079,gold);
    quad([0,.094,.17],[.066,.16,.17],[0,.226,.17],[-.066,.16,.17],0x151326);
    const pts=mark.map(n=>[(n%3-1)*.027,.16+(1-Math.floor(n/3))*.027]);
    for (let j=1;j<pts.length;j++) strip(pts[j-1],pts[j],.172,.005,[0x83faff,0xffca73,0xf5caff,0xb6ffba,0xffabb9,0x54ceff][metal]);
  });
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(positions,3));
  g.setAttribute('color',new Float32BufferAttribute(colors,4));
  g.computeVertexNormals();
  return g;
}

export function install(room, engine) {
  const { Mesh, MeshStandardMaterial } = engine;
  let mesh, signature='', revision=0;
  function display(items) {
    const shown=items.slice(0,5);
    const next=JSON.stringify(shown);
    if (signature===next) return;
    signature=next;
    if (!shown.length) {
      if (mesh) { room.remove(mesh); mesh.geometry.dispose(); mesh.material.dispose(); mesh=null; }
      return;
    }
    const geometry=build(shown,engine);
    if (!mesh) {
      mesh=new Mesh(geometry,new MeshStandardMaterial({vertexColors:true,roughness:.37,metalness:.48,envMapIntensity:1.4}));
      mesh.name='visitor_swords';
      mesh.position.set(0,-13.46,-3.12);
      mesh.scale.set(.86,.88,1);
      room.add(mesh);
    } else { mesh.geometry.dispose(); mesh.geometry=geometry; }
    mesh.userData.ids=shown.map(s=>s.id);
  }
  async function refresh(event) {
    const id=++revision;
    try {
      const api=document.querySelector('meta[name=gallery-api]')?.content || (location.hostname==='rizgarozan.github.io' ? '' : '/api/swords');
      const items=event?.detail ?? (!api ? JSON.parse(localStorage.getItem('smith-private-v1')||'[]') :
        (await (await fetch(api,{cache:'no-store',signal:AbortSignal.timeout(5000)})).json()).items);
      if (id===revision && Array.isArray(items)) display(items);
    } catch { /* Keep the last complete rack while offline. */ }
  }
  window.addEventListener('rz:blades',refresh);
  refresh();
  return refresh;
}
