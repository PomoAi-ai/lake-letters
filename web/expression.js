import { MathUtils, Matrix4, Quaternion, Vector2, Vector3 } from 'three'
import { rescueRice, supper } from './picnic.js'
import { longCurl } from './hair.js'
import { lapRate, lapSeconds, phrase } from './tempo.js'
import { deformPositions, deformMeshes } from './drive.js'
import { illuminatedEyes, skinTone } from './eyes.js'

const {sin,cos} = Math
const ease = MathUtils.smoothstep
const upright = new Vector3(0,1,0)

// A linear blend of two points on a round cheek falls inside the surface.
// Correct the chord by its exact sag on the local parabola in passenger.py.
function roundLip(delta,bind){
  const forward=new Vector3().setFromMatrixColumn(bind,0).normalize()
  const across=new Vector3().setFromMatrixColumn(bind,1).normalize()
  const up=new Vector3().setFromMatrixColumn(bind,2).normalize()
  const offset=new Float32Array(delta.length)
  const d=new Vector3()
  for(let i=0;i<delta.length;i+=3){
    d.fromArray(delta,i)
    const sag=(.0122*d.dot(up)**2+.0028*d.dot(across)**2)/.000684
    d.copy(forward).multiplyScalar(sag).toArray(offset,i)
  }
  return offset
}

function fold(group,cheek) {
  return deformPositions(group,(p,n,g)=>{
    const src=g.getAttribute('_fold')
    if(!src) throw new Error('缺少表情形变数据，请重新导出模型。')
    const base=p.slice()
    const delta=new Float32Array(p.length)
    let begin=p.length,end=0
    for(let j=0;j<src.count;j++){
      delta[j*3]=.05*src.getX(j)
      delta[j*3+1]=.05*src.getY(j)
      delta[j*3+2]=.05*src.getZ(j)
      if(delta[j*3]||delta[j*3+1]||delta[j*3+2]){
        begin=Math.min(begin,3*j)
        end=3*j+3
      }
    }
    const arc=cheek && roundLip(delta,cheek)
    // Only the jaw rows carry a displacement on the full head mesh.
    const position=g.getAttribute('position')
    return fraction=>{
      for(let i=begin;i<end;i++) p[i]=base[i]+fraction*delta[i]
      if(arc) {
        const lift=fraction*(1-fraction)
        for(let i=begin;i<end;i++)p[i]+=arc[i]*lift
      }
      if(end>begin && end-begin<p.length){
        position.clearUpdateRanges()
        position.addUpdateRange(begin,end-begin)
      }
    }
  })
}

function shoulder(group) {
  group.userData.collar=new Vector3()
  return deformPositions(group,p=>{
    const rest=p.slice(), w=new Float32Array(p.length/3)
    for(let j=0,i=0;j<w.length;j++,i+=3) {
      // Weight falls to zero at the hips and at the hands on the grips.
      w[j]=ease(p[i+1],1.002,1.286)*(1-ease(p[i],.038,.167))
    }
    return (x,y,z)=>{
      group.userData.collar.set(x,y,z)
      for(let j=0,i=0;j<w.length;j++,i+=3) {
        const f=w[j]
        p[i]=rest[i]+x*f
        p[i+1]=rest[i+1]+y*f
        p[i+2]=rest[i+2]+z*f
      }
    }
  })
}

