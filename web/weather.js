import {
  BufferAttribute, DataTexture, InstancedBufferAttribute, InstancedBufferGeometry,
  LinearFilter, MathUtils, Mesh, RepeatWrapping, ShaderMaterial, Vector3
} from 'three'
import { createRoute } from './route.js'
import { lapSeconds } from './tempo.js'
import { shoreSeasons, skySeasons, yearAt } from './seasons.js'

export const stops = Object.freeze({clear:0, fog:54, autumn:108, rain:149, snow:220, spring:279, summer:0, winter:220})

// The skin, solid locks and individual fine strands see the same sky.
// Tint the painted values together so no moving shadow crosses a cheek.
export const weatherTint=/* glsl */ `
vec3 lakeLight(vec3 paint,vec3 climate) {
  float light=dot(paint,vec3(.26,.61,.13));
  vec3 fog=paint*vec3(.978,1.008,1.09)+vec3(.004,.009,.021);
  vec3 rain=paint*vec3(.666,.756,.912)+vec3(.008,.014,.027);
  rain+=vec3(.084,.114,.134)*smoothstep(.52,1.08,light);
  vec3 snow=paint*vec3(.897,.969,1.091)+vec3(.013,.022,.045);
  return paint+(fog-paint)*climate.x+(rain-paint)*climate.y+(snow-paint)*climate.z;
}
`

// All views sample the same geographic banks. Seasonal weights also
// clear the showers for a camera left moored there into next season.
const climate = /* glsl */ `
uniform vec3 banks[3], air, fronts;
uniform float season;
vec3 groundClimate(vec2 xz) {
  vec3 d = vec3(distance(xz,banks[0].xy),distance(xz,banks[1].xy),distance(xz,banks[2].xy));
  d /= vec3(banks[0].z,banks[1].z,banks[2].z);
  return fronts*(1.-smoothstep(vec3(.35),vec3(1.),d));
}
`

