import { copper } from './copper.js'
import { wetFabric } from './damp.js'
import { blueWind, trailingWind } from './hair.js'
import { fabric, dressStyle } from './fabric.js'
import { indigo, whaleStyle } from './indigo.js'
import {
  BackSide, Box3, DepthTexture, DoubleSide, Frustum, MathUtils, Matrix4, Mesh, MeshBasicMaterial,
  MirroredRepeatWrapping, NearestFilter, OrthographicCamera, ShaderMaterial,
  SphereGeometry, SRGBColorSpace, Vector2, Vector3, Vector4, WebGLRenderTarget
} from 'three'
import { grassVerge } from './meadow.js'
import { fourSeasons } from './petals.js'
import { installWater } from './water.js'
import { atmosphere, groundWeather, installWeather, weatherTint } from './weather.js'
export { galleryLens } from './lens.js'

const sunlight = new Vector3(0.63, 1, 0.47).normalize()
const reflections = 1, moving = 2, fixed = 3, puddleLayer = 4

function shadowMap(renderer, scene, layer, width, size) {
  const radius = width / 2
  const distance = width>100?940:20
  const camera = new OrthographicCamera(-radius, radius, radius, -radius, 0.1, 2*distance)
  camera.layers.set(layer)
  const matrix = { value: new Matrix4() }
  const buffer = new WebGLRenderTarget(size, size, {
    minFilter: NearestFilter, magFilter: NearestFilter,
    depthTexture: new DepthTexture(size, size)
  })
  const ink = new MeshBasicMaterial({ colorWrite: false, side: DoubleSide })
  // Wind moves the same vertices in the shadow and colour passes.
  // Use a single depth pass, including the pedals and the cloth.
  const movingParts=[]
  function include(mesh,wind) {
    const portrait=['head','locks','drop','ribbons','jaw','lid','lower','iris','smile','crease','brow','bowLip','lipGlow'].includes(mesh.userData.rig)
    const depth=wind || portrait ? new ShaderMaterial({
      vertexShader:vertex,fragmentShader:'void main(){gl_FragColor=vec4(0.);}',
      defines:wind?{[wind]:1}:{},uniforms:mesh.material.uniforms,colorWrite:false,side:DoubleSide
    }) : ink
    if(portrait)mesh.portraitDepth=depth
    movingParts.push({mesh,depth,surface:null})
  }
  function cast(center, direction) {
    camera.position.copy(center).addScaledVector(direction, distance)
    camera.lookAt(center)
    camera.updateMatrixWorld()
    matrix.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    if(!movingParts.length)scene.overrideMaterial=ink
    for(const part of movingParts){
      part.surface=part.mesh.material
      part.mesh.material=part.depth
    }
    renderer.setRenderTarget(buffer)
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    for(const part of movingParts)part.mesh.material=part.surface
    scene.overrideMaterial = null
  }
  return { cast, include, depth:{value:buffer.depthTexture}, matrix }
}

const vertex = /* glsl */ `
varying vec3 P;
varying vec3 N;
varying vec3 pigment;
#ifdef COMBED
  attribute vec4 _comb;
  varying vec4 fibres;
#endif
uniform vec3 base;
uniform int stations;
varying float lane;
uniform bool mirrorPass;
uniform vec4 mirrorPlane;
uniform int style;
uniform float time;
#if defined(TRAILING_SILK) || defined(BLUE_WIND)
  uniform vec4 silkBounds;
#endif
#ifdef TRAILING_SILK
  uniform float windPhase;
  ${trailingWind}
#elif defined(BLUE_WIND)
  uniform float anchorHeight;
  ${blueWind}
#endif
void main() {
  mat4 objectFrame=modelMatrix;
  #ifdef USE_INSTANCING
    objectFrame*=instanceMatrix;
  #endif
  vec3 point=position, localNormal=normal;
  #if defined(TRAILING_SILK) || defined(BLUE_WIND)
    vec3 rest=point*silkBounds.w+silkBounds.xyz;
    #ifdef TRAILING_SILK
      point=trail(rest,localNormal,time,windPhase,0.);
    #else
      point=tipWind(rest,localNormal,time,anchorHeight);
    #endif
    point=(point-silkBounds.xyz)/silkBounds.w;
  #endif
  vec4 world=objectFrame*vec4(point,1.);
  #ifdef COMBED
    fibres=_comb;
    if(style==24&&abs(_comb.w)<.01)fibres.xyz=normal;
  #endif
  if(style==11 || style==12) {
    vec2 d=world.xz;
    float h=max(0.,world.y);
    float influence=style==11 ? .011*min(1.6,h*h) : .019*min(.5,h);
    world.x+=influence*(sin(d.x*1.63+d.y*3.6+time*2.2)+.53*cos(d.x*5.3+d.y*7.0+time*4.72));
    world.z+=influence*.57*cos(d.x*2.61+d.y*2.73+time*2.65);
  }
  // Promenade rows correspond to the same 4,096 route stations as the GLB.
  // Perspective-correct interpolation gives a continuous signed lateral UV.
  if(style==7) {
    int band=gl_VertexID/stations-2;
    lane=float(band)*(abs(band)==1?.84:.5);
  } else lane=0.;
  P = world.xyz;
  N = normalize(mat3(objectFrame) * localNormal);
  pigment = base;
  #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
    pigment *= color.rgb;
  #endif
  if(mirrorPass) world.xyz-=2.*dot(mirrorPlane,world)*mirrorPlane.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

const lighting = /* glsl */ `
varying vec3 P;
varying vec3 N;
varying vec3 pigment;
uniform vec3 sun, riderLight;
uniform float time, coverage;
uniform sampler2D nearDepth, farDepth;
#ifdef COMBED
  varying vec4 fibres;
