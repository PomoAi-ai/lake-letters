import { BufferAttribute, DynamicDrawUsage } from 'three'

const tau = 2 * Math.PI
const clamp = x => Math.max(0,Math.min(1,x))
function smooth(a,b,x) {
  const t = clamp((x-a)/(b-a))
  return t*t*(3-2*t)
}

// The GLB stores each batch relative to its own quantization box.
// Decode once before altering the surface, including interleaved normalized attributes.
export function deform(group, bind) {
  return deformMeshes(group.children,bind)
}

// Expressions and shoulder motion only modify positions. Keep the
// original artist normals resident on the graphics device in those rigs.
export function deformPositions(group,bind) {
  return deformMeshes(group.children,bind,false)
}

export function deformMeshes(meshes,bind,changeNormals=true) {
  const updates = meshes.map(mesh => {
    const g = mesh.geometry
    for (const key of ['position','normal']) {
      const src = g.getAttribute(key)
      const dst = new BufferAttribute(new Float32Array(3*src.count),3)
      for (let i=0;i<src.count;i++) dst.setXYZ(i,src.getX(i),src.getY(i),src.getZ(i))
      if (key==='position' || changeNormals) dst.setUsage(DynamicDrawUsage)
      g.setAttribute(key,dst)
    }
    mesh.updateMatrix()
    g.applyMatrix4(mesh.matrix)
    mesh.position.set(0,0,0)
    mesh.scale.set(1,1,1)
    mesh.quaternion.identity()
    mesh.updateMatrix()
    mesh.frustumCulled = false
    const { position, normal } = g.attributes
    const change = bind(position.array,normal.array,g)
    return (a,b,c,d) => {
      change(a,b,c,d)
      position.needsUpdate = true
      if (changeNormals) normal.needsUpdate = true
    }
  })
  return (a,b,c,d) => {
    for (const update of updates) update(a,b,c,d)
  }
}

// Periodic Catmull-Rom interpolation passes through each sampled pose without a hitch at wrap.
function legs(group,data) {
  const bytes = s => s instanceof ArrayBuffer ? s : Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer
  const coords = new Int16Array(bytes(data.positions))
  const normals = new Int8Array(bytes(data.normals))
  const { unit,posture } = data
  const count = posture.length
  const contact = [new Float32Array(3),new Float32Array(3)]
  const change = deform(group,(p,n) => {
    const size = p.length
    if (size*count!==coords.length || coords.length!==normals.length)
      throw new Error('腿部采样与网格顶点数量不符')
    return (frame,w,x,y) => {
      const z = 1-w-x-y
      const i=((frame+count-1)%count)*size, j=frame*size
      const k=((frame+1)%count)*size, l=((frame+2)%count)*size
      for (let v=0;v<size;v++) {
        p[v] = (w*coords[i+v]+x*coords[j+v]+y*coords[k+v]+z*coords[l+v])*unit
        n[v] = (w*normals[i+v]+x*normals[j+v]+y*normals[k+v]+z*normals[l+v])/127
      }
    }
  })
  return phase => {
    const f = (phase/tau-Math.floor(phase/tau))*count
    const frame = Math.floor(f), t = f-frame
    const w = -.5*t*(1-t)*(1-t), x = 1+t*t*(1.5*t-2.5)
    const y = .5*t*(1+t*(4-3*t)), z = .5*t*t*(t-1)
    change(frame,w,x,y)
    for (let foot=0;foot<2;foot++) {
      const first = foot*count/2
      const j = (first+frame)%count
      const a=posture[(j+count-1)%count], b=posture[j]
      const c=posture[(j+1)%count], d=posture[(j+2)%count]
      for (let i=0;i<3;i++) contact[foot][i] = w*a[i]+x*b[i]+y*c[i]+z*d[i]-posture[first][i]
    }
    return contact
  }
}

// Place a point in the bound garment/bike at a moving joint in the rider's XY plane.
function pivot(group,angle,u,v,x=u,y=v) {
  const c=Math.cos(angle), s=Math.sin(angle)
  group.rotation.z=angle
  group.position.set(x-c*u+s*v,y-s*u-c*v,0)
}

