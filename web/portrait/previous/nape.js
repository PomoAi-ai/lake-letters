import {BufferGeometry,Float32BufferAttribute} from 'three'
import {sectionAt} from './oval.js'
const ease=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
const under=Array.from({length:1465},(_,k)=>sectionAt(550+k*.125))
// Intersect the lower hemisphere of the actual loft, below each point
// of the jaw line. A cylinder pushed into the skull leaves a round cut.
function underChin(x,y){
  let lo=0,hi=under.length-1
  function delta(i){
    const [,r,f,m,b]=under[i]
    const c=-Math.sqrt(Math.max(0.,1-(y/r)**2))
    return m+.5*(f-b)*c+(.5*(f+b)-m)*c*c-x
  }
  while(hi-lo>1){
    const i=(lo+hi)>>1
    if(delta(i)>0)hi=i
    else lo=i
  }
  const f=delta(lo),g=delta(hi)
  if(g<0||f>0)throw Error('颈部落点超出下颌')
  return 550+(lo-f/(g-f))*.125
}
export function throat(){
  const pos=[],color=[],binding=[],indices=[]
  const columns=288,rows=136
  for(let i=0;i<columns;i++){
    const a=2*Math.PI*i/columns,c=Math.cos(a),s=Math.sin(a)
    const rx=132-17*c,ry=121
    const x=9+rx*c,y=ry*s
    const v=underChin(x,y),front=ease(.14,1,c)
    const step=39+6*front
    const slope=(underChin(x-c*1.2,y-s*1.2)-v)/1.2
    const rim=[x,y,v]
    const along=[x-step*c,y-step*s,v+slope*step]
    const hollow=[-9+80*c+front*8,75*s,680+27*front]
    const foot=[-80+99*c,99*s,876-10*c]
    // The fourth point follows the collar, the first follows the head.
    // Interpolate the bones over the length of the neck, not by height.
    for(let j=0;j<=rows;j++){
      const u=j/rows,t=1-u
      const sternum=Math.exp(-(((Math.abs(a-Math.PI)-2.20+u*.41)/.22)**2))
      const cord=sternum*3.1*Math.sin(Math.PI*u)**2
      const q=rim.map((p,k)=>p*t*t*t+3*t*t*u*along[k]+3*t*u*u*hollow[k]+u*u*u*foot[k])
      q[0]+=cord*c
      q[1]+=cord*s
      // Begin inside the skull, let the first rows follow the underside
      // tangentially, then ease away into the throat without a hard ring.
      const seam=ease(.035,.317,u)
      const surface=u>=.317?v:underChin(q[0],q[1])
      q[2]=q[2]*seam+(surface-.045)*(1-seam)
      pos.push(q[0],q[1],455-q[2])
      const progress=ease(.18,.95,u)
      const origin=.526+.175*ease(615,709,v)
      const sun=.35+.118*(1-c)+.285*front
      const shadow=origin+(sun-origin)*ease(.0,.49,u)+.143*front*Math.exp(-(((u-.35)/.201)**2))
      color.push(shadow+.174*ease(.67,1.,u),.54*cord+.55*ease(.21,.76,u),progress)
      const rest=ease(606,686,v)*ease(4,168,x)*(1-ease(.0,.725,u))
      binding.push((1-seam)*ease(606,686,surface)*ease(4,168,q[0])+seam*rest,u)
      if(j===rows)continue
      const k=i*(rows+1)+j,m=((i+1)%columns)*(rows+1)+j
      indices.push(k,k+1,m,m,k+1,m+1)
    }
  }
  // Close the base below the high collar for inspection from underneath.
  const tip=pos.length/3
  pos.push(-80,0,-421); color.push(.72,0,1); binding.push(0,1)
  for(let i=0;i<columns;i++)indices.push(tip,((i+1)%columns)*(rows+1)+rows,i*(rows+1)+rows)
  const mesh=new BufferGeometry()
  mesh.setAttribute('position',new Float32BufferAttribute(pos,3))
  mesh.setAttribute('color',new Float32BufferAttribute(color,3))
  mesh.setAttribute('jawAttach',new Float32BufferAttribute(binding,2))
  mesh.setIndex(indices)
  mesh.computeVertexNormals()
  return mesh
}