// Aerial light for the two tall banks of precipitation. Low mist is
// integrated against the resolved depth of both the riders and the landscape.
export const atmosphere = /* glsl */ `
${climate}
${skySeasons}
uniform sampler2D vapour;
vec2 passingClouds() {
  float arc=season*6.2831853/${lapSeconds.toFixed(2)};
  return .038*vec2(sin(arc),cos(arc));
}
vec3 billow(vec2 uv) {
  vec3 a=textureLod(vapour,uv,0.).rgb;
  vec3 b=textureLod(vapour,uv*2.37+.172,0.).bgr;
  vec3 c=textureLod(vapour,uv*6.08,0.).gbr;
  return a*.57+b*.31+c*.12;
}
vec2 column(vec3 eye,vec3 ray,float depth,vec3 bank,float slope) {
  vec3 o=eye-vec3(bank.x,2.,bank.y);
  o.y*=slope;
  vec3 d=ray*vec3(1.,slope,1.);
  float q=1./dot(d,d);
  float mid=-dot(o,d)*q;
  vec3 nearLine=o+mid*d;
  float chord=sqrt(q*max(0.,bank.z*bank.z-dot(nearLine,nearLine)));
  return vec2(max(.0,mid-chord),min(depth,mid+chord));
}
vec3 aerialWash(vec3 c,vec3 eye,vec3 ray,float depth) {
  float above=smoothstep(25.,95.,eye.y);
  for(int i=1;i<3;i++) {
    if(fronts[i]<=0.)continue;
    vec3 bank=banks[i];
    vec2 span=column(eye,ray,depth,bank,2.77);
    float len=span.y-span.x;
    if(len>0.) {
      bool wet=i==1;
      float mid=span.x+.5*len;
      vec3 p=eye+ray*mid;
      vec2 uv=p.xz*.00066+vec2(.28,.075)*p.y*.00065-passingClouds();
      vec3 n=billow(uv);
      float d=length(vec3(p.xz-bank.xy,p.y*2.77))/bank.z+.26*(n.g-.5);
      float density=(1.-smoothstep(.21,1.,d))*(.29+1.04*n.x+.25*n.y);
      float range=distance(eye.xz,bank.xy);
      float farBank=mix(1.-.95*smoothstep(165.,307.,range),1.14,above);
      vec3 tint=wet ? mix(vec3(.062,.108,.208),vec3(.201,.407,.558),n.y) :
                      mix(vec3(.133,.256,.473),vec3(.54,.681,.89),n.y);
      float cloud=smoothstep(.392,.736,n.x+.17*n.g);
      tint=mix(tint,wet?vec3(.549,.627,.735):vec3(.79,.871,.966),above*cloud);
      float tau=fronts[i]*(wet?.0106:.0091*year.y)*max(.0,len-2.)*density*farBank;
      c=mix(tint,c,exp(-tau));
    }
  }
  return c;
}
vec3 weatherSky(vec3 c, vec3 eye, vec3 d) {
  c=mountainLight(c,d);
  if(dot(air,vec3(1.))>.0001) {
    vec2 p=eye.xz+d.xz*89./max(.12,d.y+.185);
    vec3 n=billow(p*.000097-passingClouds()*.472);
    float h=smoothstep(.013,.283,d.y);
    float grey=dot(c,vec3(.298,.604,.098));
    float gap=smoothstep(.491,.735,n.r*.77+.23*n.g);
    vec3 light=mix(vec3(1.075,.783,.606),vec3(.346,.716,.951),h);
    c=mix(c,mix(c*vec3(.603,.694,.98),light,.253-.13*grey),air.x);
    vec3 rain=mix(vec3(.067,.119,.274),vec3(.329,.538,.671),n.r);
    rain+=vec3(.208,.218,.206)*gap+vec3(.16,.236,.261)*(1.-h);
    c=mix(c,c*vec3(.25,.281,.303)+rain*.74,air.y);
    vec3 snow=mix(vec3(.966,.765,.744),vec3(.156,.323,.642),h);
    c=mix(c,c*vec3(.683,.661,.733)+snow*.407+gap*.113,air.z);
  }
  return aerialWash(c,eye,d,2200.);
}
`

const shower = /* glsl */ `
vec3 raindrop(vec2 id,int layer,float ahead,out vec3 random) {
  random=textureLod(vapour,(id+.5)/128.,0.).rgb;
  float t=season*(layer==0?512.:768.)/${lapSeconds.toFixed(2)}+random.x;
  vec2 phase=id+floor(t+ahead)*vec2(13.,17.);
  vec2 centre=.314+.372*textureLod(vapour,(phase+.5)/128.,0.).rg;
  return vec3(centre,fract(t+ahead)-ahead);
}
`

// Two independent trains of raindrop impacts. Spreading crests perturb both
// the reflected ray and the tiny glints. Filter the crests at a grazing angle.
export const ripples = /* glsl */ `
${shower}
vec3 rainRings(vec2 p,float footprint) {
  vec3 result=vec3(0.);
  for(int i=0;i<2;i++) {
    float scale=i==0?1.91:3.48;
    vec2 xy=p*scale+vec2(.493,-1.62)*float(i);
    vec3 noise;
    vec3 drop=raindrop(floor(xy),i,.0,noise);
    vec2 offset=fract(xy)-drop.xy;
    float r=length(offset);
    float age=drop.z;
    float radius=(.191+.131*noise.b)*sqrt(age);
    float a=scale*footprint;
    float w=.0051+.39*a;
    float crest=r-radius;
    float ring=1.-smoothstep(w,2.81*w,abs(crest));
    float tail=1.-smoothstep(w,2.3*w,abs(crest+.065));
    float sparkle=dot(offset/max(.001,r),vec2(.649,.761));
    float anisotropy=.25+.75*smoothstep(-.4,.83,sparkle);
    float energy=(1.-smoothstep(.013,.092,a))*(1.-smoothstep(.1,.94,age))*(.46+.71*noise.g);
    float shine=1.-smoothstep(.012,.034+w,r);
    result.xy+=offset/max(.001,r)*(ring-.46*tail)*energy;
    result.z+=((.86*ring+.26*tail)*anisotropy+1.98*shine*(1.-smoothstep(.02,.177,age)))*energy;
  }
  return result;
}
`


