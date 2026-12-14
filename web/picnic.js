import { MathUtils, Mesh, Quaternion, SphereGeometry, Vector3 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { deform, deformMeshes } from './drive.js'
import { lapSeconds } from './tempo.js'

const {sin,cos}=Math, {smoothstep:ease}=MathUtils
const angle=58*Math.PI/180
const offset=(f,s,u)=>new Vector3(f*cos(angle)+s*sin(angle),u,f*sin(angle)-s*cos(angle))
const root=new Vector3(-.785,1.008,.011)
const side=offset(0,1,0)
const windowed=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d))

// Each mark is the moment the chopsticks meet her lips. She ducks into
// the bowl between short bursts of eating as the storm passes.
const bites=[
  [127.5,128.47,129.39,130.37],
  [140.7,141.58,142.51],
  [149.4,150.32,151.23,152.91,153.85,154.78],
  [163.46,164.38,165.32]
]
const spoonfuls=bites.flat()

export function supper(seconds) {
  const t=seconds%lapSeconds
  for(const marks of bites){
    const w=windowed(t,marks[0]-1.25,marks[0]-.55,marks.at(-1)+.29,marks.at(-1)+1.12)
    if(!w)continue
    const i=marks.findIndex(at=>at>t-.38)
    const d=t-marks[i<0?marks.length-1:i]
    const lift=windowed(d,-.39,-.045,.03,.32)
    const bite=windowed(d,-.196,-.067,.025,.146)
    const chew=windowed(d,.052,.144,.245,.38)
    const look=windowed(d,-.46,-.39,-.3,-.065)
    const peek=windowed(d,-1.26,-1.02,-.82,-.52)
    return {w,d,lift,bite,chew,look,peek,
      shut:Math.max(chew*.98,windowed(d,-.088,-.017,.15,.24)),
      smile:1-Math.max(bite,.157*chew*(1+sin(d*45))),
      nod:.105+.147*look+.063*lift+.039*chew*sin(d*41)-.092*peek}
  }
}

// Two-bone solution in bicycle space. Bend the whole embroidered sleeve
// around its sewn elbow, with smooth weights on either side of the seam.
function sleeve(arm,hand,[a,b],sign) {
  const shoulder=new Vector3().fromArray(a),wrist=new Vector3().fromArray(b)
  const elbow=shoulder.clone().lerp(wrist,.491).add(offset(.013,.009*sign,-.027))
  const upper=elbow.clone().sub(shoulder), lower=wrist.clone().sub(elbow)
  const l1=upper.length(),l2=lower.length()
  const reach=wrist.clone().sub(shoulder)
  reach.divideScalar(reach.lengthSq())
  const v=new Vector3()
  const bend=deform(arm,(p,n)=>{
    const rest=p.slice(), normal=n.slice(), weights=new Float32Array(p.length/3)
    for(let i=0;i<p.length;i+=3)weights[i/3]=ease(v.fromArray(p,i).sub(shoulder).dot(reach),.32,.69)
    return delta=>{
      for(let i=0;i<p.length;i+=3){
        const w=weights[i/3]
        if(!w)continue
        v.fromArray(rest,i).sub(elbow).applyQuaternion(delta).add(elbow)
        p[i]=rest[i]+w*(v.x-rest[i])
        p[i+1]=rest[i+1]+w*(v.y-rest[i+1])
        p[i+2]=rest[i+2]+w*(v.z-rest[i+2])
        v.fromArray(normal,i).applyQuaternion(delta)
        n[i]=normal[i]+w*(v.x-normal[i])
        n[i+1]=normal[i+1]+w*(v.y-normal[i+1])
        n[i+2]=normal[i+2]+w*(v.z-normal[i+2])
      }
    }
  })
  const rotation=new Quaternion(), forearm=new Quaternion()
  return (w,target,grip)=>{
    if(!w)return bend(rotation.identity())
    const axis=target.clone().sub(shoulder)
    const d=Math.min(axis.length(),l1+l2-.0001)
    axis.normalize()
    const x=(l1*l1-l2*l2+d*d)/(2*d)
    const joint=offset(.15,sign,-.86).projectOnPlane(axis).setLength(Math.sqrt(Math.max(0,l1*l1-x*x)))
    joint.addScaledVector(axis,x)
    forearm.copy(arm.quaternion).slerp(rotation.setFromUnitVectors(v.copy(lower).normalize(),
      axis.multiplyScalar(d).sub(joint).normalize()),w)
    arm.quaternion.slerp(rotation.setFromUnitVectors(v.copy(upper).normalize(),joint.normalize()),w)
    arm.position.copy(shoulder).sub(v.copy(shoulder).applyQuaternion(arm.quaternion))
    bend(rotation.copy(arm.quaternion).invert().multiply(forearm))
    hand.quaternion.slerp(grip,w)
    hand.position.copy(lower).applyQuaternion(forearm)
      .add(v.copy(upper).applyQuaternion(arm.quaternion)).add(shoulder)
      .sub(v.copy(wrist).applyQuaternion(hand.quaternion))
  }
}

