import{a as Ht,c as Pt,d as _t,e as Ne,f as kt,g as Ut,h as Ee,i as Oe,j as it,k as st,l as Bt,m as Gt}from"./chunk-QLJ3XHVD.js";import{$ as ao,A as xe,Aa as xo,C as ve,Ea as wo,Fa as bo,G as b,Ga as To,H as Ae,I as de,J as Ue,K as be,L as he,N as ye,O as te,P as Zt,Q as Pe,R as Kt,S as Jt,T as eo,U as to,V as Se,W as oo,X as ro,Y as ut,a as Ft,aa as io,b as zt,c as He,ca as so,d as Lt,da as Qe,ea as no,f as It,g as We,h as Ve,ha as ft,i as Me,ia as dt,j as Nt,ja as ht,k as Ot,ka as lo,l as Wt,la as co,m as je,ma as uo,n as Vt,na as fo,o as jt,p as nt,q as lt,qa as mt,r as we,ra as ho,s as qt,sa as mo,t as ct,u as Qt,ua as po,v as Yt,w as ue,wa as vo,x as $t,xa as go,y as Xt,ya as Be,z as qe,za as pt}from"./chunk-D3Z4ZDKA.js";import{b as Rt,c as At,i as Dt}from"./chunk-BLYVZKMR.js";function Ye(a,e){let t=Math.sin(a*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function jo(a,e){let t=Math.floor(a),o=Math.floor(e),i=a-t,r=e-o,u=i*i*(3-2*i),p=r*r*(3-2*r),E=Ye(t,o),M=Ye(t+1,o),T=Ye(t,o+1),V=Ye(t+1,o+1);return E+(M-E)*u+(T-E)*p+(E-M-T+V)*u*p}function _e(a,e,t=5){let o=0,i=.5,r=1;for(let u=0;u<t;u++)o+=i*jo(a*r,e*r),r*=2.03,i*=.5;return o}var Ge=(a,e,t)=>{let o=Math.min(Math.max((t-a)/(e-a),0),1);return o*o*(3-2*o)};function qo(a,e){let t=new Float32Array(a.length);for(let o=0;o<e.length;o+=3){let i=e[o]*3,r=e[o+1]*3,u=e[o+2]*3,p=a[u]-a[r],E=a[u+1]-a[r+1],M=a[u+2]-a[r+2],T=a[i]-a[r],V=a[i+1]-a[r+1],j=a[i+2]-a[r+2],y=E*j-M*V,F=M*T-p*j,Z=p*V-E*T;for(let S=o;S<o+3;S++){let P=e[S]*3;t[P]+=y,t[P+1]+=F,t[P+2]+=Z}}for(let o=0;o<t.length;o+=3){let i=t[o],r=t[o+1],u=t[o+2],p=1/(Math.sqrt(i*i+r*r+u*u)||1);t[o]*=p,t[o+1]*=p,t[o+2]*=p}return t}function Eo(){let a=17e4,e=0,t=new Float32Array(a*3),o=new Float32Array(a*4),i=new Uint32Array(a*3/2);function r(c){let s=new c.constructor(c.length*2);return s.set(c),s}let u=0,p=1,E=2,M=3,T=4,V=5,j=6,y=7,F=Math.PI*2,Z=129,S=()=>(Z=Math.imul(Z,1664525)+1013904223>>>0)/4294967296;function P(c,s,n,d,g=1,h=u,x=g){e===a&&(t=r(t),o=r(o),i=r(i),a*=2);let f=e,v=f*3,l=f*4,m=v/2;t.set(c,v),t.set(s,v+3),t.set(n,v+6),t.set(d,v+9),o[l+4]=o[l+8]=o[l+9]=o[l+13]=1,o[l+2]=o[l+6]=o[l+10]=o[l+14]=h,o[l+3]=o[l+7]=g,o[l+11]=o[l+15]=x,i[m]=i[m+3]=f,i[m+1]=f+1,i[m+2]=i[m+4]=f+2,i[m+5]=f+3,e+=4}function ne(c,s,n=0){let d=Math.sin(n),g=Math.cos(n);return(h,x,f)=>[c+h*g+f*d,x,s+f*g-h*d]}function X(c,s,n,d,g,h=1,x=u){let f=-n/2,v=n/2,l=g/2,m=s+d;P(c(f,s,l),c(v,s,l),c(v,m,l),c(f,m,l),h,x),P(c(v,s,-l),c(f,s,-l),c(f,m,-l),c(v,m,-l),h,x),P(c(f,s,-l),c(f,s,l),c(f,m,l),c(f,m,-l),h,x),P(c(v,s,l),c(v,s,-l),c(v,m,-l),c(v,m,l),h,x),P(c(f,m,l),c(v,m,l),c(v,m,-l),c(f,m,-l),h*1.28,x),P(c(f,s,-l),c(v,s,-l),c(v,s,l),c(f,s,l),h*.38,x)}function A(c,s,n,d,g,h,x=1,f=u){X(ne(c,n),s,d,g,h,x,f)}function N(c,s,n,d=24,g=u){let h=(f,[v,l])=>[c+l*Math.sin(f*F/d),v,s+l*Math.cos(f*F/d)],x=n[0];for(let f=1;f<n.length;f++){let v=n[f];for(let l=0;l<d;l++)P(h(l,x),h(l+1,x),h(l+1,v),h(l,v),x[2],g,v[2]);x=v}}function D(c,s,n,d,g){N(c,s,[[n,g,1],[n+d*.13,g*.72,1.42],[n+d*.23,g*.8,.75],[n+d*.82,g*.14,.94],[n+d*.86,g*.29,1.6],[n+d,.004,1]],8,p)}function re(c,s,n,d){A(c,n-.14,s,.036,.99,.036,1,M);let g=(h,x)=>[c+h*d,n+.76-x*.46-h*.27,s];for(let h=0;h<20;h++){let x=h/20,f=(h+1)/20,v=l=>Math.max(0,l-.62)*.94;for(let l of[0,.5])P(g(x,l+.5-(l?0:v(x))),g(f,l+.5-(l?0:v(f))),g(f,l+(l?v(f):0)),g(x,l+(l?v(x):0)),1,T),o[e*4-16]=o[e*4-4]=x,o[e*4-12]=o[e*4-8]=f}}function k(c,s,n,d,g){let h=(x,f,v,l,m,U)=>P(c(-x,f,l),c(x,f,l),c(x,v,l),c(-x,v,l),m,U);h(n*.77,s-.035,s+d*1.06,.014,1.44,E),h(n*.6,s,s+d,.023,g,E),h(n*.89,s-.054,s,.046,1.6,u)}function G(c,s,n,d,g,h=!1){let x=[[-4,1.24,.62],[.45,1.24,.8],[1,1.08,.78],[1.08,1.12,1.32],[1.17,1,.62],[d-n*.67,1,1.08],[d-n*.45,1,.42],[d-n*.39,1.06,.76],[d-n*.23,1.16,.51],[d-n*.16,1.18,1.4],[d-n*.13,1.12,.66],[d,1.12,.9],[d+.055,1.18,1.52],[d+.11,1.18,1.3],[d+.11,.01,1]];N(c,s,[[-4,n*1.82,.47],[.6,n*1.68,.62],[1.19,n*1.32,.89],[1.28,n*1.38,1.21],[1.39,n*1.17,1.4],[1.53,n*.98,.71]],16),N(c,s,x.map(([l,m,U])=>[l,n*m,U]));let f=(l,m)=>N(c,s,[[l-.07,n,.52],[l,n*m,1.18],[l+.065,n*m,1.35],[l+.09,n,.56]]);for(let l=d-1.89*n;l>1.32;l-=1.45*n)f(l,1.065);for(let l=0;l<16;l++){let m=l*F/16,U=ne(c,s,m),ae=(J,L,Y,le,w,W)=>{let[B,,_]=U(0,L,n*J);X(ne(B,_,m),L,Y,le,w,W)};if(ae(1.035,d-.54*n,.125*n,.42*n,.17*n,.81),g||(ae(1.04,d+.1,.25*n,.32*n,.23*n,.9),ae(1.04,d+.1+.32*n,.28*n,.055,.27*n,1.38)),l%4===0)ae(.995,0,.17*n,d-.5*n,.22*n,1.07),ae(1.06,.35,.28*n,1.17,.37*n,.74);else if(Math.cos(m)>-.55){let[J,,L]=U(0,0,n);for(let Y=0;Y<3;Y++){let le=d-n*(1.63+Y*1.45);if(le<1.25)break;Y&&l%2||k(ne(J,L,m),le,n*.147,n*(Y?.53:.83),S()<.34?.6+S()*.55:0)}}}if(!g)return;N(c,s,[[0,1.29,.32],[.022,1.29,1.38],[.105,.94,.96],[.3,.68,.77],[.32,.73,1.25],[.345,.66,.76],[.8,.19,.88],[.83,.21,1.52],[.86,.14,.78],[1,.014,1.16]].map(([l,m,U])=>[d+.1+g*l,n*m,U]),24,p);for(let l=0;l<8;l++){let m=l*F/8,[U,,ae]=ne(c,s,m)(0,0,.99*n);D(U,ae,d-.04,.47*g,.139*n)}h?re(c,s,d+g,1.4+n*.63):D(c,s,d+g,.64,.069)}function Q(c,s,n,d,g,h){let x=2*d+h,f=g+1.38*d+.19;for(let m=0;m<=n;m++){let J=function(L,Y,le){let w=L*Math.PI/24,W=L<12?1:-1;return[ae+Y*Math.cos(w),g+Y*(Math.sin(w)+.38*(1-W*Math.cos(w))),s+le]},U=c+m*x;A(U,-3,s,h,f+3,1.68,.78),N(U,s,[[-4,2.72,.32],[1.4,2.09,.81],[1.78,1.72,1.23],[1.83,1.78,1.32],[1.93,1.61,.7],[2.07,.76,.62]],10),A(U,-3,s+.74,h*.59,f+3,.75,1.05),A(U,-3,s,h+.52,4.15,2.65,.67);for(let L of[1.12,g-.16,f-.21])A(U,L,s,h+.22,.19,2.32,1.36),A(U,L+.19,s,h+.32,.065,2.43,1.68);D(U,s+.89,f+.28,1.38+(m%3===0?.87:0),.29);for(let L of[-1,1]){let Y=U+L*h*.34;A(Y,g-.04,s+1.07,.14,f-g+.52,.22,1.52),D(Y,s+1.07,f+.48,.7,.14),k(ne(Y-L*.21,s+1.126),f-1.28,.145,.97,m%3===1?.52:0)}if(m===n)break;let ae=U+x/2;for(let L=0;L<24;L++){let Y=J(L,d,.84),le=J(L+1,d,.84);P(Y,[Y[0],f,Y[2]],[le[0],f,le[2]],le,.78),P(Y,le,J(L+1,d,-.84),J(L,d,-.84),.32);let w=.9+S()*.45;for(let[W,B,_,ie]of[[-.075,.015,.88,.38],[.015,.165,.92,w],[.165,.22,.94,1.54]])P(J(L,d+W,_),J(L,d+B,_),J(L+1,d+B,_),J(L+1,d+W,_),ie)}A(ae,f-.55,s+.935,.24,.56,.15,1.47),A(ae,f-.31,s+1.01,.32,.15,.09,1.21);for(let L of[-1,1]){let Y=ae+L*(d-.25);A(Y,g+.28,s+.86,.128,f-g-.28,.16,1.23)}}let v=c+n*x/2,l=n*x+h;A(v,f,s,l,.16,2.12,1.32),A(v,f+.16,s,l,.24,1.8,.48),A(v,f+.4,s,l,.09,2,1.4);for(let m=0;m<n*x;m+=.46)A(c+m,f+.49,s+.77,.15,.28,.17,.9);A(v,f+.77,s+.77,l,.085,.22,1.16)}function q(c,s,n,d){A(c,-2,s-2.5,n,d+2,5,.9);let g=d+.64*n;P([c-n/2,d,s],[c+n/2,d,s],[c+.001,g,s],[c-.001,g,s],1);for(let f of[-1,1]){let v=c+f*(n*.5+.19),l=[v,d-.12,s+.18],m=[c,g+.2,s+.18];P(f>0?l:m,f>0?m:l,f>0?[c,g+.2,s-5]:[v,d-.12,s-5],f>0?[v,d-.12,s-5]:[c,g+.2,s-5],.8,p),P([Math.min(c,v),f>0?g:d-.25,s+.2],[Math.max(c,v),f>0?d-.25:g,s+.2],f>0?l:m,f>0?m:l,1.38);let U=c+f*(n/2-.12);A(U,-1,s,.46,d+1.7,.82,1.18),D(U,s,d+.7,2.15,.32)}for(let f of[-1,1]){let v=(l,m)=>[c+f*l*n,d+.64*n-1.28*l*n+m,s+.18];for(let[l,m]of[[-.44,.11],[-.22,.085]]){let U=f>0?0:.51,ae=.51-U;P(v(U,l),v(ae,l),v(ae,l+m),v(U,l+m),1.65)}for(let l=1;l<5;l++){let m=c+f*n*l*.072,U=n*(.31-l*.065);k(ne(m,s+.06),d+n*.19,n*.039,U,0)}for(let l of[.32,.44]){let m=c+f*n*l;A(m,0,s+.07,.135,d+.19,.25,1.36),A(m,d+.19,s+.07,.21,.16,.32,1.64),D(m,s+.07,d+.35,.88,.13)}}let h=n*.223,x=d-.44;for(let f=0;f<40;f++){let v=(l,m)=>[c+m*h*Math.cos(l*F/40),x+m*h*Math.sin(l*F/40),s+.09];for(let[l,m,U]of[[.95,1.02,.42],[1.02,1.13,1.39],[1.13,1.17,.6]])P(v(f,l),v(f,m),v(f+1,m),v(f+1,l),U+.16*S())}P([c-h,x-h,s+.04],[c+h,x-h,s+.04],[c+h,x+h,s+.04],[c-h,x+h,s+.04],1,y);for(let f=-2;f<=2;f++)k(ne(c+f*n*.122,s+.05),d-n*.89,n*.079,n*.51,S()*.65+.23);A(c,d-n*.92,s,n,.12,.46,1.47),D(c,s,g,.99,.12)}Q(-39.9,-64,10,3.32,2.45,1.34),Q(7.15,-38,4,2.04,1.53,.89),Q(-26,-43,3,1.93,1.87,.86),A(-16,0,-65,16,7.4,9,.65),q(-15.5,-54,5.35,9.66),q(-22.4,-60,3.7,7.36),q(29,-65,4.4,7.4);for(let c of[[-16.2,-66,1.64,12.55,5.54,!0],[-19.1,-64,1.23,11.35,3.63],[-12.8,-64,.86,10.87,4.55],[-24,-63,1.19,9.28,3.56,!0],[-8.86,-58,1.29,8.61,2.94],[-10.7,-62,.78,9.75,3.43],[-19.3,-56,1.32,9.24,3.41],[-11.6,-55,1.06,8.38,0],[-7.05,-61,.81,7.94,1.91],[25,-69,1.16,7.37,0],[30.85,-70,1.32,8.89,3.45],[34,-72,1.45,9.85,4.15,!0],[7.15,-38,1.31,5.56,0],[17.09,-38,.93,5.74,2.14],[-11.84,-43,1.34,6.11,0],[-21.28,-43,1.28,6.57,2.44]])G(...c);function R(c,s,n,d){let g=[[],[],[]],h=d<.65?6:10;for(let x=0;x<h;x++){let f=F*x/h,v=Math.sin(f)*d,l=Math.cos(f)*d,m=.43+.53*S();g[0].push([c+v*1.18,-.96,s+l*1.18]),g[1].push([c+v*m,n*(.23+S()*.68),s+l*m]),g[2].push([c+v*m*.49-.14*d,n*(.68+.36*S()),s+l*m*.49])}for(let x=0;x<h;x++){let f=(x+1)%h;for(let v=0;v<2;v++){let l=g[v],m=g[v+1];P(l[x],l[f],m[f],m[x],.46+S()*.38,j)}P(g[2][x],g[2][f],[c,n,s],[c,n,s],.9,j)}}function K(c,s,n,d){let g=(S()-.5)*.17;for(let h=0;h<10;h++){let x=h*.087,f=(.14+S()*.13)*(1-x)*d,v=c+g*d*x,l=n+x*d,m=.31*d*(1-.53*x);P([v-f,l,s],[v+f,l+.03*d,s],[v+.08*f,l+m,s],[v-.08*f,l+m,s],.29+S()*.47,V)}}for(let c of[-1,1])for(let s=0;s<3;s++)for(let n=0;n<24;n++){let d=n/23,g=c*(4.6+s*2.3+d*(12+s*6)),h=-19-s*13-S()*4,x=.26+d**.83*(2.68+s*2.32)*(.67+S()*.47);if(R(g,h,x,.82+S()*1.42),n>3)for(let f=0;f<3;f++)K(g+S()-.5,h,x*.73,.65+S()*2.6)}for(let c of[-1,1])for(let s=0;s<60;s++){let n=c*(3.4+S()*11.5),d=-15-S()*6,g=.12+.53*S();R(n,d,g*.84,g),s%3===0&&K(n,d,.02,g*2.4)}let z=c=>c+Math.sign(c)*Math.pow(Math.max(0,Math.abs(c)-12)/36,2)*72,oe=new Float64Array(9409*4);for(let c=0;c<9409;c++){let s=z(c%97-48),n=z(Math.floor(c/97)-48),d=Math.hypot(s,(n+2)*1.15),g=Ge(9,24,d),h=(_e(s*.045,n*.045)-.5)*2.4*g;h+=(_e(s*.5,n*.5)-.5)*.07,h+=Ge(30,110,d)*_e(s*.02+7,n*.02)*9;let x=_e(s*.3+11,n*.3);oe.set([s,h,n,Ge(.35,.75,x)*.8],c*4)}return t=t.subarray(0,e*3),i=i.subarray(0,e*3/2),{vertices:t,normals:qo(t,i),attributes:o.subarray(0,e*4),faces:i,ground:oe}}function Co(a,e,t,{vertices:o,attributes:i,faces:r,normals:u}){let p=new be;p.setAttribute("position",new de(o,3)),p.setAttribute("detail",new de(i,4)),p.setIndex(new de(r,1)),u?p.setAttribute("normal",new de(u,3)):p.computeVertexNormals();let E=new te({uniforms:{uFog:{value:a.fog},uRim:{value:a.rim},uDay:e,uTime:t},vertexShader:`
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
      }`}),M=new he(p,E);return M.name="Citadel",M}var $e={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var fe=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Qo=new Kt(-1,1,1,-1,0,1),vt=class extends be{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}},Yo=new vt,ge=class{constructor(e){this._mesh=new he(Yo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Qo)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var De=class extends fe{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof te?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ye.clone(e.uniforms),this.material=new te({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ge(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Fe=class extends fe{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let u,p;this.inverse?(u=0,p=1):(u=1,p=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,u,4294967295),r.buffers.stencil.setClear(p),r.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Xe=class extends fe{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ze=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let o=e.getSize(new ue);this._width=o.width,this._height=o.height,t=new xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:we}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new De($e),this.copyPass.material.blending=Ve,this.clock=new mo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),o=!1;for(let i=0,r=this.passes.length;i<r;i++){let u=this.passes[i];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),u.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),u.needsSwap){if(o){let p=this.renderer.getContext(),E=this.renderer.state.buffers.stencil;E.setFunc(p.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),E.setFunc(p.EQUAL,1,4294967295)}this.swapBuffers()}Fe!==void 0&&(u instanceof Fe?o=!0:u instanceof Xe&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let o=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(o,i),this.renderTarget2.setSize(o,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(o,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ke=class extends fe{constructor(e,t,o=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new b}render(e,t,o){let i=e.autoClear;e.autoClear=!1;let r,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),e.autoClear=i}};var Mo={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new b(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ke=class a extends fe{constructor(e,t,o,i){super(),this.strength=t!==void 0?t:1,this.radius=o,this.threshold=i,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new b(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);this.renderTargetBright=new xe(r,u,{type:we}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let V=0;V<this.nMips;V++){let j=new xe(r,u,{type:we});j.texture.name="UnrealBloomPass.h"+V,j.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(j);let y=new xe(r,u,{type:we});y.texture.name="UnrealBloomPass.v"+V,y.texture.generateMipmaps=!1,this.renderTargetsVertical.push(y),r=Math.round(r/2),u=Math.round(u/2)}let p=Mo;this.highPassUniforms=ye.clone(p.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new te({uniforms:this.highPassUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader}),this.separableBlurMaterials=[];let E=[3,5,7,9,11];r=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);for(let V=0;V<this.nMips;V++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(E[V])),this.separableBlurMaterials[V].uniforms.invSize.value=new ue(1/r,1/u),r=Math.round(r/2),u=Math.round(u/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let M=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=M,this.bloomTintColors=[new ve(1,1,1),new ve(1,1,1),new ve(1,1,1),new ve(1,1,1),new ve(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let T=$e;this.copyUniforms=ye.clone(T.uniforms),this.blendMaterial=new te({uniforms:this.copyUniforms,vertexShader:T.vertexShader,fragmentShader:T.fragmentShader,blending:Me,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new b,this.oldClearAlpha=1,this.basic=new Ae,this.fsQuad=new ge(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(o,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(o,i),this.renderTargetsVertical[r].setSize(o,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2)}render(e,t,o,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let u=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let p=this.renderTargetBright;for(let E=0;E<this.nMips;E++)this.fsQuad.material=this.separableBlurMaterials[E],this.separableBlurMaterials[E].uniforms.colorTexture.value=p.texture,this.separableBlurMaterials[E].uniforms.direction.value=a.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[E]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[E].uniforms.colorTexture.value=this.renderTargetsHorizontal[E].texture,this.separableBlurMaterials[E].uniforms.direction.value=a.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[E]),e.clear(),this.fsQuad.render(e),p=this.renderTargetsVertical[E];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=u}getSeperableBlurMaterial(e){let t=[];for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(e*e))/e);return new te({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new te({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ke.BlurDirectionX=new ue(1,0);ke.BlurDirectionY=new ue(0,1);var So={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Je=class extends fe{constructor(){super();let e=So;this.uniforms=ye.clone(e.uniforms),this.material=new lo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ge(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===Qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ot?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===je?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jt&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ro={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};var et=class extends fe{constructor(e,t,o){super(),this.scene=e,this.camera=t;let i=o.focus!==void 0?o.focus:1,r=o.aperture!==void 0?o.aperture:.025,u=o.maxblur!==void 0?o.maxblur:1;this.renderTargetDepth=new xe(1,1,{minFilter:lt,magFilter:lt,type:we}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new to,this.materialDepth.depthPacking=qt,this.materialDepth.blending=Ve;let p=Ro,E=ye.clone(p.uniforms);E.tDepth.value=this.renderTargetDepth.texture,E.focus.value=i,E.aspect.value=t.aspect,E.aperture.value=r,E.maxblur.value=u,E.nearClip.value=t.near,E.farClip.value=t.far,this.materialBokeh=new te({defines:Object.assign({},p.defines),uniforms:E,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader}),this.uniforms=E,this.fsQuad=new ge(this.materialBokeh),this._oldClearColor=new b}render(e,t,o){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let i=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=o.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(i),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};var Do=new ve(.3,.15,-1).normalize(),Le=Do.clone(),tt={value:0},Ho={value:1},xt={value:0},I={zenith:new b(197903),horizon:new b(1647948),moonGlow:new b(9414896),fog:new b(1977172),haze:new b(3622260),ground:new b(.085,.09,.115),groundLight:new b(.17,.175,.21),mist:new b(9019338),disc:new b(1,.99,.95),rim:new b(10270975).multiplyScalar(.8),band:new b(0)},wt={band:new b(0),zenith:new b(2045012),horizon:new b(8689062),moonGlow:new b(16764822),haze:new b(6253176),mist:new b(10331826),disc:new b(2.6,2.15,1.5),rim:new b(14268815).multiplyScalar(.5),ridgeNear:new b(5200230),ridgeFar:new b(6252917),key:new b(16770244),fill:new b(11845844),hemiSky:new b(9016744),hemiGround:new b(2565151)},$o={band:new b(13662286),zenith:new b(1711410),horizon:new b(9524054),moonGlow:new b(16752736),fog:new b(8673125),haze:new b(5523030),mist:new b(9863306),disc:new b(1.3,.85,.55),rim:new b(16751196).multiplyScalar(.9),ridgeNear:new b(3813956),ridgeFar:new b(5390415),key:new b(16751194),fill:new b(11049144),hemiSky:new b(6182e3),hemiGround:new b(1380366)};wt.fog=wt.horizon.clone().multiplyScalar(1.35);var Et=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function Po(){return new te({side:It,depthWrite:!1,fog:!1,uniforms:{uMoon:{value:Le},uDay:tt,uScale:Ho,uTime:xt,uZenith:{value:I.zenith},uHorizon:{value:I.horizon},uGlow:{value:I.moonGlow},uDisc:{value:I.disc},uBand:{value:I.band}},vertexShader:`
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
      }`})}function Xo(a=5200){let e=new Float32Array(a*3),t=new Float32Array(a),o=new Float32Array(a);for(let u=0;u<a;u++){let p=Math.random(),E=Math.random()*.85+.1,M=p*Math.PI*2,T=E,V=Math.sqrt(1-T*T);e.set([Math.cos(M)*V*180,T*180,Math.sin(M)*V*180],u*3),t[u]=Math.pow(Math.random(),6)*3+1.1,o[u]=Math.random()*100}let i=new be;i.setAttribute("position",new de(e,3)),i.setAttribute("aSize",new de(t,1)),i.setAttribute("aPhase",new de(o,1));let r=new te({transparent:!0,depthWrite:!1,fog:!1,blending:Me,uniforms:{uTime:{value:0},uPR:{value:1},uMoon:{value:Le},uDay:tt},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), vA * smoothstep(0.5, 0.0, r)); }`});return new Qe(i,r)}var Zo=`
  uniform vec3 uHaze; uniform float uHazeA, uHazeT;
  void applyHaze(inout vec3 col, vec3 w){
    float h = exp(-max(w.y, 0.0) * 0.42) * smoothstep(12.0, 34.0, length(w.xz - cameraPosition.xz));
    h *= 0.55 + 0.6 * fbm(w.xz * 0.045 + 2.0 + vec2(uHazeT * 0.02, uHazeT * 0.004));
    float bank = vn(vec2(w.x * 0.035 + uHazeT * 0.03, w.z * 0.16 + 4.0));
    h *= 0.7 + 0.6 * smoothstep(0.35, 0.8, bank) * exp(-max(w.y, 0.0) * 0.25);
    col = mix(col, uHaze, clamp(h * uHazeA, 0.0, 1.0));
  }
`,bt={uHaze:{value:I.haze},uHazeA:{value:.85},uHazeT:{value:0}},Ko=typeof createImageBitmap<"u"&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent);function Jo(a,e,t){let o=new Xt;return o.userData.loaded=new Promise(i=>{let r=u=>{o.image=u,o.needsUpdate=!0,i()};Ko?(o.flipY=!1,fetch(a).then(u=>u.ok?u.blob():Promise.reject(u.status)).then(u=>createImageBitmap(u,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(r,i)):new uo().load(a,r,void 0,i)}),o.wrapS=o.wrapT=nt,o.anisotropy=t,e&&(o.colorSpace=ct),o}var er=`
  vec3 groundShade(vec2 p){
    float n = fbm(vec2(p.x * 0.3 + 11.0, p.y * 0.3));
    return mix(uGShadeA, uGShadeB, smoothstep(0.35, 0.75, n) * 0.8);
  }
`,tr=`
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
`,ze={at:new ve,color:new b,amount:{value:0},reach:{value:1}};function _o(a,e,t){a.onBeforeCompile=o=>{Object.assign(o.uniforms,e,bt),t&&(o.defines={...o.defines,GROUND_IMPACT:""}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGDiff, uGNor, uGArm;
        uniform vec3 uGShadeA, uGShadeB;
        uniform float uGNs, uEarthL, uGMapIn;
        varying vec3 vGW;
        ${Et}
        ${er}
        ${Zo}
        ${tr}`).replace("#include <fog_fragment>",`gl_FragColor.rgb += crackGlow(vGW.xz);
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
        }`)},a.customProgramCacheKey=()=>t?"ground-impact":"ground"}var or="assets/textures/brown_mud_rocks_01/",rr={uGDiff:["diff",!0],uGNor:["nor_gl",!1],uGArm:["arm",!1]},ar={256:"webp",512:"webp","1k":"jpg","2k":"jpg"};function ir(a,e){return Object.fromEntries(Object.entries(rr).map(([t,[o,i]])=>[t,Jo(`${or}${o}_${a}.${ar[a]}`,i,e)]))}function sr(){let a=(e,t,o,i)=>{let r=new ao(new Uint8Array([e,t,o,255]),1,1);return r.wrapS=r.wrapT=nt,i&&(r.colorSpace=ct),r.needsUpdate=!0,r};return{uGDiff:{value:a(128,128,128,!0)},uGNor:{value:a(128,128,255,!1)},uGArm:{value:a(255,255,0,!1)},uGMapIn:{value:0},uGShadeA:{value:I.ground},uGShadeB:{value:I.groundLight},uGNs:{value:1.15},uEarthL:{value:(.0423+.0335+.0222)/3},uCrackAt:{value:ze.at},uCrackCol:{value:ze.color},uCrackA:ze.amount,uCrackR:ze.reach}}function nr(a,e){let t=new Pe(96,96,96,96);t.rotateX(-Math.PI/2);let o=t.attributes.position,i=new Float32Array(o.count*3),r=new b;for(let E=0;E<o.count;E++){let M=E*4;o.setXYZ(E,e[M],e[M+1],e[M+2]),r.copy(I.ground).lerp(I.groundLight,e[M+3]).toArray(i,E*3)}t.setAttribute("color",new de(i,3)),t.computeVertexNormals();let u=new co({vertexColors:!0,roughness:1,metalness:0,side:We});_o(u,a,!1);let p=new he(t,u);return p.receiveShadow=!0,p}function lr(a,e){a.name!=="impact_earth"||a.userData.grounded||(a.userData.grounded=!0,a.vertexColors=!0,a.roughness=1,_o(a,e,!0),a.needsUpdate=!0)}function cr(){let a=new Se;return[{z:-95,base:0,amp:12,f:.02,seed:5,color:1055293},{z:-150,base:4,amp:22,f:.012,seed:9,color:1253190}].reverse().forEach(t=>{let o=new ft;o.moveTo(-320,-20);for(let r=-320;r<=320;r+=4)o.lineTo(r,t.base+_e(r*t.f+t.seed,t.seed)*t.amp);o.lineTo(320,-20);let i=new he(new dt(o),new Ae({color:t.color,fog:!1}));i.userData.near=t.z===-95,i.position.z=t.z,a.add(i)}),a}var ko=Array.from({length:7},()=>new qe(0,0,0,0));function Ao(a,e,t,o){let i=new te({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uColor:{value:I.mist},uAlpha:{value:t},uSpeed:{value:o},uScale:{value:e},uHoles:{value:ko}},vertexShader:`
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
      }`}),r=new he(new Pe(70,50),i);return r.rotation.x=-Math.PI/2,r.position.set(0,a,-6),r.renderOrder=2,r}function ur(a=360){let e=new Float32Array(a*3),t=new Float32Array(a);for(let r=0;r<a;r++)e.set([(Math.random()-.5)*22,Math.random()*3.2+.2,Math.random()*-12+3],r*3),t[r]=Math.random()*100;let o=new be;o.setAttribute("position",new de(e,3)),o.setAttribute("aSeed",new de(t,1));let i=new te({transparent:!0,depthWrite:!1,blending:Me,uniforms:{uTime:{value:0},uPR:{value:1},uAlpha:{value:1},uBeacon:{value:new qe(0,0,0,0)},uTint:{value:new b}},vertexShader:`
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
        gl_FragColor = vec4(colour, vA * pow(1.0 - r * 2.0, 2.0)); }`});return new Qe(o,i)}function fr(a=44){let e=new Float32Array(a*3),t=new Float32Array(a);for(let r=0;r<a;r++)e.set([(Math.random()-.5)*24,Math.random()*3+.15,Math.random()*-13+4],r*3),t[r]=Math.random()*100;let o=new be;o.setAttribute("position",new de(e,3)),o.setAttribute("aSeed",new de(t,1));let i=new te({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:0},uPR:{value:1},uColor:{value:new b}},vertexShader:`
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
        gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.15, r) * 0.7); }`});return new Qe(o,i)}function dr(a=3){let e=new ft;e.moveTo(0,-.05),e.quadraticCurveTo(.032,-.01,0,.05),e.quadraticCurveTo(-.032,-.01,0,-.05);let t=new dt(e,4),o=new ho().copy(t);o.instanceCount=a,o.setAttribute("aSeed",new io(new Float32Array(Array.from({length:a},(u,p)=>p*.37+Math.random()*.2)),1));let i=new te({side:We,uniforms:{uTime:{value:0},uWind:{value:0},uColor:{value:new b}},vertexShader:`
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
      void main(){ gl_FragColor = vec4(uColor * vShade, 1.0); }`}),r=new he(o,i);return r.frustumCulled=!1,r}var gt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Tt=class extends fe{constructor(){super(),this.needsSwap=!1,this.enabled=!1;let e={type:we,depthBuffer:!1};this.rtA=new xe(1,1,e),this.rtB=new xe(1,1,e),this.light=new ue(.5,.5),this.aspect=1,this.mask=new te({uniforms:{tColor:{value:null},tDepth:{value:null},uLight:{value:this.light},uAspect:{value:1},uFloor:{value:new b}},vertexShader:gt,fragmentShader:`
        uniform sampler2D tColor, tDepth; uniform vec2 uLight; uniform float uAspect; uniform vec3 uFloor; varying vec2 vUv;
        void main(){
          float sky = step(0.99999, texture2D(tDepth, vUv).x);
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float near = exp(-dot(d, d) * 14.0);
          vec3 c = texture2D(tColor, vUv).rgb;
          // only what outshines the plain sky: the disc and its halo
          c = max(min(c, vec3(3.0)) - uFloor, 0.0);
          gl_FragColor = vec4(c * sky * near, 1.0);
        }`,depthTest:!1,depthWrite:!1});let t=o=>new te({uniforms:{tIn:{value:null},uLight:{value:this.light},uStep:{value:o}},vertexShader:gt,fragmentShader:`
        uniform sampler2D tIn; uniform vec2 uLight; uniform float uStep; varying vec2 vUv;
        void main(){
          vec2 dv = (uLight - vUv) * uStep;
          float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec2 uv = vUv + dv * j;
          vec3 acc = vec3(0.0); float w = 1.0, sum = 0.0;
          for (int i = 0; i < 16; i++) { acc += texture2D(tIn, uv).rgb * w; sum += w; w *= 0.93; uv += dv; }
          gl_FragColor = vec4(acc / sum, 1.0);
        }`,depthTest:!1,depthWrite:!1});this.blurA=t(.045),this.blurB=t(.012),this.add=new te({uniforms:{tIn:{value:null},uTint:{value:new b},uStrength:{value:0},uLight:{value:this.light},uAspect:this.mask.uniforms.uAspect},vertexShader:gt,fragmentShader:`
        uniform sampler2D tIn; uniform vec3 uTint; uniform float uStrength, uAspect; uniform vec2 uLight; varying vec2 vUv;
        void main(){
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float r = length(d);
          // kept off the disc itself, so the moon stays crisp and the shafts start beside it
          gl_FragColor = vec4(texture2D(tIn, vUv).rgb * uTint * uStrength * exp(-r * 1.6) * mix(0.18, 1.0, smoothstep(0.03, 0.16, r)), 1.0);
        }`,blending:Me,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new ge(this.mask)}setSize(e,t){this.rtA.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.rtB.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.mask.uniforms.uAspect.value=e/Math.max(t,1)}render(e,t,o){let i=this.quad;this.mask.uniforms.tColor.value=o.texture,this.mask.uniforms.tDepth.value=o.depthTexture,i.material=this.mask,e.setRenderTarget(this.rtA),i.render(e),this.blurA.uniforms.tIn.value=this.rtA.texture,i.material=this.blurA,e.setRenderTarget(this.rtB),i.render(e),this.blurB.uniforms.tIn.value=this.rtB.texture,i.material=this.blurB,e.setRenderTarget(this.rtA),i.render(e),this.add.uniforms.tIn.value=this.rtA.texture,i.material=this.add;let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(o),i.render(e),e.autoClear=r}};function hr(a){let e=new ut;e.add(new he(new ht(50,48,24),Po()));let t=(r,u,p,E,M)=>{let T=new he(new Pe(r,u),new Ae({color:new b(13162239).multiplyScalar(p),side:We}));T.position.set(...E),T.lookAt(...M),e.add(T)};t(30,6,1.4,[0,18,14],[0,0,0]),t(26,7,.9,[0,3,30],[0,1.5,0]),t(4,26,2.2,[-20,6,-16],[0,2,0]),t(4,20,.7,[22,5,6],[0,2,0]);let o=new Jt(a),i=o.fromScene(e,.02,.1,100).texture;return o.dispose(),i}var mr={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new ue(1,1)},uGrade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`},pr={uniforms:{tDiffuse:{value:null},uRes:{value:new ue(1,1)},uStrata:{value:new qe(0,0,1,0)},uCamY:{value:0},uFlare:{value:new ve(.5,.5,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Uo(a,{lite:e,maxPR:t,reducedMotion:o,landscape:i}){let r=new oo({canvas:a,antialias:!1,powerPreference:"high-performance"});r.setDrawingBufferSize(window.innerWidth,window.innerHeight,t),r.toneMapping=je,r.toneMappingExposure=1.05,r.shadowMap.enabled=!0,r.shadowMap.type=Lt;let u=new ut;u.fog=new ro(I.fog,.022),u.environment=hr(r),u.environmentIntensity=1.35;let p=new Zt(30,1,.1,400),E=new he(new ht(300,64,32),Po());E.renderOrder=-2;let M=Xo();M.renderOrder=-1;let T=new Se;T.add(E,M);let V=Math.min(8,r.capabilities.getMaxAnisotropy()),j=sr(),y=0,F=new Se,Z=new Se;Z.visible=!1;let S=new Se,P=Co(I,tt,xt,i);S.add(P),F.add(S);let ne=cr();F.add(ne,nr(j,i.ground)),u.add(T,F,Z);let X=Ao(.14,.18,.16,.05),A=Ao(.7,.1,.06,.03),N=ur(),D=fr(520),re=dr();F.add(X,A,N,D,re);let k=new mt(12374271,2.6);k.position.copy(Do).multiplyScalar(30).setY(16),k.castShadow=!0;let G=e?1024:2048;k.shadow.mapSize.set(G,G),Object.assign(k.shadow.camera,{left:-12,right:12,top:10,bottom:-6,near:1,far:70}),k.shadow.bias=-4e-4,k.shadow.normalBias=.02;let Q=new mt(10334440,1.25);Q.position.set(3,4,9);let q=new fo(2899322,329228,.5);F.add(k,Q,q),u.add(k.target);let R=new Ze(r);for(let C of[R.renderTarget1,R.renderTarget2])C.depthTexture=new eo(1,1);R.addPass(new Ke(u,p));let K=new Tt;R.addPass(K);let z=new et(u,p,{focus:4,aperture:0,maxblur:.006});z.materialDepth.name="dof-depth",z.enabled=!1,R.addPass(z);let oe=new ke(new ue(1,1),.5,.55,.88);R.addPass(oe);let c=new Je;R.addPass(c);let s=new De(pr);s.enabled=!1,R.addPass(s);let n=new De(mr);R.addPass(n);function d(C=!1){let H=window.innerWidth,$=window.innerHeight;C||(r.setSize(H,$,!1),R.setSize(H,$));let ce=r.getPixelRatio()*(e?.42:.6);oe.setSize(Math.round(H*ce),Math.round($*ce)),oe.resolution.set(H,$),p.aspect=H/$;let se=p.aspect<.9;S.position.set(se?9:0,0,se?-16:0),p.updateProjectionMatrix();let ee=r.getPixelRatio();n.uniforms.uRes.value.set(H*ee,$*ee),s.uniforms.uRes.value.set(H*ee,$*ee),M.material.uniforms.uPR.value=ee,N.material.uniforms.uPR.value=ee*($/900),D.material.uniforms.uPR.value=ee*($/900)}d(!0);let g=new ve,h=new ve,x=0,f=0,v=0;function l(C){let H=Math.min(Math.max(C-f,0),.1);f=C;let $=me.quality?.fx!==!1,ce=me.windPhase?.()??C*.07,se=.5+.5*Math.sin(ce*Math.PI*2);x+=H*(.35+.9*se),bt.uHazeT.value=C,D.visible=re.visible=$,D.material.uniforms.uTime.value=re.material.uniforms.uTime.value=C,D.material.uniforms.uWind.value=re.material.uniforms.uWind.value=x;let ee=0;if($&&!_&&J>0&&(p.getWorldDirection(h),h.dot(Le)>.2)){g.copy(Le).multiplyScalar(100).add(p.position).project(p);let Re=Math.max(Math.abs(g.x),Math.abs(g.y));ee=J*Ge(1.5,.95,Re),K.light.set(g.x*.5+.5,g.y*.5+.5)}K.enabled=ee>.002,K.add.uniforms.uStrength.value=ee,T.position.copy(p.position),xt.value=C,M.material.uniforms.uTime.value=C,v+=H*B*(3.5+2*se),X.material.uniforms.uTime.value=C+v,A.material.uniforms.uTime.value=C+v,D.material.uniforms.uWind.value+=v*.54,y&&j.uGMapIn.value<1&&(j.uGMapIn.value=Math.min(1,j.uGMapIn.value+H/1.2)),N.material.uniforms.uTime.value=C,n.uniforms.uTime.value=C,me.weather?.(C)}function m(C,H){z.enabled=H>.01,z.uniforms.focus.value=C,z.uniforms.aperture.value=H*.0035}let U={zenith:I.zenith.clone(),horizon:I.horizon.clone(),moonGlow:I.moonGlow.clone(),fog:I.fog.clone(),haze:I.haze.clone(),mist:I.mist.clone(),disc:I.disc.clone(),rim:I.rim.clone(),band:I.band.clone(),ridgeNear:new b(1055293),ridgeFar:new b(1253190),key:k.color.clone(),fill:Q.color.clone(),hemiSky:q.color.clone(),hemiGround:q.groundColor.clone()},ae={key:[k.intensity,4.2,3.4],keyY:[16,24,6],elev:[.15,.17,.11],fill:[Q.intensity,1.3,1],hemi:[q.intensity,1.25,.8],density:[u.fog.density,.0145,.02],hazeA:[.85,.5,.8],exposure:[r.toneMappingExposure,.86,.98],bloom:[oe.strength,.3,.38],env:[u.environmentIntensity,1.1,1],motes:[1,.25,.6],shafts:[.85,.5,.7]},J=0,L={night:new b(.32,.36,.46),day:new b(.42,.4,.38)},Y={night:new b(.035,.032,.035),day:new b(.16,.11,.07)},le=new b(722950),w=0,W=0,B=0,_=!1,ie=new b(15316600),Ce=(C,H)=>{C.copy(U[H]).lerp(wt[H],w).lerp($o[H],W)},pe=C=>{let[H,$,ce]=ae[C],se=H+($-H)*w;return se+(ce-se)*W},Oo=ne.children.map(C=>[C.material,C.userData.near?"ridgeNear":"ridgeFar"]);function Ct(){tt.value=w;for(let H of["zenith","horizon","moonGlow","fog","haze","mist","disc","rim","band"])Ce(I[H],H);for(let[H,$]of Oo)Ce(H.color,$),H.color.lerp(I.fog,.48);Ce(k.color,"key"),Ce(Q.color,"fill"),Ce(q.color,"hemiSky"),Ce(q.groundColor,"hemiGround");let C=p.aspect<.9;Ho.value=C?.55:1,Le.set(C?.174*p.aspect:Math.min(.297,p.aspect*.193),pe("elev")+(C?-.023:.012),-1).normalize(),k.position.set(.3,0,-1).normalize().multiplyScalar(30).setY(pe("keyY")),bt.uHazeA.value=pe("hazeA"),N.material.uniforms.uAlpha.value=pe("motes"),J=pe("shafts")*(C?.26:.7),K.add.uniforms.uTint.value.copy(I.moonGlow).lerp(I.disc,.5),K.mask.uniforms.uFloor.value.copy(I.horizon).multiplyScalar(1.6),D.material.uniforms.uColor.value.copy(L.night).lerp(L.day,w),I.mist.lerp(ie,.86*B),I.haze.lerp(ie,.48*B),I.horizon.lerp(ie,.39*B),I.fog.lerp(ie,.36*B),X.material.uniforms.uAlpha.value=.16+B*.26,A.material.uniforms.uAlpha.value=.06+B*.15,D.material.uniforms.uColor.value.lerp(ie,B),D.geometry.setDrawRange(0,44+Math.round(476*B)),re.material.uniforms.uColor.value.copy(Y.night).lerp(Y.day,w),n.uniforms.uGrade.value=_?0:1,oe.strength=_?ae.bloom[0]:pe("bloom"),u.environmentIntensity=_?ae.env[0]:pe("env"),r.toneMappingExposure=_?ae.exposure[0]:pe("exposure"),k.intensity=_?0:pe("key"),Q.intensity=_?0:pe("fill"),q.intensity=_?0:pe("hemi"),u.fog.color.copy(_?le:I.fog),u.fog.density=_?.06:pe("density")}function Wo(C,H,$=0){B=$,w=Math.min(1,Math.max(0,C)),W=H??Math.pow(Math.sin(Math.PI*w),1.5)*.85,Ct()}function rt(C){T.visible=F.visible=!C,Z.visible=C,k.shadow.autoUpdate=!C,_=C,me.shadowHold=1,Ct()}function Vo(C=!1){let H=r.getRenderTarget(),$=_,ce=me.shadowHold,se=[R.readBuffer,R.writeBuffer,z.renderTargetDepth];for(let O of se)O.scissor.set(0,0,4,4),O.scissorTest=!0;let ee=[],Re=[],at=new Set;u.traverse(O=>{(O.isMesh||O.isPoints||O.isSprite)&&O.frustumCulled&&(O.frustumCulled=!1,ee.push(O)),O.userData.landing&&!O.visible&&(O.visible=!0,Re.push(O));for(let Ie of[].concat(O.material||[]))Ie.userData.baseOpacity!==void 0&&at.add(Ie)});let Mt=()=>at.forEach(O=>{O.transparent=!O.transparent,O.needsUpdate=!0}),St=[];u.traverse(O=>{O.isLight&&O.castShadow&&(St.push([O,O.shadow.autoUpdate]),O.shadow.autoUpdate=!0)});try{C!==_&&rt(C),r.setRenderTarget(R.readBuffer),r.shadowMap.needsUpdate=!1,r.render(u,p),r.shadowMap.needsUpdate=!0,r.render(u,p),C||z.render(r,R.writeBuffer,R.readBuffer),s.render(r,R.writeBuffer,R.readBuffer),!C&&at.size&&(Mt(),r.setRenderTarget(R.readBuffer),r.render(u,p),z.render(r,R.writeBuffer,R.readBuffer),Mt())}finally{for(let O of se)O.scissorTest=!1;$!==_&&rt($),me.shadowHold=Math.max(ce,1),St.forEach(([O,Ie])=>{O.shadow.autoUpdate=Ie}),ee.forEach(O=>{O.frustumCulled=!0}),Re.forEach(O=>{O.visible=!1}),r.setRenderTarget(H)}}let me={parallel:r.extensions.has("KHR_parallel_shader_compile"),lite:e,renderer:r,scene:u,camera:p,composer:R,resize:d,update:l,setFocus:m,setUnderground:rt,setDaylight:Wo,mistHoles:ko,crack:ze,outdoor:F,underground:Z,moon:k,skyColors:I,depthPass:z.materialDepth,rehearse:Vo,outputPass:c,interactionPasses:[z,s],beacon(C,H){let{uBeacon:$,uTint:ce}=N.material.uniforms,se=$.value,ee=C?.root.position,Re=ee&&ee.x===se.x&&ee.z===se.z;ee&&!Re&&se.w<=.5&&(se.set(ee.x,ee.y,ee.z,se.w),ce.value.set(C.entry.accent)),se.w=Yt.clamp(se.w+H*(Re?2.6:-4.5),0,1)},shadowHold:1,quality:{dof:!0,fx:!0},windPhase:null,render:()=>{let C=s.uniforms;s.enabled=C.uStrata.value.w>0||C.uFlare.value.z>0,R.render()},post:s.uniforms,groundImpact:C=>lr(C,j),setShadowDetail(C){let H=C?G:G/2;k.shadow.mapSize.x!==H&&(k.shadow.mapSize.set(H,H),k.shadow.map?.dispose(),k.shadow.map=null,me.shadowHold=0)},async upgradeGround(C){let H=[0,256,512,"1k","2k"];if(!(H.indexOf(C)<=H.indexOf(y)||me.groundBusy)){me.groundBusy=!0;try{let $=ir(C,V);if(await Promise.all(Object.values($).map(ce=>ce.userData.loaded)),Object.values($).some(ce=>!ce.image))return;await po(me,Object.values($));for(let[ce,se]of Object.entries($)){let ee=j[ce].value;j[ce].value=se,ee.dispose()}o&&(j.uGMapIn.value=1),y=C}finally{me.groundBusy=!1}}},shown:!1,ruins:null};return me.ruins=Promise.resolve(P),me}var Bo="kilic-ses",vr="assets/audio/",gr={wind:1,forge:1,hover:4,pull:1,plant:1,descend:1,hammer:4},xr={hover:.16,pull:.55,plant:.8,descend:.6,hammer:.32},wr=.5,br=.06,Tr=.55,Go=.07;function Fo(){let a=null,e=null,t=null,o=0,i=null,r=!1,u=!1;try{u=localStorage.getItem(Bo)==="on"}catch{}let p={},E=!1;function M(){if(a)return!0;if(!E)return!1;let G=window.AudioContext||window.webkitAudioContext;return G?(a=new G,e=a.createGain(),e.gain.value=u?1:0,e.connect(a.destination),F(),P(r),u||a.suspend(),y(),!0):!1}let T=!1,V=!1;function j(){T=!0,y()}function y(){if(!u||V||!T||!a)return;V=!0;let G=new Audio().canPlayType('audio/ogg; codecs="opus"')!=="",Q=R=>new Promise((K,z)=>{let oe=a.decodeAudioData(R,K,z);oe?.catch&&oe.catch(z)}),q=(R,K)=>fetch(vr+R+K).then(z=>{if(!z.ok)throw new Error(`${R}${K}: ${z.status}`);return z.arrayBuffer()}).then(Q);for(let[R,K]of Object.entries(gr)){p[R]=[];for(let z=1;z<=K;z++){let oe=K>1?R+z:R;(G?q(oe,".ogg").catch(()=>q(oe,".mp3")):q(oe,".mp3")).then(c=>{p[R].push(c),R==="wind"&&Z(c,t),R==="forge"&&Z(c,i)}).catch(c=>console.warn("audio:",c.message))}}}function F(){t=a.createGain(),t.gain.value=0;let G=a.createGain();G.gain.value=.75;let Q=a.createOscillator();Q.frequency.value=Go;let q=a.createGain();q.gain.value=.25,Q.connect(q).connect(G.gain),t.connect(G).connect(e),Q.start(),o=a.currentTime,i=a.createGain(),i.gain.value=0,i.connect(e)}function Z(G,Q){let q=a.createBufferSource();q.buffer=G,q.loop=!0,q.connect(Q),q.start(a.currentTime,Math.random()*G.duration)}function S(G,{gain:Q=xr[G],rate:q=1,delay:R=0}={}){let K=p[G];if(!K?.length)return;let z=a.createBufferSource();z.buffer=K[Math.floor(Math.random()*K.length)],z.playbackRate.value=q*(.96+Math.random()*.08);let oe=a.createGain();oe.gain.value=Q*(.9+Math.random()*.2),z.connect(oe).connect(e),z.start(a.currentTime+R)}function P(G){if(r=G,!a)return;let Q=a.currentTime;t?.gain.setTargetAtTime(G?br:wr,Q,.6),i?.gain.setTargetAtTime(G?Tr:0,Q,.6)}function ne(G){!u||!M()||S("descend",{rate:G?.92:1.06})}function X(){!a||!r||!u||S("hammer")}function A(){!u||!M()||S("hover")}function N(){!u||!M()||S("pull")}function D(){!u||!M()||S("plant")}function re(){u=!u;try{localStorage.setItem(Bo,u?"on":"off")}catch{}return M()&&(y(),u&&a.resume(),e.gain.setTargetAtTime(u?1:0,a.currentTime,.05),u||setTimeout(()=>{u||a.suspend()},300)),u}let k=()=>{E=!0,u&&!document.body.classList.contains("is-list")&&M()&&a.state==="suspended"&&a.resume()};return["pointerdown","keydown","touchstart"].forEach(G=>window.addEventListener(G,k,{once:!0,passive:!0})),window.addEventListener("rz:list",()=>a?.suspend()),window.addEventListener("rz:scene",()=>{u&&a?.resume()}),document.addEventListener("visibilitychange",()=>{a&&(document.hidden||document.body.classList.contains("is-list")?a.suspend():u&&a.resume())}),{hover:A,pull:N,plant:D,toggle:re,place:P,descend:ne,hammer:X,preload:j,get enabled(){return u},get wind(){return t},get windPhase(){return t?(a.currentTime-o)*Go:null}}}function zo(a,e){let t=new Se;a.outdoor.add(t);let o={transparent:!0,depthWrite:!1,blending:Me},i=document.createElement("canvas");i.width=i.height=1024;let r=i.getContext("2d"),u=new no(i),p=new he(new Pe(50,50),new Ae({...o,map:u,fog:!1}));t.add(p);let E=103,M=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296;function T(){r.clearRect(0,0,1024,1024);let X=[];function A(N,D,re,k,G){let Q=new Path2D;Q.moveTo(N,D);let q=k;for(;D<re;D+=3+M()*7)M()<.14&&(q=k+M()*10-5),N+=q+M()*12-6,Q.lineTo(N,D),G>1&&M()<.078&&A(N,D,D+(re-D)*(.16+.52*M()),(M()<.5?-1:1)*5,G*.48);X.push([Q,G])}A(560,-10,945,-.45,3.5),r.lineJoin="round";for(let[N,D,re]of[[9,"#415aff24",72],[3,"#729bff74",22],[1,"#efffff",6]]){r.shadowColor="#659aff",r.shadowBlur=re,r.strokeStyle=D;for(let[k,G]of X)r.lineWidth=G*N,r.stroke(k)}u.needsUpdate=!0}let V=[];for(let X=0;X<(a.lite?2400:4300);X++){let A=M()*28-14,N=M()*9,D=6-M()*28;V.push(A,N,D,A,N,D)}let j=new be;j.setAttribute("position",new Ue(V,3));let y=new so(j,new te({...o,uniforms:{clock:{value:0},light:{value:0}},vertexShader:`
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
      void main() { gl_FragColor = vec4(.42,.65,1.,alpha * (1. + light)); }`}));t.add(y);let F,Z,S=2.6,P=!1;a.ruins.then(()=>{P=!0});function ne(X){if(!a.outdoor.visible||!a.shown)return;P&&(F??(F=X));let A=e.matches?.38:X-(F??X)+4,N=Math.floor(A/7.6),D=A%7.6;P&&Z!==N&&D<3&&(Z=N,T());let re=Math.min(1,D*6)*Math.exp(-Math.max(0,D-.36)*2.1);p.position.set((N%2?1:-1)*Math.min(10,a.camera.aspect*15),21,-124),p.material.opacity=re*(e.matches?.55:1),p.visible=P&&D<3&&re>.004,y.material.uniforms.clock.value=A,y.material.uniforms.light.value=re,a.moon.intensity=S+re*3,a.scene.fog.color.copy(a.skyColors.fog).multiplyScalar(1+re*.54)}return X=>{X&&!t.visible&&(F=Z=void 0),a.outdoor.visible&&(S=a.moon.intensity),t.visible=X,a.weather=X?ne:null}}function Lo(a){let e=matchMedia("(prefers-reduced-motion: reduce)"),t;function o(){let{hour:i}=bo(),r=To(i),u=Math.pow(Math.sin(r*Math.PI),1.5)*(i<12?.45:.97),p=i<12?r*Math.min(1,(12-i)/2):0;a.setDaylight(r,u,p),r===0&&(t??(t=zo(a,e))),t?.(r===0)}return document.addEventListener("visibilitychange",()=>{document.hidden||o()}),setInterval(()=>{document.hidden||o()},3e4),o(),o}var Io="assets/env/forge-fast.glb";async function No(a){let e="assets/env/forge-"+a+".bin?v=1",t=zt(e),o=t&&await t,i=o?new Response(o):await fetch(e);if(!i.ok)throw new Error("Missing forge "+a);let r=i.body.pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(r).arrayBuffer())}async function Er(a,e,t){let o=a.slice(0,e);for(let i=0;i<t;i++)o[i]^=a[e+i];try{let i=await No("detail");if(i.length!==e-t)throw new Error("Incomplete forge detail");for(let r=0;r<i.length;r++)o[t+r]|=i[r];return await Be.parseAsync(o.buffer,"")}catch{let i=await fetch(Io),r=new Uint8Array(await i.arrayBuffer());if(!i.ok||r.length!==e)throw new Error("Missing forge fallback");return o.set(r.subarray(t),t),Be.parseAsync(o.buffer,"")}}async function yt(){if(window.DecompressionStream)try{let a=window.roomBytes;delete window.roomBytes;let e=a?new Uint8Array(await a):await No("core"),t=new DataView(e.buffer),o=t.getUint32(8,!0),i=28+t.getUint32(12,!0);if(o+i!==e.length)throw new Error("Incomplete forge core");let r=await Be.parseAsync(e.buffer.slice(0,o),"");return r.details=()=>Er(e,o,i),r}catch{}return Be.loadAsync(Io)}var Te=document.body,ot=window.matchMedia("(prefers-reduced-motion: reduce)").matches;async function Fa(){let a=document.getElementById("scene"),e=navigator.connection?.saveData===!0||/(^|-)2g$/.test(navigator.connection?.effectiveType)||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,t=Math.min(window.devicePixelRatio,e?1.25:1.75),o=!navigator.connection?.saveData&&!/(^|-)2g$/.test(navigator.connection?.effectiveType),i=!e&&!document.hidden&&!location.hash&&matchMedia("(pointer: fine)").matches,r=i&&performance.now()>3e3,u=i&&!r||Ee()?yt().catch(()=>null):null;if(o){for(let w of Dt)xo(w);await new Promise(w=>setTimeout(w,0))}let p=window.landscapeReady;delete window.landscapeReady;let E=await p||Eo(),M=performance.now(),T=Uo(a,{lite:e,maxPR:t,reducedMotion:ot,landscape:E});Ft();let V=Lo(T),j=Fo(),y=wo(T,{reducedMotion:ot,audio:j,onOpened:Bt,onClosing:Ht}),F=null;new URLSearchParams(location.search).has("debug")&&(window.__site={field:y,world:T,gsap:He,get forge(){return F}});let Z=null;a.addEventListener("pointermove",w=>y.pointerMove(w.clientX,w.clientY)),a.addEventListener("pointerleave",()=>y.pointerLeave());let S=()=>y.hurry();window.addEventListener("keydown",S),a.addEventListener("pointerdown",w=>{S(),Z={x:w.clientX,y:w.clientY},y.pointerDown(w.clientX)}),window.addEventListener("pointercancel",()=>{y.pointerUp(),Z=null}),window.addEventListener("pointerup",w=>{if(y.pointerUp(),!Z||w.target!==a){Z=null;return}let W=Math.hypot(w.clientX-Z.x,w.clientY-Z.y);if(Z=null,W>6)return;if(y.state==="forge"&&F){y.pointerMove(w.clientX,w.clientY);let _=F.pick(y.ndc);_>=0&&it(_);return}if(y.state!=="home")return;let B=y.pickAt(w.clientX,w.clientY);B>=0&&it(B)});let P=0;window.addEventListener("wheel",w=>{Te.classList.contains("is-list")||(S(),!(w.target.closest?.(".panel, .sources, .palette")||Math.abs(w.deltaY)<12||performance.now()<P)&&(P=performance.now()+900,st(Math.sign(w.deltaY)),Ee()&&k()))},{passive:!0});let ne=null;a.addEventListener("touchstart",w=>{ne=w.touches[0].clientY},{passive:!0}),a.addEventListener("touchend",w=>{if(ne===null)return;let W=ne-w.changedTouches[0].clientY;ne=null,Math.abs(W)>70&&(st(Math.sign(W)),Ee()&&k())},{passive:!0}),window.addEventListener("resize",()=>{T.resize(),V(),y.relayout()});let X,A,N,D=new Promise(w=>{N=w}),re=new Promise(w=>{A=w});function k(w=!1){if(w||(N(),A()),X)return;let W=D.then(()=>Rt(T.renderer.getContext())),B=w&&r?D:Promise.resolve(),_=u||B.then(yt).catch(()=>null);u=null,X=B.then(()=>import("./forge-6JUODREI.js")).then(({createForge:ie})=>ie(T,{audio:j,reducedMotion:ot,roomLoad:_,roomDraw:W,weaponsWanted:re})).then(ie=>{if(F=ie,y.attachForge(ie),Ut(ie),!w)return ie.bladesReady}).catch(ie=>{X=null,console.error("forge failed to load",ie),Ee()&&Oe()})}let G=window.requestIdleCallback||(w=>setTimeout(w,1));window.addEventListener("hashchange",()=>{!Te.classList.contains("is-list")&&Ee()&&k()}),window.addEventListener("rz:scene",()=>{Ee()&&k(),T.resize(),V(),y.relayout()}),Ee()?k():i&&k(!0),Ne(.3),T.upgradeGround(256);let Q=y.front,q=new Promise(w=>setTimeout(w,T.parallel?100:350)),R=Promise.all([vo(T,T.scene,{shadows:["depth"]}),go(T)]).then(()=>Ne(.7));await Promise.all([R,Promise.race([Q,q])]),T.shown=!0,Ne(1),Te.classList.remove("is-loading","pre-intro","pre-ui"),kt(y,j);let K=y.intro((performance.now()-M)/1e3);location.hash.length>1&&y.hurry(),K.then(()=>Pt()),y.planted.then(()=>j.preload()),Promise.all([y.planted,X]).then(()=>At(T.renderer.getContext())),Promise.all([K,y.planted,T.ruins]).then(()=>new Promise(w=>G(w,{timeout:1500}))).then(async()=>{document.hidden||Te.classList.contains("is-list")||navigator.connection?.saveData||Ee()||(await T.upgradeGround(512),!e&&pt()>=3e5&&!Te.classList.contains("is-list")&&await T.upgradeGround("1k"))}).catch(w=>console.error("startup",w)),He.ticker.remove(He.updateRoot);let z=performance.now(),oe=0,c=He.ticker.time,s=!1,n=T.renderer;T.quality={dof:!0,fx:!0,shadow:!0},T.windPhase=()=>j.windPhase,n.shadowMap.autoUpdate=!1;let g=window.matchMedia("(pointer: coarse)").matches?Math.min(t,1.25):.75,h=t,x=0,f=0,v=0,l=performance.now()+4e3;function m(w){if(performance.now()<l||(f+=w,x++,x<60))return;let W=v=f/x;x=0,f=0;let B=T.quality,_=()=>{l=performance.now()+1500};if(W>24&&B.fx){B.fx=!1,_();return}if(W>24&&B.dof){B.dof=!1,_();return}if(W>24&&B.shadow){B.shadow=!1,T.setShadowDetail(!1),_();return}if(W<13&&h===t&&!B.shadow){B.shadow=!0,T.setShadowDetail(!0),_();return}if(W<13&&h===t&&!B.dof){B.dof=!0,_();return}if(W<13&&h===t&&!B.fx){B.fx=!0,_();return}let ie=W>24?Math.max(g,h-.25):W<13?Math.min(t,h+.25):h;ie!==h&&(h=ie,n.setPixelRatio(h),T.composer.setPixelRatio?.(h),T.resize(),_())}let U=null;new URLSearchParams(location.search).has("diag")&&(U=document.createElement("pre"),U.style.cssText="position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none",document.body.appendChild(U),setInterval(()=>{let w=T.quality;U.textContent=`pr ${h.toFixed(2)} (dpr ${window.devicePixelRatio}) ${n.domElement.width}x${n.domElement.height}
fx ${w.fx} dof ${w.dof} shadow ${w.shadow}
frame ${v.toFixed(1)} ms  line ${(pt()/1024).toFixed(0)} KB/s`},500));let ae=0,J=!1,L=0;a.addEventListener("webglcontextlost",()=>{J||(J=!0,Oe())}),window.addEventListener("pagehide",w=>{w.persisted||J||(J=!0,n.dispose(),n.forceContextLoss())});let Y;window.addEventListener("rz:scene",()=>{cancelAnimationFrame(Y),z=performance.now(),Y=requestAnimationFrame(le)});function le(){if(J||Te.classList.contains("is-list"))return;Y=requestAnimationFrame(le);let w=performance.now(),W=Math.max(0,(w-z)/1e3),B=Math.min(W,.25);z=w,c+=W;try{if(He.updateRoot(c),J||document.hidden||Te.classList.contains("is-list"))return;oe+=B,T.update(ot?0:oe),y.update(oe,B),F?.update(oe,B,{active:y.below||y.state==="moving",ndc:y.ndc}),y.below!==s&&(s=y.below,j.place(s),Te.classList.toggle("is-below",s),s&&_t());let _=y.below&&!F;_!==Te.classList.contains("forge-wait")&&Te.classList.toggle("forge-wait",_),Gt(),a.style.cursor=y.state==="open"?"grab":y.state==="home"&&y.hovered>=0||y.state==="forge"&&F?.hovered>=0?"pointer":"";let ie=T.shadowHold>0;ie&&T.shadowHold--;let Ce=y.state==="home"&&y.hovered<0||y.state==="forge"&&F&&!F.hammerMoving;n.shadowMap.needsUpdate=!ie&&ae++%(Ce?6:2)===0,T.paused||T.render(),W<.2&&m(W*1e3),L=0}catch(_){L++===0&&console.error(_),L>90&&(J=!0,Oe())}}le(),N()}export{Fa as start};