#endif
uniform mat4 nearLight, farLight, riderInverse;
uniform int part;
uniform int style;
uniform int displayMode;
uniform float metal;
uniform float gloss;

float dice(vec2 p) {
  vec3 a = fract(p.xyx * vec3(.1031, .1030, .0973));
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}
float noise2(vec2 p) {
  vec2 f = fract(p), i = floor(p);
  vec2 g = f*f*(3.-2.*f);
  return mix(mix(dice(i), dice(i+vec2(1,0)), g.x),
    mix(dice(i+vec2(0,1)), dice(i+vec2(1,1)), g.x), g.y);
}
float visibility(sampler2D image, vec3 q, float bias) {
  if(any(greaterThan(abs(q-.5), vec3(.499)))) return 1.;
  float illuminated = 0.;
  vec2 unit = 1./vec2(textureSize(image, 0));
  for(int y=-1; y<=1; y++) for(int x=-1; x<=1; x++) {
    float z = texture2D(image, q.xy + vec2(x,y)*unit).r;
    illuminated += smoothstep(-bias, bias, z-q.z+bias);
  }
  return illuminated / 9.;
}
float irradiance(vec3 normal) {
  vec3 projected = (nearLight*vec4(P+normal*.0021,1.)).xyz*.5+.5;
  float litNear = visibility(nearDepth, projected, .000036);
  if(displayMode==1) return litNear;
  vec3 abroad = (farLight*vec4(P+normal*.014,1.)).xyz*.5+.5;
  float wide = visibility(farDepth, abroad, .00016);
  // Soft skylight keeps passing foliage from blacking out the face.
  float canopy = part==3 ? .18 : (part<=6 ? .54 : 1.);
  return litNear * mix(1., wide, canopy);
}

float oval(vec2 p,vec2 extent) {
  vec2 f=p/extent;
  return exp(-dot(f,f));
}
float contact() {
  vec2 road = (riderInverse*vec4(P,1.)).xz;
  vec2 p = vec2(abs(road.x+.087)-.637,road.y);
  return 1.-.69*oval(p,vec2(.088,.029))-.26*oval(p,vec2(.17,.077))
    -.16*oval(road+vec2(.118,.062),vec2(.75,.215));
}

