import{a as Bo,b as x,d as Go}from"./chunk-7ZRTEG5O.js";import{Aa as Io,C as f,D as Ne,E as me,F as kt,G as Pe,H as ue,J as pe,K as G,L as xo,M as at,N as wo,O as bo,P as yo,Q as Eo,R as Oe,S as To,T as Co,U as At,X as So,Y as Ro,Z as it,a as _e,aa as Dt,b as no,ba as _t,ca as Ht,d as so,da as Mo,e as tt,ea as ko,f as ot,fa as Ao,g as He,ga as Do,h as lo,i as co,j as uo,ja as Pt,k as rt,ka as _o,l as fo,la as Ho,m as ho,n as Ct,na as zt,o as St,oa as Lt,p as ce,pa as Po,q as mo,qa as We,r as Rt,ra as Ve,s as po,sa as zo,t as W,ta as Z,u as vo,v as go,va as Lo,w as Mt,x as se,ya as Uo,z as X,za as Fo}from"./chunk-G66B2PJH.js";var nt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var V=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Mr=new wo(-1,1,1,-1,0,1),Ut=class extends Pe{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}},kr=new Ut,re=class{constructor(e){this._mesh=new ue(kr,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Mr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Se=class extends V{constructor(e,o){super(),this.textureID=o!==void 0?o:"tDiffuse",e instanceof G?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pe.clone(e.uniforms),this.material=new G({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new re(this.material)}render(e,o,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var qe=class extends V{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,r){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,u;this.inverse?(n=0,u=1):(n=1,u=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,n,4294967295),a.buffers.stencil.setClear(u),a.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},st=class extends V{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var lt=class{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){let r=e.getSize(new W);this._width=r.width,this._height=r.height,o=new se(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ce}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Se(nt),this.copyPass.material.blending=ot,this.clock=new Ho}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let o=this.renderer.getRenderTarget(),r=!1;for(let i=0,a=this.passes.length;i<a;i++){let n=this.passes[i];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),n.needsSwap){if(r){let u=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(u.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(u.EQUAL,1,4294967295)}this.swapBuffers()}qe!==void 0&&(n instanceof qe?r=!0:n instanceof st&&(r=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){let o=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(r,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ct=class extends V{constructor(e,o,r=null,i=null,a=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=r,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new f}render(e,o,r){let i=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=i}};var No={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new f(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ze=class t extends V{constructor(e,o,r,i){super(),this.strength=o!==void 0?o:1,this.radius=r,this.threshold=i,this.resolution=e!==void 0?new W(e.x,e.y):new W(256,256),this.clearColor=new f(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new se(a,n,{type:ce}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let m=new se(a,n,{type:ce});m.texture.name="UnrealBloomPass.h"+d,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let v=new se(a,n,{type:ce});v.texture.name="UnrealBloomPass.v"+d,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),a=Math.round(a/2),n=Math.round(n/2)}let u=No;this.highPassUniforms=pe.clone(u.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new G({uniforms:this.highPassUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new W(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;let g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let s=nt;this.copyUniforms=pe.clone(s.uniforms),this.blendMaterial=new G({uniforms:this.copyUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,blending:He,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new f,this.oldClearAlpha=1,this.basic=new Ne,this.fsQuad=new re(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,o){let r=Math.round(e/2),i=Math.round(o/2);this.renderTargetBright.setSize(r,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(r,i),this.renderTargetsVertical[a].setSize(r,i),this.separableBlurMaterials[a].uniforms.invSize.value=new W(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2)}render(e,o,r,i,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let u=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=u.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),u=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=n}getSeperableBlurMaterial(e){let o=[];for(let r=0;r<e;r++)o.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new G({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new G({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ze.BlurDirectionX=new W(1,0);ze.BlurDirectionY=new W(0,1);var Oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ut=class extends V{constructor(){super();let e=Oo;this.uniforms=pe.clone(e.uniforms),this.material=new Mo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new re(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vo.getTransfer(this._outputColorSpace)===po&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===co?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===rt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ho&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Wo={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};var dt=class extends V{constructor(e,o,r){super(),this.scene=e,this.camera=o;let i=r.focus!==void 0?r.focus:1,a=r.aperture!==void 0?r.aperture:.025,n=r.maxblur!==void 0?r.maxblur:1;this.renderTargetDepth=new se(1,1,{minFilter:St,magFilter:St,type:ce}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Eo,this.materialDepth.depthPacking=mo,this.materialDepth.blending=ot;let u=Wo,l=pe.clone(u.uniforms);l.tDepth.value=this.renderTargetDepth.texture,l.focus.value=i,l.aspect.value=o.aspect,l.aperture.value=a,l.maxblur.value=n,l.nearClip.value=o.near,l.farClip.value=o.far,this.materialBokeh=new G({defines:Object.assign({},u.defines),uniforms:l,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader}),this.uniforms=l,this.fsQuad=new re(this.materialBokeh),this._oldClearColor=new f}render(e,o,r){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let i=e.getClearAlpha(),a=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=r.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(i),e.autoClear=a}setSize(e,o){this.materialBokeh.uniforms.aspect.value=e/o,this.renderTargetDepth.setSize(e,o)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};var qo=new X(.3,.15,-1).normalize(),Re=qo.clone(),It={value:0},M={zenith:new f(197903),horizon:new f(1186879),moonGlow:new f(9414896),fog:new f(1450569),haze:new f(2372447),ground:new f(.085,.09,.115),groundLight:new f(.17,.175,.21),mist:new f(6123422),disc:new f(1,.99,.95),rim:new f(8229846).multiplyScalar(.8),band:new f(0)},Gt={band:new f(0),zenith:new f(2765890),horizon:new f(6779261),moonGlow:new f(16764822),haze:new f(6253176),mist:new f(10331826),disc:new f(2.6,2.15,1.5),rim:new f(14268815).multiplyScalar(.5),ridgeNear:new f(5200230),ridgeFar:new f(6252917),key:new f(16770244),fill:new f(11845844),hemiSky:new f(9016744),hemiGround:new f(2565151)},Ar={band:new f(13662286),zenith:new f(1711410),horizon:new f(5127248),moonGlow:new f(16752736),fog:new f(71e5),haze:new f(5523030),mist:new f(9863306),disc:new f(1.3,.85,.55),rim:new f(16751196).multiplyScalar(.9),ridgeNear:new f(3813956),ridgeFar:new f(5390415),key:new f(16751194),fill:new f(11049144),hemiSky:new f(6182e3),hemiGround:new f(1380366)};Gt.fog=Gt.horizon.clone().multiplyScalar(1.35);function ft(t,e){let o=Math.sin(t*127.1+e*311.7)*43758.5453;return o-Math.floor(o)}function Dr(t,e){let o=Math.floor(t),r=Math.floor(e),i=t-o,a=e-r,n=i*i*(3-2*i),u=a*a*(3-2*a),l=ft(o,r),g=ft(o+1,r),s=ft(o,r+1),d=ft(o+1,r+1);return l+(g-l)*n+(s-l)*u+(l-g-s+d)*n*u}function $e(t,e,o=5){let r=0,i=.5,a=1;for(let n=0;n<o;n++)r+=i*Dr(t*a,e*a),a*=2.03,i*=.5;return r}var ht=(t,e,o)=>{let r=Math.min(Math.max((o-t)/(e-t),0),1);return r*r*(3-2*r)},vt=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function $o(){return new G({side:so,depthWrite:!1,fog:!1,uniforms:{uMoon:{value:Re},uDay:It,uZenith:{value:M.zenith},uHorizon:{value:M.horizon},uGlow:{value:M.moonGlow},uDisc:{value:M.disc},uBand:{value:M.band}},vertexShader:`
      varying vec3 vDir;
      void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 uMoon, uZenith, uHorizon, uGlow, uDisc, uBand;
      uniform float uDay;
      varying vec3 vDir;
      ${vt}
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uZenith, smoothstep(-0.05, 0.6, h));
        col += uHorizon * 0.35 * exp(-abs(h) * 14.0);
        col += uBand * exp(-abs(h) * 9.0); // dawn/dusk glow, black otherwise
        float m = max(dot(d, uMoon), 0.0);
        col += uGlow * (pow(m, 8.0) * 0.08 + pow(m, 90.0) * 0.14 + pow(m, 1400.0) * 0.3);
        // moon disc with soft maria; by day a larger, softer sun behind haze
        float disc = smoothstep(mix(0.99952, 0.99966, uDay), mix(0.99962, 0.99975, uDay), m);
        vec3 tang = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
        vec3 bit = cross(tang, uMoon);
        vec2 mp = vec2(dot(d, tang), dot(d, bit)) * 1300.0;
        float maria = smoothstep(0.45, 0.75, fbm(mp * 0.06 + 3.0)) * (1.0 - uDay);
        vec3 moon = uDisc * (1.3 - maria * 0.35);
        col = mix(col, moon, disc);
        // thin cloud bands drifting across the lower sky; a grey overcast by day
        float band = fbm(vec2(atan(d.z, d.x) * 3.0, h * 9.0)) * smoothstep(0.02, 0.18, h) * smoothstep(0.45, 0.15, h);
        float deck = smoothstep(0.35, 0.8, fbm(vec2(atan(d.z, d.x) * 2.0, h * 4.0) + 7.0)) * smoothstep(0.05, 0.5, h);
        col = mix(col, uHorizon * 0.55, band * mix(0.45, 0.6, uDay));
        col = mix(col, uZenith * 0.8, deck * uDay * 0.5);
        col += uGlow * band * pow(m, 4.0) * 0.25;
        // by day: a hot halo tight round the sun and faint rays, so it never reads as the moon
        float ray = 0.55 + 0.45 * sin(atan(dot(d, bit), dot(d, tang)) * 13.0) * sin(atan(dot(d, bit), dot(d, tang)) * 5.0 + 1.3);
        col += uGlow * uDay * (pow(m, 900.0) * 0.55 + pow(m, 60.0) * 0.07 + pow(m, 14.0) * ray * 0.05);
        gl_FragColor = vec4(col, 1.0);
      }`})}function _r(t=1800){let e=new Float32Array(t*3),o=new Float32Array(t),r=new Float32Array(t);for(let n=0;n<t;n++){let u=Math.random(),l=Math.random()*.85+.1,g=u*Math.PI*2,s=l,d=Math.sqrt(1-s*s);e.set([Math.cos(g)*d*180,s*180,Math.sin(g)*d*180],n*3),o[n]=Math.pow(Math.random(),6)*2.6+.6,r[n]=Math.random()*100}let i=new Pe;i.setAttribute("position",new me(e,3)),i.setAttribute("aSize",new me(o,1)),i.setAttribute("aPhase",new me(r,1));let a=new G({transparent:!0,depthWrite:!1,fog:!1,blending:He,uniforms:{uTime:{value:0},uPR:{value:1},uMoon:{value:Re},uDay:It},vertexShader:`
      attribute float aSize; attribute float aPhase;
      uniform float uTime, uPR, uDay; uniform vec3 uMoon;
      varying float vA;
      void main(){
        vec3 d = normalize(position);
        float tw = 0.65 + 0.35 * sin(uTime * (0.6 + fract(aPhase) * 1.8) + aPhase);
        float nearMoon = smoothstep(0.985, 0.94, dot(d, uMoon));
        vA = tw * smoothstep(0.08, 0.35, d.y) * nearMoon * (1.0 - smoothstep(0.0, 0.45, uDay));
        gl_PointSize = aSize * uPR;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      varying float vA;
      void main(){ float r = length(gl_PointCoord - 0.5); if (r > 0.5) discard;
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), vA * smoothstep(0.5, 0.0, r)); }`});return new it(i,a)}var jo=`
  uniform vec3 uHaze; uniform float uHazeA, uHazeT;
  void applyHaze(inout vec3 col, vec3 w){
    float h = exp(-max(w.y, 0.0) * 0.42) * smoothstep(12.0, 34.0, length(w.xz - cameraPosition.xz));
    h *= 0.55 + 0.6 * fbm(w.xz * 0.045 + 2.0 + vec2(uHazeT * 0.02, uHazeT * 0.004));
    float bank = vn(vec2(w.x * 0.035 + uHazeT * 0.03, w.z * 0.16 + 4.0));
    h *= 0.7 + 0.6 * smoothstep(0.35, 0.8, bank) * exp(-max(w.y, 0.0) * 0.25);
    col = mix(col, uHaze, clamp(h * uHazeA, 0.0, 1.0));
  }
`,pt={uHaze:{value:M.haze},uHazeA:{value:.85},uHazeT:{value:0}},Hr=typeof createImageBitmap<"u"&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent);function mt(t,e,o){let r=new go;return r.userData.loaded=new Promise(i=>{let a=n=>{r.image=n,r.needsUpdate=!0,i()};Hr?(r.flipY=!1,fetch(t).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>createImageBitmap(n,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(a,i)):new Ao().load(t,a,void 0,i)}),r.wrapS=r.wrapT=Ct,r.anisotropy=o,e&&(r.colorSpace=Rt),r}var Pr=`
  vec3 groundShade(vec2 p){
    float n = fbm(vec2(p.x * 0.3 + 11.0, p.y * 0.3));
    return mix(uGShadeA, uGShadeB, smoothstep(0.35, 0.75, n) * 0.8);
  }
`,zr=`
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
`,je={at:new X,color:new f,amount:{value:0},reach:{value:1}};function Qo(t,e,o){t.onBeforeCompile=r=>{Object.assign(r.uniforms,e,pt),o&&(r.defines={...r.defines,GROUND_IMPACT:""}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGDiff, uGNor, uGArm;
        uniform vec3 uGShadeA, uGShadeB;
        uniform float uGNs, uEarthL, uGMapIn;
        varying vec3 vGW;
        ${vt}
        ${Pr}
        ${jo}
        ${zr}`).replace("#include <fog_fragment>",`gl_FragColor.rgb += crackGlow(vGW.xz);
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
        }`)},t.customProgramCacheKey=()=>o?"ground-impact":"ground"}var Lr="assets/textures/brown_mud_rocks_01/",Ur={uGDiff:["diff",!0],uGNor:["nor_gl",!1],uGArm:["arm",!1]},Br={256:"webp",512:"webp","1k":"jpg","2k":"jpg"};function Gr(t,e){return Object.fromEntries(Object.entries(Ur).map(([o,[r,i]])=>[o,mt(`${Lr}${r}_${t}.${Br[t]}`,i,e)]))}function Fr(){let t=(e,o,r,i)=>{let a=new So(new Uint8Array([e,o,r,255]),1,1);return a.wrapS=a.wrapT=Ct,i&&(a.colorSpace=Rt),a.needsUpdate=!0,a};return{uGDiff:{value:t(128,128,128,!0)},uGNor:{value:t(128,128,255,!1)},uGArm:{value:t(255,255,0,!1)},uGMapIn:{value:0},uGShadeA:{value:M.ground},uGShadeB:{value:M.groundLight},uGNs:{value:1.15},uEarthL:{value:(.0423+.0335+.0222)/3},uCrackAt:{value:je.at},uCrackCol:{value:je.color},uCrackA:je.amount,uCrackR:je.reach}}function Ir(t){let e=new at(240,240,240,240);e.rotateX(-Math.PI/2);let o=e.attributes.position,r=new Float32Array(o.count*3),i=new f;for(let u=0;u<o.count;u++){let l=o.getX(u),g=o.getZ(u),s=Math.hypot(l,(g+2)*1.15),d=ht(9,24,s),m=($e(l*.045,g*.045)-.5)*2.4*d;m+=($e(l*.5,g*.5)-.5)*.07,m+=ht(30,110,s)*$e(l*.02+7,g*.02)*9,o.setY(u,m);let v=$e(l*.3+11,g*.3);i.copy(M.ground).lerp(M.groundLight,ht(.35,.75,v)*.8),r.set([i.r,i.g,i.b],u*3)}e.setAttribute("color",new me(r,3)),e.computeVertexNormals();let a=new ko({vertexColors:!0,roughness:1,metalness:0,side:tt});Qo(a,t,!1);let n=new ue(e,a);return n.receiveShadow=!0,n}function Nr(t,e){t.name!=="impact_earth"||t.userData.grounded||(t.userData.grounded=!0,t.vertexColors=!0,t.roughness=1,Qo(t,e,!0),t.needsUpdate=!0)}function Or(){let t=new Oe;return[{z:-95,base:0,amp:12,f:.02,seed:5,color:1055293},{z:-150,base:4,amp:22,f:.012,seed:9,color:1253190}].reverse().forEach(o=>{let r=new Dt;r.moveTo(-320,-20);for(let a=-320;a<=320;a+=4)r.lineTo(a,o.base+$e(a*o.f+o.seed,o.seed)*o.amp);r.lineTo(320,-20);let i=new ue(new _t(r),new Ne({color:o.color,fog:!1}));i.userData.near=o.z===-95,i.position.z=o.z,t.add(i)}),t}function Wr(t,e=!1){t.onBeforeCompile=o=>{Object.assign(o.uniforms,pt),o.uniforms.uMoonW={value:Re},o.uniforms.uRim={value:M.rim},o.uniforms.uFogC={value:M.fog},o.uniforms.uRuinIn=Le,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRW; varying vec3 vRN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vRW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRN = normalize(mat3(modelMatrix) * objectNormal);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uMoonW, uRim, uFogC; uniform float uRuinIn;
        varying vec3 vRW; varying vec3 vRN;
        ${vt}
        ${jo}`).replace("#include <fog_fragment>",`applyHaze(gl_FragColor.rgb, vRW);
        #include <fog_fragment>
        gl_FragColor.rgb = mix(uFogC, gl_FragColor.rgb, uRuinIn * uRuinIn * (3.0 - 2.0 * uRuinIn));
        ${e?`{
          float d = length(vRW - cameraPosition);
          vec3 sil = uFogC * mix(0.6, 0.72, smoothstep(50.0, 95.0, d));
          sil = mix(sil, uFogC, exp(-max(vRW.y, 0.0) * 0.3) * 0.55);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, sil, smoothstep(36.0, 64.0, d));
        }`:""}`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          float n = fbm(vRW.xz * 0.45 + vRW.y * 0.25);
          float up = smoothstep(0.55, 0.92, vRN.y);
          float moss = up * smoothstep(0.38, 0.62, n) + smoothstep(1.4, 0.0, vRW.y) * smoothstep(0.3, 0.7, n) * 0.8;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.42, 0.55, 0.4), clamp(moss, 0.0, 1.0));
          float streak = vn(vec2((vRW.x + vRW.z) * 2.7, vRW.y * 0.12));
          diffuseColor.rgb *= 0.78 + 0.3 * streak;
        }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        {
          vec3 mv = normalize(mat3(viewMatrix) * uMoonW);
          float fr = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.5);
          reflectedLight.directDiffuse += uRim * fr * smoothstep(-0.05, 0.5, dot(normal, mv));
        }`)},t.customProgramCacheKey=()=>e?"ruin-far":"ruin"}var Le={value:1},Vr=new Set(["stone","stone_dark","stone_moss","stone_pale"]);function qr(t,e,o,r,i){let a=new Set,n=new X,u=null,l=()=>{if(u)return u;let m="assets/textures/rock_surface/";return u=[mt(m+"diff_512.webp",!0,o),mt(m+"nor_gl_512.webp",!1,o),mt(m+"arm_512.webp",!1,o)],u},g=Lt("assets/env/ruins-near.glb",5).then(m=>d(m,!0)).catch(m=>{r(),console.error("ruins failed to load",m)}),s=g.then(()=>Lt("assets/env/ruins-far.glb",6)).then(m=>d(m,!1)).catch(m=>{i(),console.error("far ruins failed to load",m)});return Promise.all([g,s]).then(([m])=>m);async function d(m,v){let[N,Y,F]=l(),_=m.scene;_.scale.setScalar(.6),_.position.z=-12,_.updateMatrixWorld(!0),_.traverse(E=>{if(!E.isMesh)return;E.receiveShadow=!0,E.geometry.computeBoundingSphere();let K=E.geometry.boundingSphere;n.copy(K.center).applyMatrix4(E.matrixWorld),E.castShadow=n.length()<26&&K.radius*E.matrixWorld.getMaxScaleOnAxis()<8;let A=E.material,C=A.name.endsWith("_flat"),j=C?A.name.slice(0,-5):A.name;if(j==="cold_glow"){A.emissiveIntensity=Math.min(A.emissiveIntensity,.12);return}a.has(A)||(a.add(A),C&&(A.flatShading=!0),Vr.has(j)&&(A.color.multiplyScalar(5.5),Object.assign(A,{map:N,normalMap:Y,roughnessMap:F,aoMap:F,aoMapIntensity:.8,roughness:1}),A.normalScale.set(1.3,1.3)),Wr(A,j==="stone_far"),A.needsUpdate=!0)}),await Promise.all([N,Y,F].map(E=>E.userData.loaded));let J=Ve(t,_,{shadows:["depth"],depthPass:t.depthPass,stage:()=>{_.visible=!1,_.userData.landing=!0,e.add(_)}});return(v?r:i)(),await J,_.visible=!0,_.userData.landing=!1,!v&&t.shown&&(Le.value=0),_}}var Yo=Array.from({length:6},()=>new Mt(0,0,0,0));function Vo(t,e,o,r){let i=new G({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uColor:{value:M.mist},uAlpha:{value:o},uSpeed:{value:r},uScale:{value:e},uHoles:{value:Yo}},vertexShader:`
      varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`
      uniform float uTime, uAlpha, uSpeed, uScale; uniform vec3 uColor; uniform vec4 uHoles[6];
      varying vec2 vUv; varying vec3 vW;
      ${vt}
      void main(){
        // parted around each blade: thinned in a soft ring and pushed outward
        float part = 1.0; vec2 push = vec2(0.0);
        for (int i = 0; i < 6; i++) {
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
      }`}),a=new ue(new at(70,50),i);return a.rotation.x=-Math.PI/2,a.position.set(0,t,-6),a.renderOrder=2,a}function $r(t=140){let e=new Float32Array(t*3),o=new Float32Array(t);for(let a=0;a<t;a++)e.set([(Math.random()-.5)*22,Math.random()*3.2+.2,Math.random()*-12+3],a*3),o[a]=Math.random()*100;let r=new Pe;r.setAttribute("position",new me(e,3)),r.setAttribute("aSeed",new me(o,1));let i=new G({transparent:!0,depthWrite:!1,blending:He,uniforms:{uTime:{value:0},uPR:{value:1},uAlpha:{value:1}},vertexShader:`
      attribute float aSeed; uniform float uTime, uPR, uAlpha; varying float vA;
      void main(){
        vec3 p = position;
        float t = uTime * (0.12 + fract(aSeed) * 0.15) + aSeed;
        p += vec3(sin(t * 1.3) * 0.6, sin(t * 0.9) * 0.35, cos(t * 1.1) * 0.6);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vA = (0.4 + 0.6 * pow(0.5 + 0.5 * sin(uTime * 1.7 + aSeed * 3.0), 3.0)) * smoothstep(-28.0, -8.0, mv.z) * uAlpha;
        gl_PointSize = (3.0 + fract(aSeed * 7.0) * 3.0) * uPR * (6.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying float vA;
      void main(){ float r = length(gl_PointCoord - 0.5); if (r > 0.5) discard;
        gl_FragColor = vec4(vec3(0.72, 0.9, 1.0), vA * pow(1.0 - r * 2.0, 2.0) * 0.85); }`});return new it(r,i)}function jr(t=44){let e=new Float32Array(t*3),o=new Float32Array(t);for(let a=0;a<t;a++)e.set([(Math.random()-.5)*24,Math.random()*3+.15,Math.random()*-13+4],a*3),o[a]=Math.random()*100;let r=new Pe;r.setAttribute("position",new me(e,3)),r.setAttribute("aSeed",new me(o,1));let i=new G({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:0},uPR:{value:1},uColor:{value:new f}},vertexShader:`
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
        gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.15, r) * 0.7); }`});return new it(r,i)}function Qr(t=3){let e=new Dt;e.moveTo(0,-.05),e.quadraticCurveTo(.032,-.01,0,.05),e.quadraticCurveTo(-.032,-.01,0,-.05);let o=new _t(e,4),r=new _o().copy(o);r.instanceCount=t,r.setAttribute("aSeed",new Ro(new Float32Array(Array.from({length:t},(n,u)=>u*.37+Math.random()*.2)),1));let i=new G({side:tt,uniforms:{uTime:{value:0},uWind:{value:0},uColor:{value:new f}},vertexShader:`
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
      void main(){ gl_FragColor = vec4(uColor * vShade, 1.0); }`}),a=new ue(r,i);return a.frustumCulled=!1,a}var Bt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ft=class extends V{constructor(){super(),this.needsSwap=!1,this.enabled=!1;let e={type:ce,depthBuffer:!1};this.rtA=new se(1,1,e),this.rtB=new se(1,1,e),this.light=new W(.5,.5),this.aspect=1,this.mask=new G({uniforms:{tColor:{value:null},tDepth:{value:null},uLight:{value:this.light},uAspect:{value:1},uFloor:{value:new f}},vertexShader:Bt,fragmentShader:`
        uniform sampler2D tColor, tDepth; uniform vec2 uLight; uniform float uAspect; uniform vec3 uFloor; varying vec2 vUv;
        void main(){
          float sky = step(0.99999, texture2D(tDepth, vUv).x);
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float near = exp(-dot(d, d) * 14.0);
          vec3 c = texture2D(tColor, vUv).rgb;
          // only what outshines the plain sky: the disc and its halo
          c = max(min(c, vec3(3.0)) - uFloor, 0.0);
          gl_FragColor = vec4(c * sky * near, 1.0);
        }`,depthTest:!1,depthWrite:!1});let o=r=>new G({uniforms:{tIn:{value:null},uLight:{value:this.light},uStep:{value:r}},vertexShader:Bt,fragmentShader:`
        uniform sampler2D tIn; uniform vec2 uLight; uniform float uStep; varying vec2 vUv;
        void main(){
          vec2 dv = (uLight - vUv) * uStep;
          float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec2 uv = vUv + dv * j;
          vec3 acc = vec3(0.0); float w = 1.0, sum = 0.0;
          for (int i = 0; i < 16; i++) { acc += texture2D(tIn, uv).rgb * w; sum += w; w *= 0.93; uv += dv; }
          gl_FragColor = vec4(acc / sum, 1.0);
        }`,depthTest:!1,depthWrite:!1});this.blurA=o(.045),this.blurB=o(.012),this.add=new G({uniforms:{tIn:{value:null},uTint:{value:new f},uStrength:{value:0},uLight:{value:this.light},uAspect:this.mask.uniforms.uAspect},vertexShader:Bt,fragmentShader:`
        uniform sampler2D tIn; uniform vec3 uTint; uniform float uStrength, uAspect; uniform vec2 uLight; varying vec2 vUv;
        void main(){
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float r = length(d);
          // kept off the disc itself, so the moon stays crisp and the shafts start beside it
          gl_FragColor = vec4(texture2D(tIn, vUv).rgb * uTint * uStrength * exp(-r * 1.6) * mix(0.18, 1.0, smoothstep(0.03, 0.16, r)), 1.0);
        }`,blending:He,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new re(this.mask)}setSize(e,o){this.rtA.setSize(Math.max(1,e>>1),Math.max(1,o>>1)),this.rtB.setSize(Math.max(1,e>>1),Math.max(1,o>>1)),this.mask.uniforms.uAspect.value=e/Math.max(o,1)}render(e,o,r){let i=this.quad;this.mask.uniforms.tColor.value=r.texture,this.mask.uniforms.tDepth.value=r.depthTexture,i.material=this.mask,e.setRenderTarget(this.rtA),i.render(e),this.blurA.uniforms.tIn.value=this.rtA.texture,i.material=this.blurA,e.setRenderTarget(this.rtB),i.render(e),this.blurB.uniforms.tIn.value=this.rtB.texture,i.material=this.blurB,e.setRenderTarget(this.rtA),i.render(e),this.add.uniforms.tIn.value=this.rtA.texture,i.material=this.add;let a=e.autoClear;e.autoClear=!1,e.setRenderTarget(r),i.render(e),e.autoClear=a}};function Yr(t){let e=new At;e.add(new ue(new Ht(50,48,24),$o()));let o=(a,n,u,l,g)=>{let s=new ue(new at(a,n),new Ne({color:new f(13162239).multiplyScalar(u),side:tt}));s.position.set(...l),s.lookAt(...g),e.add(s)};o(30,6,1.4,[0,18,14],[0,0,0]),o(26,7,.9,[0,3,30],[0,1.5,0]),o(4,26,2.2,[-20,6,-16],[0,2,0]),o(4,20,.7,[22,5,6],[0,2,0]);let r=new bo(t),i=r.fromScene(e,.02,.1,100).texture;return r.dispose(),i}var Kr={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new W(1,1)},uGrade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`},Xr={uniforms:{tDiffuse:{value:null},uRes:{value:new W(1,1)},uStrata:{value:new Mt(0,0,1,0)},uCamY:{value:0},uFlare:{value:new X(.5,.5,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Ko(t){let e=new To({canvas:t,antialias:!0,powerPreference:"high-performance"}),o=Math.min(window.devicePixelRatio,1.75);e.setPixelRatio(o),e.toneMapping=rt,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=no;let r=new At;r.fog=new Co(M.fog,.022),r.environment=Yr(e),r.environmentIntensity=1.35;let i=new xo(30,1,.1,400),a=new ue(new Ht(300,64,32),$o());a.renderOrder=-2;let n=_r();n.renderOrder=-1;let u=new Oe;u.add(a,n);let l=Math.min(8,e.capabilities.getMaxAnisotropy()),g=Fr(),s=0,d=new Oe,m=new Oe;m.visible=!1;let v=Or();d.add(v,Ir(g)),r.add(u,d,m);let N=Vo(.14,.18,.16,.05),Y=Vo(.7,.1,.06,.03),F=$r(),_=jr(),J=Qr();d.add(N,Y,F,_,J);let E=new Pt(12374271,2.6);E.position.copy(qo).multiplyScalar(30).setY(16),E.castShadow=!0,E.shadow.mapSize.set(2048,2048),Object.assign(E.shadow.camera,{left:-12,right:12,top:10,bottom:-6,near:1,far:70}),E.shadow.bias=-4e-4,E.shadow.normalBias=.02;let K=new Pt(10334440,1.25);K.position.set(3,4,9);let A=new Do(2899322,329228,.5);d.add(E,K,A),r.add(E.target);let C=new lt(e);for(let h of[C.renderTarget1,C.renderTarget2])h.depthTexture=new yo(1,1);C.addPass(new ct(r,i));let j=new Ft;C.addPass(j);let O=new dt(r,i,{focus:4,aperture:0,maxblur:.006});O.materialDepth.name="dof-depth",O.enabled=!1,C.addPass(O);let y=new ze(new W(1,1),.5,.55,.88);C.addPass(y),C.addPass(new ut);let U=new Se(Xr);U.enabled=!1,C.addPass(U);let H=new Se(Kr);C.addPass(H);function I(){let h=window.innerWidth,b=window.innerHeight;e.setSize(h,b,!1),C.setSize(h,b),y.resolution.set(h,b),i.aspect=h/b,i.updateProjectionMatrix();let B=e.getPixelRatio();H.uniforms.uRes.value.set(h*B,b*B),U.uniforms.uRes.value.set(h*B,b*B),n.material.uniforms.uPR.value=B,F.material.uniforms.uPR.value=B*(b/900),_.material.uniforms.uPR.value=B*(b/900)}I();let R=new X,z=new X,q=0,ne=0;function Je(h){let b=Math.min(Math.max(h-ne,0),.1);ne=h;let B=$.quality?.fx!==!1,oe=$.windPhase?.()??h*.07,he=.5+.5*Math.sin(oe*Math.PI*2);q+=b*(.35+.9*he),pt.uHazeT.value=h,_.visible=J.visible=B,_.material.uniforms.uTime.value=J.material.uniforms.uTime.value=h,_.material.uniforms.uWind.value=J.material.uniforms.uWind.value=q;let be=0;if(B&&!S&&Ce>0&&(i.getWorldDirection(z),z.dot(Re)>.2)){R.copy(Re).multiplyScalar(100).add(i.position).project(i);let Ie=Math.max(Math.abs(R.x),Math.abs(R.y));be=Ce*ht(1.5,.95,Ie),j.light.set(R.x*.5+.5,R.y*.5+.5)}j.enabled=be>.002,j.add.uniforms.uStrength.value=be,u.position.copy(i.position),n.material.uniforms.uTime.value=h,N.material.uniforms.uTime.value=h,Y.material.uniforms.uTime.value=h,Le.value<1&&(Le.value=Math.min(1,Le.value+b/3.5)),s&&g.uGMapIn.value<1&&(g.uGMapIn.value=Math.min(1,g.uGMapIn.value+b/1.2)),F.material.uniforms.uTime.value=h,H.uniforms.uTime.value=h}function Et(h,b){O.enabled=b>.01,O.uniforms.focus.value=h,O.uniforms.aperture.value=b*.0035}let ke={zenith:M.zenith.clone(),horizon:M.horizon.clone(),moonGlow:M.moonGlow.clone(),fog:M.fog.clone(),haze:M.haze.clone(),mist:M.mist.clone(),disc:M.disc.clone(),rim:M.rim.clone(),band:M.band.clone(),ridgeNear:new f(1055293),ridgeFar:new f(1253190),key:E.color.clone(),fill:K.color.clone(),hemiSky:A.color.clone(),hemiGround:A.groundColor.clone()},Ae={key:[E.intensity,4.2,3.4],keyY:[16,24,6],elev:[.15,.17,.11],fill:[K.intensity,1.3,1],hemi:[A.intensity,1.25,.8],density:[r.fog.density,.0145,.02],hazeA:[.85,.5,.8],exposure:[e.toneMappingExposure,.86,.98],bloom:[y.strength,.3,.38],env:[r.environmentIntensity,1.1,1],motes:[1,.25,.6],shafts:[.85,.5,.7]},Ce=0,De={night:new f(.32,.36,.46),day:new f(.42,.4,.38)},Fe={night:new f(.035,.032,.035),day:new f(.16,.11,.07)},p=new f(722950),T=0,L=0,S=!1,ee=(h,b)=>h.copy(ke[b]).lerp(Gt[b],T).lerp(Ar[b],L),te=h=>{let[b,B,oe]=Ae[h],he=b+(B-b)*T;return he+(oe-he)*L},Cr=v.children.map(h=>[h.material,h.userData.near?"ridgeNear":"ridgeFar"]);function to(){It.value=T;for(let h of["zenith","horizon","moonGlow","fog","haze","mist","disc","rim","band"])ee(M[h],h);for(let[h,b]of Cr)ee(h.color,b);ee(E.color,"key"),ee(K.color,"fill"),ee(A.color,"hemiSky"),ee(A.groundColor,"hemiGround"),Re.set(.3,te("elev"),-1).normalize(),E.position.copy(Re).multiplyScalar(30).setY(te("keyY")),pt.uHazeA.value=te("hazeA"),F.material.uniforms.uAlpha.value=te("motes"),Ce=te("shafts"),j.add.uniforms.uTint.value.copy(M.moonGlow).lerp(M.disc,.5),j.mask.uniforms.uFloor.value.copy(M.horizon).multiplyScalar(1.6),_.material.uniforms.uColor.value.copy(De.night).lerp(De.day,T),J.material.uniforms.uColor.value.copy(Fe.night).lerp(Fe.day,T),H.uniforms.uGrade.value=S?0:1,y.strength=S?Ae.bloom[0]:te("bloom"),r.environmentIntensity=S?Ae.env[0]:te("env"),e.toneMappingExposure=S?Ae.exposure[0]:te("exposure"),E.intensity=S?0:te("key"),K.intensity=S?0:te("fill"),A.intensity=S?0:te("hemi"),r.fog.color.copy(S?p:M.fog),r.fog.density=S?.06:te("density")}function Sr(h,b){T=Math.min(1,Math.max(0,h)),L=b??Math.pow(Math.sin(Math.PI*T),1.5)*.85,to()}function Tt(h){u.visible=d.visible=!h,m.visible=h,E.shadow.autoUpdate=!h,S=h,$.shadowHold=1,to()}function Rr(h=!1){let b=e.getRenderTarget(),B=S,oe=$.shadowHold,he=[],be=[],Ie=new Set;r.traverse(D=>{(D.isMesh||D.isPoints||D.isSprite)&&D.frustumCulled&&(D.frustumCulled=!1,he.push(D)),D.userData.landing&&!D.visible&&(D.visible=!0,be.push(D));for(let et of[].concat(D.material||[]))et.userData.baseOpacity!==void 0&&Ie.add(et)});let ao=()=>Ie.forEach(D=>{D.transparent=!D.transparent,D.needsUpdate=!0}),io=[];r.traverse(D=>{D.isLight&&D.castShadow&&(io.push([D,D.shadow.autoUpdate]),D.shadow.autoUpdate=!0)});try{h!==S&&Tt(h),e.setRenderTarget(C.readBuffer),e.shadowMap.needsUpdate=!1,e.render(r,i),e.shadowMap.needsUpdate=!0,e.render(r,i),h||O.render(e,C.writeBuffer,C.readBuffer),U.render(e,C.writeBuffer,C.readBuffer),!h&&Ie.size&&(ao(),e.setRenderTarget(C.readBuffer),e.render(r,i),O.render(e,C.writeBuffer,C.readBuffer),ao())}finally{B!==S&&Tt(B),$.shadowHold=Math.max(oe,1),io.forEach(([D,et])=>{D.shadow.autoUpdate=et}),he.forEach(D=>{D.frustumCulled=!0}),be.forEach(D=>{D.visible=!1}),e.setRenderTarget(b)}}let $={renderer:e,scene:r,camera:i,composer:C,resize:I,update:Je,setFocus:Et,setUnderground:Tt,setDaylight:Sr,mistHoles:Yo,crack:je,outdoor:d,underground:m,depthPass:O.materialDepth,rehearse:Rr,shadowHold:1,quality:{dof:!0,fx:!0},windPhase:null,render:()=>{let h=U.uniforms;U.enabled=h.uStrata.value.w>0||h.uFlare.value.z>0,C.render()},post:U.uniforms,groundImpact:h=>Nr(h,g),setShadowDetail(h){let b=h?2048:1024;E.shadow.mapSize.x!==b&&(E.shadow.mapSize.set(b,b),E.shadow.map?.dispose(),E.shadow.map=null,$.shadowHold=0)},async upgradeGround(h){let b=[0,256,512,"1k","2k"];if(!(b.indexOf(h)<=b.indexOf(s)||$.groundBusy)){$.groundBusy=!0;try{let B=Gr(h,l);if(await Promise.all(Object.values(B).map(oe=>oe.userData.loaded)),Object.values(B).some(oe=>!oe.image))return;await Po($,Object.values(B));for(let[oe,he]of Object.entries(B)){let be=g[oe].value;g[oe].value=he,be.dispose()}s=h}finally{$.groundBusy=!1}}},shown:!1,ruins:null},oo,ro;return $.ruinsArrived=new Promise(h=>{oo=h}),$.farArrived=new Promise(h=>{ro=h}),$.ruins=qr($,d,l,oo,ro).then(h=>(h&&$.shown&&(Le.value=0),h)),$}var Zr={\u00E7:"c",\u011F:"g",\u0131:"i",\u00F6:"o",\u015F:"s",\u00FC:"u",\u00E2:"a",\u00EE:"i",\u00FB:"u"},Ot=t=>t.replace(/İ/g,"i").replace(/I/g,"\u0131").toLowerCase().replace(/[çğıöşüâîû]/g,e=>Zr[e]),le,ge,ye,Zo=[],ae=[],ve=0,Ue=null,Jo=0;function er(t){le=document.querySelector(".palette"),ge=le.querySelector("input"),ye=le.querySelector("ul"),le.addEventListener("pointerdown",e=>{e.target===le&&gt()}),ge.addEventListener("input",()=>{ve=0,tr()}),ge.addEventListener("keydown",e=>{e.key==="ArrowDown"||e.key==="ArrowUp"?(e.preventDefault(),ae.length&&(ve=(ve+(e.key==="ArrowDown"?1:-1)+ae.length)%ae.length),Wt()):e.key==="Enter"?(e.preventDefault(),Xo(ae[ve])):e.key==="Escape"?(e.preventDefault(),e.stopPropagation(),gt()):e.key==="Tab"&&e.preventDefault()}),ye.addEventListener("click",e=>{let o=e.target.closest("li[data-i]");o&&Xo(ae[+o.dataset.i])}),ye.addEventListener("pointermove",e=>{let o=e.target.closest("li[data-i]");o&&+o.dataset.i!==ve&&(ve=+o.dataset.i,Wt())}),window.addEventListener("keydown",e=>{if(Be())return;let o=e.target.closest?.('input, textarea, [contenteditable="true"]');((e.key==="k"||e.key==="K")&&(e.ctrlKey||e.metaKey)&&!e.altKey||e.key==="/"&&!o&&!e.ctrlKey&&!e.metaKey&&!e.altKey)&&(e.preventDefault(),Nt(t()))}),document.querySelectorAll("[data-palette]").forEach(e=>e.addEventListener("click",()=>Nt(t())))}var Be=()=>le?.classList.contains("is-on");function Nt(t){clearTimeout(Jo),Zo=t.map(e=>({...e,hay:Ot(`${e.label} ${e.group||""} ${e.keys||""}`),head:Ot(e.label)})),Ue=document.activeElement,ge.value="",ve=0,tr(),le.hidden=!1,le.getBoundingClientRect(),le.classList.add("is-on"),ge.focus({preventScroll:!0})}function gt(){Be()&&(le.classList.remove("is-on"),Jo=setTimeout(()=>{le.hidden=!0},160),Ue&&document.contains(Ue)&&Ue!==document.body?Ue.focus({preventScroll:!0}):ge.blur(),Ue=null)}function tr(){let t=Ot(ge.value.trim()).split(/\s+/).filter(Boolean);if(ae=Zo.filter(e=>t.every(o=>e.hay.includes(o))),t.length&&(ae=[...ae.filter(e=>e.head.startsWith(t[0])),...ae.filter(e=>!e.head.startsWith(t[0]))]),ye.replaceChildren(...ae.map((e,o)=>{let r=document.createElement("li");r.id=`pal-${o}`,r.dataset.i=o,r.setAttribute("role","option"),e.small&&(r.className="is-small");let i=document.createElement("span");i.className="pal-l",i.textContent=e.label;let a=document.createElement("span");return a.className="pal-g",a.textContent=e.group||"",e.lang&&(a.lang=e.lang),r.append(i,a),r})),!ae.length){let e=document.createElement("li");e.className="pal-none",e.textContent=x("Bulunamad\u0131"),ye.append(e)}Wt()}function Wt(){[...ye.children].forEach(e=>e.setAttribute("aria-selected",String(+e.dataset.i===ve)));let t=ye.querySelector(`#pal-${ve}`);t?(ge.setAttribute("aria-activedescendant",t.id),t.scrollIntoView({block:"nearest"})):ge.removeAttribute("aria-activedescendant")}async function Xo(t){if(!t)return;let e=await t.run(t);if(e){let o=ye.querySelector(`#pal-${ae.indexOf(t)} .pal-l`);o&&typeof e=="string"&&(o.textContent=e),setTimeout(gt,700)}else gt()}var P=t=>document.querySelector(t),k=document.body,c={},w=null,Jr=-1,Me=null,Ee=null,Vt=null,wt=Z.filter(t=>t.slug),Qt="hakkimda",Yt=[Qt,"yazilar"],ea="referanslar",fe="demirhane",Te=t=>t?.place==="forge",ar=t=>wt.filter(e=>Te(e)===Te(Z.find(o=>o.slug===t))).map(e=>e.slug),de=t=>Z[t]?.slug,ir=t=>Z.findIndex(e=>e.slug===t),Q=()=>location.hash.replace(/^#\/?/,""),Ye=t=>String(t).padStart(2,"0");function qt(t){if(!t)return;let e=(t.hasAttribute("data-i18n")?t.textContent:t.dataset.plain||t.textContent).replace(/\s+/g," ").trim();e&&(t.dataset.plain=e,t.matches("h1, h2")&&t.setAttribute("aria-label",e));let o=r=>{for(let i of[...r.childNodes]){if(i.nodeType===1){i.classList.contains("sc")||o(i);continue}if(i.nodeType!==3)continue;let a=i.textContent.split(/(\p{Ll}+)/u);if(a.length<2)continue;let n=document.createDocumentFragment();a.forEach((u,l)=>{if(u)if(l%2){let g=document.createElement("span");g.className="sc",g.textContent=u,n.append(g)}else n.append(u)}),i.replaceWith(n)}};o(t),t.classList.add("has-sc")}function nr(){document.querySelectorAll(".brand-name, .entry h2").forEach(qt),Object.values(c.articles).forEach(t=>{let e=0;for(let o of t.children)(o.matches(".facts, .repos, .writings, .credits")?[...o.children]:[o]).forEach(i=>{i.classList.add("ln"),i.style.setProperty("--i",e++)})})}function sr(){c.buttons.forEach(t=>{t.querySelector(".l").textContent=x(Z.find(e=>e.slug===t.dataset.slug).label)}),c.dig.querySelector(".l").textContent=x("Demirhane"),c.dig.setAttribute("aria-label",x("Demirhane\u2019ye in"))}function ta(){nr(),sr(),bt(P("[data-sound-toggle]")?.getAttribute("aria-pressed")==="true"),P("[data-mode-toggle]").textContent=x(k.classList.contains("is-list")?"Sahne":"Liste"),jt=""}var xe=()=>k.classList.contains("is-list")||k.classList.contains("no-webgl"),lr=t=>{try{return localStorage.getItem(t)==="1"}catch{return!1}},cr=t=>{try{localStorage.setItem(t,"1")}catch{}},oa=window.matchMedia("(hover: hover) and (pointer: fine)"),Qe=window.matchMedia("(min-width: 761px)"),ur=window.matchMedia("(prefers-reduced-motion: reduce)");function ie(t){if(t){let e=`#/${t}`;location.hash!==e?location.hash=e:Ge()}else location.hash&&(history.pushState(null,"",location.pathname+location.search),Ge())}function dr(){let t=P("details.sources");t&&(t.open=!0,t.querySelector("summary").focus())}function Ge(){if(Q()===ea&&(history.replaceState(null,"",location.pathname+location.search),dr()),xe()){let r=c.articles[Q()];r?r.scrollIntoView():window.scrollTo(0,0);return}if(!w)return;let t=Q(),e=ir(t);if(c.buttons.forEach(r=>r.setAttribute("aria-current",r.dataset.slug===t?"true":"false")),Yt.includes(t)){!w.below&&typeof w.asked!="string"&&w.request(-1),Ke(t);return}if(t===fe){Xe(),w.request(fe);return}let o=Z[e];if(Te(o)){w.request(`${fe}:${o.station}`);return}(e<0||w.below)&&Xe(),w.request(e),e>=0&&!w.isPlanted(e)&&Ke(t)}function fr(){Yt.includes(Q())||Xe()}function bt(t){let e=P("[data-sound-toggle]");e&&(e.setAttribute("aria-pressed",String(t)),e.textContent=x(t?"Ses a\xE7\u0131k":"Ses kapal\u0131"))}function or(){ie(w?.below&&Q()!==fe?fe:null)}function xt(t){w&&w.state==="home"&&!w.portrait&&w.setHover(t)}function hr(){c.top=P("header.top"),c.list=P(".index ol"),c.tag=P(".tag"),c.tagNum=P(".tag-num"),c.tagTitle=P(".tag-title"),c.panel=P(".panel"),c.index=P(".index"),c.count=P(".step-count"),c.loaderBar=P(".loader-bar");let t=P("[data-credits]");Lo.forEach(s=>{let d=document.createElement("li"),m=document.createElement("b");m.textContent=s.name,m.lang="en";let v=document.createElement("a");v.href=s.url,v.rel="noopener",v.target="_blank",v.textContent=s.author;let N=document.createElement("span");N.textContent=s.license,d.append(m,N,v),t?.appendChild(d)});let e=P("details.sources");document.addEventListener("pointerdown",s=>{e?.open&&!e.contains(s.target)&&(e.open=!1)}),document.addEventListener("keydown",s=>{s.key==="Escape"&&e?.open&&(e.open=!1,e.querySelector("summary").focus())}),c.articles=Object.fromEntries([...document.querySelectorAll(".entry")].map(s=>[s.id,s])),nr(),c.cue=P(".cue"),c.keys=P(".keys-hint"),c.announce=P("[data-announce]"),Qe.addEventListener("change",()=>{k.classList.contains("is-open")&&(c.index.inert=!Qe.matches,c.top&&(c.top.inert=!Qe.matches))}),c.buttons=wt.filter(s=>!Te(s)).map(s=>{let d=Z.indexOf(s),m=document.createElement("li"),v=document.createElement("button");v.type="button",v.dataset.slug=s.slug,v.style.setProperty("--c",s.accent);let N=document.createElement("span");N.className="n",N.textContent=Ye(d+1);let Y=document.createElement("span");return Y.className="l",v.append(N,Y),v.addEventListener("click",()=>ie(de(d))),v.addEventListener("mouseenter",()=>xt(d)),v.addEventListener("focus",()=>xt(d)),v.addEventListener("mouseleave",()=>xt(-1)),v.addEventListener("blur",()=>xt(-1)),m.appendChild(v),c.list.appendChild(m),v});let o=document.createElement("li");o.className="dig",o.innerHTML='<button type="button"><span class="l"></span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>',o.firstChild.addEventListener("click",()=>ie(fe)),c.dig=o.firstChild,sr(),c.list.appendChild(o),c.cue&&o.appendChild(c.cue),document.querySelectorAll("[data-home]").forEach(s=>s.addEventListener("click",d=>{d.preventDefault(),ie(null),xe()&&window.scrollTo(0,0)})),document.querySelectorAll("[data-back]").forEach(s=>s.addEventListener("click",d=>{d.preventDefault(),or()})),document.querySelectorAll("[data-about]").forEach(s=>s.addEventListener("click",d=>{d.preventDefault(),ie(Qt)}));let r=s=>{let d=ar(Q()),m=d.indexOf(Q());m<0||ie(d[(m+s+d.length)%d.length])};document.querySelectorAll("[data-step]").forEach(s=>s.addEventListener("click",()=>r(Number(s.dataset.step))));let i=null,a=0;c.panel.addEventListener("touchstart",s=>{i=s.touches[0].clientX,a=s.touches[0].clientY},{passive:!0}),c.panel.addEventListener("touchend",s=>{if(i===null||!k.classList.contains("is-open")||xe()){i=null;return}let d=s.changedTouches[0].clientX-i,m=s.changedTouches[0].clientY-a;i=null,Math.abs(d)>60&&Math.abs(d)>Math.abs(m)*1.5&&r(d<0?1:-1)},{passive:!0});let n=P("[data-mode-toggle]");P("[data-panel-list]")?.addEventListener("click",()=>n.click()),n.setAttribute("aria-pressed",String(k.classList.contains("is-list"))),n.addEventListener("click",()=>{k.classList.remove("pre-intro","pre-ui");let s=!k.classList.contains("is-list");k.classList.toggle("is-list",s),n.setAttribute("aria-pressed",String(s)),n.textContent=x(s?"Sahne":"Liste");let d=Q();if(Xe(),s){let m=d&&c.articles[d];m?m.scrollIntoView({behavior:ur.matches?"auto":"smooth"}):window.scrollTo(0,0);return}window.scrollTo(0,0),Ge(),w&&c.articles[Q()]&&Ke(Q())});let u=P("[data-sound-toggle]"),l=!1;try{l=localStorage.getItem("kilic-ses")==="on"}catch{}bt(l),u?.addEventListener("click",()=>{Me&&bt(Me.toggle())}),window.addEventListener("hashchange",Ge),window.addEventListener("popstate",Ge);let g=P("[data-palette] kbd");g&&/Mac|iPhone|iPad/.test(navigator.platform)&&(g.textContent="\u2318K"),er(ra),document.addEventListener("rz:lang",ta),n.textContent=x(k.classList.contains("is-list")?"Sahne":"Liste"),window.addEventListener("keydown",s=>{if(!w||k.classList.contains("is-list")||Be()||s.target.closest?.("input, textarea"))return;if((s.key==="ArrowLeft"||s.key==="ArrowRight")&&(s.preventDefault(),gr()),s.key==="Escape"){or();return}if(w.below||s.key!=="ArrowRight"&&s.key!=="ArrowLeft"&&s.key!=="Enter")return;let d=s.key==="ArrowRight"?1:s.key==="ArrowLeft"?-1:0,m=wt.filter(v=>!Te(v)).map(v=>Z.indexOf(v));if(w.current>=0||Yt.includes(Q())){if(!d)return;let v=m.indexOf(ir(Q()));if(v<0)return;ie(de(m[(v+d+m.length)%m.length]))}else if(d){let v=m.indexOf(w.hovered);w.setHover(v<0?d>0?m[0]:m[m.length-1]:m[(v+d+m.length)%m.length])}else w.hovered>=0&&de(w.hovered)&&s.target===k&&ie(de(w.hovered))})}function ra(){let t=(l,g)=>c.articles[l]?.querySelector(g)?.textContent||"",e=l=>()=>{ie(l)},o=wt.filter(l=>!Te(l)).map((l,g)=>({label:x(l.label),group:`${x("Proje")} ${Ye(g+1)}`,keys:`${t(l.slug,".kicker")} ${t(l.slug,".lead")}`,run:e(l.slug)})),r=k.classList.contains("is-list"),i=P("[data-sound-toggle]"),a=Me?Me.enabled:i?.getAttribute("aria-pressed")==="true",n=[...c.articles.yazilar?.querySelectorAll(".writings a")||[]],u=l=>()=>{window.open(l,"_blank","noopener")};return[...o,{label:x("Demirhane"),group:x("Demirhane"),keys:"yer alt\u0131 \xF6rs ocak forge smithy",run:e(xe()?"gizli":fe)},{label:x("\xD6rsteki i\u015F"),group:x("Demirhane"),keys:`anvil ${t("gizli",".lead")}`,run:e("gizli")},{label:x("A\xE7\u0131k kaynak"),group:x("Demirhane"),keys:`katk\u0131 pr github open source ${t("acik-kaynak",".lead")}`,run:e("acik-kaynak")},{label:x("Hakk\u0131mda"),group:x("Sayfa"),keys:"r\u0131zgar ozan ileti\u015Fim about contact",run:e(Qt)},{label:x("CV\u2019yi indir"),group:"PDF",lang:"en",keys:"cv \xF6zge\xE7mi\u015F resume pdf indir download",run:()=>{P("[data-cv]")?.click()}},{label:x("Yaz\u0131lar"),group:x("Sayfa"),keys:"blog yaz\u0131 writing posts",run:e("yazilar")},...n.map(l=>({label:l.querySelector("b").dataset.plain||l.querySelector("b").textContent,group:x("Yaz\u0131"),keys:`bm25 rag msvc c++ ${l.textContent}`,run:()=>{location.href=l.href}})),...k.classList.contains("no-webgl")?[]:[{label:x(r?"Sahne g\xF6r\xFCn\xFCm\xFC":"Liste g\xF6r\xFCn\xFCm\xFC"),group:x("G\xF6r\xFCn\xFCm"),keys:"liste sahne d\xFCz list scene view",run:()=>{P("[data-mode-toggle]").click()}}],...Me&&!xe()?[{label:x(a?"Sesi kapat":"Sesi a\xE7"),group:x("Ses"),keys:"ses m\xFCzik sound audio",run:()=>{i.click()}}]:[],{label:x("English"),group:x("Dil"),keys:"dil t\xFCrk\xE7e ingilizce language english turkish",run:()=>{Go()}},{label:x("E-postay\u0131 kopyala"),group:"rizgarozan7@gmail.com",lang:"en",keys:"mail eposta ileti\u015Fim email contact",run:async()=>{try{return await navigator.clipboard.writeText("rizgarozan7@gmail.com"),x("Kopyaland\u0131")}catch{return location.href="mailto:rizgarozan7@gmail.com",!1}}},{label:"GitHub",group:"github.com/RizgarOzan",lang:"en",keys:"kod code",run:u("https://github.com/RizgarOzan")},{label:"LinkedIn",group:"linkedin.com/in/rizgarozan",lang:"en",keys:"i\u015F work",run:u("https://www.linkedin.com/in/rizgarozan/")},{label:x("Kaynaklar"),group:"",keys:"referans lisans model at\u0131f credits license",small:!0,run:dr}]}var $t=0;function mr(){k.classList.remove("pre-intro","pre-ui"),!(lr("rz-descended")||xe()||location.hash||!c.cue)&&($t=setTimeout(()=>{w?.state!=="home"||location.hash||Be()||(k.classList.add("show-cue"),$t=setTimeout(Kt,5500))},1200))}function Kt(){clearTimeout($t),k.classList.remove("show-cue")}function pr(){k.classList.remove("pre-intro","pre-ui"),Kt(),cr("rz-descended")}var vr=0;function aa(){!c.keys||lr("rz-keys")||!oa.matches||(cr("rz-keys"),c.keys.classList.add("is-on"),vr=setTimeout(gr,4500))}function gr(){clearTimeout(vr),c.keys?.classList.remove("is-on")}function yt(t){c.loaderBar.style.width=`${Math.round(t*100)}%`}function xr(t,e){w=t,Me=e,bt(e.enabled),Ge()}function wr(t){Ee=t}function Xt(){let t=Q();return t===fe||Te(Z.find(e=>e.slug===t))}function Ze(){k.classList.remove("is-loading","pre-intro","pre-ui"),k.classList.add("no-webgl"),Xe()}function Zt(t){de(t)&&ie(de(t))}function Jt(t){!w||xe()||k.classList.contains("is-open")||Be()||(t>0&&w.state==="home"&&!w.below?ie(fe):t<0&&w.state==="forge"&&Q()===fe&&ie(null))}function Ke(t){let e=typeof t=="number"?de(t):t;if(!e||e!==Q()||xe())return;k.classList.remove("pre-intro","pre-ui");let o=Z.find(n=>n.slug===e);Jr=Z.indexOf(o),Object.entries(c.articles).forEach(([n,u])=>u.classList.toggle("is-active",n===e)),k.style.setProperty("--accent",o?.accent||"#cfd8e6");let r=ar(e),i=r.indexOf(e);c.count.textContent=i>=0&&r.length>1?`${Ye(i+1)} / ${Ye(r.length)}`:"",c.panel.querySelector(".panel-foot").hidden=!(i>=0&&r.length>1),c.panel.setAttribute("aria-hidden","false"),c.panel.querySelector(".panel-body").scrollTop=0,c.index.inert=!Qe.matches,c.top&&(c.top.inert=!Qe.matches),Kt(),i>=0&&r.length>2&&aa();let a=c.articles[e]?.querySelector("h2");a&&(a.tabIndex=-1),k.classList.contains("is-open")?a&&(c.panel.contains(document.activeElement)||document.activeElement===k)&&(a.focus({preventScroll:!0}),c.announce&&(c.announce.textContent=a.dataset.plain||a.textContent)):(k.classList.add("is-open"),Vt=document.activeElement,a?.focus({preventScroll:!0}))}function Xe(){let t=k.classList.contains("is-open");k.classList.remove("is-open"),xe()?c.panel.removeAttribute("aria-hidden"):c.panel.setAttribute("aria-hidden","true"),c.index.inert=!1,c.top&&(c.top.inert=!1),t&&c.panel.contains(document.activeElement)&&Vt?.focus?.({preventScroll:!0}),Vt=null}var jt="",rr=!1;function br(){let t=w.state==="forge",e=w.state==="home"?w.ready(w.hovered)?w.hovered:-1:t&&Ee?Ee.hovered:-1,o=t&&Ee&&e<0?Ee.rackHovered:-1,r=e>=0?`e${e}`:o>=0?`r${o}`:"";if(r!==jt){if(c.buttons.forEach(i=>i.classList.toggle("is-hot",i.dataset.slug===de(e))),e>=0){let i=Z[e];c.tagNum.textContent=Te(i)?x("Demirhane"):Ye(e+1),c.tagTitle.textContent=x(i.label),c.tagTitle.lang=c.articles[i.slug]?.querySelector("h2")?.lang||Bo,qt(c.tagTitle),c.tag.style.setProperty("--accent",i.accent)}else o>=0&&(c.tagNum.textContent=x("Rafta, sahibini bekliyor"),c.tagTitle.textContent=Ee.rackName(o),c.tagTitle.lang="en",qt(c.tagTitle));r&&rr&&Me?.hover(),r&&(rr=!0),c.tag.classList.toggle("is-on",!!r),c.tag.classList.toggle("is-free",o>=0),e>=0&&w.portrait&&de(e)&&c.buttons.find(i=>i.dataset.slug===de(e))?.scrollIntoView({inline:"center",block:"nearest",behavior:ur.matches?"auto":"smooth"}),jt=r}if(r){let i=e>=0?(t?Ee:w).screenPos(e):Ee.rackPos(o),a=(c.top?.offsetHeight||88)+(c.tag?.offsetHeight||48)+6;c.tag.style.transform=`translate(${Math.round(i.x)}px, ${Math.max(a,Math.round(i.y))}px) translate(-50%, -100%)`}}var yr="kilic-ses",na="assets/audio/",sa={wind:1,forge:1,hover:4,pull:1,plant:1,descend:1,hammer:4},la={hover:.16,pull:.55,plant:.8,descend:.6,hammer:.32},ca=.5,ua=.06,da=.55,Er=.07;function Tr(){let t=null,e=null,o=null,r=0,i=null,a=!1,n=!1;try{n=localStorage.getItem(yr)==="on"}catch{}let u={},l=!1;function g(){if(t)return!0;if(!l)return!1;let y=window.AudioContext||window.webkitAudioContext;return y?(t=new y,e=t.createGain(),e.gain.value=n?1:0,e.connect(t.destination),N(),_(a),n||t.suspend(),v(),!0):!1}let s=!1,d=!1;function m(){s=!0,v()}function v(){if(d||!s||!t)return;d=!0;let y=new Audio().canPlayType('audio/ogg; codecs="opus"')!=="",U=I=>new Promise((R,z)=>{let q=t.decodeAudioData(I,R,z);q?.catch&&q.catch(z)}),H=(I,R)=>fetch(na+I+R).then(z=>{if(!z.ok)throw new Error(`${I}${R}: ${z.status}`);return z.arrayBuffer()}).then(U);for(let[I,R]of Object.entries(sa)){u[I]=[];for(let z=1;z<=R;z++){let q=R>1?I+z:I;(y?H(q,".ogg").catch(()=>H(q,".mp3")):H(q,".mp3")).then(ne=>{u[I].push(ne),I==="wind"&&Y(ne,o),I==="forge"&&Y(ne,i)}).catch(ne=>console.warn("audio:",ne.message))}}}function N(){o=t.createGain(),o.gain.value=0;let y=t.createGain();y.gain.value=.75;let U=t.createOscillator();U.frequency.value=Er;let H=t.createGain();H.gain.value=.25,U.connect(H).connect(y.gain),o.connect(y).connect(e),U.start(),r=t.currentTime,i=t.createGain(),i.gain.value=0,i.connect(e)}function Y(y,U){let H=t.createBufferSource();H.buffer=y,H.loop=!0,H.connect(U),H.start(t.currentTime,Math.random()*y.duration)}function F(y,{gain:U=la[y],rate:H=1,delay:I=0}={}){let R=u[y];if(!R?.length)return;let z=t.createBufferSource();z.buffer=R[Math.floor(Math.random()*R.length)],z.playbackRate.value=H*(.96+Math.random()*.08);let q=t.createGain();q.gain.value=U*(.9+Math.random()*.2),z.connect(q).connect(e),z.start(t.currentTime+I)}function _(y){if(a=y,!t)return;let U=t.currentTime;o?.gain.setTargetAtTime(y?ua:ca,U,.6),i?.gain.setTargetAtTime(y?da:0,U,.6)}function J(y){!n||!g()||F("descend",{rate:y?.92:1.06})}function E(){!t||!a||!n||F("hammer")}function K(){!n||!g()||F("hover")}function A(){!n||!g()||F("pull")}function C(){!n||!g()||F("plant")}function j(){n=!n;try{localStorage.setItem(yr,n?"on":"off")}catch{}return g()&&(n&&t.resume(),e.gain.setTargetAtTime(n?1:0,t.currentTime,.05),n||setTimeout(()=>{n||t.suspend()},300)),n}let O=()=>{l=!0,g()&&n&&t.state==="suspended"&&t.resume()};return["pointerdown","keydown","touchstart"].forEach(y=>window.addEventListener(y,O,{once:!0,passive:!0})),document.addEventListener("visibilitychange",()=>{t&&(document.hidden?t.suspend():n&&t.resume())}),{hover:K,pull:A,plant:C,toggle:j,place:_,descend:J,hammer:E,preload:m,get enabled(){return n},get wind(){return o},get windPhase(){return o?(t.currentTime-r)*Er:null}}}var we=document.body,eo=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function fa(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var ha=we.classList.contains("no-webgl");window.__rzStarted=!0;hr();ha||!fa()?Ze():ma().catch(t=>{console.error(t),Ze()});async function ma(){let t=document.getElementById("scene"),e=Ko(t),o=parseFloat(new URLSearchParams(location.search).get("hour")),r=()=>e.setDaylight(Io(Number.isFinite(o)?o:Fo().hour));r(),setInterval(r,3e4);let i=Tr(),a=Uo(e,{reducedMotion:eo,audio:i,onOpened:Ke,onClosing:fr}),n=null;new URLSearchParams(location.search).has("debug")&&(window.__site={field:a,world:e,gsap:_e,get forge(){return n}});let u=null;t.addEventListener("pointermove",p=>a.pointerMove(p.clientX,p.clientY)),t.addEventListener("pointerleave",()=>a.pointerLeave());let l=()=>a.hurry();window.addEventListener("keydown",l),t.addEventListener("pointerdown",p=>{l(),u={x:p.clientX,y:p.clientY},a.pointerDown(p.clientX)}),window.addEventListener("pointercancel",()=>{a.pointerUp(),u=null}),window.addEventListener("pointerup",p=>{if(a.pointerUp(),!u||p.target!==t){u=null;return}let T=Math.hypot(p.clientX-u.x,p.clientY-u.y);if(u=null,T>6)return;if(a.state==="forge"&&n){a.pointerMove(p.clientX,p.clientY);let S=n.pick(a.ndc);S>=0&&Zt(S);return}if(a.state!=="home")return;let L=a.pickAt(p.clientX,p.clientY);L>=0&&Zt(L)});let g=0;window.addEventListener("wheel",p=>{l(),!(p.target.closest?.(".panel")||Math.abs(p.deltaY)<12||performance.now()<g)&&(g=performance.now()+900,p.deltaY>0&&v(),Jt(Math.sign(p.deltaY)))},{passive:!0});let s=null;t.addEventListener("touchstart",p=>{s=p.touches[0].clientY},{passive:!0}),t.addEventListener("touchend",p=>{if(s===null)return;let T=s-p.changedTouches[0].clientY;s=null,T>70&&v(),Math.abs(T)>70&&Jt(Math.sign(T))},{passive:!0}),window.addEventListener("resize",()=>{e.resize(),a.relayout()});let d=navigator.connection?.saveData===!0||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,m=!1;function v(){m||(m=!0,import("./forge-KPQW2ZRL.js").then(({createForge:p})=>p(e,{audio:i,reducedMotion:eo})).then(p=>{n=p,a.attachForge(p),wr(p)}).catch(p=>console.error("forge failed to load",p)))}let N=window.requestIdleCallback||(p=>setTimeout(p,1));window.addEventListener("hashchange",()=>{Xt()&&v()}),Xt()&&v(),yt(.3),e.upgradeGround(256);let Y=Promise.all([Ve(e,e.scene,{shadows:["depth"],must:!0}),zo(e,{skip:[e.depthPass]})]).then(()=>yt(.7)),F=p=>new Promise(T=>setTimeout(T,p)),_=Promise.all([a.arrived,e.ruinsArrived]),J=!1;_.then(()=>{J=!0}),await Promise.race([Promise.all([e.ruinsArrived,Promise.race([a.arrived,F(250)])]),F(1600)]),await We(e,{soon:!0}),await Y,yt(1),e.shown=!0,we.classList.remove("is-loading"),xr(a,i),we.classList.remove("pre-intro"),setTimeout(()=>we.classList.remove("pre-ui"),eo?0:350);let K=Promise.all([a.planted,e.ruins]);a.planted.then(()=>i.preload()),Ve(e,e.scene,{depthPass:e.depthPass}),Promise.race([_,F(2500)]).then(()=>We(e)).then(()=>{we.classList.remove("pre-ui");let p=location.hash.length>1,T=a.intro();return p&&a.hurry(),T}).then(()=>mr()).then(async()=>{for(;!J;)await Promise.race([_,F(3e3)]),await We(e)}).then(()=>e.farArrived).then(()=>We(e)).then(()=>K).then(()=>new Promise(p=>N(p,{timeout:1500}))).then(()=>e.upgradeGround(512)).then(async()=>{let p=zt();p<3e5||(await e.upgradeGround("1k"),p>=1e6&&(d||await e.upgradeGround("2k"),await a.sharpenAll()),setTimeout(()=>N(v,{timeout:2e3}),1e3))}).catch(p=>console.error("startup",p)),_e.ticker.remove(_e.updateRoot);let A=performance.now(),C=0,j=_e.ticker.time,O=!1,y=e.renderer;e.quality={dof:!0,fx:!0,shadow:!0},e.windPhase=()=>i.windPhase,y.shadowMap.autoUpdate=!1;let U=window.matchMedia("(pointer: coarse)").matches,H=Math.min(window.devicePixelRatio,1.75),I=U?Math.min(H,1.25):.75,R=H,z=0,q=0,ne=0,Je=performance.now()+4e3;function Et(p){if(performance.now()<Je||(q+=p,z++,z<60))return;let T=ne=q/z;z=0,q=0;let L=e.quality,S=()=>{Je=performance.now()+1500};if(T>24&&L.fx){L.fx=!1,S();return}if(T>24&&L.dof){L.dof=!1,S();return}if(T>24&&L.shadow){L.shadow=!1,e.setShadowDetail(!1),S();return}if(T<13&&R===H&&!L.shadow){L.shadow=!0,e.setShadowDetail(!0),S();return}if(T<13&&R===H&&!L.dof){L.dof=!0,S();return}if(T<13&&R===H&&!L.fx){L.fx=!0,S();return}let ee=T>24?Math.max(I,R-.25):T<13?Math.min(H,R+.25):R;ee!==R&&(R=ee,y.setPixelRatio(R),e.composer.setPixelRatio?.(R),e.resize(),S())}let ke=null;new URLSearchParams(location.search).has("diag")&&(ke=document.createElement("pre"),ke.style.cssText="position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none",document.body.appendChild(ke),setInterval(()=>{let p=e.quality;ke.textContent=`pr ${R.toFixed(2)} (dpr ${window.devicePixelRatio}) ${y.domElement.width}x${y.domElement.height}
fx ${p.fx} dof ${p.dof} shadow ${p.shadow}
frame ${ne.toFixed(1)} ms  line ${(zt()/1024).toFixed(0)} KB/s`},500));let Ae=0,Ce=!1,De=0;t.addEventListener("webglcontextlost",p=>{p.preventDefault(),Ce=!0,Ze()}),t.addEventListener("webglcontextrestored",()=>location.reload());function Fe(p){requestAnimationFrame(Fe);let T=Math.max(0,(p-A)/1e3),L=Math.min(T,.25);A=Math.max(p,A),j+=T;try{if(_e.updateRoot(j),Ce||document.hidden||we.classList.contains("is-list"))return;C+=L,e.update(C),a.update(C,L),n?.update(C,L,{active:a.below||a.state==="moving",ndc:a.ndc}),a.below!==O&&(O=a.below,i.place(O),we.classList.toggle("is-below",O),O&&pr());let S=a.below&&!n;S!==we.classList.contains("forge-wait")&&we.classList.toggle("forge-wait",S),br(),t.style.cursor=a.state==="open"?"grab":a.state==="home"&&a.hovered>=0||a.state==="forge"&&n?.hovered>=0?"pointer":"";let ee=e.shadowHold>0;ee&&e.shadowHold--,y.shadowMap.needsUpdate=(Ae++&1)===0&&!ee,e.paused||e.render(),T<.2&&Et(T*1e3),De=0}catch(S){De++===0&&console.error(S),De>90&&(Ce=!0,Ze())}}requestAnimationFrame(Fe)}
