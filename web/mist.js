import {
  Data3DTexture, Frustum, LinearFilter, Matrix4, RepeatWrapping, Sphere, Vector3
} from 'three'
import { createRoute } from './route.js'
import { lapSeconds } from './tempo.js'
import { weatherQuads } from './weather.js'

// Position along the promenade in seconds, cross-road offset (+ into the
// woods), lift over the ground, three radii, optical thickness, wind slant.
// The smaller eddies straddle the road. Leave clear stretches between them.
const wisps=[
  [31.7,-7.8,.86, 5.6,1.82,4.1,1.74,-.4],
  [34.8, .6,.31, 3.2,.86,4.2,1.05,.54],
  [35.5,-4.3,1.1, 4.1,1.78,3.3,2.13,-.37],
  [39.2, 4.1,.84, 4.2,1.53,3.2,1.3,-.38],
  [39.9,-.2,.59, 3.5,1.16,5.3,1.65,-.65],
  [43.6,-5.9,.93, 6.4,1.9,5.7,2.42,.6],
  [44.7, .8,.36, 3.1,.66,3.8,1.32,.79],
  [48.2, 1.1,.71, 3.78,1.17,3.82,1.21,.53],
  [49.4,-2.9,.63, 5.4,1.28,4.2,1.92,-.37],
  [52.8,-5.1,1.42, 3.81,2.37,3.92,2.01,.34],
  [53.69,1.1,.37, 1.91,.82,3.71,1.49,.44],
  [54.44,-.15,.63, 2.54,1.25,3.62,1.58,-.43],
  [53.61,-2.7,1.47, 2.85,1.98,2.85,2.18,.62],
  [54.59,-4.6,1.21, 3.52,1.68,2.92,2.45,-.51],
  [55.17,-5.2,1.32, 3.62,2.08,4.42,2.29,.68],
  [59.2,-2.3,.4, 5.3,1.,4.9,1.52,.53],
  [60.6, 3.4,1.1, 4.4,2.,3.8,1.14,-.32],
  [63.1,-5.4,1.2, 4.3,1.58,3.7,1.87,-.59],
  [64.2, .4,.55, 3.9,1.12,5.14,1.69,-.46],
  [68.6, 3.6,.68, 4.5,1.73,4.1,1.25,.61],
  [69.8,-2.1,.79, 6.1,1.43,4.91,1.89,.71],
  [74.4, .2,.47, 3.1,.96,4.2,1.12,-.51],
  [75.3,-6.7,.91, 4.2,1.71,5.2,1.64,.33],
  // Tall backlit plumes on the water side span the height of the bicycle.
  [35.74,-9.4,1.58, 4.7,3.2,4.4,2.37,.34],
  [41.04,-2.8,1.36, 3.72,2.93,3.3,2.37,-.31],
  [47.55,-4.8,1.38, 3.96,2.54,4.3,2.62,.71],
  [52.38,-8.9,1.73, 4.53,2.89,3.5,2.76,-.35],
  [59.45,-4.6,1.21, 3.83,2.27,4.2,2.36,-.54],
  [64.75,-3.2,1.45, 2.87,2.28,3.82,2.8,.47],
  [69.33,-5.8,1.69, 5.5,3.31,5.3,2.58,-.31],
  [75.86,-4.7,1.44, 3.44,2.63,3.8,2.35,.43],
  // Banks rising over the grass, then islands of vapour over open water.
  [37.5,-15.,1.16, 11.,3.2,6.8,2.21,.32],
  [43.7,13.,2.7, 16.,4.4,8.,2.36,-.35],
  [47.3,-16.,1.58, 7.6,4.36,7.7,3.34,-.45],
  [50.5,-16.8,1.42, 9.,3.11,6.1,2.17,.58],
  [55.99,-14.,.91, 5.61,2.71,5.6,2.08,-.42],
  [58.32,16.4,2.7, 14.,4.1,8.3,2.2,.35],
  [60.5,-19.,1.28, 9.1,3.26,8.2,2.18,.18],
  [67.5,-21.,2.3, 10.,3.8,9.,2.69,-.38],
  [72.1,12.,2.6, 13.6,3.6,10.,2.1,-.4],
  [39.7,-44.,1.67, 21.,4.1,9.,2.01,-.57],
  [44.3,-48.,1.42, 10.4,3.63,7.2,1.73,.49],
  [56.67,-43.,.78, 8.8,2.04,6.2,2.07,.28],
  [61.6,-52.,1.51, 20.5,4.21,9.1,2.45,-.49],
  [66.6,-76.,1.32, 23.,3.9,9.4,2.43,-.36],
  [39.3,-83.,1.23, 12.6,3.6,8.,1.86,.66]
]