// Ground and vegetation keep their own lighting. Snow settles on the raised
// sides of the leaves, stones and roofs; uneven grit breaks up the wet road.
export const groundWeather = /* glsl */ `
${shoreSeasons}
uniform sampler2D puddle;
varying float lane;
uniform vec2 pixels;
uniform bool mirrorPass;
${ripples}
vec3 puddles(vec3 c,vec2 p,float footprint,float wet) {
  float grit=noise2(p*29.);
  float mud=noise2(p*3.12)*.24+noise2(p*1.28)*.46+noise2(p*.671)*.29;
  float gravelBand=noise2(vec2(lane*7.1+p.x*.64,p.x*1.27-p.y*2.11));
  float pool=smoothstep(.485,.604,.79*mud+.24*gravelBand+.041*grit-.128*(1.-wet)+.005*abs(lane));
  vec3 hits=rainRings(p,footprint);
  vec2 uv=gl_FragCoord.xy/pixels;
  float current=(noise2(p*16.+passingClouds()*957.)-.5)*.0036;
  float edge=.0081*(noise2(p*vec2(7.2,61.)+passingClouds()*923.)-.5);
  vec2 q=uv+hits.xy*.0067+vec2(current,edge);
  vec4 image=textureLod(puddle,q,0.);
  vec3 reflected=mix(vec3(.052,.103,.214),vec3(.478,.679,.762),.23*grit+.77*mud);
  reflected=mix(reflected,image.rgb,image.a);
  vec3 gravel=c*vec3(.194,.295,.494)+vec3(.017,.024,.048);
  vec3 slick=mix(gravel,reflected,.129+.63*pool);
  slick*=.928+.134*grit;
  slick+=vec3(.075,.112,.129)*pow(4.*pool*(1.-pool),3.);
  slick+=vec3(.217,.338,.602)*hits.z*(.183+.69*pool);
  slick+=vec3(.416,.572,.691)*smoothstep(.978,.999,grit)*pool;
  return mix(c,slick,wet);
}
vec3 snowdrift(vec3 c,vec3 p,vec3 n,vec3 v,float vis,float frost,float footprint) {
  vec2 uv=p.xz+p.y*vec2(-.278,.621);
  float drift=noise2(.871*uv)*.52+noise2(4.132*uv)*.34+.14*noise2(22.*uv);
  bool twig=style==11||style==12;
  float side=twig ? abs(n.y) : n.y;
  float shelf=smoothstep(.446,.789,side+1.12*(drift-.5));
  float weight=frost*(.794+.37*drift);
  float snow=clamp(weight*shelf,0.,1.);
  float sunlit=smoothstep(-.32,.62,dot(n,sun))*vis;
  float shine=(.34+.661*sunlit)*(.548+.592*drift);
  vec3 pearl=mix(vec3(.091,.219,.486),vec3(.888,.961,1.073),shine);
  pearl+=vec3(.13,.165,.219)*smoothstep(.51,.613,shine)*.434;
  if(style==7 || style==8 || style==25) {
    snow=frost*smoothstep(.126,.42,drift+abs(n.y)-.72);
    if(style==7) {
      // Diffuse blue from the compacted snow; wheel contact and the hems
      // cast their shadows into the coating rather than the dirt beneath.
      float shoulder=smoothstep(.57,.963,abs(lane)+.327*(drift-.5));
      pearl=mix(vec3(.28,.407,.746),vec3(.866,.93,1.045),.56*vis+.31*drift+.147*shoulder)*contact();
      float grit=noise2(uv*157.);
      float grain=.374*noise2(uv*4.2)+.39*grit+.24*noise2(uv*48.);
      pearl*=.81+.39*grain;
      // A narrow compression line begins at the leading tyre. The road
      // mesh supplies the centreline, so it follows the turn behind it.
      vec3 actor=(riderInverse*vec4(p,1.)).xyz;
      float track=1.-smoothstep(.004,.013+footprint,.994*abs(lane)+.0072*(grit-.5));
      float rolled=(1.-smoothstep(.5,.593,actor.x))*smoothstep(-22.,-5.,actor.x);
      pearl*=1.-vec3(.32,.211,.164)*track*rolled;
      snow*=.811+.169*smoothstep(.298,.577,drift+shoulder*.18);
    }
  }
  if(style==29)snow*=.613;
  if(twig)snow=clamp(snow+.099*weight,0.,1.);
  c=mix(c,vec3(.056,.111,.221)*(.26+.64*vis)+c*vec3(.316,.439,.628),(twig?.817:.904)*frost);
  float spark=noise2(uv*162.+v.xz*11.);
  pearl+=vec3(.602,.871,1.112)*smoothstep(.938,.977,spark)*(1.-smoothstep(.002,.009,footprint));
  return mix(c,pearl,snow);
}
vec3 morning(vec3 c) {
  vec3 skyEye=cameraPosition;
  if(mirrorPass)skyEye.y=-.96-skyEye.y;
  vec3 ray=P-skyEye;
  float range=length(ray);
  vec3 d=ray/max(.001,range);
  vec3 positionClimate=groundClimate(P.xz);
  float footprint=max(length(dFdx(P)),length(dFdy(P)));
  float wet=positionClimate.y;
  float frost=year.y*(.877+.123*positionClimate.z);
  c=changingShore(c);
  if(wet>.001) {
    if(style==7 && !mirrorPass && air.y>.001) c=puddles(c,P.xz,footprint,wet);
    else c=mix(c,c*vec3(.541,.692,.818)+vec3(.012,.032,.059),wet);
  }
  if(frost>.001 && part!=10) {
    vec3 n=normalize(N);
    c=snowdrift(c,P,n,-d,irradiance(n),frost,footprint);
  }
  c=mix(c,c*vec3(.484,.592,.842)+vec3(.012,.015,.046),positionClimate.x);
  return aerialWash(c,skyEye,d,range);
}
`

