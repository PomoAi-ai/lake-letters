// Local verification, bundled with the same Three.js as the viewer.
import { readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { AnimationMixer, LoopOnce, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { cycle, lapSeconds } from '../web/motion.js'
import { createRoute } from '../web/route.js'

async function read(filename) {
  const b=readFileSync(filename)
  const data=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
  const meshes=new Map()
  data.scene.traverse(o=>{
    if(!o.isMesh)return
    const {meshes:index}=data.parser.associations.get(o)
    assert(!meshes.has(index),'不是一对一的可比较网格')
    meshes.set(index,o)
    o.material.uniforms={}
  })
  return {meshes,scene:data.scene,clips:data.animations}
}
const [assembly,file]=process.argv.slice(2)
assert(assembly && file,'需要指定源模型和关键帧 GLB')
const source=await read(assembly)
const portable=await read(file)
const route=createRoute(source.scene.userData.road)
const player=cycle(source.scene,{highQuality:false})
const mixer=new AnimationMixer(portable.scene)
const [take]=portable.clips
assert.equal(take.duration,lapSeconds)
const clip=mixer.clipAction(take)
clip.setLoop(LoopOnce,1)
clip.clampWhenFinished=true
clip.play()
assert.equal(source.meshes.size,portable.meshes.size)
const a=new Vector3(),b=new Vector3()
const results={}
const initial=new Map()
const closure={}
let vertices=0
const poses=[0,.233333333,1.5,1.516666667,1.58333333,3.15,5.25,8.5,12.5,22.75,
             31.273,41.602,69.711,78.533,90,115.77,136.25,159.9,180,207.8,247.174,
             270,279.812,304.427,322.353,351.57,359.92,360]
let worst=0,ends,origin
for(const seconds of poses){
  const t=Math.fround(seconds)
  const rider=player.step(t,'ride')
  if(t===0)origin=rider.position.clone()
  if(t===lapSeconds)ends=rider.position.distanceTo(origin)
  mixer.setTime(t)
  source.scene.updateMatrixWorld(true)
  portable.scene.updateMatrixWorld(true)
  for(const [index,mesh] of source.meshes){
    const part=mesh.userData.rig
    if(!part)continue
    const baked=portable.meshes.get(index)
    assert.equal(baked.userData.rig,part)
    const count=mesh.geometry.attributes.position.count
    assert.equal(baked.geometry.attributes.position.count,count)
    const step=Math.max(1,Math.ceil(count/241))
    if(!t)initial.set(index,[])
    for(let i=0;i<count;i+=step) {
      mesh.getVertexPosition(i,a).applyMatrix4(mesh.matrixWorld)
      baked.getVertexPosition(i,b).applyMatrix4(baked.matrixWorld)
      if(!t)initial.get(index).push(b.clone())
      if(t===lapSeconds) {
        const gap=b.distanceTo(initial.get(index)[i/step])*1000
        closure[part]=Math.max(closure[part]||0,gap)
      }
      const mm=a.distanceTo(b)*1000
      assert(Number.isFinite(mm),mesh.name)
      vertices++
      if(!(part in results) || mm>results[part].mm)results[part]={mm,t,mesh:mesh.name}
      worst=Math.max(mm,worst)
    }
  }
}
console.log('Sampled',poses.length,'poses,',vertices,'vertices')
console.log('Road',route.length,'m, closure error',ends,'m')
for (const [key,item] of Object.entries(results))
  console.log(key,item.mm.toFixed(5),'mm at',item.t,item.mesh)
console.log('Largest pose gaps across the loop in mm',Object.entries(closure).sort((a,b)=>b[1]-a[1]).slice(0,6))
assert(ends<.0001,'环路没有闭合')
assert(Math.max(...Object.values(closure))<.05,'关键帧循环时三维姿势没有接上')
assert(worst<1.9,'动画 GLB 与现场动作有明显差异，最远偏差 '+worst+' mm')
assert(Math.max(results.frontWheel.mm,results.rearWheel.mm)<.1,'轮轴在关键帧之间偏移')
