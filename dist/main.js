import{a as $o,b as x,d as jo}from"./chunk-V6TATVIC.js";import{Aa as Yo,C as h,D as Oe,E as ve,F as Ht,G as He,H as he,J as ge,K as N,L as Mo,M as st,N as ko,O as Ao,P as Do,Q as Po,R as We,S as _o,T as Ho,U as zt,X as zo,Y as Lo,Z as lt,a as ye,aa as Lt,b as vo,ba as Ut,ca as Bt,d as go,da as Uo,e as at,ea as Bo,f as it,fa as Fo,g as _e,ga as Go,h as xo,i as wo,j as yo,ja as Ft,k as nt,ka as Io,l as bo,la as No,m as Eo,n as At,na as qe,o as Dt,oa as Gt,p as fe,pa as Oo,q as To,qa as Ve,r as Pt,ra as $e,s as Co,sa as Wo,t as W,ta as Z,u as So,v as Ro,va as qo,w as _t,x as se,ya as Vo,z as X,za as Qo}from"./chunk-PUSP3UEN.js";var ct={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var q=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Nr=new ko(-1,1,1,-1,0,1),It=class extends He{constructor(){super(),this.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ht([0,2,0,0,2,0],2))}},Or=new It,ae=class{constructor(e){this._mesh=new he(Or,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Nr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Re=class extends q{constructor(e,o){super(),this.textureID=o!==void 0?o:"tDiffuse",e instanceof N?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ge.clone(e.uniforms),this.material=new N({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ae(this.material)}render(e,o,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var je=class extends q{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,r){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,c;this.inverse?(n=0,c=1):(n=1,c=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,n,4294967295),a.buffers.stencil.setClear(c),a.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},ut=class extends q{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dt=class{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){let r=e.getSize(new W);this._width=r.width,this._height=r.height,o=new se(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fe}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Re(ct),this.copyPass.material.blending=it,this.clock=new No}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let o=this.renderer.getRenderTarget(),r=!1;for(let i=0,a=this.passes.length;i<a;i++){let n=this.passes[i];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),n.needsSwap){if(r){let c=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}je!==void 0&&(n instanceof je?r=!0:n instanceof ut&&(r=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){let o=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(r,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ft=class extends q{constructor(e,o,r=null,i=null,a=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=r,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new h}render(e,o,r){let i=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=i}};var Ko={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new h(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ze=class t extends q{constructor(e,o,r,i){super(),this.strength=o!==void 0?o:1,this.radius=r,this.threshold=i,this.resolution=e!==void 0?new W(e.x,e.y):new W(256,256),this.clearColor=new h(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new se(a,n,{type:fe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){let u=new se(a,n,{type:fe});u.texture.name="UnrealBloomPass.h"+l,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let m=new se(a,n,{type:fe});m.texture.name="UnrealBloomPass.v"+l,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),a=Math.round(a/2),n=Math.round(n/2)}let c=Ko;this.highPassUniforms=ge.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new N({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let f=[3,5,7,9,11];a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(f[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new W(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;let g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let s=ct;this.copyUniforms=ge.clone(s.uniforms),this.blendMaterial=new N({uniforms:this.copyUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,blending:_e,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new h,this.oldClearAlpha=1,this.basic=new Oe,this.fsQuad=new ae(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,o){let r=Math.round(e/2),i=Math.round(o/2);this.renderTargetBright.setSize(r,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(r,i),this.renderTargetsVertical[a].setSize(r,i),this.separableBlurMaterials[a].uniforms.invSize.value=new W(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2)}render(e,o,r,i,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let c=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this.fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[f].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[f]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[f]),e.clear(),this.fsQuad.render(e),c=this.renderTargetsVertical[f];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=n}getSeperableBlurMaterial(e){let o=[];for(let r=0;r<e;r++)o.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new N({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new N({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ze.BlurDirectionX=new W(1,0);ze.BlurDirectionY=new W(0,1);var Xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ht=class extends q{constructor(){super();let e=Xo;this.uniforms=ge.clone(e.uniforms),this.material=new Uo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ae(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},So.getTransfer(this._outputColorSpace)===Co&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Eo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Zo={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};var mt=class extends q{constructor(e,o,r){super(),this.scene=e,this.camera=o;let i=r.focus!==void 0?r.focus:1,a=r.aperture!==void 0?r.aperture:.025,n=r.maxblur!==void 0?r.maxblur:1;this.renderTargetDepth=new se(1,1,{minFilter:Dt,magFilter:Dt,type:fe}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Po,this.materialDepth.depthPacking=To,this.materialDepth.blending=it;let c=Zo,f=ge.clone(c.uniforms);f.tDepth.value=this.renderTargetDepth.texture,f.focus.value=i,f.aspect.value=o.aspect,f.aperture.value=a,f.maxblur.value=n,f.nearClip.value=o.near,f.farClip.value=o.far,this.materialBokeh=new N({defines:Object.assign({},c.defines),uniforms:f,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.uniforms=f,this.fsQuad=new ae(this.materialBokeh),this._oldClearColor=new h}render(e,o,r){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let i=e.getClearAlpha(),a=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=r.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(i),e.autoClear=a}setSize(e,o){this.materialBokeh.uniforms.aspect.value=e/o,this.renderTargetDepth.setSize(e,o)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};var er=new X(.3,.15,-1).normalize(),Me=er.clone(),qt={value:0},k={zenith:new h(197903),horizon:new h(1186879),moonGlow:new h(9414896),fog:new h(1450569),haze:new h(2372447),ground:new h(.085,.09,.115),groundLight:new h(.17,.175,.21),mist:new h(6123422),disc:new h(1,.99,.95),rim:new h(8229846).multiplyScalar(.8),band:new h(0)},Ot={band:new h(0),zenith:new h(2765890),horizon:new h(6779261),moonGlow:new h(16764822),haze:new h(6253176),mist:new h(10331826),disc:new h(2.6,2.15,1.5),rim:new h(14268815).multiplyScalar(.5),ridgeNear:new h(5200230),ridgeFar:new h(6252917),key:new h(16770244),fill:new h(11845844),hemiSky:new h(9016744),hemiGround:new h(2565151)},Wr={band:new h(13662286),zenith:new h(1711410),horizon:new h(5127248),moonGlow:new h(16752736),fog:new h(71e5),haze:new h(5523030),mist:new h(9863306),disc:new h(1.3,.85,.55),rim:new h(16751196).multiplyScalar(.9),ridgeNear:new h(3813956),ridgeFar:new h(5390415),key:new h(16751194),fill:new h(11049144),hemiSky:new h(6182e3),hemiGround:new h(1380366)};Ot.fog=Ot.horizon.clone().multiplyScalar(1.35);function pt(t,e){let o=Math.sin(t*127.1+e*311.7)*43758.5453;return o-Math.floor(o)}function qr(t,e){let o=Math.floor(t),r=Math.floor(e),i=t-o,a=e-r,n=i*i*(3-2*i),c=a*a*(3-2*a),f=pt(o,r),g=pt(o+1,r),s=pt(o,r+1),l=pt(o+1,r+1);return f+(g-f)*n+(s-f)*c+(f-g-s+l)*n*c}function Qe(t,e,o=5){let r=0,i=.5,a=1;for(let n=0;n<o;n++)r+=i*qr(t*a,e*a),a*=2.03,i*=.5;return r}var vt=(t,e,o)=>{let r=Math.min(Math.max((o-t)/(e-t),0),1);return r*r*(3-2*r)},wt=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function tr(){return new N({side:go,depthWrite:!1,fog:!1,uniforms:{uMoon:{value:Me},uDay:qt,uZenith:{value:k.zenith},uHorizon:{value:k.horizon},uGlow:{value:k.moonGlow},uDisc:{value:k.disc},uBand:{value:k.band}},vertexShader:`
      varying vec3 vDir;
      void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 uMoon, uZenith, uHorizon, uGlow, uDisc, uBand;
      uniform float uDay;
      varying vec3 vDir;
      ${wt}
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
      }`})}function Vr(t=1800){let e=new Float32Array(t*3),o=new Float32Array(t),r=new Float32Array(t);for(let n=0;n<t;n++){let c=Math.random(),f=Math.random()*.85+.1,g=c*Math.PI*2,s=f,l=Math.sqrt(1-s*s);e.set([Math.cos(g)*l*180,s*180,Math.sin(g)*l*180],n*3),o[n]=Math.pow(Math.random(),6)*2.6+.6,r[n]=Math.random()*100}let i=new He;i.setAttribute("position",new ve(e,3)),i.setAttribute("aSize",new ve(o,1)),i.setAttribute("aPhase",new ve(r,1));let a=new N({transparent:!0,depthWrite:!1,fog:!1,blending:_e,uniforms:{uTime:{value:0},uPR:{value:1},uMoon:{value:Me},uDay:qt},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), vA * smoothstep(0.5, 0.0, r)); }`});return new lt(i,a)}var or=`
  uniform vec3 uHaze; uniform float uHazeA, uHazeT;
  void applyHaze(inout vec3 col, vec3 w){
    float h = exp(-max(w.y, 0.0) * 0.42) * smoothstep(12.0, 34.0, length(w.xz - cameraPosition.xz));
    h *= 0.55 + 0.6 * fbm(w.xz * 0.045 + 2.0 + vec2(uHazeT * 0.02, uHazeT * 0.004));
    float bank = vn(vec2(w.x * 0.035 + uHazeT * 0.03, w.z * 0.16 + 4.0));
    h *= 0.7 + 0.6 * smoothstep(0.35, 0.8, bank) * exp(-max(w.y, 0.0) * 0.25);
    col = mix(col, uHaze, clamp(h * uHazeA, 0.0, 1.0));
  }
`,xt={uHaze:{value:k.haze},uHazeA:{value:.85},uHazeT:{value:0}},$r=typeof createImageBitmap<"u"&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent);function gt(t,e,o){let r=new Ro;return r.userData.loaded=new Promise(i=>{let a=n=>{r.image=n,r.needsUpdate=!0,i()};$r?(r.flipY=!1,fetch(t).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>createImageBitmap(n,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(a,i)):new Fo().load(t,a,void 0,i)}),r.wrapS=r.wrapT=At,r.anisotropy=o,e&&(r.colorSpace=Pt),r}var jr=`
  vec3 groundShade(vec2 p){
    float n = fbm(vec2(p.x * 0.3 + 11.0, p.y * 0.3));
    return mix(uGShadeA, uGShadeB, smoothstep(0.35, 0.75, n) * 0.8);
  }
`,Qr=`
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
`,Ye={at:new X,color:new h,amount:{value:0},reach:{value:1}};function rr(t,e,o){t.onBeforeCompile=r=>{Object.assign(r.uniforms,e,xt),o&&(r.defines={...r.defines,GROUND_IMPACT:""}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGDiff, uGNor, uGArm;
        uniform vec3 uGShadeA, uGShadeB;
        uniform float uGNs, uEarthL, uGMapIn;
        varying vec3 vGW;
        ${wt}
        ${jr}
        ${or}
        ${Qr}`).replace("#include <fog_fragment>",`gl_FragColor.rgb += crackGlow(vGW.xz);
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
        }`)},t.customProgramCacheKey=()=>o?"ground-impact":"ground"}var Yr="assets/textures/brown_mud_rocks_01/",Kr={uGDiff:["diff",!0],uGNor:["nor_gl",!1],uGArm:["arm",!1]},Xr={256:"webp",512:"webp","1k":"jpg","2k":"jpg"};function Zr(t,e){return Object.fromEntries(Object.entries(Kr).map(([o,[r,i]])=>[o,gt(`${Yr}${r}_${t}.${Xr[t]}`,i,e)]))}function Jr(){let t=(e,o,r,i)=>{let a=new zo(new Uint8Array([e,o,r,255]),1,1);return a.wrapS=a.wrapT=At,i&&(a.colorSpace=Pt),a.needsUpdate=!0,a};return{uGDiff:{value:t(128,128,128,!0)},uGNor:{value:t(128,128,255,!1)},uGArm:{value:t(255,255,0,!1)},uGMapIn:{value:0},uGShadeA:{value:k.ground},uGShadeB:{value:k.groundLight},uGNs:{value:1.15},uEarthL:{value:(.0423+.0335+.0222)/3},uCrackAt:{value:Ye.at},uCrackCol:{value:Ye.color},uCrackA:Ye.amount,uCrackR:Ye.reach}}function ea(t){let e=new st(240,240,240,240);e.rotateX(-Math.PI/2);let o=e.attributes.position,r=new Float32Array(o.count*3),i=new h;for(let c=0;c<o.count;c++){let f=o.getX(c),g=o.getZ(c),s=Math.hypot(f,(g+2)*1.15),l=vt(9,24,s),u=(Qe(f*.045,g*.045)-.5)*2.4*l;u+=(Qe(f*.5,g*.5)-.5)*.07,u+=vt(30,110,s)*Qe(f*.02+7,g*.02)*9,o.setY(c,u);let m=Qe(f*.3+11,g*.3);i.copy(k.ground).lerp(k.groundLight,vt(.35,.75,m)*.8),r.set([i.r,i.g,i.b],c*3)}e.setAttribute("color",new ve(r,3)),e.computeVertexNormals();let a=new Bo({vertexColors:!0,roughness:1,metalness:0,side:at});rr(a,t,!1);let n=new he(e,a);return n.receiveShadow=!0,n}function ta(t,e){t.name!=="impact_earth"||t.userData.grounded||(t.userData.grounded=!0,t.vertexColors=!0,t.roughness=1,rr(t,e,!0),t.needsUpdate=!0)}function oa(){let t=new We;return[{z:-95,base:0,amp:12,f:.02,seed:5,color:1055293},{z:-150,base:4,amp:22,f:.012,seed:9,color:1253190}].reverse().forEach(o=>{let r=new Lt;r.moveTo(-320,-20);for(let a=-320;a<=320;a+=4)r.lineTo(a,o.base+Qe(a*o.f+o.seed,o.seed)*o.amp);r.lineTo(320,-20);let i=new he(new Ut(r),new Oe({color:o.color,fog:!1}));i.userData.near=o.z===-95,i.position.z=o.z,t.add(i)}),t}function ra(t,e=!1){t.onBeforeCompile=o=>{Object.assign(o.uniforms,xt),o.uniforms.uMoonW={value:Me},o.uniforms.uRim={value:k.rim},o.uniforms.uFogC={value:k.fog},o.uniforms.uRuinIn=Le,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRW; varying vec3 vRN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vRW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRN = normalize(mat3(modelMatrix) * objectNormal);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uMoonW, uRim, uFogC; uniform float uRuinIn;
        varying vec3 vRW; varying vec3 vRN;
        ${wt}
        ${or}`).replace("#include <fog_fragment>",`applyHaze(gl_FragColor.rgb, vRW);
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
        }`)},t.customProgramCacheKey=()=>e?"ruin-far":"ruin"}var Le={value:1},aa=new Set(["stone","stone_dark","stone_moss","stone_pale"]);function ia(t,e,o,r,i){let a=new Set,n=new X,c=null,f=()=>{if(c)return c;let u="assets/textures/rock_surface/";return c=[gt(u+"diff_512.webp",!0,o),gt(u+"nor_gl_512.webp",!1,o),gt(u+"arm_512.webp",!1,o)],c},g=Gt("assets/env/ruins-near.glb",5).then(u=>l(u,!0)).catch(u=>{r(),console.error("ruins failed to load",u)}),s=g.then(()=>Gt("assets/env/ruins-far.glb",6)).then(u=>l(u,!1)).catch(u=>{i(),console.error("far ruins failed to load",u)});return Promise.all([g,s]).then(([u])=>u);async function l(u,m){let[L,V,P]=f(),_=u.scene;_.scale.setScalar(.6),_.position.z=-12,_.updateMatrixWorld(!0),_.traverse(E=>{if(!E.isMesh)return;E.receiveShadow=!0,E.geometry.computeBoundingSphere();let K=E.geometry.boundingSphere;n.copy(K.center).applyMatrix4(E.matrixWorld),E.castShadow=n.length()<26&&K.radius*E.matrixWorld.getMaxScaleOnAxis()<8;let A=E.material,T=A.name.endsWith("_flat"),Q=T?A.name.slice(0,-5):A.name;if(Q==="cold_glow"){A.emissiveIntensity=Math.min(A.emissiveIntensity,.12);return}a.has(A)||(a.add(A),T&&(A.flatShading=!0),aa.has(Q)&&(A.color.multiplyScalar(5.5),Object.assign(A,{map:L,normalMap:V,roughnessMap:P,aoMap:P,aoMapIntensity:.8,roughness:1}),A.normalScale.set(1.3,1.3)),ra(A,Q==="stone_far"),A.needsUpdate=!0)}),await Promise.all([L,V,P].map(E=>E.userData.loaded));let ee=$e(t,_,{shadows:["depth"],depthPass:t.depthPass,stage:()=>{_.visible=!1,_.userData.landing=!0,e.add(_)}});return(m?r:i)(),await ee,_.visible=!0,_.userData.landing=!1,!m&&t.shown&&(Le.value=0),_}}var ar=Array.from({length:6},()=>new _t(0,0,0,0));function Jo(t,e,o,r){let i=new N({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uColor:{value:k.mist},uAlpha:{value:o},uSpeed:{value:r},uScale:{value:e},uHoles:{value:ar}},vertexShader:`
      varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`
      uniform float uTime, uAlpha, uSpeed, uScale; uniform vec3 uColor; uniform vec4 uHoles[6];
      varying vec2 vUv; varying vec3 vW;
      ${wt}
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
      }`}),a=new he(new st(70,50),i);return a.rotation.x=-Math.PI/2,a.position.set(0,t,-6),a.renderOrder=2,a}function na(t=140){let e=new Float32Array(t*3),o=new Float32Array(t);for(let a=0;a<t;a++)e.set([(Math.random()-.5)*22,Math.random()*3.2+.2,Math.random()*-12+3],a*3),o[a]=Math.random()*100;let r=new He;r.setAttribute("position",new ve(e,3)),r.setAttribute("aSeed",new ve(o,1));let i=new N({transparent:!0,depthWrite:!1,blending:_e,uniforms:{uTime:{value:0},uPR:{value:1},uAlpha:{value:1}},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.72, 0.9, 1.0), vA * pow(1.0 - r * 2.0, 2.0) * 0.85); }`});return new lt(r,i)}function sa(t=44){let e=new Float32Array(t*3),o=new Float32Array(t);for(let a=0;a<t;a++)e.set([(Math.random()-.5)*24,Math.random()*3+.15,Math.random()*-13+4],a*3),o[a]=Math.random()*100;let r=new He;r.setAttribute("position",new ve(e,3)),r.setAttribute("aSeed",new ve(o,1));let i=new N({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:0},uPR:{value:1},uColor:{value:new h}},vertexShader:`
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
        gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.15, r) * 0.7); }`});return new lt(r,i)}function la(t=3){let e=new Lt;e.moveTo(0,-.05),e.quadraticCurveTo(.032,-.01,0,.05),e.quadraticCurveTo(-.032,-.01,0,-.05);let o=new Ut(e,4),r=new Io().copy(o);r.instanceCount=t,r.setAttribute("aSeed",new Lo(new Float32Array(Array.from({length:t},(n,c)=>c*.37+Math.random()*.2)),1));let i=new N({side:at,uniforms:{uTime:{value:0},uWind:{value:0},uColor:{value:new h}},vertexShader:`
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
      void main(){ gl_FragColor = vec4(uColor * vShade, 1.0); }`}),a=new he(r,i);return a.frustumCulled=!1,a}var Nt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Wt=class extends q{constructor(){super(),this.needsSwap=!1,this.enabled=!1;let e={type:fe,depthBuffer:!1};this.rtA=new se(1,1,e),this.rtB=new se(1,1,e),this.light=new W(.5,.5),this.aspect=1,this.mask=new N({uniforms:{tColor:{value:null},tDepth:{value:null},uLight:{value:this.light},uAspect:{value:1},uFloor:{value:new h}},vertexShader:Nt,fragmentShader:`
        uniform sampler2D tColor, tDepth; uniform vec2 uLight; uniform float uAspect; uniform vec3 uFloor; varying vec2 vUv;
        void main(){
          float sky = step(0.99999, texture2D(tDepth, vUv).x);
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float near = exp(-dot(d, d) * 14.0);
          vec3 c = texture2D(tColor, vUv).rgb;
          // only what outshines the plain sky: the disc and its halo
          c = max(min(c, vec3(3.0)) - uFloor, 0.0);
          gl_FragColor = vec4(c * sky * near, 1.0);
        }`,depthTest:!1,depthWrite:!1});let o=r=>new N({uniforms:{tIn:{value:null},uLight:{value:this.light},uStep:{value:r}},vertexShader:Nt,fragmentShader:`
        uniform sampler2D tIn; uniform vec2 uLight; uniform float uStep; varying vec2 vUv;
        void main(){
          vec2 dv = (uLight - vUv) * uStep;
          float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec2 uv = vUv + dv * j;
          vec3 acc = vec3(0.0); float w = 1.0, sum = 0.0;
          for (int i = 0; i < 16; i++) { acc += texture2D(tIn, uv).rgb * w; sum += w; w *= 0.93; uv += dv; }
          gl_FragColor = vec4(acc / sum, 1.0);
        }`,depthTest:!1,depthWrite:!1});this.blurA=o(.045),this.blurB=o(.012),this.add=new N({uniforms:{tIn:{value:null},uTint:{value:new h},uStrength:{value:0},uLight:{value:this.light},uAspect:this.mask.uniforms.uAspect},vertexShader:Nt,fragmentShader:`
        uniform sampler2D tIn; uniform vec3 uTint; uniform float uStrength, uAspect; uniform vec2 uLight; varying vec2 vUv;
        void main(){
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float r = length(d);
          // kept off the disc itself, so the moon stays crisp and the shafts start beside it
          gl_FragColor = vec4(texture2D(tIn, vUv).rgb * uTint * uStrength * exp(-r * 1.6) * mix(0.18, 1.0, smoothstep(0.03, 0.16, r)), 1.0);
        }`,blending:_e,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new ae(this.mask)}setSize(e,o){this.rtA.setSize(Math.max(1,e>>1),Math.max(1,o>>1)),this.rtB.setSize(Math.max(1,e>>1),Math.max(1,o>>1)),this.mask.uniforms.uAspect.value=e/Math.max(o,1)}render(e,o,r){let i=this.quad;this.mask.uniforms.tColor.value=r.texture,this.mask.uniforms.tDepth.value=r.depthTexture,i.material=this.mask,e.setRenderTarget(this.rtA),i.render(e),this.blurA.uniforms.tIn.value=this.rtA.texture,i.material=this.blurA,e.setRenderTarget(this.rtB),i.render(e),this.blurB.uniforms.tIn.value=this.rtB.texture,i.material=this.blurB,e.setRenderTarget(this.rtA),i.render(e),this.add.uniforms.tIn.value=this.rtA.texture,i.material=this.add;let a=e.autoClear;e.autoClear=!1,e.setRenderTarget(r),i.render(e),e.autoClear=a}};function ca(t){let e=new zt;e.add(new he(new Bt(50,48,24),tr()));let o=(a,n,c,f,g)=>{let s=new he(new st(a,n),new Oe({color:new h(13162239).multiplyScalar(c),side:at}));s.position.set(...f),s.lookAt(...g),e.add(s)};o(30,6,1.4,[0,18,14],[0,0,0]),o(26,7,.9,[0,3,30],[0,1.5,0]),o(4,26,2.2,[-20,6,-16],[0,2,0]),o(4,20,.7,[22,5,6],[0,2,0]);let r=new Ao(t),i=r.fromScene(e,.02,.1,100).texture;return r.dispose(),i}var ua={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new W(1,1)},uGrade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`},da={uniforms:{tDiffuse:{value:null},uRes:{value:new W(1,1)},uStrata:{value:new _t(0,0,1,0)},uCamY:{value:0},uFlare:{value:new X(.5,.5,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function ir(t){let e=new _o({canvas:t,antialias:!0,powerPreference:"high-performance"}),o=Math.min(window.devicePixelRatio,1.75);e.setPixelRatio(o),e.toneMapping=nt,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=vo;let r=new zt;r.fog=new Ho(k.fog,.022),r.environment=ca(e),r.environmentIntensity=1.35;let i=new Mo(30,1,.1,400),a=new he(new Bt(300,64,32),tr());a.renderOrder=-2;let n=Vr();n.renderOrder=-1;let c=new We;c.add(a,n);let f=Math.min(8,e.capabilities.getMaxAnisotropy()),g=Jr(),s=0,l=new We,u=new We;u.visible=!1;let m=oa();l.add(m,ea(g)),r.add(c,l,u);let L=Jo(.14,.18,.16,.05),V=Jo(.7,.1,.06,.03),P=na(),_=sa(),ee=la();l.add(L,V,P,_,ee);let E=new Ft(12374271,2.6);E.position.copy(er).multiplyScalar(30).setY(16),E.castShadow=!0,E.shadow.mapSize.set(2048,2048),Object.assign(E.shadow.camera,{left:-12,right:12,top:10,bottom:-6,near:1,far:70}),E.shadow.bias=-4e-4,E.shadow.normalBias=.02;let K=new Ft(10334440,1.25);K.position.set(3,4,9);let A=new Go(2899322,329228,.5);l.add(E,K,A),r.add(E.target);let T=new dt(e);for(let p of[T.renderTarget1,T.renderTarget2])p.depthTexture=new Do(1,1);T.addPass(new ft(r,i));let Q=new Wt;T.addPass(Q);let O=new mt(r,i,{focus:4,aperture:0,maxblur:.006});O.materialDepth.name="dof-depth",O.enabled=!1,T.addPass(O);let y=new ze(new W(1,1),.5,.55,.88);T.addPass(y),T.addPass(new ht);let F=new Re(da);F.enabled=!1,T.addPass(F);let H=new Re(ua);T.addPass(H);function G(){let p=window.innerWidth,b=window.innerHeight;e.setSize(p,b,!1),T.setSize(p,b),y.resolution.set(p,b),i.aspect=p/b,i.updateProjectionMatrix();let I=e.getPixelRatio();H.uniforms.uRes.value.set(p*I,b*I),F.uniforms.uRes.value.set(p*I,b*I),n.material.uniforms.uPR.value=I,P.material.uniforms.uPR.value=I*(b/900),_.material.uniforms.uPR.value=I*(b/900)}G();let S=new X,U=new X,$=0,ne=0;function ot(p){let b=Math.min(Math.max(p-ne,0),.1);ne=p;let I=j.quality?.fx!==!1,re=j.windPhase?.()??p*.07,pe=.5+.5*Math.sin(re*Math.PI*2);$+=b*(.35+.9*pe),xt.uHazeT.value=p,_.visible=ee.visible=I,_.material.uniforms.uTime.value=ee.material.uniforms.uTime.value=p,_.material.uniforms.uWind.value=ee.material.uniforms.uWind.value=$;let we=0;if(I&&!C&&Se>0&&(i.getWorldDirection(U),U.dot(Me)>.2)){S.copy(Me).multiplyScalar(100).add(i.position).project(i);let Ne=Math.max(Math.abs(S.x),Math.abs(S.y));we=Se*vt(1.5,.95,Ne),Q.light.set(S.x*.5+.5,S.y*.5+.5)}Q.enabled=we>.002,Q.add.uniforms.uStrength.value=we,c.position.copy(i.position),n.material.uniforms.uTime.value=p,L.material.uniforms.uTime.value=p,V.material.uniforms.uTime.value=p,Le.value<1&&(Le.value=Math.min(1,Le.value+b/3.5)),s&&g.uGMapIn.value<1&&(g.uGMapIn.value=Math.min(1,g.uGMapIn.value+b/1.2)),P.material.uniforms.uTime.value=p,H.uniforms.uTime.value=p}function Mt(p,b){O.enabled=b>.01,O.uniforms.focus.value=p,O.uniforms.aperture.value=b*.0035}let Ae={zenith:k.zenith.clone(),horizon:k.horizon.clone(),moonGlow:k.moonGlow.clone(),fog:k.fog.clone(),haze:k.haze.clone(),mist:k.mist.clone(),disc:k.disc.clone(),rim:k.rim.clone(),band:k.band.clone(),ridgeNear:new h(1055293),ridgeFar:new h(1253190),key:E.color.clone(),fill:K.color.clone(),hemiSky:A.color.clone(),hemiGround:A.groundColor.clone()},De={key:[E.intensity,4.2,3.4],keyY:[16,24,6],elev:[.15,.17,.11],fill:[K.intensity,1.3,1],hemi:[A.intensity,1.25,.8],density:[r.fog.density,.0145,.02],hazeA:[.85,.5,.8],exposure:[e.toneMappingExposure,.86,.98],bloom:[y.strength,.3,.38],env:[r.environmentIntensity,1.1,1],motes:[1,.25,.6],shafts:[.85,.5,.7]},Se=0,Pe={night:new h(.32,.36,.46),day:new h(.42,.4,.38)},Ie={night:new h(.035,.032,.035),day:new h(.16,.11,.07)},v=new h(722950),R=0,B=0,C=!1,te=(p,b)=>p.copy(Ae[b]).lerp(Ot[b],R).lerp(Wr[b],B),oe=p=>{let[b,I,re]=De[p],pe=b+(I-b)*R;return pe+(re-pe)*B},Fr=m.children.map(p=>[p.material,p.userData.near?"ridgeNear":"ridgeFar"]);function uo(){qt.value=R;for(let p of["zenith","horizon","moonGlow","fog","haze","mist","disc","rim","band"])te(k[p],p);for(let[p,b]of Fr)te(p.color,b);te(E.color,"key"),te(K.color,"fill"),te(A.color,"hemiSky"),te(A.groundColor,"hemiGround"),Me.set(.3,oe("elev"),-1).normalize(),E.position.copy(Me).multiplyScalar(30).setY(oe("keyY")),xt.uHazeA.value=oe("hazeA"),P.material.uniforms.uAlpha.value=oe("motes"),Se=oe("shafts"),Q.add.uniforms.uTint.value.copy(k.moonGlow).lerp(k.disc,.5),Q.mask.uniforms.uFloor.value.copy(k.horizon).multiplyScalar(1.6),_.material.uniforms.uColor.value.copy(Pe.night).lerp(Pe.day,R),ee.material.uniforms.uColor.value.copy(Ie.night).lerp(Ie.day,R),H.uniforms.uGrade.value=C?0:1,y.strength=C?De.bloom[0]:oe("bloom"),r.environmentIntensity=C?De.env[0]:oe("env"),e.toneMappingExposure=C?De.exposure[0]:oe("exposure"),E.intensity=C?0:oe("key"),K.intensity=C?0:oe("fill"),A.intensity=C?0:oe("hemi"),r.fog.color.copy(C?v:k.fog),r.fog.density=C?.06:oe("density")}function Gr(p,b){R=Math.min(1,Math.max(0,p)),B=b??Math.pow(Math.sin(Math.PI*R),1.5)*.85,uo()}function kt(p){c.visible=l.visible=!p,u.visible=p,E.shadow.autoUpdate=!p,C=p,j.shadowHold=1,uo()}function Ir(p=!1){let b=e.getRenderTarget(),I=C,re=j.shadowHold,pe=[],we=[],Ne=new Set;r.traverse(D=>{(D.isMesh||D.isPoints||D.isSprite)&&D.frustumCulled&&(D.frustumCulled=!1,pe.push(D)),D.userData.landing&&!D.visible&&(D.visible=!0,we.push(D));for(let rt of[].concat(D.material||[]))rt.userData.baseOpacity!==void 0&&Ne.add(rt)});let mo=()=>Ne.forEach(D=>{D.transparent=!D.transparent,D.needsUpdate=!0}),po=[];r.traverse(D=>{D.isLight&&D.castShadow&&(po.push([D,D.shadow.autoUpdate]),D.shadow.autoUpdate=!0)});try{p!==C&&kt(p),e.setRenderTarget(T.readBuffer),e.shadowMap.needsUpdate=!1,e.render(r,i),e.shadowMap.needsUpdate=!0,e.render(r,i),p||O.render(e,T.writeBuffer,T.readBuffer),F.render(e,T.writeBuffer,T.readBuffer),!p&&Ne.size&&(mo(),e.setRenderTarget(T.readBuffer),e.render(r,i),O.render(e,T.writeBuffer,T.readBuffer),mo())}finally{I!==C&&kt(I),j.shadowHold=Math.max(re,1),po.forEach(([D,rt])=>{D.shadow.autoUpdate=rt}),pe.forEach(D=>{D.frustumCulled=!0}),we.forEach(D=>{D.visible=!1}),e.setRenderTarget(b)}}let j={renderer:e,scene:r,camera:i,composer:T,resize:G,update:ot,setFocus:Mt,setUnderground:kt,setDaylight:Gr,mistHoles:ar,crack:Ye,outdoor:l,underground:u,depthPass:O.materialDepth,rehearse:Ir,shadowHold:1,quality:{dof:!0,fx:!0},windPhase:null,render:()=>{let p=F.uniforms;F.enabled=p.uStrata.value.w>0||p.uFlare.value.z>0,T.render()},post:F.uniforms,groundImpact:p=>ta(p,g),setShadowDetail(p){let b=p?2048:1024;E.shadow.mapSize.x!==b&&(E.shadow.mapSize.set(b,b),E.shadow.map?.dispose(),E.shadow.map=null,j.shadowHold=0)},async upgradeGround(p){let b=[0,256,512,"1k","2k"];if(!(b.indexOf(p)<=b.indexOf(s)||j.groundBusy)){j.groundBusy=!0;try{let I=Zr(p,f);if(await Promise.all(Object.values(I).map(re=>re.userData.loaded)),Object.values(I).some(re=>!re.image))return;await Oo(j,Object.values(I));for(let[re,pe]of Object.entries(I)){let we=g[re].value;g[re].value=pe,we.dispose()}s=p}finally{j.groundBusy=!1}}},shown:!1,ruins:null},fo,ho;return j.ruinsArrived=new Promise(p=>{fo=p}),j.farArrived=new Promise(p=>{ho=p}),j.ruins=ia(j,l,f,fo,ho).then(p=>(p&&j.shown&&(Le.value=0),p)),j}var Ue=matchMedia("(prefers-reduced-motion: reduce)"),nr=matchMedia("(hover: hover) and (pointer: fine)"),Vt=()=>document.body.matches(".is-list, .no-webgl"),sr="ABC\xC7DEFG\u011EHI\u0130KLMNO\xD6PRS\u015ETU\xDCVYZ",$t;function Ke(){$t?.()}function jt(t){if(Ke(),!t||Ue.matches)return;let e=t.getAttribute("aria-label");t.setAttribute("aria-label",t.textContent);let o=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),r=[],i=0;for(;o.nextNode();){let g=o.currentNode,s=g.data,l=Array.from(s,u=>/\p{L}/u.test(u)?i++:-1);r.push({node:g,original:s,offsets:l})}let a=Math.min(18,420/Math.max(i,1)),n=performance.now(),c;$t=()=>{cancelAnimationFrame(c);for(let{node:g,original:s}of r)g.data=s;e===null?t.removeAttribute("aria-label"):t.setAttribute("aria-label",e),$t=null};let f=g=>{let s=g-n;if(Ue.matches||s>=420){Ke();return}for(let{node:l,original:u,offsets:m}of r)l.data=Array.from(u,(L,V)=>m[V]<0||m[V]*a<=s?L:sr[Math.floor(Math.random()*sr.length)]).join("");c=requestAnimationFrame(f)};c=requestAnimationFrame(f)}function lr(t){if(!Ue.matches)for(let e of t.querySelectorAll(".stats b")){let o=Number(e.textContent);e.setAttribute("aria-label",String(o));let r={value:0},i=()=>{e.textContent=String(o),e.removeAttribute("aria-label")};ye.to(r,{value:o,duration:.9,ease:"power3.out",onUpdate:()=>{e.textContent=String(Math.round(r.value))},onComplete:i})}}function cr(){let t=null,e=0,o,r,i=document.querySelector(".q-cv"),a=()=>{t&&(t.style.removeProperty("--shift-x"),t.style.removeProperty("--shift-y"),t.style.removeProperty("--tilt-x"),t.style.removeProperty("--tilt-y"),t.classList.remove("is-pointed"),t=null)};function n(){if(e=0,!nr.matches||Ue.matches){a();return}let c=document.elementFromPoint(o,r),f=Vt()&&c?.closest(".thumb-frame, .writings a"),g=!Vt()&&document.querySelector("body.is-open .entry.is-active .btn.primary"),s=!f&&[i,g].find(u=>{if(!u)return!1;let m=u.getBoundingClientRect(),L=Math.hypot(o-m.left-m.width/2,r-m.top-m.height/2);return m.width&&L<=60}),l=f||s;if(l!==t&&a(),l){t=l;let u=l.getBoundingClientRect(),m=o-(u.left+u.width/2),L=r-(u.top+u.height/2);f?(l.style.setProperty("--tilt-x",`${-12*L/u.height}deg`),l.style.setProperty("--tilt-y",`${12*m/u.width}deg`),l.style.setProperty("--glare-x",`${o-u.left}px`),l.style.setProperty("--glare-y",`${r-u.top}px`),l.classList.add("is-pointed")):(l.style.setProperty("--shift-x",`${m/15}px`),l.style.setProperty("--shift-y",`${L/15}px`))}Vt()&&(document.body.style.setProperty("--mx",`${o}px`),document.body.style.setProperty("--my",`${r}px`))}window.addEventListener("pointermove",c=>{!nr.matches||Ue.matches||(o=c.clientX,r=c.clientY,e||(e=requestAnimationFrame(n)))},{passive:!0}),document.documentElement.addEventListener("pointerleave",a),Ue.addEventListener("change",a)}var fa={\u00E7:"c",\u011F:"g",\u0131:"i",\u00F6:"o",\u015F:"s",\u00FC:"u",\u00E2:"a",\u00EE:"i",\u00FB:"u"},Qt=t=>t.replace(/İ/g,"i").replace(/I/g,"\u0131").toLowerCase().replace(/[çğıöşüâîû]/g,e=>fa[e]),le,ce,be,Yt=!1,dr=[],ie=[],xe=0,Be=null,fr=0;function hr(t){le=document.querySelector(".palette"),ce=le.querySelector("input"),be=le.querySelector("ul"),le.addEventListener("pointerdown",e=>{e.target===le&&yt()}),ce.addEventListener("input",()=>{xe=0,mr()}),ce.addEventListener("keydown",e=>{e.key==="ArrowDown"||e.key==="ArrowUp"?(e.preventDefault(),ie.length&&(xe=(xe+(e.key==="ArrowDown"?1:-1)+ie.length)%ie.length),Kt()):e.key==="Enter"?(e.preventDefault(),ur(ie[xe])):e.key==="Escape"?(e.preventDefault(),e.stopPropagation(),yt()):e.key==="Tab"&&e.preventDefault()}),be.addEventListener("click",e=>{let o=e.target.closest("li[data-i]");o&&ur(ie[+o.dataset.i])}),be.addEventListener("pointermove",e=>{let o=e.target.closest("li[data-i]");o&&+o.dataset.i!==xe&&(xe=+o.dataset.i,Kt())}),window.addEventListener("keydown",e=>{if(Fe())return;let o=e.target.closest?.('input, textarea, [contenteditable="true"]');((e.key==="k"||e.key==="K")&&(e.ctrlKey||e.metaKey)&&!e.altKey||e.key==="/"&&!o&&!e.ctrlKey&&!e.metaKey&&!e.altKey)&&(e.preventDefault(),Xe(t()))}),document.querySelectorAll("[data-palette]").forEach(e=>e.addEventListener("click",()=>Xe(t())))}var Fe=()=>le?.classList.contains("is-on");function Xe(t,{placeholder:e}={}){clearTimeout(fr),dr=t.map(o=>({...o,hay:Qt(`${o.label} ${o.group||""} ${o.keys||""}`),head:Qt(o.label)})),Be=document.activeElement,Yt=!!e,Yt&&(ce.placeholder=e),ce.value="",xe=0,mr(),le.hidden=!1,le.getBoundingClientRect(),le.classList.add("is-on"),ce.focus({preventScroll:!0})}function yt(){Fe()&&(le.classList.remove("is-on"),Yt&&(ce.placeholder=x("Proje, sayfa, ba\u011Flant\u0131 ara")),fr=setTimeout(()=>{le.hidden=!0},160),Be&&document.contains(Be)&&Be!==document.body?Be.focus({preventScroll:!0}):ce.blur(),Be=null)}function mr(){let t=Qt(ce.value.trim()).split(/\s+/).filter(Boolean);if(ie=dr.filter(e=>t.every(o=>e.hay.includes(o))),t.length&&(ie=[...ie.filter(e=>e.head.startsWith(t[0])),...ie.filter(e=>!e.head.startsWith(t[0]))]),be.replaceChildren(...ie.map((e,o)=>{let r=document.createElement("li");r.id=`pal-${o}`,r.dataset.i=o,r.setAttribute("role","option"),e.small&&(r.className="is-small");let i=document.createElement("span");i.className="pal-l",i.textContent=e.label;let a=document.createElement("span");return a.className="pal-g",a.textContent=e.group||"",e.lang&&(a.lang=e.lang),r.append(i,a),r})),!ie.length){let e=document.createElement("li");e.className="pal-none",e.textContent=x("Bulunamad\u0131"),be.append(e)}Kt()}function Kt(){[...be.children].forEach(e=>e.setAttribute("aria-selected",String(+e.dataset.i===xe)));let t=be.querySelector(`#pal-${xe}`);t?(ce.setAttribute("aria-activedescendant",t.id),t.scrollIntoView({block:"nearest"})):ce.removeAttribute("aria-activedescendant")}async function ur(t){if(!t)return;let e=await t.run(t);if(e){let o=be.querySelector(`#pal-${ie.indexOf(t)} .pal-l`);o&&typeof e=="string"&&(o.textContent=e),setTimeout(yt,700)}else yt()}var z=t=>document.querySelector(t),M=document.body,d={},w=null,ha=-1,ke=null,Ee=null,Xt=null,Et=Z.filter(t=>t.slug),oo="hakkimda",St=[oo,"yazilar"],ma="referanslar",ue="demirhane",Te=t=>t?.place==="forge",xr=t=>Et.filter(e=>Te(e)===Te(Z.find(o=>o.slug===t))).map(e=>e.slug),me=t=>Z[t]?.slug,wr=t=>Z.findIndex(e=>e.slug===t),Y=()=>location.hash.replace(/^#\/?/,""),Ze=t=>String(t).padStart(2,"0");function Zt(t){if(!t)return;let e=o=>{for(let r of[...o.childNodes]){if(r.nodeType===1){r.classList.contains("sc")||e(r);continue}if(r.nodeType!==3)continue;let i=r.textContent.split(/(\p{Ll}+)/u);if(i.length<2)continue;let a=document.createDocumentFragment();i.forEach((n,c)=>{if(n)if(c%2){let f=document.createElement("span");f.className="sc",f.textContent=n,a.append(f)}else a.append(n)}),r.replaceWith(a)}};e(t),t.classList.add("has-sc")}function yr(){document.querySelectorAll(".brand-name, .entry h2, .writings b, .credits b").forEach(Zt),Object.values(d.articles).forEach(t=>{let e=0;for(let o of t.children)(o.matches(".facts, .repos, .writings, .credits")?[...o.children]:[o]).forEach(i=>{i.classList.add("ln"),i.style.setProperty("--i",e++)})})}function br(){d.buttons.forEach(t=>{let e=x(Z.find(o=>o.slug===t.dataset.slug).label);t.querySelector(".l").textContent=e,t.setAttribute("aria-label",`${t.querySelector(".n").textContent} ${e}`),t.title=e}),d.earlier.textContent=x("\xD6nceki"),d.dig.querySelector(".l").textContent=x("Demirhane"),d.dig.setAttribute("aria-label",x("Demirhane\u2019ye in"))}function pa(){Ke(),yr(),br(),Tt(z("[data-sound-toggle]")?.getAttribute("aria-pressed")==="true"),z("[data-mode-toggle]").textContent=x(M.classList.contains("is-list")?"Sahne":"Liste"),to=""}var de=()=>M.classList.contains("is-list")||M.classList.contains("no-webgl"),Er=t=>{try{return localStorage.getItem(t)==="1"}catch{return!1}},Tr=t=>{try{localStorage.setItem(t,"1")}catch{}},va=window.matchMedia("(hover: hover) and (pointer: fine)"),Jt=window.matchMedia("(min-width: 761px)");function J(t){if(t){let e=`#/${t}`;location.hash!==e?location.hash=e:Ge()}else location.hash&&(history.pushState(null,"",location.pathname+location.search),Ge())}function Cr(){let t=z("details.sources");t&&(t.open=!0,t.querySelector("summary").focus())}function Ge(){if(Y()===ma&&(history.replaceState(null,"",location.pathname+location.search),Cr()),de()){let r=d.articles[Y()];r?r.scrollIntoView():window.scrollTo(0,0);return}if(!w)return;let t=Y(),e=wr(t);if(d.buttons.forEach(r=>r.setAttribute("aria-current",r.dataset.slug===t?"true":"false")),St.includes(t)){w.request(w.below||typeof w.asked=="string"?ue:-1),Je(t);return}if(t===ue){et(),w.request(ue);return}let o=Z[e];if(Te(o)){w.request(`${ue}:${o.station}`);return}(e<0||w.below)&&et(),w.request(e),e>=0&&!w.isPlanted(e)&&Je(t)}function Sr(){St.includes(Y())||et()}function Tt(t){let e=z("[data-sound-toggle]");e&&(e.setAttribute("aria-pressed",String(t)),e.textContent=x(t?"Ses a\xE7\u0131k":"Ses kapal\u0131"))}function pr(){J(w?.below&&!St.includes(Y())&&Y()!==ue?ue:null)}function bt(t){w?.state==="home"&&w.setHover(t)}function ro(){if(!w)return;let t=z(".top").getBoundingClientRect().bottom,e=d.index.getBoundingClientRect().top,o=matchMedia("(max-width: 760px)").matches?window.innerHeight*.38:e;w.relayout({top:t,bottom:e,sheet:o})}function Rr(){d.list=z(".index ol"),d.tag=z(".tag"),d.tagNum=z(".tag-num"),d.tagTitle=z(".tag-title"),d.panel=z(".panel"),d.index=z(".index"),d.count=z(".step-count"),d.loaderBar=z(".loader-bar");let t=z("[data-credits]");qo.forEach(s=>{let l=document.createElement("li"),u=document.createElement("b");u.textContent=s.name,u.lang="en";let m=document.createElement("a");m.href=s.url,m.rel="noopener",m.target="_blank",m.textContent=s.author;let L=document.createElement("span");L.textContent=s.license,l.append(u,L,m),t?.appendChild(l)});let e=z("details.sources");document.addEventListener("pointerdown",s=>{e?.open&&!e.contains(s.target)&&(e.open=!1)}),document.addEventListener("keydown",s=>{s.key==="Escape"&&e?.open&&(e.open=!1,e.querySelector("summary").focus())}),d.articles=Object.fromEntries([...document.querySelectorAll(".entry")].map(s=>[s.id,s])),yr(),d.cue=z(".cue"),d.keys=z(".keys-hint"),d.announce=z("[data-announce]"),Jt.addEventListener("change",()=>{M.classList.contains("is-open")&&(d.index.inert=!Jt.matches)}),d.buttons=Et.filter(s=>!Te(s)).map(s=>{let l=Z.indexOf(s),u=document.createElement("li");if(l===7){let P=document.createElement("li");P.className="earlier-divider",P.setAttribute("aria-hidden","true"),d.earlier=P,d.list.append(P)}l>=7&&(u.className="earlier-project");let m=document.createElement("button");m.type="button",m.dataset.slug=s.slug,m.style.setProperty("--c",s.accent);let L=document.createElement("span");L.className="n",L.textContent=Ze(l+1);let V=document.createElement("span");return V.className="l",m.append(L,V),m.addEventListener("click",()=>J(me(l))),m.addEventListener("mouseenter",()=>bt(l)),m.addEventListener("focus",()=>bt(l)),m.addEventListener("mouseleave",()=>bt(-1)),m.addEventListener("blur",()=>bt(-1)),u.appendChild(m),d.list.appendChild(u),m});let o=document.createElement("li");o.className="dig",o.innerHTML='<button type="button"><span class="l"></span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>',o.firstChild.addEventListener("click",()=>J(ue)),d.dig=o.firstChild,br(),d.list.appendChild(o),d.cue&&o.appendChild(d.cue),document.querySelectorAll("[data-home]").forEach(s=>s.addEventListener("click",l=>{l.preventDefault(),J(null),de()&&window.scrollTo(0,0)})),document.querySelectorAll("[data-back]").forEach(s=>s.addEventListener("click",l=>{l.preventDefault(),pr()})),document.querySelectorAll("[data-about]").forEach(s=>s.addEventListener("click",l=>{l.preventDefault(),J(oo)}));let r=s=>{let l=xr(Y()),u=l.indexOf(Y());u<0||J(l[(u+s+l.length)%l.length])};document.querySelectorAll("[data-step]").forEach(s=>s.addEventListener("click",()=>r(Number(s.dataset.step))));let i=null,a=0;d.panel.addEventListener("touchstart",s=>{i=s.touches[0].clientX,a=s.touches[0].clientY},{passive:!0}),d.panel.addEventListener("touchend",s=>{if(i===null||!M.classList.contains("is-open")||de()){i=null;return}let l=s.changedTouches[0].clientX-i,u=s.changedTouches[0].clientY-a;i=null,Math.abs(l)>60&&Math.abs(l)>Math.abs(u)*1.5&&r(l<0?1:-1)},{passive:!0});let n=z("[data-mode-toggle]");n.setAttribute("aria-pressed",String(M.classList.contains("is-list"))),n.addEventListener("click",()=>{M.classList.remove("pre-intro","pre-ui");let s=!M.classList.contains("is-list");M.classList.toggle("is-list",s),n.setAttribute("aria-pressed",String(s)),n.textContent=x(s?"Sahne":"Liste"),et(),window.scrollTo(0,0),!s&&(Ge(),w&&d.articles[Y()]&&Je(Y()))});let c=z("[data-sound-toggle]"),f=!0;try{f=localStorage.getItem("kilic-ses")!=="off"}catch{}Tt(f),c?.addEventListener("click",()=>{ke&&Tt(ke.toggle())}),window.addEventListener("hashchange",Ge),window.addEventListener("popstate",Ge);let g=z("[data-palette] kbd");g&&/Mac|iPhone|iPad/.test(navigator.platform)&&(g.textContent="\u2318K"),hr(ga),cr(),window.__rzProjects=()=>{if(de()){d.articles["turkish-rag-eval"].scrollIntoView();return}Xe([...Mr(),{label:x("Listenin tamam\u0131n\u0131 a\xE7"),run:()=>{window.__rzList(),d.articles["turkish-rag-eval"].scrollIntoView()}}],{placeholder:x("Hangi proje?")})},document.addEventListener("rz:lang",pa),n.textContent=x(M.classList.contains("is-list")?"Sahne":"Liste"),window.addEventListener("keydown",s=>{if(!w||M.classList.contains("is-list")||Fe()||s.target.closest?.("input, textarea"))return;if((s.key==="ArrowLeft"||s.key==="ArrowRight")&&Pr(),s.key==="Escape"){pr();return}if(w.below||s.key!=="ArrowRight"&&s.key!=="ArrowLeft"&&s.key!=="Enter")return;let l=s.key==="ArrowRight"?1:s.key==="ArrowLeft"?-1:0,u=Et.filter(m=>!Te(m)).map(m=>Z.indexOf(m));if(w.current>=0||St.includes(Y())){if(!l)return;let m=u.indexOf(wr(Y()));if(m<0)return;J(me(u[(m+l+u.length)%u.length]))}else if(l){let m=u.indexOf(w.hovered);w.setHover(m<0?l>0?u[0]:u[u.length-1]:u[(m+l+u.length)%u.length])}else w.hovered>=0&&me(w.hovered)&&s.target===M&&J(me(w.hovered))})}var Ct=(t,e)=>d.articles[t]?.querySelector(e)?.textContent||"";function Mr(){return Et.filter(t=>!Te(t)).map((t,e)=>({label:x(t.label),group:Ct(t.slug,".kicker").replace(/^\d+\s*/,`${Ze(e+1)} \xB7 `),keys:`${t.keys||""} ${Ct(t.slug,".lead")}`,run:()=>J(t.slug)}))}function ga(){let t=n=>()=>J(n),e=M.classList.contains("is-list"),o=z("[data-sound-toggle]"),r=ke?ke.enabled:o?.getAttribute("aria-pressed")==="true",i=d.articles.yazilar?.querySelector(".writings a"),a=n=>()=>{window.open(n,"_blank","noopener")};return[...Mr(),{label:x("Demirhane"),group:x("Demirhane"),keys:"yer alt\u0131 \xF6rs ocak forge smithy",run:t(de()?"gizli":ue)},{label:x("\xD6rsteki i\u015F"),group:x("Demirhane"),keys:`anvil ${Ct("gizli",".lead")}`,run:t("gizli")},{label:x("A\xE7\u0131k kaynak"),group:x("Demirhane"),keys:`katk\u0131 pr github open source ${Ct("acik-kaynak",".lead")}`,run:t("acik-kaynak")},{label:x("Hakk\u0131mda"),group:x("Sayfa"),keys:"r\u0131zgar ozan ileti\u015Fim about contact",run:t(oo)},{label:x("CV\u2019yi a\xE7"),group:"PDF",lang:"en",keys:"cv \xF6zge\xE7mi\u015F resume pdf indir download",run:()=>{z("[data-cv-link]")?.click()}},{label:x("Yaz\u0131lar"),group:x("Sayfa"),keys:"blog yaz\u0131 writing posts",run:t("yazilar")},...i?[{label:i.querySelector("b").textContent,group:x("Yaz\u0131"),keys:"bm25 rag",run:()=>{location.href=i.href}}]:[],...M.classList.contains("no-webgl")?[]:[{label:x(e?"Sahne g\xF6r\xFCn\xFCm\xFC":"Liste g\xF6r\xFCn\xFCm\xFC"),group:x("G\xF6r\xFCn\xFCm"),keys:"liste sahne d\xFCz list scene view",run:()=>{z("[data-mode-toggle]").click()}}],...ke&&!de()?[{label:x(r?"Sesi kapat":"Sesi a\xE7"),group:x("Ses"),keys:"ses m\xFCzik sound audio",run:()=>{o.click()}}]:[],{label:x("English"),group:x("Dil"),keys:"dil t\xFCrk\xE7e ingilizce language english turkish",run:()=>{jo()}},{label:x("E-postay\u0131 kopyala"),group:"rizgarozan7@gmail.com",lang:"en",keys:"mail eposta ileti\u015Fim email contact",run:async()=>{try{return await navigator.clipboard.writeText("rizgarozan7@gmail.com"),x("Kopyaland\u0131")}catch{return location.href="mailto:rizgarozan7@gmail.com",!1}}},{label:"GitHub",group:"github.com/RizgarOzan",lang:"en",keys:"kod code",run:a("https://github.com/RizgarOzan")},{label:"LinkedIn",group:"linkedin.com/in/rizgarozan",lang:"en",keys:"i\u015F work",run:a("https://www.linkedin.com/in/rizgarozan/")},{label:x("Kaynaklar"),group:"",keys:"referans lisans model at\u0131f credits license",small:!0,run:Cr}]}var eo=0,vr=!1;function ao(){M.classList.remove("pre-intro"),!vr&&!de()&&!M.classList.contains("is-open")&&(vr=!0,jt(z(".brand-name")))}function kr(){ao(),M.classList.remove("pre-ui"),!(Er("rz-descended")||de()||location.hash||!d.cue)&&(eo=setTimeout(()=>{w?.state!=="home"||location.hash||Fe()||(M.classList.add("show-cue"),eo=setTimeout(io,5500))},1200))}function io(){clearTimeout(eo),M.classList.remove("show-cue")}function Ar(){io(),Tr("rz-descended")}var Dr=0;function xa(){!d.keys||Er("rz-keys")||!va.matches||(Tr("rz-keys"),d.keys.classList.add("is-on"),Dr=setTimeout(Pr,4500))}function Pr(){clearTimeout(Dr),d.keys?.classList.remove("is-on")}function Rt(t){d.loaderBar.style.width=`${Math.round(t*100)}%`}function _r(t,e){w=t,ke=e,Tt(e.enabled),ro(),Ge()}function Hr(t){Ee=t}function no(){let t=Y();return t===ue||Te(Z.find(e=>e.slug===t))}function tt(){M.classList.remove("is-loading","pre-intro","pre-ui"),M.classList.add("no-webgl"),et()}function so(t){me(t)&&J(me(t))}function lo(t){!w||de()||M.classList.contains("is-open")||Fe()||(t>0&&w.state==="home"&&!w.below?J(ue):t<0&&w.state==="forge"&&Y()===ue&&J(null))}function Je(t){let e=typeof t=="number"?me(t):t;if(!e||e!==Y()||de())return;let o=Z.find(c=>c.slug===e),r=d.articles[e]?.classList.contains("is-active")!==!0||!M.classList.contains("is-open");ha=Z.indexOf(o),Object.entries(d.articles).forEach(([c,f])=>f.classList.toggle("is-active",c===e)),M.style.setProperty("--accent",o?.accent||"#cfd8e6");let i=xr(e),a=i.indexOf(e);d.count.textContent=a>=0&&i.length>1?`${Ze(a+1)} / ${Ze(i.length)}`:"",d.panel.querySelector(".panel-foot").hidden=!(a>=0&&i.length>1),d.panel.setAttribute("aria-hidden","false"),d.panel.querySelector(".panel-body").scrollTop=0,d.index.inert=!Jt.matches,io(),a>=0&&i.length>2&&xa();let n=d.articles[e]?.querySelector("h2");n&&(n.tabIndex=-1),r&&(jt(n),e==="acik-kaynak"&&lr(d.articles[e])),M.classList.contains("is-open")?n&&(d.panel.contains(document.activeElement)||document.activeElement===M)&&(n.focus({preventScroll:!0}),d.announce&&(d.announce.textContent=n.getAttribute("aria-label")||n.textContent)):(M.classList.add("is-open"),Xt=document.activeElement,n?.focus({preventScroll:!0}))}function et(){Ke();let t=M.classList.contains("is-open");M.classList.remove("is-open"),de()?d.panel.removeAttribute("aria-hidden"):d.panel.setAttribute("aria-hidden","true"),d.index.inert=!1,t&&d.panel.contains(document.activeElement)&&Xt?.focus?.({preventScroll:!0}),Xt=null}var to="",gr=!1;function zr(){let t=w.state==="forge",e=w.state==="home"?w.ready(w.hovered)?w.hovered:-1:t&&Ee?Ee.hovered:-1,o=t&&Ee&&e<0?Ee.rackHovered:-1,r=e>=0?`e${e}`:o>=0?`r${o}`:"";if(r!==to){if(d.buttons.forEach(i=>i.classList.toggle("is-hot",i.dataset.slug===me(e))),e>=0){let i=Z[e];d.tagNum.textContent=Te(i)?x("Demirhane"):Ze(e+1),d.tagTitle.textContent=x(i.label),d.tagTitle.lang=d.articles[i.slug]?.querySelector("h2")?.lang||$o,Zt(d.tagTitle),d.tag.style.setProperty("--accent",i.accent)}else o>=0&&(d.tagNum.textContent=x("Rafta, sahibini bekliyor"),d.tagTitle.textContent=Ee.rackName(o),d.tagTitle.lang="en",Zt(d.tagTitle));r&&gr&&ke?.hover(),r&&(gr=!0),d.tag.classList.toggle("is-on",!!r),d.tag.classList.toggle("is-free",o>=0),e>=0&&w.portrait&&me(e)&&d.buttons.find(i=>i.dataset.slug===me(e))?.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),to=r}if(r){let i=e>=0?(t?Ee:w).screenPos(e):Ee.rackPos(o);d.tag.style.transform=`translate(${Math.round(i.x)}px, ${Math.round(i.y)}px) translate(-50%, -100%)`}}var Lr="kilic-ses",ya="assets/audio/",ba={wind:1,forge:1,hover:4,pull:1,plant:1,descend:1,hammer:4},Ea={hover:.16,pull:.55,plant:.8,descend:.6,hammer:.32},Ta=.5,Ca=.06,Sa=.55,Ur=.07;function Br(){let t=null,e=null,o=null,r=0,i=null,a=!1,n=!0;try{n=localStorage.getItem(Lr)!=="off"}catch{}let c={},f=!1;function g(){if(t)return!0;if(!f||!n)return!1;let y=window.AudioContext||window.webkitAudioContext;return y?(t=new y,e=t.createGain(),e.gain.value=n?1:0,e.connect(t.destination),L(),_(a),m(),!0):!1}let s=!1,l=!1;function u(){s=!0,m()}function m(){if(!n||!s||!t)return;let y=new Audio().canPlayType('audio/ogg; codecs="opus"')!=="",F=G=>new Promise((S,U)=>{let $=t.decodeAudioData(G,S,U);$?.catch&&$.catch(U)}),H=(G,S)=>fetch(ya+G+S).then(U=>{if(!U.ok)throw new Error(`${G}${S}: ${U.status}`);return U.arrayBuffer()}).then(F);for(let[G,S]of Object.entries(ba))if(!(c[G]||G==="forge"&&!l&&qe()<3e5)){c[G]=[];for(let U=1;U<=S;U++){let $=S>1?G+U:G;(y?H($,".ogg").catch(()=>H($,".mp3")):H($,".mp3")).then(ne=>{c[G].push(ne),G==="wind"&&V(ne,o),G==="forge"&&V(ne,i)}).catch(ne=>console.warn("audio:",ne.message))}}}function L(){o=t.createGain(),o.gain.value=0;let y=t.createGain();y.gain.value=.75;let F=t.createOscillator();F.frequency.value=Ur;let H=t.createGain();H.gain.value=.25,F.connect(H).connect(y.gain),o.connect(y).connect(e),F.start(),r=t.currentTime,i=t.createGain(),i.gain.value=0,i.connect(e)}function V(y,F){let H=t.createBufferSource();H.buffer=y,H.loop=!0,H.connect(F),H.start(t.currentTime,Math.random()*y.duration)}function P(y,{gain:F=Ea[y],rate:H=1,delay:G=0}={}){let S=c[y];if(!S?.length)return;let U=t.createBufferSource();U.buffer=S[Math.floor(Math.random()*S.length)],U.playbackRate.value=H*(.96+Math.random()*.08);let $=t.createGain();$.gain.value=F*(.9+Math.random()*.2),U.connect($).connect(e),U.start(t.currentTime+G)}function _(y){if(a=y,a&&(l=!0),a&&m(),!t)return;let F=t.currentTime;o?.gain.setTargetAtTime(y?Ca:Ta,F,.6),i?.gain.setTargetAtTime(y?Sa:0,F,.6)}function ee(y){y&&(l=!0),!(!n||!g())&&(y&&m(),P("descend",{rate:y?.92:1.06}))}function E(){!t||!a||!n||P("hammer")}function K(){!n||!g()||P("hover")}function A(){!n||!g()||P("pull")}function T(){!n||!g()||P("plant")}function Q(){n=!n;try{localStorage.setItem(Lr,n?"on":"off")}catch{}return g()&&(n&&(t.resume(),m()),e.gain.setTargetAtTime(n?1:0,t.currentTime,.05),n||setTimeout(()=>{n||t.suspend()},300)),n}let O=()=>{f=!0,g()&&n&&t.state==="suspended"&&t.resume()};return["pointerdown","keydown","touchstart"].forEach(y=>window.addEventListener(y,O,{once:!0,passive:!0})),document.addEventListener("visibilitychange",()=>{t&&(document.hidden?t.suspend():n&&t.resume())}),{hover:K,pull:A,plant:T,toggle:Q,place:_,descend:ee,hammer:E,preload:u,get enabled(){return n},get wind(){return o},get windPhase(){return o?(t.currentTime-r)*Ur:null}}}var Ce=document.body,co=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function Ra(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var Ma=Ce.classList.contains("no-webgl");window.__rzStarted=!0;Rr();Ma||!Ra()?tt():ka().catch(t=>{console.error(t),tt()});async function ka(){let t=document.getElementById("scene"),e=ir(t),o=parseFloat(new URLSearchParams(location.search).get("hour")),r=()=>e.setDaylight(Yo(Number.isFinite(o)?o:Qo().hour));r(),setInterval(r,3e4);let i=Br(),a=Vo(e,{reducedMotion:co,audio:i,onOpened:Je,onClosing:Sr}),n=null;new URLSearchParams(location.search).has("debug")&&(window.__site={field:a,world:e,gsap:ye,get forge(){return n}});let c=null;t.addEventListener("pointermove",v=>a.pointerMove(v.clientX,v.clientY)),t.addEventListener("pointerleave",()=>a.pointerLeave());let f=()=>a.hurry();window.addEventListener("keydown",f),t.addEventListener("pointerdown",v=>{f(),c={x:v.clientX,y:v.clientY},a.pointerDown(v.clientX)}),window.addEventListener("pointercancel",()=>{a.pointerUp(),c=null}),window.addEventListener("pointerup",v=>{if(a.pointerUp(),!c||v.target!==t){c=null;return}let R=Math.hypot(v.clientX-c.x,v.clientY-c.y);if(c=null,R>6)return;if(a.state==="forge"&&n){a.pointerMove(v.clientX,v.clientY);let C=n.pick(a.ndc);C>=0&&so(C);return}if(a.state!=="home")return;let B=a.pickAt(v.clientX,v.clientY);B>=0&&so(B)});let g=0;window.addEventListener("wheel",v=>{f(),!(v.target.closest?.(".panel")||Math.abs(v.deltaY)<12||performance.now()<g)&&(g=performance.now()+900,v.deltaY>0&&m(),lo(Math.sign(v.deltaY)))},{passive:!0});let s=null;t.addEventListener("touchstart",v=>{s=v.touches[0].clientY},{passive:!0}),t.addEventListener("touchend",v=>{if(s===null)return;let R=s-v.changedTouches[0].clientY;s=null,R>70&&m(),Math.abs(R)>70&&lo(Math.sign(R))},{passive:!0}),window.addEventListener("resize",()=>{e.resize(),ro()});let l=navigator.connection?.saveData===!0||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,u=!1;function m(){u||(u=!0,import("./forge-ZFN2H73R.js").then(({createForge:v})=>v(e,{audio:i,reducedMotion:co})).then(v=>{n=v,a.attachForge(v),Hr(v)}).catch(v=>console.error("forge failed to load",v)))}let L=window.requestIdleCallback||(v=>setTimeout(v,1));window.addEventListener("hashchange",()=>{no()&&m()}),no()&&m(),Rt(.3),e.upgradeGround(256);let V=Promise.all([$e(e,e.scene,{shadows:["depth"],must:!0}),Wo(e,{skip:[e.depthPass]})]).then(()=>Rt(.7)),P=v=>new Promise(R=>setTimeout(R,v)),_=Promise.all([a.arrived,e.ruinsArrived]),ee=!1;_.then(()=>{ee=!0}),await Promise.race([Promise.all([e.ruinsArrived,Promise.race([a.arrived,P(250)])]),P(1600)]),await Ve(e,{soon:!0}),await V,Rt(1),e.shown=!0,Ce.classList.remove("is-loading"),_r(a,i);let E=ao;setTimeout(E,1500),setTimeout(()=>Ce.classList.remove("pre-ui"),7e3);let K=Promise.all([a.planted,e.ruins]);a.planted.then(()=>i.preload()),$e(e,e.scene,{depthPass:e.depthPass}),Promise.race([_,P(2500)]).then(()=>Ve(e)).then(()=>(E(),Promise.all([a.planted,P(co?0:1700)]).then(()=>Ce.classList.remove("pre-ui")),a.intro())).then(()=>kr()).then(async()=>{for(;!ee;)await Promise.race([_,P(3e3)]),await Ve(e)}).then(()=>e.farArrived).then(()=>Ve(e)).then(()=>K).then(()=>new Promise(v=>L(v,{timeout:1500}))).then(()=>e.upgradeGround(512)).then(async()=>{let v=qe();v<3e5||(await e.upgradeGround("1k"),v>=1e6&&(l||await e.upgradeGround("2k"),await a.sharpenAll()),setTimeout(()=>L(m,{timeout:2e3}),1e3))}).catch(v=>console.error("startup",v)),ye.ticker.remove(ye.updateRoot);let A=performance.now(),T=0,Q=ye.ticker.time,O=!1,y=e.renderer;e.quality={dof:!0,fx:!0,shadow:!0},e.windPhase=()=>i.windPhase,y.shadowMap.autoUpdate=!1;let F=window.matchMedia("(pointer: coarse)").matches,H=Math.min(window.devicePixelRatio,1.75),G=F?Math.min(H,1.25):.75,S=H,U=0,$=0,ne=0,ot=performance.now()+4e3;function Mt(v){if(performance.now()<ot||($+=v,U++,U<60))return;let R=ne=$/U;U=0,$=0;let B=e.quality,C=()=>{ot=performance.now()+1500};if(R>24&&B.fx){B.fx=!1,C();return}if(R>24&&B.dof){B.dof=!1,C();return}if(R>24&&B.shadow){B.shadow=!1,e.setShadowDetail(!1),C();return}if(R<13&&S===H&&!B.shadow){B.shadow=!0,e.setShadowDetail(!0),C();return}if(R<13&&S===H&&!B.dof){B.dof=!0,C();return}if(R<13&&S===H&&!B.fx){B.fx=!0,C();return}let te=R>24?Math.max(G,S-.25):R<13?Math.min(H,S+.25):S;te!==S&&(S=te,y.setPixelRatio(S),e.composer.setPixelRatio?.(S),e.resize(),C())}let Ae=null;new URLSearchParams(location.search).has("diag")&&(Ae=document.createElement("pre"),Ae.style.cssText="position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none",document.body.appendChild(Ae),setInterval(()=>{let v=e.quality;Ae.textContent=`pr ${S.toFixed(2)} (dpr ${window.devicePixelRatio}) ${y.domElement.width}x${y.domElement.height}
fx ${v.fx} dof ${v.dof} shadow ${v.shadow}
frame ${ne.toFixed(1)} ms  line ${(qe()/1024).toFixed(0)} KB/s`},500));let De=0,Se=!1,Pe=0;t.addEventListener("webglcontextlost",v=>{v.preventDefault(),Se=!0,tt()}),t.addEventListener("webglcontextrestored",()=>location.reload());function Ie(v){requestAnimationFrame(Ie);let R=Math.max(0,(v-A)/1e3),B=Math.min(R,.25);A=Math.max(v,A),Q+=R;try{if(ye.updateRoot(Q),Se||document.hidden||Ce.classList.contains("is-list"))return;T+=B,e.update(T),a.update(T,B),n?.update(T,B,{active:a.below||a.state==="moving",ndc:a.ndc}),a.below!==O&&(O=a.below,i.place(O),Ce.classList.toggle("is-below",O),O&&Ar());let C=a.below&&!n;C!==Ce.classList.contains("forge-wait")&&Ce.classList.toggle("forge-wait",C),zr(),t.style.cursor=a.state==="open"?"grab":a.state==="home"&&a.hovered>=0||a.state==="forge"&&n?.hovered>=0?"pointer":"";let te=e.shadowHold>0;te&&e.shadowHold--,y.shadowMap.needsUpdate=(De++&1)===0&&!te,e.paused||e.render(),R<.2&&Mt(R*1e3),Pe=0}catch(C){Pe++===0&&console.error(C),Pe>90&&(Se=!0,tt())}}requestAnimationFrame(Ie)}
