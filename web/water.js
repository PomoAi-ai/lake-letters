import { atmosphere, ripples } from './weather.js'
import {
  BufferAttribute, BufferGeometry, DataTexture, FloatType, LinearFilter, LinearMipmapLinearFilter,
  RepeatWrapping, RGBAFormat, ShaderMaterial, Vector3, Vector4
} from 'three'

// Recover metres from this batch's quantisation transform. The rim is a closed
// survey in route order; its polar angle is not the parameter used by track().
function survey(mesh) {
  const rim = mesh.geometry.getAttribute('position')
  if (!rim || rim.count !== 4097) throw new Error('湖面模型缺少完整的 4096 段岸线')
  mesh.updateWorldMatrix(true,false)
  const center = new Vector3().fromBufferAttribute(rim,0).applyMatrix4(mesh.matrixWorld)
  const edge = new Vector3()
  const count = rim.count-1
  const bearings = new Float64Array(count+1)
  const data = new Float32Array(count*4)
  for (let i=0; i<count; i++) {
    edge.fromBufferAttribute(rim,i+1).applyMatrix4(mesh.matrixWorld).sub(center)
    data[4*i] = edge.x
    data[4*i+1] = edge.z
    const turn = Math.atan2(edge.x,edge.z)/(2*Math.PI)
    bearings[i] = turn<0 ? turn+1 : turn
  }
  bearings[count] = 1
  // Store the inverse mapping in the spare channel. Offsets, unlike absolute
  // angles, interpolate continuously through the start of the loop.
  for (let i=0,j=0; i<count; i++) {
    const t=i/count
    while (bearings[j+1]<t) j++
    const f=(t-bearings[j])/(bearings[j+1]-bearings[j])
    data[4*i+2] = (j+f-i)/count
  }
  // A far-side spoke can skip 5.824 survey intervals. Its two fractional
  // endpoints can therefore draw on samples up to seven indices apart.
  // Enclose every intervening point by scaling the chord about the centre.
  // Radial scaling preserves the order of the rays and the inverse lookup.
  for (let i=0; i<count; i++) {
    const a=4*i
    for (let span=2; span<=7; span++) {
      const b=4*((i+span)%count)
      const x=data[b+1]-data[a+1], z=data[a]-data[b]
      const limit=x*data[a]+z*data[a+1]
      for (let j=1; j<span; j++) {
        const k=4*((i+j)%count)
        const extra=(x*data[k]+z*data[k+1])/limit-1
        data[a+3]=Math.max(data[a+3],extra)
        data[b+3]=Math.max(data[b+3],extra)
      }
    }
  }
  for (let i=0; i<data.length; i+=4) {
    const extra=data[i+3]
    data[i+3]=extra*Math.hypot(data[i],data[i+1])
    data[i]*=1+extra
    data[i+1]*=1+extra
  }
  const coast = new DataTexture(data,count,1,RGBAFormat,FloatType)
  coast.needsUpdate = true
  return {center,coast}
}

// A single indexed fan. The vertex shader continuously redistributes the same
// spokes and rings towards the camera bank without seams between levels.
function basin(mesh) {
  const spokes = 2048, rings = 208
  const geometry = new BufferGeometry()
  const position = new BufferAttribute(new Float32Array((1+rings*spokes)*3),3)
  const index = new Uint32Array((2*rings-1)*spokes*3)
  let offset = 0
  for (let row=0; row<rings; row++) {
    for (let i=0; i<spokes; i++) {
      const k=1+row*spokes+i
      const next=i+1===spokes ? k+1-spokes : k+1
      position.setXYZ(k,i/spokes-.5,(row+1)/rings,0)
      index[offset++] = row ? k-spokes : 0
      index[offset++] = k
      index[offset++] = next
      if (row) {
        index[offset++] = k-spokes
        index[offset++] = next
        index[offset++] = next-spokes
      }
    }
  }
  geometry.setAttribute('position',position)
  geometry.setIndex(new BufferAttribute(index,1))
  geometry.boundingBox = mesh.geometry.boundingBox
  geometry.boundingSphere = mesh.geometry.boundingSphere
  return geometry
}

