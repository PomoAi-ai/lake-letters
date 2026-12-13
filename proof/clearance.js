// Sample the moving, deformed meshes in metres. No change to the player.
import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {Matrix4,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {cycle,lapSeconds} from '../web/motion.js'

const [file]=process.argv.slice(2)
const b=readFileSync(file)
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
scene.traverse(o=>{if(o.isMesh)o.material.uniforms={}})
const player=cycle(scene,{highQuality:false})
const node=name=>scene.getObjectByName(name)
const world=new Matrix4()
const p=new Vector3()
function scan(group,space,gap,step=1) {
  for(const mesh of node(group).children){
    if(!mesh.isMesh || mesh.geometry.isInstancedBufferGeometry)continue
    const pos=mesh.geometry.getAttribute('position')
    world.multiplyMatrices(space,mesh.matrixWorld)
    for(let i=0;i<pos.count;i+=step){
      p.fromBufferAttribute(pos,i).applyMatrix4(world)
      gap(p.x,p.y,p.z,mesh)
    }
  }
}
const bind=new Matrix4().fromArray(scene.userData.passenger)
const shell=new Matrix4(), local=new Matrix4()
const {hubs:[front,rear,r]}=scene.userData.drive
const stats={samples:0,feet:0,boots:{left:1,right:1},wrist:0,bowlTilt:0,
  bowlHair:Infinity,stickHair:Infinity,tire:Infinity,headband:Infinity,cowlick:Infinity,rice:Infinity,skirt:Infinity,sleeve:Infinity,grip:Infinity,main:Infinity}
// The volumes are outside the head from temple to temple. The crown lock
// gets its own capsule so we can retain the gap between the two hairstyles.
const crown=(x,y,z)=>.164*(Math.sqrt(((x+.012)/.189)**2+(y/.193)**2+((z-.042)/.164)**2)-1)
const lock=(x,y,z)=>Math.sqrt((x-.059)**2+Math.max(0,Math.abs(y)-.024)**2+(z-.224)**2)-.031
// Cover the china and the highest individual grains with a sphere. A pair
// of swept capsules follows both chopsticks even while the wrist rolls.
// Use the same grip landmarks and +Y conversion as source/picnic.py.
const {picnic}=scene.userData
const pointAt=(i,x,y,z)=>new Vector3(x,z,-y).applyAxisAngle(new Vector3(0,1,0),-58*Math.PI/180)
  .add(new Vector3().fromArray(picnic[i][1]))
const riceOrigin=pointAt(0,.001,-.042,.088),dish=new Vector3()
const pair=[-1,1].map(sign=>{
  const v=new Vector3(-.211,.595+.129*sign,.901).normalize()
  const stick=t=>pointAt(1,.022+t*v.x,.008+.006*sign+t*v.y,.002+t*v.z)
  return {lo:stick(-.048),hi:stick(.151),base:new Vector3(),axis:new Vector3()}
})
function tableware(){
  dish.copy(riceOrigin).applyMatrix4(node('dsRice').matrixWorld).applyMatrix4(shell)
  for(const {lo,hi,base,axis} of pair) {
    world.multiplyMatrices(shell,node('dsSticks').matrixWorld)
    base.copy(lo).applyMatrix4(world)
    axis.copy(hi).applyMatrix4(world).sub(base).normalize()
  }
}
const measure=(x,y,z)=>{
  stats.samples++
  stats.headband=Math.min(stats.headband,crown(x,y,z))
  if(z>.151) stats.cowlick=Math.min(stats.cowlick,lock(x,y,z))
  if(z>.45 || z<-.49)return
  stats.bowlHair=Math.min(stats.bowlHair,Math.sqrt((x-dish.x)**2+(y-dish.y)**2+(z-dish.z)**2)-.096)
  for(const {base,axis} of pair) {
    const u=x-base.x,v=y-base.y,w=z-base.z
    const t=Math.min(.199,Math.max(0,axis.x*u+axis.y*v+axis.z*w))
    stats.stickHair=Math.min(stats.stickHair,
      Math.sqrt((u-axis.x*t)**2+(v-axis.y*t)**2+(w-axis.z*t)**2)-.0049)
  }
}
function foot(x,y,z,mesh){
  const side=z>0?'left':'right'
  if(y<.79){
    // Lower bound using a solid cylinder around the spoked rear wheel.
    const sep=Math.max(Math.abs(z)-.033,Math.hypot(x-rear,y-r)-r)
    stats.tire=Math.min(stats.tire,sep)
    if(mesh.material.name.startsWith('Walnut stacked sole')){
      stats.feet++
      stats.boots[side]=Math.min(stats.boots[side],y-.57299)
    }
  }
}
const views=['ride','front','face','figure','passenger']
const hands=['dsRice','dsSticks']
const arms=['dsBowlArm','dsChopArm']
const wrist=new Vector3(),a=new Vector3(),b0=new Vector3(),up=new Vector3(0,1,0)
// Sort by travel axis so the whole grip and cuff are checked, including
// the portions concealed from the rear tracking camera by the billowing skirt.
function garmentDistance(group,space,key,step) {
  const cloud=[]
  scan(group,space,(x,y,z,mesh)=>{
    if(key!=='skirt'||mesh.material.name.startsWith('Cedar'))cloud.push([x,y,z])
  },step)
  cloud.sort((a,b)=>b[0]-a[0])
  scan('skirt',space,(x,y,z)=>{
    for(const [u,v,w] of cloud){
      if(x-u>stats[key])break
      const d=(x-u)**2+(y-v)**2+(z-w)**2
      if(d<stats[key]**2)stats[key]=Math.sqrt(d)
    }
  },17)
}
let frame=0
for(const t of [0,.91,1.516,2.29,3.014,3.14,4.31,7.8,12.12,22.9,24.56,46.36,103.95,178.85,196.4,284.68,...Array.from({length:90},(_,i)=>i*lapSeconds/89)]) {
  const rider=player.step(t,views[frame%views.length])
  rider.updateMatrixWorld()
  shell.multiplyMatrices(node('dsHead').matrixWorld,bind).invert()
  local.copy(rider.matrixWorld).invert()
  if(frame===0) scan('dsSuit',local,foot)
  tableware()
  scan('locks',shell,measure,frame%16===0?1:37)
  scan('ribbons',shell,measure,5)
  scan('head',shell,(x,y,z)=>{stats.main=Math.min(stats.main,crown(x,y,z))},89)
  for(let j=0;j<2;j++){
    wrist.fromArray(scene.userData.picnic[j][1])
    a.copy(wrist).applyMatrix4(node(hands[j]).matrixWorld)
    b0.copy(wrist).applyMatrix4(node(arms[j]).matrixWorld)
    stats.wrist=Math.max(stats.wrist,a.distanceTo(b0))
  }
  stats.bowlTilt=Math.max(stats.bowlTilt,up.angleTo(a.setFromMatrixColumn(node('dsRice').matrixWorld,1)))
  scan('dsRice',shell,(x,y,z)=>{
    stats.rice=Math.min(stats.rice,crown(x,y,z))
  },frame%12===0?1:15)
  garmentDistance('dsSticks',local,'skirt',5)
  garmentDistance('dsSticks',local,'grip',9)
  garmentDistance('dsChopArm',local,'sleeve',19)
  frame++
}
console.log({frames:frame,front,rear,...stats})
assert(stats.feet>100)
assert(Object.values(stats.boots).every(x=>Math.abs(x)<.0015),'Sole off footrest')
assert(stats.tire>.02,'Feet partially within rear wheel')
assert(stats.wrist<.00001 && stats.bowlTilt<.00001,'Wrist joint or bowl tilt')
assert(Number.isFinite(stats.skirt) && stats.skirt>.015,'Chopsticks near skirt')
assert(stats.sleeve>.012 && stats.grip>.012,'Sleeve or grip near skirt')
assert(stats.headband>.004 && stats.cowlick>.004 && stats.main>.004,'Hair near DS')
assert(stats.bowlHair>.003 && stats.stickHair>.003,'Windblown hair too close to picnic')
assert(stats.rice>0,'Bowl near DS')
