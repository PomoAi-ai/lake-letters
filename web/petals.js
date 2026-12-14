// Small folded petals, complete sakura flowers and palmate maple leaves.
// Three placements share the same cut shapes: on the tree, falling, at rest.
import {
  BufferAttribute, DoubleSide, InstancedBufferAttribute, InstancedBufferGeometry,
  Mesh, ShaderMaterial, Vector3
} from 'three'
import {lapSeconds} from './tempo.js'

function cutting(maple,cluster) {
  const pos=[],pigment=[],faces=[]
  function point(x,y,z,shade,edge) {
    pos.push(x,y,z)
    pigment.push(shade,edge)
    return pos.length/3-1
  }
  function strip(knots,angle,scale) {
    // A raised central vein and independently cupped half blades.
    const c=Math.cos(angle),s=Math.sin(angle)
    let last
    for(const [r,w,z,shade,curl] of knots) {
      const start=pos.length/3
      for(const f of [-1,0,1]){
        const x=w*f*scale,y=r*scale
        point(c*x+s*y,c*y-s*x,z+curl*f*f+.043*f*x*y,shade,f)
      }
      if(last!==undefined)for(let k=0;k<2;k++){
        const j=last+k
        faces.push(j,j+1,j+3,j+1,j+4,j+3)
      }
      last=start
    }
  }
  if(maple) {
    // The shoulders step back twice before the long tip of each lobe.
    const teeth=[[0,.017,0,.41,0],[.181,.087,.034,.39,-.039],[.439,.171,.025,.56,-.08],
      [.413,.084,.031,.63,-.069],[.638,.126,.088,.76,-.088],[.605,.064,.078,.67,-.075],
      [.805,.073,.147,.91,-.079],[.779,.043,.143,.85,-.052],[1,.001,.247,.93,-.002]]
    for(let i=-3;i<=3;i++)strip(teeth,i*.699,1.-i*i*.052)
    strip([[0,.021,.0,.12,0],[.37,.016,.03,.09,0],[.706,.007,.011,.08,0]],Math.PI,1)
  } else {
    const flower=[[0,.019,.0,.13,.0],[.294,.172,.037,.49,.05],[.604,.341,.084,.72,.099],
      [.823,.337,.178,.89,.078],[.961,.204,.237,.96,.047],[.914,.002,.226,.98,.035]]
    const single=[[0,.054,.0,.47,.01],[.25,.294,.026,.62,.1],[.55,.363,.086,.82,.196],
      [.801,.321,.229,.92,.156],[.979,.177,.304,.93,.047],[.903,.001,.247,.97,.023]]
    if(cluster) {
      for(let i=0;i<5;i++)strip(flower,i*1.256637,1.+.083*Math.sin(4.*i))
      const core=point(0,0,.119,2,0)
      for(let i=0;i<=9;i++){
        const a=i*Math.PI*2/9
        const j=point(.157*Math.cos(a),.157*Math.sin(a),.072,2,0)
        if(i)faces.push(core,j-1,j)
      }
    } else strip(single,0,1.)
  }
  const g=new InstancedBufferGeometry()
  g.setAttribute('position',new BufferAttribute(Float32Array.from(pos),3))
  g.setAttribute('tint',new BufferAttribute(Float32Array.from(pigment),2))
  g.setIndex(faces)
  return g
}