// One tile of spatial detail. Mip filtering integrates the sub-pixel ripples,
// while the dispersive waves and boat crests below evolve independently.
function grain() {
  const bytes = new Uint8Array(256*256*4)
  let state = 701
  for (let i=0; i<bytes.length; i++) {
    state = (Math.imul(state,1664525)+1013904223) >>> 0
    bytes[i] = state >>> 24
  }
  const tile = new DataTexture(bytes,256,256)
  tile.wrapS = tile.wrapT = RepeatWrapping
  tile.minFilter = LinearMipmapLinearFilter
  tile.magFilter = LinearFilter
  tile.generateMipmaps = true
  tile.needsUpdate = true
  return tile
}

const gravity = /* glsl */ `
uniform float time;
uniform vec3 center;
varying vec3 P;
varying vec3 waterline;
vec3 displacement = vec3(0.);
vec3 dx = vec3(1.,0.,0.);
vec3 dz = vec3(0.,0.,1.);
float spacing;

// Orbital displacement and its analytic tangents. Resolve the silhouette
// at the geometry bandwidth and the reflected light at the pixel bandwidth.
void wind(vec2 p,vec2 dir,float period,float slope,float phase) {
  float k=6.2831853/period;
  float theta=dot(p,dir)*k-sqrt(9.81*k)*time+phase;
  #ifdef PIXEL_WAVES
    slope*=1.-smoothstep(1.13,3.74,fwidth(theta));
  #else
    slope*=1.-smoothstep(.09,.36,spacing/period);
  #endif
  float sn=sin(theta), cs=cos(theta);
  vec2 q=dir*.77;
  displacement+=(slope/k)*vec3(q.x*cs,sn,q.y*cs);
  #ifdef PIXEL_WAVES
    vec3 grad=slope*vec3(-q.x*sn,cs,-q.y*sn);
    dx+=dir.x*grad;
    dz+=dir.y*grad;
  #endif
}
float waves(vec2 p,float bank) {
  float group=1.04+.114*cos(dot(p,vec2(2.59,-.77))+time*.69)
                   +.119*sin(dot(p,vec2(-1.59,1.71))-time*.79);
  wind(p,vec2( .302, .953),1.61,.073, .86);
  wind(p,vec2(-.354, .935),1.19,.053,3.43);
  wind(p,vec2( .716, .698), .94,.054,2.76);
  wind(p,vec2(-.209, .978), .71,.067,4.08);
  wind(p,vec2( .095, .995), .53,.051,1.57);
  wind(p,vec2(-.801, .599), .48,.044, .13);
  wind(p,vec2( .591, .807), .39,.046,5.45);
  wind(p,vec2(-.401,-.916), .34,.036,2.17);
  wind(p,vec2(-.079, .997), .29,.051,6.12);
  wind(p,vec2( .908,-.419), .25,.033,1.39);
  wind(p,vec2( .336, .942), .22,.029,4.61);
  return (group+.42*(1.-smoothstep(.45,1.9,bank)))*smoothstep(-.035,.64,bank);
}
`

const vertex = /* glsl */ `
${gravity}
uniform sampler2D coast;

vec4 sampleCoast(float t) {
  float u=fract(t)*4096.;
  int i=int(u)&4095;
  vec4 a=texelFetch(coast,ivec2(i,0),0);
  vec4 b=texelFetch(coast,ivec2((i+1)&4095,0),0);
  return mix(a,b,fract(u));
}

void main() {
  vec2 eye=cameraPosition.xz-center.xz;
  float turn=length(eye)>.01 ? atan(eye.x,eye.y)/6.2831853 : 0.;
  float focus=turn+sampleCoast(turn).z;
  float wide=smoothstep(4.,64.,cameraPosition.y-center.y);
  float x=position.x;
  float u=mix(x*(.044+3.824*x*x),x,wide);
  vec4 boundary=sampleCoast(focus+u);
  vec2 rim=boundary.xy;
  float reach=length(rim);
  float logSpan=log(1.+reach/1.18);
  float inset=1.18*(exp(logSpan*(1.-position.y))-1.);
  float r=position.y==0. ? 0. : mix(1.-inset/reach,position.y,wide);
  vec2 p=center.xz+rim*r;
  // Only the submerged edge extends. Keep the shallows and surf in place.
  float bank=(1.-r)*reach-.13-boundary.w;
  waterline=vec3(p,bank);
  P=vec3(p.x,center.y,p.y);
  if(bank<25. && wide<1.) {
    float radial=(1.18+inset)*logSpan/208.;
    float lateral=.91*(.044+11.472*x*x);
    spacing=max(radial,lateral);
    float weight=waves(p,bank)*(1.-smoothstep(11.,25.,bank))*(1.-wide);
    P+=displacement*weight;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}
`

