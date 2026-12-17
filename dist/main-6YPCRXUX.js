import{a as Ht,c as Pt,d as _t,e as Ne,f as kt,g as Ut,h as be,i as Oe,j as it,k as st,l as Bt,m as Gt}from"./chunk-3PPVZE64.js";import{A as pe,Ca as go,Da as xo,E as T,Ea as wo,F as Re,G as fe,H as Ue,I as we,J as de,L as Ee,M as K,N as $t,O as Pe,P as Xt,Q as Zt,R as Kt,S as Jt,T as Ce,U as eo,V as to,W as ut,Z as oo,_ as ro,a as He,aa as ao,b as Ft,ba as Qe,ca as io,d as zt,e as We,f as Ve,fa as ft,g as ye,ga as dt,h as Lt,ha as ht,i as It,ia as so,j as Nt,ja as no,k as je,ka as lo,l as Ot,la as co,m as Wt,n as nt,o as lt,oa as mt,p as xe,pa as uo,q as Vt,qa as fo,r as ct,s as jt,sa as ho,t as qt,u as ne,ua as mo,v as Qt,va as po,w as Yt,wa as Be,x as qe,xa as pt,y as ge,ya as vo}from"./chunk-YTIONYQC.js";import{b as Rt,c as At,i as Dt}from"./chunk-67A3BKFW.js";function Ye(a,e){let t=Math.sin(a*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Wo(a,e){let t=Math.floor(a),r=Math.floor(e),l=a-t,o=e-r,u=l*l*(3-2*l),g=o*o*(3-2*o),y=Ye(t,r),p=Ye(t+1,r),N=Ye(t,r+1),D=Ye(t+1,r+1);return y+(p-y)*u+(N-y)*g+(y-p-N+D)*u*g}function _e(a,e,t=5){let r=0,l=.5,o=1;for(let u=0;u<t;u++)r+=l*Wo(a*o,e*o),o*=2.03,l*=.5;return r}var Ge=(a,e,t)=>{let r=Math.min(Math.max((t-a)/(e-a),0),1);return r*r*(3-2*r)};function Vo(a,e){let t=new Float32Array(a.length);for(let r=0;r<e.length;r+=3){let l=e[r]*3,o=e[r+1]*3,u=e[r+2]*3,g=a[u]-a[o],y=a[u+1]-a[o+1],p=a[u+2]-a[o+2],N=a[l]-a[o],D=a[l+1]-a[o+1],E=a[l+2]-a[o+2],S=y*E-p*D,M=p*N-g*E,$=g*D-y*N;for(let J=r;J<r+3;J++){let A=e[J]*3;t[A]+=S,t[A+1]+=M,t[A+2]+=$}}for(let r=0;r<t.length;r+=3){let l=t[r],o=t[r+1],u=t[r+2],g=1/(Math.sqrt(l*l+o*o+u*u)||1);t[r]*=g,t[r+1]*=g,t[r+2]*=g}return t}function To(){let a=[],e=[],t=[],D=Math.PI*2,E=129,S=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296;function M(s,i,n,f,x=1,v=0,h=x){let d=a.length/3;a.push(...s,...i,...n,...f),t.push(0,0,v,x,1,0,v,x,1,1,v,h,0,1,v,h),e.push(d,d+1,d+2,d,d+2,d+3)}function $(s,i,n=0){let f=Math.sin(n),x=Math.cos(n);return(v,h,d)=>[s+v*x+d*f,h,i+d*x-v*f]}function J(s,i,n,f,x,v=1,h=0){let d=-n/2,w=n/2,c=x/2,m=i+f;M(s(d,i,c),s(w,i,c),s(w,m,c),s(d,m,c),v,h),M(s(w,i,-c),s(d,i,-c),s(d,m,-c),s(w,m,-c),v,h),M(s(d,i,-c),s(d,i,c),s(d,m,c),s(d,m,-c),v,h),M(s(w,i,c),s(w,i,-c),s(w,m,-c),s(w,m,c),v,h),M(s(d,m,c),s(w,m,c),s(w,m,-c),s(d,m,-c),v*1.28,h),M(s(d,i,-c),s(w,i,-c),s(w,i,c),s(d,i,c),v*.38,h)}function A(s,i,n,f,x,v,h=1,d=0){J($(s,n),i,f,x,v,h,d)}function ae(s,i,n,f=24,x=0){let v=(d,[w,c])=>[s+c*Math.sin(d*D/f),w,i+c*Math.cos(d*D/f)],h=n[0];for(let d=1;d<n.length;d++){let w=n[d];for(let c=0;c<f;c++)M(v(c,h),v(c+1,h),v(c+1,w),v(c,w),h[2],x,w[2]);h=w}}function O(s,i,n,f,x){ae(s,i,[[n,x,1],[n+f*.13,x*.72,1.42],[n+f*.23,x*.8,.75],[n+f*.82,x*.14,.94],[n+f*.86,x*.29,1.6],[n+f,.004,1]],8,1)}function te(s,i,n,f){A(s,n-.14,i,.036,.99,.036,1,3);let x=(v,h)=>[s+v*f,n+.76-h*.46-v*.27,i];for(let v=0;v<20;v++){let h=v/20,d=(v+1)/20,w=c=>Math.max(0,c-.62)*.94;for(let c of[0,.5])M(x(h,c+.5-(c?0:w(h))),x(d,c+.5-(c?0:w(d))),x(d,c+(c?w(d):0)),x(h,c+(c?w(h):0)),1,4),t[t.length-16]=t[t.length-4]=h,t[t.length-12]=t[t.length-8]=d}}function q(s,i,n,f,x){let v=(h,d,w,c,m,U)=>M(s(-h,d,c),s(h,d,c),s(h,w,c),s(-h,w,c),m,U);v(n*.77,i-.035,i+f*1.06,.014,1.44,2),v(n*.6,i,i+f,.023,x,2),v(n*.89,i-.054,i,.046,1.6,0)}function B(s,i,n,f,x,v=!1){let h=[[-4,1.24,.62],[.45,1.24,.8],[1,1.08,.78],[1.08,1.12,1.32],[1.17,1,.62],[f-n*.67,1,1.08],[f-n*.45,1,.42],[f-n*.39,1.06,.76],[f-n*.23,1.16,.51],[f-n*.16,1.18,1.4],[f-n*.13,1.12,.66],[f,1.12,.9],[f+.055,1.18,1.52],[f+.11,1.18,1.3],[f+.11,.01,1]];ae(s,i,[[-4,n*1.82,.47],[.6,n*1.68,.62],[1.19,n*1.32,.89],[1.28,n*1.38,1.21],[1.39,n*1.17,1.4],[1.53,n*.98,.71]],16),ae(s,i,h.map(([c,m,U])=>[c,n*m,U]));let d=(c,m)=>ae(s,i,[[c-.07,n,.52],[c,n*m,1.18],[c+.065,n*m,1.35],[c+.09,n,.56]]);for(let c=f-1.89*n;c>1.32;c-=1.45*n)d(c,1.065);for(let c=0;c<16;c++){let m=c*D/16,U=$(s,i,m),ee=(ce,P,j,ie,ue,b)=>{let[G,,L]=U(0,P,n*ce);J($(G,L,m),P,j,ie,ue,b)};if(ee(1.035,f-.54*n,.125*n,.42*n,.17*n,.81),x||(ee(1.04,f+.1,.25*n,.32*n,.23*n,.9),ee(1.04,f+.1+.32*n,.28*n,.055,.27*n,1.38)),c%4===0)ee(.995,0,.17*n,f-.5*n,.22*n,1.07),ee(1.06,.35,.28*n,1.17,.37*n,.74);else if(Math.cos(m)>-.55){let[ce,,P]=U(0,0,n);for(let j=0;j<3;j++){let ie=f-n*(1.63+j*1.45);if(ie<1.25)break;j&&c%2||q($(ce,P,m),ie,n*.147,n*(j?.53:.83),S()<.34?.6+S()*.55:0)}}}if(!x)return;ae(s,i,[[0,1.29,.32],[.022,1.29,1.38],[.105,.94,.96],[.3,.68,.77],[.32,.73,1.25],[.345,.66,.76],[.8,.19,.88],[.83,.21,1.52],[.86,.14,.78],[1,.014,1.16]].map(([c,m,U])=>[f+.1+x*c,n*m,U]),24,1);for(let c=0;c<8;c++){let m=c*D/8,[U,,ee]=$(s,i,m)(0,0,.99*n);O(U,ee,f-.04,.47*x,.139*n)}v?te(s,i,f+x,1.4+n*.63):O(s,i,f+x,.64,.069)}function W(s,i,n,f,x,v){let h=2*f+v,d=x+1.38*f+.19;for(let m=0;m<=n;m++){let ce=function(P,j,ie){let ue=P*Math.PI/24,b=P<12?1:-1;return[ee+j*Math.cos(ue),x+j*(Math.sin(ue)+.38*(1-b*Math.cos(ue))),i+ie]},U=s+m*h;A(U,-3,i,v,d+3,1.68,.78),ae(U,i,[[-4,2.72,.32],[1.4,2.09,.81],[1.78,1.72,1.23],[1.83,1.78,1.32],[1.93,1.61,.7],[2.07,.76,.62]],10),A(U,-3,i+.74,v*.59,d+3,.75,1.05),A(U,-3,i,v+.52,4.15,2.65,.67);for(let P of[1.12,x-.16,d-.21])A(U,P,i,v+.22,.19,2.32,1.36),A(U,P+.19,i,v+.32,.065,2.43,1.68);O(U,i+.89,d+.28,1.38+(m%3===0?.87:0),.29);for(let P of[-1,1]){let j=U+P*v*.34;A(j,x-.04,i+1.07,.14,d-x+.52,.22,1.52),O(j,i+1.07,d+.48,.7,.14),q($(j-P*.21,i+1.126),d-1.28,.145,.97,m%3===1?.52:0)}if(m===n)break;let ee=U+h/2;for(let P=0;P<24;P++){let j=ce(P,f,.84),ie=ce(P+1,f,.84);M(j,[j[0],d,j[2]],[ie[0],d,ie[2]],ie,.78),M(j,ie,ce(P+1,f,-.84),ce(P,f,-.84),.32);let ue=.9+S()*.45;for(let[b,G,L,k]of[[-.075,.015,.88,.38],[.015,.165,.92,ue],[.165,.22,.94,1.54]])M(ce(P,f+b,L),ce(P,f+G,L),ce(P+1,f+G,L),ce(P+1,f+b,L),k)}A(ee,d-.55,i+.935,.24,.56,.15,1.47),A(ee,d-.31,i+1.01,.32,.15,.09,1.21);for(let P of[-1,1]){let j=ee+P*(f-.25);A(j,x+.28,i+.86,.128,d-x-.28,.16,1.23)}}let w=s+n*h/2,c=n*h+v;A(w,d,i,c,.16,2.12,1.32),A(w,d+.16,i,c,.24,1.8,.48),A(w,d+.4,i,c,.09,2,1.4);for(let m=0;m<n*h;m+=.46)A(s+m,d+.49,i+.77,.15,.28,.17,.9);A(w,d+.77,i+.77,c,.085,.22,1.16)}function z(s,i,n,f){A(s,-2,i-2.5,n,f+2,5,.9);let x=f+.64*n;M([s-n/2,f,i],[s+n/2,f,i],[s+.001,x,i],[s-.001,x,i],1);for(let d of[-1,1]){let w=s+d*(n*.5+.19),c=[w,f-.12,i+.18],m=[s,x+.2,i+.18];M(d>0?c:m,d>0?m:c,d>0?[s,x+.2,i-5]:[w,f-.12,i-5],d>0?[w,f-.12,i-5]:[s,x+.2,i-5],.8,1),M([Math.min(s,w),d>0?x:f-.25,i+.2],[Math.max(s,w),d>0?f-.25:x,i+.2],d>0?c:m,d>0?m:c,1.38);let U=s+d*(n/2-.12);A(U,-1,i,.46,f+1.7,.82,1.18),O(U,i,f+.7,2.15,.32)}for(let d of[-1,1]){let w=(c,m)=>[s+d*c*n,f+.64*n-1.28*c*n+m,i+.18];for(let[c,m]of[[-.44,.11],[-.22,.085]]){let U=d>0?0:.51,ee=.51-U;M(w(U,c),w(ee,c),w(ee,c+m),w(U,c+m),1.65)}for(let c=1;c<5;c++){let m=s+d*n*c*.072,U=n*(.31-c*.065);q($(m,i+.06),f+n*.19,n*.039,U,0)}for(let c of[.32,.44]){let m=s+d*n*c;A(m,0,i+.07,.135,f+.19,.25,1.36),A(m,f+.19,i+.07,.21,.16,.32,1.64),O(m,i+.07,f+.35,.88,.13)}}let v=n*.223,h=f-.44;for(let d=0;d<40;d++){let w=(c,m)=>[s+m*v*Math.cos(c*D/40),h+m*v*Math.sin(c*D/40),i+.09];for(let[c,m,U]of[[.95,1.02,.42],[1.02,1.13,1.39],[1.13,1.17,.6]])M(w(d,c),w(d,m),w(d+1,m),w(d+1,c),U+.16*S())}M([s-v,h-v,i+.04],[s+v,h-v,i+.04],[s+v,h+v,i+.04],[s-v,h+v,i+.04],1,7);for(let d=-2;d<=2;d++)q($(s+d*n*.122,i+.05),f-n*.89,n*.079,n*.51,S()*.65+.23);A(s,f-n*.92,i,n,.12,.46,1.47),O(s,i,x,.99,.12)}W(-39.9,-64,10,3.32,2.45,1.34),W(7.15,-38,4,2.04,1.53,.89),W(-26,-43,3,1.93,1.87,.86),A(-16,0,-65,16,7.4,9,.65),z(-15.5,-54,5.35,9.66),z(-22.4,-60,3.7,7.36),z(29,-65,4.4,7.4);for(let s of[[-16.2,-66,1.64,12.55,5.54,!0],[-19.1,-64,1.23,11.35,3.63],[-12.8,-64,.86,10.87,4.55],[-24,-63,1.19,9.28,3.56,!0],[-8.86,-58,1.29,8.61,2.94],[-10.7,-62,.78,9.75,3.43],[-19.3,-56,1.32,9.24,3.41],[-11.6,-55,1.06,8.38,0],[-7.05,-61,.81,7.94,1.91],[25,-69,1.16,7.37,0],[30.85,-70,1.32,8.89,3.45],[34,-72,1.45,9.85,4.15,!0],[7.15,-38,1.31,5.56,0],[17.09,-38,.93,5.74,2.14],[-11.84,-43,1.34,6.11,0],[-21.28,-43,1.28,6.57,2.44]])B(...s);function _(s,i,n,f){let x=[[],[],[]],v=f<.65?6:10;for(let h=0;h<v;h++){let d=D*h/v,w=Math.sin(d)*f,c=Math.cos(d)*f,m=.43+.53*S();x[0].push([s+w*1.18,-.96,i+c*1.18]),x[1].push([s+w*m,n*(.23+S()*.68),i+c*m]),x[2].push([s+w*m*.49-.14*f,n*(.68+.36*S()),i+c*m*.49])}for(let h=0;h<v;h++){let d=(h+1)%v;for(let w=0;w<2;w++){let c=x[w],m=x[w+1];M(c[h],c[d],m[d],m[h],.46+S()*.38,6)}M(x[2][h],x[2][d],[s,n,i],[s,n,i],.9,6)}}function Q(s,i,n,f){let x=(S()-.5)*.17;for(let v=0;v<10;v++){let h=v*.087,d=(.14+S()*.13)*(1-h)*f,w=s+x*f*h,c=n+h*f,m=.31*f*(1-.53*h);M([w-d,c,i],[w+d,c+.03*f,i],[w+.08*d,c+m,i],[w-.08*d,c+m,i],.29+S()*.47,5)}}for(let s of[-1,1])for(let i=0;i<3;i++)for(let n=0;n<24;n++){let f=n/23,x=s*(4.6+i*2.3+f*(12+i*6)),v=-19-i*13-S()*4,h=.26+f**.83*(2.68+i*2.32)*(.67+S()*.47);if(_(x,v,h,.82+S()*1.42),n>3)for(let d=0;d<3;d++)Q(x+S()-.5,v,h*.73,.65+S()*2.6)}for(let s of[-1,1])for(let i=0;i<60;i++){let n=s*(3.4+S()*11.5),f=-15-S()*6,x=.12+.53*S();_(n,f,x*.84,x),i%3===0&&Q(n,f,.02,x*2.4)}let V=s=>s+Math.sign(s)*Math.pow(Math.max(0,Math.abs(s)-12)/36,2)*72,R=new Float64Array(9409*4);for(let s=0;s<9409;s++){let i=V(s%97-48),n=V(Math.floor(s/97)-48),f=Math.hypot(i,(n+2)*1.15),x=Ge(9,24,f),v=(_e(i*.045,n*.045)-.5)*2.4*x;v+=(_e(i*.5,n*.5)-.5)*.07,v+=Ge(30,110,f)*_e(i*.02+7,n*.02)*9;let h=_e(i*.3+11,n*.3);R.set([i,v,n,Ge(.35,.75,h)*.8],s*4)}let X=new Float32Array(a);return{vertices:X,normals:Vo(X,e),attributes:new Float32Array(t),faces:new Uint32Array(e),ground:R}}function Eo(a,e,t,{vertices:r,attributes:l,faces:o,normals:u}){let g=new we;g.setAttribute("position",new fe(r,3)),g.setAttribute("detail",new fe(l,4)),g.setIndex(new fe(o,1)),u?g.setAttribute("normal",new fe(u,3)):g.computeVertexNormals();let y=new K({uniforms:{uFog:{value:a.fog},uRim:{value:a.rim},uDay:e,uTime:t},vertexShader:`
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
      }`,fragmentShader:`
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
      }`}),p=new de(g,y);return p.name="Citadel",p}var $e={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var le=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},jo=new Xt(-1,1,1,-1,0,1),vt=class extends we{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}},qo=new vt,ve=class{constructor(e){this._mesh=new de(qo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jo)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ae=class extends le{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof K?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ee.clone(e.uniforms),this.material=new K({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ve(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Fe=class extends le{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){let l=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let u,g;this.inverse?(u=0,g=1):(u=1,g=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),o.buffers.stencil.setFunc(l.ALWAYS,u,4294967295),o.buffers.stencil.setClear(g),o.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(l.EQUAL,1,4294967295),o.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),o.buffers.stencil.setLocked(!0)}},Xe=class extends le{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ze=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let r=e.getSize(new ne);this._width=r.width,this._height=r.height,t=new ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xe}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ae($e),this.copyPass.material.blending=Ve,this.clock=new fo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),r=!1;for(let l=0,o=this.passes.length;l<o;l++){let u=this.passes[l];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),u.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),u.needsSwap){if(r){let g=this.renderer.getContext(),y=this.renderer.state.buffers.stencil;y.setFunc(g.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),y.setFunc(g.EQUAL,1,4294967295)}this.swapBuffers()}Fe!==void 0&&(u instanceof Fe?r=!0:u instanceof Xe&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let r=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(r,l),this.renderTarget2.setSize(r,l);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(r,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ke=class extends le{constructor(e,t,r=null,l=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=l,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new T}render(e,t,r){let l=e.autoClear;e.autoClear=!1;let o,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),e.autoClear=l}};var yo={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new T(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ke=class a extends le{constructor(e,t,r,l){super(),this.strength=t!==void 0?t:1,this.radius=r,this.threshold=l,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new T(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);this.renderTargetBright=new ge(o,u,{type:xe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let D=0;D<this.nMips;D++){let E=new ge(o,u,{type:xe});E.texture.name="UnrealBloomPass.h"+D,E.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(E);let S=new ge(o,u,{type:xe});S.texture.name="UnrealBloomPass.v"+D,S.texture.generateMipmaps=!1,this.renderTargetsVertical.push(S),o=Math.round(o/2),u=Math.round(u/2)}let g=yo;this.highPassUniforms=Ee.clone(g.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new K({uniforms:this.highPassUniforms,vertexShader:g.vertexShader,fragmentShader:g.fragmentShader}),this.separableBlurMaterials=[];let y=[3,5,7,9,11];o=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);for(let D=0;D<this.nMips;D++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(y[D])),this.separableBlurMaterials[D].uniforms.invSize.value=new ne(1/o,1/u),o=Math.round(o/2),u=Math.round(u/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new pe(1,1,1),new pe(1,1,1),new pe(1,1,1),new pe(1,1,1),new pe(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let N=$e;this.copyUniforms=Ee.clone(N.uniforms),this.blendMaterial=new K({uniforms:this.copyUniforms,vertexShader:N.vertexShader,fragmentShader:N.fragmentShader,blending:ye,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new T,this.oldClearAlpha=1,this.basic=new Re,this.fsQuad=new ve(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let r=Math.round(e/2),l=Math.round(t/2);this.renderTargetBright.setSize(r,l);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(r,l),this.renderTargetsVertical[o].setSize(r,l),this.separableBlurMaterials[o].uniforms.invSize.value=new ne(1/r,1/l),r=Math.round(r/2),l=Math.round(l/2)}render(e,t,r,l,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let u=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let g=this.renderTargetBright;for(let y=0;y<this.nMips;y++)this.fsQuad.material=this.separableBlurMaterials[y],this.separableBlurMaterials[y].uniforms.colorTexture.value=g.texture,this.separableBlurMaterials[y].uniforms.direction.value=a.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[y]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[y].uniforms.colorTexture.value=this.renderTargetsHorizontal[y].texture,this.separableBlurMaterials[y].uniforms.direction.value=a.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[y]),e.clear(),this.fsQuad.render(e),g=this.renderTargetsVertical[y];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=u}getSeperableBlurMaterial(e){let t=[];for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new K({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new K({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ke.BlurDirectionX=new ne(1,0);ke.BlurDirectionY=new ne(0,1);var Co={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Je=class extends le{constructor(){super();let e=Co;this.uniforms=Ee.clone(e.uniforms),this.material=new so({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ve(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===It?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===je?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ot?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wt&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var So={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};var et=class extends le{constructor(e,t,r){super(),this.scene=e,this.camera=t;let l=r.focus!==void 0?r.focus:1,o=r.aperture!==void 0?r.aperture:.025,u=r.maxblur!==void 0?r.maxblur:1;this.renderTargetDepth=new ge(1,1,{minFilter:lt,magFilter:lt,type:xe}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Jt,this.materialDepth.depthPacking=Vt,this.materialDepth.blending=Ve;let g=So,y=Ee.clone(g.uniforms);y.tDepth.value=this.renderTargetDepth.texture,y.focus.value=l,y.aspect.value=t.aspect,y.aperture.value=o,y.maxblur.value=u,y.nearClip.value=t.near,y.farClip.value=t.far,this.materialBokeh=new K({defines:Object.assign({},g.defines),uniforms:y,vertexShader:g.vertexShader,fragmentShader:g.fragmentShader}),this.uniforms=y,this.fsQuad=new ve(this.materialBokeh),this._oldClearColor=new T}render(e,t,r){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let l=e.getClearAlpha(),o=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=r.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(l),e.autoClear=o}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};var Ro=new pe(.3,.15,-1).normalize(),Le=Ro.clone(),tt={value:0},Ao={value:1},xt={value:0},F={zenith:new T(197903),horizon:new T(1647948),moonGlow:new T(9414896),fog:new T(1977172),haze:new T(3622260),ground:new T(.085,.09,.115),groundLight:new T(.17,.175,.21),mist:new T(9019338),disc:new T(1,.99,.95),rim:new T(10270975).multiplyScalar(.8),band:new T(0)},wt={band:new T(0),zenith:new T(2045012),horizon:new T(8689062),moonGlow:new T(16764822),haze:new T(6253176),mist:new T(10331826),disc:new T(2.6,2.15,1.5),rim:new T(14268815).multiplyScalar(.5),ridgeNear:new T(5200230),ridgeFar:new T(6252917),key:new T(16770244),fill:new T(11845844),hemiSky:new T(9016744),hemiGround:new T(2565151)},Qo={band:new T(13662286),zenith:new T(1711410),horizon:new T(9524054),moonGlow:new T(16752736),fog:new T(8673125),haze:new T(5523030),mist:new T(9863306),disc:new T(1.3,.85,.55),rim:new T(16751196).multiplyScalar(.9),ridgeNear:new T(3813956),ridgeFar:new T(5390415),key:new T(16751194),fill:new T(11049144),hemiSky:new T(6182e3),hemiGround:new T(1380366)};wt.fog=wt.horizon.clone().multiplyScalar(1.35);var Et=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function Do(){return new K({side:zt,depthWrite:!1,fog:!1,uniforms:{uMoon:{value:Le},uDay:tt,uScale:Ao,uTime:xt,uZenith:{value:F.zenith},uHorizon:{value:F.horizon},uGlow:{value:F.moonGlow},uDisc:{value:F.disc},uBand:{value:F.band}},vertexShader:`
      varying vec3 vDir;
      void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 uMoon, uZenith, uHorizon, uGlow, uDisc, uBand;
      uniform float uDay, uTime, uScale;
      varying vec3 vDir;
      ${Et}
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uZenith, smoothstep(-0.05, 0.6, h));
        col += uHorizon * 0.35 * exp(-abs(h) * 14.0);
        col += uBand * exp(-abs(h) * 9.0); // dawn/dusk glow, black otherwise
        float m = max(dot(d, uMoon), 0.0);
        col += uGlow * (pow(m, 8.0) * 0.08 + pow(m, 90.0) * 0.14 + pow(m, 1400.0) * 0.3);
        // moon disc with soft maria; by day a larger, softer sun behind haze
        float radius = mix(.042, .022, uDay) * uScale;
        float distanceToMoon = length(d - uMoon);
        float disc = 1.0 - smoothstep(radius - .00065, radius + .00065, distanceToMoon);
        vec3 tang = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
        vec3 bit = cross(tang, uMoon);
        vec2 mp = vec2(dot(d, tang), dot(d, bit)) * 1300.0;
        float maria = 0.;
        if (disc > .0) maria = smoothstep(.32, .76, fbm(mp * .082 + 3.0)) * (1.0 - uDay);
        vec3 moon = uDisc * (1.29 - maria * 1.1);
        col = mix(col, moon, disc);
        // Wind stretches the clouds. Two thin curtains of light share their noise.
        float x = atan(d.z, d.x);
        float night = 1. - smoothstep(.02, .54, uDay);
        vec2 wind = vec2(x * 4. + uTime * .006, h * 12.);
        float cloud = fbm(wind);
        float band = smoothstep(.37, .82, cloud) * smoothstep(.01, .15, h);
        col = mix(col, uZenith * 1.25, band * mix(.43,.62,uDay));
        col += uGlow * band * pow(m, 9.) * .115;
        if (night > 0. && h > .025) {
          float wave = .17 + .067 * sin(x * 9. + uTime * .08) + .038 * sin(x * 5. + 1.7);
          float y = h - wave - .034 * cloud;
          float rays = vn(vec2(x * 78. - uTime * .29, h * 2. + uTime * .06));
          float curtain = exp(-abs(y) * (y > 0. ? 13. : 80.)) * (.38 + rays * .62);
          float silk = exp(-abs(y + .038 * sin(x * 8.)) * 44.);
          vec3 hue = mix(vec3(.012,.28,.24), vec3(.32,.09,.58), smoothstep(.0,.125,y));
          col += night * (1. - pow(m, 28.)) * smoothstep(.025,.135,h) *
                 (1.32 * curtain + .46 * silk) * hue;
          // A shooting star crosses the clear sky occasionally. Time stays
          // at zero with reduced motion, outside the visible part of the arc.
          float flight = mod(uTime + 14., 17.);
          if (flight < 1.45) {
            vec2 delta = d.xy - vec2(-.025 - flight*.355, .31 - flight*.154);
            float axis = dot(delta, vec2(.917,.398));
            float width = abs(dot(delta, vec2(-.398,.917)));
            float tail = exp(-max(axis,0.) * 26. - width * 1850.) * step(.0,axis);
            float head = exp(-length(delta) * 780.);
            col += vec3(.95,1.15,1.55) * night * (tail + 3.*head) * (1.-smoothstep(.83,1.45,flight));
          }
          // A thin ring of scattered moonlight.
          col += night * vec3(.4,.56,.85) * .19 * exp(-530. * abs(distanceToMoon - radius * 1.46));
        }
        // by day: a hot halo tight round the sun and faint rays, so it never reads as the moon
        float ray = 0.55 + 0.45 * sin(atan(dot(d, bit), dot(d, tang)) * 13.0) * sin(atan(dot(d, bit), dot(d, tang)) * 5.0 + 1.3);
        col += uGlow * uDay * (pow(m, 900.0) * 0.55 + pow(m, 60.0) * 0.07 + pow(m, 14.0) * ray * 0.05);
        // At dawn a small flock crosses the valley. The swept wing tips
        // follow the body, with a different downstroke for each bird.
        if (uDay>.04 && d.z<0. && h>.10) {
          float trail = mod(uTime*.058+.64,1.55)-.71 - d.x;
          float i = floor(trail/.022+.5);
          if(i>=0. && i<8.) {
            float x = (trail-i*.022)*112.;
            float flap = sin(uTime*6.+i*2.3);
            float y = (h-.194-.022*sin(uTime*.43+i*.34)-.009*cos(i*4.))*176.;
            float wing = abs(x)*(.48+.49*flap)-x*x*(.59-.21*flap);
            float v = length(vec2(x*.15, y-wing));
            col=mix(col,uZenith*.4,.9*smoothstep(.045,.45,uDay)*(1.-smoothstep(.085,.21,v)));
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }`})}function Yo(a=5200){let e=new Float32Array(a*3),t=new Float32Array(a),r=new Float32Array(a);for(let u=0;u<a;u++){let g=Math.random(),y=Math.random()*.85+.1,p=g*Math.PI*2,N=y,D=Math.sqrt(1-N*N);e.set([Math.cos(p)*D*180,N*180,Math.sin(p)*D*180],u*3),t[u]=Math.pow(Math.random(),6)*3+1.1,r[u]=Math.random()*100}let l=new we;l.setAttribute("position",new fe(e,3)),l.setAttribute("aSize",new fe(t,1)),l.setAttribute("aPhase",new fe(r,1));let o=new K({transparent:!0,depthWrite:!1,fog:!1,blending:ye,uniforms:{uTime:{value:0},uPR:{value:1},uMoon:{value:Le},uDay:tt},vertexShader:`
      attribute float aSize; attribute float aPhase;
      uniform float uTime, uPR, uDay; uniform vec3 uMoon;
      varying float vA;
      void main(){
        vec3 d = normalize(position);
        float tw = 0.65 + 0.35 * sin(uTime * (0.6 + fract(aPhase) * 1.8) + aPhase);
        float nearMoon = smoothstep(0.985, 0.94, dot(d, uMoon));
        vA = tw * smoothstep(0.05, 0.235, d.y) * nearMoon * (1.0 - smoothstep(0.0, 0.45, uDay));
        gl_PointSize = aSize * uPR;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      varying float vA;
      void main(){ float r = length(gl_PointCoord - 0.5); if (r > 0.5) discard;
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), vA * smoothstep(0.5, 0.0, r)); }`});return new Qe(l,o)}var $o=`
  uniform vec3 uHaze; uniform float uHazeA, uHazeT;
  void applyHaze(inout vec3 col, vec3 w){
    float h = exp(-max(w.y, 0.0) * 0.42) * smoothstep(12.0, 34.0, length(w.xz - cameraPosition.xz));
    h *= 0.55 + 0.6 * fbm(w.xz * 0.045 + 2.0 + vec2(uHazeT * 0.02, uHazeT * 0.004));
    float bank = vn(vec2(w.x * 0.035 + uHazeT * 0.03, w.z * 0.16 + 4.0));
    h *= 0.7 + 0.6 * smoothstep(0.35, 0.8, bank) * exp(-max(w.y, 0.0) * 0.25);
    col = mix(col, uHaze, clamp(h * uHazeA, 0.0, 1.0));
  }
`,Tt={uHaze:{value:F.haze},uHazeA:{value:.85},uHazeT:{value:0}},Xo=typeof createImageBitmap<"u"&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent);function Zo(a,e,t){let r=new Yt;return r.userData.loaded=new Promise(l=>{let o=u=>{r.image=u,r.needsUpdate=!0,l()};Xo?(r.flipY=!1,fetch(a).then(u=>u.ok?u.blob():Promise.reject(u.status)).then(u=>createImageBitmap(u,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(o,l)):new lo().load(a,o,void 0,l)}),r.wrapS=r.wrapT=nt,r.anisotropy=t,e&&(r.colorSpace=ct),r}var Ko=`
  vec3 groundShade(vec2 p){
    float n = fbm(vec2(p.x * 0.3 + 11.0, p.y * 0.3));
    return mix(uGShadeA, uGShadeB, smoothstep(0.35, 0.75, n) * 0.8);
  }
`,Jo=`
  uniform vec3 uCrackAt, uCrackCol; uniform float uCrackA, uCrackR;
  float ch(float x){ return fract(sin(x * 127.1 + uCrackAt.z) * 43758.5453); }
  // piecewise-linear zigzag: straight runs with sharp kinks, like split earth
  float zig(float x, float s){ float i = floor(x), f = fract(x); return mix(ch(i + s) - 0.5, ch(i + 1.0 + s) - 0.5, f); }
  vec3 crackGlow(vec2 w){
    vec2 p = (w - uCrackAt.xy) / 1.1; float r = length(p);
    if (uCrackA < 0.002 || r > 1.0) return vec3(0.0);
    float a = atan(p.y, p.x), c = 0.0;
    for (int i = 0; i < 7; i++) {
      float fi = float(i);
      float ang = fi * 0.8976 + ch(fi) * 0.6;
      float off = zig(r * 9.0, fi * 13.0) * 0.07 + zig(r * 23.0, fi * 5.0) * 0.02;
      float da = abs(abs(mod(a - ang + 3.14159, 6.28318) - 3.14159) * r - off * r * 2.0);
      float len = 0.35 + ch(fi + 7.0) * 0.5;
      c += smoothstep(0.0075 * (1.0 - r * 0.5), 0.0, da) * smoothstep(len * uCrackR, len * uCrackR * 0.5, r);
    }
    return uCrackCol * min(c, 1.0) * smoothstep(0.05, 0.12, r) * uCrackA;
  }
`,ze={at:new pe,color:new T,amount:{value:0},reach:{value:1}};function Ho(a,e,t){a.onBeforeCompile=r=>{Object.assign(r.uniforms,e,Tt),t&&(r.defines={...r.defines,GROUND_IMPACT:""}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGDiff, uGNor, uGArm;
        uniform vec3 uGShadeA, uGShadeB;
        uniform float uGNs, uEarthL, uGMapIn;
        varying vec3 vGW;
        ${Et}
        ${Ko}
        ${$o}
        ${Jo}`).replace("#include <fog_fragment>",`gl_FragColor.rgb += crackGlow(vGW.xz);
        applyHaze(gl_FragColor.rgb, vGW);
        #include <fog_fragment>`).replace("#include <map_fragment>",`
        vec2 gw = vGW.xz;
        const float GA = 2.4;
        mat2 gR = mat2(cos(GA), sin(GA), -sin(GA), cos(GA));
        vec2 gA = gw * 0.385;
        vec2 gB = gR * gw * 0.233 + vec2(0.37, 0.71);
        float gBl = smoothstep(0.32, 0.68, fbm(gw * 0.085 + 5.0));
        // before the maps are in: plain mid-grey earth and even roughness (uGMapIn 0)
        vec3 gAlb = mix(vec3(0.5), mix(texture2D(uGDiff, gA).rgb, texture2D(uGDiff, gB).rgb, gBl), uGMapIn);
        vec3 gArm = mix(vec3(1.0), mix(texture2D(uGArm, gA).rgb, texture2D(uGArm, gB).rgb, gBl), uGMapIn);
        float gL = dot(gAlb, vec3(0.2126, 0.7152, 0.0722));
        gAlb = mix(vec3(gL), gAlb, 0.8);
        gAlb *= 0.5 + 0.9 * smoothstep(0.25, 0.75, fbm(gw * 0.03 + 3.0));
        diffuseColor.rgb *= gAlb * mix(1.0, gArm.r, 0.75);`).replace("#include <color_fragment>",`
        #ifdef GROUND_IMPACT
          // crater vertex colours are earth/stone/crack shades: keep only their
          // brightness relative to plain earth, on top of the field's shade
          diffuseColor.rgb *= groundShade(gw) * clamp(dot(vColor.rgb, vec3(0.3333)) / uEarthL, 0.25, 1.8);
        #else
          #include <color_fragment>
        #endif`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * mix(0.85, 1.0, gArm.g);").replace("#include <normal_fragment_maps>",`
        {
          vec3 nA = texture2D(uGNor, gA).xyz * 2.0 - 1.0;
          vec3 nB = texture2D(uGNor, gB).xyz * 2.0 - 1.0;
          nB.xy = nB.xy * gR;
          vec3 gn = mix(vec3(0.0, 0.0, 1.0), mix(nA, nB, gBl), uGMapIn);
          gn.xy *= uGNs;
          gn = normalize(gn);
          vec3 gT = mat3(viewMatrix) * vec3(1.0, 0.0, 0.0);
          gT -= normal * dot(gT, normal); gT *= inversesqrt(max(dot(gT, gT), 1e-6));
          vec3 gBt = mat3(viewMatrix) * vec3(0.0, 0.0, 1.0);
          gBt -= normal * dot(gBt, normal); gBt *= inversesqrt(max(dot(gBt, gBt), 1e-6));
          normal = normalize(gT * gn.x + gBt * gn.y + normal * gn.z);
        }`)},a.customProgramCacheKey=()=>t?"ground-impact":"ground"}var er="assets/textures/brown_mud_rocks_01/",tr={uGDiff:["diff",!0],uGNor:["nor_gl",!1],uGArm:["arm",!1]},or={256:"webp",512:"webp","1k":"jpg","2k":"jpg"};function rr(a,e){return Object.fromEntries(Object.entries(tr).map(([t,[r,l]])=>[t,Zo(`${er}${r}_${a}.${or[a]}`,l,e)]))}function ar(){let a=(e,t,r,l)=>{let o=new oo(new Uint8Array([e,t,r,255]),1,1);return o.wrapS=o.wrapT=nt,l&&(o.colorSpace=ct),o.needsUpdate=!0,o};return{uGDiff:{value:a(128,128,128,!0)},uGNor:{value:a(128,128,255,!1)},uGArm:{value:a(255,255,0,!1)},uGMapIn:{value:0},uGShadeA:{value:F.ground},uGShadeB:{value:F.groundLight},uGNs:{value:1.15},uEarthL:{value:(.0423+.0335+.0222)/3},uCrackAt:{value:ze.at},uCrackCol:{value:ze.color},uCrackA:ze.amount,uCrackR:ze.reach}}function ir(a,e){let t=new Pe(96,96,96,96);t.rotateX(-Math.PI/2);let r=t.attributes.position,l=new Float32Array(r.count*3),o=new T;for(let y=0;y<r.count;y++){let p=y*4;r.setXYZ(y,e[p],e[p+1],e[p+2]),o.copy(F.ground).lerp(F.groundLight,e[p+3]).toArray(l,y*3)}t.setAttribute("color",new fe(l,3)),t.computeVertexNormals();let u=new no({vertexColors:!0,roughness:1,metalness:0,side:We});Ho(u,a,!1);let g=new de(t,u);return g.receiveShadow=!0,g}function sr(a,e){a.name!=="impact_earth"||a.userData.grounded||(a.userData.grounded=!0,a.vertexColors=!0,a.roughness=1,Ho(a,e,!0),a.needsUpdate=!0)}function nr(){let a=new Ce;return[{z:-95,base:0,amp:12,f:.02,seed:5,color:1055293},{z:-150,base:4,amp:22,f:.012,seed:9,color:1253190}].reverse().forEach(t=>{let r=new ft;r.moveTo(-320,-20);for(let o=-320;o<=320;o+=4)r.lineTo(o,t.base+_e(o*t.f+t.seed,t.seed)*t.amp);r.lineTo(320,-20);let l=new de(new dt(r),new Re({color:t.color,fog:!1}));l.userData.near=t.z===-95,l.position.z=t.z,a.add(l)}),a}var Po=Array.from({length:7},()=>new qe(0,0,0,0));function Mo(a,e,t,r){let l=new K({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uColor:{value:F.mist},uAlpha:{value:t},uSpeed:{value:r},uScale:{value:e},uHoles:{value:Po}},vertexShader:`
      varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`
      uniform float uTime, uAlpha, uSpeed, uScale; uniform vec3 uColor; uniform vec4 uHoles[7];
      varying vec2 vUv; varying vec3 vW;
      ${Et}
      void main(){
        // parted around each blade: thinned in a soft ring and pushed outward
        float part = 1.0; vec2 push = vec2(0.0);
        for (int i = 0; i < 7; i++) {
          vec2 dv = vW.xz - uHoles[i].xy; float r = uHoles[i].z;
          float d = length(dv);
          float k = r > 0.0 ? smoothstep(r, r * 0.25, d) : 0.0;
          part -= 0.75 * k;
          push += dv / max(d, 1e-3) * k * r * 0.5;
        }
        vec2 p = (vW.xz - push) * uScale;
        float n = fbm(p + vec2(uTime * uSpeed, uTime * uSpeed * 0.4));
        n = fbm(p * 1.3 + n * 1.8 - vec2(uTime * uSpeed * 0.6, 0.0));
        float edge = smoothstep(0.5, 0.18, length(vUv - 0.5));
        gl_FragColor = vec4(uColor, smoothstep(0.35, 0.85, n) * uAlpha * edge * max(part, 0.0));
      }`}),o=new de(new Pe(70,50),l);return o.rotation.x=-Math.PI/2,o.position.set(0,a,-6),o.renderOrder=2,o}function lr(a=360){let e=new Float32Array(a*3),t=new Float32Array(a);for(let o=0;o<a;o++)e.set([(Math.random()-.5)*22,Math.random()*3.2+.2,Math.random()*-12+3],o*3),t[o]=Math.random()*100;let r=new we;r.setAttribute("position",new fe(e,3)),r.setAttribute("aSeed",new fe(t,1));let l=new K({transparent:!0,depthWrite:!1,blending:ye,uniforms:{uTime:{value:0},uPR:{value:1},uAlpha:{value:1},uBeacon:{value:new qe(0,0,0,0)},uTint:{value:new T}},vertexShader:`
      attribute float aSeed; uniform float uTime, uPR, uAlpha; varying float vA;
      uniform vec4 uBeacon;
      varying float vPull;
      void main(){
        vec3 p = position;
        float t = uTime * (0.12 + fract(aSeed) * 0.15) + aSeed;
        p += vec3(sin(t * 1.3) * 0.6, sin(t * 0.9) * 0.35, cos(t * 1.1) * 0.6);
        // A handful of the existing fireflies trace two rising helices.
        // Fade between positions rather than dragging motes across the lens.
        vPull = 0.;
        if (aSeed < 8. && uBeacon.w > .01) {
          float h = fract(aSeed + uTime * .27);
          float theta = h * 6.28 + uTime * 1.3 + step(4., aSeed) * 3.14159;
          float radius = .18 + .11 * sin(3.14 * h) + .07 * fract(5. * aSeed);
          vPull = smoothstep(.0, 1., uBeacon.w);
          if (vPull > .5) p = uBeacon.xyz + vec3(radius * cos(theta), .06 + h * 1.58, radius * sin(theta));
        }
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vA = (0.4 + 0.6 * pow(0.5 + 0.5 * sin(uTime * 1.7 + aSeed * 3.0), 3.0)) * smoothstep(-28.0, -8.0, mv.z) * uAlpha;
        if (vPull > .0) {
          vA *= abs(2. * vPull - 1.);
          if (vPull > .5) vA = (2. * vPull - 1.) * sin(3.14159 * fract(aSeed + uTime * .27)) * .85;
        }
        gl_PointSize = (4.5 + fract(aSeed * 7.0) * 5.5) * uPR * (6.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying float vA, vPull;
      uniform vec3 uTint;
      void main(){ float r = length(gl_PointCoord - 0.5); if (r > 0.5) discard;
        vec3 colour = mix(vec3(2.95, 1.45, .37), uTint * 3. + .24, vPull);
        gl_FragColor = vec4(colour, vA * pow(1.0 - r * 2.0, 2.0)); }`});return new Qe(r,l)}function cr(a=44){let e=new Float32Array(a*3),t=new Float32Array(a);for(let o=0;o<a;o++)e.set([(Math.random()-.5)*24,Math.random()*3+.15,Math.random()*-13+4],o*3),t[o]=Math.random()*100;let r=new we;r.setAttribute("position",new fe(e,3)),r.setAttribute("aSeed",new fe(t,1));let l=new K({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:0},uPR:{value:1},uColor:{value:new T}},vertexShader:`
      attribute float aSeed; uniform float uTime, uWind, uPR; varying float vA;
      void main(){
        vec3 p = position;
        p.x = mod(p.x + uWind * (0.75 + fract(aSeed * 3.1) * 0.5) + 12.0, 24.0) - 12.0;
        p.y += sin(uTime * 0.8 + aSeed) * 0.22 + sin(uTime * 2.3 + aSeed * 5.0) * 0.04;
        p.z += sin(uTime * 0.5 + aSeed * 2.0) * 0.3;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vA = smoothstep(12.0, 9.5, abs(p.x)) * smoothstep(-26.0, -6.0, mv.z) * (0.45 + 0.55 * fract(aSeed * 7.3));
        gl_PointSize = (1.6 + fract(aSeed * 5.7) * 1.6) * uPR * (6.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; varying float vA;
      void main(){ float r = length(gl_PointCoord - 0.5); if (r > 0.5) discard;
        gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.15, r) * 0.7); }`});return new Qe(r,l)}function ur(a=3){let e=new ft;e.moveTo(0,-.05),e.quadraticCurveTo(.032,-.01,0,.05),e.quadraticCurveTo(-.032,-.01,0,-.05);let t=new dt(e,4),r=new uo().copy(t);r.instanceCount=a,r.setAttribute("aSeed",new ro(new Float32Array(Array.from({length:a},(u,g)=>g*.37+Math.random()*.2)),1));let l=new K({side:We,uniforms:{uTime:{value:0},uWind:{value:0},uColor:{value:new T}},vertexShader:`
      attribute float aSeed; uniform float uTime, uWind; varying float vShade;
      mat3 rot(vec3 a){ vec3 s = sin(a), c = cos(a);
        return mat3(c.y*c.z, c.y*s.z, -s.y, s.x*s.y*c.z - c.x*s.z, s.x*s.y*s.z + c.x*c.z, s.x*c.y, c.x*s.y*c.z + s.x*s.z, c.x*s.y*s.z - s.x*c.z, c.x*c.y); }
      void main(){
        // each leaf crosses the 20 m field once per lap of 70-100 m of wind
        float L = 70.0 + fract(aSeed * 7.7) * 30.0;
        float x = mod(uWind * 1.3 + aSeed * 41.0, L) - 10.0;
        float on = step(x, 10.0);
        float u = (x + 10.0) / 20.0;
        vec3 a = vec3(uTime * 2.1 + aSeed * 9.0, uTime * 1.3 + aSeed * 3.0, uTime * 2.7);
        vec3 p = rot(a) * position * on;
        vShade = 0.55 + 0.45 * abs(rot(a)[2].z);
        p += vec3(x, 2.4 - u * 2.0 + sin(uTime * 1.7 + aSeed * 6.0) * 0.18, -5.0 + fract(aSeed * 3.3) * 7.0 + sin(uTime * 0.9 + aSeed) * 0.4);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform vec3 uColor; varying float vShade;
      void main(){ gl_FragColor = vec4(uColor * vShade, 1.0); }`}),o=new de(r,l);return o.frustumCulled=!1,o}var gt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",bt=class extends le{constructor(){super(),this.needsSwap=!1,this.enabled=!1;let e={type:xe,depthBuffer:!1};this.rtA=new ge(1,1,e),this.rtB=new ge(1,1,e),this.light=new ne(.5,.5),this.aspect=1,this.mask=new K({uniforms:{tColor:{value:null},tDepth:{value:null},uLight:{value:this.light},uAspect:{value:1},uFloor:{value:new T}},vertexShader:gt,fragmentShader:`
        uniform sampler2D tColor, tDepth; uniform vec2 uLight; uniform float uAspect; uniform vec3 uFloor; varying vec2 vUv;
        void main(){
          float sky = step(0.99999, texture2D(tDepth, vUv).x);
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float near = exp(-dot(d, d) * 14.0);
          vec3 c = texture2D(tColor, vUv).rgb;
          // only what outshines the plain sky: the disc and its halo
          c = max(min(c, vec3(3.0)) - uFloor, 0.0);
          gl_FragColor = vec4(c * sky * near, 1.0);
        }`,depthTest:!1,depthWrite:!1});let t=r=>new K({uniforms:{tIn:{value:null},uLight:{value:this.light},uStep:{value:r}},vertexShader:gt,fragmentShader:`
        uniform sampler2D tIn; uniform vec2 uLight; uniform float uStep; varying vec2 vUv;
        void main(){
          vec2 dv = (uLight - vUv) * uStep;
          float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec2 uv = vUv + dv * j;
          vec3 acc = vec3(0.0); float w = 1.0, sum = 0.0;
          for (int i = 0; i < 16; i++) { acc += texture2D(tIn, uv).rgb * w; sum += w; w *= 0.93; uv += dv; }
          gl_FragColor = vec4(acc / sum, 1.0);
        }`,depthTest:!1,depthWrite:!1});this.blurA=t(.045),this.blurB=t(.012),this.add=new K({uniforms:{tIn:{value:null},uTint:{value:new T},uStrength:{value:0},uLight:{value:this.light},uAspect:this.mask.uniforms.uAspect},vertexShader:gt,fragmentShader:`
        uniform sampler2D tIn; uniform vec3 uTint; uniform float uStrength, uAspect; uniform vec2 uLight; varying vec2 vUv;
        void main(){
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float r = length(d);
          // kept off the disc itself, so the moon stays crisp and the shafts start beside it
          gl_FragColor = vec4(texture2D(tIn, vUv).rgb * uTint * uStrength * exp(-r * 1.6) * mix(0.18, 1.0, smoothstep(0.03, 0.16, r)), 1.0);
        }`,blending:ye,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new ve(this.mask)}setSize(e,t){this.rtA.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.rtB.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.mask.uniforms.uAspect.value=e/Math.max(t,1)}render(e,t,r){let l=this.quad;this.mask.uniforms.tColor.value=r.texture,this.mask.uniforms.tDepth.value=r.depthTexture,l.material=this.mask,e.setRenderTarget(this.rtA),l.render(e),this.blurA.uniforms.tIn.value=this.rtA.texture,l.material=this.blurA,e.setRenderTarget(this.rtB),l.render(e),this.blurB.uniforms.tIn.value=this.rtB.texture,l.material=this.blurB,e.setRenderTarget(this.rtA),l.render(e),this.add.uniforms.tIn.value=this.rtA.texture,l.material=this.add;let o=e.autoClear;e.autoClear=!1,e.setRenderTarget(r),l.render(e),e.autoClear=o}};function fr(a){let e=new ut;e.add(new de(new ht(50,48,24),Do()));let t=(o,u,g,y,p)=>{let N=new de(new Pe(o,u),new Re({color:new T(13162239).multiplyScalar(g),side:We}));N.position.set(...y),N.lookAt(...p),e.add(N)};t(30,6,1.4,[0,18,14],[0,0,0]),t(26,7,.9,[0,3,30],[0,1.5,0]),t(4,26,2.2,[-20,6,-16],[0,2,0]),t(4,20,.7,[22,5,6],[0,2,0]);let r=new Zt(a),l=r.fromScene(e,.02,.1,100).texture;return r.dispose(),l}var dr={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new ne(1,1)},uGrade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform vec2 uRes; uniform float uGrade; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      // grade (display space): a gentle filmic S that leaves the blacks where
      // they are, cool shadows, warm highlights
      vec3 gr = clamp(c.rgb, 0.0, 1.0);
      gr += 0.38 * gr * (1.0 - gr) * (gr - 0.2);
      float l = dot(gr, vec3(0.2126, 0.7152, 0.0722));
      gr += vec3(-0.006, 0.0, 0.012) * (1.0 - smoothstep(0.0, 0.35, l)) + vec3(0.018, 0.008, -0.012) * smoothstep(0.35, 0.95, l);
      c.rgb = mix(c.rgb, gr, uGrade);
      vec2 q = vUv - 0.5; q.x *= uRes.x / uRes.y;
      c.rgb *= mix(0.55, 1.0, smoothstep(1.05, 0.25, length(q)));
      float g = fract(sin(dot(floor(vUv * uRes) + floor(uTime * 24.0) * 17.0, vec2(12.9898, 78.233))) * 43758.5453);
      c.rgb += (g - 0.5) * 0.022;
      gl_FragColor = c;
    }`},hr={uniforms:{tDiffuse:{value:null},uRes:{value:new ne(1,1)},uStrata:{value:new qe(0,0,1,0)},uCamY:{value:0},uFlare:{value:new pe(.5,.5,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uRes; varying vec2 vUv;
    uniform vec4 uStrata; uniform float uCamY; uniform vec3 uFlare;
    float sh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float sn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
      return mix(mix(sh(i), sh(i+vec2(1,0)), u.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), u.x), u.y); }
    // A cut through the ground at the camera's depth: soil, clay, gravel, bedrock,
    // warm near the smithy's roof. Drawn in world metres, so it slides past as the camera sinks.
    vec3 earth(vec2 uv){
      vec2 w = vec2((uv.x - 0.5) * uRes.x / uRes.y, uv.y - 0.5) * 4.2;
      float y = uCamY + w.y;
      float d = -y + (sn(vec2(w.x * 0.4, y * 0.3)) - 0.5) * 1.3;
      vec3 c = vec3(0.050, 0.042, 0.038);                                   // topsoil
      c = mix(c, vec3(0.105, 0.072, 0.052), smoothstep(1.0, 1.25, d));       // clay
      c = mix(c, vec3(0.068, 0.066, 0.068), smoothstep(3.4, 3.6, d));        // gravel
      c = mix(c, vec3(0.050, 0.054, 0.068), smoothstep(6.2, 6.5, d));        // bedrock
      c = mix(c, vec3(0.085, 0.050, 0.032), smoothstep(9.6, 11.6, d));       // warm above the smithy
      // sediment: thin bands, light and dark, gently wavy
      float band = fract(d * 1.6 + sn(vec2(w.x * 0.8, d)) * 0.5);
      c *= 1.0 + 0.35 * smoothstep(0.05, 0.0, abs(band - 0.5)) - 0.25 * smoothstep(0.1, 0.0, band);
      c *= 0.84 + 0.3 * sn(vec2(w.x, y) * 36.0);                             // grain
      // stones: thick in the gravel, scattered elsewhere; lit from the side the light comes from
      vec2 p = vec2(w.x, y) * 2.6;
      vec2 cell = floor(p), f = fract(p) - 0.5;
      float h = sh(cell);
      float dens = 0.05 + 0.4 * smoothstep(3.3, 3.7, d) * (1.0 - smoothstep(6.0, 6.6, d)) + 0.1 * smoothstep(6.6, 7.4, d);
      if (h < dens) {
        vec2 o = (vec2(sh(cell + 7.1), sh(cell + 3.3)) - 0.5) * 0.3;
        float r = 0.1 + 0.2 * sh(cell + 1.9);
        vec2 e = (f - o) / vec2(r * (1.0 + 0.5 * sh(cell + 4.4)), r);
        float k = dot(e, e) + (sn(f * 9.0 + cell) - 0.5) * 0.45;
        float from = mix(1.0, -1.0, smoothstep(8.5, 11.5, d));               // moon above, fire below
        float lit = clamp(0.5 + 0.6 * e.y * from, 0.0, 1.0);
        vec3 stone = mix(vec3(0.15, 0.15, 0.16), vec3(0.17, 0.13, 0.10), smoothstep(1.0, 3.0, d) * (1.0 - smoothstep(3.4, 4.0, d)));
        stone *= (0.75 + 0.5 * sh(cell + 5.2)) * (0.4 + 0.8 * lit);
        vec2 sd = e + vec2(0.0, 0.45 * from);
        c *= 1.0 - 0.45 * smoothstep(1.7, 0.9, dot(sd, sd));                // its shadow on the earth
        c = mix(c, stone, smoothstep(1.0, 0.84, k));
      }
      return c;
    }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      if (uFlare.z > 0.0) {
        vec2 fd = (vUv - uFlare.xy) * vec2(uRes.x / uRes.y, 1.0);
        float streak = exp(-abs(fd.y) * 110.0) * exp(-abs(fd.x) * 2.6);
        c.rgb += vec3(0.72, 0.84, 1.0) * uFlare.z * (streak * 0.6 + exp(-dot(fd, fd) * 70.0) * 0.4);
      }
      if (uStrata.w > 0.0) {
        // edge 1 enters first (the ground going down, the smithy's roof going up), edge 2 lets go
        bool down = uStrata.z > 0.0;
        float uy = down ? vUv.y : 1.0 - vUv.y;
        float a = uStrata.x * 1.3 - 0.15 + (sn(vec2(vUv.x * 9.0, 1.7)) - 0.5) * 0.07 + (sn(vec2(vUv.x * 37.0, 4.2)) - 0.5) * 0.025;
        float b = uStrata.y * 1.3 - 0.15 + (sn(vec2(vUv.x * 7.0, 8.3)) - 0.5) * 0.09 + (sn(vec2(vUv.x * 29.0, 2.6)) - 0.5) * 0.03;
        float m = smoothstep(a + 0.003, a - 0.003, uy) * smoothstep(b - 0.003, b + 0.003, uy);
        vec3 moonC = vec3(0.32, 0.42, 0.7), fireC = vec3(1.0, 0.42, 0.14);
        vec3 e = earth(vUv);
        e += (down ? moonC : fireC) * exp(-max(a - uy, 0.0) * 14.0) * 0.3;
        e += (down ? fireC : moonC) * exp(-max(uy - b, 0.0) * 10.0) * 0.32;
        c.rgb = mix(c.rgb, e, m);
      }
      gl_FragColor = c;
    }`};function _o(a,{lite:e,maxPR:t,reducedMotion:r,landscape:l}){let o=new eo({canvas:a,antialias:!1,powerPreference:"high-performance"});o.setDrawingBufferSize(window.innerWidth,window.innerHeight,t),o.toneMapping=je,o.toneMappingExposure=1.05,o.shadowMap.enabled=!0,o.shadowMap.type=Ft;let u=new ut;u.fog=new to(F.fog,.022),u.environment=fr(o),u.environmentIntensity=1.35;let g=new $t(30,1,.1,400),y=new de(new ht(300,64,32),Do());y.renderOrder=-2;let p=Yo();p.renderOrder=-1;let N=new Ce;N.add(y,p);let D=Math.min(8,o.capabilities.getMaxAnisotropy()),E=ar(),S=0,M=new Ce,$=new Ce;$.visible=!1;let J=new Ce,A=Eo(F,tt,xt,l);J.add(A),M.add(J);let ae=nr();M.add(ae,ir(E,l.ground)),u.add(N,M,$);let O=Mo(.14,.18,.16,.05),te=Mo(.7,.1,.06,.03),q=lr(),B=cr(520),W=ur();M.add(O,te,q,B,W);let z=new mt(12374271,2.6);z.position.copy(Ro).multiplyScalar(30).setY(16),z.castShadow=!0;let _=e?1024:2048;z.shadow.mapSize.set(_,_),Object.assign(z.shadow.camera,{left:-12,right:12,top:10,bottom:-6,near:1,far:70}),z.shadow.bias=-4e-4,z.shadow.normalBias=.02;let Q=new mt(10334440,1.25);Q.position.set(3,4,9);let V=new co(2899322,329228,.5);M.add(z,Q,V),u.add(z.target);let R=new Ze(o);for(let C of[R.renderTarget1,R.renderTarget2])C.depthTexture=new Kt(1,1);R.addPass(new Ke(u,g));let X=new bt;R.addPass(X);let s=new et(u,g,{focus:4,aperture:0,maxblur:.006});s.materialDepth.name="dof-depth",s.enabled=!1,R.addPass(s);let i=new ke(new ne(1,1),.5,.55,.88);R.addPass(i);let n=new Je;R.addPass(n);let f=new Ae(hr);f.enabled=!1,R.addPass(f);let x=new Ae(dr);R.addPass(x);function v(C=!1){let H=window.innerWidth,Y=window.innerHeight;C||(o.setSize(H,Y,!1),R.setSize(H,Y));let se=o.getPixelRatio()*(e?.42:.6);i.setSize(Math.round(H*se),Math.round(Y*se)),i.resolution.set(H,Y),g.aspect=H/Y;let oe=g.aspect<.9;J.position.set(oe?9:0,0,oe?-16:0),g.updateProjectionMatrix();let Z=o.getPixelRatio();x.uniforms.uRes.value.set(H*Z,Y*Z),f.uniforms.uRes.value.set(H*Z,Y*Z),p.material.uniforms.uPR.value=Z,q.material.uniforms.uPR.value=Z*(Y/900),B.material.uniforms.uPR.value=Z*(Y/900)}v(!0);let h=new pe,d=new pe,w=0,c=0,m=0;function U(C){let H=Math.min(Math.max(C-c,0),.1);c=C;let Y=he.quality?.fx!==!1,se=he.windPhase?.()??C*.07,oe=.5+.5*Math.sin(se*Math.PI*2);w+=H*(.35+.9*oe),Tt.uHazeT.value=C,B.visible=W.visible=Y,B.material.uniforms.uTime.value=W.material.uniforms.uTime.value=C,B.material.uniforms.uWind.value=W.material.uniforms.uWind.value=w;let Z=0;if(Y&&!re&&j>0&&(g.getWorldDirection(d),d.dot(Le)>.2)){h.copy(Le).multiplyScalar(100).add(g.position).project(g);let Me=Math.max(Math.abs(h.x),Math.abs(h.y));Z=j*Ge(1.5,.95,Me),X.light.set(h.x*.5+.5,h.y*.5+.5)}X.enabled=Z>.002,X.add.uniforms.uStrength.value=Z,N.position.copy(g.position),xt.value=C,p.material.uniforms.uTime.value=C,m+=H*k*(3.5+2*oe),O.material.uniforms.uTime.value=C+m,te.material.uniforms.uTime.value=C+m,B.material.uniforms.uWind.value+=m*.54,S&&E.uGMapIn.value<1&&(E.uGMapIn.value=Math.min(1,E.uGMapIn.value+H/1.2)),q.material.uniforms.uTime.value=C,x.uniforms.uTime.value=C,he.weather?.(C)}function ee(C,H){s.enabled=H>.01,s.uniforms.focus.value=C,s.uniforms.aperture.value=H*.0035}let ce={zenith:F.zenith.clone(),horizon:F.horizon.clone(),moonGlow:F.moonGlow.clone(),fog:F.fog.clone(),haze:F.haze.clone(),mist:F.mist.clone(),disc:F.disc.clone(),rim:F.rim.clone(),band:F.band.clone(),ridgeNear:new T(1055293),ridgeFar:new T(1253190),key:z.color.clone(),fill:Q.color.clone(),hemiSky:V.color.clone(),hemiGround:V.groundColor.clone()},P={key:[z.intensity,4.2,3.4],keyY:[16,24,6],elev:[.15,.17,.11],fill:[Q.intensity,1.3,1],hemi:[V.intensity,1.25,.8],density:[u.fog.density,.0145,.02],hazeA:[.85,.5,.8],exposure:[o.toneMappingExposure,.86,.98],bloom:[i.strength,.3,.38],env:[u.environmentIntensity,1.1,1],motes:[1,.25,.6],shafts:[.85,.5,.7]},j=0,ie={night:new T(.32,.36,.46),day:new T(.42,.4,.38)},ue={night:new T(.035,.032,.035),day:new T(.16,.11,.07)},b=new T(722950),G=0,L=0,k=0,re=!1,Se=new T(15316600),De=(C,H)=>{C.copy(ce[H]).lerp(wt[H],G).lerp(Qo[H],L)},me=C=>{let[H,Y,se]=P[C],oe=H+(Y-H)*G;return oe+(se-oe)*L},Io=ae.children.map(C=>[C.material,C.userData.near?"ridgeNear":"ridgeFar"]);function Ct(){tt.value=G;for(let H of["zenith","horizon","moonGlow","fog","haze","mist","disc","rim","band"])De(F[H],H);for(let[H,Y]of Io)De(H.color,Y),H.color.lerp(F.fog,.48);De(z.color,"key"),De(Q.color,"fill"),De(V.color,"hemiSky"),De(V.groundColor,"hemiGround");let C=g.aspect<.9;Ao.value=C?.55:1,Le.set(C?.174*g.aspect:Math.min(.297,g.aspect*.193),me("elev")+(C?-.023:.012),-1).normalize(),z.position.set(.3,0,-1).normalize().multiplyScalar(30).setY(me("keyY")),Tt.uHazeA.value=me("hazeA"),q.material.uniforms.uAlpha.value=me("motes"),j=me("shafts")*(C?.26:.7),X.add.uniforms.uTint.value.copy(F.moonGlow).lerp(F.disc,.5),X.mask.uniforms.uFloor.value.copy(F.horizon).multiplyScalar(1.6),B.material.uniforms.uColor.value.copy(ie.night).lerp(ie.day,G),F.mist.lerp(Se,.86*k),F.haze.lerp(Se,.48*k),F.horizon.lerp(Se,.39*k),F.fog.lerp(Se,.36*k),O.material.uniforms.uAlpha.value=.16+k*.26,te.material.uniforms.uAlpha.value=.06+k*.15,B.material.uniforms.uColor.value.lerp(Se,k),B.geometry.setDrawRange(0,44+Math.round(476*k)),W.material.uniforms.uColor.value.copy(ue.night).lerp(ue.day,G),x.uniforms.uGrade.value=re?0:1,i.strength=re?P.bloom[0]:me("bloom"),u.environmentIntensity=re?P.env[0]:me("env"),o.toneMappingExposure=re?P.exposure[0]:me("exposure"),z.intensity=re?0:me("key"),Q.intensity=re?0:me("fill"),V.intensity=re?0:me("hemi"),u.fog.color.copy(re?b:F.fog),u.fog.density=re?.06:me("density")}function No(C,H,Y=0){k=Y,G=Math.min(1,Math.max(0,C)),L=H??Math.pow(Math.sin(Math.PI*G),1.5)*.85,Ct()}function rt(C){N.visible=M.visible=!C,$.visible=C,z.shadow.autoUpdate=!C,re=C,he.shadowHold=1,Ct()}function Oo(C=!1){let H=o.getRenderTarget(),Y=re,se=he.shadowHold,oe=[R.readBuffer,R.writeBuffer,s.renderTargetDepth];for(let I of oe)I.scissor.set(0,0,4,4),I.scissorTest=!0;let Z=[],Me=[],at=new Set;u.traverse(I=>{(I.isMesh||I.isPoints||I.isSprite)&&I.frustumCulled&&(I.frustumCulled=!1,Z.push(I)),I.userData.landing&&!I.visible&&(I.visible=!0,Me.push(I));for(let Ie of[].concat(I.material||[]))Ie.userData.baseOpacity!==void 0&&at.add(Ie)});let St=()=>at.forEach(I=>{I.transparent=!I.transparent,I.needsUpdate=!0}),Mt=[];u.traverse(I=>{I.isLight&&I.castShadow&&(Mt.push([I,I.shadow.autoUpdate]),I.shadow.autoUpdate=!0)});try{C!==re&&rt(C),o.setRenderTarget(R.readBuffer),o.shadowMap.needsUpdate=!1,o.render(u,g),o.shadowMap.needsUpdate=!0,o.render(u,g),C||s.render(o,R.writeBuffer,R.readBuffer),f.render(o,R.writeBuffer,R.readBuffer),!C&&at.size&&(St(),o.setRenderTarget(R.readBuffer),o.render(u,g),s.render(o,R.writeBuffer,R.readBuffer),St())}finally{for(let I of oe)I.scissorTest=!1;Y!==re&&rt(Y),he.shadowHold=Math.max(se,1),Mt.forEach(([I,Ie])=>{I.shadow.autoUpdate=Ie}),Z.forEach(I=>{I.frustumCulled=!0}),Me.forEach(I=>{I.visible=!1}),o.setRenderTarget(H)}}let he={parallel:o.extensions.has("KHR_parallel_shader_compile"),lite:e,renderer:o,scene:u,camera:g,composer:R,resize:v,update:U,setFocus:ee,setUnderground:rt,setDaylight:No,mistHoles:Po,crack:ze,outdoor:M,underground:$,moon:z,skyColors:F,depthPass:s.materialDepth,rehearse:Oo,outputPass:n,interactionPasses:[s,f],beacon(C,H){let{uBeacon:Y,uTint:se}=q.material.uniforms,oe=Y.value,Z=C?.root.position,Me=Z&&Z.x===oe.x&&Z.z===oe.z;Z&&!Me&&oe.w<=.5&&(oe.set(Z.x,Z.y,Z.z,oe.w),se.value.set(C.entry.accent)),oe.w=qt.clamp(oe.w+H*(Me?2.6:-4.5),0,1)},shadowHold:1,quality:{dof:!0,fx:!0},windPhase:null,render:()=>{let C=f.uniforms;f.enabled=C.uStrata.value.w>0||C.uFlare.value.z>0,R.render()},post:f.uniforms,groundImpact:C=>sr(C,E),setShadowDetail(C){let H=C?_:_/2;z.shadow.mapSize.x!==H&&(z.shadow.mapSize.set(H,H),z.shadow.map?.dispose(),z.shadow.map=null,he.shadowHold=0)},async upgradeGround(C){let H=[0,256,512,"1k","2k"];if(!(H.indexOf(C)<=H.indexOf(S)||he.groundBusy)){he.groundBusy=!0;try{let Y=rr(C,D);if(await Promise.all(Object.values(Y).map(se=>se.userData.loaded)),Object.values(Y).some(se=>!se.image))return;await ho(he,Object.values(Y));for(let[se,oe]of Object.entries(Y)){let Z=E[se].value;E[se].value=oe,Z.dispose()}r&&(E.uGMapIn.value=1),S=C}finally{he.groundBusy=!1}}},shown:!1,ruins:null};return he.ruins=Promise.resolve(A),he}var ko="kilic-ses",mr="assets/audio/",pr={wind:1,forge:1,hover:4,pull:1,plant:1,descend:1,hammer:4},vr={hover:.16,pull:.55,plant:.8,descend:.6,hammer:.32},gr=.5,xr=.06,wr=.55,Uo=.07;function Bo(){let a=null,e=null,t=null,r=0,l=null,o=!1,u=!1;try{u=localStorage.getItem(ko)==="on"}catch{}let g={},y=!1;function p(){if(a)return!0;if(!y)return!1;let _=window.AudioContext||window.webkitAudioContext;return _?(a=new _,e=a.createGain(),e.gain.value=u?1:0,e.connect(a.destination),M(),A(o),u||a.suspend(),S(),!0):!1}let N=!1,D=!1;function E(){N=!0,S()}function S(){if(!u||D||!N||!a)return;D=!0;let _=new Audio().canPlayType('audio/ogg; codecs="opus"')!=="",Q=R=>new Promise((X,s)=>{let i=a.decodeAudioData(R,X,s);i?.catch&&i.catch(s)}),V=(R,X)=>fetch(mr+R+X).then(s=>{if(!s.ok)throw new Error(`${R}${X}: ${s.status}`);return s.arrayBuffer()}).then(Q);for(let[R,X]of Object.entries(pr)){g[R]=[];for(let s=1;s<=X;s++){let i=X>1?R+s:R;(_?V(i,".ogg").catch(()=>V(i,".mp3")):V(i,".mp3")).then(n=>{g[R].push(n),R==="wind"&&$(n,t),R==="forge"&&$(n,l)}).catch(n=>console.warn("audio:",n.message))}}}function M(){t=a.createGain(),t.gain.value=0;let _=a.createGain();_.gain.value=.75;let Q=a.createOscillator();Q.frequency.value=Uo;let V=a.createGain();V.gain.value=.25,Q.connect(V).connect(_.gain),t.connect(_).connect(e),Q.start(),r=a.currentTime,l=a.createGain(),l.gain.value=0,l.connect(e)}function $(_,Q){let V=a.createBufferSource();V.buffer=_,V.loop=!0,V.connect(Q),V.start(a.currentTime,Math.random()*_.duration)}function J(_,{gain:Q=vr[_],rate:V=1,delay:R=0}={}){let X=g[_];if(!X?.length)return;let s=a.createBufferSource();s.buffer=X[Math.floor(Math.random()*X.length)],s.playbackRate.value=V*(.96+Math.random()*.08);let i=a.createGain();i.gain.value=Q*(.9+Math.random()*.2),s.connect(i).connect(e),s.start(a.currentTime+R)}function A(_){if(o=_,!a)return;let Q=a.currentTime;t?.gain.setTargetAtTime(_?xr:gr,Q,.6),l?.gain.setTargetAtTime(_?wr:0,Q,.6)}function ae(_){!u||!p()||J("descend",{rate:_?.92:1.06})}function O(){!a||!o||!u||J("hammer")}function te(){!u||!p()||J("hover")}function q(){!u||!p()||J("pull")}function B(){!u||!p()||J("plant")}function W(){u=!u;try{localStorage.setItem(ko,u?"on":"off")}catch{}return p()&&(S(),u&&a.resume(),e.gain.setTargetAtTime(u?1:0,a.currentTime,.05),u||setTimeout(()=>{u||a.suspend()},300)),u}let z=()=>{y=!0,u&&!document.body.classList.contains("is-list")&&p()&&a.state==="suspended"&&a.resume()};return["pointerdown","keydown","touchstart"].forEach(_=>window.addEventListener(_,z,{once:!0,passive:!0})),window.addEventListener("rz:list",()=>a?.suspend()),window.addEventListener("rz:scene",()=>{u&&a?.resume()}),document.addEventListener("visibilitychange",()=>{a&&(document.hidden||document.body.classList.contains("is-list")?a.suspend():u&&a.resume())}),{hover:te,pull:q,plant:B,toggle:W,place:A,descend:ae,hammer:O,preload:E,get enabled(){return u},get wind(){return t},get windPhase(){return t?(a.currentTime-r)*Uo:null}}}function Go(a,e){let t=new Ce;a.outdoor.add(t);let r={transparent:!0,depthWrite:!1,blending:ye},l=document.createElement("canvas");l.width=l.height=1024;let o=l.getContext("2d"),u=new io(l),g=new de(new Pe(50,50),new Re({...r,map:u,fog:!1}));t.add(g);let y=103,p=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296;function N(){o.clearRect(0,0,1024,1024);let O=[];function te(q,B,W,z,_){let Q=new Path2D;Q.moveTo(q,B);let V=z;for(;B<W;B+=3+p()*7)p()<.14&&(V=z+p()*10-5),q+=V+p()*12-6,Q.lineTo(q,B),_>1&&p()<.078&&te(q,B,B+(W-B)*(.16+.52*p()),(p()<.5?-1:1)*5,_*.48);O.push([Q,_])}te(560,-10,945,-.45,3.5),o.lineJoin="round";for(let[q,B,W]of[[9,"#415aff24",72],[3,"#729bff74",22],[1,"#efffff",6]]){o.shadowColor="#659aff",o.shadowBlur=W,o.strokeStyle=B;for(let[z,_]of O)o.lineWidth=_*q,o.stroke(z)}u.needsUpdate=!0}let D=[];for(let O=0;O<(a.lite?2400:4300);O++){let te=p()*28-14,q=p()*9,B=6-p()*28;D.push(te,q,B,te,q,B)}let E=new we;E.setAttribute("position",new Ue(D,3));let S=new ao(E,new K({...r,uniforms:{clock:{value:0},light:{value:0}},vertexShader:`
      uniform float clock;
      varying float alpha;
      void main() {
        float end = float(gl_VertexID % 2);
        float rate = fract(position.x * 23.7);
        float h = mod(position.y - clock * (7. + 4. * rate), 9.) + end * (.08 + .15 * rate);
        vec3 p = vec3(position.x + h * .19, h, position.z);
        vec4 mv = viewMatrix * vec4(p, 1.);
        alpha = (.025 + .08 * rate) * (1. - end) * smoothstep(1., 5., -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float light;
      varying float alpha;
      void main() { gl_FragColor = vec4(.42,.65,1.,alpha * (1. + light)); }`}));t.add(S);let M,$,J=2.6,A=!1;a.ruins.then(()=>{A=!0});function ae(O){if(!a.outdoor.visible||!a.shown)return;A&&(M??(M=O));let te=e.matches?.38:O-(M??O)+4,q=Math.floor(te/7.6),B=te%7.6;A&&$!==q&&B<3&&($=q,N());let W=Math.min(1,B*6)*Math.exp(-Math.max(0,B-.36)*2.1);g.position.set((q%2?1:-1)*Math.min(10,a.camera.aspect*15),21,-124),g.material.opacity=W*(e.matches?.55:1),g.visible=A&&B<3&&W>.004,S.material.uniforms.clock.value=te,S.material.uniforms.light.value=W,a.moon.intensity=J+W*3,a.scene.fog.color.copy(a.skyColors.fog).multiplyScalar(1+W*.54)}return O=>{O&&!t.visible&&(M=$=void 0),a.outdoor.visible&&(J=a.moon.intensity),t.visible=O,a.weather=O?ae:null}}function Fo(a){let e=matchMedia("(prefers-reduced-motion: reduce)"),t;function r(){let{hour:l}=xo(),o=wo(l),u=Math.pow(Math.sin(o*Math.PI),1.5)*(l<12?.45:.97),g=l<12?o*Math.min(1,(12-l)/2):0;a.setDaylight(o,u,g),o===0&&(t??(t=Go(a,e))),t?.(o===0)}return document.addEventListener("visibilitychange",()=>{document.hidden||r()}),setInterval(()=>{document.hidden||r()},3e4),r(),r}var zo="assets/env/forge-fast.glb";async function Lo(a){let e=await fetch("assets/env/forge-"+a+".bin?v=1");if(!e.ok)throw new Error("Missing forge "+a);let t=e.body.pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}async function Tr(a,e,t){let r=a.slice(0,e);for(let l=0;l<t;l++)r[l]^=a[e+l];try{let l=await Lo("detail");if(l.length!==e-t)throw new Error("Incomplete forge detail");for(let o=0;o<l.length;o++)r[t+o]|=l[o];return await Be.parseAsync(r.buffer,"")}catch{let l=await fetch(zo),o=new Uint8Array(await l.arrayBuffer());if(!l.ok||o.length!==e)throw new Error("Missing forge fallback");return r.set(o.subarray(t),t),Be.parseAsync(r.buffer,"")}}async function yt(){if(window.DecompressionStream)try{let a=window.roomBytes;delete window.roomBytes;let e=a?new Uint8Array(await a):await Lo("core"),t=new DataView(e.buffer),r=t.getUint32(8,!0),l=28+t.getUint32(12,!0);if(r+l!==e.length)throw new Error("Incomplete forge core");let o=await Be.parseAsync(e.buffer.slice(0,r),"");return o.details=()=>Tr(e,r,l),o}catch{}return Be.loadAsync(zo)}var Te=document.body,ot=window.matchMedia("(prefers-reduced-motion: reduce)").matches;async function ka(){let a=document.getElementById("scene"),e=navigator.connection?.saveData===!0||/(^|-)2g$/.test(navigator.connection?.effectiveType)||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,t=Math.min(window.devicePixelRatio,e?1.25:1.75),r=!navigator.connection?.saveData&&!/(^|-)2g$/.test(navigator.connection?.effectiveType),l=!e&&!document.hidden&&!location.hash&&matchMedia("(pointer: fine)").matches,o=l||be()?yt().catch(()=>null):null;if(r){for(let b of Dt)vo(b);await new Promise(b=>setTimeout(b,0))}let u=window.landscapeReady;delete window.landscapeReady;let g=u&&await Promise.race([u,new Promise(b=>setTimeout(b,180))])||To(),y=performance.now(),p=_o(a,{lite:e,maxPR:t,reducedMotion:ot,landscape:g}),N=Fo(p),D=Bo(),E=go(p,{reducedMotion:ot,audio:D,onOpened:Bt,onClosing:Ht}),S=null;new URLSearchParams(location.search).has("debug")&&(window.__site={field:E,world:p,gsap:He,get forge(){return S}});let M=null;a.addEventListener("pointermove",b=>E.pointerMove(b.clientX,b.clientY)),a.addEventListener("pointerleave",()=>E.pointerLeave());let $=()=>E.hurry();window.addEventListener("keydown",$),a.addEventListener("pointerdown",b=>{$(),M={x:b.clientX,y:b.clientY},E.pointerDown(b.clientX)}),window.addEventListener("pointercancel",()=>{E.pointerUp(),M=null}),window.addEventListener("pointerup",b=>{if(E.pointerUp(),!M||b.target!==a){M=null;return}let G=Math.hypot(b.clientX-M.x,b.clientY-M.y);if(M=null,G>6)return;if(E.state==="forge"&&S){E.pointerMove(b.clientX,b.clientY);let k=S.pick(E.ndc);k>=0&&it(k);return}if(E.state!=="home")return;let L=E.pickAt(b.clientX,b.clientY);L>=0&&it(L)});let J=0;window.addEventListener("wheel",b=>{Te.classList.contains("is-list")||($(),!(b.target.closest?.(".panel, .sources, .palette")||Math.abs(b.deltaY)<12||performance.now()<J)&&(J=performance.now()+900,st(Math.sign(b.deltaY)),be()&&W()))},{passive:!0});let A=null;a.addEventListener("touchstart",b=>{A=b.touches[0].clientY},{passive:!0}),a.addEventListener("touchend",b=>{if(A===null)return;let G=A-b.changedTouches[0].clientY;A=null,Math.abs(G)>70&&(st(Math.sign(G)),be()&&W())},{passive:!0}),window.addEventListener("resize",()=>{p.resize(),N(),E.relayout()});let ae,O,te,q=new Promise(b=>{te=b}),B=new Promise(b=>{O=b});function W(b=!1){if(b||(te(),O()),ae)return;let G=q.then(()=>Rt(p.renderer.getContext())),L=o||yt().catch(()=>null);o=null,ae=import("./forge-WAGO3ITG.js").then(({createForge:k})=>k(p,{audio:D,reducedMotion:ot,roomLoad:L,roomDraw:G,weaponsWanted:B})).then(k=>{S=k,E.attachForge(k),Ut(k)}).catch(k=>{ae=null,console.error("forge failed to load",k),be()&&Oe()})}let z=window.requestIdleCallback||(b=>setTimeout(b,1));window.addEventListener("hashchange",()=>{!Te.classList.contains("is-list")&&be()&&W()}),window.addEventListener("rz:scene",()=>{be()&&W(),p.resize(),N(),E.relayout()}),be()?W():l&&W(!0),Ne(.3),p.upgradeGround(256);let _=E.front,Q=new Promise(b=>setTimeout(b,p.parallel?100:350)),V=Promise.all([mo(p,p.scene,{shadows:["depth"]}),po(p)]).then(()=>Ne(.7));await Promise.all([V,Promise.race([_,Q])]),p.shown=!0,Ne(1),Te.classList.remove("is-loading","pre-intro","pre-ui"),kt(E,D);let R=E.intro((performance.now()-y)/1e3);location.hash.length>1&&E.hurry(),R.then(()=>Pt()),E.planted.then(()=>D.preload()),Promise.all([E.planted,ae]).then(()=>At(p.renderer.getContext())),Promise.all([R,E.planted,p.ruins]).then(()=>new Promise(b=>z(b,{timeout:1500}))).then(async()=>{document.hidden||Te.classList.contains("is-list")||navigator.connection?.saveData||be()||(await p.upgradeGround(512),!e&&pt()>=3e5&&!Te.classList.contains("is-list")&&await p.upgradeGround("1k"))}).catch(b=>console.error("startup",b)),He.ticker.remove(He.updateRoot);let X=performance.now(),s=0,i=He.ticker.time,n=!1,f=p.renderer;p.quality={dof:!0,fx:!0,shadow:!0},p.windPhase=()=>D.windPhase,f.shadowMap.autoUpdate=!1;let v=window.matchMedia("(pointer: coarse)").matches?Math.min(t,1.25):.75,h=t,d=0,w=0,c=0,m=performance.now()+4e3;function U(b){if(performance.now()<m||(w+=b,d++,d<60))return;let G=c=w/d;d=0,w=0;let L=p.quality,k=()=>{m=performance.now()+1500};if(G>24&&L.fx){L.fx=!1,k();return}if(G>24&&L.dof){L.dof=!1,k();return}if(G>24&&L.shadow){L.shadow=!1,p.setShadowDetail(!1),k();return}if(G<13&&h===t&&!L.shadow){L.shadow=!0,p.setShadowDetail(!0),k();return}if(G<13&&h===t&&!L.dof){L.dof=!0,k();return}if(G<13&&h===t&&!L.fx){L.fx=!0,k();return}let re=G>24?Math.max(v,h-.25):G<13?Math.min(t,h+.25):h;re!==h&&(h=re,f.setPixelRatio(h),p.composer.setPixelRatio?.(h),p.resize(),k())}let ee=null;new URLSearchParams(location.search).has("diag")&&(ee=document.createElement("pre"),ee.style.cssText="position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none",document.body.appendChild(ee),setInterval(()=>{let b=p.quality;ee.textContent=`pr ${h.toFixed(2)} (dpr ${window.devicePixelRatio}) ${f.domElement.width}x${f.domElement.height}
fx ${b.fx} dof ${b.dof} shadow ${b.shadow}
frame ${c.toFixed(1)} ms  line ${(pt()/1024).toFixed(0)} KB/s`},500));let ce=0,P=!1,j=0;a.addEventListener("webglcontextlost",()=>{P||(P=!0,Oe())}),window.addEventListener("pagehide",b=>{b.persisted||P||(P=!0,f.dispose(),f.forceContextLoss())});let ie;window.addEventListener("rz:scene",()=>{cancelAnimationFrame(ie),X=performance.now(),ie=requestAnimationFrame(ue)});function ue(){if(P||Te.classList.contains("is-list"))return;ie=requestAnimationFrame(ue);let b=performance.now(),G=Math.max(0,(b-X)/1e3),L=Math.min(G,.25);X=b,i+=G;try{if(He.updateRoot(i),P||document.hidden||Te.classList.contains("is-list"))return;s+=L,p.update(ot?0:s),E.update(s,L),S?.update(s,L,{active:E.below||E.state==="moving",ndc:E.ndc}),E.below!==n&&(n=E.below,D.place(n),Te.classList.toggle("is-below",n),n&&_t());let k=E.below&&!S;k!==Te.classList.contains("forge-wait")&&Te.classList.toggle("forge-wait",k),Gt(),a.style.cursor=E.state==="open"?"grab":E.state==="home"&&E.hovered>=0||E.state==="forge"&&S?.hovered>=0?"pointer":"";let re=p.shadowHold>0;re&&p.shadowHold--;let Se=E.state==="home"&&E.hovered<0||E.state==="forge"&&S&&!S.hammerMoving;f.shadowMap.needsUpdate=!re&&ce++%(Se?6:2)===0,p.paused||p.render(),G<.2&&U(G*1e3),j=0}catch(k){j++===0&&console.error(k),j>90&&(P=!0,Oe())}}ue(),te()}export{ka as start};