const vertex=/* glsl */ `
attribute vec2 tint;
attribute vec4 seed;
#ifndef DRIFT
  attribute vec3 home;
#endif
uniform vec3 year, air;
uniform float season;
uniform mat4 riderInverse;
uniform bool mirrorPass;
uniform vec4 mirrorPlane;
varying vec2 dye;
varying vec3 pt;
varying float glow,ratio;
const float tau=6.283185307;
mat2 rot(float a) {
  float s=sin(a),c=cos(a);
  return mat2(c,s,-s,c);
}
float distanceToFace(vec3 p,vec3 eye,vec3 ray,float depth) {
  vec3 h=p-eye;
  float d=max(.0,dot(h,ray));
  return length(h-ray*d)+max(.0,depth-d-.19);
}
void main() {
  float loop=season/${lapSeconds.toFixed(1)};
  float cycle=tau*loop;
  vec3 blade=position;
  vec3 place;
  float spin=seed.w*tau;
  float tilt=seed.z*tau;
  float ink=fract(seed.y*227.65+.284*seed.w);
  float size=fract(seed.z*57.6+seed.x*3.91);
  float bulb=fract(seed.y*24.76+seed.w*52.);
  #ifdef MAPLE
    float growth=smoothstep(bulb*.824,bulb*.824+.168,year.x);
    float radius=.029+.044*size;
  #else
    float growth=smoothstep(bulb*.824,bulb*.824+.168,year.z);
    float radius=.023+.021*size;
  #endif
  #ifdef DRIFT
    // Give the large tumbling petals a shorter orbit near the road. The back
    // layer stays small, so the foreground keeps a distinct sense of speed.
    float nearWind=step(.72,fract(seed.x*31.731+seed.w));
    vec3 box=mix(vec3(19.,7.8,19.),vec3(12.,6.6,12.),nearWind);
    radius*=1.+.52*nearWind;
    float wave=cycle*floor(113.+129.*fract(seed.w*33.7))+spin;
    float wobble=cycle*floor(46.+seed.z*79.)+tilt;
    float angle=tau*seed.x;
    // Continuous trajectories in world space. Wrap only outside the
    // feathered cell. Flutter recedes and then falls in the eddy.
    vec3 rate=vec3(floor(14.+seed.w*17.),-floor(21.+15.*seed.y),floor(2.+seed.z*5.));
    #ifdef MAPLE
      rate.y-=6.;
    #endif
    vec3 sway=vec3(.315*sin(wobble)+.13*cos(wave),.168*cos(wobble)+.038*sin(wave),
                   .41*cos(wobble+angle)+.119*sin(wave));
    sway+=vec3(.871,.224,.376)*sin(29.*cycle+seed.z*.87);
    vec3 delta=(fract(seed.xyz+rate*loop+(sway-cameraPosition)/box+.5)-.5)*box;
    place=cameraPosition+delta;
    float depth=length(delta);
    float height=(riderInverse*vec4(place,1.)).y;
    growth*=smoothstep(.09,.32,height)*(1.-smoothstep(.36,.495,max(abs(delta.y)/box.y,length(delta.xz)/box.x)));
    growth*=smoothstep(.75,1.68,depth);
    vec3 eye=(riderInverse*vec4(cameraPosition,1.)).xyz;
    vec3 ray=mat3(riderInverse)*normalize(delta);
    float face=min(distanceToFace(vec3(-.018,1.526,0.),eye,ray,depth),
                   distanceToFace(vec3(-.812,1.126,.03),eye,ray,depth));
    growth*=smoothstep(.151,.28,face);
    growth*=1.-.79*air.y;
    blade.y-=.58;
    blade.xy=rot(spin+cycle*floor(61.+seed.y*229.))*blade.xy;
    blade.yz=rot(.918+.684*cos(wave)+tilt)*blade.yz;
    blade.xz=rot(angle+.54*sin(wobble))*blade.xz;
    glow=.88+.22*cos(wave+.38);
  #else
    place=home;
    float range=distance(cameraPosition,home);
    growth*=1.-smoothstep(12.,18.,range);
    #ifdef BRANCH
      float h=max(.0,home.y);
      float lift=.011*min(1.6,h*h);
      place.x+=lift*(sin(home.x*1.63+home.z*3.6+season*2.2)+.53*cos(home.x*5.3+home.z*7.+season*4.72));
      place.z+=lift*.57*cos(home.x*2.61+home.z*2.73+season*2.65);
      blade.xy=rot(spin)*blade.xy;
      blade.yz=rot(tilt+.18*sin(3.48*season+seed.y*23.))*blade.yz;
      blade.xz=rot(seed.x*tau)*blade.xz;
      radius*=1.48;
      glow=.72+.38*seed.y;
    #else
      blade.xy=rot(spin)*blade.xy;
      blade.z*=.364;
      blade.yz=vec2(blade.z,blade.y);
      glow=.738+.249*seed.y;
    #endif
  #endif
  dye=tint;
  ratio=ink;
  pt=place+blade*radius*growth;
  vec3 where=pt;
  if(mirrorPass)where-=2.*dot(mirrorPlane,vec4(where,1.))*mirrorPlane.xyz;
  gl_Position=growth>.012?projectionMatrix*viewMatrix*vec4(where,1.):vec4(3.,3.,3.,1.);
}
`