function breeze(group,ribbon) {
  // A slow crosswind travels under the two faster ripples. Near the crown
  // only the lower layers lose lift. The upper waves are still free to move.
  const phases=[],moving=[]
  for(const mesh of group.children) {
    const material=mesh.material
    if(material.isShaderMaterial && material.defines.TRAILING_SILK)phases.push(material.uniforms.windPhase)
    else moving.push(mesh)
  }
  const move=deformMeshes(moving,(p,n)=>{
    const rest=p.slice(), normal=n.slice()
    const field=new Float32Array(p.length*2)
    const f1=ribbon?14.42:longCurl.first
    const f2=ribbon?20.92:longCurl.second
    for(let i=0,j=0;i<p.length;i+=3,j+=6) {
      const d=-.053-p[i]
      const contact=ribbon?0:ease(d,.328,.612)*(1-ease(d,.873,1.116))*(1-ease(p[i+1],1.404,1.538))
      const gain=ease(d,.063,ribbon?.365:1.11)*(1-.731*contact)
      const y=ribbon?p[i+1]:1.46+(p[i+1]-1.46)*longCurl.shear
      const z=ribbon?p[i+2]:p[i+2]*longCurl.shear
      const delay=-3.94*d+.87*y+2.27*z
      const sweep=ribbon?0:ease(d,.18,1.344)*(1-.504*contact)
      const a=-d*f1+6.8*z+2.7*y
      const b=-d*f2-6.2*y+4.1*z
      field[j]=gain*sin(a)
      field[j+1]=gain*cos(a)
      field[j+2]=gain*sin(b)
      field[j+3]=gain*cos(b)
      field[j+4]=sweep*sin(delay)
      field[j+5]=sweep*cos(delay)
    }
    return (time,phase)=>{
      const a=time*lapRate(ribbon?6.33:4.87)+.31*sin(phase)
      const b=time*lapRate(ribbon?9.56:7.34)
      const A=cos(a),B=sin(a),C=cos(b),D=sin(b)
      const flutter=(ribbon?.026:longCurl.lift)*(.862+.236*sin(time*lapRate(2.64)))
      const gust=time*lapRate(2.16)
      const push=.089*(.881+.246*cos(time*lapRate(.837)))
      const E=push*cos(gust),F=push*sin(gust)
      for(let i=0,j=0;i<p.length;i+=3,j+=6){
        const s=field[j]*A+field[j+1]*B, c=field[j+1]*A-field[j]*B
        const u=field[j+2]*C+field[j+3]*D, v=field[j+3]*C-field[j+2]*D
        const wind=field[j+4]*E+field[j+5]*F, back=field[j+5]*E-field[j+4]*F
        p[i+1]=rest[i+1]+flutter*(s+.387*u)+.256*back
        p[i+2]=rest[i+2]+flutter*(.58*c+.52*u)+wind
        const vertical=flutter*(f1*c+.387*f2*v)-.256*3.94*wind
        const lateral=flutter*(.52*f2*v-.58*f1*s)+3.94*back
        n[i]=normal[i]-normal[i+1]*vertical-normal[i+2]*lateral
      }
    }
  })
  return (time,phase)=>{
    for(const value of phases)value.value=phase
    move(time,phase)
  }
}

const blinks=[1.516,4.971,8.485,8.817,12.594,16.241,19.53,22.71,26.394]
function eyelid(time) {
  for (const t of blinks) {
    const x=time-t
    if(x>-.084 && x<.151) return ease(x,-.084,.0)*(1-ease(x,.025,.151))
  }
  return 0
}
function glance(t,at,rise,hold,fall) {
  const d=t-at
  return ease(d,-rise,0)*(1-ease(d,hold,hold+fall))
}

function faceControls(rigs,matrix,tide) {
  const part=tag=>rigs.get(tide?'ds'+tag[0].toUpperCase()+tag.slice(1):tag)
  const head=part('head')
  const bind=new Matrix4().fromArray(matrix)
  const inverse=bind.clone().invert()
  const focus=new Vector3().setFromMatrixPosition(bind)
  const gaze=new Vector2()
  for(const tag of ['iris','lower','lid','brow','crease','smile','bowLip','lipGlow']) head.add(part(tag))
  const eyes=illuminatedEyes(inverse,gaze,tide,part('iris').children[0].material.uniforms.air)
  for(const mesh of part('iris').children) {
    mesh.material.dispose()
    mesh.material=eyes
  }
  const blink=['iris','lid','lower','crease'].map(tag=>fold(part(tag)))
  const lips=['smile','bowLip','lipGlow'].map(tag=>fold(part(tag),tide && bind))
  const skull=tide?head:part('jaw')
  if(!tide){
    head.add(skull)
    lips.push(fold(skull))
  }
  const skin=skull.children.find(mesh=>mesh.isMesh && mesh.material.name.startsWith('Silk skin'))
  const complexion={value:0}
  skinTone(skin,inverse,eyes.uniforms.shut,complexion,tide)
  for(const tag of ['lid','lower','crease','bowLip','lipGlow','smile','brow']) {
    for(const mesh of part(tag).children) {
      if(!tide || (tag!=='brow' && !mesh.material.name.startsWith('Micro hair'))) skinTone(mesh,inverse,eyes.uniforms.shut,complexion,tide)
    }
  }
  if(!tide)for(const mesh of head.children) {
    if(mesh.isMesh && mesh.material.name.startsWith('Ink · cinnamon')) skinTone(mesh,inverse,eyes.uniforms.shut,complexion,false)
  }
  const brows=part('brow')
  function expression(seconds,eyelids,release,lift) {
    for(const update of blink) update(eyelids)
    eyes.uniforms.shut.value=eyelids
    eyes.uniforms.seconds.value=seconds
    complexion.value=1-release
    for(const update of lips) update(release)
    brows.position.y=lift
  }
  return {head,bind,focus,gaze,expression}
}