const fallVertex = /* glsl */ `
${climate}
uniform mat4 riderInverse;
uniform vec2 pixels;
attribute vec4 seed;
varying vec2 uvDrop;
varying float density,flake;
float faceCover(vec3 center,vec3 eye,vec3 d) {
  vec3 dir=center-eye;
  float shortest=length(dir-d*dot(dir,d));
  return 1.-smoothstep(.142,.317,shortest);
}
void main() {
  vec3 box=vec3(28.,14.,28.);
  float phase=season/${lapSeconds.toFixed(2)};
  float turn=seed.w*6.2831853;
  float size=fract(257.*seed.x+.51*seed.z);
  #ifdef SNOW
    float sweep=phase*6.2831853*floor(51.+seed.z*48.)+turn;
    float lift=sin(2.*sweep+turn);
    float spin=cos(sweep);
    vec3 rate=vec3(8.,-floor(14.+seed.w*23.),5.);
    vec3 drift=vec3(.31*spin,.075*lift,.45*sin(sweep))+vec3(.49,.02,.256)*sin(31.415927*phase+6.*seed.y);
  #else
    vec3 rate=vec3(35.,-floor(198.+seed.w*73.),11.);
    vec3 drift=vec3(.23,0.,.114)*sin(37.699112*phase+turn);
  #endif
  // Wrap only outside the feathered edge of the cell. Centres travel in
  // world space, so camera motion creates parallax instead of dragging rain.
  vec3 delta=(fract(seed.xyz+rate*phase+(drift-cameraPosition)/box+.5)-.5)*box;
  vec3 p=cameraPosition+delta;
  vec3 view=(viewMatrix*vec4(p,1.)).xyz;
  float z=-view.z;
  float edge=max(abs(delta.y)*2.,length(delta.xz));
  float window=(1.-smoothstep(9.,13.9,edge))*smoothstep(.41,1.52,z);
  vec3 eye=(riderInverse*vec4(cameraPosition,1.)).xyz;
  vec3 ray=normalize(mat3(riderInverse)*delta);
  float guard=max(faceCover(vec3(-.014,1.51,0.),eye,ray),faceCover(vec3(-.81,1.11,.02),eye,ray));
  float front=smoothstep(-.43,.18,length(eye-vec3(-.221,1.2,0.))-z);
  window*=1.-.936*guard*front;
  float px=max(.000001,2.*z/(pixels.y*projectionMatrix[1][1]));
  vec2 q=position.xy;
  #ifdef SNOW
    float span=mix(.0041,.027,pow(size,2.68));
    float width=max(px*1.32,span*(.86+.14*lift));
    view.xy+=q*width;
    float a=turn+sweep;
    uvDrop=mat2(cos(a),sin(a),-sin(a),cos(a))*q;
    density=window*groundClimate(p.xz).z*smoothstep(.0,.035,air.z)*(.627+.371*seed.y)*min(1.,span/width);
    flake=smoothstep(.824,.973,size)*smoothstep(2.,5.,span/px);
  #else
    vec2 along=normalize((mat3(viewMatrix)*(box*rate)).xy+vec2(.00001));
    float span=.00081+.0016*size;
    float width=max(px*1.1,span);
    vec2 axes=vec2(along.y,-along.x);
    view.xy+=axes*width*q.x+along*(.056+.061*seed.y)*q.y;
    uvDrop=q;
    density=window*groundClimate(p.xz).y*smoothstep(.0,.035,air.y)*(.256+.35*size)*min(1.,span/width);
    flake=size;
  #endif
  gl_Position=projectionMatrix*vec4(view,1.);
}
`