function pedal(group,foot,data) {
  const { crank:[x,y],offset:[dx,dy],pitch } = data
  const sign = foot===0?1:-1
  const u=x+sign*dx, v=y+sign*dy
  const c=Math.cos(pitch[foot]), s=Math.sin(pitch[foot])
  // The sole and pedal are rigid. Only the leather above the ankle slides with the calf.
  const bend = deform(group,(p,n) => {
    const rest=p.slice(), normals=n.slice()
    const height=new Float32Array(p.length/3), slope=height.slice()
    for (let i=0,j=0;i<p.length;i+=3,j++) {
      const h=s*(p[i]-u)+c*(p[i+1]-v)
      if (h<=.092) continue
      const t=clamp((h-.039)/.082), f=t*t*(3-2*t)
      height[j]=(h-.092)*f
      slope[j]=f+(h-.092)*6*t*(1-t)/.082
    }
    return (lean,side) => {
      for (let i=0,j=0;i<p.length;i+=3,j++) {
        const d=height[j]
        if (!d) continue
        p[i]=rest[i]+d*lean*c
        p[i+1]=rest[i+1]-d*lean*s
        p[i+2]=rest[i+2]+d*side
        const dn=slope[j]*((c*normals[i]-s*normals[i+1])*lean+normals[i+2]*side)
        n[i]=normals[i]-s*dn
        n[i+1]=normals[i+1]-c*dn
      }
    }
  })
  return (cos,sin,contact) => {
    const tilt=.5*(pitch[foot]-pitch[1-foot])*(1-cos)
    pivot(group,tilt,u,v,x+sign*(dx*cos+dy*sin),y+sign*(dy*cos-dx*sin))
    bend(contact[1],sign*contact[2])
  }
}

// A common displacement field keeps both rows of piping and the four cloth layers together.
function pleats(x,h,z,out,i) {
  const side=smooth(-.08,.08,-z)
  const waist=smooth(1,1.85,((x+.214)/.108)**2+(z/.116)**2)
  const lap=waist*smooth(-.344,-.033,x)*smooth(.275,.165,Math.abs(z))
  out[i]=(1-side)*lap*Math.max(0,1.010-h)*4.5
  out[i+1]=side*lap*Math.max(0,1.033-h)*2.7
  const flutter=.008*waist*smooth(-.344,-.604,x)
  out[i+2]=flutter*Math.cos(17*x-6*z)
  out[i+3]=flutter*Math.sin(17*x-6*z)
}

function skirt(group) {
  return deform(group,(p,n) => {
    const rest=p.slice(), normals=n.slice(), field=new Float32Array(p.length/3*16)
    // Precompute shape gradients for the inverse-transpose normal correction.
    for (let i=0,j=0;i<p.length;i+=3,j+=16) {
      const x=p[i], y=p[i+1], z=p[i+2]
      pleats(x,y,z,field,j)
      pleats(x+.0005,y,z,field,j+4)
      pleats(x,y+.0005,z,field,j+8)
      pleats(x,y,z+.0005,field,j+12)
      for (let k=4;k<16;k++) field[j+k]=(field[j+k]-field[j+k%4])*2000
    }
    return (r,l,s,c) => {
      const dot = j => r*field[j]+l*field[j+1]+s*field[j+2]+c*field[j+3]
      for (let i=0,j=0;i<p.length;i+=3,j+=16) {
        p[i+1]=rest[i+1]+dot(j)
        const scale=1+dot(j+8)
        n[i]=normals[i]*scale-normals[i+1]*dot(j+4)
        n[i+2]=normals[i+2]*scale-normals[i+1]*dot(j+12)
      }
    }
  })
}

export function chainLine(side,data,cranks) {
  const dx=(data.crank[0]-data.hubs[1])/32
  const dy=(data.crank[1]-data.hubs[2]+side*.048)/32
  const radians=tau*cranks
  const links=Math.round(.097*radians/Math.hypot(dx,dy))
  return {dx,dy,ratio:side*links/radians}
}

function chain(group,side,data,cranks){
  const {dx,dy,ratio}=chainLine(side,data,cranks)
  return phase => {
    const d=phase*ratio-Math.round(phase*ratio)
    group.position.set(dx*d,dy*d,0)
  }
}

export function createDrive(rigs,data,cranks) {
  const [front,rear,radius]=data.hubs
  const [x,y]=data.crank
  const frontWheel=rigs.get('frontWheel'), rearWheel=rigs.get('rearWheel'), crank=rigs.get('crank')
  const top=chain(rigs.get('chainTop'),1,data,cranks), bottom=chain(rigs.get('chainBottom'),-1,data,cranks)
  const right=pedal(rigs.get('pedalR'),0,data), left=pedal(rigs.get('pedalL'),1,data)
  const cycle=legs(rigs.get('legs'),data), drape=skirt(rigs.get('skirt'))
  return (phase,roll) => {
    pivot(frontWheel,-roll,front,radius)
    pivot(rearWheel,-roll,rear,radius)
    pivot(crank,-phase,x,y)
    top(phase)
    bottom(phase)
    const c=Math.cos(phase), s=Math.sin(phase)
    const [r,l]=cycle(phase)
    right(c,s,r)
    left(c,s,l)
    drape(r[0],l[0],2*c*s,-2*s*s)
  }
}