// The sleeve rotates about the shoulder. The porcelain, little hand and
// grains have a shared wrist pivot, counter-rotated into the horizon frame.
function raiseArms(rigs,picnic) {
  const axis=new Vector3(Math.cos(58*Math.PI/180),0,Math.sin(58*Math.PI/180))
  const scratch=new Vector3()
  const reach=new Quaternion()
  const hands=picnic.map(([start,end],j)=>{
    const arm=rigs.get(j?'dsChopArm':'dsBowlArm')
    const hand=rigs.get(j?'dsSticks':'dsRice')
    const shoulder=new Vector3().fromArray(start)
    const wrist=new Vector3().fromArray(end)
    return (angle,level,flutter,sweep=0)=>{
      arm.quaternion.setFromAxisAngle(axis,j?angle:-angle)
      // Sweep the chopsticks in toward her own lap on the downstroke.
      // Turning before lowering keeps the cuff clear of the moving skirt.
      if(j)arm.quaternion.premultiply(reach.setFromAxisAngle(upright,sweep))
      arm.position.copy(shoulder).sub(scratch.copy(shoulder).applyQuaternion(arm.quaternion))
      hand.quaternion.setFromAxisAngle(axis,j?flutter:0)
      if(j)hand.quaternion.premultiply(reach)
      hand.quaternion.premultiply(level)
      hand.position.copy(wrist).applyQuaternion(arm.quaternion).add(arm.position)
      hand.position.sub(scratch.copy(wrist).applyQuaternion(hand.quaternion))
    }
  })
  return (level,seconds,lift,phase)=>{
    hands[0](-1.091*(1-lift)+.033*sin(seconds*lapRate(3.6))+.013*cos(phase),level,0)
    hands[1](-.516*(1-lift)+.072*sin(seconds*lapRate(4.96))+.031*cos(phase),level,
      -.202*(1-lift)+.128*sin(seconds*lapRate(6.94))+.075*sin(seconds*lapRate(3.255)),
      -.193-.582*(1-lift)+.037*sin(phase+.29))
  }
}

function hairTips(waves,focus) {
  const dynamic=waves.children.filter(mesh=>{
    const {material}=mesh
    if(!material.isShaderMaterial || !material.defines.BLUE_WIND)return true
    material.uniforms.anchorHeight.value=focus.y
    return false
  })
  return deformMeshes(dynamic,(p,n)=>{
    const base=p.slice(),rest=n.slice()
    const bend=new Float32Array(p.length/3*2)
    for(let j=0,i=0;i<p.length;j+=2,i+=3){
      const f=ease(focus.y-p[i+1],.006,.196)
      const skew=26*p[i+1]+8.89*p[i]+6.12*p[i+2]
      bend[j]=f*cos(skew)
      bend[j+1]=f*sin(skew)
    }
    return t=>{
      const a=.0163*sin(t*lapRate(5.69)),b=.0163*cos(t*lapRate(5.69))
      for(let j=0,i=0;i<p.length;j+=2,i+=3) {
        const dx=a*bend[j]+b*bend[j+1],dy=b*bend[j]-a*bend[j+1]
        p[i]=base[i]+dx
        p[i+1]=base[i+1]+dy*.521
        p[i+2]=base[i+2]+.631*dy
        n[i+1]=rest[i+1]-14.5*(rest[i]*dy-.631*rest[i+2]*dx)
      }
    }
  })
}

