const { planes } = require('./streams.js')
const { fibres,spine } = require('./fibres.js')
const { MeshoptEncoder } = require('meshoptimizer/encoder')
const samples = require('./samples.cjs')
const { compress } = require('../pack.cjs')

// Measure all the rails, including the thin edges of a lock. Keep both
// ends and every turn that departs from the chord at postcard scale.
function sections(p,first,width,rows,stride,tolerance) {
  const keep=[0]
  const step=width*stride
  function split(left,right) {
    let peak=tolerance*tolerance, pivot=-1
    const a=first*stride+step*left, b=first*stride+step*right
    for(let i=left+1;i<right;i++) {
      const t=(i-left)/(right-left)
      const n=first*stride+step*i
      for(let k=0;k<step;k+=stride) {
        const x=p[n+k]-p[a+k]*(1-t)-p[b+k]*t
        const y=p[n+k+1]-p[a+k+1]*(1-t)-p[b+k+1]*t
        const z=p[n+k+2]-p[a+k+2]*(1-t)-p[b+k+2]*t
        const d=x*x+y*y+z*z
        if(d>peak) {peak=d;pivot=i}
      }
    }
    if(pivot<0)return
    split(left,pivot)
    keep.push(pivot)
    split(pivot,right)
  }
  split(0,rows-1)
  keep.push(rows-1)
  return keep
}

// Each micro-lock is an individually tapered, painted pentagonal tube.
// Encode its spine once instead of storing five positions + five normals.
// Preserve the first radial axis to fix the roll of each independent tube.
function filaments(frame,wind,{views,node,read,islands,resize,groom}) {
  const positions=read('POSITION'),color=read('COLOR_0')
  const unit=node.scale ? node.scale[0]/32767 : 1
  const stride=node.scale ? 4 : 3
  const fan=Boolean(node.scale)
  const lengths=[],spines=[],radii=[],tones=[],axes=[]
  const long=node.extras.rig==='locks'
  const guides=!fan && fibres(groom,long)
  const roots=guides && guides.map(g=>spine(g,0))
  const sequence=[],stations=[]
  if(guides)frame=wind
  let next=0
  for(const [first,n] of islands(read('indices'))) {
    const rows=(n-(fan?2:0))/5
    if(!Number.isInteger(rows) || rows<2)throw Error('发丝截面与模型不匹配')
    const keep=sections(positions,first,5,rows,stride,.00033/unit)
    lengths.push(keep.length)
    let guide,previous=0
    if(guides) {
      const at=first*stride
      const root=[0,1,2].map(k=>{
        let sum=0
        for(let i=0;i<5;i++)sum+=positions[at+i*stride+k]
        return Math.round(sum*2e4)
      })
      const distance=([x,y,z])=>(root[0]-x)**2+(root[1]-y)**2+(root[2]-z)**2
      if(next>=roots.length || distance(roots[next])>3) {
        let best=Infinity
        for(let i=0;i<roots.length;i++) {
          const d=distance(roots[i])
          if(d<best){next=i;best=d}
        }
      }
      sequence.push(next)
      guide=guides[next++]
    }
    for(const row of keep) {
      const base=first+row*5
      const at=stride*base
      let x=0,y=0,z=0
      for(let j=at;j<at+stride*5;j+=stride) {
        x+=positions[j];y+=positions[j+1];z+=positions[j+2]
      }
      x/=5;y/=5;z/=5
      const xyz=[Math.round(x*unit*1e5),Math.round(y*unit*1e5),Math.round(z*unit*1e5)]
      if(guide) {
        const station=Math.min(row,guide.path.length-1)
        const prediction=spine(guide,station)
        for(let i=0;i<3;i++)xyz[i]-=prediction[i]
        stations.push(station-previous)
        previous=station
      }
      spines.push(...xyz)
      const dx=positions[at]-x,dy=positions[at+1]-y,dz=positions[at+2]-z
      const radius=Math.hypot(dx,dy,dz)
      if(!row)axes.push(Math.round(127*dx/radius),Math.round(127*dy/radius),Math.round(127*dz/radius))
      const r=Math.round(radius*unit*5e5)
      if(r>255 || !radius)throw Error('发丝半径超出范围')
      radii.push(Math.max(1,r))
      tones.push(color[base*4],color[base*4+1],color[base*4+2])
    }
  }
  const count=radii.length*5+(fan?lengths.length*2:0)
  for(const key in views)resize(key,key==='indices'?6*(count-2*lengths.length):count)
  frame.records.push({kind:'silk',views,unit,count,
    lengths:frame.add(Uint16Array.from(lengths)),axes:frame.add(Int8Array.from(axes)),
    ...(guides && {long,sequence:frame.add(Uint16Array.from(sequence)),stations:frame.add(Uint16Array.from(stations))}),
    spines:frame.add(planes(Int32Array.from(spines),3,3,guides?0:2)),
    radii:frame.add(Uint8Array.from(radii)),tones:frame.add(planes(Uint8Array.from(tones),3,3,1))})
}

