// Local check of the quantised scene used by the viewer.
import { readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { Box3, Line3, Texture, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { ConvexHull } from 'three/addons/math/ConvexHull.js'
import { regatta, lapSeconds } from '../web/motion.js'
import { installWater } from '../web/water.js'
import { installWeather, stops } from '../web/weather.js'
import { createRoute } from '../web/route.js'

const file=process.argv[2]
assert(file,'请指定场景 GLB')
const bytes=readFileSync(file)
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const fixtures=[]
let water,bank
scene.traverse(o=>{
  if(!o.isMesh) return
  if(o.material.name==='Aegean glaze') water=o
  if(o.material.name==='Shallows') bank=o
  if(o.userData.part===10 && !o.userData.rig) fixtures.push(o)
})
assert(water && bank && fixtures.length,'缺少岸线、水体或码头')
const fleet=scene.userData.fleet
assert.equal(fleet.length,6,'船队数量不符')

function world(mesh) {
  const p=mesh.geometry.attributes.position
  return Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld))
}
const [origin,...rim]=world(water)
const n=rim.length
const indices=water.geometry.index.array
assert.equal(indices.length,3*n)
for(let i=0;i<n;i++) {
  assert(indices[3*i]===0 && indices[3*i+1]===i+1 && indices[3*i+2]===(i+1)%n+1,'水面三角扇未闭合')
}
const flat=p=>p.setY(0)
const center=flat(origin.clone())
const turn=p=>(1+Math.atan2(p.x-center.x,p.z-center.z)/(2*Math.PI))%1
function bearingSteps(ring) {
  const angles=ring.map(turn)
  const deltas=angles.map((a,i)=>i+1<n?angles[i+1]-a:angles[0]+1-a)
  assert(Math.min(...deltas)>0,'量化后岸线的方位角出现回折')
  return Math.min(...deltas)
}

// Cut the real ledge triangles at the water plane, including the diagonals
// across each quad. A nominal route radius misses the rocky headlands.
const shore=[],docks=[]
function edges(mesh,cut) {
  const v=world(mesh),idx=mesh.geometry.index.array
  if(!cut) v.forEach(flat)
  for(let t=0;t<idx.length;t+=3) {
    const slice=[]
    for(let j=0;j<3;j++) {
      const a=v[idx[t+j]],b=v[idx[t+(j+1)%3]]
      if(!cut) docks.push(new Line3(a,b))
      else if((a.y<origin.y)!==(b.y<origin.y))
        slice.push(flat(a.clone().lerp(b,(origin.y-a.y)/(b.y-a.y))))
    }
    if(slice.length) shore.push(new Line3(...slice))
  }
}
edges(bank,true)
for(const mesh of fixtures) edges(mesh,false)
assert.equal(shore.length,n*2,'浅滩未形成完整水线')

// Read back the same survey and adaptive fan that WebGL will receive.
installWater(water,{},new Texture(),fleet)
const data=water.material.uniforms.coast.value.image.data
const corrected=rim.map((_,i)=>new Vector3(data[4*i],0,data[4*i+1]).add(center))
const lookup=rim.map((_,i)=>i+data[4*i+2]*n)
lookup.push(lookup[0]+n)
let offset=0
for(let i=0;i<n;i++) {
  assert(lookup[i+1]>lookup[i],'相机方位逆映射不单调')
  const j=Math.floor(lookup[i])
  const p=corrected[j].clone().lerp(corrected[(j+1)%n],lookup[i]-j).sub(center)
  const theta=2*Math.PI*i/n
  offset=Math.max(offset,Math.abs(p.x*Math.cos(theta)-p.z*Math.sin(theta)))
}
const rays=water.geometry.attributes.position
const sectors=[]
for(let i=0;i<rays.count;i++) if(rays.getY(i)===1) {
  const x=rays.getX(i)
  sectors.push(x*(.044+3.824*x*x))
}
sectors.push(sectors[0]+1)
const maxStep=n*Math.max(...sectors.slice(1).map((x,i)=>x-sectors[i]))
// Fractional endpoints can straddle the two neighbouring sample intervals.
// All intermediate chords lie in the convex hull of these endpoint pairs.
const span=Math.ceil(maxStep)+1
const points=shore.flatMap(e=>[e.start,e.end]).sort((a,b)=>turn(a)-turn(b))
let coverage=Infinity,seam=0
for(let i=0,j=0;i<points.length;i+=2) {
  const p=points[i]
  seam=Math.max(seam,p.distanceTo(points[i+1]))
  while(j+1<n && turn(corrected[j+1])<=turn(p)) j++
  for(let length=1;length<=span;length++) for(let k=j-length+1;k<=j;k++) {
    const a=corrected[(k+n)%n],b=corrected[(k+length)%n]
    const margin=((b.z-a.z)*(p.x-a.x)-(b.x-a.x)*(p.z-a.z))/a.distanceTo(b)
    coverage=Math.min(coverage,margin)
  }
}
const {min,max}=new Box3().setFromPoints(points)
console.log('岸线',n,'段，水位',origin.y.toFixed(3),'m，最小方位步长',
  bearingSteps(rim).toFixed(8),'圈，扩边后',bearingSteps(corrected).toFixed(8),'圈')
