import{a as Mt,c as Rt,d as At,e as ze,f as Dt,g as Ht,h as Le,i as Ie,j as rt,k as at,l as Pt,m as _t}from"./chunk-VLZGVSQK.js";import{A as me,Ba as ho,Ca as mo,Da as po,E as T,F as Re,G as be,H as Ce,I as Te,J as fe,L as Ee,M as Q,N as jt,O as He,P as qt,Q as Qt,R as Yt,S as $t,T as Se,U as Xt,V as Zt,W as lt,Z as Kt,_ as Jt,a as De,aa as eo,b as kt,ba as je,ca as to,d as Ut,e as Ne,f as Oe,fa as ct,g as ye,ga as ut,h as Bt,ha as ft,i as Gt,ia as oo,j as Ft,ja as ro,k as We,ka as ao,l as zt,la as io,m as Lt,n as it,o as st,oa as dt,p as we,pa as so,q as It,qa as no,r as nt,s as Nt,sa as lo,t as Ot,u as ie,ua as co,v as Wt,va as uo,w as Vt,wa as ht,x as Ve,xa as fo,y as ve}from"./chunk-IDH3P6Q6.js";import{b as Ct,h as St}from"./chunk-3Z57UFJE.js";function go(s,e,r){let a=[],n=[],t=[],O=Math.PI*2,te=129,_=()=>(te=Math.imul(te,1664525)+1013904223>>>0)/4294967296;function k(d,c,l,u,g=1,v=0,x=g){let o=a.length/3;a.push(...d,...c,...l,...u),t.push(0,0,v,g,1,0,v,g,1,1,v,x,0,1,v,x),n.push(o,o+1,o+2,o,o+2,o+3)}function re(d,c,l=0){let u=Math.sin(l),g=Math.cos(l);return(v,x,o)=>[d+v*g+o*u,x,c+o*g-v*u]}function q(d,c,l,u,g,v=1,x=0){let o=-l/2,p=l/2,i=g/2,m=c+u;k(d(o,c,i),d(p,c,i),d(p,m,i),d(o,m,i),v,x),k(d(p,c,-i),d(o,c,-i),d(o,m,-i),d(p,m,-i),v,x),k(d(o,c,-i),d(o,c,i),d(o,m,i),d(o,m,-i),v,x),k(d(p,c,i),d(p,c,-i),d(p,m,-i),d(p,m,i),v,x),k(d(o,m,i),d(p,m,i),d(p,m,-i),d(o,m,-i),v*1.28,x),k(d(o,c,-i),d(p,c,-i),d(p,c,i),d(o,c,i),v*.38,x)}function D(d,c,l,u,g,v,x=1,o=0){q(re(d,l),c,u,g,v,x,o)}function B(d,c,l,u=24,g=0){let v=(o,[p,i])=>[d+i*Math.sin(o*O/u),p,c+i*Math.cos(o*O/u)],x=l[0];for(let o=1;o<l.length;o++){let p=l[o];for(let i=0;i<u;i++)k(v(i,x),v(i+1,x),v(i+1,p),v(i,p),x[2],g,p[2]);x=p}}function S(d,c,l,u,g){B(d,c,[[l,g,1],[l+u*.13,g*.72,1.42],[l+u*.23,g*.8,.75],[l+u*.82,g*.14,.94],[l+u*.86,g*.29,1.6],[l+u,.004,1]],8,1)}function $(d,c,l,u){D(d,l-.14,c,.036,.99,.036,1,3);let g=(v,x)=>[d+v*u,l+.76-x*.46-v*.27,c];for(let v=0;v<20;v++){let x=v/20,o=(v+1)/20,p=i=>Math.max(0,i-.62)*.94;for(let i of[0,.5])k(g(x,i+.5-(i?0:p(x))),g(o,i+.5-(i?0:p(o))),g(o,i+(i?p(o):0)),g(x,i+(i?p(x):0)),1,4),t[t.length-16]=t[t.length-4]=x,t[t.length-12]=t[t.length-8]=o}}function H(d,c,l,u,g){let v=(x,o,p,i,m,R)=>k(d(-x,o,i),d(x,o,i),d(x,p,i),d(-x,p,i),m,R);v(l*.77,c-.035,c+u*1.06,.014,1.44,2),v(l*.6,c,c+u,.023,g,2),v(l*.89,c-.054,c,.046,1.6,0)}function C(d,c,l,u,g,v=!1){let x=[[-4,1.24,.62],[.45,1.24,.8],[1,1.08,.78],[1.08,1.12,1.32],[1.17,1,.62],[u-l*.67,1,1.08],[u-l*.45,1,.42],[u-l*.39,1.06,.76],[u-l*.23,1.16,.51],[u-l*.16,1.18,1.4],[u-l*.13,1.12,.66],[u,1.12,.9],[u+.055,1.18,1.52],[u+.11,1.18,1.3],[u+.11,.01,1]];B(d,c,[[-4,l*1.82,.47],[.6,l*1.68,.62],[1.19,l*1.32,.89],[1.28,l*1.38,1.21],[1.39,l*1.17,1.4],[1.53,l*.98,.71]],16),B(d,c,x.map(([i,m,R])=>[i,l*m,R]));let o=(i,m)=>B(d,c,[[i-.07,l,.52],[i,l*m,1.18],[i+.065,l*m,1.35],[i+.09,l,.56]]);for(let i=u-1.89*l;i>1.32;i-=1.45*l)o(i,1.065);for(let i=0;i<16;i++){let m=i*O/16,R=re(d,c,m),ee=(le,N,L,ce,oe,X)=>{let[xe,,de]=R(0,N,l*le);q(re(xe,de,m),N,L,ce,oe,X)};if(ee(1.035,u-.54*l,.125*l,.42*l,.17*l,.81),g||(ee(1.04,u+.1,.25*l,.32*l,.23*l,.9),ee(1.04,u+.1+.32*l,.28*l,.055,.27*l,1.38)),i%4===0)ee(.995,0,.17*l,u-.5*l,.22*l,1.07),ee(1.06,.35,.28*l,1.17,.37*l,.74);else if(Math.cos(m)>-.55){let[le,,N]=R(0,0,l);for(let L=0;L<3;L++){let ce=u-l*(1.63+L*1.45);if(ce<1.25)break;L&&i%2||H(re(le,N,m),ce,l*.147,l*(L?.53:.83),_()<.34?.6+_()*.55:0)}}}if(!g)return;B(d,c,[[0,1.29,.32],[.022,1.29,1.38],[.105,.94,.96],[.3,.68,.77],[.32,.73,1.25],[.345,.66,.76],[.8,.19,.88],[.83,.21,1.52],[.86,.14,.78],[1,.014,1.16]].map(([i,m,R])=>[u+.1+g*i,l*m,R]),24,1);for(let i=0;i<8;i++){let m=i*O/8,[R,,ee]=re(d,c,m)(0,0,.99*l);S(R,ee,u-.04,.47*g,.139*l)}v?$(d,c,u+g,1.4+l*.63):S(d,c,u+g,.64,.069)}function I(d,c,l,u,g,v){let x=2*u+v,o=g+1.38*u+.19;for(let m=0;m<=l;m++){let le=function(N,L,ce){let oe=N*Math.PI/24,X=N<12?1:-1;return[ee+L*Math.cos(oe),g+L*(Math.sin(oe)+.38*(1-X*Math.cos(oe))),c+ce]},R=d+m*x;D(R,-3,c,v,o+3,1.68,.78),B(R,c,[[-4,2.72,.32],[1.4,2.09,.81],[1.78,1.72,1.23],[1.83,1.78,1.32],[1.93,1.61,.7],[2.07,.76,.62]],10),D(R,-3,c+.74,v*.59,o+3,.75,1.05),D(R,-3,c,v+.52,4.15,2.65,.67);for(let N of[1.12,g-.16,o-.21])D(R,N,c,v+.22,.19,2.32,1.36),D(R,N+.19,c,v+.32,.065,2.43,1.68);S(R,c+.89,o+.28,1.38+(m%3===0?.87:0),.29);for(let N of[-1,1]){let L=R+N*v*.34;D(L,g-.04,c+1.07,.14,o-g+.52,.22,1.52),S(L,c+1.07,o+.48,.7,.14),H(re(L-N*.21,c+1.126),o-1.28,.145,.97,m%3===1?.52:0)}if(m===l)break;let ee=R+x/2;for(let N=0;N<24;N++){let L=le(N,u,.84),ce=le(N+1,u,.84);k(L,[L[0],o,L[2]],[ce[0],o,ce[2]],ce,.78),k(L,ce,le(N+1,u,-.84),le(N,u,-.84),.32);let oe=.9+_()*.45;for(let[X,xe,de,ue]of[[-.075,.015,.88,.38],[.015,.165,.92,oe],[.165,.22,.94,1.54]])k(le(N,u+X,de),le(N,u+xe,de),le(N+1,u+xe,de),le(N+1,u+X,de),ue)}D(ee,o-.55,c+.935,.24,.56,.15,1.47),D(ee,o-.31,c+1.01,.32,.15,.09,1.21);for(let N of[-1,1]){let L=ee+N*(u-.25);D(L,g+.28,c+.86,.128,o-g-.28,.16,1.23)}}let p=d+l*x/2,i=l*x+v;D(p,o,c,i,.16,2.12,1.32),D(p,o+.16,c,i,.24,1.8,.48),D(p,o+.4,c,i,.09,2,1.4);for(let m=0;m<l*x;m+=.46)D(d+m,o+.49,c+.77,.15,.28,.17,.9);D(p,o+.77,c+.77,i,.085,.22,1.16)}function z(d,c,l,u){D(d,-2,c-2.5,l,u+2,5,.9);let g=u+.64*l;k([d-l/2,u,c],[d+l/2,u,c],[d+.001,g,c],[d-.001,g,c],1);for(let o of[-1,1]){let p=d+o*(l*.5+.19),i=[p,u-.12,c+.18],m=[d,g+.2,c+.18];k(o>0?i:m,o>0?m:i,o>0?[d,g+.2,c-5]:[p,u-.12,c-5],o>0?[p,u-.12,c-5]:[d,g+.2,c-5],.8,1),k([Math.min(d,p),o>0?g:u-.25,c+.2],[Math.max(d,p),o>0?u-.25:g,c+.2],o>0?i:m,o>0?m:i,1.38);let R=d+o*(l/2-.12);D(R,-1,c,.46,u+1.7,.82,1.18),S(R,c,u+.7,2.15,.32)}for(let o of[-1,1]){let p=(i,m)=>[d+o*i*l,u+.64*l-1.28*i*l+m,c+.18];for(let[i,m]of[[-.44,.11],[-.22,.085]]){let R=o>0?0:.51,ee=.51-R;k(p(R,i),p(ee,i),p(ee,i+m),p(R,i+m),1.65)}for(let i=1;i<5;i++){let m=d+o*l*i*.072,R=l*(.31-i*.065);H(re(m,c+.06),u+l*.19,l*.039,R,0)}for(let i of[.32,.44]){let m=d+o*l*i;D(m,0,c+.07,.135,u+.19,.25,1.36),D(m,u+.19,c+.07,.21,.16,.32,1.64),S(m,c+.07,u+.35,.88,.13)}}let v=l*.223,x=u-.44;for(let o=0;o<40;o++){let p=(i,m)=>[d+m*v*Math.cos(i*O/40),x+m*v*Math.sin(i*O/40),c+.09];for(let[i,m,R]of[[.95,1.02,.42],[1.02,1.13,1.39],[1.13,1.17,.6]])k(p(o,i),p(o,m),p(o+1,m),p(o+1,i),R+.16*_())}k([d-v,x-v,c+.04],[d+v,x-v,c+.04],[d+v,x+v,c+.04],[d-v,x+v,c+.04],1,7);for(let o=-2;o<=2;o++)H(re(d+o*l*.122,c+.05),u-l*.89,l*.079,l*.51,_()*.65+.23);D(d,u-l*.92,c,l,.12,.46,1.47),S(d,c,g,.99,.12)}I(-39.9,-64,10,3.32,2.45,1.34),I(7.15,-38,4,2.04,1.53,.89),I(-26,-43,3,1.93,1.87,.86),D(-16,0,-65,16,7.4,9,.65),z(-15.5,-54,5.35,9.66),z(-22.4,-60,3.7,7.36),z(29,-65,4.4,7.4);for(let d of[[-16.2,-66,1.64,12.55,5.54,!0],[-19.1,-64,1.23,11.35,3.63],[-12.8,-64,.86,10.87,4.55],[-24,-63,1.19,9.28,3.56,!0],[-8.86,-58,1.29,8.61,2.94],[-10.7,-62,.78,9.75,3.43],[-19.3,-56,1.32,9.24,3.41],[-11.6,-55,1.06,8.38,0],[-7.05,-61,.81,7.94,1.91],[25,-69,1.16,7.37,0],[30.85,-70,1.32,8.89,3.45],[34,-72,1.45,9.85,4.15,!0],[7.15,-38,1.31,5.56,0],[17.09,-38,.93,5.74,2.14],[-11.84,-43,1.34,6.11,0],[-21.28,-43,1.28,6.57,2.44]])C(...d);function E(d,c,l,u){let g=[[],[],[]],v=u<.65?6:10;for(let x=0;x<v;x++){let o=O*x/v,p=Math.sin(o)*u,i=Math.cos(o)*u,m=.43+.53*_();g[0].push([d+p*1.18,-.96,c+i*1.18]),g[1].push([d+p*m,l*(.23+_()*.68),c+i*m]),g[2].push([d+p*m*.49-.14*u,l*(.68+.36*_()),c+i*m*.49])}for(let x=0;x<v;x++){let o=(x+1)%v;for(let p=0;p<2;p++){let i=g[p],m=g[p+1];k(i[x],i[o],m[o],m[x],.46+_()*.38,6)}k(g[2][x],g[2][o],[d,l,c],[d,l,c],.9,6)}}function W(d,c,l,u){let g=(_()-.5)*.17;for(let v=0;v<10;v++){let x=v*.087,o=(.14+_()*.13)*(1-x)*u,p=d+g*u*x,i=l+x*u,m=.31*u*(1-.53*x);k([p-o,i,c],[p+o,i+.03*u,c],[p+.08*o,i+m,c],[p-.08*o,i+m,c],.29+_()*.47,5)}}for(let d of[-1,1])for(let c=0;c<3;c++)for(let l=0;l<24;l++){let u=l/23,g=d*(4.6+c*2.3+u*(12+c*6)),v=-19-c*13-_()*4,x=.26+u**.83*(2.68+c*2.32)*(.67+_()*.47);if(E(g,v,x,.82+_()*1.42),l>3)for(let o=0;o<3;o++)W(g+_()-.5,v,x*.73,.65+_()*2.6)}for(let d of[-1,1])for(let c=0;c<60;c++){let l=d*(3.4+_()*11.5),u=-15-_()*6,g=.12+.53*_();E(l,u,g*.84,g),c%3===0&&W(l,u,.02,g*2.4)}let P=new Te;P.setAttribute("position",new Ce(a,3)),P.setAttribute("detail",new Ce(t,4)),P.setIndex(n),P.computeVertexNormals();let K=new Q({uniforms:{uFog:{value:s.fog},uRim:{value:s.rim},uDay:e,uTime:r},vertexShader:`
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
      }`}),J=new fe(P,K);return J.name="Citadel",J}var qe={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var se=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Go=new qt(-1,1,1,-1,0,1),mt=class extends Te{constructor(){super(),this.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ce([0,2,0,0,2,0],2))}},Fo=new mt,pe=class{constructor(e){this._mesh=new fe(Fo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Go)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ae=class extends se{constructor(e,r){super(),this.textureID=r!==void 0?r:"tDiffuse",e instanceof Q?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ee.clone(e.uniforms),this.material=new Q({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new pe(this.material)}render(e,r,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var _e=class extends se{constructor(e,r){super(),this.scene=e,this.camera=r,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,r,a){let n=e.getContext(),t=e.state;t.buffers.color.setMask(!1),t.buffers.depth.setMask(!1),t.buffers.color.setLocked(!0),t.buffers.depth.setLocked(!0);let f,w;this.inverse?(f=0,w=1):(f=1,w=0),t.buffers.stencil.setTest(!0),t.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),t.buffers.stencil.setFunc(n.ALWAYS,f,4294967295),t.buffers.stencil.setClear(w),t.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),t.buffers.color.setLocked(!1),t.buffers.depth.setLocked(!1),t.buffers.color.setMask(!0),t.buffers.depth.setMask(!0),t.buffers.stencil.setLocked(!1),t.buffers.stencil.setFunc(n.EQUAL,1,4294967295),t.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),t.buffers.stencil.setLocked(!0)}},Qe=class extends se{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ye=class{constructor(e,r){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),r===void 0){let a=e.getSize(new ie);this._width=a.width,this._height=a.height,r=new ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:we}),r.texture.name="EffectComposer.rt1"}else this._width=r.width,this._height=r.height;this.renderTarget1=r,this.renderTarget2=r.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ae(qe),this.copyPass.material.blending=Oe,this.clock=new no}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,r){this.passes.splice(r,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let r=this.passes.indexOf(e);r!==-1&&this.passes.splice(r,1)}isLastEnabledPass(e){for(let r=e+1;r<this.passes.length;r++)if(this.passes[r].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let r=this.renderer.getRenderTarget(),a=!1;for(let n=0,t=this.passes.length;n<t;n++){let f=this.passes[n];if(f.enabled!==!1){if(f.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),f.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),f.needsSwap){if(a){let w=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(w.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(w.EQUAL,1,4294967295)}this.swapBuffers()}_e!==void 0&&(f instanceof _e?a=!0:f instanceof Qe&&(a=!1))}}this.renderer.setRenderTarget(r)}reset(e){if(e===void 0){let r=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=r.width,this._height=r.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,r){this._width=e,this._height=r;let a=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(a,n),this.renderTarget2.setSize(a,n);for(let t=0;t<this.passes.length;t++)this.passes[t].setSize(a,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $e=class extends se{constructor(e,r,a=null,n=null,t=null){super(),this.scene=e,this.camera=r,this.overrideMaterial=a,this.clearColor=n,this.clearAlpha=t,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new T}render(e,r,a){let n=e.autoClear;e.autoClear=!1;let t,f;this.overrideMaterial!==null&&(f=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(t=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(t),this.overrideMaterial!==null&&(this.scene.overrideMaterial=f),e.autoClear=n}};var xo={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new T(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Pe=class s extends se{constructor(e,r,a,n){super(),this.strength=r!==void 0?r:1,this.radius=a,this.threshold=n,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new T(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let t=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);this.renderTargetBright=new ve(t,f,{type:we}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let F=0;F<this.nMips;F++){let Y=new ve(t,f,{type:we});Y.texture.name="UnrealBloomPass.h"+F,Y.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(Y);let j=new ve(t,f,{type:we});j.texture.name="UnrealBloomPass.v"+F,j.texture.generateMipmaps=!1,this.renderTargetsVertical.push(j),t=Math.round(t/2),f=Math.round(f/2)}let w=xo;this.highPassUniforms=Ee.clone(w.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Q({uniforms:this.highPassUniforms,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader}),this.separableBlurMaterials=[];let h=[3,5,7,9,11];t=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);for(let F=0;F<this.nMips;F++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(h[F])),this.separableBlurMaterials[F].uniforms.invSize.value=new ie(1/t,1/f),t=Math.round(t/2),f=Math.round(f/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=r,this.compositeMaterial.uniforms.bloomRadius.value=.1;let y=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=y,this.bloomTintColors=[new me(1,1,1),new me(1,1,1),new me(1,1,1),new me(1,1,1),new me(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let A=qe;this.copyUniforms=Ee.clone(A.uniforms),this.blendMaterial=new Q({uniforms:this.copyUniforms,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,blending:ye,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new T,this.oldClearAlpha=1,this.basic=new Re,this.fsQuad=new pe(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,r){let a=Math.round(e/2),n=Math.round(r/2);this.renderTargetBright.setSize(a,n);for(let t=0;t<this.nMips;t++)this.renderTargetsHorizontal[t].setSize(a,n),this.renderTargetsVertical[t].setSize(a,n),this.separableBlurMaterials[t].uniforms.invSize.value=new ie(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2)}render(e,r,a,n,t){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let f=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),t&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=a.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let w=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this.fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=w.texture,this.separableBlurMaterials[h].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this.fsQuad.render(e),w=this.renderTargetsVertical[h];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,t&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=f}getSeperableBlurMaterial(e){let r=[];for(let a=0;a<e;a++)r.push(.39894*Math.exp(-.5*a*a/(e*e))/e);return new Q({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:r}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Q({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Pe.BlurDirectionX=new ie(1,0);Pe.BlurDirectionY=new ie(0,1);var wo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xe=class extends se{constructor(){super();let e=wo;this.uniforms=Ee.clone(e.uniforms),this.material=new oo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new pe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,r,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Wt.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ft?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===We?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lt&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var To={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};var Ze=class extends se{constructor(e,r,a){super(),this.scene=e,this.camera=r;let n=a.focus!==void 0?a.focus:1,t=a.aperture!==void 0?a.aperture:.025,f=a.maxblur!==void 0?a.maxblur:1;this.renderTargetDepth=new ve(1,1,{minFilter:st,magFilter:st,type:we}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new $t,this.materialDepth.depthPacking=It,this.materialDepth.blending=Oe;let w=To,h=Ee.clone(w.uniforms);h.tDepth.value=this.renderTargetDepth.texture,h.focus.value=n,h.aspect.value=r.aspect,h.aperture.value=t,h.maxblur.value=f,h.nearClip.value=r.near,h.farClip.value=r.far,this.materialBokeh=new Q({defines:Object.assign({},w.defines),uniforms:h,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader}),this.uniforms=h,this.fsQuad=new pe(this.materialBokeh),this._oldClearColor=new T}render(e,r,a){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let n=e.getClearAlpha(),t=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=a.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(n),e.autoClear=t}setSize(e,r){this.materialBokeh.uniforms.aspect.value=e/r,this.renderTargetDepth.setSize(e,r)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};var Eo=new me(.3,.15,-1).normalize(),Be=Eo.clone(),et={value:0},yo={value:1},vt={value:0},U={zenith:new T(197903),horizon:new T(1647948),moonGlow:new T(9414896),fog:new T(1977172),haze:new T(3622260),ground:new T(.085,.09,.115),groundLight:new T(.17,.175,.21),mist:new T(9019338),disc:new T(1,.99,.95),rim:new T(10270975).multiplyScalar(.8),band:new T(0)},gt={band:new T(0),zenith:new T(2045012),horizon:new T(8689062),moonGlow:new T(16764822),haze:new T(6253176),mist:new T(10331826),disc:new T(2.6,2.15,1.5),rim:new T(14268815).multiplyScalar(.5),ridgeNear:new T(5200230),ridgeFar:new T(6252917),key:new T(16770244),fill:new T(11845844),hemiSky:new T(9016744),hemiGround:new T(2565151)},zo={band:new T(13662286),zenith:new T(1711410),horizon:new T(9524054),moonGlow:new T(16752736),fog:new T(8673125),haze:new T(5523030),mist:new T(9863306),disc:new T(1.3,.85,.55),rim:new T(16751196).multiplyScalar(.9),ridgeNear:new T(3813956),ridgeFar:new T(5390415),key:new T(16751194),fill:new T(11049144),hemiSky:new T(6182e3),hemiGround:new T(1380366)};gt.fog=gt.horizon.clone().multiplyScalar(1.35);function Ke(s,e){let r=Math.sin(s*127.1+e*311.7)*43758.5453;return r-Math.floor(r)}function Lo(s,e){let r=Math.floor(s),a=Math.floor(e),n=s-r,t=e-a,f=n*n*(3-2*n),w=t*t*(3-2*t),h=Ke(r,a),y=Ke(r+1,a),A=Ke(r,a+1),F=Ke(r+1,a+1);return h+(y-h)*f+(A-h)*w+(h-y-A+F)*f*w}function ke(s,e,r=5){let a=0,n=.5,t=1;for(let f=0;f<r;f++)a+=n*Lo(s*t,e*t),t*=2.03,n*=.5;return a}var Je=(s,e,r)=>{let a=Math.min(Math.max((r-s)/(e-s),0),1);return a*a*(3-2*a)},Tt=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function Co(){return new Q({side:Ut,depthWrite:!1,fog:!1,uniforms:{uMoon:{value:Be},uDay:et,uScale:yo,uTime:vt,uZenith:{value:U.zenith},uHorizon:{value:U.horizon},uGlow:{value:U.moonGlow},uDisc:{value:U.disc},uBand:{value:U.band}},vertexShader:`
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
      }`})}function Io(s=5200){let e=new Float32Array(s*3),r=new Float32Array(s),a=new Float32Array(s);for(let f=0;f<s;f++){let w=Math.random(),h=Math.random()*.85+.1,y=w*Math.PI*2,A=h,F=Math.sqrt(1-A*A);e.set([Math.cos(y)*F*180,A*180,Math.sin(y)*F*180],f*3),r[f]=Math.pow(Math.random(),6)*3+1.1,a[f]=Math.random()*100}let n=new Te;n.setAttribute("position",new be(e,3)),n.setAttribute("aSize",new be(r,1)),n.setAttribute("aPhase",new be(a,1));let t=new Q({transparent:!0,depthWrite:!1,fog:!1,blending:ye,uniforms:{uTime:{value:0},uPR:{value:1},uMoon:{value:Be},uDay:et},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), vA * smoothstep(0.5, 0.0, r)); }`});return new je(n,t)}var No=`
  uniform vec3 uHaze; uniform float uHazeA, uHazeT;
  void applyHaze(inout vec3 col, vec3 w){
    float h = exp(-max(w.y, 0.0) * 0.42) * smoothstep(12.0, 34.0, length(w.xz - cameraPosition.xz));
    h *= 0.55 + 0.6 * fbm(w.xz * 0.045 + 2.0 + vec2(uHazeT * 0.02, uHazeT * 0.004));
    float bank = vn(vec2(w.x * 0.035 + uHazeT * 0.03, w.z * 0.16 + 4.0));
    h *= 0.7 + 0.6 * smoothstep(0.35, 0.8, bank) * exp(-max(w.y, 0.0) * 0.25);
    col = mix(col, uHaze, clamp(h * uHazeA, 0.0, 1.0));
  }
`,xt={uHaze:{value:U.haze},uHazeA:{value:.85},uHazeT:{value:0}},Oo=typeof createImageBitmap<"u"&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent);function Wo(s,e,r){let a=new Vt;return a.userData.loaded=new Promise(n=>{let t=f=>{a.image=f,a.needsUpdate=!0,n()};Oo?(a.flipY=!1,fetch(s).then(f=>f.ok?f.blob():Promise.reject(f.status)).then(f=>createImageBitmap(f,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(t,n)):new ao().load(s,t,void 0,n)}),a.wrapS=a.wrapT=it,a.anisotropy=r,e&&(a.colorSpace=nt),a}var Vo=`
  vec3 groundShade(vec2 p){
    float n = fbm(vec2(p.x * 0.3 + 11.0, p.y * 0.3));
    return mix(uGShadeA, uGShadeB, smoothstep(0.35, 0.75, n) * 0.8);
  }
`,jo=`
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
`,Ue={at:new me,color:new T,amount:{value:0},reach:{value:1}};function So(s,e,r){s.onBeforeCompile=a=>{Object.assign(a.uniforms,e,xt),r&&(a.defines={...a.defines,GROUND_IMPACT:""}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGDiff, uGNor, uGArm;
        uniform vec3 uGShadeA, uGShadeB;
        uniform float uGNs, uEarthL, uGMapIn;
        varying vec3 vGW;
        ${Tt}
        ${Vo}
        ${No}
        ${jo}`).replace("#include <fog_fragment>",`gl_FragColor.rgb += crackGlow(vGW.xz);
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
        }`)},s.customProgramCacheKey=()=>r?"ground-impact":"ground"}var qo="assets/textures/brown_mud_rocks_01/",Qo={uGDiff:["diff",!0],uGNor:["nor_gl",!1],uGArm:["arm",!1]},Yo={256:"webp",512:"webp","1k":"jpg","2k":"jpg"};function $o(s,e){return Object.fromEntries(Object.entries(Qo).map(([r,[a,n]])=>[r,Wo(`${qo}${a}_${s}.${Yo[s]}`,n,e)]))}function Xo(){let s=(e,r,a,n)=>{let t=new Kt(new Uint8Array([e,r,a,255]),1,1);return t.wrapS=t.wrapT=it,n&&(t.colorSpace=nt),t.needsUpdate=!0,t};return{uGDiff:{value:s(128,128,128,!0)},uGNor:{value:s(128,128,255,!1)},uGArm:{value:s(255,255,0,!1)},uGMapIn:{value:0},uGShadeA:{value:U.ground},uGShadeB:{value:U.groundLight},uGNs:{value:1.15},uEarthL:{value:(.0423+.0335+.0222)/3},uCrackAt:{value:Ue.at},uCrackCol:{value:Ue.color},uCrackA:Ue.amount,uCrackR:Ue.reach}}function Zo(s){let e=new He(96,96,96,96),r=h=>h+Math.sign(h)*Math.pow(Math.max(0,Math.abs(h)-12)/36,2)*72;e.rotateX(-Math.PI/2);let a=e.attributes.position,n=new Float32Array(a.count*3),t=new T;for(let h=0;h<a.count;h++){let y=r(a.getX(h)),A=r(a.getZ(h));a.setX(h,y),a.setZ(h,A);let F=Math.hypot(y,(A+2)*1.15),Y=Je(9,24,F),j=(ke(y*.045,A*.045)-.5)*2.4*Y;j+=(ke(y*.5,A*.5)-.5)*.07,j+=Je(30,110,F)*ke(y*.02+7,A*.02)*9,a.setY(h,j);let O=ke(y*.3+11,A*.3);t.copy(U.ground).lerp(U.groundLight,Je(.35,.75,O)*.8),n.set([t.r,t.g,t.b],h*3)}e.setAttribute("color",new be(n,3)),e.computeVertexNormals();let f=new ro({vertexColors:!0,roughness:1,metalness:0,side:Ne});So(f,s,!1);let w=new fe(e,f);return w.receiveShadow=!0,w}function Ko(s,e){s.name!=="impact_earth"||s.userData.grounded||(s.userData.grounded=!0,s.vertexColors=!0,s.roughness=1,So(s,e,!0),s.needsUpdate=!0)}function Jo(){let s=new Se;return[{z:-95,base:0,amp:12,f:.02,seed:5,color:1055293},{z:-150,base:4,amp:22,f:.012,seed:9,color:1253190}].reverse().forEach(r=>{let a=new ct;a.moveTo(-320,-20);for(let t=-320;t<=320;t+=4)a.lineTo(t,r.base+ke(t*r.f+r.seed,r.seed)*r.amp);a.lineTo(320,-20);let n=new fe(new ut(a),new Re({color:r.color,fog:!1}));n.userData.near=r.z===-95,n.position.z=r.z,s.add(n)}),s}var Mo=Array.from({length:7},()=>new Ve(0,0,0,0));function bo(s,e,r,a){let n=new Q({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uColor:{value:U.mist},uAlpha:{value:r},uSpeed:{value:a},uScale:{value:e},uHoles:{value:Mo}},vertexShader:`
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
      }`}),t=new fe(new He(70,50),n);return t.rotation.x=-Math.PI/2,t.position.set(0,s,-6),t.renderOrder=2,t}function er(s=360){let e=new Float32Array(s*3),r=new Float32Array(s);for(let t=0;t<s;t++)e.set([(Math.random()-.5)*22,Math.random()*3.2+.2,Math.random()*-12+3],t*3),r[t]=Math.random()*100;let a=new Te;a.setAttribute("position",new be(e,3)),a.setAttribute("aSeed",new be(r,1));let n=new Q({transparent:!0,depthWrite:!1,blending:ye,uniforms:{uTime:{value:0},uPR:{value:1},uAlpha:{value:1},uBeacon:{value:new Ve(0,0,0,0)},uTint:{value:new T}},vertexShader:`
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
        gl_FragColor = vec4(colour, vA * pow(1.0 - r * 2.0, 2.0)); }`});return new je(a,n)}function tr(s=44){let e=new Float32Array(s*3),r=new Float32Array(s);for(let t=0;t<s;t++)e.set([(Math.random()-.5)*24,Math.random()*3+.15,Math.random()*-13+4],t*3),r[t]=Math.random()*100;let a=new Te;a.setAttribute("position",new be(e,3)),a.setAttribute("aSeed",new be(r,1));let n=new Q({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:0},uPR:{value:1},uColor:{value:new T}},vertexShader:`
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
        gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.15, r) * 0.7); }`});return new je(a,n)}function or(s=3){let e=new ct;e.moveTo(0,-.05),e.quadraticCurveTo(.032,-.01,0,.05),e.quadraticCurveTo(-.032,-.01,0,-.05);let r=new ut(e,4),a=new so().copy(r);a.instanceCount=s,a.setAttribute("aSeed",new Jt(new Float32Array(Array.from({length:s},(f,w)=>w*.37+Math.random()*.2)),1));let n=new Q({side:Ne,uniforms:{uTime:{value:0},uWind:{value:0},uColor:{value:new T}},vertexShader:`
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
      void main(){ gl_FragColor = vec4(uColor * vShade, 1.0); }`}),t=new fe(a,n);return t.frustumCulled=!1,t}var pt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",wt=class extends se{constructor(){super(),this.needsSwap=!1,this.enabled=!1;let e={type:we,depthBuffer:!1};this.rtA=new ve(1,1,e),this.rtB=new ve(1,1,e),this.light=new ie(.5,.5),this.aspect=1,this.mask=new Q({uniforms:{tColor:{value:null},tDepth:{value:null},uLight:{value:this.light},uAspect:{value:1},uFloor:{value:new T}},vertexShader:pt,fragmentShader:`
        uniform sampler2D tColor, tDepth; uniform vec2 uLight; uniform float uAspect; uniform vec3 uFloor; varying vec2 vUv;
        void main(){
          float sky = step(0.99999, texture2D(tDepth, vUv).x);
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float near = exp(-dot(d, d) * 14.0);
          vec3 c = texture2D(tColor, vUv).rgb;
          // only what outshines the plain sky: the disc and its halo
          c = max(min(c, vec3(3.0)) - uFloor, 0.0);
          gl_FragColor = vec4(c * sky * near, 1.0);
        }`,depthTest:!1,depthWrite:!1});let r=a=>new Q({uniforms:{tIn:{value:null},uLight:{value:this.light},uStep:{value:a}},vertexShader:pt,fragmentShader:`
        uniform sampler2D tIn; uniform vec2 uLight; uniform float uStep; varying vec2 vUv;
        void main(){
          vec2 dv = (uLight - vUv) * uStep;
          float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec2 uv = vUv + dv * j;
          vec3 acc = vec3(0.0); float w = 1.0, sum = 0.0;
          for (int i = 0; i < 16; i++) { acc += texture2D(tIn, uv).rgb * w; sum += w; w *= 0.93; uv += dv; }
          gl_FragColor = vec4(acc / sum, 1.0);
        }`,depthTest:!1,depthWrite:!1});this.blurA=r(.045),this.blurB=r(.012),this.add=new Q({uniforms:{tIn:{value:null},uTint:{value:new T},uStrength:{value:0},uLight:{value:this.light},uAspect:this.mask.uniforms.uAspect},vertexShader:pt,fragmentShader:`
        uniform sampler2D tIn; uniform vec3 uTint; uniform float uStrength, uAspect; uniform vec2 uLight; varying vec2 vUv;
        void main(){
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float r = length(d);
          // kept off the disc itself, so the moon stays crisp and the shafts start beside it
          gl_FragColor = vec4(texture2D(tIn, vUv).rgb * uTint * uStrength * exp(-r * 1.6) * mix(0.18, 1.0, smoothstep(0.03, 0.16, r)), 1.0);
        }`,blending:ye,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new pe(this.mask)}setSize(e,r){this.rtA.setSize(Math.max(1,e>>1),Math.max(1,r>>1)),this.rtB.setSize(Math.max(1,e>>1),Math.max(1,r>>1)),this.mask.uniforms.uAspect.value=e/Math.max(r,1)}render(e,r,a){let n=this.quad;this.mask.uniforms.tColor.value=a.texture,this.mask.uniforms.tDepth.value=a.depthTexture,n.material=this.mask,e.setRenderTarget(this.rtA),n.render(e),this.blurA.uniforms.tIn.value=this.rtA.texture,n.material=this.blurA,e.setRenderTarget(this.rtB),n.render(e),this.blurB.uniforms.tIn.value=this.rtB.texture,n.material=this.blurB,e.setRenderTarget(this.rtA),n.render(e),this.add.uniforms.tIn.value=this.rtA.texture,n.material=this.add;let t=e.autoClear;e.autoClear=!1,e.setRenderTarget(a),n.render(e),e.autoClear=t}};function rr(s){let e=new lt;e.add(new fe(new ft(50,48,24),Co()));let r=(t,f,w,h,y)=>{let A=new fe(new He(t,f),new Re({color:new T(13162239).multiplyScalar(w),side:Ne}));A.position.set(...h),A.lookAt(...y),e.add(A)};r(30,6,1.4,[0,18,14],[0,0,0]),r(26,7,.9,[0,3,30],[0,1.5,0]),r(4,26,2.2,[-20,6,-16],[0,2,0]),r(4,20,.7,[22,5,6],[0,2,0]);let a=new Qt(s),n=a.fromScene(e,.02,.1,100).texture;return a.dispose(),n}var ar={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new ie(1,1)},uGrade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`},ir={uniforms:{tDiffuse:{value:null},uRes:{value:new ie(1,1)},uStrata:{value:new Ve(0,0,1,0)},uCamY:{value:0},uFlare:{value:new me(.5,.5,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Ro(s,{lite:e,maxPR:r,reducedMotion:a}){let n=new Xt({canvas:s,antialias:!1,powerPreference:"high-performance"}),t=r;n.setPixelRatio(t),n.toneMapping=We,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=kt;let f=new lt;f.fog=new Zt(U.fog,.022),f.environment=rr(n),f.environmentIntensity=1.35;let w=new jt(30,1,.1,400),h=new fe(new ft(300,64,32),Co());h.renderOrder=-2;let y=Io();y.renderOrder=-1;let A=new Se;A.add(h,y);let F=Math.min(8,n.capabilities.getMaxAnisotropy()),Y=Xo(),j=0,O=new Se,te=new Se;te.visible=!1;let _=new Se,k=go(U,et,vt);_.add(k),O.add(_);let re=Jo();O.add(re,Zo(Y)),f.add(A,O,te);let q=bo(.14,.18,.16,.05),D=bo(.7,.1,.06,.03),B=er(),S=tr(520),$=or();O.add(q,D,B,S,$);let H=new dt(12374271,2.6);H.position.copy(Eo).multiplyScalar(30).setY(16),H.castShadow=!0;let C=e?1024:2048;H.shadow.mapSize.set(C,C),Object.assign(H.shadow.camera,{left:-12,right:12,top:10,bottom:-6,near:1,far:70}),H.shadow.bias=-4e-4,H.shadow.normalBias=.02;let I=new dt(10334440,1.25);I.position.set(3,4,9);let z=new io(2899322,329228,.5);O.add(H,I,z),f.add(H.target);let E=new Ye(n);for(let b of[E.renderTarget1,E.renderTarget2])b.depthTexture=new Yt(1,1);E.addPass(new $e(f,w));let W=new wt;E.addPass(W);let P=new Ze(f,w,{focus:4,aperture:0,maxblur:.006});P.materialDepth.name="dof-depth",P.enabled=!1,E.addPass(P);let K=new Pe(new ie(1,1),.5,.55,.88);E.addPass(K),E.addPass(new Xe);let J=new Ae(ir);J.enabled=!1,E.addPass(J);let d=new Ae(ar);E.addPass(d);function c(){let b=window.innerWidth,M=window.innerHeight;n.setSize(b,M,!1),E.setSize(b,M);let Z=n.getPixelRatio()*(e?.42:.6);K.setSize(Math.round(b*Z),Math.round(M*Z)),K.resolution.set(b,M),w.aspect=b/M;let ae=w.aspect<.9;_.position.set(ae?9:0,0,ae?-16:0),w.updateProjectionMatrix();let V=n.getPixelRatio();d.uniforms.uRes.value.set(b*V,M*V),J.uniforms.uRes.value.set(b*V,M*V),y.material.uniforms.uPR.value=V,B.material.uniforms.uPR.value=V*(M/900),S.material.uniforms.uPR.value=V*(M/900)}c();let l=new me,u=new me,g=0,v=0,x=0;function o(b){let M=Math.min(Math.max(b-v,0),.1);v=b;let Z=he.quality?.fx!==!1,ae=he.windPhase?.()??b*.07,V=.5+.5*Math.sin(ae*Math.PI*2);g+=M*(.35+.9*V),xt.uHazeT.value=b,S.visible=$.visible=Z,S.material.uniforms.uTime.value=$.material.uniforms.uTime.value=b,S.material.uniforms.uWind.value=$.material.uniforms.uWind.value=g;let ne=0;if(Z&&!X&&R>0&&(w.getWorldDirection(u),u.dot(Be)>.2)){l.copy(Be).multiplyScalar(100).add(w.position).project(w);let Me=Math.max(Math.abs(l.x),Math.abs(l.y));ne=R*Je(1.5,.95,Me),W.light.set(l.x*.5+.5,l.y*.5+.5)}W.enabled=ne>.002,W.add.uniforms.uStrength.value=ne,A.position.copy(w.position),vt.value=b,y.material.uniforms.uTime.value=b,x+=M*oe*(3.5+2*V),q.material.uniforms.uTime.value=b+x,D.material.uniforms.uTime.value=b+x,S.material.uniforms.uWind.value+=x*.54,j&&Y.uGMapIn.value<1&&(Y.uGMapIn.value=Math.min(1,Y.uGMapIn.value+M/1.2)),B.material.uniforms.uTime.value=b,d.uniforms.uTime.value=b,he.weather?.(b)}function p(b,M){P.enabled=M>.01,P.uniforms.focus.value=b,P.uniforms.aperture.value=M*.0035}let i={zenith:U.zenith.clone(),horizon:U.horizon.clone(),moonGlow:U.moonGlow.clone(),fog:U.fog.clone(),haze:U.haze.clone(),mist:U.mist.clone(),disc:U.disc.clone(),rim:U.rim.clone(),band:U.band.clone(),ridgeNear:new T(1055293),ridgeFar:new T(1253190),key:H.color.clone(),fill:I.color.clone(),hemiSky:z.color.clone(),hemiGround:z.groundColor.clone()},m={key:[H.intensity,4.2,3.4],keyY:[16,24,6],elev:[.15,.17,.11],fill:[I.intensity,1.3,1],hemi:[z.intensity,1.25,.8],density:[f.fog.density,.0145,.02],hazeA:[.85,.5,.8],exposure:[n.toneMappingExposure,.86,.98],bloom:[K.strength,.3,.38],env:[f.environmentIntensity,1.1,1],motes:[1,.25,.6],shafts:[.85,.5,.7]},R=0,ee={night:new T(.32,.36,.46),day:new T(.42,.4,.38)},le={night:new T(.035,.032,.035),day:new T(.16,.11,.07)},N=new T(722950),L=0,ce=0,oe=0,X=!1,xe=new T(15316600),de=(b,M)=>{b.copy(i[M]).lerp(gt[M],L).lerp(zo[M],ce)},ue=b=>{let[M,Z,ae]=m[b],V=M+(Z-M)*L;return V+(ae-V)*ce},ko=re.children.map(b=>[b.material,b.userData.near?"ridgeNear":"ridgeFar"]);function bt(){et.value=L;for(let M of["zenith","horizon","moonGlow","fog","haze","mist","disc","rim","band"])de(U[M],M);for(let[M,Z]of ko)de(M.color,Z),M.color.lerp(U.fog,.48);de(H.color,"key"),de(I.color,"fill"),de(z.color,"hemiSky"),de(z.groundColor,"hemiGround");let b=w.aspect<.9;yo.value=b?.55:1,Be.set(b?.174*w.aspect:Math.min(.297,w.aspect*.193),ue("elev")+(b?-.023:.012),-1).normalize(),H.position.set(.3,0,-1).normalize().multiplyScalar(30).setY(ue("keyY")),xt.uHazeA.value=ue("hazeA"),B.material.uniforms.uAlpha.value=ue("motes"),R=ue("shafts")*(b?.26:.7),W.add.uniforms.uTint.value.copy(U.moonGlow).lerp(U.disc,.5),W.mask.uniforms.uFloor.value.copy(U.horizon).multiplyScalar(1.6),S.material.uniforms.uColor.value.copy(ee.night).lerp(ee.day,L),U.mist.lerp(xe,.86*oe),U.haze.lerp(xe,.48*oe),U.horizon.lerp(xe,.39*oe),U.fog.lerp(xe,.36*oe),q.material.uniforms.uAlpha.value=.16+oe*.26,D.material.uniforms.uAlpha.value=.06+oe*.15,S.material.uniforms.uColor.value.lerp(xe,oe),S.geometry.setDrawRange(0,44+Math.round(476*oe)),$.material.uniforms.uColor.value.copy(le.night).lerp(le.day,L),d.uniforms.uGrade.value=X?0:1,K.strength=X?m.bloom[0]:ue("bloom"),f.environmentIntensity=X?m.env[0]:ue("env"),n.toneMappingExposure=X?m.exposure[0]:ue("exposure"),H.intensity=X?0:ue("key"),I.intensity=X?0:ue("fill"),z.intensity=X?0:ue("hemi"),f.fog.color.copy(X?N:U.fog),f.fog.density=X?.06:ue("density")}function Uo(b,M,Z=0){oe=Z,L=Math.min(1,Math.max(0,b)),ce=M??Math.pow(Math.sin(Math.PI*L),1.5)*.85,bt()}function tt(b){A.visible=O.visible=!b,te.visible=b,H.shadow.autoUpdate=!b,X=b,he.shadowHold=1,bt()}function Bo(b=!1){let M=n.getRenderTarget(),Z=X,ae=he.shadowHold,V=[E.readBuffer,E.writeBuffer,P.renderTargetDepth];for(let G of V)G.scissor.set(0,0,4,4),G.scissorTest=!0;let ne=[],Me=[],ot=new Set;f.traverse(G=>{(G.isMesh||G.isPoints||G.isSprite)&&G.frustumCulled&&(G.frustumCulled=!1,ne.push(G)),G.userData.landing&&!G.visible&&(G.visible=!0,Me.push(G));for(let Fe of[].concat(G.material||[]))Fe.userData.baseOpacity!==void 0&&ot.add(Fe)});let Et=()=>ot.forEach(G=>{G.transparent=!G.transparent,G.needsUpdate=!0}),yt=[];f.traverse(G=>{G.isLight&&G.castShadow&&(yt.push([G,G.shadow.autoUpdate]),G.shadow.autoUpdate=!0)});try{b!==X&&tt(b),n.setRenderTarget(E.readBuffer),n.shadowMap.needsUpdate=!1,n.render(f,w),n.shadowMap.needsUpdate=!0,n.render(f,w),b||P.render(n,E.writeBuffer,E.readBuffer),J.render(n,E.writeBuffer,E.readBuffer),!b&&ot.size&&(Et(),n.setRenderTarget(E.readBuffer),n.render(f,w),P.render(n,E.writeBuffer,E.readBuffer),Et())}finally{for(let G of V)G.scissorTest=!1;Z!==X&&tt(Z),he.shadowHold=Math.max(ae,1),yt.forEach(([G,Fe])=>{G.shadow.autoUpdate=Fe}),ne.forEach(G=>{G.frustumCulled=!0}),Me.forEach(G=>{G.visible=!1}),n.setRenderTarget(M)}}let he={parallel:n.extensions.has("KHR_parallel_shader_compile"),lite:e,renderer:n,scene:f,camera:w,composer:E,resize:c,update:o,setFocus:p,setUnderground:tt,setDaylight:Uo,mistHoles:Mo,crack:Ue,outdoor:O,underground:te,moon:H,skyColors:U,depthPass:P.materialDepth,rehearse:Bo,interactionPasses:[P,J],beacon(b,M){let{uBeacon:Z,uTint:ae}=B.material.uniforms,V=Z.value,ne=b?.root.position,Me=ne&&ne.x===V.x&&ne.z===V.z;ne&&!Me&&V.w<=.5&&(V.set(ne.x,ne.y,ne.z,V.w),ae.value.set(b.entry.accent)),V.w=Ot.clamp(V.w+M*(Me?2.6:-4.5),0,1)},shadowHold:1,quality:{dof:!0,fx:!0},windPhase:null,render:()=>{let b=J.uniforms;J.enabled=b.uStrata.value.w>0||b.uFlare.value.z>0,E.render()},post:J.uniforms,groundImpact:b=>Ko(b,Y),setShadowDetail(b){let M=b?C:C/2;H.shadow.mapSize.x!==M&&(H.shadow.mapSize.set(M,M),H.shadow.map?.dispose(),H.shadow.map=null,he.shadowHold=0)},async upgradeGround(b){let M=[0,256,512,"1k","2k"];if(!(M.indexOf(b)<=M.indexOf(j)||he.groundBusy)){he.groundBusy=!0;try{let Z=$o(b,F);if(await Promise.all(Object.values(Z).map(ae=>ae.userData.loaded)),Object.values(Z).some(ae=>!ae.image))return;await lo(he,Object.values(Z));for(let[ae,V]of Object.entries(Z)){let ne=Y[ae].value;Y[ae].value=V,ne.dispose()}a&&(Y.uGMapIn.value=1),j=b}finally{he.groundBusy=!1}}},shown:!1,ruins:null};return he.ruins=Promise.resolve(k),he}var Ao="kilic-ses",sr="assets/audio/",nr={wind:1,forge:1,hover:4,pull:1,plant:1,descend:1,hammer:4},lr={hover:.16,pull:.55,plant:.8,descend:.6,hammer:.32},cr=.5,ur=.06,fr=.55,Do=.07;function Ho(){let s=null,e=null,r=null,a=0,n=null,t=!1,f=!1;try{f=localStorage.getItem(Ao)==="on"}catch{}let w={},h=!1;function y(){if(s)return!0;if(!h)return!1;let C=window.AudioContext||window.webkitAudioContext;return C?(s=new C,e=s.createGain(),e.gain.value=f?1:0,e.connect(s.destination),O(),k(t),f||s.suspend(),j(),!0):!1}let A=!1,F=!1;function Y(){A=!0,j()}function j(){if(!f||F||!A||!s)return;F=!0;let C=new Audio().canPlayType('audio/ogg; codecs="opus"')!=="",I=E=>new Promise((W,P)=>{let K=s.decodeAudioData(E,W,P);K?.catch&&K.catch(P)}),z=(E,W)=>fetch(sr+E+W).then(P=>{if(!P.ok)throw new Error(`${E}${W}: ${P.status}`);return P.arrayBuffer()}).then(I);for(let[E,W]of Object.entries(nr)){w[E]=[];for(let P=1;P<=W;P++){let K=W>1?E+P:E;(C?z(K,".ogg").catch(()=>z(K,".mp3")):z(K,".mp3")).then(J=>{w[E].push(J),E==="wind"&&te(J,r),E==="forge"&&te(J,n)}).catch(J=>console.warn("audio:",J.message))}}}function O(){r=s.createGain(),r.gain.value=0;let C=s.createGain();C.gain.value=.75;let I=s.createOscillator();I.frequency.value=Do;let z=s.createGain();z.gain.value=.25,I.connect(z).connect(C.gain),r.connect(C).connect(e),I.start(),a=s.currentTime,n=s.createGain(),n.gain.value=0,n.connect(e)}function te(C,I){let z=s.createBufferSource();z.buffer=C,z.loop=!0,z.connect(I),z.start(s.currentTime,Math.random()*C.duration)}function _(C,{gain:I=lr[C],rate:z=1,delay:E=0}={}){let W=w[C];if(!W?.length)return;let P=s.createBufferSource();P.buffer=W[Math.floor(Math.random()*W.length)],P.playbackRate.value=z*(.96+Math.random()*.08);let K=s.createGain();K.gain.value=I*(.9+Math.random()*.2),P.connect(K).connect(e),P.start(s.currentTime+E)}function k(C){if(t=C,!s)return;let I=s.currentTime;r?.gain.setTargetAtTime(C?ur:cr,I,.6),n?.gain.setTargetAtTime(C?fr:0,I,.6)}function re(C){!f||!y()||_("descend",{rate:C?.92:1.06})}function q(){!s||!t||!f||_("hammer")}function D(){!f||!y()||_("hover")}function B(){!f||!y()||_("pull")}function S(){!f||!y()||_("plant")}function $(){f=!f;try{localStorage.setItem(Ao,f?"on":"off")}catch{}return y()&&(j(),f&&s.resume(),e.gain.setTargetAtTime(f?1:0,s.currentTime,.05),f||setTimeout(()=>{f||s.suspend()},300)),f}let H=()=>{h=!0,f&&!document.body.classList.contains("is-list")&&y()&&s.state==="suspended"&&s.resume()};return["pointerdown","keydown","touchstart"].forEach(C=>window.addEventListener(C,H,{once:!0,passive:!0})),window.addEventListener("rz:list",()=>s?.suspend()),window.addEventListener("rz:scene",()=>{f&&s?.resume()}),document.addEventListener("visibilitychange",()=>{s&&(document.hidden||document.body.classList.contains("is-list")?s.suspend():f&&s.resume())}),{hover:D,pull:B,plant:S,toggle:$,place:k,descend:re,hammer:q,preload:Y,get enabled(){return f},get wind(){return r},get windPhase(){return r?(s.currentTime-a)*Do:null}}}function Po(s,e){let r=new Se;s.outdoor.add(r);let a={transparent:!0,depthWrite:!1,blending:ye},n=document.createElement("canvas");n.width=n.height=1024;let t=n.getContext("2d"),f=new to(n),w=new fe(new He(50,50),new Re({...a,map:f,fog:!1}));r.add(w);let h=103,y=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function A(){t.clearRect(0,0,1024,1024);let q=[];function D(B,S,$,H,C){let I=new Path2D;I.moveTo(B,S);let z=H;for(;S<$;S+=3+y()*7)y()<.14&&(z=H+y()*10-5),B+=z+y()*12-6,I.lineTo(B,S),C>1&&y()<.078&&D(B,S,S+($-S)*(.16+.52*y()),(y()<.5?-1:1)*5,C*.48);q.push([I,C])}D(560,-10,945,-.45,3.5),t.lineJoin="round";for(let[B,S,$]of[[9,"#415aff24",72],[3,"#729bff74",22],[1,"#efffff",6]]){t.shadowColor="#659aff",t.shadowBlur=$,t.strokeStyle=S;for(let[H,C]of q)t.lineWidth=C*B,t.stroke(H)}f.needsUpdate=!0}let F=[];for(let q=0;q<(s.lite?2400:4300);q++){let D=y()*28-14,B=y()*9,S=6-y()*28;F.push(D,B,S,D,B,S)}let Y=new Te;Y.setAttribute("position",new Ce(F,3));let j=new eo(Y,new Q({...a,uniforms:{clock:{value:0},light:{value:0}},vertexShader:`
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
      void main() { gl_FragColor = vec4(.42,.65,1.,alpha * (1. + light)); }`}));r.add(j);let O,te,_=2.6,k=!1;s.ruins.then(()=>{k=!0});function re(q){if(!s.outdoor.visible||!s.shown)return;k&&(O??(O=q));let D=e.matches?.38:q-(O??q)+4,B=Math.floor(D/7.6),S=D%7.6;k&&te!==B&&S<3&&(te=B,A());let $=Math.min(1,S*6)*Math.exp(-Math.max(0,S-.36)*2.1);w.position.set((B%2?1:-1)*Math.min(10,s.camera.aspect*15),21,-124),w.material.opacity=$*(e.matches?.55:1),w.visible=k&&S<3&&$>.004,j.material.uniforms.clock.value=D,j.material.uniforms.light.value=$,s.moon.intensity=_+$*3,s.scene.fog.color.copy(s.skyColors.fog).multiplyScalar(1+$*.54)}return q=>{q&&!r.visible&&(O=te=void 0),s.outdoor.visible&&(_=s.moon.intensity),r.visible=q,s.weather=q?re:null}}function _o(s){let e=matchMedia("(prefers-reduced-motion: reduce)"),r;function a(){let{hour:n}=mo(),t=po(n),f=Math.pow(Math.sin(t*Math.PI),1.5)*(n<12?.45:.97),w=n<12?t*Math.min(1,(12-n)/2):0;s.setDaylight(t,f,w),t===0&&(r??(r=Po(s,e))),r?.(t===0)}return document.addEventListener("visibilitychange",()=>{document.hidden||a()}),setInterval(()=>{document.hidden||a()},3e4),a(),a}var ge=document.body,Ge=window.matchMedia("(prefers-reduced-motion: reduce)").matches;async function xa(){let s=document.getElementById("scene"),e=navigator.connection?.saveData===!0||/(^|-)2g$/.test(navigator.connection?.effectiveType)||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,r=Math.min(window.devicePixelRatio,e?1.25:1.75);if(!navigator.connection?.saveData&&!/(^|-)2g$/.test(navigator.connection?.effectiveType)){for(let o of St)fo(o);await new Promise(o=>setTimeout(o,0))}let n=performance.now(),t=Ro(s,{lite:e,maxPR:r,reducedMotion:Ge}),f=_o(t),w=Ho(),h=ho(t,{reducedMotion:Ge,audio:w,onOpened:Pt,onClosing:Mt}),y=null;new URLSearchParams(location.search).has("debug")&&(window.__site={field:h,world:t,gsap:De,get forge(){return y}});let A=null;s.addEventListener("pointermove",o=>h.pointerMove(o.clientX,o.clientY)),s.addEventListener("pointerleave",()=>h.pointerLeave());let F=()=>h.hurry();window.addEventListener("keydown",F),s.addEventListener("pointerdown",o=>{F(),A={x:o.clientX,y:o.clientY},h.pointerDown(o.clientX)}),window.addEventListener("pointercancel",()=>{h.pointerUp(),A=null}),window.addEventListener("pointerup",o=>{if(h.pointerUp(),!A||o.target!==s){A=null;return}let p=Math.hypot(o.clientX-A.x,o.clientY-A.y);if(A=null,p>6)return;if(h.state==="forge"&&y){h.pointerMove(o.clientX,o.clientY);let m=y.pick(h.ndc);m>=0&&rt(m);return}if(h.state!=="home")return;let i=h.pickAt(o.clientX,o.clientY);i>=0&&rt(i)});let Y=0;window.addEventListener("wheel",o=>{ge.classList.contains("is-list")||(F(),!(o.target.closest?.(".panel, .sources, .palette")||Math.abs(o.deltaY)<12||performance.now()<Y)&&(Y=performance.now()+900,at(Math.sign(o.deltaY))))},{passive:!0});let j=null;s.addEventListener("touchstart",o=>{j=o.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",o=>{if(j===null)return;let p=j-o.changedTouches[0].clientY;j=null,Math.abs(p)>70&&at(Math.sign(p))},{passive:!0}),window.addEventListener("resize",()=>{t.resize(),f(),h.relayout()});let O=!1;function te(){O||(O=!0,import("./forge-QGXEKJUB.js").then(({createForge:o})=>o(t,{audio:w,reducedMotion:Ge})).then(o=>{y=o,h.attachForge(o),Ht(o)}).catch(o=>{console.error("forge failed to load",o),Ie()}))}let _=window.requestIdleCallback||(o=>setTimeout(o,1));window.addEventListener("hashchange",()=>{!ge.classList.contains("is-list")&&Le()&&te()}),window.addEventListener("rz:scene",()=>{Le()&&te(),t.resize(),f(),h.relayout()}),Le()&&te(),ze(.3),t.upgradeGround(256);let k=t.parallel?h.front:Promise.all([h.planted,t.ruins]),re=new Promise(o=>setTimeout(o,t.parallel?180:1100)),q=Promise.all([co(t,t.scene,{shadows:["depth"]}),uo(t)]).then(()=>ze(.7));await Promise.all([q,Promise.race([k,re])]),t.shown=!0,ze(1),ge.classList.remove("is-loading","pre-intro"),Dt(h,w);let D=h.intro((performance.now()-n)/1e3);location.hash.length>1&&h.hurry(),setTimeout(()=>ge.classList.remove("pre-ui"),Ge?0:350),D.then(()=>Rt()),h.planted.then(()=>{Ct(t.renderer.getContext()),w.preload()}),Promise.all([D,h.planted,t.ruins]).then(()=>new Promise(o=>_(o,{timeout:1500}))).then(async()=>{document.hidden||ge.classList.contains("is-list")||navigator.connection?.saveData||(await t.upgradeGround(512),!e&&ht()>=3e5&&!ge.classList.contains("is-list")&&await t.upgradeGround("1k"))}).catch(o=>console.error("startup",o)),De.ticker.remove(De.updateRoot);let B=performance.now(),S=0,$=De.ticker.time,H=!1,C=t.renderer;t.quality={dof:!0,fx:!0,shadow:!0},t.windPhase=()=>w.windPhase,C.shadowMap.autoUpdate=!1;let z=window.matchMedia("(pointer: coarse)").matches?Math.min(r,1.25):.75,E=r,W=0,P=0,K=0,J=performance.now()+4e3;function d(o){if(performance.now()<J||(P+=o,W++,W<60))return;let p=K=P/W;W=0,P=0;let i=t.quality,m=()=>{J=performance.now()+1500};if(p>24&&i.fx){i.fx=!1,m();return}if(p>24&&i.dof){i.dof=!1,m();return}if(p>24&&i.shadow){i.shadow=!1,t.setShadowDetail(!1),m();return}if(p<13&&E===r&&!i.shadow){i.shadow=!0,t.setShadowDetail(!0),m();return}if(p<13&&E===r&&!i.dof){i.dof=!0,m();return}if(p<13&&E===r&&!i.fx){i.fx=!0,m();return}let R=p>24?Math.max(z,E-.25):p<13?Math.min(r,E+.25):E;R!==E&&(E=R,C.setPixelRatio(E),t.composer.setPixelRatio?.(E),t.resize(),m())}let c=null;new URLSearchParams(location.search).has("diag")&&(c=document.createElement("pre"),c.style.cssText="position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none",document.body.appendChild(c),setInterval(()=>{let o=t.quality;c.textContent=`pr ${E.toFixed(2)} (dpr ${window.devicePixelRatio}) ${C.domElement.width}x${C.domElement.height}
fx ${o.fx} dof ${o.dof} shadow ${o.shadow}
frame ${K.toFixed(1)} ms  line ${(ht()/1024).toFixed(0)} KB/s`},500));let l=0,u=!1,g=0;s.addEventListener("webglcontextlost",()=>{u||(u=!0,Ie())}),window.addEventListener("pagehide",o=>{o.persisted||u||(u=!0,C.dispose(),C.forceContextLoss())});let v;window.addEventListener("rz:scene",()=>{cancelAnimationFrame(v),B=performance.now(),v=requestAnimationFrame(x)});function x(){if(u||ge.classList.contains("is-list"))return;v=requestAnimationFrame(x);let o=performance.now(),p=Math.max(0,(o-B)/1e3),i=Math.min(p,.25);B=o,$+=p;try{if(De.updateRoot($),u||document.hidden||ge.classList.contains("is-list"))return;S+=i,t.update(Ge?0:S),h.update(S,i),y?.update(S,i,{active:h.below||h.state==="moving",ndc:h.ndc}),h.below!==H&&(H=h.below,w.place(H),ge.classList.toggle("is-below",H),H&&At());let m=h.below&&!y;m!==ge.classList.contains("forge-wait")&&ge.classList.toggle("forge-wait",m),_t(),s.style.cursor=h.state==="open"?"grab":h.state==="home"&&h.hovered>=0||h.state==="forge"&&y?.hovered>=0?"pointer":"";let R=t.shadowHold>0;R&&t.shadowHold--;let ee=h.state==="home"&&h.hovered<0;C.shadowMap.needsUpdate=!R&&l++%(ee?6:2)===0,t.paused||t.render(),p<.2&&d(p*1e3),g=0}catch(m){g++===0&&console.error(m),g>90&&(u=!0,Ie())}}v=requestAnimationFrame(x)}export{xa as start};
