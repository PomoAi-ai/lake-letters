import { strandPaths, strandsPerRow } from './tresses.js'
import { weatherTint } from './weather.js'
import { lapRate } from './tempo.js'
import {
  BufferAttribute, DataTexture, DoubleSide, FloatType, InstancedBufferAttribute,
  InstancedBufferGeometry, Mesh, NearestFilter, RGBAFormat, ShaderMaterial, Vector2
} from 'three'

// Within a lock adjacent fibres share most of the gust. A large phase
// gradient across a section pinches the inside of tight windblown curls.
export const longCurl={shear:.38,lift:.05,first:6.52,second:10.1}

// The solid filaments and the close-up strips use the same displacement as
// the large locks in expression.js. The slope only changes the solid normals.
export const trailingWind=/* glsl */ `
  vec3 trail(vec3 rest, inout vec3 n, float clock, float pedal, float fly) {
    float d=-.053-rest.x;
    float contact=smoothstep(.328,.612,d)*(1.-smoothstep(.873,1.116,d))*(1.-smoothstep(1.404,1.538,rest.y));
    float gain=smoothstep(.063,1.11,d)*(1.-.731*contact);
    vec2 section=mix(vec2(1.46,0.),rest.yz,${longCurl.shear});
    float delay=-3.94*d+.87*section.x+2.27*section.y+${lapRate(2.16).toFixed(9)}*clock;
    float crosswind=.089*(.881+.246*cos(clock*${lapRate(.837).toFixed(9)}))*smoothstep(.18,1.344,d)*(1.-.504*contact);
    vec2 drift=crosswind*vec2(.256*cos(delay),sin(delay));
    float a=-${longCurl.first}*d+6.8*section.y+2.7*section.x+${lapRate(4.87).toFixed(9)}*clock+.31*sin(pedal);
    float b=-${longCurl.second}*d-6.2*section.x+4.1*section.y+${lapRate(7.34).toFixed(9)}*clock;
    float lift=${longCurl.lift}*(.862+.236*sin(clock*${lapRate(2.64).toFixed(9)}))*gain;
    n.x-=lift*(n.y*(${longCurl.first}*cos(a)+.387*${longCurl.second}*cos(b))+n.z*(.52*${longCurl.second}*cos(b)-.58*${longCurl.first}*sin(a)));
    n.x-=3.94*crosswind*(n.z*cos(delay)-.256*n.y*sin(delay));
    rest.yz+=(drift+lift*vec2(sin(a)+.387*sin(b),.58*cos(a)+.52*sin(b)))*(1.+.24*fly);
    return rest;
  }
`

// The lower blue curls turn with the passenger. Use the same bend as
// hairTips() during animation export, in metres before the head rotates.
export const blueWind=/* glsl */ `
  vec3 tipWind(vec3 p, inout vec3 n, float clock, float anchor) {
    float f=.0163*smoothstep(.006,.196,anchor-p.y);
    float angle=26.*p.y+8.89*p.x+6.12*p.z+clock*${lapRate(5.69).toFixed(9)};
    vec2 wave=f*vec2(sin(angle),cos(angle));
    n.y-=14.5*(n.x*wave.y-.631*n.z*wave.x);
    return p+vec3(wave.x,.521*wave.y,.631*wave.y);
  }
`

