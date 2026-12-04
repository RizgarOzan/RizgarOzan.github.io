import{a as nr,b as w,d as sr}from"./chunk-656CFZ2B.js";import{Aa as cr,C as f,D as je,E as we,F as $t,G as Be,H as pe,J as be,K as q,L as Io,M as ft,N as Oo,O as Wo,P as qo,Q as Vo,R as Qe,S as $o,T as jo,U as jt,X as Qo,Y as Yo,Z as ht,a as xe,aa as Qt,b as Do,ba as Yt,ca as Kt,d as _o,da as Ko,e as ct,ea as Xo,f as ut,fa as Zo,g as Ue,ga as Jo,h as Ho,i as Po,j as zo,ja as Xt,k as dt,ka as er,l as Lo,la as tr,m as Uo,n as Ot,na as Ye,o as Wt,oa as Zt,p as me,pa as or,q as Bo,qa as Ae,r as qt,ra as Ke,s as Fo,sa as rr,t as j,ta as ee,u as Go,v as No,va as ar,w as Vt,x as ce,ya as ir,z as J,za as lr}from"./chunk-NE6AXTIS.js";var mt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Q=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ia=new Oo(-1,1,1,-1,0,1),Jt=class extends Be{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},na=new Jt,ie=class{constructor(e){this._mesh=new pe(na,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ia)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var De=class extends Q{constructor(e,o){super(),this.textureID=o!==void 0?o:"tDiffuse",e instanceof q?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=be.clone(e.uniforms),this.material=new q({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ie(this.material)}render(e,o,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Xe=class extends Q{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,a){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let n,l;this.inverse?(n=0,l=1):(n=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,n,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},pt=class extends Q{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var vt=class{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){let a=e.getSize(new j);this._width=a.width,this._height=a.height,o=new ce(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:me}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new De(mt),this.copyPass.material.blending=ut,this.clock=new tr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let o=this.renderer.getRenderTarget(),a=!1;for(let i=0,r=this.passes.length;i<r;i++){let n=this.passes[i];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),n.needsSwap){if(a){let l=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Xe!==void 0&&(n instanceof Xe?a=!0:n instanceof pt&&(a=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){let o=this.renderer.getSize(new j);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;let a=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(a,i),this.renderTarget2.setSize(a,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(a,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var gt=class extends Q{constructor(e,o,a=null,i=null,r=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=a,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new f}render(e,o,a){let i=e.autoClear;e.autoClear=!1;let r,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=i}};var ur={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new f(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fe=class t extends Q{constructor(e,o,a,i){super(),this.strength=o!==void 0?o:1,this.radius=a,this.threshold=i,this.resolution=e!==void 0?new j(e.x,e.y):new j(256,256),this.clearColor=new f(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new ce(r,n,{type:me}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let v=new ce(r,n,{type:me});v.texture.name="UnrealBloomPass.h"+d,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);let p=new ce(r,n,{type:me});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),n=Math.round(n/2)}let l=ur;this.highPassUniforms=be.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new q({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let u=[3,5,7,9,11];r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new j(1/r,1/n),r=Math.round(r/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;let y=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=y,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let s=mt;this.copyUniforms=be.clone(s.uniforms),this.blendMaterial=new q({uniforms:this.copyUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,blending:Ue,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new f,this.oldClearAlpha=1,this.basic=new je,this.fsQuad=new ie(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,o){let a=Math.round(e/2),i=Math.round(o/2);this.renderTargetBright.setSize(a,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(a,i),this.renderTargetsVertical[r].setSize(a,i),this.separableBlurMaterials[r].uniforms.invSize.value=new j(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2)}render(e,o,a,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=a.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[u].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=n}getSeperableBlurMaterial(e){let o=[];for(let a=0;a<e;a++)o.push(.39894*Math.exp(-.5*a*a/(e*e))/e);return new q({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new j(.5,.5)},direction:{value:new j(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new q({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Fe.BlurDirectionX=new j(1,0);Fe.BlurDirectionY=new j(0,1);var dr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xt=class extends Q{constructor(){super();let e=dr;this.uniforms=be.clone(e.uniforms),this.material=new Ko({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ie(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Go.getTransfer(this._outputColorSpace)===Fo&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ho?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===dt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fr={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};var wt=class extends Q{constructor(e,o,a){super(),this.scene=e,this.camera=o;let i=a.focus!==void 0?a.focus:1,r=a.aperture!==void 0?a.aperture:.025,n=a.maxblur!==void 0?a.maxblur:1;this.renderTargetDepth=new ce(1,1,{minFilter:Wt,magFilter:Wt,type:me}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Vo,this.materialDepth.depthPacking=Bo,this.materialDepth.blending=ut;let l=fr,u=be.clone(l.uniforms);u.tDepth.value=this.renderTargetDepth.texture,u.focus.value=i,u.aspect.value=o.aspect,u.aperture.value=r,u.maxblur.value=n,u.nearClip.value=o.near,u.farClip.value=o.far,this.materialBokeh=new q({defines:Object.assign({},l.defines),uniforms:u,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.uniforms=u,this.fsQuad=new ie(this.materialBokeh),this._oldClearColor=new f}render(e,o,a){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let i=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=a.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(i),e.autoClear=r}setSize(e,o){this.materialBokeh.uniforms.aspect.value=e/o,this.renderTargetDepth.setSize(e,o)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};var mr=new J(.3,.15,-1).normalize(),_e=mr.clone(),ro={value:0},D={zenith:new f(197903),horizon:new f(1186879),moonGlow:new f(9414896),fog:new f(1450569),haze:new f(2372447),ground:new f(.085,.09,.115),groundLight:new f(.17,.175,.21),mist:new f(6123422),disc:new f(1,.99,.95),rim:new f(8229846).multiplyScalar(.8),band:new f(0)},to={band:new f(0),zenith:new f(2765890),horizon:new f(6779261),moonGlow:new f(16764822),haze:new f(6253176),mist:new f(10331826),disc:new f(2.6,2.15,1.5),rim:new f(14268815).multiplyScalar(.5),ridgeNear:new f(5200230),ridgeFar:new f(6252917),key:new f(16770244),fill:new f(11845844),hemiSky:new f(9016744),hemiGround:new f(2565151)},sa={band:new f(13662286),zenith:new f(1711410),horizon:new f(5127248),moonGlow:new f(16752736),fog:new f(71e5),haze:new f(5523030),mist:new f(9863306),disc:new f(1.3,.85,.55),rim:new f(16751196).multiplyScalar(.9),ridgeNear:new f(3813956),ridgeFar:new f(5390415),key:new f(16751194),fill:new f(11049144),hemiSky:new f(6182e3),hemiGround:new f(1380366)};to.fog=to.horizon.clone().multiplyScalar(1.35);function bt(t,e){let o=Math.sin(t*127.1+e*311.7)*43758.5453;return o-Math.floor(o)}function la(t,e){let o=Math.floor(t),a=Math.floor(e),i=t-o,r=e-a,n=i*i*(3-2*i),l=r*r*(3-2*r),u=bt(o,a),y=bt(o+1,a),s=bt(o,a+1),d=bt(o+1,a+1);return u+(y-u)*n+(s-u)*l+(u-y-s+d)*n*l}function Ze(t,e,o=5){let a=0,i=.5,r=1;for(let n=0;n<o;n++)a+=i*la(t*r,e*r),r*=2.03,i*=.5;return a}var yt=(t,e,o)=>{let a=Math.min(Math.max((o-t)/(e-t),0),1);return a*a*(3-2*a)},Ct=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function pr(){return new q({side:_o,depthWrite:!1,fog:!1,uniforms:{uMoon:{value:_e},uDay:ro,uZenith:{value:D.zenith},uHorizon:{value:D.horizon},uGlow:{value:D.moonGlow},uDisc:{value:D.disc},uBand:{value:D.band}},vertexShader:`
      varying vec3 vDir;
      void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 uMoon, uZenith, uHorizon, uGlow, uDisc, uBand;
      uniform float uDay;
      varying vec3 vDir;
      ${Ct}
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
      }`})}function ca(t=1800){let e=new Float32Array(t*3),o=new Float32Array(t),a=new Float32Array(t);for(let n=0;n<t;n++){let l=Math.random(),u=Math.random()*.85+.1,y=l*Math.PI*2,s=u,d=Math.sqrt(1-s*s);e.set([Math.cos(y)*d*180,s*180,Math.sin(y)*d*180],n*3),o[n]=Math.pow(Math.random(),6)*2.6+.6,a[n]=Math.random()*100}let i=new Be;i.setAttribute("position",new we(e,3)),i.setAttribute("aSize",new we(o,1)),i.setAttribute("aPhase",new we(a,1));let r=new q({transparent:!0,depthWrite:!1,fog:!1,blending:Ue,uniforms:{uTime:{value:0},uPR:{value:1},uMoon:{value:_e},uDay:ro},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), vA * smoothstep(0.5, 0.0, r)); }`});return new ht(i,r)}var vr=`
  uniform vec3 uHaze; uniform float uHazeA, uHazeT;
  void applyHaze(inout vec3 col, vec3 w){
    float h = exp(-max(w.y, 0.0) * 0.42) * smoothstep(12.0, 34.0, length(w.xz - cameraPosition.xz));
    h *= 0.55 + 0.6 * fbm(w.xz * 0.045 + 2.0 + vec2(uHazeT * 0.02, uHazeT * 0.004));
    float bank = vn(vec2(w.x * 0.035 + uHazeT * 0.03, w.z * 0.16 + 4.0));
    h *= 0.7 + 0.6 * smoothstep(0.35, 0.8, bank) * exp(-max(w.y, 0.0) * 0.25);
    col = mix(col, uHaze, clamp(h * uHazeA, 0.0, 1.0));
  }
`,Tt={uHaze:{value:D.haze},uHazeA:{value:.85},uHazeT:{value:0}},ua=typeof createImageBitmap<"u"&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent);function Et(t,e,o){let a=new No;return a.userData.loaded=new Promise(i=>{let r=n=>{a.image=n,a.needsUpdate=!0,i()};ua?(a.flipY=!1,fetch(t).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>createImageBitmap(n,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(r,i)):new Zo().load(t,r,void 0,i)}),a.wrapS=a.wrapT=Ot,a.anisotropy=o,e&&(a.colorSpace=qt),a}var da=`
  vec3 groundShade(vec2 p){
    float n = fbm(vec2(p.x * 0.3 + 11.0, p.y * 0.3));
    return mix(uGShadeA, uGShadeB, smoothstep(0.35, 0.75, n) * 0.8);
  }
`,fa=`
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
`,Je={at:new J,color:new f,amount:{value:0},reach:{value:1}};function gr(t,e,o){t.onBeforeCompile=a=>{Object.assign(a.uniforms,e,Tt),o&&(a.defines={...a.defines,GROUND_IMPACT:""}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGDiff, uGNor, uGArm;
        uniform vec3 uGShadeA, uGShadeB;
        uniform float uGNs, uEarthL, uGMapIn;
        varying vec3 vGW;
        ${Ct}
        ${da}
        ${vr}
        ${fa}`).replace("#include <fog_fragment>",`gl_FragColor.rgb += crackGlow(vGW.xz);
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
        }`)},t.customProgramCacheKey=()=>o?"ground-impact":"ground"}var ha="assets/textures/brown_mud_rocks_01/",ma={uGDiff:["diff",!0],uGNor:["nor_gl",!1],uGArm:["arm",!1]},pa={256:"webp",512:"webp","1k":"jpg","2k":"jpg"};function va(t,e){return Object.fromEntries(Object.entries(ma).map(([o,[a,i]])=>[o,Et(`${ha}${a}_${t}.${pa[t]}`,i,e)]))}function ga(){let t=(e,o,a,i)=>{let r=new Qo(new Uint8Array([e,o,a,255]),1,1);return r.wrapS=r.wrapT=Ot,i&&(r.colorSpace=qt),r.needsUpdate=!0,r};return{uGDiff:{value:t(128,128,128,!0)},uGNor:{value:t(128,128,255,!1)},uGArm:{value:t(255,255,0,!1)},uGMapIn:{value:0},uGShadeA:{value:D.ground},uGShadeB:{value:D.groundLight},uGNs:{value:1.15},uEarthL:{value:(.0423+.0335+.0222)/3},uCrackAt:{value:Je.at},uCrackCol:{value:Je.color},uCrackA:Je.amount,uCrackR:Je.reach}}function xa(t){let e=new ft(240,240,240,240);e.rotateX(-Math.PI/2);let o=e.attributes.position,a=new Float32Array(o.count*3),i=new f;for(let l=0;l<o.count;l++){let u=o.getX(l),y=o.getZ(l),s=Math.hypot(u,(y+2)*1.15),d=yt(9,24,s),v=(Ze(u*.045,y*.045)-.5)*2.4*d;v+=(Ze(u*.5,y*.5)-.5)*.07,v+=yt(30,110,s)*Ze(u*.02+7,y*.02)*9,o.setY(l,v);let p=Ze(u*.3+11,y*.3);i.copy(D.ground).lerp(D.groundLight,yt(.35,.75,p)*.8),a.set([i.r,i.g,i.b],l*3)}e.setAttribute("color",new we(a,3)),e.computeVertexNormals();let r=new Xo({vertexColors:!0,roughness:1,metalness:0,side:ct});gr(r,t,!1);let n=new pe(e,r);return n.receiveShadow=!0,n}function wa(t,e){t.name!=="impact_earth"||t.userData.grounded||(t.userData.grounded=!0,t.vertexColors=!0,t.roughness=1,gr(t,e,!0),t.needsUpdate=!0)}function ba(){let t=new Qe;return[{z:-95,base:0,amp:12,f:.02,seed:5,color:1055293},{z:-150,base:4,amp:22,f:.012,seed:9,color:1253190}].reverse().forEach(o=>{let a=new Qt;a.moveTo(-320,-20);for(let r=-320;r<=320;r+=4)a.lineTo(r,o.base+Ze(r*o.f+o.seed,o.seed)*o.amp);a.lineTo(320,-20);let i=new pe(new Yt(a),new je({color:o.color,fog:!1}));i.userData.near=o.z===-95,i.position.z=o.z,t.add(i)}),t}function ya(t,e=!1){t.onBeforeCompile=o=>{Object.assign(o.uniforms,Tt),o.uniforms.uMoonW={value:_e},o.uniforms.uRim={value:D.rim},o.uniforms.uFogC={value:D.fog},o.uniforms.uRuinIn=Ge,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRW; varying vec3 vRN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vRW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRN = mat3(modelMatrix) * objectNormal; // normalized per fragment (safeNormal): a zero normal must not become NaN`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uMoonW, uRim, uFogC; uniform float uRuinIn;
        varying vec3 vRW; varying vec3 vRN;
        // normalize() of a zero vector is NaN, and one NaN pixel is spread over the
        // whole frame by the bloom blur (the field went black once the far kingdom landed)
        vec3 safeNormal(vec3 n) { float l = length(n); return l > 1e-5 ? n / l : vec3(0.0, 1.0, 0.0); }
        ${Ct}
        ${vr}`).replace("#include <fog_fragment>",`applyHaze(gl_FragColor.rgb, vRW);
        #include <fog_fragment>
        gl_FragColor.rgb = mix(uFogC, gl_FragColor.rgb, uRuinIn * uRuinIn * (3.0 - 2.0 * uRuinIn));
        ${e?`{
          float d = length(vRW - cameraPosition);
          float face = 0.5 + 0.5 * dot(safeNormal(vRN), vec3(-0.4, 0.7, 0.6) / 1.0050);
          float grain = vn(vRW.xz * 0.6 + vRW.y);
          vec3 sil = uFogC * mix(0.76 + 0.09 * face + 0.035 * grain, 0.96, smoothstep(42.0, 100.0, d));
          sil = mix(sil, uFogC, exp(-max(vRW.y, 0.0) * 0.3) * 0.55);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, sil, smoothstep(36.0, 64.0, d));
        }`:""}`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          float n = fbm(vRW.xz * 0.45 + vRW.y * 0.25);
          float up = smoothstep(0.55, 0.92, safeNormal(vRN).y);
          float moss = up * smoothstep(0.38, 0.62, n) + smoothstep(1.4, 0.0, vRW.y) * smoothstep(0.3, 0.7, n) * 0.8;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.42, 0.55, 0.4), clamp(moss, 0.0, 1.0));
          float streak = vn(vec2((vRW.x + vRW.z) * 2.7, vRW.y * 0.12));
          diffuseColor.rgb *= 0.78 + 0.3 * streak;
        }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        {
          vec3 mv = normalize(mat3(viewMatrix) * uMoonW);
          float fr = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.5);
          reflectedLight.directDiffuse += uRim * fr * smoothstep(-0.05, 0.5, dot(normal, mv));
        }`)},t.customProgramCacheKey=()=>e?"ruin-far":"ruin"}var Ge={value:1},Ea=new Set(["stone","stone_dark","stone_moss","stone_pale"]);function Ta(t,e,o,a,i){let r=new Set,n=new J,l=null,u=()=>{if(l)return l;let v="assets/textures/rock_surface/";return l=[Et(v+"diff_512.webp",!0,o),Et(v+"nor_gl_512.webp",!1,o),Et(v+"arm_512.webp",!1,o)],l},y=Zt("assets/env/ruins-near.glb",5).then(v=>d(v,!0)).catch(v=>{a(),console.error("ruins failed to load",v)}),s=y.then(()=>Zt("assets/env/ruins-far.glb",6)).then(v=>d(v,!1)).catch(v=>{i(),console.error("far ruins failed to load",v)});return Promise.all([y,s]).then(([v])=>v);async function d(v,p){let[N,I,H]=u(),z=v.scene;z.scale.setScalar(.6),z.position.z=-12,z.updateMatrixWorld(!0),z.traverse(g=>{if(!g.isMesh)return;g.receiveShadow=!0,g.geometry.computeBoundingSphere();let F=g.geometry.boundingSphere;n.copy(F.center).applyMatrix4(g.matrixWorld),g.castShadow=n.length()<26&&F.radius*g.matrixWorld.getMaxScaleOnAxis()<8;let b=g.material,U=b.name.endsWith("_flat"),C=U?b.name.slice(0,-5):b.name;if(C==="cold_glow"){b.emissiveIntensity=Math.min(b.emissiveIntensity,.12);return}r.has(b)||(r.add(b),U&&(b.flatShading=!0),Ea.has(C)&&(b.color.multiplyScalar(5.5),Object.assign(b,{map:N,normalMap:I,roughnessMap:H,aoMap:H,aoMapIntensity:.8,roughness:1}),b.normalScale.set(1.3,1.3)),ya(b,C==="stone_far"),b.needsUpdate=!0)}),await Promise.all([N,I,H].map(g=>g.userData.loaded));let oe=Ke(t,z,{shadows:["depth"],depthPass:t.depthPass,stage:()=>{z.visible=!1,z.userData.landing=!0,e.add(z)}});return(p?a:i)(),await oe,z.visible=!0,z.userData.landing=!1,!p&&t.shown&&(Ge.value=0),z}}var xr=Array.from({length:6},()=>new Vt(0,0,0,0));function hr(t,e,o,a){let i=new q({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uColor:{value:D.mist},uAlpha:{value:o},uSpeed:{value:a},uScale:{value:e},uHoles:{value:xr}},vertexShader:`
      varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`
      uniform float uTime, uAlpha, uSpeed, uScale; uniform vec3 uColor; uniform vec4 uHoles[6];
      varying vec2 vUv; varying vec3 vW;
      ${Ct}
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
      }`}),r=new pe(new ft(70,50),i);return r.rotation.x=-Math.PI/2,r.position.set(0,t,-6),r.renderOrder=2,r}function Ca(t=140){let e=new Float32Array(t*3),o=new Float32Array(t);for(let r=0;r<t;r++)e.set([(Math.random()-.5)*22,Math.random()*3.2+.2,Math.random()*-12+3],r*3),o[r]=Math.random()*100;let a=new Be;a.setAttribute("position",new we(e,3)),a.setAttribute("aSeed",new we(o,1));let i=new q({transparent:!0,depthWrite:!1,blending:Ue,uniforms:{uTime:{value:0},uPR:{value:1},uAlpha:{value:1}},vertexShader:`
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
        gl_FragColor = vec4(vec3(0.72, 0.9, 1.0), vA * pow(1.0 - r * 2.0, 2.0) * 0.85); }`});return new ht(a,i)}function Sa(t=44){let e=new Float32Array(t*3),o=new Float32Array(t);for(let r=0;r<t;r++)e.set([(Math.random()-.5)*24,Math.random()*3+.15,Math.random()*-13+4],r*3),o[r]=Math.random()*100;let a=new Be;a.setAttribute("position",new we(e,3)),a.setAttribute("aSeed",new we(o,1));let i=new q({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:0},uPR:{value:1},uColor:{value:new f}},vertexShader:`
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
        gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.15, r) * 0.7); }`});return new ht(a,i)}function Ra(t=3){let e=new Qt;e.moveTo(0,-.05),e.quadraticCurveTo(.032,-.01,0,.05),e.quadraticCurveTo(-.032,-.01,0,-.05);let o=new Yt(e,4),a=new er().copy(o);a.instanceCount=t,a.setAttribute("aSeed",new Yo(new Float32Array(Array.from({length:t},(n,l)=>l*.37+Math.random()*.2)),1));let i=new q({side:ct,uniforms:{uTime:{value:0},uWind:{value:0},uColor:{value:new f}},vertexShader:`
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
      void main(){ gl_FragColor = vec4(uColor * vShade, 1.0); }`}),r=new pe(a,i);return r.frustumCulled=!1,r}var eo="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",oo=class extends Q{constructor(){super(),this.needsSwap=!1,this.enabled=!1;let e={type:me,depthBuffer:!1};this.rtA=new ce(1,1,e),this.rtB=new ce(1,1,e),this.light=new j(.5,.5),this.aspect=1,this.mask=new q({uniforms:{tColor:{value:null},tDepth:{value:null},uLight:{value:this.light},uAspect:{value:1},uFloor:{value:new f}},vertexShader:eo,fragmentShader:`
        uniform sampler2D tColor, tDepth; uniform vec2 uLight; uniform float uAspect; uniform vec3 uFloor; varying vec2 vUv;
        void main(){
          float sky = step(0.99999, texture2D(tDepth, vUv).x);
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float near = exp(-dot(d, d) * 14.0);
          vec3 c = texture2D(tColor, vUv).rgb;
          // only what outshines the plain sky: the disc and its halo
          c = max(min(c, vec3(3.0)) - uFloor, 0.0);
          gl_FragColor = vec4(c * sky * near, 1.0);
        }`,depthTest:!1,depthWrite:!1});let o=a=>new q({uniforms:{tIn:{value:null},uLight:{value:this.light},uStep:{value:a}},vertexShader:eo,fragmentShader:`
        uniform sampler2D tIn; uniform vec2 uLight; uniform float uStep; varying vec2 vUv;
        void main(){
          vec2 dv = (uLight - vUv) * uStep;
          float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec2 uv = vUv + dv * j;
          vec3 acc = vec3(0.0); float w = 1.0, sum = 0.0;
          for (int i = 0; i < 16; i++) { acc += texture2D(tIn, uv).rgb * w; sum += w; w *= 0.93; uv += dv; }
          gl_FragColor = vec4(acc / sum, 1.0);
        }`,depthTest:!1,depthWrite:!1});this.blurA=o(.045),this.blurB=o(.012),this.add=new q({uniforms:{tIn:{value:null},uTint:{value:new f},uStrength:{value:0},uLight:{value:this.light},uAspect:this.mask.uniforms.uAspect},vertexShader:eo,fragmentShader:`
        uniform sampler2D tIn; uniform vec3 uTint; uniform float uStrength, uAspect; uniform vec2 uLight; varying vec2 vUv;
        void main(){
          vec2 d = (vUv - uLight) * vec2(uAspect, 1.0);
          float r = length(d);
          // kept off the disc itself, so the moon stays crisp and the shafts start beside it
          gl_FragColor = vec4(texture2D(tIn, vUv).rgb * uTint * uStrength * exp(-r * 1.6) * mix(0.18, 1.0, smoothstep(0.03, 0.16, r)), 1.0);
        }`,blending:Ue,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new ie(this.mask)}setSize(e,o){this.rtA.setSize(Math.max(1,e>>1),Math.max(1,o>>1)),this.rtB.setSize(Math.max(1,e>>1),Math.max(1,o>>1)),this.mask.uniforms.uAspect.value=e/Math.max(o,1)}render(e,o,a){let i=this.quad;this.mask.uniforms.tColor.value=a.texture,this.mask.uniforms.tDepth.value=a.depthTexture,i.material=this.mask,e.setRenderTarget(this.rtA),i.render(e),this.blurA.uniforms.tIn.value=this.rtA.texture,i.material=this.blurA,e.setRenderTarget(this.rtB),i.render(e),this.blurB.uniforms.tIn.value=this.rtB.texture,i.material=this.blurB,e.setRenderTarget(this.rtA),i.render(e),this.add.uniforms.tIn.value=this.rtA.texture,i.material=this.add;let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(a),i.render(e),e.autoClear=r}};function Ma(t){let e=new jt;e.add(new pe(new Kt(50,48,24),pr()));let o=(r,n,l,u,y)=>{let s=new pe(new ft(r,n),new je({color:new f(13162239).multiplyScalar(l),side:ct}));s.position.set(...u),s.lookAt(...y),e.add(s)};o(30,6,1.4,[0,18,14],[0,0,0]),o(26,7,.9,[0,3,30],[0,1.5,0]),o(4,26,2.2,[-20,6,-16],[0,2,0]),o(4,20,.7,[22,5,6],[0,2,0]);let a=new Wo(t),i=a.fromScene(e,.02,.1,100).texture;return a.dispose(),i}var ka={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new j(1,1)},uGrade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`},Aa={uniforms:{tDiffuse:{value:null},uRes:{value:new j(1,1)},uStrata:{value:new Vt(0,0,1,0)},uCamY:{value:0},uFlare:{value:new J(.5,.5,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function wr(t,{reducedMotion:e=!1}={}){let o=new $o({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=o.getContext(),i=a.getExtension("WEBGL_debug_renderer_info"),r=!!(i&&/SwiftShader|llvmpipe/i.test(a.getParameter(i.UNMASKED_RENDERER_WEBGL))),n=r?.75:Math.min(window.devicePixelRatio,1.75);o.setPixelRatio(n),o.toneMapping=dt,o.toneMappingExposure=1.05,o.shadowMap.enabled=!0,o.shadowMap.type=Do;let l=new jt;l.fog=new jo(D.fog,.022),l.environment=Ma(o),l.environmentIntensity=1.35;let u=new Io(30,1,.1,400),y=new pe(new Kt(300,64,32),pr());y.renderOrder=-2;let s=ca();s.renderOrder=-1;let d=new Qe;d.add(y,s);let v=Math.min(8,o.capabilities.getMaxAnisotropy()),p=ga(),N=0,I=new Qe,H=new Qe;H.visible=!1;let z=ba();I.add(z,xa(p)),l.add(d,I,H);let oe=hr(.14,.18,.16,.05),g=hr(.7,.1,.06,.03),F=Ca(),b=Sa(),U=Ra();I.add(oe,g,F,b,U);let C=new Xt(12374271,2.6);C.position.copy(mr).multiplyScalar(30).setY(16),C.castShadow=!0,C.shadow.mapSize.setScalar(r?1024:2048),Object.assign(C.shadow.camera,{left:-12,right:12,top:10,bottom:-6,near:1,far:70}),C.shadow.bias=-4e-4,C.shadow.normalBias=.02;let O=new Xt(10334440,1.25);O.position.set(3,4,9);let x=new Jo(2899322,329228,.5);I.add(C,O,x),l.add(C.target);let E=new vt(o);for(let m of[E.renderTarget1,E.renderTarget2])m.depthTexture=new qo(1,1);E.addPass(new gt(l,u));let P=new oo;E.addPass(P);let M=new wt(l,u,{focus:4,aperture:0,maxblur:.006});M.materialDepth.name="dof-depth",M.enabled=!1,E.addPass(M);let k=new Fe(new j(1,1),.5,.55,.88);E.addPass(k),E.addPass(new xt);let A=new De(Aa);A.enabled=!1,E.addPass(A);let V=new De(ka);E.addPass(V);function le(){let m=window.innerWidth,S=window.innerHeight;o.setSize(m,S,!1),E.setSize(m,S),k.resolution.set(m,S),u.aspect=m/S,u.updateProjectionMatrix();let W=o.getPixelRatio();V.uniforms.uRes.value.set(m*W,S*W),A.uniforms.uRes.value.set(m*W,S*W),s.material.uniforms.uPR.value=W,F.material.uniforms.uPR.value=W*(S/900),b.material.uniforms.uPR.value=W*(S/900)}le();let ge=new J,qe=new J,st=0,Re=0;function Ft(m){let S=Math.min(Math.max(m-Re,0),.1);Re=m;let W=Y.quality?.fx!==!1,ae=Y.windPhase?.()??m*.07,he=.5+.5*Math.sin(ae*Math.PI*2);st+=S*(.35+.9*he),Tt.uHazeT.value=m,b.visible=U.visible=W,b.material.uniforms.uTime.value=U.material.uniforms.uTime.value=m,b.material.uniforms.uWind.value=U.material.uniforms.uWind.value=st;let ke=0;if(W&&!X&&h>0&&(u.getWorldDirection(qe),qe.dot(_e)>.2)){ge.copy(_e).multiplyScalar(100).add(u.position).project(u);let lt=Math.max(Math.abs(ge.x),Math.abs(ge.y));ke=h*yt(1.5,.95,lt),P.light.set(ge.x*.5+.5,ge.y*.5+.5)}P.enabled=ke>.002,P.add.uniforms.uStrength.value=ke,d.position.copy(u.position),s.material.uniforms.uTime.value=m,oe.material.uniforms.uTime.value=m,g.material.uniforms.uTime.value=m,Ge.value<1&&(Ge.value=e?1:Math.min(1,Ge.value+S/3.5)),N&&p.uGMapIn.value<1&&(p.uGMapIn.value=e?1:Math.min(1,p.uGMapIn.value+S/1.2)),F.material.uniforms.uTime.value=m,V.uniforms.uTime.value=m}function Ve(m,S){M.enabled=S>.01,M.uniforms.focus.value=m,M.uniforms.aperture.value=S*.0035}let $e={zenith:D.zenith.clone(),horizon:D.horizon.clone(),moonGlow:D.moonGlow.clone(),fog:D.fog.clone(),haze:D.haze.clone(),mist:D.mist.clone(),disc:D.disc.clone(),rim:D.rim.clone(),band:D.band.clone(),ridgeNear:new f(1055293),ridgeFar:new f(1253190),key:C.color.clone(),fill:O.color.clone(),hemiSky:x.color.clone(),hemiGround:x.groundColor.clone()},Me={key:[C.intensity,4.2,3.4],keyY:[16,24,6],elev:[.15,.17,.11],fill:[O.intensity,1.3,1],hemi:[x.intensity,1.25,.8],density:[l.fog.density,.0145,.02],hazeA:[.85,.5,.8],exposure:[o.toneMappingExposure,.86,.98],bloom:[k.strength,.3,.38],env:[l.environmentIntensity,1.1,1],motes:[1,.25,.6],shafts:[.85,.5,.7]},h=0,B={night:new f(.32,.36,.46),day:new f(.42,.4,.38)},G={night:new f(.035,.032,.035),day:new f(.16,.11,.07)},$=new f(722950),Z=0,Gt=0,X=!1,ze=(m,S)=>m.copy($e[S]).lerp(to[S],Z).lerp(sa[S],Gt),re=m=>{let[S,W,ae]=Me[m],he=S+(W-S)*Z;return he+(ae-he)*Gt},oa=z.children.map(m=>[m.material,m.userData.near?"ridgeNear":"ridgeFar"]);function Co(){ro.value=Z;for(let m of["zenith","horizon","moonGlow","fog","haze","mist","disc","rim","band"])ze(D[m],m);for(let[m,S]of oa)ze(m.color,S);ze(C.color,"key"),ze(O.color,"fill"),ze(x.color,"hemiSky"),ze(x.groundColor,"hemiGround"),_e.set(.3,re("elev"),-1).normalize(),C.position.copy(_e).multiplyScalar(30).setY(re("keyY")),Tt.uHazeA.value=re("hazeA"),F.material.uniforms.uAlpha.value=re("motes"),h=re("shafts"),P.add.uniforms.uTint.value.copy(D.moonGlow).lerp(D.disc,.5),P.mask.uniforms.uFloor.value.copy(D.horizon).multiplyScalar(1.6),b.material.uniforms.uColor.value.copy(B.night).lerp(B.day,Z),U.material.uniforms.uColor.value.copy(G.night).lerp(G.day,Z),V.uniforms.uGrade.value=X?0:1,k.strength=X?Me.bloom[0]:re("bloom"),l.environmentIntensity=X?Me.env[0]:re("env"),o.toneMappingExposure=X?Me.exposure[0]:re("exposure"),C.intensity=X?0:re("key"),O.intensity=X?0:re("fill"),x.intensity=X?0:re("hemi"),l.fog.color.copy(X?$:D.fog),l.fog.density=X?.06:re("density")}function ra(m,S){Z=Math.min(1,Math.max(0,m)),Gt=S??Math.pow(Math.sin(Math.PI*Z),1.5)*.85,Co()}function Nt(m){d.visible=I.visible=!m,H.visible=m,C.shadow.autoUpdate=!m,X=m,Y.shadowHold=1,Co()}function aa(m=!1){let S=o.getRenderTarget(),W=X,ae=Y.shadowHold,he=[E.readBuffer,E.writeBuffer,M.renderTargetDepth],ke=he.map(R=>R.viewport.clone()),lt=[],Mo=[],It=new Set;l.traverse(R=>{(R.isMesh||R.isPoints||R.isSprite)&&R.frustumCulled&&(R.frustumCulled=!1,lt.push(R)),R.userData.landing&&!R.visible&&(R.visible=!0,Mo.push(R));for(let Le of[].concat(R.material||[]))Le.userData.baseOpacity!==void 0&&It.add(Le)});let ko=()=>It.forEach(R=>{R.transparent=!R.transparent,R.needsUpdate=!0}),Ao=[];l.traverse(R=>{R.isLight&&R.castShadow&&(Ao.push([R,R.shadow.autoUpdate]),R.shadow.autoUpdate=!0)});try{m!==X&&Nt(m),he.forEach(R=>R.viewport.set(0,0,64,64)),o.setRenderTarget(E.readBuffer),o.shadowMap.needsUpdate=!1,o.render(l,u),o.shadowMap.needsUpdate=!0,o.render(l,u),m||M.render(o,E.writeBuffer,E.readBuffer),A.render(o,E.writeBuffer,E.readBuffer),!m&&It.size&&(ko(),o.setRenderTarget(E.readBuffer),o.render(l,u),M.render(o,E.writeBuffer,E.readBuffer),ko())}finally{W!==X&&Nt(W),Y.shadowHold=Math.max(ae,1),Ao.forEach(([R,Le])=>{R.shadow.autoUpdate=Le}),lt.forEach(R=>{R.frustumCulled=!0}),Mo.forEach(R=>{R.visible=!1}),he.forEach((R,Le)=>R.viewport.copy(ke[Le])),o.setRenderTarget(S)}}let Y={renderer:o,scene:l,camera:u,composer:E,resize:le,update:Ft,setFocus:Ve,setUnderground:Nt,setDaylight:ra,mistHoles:xr,crack:Je,outdoor:I,underground:H,depthPass:M.materialDepth,rehearse:aa,shadowHold:1,quality:{dof:!r,fx:!r&&!e,shadow:!r},windPhase:null,render:()=>{let m=A.uniforms;A.enabled=m.uStrata.value.w>0||m.uFlare.value.z>0,E.render()},post:A.uniforms,groundImpact:m=>wa(m,p),setShadowDetail(m){let S=m?2048:1024;C.shadow.mapSize.x!==S&&(C.shadow.mapSize.set(S,S),C.shadow.map?.dispose(),C.shadow.map=null,Y.shadowHold=0)},async upgradeGround(m){let S=[0,256,512,"1k","2k"];if(!(S.indexOf(m)<=S.indexOf(N)||Y.groundBusy)){Y.groundBusy=!0;try{let W=va(m,v);if(await Promise.all(Object.values(W).map(ae=>ae.userData.loaded)),Object.values(W).some(ae=>!ae.image))return;await or(Y,Object.values(W));for(let[ae,he]of Object.entries(W)){let ke=p[ae].value;p[ae].value=he,ke.dispose()}N=m}finally{Y.groundBusy=!1}}},shown:!1,ruins:null},So,Ro;return Y.ruinsArrived=new Promise(m=>{So=m}),Y.farArrived=new Promise(m=>{Ro=m}),Y.ruins=Ta(Y,I,v,So,Ro).then(m=>(m&&Y.shown&&(Ge.value=0),m)),Y}var ye=matchMedia("(prefers-reduced-motion: reduce)"),yr=matchMedia("(hover: hover) and (pointer: fine)"),br="ABC\xC7DEFG\u011EHI\u0130KLMNO\xD6PRS\u015ETU\xDCVYZ",Rt=new Map;function et(t){if(t)Rt.get(t)?.();else for(let e of Rt.values())e()}function Mt(t,e,{stagger:o,fixed:a=!1,number:i}={}){if(!t||ye.matches)return;et(t);let r=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),n=[],l=document.createRange(),u=0;for(;r.nextNode();){let g=r.currentNode,F=g.data,b=Array.from(F,C=>/\p{L}/u.test(C)?u++:-1),U=a?b.map((C,O)=>C<0?0:(l.setStart(g,O),l.setEnd(g,O+1),l.getBoundingClientRect().width)):[];n.push({node:g,original:F,offsets:b,widths:U})}let y=t.getAttribute("aria-label");t.setAttribute("aria-label",t.textContent);let s=i?.textContent;i&&i.setAttribute("aria-label",s);for(let g of n)a&&(g.visual=Array.from(g.original,(F,b)=>{if(g.offsets[b]<0)return document.createTextNode(F);let U=document.createElement("span");return U.style.cssText=`display:inline-block;width:${g.widths[b]}px`,U.textContent=F,U}),g.marker=document.createComment(""),g.node.replaceWith(g.marker,...g.visual));let d=performance.now(),v=o??e/Math.max(u*1.5,1),p,N=!1,I=d,H=setTimeout(()=>z(),e+150),z=()=>{if(!N){N=!0,cancelAnimationFrame(p),clearTimeout(H);for(let g of n)g.visual?(g.marker.replaceWith(g.node),g.visual.forEach(F=>F.remove())):g.node.data=g.original;y===null?t.removeAttribute("aria-label"):t.setAttribute("aria-label",y),i&&(i.textContent=s,i.removeAttribute("aria-label")),Rt.delete(t)}};Rt.set(t,z);let oe=g=>{let F=g-d;if(ye.matches||F>=e||g-I>120){z();return}I=g;for(let b of n){let U=Array.from(b.original,(C,O)=>{let x=b.offsets[O];return x<0||F>=e-(u-1-x)*v?C:br[Math.floor(Math.random()*br.length)]});b.visual?b.visual.forEach((C,O)=>{C.textContent=U[O]}):b.node.data=U.join("")}i&&(i.textContent=String(Math.floor(Number(s)*F/e)).padStart(2,"0")),p=requestAnimationFrame(oe)};oe(d)}function Er(t){if(ye.matches)return;let e=[];for(let o of t.querySelectorAll(".stats b")){let a=Number(o.textContent);o.setAttribute("aria-label",String(a));let i={value:0},r=()=>{o.textContent=String(a),o.removeAttribute("aria-label")},n=xe.to(i,{value:a,duration:.9,ease:"power3.out",onUpdate:()=>{o.textContent=String(Math.round(i.value))},onComplete:r});e.push(()=>{n.kill(),r()})}return()=>e.forEach(o=>o())}var ao=null;function Tr(){let t=e=>{e.pointerType!=="mouse"||!yr.matches||ye.matches||(window.removeEventListener("pointermove",t),import("./pointer-VDBC4CLB.js").then(o=>{ao=o.start()}).catch(o=>console.warn("pointer effects skipped",o)))};window.addEventListener("pointermove",t,{passive:!0}),ye.addEventListener("change",()=>{ye.matches&&ao?.reset()})}function Cr(t,e){yr.matches&&!ye.matches&&ao?.spark(t,e)}var io=null,St=null;function no(){return ye.matches||St||(St=import("./lines-I5SBYBFS.js").then(t=>{io=t}).catch(t=>{console.warn("line reveal skipped",t)})),St}function Sr(t){return ye.matches?null:io?io.riseLines(xe,t):(no(),null)}var Da={\u00E7:"c",\u011F:"g",\u0131:"i",\u00F6:"o",\u015F:"s",\u00FC:"u",\u00E2:"a",\u00EE:"i",\u00FB:"u"},so=t=>t.replace(/İ/g,"i").replace(/I/g,"\u0131").toLowerCase().replace(/[çğıöşüâîû]/g,e=>Da[e]),se,ue,Te,kt=!1,Mr=[],ne=[],Ee=0,Ne=null,kr=0;function Ar(t){se=document.querySelector(".palette"),ue=se.querySelector("input"),Te=se.querySelector("ul"),se.addEventListener("pointerdown",e=>{e.target===se&&At()}),ue.addEventListener("input",()=>{Ee=0,Dr()}),ue.addEventListener("keydown",e=>{e.key==="ArrowDown"||e.key==="ArrowUp"?(e.preventDefault(),ne.length&&(Ee=(Ee+(e.key==="ArrowDown"?1:-1)+ne.length)%ne.length),lo()):e.key==="Enter"?(e.preventDefault(),Rr(ne[Ee])):e.key==="Escape"?(e.preventDefault(),e.stopPropagation(),At()):e.key==="Tab"&&e.preventDefault()}),Te.addEventListener("click",e=>{let o=e.target.closest("li[data-i]");o&&Rr(ne[+o.dataset.i])}),Te.addEventListener("pointermove",e=>{let o=e.target.closest("li[data-i]");o&&+o.dataset.i!==Ee&&(Ee=+o.dataset.i,lo())}),window.addEventListener("keydown",e=>{if(Ie())return;let o=e.target.closest?.('input, textarea, [contenteditable="true"]');((e.key==="k"||e.key==="K")&&(e.ctrlKey||e.metaKey)&&!e.altKey||e.key==="/"&&!o&&!e.ctrlKey&&!e.metaKey&&!e.altKey)&&(e.preventDefault(),tt(t()))}),document.querySelectorAll("[data-palette]").forEach(e=>e.addEventListener("click",()=>tt(t())))}var Ie=()=>se?.classList.contains("is-on");function tt(t,{placeholder:e}={}){clearTimeout(kr),Mr=t.map(o=>({...o,hay:so(`${o.label} ${o.group||""} ${o.keys||""}`),head:so(o.label)})),Ne=document.activeElement,kt=!!e,se.querySelector(".pal-box").classList.toggle("is-projects",kt),kt&&(ue.placeholder=e),ue.value="",Ee=0,Dr(),se.hidden=!1,se.getBoundingClientRect(),se.classList.add("is-on"),ue.focus({preventScroll:!0})}function At(){Ie()&&(se.classList.remove("is-on"),kt&&(ue.placeholder=w("Proje, sayfa, ba\u011Flant\u0131 ara")),kr=setTimeout(()=>{se.hidden=!0},160),Ne&&document.contains(Ne)&&Ne!==document.body?Ne.focus({preventScroll:!0}):ue.blur(),Ne=null)}function Dr(){let t=so(ue.value.trim()).split(/\s+/).filter(Boolean);if(ne=Mr.filter(e=>t.every(o=>e.hay.includes(o))),t.length&&(ne=[...ne.filter(e=>e.head.startsWith(t[0])),...ne.filter(e=>!e.head.startsWith(t[0]))]),Te.replaceChildren(...ne.map((e,o)=>{let a=document.createElement("li");a.id=`pal-${o}`,a.dataset.i=o,a.setAttribute("role","option"),e.small&&(a.className="is-small");let i=document.createElement("span");i.className="pal-l",i.textContent=e.label;let r=document.createElement("span");return r.className="pal-g",r.textContent=e.group||"",e.lang&&(r.lang=e.lang),a.append(i,r),a})),!ne.length){let e=document.createElement("li");e.className="pal-none",e.textContent=w("Bulunamad\u0131"),Te.append(e)}lo()}function lo(){[...Te.children].forEach(e=>e.setAttribute("aria-selected",String(+e.dataset.i===Ee)));let t=Te.querySelector(`#pal-${Ee}`);t?(ue.setAttribute("aria-activedescendant",t.id),t.scrollIntoView({block:"nearest"})):ue.removeAttribute("aria-activedescendant")}async function Rr(t){if(!t)return;let e=await t.run(t);if(e){let o=Te.querySelector(`#pal-${ne.indexOf(t)} .pal-l`);o&&typeof e=="string"&&(o.textContent=e),setTimeout(At,700)}else At()}var L=t=>document.querySelector(t),_=document.body,c={},T=null,_a=-1,He=null,Ce=null,co=null,_t=ee.filter(t=>t.slug),go="hakkimda",Ut=[go,"yazilar"],Ha="referanslar",de="demirhane",Se=t=>t?.place==="forge",zr=t=>_t.filter(e=>Se(e)===Se(ee.find(o=>o.slug===t))).map(e=>e.slug),ve=t=>ee[t]?.slug,Lr=t=>ee.findIndex(e=>e.slug===t),K=()=>location.hash.replace(/^#\/?/,""),ot=t=>String(t).padStart(2,"0");function uo(t){if(!t)return;let e=o=>{for(let a of[...o.childNodes]){if(a.nodeType===1){a.classList.contains("sc")||e(a);continue}if(a.nodeType!==3)continue;let i=a.textContent.split(/(\p{Ll}+)/u);if(i.length<2)continue;let r=document.createDocumentFragment();i.forEach((n,l)=>{if(n)if(l%2){let u=document.createElement("span");u.className="sc",u.textContent=n,r.append(u)}else r.append(n)}),a.replaceWith(r)}};e(t),t.classList.add("has-sc")}function Ur(){document.querySelectorAll(".brand-name, .entry h2, .writings b, .credits b").forEach(uo),Object.values(c.articles).forEach(t=>{let e=0;for(let o of t.children)(o.matches(".facts, .repos, .writings, .credits")?[...o.children]:[o]).forEach(i=>{i.classList.add("ln"),i.style.setProperty("--i",e++)})})}function Br(){c.buttons.forEach(t=>{let e=w(ee.find(o=>o.slug===t.dataset.slug).label);t.querySelector(".l").textContent=e,t.setAttribute("aria-label",`${t.querySelector(".n").textContent} ${e}`),t.title=e}),c.earlier.textContent=w("\xD6nceki"),c.dig.querySelector(".l").textContent=w("Demirhane"),c.dig.setAttribute("aria-label",w("Demirhane\u2019ye in"))}function Pa(){To(),et(),Ur(),Br(),Pt(L("[data-sound-toggle]")?.getAttribute("aria-pressed")==="true"),L("[data-mode-toggle]").textContent=w(_.classList.contains("is-list")?"Sahne":"Liste"),rt(),vo=!0,po=""}var fe=()=>_.classList.contains("is-list")||_.classList.contains("no-webgl"),Fr=t=>{try{return localStorage.getItem(t)==="1"}catch{return!1}},Gr=t=>{try{localStorage.setItem(t,"1")}catch{}},za=window.matchMedia("(hover: hover) and (pointer: fine)"),Ht=matchMedia("(max-width: 760px), (max-width: 900px) and (orientation: portrait)"),Nr=matchMedia("(prefers-reduced-motion: reduce)");function te(t){if(t){let e=`#/${t}`;location.hash!==e?location.hash=e:Oe()}else location.hash&&(history.pushState(null,"",location.pathname+location.search),Oe())}function Ir(){let t=L("details.sources");t&&(t.open=!0,t.querySelector("summary").focus())}function Oe(){if(K()===Ha&&(history.replaceState(null,"",location.pathname+location.search),Ir()),fe()){let a=c.articles[K()];a?a.scrollIntoView():window.scrollTo(0,0);return}if(!T)return;let t=K(),e=Lr(t);if(c.buttons.forEach(a=>a.setAttribute("aria-current",a.dataset.slug===t?"true":"false")),Ut.includes(t)){T.request(T.below||typeof T.asked=="string"?de:-1),at(t);return}if(t===de){it(),T.request(de);return}let o=ee[e];if(Se(o)){T.request(`${de}:${o.station}`);return}(e<0||T.below)&&it(),T.request(e),e>=0&&!T.isPlanted(e)&&at(t)}function Or(){Ut.includes(K())||it()}function Pt(t){let e=L("[data-sound-toggle]");e&&(e.setAttribute("aria-pressed",String(t)),e.textContent=w(t?"Ses a\xE7\u0131k":"Ses kapal\u0131"))}function _r(){te(T?.below&&!Ut.includes(K())&&K()!==de?de:null)}function Dt(t){T?.state==="home"&&T.setHover(t)}var Wr=0;function rt(){if(!T)return;let t=L(".top").getBoundingClientRect().bottom;Wr=t;let e=c.index.getBoundingClientRect().top,o=Ht.matches?window.innerHeight*.38:e;T.relayout({top:t,bottom:e,sheet:o})}function qr(){c.list=L(".index ol"),c.tag=L(".tag"),c.tagNum=L(".tag-num"),c.tagTitle=L(".tag-title"),c.panel=L(".panel"),c.index=L(".index"),c.count=L(".step-count"),c.loaderBar=L(".loader-bar");let t=L("[data-credits]");ar.forEach(s=>{let d=document.createElement("li"),v=document.createElement("b");v.textContent=s.name,v.lang="en";let p=document.createElement("a");p.href=s.url,p.rel="noopener",p.target="_blank",p.textContent=s.author;let N=document.createElement("span");N.textContent=s.license,d.append(v,N,p),t?.appendChild(d)});let e=L("details.sources");document.addEventListener("pointerdown",s=>{e?.open&&!e.contains(s.target)&&(e.open=!1)}),document.addEventListener("keydown",s=>{s.key==="Escape"&&e?.open&&(e.open=!1,e.querySelector("summary").focus())}),c.articles=Object.fromEntries([...document.querySelectorAll(".entry")].map(s=>[s.id,s])),Ur(),c.cue=L(".cue"),c.keys=L(".keys-hint"),c.announce=L("[data-announce]"),Ht.addEventListener("change",()=>{_.classList.contains("is-open")&&(c.index.inert=Ht.matches)}),c.buttons=_t.filter(s=>!Se(s)).map(s=>{let d=ee.indexOf(s),v=document.createElement("li");if(d===7){let H=document.createElement("li");H.className="earlier-divider",H.setAttribute("aria-hidden","true"),c.earlier=H,c.list.append(H)}d>=7&&(v.className="earlier-project");let p=document.createElement("button");p.type="button",p.dataset.slug=s.slug,p.style.setProperty("--c",s.accent);let N=document.createElement("span");N.className="n",N.textContent=ot(d+1);let I=document.createElement("span");return I.className="l",p.append(N,I),p.addEventListener("click",()=>te(ve(d))),p.addEventListener("mouseenter",()=>Dt(d)),p.addEventListener("focus",()=>Dt(d)),p.addEventListener("mouseleave",()=>Dt(-1)),p.addEventListener("blur",()=>Dt(-1)),v.appendChild(p),c.list.appendChild(v),p});let o=document.createElement("li");o.className="dig",o.innerHTML='<button type="button"><span class="l"></span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>',o.firstChild.addEventListener("click",()=>te(de)),c.dig=o.firstChild,Br(),c.list.appendChild(o),c.cue&&o.appendChild(c.cue),document.querySelectorAll("[data-home]").forEach(s=>s.addEventListener("click",d=>{d.preventDefault(),te(null),fe()&&window.scrollTo(0,0)})),document.querySelectorAll("[data-back]").forEach(s=>s.addEventListener("click",d=>{d.preventDefault(),_r()})),document.querySelectorAll("[data-about]").forEach(s=>s.addEventListener("click",d=>{d.preventDefault(),te(go)}));let a=s=>{let d=zr(K()),v=d.indexOf(K());v<0||te(d[(v+s+d.length)%d.length])};document.querySelectorAll("[data-step]").forEach(s=>s.addEventListener("click",()=>a(Number(s.dataset.step))));let i=null,r=0;c.panel.addEventListener("touchstart",s=>{i=s.touches[0].clientX,r=s.touches[0].clientY},{passive:!0}),c.panel.addEventListener("touchend",s=>{if(i===null||!_.classList.contains("is-open")||fe()){i=null;return}let d=s.changedTouches[0].clientX-i,v=s.changedTouches[0].clientY-r;i=null,Math.abs(d)>60&&Math.abs(d)>Math.abs(v)*1.5&&a(d<0?1:-1)},{passive:!0});let n=L("[data-mode-toggle]");n.setAttribute("aria-pressed",String(_.classList.contains("is-list"))),n.addEventListener("click",()=>{_.classList.remove("pre-intro","pre-ui");let s=!_.classList.contains("is-list");_.classList.toggle("is-list",s),n.setAttribute("aria-pressed",String(s)),n.textContent=w(s?"Sahne":"Liste"),it(),window.scrollTo(0,0),!s&&(Oe(),T&&c.articles[K()]&&at(K()))});let l=L("[data-sound-toggle]"),u=!0;try{u=localStorage.getItem("kilic-ses")!=="off"}catch{}Pt(u),l?.addEventListener("click",()=>{He&&Pt(He.toggle())}),window.addEventListener("hashchange",Oe),window.addEventListener("popstate",Oe);let y=L("[data-palette] kbd");y&&/Mac|iPhone|iPad/.test(navigator.platform)&&(y.textContent="\u2318K"),Ar(La),Tr(),window.__rzProjects=()=>{if(fe()){c.articles["turkish-rag-eval"].scrollIntoView();return}tt([...Vr(),{label:w("Listenin tamam\u0131n\u0131 a\xE7"),run:()=>{window.__rzList(),c.articles["turkish-rag-eval"].scrollIntoView()}}],{placeholder:w("Hangi proje?")})},document.addEventListener("rz:lang",Pa),n.textContent=w(_.classList.contains("is-list")?"Sahne":"Liste"),window.addEventListener("keydown",s=>{if(!T||_.classList.contains("is-list")||Ie()||s.target.closest?.("input, textarea"))return;if((s.key==="ArrowLeft"||s.key==="ArrowRight")&&Yr(),s.key==="Escape"){_r();return}if(T.below||s.key!=="ArrowRight"&&s.key!=="ArrowLeft"&&s.key!=="Enter")return;let d=s.key==="ArrowRight"?1:s.key==="ArrowLeft"?-1:0,v=_t.filter(p=>!Se(p)).map(p=>ee.indexOf(p));if(T.current>=0||Ut.includes(K())){if(!d)return;let p=v.indexOf(Lr(K()));if(p<0)return;te(ve(v[(p+d+v.length)%v.length]))}else if(d){let p=v.indexOf(T.hovered);T.setHover(p<0?d>0?v[0]:v[v.length-1]:v[(p+d+v.length)%v.length])}else T.hovered>=0&&ve(T.hovered)&&s.target===_&&te(ve(T.hovered))})}var zt=(t,e)=>c.articles[t]?.querySelector(e)?.textContent||"";function Vr(){return _t.filter(t=>!Se(t)).map((t,e)=>({label:w(t.label),group:zt(t.slug,".kicker").replace(/^\d+\s*/,`${ot(e+1)} \xB7 `),keys:`${t.keys||""} ${zt(t.slug,".lead")}`,run:()=>te(t.slug)}))}function La(){let t=n=>()=>te(n),e=_.classList.contains("is-list"),o=L("[data-sound-toggle]"),a=He?He.enabled:o?.getAttribute("aria-pressed")==="true",i=c.articles.yazilar?.querySelector(".writings a"),r=n=>()=>{window.open(n,"_blank","noopener")};return[...Vr(),{label:w("Demirhane"),group:w("Demirhane"),keys:"yer alt\u0131 \xF6rs ocak forge smithy",run:t(fe()?"gizli":de)},{label:w("\xD6rsteki i\u015F"),group:w("Demirhane"),keys:`anvil ${zt("gizli",".lead")}`,run:t("gizli")},{label:w("A\xE7\u0131k kaynak"),group:w("Demirhane"),keys:`katk\u0131 pr github open source ${zt("acik-kaynak",".lead")}`,run:t("acik-kaynak")},{label:w("Hakk\u0131mda"),group:w("Sayfa"),keys:"r\u0131zgar ozan ileti\u015Fim about contact",run:t(go)},{label:w("CV\u2019yi a\xE7"),group:"PDF",lang:"en",keys:"cv \xF6zge\xE7mi\u015F resume pdf indir download",run:()=>{L("[data-cv-link]")?.click()}},{label:w("Yaz\u0131lar"),group:w("Sayfa"),keys:"blog yaz\u0131 writing posts",run:t("yazilar")},...i?[{label:i.querySelector("b").textContent,group:w("Yaz\u0131"),keys:"bm25 rag",run:()=>{location.href=i.href}}]:[],..._.classList.contains("no-webgl")?[]:[{label:w(e?"Sahne g\xF6r\xFCn\xFCm\xFC":"Liste g\xF6r\xFCn\xFCm\xFC"),group:w("G\xF6r\xFCn\xFCm"),keys:"liste sahne d\xFCz list scene view",run:()=>{L("[data-mode-toggle]").click()}}],...He&&!fe()?[{label:w(a?"Sesi kapat":"Sesi a\xE7"),group:w("Ses"),keys:"ses m\xFCzik sound audio",run:()=>{o.click()}}]:[],{label:w("English"),group:w("Dil"),keys:"dil t\xFCrk\xE7e ingilizce language english turkish",run:()=>{sr()}},{label:w("E-postay\u0131 kopyala"),group:"rizgarozan7@gmail.com",lang:"en",keys:"mail eposta ileti\u015Fim email contact",run:async()=>{try{return await navigator.clipboard.writeText("rizgarozan7@gmail.com"),w("Kopyaland\u0131")}catch{return location.href="mailto:rizgarozan7@gmail.com",!1}}},{label:"GitHub",group:"github.com/RizgarOzan",lang:"en",keys:"kod code",run:r("https://github.com/RizgarOzan")},{label:"LinkedIn",group:"linkedin.com/in/rizgarozan",lang:"en",keys:"i\u015F work",run:r("https://www.linkedin.com/in/rizgarozan/")},{label:w("Kaynaklar"),group:"",keys:"referans lisans model at\u0131f credits license",small:!0,run:Ir}]}var fo=0;function xo(){_.classList.remove("pre-intro")}function $r(){if(xo(),_.classList.remove("pre-ui"),(window.requestIdleCallback||setTimeout)(()=>no(),{timeout:4e3}),!fe()&&!location.hash&&!Nr.matches){let t=!1;try{t=sessionStorage.getItem("rz-name-decoded")==="1",sessionStorage.setItem("rz-name-decoded","1")}catch{}t||Mt(L(".brand-name"),900,{stagger:35,fixed:!0})}Fr("rz-descended")||fe()||location.hash||!c.cue||(fo=setTimeout(()=>{T?.state!=="home"||location.hash||Ie()||(_.classList.add("show-cue"),fo=setTimeout(wo,5500))},1200))}function wo(){clearTimeout(fo),_.classList.remove("show-cue")}function jr(){wo(),Gr("rz-descended")}var Qr=0;function Ua(){!c.keys||Fr("rz-keys")||!za.matches||(Gr("rz-keys"),c.keys.classList.add("is-on"),Qr=setTimeout(Yr,4500))}function Yr(){clearTimeout(Qr),c.keys?.classList.remove("is-on")}function Bt(t){c.loaderBar.style.width=`${Math.round(t*100)}%`}function Kr(t,e){T=t,He=e,Pt(e.enabled),rt(),document.fonts.ready.then(rt),Oe()}function Xr(t){Ce=t}function bo(){let t=K();return t===de||Se(ee.find(e=>e.slug===t))}function We(){_.classList.remove("is-loading","pre-intro","pre-ui"),_.classList.add("no-webgl"),it()}function yo(t){ve(t)&&te(ve(t))}function Eo(t){!T||fe()||_.classList.contains("is-open")||Ie()||(t>0&&T.state==="home"&&!T.below?te(de):t<0&&T.state==="forge"&&K()===de&&te(null))}var Lt,ho,mo=null;function To(){Lt?.abort(),Lt=null,ho?.(),ho=null,mo?.finish(),mo=null;let t=c.panel.querySelector(".entry.is-active h2");t&&et(t)}function Ba(t,e){if(Nr.matches||!e)return;mo=Sr([...t.querySelectorAll(":scope > p:not(.kicker, .actions, .stats, .fine, .sr-only)")]),Lt=new AbortController;let{signal:o}=Lt,a=c.panel.getAnimations().find(r=>r.transitionProperty==="opacity"),i=()=>{if(o.aborted)return;let r=t.querySelector(".kicker span:first-child");Mt(e,700,{number:/^\d{2}$/.test(r?.textContent)?r:null}),t.id==="acik-kaynak"&&(ho=Er(t))};a?a.finished.then(i,()=>{}):i()}function at(t){let e=typeof t=="number"?ve(t):t;if(!e||e!==K()||fe())return;let o=ee.find(l=>l.slug===e),a=c.articles[e]?.classList.contains("is-active")!==!0||!_.classList.contains("is-open");a&&To(),_a=ee.indexOf(o),Object.entries(c.articles).forEach(([l,u])=>u.classList.toggle("is-active",l===e)),_.style.setProperty("--accent",o?.accent||"#cfd8e6");let i=zr(e),r=i.indexOf(e);c.count.textContent=r>=0&&i.length>1?`${ot(r+1)} / ${ot(i.length)}`:"",c.panel.querySelector(".panel-foot").hidden=!(r>=0&&i.length>1),c.panel.setAttribute("aria-hidden","false"),c.panel.querySelector(".panel-body").scrollTop=0,c.index.inert=Ht.matches,wo(),r>=0&&i.length>2&&Ua();let n=c.articles[e]?.querySelector("h2");n&&(n.tabIndex=-1),_.classList.contains("is-open")?n&&(c.panel.contains(document.activeElement)||document.activeElement===_)&&(n.focus({preventScroll:!0}),c.announce&&(c.announce.textContent=n.getAttribute("aria-label")||n.textContent)):(_.classList.add("is-open"),co=document.activeElement,n?.focus({preventScroll:!0})),a&&Ba(c.articles[e],n)}function it(){To();let t=_.classList.contains("is-open");_.classList.remove("is-open"),fe()?c.panel.removeAttribute("aria-hidden"):c.panel.setAttribute("aria-hidden","true"),c.index.inert=!1,t&&c.panel.contains(document.activeElement)&&co?.focus?.({preventScroll:!0}),co=null}var po="",vo=!1,Hr=0,Pr=!1;function Zr(){let t=T.state==="forge",e=T.state==="home"?T.ready(T.hovered)?T.hovered:-1:t&&Ce?Ce.hovered:-1,o=t&&Ce&&e<0?Ce.rackHovered:-1,a=e>=0?`e${e}`:o>=0?`r${o}`:"";if(a!==po){if(et(c.tagTitle),c.tag.classList.remove("is-revealing"),c.buttons.forEach(i=>i.classList.toggle("is-hot",i.dataset.slug===ve(e))),e>=0){let i=ee[e];c.tagNum.textContent=Se(i)?w("Demirhane"):ot(e+1),c.tagTitle.textContent=w(i.label),c.tagTitle.lang=c.articles[i.slug]?.querySelector("h2")?.lang||nr,uo(c.tagTitle),c.tag.style.setProperty("--accent",i.accent)}else o>=0&&(c.tagNum.textContent=w("Rafta, sahibini bekliyor"),c.tagTitle.textContent=Ce.rackName(o),c.tagTitle.lang="en",uo(c.tagTitle));e>=0&&!t&&(c.tag.getBoundingClientRect(),c.tag.classList.add("is-revealing"),vo||Mt(c.tagTitle,300)),a&&(Hr=c.tag.offsetHeight),a&&Pr&&He?.hover(),a&&(Pr=!0),c.tag.classList.toggle("is-on",!!a),c.tag.classList.toggle("is-free",o>=0),e>=0&&T.portrait&&ve(e)&&c.buttons.find(i=>i.dataset.slug===ve(e))?.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),po=a,vo=!1}if(a){let i=e>=0?(t?Ce:T).screenPos(e):Ce.rackPos(o),r=T.portrait&&!t?Math.max(i.y,Wr+Hr+8):i.y;c.tag.style.transform=`translate(${Math.round(i.x)}px, ${Math.round(r)}px) translate(-50%, -100%)`}}var Jr="kilic-ses",Ga="assets/audio/",Na={wind:1,forge:1,hover:4,pull:1,plant:1,descend:1,hammer:4},Ia={hover:.16,pull:.55,plant:.8,descend:.6,hammer:.32},Oa=.5,Wa=.06,qa=.55,ea=.07;function ta(){let t=null,e=null,o=null,a=0,i=null,r=!1,n=!0;try{n=localStorage.getItem(Jr)!=="off"}catch{}let l={},u=!1;function y(){if(t)return!0;if(!u||!n)return!1;let x=window.AudioContext||window.webkitAudioContext;return x?(t=new x,e=t.createGain(),e.gain.value=n?1:0,e.connect(t.destination),N(),z(r),p(),!0):!1}let s=!1,d=!1;function v(){s=!0,p()}function p(){if(!n||!s||!t)return;let x=new Audio().canPlayType('audio/ogg; codecs="opus"')!=="",E=M=>new Promise((k,A)=>{let V=t.decodeAudioData(M,k,A);V?.catch&&V.catch(A)}),P=(M,k)=>fetch(Ga+M+k).then(A=>{if(!A.ok)throw new Error(`${M}${k}: ${A.status}`);return A.arrayBuffer()}).then(E);for(let[M,k]of Object.entries(Na))if(!(l[M]||M==="forge"&&!d&&Ye()<3e5)){l[M]=[];for(let A=1;A<=k;A++){let V=k>1?M+A:M;(x?P(V,".ogg").catch(()=>P(V,".mp3")):P(V,".mp3")).then(le=>{l[M].push(le),M==="wind"&&I(le,o),M==="forge"&&I(le,i)}).catch(le=>console.warn("audio:",le.message))}}}function N(){o=t.createGain(),o.gain.value=0;let x=t.createGain();x.gain.value=.75;let E=t.createOscillator();E.frequency.value=ea;let P=t.createGain();P.gain.value=.25,E.connect(P).connect(x.gain),o.connect(x).connect(e),E.start(),a=t.currentTime,i=t.createGain(),i.gain.value=0,i.connect(e)}function I(x,E){let P=t.createBufferSource();P.buffer=x,P.loop=!0,P.connect(E),P.start(t.currentTime,Math.random()*x.duration)}function H(x,{gain:E=Ia[x],rate:P=1,delay:M=0}={}){let k=l[x];if(!k?.length)return;let A=t.createBufferSource();A.buffer=k[Math.floor(Math.random()*k.length)],A.playbackRate.value=P*(.96+Math.random()*.08);let V=t.createGain();V.gain.value=E*(.9+Math.random()*.2),A.connect(V).connect(e),A.start(t.currentTime+M)}function z(x){if(r=x,r&&(d=!0),r&&p(),!t)return;let E=t.currentTime;o?.gain.setTargetAtTime(x?Wa:Oa,E,.6),i?.gain.setTargetAtTime(x?qa:0,E,.6)}function oe(x){x&&(d=!0),!(!n||!y())&&(x&&p(),H("descend",{rate:x?.92:1.06}))}function g(){!t||!r||!n||H("hammer")}function F(){!n||!y()||H("hover")}function b(){!n||!y()||H("pull")}function U(){!n||!y()||H("plant")}function C(){n=!n;try{localStorage.setItem(Jr,n?"on":"off")}catch{}return y()&&(n&&(t.resume(),p()),e.gain.setTargetAtTime(n?1:0,t.currentTime,.05),n||setTimeout(()=>{n||t.suspend()},300)),n}let O=()=>{u=!0,y()&&n&&t.state==="suspended"&&t.resume()};return["pointerdown","keydown","touchstart"].forEach(x=>window.addEventListener(x,O,{once:!0,passive:!0})),document.addEventListener("visibilitychange",()=>{t&&(document.hidden?t.suspend():n&&t.resume())}),{hover:F,pull:b,plant:U,toggle:C,place:z,descend:oe,hammer:g,preload:v,get enabled(){return n},get wind(){return o},get windPhase(){return o?(t.currentTime-a)*ea:null}}}var Pe=document.body,nt=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function Va(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var $a=Pe.classList.contains("no-webgl");window.__rzStarted=!0;qr();$a||!Va()?We():ja().catch(t=>{console.error(t),We()});async function ja(){let t=document.getElementById("scene"),e=wr(t,{reducedMotion:nt}),o=parseFloat(new URLSearchParams(location.search).get("hour")),a=()=>e.setDaylight(cr(Number.isFinite(o)?o:lr().hour));a(),setInterval(a,3e4);let i=ta(),r=ir(e,{reducedMotion:nt,audio:i,onOpened:at,onClosing:Or}),n=null;new URLSearchParams(location.search).has("debug")&&(window.__site={field:r,world:e,gsap:xe,get forge(){return n}});let l=null;t.addEventListener("pointermove",h=>r.pointerMove(h.clientX,h.clientY)),t.addEventListener("pointerleave",()=>r.pointerLeave());let u=()=>r.hurry();window.addEventListener("keydown",u),t.addEventListener("pointerdown",h=>{u(),l={x:h.clientX,y:h.clientY},r.pointerDown(h.clientX)}),window.addEventListener("pointercancel",()=>{r.pointerUp(),l=null}),window.addEventListener("pointerup",h=>{if(r.pointerUp(),!l||h.target!==t){l=null;return}let B=Math.hypot(h.clientX-l.x,h.clientY-l.y);if(l=null,B>6)return;if(h.pointerType==="mouse"&&Cr(h.clientX,h.clientY),r.state==="forge"&&n){r.pointerMove(h.clientX,h.clientY);let $=n.pick(r.ndc);$>=0&&yo($);return}if(r.state!=="home")return;let G=r.pickAt(h.clientX,h.clientY);G>=0&&yo(G)});let y=0;window.addEventListener("wheel",h=>{u(),!(h.target.closest?.(".panel")||Math.abs(h.deltaY)<12||performance.now()<y)&&(y=performance.now()+900,h.deltaY>0&&p(),Eo(Math.sign(h.deltaY)))},{passive:!0});let s=null;t.addEventListener("touchstart",h=>{s=h.touches[0].clientY},{passive:!0}),t.addEventListener("touchend",h=>{if(s===null)return;let B=s-h.changedTouches[0].clientY;s=null,B>70&&p(),Math.abs(B)>70&&Eo(Math.sign(B))},{passive:!0}),window.addEventListener("resize",()=>{e.resize(),rt()});let d=navigator.connection?.saveData===!0||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,v=!1;function p(){v||(v=!0,import("./forge-F7YHVGFU.js").then(({createForge:h})=>h(e,{audio:i,reducedMotion:nt})).then(h=>{n=h,r.attachForge(h),Xr(h)}).catch(h=>console.error("forge failed to load",h)))}let N=window.requestIdleCallback||(h=>setTimeout(h,1));window.addEventListener("hashchange",()=>{bo()&&p()}),bo()&&p(),Bt(.3),e.upgradeGround(256);let I=Promise.all([Ke(e,e.scene,{shadows:["depth"],must:!0}),rr(e,{skip:[e.depthPass]})]).then(()=>Bt(.7)),H=h=>new Promise(B=>setTimeout(B,h)),z=Promise.all([r.arrived,e.ruinsArrived]),oe=!1;z.then(()=>{oe=!0}),await Promise.race([Promise.all([e.ruinsArrived,Promise.race([r.arrived,H(250)])]),H(1600)]),await Ae(e,{soon:!0}),await I,Bt(1),e.shown=!0,Pe.classList.remove("is-loading"),Kr(r,i);let g=xo;setTimeout(g,1500);let F=Promise.all([r.planted,e.ruins]);r.planted.then(()=>i.preload()),Ke(e,e.scene,{depthPass:e.depthPass}),Promise.race([z,H(2500)]).then(()=>Ae(e)).then(()=>(g(),r.intro(()=>Pe.classList.remove("pre-ui")))).then(()=>$r()).then(async()=>{let h=r.loadBackRank();for(await Ae(e,{soon:!0});!oe;)await Promise.race([z,H(3e3)]),await Ae(e);await h,await Ae(e,{batch:"field-late"})}).then(()=>e.farArrived).then(()=>Ae(e)).then(()=>F).then(()=>new Promise(h=>N(h,{timeout:1500}))).then(()=>e.upgradeGround(512)).then(async()=>{let h=Ye();h<3e5||(await e.upgradeGround("1k"),h>=1e6&&(d||await e.upgradeGround("2k"),await r.sharpenAll()),setTimeout(()=>N(p,{timeout:2e3}),1e3))}).catch(h=>{console.error("startup",h),We()}),xe.ticker.remove(xe.updateRoot);let b=performance.now(),U=0,C=xe.ticker.time,O=!1,x=e.renderer;e.windPhase=()=>i.windPhase,x.shadowMap.autoUpdate=!1;let E=window.matchMedia("(pointer: coarse)").matches,P=Math.min(window.devicePixelRatio,1.75),M=E&&e.quality.shadow?Math.min(P,1.25):.75,k=x.getPixelRatio(),A=0,V=0,le=0,ge=0,qe=performance.now()+4e3;function st(h){if(performance.now()<qe||(V+=h,A++,ge=Math.max(ge,h),A<60&&V<1200))return;let B=le=V/A;A=0,V=0;let G=e.quality,$=()=>{qe=performance.now()+1500};if(B>24&&G.fx){G.fx=!1,$();return}if(B>24&&G.dof){G.dof=!1,$();return}if(B>24&&G.shadow){G.shadow=!1,e.setShadowDetail(!1),$();return}if(B<13&&k===P&&!G.shadow){G.shadow=!0,e.setShadowDetail(!0),$();return}if(B<13&&k===P&&!G.dof){G.dof=!0,$();return}if(!nt&&B<13&&k===P&&!G.fx){G.fx=!0,$();return}let Z=B>24?Math.max(M,k-.25):B<13?Math.min(P,k+.25):k;Z!==k&&(k=Z,x.setPixelRatio(k),e.composer.setPixelRatio?.(k),e.resize(),$())}let Re=null;new URLSearchParams(location.search).has("diag")&&(Re=document.createElement("pre"),Re.style.cssText="position:fixed;left:8px;top:64px;z-index:99;margin:0;font:11px/1.4 monospace;color:#fff;background:rgba(0,0,0,.6);padding:4px 6px;pointer-events:none",document.body.appendChild(Re),setInterval(()=>{let h=e.quality;Re.textContent=`pr ${k.toFixed(2)} (dpr ${window.devicePixelRatio}) ${x.domElement.width}x${x.domElement.height}
fx ${h.fx} dof ${h.dof} shadow ${h.shadow}
frame ${le.toFixed(1)} ms  max ${ge.toFixed(1)} ms  line ${(Ye()/1024).toFixed(0)} KB/s`},500));let Ft=0,Ve=!1,$e=0;t.addEventListener("webglcontextlost",h=>{h.preventDefault(),Ve=!0,We()}),t.addEventListener("webglcontextrestored",()=>location.reload());function Me(h){requestAnimationFrame(Me);let B=Math.max(0,(h-b)/1e3),G=Math.min(B,.25);b=Math.max(h,b),C+=B;try{if(xe.updateRoot(C),Ve||document.hidden||Pe.classList.contains("is-list"))return;nt||(U+=G),e.update(U),r.update(U,G),n?.update(U,G,{active:r.below||r.state==="moving",ndc:r.ndc}),r.below!==O&&(O=r.below,i.place(O),Pe.classList.toggle("is-below",O),O&&jr());let $=r.below&&!n;$!==Pe.classList.contains("forge-wait")&&Pe.classList.toggle("forge-wait",$),Zr(),t.style.cursor=r.state==="open"?"grab":r.state==="home"&&r.hovered>=0||r.state==="forge"&&n?.hovered>=0?"pointer":"";let Z=e.shadowHold>0;Z&&e.shadowHold--,x.shadowMap.needsUpdate=(Ft++&1)===0&&!Z,e.paused||e.render(),!e.paused&&B<1&&st(B*1e3),$e=0}catch($){$e++===0&&console.error($),$e>90&&(Ve=!0,We())}}requestAnimationFrame(Me)}