console.log('水线接缝最大误差',seam,'m，逆映射横向偏差',offset.toFixed(6),'m')
console.log('水线范围 X/Z（米）',[min.x,max.x],[min.z,max.z],'最小覆盖余量',coverage.toFixed(4),'m')
assert(seam<.0001,'岸坡水线未闭合')
assert(coverage>0,'水面未完整覆盖岸线')

// Measure horizontal clearances to real mesh edges, including the buoys.
// The outer 3D vertices suffice for every heeled boat's convex footprint.
const race=regatta(scene)
const step=.25
const craft=race.groups.map((group,i)=>{
  const [x,y,,,radius]=fleet[i]
  const keel=new Vector3(x,origin.y,-y)
  const shell=new ConvexHull().setFromObject(group)
  const vertices=new Set()
  for(const {edge} of shell.faces)
    for(const e of [edge,edge.next,edge.prev]) vertices.add(e.head().point)
  // Even the mast must fit. Enlarge the bounding sphere by the maximum
  // keel travel to the nearest sampled pose, independent of roll/pitch.
  const safety=Math.max(...Array.from(vertices,p=>p.distanceTo(keel)))+Math.PI*Math.abs(radius)*step/lapSeconds
  return {group,keel,vertices,safety,shore:Infinity,dock:Infinity,other:Infinity}
})

function footprint(vessel) {
  const points=Array.from(vessel.vertices,p=>flat(p.clone().applyMatrix4(vessel.group.matrixWorld)))
  points.sort((a,b)=>a.x-b.x || a.z-b.z)
  function chain(order) {
    const side=[]
    for(const p of order) {
      while(side.length>=2) {
        const a=side.at(-2),b=side.at(-1)
        if((b.x-a.x)*(p.z-a.z)>(b.z-a.z)*(p.x-a.x)) break
        side.pop()
      }
      side.push(p)
    }
    side.pop()
    return side
  }
  const hull=chain(points).concat(chain(points.reverse()))
  return hull.map((p,i)=>new Line3(p,hull[(i+1)%hull.length]))
}

function batches(lines) {
  const groups=[]
  for(let i=0;i<lines.length;i+=256) {
    const edges=lines.slice(i,i+256)
    groups.push({edges,box:new Box3().setFromPoints(edges.flatMap(e=>[e.start,e.end]))})
  }
  return groups
}
const bankSections=batches(shore),landings=batches(docks)
const scratch=new Vector3()
const gap=(p,e)=>e.closestPointToPoint(p,true,scratch).distanceTo(p)
function compare(boat,sections,best) {
  for(const {edges,box} of sections) {
    if(box.distanceToPoint(boat.position)>best+boat.safety) continue
    for(const e of edges) {
      const distance=gap(boat.position,e)
      assert(distance>boat.safety,'帆船安全包络触及障碍')
      if(distance>best+boat.radius) continue
      for(const side of boat.sides)
        best=Math.min(best,gap(side.start,e),gap(e.start,side),gap(e.end,side))
    }
  }
  return best
}
let closure=0
for(let t=0;t<=lapSeconds;t+=step) {
  race.step(t)
  for(const [i,vessel] of craft.entries()) {
    vessel.group.updateMatrixWorld(true)
    const {x,y}=race.hulls[i]
    vessel.position=new Vector3(x,0,y)
    const pivot=flat(vessel.keel.clone().applyMatrix4(vessel.group.matrixWorld))
    assert(pivot.distanceTo(vessel.position)<.0001,'水面尾迹脱离船体')
    if(t===lapSeconds) closure=Math.max(closure,pivot.distanceTo(flat(vessel.keel.clone())))
    vessel.sides=footprint(vessel)
    vessel.radius=Math.max(...vessel.sides.map(e=>e.start.distanceTo(vessel.position)))
    vessel.shore=compare(vessel,bankSections,vessel.shore)
    vessel.dock=compare(vessel,landings,vessel.dock)
    for(let j=0;j<i;j++) {
      const other=craft[j]
      const d=vessel.position.distanceTo(other.position)
      assert(d>vessel.safety+other.safety,'船间连续净距不足')
      if(d>Math.max(vessel.other,other.other)+vessel.radius+other.radius) continue
      const pair=compare(vessel,batches(other.sides),Math.max(vessel.other,other.other))
      vessel.other=Math.min(vessel.other,pair)
      other.other=Math.min(other.other,pair)
    }
  }
}
assert(closure<.0001,'帆船平面轨迹未闭合')
console.log('航程',lapSeconds,'s，采样间隔',step,'s，平面首尾误差',closure,'m')
for(const boat of craft)
  console.log(boat.group.name,'船体水平凸包最小净距（米），岸、码头与浮标、其他船',
    ...[boat.shore,boat.dock,boat.other].map(d=>d.toFixed(3)))