// Each strip follows its own path through a real bundle cross-section. The
// camera changes only the orientation of the microscopic filament's width.
// No image of the hairstyle, transparency atlas or pre-rendered frame is used.
const vertex=/* glsl */ `
  uniform highp sampler2D guides;
  uniform highp usampler2D strands3D;
  uniform float seconds,phase;
  uniform vec2 viewport;
  attribute vec4 follicle;
  attribute vec4 variation;
  attribute vec3 slip;
  varying vec3 colour;
  varying float opacity;
  varying float across;
  varying vec3 worldP;
  ${trailingWind}
  vec3 wind(vec3 rest,float t,float fly) {
    #if LONG
      vec3 unused=vec3(0.);
      rest=trail(rest,unused,seconds,phase,fly);
    #else
      float flutter=sin(${lapRate(7.78).toFixed(9)}*seconds-7.41*t+2.1*variation.y);
      float freeEnd=smoothstep(.38,1.,t)*(.00029+.0014*fly);
      rest+=vec3(-.46*flutter,.47*flutter+.32*sin(12.*t+${lapRate(9.0).toFixed(9)}*seconds),.71*flutter)*freeEnd;
    #endif
    return rest;
  }

  vec3 station(ivec2 address,vec3 origin,float fly) {
    vec4 path=vec4(texelFetch(strands3D,address,0));
    vec3 rest=origin+(path.xyz-32768.)*.000004;
    return wind(rest,path.a/65535.,fly);
  }

  void main(){
    int j=int(position.x);
    int width=textureSize(guides,0).x;
    int row=int(follicle.x)*4;
    float t=position.z;
    vec4 center=texelFetch(guides,ivec2(j,row),0);
    vec4 basisX=texelFetch(guides,ivec2(j,row+1),0);
    vec4 basisY=texelFetch(guides,ivec2(j,row+2),0);
    float fly=slip.x;
    float bend=variation.y;
    float root=smoothstep(.0,.16,t);
    float twine=sin(6.9*t+bend)+.37*sin(16.28*t-2.*bend);
    float a=follicle.y+follicle.w*t+(.034+.111*fly)*twine;
    float sa=sin(a),ca=cos(a);
    vec3 u=basisX.xyz,v=basisY.xyz;
    ivec2 start=ivec2((gl_InstanceID%${strandsPerRow})*width,gl_InstanceID/${strandsPerRow});
    vec3 strand=station(start+ivec2(j,0),center.xyz,fly);
    // Bent wisps do not share the parent tangent. Use the two actual
    // neighbours after wind, clamped at either end of this same strand.
    int lo=max(j-1,0),hi=min(j+1,width-1);
    vec3 before=station(start+ivec2(lo,0),texelFetch(guides,ivec2(lo,row),0).xyz,fly);
    vec3 after=station(start+ivec2(hi,0),texelFetch(guides,ivec2(hi,row),0).xyz,fly);
    vec3 tangent=normalize(after-before);
    vec3 normal=normalize(u*ca*center.a+v*sa);
    normal-=.74*tangent*dot(tangent,normal);
    vec4 world=modelMatrix*vec4(strand,1.);
    worldP=world.xyz;
    vec3 T=normalize(mat3(modelMatrix)*tangent);
    vec3 V=isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(cameraPosition-worldP);
    vec3 N=normalize(mat3(modelMatrix)*normal);
    vec3 edge=cross(T,V);
    edge*=inversesqrt(dot(edge,edge)+.000004);
    vec4 clip=projectionMatrix*viewMatrix*world;
    float px=max(.0000001,clip.w*2./(viewport.y*projectionMatrix[1][1]));
    float taper=(1.-smoothstep(.731,1.,t))*(.38+.62*root);
    float mm=variation.z*taper*(.93+.067*twine);
    float coverage=clamp(mm/px,0.,1.);
    float extent=max(px*.62,mm*.695);
    // Filter a subpixel fibre by area. Interpolate the tonal response over
    // its length to keep fast movement stable even at full-scene distances.
    clip.xy+=projectionMatrix[0][0]*vec2(1.,viewport.x/viewport.y)*
        (mat3(viewMatrix)*edge).xy*position.y*extent;
    gl_Position=clip;
    vec3 L=normalize(mat3(modelMatrix)*vec3(.35,.88,-.56));
    vec3 R=normalize(mat3(modelMatrix)*vec3(-.52,.824,-.71));
    vec3 H=normalize(L+V);
    float facing=max(0.,dot(N,V));
    float diffuse=clamp(.48+.44*dot(N,L),.08,1.);
    float rim=pow(1.-facing,2.15)*smoothstep(-.47,.647,dot(N,R));
    float gleam=pow(1.-abs(dot(normalize(R+V),T)),9.)*smoothstep(-.57,.76,dot(N,R));
    float dotT=dot(H,T);
    float rough=variation.x*.026+.02*twine;
    float gloss=exp(-pow(abs(dotT-.085+rough)*7.,2.));
    float soft=exp(-pow(abs(dotT+.23-rough)*3.67,2.));
    float glow=clamp(.26*soft+.47*gloss+.4*gleam+.53*rim,0.,1.);
    // Neighbouring strands inherit the copper, with occasional dark lines
    // and loose sunlit ends. Keep the pale and auburn fibres distinct.
    float shade=basisY.a;
    float gold=smoothstep(.674,.964,variation.w);
    float red=.57+.43*smoothstep(.025,.34,variation.w);
    vec3 dye=mix(vec3(.078,.006,.003),vec3(.854,.112,.011),variation.w*red);
    dye=mix(dye,vec3(1.14,.414,.047),gold);
    dye*=mix(.796,1.,diffuse)*(1.-.177*step(2.5,shade));
    colour=mix(dye,vec3(1.31,.698,.203),glow*(.068+.58*variation.w+.27*gold));
    colour+=vec3(.42,.22,.029)*fly*(.2+.8*variation.w);
    float contrast=.164+.195*gold+.144*(1.-smoothstep(.066,.314,variation.w));
    opacity=coverage*(contrast+.17*abs(variation.x)+.205*fly)*(.65+.35*facing);
    opacity*=smoothstep(.012,.232,t)*(1.-smoothstep(.87,1.,t));
    across=position.y;
  }
`

