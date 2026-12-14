import { Group, Quaternion, Vector3, Vector4 } from 'three'
import { groom } from './hair.js'
import { createDrive } from './drive.js'
import { createRoute } from './route.js'
import { animatePortrait, animatePassenger } from './expression.js'
import { lapRate, lapSeconds } from './tempo.js'
export { lapSeconds }

const up = new Vector3(0,1,0)
const forward = new Vector3(1,0,0)
const basket = new Vector3(.598,.872,0)

// The mesh and its reflected wake follow the same keel. All six ellipses
// are closed once per lap. A small heel and pitch move around the waterline.
export function regatta(model) {
  const groups=[],hulls=[]
  const rocking=new Quaternion(), trim=new Quaternion(), beam=new Vector3(0,0,1)
  const offset=new Vector3()
  const helms=model.userData.fleet.map(([x,y,degrees,size,radius],i)=>{
    const heading=degrees*Math.PI/180
    const keel=new Vector3(x,-.48,-y)
    const pitch=1.064+.056*i
    const group=new Group()
    group.name='sail'+i
    groups.push(group)
    const hull=new Vector4()
    hulls.push(hull)
    return seconds=>{
      const turn=2*Math.PI*seconds*Math.sign(radius)/lapSeconds
      const yaw=heading+turn
      const wave=multiple=>seconds*lapRate(pitch*multiple)+i*2.406*multiple
      const a=x+radius*(Math.sin(yaw)-Math.sin(heading))
      const b=-y+radius*(Math.cos(yaw)-Math.cos(heading))
      hull.set(a,b,Math.cos(yaw)/size,-Math.sin(yaw)/size)
      group.quaternion.setFromAxisAngle(up,turn)
      group.quaternion.multiply(rocking.setFromAxisAngle(beam,-.011*Math.sin(wave(1)+.38)))
      group.quaternion.multiply(trim.setFromAxisAngle(forward,.031*Math.sin(wave(.791))+.017*Math.cos(wave(1.83))))
      group.position.set(a,-.48+.034*Math.sin(wave(1.412))+.022*Math.cos(wave(.69)),b)
        .sub(offset.copy(keel).applyQuaternion(group.quaternion))
    }
  })
  const boats=[]
  model.traverse(mesh=>{
    if(mesh.isMesh && mesh.userData.part===10 && mesh.userData.rig)boats.push(mesh)
  })
  for(const mesh of boats)groups[Number(mesh.userData.rig.slice(4))].add(mesh)
  if(groups.some(o=>o.children.length===0))throw new Error('缺少帆船网格分组')
  model.add(...groups)
  return {groups,hulls,step(seconds){for(const steer of helms)steer(seconds)}}
}

