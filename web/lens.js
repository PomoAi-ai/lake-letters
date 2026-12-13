import { silkLayer } from './hair.js'
import { bayMist, mistShader } from './mist.js'
import { DepthTexture, ShaderMaterial, SRGBColorSpace, Vector2, WebGLRenderTarget } from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js'

// Depth-aware brush edges and defocus after the scene pass.
const print = /* glsl */ `
varying vec2 st;
#if !PARALLEL
${mistShader}
uniform bool separateSilk;
uniform sampler2D silkTint,silkDistance;
#endif
uniform sampler2D page, zBuffer;
uniform float focus, zNear, zFar, aperture, ink, lensScale, radiusMetres;
float distanceAt(vec2 p) {
  float z=texture2D(zBuffer,p).x;
  #if PARALLEL
    return mix(zNear,zFar,z);
  #else
    return zNear*zFar/(zFar-z*(zFar-zNear));
  #endif
}
float pixelSize(float z) {
  #if PARALLEL
    return 1./lensScale;
  #else
    return z/lensScale;
  #endif
}
// Opposing depth samples cancel the tilt of unoccluded surfaces. The
// kernel is in scene units, giving consistent contact when the lens moves.
float occlusion(vec2 pixel,float z) {
  float range=radiusMetres;
  float extent=clamp(range/pixelSize(z),3.,51.);
  vec2 d=vec2(.717,.697);
  float total=0.;
  for(int i=0;i<AO_TAPS;i++) {
    float u=(float(i)+.414)/float(AO_TAPS);
    float scan=.037+.963*u*u;
    vec2 delta=pixel*d*extent*scan;
    vec2 dz=z-vec2(distanceAt(st+delta),distanceAt(st-delta));
    float m=pixelSize(z)*extent*scan;
    vec2 ratio=dz*inversesqrt(dz*dz+vec2(m*m));
    vec2 fade=1.-smoothstep(vec2(.3),vec2(2.6),abs(dz)/range);
    float cavity=dot(ratio,fade);
    total+=clamp(cavity-.098,0.,1.36);
    d=mat2(-.73737,.67549,-.67549,-.73737)*d;
  }
  return min(.83,total/float(AO_TAPS));
}
void main(){
  vec2 pixel = 1./vec2(textureSize(page,0));
  vec4 sampleInk = texture2D(page,st);
  vec3 original = sampleInk.rgb;
  float portrait=1.-smoothstep(.22,.91,sampleInk.a);
  float z = distanceAt(st);
  #if !PARALLEL
    vec3 fibre=vec3(0.);
    float cover=0.,fibreZ=0.;
    if(separateSilk){
      vec4 silk=texture2D(silkTint,st);
      if(silk.a>0.){
        float mean=texture2D(silkDistance,st).r/silk.a;
        fibreZ=min(z,focus*mean/max(.001,1.-mean));
        fibre=silk.rgb/silk.a;
        // Thin strands resting on a solid lock share its ink and focus.
        // A free end in front of the lake cuts the ray at its own depth.
        cover=silk.a*smoothstep(.12,.61,z-fibreZ);
        original=mix(original,fibre,(silk.a-cover)/max(.001,1.-cover));
      }
    }
  #endif
  float depth = abs(1.-focus/z);
  float radius = min(1.,depth)*aperture;
  if(ink>.8 && z<focus)radius*=1.+4.1*smoothstep(.36,.82,depth);
  vec3 c = original;
  if(radius>.52) {
    vec3 sum = 2.*c;
    float total = 2.;
    vec2 tap = vec2(.792,.610);
    for(int i=0;i<DOF_TAPS;i++){
      float r=sqrt((float(i)+.5)/float(DOF_TAPS));
      vec2 p=st+pixel*tap*r*radius;
      float dist=distanceAt(p);
      float w=smoothstep(.84,.99,dist/z);
      sum += texture2D(page,p).rgb*w;
      total += w;
      tap = mat2(-.73737,.67549,-.67549,-.73737)*tap;
    }
    c = mix(c,sum/total,smoothstep(.52,1.5,radius));
  }
  if(ink>0. && depth<.46) {
    vec2 f=pixel*clamp(.001036/pixel.y,1.,3.9);
    float a=distanceAt(st+vec2(f.x,0.));
    float b=distanceAt(st-vec2(f.x,0.));
    float d=distanceAt(st+vec2(0.,f.y));
    float e=distanceAt(st-vec2(0.,f.y));
    float jump=max(a+b,d+e)-2.*z;
    float footprint=pixelSize(z);
    float hard=smoothstep(1.7,6.8,jump/footprint);
    float bend=smoothstep(.94,4.96,(max(max(a,b),max(d,e))-z)/footprint);
    vec4 delta=(vec4(a,b,d,e)-z)/footprint;
    float covered=dot(vec4(1.),1.-smoothstep(vec4(.31),vec4(3.),delta));
    float width=smoothstep(1.037,2.5,covered);
    float stroke=(.823*hard+.177*bend)*ink*width*(1.-smoothstep(.183,.467,depth));
    vec3 brown=mix(vec3(.052,.009,.003),vec3(.258,.033,.006),smoothstep(.19,.93,c.r));
    float blue=smoothstep(.081,.287,c.b-max(c.g,c.r));
    vec3 outline=mix(min(c*.576,brown),c*vec3(.709,.658,.771),blue);
    if(portrait>0.) {
      // The ridge of the nose can overlap its own cheek at three quarters.
      // Ink only the exposed silhouette, preserving the hand-drawn nose tip.
      vec2 r=f*1.48;
      float outside=max(max(texture2D(page,st+vec2(r.x,0.)).a,texture2D(page,st-vec2(r.x,0.)).a),
                        max(texture2D(page,st+vec2(0.,r.y)).a,texture2D(page,st-vec2(0.,r.y)).a));
      stroke*=mix(1.,mix(.033,1.24,smoothstep(.32,.93,outside)),portrait);
    }
    c=mix(c,outline,min(1.,stroke));
  }
  if(radiusMetres>0. && depth<.52) {
    float shadow=occlusion(pixel,z)*(1.-smoothstep(.237,.518,depth));
    c*=1.-vec3(.221,.278,.329)*shadow*(1.-.81*portrait);
  }
  // Soft halation comes only from bright neighbours, not from a
  // full-screen veil. It is narrow on the faces and larger on glinting water.
  vec3 halo=vec3(0.);
  vec2 wing=vec2(.809,.588);
  float spread=clamp(.0048/pixel.y,2.5,18.);
  for(int i=1;i<=8;i++){
    vec2 delta=pixel*wing*spread*float(i)*.125;
    vec3 b=texture2D(page,st+delta).rgb;
    halo+=b*smoothstep(.724,.99,dot(b,vec3(.3,.57,.13)));
    wing=mat2(-.73737,.67549,-.67549,-.73737)*wing;
  }
  c+=halo*(.0129-.0044*ink)*vec3(1.,.87,.728);
  #if !PARALLEL
    if(mistCount>0)c=throughMist(c,st,z);
    if(cover>0.)c=mix(c,throughMist(fibre,st,fibreZ),cover);
  #endif
  vec2 off=st-.5;
  c=pow(max(vec3(0.),c),vec3(1.037,1.03,1.016));
  c *= vec3(1.023,1.007,.991)*(1.034-.237*dot(off,off));
  // The last pass follows the drawn ink edges in display-referred colour.
  gl_FragColor=sRGBTransferOETF(vec4(c,1.));
}
`