${atmosphere}
${groundWeather}
${weatherTint}
${wetFabric}
vec3 paint() {
  if(style==6) return pigment * 1.32;
  vec3 n = normalize(N);
  vec3 v = normalize(cameraPosition-P);
  if(dot(n,v)<0.) n = -n;
  float view = min(1.,dot(v,n));
  vec3 direct = part<=6 ? riderLight : sun;
  float nl = dot(n,direct);
  float vis = irradiance(n);
  float key = smoothstep(-.236,.325,nl)*vis;
  vec3 localN = mat3(riderInverse)*n;
  if(part==3) {
    float fill = max(0.,dot(localN,normalize(vec3(.658,.76,.67))));
    nl = mix(nl,fill,.76);
    key = .21*key + .79*smoothstep(-.19,.71,fill);
  }
  float up = .5+.5*n.y;
  vec3 value = pigment;
  ${indigo}
  if(style==4) return value * (.99 + .14*key);
  if(style==19){
    vec3 silver=mix(vec3(.247,.139,.108),vec3(.572,.597,.663),smoothstep(-.41,.11,nl));
    float bar=1.-smoothstep(.118,.196,abs(n.y+.051));
    return silver+vec3(.767,.723,.662)*bar*(.796-.657*abs(n.z));
  }
  if(style==20) {
    vec3 glint=reflect(-v,n);
    float lit=clamp(.43*glint.y+.22*abs(glint.z)+.41*max(0.,nl),0.,1.);
    vec3 lacquer=mix(vec3(.003,.078,.075),vec3(.019,.286,.239),smoothstep(.046,.189,lit));
    lacquer*=.86+.32*max(.0,glint.y);
    float band=smoothstep(.49,.556,glint.y)*(1.-smoothstep(.618,.687,glint.y));
    lacquer+=vec3(.447,.692,.579)*(band+.36*pow(1.-view,3.));
    return lacquer*mix(.657,1.02,key);
  }
  if(style==21) {
    vec3 l=normalize(vec3(.336,.752,.396));
    float slope=dot(localN,l);
    float front=smoothstep(-.14,.14,(riderInverse*vec4(P,1.)).z);
    float light=.57*max(.0,slope)+.37*up+.05*key;
    vec3 silk=mix(vec3(.026,.011,.018),vec3(.118,.057,.057),light);
    silk*=mix(.718,1.,front)*mix(.76,1.,vis);
    float grazing=pow(1.-view,3.)*smoothstep(.03,.81,localN.y);
    return silk+vec3(.136,.066,.054)*grazing;
  }
  if(style==22 || style==23) {
    vec3 r=mat3(riderInverse)*reflect(-v,n);
    float latitude=r.y+.081*r.x;
    float horizon=smoothstep(-.097,-.044,latitude);
    float sunspot=dot(r,normalize(vec3(.462,.611,.565)));
    vec3 hull=mix(vec3(.086,.039,.022),vec3(.705,.696,.751),horizon);
    hull+=vec3(.389,.313,.221)*smoothstep(.188,.568,-latitude);
    hull=mix(hull,vec3(.196,.386,.658),.86*smoothstep(.504,.782,latitude));
    hull+=vec3(1.214,1.06,.785)*(1.-smoothstep(.029,.081,abs(latitude-.008)));
    hull+=vec3(.457,.449,.372)*(1.-smoothstep(.011,.058,abs(latitude+.224)));
    float window=(1.-smoothstep(.035,.085,abs(r.x+.344)))*smoothstep(-.32,.476,r.y);
    if(style==22) hull=hull*vec3(1.61,.869,.125)+vec3(.118,.029,.002);
    hull*=.685+.331*key;
    hull+=vec3(1.43,1.215,.931)*(.77*window+smoothstep(.968,.984,sunspot));
    hull+=vec3(.723,.602,.327)*pow(1.-view,4.);
    return hull;
  }
  if(style==10) return value*vec3(1.43,1.16,1.34)+vec3(.028,.004,.008);
  if(style==7) {
    vec2 p=P.xz*11.;
    float sand=noise2(p*.407)*.35+noise2(p*3.2)*.24+noise2(p*11.3)*.4;
    float pebble=noise2(p*8.1+vec2(4.319,.576));
    value*=.947+.121*sand+.094*smoothstep(.662,.728,pebble);
    value+=vec3(.158,.117,.083)*smoothstep(.794,.883,pebble);
    value*=1.-.184*smoothstep(.74,.803,1.-pebble);
    value *= vec3(.85,.86,.92)+sand*vec3(.35,.29,.26);
    vec2 drift = .13*vec2(sin(time*1.4+p.y*.054),cos(time*1.76+p.x*.09));
    float shade = noise2(p*.56+drift)+.40*noise2(p*1.31+drift)+.28*noise2(p*3.1);
    float branch=smoothstep(.326,1.82,abs(P.x+.15)+P.z*.33)*(1.-smoothstep(1.6,4.7,abs(P.z)));
    branch=max(branch,.646*smoothstep(.32,.738,noise2(P.xz*.187)));
    float dapples=smoothstep(.773,.96,shade);
    value *= mix(vec3(1.),vec3(.246,.303,.53),branch*dapples);
    value *= vec3(1.198,1.124,1.215)*contact();
    value *= mix(vec3(.568,.593,.782),vec3(1.),vis);
  } else if(style==8) {
    float fields=noise2(P.xz*.046)*.55+noise2(P.xz*.307)*.32+noise2(P.xz*1.28)*.13;
    float patches=noise2(P.xz*3.)*.59+noise2(P.xz*16.)*.41;
    value *= mix(vec3(.214,.478,.684),vec3(1.69,1.53,1.05),fields*.692+patches*.308);
    value *= .81+.25*noise2(P.xz*67.);
    value *= mix(vec3(.42,.546,.837),vec3(1.),vis);
    float petals=smoothstep(.673,.764,patches)*smoothstep(.36,.61,fields);
    value+=vec3(.23,.167,.047)*petals;
  } else if(style==25 || style==26) {
    // Mineral grain follows the actual wall and disappears below pixel size.
    bool curb=style==25;
    vec2 p=(P.xz+P.y*vec2(-.647,.938))*(curb?7.6:.58);
    float w=length(fwidth(p));
    float chalk=noise2(p*.76)+.61*noise2(p*3.2);
    float fissure=abs(noise2(p*2.4+vec2(.74,2.38))-.522);
    float grit=noise2(p*17.)-.5;
    float mineral=grit*(1.-smoothstep(.016,.093,w))*(curb?.36:.13);
    float lines=(1.-smoothstep(.002,.021+w*.21,fissure))*(1.-smoothstep(.04,.24,w));
    float field=smoothstep(.61,.9,chalk+mineral);
    value*=mix(vec3(.89,.83,.792),vec3(1.09,1.06,1.032),field);
    value*=1.+mineral-.126*lines;
    value+=vec3(.073,.064,.047)*smoothstep(.87,1.21,chalk+1.4*mineral);
    if(!curb) {
      // Distinguish green crowns from the warm plaster in a single street batch.
      float crown=smoothstep(.032,.073,value.g-value.r)*smoothstep(.016,.083,value.g-value.b);
      vec2 spray=(P.xz+P.y*vec2(.616,-.914))*3.33;
      float leaves=.62*noise2(spray)+.38*noise2(spray*3.84);
      float hill=smoothstep(.186,.776,leaves+.22*up-.12);
      vec3 trees=mix(vec3(.57,.723,.893),vec3(1.179,1.29,.87),hill);
      value*=mix(vec3(1.),trees,crown);
      value+=vec3(.189,.23,.032)*smoothstep(.594,.719,leaves)*hill*crown*up;
      value*=mix(vec3(.741,.76,.89),vec3(1.),vis);
    }
    if(curb) {
      float base=1.-smoothstep(.018,.132,P.y+.065*(chalk-.72));
      value*=mix(vec3(1.),vec3(.54,.618,.482),base*field);
    }
  } else if(style==29){
    vec2 b=vec2(P.x-P.z*.43, P.y*.279+P.z*.03);
    float grain=noise2(b*16.1);
    float strip=noise2(b*9.1+grain*.198);
    float tooth=noise2(b*57.)-.5;
    float cuts=smoothstep(.49,.69,strip*.71+grain*.34+tooth*.175);
    value*=mix(vec3(.492,.41,.557),vec3(1.513,1.52,1.381),cuts);
    value*=.886+.33*noise2(b*4.4)+.23*tooth;
  } else if(style==18){
    vec2 p=P.xz+P.y*vec2(.48,1.23);
    float dash=.67*noise2(p*.68)+.33*noise2(p*2.96);
    float brush=.53*noise2(p*.123)+.47*dash;
    value*=mix(vec3(.46,.681,1.28),vec3(1.41,1.26,.77),smoothstep(.19,.74,brush));
    value+=vec3(.186,.216,.04)*smoothstep(.54,.72,dash)*up;
    value+=vec3(.126,.164,.058)*smoothstep(.66,.82,noise2(p*2.73)+.29*dash)*smoothstep(.24,.72,brush);
    value*=mix(vec3(.524,.681,.83),vec3(1.),vis);
  }

  bool skin = style==1;
  bool hair = style==2;
  bool plant = part==8;
  ${copper}
  vec3 ambient = mix(vec3(.47,.312,.36),vec3(.73,.70,.84),up);
  if(plant) ambient *= vec3(.65,.79,.88);
  if(style==2) value*=vec3(.958,.904,.783);
  if(hair) ambient *= vec3(.87,.634,.56);
  if(skin) ambient = mix(vec3(.475,.247,.226),vec3(.731,.609,.632),up);
  vec3 light = vec3(1.06,1.005,.93) * (.91+.22*max(0.,nl));
  if(part>=7) light += vec3(.07,.06,.048);
  vec3 color = value * mix(ambient,light,key);
  vec3 actor=(riderInverse*vec4(P,1.)).xyz;
  if(skin) {
    float plane=dot(localN,normalize(vec3(.681,.705,.412)));
    float form=smoothstep(-.027,.014,plane);
    float under=smoothstep(1.347,1.382,actor.y)*(1.-smoothstep(1.473,1.502,actor.y));
    vec3 tone=mix(vec3(.952,.366,.186),vec3(1.063,.663,.451),.12+.88*form);
    tone*=vec3(1.,.937,.902)+vec3(0.,.049,.058)*vis;
    tone=mix(tone,vec3(.91,.327,.167),under*.8*(1.-.42*vis));
    float edge=1.-smoothstep(.09,.235,view);
    color=mix(tone,vec3(1.111,.829,.544),edge*smoothstep(-.47,.381,localN.y-localN.z));
    color*=mix(vec3(1.),min(vec3(1.03),value/vec3(.96,.624,.418)),.58);
    color+=vec3(.091,.067,.048)*smoothstep(.79,.916,plane)*smoothstep(.658,.884,vis);
  }
  ${fabric}
  if(style==15) {
    float grain=noise2(vec2(actor.x*41.+actor.z*82.,actor.y*1031.+actor.x*61.));
    float knot=noise2((actor.xy+actor.z*.36)*188.);
    float exposure=.5+.5*dot(localN,normalize(vec3(.35,.574,.824)));
    color*=vec3(1.273,1.196,1.028)*(.768+.217*grain+.207*knot)*(.861+.437*exposure);
    color+=vec3(.239,.171,.074)*pow(max(0.,dot(n,normalize(v+direct))),34.)*vis;
  }
  if(style==16) {
    vec3 ref=reflect(-v,n);
    float facet=sin(dot(floor(ref*7.47),vec3(3.19,.587,-2.89)));
    float h=smoothstep(-.16,.82,-ref.y+.327*ref.x);
    color=mix(vec3(.57,.12,.002),vec3(1.08,.686,.012),.08+.91*h)*(.83+.28*facet);
    color+=vec3(1.16,.823,.327)*pow(1.-view,2.5);
    color+=vec3(.242,.211,.026)*smoothstep(.76,.91,abs(facet));
    color+=vec3(.86,.94,1.)*smoothstep(.78,1.,dot(ref,normalize(vec3(.33,.74,.64))));
  }
  if(style==17) {
    float grain=noise2((actor.xy+actor.z)*478.);
    color*=1.102+.112*grain+.268*key;
    color+=vec3(.208,.106,.031)*pow(1.-view,2.31)*vis;
    if(part==2) {
      float petal=smoothstep(.07,.117,dot(localN,normalize(vec3(.67,.74,.37)))+.21*vis);
      color=value*mix(vec3(.967,.689,.388),vec3(1.239,1.072,.769),.283+.717*petal);
      color+=vec3(.113,.126,.026)*pow(1.-view,2.86)*vis;
    }
  }
  if(part<=6 && !skin) {
    float bounce = max(0.,dot(localN,normalize(vec3(-.44,.46,-.79))));
    color += value * vec3(.225,.164,.148)*bounce;
  }
  if(metal>.15) {
    vec3 ref = reflect(-v, n);
    float h = ref.y*.5+.5;
    vec3 city = mix(vec3(.48,.34,.24),vec3(.16,.19,.22),smoothstep(.22,.48,h));
    vec3 reflection = mix(city,mix(vec3(1.75,1.72,1.57),vec3(.37,.75,1.1),h),smoothstep(.46,.55,h));
    float band = smoothstep(.81,.93,sin(h*16.+ref.x*.65))*.5;
    color = mix(color,value*reflection*(1.+band),metal*.82);
  }
  if(gloss>.53 && style!=14 && !skin) {
    float shine = pow(max(0.,dot(n,normalize(v+direct))),mix(38.,152.,gloss));
    color += mix(vec3(1.),value,metal*.65)*gloss*shine*key*1.1;
  }
  float rim = pow(1.-view,3.8)*smoothstep(.04,.68,localN.y-localN.z*.67-localN.x*.38);
  if(part<7 && style!=13 && style!=14 && !skin) color += vec3(.34,.178,.061)*rim;
  if(part<=6) color *= 1.-(1.-smoothstep(.0,.104,view))*.23;
  else if(displayMode==0) {
    float range=length(cameraPosition-P);
    float haze=smoothstep(25.,844.,range)*(1.-smoothstep(85.,410.,cameraPosition.y)*.73);
    color=mix(color,vec3(.213,.513,.838),haze*.516);
  }
  return color;
}