function morsel(material) {
  const grains=[new SphereGeometry(.011,16,10).scale(1.29,.82,1)]
  for(let i=0;i<26;i++){
    const t=i*2.4, h=2*(i+.5)/26-1, r=.0104*Math.sqrt(1-h*h)
    grains.push(new SphereGeometry(.0024,10,6).scale(1.8,1,.93)
      .rotateZ(.51*sin(4*t)).rotateY(-t+1.57).translate(1.25*r*cos(t),.0088*h,r*sin(t)))
  }
  const food=new Mesh(mergeGeometries(grains),material)
  food.visible=false
  return food
}

// Both shafts slide in the grip and close on a bite. Move the lacquer,
// glints and brass ferrules with their respective half of each batch.
const grip=offset(.022,.008,.002), tilt=offset(-.211,.595,.901).normalize()
function pinch(sticks,anchor) {
  const shafts=sticks.children.filter(m=>/^(Bamboo|Brass hardware|Caramel seat|Cedar)/.test(m.material.name))
  const pivots=[-1,1].map(s=>anchor.clone().addScaledVector(side,.006*s))
  const axes=[-1,1].map(s=>offset(-.211,.595+.129*s,.901).normalize())
  const qs=[new Quaternion(),new Quaternion()], shifts=[new Vector3(),new Vector3()]
  const v=new Vector3()
  const change=deformMeshes(shafts,(p,n)=>{
    const rest=p.slice(),normal=n.slice()
    return ()=>{
      for(let i=0;i<p.length;i+=3) {
        const j=i<p.length/2?0:1
        v.fromArray(rest,i).sub(pivots[j]).applyQuaternion(qs[j]).add(shifts[j]).toArray(p,i)
        v.fromArray(normal,i).applyQuaternion(qs[j]).toArray(n,i)
      }
    }
  })
  return (w,gap)=>{
    for(const j of [0,1]){
      const tip=anchor.clone().addScaledVector(tilt,-.112).addScaledVector(side,j?gap:-gap)
      const aim=pivots[j].clone().sub(tip)
      const length=aim.length()
      qs[j].setFromUnitVectors(axes[j],aim.normalize()).slerp(new Quaternion(),1-w)
      shifts[j].copy(pivots[j]).addScaledVector(v.copy(axes[j]).applyQuaternion(qs[j]),w*(.048-length))
    }
    change()
  }
}

export function rescueRice(rigs,picnic,bind,head) {
  const bowl=rigs.get('dsRice'), sticks=rigs.get('dsSticks')
  const serve=sleeve(rigs.get('dsBowlArm'),bowl,picnic[0],-1)
  const feed=sleeve(rigs.get('dsChopArm'),sticks,picnic[1],1)
  const anchor=new Vector3().fromArray(picnic[1][1]).add(grip)
  const close=pinch(sticks,anchor)
  const rice=bowl.children.filter(m=>/^(Shiromai|Steamed rice)/.test(m.material.name))
  const rim=picnic[0][1][1]+.089
  const shape=rice.map(mesh=>({mesh,y:mesh.position.y-rim,scale:mesh.scale.y}))
  const bite=morsel(rice.find(m=>m.material.name.startsWith('Shiromai')).material)
  sticks.add(bite)
  bite.position.copy(anchor).addScaledVector(tilt,-.112)
  const lips=new Vector3(.127,0,-.049).applyMatrix4(bind)
  const pitch=new Quaternion()
  let tucked=false,bending=false
  return (seconds,meal)=>{
    const t=seconds%lapSeconds
    const eaten=spoonfuls.reduce((n,at)=>n+ease(t,at-.39,at-.24),0)
    const fraction=eaten/spoonfuls.length*(1-ease(t,178,211))
    const mound=1-.66*fraction
    for(const {mesh,y,scale} of shape){
      mesh.position.y=rim+y*mound
      mesh.scale.y=scale*mound
    }
    // At the first drops she pulls the bowl in. Even between mouthfuls
    // keep it sheltered under her chin until the squall passes.
    const shelter=windowed(t,121.1,122.03,170.6,172.38)
    let hand
    if(shelter) {
      const lift=meal ? meal.lift : 0
      hand=root.clone().add(offset(.204,-.092,-.125+.006*sin(seconds*9)+.005*lift))
      serve(shelter,hand,pitch.setFromAxisAngle(side,.037*sin(seconds*6)))
    } else if(tucked) serve(0)
    tucked=shelter>0
    if(!meal){
      if(!bending)return
      bending=false
      feed(0)
      close(0,0)
      bite.visible=false
      return
    }
    bending=true
    const {w,d,lift}=meal
    const mouth=lips.clone().applyQuaternion(head.quaternion).add(head.position)
    const rest=1-windowed(d,-.459,-.417,-.3,-.167)
    const scoop=offset(.001+.009*sin(seconds*3),.008+.029*rest,.138-.034*fraction+.021*rest)
    const contact=scoop.applyQuaternion(pitch).add(hand).lerp(mouth,lift)
    contact.y+=.015*4*lift*(1-lift)
    const aim=offset(.14+.316*lift,.85,.41-.37*lift-.094*rest*(1-lift)).normalize()
    pitch.setFromUnitVectors(tilt,aim)
    const wrist=contact.addScaledVector(aim,.112).sub(grip.clone().applyQuaternion(pitch))
    feed(w,wrist,pitch)
    close(w,.01-.007*windowed(d,-.458,-.38,.052,.164))
    const size=w*windowed(d,-.424,-.359,-.043,.075)
    bite.visible=size>.015
    bite.scale.setScalar(1.22*size)
  }
}
