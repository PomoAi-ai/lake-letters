// Sample the portrait cameras on the same animated geometry as the viewer.
// Report signed horizontal bearings relative to the head, independently of the offsets.
import { readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { Vector3 } from 'three'
import { cycle } from '../web/motion.js'
import { poses, studioLens, turnPose } from '../web/studio.js'

const file=readFileSync(process.argv[2])
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
scene.traverse(o=>{if(o.isMesh)o.material.uniforms={}})
const player=cycle(scene,{highQuality:false})
const direction=lens=>new Vector3().fromArray(lens.eye).sub(new Vector3().fromArray(lens.aim)).normalize()
const report={}
const reference={}
for(const actor of ['claude','ds']) {
  const pose=poses[actor+'-front']
  reference[pose.rider]={pose,lens:studioLens(player,scene.userData,pose)}
}
function measure(name,pose) {
  const {pose:start,lens:front}=reference[pose.rider]
  const lens=studioLens(player,scene.userData,pose)
  const a=direction(front),b=direction(lens)
  const yaw=Math.atan2(a.x*b.z-a.z*b.x,a.dot(b))*180/Math.PI
  const pitch=Math.atan2(b.y,Math.hypot(b.x,b.z))*180/Math.PI
  assert.equal(pose.seconds,start.seconds,name)
  assert(Math.abs((yaw-pose.angle+900)%360-180)<.0001,name)
  assert(Math.abs(pitch-(pose.pitch??0))<.0001,name)
  assert.equal(lens.height,pose.height??front.height,name)
  return {seconds:pose.seconds,yawDegrees:+yaw.toFixed(4),pitchDegrees:+pitch.toFixed(4),...lens}
}
for(const [name,pose] of Object.entries(poses)) {
  // The six orthographic stations are measured separately in registration.py.
  if(Number.isFinite(pose.angle))report[name]=measure(name,pose)
}
for(const actor of ['claude','ds']) {
  const {rider,seconds}=poses[actor+'-form']
  player.isolate(rider,true)
  const model=player.step(seconds,'figure')
  const visible=[]
  model.traverseVisible(o=>{if(o.isMesh)visible.push(o)})
  assert(visible.some(o=>o.material.name.startsWith('Silk skin')),actor+' 头部缺失')
  for(const tag of ['iris','brow','lid','smile','lipGlow','bowLip'])
    assert(visible.some(o=>o.parent.name.toLowerCase().endsWith(tag.toLowerCase())),actor+' '+tag)
  assert(!visible.some(o=>o.geometry.isInstancedBufferGeometry || o.userData.part!==3 ||
    /Brass|highlight|Sun drop|Hydrangea|Porcelain frills|Night tide/.test(o.material.name)),actor+' 素头有残留')
  for(const style of ['form','hair']) {
    player.isolate(rider,style==='form')
    const center=report[actor+'-form'].aim
    for(const [yaw,pitch] of [[0,90],[315,45],[135,-30],[180,0]]) {
      const id=actor+'-'+style+':'+yaw+':'+pitch
      const lens=measure(id,turnPose(id))
      assert.deepEqual(lens.aim,center,id+' 转动中心漂移')
    }
  }
}
player.isolate()
const restored=player.step(0,'figure')
restored.traverse(o=>assert(o.visible,'未恢复 '+o.name))
console.log(JSON.stringify(report,null,2))
