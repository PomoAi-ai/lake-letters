import {BufferGeometry,Float32BufferAttribute,Mesh,ShaderMaterial,Vector3,DoubleSide} from 'three'

import {sphere} from './tissue.js'

// The portrait coordinate frame is fixed to the head bone. Both eyeballs
// are complete solids. They remain in place when the lids meet.
const H=109.6
const position=(x,y,v)=>[x-1357,y,455-v]
function sclera(h,v){
  return sphere.x+Math.sqrt(Math.max(0,sphere.radius**2-(h-sphere.y)**2-(v-sphere.z)**2))
}
function globe(side){
  const coords=[],triangles=[]
  const sectors=192,parallels=128
  // One vertex per meridian at each parallel, shared seam, two poles.
  // There is no open edge at the back of the eye.
  function add(d,e,r){
    const {x,y,z,radius}=sphere
    coords.push(...position(x+radius*r,side*(y+radius*d),z+radius*e))
  }
  add(0,-1,0)
  for(let j=1;j<parallels;j++){
    const a=Math.PI*j/parallels
    for(let i=0;i<sectors;i++){
      const b=2*Math.PI*i/sectors
      add(Math.sin(a)*Math.cos(b),-Math.cos(a),Math.sin(a)*Math.sin(b))
      const u=1+(j-1)*sectors+i,v=1+(j-1)*sectors+(i+1)%sectors
      if(j===1)triangles.push(0,v,u)
      if(j===parallels-1)triangles.push(u,v,1+(parallels-1)*sectors)
      else triangles.push(u,v,v+sectors,u,v+sectors,u+sectors)
    }
  }
  add(0,1,0)
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(coords,3))
  if(side<0)triangles.reverse()
  g.setIndex(triangles)
  g.computeVertexNormals()
  return g
}

// The rings are periodic with no end poles at either canthus. Triangulate
// each quad along the same diagonal for the WebGL index buffer.
function rings(count,rows,point,cap,reverse=false){
  const coords=[],uv=[],triangles=[]
  for(let j=0;j<=rows;j++)for(let i=0;i<count;i++){
    const [x,y,z,a,b]=point(2*Math.PI*i/count,j/rows)
    coords.push(x,y,z)
    uv.push(a,b)
    if(j===rows)continue
    const k=count*j+i,n=count*j+(i+1)%count
    triangles.push(k,n,n+count,k,n+count,k+count)
  }
  if(cap){
    const center=coords.length/3
    coords.push(...cap)
    uv.push(0,0)
    for(let i=0;i<count;i++)triangles.push(center,(i+1)%count,i)
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(coords,3))
  if(reverse)triangles.reverse()
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setIndex(triangles)
  g.computeVertexNormals()
  return g
}
function lens(side){
  return rings(192,76,(theta,row)=>{
    const r=.003+1.013*row, u=Math.cos(theta)*r*1.63, v=Math.sin(theta)*r
    const h=side*106.7-.44+31.16*u, y=465.7+34.17*v
    return [...position(sclera(Math.abs(h),y)+.35+3.58*(1-r*r)**2,h,y),u,v]
  },position(sclera(Math.abs(side*106.7-.44),465.7)+3.38,side*106.7-.44,465.7))
}
function lids(side){
  return rings(320,76,(theta,t)=>{
    const w=Math.cos(theta), z=Math.sin(theta)
    const k=Math.max(0,1-w*w)
    const line=471.2+4.1*w
    const v=line+(z<0?-44.1*k**.884*(1+.169*w):26.18*k**.57-1.1*w*k)
    const rr=Math.max(0,(t-.125)/.875)
    const h=H+w*(54.3+18.7*rr)
    const height=v+(line+z*(z<0?73:60)-v)*rr
    const x=sclera(h,height)-.83+7.2*Math.min(1,t/.125)
    return [...position(x,side*h,height),theta,t]
  },null,side<0)
}
function sockets(geometry,portrait){
  const g=new BufferGeometry()
  for(const [name,attribute] of Object.entries(geometry.attributes))g.setAttribute(name,attribute)
  const p=g.attributes.position
  const cut=new Uint8Array(p.count)
  const q=new Vector3(),inverse=portrait.clone().invert()
  for(let i=0;i<p.count;i++){
    q.fromBufferAttribute(p,i).applyMatrix4(inverse)
    const u=(Math.abs(q.y)-H)/73
    const v=455-q.z-471.2-4.1*u
    if(q.x>50&&Math.hypot(u,v/(v<0?73:60))<.888)cut[i]=1
  }
  // Angular loops of the lids overlap this cut by several facial rings.
  const src=geometry.index.array, dst=[]
  for(let i=0;i<src.length;i+=3){
    if(cut[src[i]]&&cut[src[i+1]]&&cut[src[i+2]])continue
    dst.push(src[i],src[i+1],src[i+2])
  }
  if(dst.length===src.length)throw Error('没有切出眼眶')
  g.setIndex(dst)
  return g
}