const fallFragment = /* glsl */ `
varying vec2 uvDrop;
varying float density,flake;
void main(){
  vec2 p=uvDrop;
  #ifdef SNOW
    float r=length(p);
    float angle=atan(p.y,p.x);
    float spoke=cos(angle*6.);
    float twig=pow(max(.0,spoke),4.);
    float crystal=1.-smoothstep(.134,.337,r-.473*twig);
    float halo=1.-smoothstep(.1,1.,r);
    float core=1.-smoothstep(.383,.77,r);
    float alpha=mix(.192*halo+.808*core,.374*halo+.626*crystal,flake);
    vec3 ink=mix(vec3(.439,.716,1.),vec3(1.156,1.174,1.196),core);
  #else
    float head=smoothstep(-1.,.89,p.y);
    float line=1.-smoothstep(.13,.957,abs(p.x)*(.97-.163*head));
    float alpha=line*sqrt(max(.0,head))*(1.-smoothstep(.839,1.,p.y));
    vec3 ink=mix(vec3(.334,.661,.837),vec3(.871,1.101,1.24),head);
  #endif
  gl_FragColor=vec4(ink,alpha*density);
  #include <colorspace_fragment>
}
`



// The large drops meet the centre and clock of the first ripple train.
// The same impact is visible from the side or from the waterline.
const sprayVertex = /* glsl */ `
${climate}
uniform mat4 riderInverse;
uniform sampler2D vapour;
uniform vec3 wheels;
uniform vec2 pixels;
attribute vec4 seed;
varying vec2 local;
varying float energy,kind;
${shower}
void main() {
  vec2 quad=position.xy;
  mat3 frame=transpose(mat3(riderInverse));
  vec3 body=frame*(-riderInverse[3].xyz);
  local=quad;
  #ifdef TYRES
    // Eject a small fan from each contact patch. The forward motion of
    // the contact frame is subtracted once from each ballistic trajectory.
    float cycle=season*floor(741.+seed.x*397.)/${lapSeconds.toFixed(2)}+seed.y;
    float t=fract(cycle)*.31;
    float size=fract(seed.x*9.714+seed.z);
    float side=seed.z<.5?-1.:1.;
    float water=air.y;
    float lift=.26+.97*pow(size,2.)+.24*water;
    float lateral=side*(.39+.974*abs(seed.z-.5));
    float along=wheels.z*(.46+.78*seed.x);
    vec3 p=vec3(seed.w<.5?wheels.x:wheels.y,.005,.018*side);
    p+=t*vec3(-along,lift-4.905*t,lateral);
    vec3 view=(viewMatrix*vec4(body+frame*p,1.)).xyz;
    float span=(.0013+.0033*seed.z)*(1.+.77*air.z);
    float px=max(.00001,-2.*view.z/(pixels.y*projectionMatrix[1][1]));
    vec2 dir=normalize((mat3(viewMatrix)*frame*vec3(-along,lift-9.81*t,lateral)).xy+vec2(.0001));
    view.xy+=max(px,span)*(quad.x*vec2(dir.y,-dir.x)+quad.y*dir*(1.4+1.7*water));
    energy=(water+.827*air.z)*min(1.,span/px)*smoothstep(.0,.029,t)*(1.-smoothstep(.03,.181,t))*smoothstep(.0,.023,p.y);
    kind=1.;
  #else
    vec2 cell=vec2(float(gl_InstanceID%40),float(gl_InstanceID/40))-20.;
    vec2 id=floor(cameraPosition.xz*1.91)+cell;
    vec3 rnd;
    vec3 drop=raindrop(id,0,.218,rnd);
    vec2 xz=(id+drop.xy)/1.91;
    vec3 u=(riderInverse*vec4(xz.x,body.y,xz.y,1.)).xyz;
    vec3 f=frame[0];
    bool lake=u.z<-4.;
    float bank=1.-smoothstep(1.287,1.564,abs(u.z));
    float road=bank*(1.-smoothstep(3.1,4.39,abs(u.x)));
    float level=lake?-.48:body.y+f.y*u.x;
    float extent=1.-smoothstep(7.2,9.96,distance(cameraPosition.xz,xz));
    energy=extent*air.y*(lake?1.:road);
    float t=drop.z*${lapSeconds.toFixed(2)}/512.;
    vec3 fall=vec3(2.53,-9.23,.713);
    vec3 p=vec3(xz.x,level+.006,xz.y);
    vec3 view=(viewMatrix*vec4(p,1.)).xyz;
    float px=max(.00001,-2.*view.z/(pixels.y*projectionMatrix[1][1]));
    if(t<0.) {
      float streak=.0093+.0027*rnd.z;
      view+=mat3(viewMatrix)*fall*(t+.5*streak*(quad.y-1.));
      vec2 down=normalize((mat3(viewMatrix)*fall).xy+vec2(.0001));
      view.xy+=vec2(down.y,-down.x)*quad.x*max(px*1.13,.00163);
      energy*=.69*smoothstep(-.146,-.075,t)*min(1.,.00163/px);
      kind=1.;
    } else {
      float age=t/(.064+.031*rnd.y);
      float lift=4.*age*(1.-age);
      view.y+=(.013+.019*rnd.z)*max(.0,lift);
      view.xy+=quad*vec2(.014+.027*age,.025)*(.76+.55*rnd.y);
      energy*=.91*(1.-smoothstep(.31,1.,age));
      kind=2.;
    }
  #endif
  if(energy<.006)gl_Position=vec4(0.,0.,2.,1.);
  else gl_Position=projectionMatrix*vec4(view,1.);
}
`

