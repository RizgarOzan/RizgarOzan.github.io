import{a as Dt,c as Ht,d as Pt,e as Ne,f as _t,g as kt,h as be,i as Oe,j as it,k as st,l as Ut,m as Bt}from"./chunk-42QGCMR3.js";import{A as me,Ca as vo,Da as go,E as T,Ea as xo,F as Me,G as fe,H as Ue,I as we,J as ce,L as Ee,M as $,N as Yt,O as He,P as $t,Q as Xt,R as Zt,S as Kt,T as Ce,U as Jt,V as eo,W as ut,Z as to,_ as oo,a as De,aa as ro,b as Gt,ba as Qe,ca as ao,d as Ft,e as We,f as Ve,fa as ft,g as ye,ga as dt,h as zt,ha as ht,i as Lt,ia as io,j as It,ja as so,k as je,ka as no,l as Nt,la as lo,m as Ot,n as nt,o as lt,oa as mt,p as xe,pa as co,q as Wt,qa as uo,r as ct,s as Vt,sa as fo,t as jt,u as ie,ua as ho,v as qt,va as mo,w as Qt,wa as Be,x as qe,xa as pt,y as ge,ya as po}from"./chunk-FWGK7ORU.js";import{b as Rt,h as At}from"./chunk-PMGEGAQ4.js";function Ye(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Oo(i,e){let t=Math.floor(i),s=Math.floor(e),l=i-t,o=e-s,d=l*l*(3-2*l),b=o*o*(3-2*o),g=Ye(t,s),w=Ye(t+1,s),V=Ye(t,s+1),D=Ye(t+1,s+1);return g+(w-g)*d+(V-g)*b+(g-w-V+D)*d*b}function Pe(i,e,t=5){let s=0,l=.5,o=1;for(let d=0;d<t;d++)s+=l*Oo(i*o,e*o),o*=2.03,l*=.5;return s}var Ge=(i,e,t)=>{let s=Math.min(Math.max((t-i)/(e-i),0),1);return s*s*(3-2*s)};function wo(){let i=[],e=[],t=[],D=Math.PI*2,M=129,S=()=>(M=Math.imul(M,1664525)+1013904223>>>0)/4294967296;function H(n,a,r,f,m=1,h=0,v=m){let u=i.length/3;i.push(...n,...a,...r,...f),t.push(0,0,h,m,1,0,h,m,1,1,h,v,0,1,h,v),e.push(u,u+1,u+2,u,u+2,u+3)}function q(n,a,r=0){let f=Math.sin(r),m=Math.cos(r);return(h,v,u)=>[n+h*m+u*f,v,a+u*m-h*f]}function K(n,a,r,f,m,h=1,v=0){let u=-r/2,x=r/2,c=m/2,p=a+f;H(n(u,a,c),n(x,a,c),n(x,p,c),n(u,p,c),h,v),H(n(x,a,-c),n(u,a,-c),n(u,p,-c),n(x,p,-c),h,v),H(n(u,a,-c),n(u,a,c),n(u,p,c),n(u,p,-c),h,v),H(n(x,a,c),n(x,a,-c),n(x,p,-c),n(x,p,c),h,v),H(n(u,p,c),n(x,p,c),n(x,p,-c),n(u,p,-c),h*1.28,v),H(n(u,a,-c),n(x,a,-c),n(x,a,c),n(u,a,c),h*.38,v)}function P(n,a,r,f,m,h,v=1,u=0){K(q(n,r),a,f,m,h,v,u)}function oe(n,a,r,f=24,m=0){let h=(u,[x,c])=>[n+c*Math.sin(u*D/f),x,a+c*Math.cos(u*D/f)],v=r[0];for(let u=1;u<r.length;u++){let x=r[u];for(let c=0;c<f;c++)H(h(c,v),h(c+1,v),h(c+1,x),h(c,x),v[2],m,x[2]);v=x}}function N(n,a,r,f,m){oe(n,a,[[r,m,1],[r+f*.13,m*.72,1.42],[r+f*.23,m*.8,.75],[r+f*.82,m*.14,.94],[r+f*.86,m*.29,1.6],[r+f,.004,1]],8,1)}function J(n,a,r,f){P(n,r-.14,a,.036,.99,.036,1,3);let m=(h,v)=>[n+h*f,r+.76-v*.46-h*.27,a];for(let h=0;h<20;h++){let v=h/20,u=(h+1)/20,x=c=>Math.max(0,c-.62)*.94;for(let c of[0,.5])H(m(v,c+.5-(c?0:x(v))),m(u,c+.5-(c?0:x(u))),m(u,c+(c?x(u):0)),m(v,c+(c?x(v):0)),1,4),t[t.length-16]=t[t.length-4]=v,t[t.length-12]=t[t.length-8]=u}}function G(n,a,r,f,m){let h=(v,u,x,c,p,A)=>H(n(-v,u,c),n(v,u,c),n(v,x,c),n(-v,x,c),p,A);h(r*.77,a-.035,a+f*1.06,.014,1.44,2),h(r*.6,a,a+f,.023,m,2),h(r*.89,a-.054,a,.046,1.6,0)}function O(n,a,r,f,m,h=!1){let v=[[-4,1.24,.62],[.45,1.24,.8],[1,1.08,.78],[1.08,1.12,1.32],[1.17,1,.62],[f-r*.67,1,1.08],[f-r*.45,1,.42],[f-r*.39,1.06,.76],[f-r*.23,1.16,.51],[f-r*.16,1.18,1.4],[f-r*.13,1.12,.66],[f,1.12,.9],[f+.055,1.18,1.52],[f+.11,1.18,1.3],[f+.11,.01,1]];oe(n,a,[[-4,r*1.82,.47],[.6,r*1.68,.62],[1.19,r*1.32,.89],[1.28,r*1.38,1.21],[1.39,r*1.17,1.4],[1.53,r*.98,.71]],16),oe(n,a,v.map(([c,p,A])=>[c,r*p,A]));let u=(c,p)=>oe(n,a,[[c-.07,r,.52],[c,r*p,1.18],[c+.065,r*p,1.35],[c+.09,r,.56]]);for(let c=f-1.89*r;c>1.32;c-=1.45*r)u(c,1.065);for(let c=0;c<16;c++){let p=c*D/16,A=q(n,a,p),ee=(X,U,F,te,E,L)=>{let[_,,I]=A(0,U,r*X);K(q(_,I,p),U,F,te,E,L)};if(ee(1.035,f-.54*r,.125*r,.42*r,.17*r,.81),m||(ee(1.04,f+.1,.25*r,.32*r,.23*r,.9),ee(1.04,f+.1+.32*r,.28*r,.055,.27*r,1.38)),c%4===0)ee(.995,0,.17*r,f-.5*r,.22*r,1.07),ee(1.06,.35,.28*r,1.17,.37*r,.74);else if(Math.cos(p)>-.55){let[X,,U]=A(0,0,r);for(let F=0;F<3;F++){let te=f-r*(1.63+F*1.45);if(te<1.25)break;F&&c%2||G(q(X,U,p),te,r*.147,r*(F?.53:.83),S()<.34?.6+S()*.55:0)}}}if(!m)return;oe(n,a,[[0,1.29,.32],[.022,1.29,1.38],[.105,.94,.96],[.3,.68,.77],[.32,.73,1.25],[.345,.66,.76],[.8,.19,.88],[.83,.21,1.52],[.86,.14,.78],[1,.014,1.16]].map(([c,p,A])=>[f+.1+m*c,r*p,A]),24,1);for(let c=0;c<8;c++){let p=c*D/8,[A,,ee]=q(n,a,p)(0,0,.99*r);N(A,ee,f-.04,.47*m,.139*r)}h?J(n,a,f+m,1.4+r*.63):N(n,a,f+m,.64,.069)}function j(n,a,r,f,m,h){let v=2*f+h,u=m+1.38*f+.19;for(let p=0;p<=r;p++){let X=function(U,F,te){let E=U*Math.PI/24,L=U<12?1:-1;return[ee+F*Math.cos(E),m+F*(Math.sin(E)+.38*(1-L*Math.cos(E))),a+te]},A=n+p*v;P(A,-3,a,h,u+3,1.68,.78),oe(A,a,[[-4,2.72,.32],[1.4,2.09,.81],[1.78,1.72,1.23],[1.83,1.78,1.32],[1.93,1.61,.7],[2.07,.76,.62]],10),P(A,-3,a+.74,h*.59,u+3,.75,1.05),P(A,-3,a,h+.52,4.15,2.65,.67);for(let U of[1.12,m-.16,u-.21])P(A,U,a,h+.22,.19,2.32,1.36),P(A,U+.19,a,h+.32,.065,2.43,1.68);N(A,a+.89,u+.28,1.38+(p%3===0?.87:0),.29);for(let U of[-1,1]){let F=A+U*h*.34;P(F,m-.04,a+1.07,.14,u-m+.52,.22,1.52),N(F,a+1.07,u+.48,.7,.14),G(q(F-U*.21,a+1.126),u-1.28,.145,.97,p%3===1?.52:0)}if(p===r)break;let ee=A+v/2;for(let U=0;U<24;U++){let F=X(U,f,.84),te=X(U+1,f,.84);H(F,[F[0],u,F[2]],[te[0],u,te[2]],te,.78),H(F,te,X(U+1,f,-.84),X(U,f,-.84),.32);let E=.9+S()*.45;for(let[L,_,I,ve]of[[-.075,.015,.88,.38],[.015,.165,.92,E],[.165,.22,.94,1.54]])H(X(U,f+L,I),X(U,f+_,I),X(U+1,f+_,I),X(U+1,f+L,I),ve)}P(ee,u-.55,a+.935,.24,.56,.15,1.47),P(ee,u-.31,a+1.01,.32,.15,.09,1.21);for(let U of[-1,1]){let F=ee+U*(f-.25);P(F,m+.28,a+.86,.128,u-m-.28,.16,1.23)}}let x=n+r*v/2,c=r*v+h;P(x,u,a,c,.16,2.12,1.32),P(x,u+.16,a,c,.24,1.8,.48),P(x,u+.4,a,c,.09,2,1.4);for(let p=0;p<r*v;p+=.46)P(n+p,u+.49,a+.77,.15,.28,.17,.9);P(x,u+.77,a+.77,c,.085,.22,1.16)}function re(n,a,r,f){P(n,-2,a-2.5,r,f+2,5,.9);let m=f+.64*r;H([n-r/2,f,a],[n+r/2,f,a],[n+.001,m,a],[n-.001,m,a],1);for(let u of[-1,1]){let x=n+u*(r*.5+.19),c=[x,f-.12,a+.18],p=[n,m+.2,a+.18];H(u>0?c:p,u>0?p:c,u>0?[n,m+.2,a-5]:[x,f-.12,a-5],u>0?[x,f-.12,a-5]:[n,m+.2,a-5],.8,1),H([Math.min(n,x),u>0?m:f-.25,a+.2],[Math.max(n,x),u>0?f-.25:m,a+.2],u>0?c:p,u>0?p:c,1.38);let A=n+u*(r/2-.12);P(A,-1,a,.46,f+1.7,.82,1.18),N(A,a,f+.7,2.15,.32)}for(let u of[-1,1]){let x=(c,p)=>[n+u*c*r,f+.64*r-1.28*c*r+p,a+.18];for(let[c,p]of[[-.44,.11],[-.22,.085]]){let A=u>0?0:.51,ee=.51-A;H(x(A,c),x(ee,c),x(ee,c+p),x(A,c+p),1.65)}for(let c=1;c<5;c++){let p=n+u*r*c*.072,A=r*(.31-c*.065);G(q(p,a+.06),f+r*.19,r*.039,A,0)}for(let c of[.32,.44]){let p=n+u*r*c;P(p,0,a+.07,.135,f+.19,.25,1.36),P(p,f+.19,a+.07,.21,.16,.32,1.64),N(p,a+.07,f+.35,.88,.13)}}let h=r*.223,v=f-.44;for(let u=0;u<40;u++){let x=(c,p)=>[n+p*h*Math.cos(c*D/40),v+p*h*Math.sin(c*D/40),a+.09];for(let[c,p,A]of[[.95,1.02,.42],[1.02,1.13,1.39],[1.13,1.17,.6]])H(x(u,c),x(u,p),x(u+1,p),x(u+1,c),A+.16*S())}H([n-h,v-h,a+.04],[n+h,v-h,a+.04],[n+h,v+h,a+.04],[n-h,v+h,a+.04],1,7);for(let u=-2;u<=2;u++)G(q(n+u*r*.122,a+.05),f-r*.89,r*.079,r*.51,S()*.65+.23);P(n,f-r*.92,a,r,.12,.46,1.47),N(n,a,m,.99,.12)}j(-39.9,-64,10,3.32,2.45,1.34),j(7.15,-38,4,2.04,1.53,.89),j(-26,-43,3,1.93,1.87,.86),P(-16,0,-65,16,7.4,9,.65),re(-15.5,-54,5.35,9.66),re(-22.4,-60,3.7,7.36),re(29,-65,4.4,7.4);for(let n of[[-16.2,-66,1.64,12.55,5.54,!0],[-19.1,-64,1.23,11.35,3.63],[-12.8,-64,.86,10.87,4.55],[-24,-63,1.19,9.28,3.56,!0],[-8.86,-58,1.29,8.61,2.94],[-10.7,-62,.78,9.75,3.43],[-19.3,-56,1.32,9.24,3.41],[-11.6,-55,1.06,8.38,0],[-7.05,-61,.81,7.94,1.91],[25,-69,1.16,7.37,0],[30.85,-70,1.32,8.89,3.45],[34,-72,1.45,9.85,4.15,!0],[7.15,-38,1.31,5.56,0],[17.09,-38,.93,5.74,2.14],[-11.84,-43,1.34,6.11,0],[-21.28,-43,1.28,6.57,2.44]])O(...n);function C(n,a,r,f){let m=[[],[],[]],h=f<.65?6:10;for(let v=0;v<h;v++){let u=D*v/h,x=Math.sin(u)*f,c=Math.cos(u)*f,p=.43+.53*S();m[0].push([n+x*1.18,-.96,a+c*1.18]),m[1].push([n+x*p,r*(.23+S()*.68),a+c*p]),m[2].push([n+x*p*.49-.14*f,r*(.68+.36*S()),a+c*p*.49])}for(let v=0;v<h;v++){let u=(v+1)%h;for(let x=0;x<2;x++){let c=m[x],p=m[x+1];H(c[v],c[u],p[u],p[v],.46+S()*.38,6)}H(m[2][v],m[2][u],[n,r,a],[n,r,a],.9,6)}}function Q(n,a,r,f){let m=(S()-.5)*.17;for(let h=0;h<10;h++){let v=h*.087,u=(.14+S()*.13)*(1-v)*f,x=n+m*f*v,c=r+v*f,p=.31*f*(1-.53*v);H([x-u,c,a],[x+u,c+.03*f,a],[x+.08*u,c+p,a],[x-.08*u,c+p,a],.29+S()*.47,5)}}for(let n of[-1,1])for(let a=0;a<3;a++)for(let r=0;r<24;r++){let f=r/23,m=n*(4.6+a*2.3+f*(12+a*6)),h=-19-a*13-S()*4,v=.26+f**.83*(2.68+a*2.32)*(.67+S()*.47);if(C(m,h,v,.82+S()*1.42),r>3)for(let u=0;u<3;u++)Q(m+S()-.5,h,v*.73,.65+S()*2.6)}for(let n of[-1,1])for(let a=0;a<60;a++){let r=n*(3.4+S()*11.5),f=-15-S()*6,m=.12+.53*S();C(r,f,m*.84,m),a%3===0&&Q(r,f,.02,m*2.4)}let z=n=>n+Math.sign(n)*Math.pow(Math.max(0,Math.abs(n)-12)/36,2)*72,W=new Float64Array(9409*4);for(let n=0;n<9409;n++){let a=z(n%97-48),r=z(Math.floor(n/97)-48),f=Math.hypot(a,(r+2)*1.15),m=Ge(9,24,f),h=(Pe(a*.045,r*.045)-.5)*2.4*m;h+=(Pe(a*.5,r*.5)-.5)*.07,h+=Ge(30,110,f)*Pe(a*.02+7,r*.02)*9;let v=Pe(a*.3+11,r*.3);W.set([a,h,r,Ge(.35,.75,v)*.8],n*4)}return{vertices:new Float32Array(i),attributes:new Float32Array(t),faces:new Uint32Array(e),ground:W}}function bo(i,e,t,{vertices:s,attributes:l,faces:o}){let d=new we;d.setAttribute("position",new fe(s,3)),d.setAttribute("detail",new fe(l,4)),d.setIndex(new fe(o,1)),d.computeVertexNormals();let b=new $({uniforms:{uFog:{value:i.fog},uRim:{value:i.rim},uDay:e,uTime:t},vertexShader:`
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
      }`}),g=new ce(d,b);return g.name="Citadel",g}var $e={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var se=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Wo=new $t(-1,1,1,-1,0,1),vt=class extends we{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}},Vo=new vt,pe=class{constructor(e){this._mesh=new ce(Vo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Wo)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Re=class extends se{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ee.clone(e.uniforms),this.material=new $({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new pe(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Fe=class extends se{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){let l=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let d,b;this.inverse?(d=0,b=1):(d=1,b=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),o.buffers.stencil.setFunc(l.ALWAYS,d,4294967295),o.buffers.stencil.setClear(b),o.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(l.EQUAL,1,4294967295),o.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),o.buffers.stencil.setLocked(!0)}},Xe=class extends se{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ze=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let s=e.getSize(new ie);this._width=s.width,this._height=s.height,t=new ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xe}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Re($e),this.copyPass.material.blending=Ve,this.clock=new uo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),s=!1;for(let l=0,o=this.passes.length;l<o;l++){let d=this.passes[l];if(d.enabled!==!1){if(d.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),d.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),d.needsSwap){if(s){let b=this.renderer.getContext(),g=this.renderer.state.buffers.stencil;g.setFunc(b.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),g.setFunc(b.EQUAL,1,4294967295)}this.swapBuffers()}Fe!==void 0&&(d instanceof Fe?s=!0:d instanceof Xe&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(s,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ke=class extends se{constructor(e,t,s=null,l=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new T}render(e,t,s){let l=e.autoClear;e.autoClear=!1;let o,d;this.overrideMaterial!==null&&(d=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=d),e.autoClear=l}};var Eo={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new T(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _e=class i extends se{constructor(e,t,s,l){super(),this.strength=t!==void 0?t:1,this.radius=s,this.threshold=l,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new T(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);this.renderTargetBright=new ge(o,d,{type:xe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let D=0;D<this.nMips;D++){let M=new ge(o,d,{type:xe});M.texture.name="UnrealBloomPass.h"+D,M.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(M);let S=new ge(o,d,{type:xe});S.texture.name="UnrealBloomPass.v"+D,S.texture.generateMipmaps=!1,this.renderTargetsVertical.push(S),o=Math.round(o/2),d=Math.round(d/2)}let b=Eo;this.highPassUniforms=Ee.clone(b.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $({uniforms:this.highPassUniforms,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader}),this.separableBlurMaterials=[];let g=[3,5,7,9,11];o=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);for(let D=0;D<this.nMips;D++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(g[D])),this.separableBlurMaterials[D].uniforms.invSize.value=new ie(1/o,1/d),o=Math.round(o/2),d=Math.round(d/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let w=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=w,this.bloomTintColors=[new me(1,1,1),new me(1,1,1),new me(1,1,1),new me(1,1,1),new me(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let V=$e;this.copyUniforms=Ee.clone(V.uniforms),this.blendMaterial=new $({uniforms:this.copyUniforms,vertexShader:V.vertexShader,fragmentShader:V.fragmentShader,blending:ye,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new T,this.oldClearAlpha=1,this.basic=new Me,this.fsQuad=new pe(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),l=Math.round(t/2);this.renderTargetBright.setSize(s,l);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(s,l),this.renderTargetsVertical[o].setSize(s,l),this.separableBlurMaterials[o].uniforms.invSize.value=new ie(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(e,t,s,l,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let d=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let b=this.renderTargetBright;for(let g=0;g<this.nMips;g++)this.fsQuad.material=this.separableBlurMaterials[g],this.separableBlurMaterials[g].uniforms.colorTexture.value=b.texture,this.separableBlurMaterials[g].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[g]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[g].uniforms.colorTexture.value=this.renderTargetsHorizontal[g].texture,this.separableBlurMaterials[g].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[g]),e.clear(),this.fsQuad.render(e),b=this.renderTargetsVertical[g];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=d}getSeperableBlurMaterial(e){let t=[];for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new $({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new $({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};_e.BlurDirectionX=new ie(1,0);_e.BlurDirectionY=new ie(0,1);var yo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Je=class extends se{constructor(){super();let e=yo;this.uniforms=Ee.clone(e.uniforms),this.material=new io({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new pe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===Vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===It?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===je?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ot&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Co={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};var et=class extends se{constructor(e,t,s){super(),this.scene=e,this.camera=t;let l=s.focus!==void 0?s.focus:1,o=s.aperture!==void 0?s.aperture:.025,d=s.maxblur!==void 0?s.maxblur:1;this.renderTargetDepth=new ge(1,1,{minFilter:lt,magFilter:lt,type:xe}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Kt,this.materialDepth.depthPacking=Wt,this.materialDepth.blending=Ve;let b=Co,g=Ee.clone(b.uniforms);g.tDepth.value=this.renderTargetDepth.texture,g.focus.value=l,g.aspect.value=t.aspect,g.aperture.value=o,g.maxblur.value=d,g.nearClip.value=t.near,g.farClip.value=t.far,this.materialBokeh=new $({defines:Object.assign({},b.defines),uniforms:g,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader}),this.uniforms=g,this.fsQuad=new pe(this.materialBokeh),this._oldClearColor=new T}render(e,t,s){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let l=e.getClearAlpha(),o=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=s.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(l),e.autoClear=o}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};var Mo=new me(.3,.15,-1).normalize(),Le=Mo.clone(),tt={value:0},Ro={value:1},xt={value:0},k={zenith:new T(197903),horizon:new T(1647948),moonGlow:new T(9414896),fog:new T(1977172),haze:new T(3622260),ground:new T(.085,.09,.115),groundLight:new T(.17,.175,.21),mist:new T(9019338),disc:new T(1,.99,.95),rim:new T(10270975).multiplyScalar(.8),band:new T(0)},wt={band:new T(0),zenith:new T(2045012),horizon:new T(8689062),moonGlow:new T(16764822),haze:new T(6253176),mist:new T(10331826),disc:new T(2.6,2.15,1.5),rim:new T(14268815).multiplyScalar(.5),ridgeNear:new T(5200230),ridgeFar:new T(6252917),key:new T(16770244),fill:new T(11845844),hemiSky:new T(9016744),hemiGround:new T(2565151)},jo={band:new T(13662286),zenith:new T(1711410),horizon:new T(9524054),moonGlow:new T(16752736),fog:new T(8673125),haze:new T(5523030),mist:new T(9863306),disc:new T(1.3,.85,.55),rim:new T(16751196).multiplyScalar(.9),ridgeNear:new T(3813956),ridgeFar:new T(5390415),key:new T(16751194),fill:new T(11049144),hemiSky:new T(6182e3),hemiGround:new T(1380366)};wt.fog=wt.horizon.clone().multiplyScalar(1.35);var Et=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function Ao(){return new $({side:Ft,depthWrite:!1,fog:!1,uniforms:{uMoon:{value:Le},uDay:tt,uScale:Ro,uTime:xt,uZenith:{value:k.zenith},uHorizon:{value:k.horizon},uGlow:{value:k.moonGlow},uDisc:{value:k.disc},uBand:{value:k.band}},vertexShader:`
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
      }`})}function qo(i=5200){let e=new Float32Array(i*3),t=new Float32Array(i),s=new Float32Array(i);for(let d=0;d<i;d++){let b=Math.random(),g=Math.random()*.85+.1,w=b*Math.PI*2,V=g,D=Math.sqrt(1-V*V);e.set([Math.cos(w)*D*180,V*180,Math.sin(w)*D*180],d*3),t[d]=Math.pow(Math.random(),6)*3+1.1,s[d]=Math.random()*100}let l=new we;l.setAttribute("position",new fe(e,3)),l.setAttribute("aSize",new fe(t,1)),l.setAttribute("aPhase",new fe(s,1));let o=new $({transparent:!0,depthWrite:!1,fog:!1,blending:ye,uniforms:{uTime:{value:0},uPR:{value:1},uMoon:{value:Le},uDay:tt},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), vA * smoothstep(0.5, 0.0, r)); }`});return new Qe(l,o)}var Qo=`
  uniform vec3 uHaze; uniform float uHazeA, uHazeT;
  void applyHaze(inout vec3 col, vec3 w){
    float h = exp(-max(w.y, 0.0) * 0.42) * smoothstep(12.0, 34.0, length(w.xz - cameraPosition.xz));
    h *= 0.55 + 0.6 * fbm(w.xz * 0.045 + 2.0 + vec2(uHazeT * 0.02, uHazeT * 0.004));
    float bank = vn(vec2(w.x * 0.035 + uHazeT * 0.03, w.z * 0.16 + 4.0));
    h *= 0.7 + 0.6 * smoothstep(0.35, 0.8, bank) * exp(-max(w.y, 0.0) * 0.25);
    col = mix(col, uHaze, clamp(h * uHazeA, 0.0, 1.0));
  }
`,Tt={uHaze:{value:k.haze},uHazeA:{value:.85},uHazeT:{value:0}},Yo=typeof createImageBitmap<"u"&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent);function $o(i,e,t){let s=new Qt;return s.userData.loaded=new Promise(l=>{let o=d=>{s.image=d,s.needsUpdate=!0,l()};Yo?(s.flipY=!1,fetch(i).then(d=>d.ok?d.blob():Promise.reject(d.status)).then(d=>createImageBitmap(d,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(o,l)):new no().load(i,o,void 0,l)}),s.wrapS=s.wrapT=nt,s.anisotropy=t,e&&(s.colorSpace=ct),s}var Xo=`
  vec3 groundShade(vec2 p){
    float n = fbm(vec2(p.x * 0.3 + 11.0, p.y * 0.3));
    return mix(uGShadeA, uGShadeB, smoothstep(0.35, 0.75, n) * 0.8);
  }
`,Zo=`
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
`,ze={at:new me,color:new T,amount:{value:0},reach:{value:1}};function Do(i,e,t){i.onBeforeCompile=s=>{Object.assign(s.uniforms,e,Tt),t&&(s.defines={...s.defines,GROUND_IMPACT:""}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGDiff, uGNor, uGArm;
        uniform vec3 uGShadeA, uGShadeB;
        uniform float uGNs, uEarthL, uGMapIn;
        varying vec3 vGW;
        ${Et}
        ${Xo}
        ${Qo}
        ${Zo}`).replace("#include <fog_fragment>",`gl_FragColor.rgb += crackGlow(vGW.xz);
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
        }`)},i.customProgramCacheKey=()=>t?"ground-impact":"ground"}var Ko="assets/textures/brown_mud_rocks_01/",Jo={uGDiff:["diff",!0],uGNor:["nor_gl",!1],uGArm:["arm",!1]},er={256:"webp",512:"webp","1k":"jpg","2k":"jpg"};function tr(i,e){return Object.fromEntries(Object.entries(Jo).map(([t,[s,l]])=>[t,$o(`${Ko}${s}_${i}.${er[i]}`,l,e)]))}function or(){let i=(e,t,s,l)=>{let o=new to(new Uint8Array([e,t,s,255]),1,1);return o.wrapS=o.wrapT=nt,l&&(o.colorSpace=ct),o.needsUpdate=!0,o};return{uGDiff:{value:i(128,128,128,!0)},uGNor:{value:i(128,128,255,!1)},uGArm:{value:i(255,255,0,!1)},uGMapIn:{value:0},uGShadeA:{value:k.ground},uGShadeB:{value:k.groundLight},uGNs:{value:1.15},uEarthL:{value:(.0423+.0335+.0222)/3},uCrackAt:{value:ze.at},uCrackCol:{value:ze.color},uCrackA:ze.amount,uCrackR:ze.reach}}function rr(i,e){let t=new He(96,96,96,96);t.rotateX(-Math.PI/2);let s=t.attributes.position,l=new Float32Array(s.count*3),o=new T;for(let g=0;g<s.count;g++){let w=g*4;s.setXYZ(g,e[w],e[w+1],e[w+2]),o.copy(k.ground).lerp(k.groundLight,e[w+3]).toArray(l,g*3)}t.setAttribute("color",new fe(l,3)),t.computeVertexNormals();let d=new so({vertexColors:!0,roughness:1,metalness:0,side:We});Do(d,i,!1);let b=new ce(t,d);return b.receiveShadow=!0,b}function ar(i,e){i.name!=="impact_earth"||i.userData.grounded||(i.userData.grounded=!0,i.vertexColors=!0,i.roughness=1,Do(i,e,!0),i.needsUpdate=!0)}function ir(){let i=new Ce;return[{z:-95,base:0,amp:12,f:.02,seed:5,color:1055293},{z:-150,base:4,amp:22,f:.012,seed:9,color:1253190}].reverse().forEach(t=>{let s=new ft;s.moveTo(-320,-20);for(let o=-320;o<=320;o+=4)s.lineTo(o,t.base+Pe(o*t.f+t.seed,t.seed)*t.amp);s.lineTo(320,-20);let l=new ce(new dt(s),new Me({color:t.color,fog:!1}));l.userData.near=t.z===-95,l.position.z=t.z,i.add(l)}),i}var Ho=Array.from({length:7},()=>new qe(0,0,0,0));function So(i,e,t,s){let l=new $({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uColor:{value:k.mist},uAlpha:{value:t},uSpeed:{value:s},uScale:{value:e},uHoles:{value:Ho}},vertexShader:`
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
      }`}),o=new ce(new He(70,50),l);return o.rotation.x=-Math.PI/2,o.position.set(0,i,-6),o.renderOrder=2,o}function sr(i=360){let e=new Float32Array(i*3),t=new Float32Array(i);for(let o=0;o<i;o++)e.set([(Math.random()-.5)*22,Math.random()*3.2+.2,Math.random()*-12+3],o*3),t[o]=Math.random()*100;let s=new we;s.setAttribute("position",new fe(e,3)),s.setAttribute("aSeed",new fe(t,1));let l=new $({transparent:!0,depthWrite:!1,blending:ye,uniforms:{uTime:{value:0},uPR:{value:1},uAlpha:{value:1},uBeacon:{value:new qe(0,0,0,0)},uTint:{value:new T}},vertexShader:`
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
        gl_FragColor = vec4(colour, vA * pow(1.0 - r * 2.0, 2.0)); }`});return new Qe(s,l)}function nr(i=44){let e=new Float32Array(i*3),t=new Float32Array(i);for(let o=0;o<i;o++)e.set([(Math.random()-.5)*24,Math.random()*3+.15,Math.random()*-13+4],o*3),t[o]=Math.random()*100;let s=new we;s.setAttribute("position",new fe(e,3)),s.setAttribute("aSeed",new fe(t,1));let l=new $({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:0},uPR:{value:1},uColor:{value:new T}},vertexShader:`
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
        gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.15, r) * 0.7); }`});return new Qe(s,l)}function lr(i=3){let e=new ft;e.moveTo(0,-.05),e.quadraticCurveTo(.032,-.01,0,.05),e.quadraticCurveTo(-.032,-.01,0,-.05);let t=new dt(e,4),s=new co().copy(t);s.instanceCount=i,s.setAttribute("aSeed",new oo(new Float32Array(Array.from({length:i},(d,b)=>b*.37+Math.random()*.2)),1));let l=new $({side:We,uniforms:{uTime:{value:0},uWind:{value:0},uColor:{value:new T}},vertexShader:`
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
      void main(){ gl_FragColor = vec4(uColor * vShade, 1.0); }`}),o=new ce(s,l);return o.frustumCulled=!1,o}var gt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",bt=class extends se{constructor(){super(),this.needsSwap=!1,this.enabled=!1;let e={type:xe,depthBuffer:!1};this.rtA=new ge(1,1,e),this.rtB=new ge(1,1,e),this.light=new ie(.5,.5),this.aspect=1,this.mask=new $({uniforms:{tColor:{value:null},tDepth:{value:null},uLight:{value:this.light},uAspect:{value:1},uFloor:{value:new T}},vertexShader:gt,fragmentShader:`
        uniform sampler2D tColor, tDepth; uniform vec2 uLight; uniform float uAspect; uniform vec3 uFloor; varying vec2 vUv;
        void main(){
          float sky = step(0.99999, texture2D(tDepth, vUv).x);
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float near = exp(-dot(d, d) * 14.0);
          vec3 c = texture2D(tColor, vUv).rgb;
          // only what outshines the plain sky: the disc and its halo
          c = max(min(c, vec3(3.0)) - uFloor, 0.0);
          gl_FragColor = vec4(c * sky * near, 1.0);
        }`,depthTest:!1,depthWrite:!1});let t=s=>new $({uniforms:{tIn:{value:null},uLight:{value:this.light},uStep:{value:s}},vertexShader:gt,fragmentShader:`
        uniform sampler2D tIn; uniform vec2 uLight; uniform float uStep; varying vec2 vUv;
        void main(){
          vec2 dv = (uLight - vUv) * uStep;
          float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec2 uv = vUv + dv * j;
          vec3 acc = vec3(0.0); float w = 1.0, sum = 0.0;
          for (int i = 0; i < 16; i++) { acc += texture2D(tIn, uv).rgb * w; sum += w; w *= 0.93; uv += dv; }
          gl_FragColor = vec4(acc / sum, 1.0);
        }`,depthTest:!1,depthWrite:!1});this.blurA=t(.045),this.blurB=t(.012),this.add=new $({uniforms:{tIn:{value:null},uTint:{value:new T},uStrength:{value:0},uLight:{value:this.light},uAspect:this.mask.uniforms.uAspect},vertexShader:gt,fragmentShader:`
        uniform sampler2D tIn; uniform vec3 uTint; uniform float uStrength, uAspect; uniform vec2 uLight; varying vec2 vUv;
        void main(){
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float r = length(d);
          // kept off the disc itself, so the moon stays crisp and the shafts start beside it
          gl_FragColor = vec4(texture2D(tIn, vUv).rgb * uTint * uStrength * exp(-r * 1.6) * mix(0.18, 1.0, smoothstep(0.03, 0.16, r)), 1.0);
        }`,blending:ye,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new pe(this.mask)}setSize(e,t){this.rtA.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.rtB.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.mask.uniforms.uAspect.value=e/Math.max(t,1)}render(e,t,s){let l=this.quad;this.mask.uniforms.tColor.value=s.texture,this.mask.uniforms.tDepth.value=s.depthTexture,l.material=this.mask,e.setRenderTarget(this.rtA),l.render(e),this.blurA.uniforms.tIn.value=this.rtA.texture,l.material=this.blurA,e.setRenderTarget(this.rtB),l.render(e),this.blurB.uniforms.tIn.value=this.rtB.texture,l.material=this.blurB,e.setRenderTarget(this.rtA),l.render(e),this.add.uniforms.tIn.value=this.rtA.texture,l.material=this.add;let o=e.autoClear;e.autoClear=!1,e.setRenderTarget(s),l.render(e),e.autoClear=o}};function cr(i){let e=new ut;e.add(new ce(new ht(50,48,24),Ao()));let t=(o,d,b,g,w)=>{let V=new ce(new He(o,d),new Me({color:new T(13162239).multiplyScalar(b),side:We}));V.position.set(...g),V.lookAt(...w),e.add(V)};t(30,6,1.4,[0,18,14],[0,0,0]),t(26,7,.9,[0,3,30],[0,1.5,0]),t(4,26,2.2,[-20,6,-16],[0,2,0]),t(4,20,.7,[22,5,6],[0,2,0]);let s=new Xt(i),l=s.fromScene(e,.02,.1,100).texture;return s.dispose(),l}var ur={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new ie(1,1)},uGrade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`},fr={uniforms:{tDiffuse:{value:null},uRes:{value:new ie(1,1)},uStrata:{value:new qe(0,0,1,0)},uCamY:{value:0},uFlare:{value:new me(.5,.5,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Po(i,{lite:e,maxPR:t,reducedMotion:s,landscape:l}){let o=new Jt({canvas:i,antialias:!1,powerPreference:"high-performance"}),d=t;o.setPixelRatio(d),o.toneMapping=je,o.toneMappingExposure=1.05,o.shadowMap.enabled=!0,o.shadowMap.type=Gt;let b=new ut;b.fog=new eo(k.fog,.022),b.environment=cr(o),b.environmentIntensity=1.35;let g=new Yt(30,1,.1,400),w=new ce(new ht(300,64,32),Ao());w.renderOrder=-2;let V=qo();V.renderOrder=-1;let D=new Ce;D.add(w,V);let M=Math.min(8,o.capabilities.getMaxAnisotropy()),S=or(),H=0,q=new Ce,K=new Ce;K.visible=!1;let P=new Ce,oe=bo(k,tt,xt,l);P.add(oe),q.add(P);let N=ir();q.add(N,rr(S,l.ground)),b.add(D,q,K);let J=So(.14,.18,.16,.05),G=So(.7,.1,.06,.03),O=sr(),j=nr(520),re=lr();q.add(J,G,O,j,re);let C=new mt(12374271,2.6);C.position.copy(Mo).multiplyScalar(30).setY(16),C.castShadow=!0;let Q=e?1024:2048;C.shadow.mapSize.set(Q,Q),Object.assign(C.shadow.camera,{left:-12,right:12,top:10,bottom:-6,near:1,far:70}),C.shadow.bias=-4e-4,C.shadow.normalBias=.02;let z=new mt(10334440,1.25);z.position.set(3,4,9);let W=new lo(2899322,329228,.5);q.add(C,z,W),b.add(C.target);let n=new Ze(o);for(let y of[n.renderTarget1,n.renderTarget2])y.depthTexture=new Zt(1,1);n.addPass(new Ke(b,g));let a=new bt;n.addPass(a);let r=new et(b,g,{focus:4,aperture:0,maxblur:.006});r.materialDepth.name="dof-depth",r.enabled=!1,n.addPass(r);let f=new _e(new ie(1,1),.5,.55,.88);n.addPass(f),n.addPass(new Je);let m=new Re(fr);m.enabled=!1,n.addPass(m);let h=new Re(ur);n.addPass(h);function v(){let y=window.innerWidth,R=window.innerHeight;o.setSize(y,R,!1),n.setSize(y,R);let Z=o.getPixelRatio()*(e?.42:.6);f.setSize(Math.round(y*Z),Math.round(R*Z)),f.resolution.set(y,R),g.aspect=y/R;let ae=g.aspect<.9;P.position.set(ae?9:0,0,ae?-16:0),g.updateProjectionMatrix();let Y=o.getPixelRatio();h.uniforms.uRes.value.set(y*Y,R*Y),m.uniforms.uRes.value.set(y*Y,R*Y),V.material.uniforms.uPR.value=Y,O.material.uniforms.uPR.value=Y*(R/900),j.material.uniforms.uPR.value=Y*(R/900)}v();let u=new me,x=new me,c=0,p=0,A=0;function ee(y){let R=Math.min(Math.max(y-p,0),.1);p=y;let Z=ue.quality?.fx!==!1,ae=ue.windPhase?.()??y*.07,Y=.5+.5*Math.sin(ae*Math.PI*2);c+=R*(.35+.9*Y),Tt.uHazeT.value=y,j.visible=re.visible=Z,j.material.uniforms.uTime.value=re.material.uniforms.uTime.value=y,j.material.uniforms.uWind.value=re.material.uniforms.uWind.value=c;let ne=0;if(Z&&!le&&te>0&&(g.getWorldDirection(x),x.dot(Le)>.2)){u.copy(Le).multiplyScalar(100).add(g.position).project(g);let Se=Math.max(Math.abs(u.x),Math.abs(u.y));ne=te*Ge(1.5,.95,Se),a.light.set(u.x*.5+.5,u.y*.5+.5)}a.enabled=ne>.002,a.add.uniforms.uStrength.value=ne,D.position.copy(g.position),xt.value=y,V.material.uniforms.uTime.value=y,A+=R*de*(3.5+2*Y),J.material.uniforms.uTime.value=y+A,G.material.uniforms.uTime.value=y+A,j.material.uniforms.uWind.value+=A*.54,H&&S.uGMapIn.value<1&&(S.uGMapIn.value=Math.min(1,S.uGMapIn.value+R/1.2)),O.material.uniforms.uTime.value=y,h.uniforms.uTime.value=y,ue.weather?.(y)}function X(y,R){r.enabled=R>.01,r.uniforms.focus.value=y,r.uniforms.aperture.value=R*.0035}let U={zenith:k.zenith.clone(),horizon:k.horizon.clone(),moonGlow:k.moonGlow.clone(),fog:k.fog.clone(),haze:k.haze.clone(),mist:k.mist.clone(),disc:k.disc.clone(),rim:k.rim.clone(),band:k.band.clone(),ridgeNear:new T(1055293),ridgeFar:new T(1253190),key:C.color.clone(),fill:z.color.clone(),hemiSky:W.color.clone(),hemiGround:W.groundColor.clone()},F={key:[C.intensity,4.2,3.4],keyY:[16,24,6],elev:[.15,.17,.11],fill:[z.intensity,1.3,1],hemi:[W.intensity,1.25,.8],density:[b.fog.density,.0145,.02],hazeA:[.85,.5,.8],exposure:[o.toneMappingExposure,.86,.98],bloom:[f.strength,.3,.38],env:[b.environmentIntensity,1.1,1],motes:[1,.25,.6],shafts:[.85,.5,.7]},te=0,E={night:new T(.32,.36,.46),day:new T(.42,.4,.38)},L={night:new T(.035,.032,.035),day:new T(.16,.11,.07)},_=new T(722950),I=0,ve=0,de=0,le=!1,ke=new T(15316600),Ae=(y,R)=>{y.copy(U[R]).lerp(wt[R],I).lerp(jo[R],ve)},he=y=>{let[R,Z,ae]=F[y],Y=R+(Z-R)*I;return Y+(ae-Y)*ve},Lo=N.children.map(y=>[y.material,y.userData.near?"ridgeNear":"ridgeFar"]);function Ct(){tt.value=I;for(let R of["zenith","horizon","moonGlow","fog","haze","mist","disc","rim","band"])Ae(k[R],R);for(let[R,Z]of Lo)Ae(R.color,Z),R.color.lerp(k.fog,.48);Ae(C.color,"key"),Ae(z.color,"fill"),Ae(W.color,"hemiSky"),Ae(W.groundColor,"hemiGround");let y=g.aspect<.9;Ro.value=y?.55:1,Le.set(y?.174*g.aspect:Math.min(.297,g.aspect*.193),he("elev")+(y?-.023:.012),-1).normalize(),C.position.set(.3,0,-1).normalize().multiplyScalar(30).setY(he("keyY")),Tt.uHazeA.value=he("hazeA"),O.material.uniforms.uAlpha.value=he("motes"),te=he("shafts")*(y?.26:.7),a.add.uniforms.uTint.value.copy(k.moonGlow).lerp(k.disc,.5),a.mask.uniforms.uFloor.value.copy(k.horizon).multiplyScalar(1.6),j.material.uniforms.uColor.value.copy(E.night).lerp(E.day,I),k.mist.lerp(ke,.86*de),k.haze.lerp(ke,.48*de),k.horizon.lerp(ke,.39*de),k.fog.lerp(ke,.36*de),J.material.uniforms.uAlpha.value=.16+de*.26,G.material.uniforms.uAlpha.value=.06+de*.15,j.material.uniforms.uColor.value.lerp(ke,de),j.geometry.setDrawRange(0,44+Math.round(476*de)),re.material.uniforms.uColor.value.copy(L.night).lerp(L.day,I),h.uniforms.uGrade.value=le?0:1,f.strength=le?F.bloom[0]:he("bloom"),b.environmentIntensity=le?F.env[0]:he("env"),o.toneMappingExposure=le?F.exposure[0]:he("exposure"),C.intensity=le?0:he("key"),z.intensity=le?0:he("fill"),W.intensity=le?0:he("hemi"),b.fog.color.copy(le?_:k.fog),b.fog.density=le?.06:he("density")}function Io(y,R,Z=0){de=Z,I=Math.min(1,Math.max(0,y)),ve=R??Math.pow(Math.sin(Math.PI*I),1.5)*.85,Ct()}function rt(y){D.visible=q.visible=!y,K.visible=y,C.shadow.autoUpdate=!y,le=y,ue.shadowHold=1,Ct()}function No(y=!1){let R=o.getRenderTarget(),Z=le,ae=ue.shadowHold,Y=[n.readBuffer,n.writeBuffer,r.renderTargetDepth];for(let B of Y)B.scissor.set(0,0,4,4),B.scissorTest=!0;let ne=[],Se=[],at=new Set;b.traverse(B=>{(B.isMesh||B.isPoints||B.isSprite)&&B.frustumCulled&&(B.frustumCulled=!1,ne.push(B)),B.userData.landing&&!B.visible&&(B.visible=!0,Se.push(B));for(let Ie of[].concat(B.material||[]))Ie.userData.baseOpacity!==void 0&&at.add(Ie)});let St=()=>at.forEach(B=>{B.transparent=!B.transparent,B.needsUpdate=!0}),Mt=[];b.traverse(B=>{B.isLight&&B.castShadow&&(Mt.push([B,B.shadow.autoUpdate]),B.shadow.autoUpdate=!0)});try{y!==le&&rt(y),o.setRenderTarget(n.readBuffer),o.shadowMap.needsUpdate=!1,o.render(b,g),o.shadowMap.needsUpdate=!0,o.render(b,g),y||r.render(o,n.writeBuffer,n.readBuffer),m.render(o,n.writeBuffer,n.readBuffer),!y&&at.size&&(St(),o.setRenderTarget(n.readBuffer),o.render(b,g),r.render(o,n.writeBuffer,n.readBuffer),St())}finally{for(let B of Y)B.scissorTest=!1;Z!==le&&rt(Z),ue.shadowHold=Math.max(ae,1),Mt.forEach(([B,Ie])=>{B.shadow.autoUpdate=Ie}),ne.forEach(B=>{B.frustumCulled=!0}),Se.forEach(B=>{B.visible=!1}),o.setRenderTarget(R)}}let ue={parallel:o.extensions.has("KHR_parallel_shader_compile"),lite:e,renderer:o,scene:b,camera:g,composer:n,resize:v,update:ee,setFocus:X,setUnderground:rt,setDaylight:Io,mistHoles:Ho,crack:ze,outdoor:q,underground:K,moon:C,skyColors:k,depthPass:r.materialDepth,rehearse:No,interactionPasses:[r,m],beacon(y,R){let{uBeacon:Z,uTint:ae}=O.material.uniforms,Y=Z.value,ne=y?.root.position,Se=ne&&ne.x===Y.x&&ne.z===Y.z;ne&&!Se&&Y.w<=.5&&(Y.set(ne.x,ne.y,ne.z,Y.w),ae.value.set(y.entry.accent)),Y.w=jt.clamp(Y.w+R*(Se?2.6:-4.5),0,1)},shadowHold:1,quality:{dof:!0,fx:!0},windPhase:null,render:()=>{let y=m.uniforms;m.enabled=y.uStrata.value.w>0||y.uFlare.value.z>0,n.render()},post:m.uniforms,groundImpact:y=>ar(y,S),setShadowDetail(y){let R=y?Q:Q/2;C.shadow.mapSize.x!==R&&(C.shadow.mapSize.set(R,R),C.shadow.map?.dispose(),C.shadow.map=null,ue.shadowHold=0)},async upgradeGround(y){let R=[0,256,512,"1k","2k"];if(!(R.indexOf(y)<=R.indexOf(H)||ue.groundBusy)){ue.groundBusy=!0;try{let Z=tr(y,M);if(await Promise.all(Object.values(Z).map(ae=>ae.userData.loaded)),Object.values(Z).some(ae=>!ae.image))return;await fo(ue,Object.values(Z));for(let[ae,Y]of Object.entries(Z)){let ne=S[ae].value;S[ae].value=Y,ne.dispose()}s&&(S.uGMapIn.value=1),H=y}finally{ue.groundBusy=!1}}},shown:!1,ruins:null};return ue.ruins=Promise.resolve(oe),ue}var _o="kilic-ses",dr="assets/audio/",hr={wind:1,forge:1,hover:4,pull:1,plant:1,descend:1,hammer:4},mr={hover:.16,pull:.55,plant:.8,descend:.6,hammer:.32},pr=.5,vr=.06,gr=.55,ko=.07;function Uo(){let i=null,e=null,t=null,s=0,l=null,o=!1,d=!1;try{d=localStorage.getItem(_o)==="on"}catch{}let b={},g=!1;function w(){if(i)return!0;if(!g)return!1;let C=window.AudioContext||window.webkitAudioContext;return C?(i=new C,e=i.createGain(),e.gain.value=d?1:0,e.connect(i.destination),H(),P(o),d||i.suspend(),S(),!0):!1}let V=!1,D=!1;function M(){V=!0,S()}function S(){if(!d||D||!V||!i)return;D=!0;let C=new Audio().canPlayType('audio/ogg; codecs="opus"')!=="",Q=W=>new Promise((n,a)=>{let r=i.decodeAudioData(W,n,a);r?.catch&&r.catch(a)}),z=(W,n)=>fetch(dr+W+n).then(a=>{if(!a.ok)throw new Error(`${W}${n}: ${a.status}`);return a.arrayBuffer()}).then(Q);for(let[W,n]of Object.entries(hr)){b[W]=[];for(let a=1;a<=n;a++){let r=n>1?W+a:W;(C?z(r,".ogg").catch(()=>z(r,".mp3")):z(r,".mp3")).then(f=>{b[W].push(f),W==="wind"&&q(f,t),W==="forge"&&q(f,l)}).catch(f=>console.warn("audio:",f.message))}}}function H(){t=i.createGain(),t.gain.value=0;let C=i.createGain();C.gain.value=.75;let Q=i.createOscillator();Q.frequency.value=ko;let z=i.createGain();z.gain.value=.25,Q.connect(z).connect(C.gain),t.connect(C).connect(e),Q.start(),s=i.currentTime,l=i.createGain(),l.gain.value=0,l.connect(e)}function q(C,Q){let z=i.createBufferSource();z.buffer=C,z.loop=!0,z.connect(Q),z.start(i.currentTime,Math.random()*C.duration)}function K(C,{gain:Q=mr[C],rate:z=1,delay:W=0}={}){let n=b[C];if(!n?.length)return;let a=i.createBufferSource();a.buffer=n[Math.floor(Math.random()*n.length)],a.playbackRate.value=z*(.96+Math.random()*.08);let r=i.createGain();r.gain.value=Q*(.9+Math.random()*.2),a.connect(r).connect(e),a.start(i.currentTime+W)}function P(C){if(o=C,!i)return;let Q=i.currentTime;t?.gain.setTargetAtTime(C?vr:pr,Q,.6),l?.gain.setTargetAtTime(C?gr:0,Q,.6)}function oe(C){!d||!w()||K("descend",{rate:C?.92:1.06})}function N(){!i||!o||!d||K("hammer")}function J(){!d||!w()||K("hover")}function G(){!d||!w()||K("pull")}function O(){!d||!w()||K("plant")}function j(){d=!d;try{localStorage.setItem(_o,d?"on":"off")}catch{}return w()&&(S(),d&&i.resume(),e.gain.setTargetAtTime(d?1:0,i.currentTime,.05),d||setTimeout(()=>{d||i.suspend()},300)),d}let re=()=>{g=!0,d&&!document.body.classList.contains("is-list")&&w()&&i.state==="suspended"&&i.resume()};return["pointerdown","keydown","touchstart"].forEach(C=>window.addEventListener(C,re,{once:!0,passive:!0})),window.addEventListener("rz:list",()=>i?.suspend()),window.addEventListener("rz:scene",()=>{d&&i?.resume()}),document.addEventListener("visibilitychange",()=>{i&&(document.hidden||document.body.classList.contains("is-list")?i.suspend():d&&i.resume())}),{hover:J,pull:G,plant:O,toggle:j,place:P,descend:oe,hammer:N,preload:M,get enabled(){return d},get wind(){return t},get windPhase(){return t?(i.currentTime-s)*ko:null}}}function Bo(i,e){let t=new Ce;i.outdoor.add(t);let s={transparent:!0,depthWrite:!1,blending:ye},l=document.createElement("canvas");l.width=l.height=1024;let o=l.getContext("2d"),d=new ao(l),b=new ce(new He(50,50),new Me({...s,map:d,fog:!1}));t.add(b);let g=103,w=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;function V(){o.clearRect(0,0,1024,1024);let N=[];function J(G,O,j,re,C){let Q=new Path2D;Q.moveTo(G,O);let z=re;for(;O<j;O+=3+w()*7)w()<.14&&(z=re+w()*10-5),G+=z+w()*12-6,Q.lineTo(G,O),C>1&&w()<.078&&J(G,O,O+(j-O)*(.16+.52*w()),(w()<.5?-1:1)*5,C*.48);N.push([Q,C])}J(560,-10,945,-.45,3.5),o.lineJoin="round";for(let[G,O,j]of[[9,"#415aff24",72],[3,"#729bff74",22],[1,"#efffff",6]]){o.shadowColor="#659aff",o.shadowBlur=j,o.strokeStyle=O;for(let[re,C]of N)o.lineWidth=C*G,o.stroke(re)}d.needsUpdate=!0}let D=[];for(let N=0;N<(i.lite?2400:4300);N++){let J=w()*28-14,G=w()*9,O=6-w()*28;D.push(J,G,O,J,G,O)}let M=new we;M.setAttribute("position",new Ue(D,3));let S=new ro(M,new $({...s,uniforms:{clock:{value:0},light:{value:0}},vertexShader:`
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
      void main() { gl_FragColor = vec4(.42,.65,1.,alpha * (1. + light)); }`}));t.add(S);let H,q,K=2.6,P=!1;i.ruins.then(()=>{P=!0});function oe(N){if(!i.outdoor.visible||!i.shown)return;P&&(H??(H=N));let J=e.matches?.38:N-(H??N)+4,G=Math.floor(J/7.6),O=J%7.6;P&&q!==G&&O<3&&(q=G,V());let j=Math.min(1,O*6)*Math.exp(-Math.max(0,O-.36)*2.1);b.position.set((G%2?1:-1)*Math.min(10,i.camera.aspect*15),21,-124),b.material.opacity=j*(e.matches?.55:1),b.visible=P&&O<3&&j>.004,S.material.uniforms.clock.value=J,S.material.uniforms.light.value=j,i.moon.intensity=K+j*3,i.scene.fog.color.copy(i.skyColors.fog).multiplyScalar(1+j*.54)}return N=>{N&&!t.visible&&(H=q=void 0),i.outdoor.visible&&(K=i.moon.intensity),t.visible=N,i.weather=N?oe:null}}function Go(i){let e=matchMedia("(prefers-reduced-motion: reduce)"),t;function s(){let{hour:l}=go(),o=xo(l),d=Math.pow(Math.sin(o*Math.PI),1.5)*(l<12?.45:.97),b=l<12?o*Math.min(1,(12-l)/2):0;i.setDaylight(o,d,b),o===0&&(t??(t=Bo(i,e))),t?.(o===0)}return document.addEventListener("visibilitychange",()=>{document.hidden||s()}),setInterval(()=>{document.hidden||s()},3e4),s(),s}var Fo="assets/env/forge-fast.glb";async function zo(i){let e=await fetch("assets/env/forge-"+i+".bin?v=1");if(!e.ok)throw new Error("Missing forge "+i);let t=e.body.pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}async function xr(i,e,t){let s=i.slice(0,e);for(let l=0;l<t;l++)s[l]^=i[e+l];try{let l=await zo("detail");if(l.length!==e-t)throw new Error("Incomplete forge detail");for(let o=0;o<l.length;o++)s[t+o]|=l[o];return await Be.parseAsync(s.buffer,"")}catch{let l=await fetch(Fo),o=new Uint8Array(await l.arrayBuffer());if(!l.ok||o.length!==e)throw new Error("Missing forge fallback");return s.set(o.subarray(t),t),Be.parseAsync(s.buffer,"")}}async function yt(){if(window.DecompressionStream)try{let i=window.roomBytes;delete window.roomBytes;let e=i?new Uint8Array(await i):await zo("core"),t=new DataView(e.buffer),s=t.getUint32(8,!0),l=28+t.getUint32(12,!0);if(s+l!==e.length)throw new Error("Incomplete forge core");let o=await Be.parseAsync(e.buffer.slice(0,s),"");return o.details=()=>xr(e,s,l),o}catch{}return Be.loadAsync(Fo)}var Te=document.body,ot=window.matchMedia("(prefers-reduced-motion: reduce)").matches;async function Pa(){let i=document.getElementById("scene"),e=navigator.connection?.saveData===!0||/(^|-)2g$/.test(navigator.connection?.effectiveType)||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,t=Math.min(window.devicePixelRatio,e?1.25:1.75),s=!navigator.connection?.saveData&&!/(^|-)2g$/.test(navigator.connection?.effectiveType),l=!e&&!document.hidden&&!location.hash&&matchMedia("(pointer: fine)").matches,o=l||be()?yt().catch(()=>null):null;if(s){for(let E of At)po(E);await new Promise(E=>setTimeout(E,0))}let d=window.landscapeReady;delete window.landscapeReady;let b=d&&await Promise.race([d,new Promise(E=>setTimeout(E,180))])||wo(),g=performance.now(),w=Po(i,{lite:e,maxPR:t,reducedMotion:ot,landscape:b}),V=Go(w),D=Uo(),M=vo(w,{reducedMotion:ot,audio:D,onOpened:Ut,onClosing:Dt}),S=null;new URLSearchParams(location.search).has("debug")&&(window.__site={field:M,world:w,gsap:De,get forge(){return S}});let H=null;i.addEventListener("pointermove",E=>M.pointerMove(E.clientX,E.clientY)),i.addEventListener("pointerleave",()=>M.pointerLeave());let q=()=>M.hurry();window.addEventListener("keydown",q),i.addEventListener("pointerdown",E=>{q(),H={x:E.clientX,y:E.clientY},M.pointerDown(E.clientX)}),window.addEventListener("pointercancel",()=>{M.pointerUp(),H=null}),window.addEventListener("pointerup",E=>{if(M.pointerUp(),!H||E.target!==i){H=null;return}let L=Math.hypot(E.clientX-H.x,E.clientY-H.y);if(H=null,L>6)return;if(M.state==="forge"&&S){M.pointerMove(E.clientX,E.clientY);let I=S.pick(M.ndc);I>=0&&it(I);return}if(M.state!=="home")return;let _=M.pickAt(E.clientX,E.clientY);_>=0&&it(_)});let K=0;window.addEventListener("wheel",E=>{Te.classList.contains("is-list")||(q(),!(E.target.closest?.(".panel, .sources, .palette")||Math.abs(E.deltaY)<12||performance.now()<K)&&(K=performance.now()+900,st(Math.sign(E.deltaY)),be()&&G()))},{passive:!0});let P=null;i.addEventListener("touchstart",E=>{P=E.touches[0].clientY},{passive:!0}),i.addEventListener("touchend",E=>{if(P===null)return;let L=P-E.changedTouches[0].clientY;P=null,Math.abs(L)>70&&(st(Math.sign(L)),be()&&G())},{passive:!0}),window.addEventListener("resize",()=>{w.resize(),V(),M.relayout()});let oe,N,J=new Promise(E=>{N=E});function G(E=!1){if(E||N(),oe)return;let L=o||yt().catch(()=>null);o=null,oe=import("./forge-RK5X5PIN.js").then(({createForge:_})=>_(w,{audio:D,reducedMotion:ot,roomLoad:L,weaponsWanted:J})).then(_=>{S=_,M.attachForge(_),kt(_)}).catch(_=>{oe=null,console.error("forge failed to load",_),be()&&Oe()})}let O=window.requestIdleCallback||(E=>setTimeout(E,1));window.addEventListener("hashchange",()=>{!Te.classList.contains("is-list")&&be()&&G()}),window.addEventListener("rz:scene",()=>{be()&&G(),w.resize(),V(),M.relayout()}),be()?G():l&&G(!0),Ne(.3),w.upgradeGround(256);let j=M.front,re=new Promise(E=>setTimeout(E,w.parallel?100:350)),C=Promise.all([ho(w,w.scene,{shadows:["depth"]}),mo(w)]).then(()=>Ne(.7));await Promise.all([C,Promise.race([j,re])]),w.shown=!0,Ne(1),Te.classList.remove("is-loading","pre-intro","pre-ui"),_t(M,D);let Q=M.intro((performance.now()-g)/1e3);location.hash.length>1&&M.hurry(),Q.then(()=>Ht()),M.planted.then(()=>D.preload()),Promise.all([M.planted,oe]).then(()=>Rt(w.renderer.getContext())),Promise.all([Q,M.planted,w.ruins]).then(()=>new Promise(E=>O(E,{timeout:1500}))).then(async()=>{document.hidden||Te.classList.contains("is-list")||navigator.connection?.saveData||be()||(await w.upgradeGround(512),!e&&pt()>=3e5&&!Te.classList.contains("is-list")&&await w.upgradeGround("1k"))}).catch(E=>console.error("startup",E)),De.ticker.remove(De.updateRoot);let z=performance.now(),W=0,n=De.ticker.time,a=!1,r=w.renderer;w.quality={dof:!0,fx:!0,shadow:!0},w.windPhase=()=>D.windPhase,r.shadowMap.autoUpdate=!1;let m=window.matchMedia("(pointer: coarse)").matches?Math.min(t,1.25):.75,h=t,v=0,u=0,x=0,c=performance.now()+4e3;function p(E){if(performance.now()<c||(u+=E,v++,v<60))return;let L=x=u/v;v=0,u=0;let _=w.quality,I=()=>{c=performance.now()+1500};if(L>24&&_.fx){_.fx=!1,I();return}if(L>24&&_.dof){_.dof=!1,I();return}if(L>24&&_.shadow){_.shadow=!1,w.setShadowDetail(!1),I();return}if(L<13&&h===t&&!_.shadow){_.shadow=!0,w.setShadowDetail(!0),I();return}if(L<13&&h===t&&!_.dof){_.dof=!0,I();return}if(L<13&&h===t&&!_.fx){_.fx=!0,I();return}let ve=L>24?Math.max(m,h-.25):L<13?Math.min(t,h+.25):h;ve!==h&&(h=ve,r.setPixelRatio(h),w.composer.setPixelRatio?.(h),w.resize(),I())}let A=null;new URLSearchParams(location.search).has("diag")&&(A=document.createElement("pre"),A.style.cssText="position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none",document.body.appendChild(A),setInterval(()=>{let E=w.quality;A.textContent=`pr ${h.toFixed(2)} (dpr ${window.devicePixelRatio}) ${r.domElement.width}x${r.domElement.height}
fx ${E.fx} dof ${E.dof} shadow ${E.shadow}
frame ${x.toFixed(1)} ms  line ${(pt()/1024).toFixed(0)} KB/s`},500));let ee=0,X=!1,U=0;i.addEventListener("webglcontextlost",()=>{X||(X=!0,Oe())}),window.addEventListener("pagehide",E=>{E.persisted||X||(X=!0,r.dispose(),r.forceContextLoss())});let F;window.addEventListener("rz:scene",()=>{cancelAnimationFrame(F),z=performance.now(),F=requestAnimationFrame(te)});function te(){if(X||Te.classList.contains("is-list"))return;F=requestAnimationFrame(te);let E=performance.now(),L=Math.max(0,(E-z)/1e3),_=Math.min(L,.25);z=E,n+=L;try{if(De.updateRoot(n),X||document.hidden||Te.classList.contains("is-list"))return;W+=_,w.update(ot?0:W),M.update(W,_),S?.update(W,_,{active:M.below||M.state==="moving",ndc:M.ndc}),M.below!==a&&(a=M.below,D.place(a),Te.classList.toggle("is-below",a),a&&Pt());let I=M.below&&!S;I!==Te.classList.contains("forge-wait")&&Te.classList.toggle("forge-wait",I),Bt(),i.style.cursor=M.state==="open"?"grab":M.state==="home"&&M.hovered>=0||M.state==="forge"&&S?.hovered>=0?"pointer":"";let ve=w.shadowHold>0;ve&&w.shadowHold--;let de=M.state==="home"&&M.hovered<0||M.state==="forge"&&S&&!S.hammerMoving;r.shadowMap.needsUpdate=!ve&&ee++%(de?6:2)===0,w.paused||w.render(),L<.2&&p(L*1e3),U=0}catch(I){U++===0&&console.error(I),U>90&&(X=!0,Oe())}}F=requestAnimationFrame(te)}export{Pa as start};