// Recover each lash's distance to the artist's original skin in both poses.
// Only the roots should lie on a common lid. Collapsing tips onto a single
// relief plane destroys the tapered blades and produces z-fighting.
function lashOffsets(head,skin,portrait,blink){
  const inverse=portrait.clone().invert()
  const q=new Vector3(),delta=new Vector3()
  const base=skin.geometry.attributes.position
  const rows=[]
  for(let row=68;row<=244;row++){
    const xs=[],ys=[]
    for(let i=166;i<=332;i++){
      q.fromBufferAttribute(base,432*row+i).applyMatrix4(inverse)
      xs.push(q.x)
      ys.push(q.y)
    }
    rows.push([455-q.z,ys,xs])
  }
  function at(row,h){
    const [,ys,xs]=row
    let lo=0,hi=ys.length-1
    while(hi-lo>1){
      const mid=(lo+hi)>>1
      if(ys[mid]<h)lo=mid
      else hi=mid
    }
    const f=(Math.min(ys[hi],h)-ys[lo])/(ys[hi]-ys[lo])
    return xs[lo]+(xs[hi]-xs[lo])*f
  }
  function lift(q){
    const h=Math.abs(q.y),v=455-q.z
    let lo=0,hi=rows.length-1
    while(hi-lo>1){
      const mid=(lo+hi)>>1
      if(rows[mid][0]<v)lo=mid
      else hi=mid
    }
    const t=(v-rows[lo][0])/(rows[hi][0]-rows[lo][0])
    return q.x-(1-t)*at(rows[lo],h)-t*at(rows[hi],h)
  }
  for(const name of ['lid','lower','crease'])for(const part of head.getObjectByName(name).children){
    const {position,_fold}=part.geometry.attributes
    const values=new Float32Array(position.count*2)
    for(let i=0;i<position.count;i++){
      delta.fromBufferAttribute(_fold,i).multiplyScalar(.05)
      for(let j=0;j<2;j++){
        q.fromBufferAttribute(position,i).addScaledVector(delta,j-blink).applyMatrix4(inverse)
        const height=lift(q)
        values[2*i+j]=Math.max(.68,Math.min(28,height))
      }
    }
    part.geometry.setAttribute('clearance',new Float32BufferAttribute(values,2))
    if(!part.material.name.startsWith('Micro hair'))continue
    // Each painted blade has 34 stations by 6 rows. Between them are
    // seven-sided fibres with 17 stations. Translate a complete fibre
    // from its root instead of pressing its tip back against the face.
    const blades=(name==='lid'?10:6)*34*6
    const count=name==='lid'?57:20
    const span=blades+count*17*7
    if(position.count!==span*2)throw Error('睫毛环数与当前模型不符')
    for(let pose=0;pose<2;pose++){
      const anchors=new Float32Array(position.count*3)
      const root=new Vector3()
      for(let k=0;k<2;k++)for(let f=0;f<count;f++){
        const start=k*span+blades+119*f
        root.set(0,0,0)
        for(let j=start;j<start+7;j++){
          delta.fromBufferAttribute(_fold,j).multiplyScalar(.05)
          root.add(q.fromBufferAttribute(position,j).addScaledVector(delta,pose-blink))
        }
        root.multiplyScalar(1/7).applyMatrix4(inverse)
        root.set(root.x+1357,root.y,455-root.z)
        for(let j=start;j<start+119;j++)root.toArray(anchors,j*3)
      }
      part.geometry.setAttribute(pose?'closedRoot':'openRoot',new Float32BufferAttribute(anchors,3))
    }
  }
}