// During a crossing the lake may be behind dense mist while the loose
// filaments in front are in clear air. Keep their alpha-weighted depth
// separately, then integrate the mist once per covered pixel.
function silkPass(renderer,scene,camera,uniforms) {
  const coat=new WebGLRenderTarget(1,1,{count:2,depthBuffer:false})
  const locks=[]
  scene.traverse(mesh=>{
    if(!mesh.isMesh || !mesh.layers.isEnabled(silkLayer))return
    const base=mesh.material
    const fog=new ShaderMaterial({
      vertexShader:base.vertexShader,fragmentShader:base.fragmentShader,
      defines:{...base.defines,SEPARATE_SILK:1},
      uniforms:{...base.uniforms,surfaceDepth:uniforms.zBuffer,focalDistance:uniforms.focus},
      transparent:true,depthTest:false,depthWrite:false,side:base.side
    })
    fog.forceSinglePass=true
    locks.push({mesh,base,fog})
  })
  uniforms.silkTint={value:coat.textures[0]}
  uniforms.silkDistance={value:coat.textures[1]}
  uniforms.separateSilk={value:false}
  return (plate)=>{
    const active=uniforms.mistCount.value>0 && locks.some(({mesh})=>mesh.visible)
    uniforms.separateSilk.value=active
    if(!active){
      renderer.setRenderTarget(plate)
      renderer.render(scene,camera)
      return
    }
    const mask=camera.layers.mask,alpha=renderer.getClearAlpha()
    coat.setSize(plate.width,plate.height)
    try {
      for(const {mesh} of locks)mesh.layers.disable(0)
      renderer.setRenderTarget(plate)
      renderer.render(scene,camera)
      for(const {mesh,fog} of locks)mesh.material=fog
      camera.layers.set(silkLayer)
      renderer.setClearAlpha(0)
      renderer.setRenderTarget(coat)
      renderer.render(scene,camera)
    } finally {
      for(const {mesh,base} of locks){
        mesh.layers.enable(0)
        mesh.material=base
      }
      renderer.setClearAlpha(alpha)
      camera.layers.mask=mask
    }
  }
}