// Check the geographic regions with the rider at road level. A cut in air
// density would be visible even when the steps of the rain shader are smooth.
const route=createRoute(scene.userData.road)
const weather=installWeather(scene,scene.userData,{})
const air=weather.uniforms.air.value
const sections=['fog','rain','snow'].map(name=>({name,enter:Infinity,leave:-Infinity,peak:0}))
const year=weather.uniforms.year.value
const landmarks=new Map([
  [stops.summer,[0,0,0]], [stops.fog,[0,0,0]], [stops.autumn,[1,0,0]],
  [stops.rain,[1,0,0]], [stops.winter,[0,1,0]], [stops.spring,[0,0,1]], [lapSeconds,[0,0,0]]
])
const last=new Vector3(), phase=new Vector3()
let jump=0, transition=0
for(let t=0;t<=lapSeconds;t+=step) {
  const {position}=route.at(route.length*t/lapSeconds)
  position.y+=1.5
  weather.update('ride',position,t)
  assert(air.toArray().filter(a=>a>0).length<=1,'沿岸天气区域不应叠在一起')
  if(t===0||t===lapSeconds)assert.equal(air.lengthSq(),0,'晴天起点与终点应当衔接')
  const color=year.toArray()
  assert(color.every(a=>a>=0)&&color.reduce((a,b)=>a+b)<=1,'季节权重应可连续混合')
  transition=Math.max(transition,phase.distanceTo(year))
  phase.copy(year)
  if(landmarks.has(t)){
    assert.deepEqual(color,landmarks.get(t),'路段与季节不符 '+t)
    weather.update('figure',position,t)
    assert.equal(year.lengthSq()+air.lengthSq(),0,'定妆需要中性光线')
    weather.update('ride',position,t)
    assert.deepEqual(year.toArray(),color,'返回同一时刻的季节不一致')
  }
  jump=Math.max(jump,last.distanceTo(air))
  last.copy(air)
  sections.forEach((bank,i)=>{
    const strength=air.getComponent(i)
    if(strength>.01) {
      bank.enter=Math.min(bank.enter,t)
      bank.leave=t
      bank.peak=Math.max(bank.peak,strength)
    }
    if(t===stops[bank.name]){
      assert(strength>.99,'天气入口未落在对应区域的中心')
    }
  })
}
assert(transition<.025,'季节切换出现跳变')
console.log('夏秋冬春与夏日回环，6 站及定妆复位通过，每 0.25 秒权重变化最大向量长度',transition.toFixed(4))
assert(jump<.05,'局地气候强度突变')
console.log('随行天气，每 0.25 秒的强度最大变化',jump.toFixed(4))
for(const s of sections){
  assert(s.peak>.99&&s.enter<stops[s.name]&&stops[s.name]<s.leave)
  console.log(s.name,'1% 以上，车身前进轴的近似区域（秒）',s.enter,s.leave)
}
// Unlike the tracking camera, a water close-up stays at the selected
// mooring during playback. The next season must clear the old shower.
for(const [i,start,finish] of [[1,'rain','winter'],[2,'snow','spring']]) {
  const bank=weather.uniforms.banks.value[i]
  const eye=new Vector3(bank.x,1.5,bank.y)
  weather.update('water',eye,stops[start])
  assert.equal(air.getComponent(i),1,'湖面近景的降水缺失')
  weather.update('water',eye,stops[finish])
  assert.equal(air.getComponent(i),0,'换季后固定湖面仍有上一季的降水')
}
console.log('水面近景保持原地时，入冬停雨、入春停雪')