export function animatePassenger(rigs,matrix,picnic){
  const {head,bind,focus,gaze,expression}=faceControls(rigs,matrix,true)
  const wave=rigs.get('dsWave')
  head.add(wave)
  const wind=hairTips(wave,focus)
  const arms=raiseArms(rigs,picnic)
  const fluke=rigs.get('dsTail')
  const hinge=new Vector3(-.908,.824,.012)
  const turn=new Quaternion(),nod=new Quaternion(),axis=new Vector3(0,0,1)
  const pivot=new Vector3()
  const pivotTurn=new Quaternion()
  const tiltAxis=new Vector3(Math.sin(58*Math.PI/180),0,-Math.cos(58*Math.PI/180))
  let feed
  return (seconds,phase,level,posing)=>{
    const meal=posing?null:supper(seconds)
    const t=phrase(seconds,23)
    const attending=1-ease(t,1.09,2.26)+ease(t,21.76,23)+glance(t,4.31,.824,1.53,.81)
                   +glance(t,10.26,.61,2.168,.84)+glance(t,18.51,.68,1.75,.83)
    const joy=glance(t,4.18,.433,1.219,1.02)+glance(t,10.12,.48,1.29,1.76)+glance(t,18.6,.43,1.21,.713)
    const watch=glance(t,7.75,.348,.52,.537)+glance(t,14.54,.52,1.57,.676)
    const shut=eyelid((t+1.958)%23)
    const cheer=1.-ease(t,.81,1.638)+ease(t,22.31,23)+joy
    gaze.set(.039-.094*attending+.166*watch+.038*sin(seconds*lapRate(3.07)),-.014-.143*watch+.026*cos(seconds*lapRate(2.875)))
    // At the crest of a wave the bowl stays up for the whole call. Close
    // the lips between “哦” and the two shorter “鲸” syllables.
    const consonants=.82*glance(t,.415,.112,.079,.102)+.57*glance(t,.755,.092,.029,.088)
    const smile=MathUtils.clamp(.946-.951*cheer+consonants+.058*sin(seconds*lapRate(3.677)),0,1)
    let blink=shut+(1.-shut)*(.006+.037*joy), release=smile, lift=-.0031*cheer-.00063*shut
    if(meal){
      const {w,look,bite,peek}=meal
      gaze.x+=(-.118-.099*look-gaze.x)*w
      gaze.y+=(-.165-.114*look+.209*peek-gaze.y)*w
      blink+=(meal.shut-blink)*w
      release+=(meal.smile-release)*w
      lift+=(-.0017*peek+.001*look-.0018*bite-lift)*w
    }
    expression(seconds,blink,release,lift)
    arms(level,seconds,cheer,phase)
    wind(seconds)
    turn.setFromAxisAngle(upright,-.238*attending+.118*watch+.018*sin(seconds*lapRate(3.1)))
    nod.setFromAxisAngle(axis,.025*sin(seconds*lapRate(3.25))+.056*watch-.022*joy)
    if(meal)turn.slerp(pivotTurn.setFromAxisAngle(upright,-.138-.128*meal.look+.085*meal.peek),meal.w)
    head.quaternion.copy(level).multiply(turn).multiply(nod)
    if(meal)head.quaternion.multiply(pivotTurn.setFromAxisAngle(tiltAxis,meal.nod*meal.w))
    head.position.copy(focus).sub(pivot.copy(focus).applyQuaternion(head.quaternion))
    head.position.y+=.00261*sin(2*phase+.14)+.00217*sin(seconds*lapRate(2.68))+.00118*joy*sin(seconds*lapRate(9.43))
    head.position.z+=.00384*sin(phase-.72)
    fluke.rotation.set(.08*cos(seconds*lapRate(3.19)),.087*sin(seconds*lapRate(2.68)),(.11+.073*joy)*sin(seconds*lapRate(3.19))+.045*cos(phase))
    if(!feed && !posing && seconds%lapSeconds>120 && seconds%lapSeconds<211)feed=rescueRice(rigs,picnic,bind,head)
    if(meal){
      head.position.y+=meal.w*(.004*meal.peek-.006*meal.chew)
      fluke.rotation.z+=meal.w*(.126*sin(seconds*15)+.029*meal.peek)
    }
    if(feed)feed(posing?0:seconds,meal)
    fluke.position.copy(hinge).sub(pivot.copy(hinge).applyQuaternion(fluke.quaternion))
  }
}

// The rider follows the road. A glance leads with the eyes, catches up
// with the head, then returns to the path before the head settles.
const turns=[
  [7.6,.261,.58], [24.3,-.356,.84], [46.1,.307,.69], [65.6,-.214,.46],
  [81.2,.244,.71], [103.7,.335,.87], [119.4,-.296,.51], [142.2,.317,.72],
  [160.6,-.257,.47], [178.8,.239,.68], [196.2,-.366,.91], [219.7,.278,.63],
  [242.9,.288,.51], [265.4,-.29,.65], [284.2,.342,.74], [303.6,-.309,.59],
  [324.7,.233,.66], [343.3,-.244,.55]
]