export function cycle(model,art) {
  const {road,drive,portrait}=model.userData
  if(!road || !drive || !portrait) throw new Error('模型缺少路线、脚踏或脸部数据，请同步更新网站资源。')
  const route=createRoute(road)
  const rider=new Group()
  const rigs=new Map()
  const moving=[]
  model.traverse(mesh=>{
    if(mesh.isMesh && mesh.userData.part<=6) moving.push(mesh)
  })
  model.add(rider)
  // The original batch transforms undo the GLB quantization. Keep them on the
  // meshes and put the motion around a second set of real-world pivots.
  for(const mesh of moving){
    const {rig}=mesh.userData
    if(!rig) throw new Error('骑行部件缺少运动分组 '+mesh.name)
    if(!rigs.has(rig)){
      const group=new Group()
      group.name=rig
      rider.add(group)
      rigs.set(rig,group)
    }
    rigs.get(rig).add(mesh)
  }
  // Whole wheel and crank turns keep both pedals and contact patches in
  // phase across a replay. The implied rolling radius changes by 0.045 mm.
  const wheels=Math.round(route.length/(drive.hubs[2]*2*Math.PI))
  const cranks=Math.round(wheels*18/38)
  const pedal=createDrive(rigs,drive,cranks)
  const pose=animatePortrait(rigs,portrait)
  const anchor=new Vector3().fromArray(portrait,12)
  const {passenger:bind,picnic}=model.userData
  if(!bind || !picnic)throw Error("模型缺少大肥鱼和用餐动作数据，请同步更新湖光来信。")
  const passenger=animatePassenger(rigs,bind,picnic)
  const boats=regatta(model)
  const flow=groom(rigs,model.userData.groom,art.highQuality,model.userData.silk)
  delete model.userData.silk
  // Only filter direct meshes. The nested rigs carry the jaw, eyes and lips.
  const ornaments=['head','dsHead'].flatMap(id=>rigs.get(id).children.filter(mesh=>
    mesh.isMesh && !/^(Silk skin|Ear ·|Apricot porcelain|Milk and peaches|Ink · cinnamon)/.test(mesh.material.name)))
  let form=false, fitting
  const level=new Quaternion(), rollAxis=new Quaternion()
  const heading=new Quaternion(), offset=new Vector3(), target=new Vector3()
  const speed=route.length/lapSeconds

  function step(time,view) {
    const distance=time*speed
    const turn=time*2*Math.PI/lapSeconds
    const roll=turn*wheels
    const phase=turn*cranks
    pedal(phase,roll)
    boats.step(time)
    let bend=0
    if(view==='figure') {
      rider.position.set(0,0,0)
      rider.quaternion.identity()
      heading.identity()
    } else {
      const point=route.at(distance)
      // Look a short way down the lane, independently of the camera.
      const next=route.at(distance+speed*1.8)
      bend=Math.max(-.072,Math.min(.072,(next.yaw-point.yaw)*.5))
      // Track the bank on the lakeside bends. Both contact patches
      // remain on the longitudinal axis as the bicycle banks.
      const bank=-.36*Math.atan(speed*speed*point.curvature/9.81)+.005*Math.sin(phase)
      rider.position.copy(point.position)
      rider.quaternion.copy(point.quaternion).multiply(rollAxis.setFromAxisAngle(forward,bank))
      heading.setFromAxisAngle(up,point.yaw)
    }
    level.copy(rider.quaternion).invert().multiply(heading)
    const shift=pose(time,phase,level,bend,time%lapSeconds)
    passenger(time,phase,level,view==='figure')
    if(!form)flow(time,phase,view)
    // Track the face and basket in their close shots, independent of the bank of the wheels.
    offset.copy(rider.position)
    if(view==='face' || view==='basket') {
      const mark=view==='face'?anchor:basket
      target.copy(mark)
      if(view==='face') target.addScaledVector(shift,.6)
      offset.add(target.applyQuaternion(rider.quaternion)).sub(target.copy(mark).applyQuaternion(heading))
    }
    if(fitting){
      fitting.seat()
      rider.updateMatrixWorld(true)
      fitting.update()
    }
    return rider
  }

  function frame(view,camera,eye,aim) {
    camera.position.copy(eye)
    target.copy(aim)
    if(view!=='lake' && view!=='figure' && view!=='water' && view!=='town') {
      camera.position.applyQuaternion(heading).add(offset)
      target.applyQuaternion(heading).add(offset)
    }
    camera.lookAt(target)
    camera.updateMatrixWorld()
    return target
  }
  // The portrait turntable isolates a character without copying, scaling or
  // rebuilding any mesh. Keep the same deformation rig as on the lake.
  function isolate(name,bare=false) {
    form=bare
    if(fitting)fitting.recipe(false,!bare)
    for(const [key,group] of rigs) {
      group.visible=form ? key===name || (group.parent===rigs.get(name) && key!=='drop' && key!=='dsWave')
                         : !name || key.startsWith('ds')===(name==='dsHead')
    }
    for(const mesh of ornaments)mesh.visible=!form
  }
  // Capture the reference pose only after the blink, hands and hair rigs
  // are bound. The standalone inspector owns its two revisions separately.
  if(art.sculpt)fitting=art.sculpt(step(3.14,'figure'),model.userData)
  return {step,frame,boats,isolate,cranks,fitting}
}
