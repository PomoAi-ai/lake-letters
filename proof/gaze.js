// The same rider, in the same instant, must keep her eyes on the same point
// when seen from a different lens. Inspect the actual model and iris uniforms.
import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {Matrix4,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {cycle,lapSeconds} from '../web/motion.js'

const bytes=readFileSync(process.argv[2])
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.traverse(o=>{if(o.isMesh)o.material.uniforms={}})
const player=cycle(scene,{highQuality:false})
const head=scene.getObjectByName('head')
const eyes=scene.getObjectByName('iris').children[0].material.uniforms.gaze
const portrait=new Matrix4().fromArray(scene.userData.portrait)
const toWorld=new Matrix4()
const degrees=180/Math.PI
const axis=new Vector3()
function at(t,view) {
  const bike=player.step(t,view)
  head.updateWorldMatrix(true,false)
  toWorld.multiplyMatrices(head.matrixWorld,portrait)
  const nose=axis.setFromMatrixColumn(toWorld,0).normalize().clone()
  const pitch=Math.asin(nose.y)*degrees
  const tilt=Math.asin(axis.setFromMatrixColumn(toWorld,1).normalize().y)*degrees
  const straight=axis.setFromMatrixColumn(bike.matrixWorld,0)
  const dot=straight.x*nose.x+straight.z*nose.z
  const angle=Math.atan2(nose.x*straight.z-straight.x*nose.z,dot)*degrees
  return {angle,pitch,tilt,pupils:eyes.value.toArray()}
}

const stats={seconds:lapSeconds,samples:0,forward:0,glances:0,maxTurn:0,maxRoll:0,maxPitch:0,multiView:0}
assert(Math.abs(Math.atan2(portrait.elements[2],portrait.elements[0])*degrees)<.1,'Sculpt must face down the lane')
let wasLooking=false
for(let t=0;t<lapSeconds;t+=.25){
  const gaze=at(t,'ride')
  const turn=Math.abs(gaze.angle)
  const looking=turn>6
  if(looking&&!wasLooking)stats.glances++
  if(!looking)stats.forward++
  wasLooking=looking
  stats.samples++
  stats.maxTurn=Math.max(stats.maxTurn,turn)
  stats.maxRoll=Math.max(stats.maxRoll,Math.abs(gaze.tilt))
  stats.maxPitch=Math.max(stats.maxPitch,Math.abs(gaze.pitch))
  if(t%6===0 || (looking&&t%1===0)){
    for(const view of ['front','face','passenger','lake']) {
      assert.deepEqual(at(t,view),gaze,'Lens changed the head or pupils at '+t)
      stats.multiView++
    }
  }
}
console.log(JSON.stringify(stats))
assert(stats.forward/stats.samples>.88,'Eyes off the road for too long')
assert(stats.glances>=2 && stats.glances<=25,'Check glance cadence')
assert(stats.maxTurn<26 && stats.maxTurn>12,'Unnatural neck motion')
assert(stats.maxRoll<.2 && stats.maxPitch<3,'Keep the head upright')
