import{a as Vo,b as x,d as qo}from"./chunk-2PPE4PD7.js";import{Aa as jo,C as h,D as Oe,E as ve,F as Ht,G as He,H as he,J as ge,K as I,L as So,M as st,N as Mo,O as Ro,P as Ao,Q as ko,R as We,S as Do,T as Po,U as zt,X as _o,Y as Ho,Z as lt,a as ye,aa as Lt,b as mo,ba as Ut,ca as Bt,d as po,da as zo,e as at,ea as Lo,f as it,fa as Uo,g as _e,ga as Bo,h as vo,i as go,j as xo,ja as Ft,k as nt,ka as Fo,l as wo,la as Go,m as yo,n as kt,na as Ve,o as Dt,oa as Gt,p as fe,pa as Io,q as bo,qa as qe,r as Pt,ra as $e,s as Eo,sa as No,t as W,ta as Z,u as To,v as Co,va as Oo,w as _t,x as le,ya as Wo,z as X,za as $o}from"./chunk-PUSP3UEN.js";var ct={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var V=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Nr=new Mo(-1,1,1,-1,0,1),It=class extends He{constructor(){super(),this.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ht([0,2,0,0,2,0],2))}},Or=new It,ae=class{constructor(e){this._mesh=new he(Or,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Nr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Me=class extends V{constructor(e,o){super(),this.textureID=o!==void 0?o:"tDiffuse",e instanceof I?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ge.clone(e.uniforms),this.material=new I({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ae(this.material)}render(e,o,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var je=class extends V{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,r){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,l;this.inverse?(n=0,l=1):(n=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,n,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},ut=class extends V{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dt=class{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){let r=e.getSize(new W);this._width=r.width,this._height=r.height,o=new le(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fe}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Me(ct),this.copyPass.material.blending=it,this.clock=new Go}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let o=this.renderer.getRenderTarget(),r=!1;for(let i=0,a=this.passes.length;i<a;i++){let n=this.passes[i];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),n.needsSwap){if(r){let l=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),d.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}je!==void 0&&(n instanceof je?r=!0:n instanceof ut&&(r=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){let o=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(r,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ft=class extends V{constructor(e,o,r=null,i=null,a=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=r,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new h}render(e,o,r){let i=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=i}};var Qo={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new h(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ze=class t extends V{constructor(e,o,r,i){super(),this.strength=o!==void 0?o:1,this.radius=r,this.threshold=i,this.resolution=e!==void 0?new W(e.x,e.y):new W(256,256),this.clearColor=new h(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new le(a,n,{type:fe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let f=new le(a,n,{type:fe});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let v=new le(a,n,{type:fe});v.texture.name="UnrealBloomPass.v"+c,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),a=Math.round(a/2),n=Math.round(n/2)}let l=Qo;this.highPassUniforms=ge.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new I({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let d=[3,5,7,9,11];a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(d[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new W(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;let p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let s=ct;this.copyUniforms=ge.clone(s.uniforms),this.blendMaterial=new I({uniforms:this.copyUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,blending:_e,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new h,this.oldClearAlpha=1,this.basic=new Oe,this.fsQuad=new ae(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,o){let r=Math.round(e/2),i=Math.round(o/2);this.renderTargetBright.setSize(r,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(r,i),this.renderTargetsVertical[a].setSize(r,i),this.separableBlurMaterials[a].uniforms.invSize.value=new W(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2)}render(e,o,r,i,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this.fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[d].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[d]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[d]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[d];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=n}getSeperableBlurMaterial(e){let o=[];for(let r=0;r<e;r++)o.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new I({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new I({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ze.BlurDirectionX=new W(1,0);ze.BlurDirectionY=new W(0,1);var Yo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ht=class extends V{constructor(){super();let e=Yo;this.uniforms=ge.clone(e.uniforms),this.material=new zo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ae(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},To.getTransfer(this._outputColorSpace)===Eo&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===go?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ko={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};var mt=class extends V{constructor(e,o,r){super(),this.scene=e,this.camera=o;let i=r.focus!==void 0?r.focus:1,a=r.aperture!==void 0?r.aperture:.025,n=r.maxblur!==void 0?r.maxblur:1;this.renderTargetDepth=new le(1,1,{minFilter:Dt,magFilter:Dt,type:fe}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new ko,this.materialDepth.depthPacking=bo,this.materialDepth.blending=it;let l=Ko,d=ge.clone(l.uniforms);d.tDepth.value=this.renderTargetDepth.texture,d.focus.value=i,d.aspect.value=o.aspect,d.aperture.value=a,d.maxblur.value=n,d.nearClip.value=o.near,d.farClip.value=o.far,this.materialBokeh=new I({defines:Object.assign({},l.defines),uniforms:d,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.uniforms=d,this.fsQuad=new ae(this.materialBokeh),this._oldClearColor=new h}render(e,o,r){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let i=e.getClearAlpha(),a=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=r.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(i),e.autoClear=a}setSize(e,o){this.materialBokeh.uniforms.aspect.value=e/o,this.renderTargetDepth.setSize(e,o)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};var Zo=new X(.3,.15,-1).normalize(),Re=Zo.clone(),Vt={value:0},A={zenith:new h(197903),horizon:new h(1186879),moonGlow:new h(9414896),fog:new h(1450569),haze:new h(2372447),ground:new h(.085,.09,.115),groundLight:new h(.17,.175,.21),mist:new h(6123422),disc:new h(1,.99,.95),rim:new h(8229846).multiplyScalar(.8),band:new h(0)},Ot={band:new h(0),zenith:new h(2765890),horizon:new h(6779261),moonGlow:new h(16764822),haze:new h(6253176),mist:new h(10331826),disc:new h(2.6,2.15,1.5),rim:new h(14268815).multiplyScalar(.5),ridgeNear:new h(5200230),ridgeFar:new h(6252917),key:new h(16770244),fill:new h(11845844),hemiSky:new h(9016744),hemiGround:new h(2565151)},Wr={band:new h(13662286),zenith:new h(1711410),horizon:new h(5127248),moonGlow:new h(16752736),fog:new h(71e5),haze:new h(5523030),mist:new h(9863306),disc:new h(1.3,.85,.55),rim:new h(16751196).multiplyScalar(.9),ridgeNear:new h(3813956),ridgeFar:new h(5390415),key:new h(16751194),fill:new h(11049144),hemiSky:new h(6182e3),hemiGround:new h(1380366)};Ot.fog=Ot.horizon.clone().multiplyScalar(1.35);function pt(t,e){let o=Math.sin(t*127.1+e*311.7)*43758.5453;return o-Math.floor(o)}function Vr(t,e){let o=Math.floor(t),r=Math.floor(e),i=t-o,a=e-r,n=i*i*(3-2*i),l=a*a*(3-2*a),d=pt(o,r),p=pt(o+1,r),s=pt(o,r+1),c=pt(o+1,r+1);return d+(p-d)*n+(s-d)*l+(d-p-s+c)*n*l}function Qe(t,e,o=5){let r=0,i=.5,a=1;for(let n=0;n<o;n++)r+=i*Vr(t*a,e*a),a*=2.03,i*=.5;return r}var vt=(t,e,o)=>{let r=Math.min(Math.max((o-t)/(e-t),0),1);return r*r*(3-2*r)},wt=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function Jo(){return new I({side:po,depthWrite:!1,fog:!1,uniforms:{uMoon:{value:Re},uDay:Vt,uZenith:{value:A.zenith},uHorizon:{value:A.horizon},uGlow:{value:A.moonGlow},uDisc:{value:A.disc},uBand:{value:A.band}},vertexShader:`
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
      }`})}function qr(t=1800){let e=new Float32Array(t*3),o=new Float32Array(t),r=new Float32Array(t);for(let n=0;n<t;n++){let l=Math.random(),d=Math.random()*.85+.1,p=l*Math.PI*2,s=d,c=Math.sqrt(1-s*s);e.set([Math.cos(p)*c*180,s*180,Math.sin(p)*c*180],n*3),o[n]=Math.pow(Math.random(),6)*2.6+.6,r[n]=Math.random()*100}let i=new He;i.setAttribute("position",new ve(e,3)),i.setAttribute("aSize",new ve(o,1)),i.setAttribute("aPhase",new ve(r,1));let a=new I({transparent:!0,depthWrite:!1,fog:!1,blending:_e,uniforms:{uTime:{value:0},uPR:{value:1},uMoon:{value:Re},uDay:Vt},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), vA * smoothstep(0.5, 0.0, r)); }`});return new lt(i,a)}var er=`
  uniform vec3 uHaze; uniform float uHazeA, uHazeT;
  void applyHaze(inout vec3 col, vec3 w){
    float h = exp(-max(w.y, 0.0) * 0.42) * smoothstep(12.0, 34.0, length(w.xz - cameraPosition.xz));
    h *= 0.55 + 0.6 * fbm(w.xz * 0.045 + 2.0 + vec2(uHazeT * 0.02, uHazeT * 0.004));
    float bank = vn(vec2(w.x * 0.035 + uHazeT * 0.03, w.z * 0.16 + 4.0));
    h *= 0.7 + 0.6 * smoothstep(0.35, 0.8, bank) * exp(-max(w.y, 0.0) * 0.25);
    col = mix(col, uHaze, clamp(h * uHazeA, 0.0, 1.0));
  }
`,xt={uHaze:{value:A.haze},uHazeA:{value:.85},uHazeT:{value:0}},$r=typeof createImageBitmap<"u"&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent);function gt(t,e,o){let r=new Co;return r.userData.loaded=new Promise(i=>{let a=n=>{r.image=n,r.needsUpdate=!0,i()};$r?(r.flipY=!1,fetch(t).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>createImageBitmap(n,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(a,i)):new Uo().load(t,a,void 0,i)}),r.wrapS=r.wrapT=kt,r.anisotropy=o,e&&(r.colorSpace=Pt),r}var jr=`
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
`,Ye={at:new X,color:new h,amount:{value:0},reach:{value:1}};function tr(t,e,o){t.onBeforeCompile=r=>{Object.assign(r.uniforms,e,xt),o&&(r.defines={...r.defines,GROUND_IMPACT:""}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGDiff, uGNor, uGArm;
        uniform vec3 uGShadeA, uGShadeB;
        uniform float uGNs, uEarthL, uGMapIn;
        varying vec3 vGW;
        ${wt}
        ${jr}
        ${er}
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
        }`)},t.customProgramCacheKey=()=>o?"ground-impact":"ground"}var Yr="assets/textures/brown_mud_rocks_01/",Kr={uGDiff:["diff",!0],uGNor:["nor_gl",!1],uGArm:["arm",!1]},Xr={256:"webp",512:"webp","1k":"jpg","2k":"jpg"};function Zr(t,e){return Object.fromEntries(Object.entries(Kr).map(([o,[r,i]])=>[o,gt(`${Yr}${r}_${t}.${Xr[t]}`,i,e)]))}function Jr(){let t=(e,o,r,i)=>{let a=new _o(new Uint8Array([e,o,r,255]),1,1);return a.wrapS=a.wrapT=kt,i&&(a.colorSpace=Pt),a.needsUpdate=!0,a};return{uGDiff:{value:t(128,128,128,!0)},uGNor:{value:t(128,128,255,!1)},uGArm:{value:t(255,255,0,!1)},uGMapIn:{value:0},uGShadeA:{value:A.ground},uGShadeB:{value:A.groundLight},uGNs:{value:1.15},uEarthL:{value:(.0423+.0335+.0222)/3},uCrackAt:{value:Ye.at},uCrackCol:{value:Ye.color},uCrackA:Ye.amount,uCrackR:Ye.reach}}function ea(t){let e=new st(240,240,240,240);e.rotateX(-Math.PI/2);let o=e.attributes.position,r=new Float32Array(o.count*3),i=new h;for(let l=0;l<o.count;l++){let d=o.getX(l),p=o.getZ(l),s=Math.hypot(d,(p+2)*1.15),c=vt(9,24,s),f=(Qe(d*.045,p*.045)-.5)*2.4*c;f+=(Qe(d*.5,p*.5)-.5)*.07,f+=vt(30,110,s)*Qe(d*.02+7,p*.02)*9,o.setY(l,f);let v=Qe(d*.3+11,p*.3);i.copy(A.ground).lerp(A.groundLight,vt(.35,.75,v)*.8),r.set([i.r,i.g,i.b],l*3)}e.setAttribute("color",new ve(r,3)),e.computeVertexNormals();let a=new Lo({vertexColors:!0,roughness:1,metalness:0,side:at});tr(a,t,!1);let n=new he(e,a);return n.receiveShadow=!0,n}function ta(t,e){t.name!=="impact_earth"||t.userData.grounded||(t.userData.grounded=!0,t.vertexColors=!0,t.roughness=1,tr(t,e,!0),t.needsUpdate=!0)}function oa(){let t=new We;return[{z:-95,base:0,amp:12,f:.02,seed:5,color:1055293},{z:-150,base:4,amp:22,f:.012,seed:9,color:1253190}].reverse().forEach(o=>{let r=new Lt;r.moveTo(-320,-20);for(let a=-320;a<=320;a+=4)r.lineTo(a,o.base+Qe(a*o.f+o.seed,o.seed)*o.amp);r.lineTo(320,-20);let i=new he(new Ut(r),new Oe({color:o.color,fog:!1}));i.userData.near=o.z===-95,i.position.z=o.z,t.add(i)}),t}function ra(t,e=!1){t.onBeforeCompile=o=>{Object.assign(o.uniforms,xt),o.uniforms.uMoonW={value:Re},o.uniforms.uRim={value:A.rim},o.uniforms.uFogC={value:A.fog},o.uniforms.uRuinIn=Le,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRW; varying vec3 vRN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vRW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRN = normalize(mat3(modelMatrix) * objectNormal);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uMoonW, uRim, uFogC; uniform float uRuinIn;
        varying vec3 vRW; varying vec3 vRN;
        ${wt}
        ${er}`).replace("#include <fog_fragment>",`applyHaze(gl_FragColor.rgb, vRW);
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
        }`)},t.customProgramCacheKey=()=>e?"ruin-far":"ruin"}var Le={value:1},aa=new Set(["stone","stone_dark","stone_moss","stone_pale"]);function ia(t,e,o,r,i){let a=new Set,n=new X,l=null,d=()=>{if(l)return l;let f="assets/textures/rock_surface/";return l=[gt(f+"diff_512.webp",!0,o),gt(f+"nor_gl_512.webp",!1,o),gt(f+"arm_512.webp",!1,o)],l},p=Gt("assets/env/ruins-near.glb",5).then(f=>c(f,!0)).catch(f=>{r(),console.error("ruins failed to load",f)}),s=p.then(()=>Gt("assets/env/ruins-far.glb",6)).then(f=>c(f,!1)).catch(f=>{i(),console.error("far ruins failed to load",f)});return Promise.all([p,s]).then(([f])=>f);async function c(f,v){let[N,q,P]=d(),_=f.scene;_.scale.setScalar(.6),_.position.z=-12,_.updateMatrixWorld(!0),_.traverse(E=>{if(!E.isMesh)return;E.receiveShadow=!0,E.geometry.computeBoundingSphere();let K=E.geometry.boundingSphere;n.copy(K.center).applyMatrix4(E.matrixWorld),E.castShadow=n.length()<26&&K.radius*E.matrixWorld.getMaxScaleOnAxis()<8;let k=E.material,T=k.name.endsWith("_flat"),Q=T?k.name.slice(0,-5):k.name;if(Q==="cold_glow"){k.emissiveIntensity=Math.min(k.emissiveIntensity,.12);return}a.has(k)||(a.add(k),T&&(k.flatShading=!0),aa.has(Q)&&(k.color.multiplyScalar(5.5),Object.assign(k,{map:N,normalMap:q,roughnessMap:P,aoMap:P,aoMapIntensity:.8,roughness:1}),k.normalScale.set(1.3,1.3)),ra(k,Q==="stone_far"),k.needsUpdate=!0)}),await Promise.all([N,q,P].map(E=>E.userData.loaded));let ee=$e(t,_,{shadows:["depth"],depthPass:t.depthPass,stage:()=>{_.visible=!1,_.userData.landing=!0,e.add(_)}});return(v?r:i)(),await ee,_.visible=!0,_.userData.landing=!1,!v&&t.shown&&(Le.value=0),_}}var or=Array.from({length:6},()=>new _t(0,0,0,0));function Xo(t,e,o,r){let i=new I({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uColor:{value:A.mist},uAlpha:{value:o},uSpeed:{value:r},uScale:{value:e},uHoles:{value:or}},vertexShader:`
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
      }`}),a=new he(new st(70,50),i);return a.rotation.x=-Math.PI/2,a.position.set(0,t,-6),a.renderOrder=2,a}function na(t=140){let e=new Float32Array(t*3),o=new Float32Array(t);for(let a=0;a<t;a++)e.set([(Math.random()-.5)*22,Math.random()*3.2+.2,Math.random()*-12+3],a*3),o[a]=Math.random()*100;let r=new He;r.setAttribute("position",new ve(e,3)),r.setAttribute("aSeed",new ve(o,1));let i=new I({transparent:!0,depthWrite:!1,blending:_e,uniforms:{uTime:{value:0},uPR:{value:1},uAlpha:{value:1}},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.72, 0.9, 1.0), vA * pow(1.0 - r * 2.0, 2.0) * 0.85); }`});return new lt(r,i)}function sa(t=44){let e=new Float32Array(t*3),o=new Float32Array(t);for(let a=0;a<t;a++)e.set([(Math.random()-.5)*24,Math.random()*3+.15,Math.random()*-13+4],a*3),o[a]=Math.random()*100;let r=new He;r.setAttribute("position",new ve(e,3)),r.setAttribute("aSeed",new ve(o,1));let i=new I({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:0},uPR:{value:1},uColor:{value:new h}},vertexShader:`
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
        gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.15, r) * 0.7); }`});return new lt(r,i)}function la(t=3){let e=new Lt;e.moveTo(0,-.05),e.quadraticCurveTo(.032,-.01,0,.05),e.quadraticCurveTo(-.032,-.01,0,-.05);let o=new Ut(e,4),r=new Fo().copy(o);r.instanceCount=t,r.setAttribute("aSeed",new Ho(new Float32Array(Array.from({length:t},(n,l)=>l*.37+Math.random()*.2)),1));let i=new I({side:at,uniforms:{uTime:{value:0},uWind:{value:0},uColor:{value:new h}},vertexShader:`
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
      void main(){ gl_FragColor = vec4(uColor * vShade, 1.0); }`}),a=new he(r,i);return a.frustumCulled=!1,a}var Nt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Wt=class extends V{constructor(){super(),this.needsSwap=!1,this.enabled=!1;let e={type:fe,depthBuffer:!1};this.rtA=new le(1,1,e),this.rtB=new le(1,1,e),this.light=new W(.5,.5),this.aspect=1,this.mask=new I({uniforms:{tColor:{value:null},tDepth:{value:null},uLight:{value:this.light},uAspect:{value:1},uFloor:{value:new h}},vertexShader:Nt,fragmentShader:`
        uniform sampler2D tColor, tDepth; uniform vec2 uLight; uniform float uAspect; uniform vec3 uFloor; varying vec2 vUv;
        void main(){
          float sky = step(0.99999, texture2D(tDepth, vUv).x);
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float near = exp(-dot(d, d) * 14.0);
          vec3 c = texture2D(tColor, vUv).rgb;
          // only what outshines the plain sky: the disc and its halo
          c = max(min(c, vec3(3.0)) - uFloor, 0.0);
          gl_FragColor = vec4(c * sky * near, 1.0);
        }`,depthTest:!1,depthWrite:!1});let o=r=>new I({uniforms:{tIn:{value:null},uLight:{value:this.light},uStep:{value:r}},vertexShader:Nt,fragmentShader:`
        uniform sampler2D tIn; uniform vec2 uLight; uniform float uStep; varying vec2 vUv;
        void main(){
          vec2 dv = (uLight - vUv) * uStep;
          float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec2 uv = vUv + dv * j;
          vec3 acc = vec3(0.0); float w = 1.0, sum = 0.0;
          for (int i = 0; i < 16; i++) { acc += texture2D(tIn, uv).rgb * w; sum += w; w *= 0.93; uv += dv; }
          gl_FragColor = vec4(acc / sum, 1.0);
        }`,depthTest:!1,depthWrite:!1});this.blurA=o(.045),this.blurB=o(.012),this.add=new I({uniforms:{tIn:{value:null},uTint:{value:new h},uStrength:{value:0},uLight:{value:this.light},uAspect:this.mask.uniforms.uAspect},vertexShader:Nt,fragmentShader:`
        uniform sampler2D tIn; uniform vec3 uTint; uniform float uStrength, uAspect; uniform vec2 uLight; varying vec2 vUv;
        void main(){
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float r = length(d);
          // kept off the disc itself, so the moon stays crisp and the shafts start beside it
          gl_FragColor = vec4(texture2D(tIn, vUv).rgb * uTint * uStrength * exp(-r * 1.6) * mix(0.18, 1.0, smoothstep(0.03, 0.16, r)), 1.0);
        }`,blending:_e,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new ae(this.mask)}setSize(e,o){this.rtA.setSize(Math.max(1,e>>1),Math.max(1,o>>1)),this.rtB.setSize(Math.max(1,e>>1),Math.max(1,o>>1)),this.mask.uniforms.uAspect.value=e/Math.max(o,1)}render(e,o,r){let i=this.quad;this.mask.uniforms.tColor.value=r.texture,this.mask.uniforms.tDepth.value=r.depthTexture,i.material=this.mask,e.setRenderTarget(this.rtA),i.render(e),this.blurA.uniforms.tIn.value=this.rtA.texture,i.material=this.blurA,e.setRenderTarget(this.rtB),i.render(e),this.blurB.uniforms.tIn.value=this.rtB.texture,i.material=this.blurB,e.setRenderTarget(this.rtA),i.render(e),this.add.uniforms.tIn.value=this.rtA.texture,i.material=this.add;let a=e.autoClear;e.autoClear=!1,e.setRenderTarget(r),i.render(e),e.autoClear=a}};function ca(t){let e=new zt;e.add(new he(new Bt(50,48,24),Jo()));let o=(a,n,l,d,p)=>{let s=new he(new st(a,n),new Oe({color:new h(13162239).multiplyScalar(l),side:at}));s.position.set(...d),s.lookAt(...p),e.add(s)};o(30,6,1.4,[0,18,14],[0,0,0]),o(26,7,.9,[0,3,30],[0,1.5,0]),o(4,26,2.2,[-20,6,-16],[0,2,0]),o(4,20,.7,[22,5,6],[0,2,0]);let r=new Ro(t),i=r.fromScene(e,.02,.1,100).texture;return r.dispose(),i}var ua={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new W(1,1)},uGrade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function rr(t){let e=new Do({canvas:t,antialias:!0,powerPreference:"high-performance"}),o=Math.min(window.devicePixelRatio,1.75);e.setPixelRatio(o),e.toneMapping=nt,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=mo;let r=new zt;r.fog=new Po(A.fog,.022),r.environment=ca(e),r.environmentIntensity=1.35;let i=new So(30,1,.1,400),a=new he(new Bt(300,64,32),Jo());a.renderOrder=-2;let n=qr();n.renderOrder=-1;let l=new We;l.add(a,n);let d=Math.min(8,e.capabilities.getMaxAnisotropy()),p=Jr(),s=0,c=new We,f=new We;f.visible=!1;let v=oa();c.add(v,ea(p)),r.add(l,c,f);let N=Xo(.14,.18,.16,.05),q=Xo(.7,.1,.06,.03),P=na(),_=sa(),ee=la();c.add(N,q,P,_,ee);let E=new Ft(12374271,2.6);E.position.copy(Zo).multiplyScalar(30).setY(16),E.castShadow=!0,E.shadow.mapSize.set(2048,2048),Object.assign(E.shadow.camera,{left:-12,right:12,top:10,bottom:-6,near:1,far:70}),E.shadow.bias=-4e-4,E.shadow.normalBias=.02;let K=new Ft(10334440,1.25);K.position.set(3,4,9);let k=new Bo(2899322,329228,.5);c.add(E,K,k),r.add(E.target);let T=new dt(e);for(let m of[T.renderTarget1,T.renderTarget2])m.depthTexture=new Ao(1,1);T.addPass(new ft(r,i));let Q=new Wt;T.addPass(Q);let O=new mt(r,i,{focus:4,aperture:0,maxblur:.006});O.materialDepth.name="dof-depth",O.enabled=!1,T.addPass(O);let y=new ze(new W(1,1),.5,.55,.88);T.addPass(y),T.addPass(new ht);let B=new Me(da);B.enabled=!1,T.addPass(B);let H=new Me(ua);T.addPass(H);function F(){let m=window.innerWidth,b=window.innerHeight;e.setSize(m,b,!1),T.setSize(m,b),y.resolution.set(m,b),i.aspect=m/b,i.updateProjectionMatrix();let G=e.getPixelRatio();H.uniforms.uRes.value.set(m*G,b*G),B.uniforms.uRes.value.set(m*G,b*G),n.material.uniforms.uPR.value=G,P.material.uniforms.uPR.value=G*(b/900),_.material.uniforms.uPR.value=G*(b/900)}F();let S=new X,L=new X,$=0,se=0;function ot(m){let b=Math.min(Math.max(m-se,0),.1);se=m;let G=j.quality?.fx!==!1,re=j.windPhase?.()??m*.07,pe=.5+.5*Math.sin(re*Math.PI*2);$+=b*(.35+.9*pe),xt.uHazeT.value=m,_.visible=ee.visible=G,_.material.uniforms.uTime.value=ee.material.uniforms.uTime.value=m,_.material.uniforms.uWind.value=ee.material.uniforms.uWind.value=$;let we=0;if(G&&!C&&Se>0&&(i.getWorldDirection(L),L.dot(Re)>.2)){S.copy(Re).multiplyScalar(100).add(i.position).project(i);let Ne=Math.max(Math.abs(S.x),Math.abs(S.y));we=Se*vt(1.5,.95,Ne),Q.light.set(S.x*.5+.5,S.y*.5+.5)}Q.enabled=we>.002,Q.add.uniforms.uStrength.value=we,l.position.copy(i.position),n.material.uniforms.uTime.value=m,N.material.uniforms.uTime.value=m,q.material.uniforms.uTime.value=m,Le.value<1&&(Le.value=Math.min(1,Le.value+b/3.5)),s&&p.uGMapIn.value<1&&(p.uGMapIn.value=Math.min(1,p.uGMapIn.value+b/1.2)),P.material.uniforms.uTime.value=m,H.uniforms.uTime.value=m}function Rt(m,b){O.enabled=b>.01,O.uniforms.focus.value=m,O.uniforms.aperture.value=b*.0035}let ke={zenith:A.zenith.clone(),horizon:A.horizon.clone(),moonGlow:A.moonGlow.clone(),fog:A.fog.clone(),haze:A.haze.clone(),mist:A.mist.clone(),disc:A.disc.clone(),rim:A.rim.clone(),band:A.band.clone(),ridgeNear:new h(1055293),ridgeFar:new h(1253190),key:E.color.clone(),fill:K.color.clone(),hemiSky:k.color.clone(),hemiGround:k.groundColor.clone()},De={key:[E.intensity,4.2,3.4],keyY:[16,24,6],elev:[.15,.17,.11],fill:[K.intensity,1.3,1],hemi:[k.intensity,1.25,.8],density:[r.fog.density,.0145,.02],hazeA:[.85,.5,.8],exposure:[e.toneMappingExposure,.86,.98],bloom:[y.strength,.3,.38],env:[r.environmentIntensity,1.1,1],motes:[1,.25,.6],shafts:[.85,.5,.7]},Se=0,Pe={night:new h(.32,.36,.46),day:new h(.42,.4,.38)},Ie={night:new h(.035,.032,.035),day:new h(.16,.11,.07)},g=new h(722950),M=0,U=0,C=!1,te=(m,b)=>m.copy(ke[b]).lerp(Ot[b],M).lerp(Wr[b],U),oe=m=>{let[b,G,re]=De[m],pe=b+(G-b)*M;return pe+(re-pe)*U},Fr=v.children.map(m=>[m.material,m.userData.near?"ridgeNear":"ridgeFar"]);function lo(){Vt.value=M;for(let m of["zenith","horizon","moonGlow","fog","haze","mist","disc","rim","band"])te(A[m],m);for(let[m,b]of Fr)te(m.color,b);te(E.color,"key"),te(K.color,"fill"),te(k.color,"hemiSky"),te(k.groundColor,"hemiGround"),Re.set(.3,oe("elev"),-1).normalize(),E.position.copy(Re).multiplyScalar(30).setY(oe("keyY")),xt.uHazeA.value=oe("hazeA"),P.material.uniforms.uAlpha.value=oe("motes"),Se=oe("shafts"),Q.add.uniforms.uTint.value.copy(A.moonGlow).lerp(A.disc,.5),Q.mask.uniforms.uFloor.value.copy(A.horizon).multiplyScalar(1.6),_.material.uniforms.uColor.value.copy(Pe.night).lerp(Pe.day,M),ee.material.uniforms.uColor.value.copy(Ie.night).lerp(Ie.day,M),H.uniforms.uGrade.value=C?0:1,y.strength=C?De.bloom[0]:oe("bloom"),r.environmentIntensity=C?De.env[0]:oe("env"),e.toneMappingExposure=C?De.exposure[0]:oe("exposure"),E.intensity=C?0:oe("key"),K.intensity=C?0:oe("fill"),k.intensity=C?0:oe("hemi"),r.fog.color.copy(C?g:A.fog),r.fog.density=C?.06:oe("density")}function Gr(m,b){M=Math.min(1,Math.max(0,m)),U=b??Math.pow(Math.sin(Math.PI*M),1.5)*.85,lo()}function At(m){l.visible=c.visible=!m,f.visible=m,E.shadow.autoUpdate=!m,C=m,j.shadowHold=1,lo()}function Ir(m=!1){let b=e.getRenderTarget(),G=C,re=j.shadowHold,pe=[],we=[],Ne=new Set;r.traverse(D=>{(D.isMesh||D.isPoints||D.isSprite)&&D.frustumCulled&&(D.frustumCulled=!1,pe.push(D)),D.userData.landing&&!D.visible&&(D.visible=!0,we.push(D));for(let rt of[].concat(D.material||[]))rt.userData.baseOpacity!==void 0&&Ne.add(rt)});let fo=()=>Ne.forEach(D=>{D.transparent=!D.transparent,D.needsUpdate=!0}),ho=[];r.traverse(D=>{D.isLight&&D.castShadow&&(ho.push([D,D.shadow.autoUpdate]),D.shadow.autoUpdate=!0)});try{m!==C&&At(m),e.setRenderTarget(T.readBuffer),e.shadowMap.needsUpdate=!1,e.render(r,i),e.shadowMap.needsUpdate=!0,e.render(r,i),m||O.render(e,T.writeBuffer,T.readBuffer),B.render(e,T.writeBuffer,T.readBuffer),!m&&Ne.size&&(fo(),e.setRenderTarget(T.readBuffer),e.render(r,i),O.render(e,T.writeBuffer,T.readBuffer),fo())}finally{G!==C&&At(G),j.shadowHold=Math.max(re,1),ho.forEach(([D,rt])=>{D.shadow.autoUpdate=rt}),pe.forEach(D=>{D.frustumCulled=!0}),we.forEach(D=>{D.visible=!1}),e.setRenderTarget(b)}}let j={renderer:e,scene:r,camera:i,composer:T,resize:F,update:ot,setFocus:Rt,setUnderground:At,setDaylight:Gr,mistHoles:or,crack:Ye,outdoor:c,underground:f,depthPass:O.materialDepth,rehearse:Ir,shadowHold:1,quality:{dof:!0,fx:!0},windPhase:null,render:()=>{let m=B.uniforms;B.enabled=m.uStrata.value.w>0||m.uFlare.value.z>0,T.render()},post:B.uniforms,groundImpact:m=>ta(m,p),setShadowDetail(m){let b=m?2048:1024;E.shadow.mapSize.x!==b&&(E.shadow.mapSize.set(b,b),E.shadow.map?.dispose(),E.shadow.map=null,j.shadowHold=0)},async upgradeGround(m){let b=[0,256,512,"1k","2k"];if(!(b.indexOf(m)<=b.indexOf(s)||j.groundBusy)){j.groundBusy=!0;try{let G=Zr(m,d);if(await Promise.all(Object.values(G).map(re=>re.userData.loaded)),Object.values(G).some(re=>!re.image))return;await Io(j,Object.values(G));for(let[re,pe]of Object.entries(G)){let we=p[re].value;p[re].value=pe,we.dispose()}s=m}finally{j.groundBusy=!1}}},shown:!1,ruins:null},co,uo;return j.ruinsArrived=new Promise(m=>{co=m}),j.farArrived=new Promise(m=>{uo=m}),j.ruins=ia(j,c,d,co,uo).then(m=>(m&&j.shown&&(Le.value=0),m)),j}var Ue=matchMedia("(prefers-reduced-motion: reduce)"),ar=matchMedia("(hover: hover) and (pointer: fine)"),ir=()=>document.body.matches(".is-list, .no-webgl"),nr="ABC\xC7DEFG\u011EHI\u0130KLMNO\xD6PRS\u015ETU\xDCVYZ",qt;function Ke(){qt?.()}function $t(t){if(Ke(),!t||Ue.matches)return;let e=t.getAttribute("aria-label");t.setAttribute("aria-label",t.textContent);let o=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),r=[],i=0;for(;o.nextNode();){let p=o.currentNode,s=p.data,c=Array.from(s,f=>/\p{L}/u.test(f)?i++*18:-1);r.push({node:p,original:s,offsets:c})}let a=Math.max(i*18,1),n=performance.now(),l;qt=()=>{cancelAnimationFrame(l);for(let{node:p,original:s}of r)p.data=s;e===null?t.removeAttribute("aria-label"):t.setAttribute("aria-label",e),qt=null};let d=p=>{let s=p-n;if(Ue.matches||s>=420){Ke();return}for(let{node:c,original:f,offsets:v}of r)c.data=Array.from(f,(N,q)=>v[q]<0||v[q]<=s*a/420?N:nr[Math.floor(Math.random()*nr.length)]).join("");l=requestAnimationFrame(d)};l=requestAnimationFrame(d)}function sr(t){if(!Ue.matches)for(let e of t.querySelectorAll(".stats b")){let o=Number(e.textContent);e.setAttribute("aria-label",String(o));let r={value:0},i=()=>{e.textContent=String(o),e.removeAttribute("aria-label")};ye.to(r,{value:o,duration:.9,ease:"power3.out",onUpdate:()=>{e.textContent=String(Math.round(r.value))},onComplete:i})}}function lr(){let t=null,e=0,o,r,i=()=>{t&&(t.style.removeProperty("--shift-x"),t.style.removeProperty("--shift-y"),t.style.removeProperty("--tilt-x"),t.style.removeProperty("--tilt-y"),t.classList.remove("is-pointed"),t=null)};function a(){if(e=0,!ar.matches||Ue.matches){i();return}let n=document.elementFromPoint(o,r),l=ir()&&n?.closest(".thumb-frame, .writings a"),d=n?.closest(".btn.primary, .q-cv"),p=l||d;if(p!==t&&i(),p){t=p;let s=p.getBoundingClientRect(),c=o-(s.left+s.width/2),f=r-(s.top+s.height/2);if(l)p.style.setProperty("--tilt-x",`${-12*f/s.height}deg`),p.style.setProperty("--tilt-y",`${12*c/s.width}deg`),p.style.setProperty("--glare-x",`${o-s.left}px`),p.style.setProperty("--glare-y",`${r-s.top}px`),p.classList.add("is-pointed");else{let v=Math.min(1,60/(Math.hypot(c,f)||1))/15;p.style.setProperty("--shift-x",`${c*v}px`),p.style.setProperty("--shift-y",`${f*v}px`)}}ir()&&(document.body.style.setProperty("--mx",`${o}px`),document.body.style.setProperty("--my",`${r}px`))}window.addEventListener("pointermove",n=>{!ar.matches||Ue.matches||(o=n.clientX,r=n.clientY,e||(e=requestAnimationFrame(a)))},{passive:!0}),document.documentElement.addEventListener("pointerleave",i),Ue.addEventListener("change",i)}var fa={\u00E7:"c",\u011F:"g",\u0131:"i",\u00F6:"o",\u015F:"s",\u00FC:"u",\u00E2:"a",\u00EE:"i",\u00FB:"u"},jt=t=>t.replace(/İ/g,"i").replace(/I/g,"\u0131").toLowerCase().replace(/[çğıöşüâîû]/g,e=>fa[e]),ce,ne,be,ur,dr=[],ie=[],xe=0,Be=null,fr=0;function hr(t){ce=document.querySelector(".palette"),ne=ce.querySelector("input"),be=ce.querySelector("ul"),ce.addEventListener("pointerdown",e=>{e.target===ce&&yt()}),ne.addEventListener("input",()=>{xe=0,mr()}),ne.addEventListener("keydown",e=>{e.key==="ArrowDown"||e.key==="ArrowUp"?(e.preventDefault(),ie.length&&(xe=(xe+(e.key==="ArrowDown"?1:-1)+ie.length)%ie.length),Qt()):e.key==="Enter"?(e.preventDefault(),cr(ie[xe])):e.key==="Escape"?(e.preventDefault(),e.stopPropagation(),yt()):e.key==="Tab"&&e.preventDefault()}),be.addEventListener("click",e=>{let o=e.target.closest("li[data-i]");o&&cr(ie[+o.dataset.i])}),be.addEventListener("pointermove",e=>{let o=e.target.closest("li[data-i]");o&&+o.dataset.i!==xe&&(xe=+o.dataset.i,Qt())}),window.addEventListener("keydown",e=>{if(Fe())return;let o=e.target.closest?.('input, textarea, [contenteditable="true"]');((e.key==="k"||e.key==="K")&&(e.ctrlKey||e.metaKey)&&!e.altKey||e.key==="/"&&!o&&!e.ctrlKey&&!e.metaKey&&!e.altKey)&&(e.preventDefault(),Xe(t()))}),document.querySelectorAll("[data-palette]").forEach(e=>e.addEventListener("click",()=>Xe(t())))}var Fe=()=>ce?.classList.contains("is-on");function Xe(t,{placeholder:e}={}){clearTimeout(fr),dr=t.map(o=>({...o,hay:jt(`${o.label} ${o.group||""} ${o.keys||""}`),head:jt(o.label)})),Be=document.activeElement,ur=ne.getAttribute("placeholder"),e&&(ne.placeholder=e),ne.value="",xe=0,mr(),ce.hidden=!1,ce.getBoundingClientRect(),ce.classList.add("is-on"),ne.focus({preventScroll:!0})}function yt(){Fe()&&(ce.classList.remove("is-on"),ne.placeholder=ur,fr=setTimeout(()=>{ce.hidden=!0},160),Be&&document.contains(Be)&&Be!==document.body?Be.focus({preventScroll:!0}):ne.blur(),Be=null)}function mr(){let t=jt(ne.value.trim()).split(/\s+/).filter(Boolean);if(ie=dr.filter(e=>t.every(o=>e.hay.includes(o))),t.length&&(ie=[...ie.filter(e=>e.head.startsWith(t[0])),...ie.filter(e=>!e.head.startsWith(t[0]))]),be.replaceChildren(...ie.map((e,o)=>{let r=document.createElement("li");r.id=`pal-${o}`,r.dataset.i=o,r.setAttribute("role","option"),e.small&&(r.className="is-small");let i=document.createElement("span");i.className="pal-l",i.textContent=e.label;let a=document.createElement("span");return a.className="pal-g",a.textContent=e.group||"",e.lang&&(a.lang=e.lang),r.append(i,a),r})),!ie.length){let e=document.createElement("li");e.className="pal-none",e.textContent=x("Bulunamad\u0131"),be.append(e)}Qt()}function Qt(){[...be.children].forEach(e=>e.setAttribute("aria-selected",String(+e.dataset.i===xe)));let t=be.querySelector(`#pal-${xe}`);t?(ne.setAttribute("aria-activedescendant",t.id),t.scrollIntoView({block:"nearest"})):ne.removeAttribute("aria-activedescendant")}async function cr(t){if(!t)return;let e=await t.run(t);if(e){let o=be.querySelector(`#pal-${ie.indexOf(t)} .pal-l`);o&&typeof e=="string"&&(o.textContent=e),setTimeout(yt,700)}else yt()}var z=t=>document.querySelector(t),R=document.body,u={},w=null,ha=-1,Ae=null,Ee=null,Yt=null,Et=Z.filter(t=>t.slug),eo="hakkimda",St=[eo,"yazilar"],ma="referanslar",ue="demirhane",Te=t=>t?.place==="forge",xr=t=>Et.filter(e=>Te(e)===Te(Z.find(o=>o.slug===t))).map(e=>e.slug),me=t=>Z[t]?.slug,wr=t=>Z.findIndex(e=>e.slug===t),Y=()=>location.hash.replace(/^#\/?/,""),Ze=t=>String(t).padStart(2,"0");function Kt(t){if(!t)return;let e=o=>{for(let r of[...o.childNodes]){if(r.nodeType===1){r.classList.contains("sc")||e(r);continue}if(r.nodeType!==3)continue;let i=r.textContent.split(/(\p{Ll}+)/u);if(i.length<2)continue;let a=document.createDocumentFragment();i.forEach((n,l)=>{if(n)if(l%2){let d=document.createElement("span");d.className="sc",d.textContent=n,a.append(d)}else a.append(n)}),r.replaceWith(a)}};e(t),t.classList.add("has-sc")}function yr(){document.querySelectorAll(".brand-name, .entry h2, .writings b, .credits b").forEach(Kt),Object.values(u.articles).forEach(t=>{let e=0;for(let o of t.children)(o.matches(".facts, .repos, .writings, .credits")?[...o.children]:[o]).forEach(i=>{i.classList.add("ln"),i.style.setProperty("--i",e++)})})}function br(){u.buttons.forEach(t=>{let e=x(Z.find(o=>o.slug===t.dataset.slug).label);t.querySelector(".l").textContent=e,t.setAttribute("aria-label",`${t.querySelector(".n").textContent} ${e}`),t.title=e}),u.earlier.textContent=x("\xD6nceki"),u.dig.querySelector(".l").textContent=x("Demirhane"),u.dig.setAttribute("aria-label",x("Demirhane\u2019ye in"))}function pa(){Ke(),yr(),br(),Tt(z("[data-sound-toggle]")?.getAttribute("aria-pressed")==="true"),z("[data-mode-toggle]").textContent=x(R.classList.contains("is-list")?"Sahne":"Liste"),Jt=""}var de=()=>R.classList.contains("is-list")||R.classList.contains("no-webgl"),Er=t=>{try{return localStorage.getItem(t)==="1"}catch{return!1}},Tr=t=>{try{localStorage.setItem(t,"1")}catch{}},va=window.matchMedia("(hover: hover) and (pointer: fine)"),Xt=window.matchMedia("(min-width: 761px)");function J(t){if(t){let e=`#/${t}`;location.hash!==e?location.hash=e:Ge()}else location.hash&&(history.pushState(null,"",location.pathname+location.search),Ge())}function Cr(){let t=z("details.sources");t&&(t.open=!0,t.querySelector("summary").focus())}function Ge(){if(Y()===ma&&(history.replaceState(null,"",location.pathname+location.search),Cr()),de()){let r=u.articles[Y()];r?r.scrollIntoView():window.scrollTo(0,0);return}if(!w)return;let t=Y(),e=wr(t);if(u.buttons.forEach(r=>r.setAttribute("aria-current",r.dataset.slug===t?"true":"false")),St.includes(t)){w.request(w.below||typeof w.asked=="string"?ue:-1),Je(t);return}if(t===ue){et(),w.request(ue);return}let o=Z[e];if(Te(o)){w.request(`${ue}:${o.station}`);return}(e<0||w.below)&&et(),w.request(e),e>=0&&!w.isPlanted(e)&&Je(t)}function Sr(){St.includes(Y())||et()}function Tt(t){let e=z("[data-sound-toggle]");e&&(e.setAttribute("aria-pressed",String(t)),e.textContent=x(t?"Ses a\xE7\u0131k":"Ses kapal\u0131"))}function pr(){J(w?.below&&!St.includes(Y())&&Y()!==ue?ue:null)}function bt(t){w?.state==="home"&&w.setHover(t)}function to(){if(!w)return;let t=z(".top").getBoundingClientRect().bottom,e=u.index.getBoundingClientRect().top,o=matchMedia("(max-width: 760px)").matches?window.innerHeight*.38:e;w.relayout({top:t,bottom:e,sheet:o})}function Mr(){u.list=z(".index ol"),u.tag=z(".tag"),u.tagNum=z(".tag-num"),u.tagTitle=z(".tag-title"),u.panel=z(".panel"),u.index=z(".index"),u.count=z(".step-count"),u.loaderBar=z(".loader-bar");let t=z("[data-credits]");Oo.forEach(s=>{let c=document.createElement("li"),f=document.createElement("b");f.textContent=s.name,f.lang="en";let v=document.createElement("a");v.href=s.url,v.rel="noopener",v.target="_blank",v.textContent=s.author;let N=document.createElement("span");N.textContent=s.license,c.append(f,N,v),t?.appendChild(c)});let e=z("details.sources");document.addEventListener("pointerdown",s=>{e?.open&&!e.contains(s.target)&&(e.open=!1)}),document.addEventListener("keydown",s=>{s.key==="Escape"&&e?.open&&(e.open=!1,e.querySelector("summary").focus())}),u.articles=Object.fromEntries([...document.querySelectorAll(".entry")].map(s=>[s.id,s])),yr(),u.cue=z(".cue"),u.keys=z(".keys-hint"),u.announce=z("[data-announce]"),Xt.addEventListener("change",()=>{R.classList.contains("is-open")&&(u.index.inert=!Xt.matches)}),u.buttons=Et.filter(s=>!Te(s)).map(s=>{let c=Z.indexOf(s),f=document.createElement("li");if(c===7){let P=document.createElement("li");P.className="earlier-divider",P.setAttribute("aria-hidden","true"),u.earlier=P,u.list.append(P)}c>=7&&(f.className="earlier-project");let v=document.createElement("button");v.type="button",v.dataset.slug=s.slug,v.style.setProperty("--c",s.accent);let N=document.createElement("span");N.className="n",N.textContent=Ze(c+1);let q=document.createElement("span");return q.className="l",v.append(N,q),v.addEventListener("click",()=>J(me(c))),v.addEventListener("mouseenter",()=>bt(c)),v.addEventListener("focus",()=>bt(c)),v.addEventListener("mouseleave",()=>bt(-1)),v.addEventListener("blur",()=>bt(-1)),f.appendChild(v),u.list.appendChild(f),v});let o=document.createElement("li");o.className="dig",o.innerHTML='<button type="button"><span class="l"></span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>',o.firstChild.addEventListener("click",()=>J(ue)),u.dig=o.firstChild,br(),u.list.appendChild(o),u.cue&&o.appendChild(u.cue),document.querySelectorAll("[data-home]").forEach(s=>s.addEventListener("click",c=>{c.preventDefault(),J(null),de()&&window.scrollTo(0,0)})),document.querySelectorAll("[data-back]").forEach(s=>s.addEventListener("click",c=>{c.preventDefault(),pr()})),document.querySelectorAll("[data-about]").forEach(s=>s.addEventListener("click",c=>{c.preventDefault(),J(eo)}));let r=s=>{let c=xr(Y()),f=c.indexOf(Y());f<0||J(c[(f+s+c.length)%c.length])};document.querySelectorAll("[data-step]").forEach(s=>s.addEventListener("click",()=>r(Number(s.dataset.step))));let i=null,a=0;u.panel.addEventListener("touchstart",s=>{i=s.touches[0].clientX,a=s.touches[0].clientY},{passive:!0}),u.panel.addEventListener("touchend",s=>{if(i===null||!R.classList.contains("is-open")||de()){i=null;return}let c=s.changedTouches[0].clientX-i,f=s.changedTouches[0].clientY-a;i=null,Math.abs(c)>60&&Math.abs(c)>Math.abs(f)*1.5&&r(c<0?1:-1)},{passive:!0});let n=z("[data-mode-toggle]");n.setAttribute("aria-pressed",String(R.classList.contains("is-list"))),n.addEventListener("click",()=>{R.classList.remove("pre-intro","pre-ui");let s=!R.classList.contains("is-list");R.classList.toggle("is-list",s),n.setAttribute("aria-pressed",String(s)),n.textContent=x(s?"Sahne":"Liste"),et(),window.scrollTo(0,0),!s&&(Ge(),w&&u.articles[Y()]&&Je(Y()))});let l=z("[data-sound-toggle]"),d=!0;try{d=localStorage.getItem("kilic-ses")!=="off"}catch{}Tt(d),l?.addEventListener("click",()=>{Ae&&Tt(Ae.toggle())}),window.addEventListener("hashchange",Ge),window.addEventListener("popstate",Ge);let p=z("[data-palette] kbd");p&&/Mac|iPhone|iPad/.test(navigator.platform)&&(p.textContent="\u2318K"),hr(ga),lr(),window.__rzProjects=()=>{if(de()){u.articles["turkish-rag-eval"].scrollIntoView();return}Xe([...Rr(),{label:x("Listenin tamam\u0131n\u0131 a\xE7"),run:()=>{window.__rzList(),u.articles["turkish-rag-eval"].scrollIntoView()}}],{placeholder:x("Hangi proje?")})},document.addEventListener("rz:lang",pa),n.textContent=x(R.classList.contains("is-list")?"Sahne":"Liste"),window.addEventListener("keydown",s=>{if(!w||R.classList.contains("is-list")||Fe()||s.target.closest?.("input, textarea"))return;if((s.key==="ArrowLeft"||s.key==="ArrowRight")&&Pr(),s.key==="Escape"){pr();return}if(w.below||s.key!=="ArrowRight"&&s.key!=="ArrowLeft"&&s.key!=="Enter")return;let c=s.key==="ArrowRight"?1:s.key==="ArrowLeft"?-1:0,f=Et.filter(v=>!Te(v)).map(v=>Z.indexOf(v));if(w.current>=0||St.includes(Y())){if(!c)return;let v=f.indexOf(wr(Y()));if(v<0)return;J(me(f[(v+c+f.length)%f.length]))}else if(c){let v=f.indexOf(w.hovered);w.setHover(v<0?c>0?f[0]:f[f.length-1]:f[(v+c+f.length)%f.length])}else w.hovered>=0&&me(w.hovered)&&s.target===R&&J(me(w.hovered))})}var Ct=(t,e)=>u.articles[t]?.querySelector(e)?.textContent||"";function Rr(){return Et.filter(t=>!Te(t)).map((t,e)=>({label:x(t.label),group:Ct(t.slug,".kicker").replace(/^\d+\s*/,`${Ze(e+1)} \xB7 `),keys:`${t.keys||""} ${Ct(t.slug,".lead")}`,run:()=>J(t.slug)}))}function ga(){let t=n=>()=>J(n),e=R.classList.contains("is-list"),o=z("[data-sound-toggle]"),r=Ae?Ae.enabled:o?.getAttribute("aria-pressed")==="true",i=u.articles.yazilar?.querySelector(".writings a"),a=n=>()=>{window.open(n,"_blank","noopener")};return[...Rr(),{label:x("Demirhane"),group:x("Demirhane"),keys:"yer alt\u0131 \xF6rs ocak forge smithy",run:t(de()?"gizli":ue)},{label:x("\xD6rsteki i\u015F"),group:x("Demirhane"),keys:`anvil ${Ct("gizli",".lead")}`,run:t("gizli")},{label:x("A\xE7\u0131k kaynak"),group:x("Demirhane"),keys:`katk\u0131 pr github open source ${Ct("acik-kaynak",".lead")}`,run:t("acik-kaynak")},{label:x("Hakk\u0131mda"),group:x("Sayfa"),keys:"r\u0131zgar ozan ileti\u015Fim about contact",run:t(eo)},{label:x("CV\u2019yi a\xE7"),group:"PDF",lang:"en",keys:"cv \xF6zge\xE7mi\u015F resume pdf indir download",run:()=>{z("[data-cv-link]")?.click()}},{label:x("Yaz\u0131lar"),group:x("Sayfa"),keys:"blog yaz\u0131 writing posts",run:t("yazilar")},...i?[{label:i.querySelector("b").textContent,group:x("Yaz\u0131"),keys:"bm25 rag",run:()=>{location.href=i.href}}]:[],...R.classList.contains("no-webgl")?[]:[{label:x(e?"Sahne g\xF6r\xFCn\xFCm\xFC":"Liste g\xF6r\xFCn\xFCm\xFC"),group:x("G\xF6r\xFCn\xFCm"),keys:"liste sahne d\xFCz list scene view",run:()=>{z("[data-mode-toggle]").click()}}],...Ae&&!de()?[{label:x(r?"Sesi kapat":"Sesi a\xE7"),group:x("Ses"),keys:"ses m\xFCzik sound audio",run:()=>{o.click()}}]:[],{label:x("English"),group:x("Dil"),keys:"dil t\xFCrk\xE7e ingilizce language english turkish",run:()=>{qo()}},{label:x("E-postay\u0131 kopyala"),group:"rizgarozan7@gmail.com",lang:"en",keys:"mail eposta ileti\u015Fim email contact",run:async()=>{try{return await navigator.clipboard.writeText("rizgarozan7@gmail.com"),x("Kopyaland\u0131")}catch{return location.href="mailto:rizgarozan7@gmail.com",!1}}},{label:"GitHub",group:"github.com/RizgarOzan",lang:"en",keys:"kod code",run:a("https://github.com/RizgarOzan")},{label:"LinkedIn",group:"linkedin.com/in/rizgarozan",lang:"en",keys:"i\u015F work",run:a("https://www.linkedin.com/in/rizgarozan/")},{label:x("Kaynaklar"),group:"",keys:"referans lisans model at\u0131f credits license",small:!0,run:Cr}]}var Zt=0,vr=!1;function oo(){R.classList.remove("pre-intro"),!vr&&!de()&&!R.classList.contains("is-open")&&(vr=!0,$t(z(".brand-name")))}function Ar(){oo(),R.classList.remove("pre-ui"),!(Er("rz-descended")||de()||location.hash||!u.cue)&&(Zt=setTimeout(()=>{w?.state!=="home"||location.hash||Fe()||(R.classList.add("show-cue"),Zt=setTimeout(ro,5500))},1200))}function ro(){clearTimeout(Zt),R.classList.remove("show-cue")}function kr(){ro(),Tr("rz-descended")}var Dr=0;function xa(){!u.keys||Er("rz-keys")||!va.matches||(Tr("rz-keys"),u.keys.classList.add("is-on"),Dr=setTimeout(Pr,4500))}function Pr(){clearTimeout(Dr),u.keys?.classList.remove("is-on")}function Mt(t){u.loaderBar.style.width=`${Math.round(t*100)}%`}function _r(t,e){w=t,Ae=e,Tt(e.enabled),to(),Ge()}function Hr(t){Ee=t}function ao(){let t=Y();return t===ue||Te(Z.find(e=>e.slug===t))}function tt(){R.classList.remove("is-loading","pre-intro","pre-ui"),R.classList.add("no-webgl"),et()}function io(t){me(t)&&J(me(t))}function no(t){!w||de()||R.classList.contains("is-open")||Fe()||(t>0&&w.state==="home"&&!w.below?J(ue):t<0&&w.state==="forge"&&Y()===ue&&J(null))}function Je(t){let e=typeof t=="number"?me(t):t;if(!e||e!==Y()||de())return;let o=Z.find(l=>l.slug===e),r=u.articles[e]?.classList.contains("is-active")!==!0||!R.classList.contains("is-open");ha=Z.indexOf(o),Object.entries(u.articles).forEach(([l,d])=>d.classList.toggle("is-active",l===e)),R.style.setProperty("--accent",o?.accent||"#cfd8e6");let i=xr(e),a=i.indexOf(e);u.count.textContent=a>=0&&i.length>1?`${Ze(a+1)} / ${Ze(i.length)}`:"",u.panel.querySelector(".panel-foot").hidden=!(a>=0&&i.length>1),u.panel.setAttribute("aria-hidden","false"),u.panel.querySelector(".panel-body").scrollTop=0,u.index.inert=!Xt.matches,ro(),a>=0&&i.length>2&&xa();let n=u.articles[e]?.querySelector("h2");n&&(n.tabIndex=-1),r&&($t(n),e==="acik-kaynak"&&sr(u.articles[e])),R.classList.contains("is-open")?n&&(u.panel.contains(document.activeElement)||document.activeElement===R)&&(n.focus({preventScroll:!0}),u.announce&&(u.announce.textContent=n.getAttribute("aria-label")||n.textContent)):(R.classList.add("is-open"),Yt=document.activeElement,n?.focus({preventScroll:!0}))}function et(){Ke();let t=R.classList.contains("is-open");R.classList.remove("is-open"),de()?u.panel.removeAttribute("aria-hidden"):u.panel.setAttribute("aria-hidden","true"),u.index.inert=!1,t&&u.panel.contains(document.activeElement)&&Yt?.focus?.({preventScroll:!0}),Yt=null}var Jt="",gr=!1;function zr(){let t=w.state==="forge",e=w.state==="home"?w.ready(w.hovered)?w.hovered:-1:t&&Ee?Ee.hovered:-1,o=t&&Ee&&e<0?Ee.rackHovered:-1,r=e>=0?`e${e}`:o>=0?`r${o}`:"";if(r!==Jt){if(u.buttons.forEach(i=>i.classList.toggle("is-hot",i.dataset.slug===me(e))),e>=0){let i=Z[e];u.tagNum.textContent=Te(i)?x("Demirhane"):Ze(e+1),u.tagTitle.textContent=x(i.label),u.tagTitle.lang=u.articles[i.slug]?.querySelector("h2")?.lang||Vo,Kt(u.tagTitle),u.tag.style.setProperty("--accent",i.accent)}else o>=0&&(u.tagNum.textContent=x("Rafta, sahibini bekliyor"),u.tagTitle.textContent=Ee.rackName(o),u.tagTitle.lang="en",Kt(u.tagTitle));r&&gr&&Ae?.hover(),r&&(gr=!0),u.tag.classList.toggle("is-on",!!r),u.tag.classList.toggle("is-free",o>=0),e>=0&&w.portrait&&me(e)&&u.buttons.find(i=>i.dataset.slug===me(e))?.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),Jt=r}if(r){let i=e>=0?(t?Ee:w).screenPos(e):Ee.rackPos(o);u.tag.style.transform=`translate(${Math.round(i.x)}px, ${Math.round(i.y)}px) translate(-50%, -100%)`}}var Lr="kilic-ses",ya="assets/audio/",ba={wind:1,forge:1,hover:4,pull:1,plant:1,descend:1,hammer:4},Ea={hover:.16,pull:.55,plant:.8,descend:.6,hammer:.32},Ta=.5,Ca=.06,Sa=.55,Ur=.07;function Br(){let t=null,e=null,o=null,r=0,i=null,a=!1,n=!0;try{n=localStorage.getItem(Lr)!=="off"}catch{}let l={},d=!1;function p(){if(t)return!0;if(!d||!n)return!1;let y=window.AudioContext||window.webkitAudioContext;return y?(t=new y,e=t.createGain(),e.gain.value=n?1:0,e.connect(t.destination),N(),_(a),v(),!0):!1}let s=!1,c=!1;function f(){s=!0,v()}function v(){if(!n||!s||!t)return;let y=new Audio().canPlayType('audio/ogg; codecs="opus"')!=="",B=F=>new Promise((S,L)=>{let $=t.decodeAudioData(F,S,L);$?.catch&&$.catch(L)}),H=(F,S)=>fetch(ya+F+S).then(L=>{if(!L.ok)throw new Error(`${F}${S}: ${L.status}`);return L.arrayBuffer()}).then(B);for(let[F,S]of Object.entries(ba))if(!(l[F]||F==="forge"&&!c&&Ve()<3e5)){l[F]=[];for(let L=1;L<=S;L++){let $=S>1?F+L:F;(y?H($,".ogg").catch(()=>H($,".mp3")):H($,".mp3")).then(se=>{l[F].push(se),F==="wind"&&q(se,o),F==="forge"&&q(se,i)}).catch(se=>console.warn("audio:",se.message))}}}function N(){o=t.createGain(),o.gain.value=0;let y=t.createGain();y.gain.value=.75;let B=t.createOscillator();B.frequency.value=Ur;let H=t.createGain();H.gain.value=.25,B.connect(H).connect(y.gain),o.connect(y).connect(e),B.start(),r=t.currentTime,i=t.createGain(),i.gain.value=0,i.connect(e)}function q(y,B){let H=t.createBufferSource();H.buffer=y,H.loop=!0,H.connect(B),H.start(t.currentTime,Math.random()*y.duration)}function P(y,{gain:B=Ea[y],rate:H=1,delay:F=0}={}){let S=l[y];if(!S?.length)return;let L=t.createBufferSource();L.buffer=S[Math.floor(Math.random()*S.length)],L.playbackRate.value=H*(.96+Math.random()*.08);let $=t.createGain();$.gain.value=B*(.9+Math.random()*.2),L.connect($).connect(e),L.start(t.currentTime+F)}function _(y){if(a=y,a&&(c=!0),a&&v(),!t)return;let B=t.currentTime;o?.gain.setTargetAtTime(y?Ca:Ta,B,.6),i?.gain.setTargetAtTime(y?Sa:0,B,.6)}function ee(y){y&&(c=!0),!(!n||!p())&&(y&&v(),P("descend",{rate:y?.92:1.06}))}function E(){!t||!a||!n||P("hammer")}function K(){!n||!p()||P("hover")}function k(){!n||!p()||P("pull")}function T(){!n||!p()||P("plant")}function Q(){n=!n;try{localStorage.setItem(Lr,n?"on":"off")}catch{}return p()&&(n&&(t.resume(),v()),e.gain.setTargetAtTime(n?1:0,t.currentTime,.05),n||setTimeout(()=>{n||t.suspend()},300)),n}let O=()=>{d=!0,p()&&n&&t.state==="suspended"&&t.resume()};return["pointerdown","keydown","touchstart"].forEach(y=>window.addEventListener(y,O,{once:!0,passive:!0})),document.addEventListener("visibilitychange",()=>{t&&(document.hidden?t.suspend():n&&t.resume())}),{hover:K,pull:k,plant:T,toggle:Q,place:_,descend:ee,hammer:E,preload:f,get enabled(){return n},get wind(){return o},get windPhase(){return o?(t.currentTime-r)*Ur:null}}}var Ce=document.body,so=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function Ma(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var Ra=Ce.classList.contains("no-webgl");window.__rzStarted=!0;Mr();Ra||!Ma()?tt():Aa().catch(t=>{console.error(t),tt()});async function Aa(){let t=document.getElementById("scene"),e=rr(t),o=parseFloat(new URLSearchParams(location.search).get("hour")),r=()=>e.setDaylight(jo(Number.isFinite(o)?o:$o().hour));r(),setInterval(r,3e4);let i=Br(),a=Wo(e,{reducedMotion:so,audio:i,onOpened:Je,onClosing:Sr}),n=null;new URLSearchParams(location.search).has("debug")&&(window.__site={field:a,world:e,gsap:ye,get forge(){return n}});let l=null;t.addEventListener("pointermove",g=>a.pointerMove(g.clientX,g.clientY)),t.addEventListener("pointerleave",()=>a.pointerLeave());let d=()=>a.hurry();window.addEventListener("keydown",d),t.addEventListener("pointerdown",g=>{d(),l={x:g.clientX,y:g.clientY},a.pointerDown(g.clientX)}),window.addEventListener("pointercancel",()=>{a.pointerUp(),l=null}),window.addEventListener("pointerup",g=>{if(a.pointerUp(),!l||g.target!==t){l=null;return}let M=Math.hypot(g.clientX-l.x,g.clientY-l.y);if(l=null,M>6)return;if(a.state==="forge"&&n){a.pointerMove(g.clientX,g.clientY);let C=n.pick(a.ndc);C>=0&&io(C);return}if(a.state!=="home")return;let U=a.pickAt(g.clientX,g.clientY);U>=0&&io(U)});let p=0;window.addEventListener("wheel",g=>{d(),!(g.target.closest?.(".panel")||Math.abs(g.deltaY)<12||performance.now()<p)&&(p=performance.now()+900,g.deltaY>0&&v(),no(Math.sign(g.deltaY)))},{passive:!0});let s=null;t.addEventListener("touchstart",g=>{s=g.touches[0].clientY},{passive:!0}),t.addEventListener("touchend",g=>{if(s===null)return;let M=s-g.changedTouches[0].clientY;s=null,M>70&&v(),Math.abs(M)>70&&no(Math.sign(M))},{passive:!0}),window.addEventListener("resize",()=>{e.resize(),to()});let c=navigator.connection?.saveData===!0||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,f=!1;function v(){f||(f=!0,import("./forge-ZFN2H73R.js").then(({createForge:g})=>g(e,{audio:i,reducedMotion:so})).then(g=>{n=g,a.attachForge(g),Hr(g)}).catch(g=>console.error("forge failed to load",g)))}let N=window.requestIdleCallback||(g=>setTimeout(g,1));window.addEventListener("hashchange",()=>{ao()&&v()}),ao()&&v(),Mt(.3),e.upgradeGround(256);let q=Promise.all([$e(e,e.scene,{shadows:["depth"],must:!0}),No(e,{skip:[e.depthPass]})]).then(()=>Mt(.7)),P=g=>new Promise(M=>setTimeout(M,g)),_=Promise.all([a.arrived,e.ruinsArrived]),ee=!1;_.then(()=>{ee=!0}),await Promise.race([Promise.all([e.ruinsArrived,Promise.race([a.arrived,P(250)])]),P(1600)]),await qe(e,{soon:!0}),await q,Mt(1),e.shown=!0,Ce.classList.remove("is-loading"),_r(a,i);let E=oo;setTimeout(E,1500),setTimeout(()=>Ce.classList.remove("pre-ui"),7e3);let K=Promise.all([a.planted,e.ruins]);a.planted.then(()=>i.preload()),$e(e,e.scene,{depthPass:e.depthPass}),Promise.race([_,P(2500)]).then(()=>qe(e)).then(()=>(E(),Promise.all([a.planted,P(so?0:1700)]).then(()=>Ce.classList.remove("pre-ui")),a.intro())).then(()=>Ar()).then(async()=>{for(;!ee;)await Promise.race([_,P(3e3)]),await qe(e)}).then(()=>e.farArrived).then(()=>qe(e)).then(()=>K).then(()=>new Promise(g=>N(g,{timeout:1500}))).then(()=>e.upgradeGround(512)).then(async()=>{let g=Ve();g<3e5||(await e.upgradeGround("1k"),g>=1e6&&(c||await e.upgradeGround("2k"),await a.sharpenAll()),setTimeout(()=>N(v,{timeout:2e3}),1e3))}).catch(g=>console.error("startup",g)),ye.ticker.remove(ye.updateRoot);let k=performance.now(),T=0,Q=ye.ticker.time,O=!1,y=e.renderer;e.quality={dof:!0,fx:!0,shadow:!0},e.windPhase=()=>i.windPhase,y.shadowMap.autoUpdate=!1;let B=window.matchMedia("(pointer: coarse)").matches,H=Math.min(window.devicePixelRatio,1.75),F=B?Math.min(H,1.25):.75,S=H,L=0,$=0,se=0,ot=performance.now()+4e3;function Rt(g){if(performance.now()<ot||($+=g,L++,L<60))return;let M=se=$/L;L=0,$=0;let U=e.quality,C=()=>{ot=performance.now()+1500};if(M>24&&U.fx){U.fx=!1,C();return}if(M>24&&U.dof){U.dof=!1,C();return}if(M>24&&U.shadow){U.shadow=!1,e.setShadowDetail(!1),C();return}if(M<13&&S===H&&!U.shadow){U.shadow=!0,e.setShadowDetail(!0),C();return}if(M<13&&S===H&&!U.dof){U.dof=!0,C();return}if(M<13&&S===H&&!U.fx){U.fx=!0,C();return}let te=M>24?Math.max(F,S-.25):M<13?Math.min(H,S+.25):S;te!==S&&(S=te,y.setPixelRatio(S),e.composer.setPixelRatio?.(S),e.resize(),C())}let ke=null;new URLSearchParams(location.search).has("diag")&&(ke=document.createElement("pre"),ke.style.cssText="position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none",document.body.appendChild(ke),setInterval(()=>{let g=e.quality;ke.textContent=`pr ${S.toFixed(2)} (dpr ${window.devicePixelRatio}) ${y.domElement.width}x${y.domElement.height}
fx ${g.fx} dof ${g.dof} shadow ${g.shadow}
frame ${se.toFixed(1)} ms  line ${(Ve()/1024).toFixed(0)} KB/s`},500));let De=0,Se=!1,Pe=0;t.addEventListener("webglcontextlost",g=>{g.preventDefault(),Se=!0,tt()}),t.addEventListener("webglcontextrestored",()=>location.reload());function Ie(g){requestAnimationFrame(Ie);let M=Math.max(0,(g-k)/1e3),U=Math.min(M,.25);k=Math.max(g,k),Q+=M;try{if(ye.updateRoot(Q),Se||document.hidden||Ce.classList.contains("is-list"))return;T+=U,e.update(T),a.update(T,U),n?.update(T,U,{active:a.below||a.state==="moving",ndc:a.ndc}),a.below!==O&&(O=a.below,i.place(O),Ce.classList.toggle("is-below",O),O&&kr());let C=a.below&&!n;C!==Ce.classList.contains("forge-wait")&&Ce.classList.toggle("forge-wait",C),zr(),t.style.cursor=a.state==="open"?"grab":a.state==="home"&&a.hovered>=0||a.state==="forge"&&n?.hovered>=0?"pointer":"";let te=e.shadowHold>0;te&&e.shadowHold--,y.shadowMap.needsUpdate=(De++&1)===0&&!te,e.paused||e.render(),M<.2&&Rt(M*1e3),Pe=0}catch(C){Pe++===0&&console.error(C),Pe>90&&(Se=!0,tt())}}requestAnimationFrame(Ie)}