// Four independent, seamless noise fields in one small, filtered volume.
function billows() {
  const size=64, cells=size**3
  const field=new Float32Array(cells*4)
  let state=52713
  for(const freq of [4,8,16,32]){
    const noise=Float32Array.from({length:freq**3*4},()=>{
      state=(Math.imul(state,1664525)+1013904223)>>>0
      return state/4294967296-.5
    })
    const steps=Array.from({length:size},(_,i)=>{
      const u=i*freq/size, lo=Math.floor(u), t=u-lo
      return [lo*4,((lo+1)%freq)*4,t*t*(3-2*t)]
    })
    const strength=Math.pow(4/freq,.81)
    let j=0
    for(const [z,Z,w] of steps)for(const [y,Y,v] of steps){
      const a=(z*freq+y)*freq,b=(z*freq+Y)*freq,c=(Z*freq+y)*freq,d=(Z*freq+Y)*freq
      for(const [x,X,u] of steps)for(let k=0;k<4;k++){
        const l=x+k,h=X+k
        const near=(noise[a+l]*(1-u)+noise[a+h]*u)*(1-v)+(noise[b+l]*(1-u)+noise[b+h]*u)*v
        const far=(noise[c+l]*(1-u)+noise[c+h]*u)*(1-v)+(noise[d+l]*(1-u)+noise[d+h]*u)*v
        field[j++]+=strength*((1-w)*near+w*far)
      }
    }
  }
  const data=new Uint8Array(field.length)
  for(let i=0;i<field.length;i++)data[i]=Math.min(255,Math.max(0,128+field[i]*218))
  const texture=new Data3DTexture(data,size,size,size)
  texture.wrapS=texture.wrapT=texture.wrapR=RepeatWrapping
  texture.magFilter=texture.minFilter=LinearFilter
  texture.needsUpdate=true
  return texture
}


const perPatch=117
const patchData=/* glsl */ `
uniform vec4 mistOrigin[${wisps.length}],mistShape[${wisps.length}],mistWind[${wisps.length}];
`

// A few backlit seeds drift within the banks. These occupy the same
// ellipsoids as the vapour and pass behind solid leaves, hair and spokes.
const moteVertex=/* glsl */ `
${patchData}
varying vec2 local;
varying float flare;
void main(){
  int i=gl_InstanceID/${perPatch};
  float id=float(gl_InstanceID%${perPatch});
  vec4 frame=mistWind[i],anchor=mistOrigin[i];
  float seed=anchor.w+2.39996*id;
  float angle=frame.w*6.2831853;
  float phase=seed+angle;
  float radial=.85*sqrt(fract(.36602*id+anchor.w));
  vec3 q=vec3(radial*cos(seed),.87*fract(.58579*id+anchor.w),radial*sin(seed));
  q+=vec3(.125*cos(phase),.073*sin(phase*3.)-.25,.081*sin(phase*2.));
  vec3 r=(q-anchor.xyz)/mistShape[i].xyz;
  vec3 p=mat3(viewMatrix)*vec3(frame.x*r.x+frame.y*r.z,r.y,frame.x*r.z-frame.y*r.x);
  float d=length(p);
  float light=.5+.5*cos(phase*3.+sin(seed+angle*5.));
  flare=smoothstep(1.48,3.3,d)*(1.-smoothstep(8.,20.,d))*(.082+.987*light*light*light);
  local=position.xy;
  p.xy+=local*(.017+.032*light*light);
  gl_Position=projectionMatrix*vec4(p,1.);
}
`
const moteFragment=/* glsl */ `
varying vec2 local;
varying float flare;
void main(){
  float r=length(local);
  float core=1.-smoothstep(.042,.211,r);
  float haze=1.-smoothstep(.0,1.,r);
  gl_FragColor=vec4(mix(vec3(1.1,.584,.089),vec3(1.369,1.178,.573),core),flare*(.878*core+.409*haze*haze));
  #include <colorspace_fragment>
}
`