const fragment=/* glsl */ `
varying vec2 dye;
varying vec3 pt;
varying float glow,ratio;
uniform vec3 air;
uniform sampler2D nearDepth,farDepth;
uniform mat4 nearLight,farLight;
void main() {
  vec3 n=normalize(cross(dFdx(pt),dFdy(pt)));
  float light=abs(dot(n,normalize(vec3(.5,.87,.4))));
  float edge=smoothstep(.73,1.,abs(dye.y));
  #ifdef MAPLE
    float yellow=smoothstep(.14,.87,ratio);
    vec3 heart=mix(vec3(.314,.001,.004),vec3(.608,.109,.003),yellow);
    vec3 tip=mix(vec3(1.207,.063,.009),vec3(1.317,.814,.057),yellow);
    vec3 c=mix(heart,tip,dye.x);
    c+=vec3(.239,.181,.032)*(1.-smoothstep(.025,.086,abs(dye.y)));
    c*=1.-.29*edge;
  #else
    vec3 rose=mix(vec3(.71,.015,.136),vec3(1.122,.321,.442),ratio);
    vec3 tip=mix(vec3(1.146,.574,.712),vec3(1.259,1.056,1.038),ratio);
    vec3 c=mix(rose,tip,dye.x);
    c+=vec3(.079,.078,.07)*(1.-edge);
    if(dye.x>1.)c=vec3(1.331,.624,.029);
  #endif
  c*=glow*(.758+.419*light);
  c*=1.-air.y*vec3(.414,.277,.125);
  #if !defined(DRIFT)
    vec3 p=(farLight*vec4(pt,1.)).xyz*.5+.5;
    if(all(lessThan(abs(p-.5),vec3(.5))))c*=.71+.29*smoothstep(-.0004,.0,texture2D(farDepth,p.xy).r-p.z);
    vec3 q=(nearLight*vec4(pt,1.)).xyz*.5+.5;
    if(all(lessThan(abs(q-.5),vec3(.5))))c*=.49+.51*smoothstep(-.0008,.0,texture2D(nearDepth,q.xy).r-q.z);
  #endif
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}
`

// Keep the flower anchors in tree-local patches. Start each cluster on
// a real vertex of the leaf spray, so it waves with the same breeze.
function crowns(scenery,random) {
  const p=new Vector3(),tufts=[]
  for(const mesh of scenery) {
    const a=mesh.userData.screened
    if(!a||a[2]<.46||a[2]>.91||mesh.material.name!=='Summer garden')continue
    const {position}=mesh.geometry.attributes
    const samples=[]
    const offset=random()
    const budget=a[2]===.63||a[2]===.67?1280:468
    for(let i=0;i<budget;i++) {
      p.fromBufferAttribute(position,Math.floor((i+offset)*position.count/budget)).applyMatrix4(mesh.matrixWorld)
      if(p.y>3.65&&random()>.27)continue
      samples.push(p.x,p.y,p.z)
      if(p.y<3.8 && random()>.35) {
        const t=random()*Math.PI*2
        samples.push(p.x+.041*Math.cos(t),p.y-.032*random(),p.z+.041*Math.sin(t))
      }
    }
    if(samples.length)tufts.push({x:a[0],z:a[1],coverage:mesh.material.uniforms.coverage,points:Float32Array.from(samples)})
  }
  if(!tufts.length)throw Error('岸边的树冠缺少可供着花的网格。')
  return tufts
}