export function galleryLens(renderer,scene,camera,controls,highQuality,road) {
  const mist=camera.isOrthographicCamera ? null : bayMist(road,camera,scene)
  const plate = new WebGLRenderTarget(1,1,{
    depthTexture:new DepthTexture(1,1), samples:highQuality?4:2,
    colorSpace:SRGBColorSpace
  })
  const uniforms = {
    page:{value:plate.texture}, zBuffer:{value:plate.depthTexture},
    zNear:{value:camera.near}, zFar:{value:camera.far}, focus:{value:1},
    aperture:{value:0}, ink:{value:0}, lensScale:{value:0}, radiusMetres:{value:0}
  }
  if(mist)Object.assign(uniforms,mist.uniforms)
  const renderMist=mist && silkPass(renderer,scene,camera,uniforms)
  const page = new FullScreenQuad(new ShaderMaterial({
    defines:{PARALLEL:camera.isOrthographicCamera?1:0,MIST_STEPS:highQuality?13:8,DOF_TAPS:highQuality?31:12,AO_TAPS:highQuality?14:7},
    uniforms, depthTest:false, depthWrite:false,
    vertexShader:`varying vec2 st;
      void main() { st=uv; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader:print
  }))
  // MSAA resolves the meshes. The ink layer above is drawn afterwards,
  // so finish the fine contour of the profile and lashes separately.
  const colour=new WebGLRenderTarget(1,1,{depthBuffer:false})
  const aa=new FullScreenQuad(new ShaderMaterial({...FXAAShader,depthTest:false,depthWrite:false,
    uniforms:{tDiffuse:{value:colour.texture},resolution:{value:new Vector2()}}}))
  return (view,seconds)=>{
    if(mist)mist.update(view,seconds)
    const {width,height}=renderer.domElement
    plate.setSize(width,height)
    uniforms.zNear.value=camera.near
    uniforms.zFar.value=camera.far
    uniforms.focus.value=controls.getDistance()
    uniforms.lensScale.value=camera.projectionMatrix.elements[5]*height*.5
    uniforms.radiusMetres.value=({ride:.096,front:.074,passenger:.045,face:.041,basket:.047,figure:.092,water:0,town:.73,lake:.26})[view]
    uniforms.aperture.value=height/900*({ride:1.08,front:4.34,passenger:4.18,face:7.33,basket:5.62,figure:0,water:.84,town:0,lake:0})[view]
    uniforms.ink.value=({ride:.83,front:.867,passenger:.831,face:.773,basket:.67,figure:.812,water:0,town:.25,lake:0})[view]
    if(mist){
      renderMist(plate)
      mist.motes.visible=false
    } else {
      renderer.setRenderTarget(plate)
      renderer.render(scene,camera)
    }
    const finish=(highQuality || view==='face' || view==='figure' || view==='passenger') && view!=='town' && view!=='water' && view!=='lake'
    if(finish)colour.setSize(width,height)
    renderer.setRenderTarget(finish?colour:null)
    page.render(renderer)
    if(finish){
      aa.material.uniforms.resolution.value.set(1/width,1/height)
      renderer.setRenderTarget(null)
      aa.render(renderer)
    }
  }
}
