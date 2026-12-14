const { surface } = require('./surfaces.cjs')
const patches = require('./patches.cjs')
const { random } = require('./random.js')
const { branch,spray,widthBin } = require('./leaves.js')
const { planes } = require('./streams.js')

// A leafy spray and its supporting twig have different materials. Locate
// them by their common bed, then read the axis from the two rings of bark.
function tree(bark,garden) {
  const wood=surface(bark),leaf=surface(garden)
  const stems=Array.from(wood.components()).filter(([,n,,k])=>n===8 && k===36)
  const leaves=Array.from(leaf.components()).filter(([,n,,k])=>n===8 && k===24 || n===23 && k===84)
  if(!stems.length || !leaves.length)return
  const axis=(i,k)=>(wood.point(i,k)+wood.point(i+1,k)+wood.point(i+2,k)+wood.point(i+3,k))/4
  const twigs=[]
  let cursor=0
  for(const [stem] of stems) {
    const p=[0,1,2].map(k=>axis(stem,k))
    const d=p.map((x,k)=>axis(stem+4,k)-x)
    // The tree base can have an unrelated undergrowth before the canopy.
    if(!twigs.length) {
      let best=Infinity
      for(let i=0;i<leaves.length;i++)for(const n of [2,4,5,6,7]) {
        const dist=Math.hypot(...p.map((x,k)=>x+.75*d[k]/n-leaf.point(leaves[i][0],k)))
        if(dist<best){best=dist;cursor=i}
      }
    }
    const [start,width]=leaves[cursor]
    const t=d.reduce((sum,x,k)=>sum+x*(leaf.point(start,k)-p[k]),0)
    const count=Math.round(.75*d.reduce((sum,x)=>sum+x*x,0)/t)
    if(count<2 || count>7 || leaves[cursor+count-1][0]!==start+(count-1)*width)
      throw Error('枝梢排列与原始模型不匹配')
    twigs.push({p,d,count,detail:width===23,stem,start})
    cursor+=count
  }
  return {wood,leaf,twigs,bark,garden}
}

// Mesh batches in the GLB are sorted by material and location. Recover the
// original drawing order from each tree's first spray, not node numbers.
function distance({twigs,leaf},rng) {
  const {p,d,count,detail,start}=twigs[0]
  const step=detail?23:8
  let end=start+step-1,peak=0
  spray(...p,...d,count,detail,rng,(x,y,z,len,w,dx,dy,dz,px,py,pz,nx,ny,nz)=>{
    peak=Math.max(peak,Math.hypot(
      leaf.point(end,0)-x-len*(dx-.35*w*nx),
      leaf.point(end,1)-y-len*(dy-.35*w*ny),
      leaf.point(end,2)-z-len*(dz-.35*w*nz)))
    end+=step
  })
  return peak
}

// Project the original positions, vertex normals and paint into the local
// blade frame. Sharing a small set of width-dependent normals preserves
// the highlight on the central fold without transmitting every vertex.
function template(count,bins) {
  const coords=new Float64Array(count*3),hits=new Uint32Array(bins)
  const normals=Array.from(hits,()=>new Float64Array(coords.length))
  const paints=new Map()
  let samples=0
  function sample(mesh,first,x,y,z,length,width,dx,dy,dz,px,py,pz,nx,ny,nz) {
    const {point,n,c,mark}=mesh
    const bin=bins===1?0:widthBin(width)
    const normal=normals[bin]
    hits[bin]++;samples++
    for(let j=0;j<count;j++) {
      const i=first+j
      mark[i]=1
      const a=point(i,0)-x,b=point(i,1)-y,h=point(i,2)-z
      coords[j*3]+=(a*dx+b*dy+h*dz)/length
      coords[j*3+1]+=(a*px+b*py+h*pz)/(length*width)
      coords[j*3+2]+=(a*nx+b*ny+h*nz)/(length*width)
      const u=n[i*4],v=n[i*4+1],w=n[i*4+2]
      normal[j*3]+=u*dx+v*dy+w*dz
      normal[j*3+1]+=u*px+v*py+w*pz
      normal[j*3+2]+=u*nx+v*ny+w*nz
    }
    const key=c[first*4]*65536+c[first*4+1]*256+c[first*4+2]
    if(!paints.has(key))paints.set(key,{id:paints.size,colors:c.subarray(first*4,(first+count)*4)})
    return paints.get(key).id
  }
  function shape() {
    if(!samples || hits.includes(0))throw Error('缺少树叶截面样本')
    return {coords:Array.from(coords,x=>+(x/samples).toFixed(6)),
      normals:normals.map((a,i)=>Array.from(a,x=>+(x/hits[i]).toFixed(3)))}
  }
  function palette(frame) {
    const values=new Uint8Array(paints.size*count*4)
    for(const {id,colors} of paints.values())values.set(colors,id*count*4)
    return frame.add(values)
  }
  return {sample,shape,palette}
}

module.exports=function trees(frame,flowers,meshes,generated) {
  const gardens=new Map(meshes.filter(m=>m.node.name==='08 Summer garden').map(m=>[m.node.extras.screened.join(),m]))
  const pending=meshes.filter(m=>m.node.name==='08 Plane bark').map(m=>tree(m,gardens.get(m.node.extras.screened.join()))).filter(Boolean)
  const rng=random(3458)
  const shapes=[template(8,1),template(8,32),template(23,32)]
  const trees=[],map=new Map()
  while(pending.length) {
    const i=pending.findIndex(t=>distance(t,rng.copy())<.0005)
    if(i<0)throw Error('无法匹配林木的生长顺序')
    const [{wood,leaf,bark,garden,twigs}]=pending.splice(i,1)
    const commands=[],tones=[]
    for(const {p,d,stem,count,detail,start} of twigs) {
      // The reference axis changes at a sharp threshold. Read its actual
      // direction before quantizing the branch, even at that threshold.
      const [x,y,z]=d
      const [a,b,c]=p.map((v,k)=>wood.point(stem,k)-v)
      const axial=Math.abs(x)/Math.hypot(x,y,z)
      const alternate=axial>.87 || axial>.85 &&
        (b*x-a*y)*Math.hypot(y,z)>(b*z-c*y)*Math.hypot(x,y)
      commands.push(...p.map((v,k)=>Math.round((v-leaf.origin[k])*1e5)),
        ...d.map(x=>Math.round(x*1e5)),stem,start,count+(detail?8:0)+(alternate?16:0))
      branch(...p,...d,(...pose)=>shapes[0].sample(wood,stem,...pose),alternate)
      let cursor=start
      spray(...p,...d,count,detail,rng,(...pose)=>{
        tones.push(shapes[detail?2:1].sample(leaf,cursor,...pose))
        cursor+=detail?23:8
      })
    }
    const id=map.size
    map.set(bark,wood);map.set(garden,leaf)
    trees.push({wood:id,leaf:id+1,
      commands:frame.add(planes(Int32Array.from(commands),9,9,1)),tones:frame.add(Uint8Array.from(tones))})
  }
  const ground=patches(frame,map,generated)
  frame.records.push({kind:'grove',trees,ground,shapes:shapes.map(s=>s.shape()),paints:shapes.map(s=>s.palette(frame))})
  const forest=new Set(map.keys())
  const beds=new Map()
  for(const m of meshes)if(m.node.extras.part===8 && !forest.has(m)){
    if(m.node.name==='08 Painted woodland')forest.add(m)
    else beds.set(m,surface(m))
  }
  flowers.records.push({kind:'flowers',ground:patches(flowers,beds,generated)})
  return forest
}