const fragment=/* glsl */ `
  varying vec3 colour;
  varying float opacity;
  varying float across;
  varying vec3 worldP;
  uniform vec3 air;
  ${weatherTint}
  uniform mat4 nearLight;
  uniform sampler2D nearDepth;
  #ifdef SEPARATE_SILK
    uniform sampler2D surfaceDepth;
    uniform float focalDistance;
    layout(location=1) out highp vec4 hairDepth;
  #endif
  void main(){
    float alpha=opacity*(1.-.68*smoothstep(.49,1.,abs(across)));
    if(alpha<.012)discard;
    #ifdef SEPARATE_SILK
      if(gl_FragCoord.z>texelFetch(surfaceDepth,ivec2(gl_FragCoord.xy),0).r)discard;
      // Blend colour and view-space depth with the same coverage. No
      // strand may occlude a later one by writing to the depth buffer.
      float depth=1./(1.+focalDistance*gl_FragCoord.w);
      hairDepth=vec4(vec3(depth),alpha);
    #endif
    vec3 q=(nearLight*vec4(worldP,1.)).xyz*.5+.5;
    vec2 inc=1./vec2(textureSize(nearDepth,0));
    vec3 dz=q.z-vec3(texture2D(nearDepth,q.xy).r,
                    texture2D(nearDepth,q.xy+inc*vec2(1.24,-.97)).r,
                    texture2D(nearDepth,q.xy+inc*vec2(-.87,1.36)).r);
    float shadow=dot(vec3(1./3.),smoothstep(vec3(.000061),vec3(.000393),dz));
    vec3 lit=mix(vec3(1.2,1.154,1.1),vec3(.542,.443,.37),shadow);
    gl_FragColor=vec4(lakeLight(colour*lit,air),alpha);
    #include <colorspace_fragment>
  }
`

// Evaluate the exported Catmull–Rom section frames on a common longitudinal
// grid once, then share the resulting texture across all sibling strands.
function frameAtlas(guides,steps){
  const stride=steps+1
  const data=new Float32Array(guides.length*stride*16)
  for(let n=0;n<guides.length;n++){
    const [,tone,depth,,points]=guides[n]
    for(let j=0;j<=steps;j++){
      const f=(points.length-1)*j/steps
      const i=Math.min(Math.floor(f),points.length-2), u=f-i
      const a=points[Math.max(0,i-1)], b=points[i], c=points[i+1], d=points[Math.min(i+2,points.length-1)]
      const k=(n*4*stride+j)*4
      for(let z=0;z<9;z++){
        const h=k+4*stride*Math.floor(z/3)+z%3
        data[h]=b[z]+.5*u*(c[z]-a[z]+u*(2*a[z]-5*b[z]+4*c[z]-d[z]+u*(3*(b[z]-c[z])+d[z]-a[z])))
        if(z<3)data[k+12*stride+z]=c[z]-a[z]+u*(2*(2*a[z]-5*b[z]+4*c[z]-d[z])+3*u*(3*(b[z]-c[z])+d[z]-a[z]))
      }
      data[k+3]=depth
      data[k+8*stride+3]=tone
    }
  }
  const tex=new DataTexture(data,stride,guides.length*4,RGBAFormat,FloatType)
  tex.magFilter=tex.minFilter=NearestFilter
  tex.needsUpdate=true
  return tex
}