// Sample the five strips of the actual promenade, including the change of
// slope on a bend. The centre line is swept clear, the edges catch drifts.
function floorPatches(scenery,stations,random) {
  const road=scenery.find(m=>m.material.name==='Sun-washed sandy path')
  if(!road)throw Error('找不到供枫叶和花瓣落地的环湖步道。')
  const attr=road.geometry.attributes.position
  const row=(i,j)=>new Vector3().fromBufferAttribute(attr,i+stations*j).applyMatrix4(road.matrixWorld)
  const patches=[]
  let points,block
  for(let i=0;i<stations;i++) {
    const j=(i+1)%stations
    const a=row(i,2),b=row(j,2)
    if(i%16===0){
      points=[]
      block={x:a.x,z:a.z,points}
      patches.push(block)
    }
    const count=4+Math.floor(random()*9)
    for(let k=0;k<count;k++){
      const f=random()
      const shoulder=random()<.5?0:4
      const edge=row(i,shoulder).lerp(row(j,shoulder),f)
      const lane=.028+.94*(1.-random()**2.93)
      const p=a.clone().lerp(b,f).lerp(edge,lane)
      points.push(p.x,p.y+.0019+random()*.0017,p.z)
    }
  }
  return patches.map(o=>({...o,points:Float32Array.from(o.points)}))
}

function bouquet(shared,random,maple,kind,count) {
  const g=cutting(maple,kind==='BRANCH')
  const seeds=Float32Array.from({length:count*4},()=>random())
  g.setAttribute('seed',new InstancedBufferAttribute(seeds,4))
  if(kind!=='DRIFT')g.setAttribute('home',new InstancedBufferAttribute(new Float32Array(count*3),3))
  g.instanceCount=count
  const defines={[kind]:1}
  if(maple)defines.MAPLE=1
  const uniforms={}
  for(const key of ['year','air','season','riderInverse','mirrorPlane','mirrorPass','farDepth','nearDepth','farLight','nearLight'])
    uniforms[key]=shared[key]
  const material=new ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,side:DoubleSide,defines,uniforms})
  const mesh=new Mesh(g,material)
  mesh.name=(maple?'Momiji':'Sakura')+' · '+kind
  mesh.frustumCulled=false
  mesh.visible=false
  return mesh
}

export function fourSeasons(scene,scenery,shared,reflections) {
  let state=918321
  const random=()=>{
    state=(Math.imul(state,1664525)+1013904223)>>>0
    return state/4294967296
  }
  const buds=crowns(scenery,random)
  const path=floorPatches(scenery,shared.stations.value,random)
  // Repacking near patches never changes the species, tint, size or angle
  // of an individual leaf. Its seeds travel with its world-space origin.
  for(const patch of [...buds,...path])
    patch.seeds=Float32Array.from({length:patch.points.length/3*4},()=>random())
  const layers=[]
  for(const maple of [false,true]) {
    for(const kind of ['BRANCH','DRIFT','GROUND']){
      const records=kind==='BRANCH'?buds:kind==='GROUND'?path:null
      const capacity=records?records.reduce((n,a)=>n+a.points.length/3,0):(maple?4600:8520)
      const mesh=bouquet(shared,random,maple,kind,capacity)
      if(kind==='BRANCH')mesh.layers.enable(reflections)
      layers.push({mesh,maple,records})
      scene.add(mesh)
    }
  }
  return (view,eye)=>{
    const year=shared.year.value
    const near=view!=='figure'&&view!=='lake'&&view!=='town'
    for(const {mesh,maple,records} of layers) {
      mesh.visible=near&&(maple?year.x:year.z)>.001
      if(!mesh.visible||!records)continue
      const g=mesh.geometry
      const a=g.attributes.home
      let index=0
      for(const patch of records) {
        if((patch.x-eye.x)**2+(patch.z-eye.z)**2>24*24)continue
        if(patch.coverage && patch.coverage.value<.96)continue
        a.array.set(patch.points,index)
        g.attributes.seed.array.set(patch.seeds,index/3*4)
        index+=patch.points.length
      }
      g.instanceCount=index/3
      mesh.visible=index>0
      if(index) {
        for(const attr of [a,g.attributes.seed]){
          attr.clearUpdateRanges()
          attr.addUpdateRange(0,g.instanceCount*attr.itemSize)
          attr.needsUpdate=true
        }
      }
    }
  }
}