// The copper locks and the dynamic hair shader share the same sweep frames.
// Indigo has its own profile and a sculpted crown, so keep its coordinates.
function locks(frame,wind,{node,read,views,resize,islands,groom}) {
  const p=read('POSITION'),idx=read('indices')
  const copper=node.extras.part===2, long=node.extras.rig==='locks'
  const guides=groom.filter(([tail])=>Boolean(tail)===long)
  const keep=[],rings=[],sample=[]
  let head=0,headIndices=0,total=0
  for(const [first,n,at,size] of islands(idx)) {
    const width=Math.max(...idx.subarray(at,at+6))-first-1
    const rows=(n-2)/width
    if(!copper && !first && width>100) {
      head=n; headIndices=size
      for(let i=0;i<n;i++)keep.push(i)
      continue
    }
    if(!Number.isInteger(rows) || rows<2 || (copper && guides[rings.length][4].length!==rows))
      throw Error('发束导向曲线与模型不匹配')
    const indices=sections(p,first,width,rows,3,copper?.00038:.00021)
    const step=width>=54 && !(width%2) ? 2 : 1
    rings.push([width/step,indices.length])
    for(const row of indices) {
      sample.push(row)
      for(let j=0;j<width;j+=step)keep.push(first+row*width+j)
    }
    keep.push(first+n-2,first+n-1)
    total+=6*indices.length*(width/step)
  }
  const count=keep.length
  resize('indices',total+headIndices)
  const target=copper?wind:frame
  target.records.push({kind:'lock',views,count,rings,
    ...(copper ? {long,rows:target.add(Uint16Array.from(sample))} :
      {head:target.add(MeshoptEncoder.encodeIndexBuffer(new Uint8Array(idx.buffer,idx.byteOffset,4*headIndices),headIndices,4)),headIndices})})
  for(const key of Object.keys(views)) {
    if(key==='indices')continue
    resize(key,count)
    if(copper && key==='POSITION')continue
    const src=key==='POSITION'?p:read(key)
    const lanes=src.length*3/p.length
    const dst=new src.constructor(count*lanes)
    for(let i=0;i<count;i++)for(let j=0;j<lanes;j++)dst[i*lanes+j]=src[keep[i]*lanes+j]
    if(key==='POSITION') {
      const points=Int32Array.from(dst,x=>Math.round(x*262144))
      frame.records.push({kind:'points',view:views[key],span:frame.add(planes(points,3,3,2))})
      continue
    }
    const mode='ATTRIBUTES',byteStride=dst.BYTES_PER_ELEMENT*lanes
    const componentType=key==='_COMB'?5122:key==='NORMAL'?5120:5121
    const {data,delta}=compress(new Uint8Array(dst.buffer),{componentType,count},mode,byteStride,rings[0][0])
    if(samples(frame,node,key,views[key],dst,data))continue
    frame.records.push({kind:'vertex',view:views[key],count,byteStride,mode,...delta,span:frame.add(data)})
  }
}

module.exports={filaments,locks}