export function assembleEyes(head,skin,portrait){
  const oldEyes=head.getObjectByName('iris').children.slice()
  const eye=oldEyes[0].material
  const surface=skin.material
  lashOffsets(head,skin,portrait,eye.uniforms.shut.value)
  const intact=skin.geometry,opening=sockets(intact,portrait)
  const parts=[]
  for(const [kind,make] of [['GLOBE',globe],['HONEY_LENS',lens],['LID_VOLUME',lids]]){
    const tissue=kind==='LID_VOLUME'
    const original=tissue?surface:eye
    let fragment=original.fragmentShader
    if(!tissue){
      // Only a narrow contact shadow beneath the upper eyelid. A stripe
      // covering the top fifth of the sclera reads as a concavity.
      fragment=fragment.replace('1.-smoothstep(.128,.233,row-.062*w)',' .54*(1.-smoothstep(.0,6.2,p.z-top))')
        .replace('paper*=1.-.147','paper*=1.-.042')
        .replace('smoothstep(.049,.261,row))*vec3(.451,.519,.563)','smoothstep(.0,.124,row))*vec3(.24,.29,.32)')
    }
    if(kind==='GLOBE'){
      const from=fragment.indexOf('float center=mix(106.7')
      const to=fragment.indexOf('#endif',from)
      if(from<0||to<0)throw Error('无法装配巩膜材质')
      fragment=fragment.slice(0,from)+'vec3 c=paper;\n'+fragment.slice(to)
    }
    if(kind==='HONEY_LENS'){
      const from=fragment.indexOf('float center=mix(106.7')
      const to=fragment.indexOf('float d=length(q);',from)
      fragment=fragment.slice(0,from)+`vec2 q=pigment.xy;
        float glass=smoothstep(.44,.994,profile)*smoothstep(.07,.98,profile);
        float distal=smoothstep(.15,.56,pigment.z);
        glass*=1.-distal;
        q.x=(q.x-.318*s*glass)/(1.+.286*glass+.115*distal);
        if(length(q)>1.012)discard;
        `+fragment.slice(to)
      fragment=fragment.replace('c=mix(c,vec3(.109,.021,.01),smoothstep(.684,1.,shut));','')
    }
    if(tissue){
      fragment=fragment.replace('float dimple=spot(',`
          float seam=1.-smoothstep(.078,.147,pigment.y);
          float lower=smoothstep(-.18,.18,pigment.x);
          c=mix(c,mix(vec3(.382,.084,.052),vec3(1.,.383,.237),lower),seam*.43);
          float rolled=smoothstep(.091,.124,pigment.y)*(1.-smoothstep(.128,.16,pigment.y));
          c=mix(c,mix(vec3(.089,.019,.006),vec3(.478,.143,.081),lower),rolled*(.7-.34*lower));
          c+=vec3(.014,.064,.07)*lower*exp(-sq((pigment.y-.162)/.019));
          float dimple=spot(`)
    }
    const mat=new ShaderMaterial({
      name:kind,side:DoubleSide,vertexColors:true,
      defines:{[kind]:1,ZONE:0},
      uniforms:{...original.uniforms},
      vertexShader:original.vertexShader,fragmentShader:fragment
    })
    for(const side of [-1,1]){
      const geo=make(side).applyMatrix4(portrait)
      const mesh=new Mesh(geo,mat)
      mesh.name=kind+(side===1?'_L':'_R')
      mesh.frustumCulled=false
      mesh.userData.rig='anatomy'
      head.add(mesh)
      parts.push(mesh)
    }
  }
  return {
    parts,eye,oldEyes,opening,intact,
    set(active){
      skin.geometry=active?opening:intact
      for(const part of parts)part.visible=active
      for(const mesh of oldEyes)mesh.visible=!active
    }
  }
}