const sprayFragment = /* glsl */ `
varying vec2 local;
varying float energy,kind;
void main() {
  float r=length(local);
  float shine=1.-smoothstep(.16,.99,r);
  if(kind>1.5) {
    float a=abs(local.x);
    float cusp=abs(a-.382-.354*local.y);
    float spur=(1.-smoothstep(.048,.173,cusp))*(1.-smoothstep(.173,.682,abs(local.y+.16)));
    float spark=1.-smoothstep(.039,.193,length(vec2(a-.732,local.y-.692)));
    shine=clamp(.64*spur+.97*spark+.64*shine,0.,1.);
  }
  vec3 ink=mix(vec3(.233,.626,.971),vec3(1.114,1.194,1.26),shine);
  gl_FragColor=vec4(ink,energy*shine);
  #include <colorspace_fragment>
}
`

function falling(name, uniforms, count, random, defines, vertexShader, fragmentShader) {
  const mesh=weatherQuads(name,uniforms,count,defines,vertexShader,fragmentShader)
  const seeds=Float32Array.from({length:4*count},random)
  mesh.geometry.setAttribute('seed',new InstancedBufferAttribute(seeds,4))
  return mesh
}

export function weatherQuads(name, uniforms, count, defines, vertexShader, fragmentShader) {
  const geometry=new InstancedBufferGeometry()
  geometry.setIndex([0,1,2,0,2,3])
  geometry.setAttribute('position',new BufferAttribute(new Float32Array([
    -1,-1,0, 1,-1,0, 1,1,0, -1,1,0
  ]),3))
  geometry.instanceCount=count
  const material=new ShaderMaterial({
    uniforms, defines, vertexShader, fragmentShader,
    transparent:true, depthWrite:false
  })
  const mesh=new Mesh(geometry,material)
  mesh.name=name
  mesh.frustumCulled=false
  mesh.renderOrder=24
  mesh.visible=false
  return mesh
}

