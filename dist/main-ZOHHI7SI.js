import{a as At,c as Dt,d as Ht,e as Le,f as Pt,g as _t,h as be,i as Ie,j as at,k as it,l as kt,m as Ut}from"./chunk-EUG7QLJP.js";import{A as me,Ca as po,Da as vo,E as b,Ea as go,F as Ae,G as Ee,H as Se,I as we,J as fe,L as ye,M as Z,N as Qt,O as Pe,P as Yt,Q as $t,R as Xt,S as Zt,T as Me,U as Kt,V as Jt,W as ct,Z as eo,_ as to,a as He,aa as oo,b as Bt,ba as je,ca as ro,d as Gt,e as Ne,f as Oe,fa as ut,g as Ce,ga as ft,h as Ft,ha as dt,i as zt,ia as ao,j as Lt,ja as io,k as We,ka as so,l as It,la as no,m as Nt,n as st,o as nt,oa as ht,p as xe,pa as lo,q as Ot,qa as co,r as lt,s as Wt,sa as uo,t as Vt,u as ne,ua as fo,v as jt,va as ho,w as qt,wa as ke,x as Ve,xa as mt,y as ve,ya as mo}from"./chunk-PKSKBP3Z.js";import{b as Mt,h as Rt}from"./chunk-BWWVVLHM.js";function wo(a,e,t){let o=[],r=[],i=[],Y=Math.PI*2,te=129,k=()=>(te=Math.imul(te,1664525)+1013904223>>>0)/4294967296;function B(u,l,s,d,g=1,v=0,x=g){let c=o.length/3;o.push(...u,...l,...s,...d),i.push(0,0,v,g,1,0,v,g,1,1,v,x,0,1,v,x),r.push(c,c+1,c+2,c,c+2,c+3)}function ae(u,l,s=0){let d=Math.sin(s),g=Math.cos(s);return(v,x,c)=>[u+v*g+c*d,x,l+c*g-v*d]}function V(u,l,s,d,g,v=1,x=0){let c=-s/2,T=s/2,n=g/2,p=l+d;B(u(c,l,n),u(T,l,n),u(T,p,n),u(c,p,n),v,x),B(u(T,l,-n),u(c,l,-n),u(c,p,-n),u(T,p,-n),v,x),B(u(c,l,-n),u(c,l,n),u(c,p,n),u(c,p,-n),v,x),B(u(T,l,n),u(T,l,-n),u(T,p,-n),u(T,p,n),v,x),B(u(c,p,n),u(T,p,n),u(T,p,-n),u(c,p,-n),v*1.28,x),B(u(c,l,-n),u(T,l,-n),u(T,l,n),u(c,l,n),v*.38,x)}function D(u,l,s,d,g,v,x=1,c=0){V(ae(u,s),l,d,g,v,x,c)}function W(u,l,s,d=24,g=0){let v=(c,[T,n])=>[u+n*Math.sin(c*Y/d),T,l+n*Math.cos(c*Y/d)],x=s[0];for(let c=1;c<s.length;c++){let T=s[c];for(let n=0;n<d;n++)B(v(n,x),v(n+1,x),v(n+1,T),v(n,T),x[2],g,T[2]);x=T}}function H(u,l,s,d,g){W(u,l,[[s,g,1],[s+d*.13,g*.72,1.42],[s+d*.23,g*.8,.75],[s+d*.82,g*.14,.94],[s+d*.86,g*.29,1.6],[s+d,.004,1]],8,1)}function K(u,l,s,d){D(u,s-.14,l,.036,.99,.036,1,3);let g=(v,x)=>[u+v*d,s+.76-x*.46-v*.27,l];for(let v=0;v<20;v++){let x=v/20,c=(v+1)/20,T=n=>Math.max(0,n-.62)*.94;for(let n of[0,.5])B(g(x,n+.5-(n?0:T(x))),g(c,n+.5-(n?0:T(c))),g(c,n+(n?T(c):0)),g(x,n+(n?T(x):0)),1,4),i[i.length-16]=i[i.length-4]=x,i[i.length-12]=i[i.length-8]=c}}function F(u,l,s,d,g){let v=(x,c,T,n,p,m)=>B(u(-x,c,n),u(x,c,n),u(x,T,n),u(-x,T,n),p,m);v(s*.77,l-.035,l+d*1.06,.014,1.44,2),v(s*.6,l,l+d,.023,g,2),v(s*.89,l-.054,l,.046,1.6,0)}function P(u,l,s,d,g,v=!1){let x=[[-4,1.24,.62],[.45,1.24,.8],[1,1.08,.78],[1.08,1.12,1.32],[1.17,1,.62],[d-s*.67,1,1.08],[d-s*.45,1,.42],[d-s*.39,1.06,.76],[d-s*.23,1.16,.51],[d-s*.16,1.18,1.4],[d-s*.13,1.12,.66],[d,1.12,.9],[d+.055,1.18,1.52],[d+.11,1.18,1.3],[d+.11,.01,1]];W(u,l,[[-4,s*1.82,.47],[.6,s*1.68,.62],[1.19,s*1.32,.89],[1.28,s*1.38,1.21],[1.39,s*1.17,1.4],[1.53,s*.98,.71]],16),W(u,l,x.map(([n,p,m])=>[n,s*p,m]));let c=(n,p)=>W(u,l,[[n-.07,s,.52],[n,s*p,1.18],[n+.065,s*p,1.35],[n+.09,s,.56]]);for(let n=d-1.89*s;n>1.32;n-=1.45*s)c(n,1.065);for(let n=0;n<16;n++){let p=n*Y/16,m=ae(u,l,p),_=(R,M,G,ie,re,J)=>{let[ge,,de]=m(0,M,s*R);V(ae(ge,de,p),M,G,ie,re,J)};if(_(1.035,d-.54*s,.125*s,.42*s,.17*s,.81),g||(_(1.04,d+.1,.25*s,.32*s,.23*s,.9),_(1.04,d+.1+.32*s,.28*s,.055,.27*s,1.38)),n%4===0)_(.995,0,.17*s,d-.5*s,.22*s,1.07),_(1.06,.35,.28*s,1.17,.37*s,.74);else if(Math.cos(p)>-.55){let[R,,M]=m(0,0,s);for(let G=0;G<3;G++){let ie=d-s*(1.63+G*1.45);if(ie<1.25)break;G&&n%2||F(ae(R,M,p),ie,s*.147,s*(G?.53:.83),k()<.34?.6+k()*.55:0)}}}if(!g)return;W(u,l,[[0,1.29,.32],[.022,1.29,1.38],[.105,.94,.96],[.3,.68,.77],[.32,.73,1.25],[.345,.66,.76],[.8,.19,.88],[.83,.21,1.52],[.86,.14,.78],[1,.014,1.16]].map(([n,p,m])=>[d+.1+g*n,s*p,m]),24,1);for(let n=0;n<8;n++){let p=n*Y/8,[m,,_]=ae(u,l,p)(0,0,.99*s);H(m,_,d-.04,.47*g,.139*s)}v?K(u,l,d+g,1.4+s*.63):H(u,l,d+g,.64,.069)}function I(u,l,s,d,g,v){let x=2*d+v,c=g+1.38*d+.19;for(let p=0;p<=s;p++){let R=function(M,G,ie){let re=M*Math.PI/24,J=M<12?1:-1;return[_+G*Math.cos(re),g+G*(Math.sin(re)+.38*(1-J*Math.cos(re))),l+ie]},m=u+p*x;D(m,-3,l,v,c+3,1.68,.78),W(m,l,[[-4,2.72,.32],[1.4,2.09,.81],[1.78,1.72,1.23],[1.83,1.78,1.32],[1.93,1.61,.7],[2.07,.76,.62]],10),D(m,-3,l+.74,v*.59,c+3,.75,1.05),D(m,-3,l,v+.52,4.15,2.65,.67);for(let M of[1.12,g-.16,c-.21])D(m,M,l,v+.22,.19,2.32,1.36),D(m,M+.19,l,v+.32,.065,2.43,1.68);H(m,l+.89,c+.28,1.38+(p%3===0?.87:0),.29);for(let M of[-1,1]){let G=m+M*v*.34;D(G,g-.04,l+1.07,.14,c-g+.52,.22,1.52),H(G,l+1.07,c+.48,.7,.14),F(ae(G-M*.21,l+1.126),c-1.28,.145,.97,p%3===1?.52:0)}if(p===s)break;let _=m+x/2;for(let M=0;M<24;M++){let G=R(M,d,.84),ie=R(M+1,d,.84);B(G,[G[0],c,G[2]],[ie[0],c,ie[2]],ie,.78),B(G,ie,R(M+1,d,-.84),R(M,d,-.84),.32);let re=.9+k()*.45;for(let[J,ge,de,ue]of[[-.075,.015,.88,.38],[.015,.165,.92,re],[.165,.22,.94,1.54]])B(R(M,d+J,de),R(M,d+ge,de),R(M+1,d+ge,de),R(M+1,d+J,de),ue)}D(_,c-.55,l+.935,.24,.56,.15,1.47),D(_,c-.31,l+1.01,.32,.15,.09,1.21);for(let M of[-1,1]){let G=_+M*(d-.25);D(G,g+.28,l+.86,.128,c-g-.28,.16,1.23)}}let T=u+s*x/2,n=s*x+v;D(T,c,l,n,.16,2.12,1.32),D(T,c+.16,l,n,.24,1.8,.48),D(T,c+.4,l,n,.09,2,1.4);for(let p=0;p<s*x;p+=.46)D(u+p,c+.49,l+.77,.15,.28,.17,.9);D(T,c+.77,l+.77,n,.085,.22,1.16)}function O(u,l,s,d){D(u,-2,l-2.5,s,d+2,5,.9);let g=d+.64*s;B([u-s/2,d,l],[u+s/2,d,l],[u+.001,g,l],[u-.001,g,l],1);for(let c of[-1,1]){let T=u+c*(s*.5+.19),n=[T,d-.12,l+.18],p=[u,g+.2,l+.18];B(c>0?n:p,c>0?p:n,c>0?[u,g+.2,l-5]:[T,d-.12,l-5],c>0?[T,d-.12,l-5]:[u,g+.2,l-5],.8,1),B([Math.min(u,T),c>0?g:d-.25,l+.2],[Math.max(u,T),c>0?d-.25:g,l+.2],c>0?n:p,c>0?p:n,1.38);let m=u+c*(s/2-.12);D(m,-1,l,.46,d+1.7,.82,1.18),H(m,l,d+.7,2.15,.32)}for(let c of[-1,1]){let T=(n,p)=>[u+c*n*s,d+.64*s-1.28*n*s+p,l+.18];for(let[n,p]of[[-.44,.11],[-.22,.085]]){let m=c>0?0:.51,_=.51-m;B(T(m,n),T(_,n),T(_,n+p),T(m,n+p),1.65)}for(let n=1;n<5;n++){let p=u+c*s*n*.072,m=s*(.31-n*.065);F(ae(p,l+.06),d+s*.19,s*.039,m,0)}for(let n of[.32,.44]){let p=u+c*s*n;D(p,0,l+.07,.135,d+.19,.25,1.36),D(p,d+.19,l+.07,.21,.16,.32,1.64),H(p,l+.07,d+.35,.88,.13)}}let v=s*.223,x=d-.44;for(let c=0;c<40;c++){let T=(n,p)=>[u+p*v*Math.cos(n*Y/40),x+p*v*Math.sin(n*Y/40),l+.09];for(let[n,p,m]of[[.95,1.02,.42],[1.02,1.13,1.39],[1.13,1.17,.6]])B(T(c,n),T(c,p),T(c+1,p),T(c+1,n),m+.16*k())}B([u-v,x-v,l+.04],[u+v,x-v,l+.04],[u+v,x+v,l+.04],[u-v,x+v,l+.04],1,7);for(let c=-2;c<=2;c++)F(ae(u+c*s*.122,l+.05),d-s*.89,s*.079,s*.51,k()*.65+.23);D(u,d-s*.92,l,s,.12,.46,1.47),H(u,l,g,.99,.12)}I(-39.9,-64,10,3.32,2.45,1.34),I(7.15,-38,4,2.04,1.53,.89),I(-26,-43,3,1.93,1.87,.86),D(-16,0,-65,16,7.4,9,.65),O(-15.5,-54,5.35,9.66),O(-22.4,-60,3.7,7.36),O(29,-65,4.4,7.4);for(let u of[[-16.2,-66,1.64,12.55,5.54,!0],[-19.1,-64,1.23,11.35,3.63],[-12.8,-64,.86,10.87,4.55],[-24,-63,1.19,9.28,3.56,!0],[-8.86,-58,1.29,8.61,2.94],[-10.7,-62,.78,9.75,3.43],[-19.3,-56,1.32,9.24,3.41],[-11.6,-55,1.06,8.38,0],[-7.05,-61,.81,7.94,1.91],[25,-69,1.16,7.37,0],[30.85,-70,1.32,8.89,3.45],[34,-72,1.45,9.85,4.15,!0],[7.15,-38,1.31,5.56,0],[17.09,-38,.93,5.74,2.14],[-11.84,-43,1.34,6.11,0],[-21.28,-43,1.28,6.57,2.44]])P(...u);function S(u,l,s,d){let g=[[],[],[]],v=d<.65?6:10;for(let x=0;x<v;x++){let c=Y*x/v,T=Math.sin(c)*d,n=Math.cos(c)*d,p=.43+.53*k();g[0].push([u+T*1.18,-.96,l+n*1.18]),g[1].push([u+T*p,s*(.23+k()*.68),l+n*p]),g[2].push([u+T*p*.49-.14*d,s*(.68+.36*k()),l+n*p*.49])}for(let x=0;x<v;x++){let c=(x+1)%v;for(let T=0;T<2;T++){let n=g[T],p=g[T+1];B(n[x],n[c],p[c],p[x],.46+k()*.38,6)}B(g[2][x],g[2][c],[u,s,l],[u,s,l],.9,6)}}function j(u,l,s,d){let g=(k()-.5)*.17;for(let v=0;v<10;v++){let x=v*.087,c=(.14+k()*.13)*(1-x)*d,T=u+g*d*x,n=s+x*d,p=.31*d*(1-.53*x);B([T-c,n,l],[T+c,n+.03*d,l],[T+.08*c,n+p,l],[T-.08*c,n+p,l],.29+k()*.47,5)}}for(let u of[-1,1])for(let l=0;l<3;l++)for(let s=0;s<24;s++){let d=s/23,g=u*(4.6+l*2.3+d*(12+l*6)),v=-19-l*13-k()*4,x=.26+d**.83*(2.68+l*2.32)*(.67+k()*.47);if(S(g,v,x,.82+k()*1.42),s>3)for(let c=0;c<3;c++)j(g+k()-.5,v,x*.73,.65+k()*2.6)}for(let u of[-1,1])for(let l=0;l<60;l++){let s=u*(3.4+k()*11.5),d=-15-k()*6,g=.12+.53*k();S(s,d,g*.84,g),l%3===0&&j(s,d,.02,g*2.4)}let z=new we;z.setAttribute("position",new Se(o,3)),z.setAttribute("detail",new Se(i,4)),z.setIndex(r),z.computeVertexNormals();let oe=new Z({uniforms:{uFog:{value:a.fog},uRim:{value:a.rim},uDay:e,uTime:t},vertexShader:`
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
      }`}),q=new fe(z,oe);return q.name="Citadel",q}var qe={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var le=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Io=new Yt(-1,1,1,-1,0,1),pt=class extends we{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}},No=new pt,pe=class{constructor(e){this._mesh=new fe(No,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Io)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var De=class extends le{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Z?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ye.clone(e.uniforms),this.material=new Z({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new pe(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ue=class extends le{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let f,h;this.inverse?(f=0,h=1):(f=1,h=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,f,4294967295),i.buffers.stencil.setClear(h),i.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Qe=class extends le{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ye=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let o=e.getSize(new ne);this._width=o.width,this._height=o.height,t=new ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xe}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new De(qe),this.copyPass.material.blending=Oe,this.clock=new co}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),o=!1;for(let r=0,i=this.passes.length;r<i;r++){let f=this.passes[r];if(f.enabled!==!1){if(f.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),f.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),f.needsSwap){if(o){let h=this.renderer.getContext(),y=this.renderer.state.buffers.stencil;y.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),y.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}Ue!==void 0&&(f instanceof Ue?o=!0:f instanceof Qe&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let o=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(o,r),this.renderTarget2.setSize(o,r);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(o,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $e=class extends le{constructor(e,t,o=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new b}render(e,t,o){let r=e.autoClear;e.autoClear=!1;let i,f;this.overrideMaterial!==null&&(f=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=f),e.autoClear=r}};var To={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new b(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _e=class a extends le{constructor(e,t,o,r){super(),this.strength=t!==void 0?t:1,this.radius=o,this.threshold=r,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new b(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);this.renderTargetBright=new ve(i,f,{type:xe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let U=0;U<this.nMips;U++){let Q=new ve(i,f,{type:xe});Q.texture.name="UnrealBloomPass.h"+U,Q.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(Q);let X=new ve(i,f,{type:xe});X.texture.name="UnrealBloomPass.v"+U,X.texture.generateMipmaps=!1,this.renderTargetsVertical.push(X),i=Math.round(i/2),f=Math.round(f/2)}let h=To;this.highPassUniforms=ye.clone(h.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Z({uniforms:this.highPassUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.separableBlurMaterials=[];let y=[3,5,7,9,11];i=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);for(let U=0;U<this.nMips;U++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(y[U])),this.separableBlurMaterials[U].uniforms.invSize.value=new ne(1/i,1/f),i=Math.round(i/2),f=Math.round(f/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let C=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=C,this.bloomTintColors=[new me(1,1,1),new me(1,1,1),new me(1,1,1),new me(1,1,1),new me(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let w=qe;this.copyUniforms=ye.clone(w.uniforms),this.blendMaterial=new Z({uniforms:this.copyUniforms,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,blending:Ce,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new b,this.oldClearAlpha=1,this.basic=new Ae,this.fsQuad=new pe(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(o,r);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(o,r),this.renderTargetsVertical[i].setSize(o,r),this.separableBlurMaterials[i].uniforms.invSize.value=new ne(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2)}render(e,t,o,r,i){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let f=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let h=this.renderTargetBright;for(let y=0;y<this.nMips;y++)this.fsQuad.material=this.separableBlurMaterials[y],this.separableBlurMaterials[y].uniforms.colorTexture.value=h.texture,this.separableBlurMaterials[y].uniforms.direction.value=a.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[y]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[y].uniforms.colorTexture.value=this.renderTargetsHorizontal[y].texture,this.separableBlurMaterials[y].uniforms.direction.value=a.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[y]),e.clear(),this.fsQuad.render(e),h=this.renderTargetsVertical[y];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=f}getSeperableBlurMaterial(e){let t=[];for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(e*e))/e);return new Z({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Z({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};_e.BlurDirectionX=new ne(1,0);_e.BlurDirectionY=new ne(0,1);var bo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xe=class extends le{constructor(){super();let e=bo;this.uniforms=ye.clone(e.uniforms),this.material=new ao({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new pe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===Wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ft?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===We?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===It?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nt&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Eo={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};var Ze=class extends le{constructor(e,t,o){super(),this.scene=e,this.camera=t;let r=o.focus!==void 0?o.focus:1,i=o.aperture!==void 0?o.aperture:.025,f=o.maxblur!==void 0?o.maxblur:1;this.renderTargetDepth=new ve(1,1,{minFilter:nt,magFilter:nt,type:xe}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Zt,this.materialDepth.depthPacking=Ot,this.materialDepth.blending=Oe;let h=Eo,y=ye.clone(h.uniforms);y.tDepth.value=this.renderTargetDepth.texture,y.focus.value=r,y.aspect.value=t.aspect,y.aperture.value=i,y.maxblur.value=f,y.nearClip.value=t.near,y.farClip.value=t.far,this.materialBokeh=new Z({defines:Object.assign({},h.defines),uniforms:y,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.uniforms=y,this.fsQuad=new pe(this.materialBokeh),this._oldClearColor=new b}render(e,t,o){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let r=e.getClearAlpha(),i=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=o.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(r),e.autoClear=i}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};var Co=new me(.3,.15,-1).normalize(),Fe=Co.clone(),et={value:0},So={value:1},gt={value:0},L={zenith:new b(197903),horizon:new b(1647948),moonGlow:new b(9414896),fog:new b(1977172),haze:new b(3622260),ground:new b(.085,.09,.115),groundLight:new b(.17,.175,.21),mist:new b(9019338),disc:new b(1,.99,.95),rim:new b(10270975).multiplyScalar(.8),band:new b(0)},xt={band:new b(0),zenith:new b(2045012),horizon:new b(8689062),moonGlow:new b(16764822),haze:new b(6253176),mist:new b(10331826),disc:new b(2.6,2.15,1.5),rim:new b(14268815).multiplyScalar(.5),ridgeNear:new b(5200230),ridgeFar:new b(6252917),key:new b(16770244),fill:new b(11845844),hemiSky:new b(9016744),hemiGround:new b(2565151)},Oo={band:new b(13662286),zenith:new b(1711410),horizon:new b(9524054),moonGlow:new b(16752736),fog:new b(8673125),haze:new b(5523030),mist:new b(9863306),disc:new b(1.3,.85,.55),rim:new b(16751196).multiplyScalar(.9),ridgeNear:new b(3813956),ridgeFar:new b(5390415),key:new b(16751194),fill:new b(11049144),hemiSky:new b(6182e3),hemiGround:new b(1380366)};xt.fog=xt.horizon.clone().multiplyScalar(1.35);function Ke(a,e){let t=Math.sin(a*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Wo(a,e){let t=Math.floor(a),o=Math.floor(e),r=a-t,i=e-o,f=r*r*(3-2*r),h=i*i*(3-2*i),y=Ke(t,o),C=Ke(t+1,o),w=Ke(t,o+1),U=Ke(t+1,o+1);return y+(C-y)*f+(w-y)*h+(y-C-w+U)*f*h}function Be(a,e,t=5){let o=0,r=.5,i=1;for(let f=0;f<t;f++)o+=r*Wo(a*i,e*i),i*=2.03,r*=.5;return o}var Je=(a,e,t)=>{let o=Math.min(Math.max((t-a)/(e-a),0),1);return o*o*(3-2*o)},bt=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function Mo(){return new Z({side:Gt,depthWrite:!1,fog:!1,uniforms:{uMoon:{value:Fe},uDay:et,uScale:So,uTime:gt,uZenith:{value:L.zenith},uHorizon:{value:L.horizon},uGlow:{value:L.moonGlow},uDisc:{value:L.disc},uBand:{value:L.band}},vertexShader:`
      varying vec3 vDir;
      void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 uMoon, uZenith, uHorizon, uGlow, uDisc, uBand;
      uniform float uDay, uTime, uScale;
      varying vec3 vDir;
      ${bt}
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
      }`})}function Vo(a=5200){let e=new Float32Array(a*3),t=new Float32Array(a),o=new Float32Array(a);for(let f=0;f<a;f++){let h=Math.random(),y=Math.random()*.85+.1,C=h*Math.PI*2,w=y,U=Math.sqrt(1-w*w);e.set([Math.cos(C)*U*180,w*180,Math.sin(C)*U*180],f*3),t[f]=Math.pow(Math.random(),6)*3+1.1,o[f]=Math.random()*100}let r=new we;r.setAttribute("position",new Ee(e,3)),r.setAttribute("aSize",new Ee(t,1)),r.setAttribute("aPhase",new Ee(o,1));let i=new Z({transparent:!0,depthWrite:!1,fog:!1,blending:Ce,uniforms:{uTime:{value:0},uPR:{value:1},uMoon:{value:Fe},uDay:et},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), vA * smoothstep(0.5, 0.0, r)); }`});return new je(r,i)}var jo=`
  uniform vec3 uHaze; uniform float uHazeA, uHazeT;
  void applyHaze(inout vec3 col, vec3 w){
    float h = exp(-max(w.y, 0.0) * 0.42) * smoothstep(12.0, 34.0, length(w.xz - cameraPosition.xz));
    h *= 0.55 + 0.6 * fbm(w.xz * 0.045 + 2.0 + vec2(uHazeT * 0.02, uHazeT * 0.004));
    float bank = vn(vec2(w.x * 0.035 + uHazeT * 0.03, w.z * 0.16 + 4.0));
    h *= 0.7 + 0.6 * smoothstep(0.35, 0.8, bank) * exp(-max(w.y, 0.0) * 0.25);
    col = mix(col, uHaze, clamp(h * uHazeA, 0.0, 1.0));
  }
`,wt={uHaze:{value:L.haze},uHazeA:{value:.85},uHazeT:{value:0}},qo=typeof createImageBitmap<"u"&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent);function Qo(a,e,t){let o=new qt;return o.userData.loaded=new Promise(r=>{let i=f=>{o.image=f,o.needsUpdate=!0,r()};qo?(o.flipY=!1,fetch(a).then(f=>f.ok?f.blob():Promise.reject(f.status)).then(f=>createImageBitmap(f,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(i,r)):new so().load(a,i,void 0,r)}),o.wrapS=o.wrapT=st,o.anisotropy=t,e&&(o.colorSpace=lt),o}var Yo=`
  vec3 groundShade(vec2 p){
    float n = fbm(vec2(p.x * 0.3 + 11.0, p.y * 0.3));
    return mix(uGShadeA, uGShadeB, smoothstep(0.35, 0.75, n) * 0.8);
  }
`,$o=`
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
`,Ge={at:new me,color:new b,amount:{value:0},reach:{value:1}};function Ro(a,e,t){a.onBeforeCompile=o=>{Object.assign(o.uniforms,e,wt),t&&(o.defines={...o.defines,GROUND_IMPACT:""}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGDiff, uGNor, uGArm;
        uniform vec3 uGShadeA, uGShadeB;
        uniform float uGNs, uEarthL, uGMapIn;
        varying vec3 vGW;
        ${bt}
        ${Yo}
        ${jo}
        ${$o}`).replace("#include <fog_fragment>",`gl_FragColor.rgb += crackGlow(vGW.xz);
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
        }`)},a.customProgramCacheKey=()=>t?"ground-impact":"ground"}var Xo="assets/textures/brown_mud_rocks_01/",Zo={uGDiff:["diff",!0],uGNor:["nor_gl",!1],uGArm:["arm",!1]},Ko={256:"webp",512:"webp","1k":"jpg","2k":"jpg"};function Jo(a,e){return Object.fromEntries(Object.entries(Zo).map(([t,[o,r]])=>[t,Qo(`${Xo}${o}_${a}.${Ko[a]}`,r,e)]))}function er(){let a=(e,t,o,r)=>{let i=new eo(new Uint8Array([e,t,o,255]),1,1);return i.wrapS=i.wrapT=st,r&&(i.colorSpace=lt),i.needsUpdate=!0,i};return{uGDiff:{value:a(128,128,128,!0)},uGNor:{value:a(128,128,255,!1)},uGArm:{value:a(255,255,0,!1)},uGMapIn:{value:0},uGShadeA:{value:L.ground},uGShadeB:{value:L.groundLight},uGNs:{value:1.15},uEarthL:{value:(.0423+.0335+.0222)/3},uCrackAt:{value:Ge.at},uCrackCol:{value:Ge.color},uCrackA:Ge.amount,uCrackR:Ge.reach}}function tr(a){let e=new Pe(96,96,96,96),t=y=>y+Math.sign(y)*Math.pow(Math.max(0,Math.abs(y)-12)/36,2)*72;e.rotateX(-Math.PI/2);let o=e.attributes.position,r=new Float32Array(o.count*3),i=new b;for(let y=0;y<o.count;y++){let C=t(o.getX(y)),w=t(o.getZ(y));o.setX(y,C),o.setZ(y,w);let U=Math.hypot(C,(w+2)*1.15),Q=Je(9,24,U),X=(Be(C*.045,w*.045)-.5)*2.4*Q;X+=(Be(C*.5,w*.5)-.5)*.07,X+=Je(30,110,U)*Be(C*.02+7,w*.02)*9,o.setY(y,X);let Y=Be(C*.3+11,w*.3);i.copy(L.ground).lerp(L.groundLight,Je(.35,.75,Y)*.8),r.set([i.r,i.g,i.b],y*3)}e.setAttribute("color",new Ee(r,3)),e.computeVertexNormals();let f=new io({vertexColors:!0,roughness:1,metalness:0,side:Ne});Ro(f,a,!1);let h=new fe(e,f);return h.receiveShadow=!0,h}function or(a,e){a.name!=="impact_earth"||a.userData.grounded||(a.userData.grounded=!0,a.vertexColors=!0,a.roughness=1,Ro(a,e,!0),a.needsUpdate=!0)}function rr(){let a=new Me;return[{z:-95,base:0,amp:12,f:.02,seed:5,color:1055293},{z:-150,base:4,amp:22,f:.012,seed:9,color:1253190}].reverse().forEach(t=>{let o=new ut;o.moveTo(-320,-20);for(let i=-320;i<=320;i+=4)o.lineTo(i,t.base+Be(i*t.f+t.seed,t.seed)*t.amp);o.lineTo(320,-20);let r=new fe(new ft(o),new Ae({color:t.color,fog:!1}));r.userData.near=t.z===-95,r.position.z=t.z,a.add(r)}),a}var Ao=Array.from({length:7},()=>new Ve(0,0,0,0));function yo(a,e,t,o){let r=new Z({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uColor:{value:L.mist},uAlpha:{value:t},uSpeed:{value:o},uScale:{value:e},uHoles:{value:Ao}},vertexShader:`
      varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`
      uniform float uTime, uAlpha, uSpeed, uScale; uniform vec3 uColor; uniform vec4 uHoles[7];
      varying vec2 vUv; varying vec3 vW;
      ${bt}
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
      }`}),i=new fe(new Pe(70,50),r);return i.rotation.x=-Math.PI/2,i.position.set(0,a,-6),i.renderOrder=2,i}function ar(a=360){let e=new Float32Array(a*3),t=new Float32Array(a);for(let i=0;i<a;i++)e.set([(Math.random()-.5)*22,Math.random()*3.2+.2,Math.random()*-12+3],i*3),t[i]=Math.random()*100;let o=new we;o.setAttribute("position",new Ee(e,3)),o.setAttribute("aSeed",new Ee(t,1));let r=new Z({transparent:!0,depthWrite:!1,blending:Ce,uniforms:{uTime:{value:0},uPR:{value:1},uAlpha:{value:1},uBeacon:{value:new Ve(0,0,0,0)},uTint:{value:new b}},vertexShader:`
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
        gl_FragColor = vec4(colour, vA * pow(1.0 - r * 2.0, 2.0)); }`});return new je(o,r)}function ir(a=44){let e=new Float32Array(a*3),t=new Float32Array(a);for(let i=0;i<a;i++)e.set([(Math.random()-.5)*24,Math.random()*3+.15,Math.random()*-13+4],i*3),t[i]=Math.random()*100;let o=new we;o.setAttribute("position",new Ee(e,3)),o.setAttribute("aSeed",new Ee(t,1));let r=new Z({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:0},uPR:{value:1},uColor:{value:new b}},vertexShader:`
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
        gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.15, r) * 0.7); }`});return new je(o,r)}function sr(a=3){let e=new ut;e.moveTo(0,-.05),e.quadraticCurveTo(.032,-.01,0,.05),e.quadraticCurveTo(-.032,-.01,0,-.05);let t=new ft(e,4),o=new lo().copy(t);o.instanceCount=a,o.setAttribute("aSeed",new to(new Float32Array(Array.from({length:a},(f,h)=>h*.37+Math.random()*.2)),1));let r=new Z({side:Ne,uniforms:{uTime:{value:0},uWind:{value:0},uColor:{value:new b}},vertexShader:`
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
      void main(){ gl_FragColor = vec4(uColor * vShade, 1.0); }`}),i=new fe(o,r);return i.frustumCulled=!1,i}var vt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Tt=class extends le{constructor(){super(),this.needsSwap=!1,this.enabled=!1;let e={type:xe,depthBuffer:!1};this.rtA=new ve(1,1,e),this.rtB=new ve(1,1,e),this.light=new ne(.5,.5),this.aspect=1,this.mask=new Z({uniforms:{tColor:{value:null},tDepth:{value:null},uLight:{value:this.light},uAspect:{value:1},uFloor:{value:new b}},vertexShader:vt,fragmentShader:`
        uniform sampler2D tColor, tDepth; uniform vec2 uLight; uniform float uAspect; uniform vec3 uFloor; varying vec2 vUv;
        void main(){
          float sky = step(0.99999, texture2D(tDepth, vUv).x);
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float near = exp(-dot(d, d) * 14.0);
          vec3 c = texture2D(tColor, vUv).rgb;
          // only what outshines the plain sky: the disc and its halo
          c = max(min(c, vec3(3.0)) - uFloor, 0.0);
          gl_FragColor = vec4(c * sky * near, 1.0);
        }`,depthTest:!1,depthWrite:!1});let t=o=>new Z({uniforms:{tIn:{value:null},uLight:{value:this.light},uStep:{value:o}},vertexShader:vt,fragmentShader:`
        uniform sampler2D tIn; uniform vec2 uLight; uniform float uStep; varying vec2 vUv;
        void main(){
          vec2 dv = (uLight - vUv) * uStep;
          float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec2 uv = vUv + dv * j;
          vec3 acc = vec3(0.0); float w = 1.0, sum = 0.0;
          for (int i = 0; i < 16; i++) { acc += texture2D(tIn, uv).rgb * w; sum += w; w *= 0.93; uv += dv; }
          gl_FragColor = vec4(acc / sum, 1.0);
        }`,depthTest:!1,depthWrite:!1});this.blurA=t(.045),this.blurB=t(.012),this.add=new Z({uniforms:{tIn:{value:null},uTint:{value:new b},uStrength:{value:0},uLight:{value:this.light},uAspect:this.mask.uniforms.uAspect},vertexShader:vt,fragmentShader:`
        uniform sampler2D tIn; uniform vec3 uTint; uniform float uStrength, uAspect; uniform vec2 uLight; varying vec2 vUv;
        void main(){
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float r = length(d);
          // kept off the disc itself, so the moon stays crisp and the shafts start beside it
          gl_FragColor = vec4(texture2D(tIn, vUv).rgb * uTint * uStrength * exp(-r * 1.6) * mix(0.18, 1.0, smoothstep(0.03, 0.16, r)), 1.0);
        }`,blending:Ce,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new pe(this.mask)}setSize(e,t){this.rtA.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.rtB.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.mask.uniforms.uAspect.value=e/Math.max(t,1)}render(e,t,o){let r=this.quad;this.mask.uniforms.tColor.value=o.texture,this.mask.uniforms.tDepth.value=o.depthTexture,r.material=this.mask,e.setRenderTarget(this.rtA),r.render(e),this.blurA.uniforms.tIn.value=this.rtA.texture,r.material=this.blurA,e.setRenderTarget(this.rtB),r.render(e),this.blurB.uniforms.tIn.value=this.rtB.texture,r.material=this.blurB,e.setRenderTarget(this.rtA),r.render(e),this.add.uniforms.tIn.value=this.rtA.texture,r.material=this.add;let i=e.autoClear;e.autoClear=!1,e.setRenderTarget(o),r.render(e),e.autoClear=i}};function nr(a){let e=new ct;e.add(new fe(new dt(50,48,24),Mo()));let t=(i,f,h,y,C)=>{let w=new fe(new Pe(i,f),new Ae({color:new b(13162239).multiplyScalar(h),side:Ne}));w.position.set(...y),w.lookAt(...C),e.add(w)};t(30,6,1.4,[0,18,14],[0,0,0]),t(26,7,.9,[0,3,30],[0,1.5,0]),t(4,26,2.2,[-20,6,-16],[0,2,0]),t(4,20,.7,[22,5,6],[0,2,0]);let o=new $t(a),r=o.fromScene(e,.02,.1,100).texture;return o.dispose(),r}var lr={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new ne(1,1)},uGrade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`},cr={uniforms:{tDiffuse:{value:null},uRes:{value:new ne(1,1)},uStrata:{value:new Ve(0,0,1,0)},uCamY:{value:0},uFlare:{value:new me(.5,.5,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Do(a,{lite:e,maxPR:t,reducedMotion:o}){let r=new Kt({canvas:a,antialias:!1,powerPreference:"high-performance"}),i=t;r.setPixelRatio(i),r.toneMapping=We,r.toneMappingExposure=1.05,r.shadowMap.enabled=!0,r.shadowMap.type=Bt;let f=new ct;f.fog=new Jt(L.fog,.022),f.environment=nr(r),f.environmentIntensity=1.35;let h=new Qt(30,1,.1,400),y=new fe(new dt(300,64,32),Mo());y.renderOrder=-2;let C=Vo();C.renderOrder=-1;let w=new Me;w.add(y,C);let U=Math.min(8,r.capabilities.getMaxAnisotropy()),Q=er(),X=0,Y=new Me,te=new Me;te.visible=!1;let k=new Me,B=wo(L,et,gt);k.add(B),Y.add(k);let ae=rr();Y.add(ae,tr(Q)),f.add(w,Y,te);let V=yo(.14,.18,.16,.05),D=yo(.7,.1,.06,.03),W=ar(),H=ir(520),K=sr();Y.add(V,D,W,H,K);let F=new ht(12374271,2.6);F.position.copy(Co).multiplyScalar(30).setY(16),F.castShadow=!0;let P=e?1024:2048;F.shadow.mapSize.set(P,P),Object.assign(F.shadow.camera,{left:-12,right:12,top:10,bottom:-6,near:1,far:70}),F.shadow.bias=-4e-4,F.shadow.normalBias=.02;let I=new ht(10334440,1.25);I.position.set(3,4,9);let O=new no(2899322,329228,.5);Y.add(F,I,O),f.add(F.target);let S=new Ye(r);for(let E of[S.renderTarget1,S.renderTarget2])E.depthTexture=new Xt(1,1);S.addPass(new $e(f,h));let j=new Tt;S.addPass(j);let z=new Ze(f,h,{focus:4,aperture:0,maxblur:.006});z.materialDepth.name="dof-depth",z.enabled=!1,S.addPass(z);let oe=new _e(new ne(1,1),.5,.55,.88);S.addPass(oe),S.addPass(new Xe);let q=new De(cr);q.enabled=!1,S.addPass(q);let u=new De(lr);S.addPass(u);function l(){let E=window.innerWidth,A=window.innerHeight;r.setSize(E,A,!1),S.setSize(E,A);let ee=r.getPixelRatio()*(e?.42:.6);oe.setSize(Math.round(E*ee),Math.round(A*ee)),oe.resolution.set(E,A),h.aspect=E/A;let se=h.aspect<.9;k.position.set(se?9:0,0,se?-16:0),h.updateProjectionMatrix();let $=r.getPixelRatio();u.uniforms.uRes.value.set(E*$,A*$),q.uniforms.uRes.value.set(E*$,A*$),C.material.uniforms.uPR.value=$,W.material.uniforms.uPR.value=$*(A/900),H.material.uniforms.uPR.value=$*(A/900)}l();let s=new me,d=new me,g=0,v=0,x=0;function c(E){let A=Math.min(Math.max(E-v,0),.1);v=E;let ee=he.quality?.fx!==!1,se=he.windPhase?.()??E*.07,$=.5+.5*Math.sin(se*Math.PI*2);g+=A*(.35+.9*$),wt.uHazeT.value=E,H.visible=K.visible=ee,H.material.uniforms.uTime.value=K.material.uniforms.uTime.value=E,H.material.uniforms.uWind.value=K.material.uniforms.uWind.value=g;let ce=0;if(ee&&!J&&m>0&&(h.getWorldDirection(d),d.dot(Fe)>.2)){s.copy(Fe).multiplyScalar(100).add(h.position).project(h);let Re=Math.max(Math.abs(s.x),Math.abs(s.y));ce=m*Je(1.5,.95,Re),j.light.set(s.x*.5+.5,s.y*.5+.5)}j.enabled=ce>.002,j.add.uniforms.uStrength.value=ce,w.position.copy(h.position),gt.value=E,C.material.uniforms.uTime.value=E,x+=A*re*(3.5+2*$),V.material.uniforms.uTime.value=E+x,D.material.uniforms.uTime.value=E+x,H.material.uniforms.uWind.value+=x*.54,X&&Q.uGMapIn.value<1&&(Q.uGMapIn.value=Math.min(1,Q.uGMapIn.value+A/1.2)),W.material.uniforms.uTime.value=E,u.uniforms.uTime.value=E,he.weather?.(E)}function T(E,A){z.enabled=A>.01,z.uniforms.focus.value=E,z.uniforms.aperture.value=A*.0035}let n={zenith:L.zenith.clone(),horizon:L.horizon.clone(),moonGlow:L.moonGlow.clone(),fog:L.fog.clone(),haze:L.haze.clone(),mist:L.mist.clone(),disc:L.disc.clone(),rim:L.rim.clone(),band:L.band.clone(),ridgeNear:new b(1055293),ridgeFar:new b(1253190),key:F.color.clone(),fill:I.color.clone(),hemiSky:O.color.clone(),hemiGround:O.groundColor.clone()},p={key:[F.intensity,4.2,3.4],keyY:[16,24,6],elev:[.15,.17,.11],fill:[I.intensity,1.3,1],hemi:[O.intensity,1.25,.8],density:[f.fog.density,.0145,.02],hazeA:[.85,.5,.8],exposure:[r.toneMappingExposure,.86,.98],bloom:[oe.strength,.3,.38],env:[f.environmentIntensity,1.1,1],motes:[1,.25,.6],shafts:[.85,.5,.7]},m=0,_={night:new b(.32,.36,.46),day:new b(.42,.4,.38)},R={night:new b(.035,.032,.035),day:new b(.16,.11,.07)},M=new b(722950),G=0,ie=0,re=0,J=!1,ge=new b(15316600),de=(E,A)=>{E.copy(n[A]).lerp(xt[A],G).lerp(Oo[A],ie)},ue=E=>{let[A,ee,se]=p[E],$=A+(ee-A)*G;return $+(se-$)*ie},Fo=ae.children.map(E=>[E.material,E.userData.near?"ridgeNear":"ridgeFar"]);function yt(){et.value=G;for(let A of["zenith","horizon","moonGlow","fog","haze","mist","disc","rim","band"])de(L[A],A);for(let[A,ee]of Fo)de(A.color,ee),A.color.lerp(L.fog,.48);de(F.color,"key"),de(I.color,"fill"),de(O.color,"hemiSky"),de(O.groundColor,"hemiGround");let E=h.aspect<.9;So.value=E?.55:1,Fe.set(E?.174*h.aspect:Math.min(.297,h.aspect*.193),ue("elev")+(E?-.023:.012),-1).normalize(),F.position.set(.3,0,-1).normalize().multiplyScalar(30).setY(ue("keyY")),wt.uHazeA.value=ue("hazeA"),W.material.uniforms.uAlpha.value=ue("motes"),m=ue("shafts")*(E?.26:.7),j.add.uniforms.uTint.value.copy(L.moonGlow).lerp(L.disc,.5),j.mask.uniforms.uFloor.value.copy(L.horizon).multiplyScalar(1.6),H.material.uniforms.uColor.value.copy(_.night).lerp(_.day,G),L.mist.lerp(ge,.86*re),L.haze.lerp(ge,.48*re),L.horizon.lerp(ge,.39*re),L.fog.lerp(ge,.36*re),V.material.uniforms.uAlpha.value=.16+re*.26,D.material.uniforms.uAlpha.value=.06+re*.15,H.material.uniforms.uColor.value.lerp(ge,re),H.geometry.setDrawRange(0,44+Math.round(476*re)),K.material.uniforms.uColor.value.copy(R.night).lerp(R.day,G),u.uniforms.uGrade.value=J?0:1,oe.strength=J?p.bloom[0]:ue("bloom"),f.environmentIntensity=J?p.env[0]:ue("env"),r.toneMappingExposure=J?p.exposure[0]:ue("exposure"),F.intensity=J?0:ue("key"),I.intensity=J?0:ue("fill"),O.intensity=J?0:ue("hemi"),f.fog.color.copy(J?M:L.fog),f.fog.density=J?.06:ue("density")}function zo(E,A,ee=0){re=ee,G=Math.min(1,Math.max(0,E)),ie=A??Math.pow(Math.sin(Math.PI*G),1.5)*.85,yt()}function ot(E){w.visible=Y.visible=!E,te.visible=E,F.shadow.autoUpdate=!E,J=E,he.shadowHold=1,yt()}function Lo(E=!1){let A=r.getRenderTarget(),ee=J,se=he.shadowHold,$=[S.readBuffer,S.writeBuffer,z.renderTargetDepth];for(let N of $)N.scissor.set(0,0,4,4),N.scissorTest=!0;let ce=[],Re=[],rt=new Set;f.traverse(N=>{(N.isMesh||N.isPoints||N.isSprite)&&N.frustumCulled&&(N.frustumCulled=!1,ce.push(N)),N.userData.landing&&!N.visible&&(N.visible=!0,Re.push(N));for(let ze of[].concat(N.material||[]))ze.userData.baseOpacity!==void 0&&rt.add(ze)});let Ct=()=>rt.forEach(N=>{N.transparent=!N.transparent,N.needsUpdate=!0}),St=[];f.traverse(N=>{N.isLight&&N.castShadow&&(St.push([N,N.shadow.autoUpdate]),N.shadow.autoUpdate=!0)});try{E!==J&&ot(E),r.setRenderTarget(S.readBuffer),r.shadowMap.needsUpdate=!1,r.render(f,h),r.shadowMap.needsUpdate=!0,r.render(f,h),E||z.render(r,S.writeBuffer,S.readBuffer),q.render(r,S.writeBuffer,S.readBuffer),!E&&rt.size&&(Ct(),r.setRenderTarget(S.readBuffer),r.render(f,h),z.render(r,S.writeBuffer,S.readBuffer),Ct())}finally{for(let N of $)N.scissorTest=!1;ee!==J&&ot(ee),he.shadowHold=Math.max(se,1),St.forEach(([N,ze])=>{N.shadow.autoUpdate=ze}),ce.forEach(N=>{N.frustumCulled=!0}),Re.forEach(N=>{N.visible=!1}),r.setRenderTarget(A)}}let he={parallel:r.extensions.has("KHR_parallel_shader_compile"),lite:e,renderer:r,scene:f,camera:h,composer:S,resize:l,update:c,setFocus:T,setUnderground:ot,setDaylight:zo,mistHoles:Ao,crack:Ge,outdoor:Y,underground:te,moon:F,skyColors:L,depthPass:z.materialDepth,rehearse:Lo,interactionPasses:[z,q],beacon(E,A){let{uBeacon:ee,uTint:se}=W.material.uniforms,$=ee.value,ce=E?.root.position,Re=ce&&ce.x===$.x&&ce.z===$.z;ce&&!Re&&$.w<=.5&&($.set(ce.x,ce.y,ce.z,$.w),se.value.set(E.entry.accent)),$.w=Vt.clamp($.w+A*(Re?2.6:-4.5),0,1)},shadowHold:1,quality:{dof:!0,fx:!0},windPhase:null,render:()=>{let E=q.uniforms;q.enabled=E.uStrata.value.w>0||E.uFlare.value.z>0,S.render()},post:q.uniforms,groundImpact:E=>or(E,Q),setShadowDetail(E){let A=E?P:P/2;F.shadow.mapSize.x!==A&&(F.shadow.mapSize.set(A,A),F.shadow.map?.dispose(),F.shadow.map=null,he.shadowHold=0)},async upgradeGround(E){let A=[0,256,512,"1k","2k"];if(!(A.indexOf(E)<=A.indexOf(X)||he.groundBusy)){he.groundBusy=!0;try{let ee=Jo(E,U);if(await Promise.all(Object.values(ee).map(se=>se.userData.loaded)),Object.values(ee).some(se=>!se.image))return;await uo(he,Object.values(ee));for(let[se,$]of Object.entries(ee)){let ce=Q[se].value;Q[se].value=$,ce.dispose()}o&&(Q.uGMapIn.value=1),X=E}finally{he.groundBusy=!1}}},shown:!1,ruins:null};return he.ruins=Promise.resolve(B),he}var Ho="kilic-ses",ur="assets/audio/",fr={wind:1,forge:1,hover:4,pull:1,plant:1,descend:1,hammer:4},dr={hover:.16,pull:.55,plant:.8,descend:.6,hammer:.32},hr=.5,mr=.06,pr=.55,Po=.07;function _o(){let a=null,e=null,t=null,o=0,r=null,i=!1,f=!1;try{f=localStorage.getItem(Ho)==="on"}catch{}let h={},y=!1;function C(){if(a)return!0;if(!y)return!1;let P=window.AudioContext||window.webkitAudioContext;return P?(a=new P,e=a.createGain(),e.gain.value=f?1:0,e.connect(a.destination),Y(),B(i),f||a.suspend(),X(),!0):!1}let w=!1,U=!1;function Q(){w=!0,X()}function X(){if(!f||U||!w||!a)return;U=!0;let P=new Audio().canPlayType('audio/ogg; codecs="opus"')!=="",I=S=>new Promise((j,z)=>{let oe=a.decodeAudioData(S,j,z);oe?.catch&&oe.catch(z)}),O=(S,j)=>fetch(ur+S+j).then(z=>{if(!z.ok)throw new Error(`${S}${j}: ${z.status}`);return z.arrayBuffer()}).then(I);for(let[S,j]of Object.entries(fr)){h[S]=[];for(let z=1;z<=j;z++){let oe=j>1?S+z:S;(P?O(oe,".ogg").catch(()=>O(oe,".mp3")):O(oe,".mp3")).then(q=>{h[S].push(q),S==="wind"&&te(q,t),S==="forge"&&te(q,r)}).catch(q=>console.warn("audio:",q.message))}}}function Y(){t=a.createGain(),t.gain.value=0;let P=a.createGain();P.gain.value=.75;let I=a.createOscillator();I.frequency.value=Po;let O=a.createGain();O.gain.value=.25,I.connect(O).connect(P.gain),t.connect(P).connect(e),I.start(),o=a.currentTime,r=a.createGain(),r.gain.value=0,r.connect(e)}function te(P,I){let O=a.createBufferSource();O.buffer=P,O.loop=!0,O.connect(I),O.start(a.currentTime,Math.random()*P.duration)}function k(P,{gain:I=dr[P],rate:O=1,delay:S=0}={}){let j=h[P];if(!j?.length)return;let z=a.createBufferSource();z.buffer=j[Math.floor(Math.random()*j.length)],z.playbackRate.value=O*(.96+Math.random()*.08);let oe=a.createGain();oe.gain.value=I*(.9+Math.random()*.2),z.connect(oe).connect(e),z.start(a.currentTime+S)}function B(P){if(i=P,!a)return;let I=a.currentTime;t?.gain.setTargetAtTime(P?mr:hr,I,.6),r?.gain.setTargetAtTime(P?pr:0,I,.6)}function ae(P){!f||!C()||k("descend",{rate:P?.92:1.06})}function V(){!a||!i||!f||k("hammer")}function D(){!f||!C()||k("hover")}function W(){!f||!C()||k("pull")}function H(){!f||!C()||k("plant")}function K(){f=!f;try{localStorage.setItem(Ho,f?"on":"off")}catch{}return C()&&(X(),f&&a.resume(),e.gain.setTargetAtTime(f?1:0,a.currentTime,.05),f||setTimeout(()=>{f||a.suspend()},300)),f}let F=()=>{y=!0,f&&!document.body.classList.contains("is-list")&&C()&&a.state==="suspended"&&a.resume()};return["pointerdown","keydown","touchstart"].forEach(P=>window.addEventListener(P,F,{once:!0,passive:!0})),window.addEventListener("rz:list",()=>a?.suspend()),window.addEventListener("rz:scene",()=>{f&&a?.resume()}),document.addEventListener("visibilitychange",()=>{a&&(document.hidden||document.body.classList.contains("is-list")?a.suspend():f&&a.resume())}),{hover:D,pull:W,plant:H,toggle:K,place:B,descend:ae,hammer:V,preload:Q,get enabled(){return f},get wind(){return t},get windPhase(){return t?(a.currentTime-o)*Po:null}}}function ko(a,e){let t=new Me;a.outdoor.add(t);let o={transparent:!0,depthWrite:!1,blending:Ce},r=document.createElement("canvas");r.width=r.height=1024;let i=r.getContext("2d"),f=new ro(r),h=new fe(new Pe(50,50),new Ae({...o,map:f,fog:!1}));t.add(h);let y=103,C=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296;function w(){i.clearRect(0,0,1024,1024);let V=[];function D(W,H,K,F,P){let I=new Path2D;I.moveTo(W,H);let O=F;for(;H<K;H+=3+C()*7)C()<.14&&(O=F+C()*10-5),W+=O+C()*12-6,I.lineTo(W,H),P>1&&C()<.078&&D(W,H,H+(K-H)*(.16+.52*C()),(C()<.5?-1:1)*5,P*.48);V.push([I,P])}D(560,-10,945,-.45,3.5),i.lineJoin="round";for(let[W,H,K]of[[9,"#415aff24",72],[3,"#729bff74",22],[1,"#efffff",6]]){i.shadowColor="#659aff",i.shadowBlur=K,i.strokeStyle=H;for(let[F,P]of V)i.lineWidth=P*W,i.stroke(F)}f.needsUpdate=!0}let U=[];for(let V=0;V<(a.lite?2400:4300);V++){let D=C()*28-14,W=C()*9,H=6-C()*28;U.push(D,W,H,D,W,H)}let Q=new we;Q.setAttribute("position",new Se(U,3));let X=new oo(Q,new Z({...o,uniforms:{clock:{value:0},light:{value:0}},vertexShader:`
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
      void main() { gl_FragColor = vec4(.42,.65,1.,alpha * (1. + light)); }`}));t.add(X);let Y,te,k=2.6,B=!1;a.ruins.then(()=>{B=!0});function ae(V){if(!a.outdoor.visible||!a.shown)return;B&&(Y??(Y=V));let D=e.matches?.38:V-(Y??V)+4,W=Math.floor(D/7.6),H=D%7.6;B&&te!==W&&H<3&&(te=W,w());let K=Math.min(1,H*6)*Math.exp(-Math.max(0,H-.36)*2.1);h.position.set((W%2?1:-1)*Math.min(10,a.camera.aspect*15),21,-124),h.material.opacity=K*(e.matches?.55:1),h.visible=B&&H<3&&K>.004,X.material.uniforms.clock.value=D,X.material.uniforms.light.value=K,a.moon.intensity=k+K*3,a.scene.fog.color.copy(a.skyColors.fog).multiplyScalar(1+K*.54)}return V=>{V&&!t.visible&&(Y=te=void 0),a.outdoor.visible&&(k=a.moon.intensity),t.visible=V,a.weather=V?ae:null}}function Uo(a){let e=matchMedia("(prefers-reduced-motion: reduce)"),t;function o(){let{hour:r}=vo(),i=go(r),f=Math.pow(Math.sin(i*Math.PI),1.5)*(r<12?.45:.97),h=r<12?i*Math.min(1,(12-r)/2):0;a.setDaylight(i,f,h),i===0&&(t??(t=ko(a,e))),t?.(i===0)}return document.addEventListener("visibilitychange",()=>{document.hidden||o()}),setInterval(()=>{document.hidden||o()},3e4),o(),o}var Bo="assets/env/forge-fast.glb";async function Go(a){let e=await fetch("assets/env/forge-"+a+".bin?v=1");if(!e.ok)throw new Error("Missing forge "+a);let t=e.body.pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}async function vr(a,e,t){let o=a.slice(0,e);for(let r=0;r<t;r++)o[r]^=a[e+r];try{let r=await Go("detail");if(r.length!==e-t)throw new Error("Incomplete forge detail");for(let i=0;i<r.length;i++)o[t+i]|=r[i];return await ke.parseAsync(o.buffer,"")}catch{let r=await fetch(Bo),i=new Uint8Array(await r.arrayBuffer());if(!r.ok||i.length!==e)throw new Error("Missing forge fallback");return o.set(i.subarray(t),t),ke.parseAsync(o.buffer,"")}}async function Et(){if(window.DecompressionStream)try{let a=await Go("core"),e=new DataView(a.buffer),t=e.getUint32(8,!0),o=28+e.getUint32(12,!0);if(t+o!==a.length)throw new Error("Incomplete forge core");let r=await ke.parseAsync(a.buffer.slice(0,t),"");return r.details=()=>vr(a,t,o),r}catch{}return ke.loadAsync(Bo)}var Te=document.body,tt=window.matchMedia("(prefers-reduced-motion: reduce)").matches;async function Ma(){let a=document.getElementById("scene"),e=navigator.connection?.saveData===!0||/(^|-)2g$/.test(navigator.connection?.effectiveType)||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,t=Math.min(window.devicePixelRatio,e?1.25:1.75),o=!navigator.connection?.saveData&&!/(^|-)2g$/.test(navigator.connection?.effectiveType),r=!e&&!document.hidden&&!location.hash&&matchMedia("(pointer: fine)").matches,i=r||be()?Et().catch(()=>null):null;if(o){for(let m of Rt)mo(m);await new Promise(m=>setTimeout(m,0))}let f=performance.now(),h=Do(a,{lite:e,maxPR:t,reducedMotion:tt}),y=Uo(h),C=_o(),w=po(h,{reducedMotion:tt,audio:C,onOpened:kt,onClosing:At}),U=null;new URLSearchParams(location.search).has("debug")&&(window.__site={field:w,world:h,gsap:He,get forge(){return U}});let Q=null;a.addEventListener("pointermove",m=>w.pointerMove(m.clientX,m.clientY)),a.addEventListener("pointerleave",()=>w.pointerLeave());let X=()=>w.hurry();window.addEventListener("keydown",X),a.addEventListener("pointerdown",m=>{X(),Q={x:m.clientX,y:m.clientY},w.pointerDown(m.clientX)}),window.addEventListener("pointercancel",()=>{w.pointerUp(),Q=null}),window.addEventListener("pointerup",m=>{if(w.pointerUp(),!Q||m.target!==a){Q=null;return}let _=Math.hypot(m.clientX-Q.x,m.clientY-Q.y);if(Q=null,_>6)return;if(w.state==="forge"&&U){w.pointerMove(m.clientX,m.clientY);let M=U.pick(w.ndc);M>=0&&at(M);return}if(w.state!=="home")return;let R=w.pickAt(m.clientX,m.clientY);R>=0&&at(R)});let Y=0;window.addEventListener("wheel",m=>{Te.classList.contains("is-list")||(X(),!(m.target.closest?.(".panel, .sources, .palette")||Math.abs(m.deltaY)<12||performance.now()<Y)&&(Y=performance.now()+900,it(Math.sign(m.deltaY)),be()&&V()))},{passive:!0});let te=null;a.addEventListener("touchstart",m=>{te=m.touches[0].clientY},{passive:!0}),a.addEventListener("touchend",m=>{if(te===null)return;let _=te-m.changedTouches[0].clientY;te=null,Math.abs(_)>70&&(it(Math.sign(_)),be()&&V())},{passive:!0}),window.addEventListener("resize",()=>{h.resize(),y(),w.relayout()});let k,B,ae=new Promise(m=>{B=m});function V(m=!1){if(m||B(),k)return;let _=i||Et().catch(()=>null);i=null,k=import("./forge-DHJ4HMSG.js").then(({createForge:R})=>R(h,{audio:C,reducedMotion:tt,roomLoad:_,weaponsWanted:ae})).then(R=>{U=R,w.attachForge(R),_t(R)}).catch(R=>{k=null,console.error("forge failed to load",R),be()&&Ie()})}let D=window.requestIdleCallback||(m=>setTimeout(m,1));window.addEventListener("hashchange",()=>{!Te.classList.contains("is-list")&&be()&&V()}),window.addEventListener("rz:scene",()=>{be()&&V(),h.resize(),y(),w.relayout()}),be()?V():r&&V(!0),Le(.3),h.upgradeGround(256);let W=w.front,H=new Promise(m=>setTimeout(m,h.parallel?100:350)),K=Promise.all([fo(h,h.scene,{shadows:["depth"]}),ho(h)]).then(()=>Le(.7));await Promise.all([K,Promise.race([W,H])]),h.shown=!0,Le(1),Te.classList.remove("is-loading","pre-intro","pre-ui"),Pt(w,C);let F=w.intro((performance.now()-f)/1e3);location.hash.length>1&&w.hurry(),F.then(()=>Dt()),w.planted.then(()=>C.preload()),Promise.all([w.planted,k]).then(()=>Mt(h.renderer.getContext())),Promise.all([F,w.planted,h.ruins]).then(()=>new Promise(m=>D(m,{timeout:1500}))).then(async()=>{document.hidden||Te.classList.contains("is-list")||navigator.connection?.saveData||be()||(await h.upgradeGround(512),!e&&mt()>=3e5&&!Te.classList.contains("is-list")&&await h.upgradeGround("1k"))}).catch(m=>console.error("startup",m)),He.ticker.remove(He.updateRoot);let P=performance.now(),I=0,O=He.ticker.time,S=!1,j=h.renderer;h.quality={dof:!0,fx:!0,shadow:!0},h.windPhase=()=>C.windPhase,j.shadowMap.autoUpdate=!1;let oe=window.matchMedia("(pointer: coarse)").matches?Math.min(t,1.25):.75,q=t,u=0,l=0,s=0,d=performance.now()+4e3;function g(m){if(performance.now()<d||(l+=m,u++,u<60))return;let _=s=l/u;u=0,l=0;let R=h.quality,M=()=>{d=performance.now()+1500};if(_>24&&R.fx){R.fx=!1,M();return}if(_>24&&R.dof){R.dof=!1,M();return}if(_>24&&R.shadow){R.shadow=!1,h.setShadowDetail(!1),M();return}if(_<13&&q===t&&!R.shadow){R.shadow=!0,h.setShadowDetail(!0),M();return}if(_<13&&q===t&&!R.dof){R.dof=!0,M();return}if(_<13&&q===t&&!R.fx){R.fx=!0,M();return}let G=_>24?Math.max(oe,q-.25):_<13?Math.min(t,q+.25):q;G!==q&&(q=G,j.setPixelRatio(q),h.composer.setPixelRatio?.(q),h.resize(),M())}let v=null;new URLSearchParams(location.search).has("diag")&&(v=document.createElement("pre"),v.style.cssText="position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none",document.body.appendChild(v),setInterval(()=>{let m=h.quality;v.textContent=`pr ${q.toFixed(2)} (dpr ${window.devicePixelRatio}) ${j.domElement.width}x${j.domElement.height}
fx ${m.fx} dof ${m.dof} shadow ${m.shadow}
frame ${s.toFixed(1)} ms  line ${(mt()/1024).toFixed(0)} KB/s`},500));let x=0,c=!1,T=0;a.addEventListener("webglcontextlost",()=>{c||(c=!0,Ie())}),window.addEventListener("pagehide",m=>{m.persisted||c||(c=!0,j.dispose(),j.forceContextLoss())});let n;window.addEventListener("rz:scene",()=>{cancelAnimationFrame(n),P=performance.now(),n=requestAnimationFrame(p)});function p(){if(c||Te.classList.contains("is-list"))return;n=requestAnimationFrame(p);let m=performance.now(),_=Math.max(0,(m-P)/1e3),R=Math.min(_,.25);P=m,O+=_;try{if(He.updateRoot(O),c||document.hidden||Te.classList.contains("is-list"))return;I+=R,h.update(tt?0:I),w.update(I,R),U?.update(I,R,{active:w.below||w.state==="moving",ndc:w.ndc}),w.below!==S&&(S=w.below,C.place(S),Te.classList.toggle("is-below",S),S&&Ht());let M=w.below&&!U;M!==Te.classList.contains("forge-wait")&&Te.classList.toggle("forge-wait",M),Ut(),a.style.cursor=w.state==="open"?"grab":w.state==="home"&&w.hovered>=0||w.state==="forge"&&U?.hovered>=0?"pointer":"";let G=h.shadowHold>0;G&&h.shadowHold--;let ie=w.state==="home"&&w.hovered<0||w.state==="forge"&&U&&!U.hammerMoving;j.shadowMap.needsUpdate=!G&&x++%(ie?6:2)===0,h.paused||h.render(),_<.2&&g(_*1e3),T=0}catch(M){T++===0&&console.error(M),T>90&&(c=!0,Ie())}}n=requestAnimationFrame(p)}export{Ma as start};
