// ---------- noise (terrain, ridges) ----------

function hash(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, oct = 5) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5; }
  return s;
}
export const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };

// Match BufferGeometry's area-weighted normals, including Float32 rounding
// after each triangle. Transfer the completed attribute with the positions.
function surfaceNormals(pos, indices) {
  const out = new Float32Array(pos.length);
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i] * 3, b = indices[i+1] * 3, c = indices[i+2] * 3;
    const x = pos[c] - pos[b], y = pos[c+1] - pos[b+1], z = pos[c+2] - pos[b+2];
    const u = pos[a] - pos[b], v = pos[a+1] - pos[b+1], w = pos[a+2] - pos[b+2];
    const nx = y*w - z*v, ny = z*u - x*w, nz = x*v - y*u;
    for (let j = i; j < i+3; j++) {
      const k = indices[j] * 3;
      out[k] += nx; out[k+1] += ny; out[k+2] += nz;
    }
  }
  for (let i = 0; i < out.length; i += 3) {
    const x = out[i], y = out[i+1], z = out[i+2];
    const scale = 1 / (Math.sqrt(x*x + y*y + z*z) || 1);
    out[i] *= scale; out[i+1] *= scale; out[i+2] *= scale;
  }
  return out;
}

// The city and terrain depend only on the fixed seed, not on the renderer.
export function buildLandscape() {
  // The fixed seed generates 169,180 vertices. Write directly into the
  // transferable buffers instead of expanding three JS arrays and copying.
  let capacity = 170000, count = 0;
  let vertices = new Float32Array(capacity * 3);
  let attributes = new Float32Array(capacity * 4);
  let faces = new Uint32Array(capacity * 3 / 2);
  function grow(buffer) {
    const next = new buffer.constructor(buffer.length * 2);
    next.set(buffer);
    return next;
  }
  const STONE = 0, SLATE = 1, GLASS = 2, BRASS = 3, FLAG = 4, PINE = 5, ROCK = 6, ROSE = 7;
  const tau = Math.PI * 2;
  let seed = 129;
  const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  function quad(a,b,c,d,shade=1,kind=STONE,upper=shade) {
    if (count === capacity) {
      vertices = grow(vertices); attributes = grow(attributes); faces = grow(faces);
      capacity *= 2;
    }
    const k = count, p = k * 3, t = k * 4, f = p / 2;
    vertices.set(a, p); vertices.set(b, p+3); vertices.set(c, p+6); vertices.set(d, p+9);
    attributes[t+4] = attributes[t+8] = attributes[t+9] = attributes[t+13] = 1;
    attributes[t+2] = attributes[t+6] = attributes[t+10] = attributes[t+14] = kind;
    attributes[t+3] = attributes[t+7] = shade;
    attributes[t+11] = attributes[t+15] = upper;
    faces[f] = faces[f+3] = k; faces[f+1] = k+1;
    faces[f+2] = faces[f+4] = k+2; faces[f+5] = k+3;
    count += 4;
  }

  // Horizontal coordinates are tangent and outward normal to the masonry.
  function frame(x,z,angle=0) {
    const s=Math.sin(angle), c=Math.cos(angle);
    return (u,y,v)=>[x+u*c+v*s,y,z+v*c-u*s];
  }
  function box(at,y,w,h,d,shade=1,kind=STONE) {
    const a=-w/2, b=w/2, f=d/2, t=y+h;
    quad(at(a,y,f),at(b,y,f),at(b,t,f),at(a,t,f),shade,kind);
    quad(at(b,y,-f),at(a,y,-f),at(a,t,-f),at(b,t,-f),shade,kind);
    quad(at(a,y,-f),at(a,y,f),at(a,t,f),at(a,t,-f),shade,kind);
    quad(at(b,y,f),at(b,y,-f),at(b,t,-f),at(b,t,f),shade,kind);
    quad(at(a,t,f),at(b,t,f),at(b,t,-f),at(a,t,-f),shade*1.28,kind);
    quad(at(a,y,-f),at(b,y,-f),at(b,y,f),at(a,y,f),shade*.38,kind);
  }
  function block(x,y,z,w,h,d,shade=1,kind=STONE) {
    box(frame(x,z),y,w,h,d,shade,kind);
  }
  // A moulded profile swept around the tower axis. Values are height,
  // radius and the amount of light reaching that course under the cornice.
  function lathe(x,z,profile,sides=24,kind=STONE) {
    const pt=(i,[y,r])=>[x+r*Math.sin(i*tau/sides),y,z+r*Math.cos(i*tau/sides)];
    let prev=profile[0];
    for(let j=1;j<profile.length;j++) {
      const next=profile[j];
      for(let i=0;i<sides;i++) {
        quad(pt(i,prev),pt(i+1,prev),pt(i+1,next),pt(i,next),prev[2],kind,next[2]);
      }
      prev=next;
    }
  }
  function finial(x,z,y,h,r) {
    lathe(x,z,[[y,r,1],[y+h*.13,r*.72,1.42],[y+h*.23,r*.8,.75],
      [y+h*.82,r*.14,.94],[y+h*.86,r*.29,1.6],[y+h,.004,1]],8,SLATE);
  }
  function pennant(x,z,y,len) {
    block(x,y-.14,z,.036,.99,.036,1,BRASS);
    const cloth=(u,v)=>[x+u*len,y+.76-v*.46-u*.27,z];
    for(let i=0;i<20;i++) {
      const a=i/20,b=(i+1)/20, slit=u=>Math.max(0,u-.62)*.94;
      for (const v of [0,.5]) {
        quad(cloth(a,v+.5-(v?0:slit(a))),cloth(b,v+.5-(v?0:slit(b))),
             cloth(b,v+(v?slit(b):0)),cloth(a,v+(v?slit(a):0)),1,FLAG);
        attributes[count*4-16]=attributes[count*4-4]=a;
        attributes[count*4-12]=attributes[count*4-8]=b;
      }
    }
  }

  function lancet(at,y,w,h,lit) {
    // Recessed lancets, with a pale outer lip and shaded reveal.
    const panel=(r,b,t,z,shade,kind)=>quad(at(-r,b,z),at(r,b,z),at(r,t,z),at(-r,t,z),shade,kind);
    panel(w*.77,y-.035,y+h*1.06,.014,1.44,GLASS);
    panel(w*.60,y,y+h,.023,lit,GLASS);
    panel(w*.89,y-.054,y,.046,1.6,STONE);
  }
  function tower(x,z,r,h,spire,flag=false) {
    const profile=[[-4,1.24,.62],[.45,1.24,.8],[1,1.08,.78],[1.08,1.12,1.32],
      [1.17,1,.62],[h-r*.67,1,1.08],[h-r*.45,1,.42],[h-r*.39,1.06,.76],
      [h-r*.23,1.16,.51],[h-r*.16,1.18,1.4],[h-r*.13,1.12,.66],[h,1.12,.9],
      [h+.055,1.18,1.52],[h+.11,1.18,1.3],[h+.11,.01,1]];
    lathe(x,z,[[-4,r*1.82,.47],[.6,r*1.68,.62],[1.19,r*1.32,.89],
      [1.28,r*1.38,1.21],[1.39,r*1.17,1.4],[1.53,r*.98,.71]],16);
    lathe(x,z,profile.map(([y,s,c])=>[y,r*s,c]));
    const ring=(y,rad)=>lathe(x,z,[[y-.07,r,.52],[y,r*rad,1.18],[y+.065,r*rad,1.35],[y+.09,r,.56]]);
    for(let y=h-1.89*r;y>1.32;y-=1.45*r) ring(y,1.065);
    for(let i=0;i<16;i++) {
      const a=i*tau/16, side=frame(x,z,a);
      const fixture=(offset,y,w,height,depth,shade)=>{
        const [u,,v]=side(0,y,r*offset);
        box(frame(u,v,a),y,w,height,depth,shade);
      };
      fixture(1.035,h-.54*r,.125*r,.42*r,.17*r,.81);
      if(!spire) {
        fixture(1.04,h+.1,.25*r,.32*r,.23*r,.9);
        fixture(1.04,h+.1+.32*r,.28*r,.055,.27*r,1.38);
      }
      if(i%4===0) {
        fixture(.995,0,.17*r,h-.5*r,.22*r,1.07);
        fixture(1.06,.35,.28*r,1.17,.37*r,.74);
      } else if(Math.cos(a) > -.55) {
        const [u,,v]=side(0,0,r);
        for(let row=0;row<3;row++) {
          const y=h-r*(1.63+row*1.45);
          if(y<1.25) break;
          if(row && i%2) continue;
          lancet(frame(u,v,a),y,r*.147,r*(row ? .53 : .83),rand()<.34? .6+rand()*.55 : 0);
        }
      }
    }
    if(!spire) return;
    const roof=[[0,1.29,.32],[.022,1.29,1.38],[.105,.94,.96],[.30,.68,.77],
      [.32,.73,1.25],[.345,.66,.76],[.8,.19,.88],[.83,.21,1.52],[.86,.14,.78],[1,.014,1.16]];
    lathe(x,z,roof.map(([v,s,c])=>[h+.1+spire*v,r*s,c]),24,SLATE);
    for(let i=0;i<8;i++) {
      const a=i*tau/8;
      const [u,,v]=frame(x,z,a)(0,0,.99*r);
      finial(u,v,h-.04,.47*spire,.139*r);
    }
    if(flag) pennant(x,z,h+spire,1.4+r*.63);
    else finial(x,z,h+spire,.64,.069);
  }

  // A ribbed pointed arch. The paired arcs meet at the keystone.
  function bridge(x,z,n,r,y,pier) {
    const pitch=2*r+pier, top=y+1.38*r+.19;
    for(let i=0;i<=n;i++) {
      const X=x+i*pitch;
      block(X,-3,z,pier,top+3,1.68,.78);
      lathe(X,z,[[-4,2.72,.32],[1.4,2.09,.81],[1.78,1.72,1.23],
        [1.83,1.78,1.32],[1.93,1.61,.7],[2.07,.76,.62]],10);
      block(X,-3,z+.74,pier*.59,top+3,.75,1.05);
      block(X,-3,z,pier+.52,4.15,2.65,.67);
      for(const t of [1.12,y-.16,top-.21]) {
        block(X,t,z,pier+.22,.19,2.32,1.36);
        block(X,t+.19,z,pier+.32,.065,2.43,1.68);
      }
      finial(X,z+.89,top+.28,1.38+(i%3===0 ? .87 : 0),.29);
      for(const side of [-1,1]) {
        const u=X+side*pier*.34;
        block(u,y-.04,z+1.07,.14,top-y+.52,.22,1.52);
        finial(u,z+1.07,top+.48,.7,.14);
        lancet(frame(u-side*.21,z+1.126),top-1.28,.145,.97,i%3===1 ? .52 : 0);
      }
      if(i===n) break;
      const mid=X+pitch/2;
      function pt(j,rad,d) {
        const a=j*Math.PI/24, s=j<12?1:-1;
        return [mid+rad*Math.cos(a),y+rad*(Math.sin(a)+.38*(1-s*Math.cos(a))),z+d];
      }
      for(let j=0;j<24;j++) {
        const a=pt(j,r,.84), b=pt(j+1,r,.84);
        quad(a,[a[0],top,a[2]], [b[0],top,b[2]],b,.78);
        quad(a,b,pt(j+1,r,-.84),pt(j,r,-.84),.32);
        const voussoir=.9+rand()*.45;
        for (const [lo,hi,d,t] of [[-.075,.015,.88,.38],[.015,.165,.92,voussoir],[.165,.22,.94,1.54]]) {
          quad(pt(j,r+lo,d),pt(j,r+hi,d),pt(j+1,r+hi,d),pt(j+1,r+lo,d),t);
        }
      }
      block(mid,top-.55,z+.935,.24,.56,.15,1.47);
      block(mid,top-.31,z+1.01,.32,.15,.09,1.21);
      for(const dir of [-1,1]) {
        const u=mid+dir*(r-.25);
        block(u,y+.28,z+.86,.128,top-y-.28,.16,1.23);
      }
    }
    const center=x+n*pitch/2, span=n*pitch+pier;
    block(center,top,z,span,.16,2.12,1.32);
    block(center,top+.16,z,span,.24,1.8,.48);
    block(center,top+.4,z,span,.09,2,1.4);
    for(let i=0;i<n*pitch;i+=.46) block(x+i,top+.49,z+.77,.15,.28,.17,.9);
    block(center,top+.77,z+.77,span,.085,.22,1.16);
  }

  function chapel(x,z,w,h) {
    block(x,-2,z-2.5,w,h+2,5,.9);
    const apex=h+.64*w;
    quad([x-w/2,h,z],[x+w/2,h,z],[x+.001,apex,z],[x-.001,apex,z],1);
    for(const sign of [-1,1]) {
      const edge=x+sign*(w*.5+.19);
      const l=[edge,h-.12,z+.18], t=[x,apex+.2,z+.18];
      quad(sign>0?l:t,sign>0?t:l,sign>0?[x,apex+.2,z-5]:[edge,h-.12,z-5],
           sign>0?[edge,h-.12,z-5]:[x,apex+.2,z-5],.8,SLATE);
      quad([Math.min(x,edge),sign>0?apex:h-.25,z+.2],[Math.max(x,edge),sign>0?h-.25:apex,z+.2],
        sign>0?l:t,sign>0?t:l,1.38);
      const X=x+sign*(w/2-.12);
      block(X,-1,z,.46,h+1.7,.82,1.18);
      finial(X,z,h+.7,2.15,.32);
    }
    // Deep hood moulding, stone ribs and a recessed carved rose.
    for (const side of [-1,1]) {
      const at=(u,v)=>[x+side*u*w,h+.64*w-1.28*u*w+v,z+.18];
      for (const [offset,depth] of [[-.44,.11],[-.22,.085]]) {
        const l=side>0?0:.51, r=.51-l;
        quad(at(l,offset),at(r,offset),at(r,offset+depth),at(l,offset+depth),1.65);
      }
      for(let i=1;i<5;i++) {
        const X=x+side*w*i*.072;
        const height=w*(.31-i*.065);
        lancet(frame(X,z+.06),h+w*.19,w*.039,height,0);
      }
      for(const mult of [.32,.44]) {
        const X=x+side*w*mult;
        block(X,0,z+.07,.135,h+.19,.25,1.36);
        block(X,h+.19,z+.07,.21,.16,.32,1.64);
        finial(X,z+.07,h+.35,.88,.13);
      }
    }
    const radius=w*.223, Y=h-.44;
    for(let i=0;i<40;i++) {
      const pt=(j,r)=>[x+r*radius*Math.cos(j*tau/40),Y+r*radius*Math.sin(j*tau/40),z+.09];
      for(const [r,outer,c] of [[.95,1.02,.42],[1.02,1.13,1.39],[1.13,1.17,.6]]) {
        quad(pt(i,r),pt(i,outer),pt(i+1,outer),pt(i+1,r),c+.16*rand());
      }
    }
    quad([x-radius,Y-radius,z+.04],[x+radius,Y-radius,z+.04],
      [x+radius,Y+radius,z+.04],[x-radius,Y+radius,z+.04],1,ROSE);
    for(let j=-2;j<=2;j++) {
      lancet(frame(x+j*w*.122,z+.05),h-w*.89,w*.079,w*.51,rand()*.65+.23);
    }
    block(x,h-w*.92,z,w,.12,.46,1.47);
    finial(x,z,apex,.99,.12);
  }

  bridge(-39.9,-64,10,3.32,2.45,1.34);
  bridge(7.15,-38,4,2.04,1.53,.89);
  bridge(-26,-43,3,1.93,1.87,.86);
  // The upper ward rises behind the cathedral, leaving sky between the spires.
  block(-16,0,-65,16,7.4,9,.65);
  chapel(-15.5,-54,5.35,9.66);
  chapel(-22.4,-60,3.7,7.36);
  chapel(29,-65,4.4,7.4);
  for(const args of [
    [-16.2,-66,1.64,12.55,5.54,true],[-19.1,-64,1.23,11.35,3.63],
    [-12.8,-64,.86,10.87,4.55],[-24,-63,1.19,9.28,3.56,true],
    [-8.86,-58,1.29,8.61,2.94],[-10.7,-62,.78,9.75,3.43],
    [-19.3,-56,1.32,9.24,3.41],[-11.6,-55,1.06,8.38,0],
    [-7.05,-61,.81,7.94,1.91],[25,-69,1.16,7.37,0],
    [30.85,-70,1.32,8.89,3.45],[34,-72,1.45,9.85,4.15,true],
    [7.15,-38,1.31,5.56,0],[17.09,-38,.93,5.74,2.14],
    [-11.84,-43,1.34,6.11,0],[-21.28,-43,1.28,6.57,2.44],
  ]) tower(...args);

  // The valley sides are built in three overlapping depth bands.
  function crag(x,z,y,r) {
    const ring = [[],[],[]];
    const count=r<.65?6:10;
    for(let i=0;i<count;i++) {
      const a=tau*i/count, u=Math.sin(a)*r, v=Math.cos(a)*r;
      const k=.43+.53*rand();
      ring[0].push([x+u*1.18,-.96,z+v*1.18]);
      ring[1].push([x+u*k,y*(.23+rand()*.68),z+v*k]);
      ring[2].push([x+u*k*.49-.14*r,y*(.68+.36*rand()),z+v*k*.49]);
    }
    for(let i=0;i<count;i++) {
      const j=(i+1)%count;
      for(let k=0;k<2;k++) {
        const bottom=ring[k],top=ring[k+1];
        quad(bottom[i],bottom[j],top[j],top[i],.46+rand()*.38,ROCK);
      }
      quad(ring[2][i],ring[2][j],[x,y,z],[x,y,z],.9,ROCK);
    }
  }
  function fir(x,z,y,h) {
    const lean=(rand()-.5)*.17;
    for(let i=0;i<10;i++) {
      const t=i*.087, w=(.14+rand()*.13)*(1-t)*h;
      const a=x+lean*h*t, b=y+t*h, c=.31*h*(1-.53*t);
      quad([a-w,b,z],[a+w,b+.03*h,z],[a+.08*w,b+c,z],[a-.08*w,b+c,z],.29+rand()*.47,PINE);
    }
  }
  for(const side of [-1,1]) for(let band=0;band<3;band++) {
    for(let i=0;i<24;i++) {
      const t=i/23, x=side*(4.6+band*2.3+t*(12+band*6)), z=-19-band*13-rand()*4;
      const height=.26+(t**.83)*(2.68+band*2.32)*(.67+rand()*.47);
      crag(x,z,height,.82+rand()*1.42);
      if(i>3) for(let j=0;j<3;j++) fir(x+rand()-.5,z,height*.73,.65+rand()*2.6);
    }
  }

  // Scree and brush soften the line where the cliffs meet the valley.
  for(const side of [-1,1]) for(let i=0;i<60;i++) {
    const x=side*(3.4+rand()*11.5), z=-15-rand()*6;
    const r=.12+.53*rand();
    crag(x,z,r*.84,r);
    if(i%3===0) fir(x,z,.02,r*2.4);
  }
  const stretch = (x) => x + Math.sign(x) * Math.pow(Math.max(0, Math.abs(x) - 12) / 36, 2) * 72;
  const ground = new Float64Array(97 * 97 * 4);
  for (let i = 0; i < 97 * 97; i++) {
    const x = stretch(i % 97 - 48), z = stretch(Math.floor(i / 97) - 48);
    const d = Math.hypot(x, (z + 2) * 1.15);
    const field = smooth(9, 24, d);
    let y = (fbm(x * 0.045, z * 0.045) - 0.5) * 2.4 * field;
    y += (fbm(x * 0.5, z * 0.5) - 0.5) * 0.07;
    y += smooth(30, 110, d) * fbm(x * 0.02 + 7, z * 0.02) * 9;
    // same formula as groundShade() in GLSL
    const n = fbm(x * 0.3 + 11, z * 0.3);
    ground.set([x, y, z, smooth(0.35, 0.75, n) * 0.8], i * 4);
  }
  vertices = vertices.subarray(0, count * 3);
  faces = faces.subarray(0, count * 3 / 2);
  return {
    vertices, normals: surfaceNormals(vertices, faces),
    attributes: attributes.subarray(0, count * 4), faces, ground,
  };
}
