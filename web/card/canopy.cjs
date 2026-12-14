const {surface,remainder}=require('./surfaces.cjs')
const {crown}=require('./canopy.js')

// Candidate seeds from riva_cluster's call sites. The two whorls identify
// the seed independently of the tree's position, orientation and height.
function catalogue() {
  const seeds=new Set()
  for(let i=0;i<130;i++) {
    seeds.add(i);seeds.add(i*.726);seeds.add(i*.976)
    for(let j=0;j<6;j++)seeds.add(2.37*i+j)
  }
  for(let i=0;i<8;i++)for(let j=0;j<5;j++)seeds.add(4.788*i+1.56*j)
  return Array.from(seeds,seed=>({
    seed:Math.fround(seed),x:Math.sin(seed*2),y:Math.sin(seed*2+1.02),
    base:crown(seed,14)
  }))
}

// Least squares over the complete patch. The third local coordinate
// always points up, while the first two can be stretched and rotated.
function fit(p,start,model,count) {
  let u=0,v=0,w=0,x=0,y=0,z=0
  for(let j=0;j<count;j++) {
    const i=(start+j)*4
    u+=model[3*j];v+=model[3*j+1];w+=model[3*j+2]
    x+=p[i];y+=p[i+1];z+=p[i+2]
  }
  u/=count;v/=count;w/=count;x/=count;y/=count;z/=count
  let uu=0,vv=0,uv=0,ux=0,vx=0,uz=0,vz=0,ww=0,wy=0
  for(let j=0;j<count;j++) {
    const i=4*(start+j)
    const a=model[3*j]-u,b=model[3*j+1]-v,c=model[3*j+2]-w
    uu+=a*a;vv+=b*b;uv+=a*b
    ux+=a*(p[i]-x);vx+=b*(p[i]-x)
    uz+=a*(p[i+2]-z);vz+=b*(p[i+2]-z)
    ww+=c*c;wy+=c*(p[i+1]-y)
  }
  const det=uu*vv-uv*uv
  const a=(ux*vv-vx*uv)/det,b=(vx*uu-ux*uv)/det
  const d=(uz*vv-vz*uv)/det,e=(vz*uu-uz*uv)/det,h=wy/ww
  x-=a*u+b*v;y-=h*w;z-=d*u+e*v
  for(let j=0;j<count;j++) {
    const i=4*(start+j),s=model[j*3],t=model[j*3+1]
    if(Math.abs(x+s*a+t*b-p[i])>1.5 || Math.abs(y+h*model[j*3+2]-p[i+1])>1.5 ||
       Math.abs(z+s*d+t*e-p[i+2])>1.5)return
  }
  return [a,b,d,e,x,y,z,h]
}

function identify(items,p,start,count) {
  const height=(p[(start+13)*4+1]-p[start*4+1])/2
  function phase(j) {
    let sum=0
    for(let k=0;k<6;k+=2)sum+=p[(start+j+k)*4+1]-p[(start+j+k+1)*4+1]
    return sum/(1.32*height)
  }
  const x=phase(1),y=phase(7),tolerance=5/height
  for(const item of items) {
    if(Math.abs(item.x-x)>tolerance || Math.abs(item.y-y)>tolerance)continue
    if(!fit(p,start,item.base,14))continue
    const model=crown(item.seed,count)
    const transform=fit(p,start,model,count)
    if(transform)return [item.seed,...transform]
  }
}

// Reuse painted vertices and close normal fields. No position sample is
// removed when a patch is unique or cannot be recognized.
function palette(frame,Type,limit) {
  const variants=new Map(),entries=[]
  let size=0
  function add(key,array) {
    if(!variants.has(key))variants.set(key,[])
    const list=variants.get(key)
    next:for(const item of list) {
      for(let j=0;j<array.length;j++)if(Math.abs(item.array[j]-array[j])>limit)continue next
      return item.id
    }
    list.push({id:size,array})
    entries.push(array)
    size+=array.length/4
    return size-array.length/4
  }
  function pack() {
    const data=new Type(size*4)
    let i=0
    for(const a of entries){data.set(a,i);i+=a.length}
    return frame.add(data)
  }
  return {add,pack}
}

module.exports=function canopies(frame,meshes,generated) {
  const beds=[],items=catalogue()
  const paletteC=palette(frame,Uint8Array,0),paletteN=palette(frame,Int8Array,3)
  for(const mesh of meshes) {
    if(mesh.node.extras.part!==9 || !mesh.node.scale)continue
    const bed=surface(mesh)
    const islands=Array.from(bed.components())
    const commands=[],normals=[]
    for(let i=0;i<islands.length;i++) {
      const [start,n,,k]=islands[i]
      if(n!==14 || k!==72)continue
      let count=14
      while(islands[i+1]?.[1]===6 && islands[i+1][3]===15) {count+=6;i++}
      if(count!==86 && count!==200)continue
      const pose=identify(items,bed.p,start,count)
      if(!pose)continue
      bed.mark.fill(1,start,start+count)
      const key=pose[0]*256+count
      const colors=paletteC.add(key,bed.c.subarray(start*4,(start+count)*4))
      const light=paletteN.add(key,bed.n.subarray(start*4,(start+count)*4))
      commands.push(start,count,...pose,colors)
      normals.push(start,light,count)
    }
    if(!commands.length)continue
    generated.add(mesh)
    beds.push({mesh:remainder(frame,bed),commands:frame.add(Float32Array.from(commands)),
      normals:frame.add(Uint32Array.from(normals))})
  }
  frame.records.push({kind:'canopy',beds,colors:paletteC.pack(),normals:paletteN.pack()})
}