void main() {
  #if defined(SCREENED) && !defined(CLUSTER)
  // Screen-locked coverage keeps all materials of the same tree or house in sync.
  if(coverage<1.) {
    float threshold = fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
    if(threshold>=coverage) discard;
  }
  #endif
  vec3 c=paint();
  if(part>6)c=morning(c);
  else {
    c=raincoat(lakeLight(c,air));
    if(air.y>.0 && (part==2 || style==20 || metal>.31)) {
      vec3 v=normalize(cameraPosition-P);
      float sky=reflect(-v,normalize(N)).y;
      float gleam=smoothstep(.42,.673,sky)*(1.-smoothstep(.72,.93,sky));
      c+=vec3(.103,.175,.231)*gleam*air.y*(part==2?.46:1.);
    }
  }
  float opacity=1.;
  if(part<=6 && mirrorPass)opacity-=smoothstep(.142,1.076,(riderInverse*vec4(P,1.)).y);
  gl_FragColor = vec4(c,opacity);
  #include <colorspace_fragment>
}
`


const backdrop = /* glsl */ `
varying vec3 direction;
${atmosphere}
uniform sampler2D mountains;
uniform bool mirrorSky;
uniform int displayMode;
uniform mat4 riderInverse;

void main() {
  vec3 d = normalize(direction);
  if(mirrorSky)d.y=-d.y;
  vec3 c;
  if(isOrthographic) {
    c=mix(vec3(.963,.905,.799),vec3(.784,.909,.921),smoothstep(-.8,.8,d.y));
  } else if(displayMode==0) {
    float yaw = atan(d.x,-d.z);
    float vertical = .154 + asin(clamp(d.y,-1.,1.))*(2.55+.177*d.z)+.026*d.x;
    float angle = yaw+.09*sin(2.*yaw)+.054*cos(3.*yaw);
    float u=.872*fract(.544+(angle+.394)/1.34639685);
    vec2 texel=vec2(u,vertical);
    vec2 du=vec2(length(dFdx(d))*.69,0.);
    vec2 dv=vec2(0.,length(dFdy(d))*2.27);
    c=textureGrad(mountains,texel,du,dv).rgb;
    if(u<.128) {
      vec3 edge=textureGrad(mountains,texel+vec2(.872,0.),du,dv).rgb;
      c=mix(edge,c,smoothstep(0.,.128,u));
    }
    c = mix(vec3(.019,.185,.742),c,1.-smoothstep(.837,.998,vertical));
    c = mix(c, vec3(.067,.239,.223), 1.-smoothstep(.003,.149,vertical));
    vec3 eye=cameraPosition;
    if(mirrorSky)eye.y=-.96-eye.y;
    c=weatherSky(c,eye,d);
  } else {
    vec3 origin = (riderInverse*vec4(cameraPosition,1.)).xyz;
    vec3 ray = mat3(riderInverse)*d;
    vec2 p = origin.xz + origin.y*ray.xz/max(.0001,-ray.y);
    vec2 a = (vec2(abs(p.x+.087)-.637,p.y))/vec2(.118,.042);
    vec2 b = (p+vec2(.23,.16))/vec2(1.027,.246);
    float shadow = dot(a,a)>16. ? 0. : .64*exp(-dot(a,a));
    shadow += .25*exp(-dot(b,b));
    c = mix(vec3(.97,.84,.66),vec3(.72,.875,.90),smoothstep(-.23,.24,d.y));
    c = mix(c,vec3(.105,.056,.037),shadow);
  }
  gl_FragColor = vec4(c,1.);
  #include <colorspace_fragment>
}
`

function surface(name,part) {
  if(/Silk skin|Apricot porcelain|^Rose$|Rose opal/.test(name)) return 1
  const costume=dressStyle(name,part) || whaleStyle(name,part)
  if(costume)return costume
  if(/Milk and peaches/.test(name))return 4
  if(name==='Cocoa knit')return 21
  if(name.startsWith('Brass h')||name.startsWith('Brass p'))return 22
  if(/Porcelain frills/.test(name))return 27
  if(/Midnight · puff|Velvet · pleats|Ink blue · dress/.test(name))return 28
  if(/Oiled willow|Wicker/.test(name))return 15
  if(name.startsWith('Sun drop'))return 16
  if(/Marigold petals|Daisy · ivory/.test(name))return 17
  if(part===2 && /Kumquat|Copper|Reflected|glints|Filaments/.test(name)) return 2
  if(name==='Painted woodland')return 18
  if(name==='Plane bark')return 29
  if(name==='Summer garden')return 11
  if(name==='Meadow bloom')return 12
  if(/highlight/.test(name)) return 6
  if(part===3 && /Chestnut/.test(name)) return 10
  if(part===3 && /Ink ·|Micro hair|Ear ·/.test(name))return 4
  if(name==='Aegean glaze') return 5
  if(name==='Sun-washed sandy path') return 7
  if(name==='Summer turf') return 8
  if(name==='Glacial limestone') return 25
  if(name==='Painted stucco') return 26
  if(name==='Chrome')return part===5?19:23
  if(name==='Lagoon enamel')return 20
  return 0
}

// A player uses one WebGL context. These immutable meshes only move in
// shaders. Drop their CPU arrays after upload, retaining the bounds and
// attribute layouts. Face studies and joint animation still need their data.
function releaseArray() { this.array = null }

function staticBuffers({index, attributes}) {
  index.onUpload(releaseArray)
  for (const attr of Object.values(attributes)) {
    const buffer = attr.isInterleavedBufferAttribute ? attr.data : attr
    buffer.onUpload(releaseArray)
  }
}

export function lightExhibit(renderer, scene, model, mountains) {
  const near = shadowMap(renderer,scene,moving,3.35,2048)
  const far = shadowMap(renderer,scene,fixed,900,4096)
  const center = new Vector3(), light = new Vector3(), inverse = new Matrix4()
  const displayMode = {value:0}
  const lake = new WebGLRenderTarget(1440,864,{colorSpace:SRGBColorSpace})
  const puddle = new WebGLRenderTarget(960,576,{colorSpace:SRGBColorSpace})
  const mirrorPlane=new Vector4(0,1,0,.48)
  const shared = {
    stations:{value:model.userData.road.length}, puddle:{value:null}, mirrorPlane:{value:mirrorPlane},
    time:{value:0}, riderInverse:{value:inverse}, riderLight:{value:light},
    mirrorPass:{value:false}, shoreImage:{value:null}, pixels:{value:new Vector2()},
    nearDepth:near.depth, nearLight:near.matrix,
    farDepth:far.depth, farLight:far.matrix, sun:{value:sunlight}, displayMode
  }
  const weather=installWeather(scene,model.userData,shared)
  Object.assign(shared,weather.uniforms)
  const scenery = [], reflected = [], obscurers = new Map()
  const reflection = new Matrix4().makeScale(1,-1,1).setPosition(0,-.96,0)
  const reflectedClip = new Matrix4()
  const reflectedView = new Frustum()
  const bounds = new Box3()
  let hullPositions
  model.updateWorldMatrix(true,true)
  model.traverse(mesh=>{
    if(!mesh.isMesh) return
    const {part,screened} = mesh.userData
    if(!part) throw new Error('模型中缺少分区信息')
    const ink = mesh.material
    const style = surface(ink.name,part)
    if(part>6) scenery.push(mesh)
    if(style===7 && mesh.geometry.attributes.position.count!==5*shared.stations.value)throw new Error('步道网格与天气区域的环湖坐标不一致')
    if(style===5) {
      installWater(mesh,shared,mountains,model.userData.fleet)
      hullPositions=mesh.material.uniforms.hulls
      return
    }
    if(part>6 || mesh.geometry.attributes._comb || ink.name.startsWith('Filaments')) staticBuffers(mesh.geometry)
    // The 0.1–0.3 mm filaments remain in the colour pass. Each lock's
    // underlying solid casts its shadow at the 1.64 mm shadow texel pitch.
    if(part<=6) {
      // A shallow wet road reflects the cycle and the rider below the waist.
      // Keep the high-density heads and the basket out of this pass.
      if(part===4||part===5||['legs','pedalR','pedalL','skirt','body'].includes(mesh.userData.rig))mesh.layers.enable(puddleLayer)
      if(!ink.name.startsWith('Filaments')) mesh.layers.enable(moving)
    } else if(part!==10 || !mesh.userData.rig) mesh.layers.enable(fixed)
    if(part===9 || part===10 || part===8 || style===8) {
      mesh.layers.enable(reflections)
      if(mesh.frustumCulled) reflected.push(mesh)
    }
    let coverage = {value:1}
    if(screened) {
      const key = screened.join(',')
      if(!obscurers.has(key)) obscurers.set(key,{anchor:screened,top:-Infinity,part,coverage})
      const group = obscurers.get(key)
      coverage = group.coverage
      group.top = Math.max(group.top,bounds.setFromObject(mesh).max.y)
    }
    mesh.material = new ShaderMaterial({
      name:ink.name,
      defines:screened ? {SCREENED:1} : mesh.geometry.attributes._comb ? {COMBED:1} : {},
      uniforms:{
        ...shared, coverage,
        base:{value:ink.color}, metal:{value:ink.isMeshBasicMaterial?0:ink.metalness},
        gloss:{value:ink.isMeshBasicMaterial?0:1-ink.roughness}, part:{value:part}, style:{value:style}
      },
      side:DoubleSide, vertexColors:Boolean(mesh.geometry.attributes.color),
      vertexShader:vertex, fragmentShader:lighting
    })
    // Keep the dense copper and indigo meshes in their compressed rest pose.
    const wind=mesh.userData.rig==='locks'?'TRAILING_SILK':mesh.userData.rig==='dsWave'?'BLUE_WIND':''
    if(wind) {
      mesh.material.defines[wind]=1
      mesh.material.uniforms[wind==='TRAILING_SILK'?'windPhase':'anchorHeight']={value:0}
      mesh.material.uniforms.silkBounds={value:new Vector4(...mesh.position.toArray(),mesh.scale.x)}
      mesh.frustumCulled=false
    }
    if(part<=6 && !ink.name.startsWith('Filaments'))near.include(mesh,wind)
    ink.dispose()
  })
  const meadow=grassVerge(scene,scenery,model.userData.plantings)
  const petals=fourSeasons(scene,scenery,shared,reflections)
  // Only the landscape is baked. The rider casts a fresh shadow at each pose.
  far.cast(new Vector3(0,0,-208),sunlight)
  mountains.colorSpace = SRGBColorSpace
  mountains.wrapS = MirroredRepeatWrapping
  const sky = new Mesh(new SphereGeometry(1,32,18),new ShaderMaterial({
    side:BackSide, depthWrite:false,
    uniforms:{...weather.uniforms,mirrorSky:shared.mirrorPass, mountains:{value:mountains}, displayMode, riderInverse:shared.riderInverse },
    vertexShader: /* glsl */ `
      varying vec3 direction;
      void main(){
        if(isOrthographic){
          direction=vec3(position.xy*1.6,1.);
          gl_Position=vec4(direction,1.);
          return;
        }
        direction=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }
    `,
    fragmentShader:backdrop
  }))
  sky.layers.enable(reflections)
  sky.frustumCulled = false
  sky.renderOrder = 10
  scene.add(sky)
  // Hold the water close-up still during playback. On a jump, moor the
  // camera off the selected bank, beyond the rocky shelf at the western inlet.
  const mooring=new Matrix4(), position=new Vector3()
  return (view,camera,target,seconds,rider,hulls,repositionWater) => {
    if(view==='water') {
      if(repositionWater) {
        const p=rider.position
        const bank=weather.uniforms.banks.value.find(b=>Math.hypot(b.x-p.x,b.y-p.z)<b.z)
        mooring.identity()
        if(Math.hypot(p.x,p.z)>10) {
          const x=bank?bank.x:p.x, z=bank?bank.y:p.z
          const yaw=Math.atan2(x,z+208)
          position.set(0,0,bank?-26:-44).applyMatrix4(mooring.makeRotationY(yaw))
          mooring.setPosition(position.x+x,0,position.z+z)
        }
      }
      camera.position.applyMatrix4(mooring)
      camera.lookAt(target.applyMatrix4(mooring))
      camera.updateMatrixWorld()
    }
    hullPositions.value=hulls
    displayMode.value = view==='figure'?1:0
    shared.time.value = seconds
    const wet=weather.update(view,camera.position,seconds)
    rider.updateWorldMatrix(true,false)
    inverse.copy(rider.matrixWorld).invert()
    center.set(-.06,.9,0).applyMatrix4(rider.matrixWorld)
    light.copy(sunlight).transformDirection(rider.matrixWorld).lerp(sunlight,.78).normalize()
    near.cast(center,light)
    const eye = camera.position
    const distance = Math.max(.001,Math.hypot(eye.x-target.x,eye.z-target.z))
    const x=(eye.x-target.x)/distance, z=(eye.z-target.z)/distance
    const axes=rider.matrixWorld.elements
    const floor = Math.max(rider.matrixWorld.elements[13]+.05,target.y-eye.distanceTo(target)/camera.projectionMatrix.elements[5])
    for(const {anchor:[cx,cz,r],top,part,coverage} of obscurers.values()) {
      coverage.value = 1
      if(displayMode.value!==0 || view==='water' || view==='lake' || view==='town') continue
      const px=cx-target.x, pz=cz-target.z
      const ahead = px*x+pz*z
      const offset = Math.abs(px*z-pz*x)
      // Keep low flowers when the sightline clears them, even in a close-up.
      const height = floor+(eye.y-floor)*MathUtils.clamp((ahead-r)/distance,0,1)
      const flowers = part===8 && top-axes[13]<.93
      coverage.value *= 1.-MathUtils.smoothstep(ahead,.03,.26)
        * (1-MathUtils.smoothstep(offset,r+(flowers?.128:.451),r+(flowers?.296:.753)))
        * (1-MathUtils.smoothstep(ahead-r,distance,distance+.4))
        * MathUtils.smoothstep(top-height,-.12,.09)
    }
    for(const mesh of scenery) mesh.visible = view!=='figure' && mesh.material.uniforms.coverage.value>.001
    meadow(view,camera)
    petals(view,eye)
    if(view==='figure') return
    // Mirror the boats and arcades about the water plane. Distort in lake coordinates.
    const mask = camera.layers.mask, alpha = renderer.getClearAlpha()
    shared.pixels.value.set(renderer.domElement.width,renderer.domElement.height)
    shared.mirrorPass.value=true
    shared.shoreImage.value=null
    shared.puddle.value=null
    renderer.setClearAlpha(0)
    if(wet) {
      // Match the tangent of the path at the axles. Banking the bicycle
      // must not bank the surface of its reflection.
      const run=Math.hypot(axes[0],axes[2])
      mirrorPlane.set(-axes[0]*axes[1]/run,run,-axes[2]*axes[1]/run,0)
      mirrorPlane.w=-(mirrorPlane.x*axes[12]+mirrorPlane.y*axes[13]+mirrorPlane.z*axes[14])
      camera.layers.set(puddleLayer)
      renderer.setRenderTarget(puddle)
      renderer.render(scene,camera)
      mirrorPlane.set(0,1,0,.48)
      shared.puddle.value=puddle.texture
    }
    camera.layers.set(reflections)
    // Mirror the camera frustum for the lake pass. The 6 cm margin
    // includes the leaf and grass displacement in the vertex shader.
    reflectedClip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(reflection)
    reflectedView.setFromProjectionMatrix(reflectedClip)
    for(const plane of reflectedView.planes) plane.constant+=.06
    for(const mesh of reflected) {
      if(mesh.visible && reflectedView.intersectsObject(mesh)) mesh.layers.enable(reflections)
      else mesh.layers.disable(reflections)
      mesh.frustumCulled=false
    }
    renderer.setRenderTarget(lake)
    renderer.render(scene,camera)
    renderer.setClearAlpha(alpha)
    renderer.setRenderTarget(null)
    for(const mesh of reflected) mesh.frustumCulled=true
    camera.layers.mask=mask
    shared.mirrorPass.value=false
    shared.shoreImage.value=lake.texture
  }
}