export const silkLayer=5

function layer(parent,guides,long,high,{nearDepth,nearLight,air}) {
  let seed=long?33792:81155
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const steps=long?(high?139:107):(high?76:54)
  const strip=[],triangles=[]
  const fibers=[]
  for(let i=0;i<=steps;i++){
    strip.push(i,-1,i/steps,i,1,i/steps)
    const k=2*i
    if(i)triangles.push(k-2,k-1,k,k,k-1,k+1)
  }
  const g=new InstancedBufferGeometry()
  g.setAttribute('position',new BufferAttribute(Float32Array.from(strip),3))
  g.setIndex(triangles)
  guides.forEach(([,tone,,thin,sections],j)=>{
    const width=Math.max(...sections.map(p=>Math.hypot(p[3],p[4],p[5])))
    const density=Math.round((long?12000:19100)*width+(thin?30:80))
    for(let i=0;i<density;i++) {
      const random=rnd()
      const loose=random>.971?rnd()**2:0
      const radius=.984+.104*rnd()**2+loose*.147
      const angle=Math.PI*2*(i+rnd())/density
      const colour=Math.min(1,[1.06,.811,1.12,.643][tone]*(.058+.98*rnd()))
      const diameter=(.000091+.000263*rnd()**1.86)*(long?1.38:1)*(thin?.82:1)
      const fuzz=(long?.00113:.00038)*(.176+.824*rnd())+loose*(long?.0071:.0023)
      fibers.push([j,angle,radius,rnd()*.414-.207,rnd()*2-1,rnd()*6.283,diameter,colour,loose,fuzz,rnd()*2-1])
    }
  })
  // Deterministic shuffle distributes each level of detail over the entire hairstyle.
  for(let i=fibers.length-1;i>0;i--){
    const j=Math.floor(rnd()*(i+1))
    ;[fibers[i],fibers[j]]=[fibers[j],fibers[i]]
  }
  for(const [name,i,size] of [['follicle',0,4],['variation',4,4],['slip',8,3]]){
    g.setAttribute(name,new InstancedBufferAttribute(Float32Array.from(fibers.flatMap(f=>f.slice(i,i+size))),size))
  }
  const table=frameAtlas(guides,steps)
  const max=Math.floor(fibers.length*(high ? 1 : (long?.32:.49)))
  const uniforms={nearDepth,nearLight,air,guides:{value:table},strands3D:{value:strandPaths(table,fibers,max,long)},
    seconds:{value:0},phase:{value:0},viewport:{value:new Vector2()}}
  const shader=new ShaderMaterial({
    vertexShader:vertex,fragmentShader:fragment,defines:{LONG:long?1:0},uniforms,
    transparent:true,depthTest:true,depthWrite:false,side:DoubleSide
  })
  shader.forceSinglePass=true
  const strands=new Mesh(g,shader)
  strands.name=long?'Trailing silk':'Parted copper'
  strands.frustumCulled=false
  strands.renderOrder=15
  strands.layers.enable(silkLayer)
  parent.add(strands)
  g.instanceCount=max
  strands.onBeforeRender=(renderer,scene,camera)=>{
    const canvas=renderer.domElement
    uniforms.viewport.value.set(canvas.width,canvas.height)
    const distance=camera.isOrthographicCamera?1:camera.position.distanceTo(parent.localToWorld(strands.position.clone().set(.06,1.61,0)))
    const pixelsPerMetre=camera.projectionMatrix.elements[5]*canvas.height/(2*distance)
    g.instanceCount=Math.floor(max*Math.min(1,Math.max(.16,pixelsPerMetre/(long?1110:1760))))
  }
  return (time,phase,view)=>{
    strands.visible=view!=='lake' && view!=='water' && view!=='town'
    uniforms.seconds.value=time
    uniforms.phase.value=phase
  }
}

export function groom(rigs,curves,high) {
  if(!curves?.length)throw new Error('没有找到发丝导向曲线，请重新生成模型。')
  const light=rigs.get('locks').children[0].material.uniforms
  const fringe=layer(rigs.get('head'),curves.filter(([k])=>!k),false,high,light)
  const tail=layer(rigs.get('locks'),curves.filter(([k])=>k),true,high,light)
  return (time,phase,view)=>{
    fringe(time,phase,view)
    tail(time,phase,view)
  }
}