export function animatePortrait(rigs,matrix) {
  const {head,bind,focus,gaze,expression}=faceControls(rigs,matrix,false)
  head.add(rigs.get('drop'))
  const ribbons=breeze(rigs.get('ribbons'),true)
  const locks=breeze(rigs.get('locks'),false)
  const lift=shoulder(rigs.get('body'))

  const jewelry=rigs.get('drop')
  const pin=new Vector3(.0004,0,-.0782).applyMatrix4(bind)
  const q=new Quaternion(), pivot=new Vector3(), delta=new Vector3()
  const pitch=new Quaternion(),across=new Vector3(0,0,1)
  const straight=Math.atan2(matrix[2],matrix[0])
  return (seconds,phase,level,bend,lap)=>{
    const t=phrase(seconds,28)
    const shut=eyelid(t)
    const smileAt=.59*(1-ease(t,1.01,2.117)+ease(t,26.96,28))
      +glance(t,3.01,.65,2.05,1.11)+glance(t,11,.75,1.08,.77)
      +glance(t,17.76,.75,1.55,.61)+glance(t,24.33,.67,1.92,1.)
    let turn=0,eyes=0
    for(const [at,angle,hold] of turns) {
      if(lap<at-1 || lap>at+hold+1)continue
      const look=angle<0?angle*.688:angle
      turn=look*glance(lap,at,.69,hold,.8)
      eyes=look*glance(lap,at-.35,.48,hold+.23,.53)
    }
    gaze.set(.033+1.09*bend+.39*eyes+.485*(eyes-turn)+.012*sin(seconds*lapRate(2.11))+.008*sin(seconds*lapRate(.636)),
             .052+.012*sin(seconds*lapRate(3.58))+.011*cos(seconds*lapRate(1.2))-.231*eyes-.361*Math.min(eyes,0))
    // A short smile at the second cry, eyes still on the road.
    const amused=glance(lap,152.39,.5,.66,.95)
    const easeLids=.041+.016*sin(seconds*lapRate(2.935))+.066*smileAt+.115*amused
    const eyelids=shut+(1-shut)*easeLids
    const laugh=glance(t,2.998,.37,.55,.828)+glance(t,17.96,.585,1.34,.425)+glance(t,24.76,.54,.88,.665)
    const closed=glance(t,5.86,.83,3.62,1.25)+glance(t,13.58,.94,2.21,1.02)+glance(t,20.65,.913,2.24,.98)
    const release=MathUtils.lerp(.83-.215*smileAt-.472*laugh-.026*sin(seconds*lapRate(2.35)),.994,closed)
    expression(seconds,eyelids,MathUtils.lerp(release,.285,amused),
      .0009*smileAt+.00055*amused-.00056*shut+.00013*cos(seconds*lapRate(1.97)))
    // Pelvis stays on the saddle. The downstroke shifts the shoulders toward the supporting arm.
    delta.set(.0036*cos(2*phase-.31),.0049*sin(2*phase+.23)+.0038*sin(seconds*lapRate(1.83)),.0115*sin(phase-.55))
    lift(delta.x,delta.y,delta.z)
    delta.y*=.66
    delta.z*=.75
    // Cancel the bicycle's pitch and bank. The head remains upright and
    // turns only with road curvature, the pedal stroke and timed glances.
    q.setFromAxisAngle(upright,straight+bend+turn+.009*sin(seconds*lapRate(2.918))+.006*sin(seconds*lapRate(1.49)))
    q.multiply(pitch.setFromAxisAngle(across,-.008+.007*sin(phase*2+.38)+.064*turn))
    head.quaternion.copy(level).multiply(q)
    head.position.copy(focus).sub(pivot.copy(focus).applyQuaternion(head.quaternion)).add(delta)
    jewelry.rotation.z=.076*sin(phase*2-.3)+.075*sin(seconds*lapRate(6.35))
    jewelry.position.copy(pin).sub(pivot.copy(pin).applyQuaternion(jewelry.quaternion))
    for(const name of ['locks','ribbons']) {
      const flowing=rigs.get(name)
      flowing.quaternion.identity().slerp(head.quaternion,name==='locks'?.052:.823)
      flowing.position.copy(focus).sub(pivot.copy(focus).applyQuaternion(flowing.quaternion)).add(delta)
    }
    locks(seconds,phase)
    ribbons(seconds,phase)
    return delta
  }
}