export function installWeather(scene,{road,drive},shared) {
  const route=createRoute(road)
  function bank(seconds,radius) {
    const {position}=route.at(route.length*seconds/lapSeconds)
    return new Vector3(position.x,position.z,radius)
  }
  const banks=[bank(stops.fog,128),bank(stops.rain,116),bank(stops.snow,131)]
  const air=new Vector3(),fronts=new Vector3()
  let state=73031
  const random=()=>{
    state=(Math.imul(state,1664525)+1013904223)>>>0
    return state/4294967296
  }
  const bytes=Uint8Array.from({length:128*128*4},()=>256*random())
  const vapour=new DataTexture(bytes,128,128)
  vapour.wrapS=vapour.wrapT=RepeatWrapping
  vapour.magFilter=vapour.minFilter=LinearFilter
  vapour.needsUpdate=true
  const season={value:0},year={value:new Vector3()}
  const uniforms={season,year,fronts:{value:fronts},air:{value:air},banks:{value:banks},vapour:{value:vapour}}
  const wheels={value:new Vector3(drive.hubs[0],drive.hubs[1],route.length/lapSeconds)}
  const sky={...uniforms,wheels,riderInverse:shared.riderInverse,pixels:shared.pixels}
  const rain=falling('Northern bay · rain',sky,48190,random,{},fallVertex,fallFragment)
  const snow=falling('Western woods · snow',sky,71200,random,{SNOW:1},fallVertex,fallFragment)
  const splash=falling('Rain · impacts',sky,40*40,random,{},sprayVertex,sprayFragment)
  const tyres=falling('Wheel spray',sky,257,random,{TYRES:1},sprayVertex,sprayFragment)
  scene.add(rain,snow,splash,tyres)
  const {smoothstep}=MathUtils
  function update(view,eye,seconds) {
    season.value=seconds%lapSeconds
    yearAt(view==='figure'?0:season.value,year.value)
    fronts.set(1,smoothstep(year.value.x,0,.39),smoothstep(year.value.y,0,.42))
    const height=view==='figure'?0:1-smoothstep(eye.y,17,64)
    for(let i=0;i<3;i++) {
      const {x,y,z}=banks[i]
      const distance=Math.hypot(eye.x-x,eye.z-y)
      air.setComponent(i,(1-smoothstep(distance/z,.35,1))*height)
    }
    air.multiply(fronts)
    rain.visible=air.y>0
    snow.visible=air.z>0
    splash.visible=rain.visible
    tyres.visible=rain.visible||snow.visible
    return rain.visible
  }
  return {uniforms,update}
}
