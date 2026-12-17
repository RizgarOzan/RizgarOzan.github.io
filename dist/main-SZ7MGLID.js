import{a as Mt,c as Rt,d as At,e as Le,f as Dt,g as Ht,h as ye,i as Ie,j as at,k as rt,l as Pt,m as _t}from"./chunk-VLZGVSQK.js";import{A as me,Ca as mo,Da as po,E as T,Ea as vo,F as Ae,G as be,H as Se,I as Te,J as fe,L as Ee,M as Y,N as jt,O as Pe,P as qt,Q as Qt,R as Yt,S as $t,T as Me,U as Xt,V as Zt,W as lt,Z as Kt,_ as Jt,a as He,aa as eo,b as kt,ba as je,ca as to,d as Ut,e as Ne,f as Oe,fa as ct,g as Ce,ga as ut,h as Bt,ha as ft,i as Gt,ia as oo,j as Ft,ja as ao,k as We,ka as ro,l as zt,la as io,m as Lt,n as it,o as st,oa as dt,p as we,pa as so,q as It,qa as no,r as nt,s as Nt,sa as lo,t as Ot,u as se,ua as co,v as Wt,va as uo,w as Vt,wa as ht,x as Ve,xa as fo,y as ge,ya as ho}from"./chunk-EPOH3EHG.js";import{b as Ct,h as St}from"./chunk-3Z57UFJE.js";function xo(i,e,a){let r=[],s=[],o=[],W=Math.PI*2,ae=129,U=()=>(ae=Math.imul(ae,1664525)+1013904223>>>0)/4294967296;function D(f,l,n,d,g=1,p=0,v=g){let c=r.length/3;r.push(...f,...l,...n,...d),o.push(0,0,p,g,1,0,p,g,1,1,p,v,0,1,p,v),s.push(c,c+1,c+2,c,c+2,c+3)}function re(f,l,n=0){let d=Math.sin(n),g=Math.cos(n);return(p,v,c)=>[f+p*g+c*d,v,l+c*g-p*d]}function q(f,l,n,d,g,p=1,v=0){let c=-n/2,x=n/2,t=g/2,h=l+d;D(f(c,l,t),f(x,l,t),f(x,h,t),f(c,h,t),p,v),D(f(x,l,-t),f(c,l,-t),f(c,h,-t),f(x,h,-t),p,v),D(f(c,l,-t),f(c,l,t),f(c,h,t),f(c,h,-t),p,v),D(f(x,l,t),f(x,l,-t),f(x,h,-t),f(x,h,t),p,v),D(f(c,h,t),f(x,h,t),f(x,h,-t),f(c,h,-t),p*1.28,v),D(f(c,l,-t),f(x,l,-t),f(x,l,t),f(c,l,t),p*.38,v)}function H(f,l,n,d,g,p,v=1,c=0){q(re(f,n),l,d,g,p,v,c)}function I(f,l,n,d=24,g=0){let p=(c,[x,t])=>[f+t*Math.sin(c*W/d),x,l+t*Math.cos(c*W/d)],v=n[0];for(let c=1;c<n.length;c++){let x=n[c];for(let t=0;t<d;t++)D(p(t,v),p(t+1,v),p(t+1,x),p(t,x),v[2],g,x[2]);v=x}}function R(f,l,n,d,g){I(f,l,[[n,g,1],[n+d*.13,g*.72,1.42],[n+d*.23,g*.8,.75],[n+d*.82,g*.14,.94],[n+d*.86,g*.29,1.6],[n+d,.004,1]],8,1)}function Q(f,l,n,d){H(f,n-.14,l,.036,.99,.036,1,3);let g=(p,v)=>[f+p*d,n+.76-v*.46-p*.27,l];for(let p=0;p<20;p++){let v=p/20,c=(p+1)/20,x=t=>Math.max(0,t-.62)*.94;for(let t of[0,.5])D(g(v,t+.5-(t?0:x(v))),g(c,t+.5-(t?0:x(c))),g(c,t+(t?x(c):0)),g(v,t+(t?x(v):0)),1,4),o[o.length-16]=o[o.length-4]=v,o[o.length-12]=o[o.length-8]=c}}function _(f,l,n,d,g){let p=(v,c,x,t,h,b)=>D(f(-v,c,t),f(v,c,t),f(v,x,t),f(-v,x,t),h,b);p(n*.77,l-.035,l+d*1.06,.014,1.44,2),p(n*.6,l,l+d,.023,g,2),p(n*.89,l-.054,l,.046,1.6,0)}function P(f,l,n,d,g,p=!1){let v=[[-4,1.24,.62],[.45,1.24,.8],[1,1.08,.78],[1.08,1.12,1.32],[1.17,1,.62],[d-n*.67,1,1.08],[d-n*.45,1,.42],[d-n*.39,1.06,.76],[d-n*.23,1.16,.51],[d-n*.16,1.18,1.4],[d-n*.13,1.12,.66],[d,1.12,.9],[d+.055,1.18,1.52],[d+.11,1.18,1.3],[d+.11,.01,1]];I(f,l,[[-4,n*1.82,.47],[.6,n*1.68,.62],[1.19,n*1.32,.89],[1.28,n*1.38,1.21],[1.39,n*1.17,1.4],[1.53,n*.98,.71]],16),I(f,l,v.map(([t,h,b])=>[t,n*h,b]));let c=(t,h)=>I(f,l,[[t-.07,n,.52],[t,n*h,1.18],[t+.065,n*h,1.35],[t+.09,n,.56]]);for(let t=d-1.89*n;t>1.32;t-=1.45*n)c(t,1.065);for(let t=0;t<16;t++){let h=t*W/16,b=re(f,l,h),B=(J,N,O,ce,oe,ee)=>{let[xe,,de]=b(0,N,n*J);q(re(xe,de,h),N,O,ce,oe,ee)};if(B(1.035,d-.54*n,.125*n,.42*n,.17*n,.81),g||(B(1.04,d+.1,.25*n,.32*n,.23*n,.9),B(1.04,d+.1+.32*n,.28*n,.055,.27*n,1.38)),t%4===0)B(.995,0,.17*n,d-.5*n,.22*n,1.07),B(1.06,.35,.28*n,1.17,.37*n,.74);else if(Math.cos(h)>-.55){let[J,,N]=b(0,0,n);for(let O=0;O<3;O++){let ce=d-n*(1.63+O*1.45);if(ce<1.25)break;O&&t%2||_(re(J,N,h),ce,n*.147,n*(O?.53:.83),U()<.34?.6+U()*.55:0)}}}if(!g)return;I(f,l,[[0,1.29,.32],[.022,1.29,1.38],[.105,.94,.96],[.3,.68,.77],[.32,.73,1.25],[.345,.66,.76],[.8,.19,.88],[.83,.21,1.52],[.86,.14,.78],[1,.014,1.16]].map(([t,h,b])=>[d+.1+g*t,n*h,b]),24,1);for(let t=0;t<8;t++){let h=t*W/8,[b,,B]=re(f,l,h)(0,0,.99*n);R(b,B,d-.04,.47*g,.139*n)}p?Q(f,l,d+g,1.4+n*.63):R(f,l,d+g,.64,.069)}function G(f,l,n,d,g,p){let v=2*d+p,c=g+1.38*d+.19;for(let h=0;h<=n;h++){let J=function(N,O,ce){let oe=N*Math.PI/24,ee=N<12?1:-1;return[B+O*Math.cos(oe),g+O*(Math.sin(oe)+.38*(1-ee*Math.cos(oe))),l+ce]},b=f+h*v;H(b,-3,l,p,c+3,1.68,.78),I(b,l,[[-4,2.72,.32],[1.4,2.09,.81],[1.78,1.72,1.23],[1.83,1.78,1.32],[1.93,1.61,.7],[2.07,.76,.62]],10),H(b,-3,l+.74,p*.59,c+3,.75,1.05),H(b,-3,l,p+.52,4.15,2.65,.67);for(let N of[1.12,g-.16,c-.21])H(b,N,l,p+.22,.19,2.32,1.36),H(b,N+.19,l,p+.32,.065,2.43,1.68);R(b,l+.89,c+.28,1.38+(h%3===0?.87:0),.29);for(let N of[-1,1]){let O=b+N*p*.34;H(O,g-.04,l+1.07,.14,c-g+.52,.22,1.52),R(O,l+1.07,c+.48,.7,.14),_(re(O-N*.21,l+1.126),c-1.28,.145,.97,h%3===1?.52:0)}if(h===n)break;let B=b+v/2;for(let N=0;N<24;N++){let O=J(N,d,.84),ce=J(N+1,d,.84);D(O,[O[0],c,O[2]],[ce[0],c,ce[2]],ce,.78),D(O,ce,J(N+1,d,-.84),J(N,d,-.84),.32);let oe=.9+U()*.45;for(let[ee,xe,de,ue]of[[-.075,.015,.88,.38],[.015,.165,.92,oe],[.165,.22,.94,1.54]])D(J(N,d+ee,de),J(N,d+xe,de),J(N+1,d+xe,de),J(N+1,d+ee,de),ue)}H(B,c-.55,l+.935,.24,.56,.15,1.47),H(B,c-.31,l+1.01,.32,.15,.09,1.21);for(let N of[-1,1]){let O=B+N*(d-.25);H(O,g+.28,l+.86,.128,c-g-.28,.16,1.23)}}let x=f+n*v/2,t=n*v+p;H(x,c,l,t,.16,2.12,1.32),H(x,c+.16,l,t,.24,1.8,.48),H(x,c+.4,l,t,.09,2,1.4);for(let h=0;h<n*v;h+=.46)H(f+h,c+.49,l+.77,.15,.28,.17,.9);H(x,c+.77,l+.77,t,.085,.22,1.16)}function k(f,l,n,d){H(f,-2,l-2.5,n,d+2,5,.9);let g=d+.64*n;D([f-n/2,d,l],[f+n/2,d,l],[f+.001,g,l],[f-.001,g,l],1);for(let c of[-1,1]){let x=f+c*(n*.5+.19),t=[x,d-.12,l+.18],h=[f,g+.2,l+.18];D(c>0?t:h,c>0?h:t,c>0?[f,g+.2,l-5]:[x,d-.12,l-5],c>0?[x,d-.12,l-5]:[f,g+.2,l-5],.8,1),D([Math.min(f,x),c>0?g:d-.25,l+.2],[Math.max(f,x),c>0?d-.25:g,l+.2],c>0?t:h,c>0?h:t,1.38);let b=f+c*(n/2-.12);H(b,-1,l,.46,d+1.7,.82,1.18),R(b,l,d+.7,2.15,.32)}for(let c of[-1,1]){let x=(t,h)=>[f+c*t*n,d+.64*n-1.28*t*n+h,l+.18];for(let[t,h]of[[-.44,.11],[-.22,.085]]){let b=c>0?0:.51,B=.51-b;D(x(b,t),x(B,t),x(B,t+h),x(b,t+h),1.65)}for(let t=1;t<5;t++){let h=f+c*n*t*.072,b=n*(.31-t*.065);_(re(h,l+.06),d+n*.19,n*.039,b,0)}for(let t of[.32,.44]){let h=f+c*n*t;H(h,0,l+.07,.135,d+.19,.25,1.36),H(h,d+.19,l+.07,.21,.16,.32,1.64),R(h,l+.07,d+.35,.88,.13)}}let p=n*.223,v=d-.44;for(let c=0;c<40;c++){let x=(t,h)=>[f+h*p*Math.cos(t*W/40),v+h*p*Math.sin(t*W/40),l+.09];for(let[t,h,b]of[[.95,1.02,.42],[1.02,1.13,1.39],[1.13,1.17,.6]])D(x(c,t),x(c,h),x(c+1,h),x(c+1,t),b+.16*U())}D([f-p,v-p,l+.04],[f+p,v-p,l+.04],[f+p,v+p,l+.04],[f-p,v+p,l+.04],1,7);for(let c=-2;c<=2;c++)_(re(f+c*n*.122,l+.05),d-n*.89,n*.079,n*.51,U()*.65+.23);H(f,d-n*.92,l,n,.12,.46,1.47),R(f,l,g,.99,.12)}G(-39.9,-64,10,3.32,2.45,1.34),G(7.15,-38,4,2.04,1.53,.89),G(-26,-43,3,1.93,1.87,.86),H(-16,0,-65,16,7.4,9,.65),k(-15.5,-54,5.35,9.66),k(-22.4,-60,3.7,7.36),k(29,-65,4.4,7.4);for(let f of[[-16.2,-66,1.64,12.55,5.54,!0],[-19.1,-64,1.23,11.35,3.63],[-12.8,-64,.86,10.87,4.55],[-24,-63,1.19,9.28,3.56,!0],[-8.86,-58,1.29,8.61,2.94],[-10.7,-62,.78,9.75,3.43],[-19.3,-56,1.32,9.24,3.41],[-11.6,-55,1.06,8.38,0],[-7.05,-61,.81,7.94,1.91],[25,-69,1.16,7.37,0],[30.85,-70,1.32,8.89,3.45],[34,-72,1.45,9.85,4.15,!0],[7.15,-38,1.31,5.56,0],[17.09,-38,.93,5.74,2.14],[-11.84,-43,1.34,6.11,0],[-21.28,-43,1.28,6.57,2.44]])P(...f);function A(f,l,n,d){let g=[[],[],[]],p=d<.65?6:10;for(let v=0;v<p;v++){let c=W*v/p,x=Math.sin(c)*d,t=Math.cos(c)*d,h=.43+.53*U();g[0].push([f+x*1.18,-.96,l+t*1.18]),g[1].push([f+x*h,n*(.23+U()*.68),l+t*h]),g[2].push([f+x*h*.49-.14*d,n*(.68+.36*U()),l+t*h*.49])}for(let v=0;v<p;v++){let c=(v+1)%p;for(let x=0;x<2;x++){let t=g[x],h=g[x+1];D(t[v],t[c],h[c],h[v],.46+U()*.38,6)}D(g[2][v],g[2][c],[f,n,l],[f,n,l],.9,6)}}function X(f,l,n,d){let g=(U()-.5)*.17;for(let p=0;p<10;p++){let v=p*.087,c=(.14+U()*.13)*(1-v)*d,x=f+g*d*v,t=n+v*d,h=.31*d*(1-.53*v);D([x-c,t,l],[x+c,t+.03*d,l],[x+.08*c,t+h,l],[x-.08*c,t+h,l],.29+U()*.47,5)}}for(let f of[-1,1])for(let l=0;l<3;l++)for(let n=0;n<24;n++){let d=n/23,g=f*(4.6+l*2.3+d*(12+l*6)),p=-19-l*13-U()*4,v=.26+d**.83*(2.68+l*2.32)*(.67+U()*.47);if(A(g,p,v,.82+U()*1.42),n>3)for(let c=0;c<3;c++)X(g+U()-.5,p,v*.73,.65+U()*2.6)}for(let f of[-1,1])for(let l=0;l<60;l++){let n=f*(3.4+U()*11.5),d=-15-U()*6,g=.12+.53*U();A(n,d,g*.84,g),l%3===0&&X(n,d,.02,g*2.4)}let C=new Te;C.setAttribute("position",new Se(r,3)),C.setAttribute("detail",new Se(o,4)),C.setIndex(s),C.computeVertexNormals();let Z=new Y({uniforms:{uFog:{value:i.fog},uRim:{value:i.rim},uDay:e,uTime:a},vertexShader:`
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
      }`}),K=new fe(C,Z);return K.name="Citadel",K}var qe={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ne=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Fo=new qt(-1,1,1,-1,0,1),mt=class extends Te{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}},zo=new mt,pe=class{constructor(e){this._mesh=new fe(zo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Fo)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var De=class extends ne{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof Y?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ee.clone(e.uniforms),this.material=new Y({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new pe(this.material)}render(e,a,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ke=class extends ne{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,r){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let u,w;this.inverse?(u=0,w=1):(u=1,w=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,u,4294967295),o.buffers.stencil.setClear(w),o.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},Qe=class extends ne{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ye=class{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){let r=e.getSize(new se);this._width=r.width,this._height=r.height,a=new ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:we}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new De(qe),this.copyPass.material.blending=Oe,this.clock=new no}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let a=this.renderer.getRenderTarget(),r=!1;for(let s=0,o=this.passes.length;s<o;s++){let u=this.passes[s];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),u.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),u.needsSwap){if(r){let w=this.renderer.getContext(),m=this.renderer.state.buffers.stencil;m.setFunc(w.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),m.setFunc(w.EQUAL,1,4294967295)}this.swapBuffers()}ke!==void 0&&(u instanceof ke?r=!0:u instanceof Qe&&(r=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){let a=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;let r=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(r,s),this.renderTarget2.setSize(r,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(r,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $e=class extends ne{constructor(e,a,r=null,s=null,o=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=r,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new T}render(e,a,r){let s=e.autoClear;e.autoClear=!1;let o,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),e.autoClear=s}};var wo={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new T(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _e=class i extends ne{constructor(e,a,r,s){super(),this.strength=a!==void 0?a:1,this.radius=r,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new T(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);this.renderTargetBright=new ge(o,u,{type:we}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let L=0;L<this.nMips;L++){let $=new ge(o,u,{type:we});$.texture.name="UnrealBloomPass.h"+L,$.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push($);let j=new ge(o,u,{type:we});j.texture.name="UnrealBloomPass.v"+L,j.texture.generateMipmaps=!1,this.renderTargetsVertical.push(j),o=Math.round(o/2),u=Math.round(u/2)}let w=wo;this.highPassUniforms=Ee.clone(w.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Y({uniforms:this.highPassUniforms,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader}),this.separableBlurMaterials=[];let m=[3,5,7,9,11];o=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);for(let L=0;L<this.nMips;L++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(m[L])),this.separableBlurMaterials[L].uniforms.invSize.value=new se(1/o,1/u),o=Math.round(o/2),u=Math.round(u/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;let y=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=y,this.bloomTintColors=[new me(1,1,1),new me(1,1,1),new me(1,1,1),new me(1,1,1),new me(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let M=qe;this.copyUniforms=Ee.clone(M.uniforms),this.blendMaterial=new Y({uniforms:this.copyUniforms,vertexShader:M.vertexShader,fragmentShader:M.fragmentShader,blending:Ce,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new T,this.oldClearAlpha=1,this.basic=new Ae,this.fsQuad=new pe(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,a){let r=Math.round(e/2),s=Math.round(a/2);this.renderTargetBright.setSize(r,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(r,s),this.renderTargetsVertical[o].setSize(r,s),this.separableBlurMaterials[o].uniforms.invSize.value=new se(1/r,1/s),r=Math.round(r/2),s=Math.round(s/2)}render(e,a,r,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let u=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let w=this.renderTargetBright;for(let m=0;m<this.nMips;m++)this.fsQuad.material=this.separableBlurMaterials[m],this.separableBlurMaterials[m].uniforms.colorTexture.value=w.texture,this.separableBlurMaterials[m].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[m]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[m].uniforms.colorTexture.value=this.renderTargetsHorizontal[m].texture,this.separableBlurMaterials[m].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[m]),e.clear(),this.fsQuad.render(e),w=this.renderTargetsVertical[m];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=u}getSeperableBlurMaterial(e){let a=[];for(let r=0;r<e;r++)a.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new Y({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Y({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};_e.BlurDirectionX=new se(1,0);_e.BlurDirectionY=new se(0,1);var To={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xe=class extends ne{constructor(){super();let e=To;this.uniforms=Ee.clone(e.uniforms),this.material=new oo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new pe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Wt.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ft?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===We?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lt&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var bo={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};var Ze=class extends ne{constructor(e,a,r){super(),this.scene=e,this.camera=a;let s=r.focus!==void 0?r.focus:1,o=r.aperture!==void 0?r.aperture:.025,u=r.maxblur!==void 0?r.maxblur:1;this.renderTargetDepth=new ge(1,1,{minFilter:st,magFilter:st,type:we}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new $t,this.materialDepth.depthPacking=It,this.materialDepth.blending=Oe;let w=bo,m=Ee.clone(w.uniforms);m.tDepth.value=this.renderTargetDepth.texture,m.focus.value=s,m.aspect.value=a.aspect,m.aperture.value=o,m.maxblur.value=u,m.nearClip.value=a.near,m.farClip.value=a.far,this.materialBokeh=new Y({defines:Object.assign({},w.defines),uniforms:m,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader}),this.uniforms=m,this.fsQuad=new pe(this.materialBokeh),this._oldClearColor=new T}render(e,a,r){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let s=e.getClearAlpha(),o=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=r.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(s),e.autoClear=o}setSize(e,a){this.materialBokeh.uniforms.aspect.value=e/a,this.renderTargetDepth.setSize(e,a)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};var yo=new me(.3,.15,-1).normalize(),Ge=yo.clone(),et={value:0},Co={value:1},vt={value:0},F={zenith:new T(197903),horizon:new T(1647948),moonGlow:new T(9414896),fog:new T(1977172),haze:new T(3622260),ground:new T(.085,.09,.115),groundLight:new T(.17,.175,.21),mist:new T(9019338),disc:new T(1,.99,.95),rim:new T(10270975).multiplyScalar(.8),band:new T(0)},gt={band:new T(0),zenith:new T(2045012),horizon:new T(8689062),moonGlow:new T(16764822),haze:new T(6253176),mist:new T(10331826),disc:new T(2.6,2.15,1.5),rim:new T(14268815).multiplyScalar(.5),ridgeNear:new T(5200230),ridgeFar:new T(6252917),key:new T(16770244),fill:new T(11845844),hemiSky:new T(9016744),hemiGround:new T(2565151)},Lo={band:new T(13662286),zenith:new T(1711410),horizon:new T(9524054),moonGlow:new T(16752736),fog:new T(8673125),haze:new T(5523030),mist:new T(9863306),disc:new T(1.3,.85,.55),rim:new T(16751196).multiplyScalar(.9),ridgeNear:new T(3813956),ridgeFar:new T(5390415),key:new T(16751194),fill:new T(11049144),hemiSky:new T(6182e3),hemiGround:new T(1380366)};gt.fog=gt.horizon.clone().multiplyScalar(1.35);function Ke(i,e){let a=Math.sin(i*127.1+e*311.7)*43758.5453;return a-Math.floor(a)}function Io(i,e){let a=Math.floor(i),r=Math.floor(e),s=i-a,o=e-r,u=s*s*(3-2*s),w=o*o*(3-2*o),m=Ke(a,r),y=Ke(a+1,r),M=Ke(a,r+1),L=Ke(a+1,r+1);return m+(y-m)*u+(M-m)*w+(m-y-M+L)*u*w}function Ue(i,e,a=5){let r=0,s=.5,o=1;for(let u=0;u<a;u++)r+=s*Io(i*o,e*o),o*=2.03,s*=.5;return r}var Je=(i,e,a)=>{let r=Math.min(Math.max((a-i)/(e-i),0),1);return r*r*(3-2*r)},Tt=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function So(){return new Y({side:Ut,depthWrite:!1,fog:!1,uniforms:{uMoon:{value:Ge},uDay:et,uScale:Co,uTime:vt,uZenith:{value:F.zenith},uHorizon:{value:F.horizon},uGlow:{value:F.moonGlow},uDisc:{value:F.disc},uBand:{value:F.band}},vertexShader:`
      varying vec3 vDir;
      void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 uMoon, uZenith, uHorizon, uGlow, uDisc, uBand;
      uniform float uDay, uTime, uScale;
      varying vec3 vDir;
      ${Tt}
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
      }`})}function No(i=5200){let e=new Float32Array(i*3),a=new Float32Array(i),r=new Float32Array(i);for(let u=0;u<i;u++){let w=Math.random(),m=Math.random()*.85+.1,y=w*Math.PI*2,M=m,L=Math.sqrt(1-M*M);e.set([Math.cos(y)*L*180,M*180,Math.sin(y)*L*180],u*3),a[u]=Math.pow(Math.random(),6)*3+1.1,r[u]=Math.random()*100}let s=new Te;s.setAttribute("position",new be(e,3)),s.setAttribute("aSize",new be(a,1)),s.setAttribute("aPhase",new be(r,1));let o=new Y({transparent:!0,depthWrite:!1,fog:!1,blending:Ce,uniforms:{uTime:{value:0},uPR:{value:1},uMoon:{value:Ge},uDay:et},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), vA * smoothstep(0.5, 0.0, r)); }`});return new je(s,o)}var Oo=`
  uniform vec3 uHaze; uniform float uHazeA, uHazeT;
  void applyHaze(inout vec3 col, vec3 w){
    float h = exp(-max(w.y, 0.0) * 0.42) * smoothstep(12.0, 34.0, length(w.xz - cameraPosition.xz));
    h *= 0.55 + 0.6 * fbm(w.xz * 0.045 + 2.0 + vec2(uHazeT * 0.02, uHazeT * 0.004));
    float bank = vn(vec2(w.x * 0.035 + uHazeT * 0.03, w.z * 0.16 + 4.0));
    h *= 0.7 + 0.6 * smoothstep(0.35, 0.8, bank) * exp(-max(w.y, 0.0) * 0.25);
    col = mix(col, uHaze, clamp(h * uHazeA, 0.0, 1.0));
  }
`,xt={uHaze:{value:F.haze},uHazeA:{value:.85},uHazeT:{value:0}},Wo=typeof createImageBitmap<"u"&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent);function Vo(i,e,a){let r=new Vt;return r.userData.loaded=new Promise(s=>{let o=u=>{r.image=u,r.needsUpdate=!0,s()};Wo?(r.flipY=!1,fetch(i).then(u=>u.ok?u.blob():Promise.reject(u.status)).then(u=>createImageBitmap(u,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(o,s)):new ro().load(i,o,void 0,s)}),r.wrapS=r.wrapT=it,r.anisotropy=a,e&&(r.colorSpace=nt),r}var jo=`
  vec3 groundShade(vec2 p){
    float n = fbm(vec2(p.x * 0.3 + 11.0, p.y * 0.3));
    return mix(uGShadeA, uGShadeB, smoothstep(0.35, 0.75, n) * 0.8);
  }
`,qo=`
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
`,Be={at:new me,color:new T,amount:{value:0},reach:{value:1}};function Mo(i,e,a){i.onBeforeCompile=r=>{Object.assign(r.uniforms,e,xt),a&&(r.defines={...r.defines,GROUND_IMPACT:""}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGDiff, uGNor, uGArm;
        uniform vec3 uGShadeA, uGShadeB;
        uniform float uGNs, uEarthL, uGMapIn;
        varying vec3 vGW;
        ${Tt}
        ${jo}
        ${Oo}
        ${qo}`).replace("#include <fog_fragment>",`gl_FragColor.rgb += crackGlow(vGW.xz);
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
        }`)},i.customProgramCacheKey=()=>a?"ground-impact":"ground"}var Qo="assets/textures/brown_mud_rocks_01/",Yo={uGDiff:["diff",!0],uGNor:["nor_gl",!1],uGArm:["arm",!1]},$o={256:"webp",512:"webp","1k":"jpg","2k":"jpg"};function Xo(i,e){return Object.fromEntries(Object.entries(Yo).map(([a,[r,s]])=>[a,Vo(`${Qo}${r}_${i}.${$o[i]}`,s,e)]))}function Zo(){let i=(e,a,r,s)=>{let o=new Kt(new Uint8Array([e,a,r,255]),1,1);return o.wrapS=o.wrapT=it,s&&(o.colorSpace=nt),o.needsUpdate=!0,o};return{uGDiff:{value:i(128,128,128,!0)},uGNor:{value:i(128,128,255,!1)},uGArm:{value:i(255,255,0,!1)},uGMapIn:{value:0},uGShadeA:{value:F.ground},uGShadeB:{value:F.groundLight},uGNs:{value:1.15},uEarthL:{value:(.0423+.0335+.0222)/3},uCrackAt:{value:Be.at},uCrackCol:{value:Be.color},uCrackA:Be.amount,uCrackR:Be.reach}}function Ko(i){let e=new Pe(96,96,96,96),a=m=>m+Math.sign(m)*Math.pow(Math.max(0,Math.abs(m)-12)/36,2)*72;e.rotateX(-Math.PI/2);let r=e.attributes.position,s=new Float32Array(r.count*3),o=new T;for(let m=0;m<r.count;m++){let y=a(r.getX(m)),M=a(r.getZ(m));r.setX(m,y),r.setZ(m,M);let L=Math.hypot(y,(M+2)*1.15),$=Je(9,24,L),j=(Ue(y*.045,M*.045)-.5)*2.4*$;j+=(Ue(y*.5,M*.5)-.5)*.07,j+=Je(30,110,L)*Ue(y*.02+7,M*.02)*9,r.setY(m,j);let W=Ue(y*.3+11,M*.3);o.copy(F.ground).lerp(F.groundLight,Je(.35,.75,W)*.8),s.set([o.r,o.g,o.b],m*3)}e.setAttribute("color",new be(s,3)),e.computeVertexNormals();let u=new ao({vertexColors:!0,roughness:1,metalness:0,side:Ne});Mo(u,i,!1);let w=new fe(e,u);return w.receiveShadow=!0,w}function Jo(i,e){i.name!=="impact_earth"||i.userData.grounded||(i.userData.grounded=!0,i.vertexColors=!0,i.roughness=1,Mo(i,e,!0),i.needsUpdate=!0)}function ea(){let i=new Me;return[{z:-95,base:0,amp:12,f:.02,seed:5,color:1055293},{z:-150,base:4,amp:22,f:.012,seed:9,color:1253190}].reverse().forEach(a=>{let r=new ct;r.moveTo(-320,-20);for(let o=-320;o<=320;o+=4)r.lineTo(o,a.base+Ue(o*a.f+a.seed,a.seed)*a.amp);r.lineTo(320,-20);let s=new fe(new ut(r),new Ae({color:a.color,fog:!1}));s.userData.near=a.z===-95,s.position.z=a.z,i.add(s)}),i}var Ro=Array.from({length:7},()=>new Ve(0,0,0,0));function Eo(i,e,a,r){let s=new Y({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uColor:{value:F.mist},uAlpha:{value:a},uSpeed:{value:r},uScale:{value:e},uHoles:{value:Ro}},vertexShader:`
      varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`
      uniform float uTime, uAlpha, uSpeed, uScale; uniform vec3 uColor; uniform vec4 uHoles[7];
      varying vec2 vUv; varying vec3 vW;
      ${Tt}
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
      }`}),o=new fe(new Pe(70,50),s);return o.rotation.x=-Math.PI/2,o.position.set(0,i,-6),o.renderOrder=2,o}function ta(i=360){let e=new Float32Array(i*3),a=new Float32Array(i);for(let o=0;o<i;o++)e.set([(Math.random()-.5)*22,Math.random()*3.2+.2,Math.random()*-12+3],o*3),a[o]=Math.random()*100;let r=new Te;r.setAttribute("position",new be(e,3)),r.setAttribute("aSeed",new be(a,1));let s=new Y({transparent:!0,depthWrite:!1,blending:Ce,uniforms:{uTime:{value:0},uPR:{value:1},uAlpha:{value:1},uBeacon:{value:new Ve(0,0,0,0)},uTint:{value:new T}},vertexShader:`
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
        gl_FragColor = vec4(colour, vA * pow(1.0 - r * 2.0, 2.0)); }`});return new je(r,s)}function oa(i=44){let e=new Float32Array(i*3),a=new Float32Array(i);for(let o=0;o<i;o++)e.set([(Math.random()-.5)*24,Math.random()*3+.15,Math.random()*-13+4],o*3),a[o]=Math.random()*100;let r=new Te;r.setAttribute("position",new be(e,3)),r.setAttribute("aSeed",new be(a,1));let s=new Y({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:0},uPR:{value:1},uColor:{value:new T}},vertexShader:`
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
        gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.15, r) * 0.7); }`});return new je(r,s)}function aa(i=3){let e=new ct;e.moveTo(0,-.05),e.quadraticCurveTo(.032,-.01,0,.05),e.quadraticCurveTo(-.032,-.01,0,-.05);let a=new ut(e,4),r=new so().copy(a);r.instanceCount=i,r.setAttribute("aSeed",new Jt(new Float32Array(Array.from({length:i},(u,w)=>w*.37+Math.random()*.2)),1));let s=new Y({side:Ne,uniforms:{uTime:{value:0},uWind:{value:0},uColor:{value:new T}},vertexShader:`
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
      void main(){ gl_FragColor = vec4(uColor * vShade, 1.0); }`}),o=new fe(r,s);return o.frustumCulled=!1,o}var pt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",wt=class extends ne{constructor(){super(),this.needsSwap=!1,this.enabled=!1;let e={type:we,depthBuffer:!1};this.rtA=new ge(1,1,e),this.rtB=new ge(1,1,e),this.light=new se(.5,.5),this.aspect=1,this.mask=new Y({uniforms:{tColor:{value:null},tDepth:{value:null},uLight:{value:this.light},uAspect:{value:1},uFloor:{value:new T}},vertexShader:pt,fragmentShader:`
        uniform sampler2D tColor, tDepth; uniform vec2 uLight; uniform float uAspect; uniform vec3 uFloor; varying vec2 vUv;
        void main(){
          float sky = step(0.99999, texture2D(tDepth, vUv).x);
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float near = exp(-dot(d, d) * 14.0);
          vec3 c = texture2D(tColor, vUv).rgb;
          // only what outshines the plain sky: the disc and its halo
          c = max(min(c, vec3(3.0)) - uFloor, 0.0);
          gl_FragColor = vec4(c * sky * near, 1.0);
        }`,depthTest:!1,depthWrite:!1});let a=r=>new Y({uniforms:{tIn:{value:null},uLight:{value:this.light},uStep:{value:r}},vertexShader:pt,fragmentShader:`
        uniform sampler2D tIn; uniform vec2 uLight; uniform float uStep; varying vec2 vUv;
        void main(){
          vec2 dv = (uLight - vUv) * uStep;
          float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec2 uv = vUv + dv * j;
          vec3 acc = vec3(0.0); float w = 1.0, sum = 0.0;
          for (int i = 0; i < 16; i++) { acc += texture2D(tIn, uv).rgb * w; sum += w; w *= 0.93; uv += dv; }
          gl_FragColor = vec4(acc / sum, 1.0);
        }`,depthTest:!1,depthWrite:!1});this.blurA=a(.045),this.blurB=a(.012),this.add=new Y({uniforms:{tIn:{value:null},uTint:{value:new T},uStrength:{value:0},uLight:{value:this.light},uAspect:this.mask.uniforms.uAspect},vertexShader:pt,fragmentShader:`
        uniform sampler2D tIn; uniform vec3 uTint; uniform float uStrength, uAspect; uniform vec2 uLight; varying vec2 vUv;
        void main(){
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float r = length(d);
          // kept off the disc itself, so the moon stays crisp and the shafts start beside it
          gl_FragColor = vec4(texture2D(tIn, vUv).rgb * uTint * uStrength * exp(-r * 1.6) * mix(0.18, 1.0, smoothstep(0.03, 0.16, r)), 1.0);
        }`,blending:Ce,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new pe(this.mask)}setSize(e,a){this.rtA.setSize(Math.max(1,e>>1),Math.max(1,a>>1)),this.rtB.setSize(Math.max(1,e>>1),Math.max(1,a>>1)),this.mask.uniforms.uAspect.value=e/Math.max(a,1)}render(e,a,r){let s=this.quad;this.mask.uniforms.tColor.value=r.texture,this.mask.uniforms.tDepth.value=r.depthTexture,s.material=this.mask,e.setRenderTarget(this.rtA),s.render(e),this.blurA.uniforms.tIn.value=this.rtA.texture,s.material=this.blurA,e.setRenderTarget(this.rtB),s.render(e),this.blurB.uniforms.tIn.value=this.rtB.texture,s.material=this.blurB,e.setRenderTarget(this.rtA),s.render(e),this.add.uniforms.tIn.value=this.rtA.texture,s.material=this.add;let o=e.autoClear;e.autoClear=!1,e.setRenderTarget(r),s.render(e),e.autoClear=o}};function ra(i){let e=new lt;e.add(new fe(new ft(50,48,24),So()));let a=(o,u,w,m,y)=>{let M=new fe(new Pe(o,u),new Ae({color:new T(13162239).multiplyScalar(w),side:Ne}));M.position.set(...m),M.lookAt(...y),e.add(M)};a(30,6,1.4,[0,18,14],[0,0,0]),a(26,7,.9,[0,3,30],[0,1.5,0]),a(4,26,2.2,[-20,6,-16],[0,2,0]),a(4,20,.7,[22,5,6],[0,2,0]);let r=new Qt(i),s=r.fromScene(e,.02,.1,100).texture;return r.dispose(),s}var ia={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new se(1,1)},uGrade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`},sa={uniforms:{tDiffuse:{value:null},uRes:{value:new se(1,1)},uStrata:{value:new Ve(0,0,1,0)},uCamY:{value:0},uFlare:{value:new me(.5,.5,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Ao(i,{lite:e,maxPR:a,reducedMotion:r}){let s=new Xt({canvas:i,antialias:!1,powerPreference:"high-performance"}),o=a;s.setPixelRatio(o),s.toneMapping=We,s.toneMappingExposure=1.05,s.shadowMap.enabled=!0,s.shadowMap.type=kt;let u=new lt;u.fog=new Zt(F.fog,.022),u.environment=ra(s),u.environmentIntensity=1.35;let w=new jt(30,1,.1,400),m=new fe(new ft(300,64,32),So());m.renderOrder=-2;let y=No();y.renderOrder=-1;let M=new Me;M.add(m,y);let L=Math.min(8,s.capabilities.getMaxAnisotropy()),$=Zo(),j=0,W=new Me,ae=new Me;ae.visible=!1;let U=new Me,D=xo(F,et,vt);U.add(D),W.add(U);let re=ea();W.add(re,Ko($)),u.add(M,W,ae);let q=Eo(.14,.18,.16,.05),H=Eo(.7,.1,.06,.03),I=ta(),R=oa(520),Q=aa();W.add(q,H,I,R,Q);let _=new dt(12374271,2.6);_.position.copy(yo).multiplyScalar(30).setY(16),_.castShadow=!0;let P=e?1024:2048;_.shadow.mapSize.set(P,P),Object.assign(_.shadow.camera,{left:-12,right:12,top:10,bottom:-6,near:1,far:70}),_.shadow.bias=-4e-4,_.shadow.normalBias=.02;let G=new dt(10334440,1.25);G.position.set(3,4,9);let k=new io(2899322,329228,.5);W.add(_,G,k),u.add(_.target);let A=new Ye(s);for(let E of[A.renderTarget1,A.renderTarget2])E.depthTexture=new Yt(1,1);A.addPass(new $e(u,w));let X=new wt;A.addPass(X);let C=new Ze(u,w,{focus:4,aperture:0,maxblur:.006});C.materialDepth.name="dof-depth",C.enabled=!1,A.addPass(C);let Z=new _e(new se(1,1),.5,.55,.88);A.addPass(Z),A.addPass(new Xe);let K=new De(sa);K.enabled=!1,A.addPass(K);let f=new De(ia);A.addPass(f);function l(){let E=window.innerWidth,S=window.innerHeight;s.setSize(E,S,!1),A.setSize(E,S);let te=s.getPixelRatio()*(e?.42:.6);Z.setSize(Math.round(E*te),Math.round(S*te)),Z.resolution.set(E,S),w.aspect=E/S;let ie=w.aspect<.9;U.position.set(ie?9:0,0,ie?-16:0),w.updateProjectionMatrix();let V=s.getPixelRatio();f.uniforms.uRes.value.set(E*V,S*V),K.uniforms.uRes.value.set(E*V,S*V),y.material.uniforms.uPR.value=V,I.material.uniforms.uPR.value=V*(S/900),R.material.uniforms.uPR.value=V*(S/900)}l();let n=new me,d=new me,g=0,p=0,v=0;function c(E){let S=Math.min(Math.max(E-p,0),.1);p=E;let te=he.quality?.fx!==!1,ie=he.windPhase?.()??E*.07,V=.5+.5*Math.sin(ie*Math.PI*2);g+=S*(.35+.9*V),xt.uHazeT.value=E,R.visible=Q.visible=te,R.material.uniforms.uTime.value=Q.material.uniforms.uTime.value=E,R.material.uniforms.uWind.value=Q.material.uniforms.uWind.value=g;let le=0;if(te&&!ee&&b>0&&(w.getWorldDirection(d),d.dot(Ge)>.2)){n.copy(Ge).multiplyScalar(100).add(w.position).project(w);let Re=Math.max(Math.abs(n.x),Math.abs(n.y));le=b*Je(1.5,.95,Re),X.light.set(n.x*.5+.5,n.y*.5+.5)}X.enabled=le>.002,X.add.uniforms.uStrength.value=le,M.position.copy(w.position),vt.value=E,y.material.uniforms.uTime.value=E,v+=S*oe*(3.5+2*V),q.material.uniforms.uTime.value=E+v,H.material.uniforms.uTime.value=E+v,R.material.uniforms.uWind.value+=v*.54,j&&$.uGMapIn.value<1&&($.uGMapIn.value=Math.min(1,$.uGMapIn.value+S/1.2)),I.material.uniforms.uTime.value=E,f.uniforms.uTime.value=E,he.weather?.(E)}function x(E,S){C.enabled=S>.01,C.uniforms.focus.value=E,C.uniforms.aperture.value=S*.0035}let t={zenith:F.zenith.clone(),horizon:F.horizon.clone(),moonGlow:F.moonGlow.clone(),fog:F.fog.clone(),haze:F.haze.clone(),mist:F.mist.clone(),disc:F.disc.clone(),rim:F.rim.clone(),band:F.band.clone(),ridgeNear:new T(1055293),ridgeFar:new T(1253190),key:_.color.clone(),fill:G.color.clone(),hemiSky:k.color.clone(),hemiGround:k.groundColor.clone()},h={key:[_.intensity,4.2,3.4],keyY:[16,24,6],elev:[.15,.17,.11],fill:[G.intensity,1.3,1],hemi:[k.intensity,1.25,.8],density:[u.fog.density,.0145,.02],hazeA:[.85,.5,.8],exposure:[s.toneMappingExposure,.86,.98],bloom:[Z.strength,.3,.38],env:[u.environmentIntensity,1.1,1],motes:[1,.25,.6],shafts:[.85,.5,.7]},b=0,B={night:new T(.32,.36,.46),day:new T(.42,.4,.38)},J={night:new T(.035,.032,.035),day:new T(.16,.11,.07)},N=new T(722950),O=0,ce=0,oe=0,ee=!1,xe=new T(15316600),de=(E,S)=>{E.copy(t[S]).lerp(gt[S],O).lerp(Lo[S],ce)},ue=E=>{let[S,te,ie]=h[E],V=S+(te-S)*O;return V+(ie-V)*ce},Uo=re.children.map(E=>[E.material,E.userData.near?"ridgeNear":"ridgeFar"]);function bt(){et.value=O;for(let S of["zenith","horizon","moonGlow","fog","haze","mist","disc","rim","band"])de(F[S],S);for(let[S,te]of Uo)de(S.color,te),S.color.lerp(F.fog,.48);de(_.color,"key"),de(G.color,"fill"),de(k.color,"hemiSky"),de(k.groundColor,"hemiGround");let E=w.aspect<.9;Co.value=E?.55:1,Ge.set(E?.174*w.aspect:Math.min(.297,w.aspect*.193),ue("elev")+(E?-.023:.012),-1).normalize(),_.position.set(.3,0,-1).normalize().multiplyScalar(30).setY(ue("keyY")),xt.uHazeA.value=ue("hazeA"),I.material.uniforms.uAlpha.value=ue("motes"),b=ue("shafts")*(E?.26:.7),X.add.uniforms.uTint.value.copy(F.moonGlow).lerp(F.disc,.5),X.mask.uniforms.uFloor.value.copy(F.horizon).multiplyScalar(1.6),R.material.uniforms.uColor.value.copy(B.night).lerp(B.day,O),F.mist.lerp(xe,.86*oe),F.haze.lerp(xe,.48*oe),F.horizon.lerp(xe,.39*oe),F.fog.lerp(xe,.36*oe),q.material.uniforms.uAlpha.value=.16+oe*.26,H.material.uniforms.uAlpha.value=.06+oe*.15,R.material.uniforms.uColor.value.lerp(xe,oe),R.geometry.setDrawRange(0,44+Math.round(476*oe)),Q.material.uniforms.uColor.value.copy(J.night).lerp(J.day,O),f.uniforms.uGrade.value=ee?0:1,Z.strength=ee?h.bloom[0]:ue("bloom"),u.environmentIntensity=ee?h.env[0]:ue("env"),s.toneMappingExposure=ee?h.exposure[0]:ue("exposure"),_.intensity=ee?0:ue("key"),G.intensity=ee?0:ue("fill"),k.intensity=ee?0:ue("hemi"),u.fog.color.copy(ee?N:F.fog),u.fog.density=ee?.06:ue("density")}function Bo(E,S,te=0){oe=te,O=Math.min(1,Math.max(0,E)),ce=S??Math.pow(Math.sin(Math.PI*O),1.5)*.85,bt()}function tt(E){M.visible=W.visible=!E,ae.visible=E,_.shadow.autoUpdate=!E,ee=E,he.shadowHold=1,bt()}function Go(E=!1){let S=s.getRenderTarget(),te=ee,ie=he.shadowHold,V=[A.readBuffer,A.writeBuffer,C.renderTargetDepth];for(let z of V)z.scissor.set(0,0,4,4),z.scissorTest=!0;let le=[],Re=[],ot=new Set;u.traverse(z=>{(z.isMesh||z.isPoints||z.isSprite)&&z.frustumCulled&&(z.frustumCulled=!1,le.push(z)),z.userData.landing&&!z.visible&&(z.visible=!0,Re.push(z));for(let ze of[].concat(z.material||[]))ze.userData.baseOpacity!==void 0&&ot.add(ze)});let Et=()=>ot.forEach(z=>{z.transparent=!z.transparent,z.needsUpdate=!0}),yt=[];u.traverse(z=>{z.isLight&&z.castShadow&&(yt.push([z,z.shadow.autoUpdate]),z.shadow.autoUpdate=!0)});try{E!==ee&&tt(E),s.setRenderTarget(A.readBuffer),s.shadowMap.needsUpdate=!1,s.render(u,w),s.shadowMap.needsUpdate=!0,s.render(u,w),E||C.render(s,A.writeBuffer,A.readBuffer),K.render(s,A.writeBuffer,A.readBuffer),!E&&ot.size&&(Et(),s.setRenderTarget(A.readBuffer),s.render(u,w),C.render(s,A.writeBuffer,A.readBuffer),Et())}finally{for(let z of V)z.scissorTest=!1;te!==ee&&tt(te),he.shadowHold=Math.max(ie,1),yt.forEach(([z,ze])=>{z.shadow.autoUpdate=ze}),le.forEach(z=>{z.frustumCulled=!0}),Re.forEach(z=>{z.visible=!1}),s.setRenderTarget(S)}}let he={parallel:s.extensions.has("KHR_parallel_shader_compile"),lite:e,renderer:s,scene:u,camera:w,composer:A,resize:l,update:c,setFocus:x,setUnderground:tt,setDaylight:Bo,mistHoles:Ro,crack:Be,outdoor:W,underground:ae,moon:_,skyColors:F,depthPass:C.materialDepth,rehearse:Go,interactionPasses:[C,K],beacon(E,S){let{uBeacon:te,uTint:ie}=I.material.uniforms,V=te.value,le=E?.root.position,Re=le&&le.x===V.x&&le.z===V.z;le&&!Re&&V.w<=.5&&(V.set(le.x,le.y,le.z,V.w),ie.value.set(E.entry.accent)),V.w=Ot.clamp(V.w+S*(Re?2.6:-4.5),0,1)},shadowHold:1,quality:{dof:!0,fx:!0},windPhase:null,render:()=>{let E=K.uniforms;K.enabled=E.uStrata.value.w>0||E.uFlare.value.z>0,A.render()},post:K.uniforms,groundImpact:E=>Jo(E,$),setShadowDetail(E){let S=E?P:P/2;_.shadow.mapSize.x!==S&&(_.shadow.mapSize.set(S,S),_.shadow.map?.dispose(),_.shadow.map=null,he.shadowHold=0)},async upgradeGround(E){let S=[0,256,512,"1k","2k"];if(!(S.indexOf(E)<=S.indexOf(j)||he.groundBusy)){he.groundBusy=!0;try{let te=Xo(E,L);if(await Promise.all(Object.values(te).map(ie=>ie.userData.loaded)),Object.values(te).some(ie=>!ie.image))return;await lo(he,Object.values(te));for(let[ie,V]of Object.entries(te)){let le=$[ie].value;$[ie].value=V,le.dispose()}r&&($.uGMapIn.value=1),j=E}finally{he.groundBusy=!1}}},shown:!1,ruins:null};return he.ruins=Promise.resolve(D),he}var Do="kilic-ses",na="assets/audio/",la={wind:1,forge:1,hover:4,pull:1,plant:1,descend:1,hammer:4},ca={hover:.16,pull:.55,plant:.8,descend:.6,hammer:.32},ua=.5,fa=.06,da=.55,Ho=.07;function Po(){let i=null,e=null,a=null,r=0,s=null,o=!1,u=!1;try{u=localStorage.getItem(Do)==="on"}catch{}let w={},m=!1;function y(){if(i)return!0;if(!m)return!1;let P=window.AudioContext||window.webkitAudioContext;return P?(i=new P,e=i.createGain(),e.gain.value=u?1:0,e.connect(i.destination),W(),D(o),u||i.suspend(),j(),!0):!1}let M=!1,L=!1;function $(){M=!0,j()}function j(){if(!u||L||!M||!i)return;L=!0;let P=new Audio().canPlayType('audio/ogg; codecs="opus"')!=="",G=A=>new Promise((X,C)=>{let Z=i.decodeAudioData(A,X,C);Z?.catch&&Z.catch(C)}),k=(A,X)=>fetch(na+A+X).then(C=>{if(!C.ok)throw new Error(`${A}${X}: ${C.status}`);return C.arrayBuffer()}).then(G);for(let[A,X]of Object.entries(la)){w[A]=[];for(let C=1;C<=X;C++){let Z=X>1?A+C:A;(P?k(Z,".ogg").catch(()=>k(Z,".mp3")):k(Z,".mp3")).then(K=>{w[A].push(K),A==="wind"&&ae(K,a),A==="forge"&&ae(K,s)}).catch(K=>console.warn("audio:",K.message))}}}function W(){a=i.createGain(),a.gain.value=0;let P=i.createGain();P.gain.value=.75;let G=i.createOscillator();G.frequency.value=Ho;let k=i.createGain();k.gain.value=.25,G.connect(k).connect(P.gain),a.connect(P).connect(e),G.start(),r=i.currentTime,s=i.createGain(),s.gain.value=0,s.connect(e)}function ae(P,G){let k=i.createBufferSource();k.buffer=P,k.loop=!0,k.connect(G),k.start(i.currentTime,Math.random()*P.duration)}function U(P,{gain:G=ca[P],rate:k=1,delay:A=0}={}){let X=w[P];if(!X?.length)return;let C=i.createBufferSource();C.buffer=X[Math.floor(Math.random()*X.length)],C.playbackRate.value=k*(.96+Math.random()*.08);let Z=i.createGain();Z.gain.value=G*(.9+Math.random()*.2),C.connect(Z).connect(e),C.start(i.currentTime+A)}function D(P){if(o=P,!i)return;let G=i.currentTime;a?.gain.setTargetAtTime(P?fa:ua,G,.6),s?.gain.setTargetAtTime(P?da:0,G,.6)}function re(P){!u||!y()||U("descend",{rate:P?.92:1.06})}function q(){!i||!o||!u||U("hammer")}function H(){!u||!y()||U("hover")}function I(){!u||!y()||U("pull")}function R(){!u||!y()||U("plant")}function Q(){u=!u;try{localStorage.setItem(Do,u?"on":"off")}catch{}return y()&&(j(),u&&i.resume(),e.gain.setTargetAtTime(u?1:0,i.currentTime,.05),u||setTimeout(()=>{u||i.suspend()},300)),u}let _=()=>{m=!0,u&&!document.body.classList.contains("is-list")&&y()&&i.state==="suspended"&&i.resume()};return["pointerdown","keydown","touchstart"].forEach(P=>window.addEventListener(P,_,{once:!0,passive:!0})),window.addEventListener("rz:list",()=>i?.suspend()),window.addEventListener("rz:scene",()=>{u&&i?.resume()}),document.addEventListener("visibilitychange",()=>{i&&(document.hidden||document.body.classList.contains("is-list")?i.suspend():u&&i.resume())}),{hover:H,pull:I,plant:R,toggle:Q,place:D,descend:re,hammer:q,preload:$,get enabled(){return u},get wind(){return a},get windPhase(){return a?(i.currentTime-r)*Ho:null}}}function _o(i,e){let a=new Me;i.outdoor.add(a);let r={transparent:!0,depthWrite:!1,blending:Ce},s=document.createElement("canvas");s.width=s.height=1024;let o=s.getContext("2d"),u=new to(s),w=new fe(new Pe(50,50),new Ae({...r,map:u,fog:!1}));a.add(w);let m=103,y=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;function M(){o.clearRect(0,0,1024,1024);let q=[];function H(I,R,Q,_,P){let G=new Path2D;G.moveTo(I,R);let k=_;for(;R<Q;R+=3+y()*7)y()<.14&&(k=_+y()*10-5),I+=k+y()*12-6,G.lineTo(I,R),P>1&&y()<.078&&H(I,R,R+(Q-R)*(.16+.52*y()),(y()<.5?-1:1)*5,P*.48);q.push([G,P])}H(560,-10,945,-.45,3.5),o.lineJoin="round";for(let[I,R,Q]of[[9,"#415aff24",72],[3,"#729bff74",22],[1,"#efffff",6]]){o.shadowColor="#659aff",o.shadowBlur=Q,o.strokeStyle=R;for(let[_,P]of q)o.lineWidth=P*I,o.stroke(_)}u.needsUpdate=!0}let L=[];for(let q=0;q<(i.lite?2400:4300);q++){let H=y()*28-14,I=y()*9,R=6-y()*28;L.push(H,I,R,H,I,R)}let $=new Te;$.setAttribute("position",new Se(L,3));let j=new eo($,new Y({...r,uniforms:{clock:{value:0},light:{value:0}},vertexShader:`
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
      void main() { gl_FragColor = vec4(.42,.65,1.,alpha * (1. + light)); }`}));a.add(j);let W,ae,U=2.6,D=!1;i.ruins.then(()=>{D=!0});function re(q){if(!i.outdoor.visible||!i.shown)return;D&&(W??(W=q));let H=e.matches?.38:q-(W??q)+4,I=Math.floor(H/7.6),R=H%7.6;D&&ae!==I&&R<3&&(ae=I,M());let Q=Math.min(1,R*6)*Math.exp(-Math.max(0,R-.36)*2.1);w.position.set((I%2?1:-1)*Math.min(10,i.camera.aspect*15),21,-124),w.material.opacity=Q*(e.matches?.55:1),w.visible=D&&R<3&&Q>.004,j.material.uniforms.clock.value=H,j.material.uniforms.light.value=Q,i.moon.intensity=U+Q*3,i.scene.fog.color.copy(i.skyColors.fog).multiplyScalar(1+Q*.54)}return q=>{q&&!a.visible&&(W=ae=void 0),i.outdoor.visible&&(U=i.moon.intensity),a.visible=q,i.weather=q?re:null}}function ko(i){let e=matchMedia("(prefers-reduced-motion: reduce)"),a;function r(){let{hour:s}=po(),o=vo(s),u=Math.pow(Math.sin(o*Math.PI),1.5)*(s<12?.45:.97),w=s<12?o*Math.min(1,(12-s)/2):0;i.setDaylight(o,u,w),o===0&&(a??(a=_o(i,e))),a?.(o===0)}return document.addEventListener("visibilitychange",()=>{document.hidden||r()}),setInterval(()=>{document.hidden||r()},3e4),r(),r}var ve=document.body,Fe=window.matchMedia("(prefers-reduced-motion: reduce)").matches;async function wr(){let i=document.getElementById("scene"),e=navigator.connection?.saveData===!0||/(^|-)2g$/.test(navigator.connection?.effectiveType)||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,a=Math.min(window.devicePixelRatio,e?1.25:1.75);if(!navigator.connection?.saveData&&!/(^|-)2g$/.test(navigator.connection?.effectiveType)){for(let t of St)fo(t);await new Promise(t=>setTimeout(t,0))}let s=performance.now(),o=Ao(i,{lite:e,maxPR:a,reducedMotion:Fe}),u=ko(o),w=Po(),m=mo(o,{reducedMotion:Fe,audio:w,onOpened:Pt,onClosing:Mt}),y=null;new URLSearchParams(location.search).has("debug")&&(window.__site={field:m,world:o,gsap:He,get forge(){return y}});let M=null;i.addEventListener("pointermove",t=>m.pointerMove(t.clientX,t.clientY)),i.addEventListener("pointerleave",()=>m.pointerLeave());let L=()=>m.hurry();window.addEventListener("keydown",L),i.addEventListener("pointerdown",t=>{L(),M={x:t.clientX,y:t.clientY},m.pointerDown(t.clientX)}),window.addEventListener("pointercancel",()=>{m.pointerUp(),M=null}),window.addEventListener("pointerup",t=>{if(m.pointerUp(),!M||t.target!==i){M=null;return}let h=Math.hypot(t.clientX-M.x,t.clientY-M.y);if(M=null,h>6)return;if(m.state==="forge"&&y){m.pointerMove(t.clientX,t.clientY);let B=y.pick(m.ndc);B>=0&&at(B);return}if(m.state!=="home")return;let b=m.pickAt(t.clientX,t.clientY);b>=0&&at(b)});let $=0;window.addEventListener("wheel",t=>{ve.classList.contains("is-list")||(L(),!(t.target.closest?.(".panel, .sources, .palette")||Math.abs(t.deltaY)<12||performance.now()<$)&&($=performance.now()+900,rt(Math.sign(t.deltaY)),ye()&&D()))},{passive:!0});let j=null;i.addEventListener("touchstart",t=>{j=t.touches[0].clientY},{passive:!0}),i.addEventListener("touchend",t=>{if(j===null)return;let h=j-t.changedTouches[0].clientY;j=null,Math.abs(h)>70&&(rt(Math.sign(h)),ye()&&D())},{passive:!0}),window.addEventListener("resize",()=>{o.resize(),u(),m.relayout()});let W,ae,U=new Promise(t=>{ae=t});function D(t=!1){if(t||ae(),W)return;let h=ho("assets/env/forge-fast.glb",1).catch(()=>null);W=import("./forge-TBYCESGG.js").then(({createForge:b})=>b(o,{audio:w,reducedMotion:Fe,roomLoad:h,weaponsWanted:U})).then(b=>{y=b,m.attachForge(b),Ht(b)}).catch(b=>{W=null,console.error("forge failed to load",b),ye()&&Ie()})}let re=window.requestIdleCallback||(t=>setTimeout(t,1));window.addEventListener("hashchange",()=>{!ve.classList.contains("is-list")&&ye()&&D()}),window.addEventListener("rz:scene",()=>{ye()&&D(),o.resize(),u(),m.relayout()}),ye()&&D(),Le(.3),o.upgradeGround(256);let q=o.parallel?m.front:Promise.all([m.planted,o.ruins]),H=new Promise(t=>setTimeout(t,o.parallel?180:1100)),I=Promise.all([co(o,o.scene,{shadows:["depth"]}),uo(o)]).then(()=>Le(.7));await Promise.all([I,Promise.race([q,H])]),o.shown=!0,Le(1),ve.classList.remove("is-loading","pre-intro"),Dt(m,w);let R=m.intro((performance.now()-s)/1e3);location.hash.length>1&&m.hurry(),setTimeout(()=>ve.classList.remove("pre-ui"),Fe?0:350),R.then(()=>Rt()),!e&&matchMedia("(pointer: fine)").matches&&requestAnimationFrame(()=>{!document.hidden&&!location.hash&&!ve.classList.contains("is-list")&&D(!0)}),m.planted.then(()=>{Ct(o.renderer.getContext()),w.preload()}),Promise.all([R,m.planted,o.ruins]).then(()=>new Promise(t=>re(t,{timeout:1500}))).then(async()=>{document.hidden||ve.classList.contains("is-list")||navigator.connection?.saveData||ye()||(await o.upgradeGround(512),!e&&ht()>=3e5&&!ve.classList.contains("is-list")&&await o.upgradeGround("1k"))}).catch(t=>console.error("startup",t)),He.ticker.remove(He.updateRoot);let Q=performance.now(),_=0,P=He.ticker.time,G=!1,k=o.renderer;o.quality={dof:!0,fx:!0,shadow:!0},o.windPhase=()=>w.windPhase,k.shadowMap.autoUpdate=!1;let X=window.matchMedia("(pointer: coarse)").matches?Math.min(a,1.25):.75,C=a,Z=0,K=0,f=0,l=performance.now()+4e3;function n(t){if(performance.now()<l||(K+=t,Z++,Z<60))return;let h=f=K/Z;Z=0,K=0;let b=o.quality,B=()=>{l=performance.now()+1500};if(h>24&&b.fx){b.fx=!1,B();return}if(h>24&&b.dof){b.dof=!1,B();return}if(h>24&&b.shadow){b.shadow=!1,o.setShadowDetail(!1),B();return}if(h<13&&C===a&&!b.shadow){b.shadow=!0,o.setShadowDetail(!0),B();return}if(h<13&&C===a&&!b.dof){b.dof=!0,B();return}if(h<13&&C===a&&!b.fx){b.fx=!0,B();return}let J=h>24?Math.max(X,C-.25):h<13?Math.min(a,C+.25):C;J!==C&&(C=J,k.setPixelRatio(C),o.composer.setPixelRatio?.(C),o.resize(),B())}let d=null;new URLSearchParams(location.search).has("diag")&&(d=document.createElement("pre"),d.style.cssText="position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none",document.body.appendChild(d),setInterval(()=>{let t=o.quality;d.textContent=`pr ${C.toFixed(2)} (dpr ${window.devicePixelRatio}) ${k.domElement.width}x${k.domElement.height}
fx ${t.fx} dof ${t.dof} shadow ${t.shadow}
frame ${f.toFixed(1)} ms  line ${(ht()/1024).toFixed(0)} KB/s`},500));let g=0,p=!1,v=0;i.addEventListener("webglcontextlost",()=>{p||(p=!0,Ie())}),window.addEventListener("pagehide",t=>{t.persisted||p||(p=!0,k.dispose(),k.forceContextLoss())});let c;window.addEventListener("rz:scene",()=>{cancelAnimationFrame(c),Q=performance.now(),c=requestAnimationFrame(x)});function x(){if(p||ve.classList.contains("is-list"))return;c=requestAnimationFrame(x);let t=performance.now(),h=Math.max(0,(t-Q)/1e3),b=Math.min(h,.25);Q=t,P+=h;try{if(He.updateRoot(P),p||document.hidden||ve.classList.contains("is-list"))return;_+=b,o.update(Fe?0:_),m.update(_,b),y?.update(_,b,{active:m.below||m.state==="moving",ndc:m.ndc}),m.below!==G&&(G=m.below,w.place(G),ve.classList.toggle("is-below",G),G&&At());let B=m.below&&!y;B!==ve.classList.contains("forge-wait")&&ve.classList.toggle("forge-wait",B),_t(),i.style.cursor=m.state==="open"?"grab":m.state==="home"&&m.hovered>=0||m.state==="forge"&&y?.hovered>=0?"pointer":"";let J=o.shadowHold>0;J&&o.shadowHold--;let N=m.state==="home"&&m.hovered<0||m.state==="forge"&&y&&!y.hammerMoving;k.shadowMap.needsUpdate=!J&&g++%(N?6:2)===0,o.paused||o.render(),h<.2&&n(h*1e3),v=0}catch(B){v++===0&&console.error(B),v>90&&(p=!0,Ie())}}c=requestAnimationFrame(x)}export{wr as start};