export function bayMist(road,camera,scene) {
  const route=createRoute(road)
  const patches=wisps.map(([t,cross,lift,x,y,z,weight,slant],i)=>{
    const {position,yaw}=route.at(route.length*t/lapSeconds)
    const home=new Vector3(0,0,cross).applyAxisAngle(new Vector3(0,1,0),yaw).add(position)
    home.y=(cross<=-14?-.48:position.y)+lift
    return {home,x,y,z,weight,slant,s:Math.sin(yaw),c:Math.cos(yaw),seed:i*2.39996,
      sphere:new Sphere(home.clone(),Math.max(x,y,z))}
  })
  const origin=new Float32Array(wisps.length*4)
  const shape=new Float32Array(origin.length)
  const wind=new Float32Array(origin.length)
  const frustum=new Frustum(),matrix=new Matrix4(),active=[]
  const uniforms={
    mistCount:{value:0},mistNoise:{value:billows()},mistOrigin:{value:origin},
    mistShape:{value:shape},mistWind:{value:wind},
    mistWorld:{value:camera.matrixWorld},mistProjection:{value:camera.projectionMatrixInverse}
  }
  const motes=weatherQuads('Bay · pollen',uniforms,0,{},moteVertex,moteFragment)
  scene.add(motes)
  function update(view,seconds) {
    uniforms.mistCount.value=0
    motes.visible=false
    if(view==='figure')return
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    active.length=0
    const cycle=(seconds%lapSeconds)/lapSeconds
    for(const patch of patches){
      const {home,x,y,z,c,s,seed,sphere}=patch
      const phase=cycle*2*Math.PI
      const a=.19*x*Math.sin(phase*13+seed)
      const b=.33*z*Math.sin(phase*9+seed*1.23)
      sphere.center.set(home.x+c*a+s*b,home.y+.125*y*Math.sin(phase*17+seed),home.z-s*a+c*b)
      if(!frustum.intersectsSphere(sphere))continue
      active.push(patch)
    }
    active.forEach(({sphere,c,s,x,y,z,weight,slant,seed},i)=>{
      const p=sphere.center,eye=camera.position
      const dx=eye.x-p.x,dz=eye.z-p.z
      const j=i*4
      origin[j]=(c*dx-s*dz)/x
      origin[j+1]=(eye.y-p.y)/y
      origin[j+2]=(s*dx+c*dz)/z
      origin[j+3]=seed
      shape[j]=1/x
      shape[j+1]=1/y
      shape[j+2]=1/z
      shape[j+3]=weight/z*(x>8?1.31:1.66)
      wind[j]=c
      wind[j+1]=s
      wind[j+2]=slant
      wind[j+3]=cycle*(x>7?6:17)
    })
    uniforms.mistCount.value=active.length
    motes.geometry.instanceCount=active.length*perPatch
    motes.visible=active.length>0 && camera.position.y<31
  }
  return {uniforms,update,motes}
}