const lighting = /* glsl */ `
#define PIXEL_WAVES
${gravity}
${atmosphere}
${ripples}
uniform vec4 hulls[FLEET_SIZE];
uniform vec2 pixels;
uniform sampler2D shoreImage, mountains, grain, farDepth, nearDepth;
uniform vec3 sun;
uniform mat4 farLight, nearLight, projectionMatrix;
vec3 swellNormal;
vec4 lake;
vec3 wake;
float compression;
vec2 direction;
float sailPath=0.;

// Keep wave and foam coordinates fixed to each boat in world space, even
// where a distant boat is smaller than a triangle of the underlying surface.
void surface(vec2 p,float bank,vec3 eye) {
  float run=max(.01,length(eye.xz));
  vec2 sight=eye.xz/run;
  float pitch=eye.y/run;
  float steepness=waves(p,bank);
  float nearest=25.;
  vec2 boat=vec2(0.);
  direction=vec2(0.);
  for(int i=0;i<FLEET_SIZE;i++) {
    vec2 offset=p-hulls[i].xy;
    vec2 axis=hulls[i].zw;
    float scale=length(axis);
    float q=dot(offset,offset)*scale*scale;
    // Window the mirrored sail between the real keel and the image of
    // the masthead. Keep equally bright sky reflections a cooler colour.
    float width=abs(dot(offset,vec2(-sight.y,sight.x)))*scale;
    float height=dot(offset,sight)*pitch*scale;
    float path=smoothstep(-.04,.06,height)*(1.-smoothstep(.87,1.32,height));
    sailPath=max(sailPath,path*(1.-smoothstep(.22,.64,width)));
    if(q<nearest) {
      nearest=q;
      direction=axis/scale;
      boat=vec2(dot(offset,axis),dot(offset,vec2(-axis.y,axis.x)));
    }
  }
  float hull=length(vec2(max(abs(boat.x)-.23,0.),1.59*boat.y));
  float bow=1.-smoothstep(16.,25.,nearest);
  float lee=bow*(1.-smoothstep(.19,.77,hull));
  float tail=.46-boat.x;
  float fan=bow*smoothstep(-.04,.25,tail)*(1.-smoothstep(.8,3.75,tail));
  wake=vec3(boat,fan);
  steepness*=1.-.92*lee;
  vec3 tangentArea=cross(dz,dx);
  compression=(1.-tangentArea.y)*steepness;
  swellNormal=normalize(mix(vec3(0.,1.,0.),normalize(tangentArea),steepness));
  lake=vec4(bank,displacement.y,lee,smoothstep(-.035,.64,bank));
}

float square(float x) { return x*x; }
float shade(sampler2D depthMap,mat4 light) {
  vec3 p = (light*vec4(P+vec3(0.,.012,0.),1.)).xyz*.5+.5;
  if(any(greaterThan(abs(p-.5),vec3(.499)))) return 1.;
  vec2 texel = .6/vec2(textureSize(depthMap,0));
  vec4 z = vec4(texture2D(depthMap,p.xy-texel).r,texture2D(depthMap,p.xy+texel).r,
                texture2D(depthMap,p.xy+vec2(texel.x,-texel.y)).r,
                texture2D(depthMap,p.xy+vec2(-texel.x,texel.y)).r);
  return dot(vec4(.25),smoothstep(vec4(-.00024),vec4(.00019),z-p.z));
}

// Gravity-capillary transition. Attenuate frequencies above the local screen bandwidth.
vec2 ripple(vec2 p,vec2 k,float amplitude,float phase) {
  float t = dot(p,k);
  float n = length(k);
  float w = sqrt(n*(9.81+.000074*n*n));
  return (k/n)*amplitude*cos(t-time*w+phase)*(1.-smoothstep(.76,3.5,fwidth(t)));
}
vec3 surfaceNormal(vec2 p,vec2 chop,vec2 breeze) {
  vec2 uv = p+.074*swellNormal.xz+.017*breeze;
  vec2 gradient = ripple(uv,vec2(  6., 35.),.046,3.4)
                + ripple(uv,vec2(-21., 36.),.036,1.2)
                + ripple(uv,vec2( 36., 50.),.041,2.5)
                + ripple(uv,vec2( -6., 69.),.035,3.6)
                + ripple(uv,vec2(-54.,-57.),.029,2.9)
                + ripple(uv,vec2( 48., 94.),.031,5.1)
                + ripple(uv,vec2(-32.,129.),.022,2.9)
                + ripple(uv,vec2(140.,103.),.021,1.3)
                + ripple(uv,vec2( 33.,204.),.017,2.2);
  gradient += chop*vec2(.162,.251);
  gradient += smoothstep(.05,3.,lake.x)*(ripple(uv,vec2(.109,.86),.031,2.54)
            + ripple(uv,vec2(-.67,.203),.019,3.26)
            + ripple(uv,vec2(.846,.51),.027,1.47)
            + ripple(uv,vec2(1.68,2.29),.044,5.84));
  gradient += ripple(uv,vec2( 71.,262.),.026,2.7)
            + ripple(uv,vec2(-191.,131.),.017,4.5);
  gradient *= (.53+.47*lake.w)*(1.-.62*lake.z)*(1.04+.63*breeze.x);
  if (wake.z>0.) {
    float tail = .46-wake.x;
    float d = abs(wake.y)-.34*tail-.031;
    float w = .087+.104*max(0.,tail);
    float h = sin(d*18.+tail*2.7-time*4.2);
    vec2 outward = vec2(-direction.y,direction.x)*sign(wake.y);
    gradient -= .182*exp(-square(d/w))*h*wake.z*(outward+.19*direction);
  }
  return normalize(swellNormal-vec3(gradient.x,0.,gradient.y));
}

// Nearest and second-nearest seeds furnish rounded stones and bright folds of
// refracted sunlight. Their coordinates lie on the bed, below the moving surface.
vec4 cells(vec2 p) {
  vec2 grid = floor(p), f=fract(p);
  vec4 best=vec4(7.,7.,0.,0.);
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) {
    vec2 d=vec2(x,y);
    vec3 seed=textureLod(grain,(grid+d+.5)/256.,0.).rgb;
    vec2 r=d+.08+.84*seed.xy-f;
    float q=dot(r,r);
    if(q<best.x) best=vec4(q,best.x,seed.z,r.x-.68*r.y);
    else best.y=min(best.y,q);
  }
  return best;
}
vec3 shallows(vec2 seabed,vec2 p,float detail,float footprint) {
  vec3 sand=texture2D(grain,seabed*.39).rgb-.5;
  vec4 gravel=cells(seabed*vec2(16.,19.)+.085*sand.xy);
  float radius2=.044+.192*gravel.z;
  float face=gravel.x/radius2;
  float spacing=gravel.y-gravel.x;
  float stoneMask=smoothstep(.0,.07,spacing)*(1.-smoothstep(.65,1.,face));
  float light=.79*sqrt(max(0.,1.-face))+.52*gravel.w/sqrt(radius2);
  vec3 stone=mix(vec3(.052,.059,.057),vec3(.56,.449,.332),fract(gravel.z*9.61));
  stone*=(.24+.97*max(light,0.))*(1.+.67*sand.z);
  float shadow=(gravel.x+.14*gravel.w+.00717)/radius2;
  vec3 silt=vec3(.244,.204,.139)*(1.+.73*sand.y);
  silt*=1.-.63*(1.-smoothstep(.4,1.53,shadow))*smoothstep(.0,.103,spacing);
  silt*=.56+.84*texture2D(grain,seabed*1.89).b;
  vec3 bottom=mix(vec3(.216,.262,.175),mix(silt,stone,stoneMask),detail);
  vec2 warp=texture2D(grain,p*.008+vec2(.00174,-.0016)*time).xy-.5;
  vec2 focus=seabed*4.61+.42*warp;
  focus+=.32*sin(seabed.yx*8.32+time*.94+warp);
  focus+=.16*cos(seabed*12.8-time*1.65+.6*focus.yx);
  vec4 lines=cells(focus);
  float intensity=.87+.41*sin(time*2.1-dot(focus,vec2(.88,1.82)))+.44*warp.y;
  float width=1.+78.*footprint;
  float rays=exp(-25.*(lines.y-lines.x)/width)*intensity/width;
  return bottom*(.91+vec3(7.9,6.,3.7)*rays*detail)+vec3(.336,.197,.079)*rays*detail;
}
vec3 transmission(vec3 v,vec3 n,float light,float footprint) {
  vec3 ray=refract(-v,normalize(mix(swellNormal,n,.59)),.7502);
  float bank=max(0.,lake.x);
  float floorNoise=texture2D(grain,P.xz*.0046).r-.5;
  float depth=max(.009,.018+.218*bank+.051*bank*bank+lake.y*lake.w+bank*.121*floorNoise);
  float path=min(6.,depth/max(.25,-ray.y));
  vec3 scatter=mix(vec3(.007,.382,.324),vec3(.002,.366,.525),smoothstep(.2,3.2,depth));
  scatter=mix(scatter,vec3(.004,.248,.561),smoothstep(2.6,35.,bank));
  float slope=dot(n.xz,vec2(-.28,.96));
  float sheet=smoothstep(-.28,.28,slope);
  scatter*=.428+.642*sheet+.439*smoothstep(-.018,.032,lake.y);
  scatter+=vec3(.005,.051,.022)*smoothstep(.006,.043,lake.y)*sheet;
  vec3 transmitted=scatter;
  if(depth<1.36) {
    vec2 floorPoint=P.xz+ray.xz*path;
    float detail=(1.-smoothstep(.008,.043,footprint))*(1.-smoothstep(.28,.96,depth));
    vec3 bottom=shallows(floorPoint,P.xz,detail,footprint);
    vec3 attenuation=exp(-vec3(3.81,2.35,2.09)*(path+depth*.51));
    transmitted=mix(transmitted,bottom,attenuation*(1.-smoothstep(1.,1.36,depth)));
  }
  return transmitted*mix(vec3(.44,.62,.78),vec3(1.),light);
}

vec3 skyLight(vec3 ray) {
  float angle=atan(ray.x,-ray.z);
  float yaw=angle+.09*sin(2.*angle)+.054*cos(3.*angle);
  float u=.872*fract(.544+(yaw+.394)/1.34639685);
  float h=.154+asin(clamp(ray.y,-1.,1.))*(2.55+.177*ray.z)+.026*ray.x;
  vec3 a=textureLod(mountains,vec2(u,h),3.).rgb;
  vec3 b=textureLod(mountains,vec2(u+.872,h),3.).rgb;
  vec3 env=mix(b,a,smoothstep(0.,.128,u));
  env=mix(env,vec3(.019,.185,.742),smoothstep(.837,.998,h));
  return mix(mountainLight(env,ray),vec3(.211,.324,.476),.68*air.y);
}
vec3 reflection(vec3 v,vec3 n,out vec4 canvas) {
  vec3 ray=reflect(-v,n);
  vec3 sky=skyLight(ray);
  // Reproject the reflected ray into the mirrored scene. Close hulls only
  // travel a short distance along the ray before appearing in the water.
  float reach=mix(.71+.029*length(P-cameraPosition),.89,lake.z+.12*wake.z);
  vec3 p=P+ray*reach;
  p.y=2.*center.y-p.y;
  vec4 clip=projectionMatrix*viewMatrix*vec4(p,1.);
  vec2 uv=.5+.5*clip.xy/max(.001,clip.w);
  float edge=max(abs(uv.x-.5),abs(uv.y-.5));
  vec2 du=clamp(dFdx(uv),vec2(-.028),vec2(.028))*.29;
  vec2 dv=clamp(dFdy(uv),vec2(-.026),vec2(.026))*.29;
  vec4 shore=(texture2D(shoreImage,uv+du+dv)+texture2D(shoreImage,uv-du+dv)
            + texture2D(shoreImage,uv+du-dv)+texture2D(shoreImage,uv-du-dv))*.25;
  float reflected=shore.a*(1.-smoothstep(.45,.5,edge));
  float chalk=smoothstep(.64,.99,min(shore.r,shore.g));
  float linen=sailPath*reflected*smoothstep(.23,.84,shore.r)*(1.-smoothstep(.24,.64,v.y));
  canvas=vec4(shore.rgb*vec3(1.15,.98,.72),linen*(.12+.65*smoothstep(-.045,.193,ray.y)));
  vec3 environment=mix(sky,shore.rgb*(1.+.8*chalk),reflected*.76);
  float horizon=exp(-square((ray.y-.237)*6.1));
  float opening=.58+.27*cos(7.*ray.x-1.8*ray.z)+.15*sin(16.*ray.x+7.2*ray.z);
  return environment*vec3(.95,.93,.82) + vec3(.34,.29,.21)*opening*horizon;
}

// Finite solid angle of the sunlight and the brighter gap between the clouds.
// Slope variance broadens unresolved glints instead of turning them into hot pixels.
float glitter(vec3 n,vec3 v,vec3 l,float variance) {
  vec3 h=normalize(v+l);
  float e=dot(n-h,n-h);
  float m=.0003+variance;
  float halo=pow(max(0.,dot(reflect(-v,n),l)),242.);
  return .00182*exp(-e/m)/m+.118*exp(-e/.005)+.16*halo;
}

// Interpolate through the azimuth seam without a vertical strip of
// over-filtered texels on the reverse shot.
vec3 bandNoise(vec2 p) {
  vec2 a=dFdx(p),b=dFdy(p);
  a.x-=round(a.x);
  b.x-=round(b.x);
  return textureGrad(grain,p,a,b).rgb-.5;
}

// A distant pixel integrates metres of water along the sightline but only
// centimetres across it. Filter in that angular footprint to keep broken
// horizontal facets between the last resolved waves and the opposite bank.
vec3 facets(vec3 v,vec2 drift) {
  float u=atan(v.x,v.z)*.159154943;
  vec2 sky=vec2(u,v.y);
  vec3 bands=bandNoise(sky*vec2(2.,2.36)+drift);
  vec3 lines=bandNoise(sky*vec2(6.,3.72)+drift.yx*1.36+.004*bands.xy);
  vec3 flecks=bandNoise(sky*vec2(14.,5.36)-drift*1.74);
  return .71*bands+.83*lines+.59*flecks;
}

// Slowly changing lanes of wind and cloud shadow are visible in the
// overview. These stay in lake coordinates when the camera turns.
vec3 gusts(vec2 p) {
  p=mat2(.957,.29,-.29,.957)*p;
  vec2 t=vec2(.00017,-.00014)*time;
  vec3 cloud=texture2D(grain,p*.000046+t).xyz-.5;
  vec3 gust=texture2D(grain,p*vec2(.00011,.000224)+.004*cloud.xy+3.1*t).yzx-.5;
  vec3 lanes=texture2D(grain,p*vec2(.00038,.0016)+.003*gust.yz-5.7*t).xyz-.5;
  return .66*cloud+.64*gust+.45*lanes;
}

// Strong reflections bloom into a small four-point star on the brightest
// wavelets. Each patch is fixed in the water, projected at its pixel size.
float flare(vec2 p,float scale,float focus) {
  vec2 coords=p/scale;
  vec4 seed=textureLod(grain,(floor(coords)+.5)/256.,0.);
  vec2 delta=fract(coords)-(.27+.46*seed.xy);
  vec2 a=dFdx(coords),b=dFdy(coords);
  float det=abs(a.x*b.y-b.x*a.y);
  vec2 at=abs(vec2(delta.x*b.y-delta.y*b.x,delta.y*a.x-delta.x*a.y))/max(.0000000001,det);
  at*=720./pixels.y;
  float distance=dot(at,at);
  float core=1.7*exp(-distance*.36)+.22*exp(-distance*.026);
  float spikes=exp(-at.x*.23-at.y*1.69)+exp(-at.y*.31-at.x*1.92);
  float phase=cos(time*(2.+3.5*seed.b)+seed.a*31.4);
  float energy=smoothstep(.87,1.39,seed.b+.64*phase+.28*focus);
  return (core+1.2*spikes)*energy*(1.-smoothstep(.17,.26,length(delta)));
}

void main() {
  vec3 v=normalize(cameraPosition-P);
  vec2 p=P.xz;
  surface(waterline.xy,waterline.z,v);
  float footprint=max(length(dFdx(p)),length(dFdy(p)));
  vec2 breeze=texture2D(grain,p*.0076+vec2(.002,-.001)*time).xy-.5;
  vec2 chop=texture2D(grain,p*vec2(.113,.224)+vec2(.008,-.017)*time+swellNormal.xz*.045).rg-.5;
  vec3 fleck=texture2D(grain,p*vec2(.471,.617)+vec2(.025,.014)*time).rgb-.5;
  chop+=.64*fleck.xy;
  vec3 n=surfaceNormal(p,chop,breeze);
  vec3 local=groundClimate(p);
  vec3 rippling=vec3(0.);
  if(local.y>.001 && footprint<.062)rippling=rainRings(p,footprint)*local.y;
  n.xz+=rippling.xy*.265;
  n.xz+=local.y*(.078*chop+.125*fleck.xy);
  vec2 drift=cameraPosition.xz*vec2(.0025,-.0019)+vec2(.0034,-.0047)*time;
  vec3 chips=facets(v,drift);
  vec3 weather=gusts(p);
  float reach=length(cameraPosition-P);
  float distant=smoothstep(3.,29.,reach)*(1.-smoothstep(.12,.41,v.y));
  float aerial=smoothstep(.11,.39,v.y)*smoothstep(31.,122.,reach);
  vec2 slope=n.xz/max(n.y,.55);
  slope*=1.-.51*distant;
  slope+=chips.xy*vec2(.213,.306)*distant;
  vec3 chopField=texture2D(grain,p*vec2(.000767,.00311)+.003*weather.xy+time*.0014).rgb-.5;
  slope=mix(slope,(weather.xy+.58*chopField.xy)*vec2(.144,.241),.81*aerial);
  n=normalize(vec3(slope.x,1.,slope.y));
  float ndv=clamp(dot(v,n),.024,1.);
  float light=shade(farDepth,farLight)*shade(nearDepth,nearLight);
  vec3 body=transmission(v,n,light,footprint);
  body*=1.+.12*smoothstep(.32,.79,v.y);
  float veil=smoothstep(-.54,.54,weather.z+.53*weather.x);
  body*=1.-(.182-.354*veil)*smoothstep(.0,.7,aerial);
  body+=vec3(.019,.096,.047)*aerial*smoothstep(-.38,.47,weather.y);
  body+=vec3(.254,.318,.357)*aerial*smoothstep(.31,.61,chopField.z+.39*weather.y);
  // Cadmium leaves, cold reflected snow and clear green spring shallows.
  float skyBand=.5+.5*veil;
  vec3 october=body*vec3(.972,.827,.864)+vec3(.127,.018,.002)*skyBand;
  vec3 ice=body*vec3(1.082,.826,.918)+vec3(.061,.099,.172);
  vec3 spring=body*vec3(.894,1.095,.884)+vec3(.029,.038,.033);
  body+=(october-body)*year.x+(ice-body)*year.y+(spring-body)*year.z;
  vec4 canvas;
  vec3 reflected=reflection(v,n,canvas);
  float fresnel=.0204+.9796*pow(1.-ndv,5.);
  float masking=smoothstep(-.19,.06,reflect(-v,n).y);
  vec3 c=mix(body,reflected*vec3(.41,.974,1.),min(.45,.63*fresnel)*(.5+.5*masking)*(1.-.36*distant));
  c*=vec3(1.01,1.117,1.054);
  c=mix(c,canvas.rgb,canvas.a);
  vec3 dn=abs(dFdx(n))+abs(dFdy(n));
  float variance=min(.018,.031*dot(dn,dn));
  float glints=glitter(n,v,sun,variance)+glitter(n,v,normalize(vec3(-.019,.165,-.99)),variance)*1.15;
  float focus=exp(-square((v.x-.019)*14.7))*smoothstep(.28,.94,v.z);
  float lateral=exp(-square((reflect(-v,n).y-.139)*7.1));
  float silver=smoothstep(.392,.607,chips.z-.13*chips.x+.055*focus)*lateral;
  float sweep=1.-smoothstep(.173,.383,v.y);
  float bright=glints/(1.+.43*glints)+silver*(.93+.96*focus)*sweep;
  float stars=flare(p+vec2(.04,-.066)*time,1.28,focus)*smoothstep(4.,8.,reach)*(1.-smoothstep(16.,27.,reach));
  stars+=flare(p.yx+vec2(.12,0.)*time,3.76,focus)*smoothstep(13.,24.,reach)*(1.-smoothstep(36.,58.,reach));
  stars*=1.-smoothstep(.152,.281,v.y);
  vec3 gleam=vec3(1.24,1.09,.87)+vec3(1.247,.119,-.42)*year.x+vec3(-.193,.075,.339)*year.y;
  c+=light*gleam*(bright+stars*1.345)*(1.-.89*air.y-.58*air.x-.44*air.z);
  c*=1.+local.x*vec3(.31,.12,.12)+local.y*vec3(-.231,-.514,-.321)+local.z*year.y*vec3(.32,.084,.271);
  c=mix(c,vec3(.66,.791,.953),local.z*year.y*.23*(.62+.36*breeze.x));
  c+=local.y*vec3(.013,.019,.033)+rippling.z*vec3(.324,.552,.681);

  float tail=.46-wake.x;
  float arm=abs(wake.y)-.34*tail-.031;
  float rim=abs(arm+.024*sin(17.*tail-time*4.2)+.11*chop.x+.051*breeze.y);
  float foamBelt=texture2D(grain,p*vec2(.01,.018)+vec2(.0018,-.0022)*time).b-.5;
  float bubbles=smoothstep(-.31,.23,chop.y+.89*fleck.z+foamBelt*.63);
  float wash=exp(-square(rim/(.036+.063*max(.0,tail))));
  float aft=exp(-square((arm+.22+.04*chop.y)/.071))*smoothstep(.6,1.3,tail);
  float foam=wake.z*(wash+.41*aft)*bubbles*1.4;
  float collar=exp(-square((lake.z-.93)*12.))*smoothstep(-.23,.11,tail);
  // A compressed wave crest breaks into foam as it shoals.
  float breaker=smoothstep(.12,.314,compression)*(1.-smoothstep(.8,2.2,lake.x));
  float spume=texture2D(grain,p*1.45+vec2(.12,-.11)*time).a-.5;
  float whitecap=smoothstep(.014,.037,lake.y)*(.053+.83*breaker)
                *smoothstep(.09,.463,1.17*spume+.27*chop.y+1.06*fleck.z+.26*breeze.y);
  float squall=local.y*smoothstep(.11,.39,lake.y+.11*chop.x)*smoothstep(.17,.481,spume+.53*fleck.r);
  float froth=.58*squall+foam*.89+.46*collar*bubbles+whitecap*lake.w*(1.-lake.z);
  c=mix(c,vec3(.965,1.,.947),clamp(froth,0.,1.));
  gl_FragColor=vec4(aerialWash(c,cameraPosition,-v,reach),1.);
  #include <colorspace_fragment>
}
`

export function installWater(mesh,shared,mountains,fleet) {
  if (!Array.isArray(fleet) || !fleet.length) throw new Error('湖面模型缺少帆船位置')
  const hulls = fleet.map(([x,y,degrees,size])=>{
    const yaw = degrees*Math.PI/180
    return new Vector4(x,-y,Math.cos(yaw)/size,-Math.sin(yaw)/size)
  })
  const {center,coast} = survey(mesh)
  const geometry = basin(mesh)
  const tile = grain()
  const water = new ShaderMaterial({
    name: mesh.material.name,
    defines: {FLEET_SIZE:hulls.length},
    uniforms: {
      ...shared, coverage:{value:1}, mountains:{value:mountains}, grain:{value:tile},
      hulls:{value:hulls}, center:{value:center}, coast:{value:coast}
    },
    vertexShader:vertex, fragmentShader:lighting
  })
  water.addEventListener('dispose',()=>{
    tile.dispose()
    coast.dispose()
  })
  mesh.geometry.dispose()
  mesh.material.dispose()
  mesh.geometry = geometry
  mesh.material = water
}
