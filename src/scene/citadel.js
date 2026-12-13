import * as THREE from 'three';

// One batch, with local coordinates for stonework, roof slates and glazing.
// The frame of each tower keeps the shading continuous around its curved walls.
export function citadel(colors, day, time) {
  const vertices = [], faces = [], attributes = [];
  const STONE = 0, SLATE = 1, GLASS = 2, BRASS = 3, FLAG = 4, PINE = 5, ROCK = 6, ROSE = 7;
  const tau = Math.PI * 2;
  let seed = 129;
  const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  function quad(a,b,c,d,shade=1,kind=STONE,upper=shade) {
    const k = vertices.length / 3;
    vertices.push(...a,...b,...c,...d);
    attributes.push(0,0,kind,shade, 1,0,kind,shade, 1,1,kind,upper, 0,1,kind,upper);
    faces.push(k,k+1,k+2,k,k+2,k+3);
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
        attributes[attributes.length-16]=attributes[attributes.length-4]=a;
        attributes[attributes.length-12]=attributes[attributes.length-8]=b;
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
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setAttribute('detail',new THREE.Float32BufferAttribute(attributes,4));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  const material=new THREE.ShaderMaterial({
    uniforms:{uFog:{value:colors.fog},uRim:{value:colors.rim},uDay:day,uTime:time},
    vertexShader:`
      attribute vec4 detail;
      uniform float uTime;
      varying vec4 trim;
      varying vec3 p,n;
      void main(){
        trim=detail;
        n=normal;
        p=(modelMatrix*vec4(position,1.)).xyz;
        if (detail.z==4.) {
          float freeEnd=detail.x;
          float phase=8.*freeEnd-uTime*3.+p.z;
          p.z+=freeEnd*.24*sin(phase);
          p.y+=freeEnd*(.26*sin(phase*.7)+.08*cos(phase*2.));
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec4 trim;
      varying vec3 p,n;
      uniform vec3 uFog,uRim;
      uniform float uDay,uTime;
      float hash(vec2 p) {
        vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noise(vec2 v) {
        vec2 i=floor(v), f=fract(v);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec2 uv=trim.xy;
        float kind=trim.z, shade=trim.w;
        vec3 norm=normalize(n);
        float distanceZ=length(cameraPosition-p);
        vec2 face=vec2(abs(norm.x)>abs(norm.z)?p.z:p.x,p.y);
        vec2 bricks=face*vec2(2.42,5.4);
        bricks.x+=hash(vec2(floor(bricks.y),2.));
        vec2 joint=fract(bricks);
        float weather=noise(face*vec2(3.,.63))*.55+noise(face*.62)*.45;
        float grit=hash(floor(bricks));
        float detail=1.-smoothstep(.34,1.55,fwidth(bricks.y));
        float mortar=smoothstep(.0,.12,min(joint.x,joint.y));
        float rough=1.+detail*(.26*(grit-.5)+.21*(mortar-.86));
        float sun=max(dot(norm,normalize(vec3(.83,.5,-.23))),0.);
        float edge=pow(1.-abs(dot(norm,normalize(cameraPosition-p))),3.);
        float humidity=smoothstep(.38,.8,weather);
        vec3 base=uFog*vec3(.32,.29,.28);
        vec3 light=uRim*(.19+.48*uDay);
        vec3 col=(base*(.36+.92*weather)+light*(sun+.11*edge))*rough*shade;
        col*=mix(vec3(.87,.94,1.),vec3(1.09,1.02,.96),grit);
        vec2 offset=p.xy-vec2(-15.5,9.22);
        float roseGlow=exp(-max(0.,length(offset)-1.12)*2.65)*exp(-abs(p.z+54.)*.75);
        col+=vec3(.21,.066,.016)*roseGlow*(1.-uDay);
        if(kind==1.) {
          float slate=smoothstep(.1,.4,fract(p.y*6.5));
          col*=vec3(.31,.38,.47)*(.77+.36*slate);
          col+=light*.09*edge;
        } else if(kind==2. || kind==7.) {
          vec2 q=2.*uv-1.;
          float lead=1.;
          if(kind==2.) {
            if(uv.y>.69 && length(vec2(abs(q.x)+.42,(uv.y-.69)*4.34))>1.42) discard;
            if(shade>1.3) {col*=1.27;}
            else {
              lead=(.49+.51*smoothstep(.02,.24,abs(q.x)))*(.61+.39*smoothstep(.0,.19,abs(q.y+.1)));
            }
          } else {
            float r=length(q);
            if(r>1.) discard;
            float a=atan(q.y,q.x);
            float sector=mod(a+.314159,.628318)-.314159;
            float petal=length((r*vec2(cos(sector),sin(sector))-vec2(.52,0.))*vec2(3.7,7.7));
            float outer=length(r*vec2(cos(sector),sin(sector))-vec2(.85,0.));
            float inner=abs(r-.14-.045*cos(5.*a));
            lead=max(1.-smoothstep(.76,1.,petal),1.-smoothstep(.08,.129,outer));
            lead=max(lead,1.-smoothstep(.023,.064,inner));
            if(r<.062) lead=1.;
          }
          if(shade<1.3) {
            vec3 ember=mix(vec3(2.1,.64,.13),vec3(3.4,1.66,.57),uv.y);
            float flame=.83+.1*sin(uTime*2.8+floor(p.x*4.))+.07*sin(uTime*4.1+p.z);
            if(kind==7.) {
              ember=mix(vec3(1.38,.38,.06),vec3(.12,.52,1.08),smoothstep(.53,.76,length(q)));
              ember+=vec3(.8,.5,.12)*(1.-smoothstep(.1,.47,length(q)));
            }
            col=base*.145+ember*lead*shade*flame*(1.-.955*uDay);
          }
        } else if(kind==3.) col=light*.71;
        else if(kind==4.) col=vec3(.4,.022,.012)*(.23+.77*uDay)*(.67+.24*sin(uv.x*9.+uTime*3.));
        else if(kind==5.) {
          float twig=abs(uv.x-.5)*2.;
          if(twig>.5+.5*noise(vec2(uv.y*13.,p.x*32.))) discard;
          col=base*vec3(.33,.63,.6)*shade;
        } else if(kind==6.) {
          vec2 rockUv=vec2(p.x+p.z*.42,p.y+p.x*.26);
          float strata=noise(rockUv*vec2(4.,1.5))+.45*noise(rockUv*vec2(11.,17.));
          col=mix(col,base*.72,.55)*vec3(.69,.8,.85)*(.26+strata);
          col+=light*.054*humidity;
        }
        float bank=noise(vec2(p.x*.19+uTime*.018,p.z*.22));
        float low=1.-smoothstep(.1,3.7+2.6*bank,p.y);
        float air=.045+.46*smoothstep(20.,102.,distanceZ);
        float fog=air+(1.-air)*low*(.29+.32*bank);
        if(kind==6.) fog*=smoothstep(13.,49.,distanceZ)*.58+.14;
        if(kind==2. || kind==7.) fog*=.66;
        // Let banks of mist wrap the foundations behind the near trees.
        float floorMist=(1.-smoothstep(1.2,4.3,p.y+1.5*bank-.76))*smoothstep(30.,58.,distanceZ);
        if (kind!=6.) fog=mix(fog,.97,floorMist);
        vec3 result=mix(col,uFog,fog);
        if(kind==6.) {
          float moss=noise(p.xz*4.2)+.28*noise(face*21.);
          result=mix(result,base*vec3(.32,.49,.26),.45*smoothstep(.48,.91,moss));
          result=mix(result,uFog,(.16+.17*bank)*(1.-smoothstep(.0,1.95,p.y)));
        }
        gl_FragColor=vec4(result,1.);
      }`
  });
  const mesh=new THREE.Mesh(geo,material);
  mesh.name='Citadel';
  return mesh;
}