export const mistShader=/* glsl */ `
uniform int mistCount;
uniform highp sampler3D mistNoise;
uniform mat4 mistWorld,mistProjection;
${patchData}
vec3 throughMist(vec3 color,vec2 uv,float z){
  vec3 p=(mistProjection*vec4(uv*2.-1.,-1.,1.)).xyz;
  vec3 ray=mat3(mistWorld)*(p/-p.z);
  float depth=z*length(ray);
  ray=normalize(ray);
  float thickness=0.,weighted=0.,moment=0.;
  float sun=max(0.,dot(ray,vec3(-.64,.19,-.744)));
  float skyline=smoothstep(38.,140.,mistWorld[3].y);
  for(int i=0;i<mistCount;i++){
    vec4 frame=mistWind[i];
    vec4 scale=mistShape[i];
    vec4 anchor=mistOrigin[i];
    vec3 o=anchor.xyz;
    vec3 d=vec3(dot(ray.xz,vec2(frame.x,-frame.y)),ray.y,dot(ray.xz,frame.yx))*scale.xyz;
    float k=1./dot(d,d);
    float mid=-dot(o,d)*k;
    vec3 closest=o+mid*d;
    float r=1.-dot(closest,closest);
    if(r<=0.)continue;
    float chord=sqrt(k*r);
    float begin=max(0.,mid-chord),end=mid+chord;
    if(begin>=end||depth<=begin)continue;
    // Fixed abscissas within the chord. A moving spoke, hair or ripple
    // truncates the last segment without moving the fog in front of it.
    float stepLength=(end-begin)/float(MIST_STEPS);
    vec3 offset=vec3(.183,.093,.247)*anchor.w+vec3(0.,-frame.w,frame.w);
    float mass=0.,glow=0.,bias=0.;
    for(int j=0;j<MIST_STEPS;j++){
      float start=begin+float(j)*stepLength;
      float span=min(depth-start,stepLength);
      if(span<=0.)break;
      float dist=start+.5*stepLength;
      vec3 q=o+dist*d;
      float edge=1.-dot(q,q);
      vec3 at=q;
      at.x+=frame.z*(q.z*.81+q.y*.68);
      at.y+=.16*at.x*at.x-.086*at.z;
      vec4 air=textureLod(mistNoise,at*vec3(.51,.46,.55)+offset,0.)-.5;
      vec4 drift=textureLod(mistNoise,at*vec3(.96,.97,.72)+air.gba*.34-offset.zxy,0.)-.5;
      // Two thin sheets curl in opposite directions. Gaps in the density
      // expose the far shore and its reflection between the eddies.
      float level=q.y+frame.z*(.6*q.x+.36*q.z)+.83*air.g+.24*drift.r;
      float curl=1.-smoothstep(.052,.454,abs(level-.24+.69*air.b-.17*drift.a));
      float veil=1.-smoothstep(.039,.351,abs(level+.23-.43*air.b));
      float plume=1.17*curl+.95*veil+.22*air.b;
      float humidity=edge-.817+1.72*air.r+.59*air.a+.97*drift.g;
      // Break openings in the upper parts of the clouds. Let low tendrils
      // skim the path even when sunlight cuts through a bank at head height.
      humidity-=.45*smoothstep(.08,.86,q.y)*(.5+air.g);
      float density=smoothstep(-.07,.443,humidity+.31*plume)*smoothstep(.0,.48,edge)*max(.041,plume);
      // The short visible path from the lens to a face catches less haze.
      float nearField=.024+.976*smoothstep(2.91,7.31,dist);
      float w=density*span*nearField;
      // Broken morning light follows a single diagonal through the trees.
      // Project it in world space to keep different eddies under one sun.
      vec3 point=mistWorld[3].xyz+ray*dist;
      vec2 plane=point.xz+point.y*vec2(.92,1.21);
      float windowLight=textureLod(mistNoise,vec3(plane*vec2(.068,.127),.27),0.).b;
      float light=.174+.659*q.y-.21*q.z+.31*drift.b+.26*air.b+.133*sun;
      light+=.642*smoothstep(.317,.676,windowLight);
      float weight=w/(1.+.092*dist);
      mass+=w;
      bias+=weight;
      glow+=weight*light;
    }
    // The first optical moment changes continuously through overlapping
    // patches; there is no centre-distance sorting or order change to pop.
    thickness+=mass*scale.w;
    moment+=glow*scale.w;
    weighted+=bias*scale.w;
  }
  float light=moment/max(.0001,weighted);
  vec3 tint=mix(vec3(.113,.192,.404),vec3(.402,.633,.968),smoothstep(-.072,.566,light));
  tint=mix(tint,vec3(1.18,1.045,.89),smoothstep(.438,1.05,light));
  float opacity=1.-exp(-thickness*mix(1.238,2.27,skyline));
  return mix(color,tint,opacity);
}
`
