// The postcard and the inspection player use the same lake. At the postcard
// scale, shorten runs of nearly straight hair by sampling entire rings. Do
// not remove strands, locks, facial features, pigments or joint channels.
const { MeshoptDecoder } = require('meshoptimizer/decoder')
const { MeshoptEncoder } = require('meshoptimizer/encoder')
const { deltaExtension, restore } = require('./strips.js')
const { compress } = require('./pack.cjs')

function sampleRings(positions, indices, scale, locks) {
  const count = positions.length/3
  const source = new Uint32Array(count)
  const triangles = new Uint32Array(indices.length)
  let used=0, out=0, pieces=0

  // Bound the difference between each rail of the original tube and its
  // chord, including the tube's outer edges. Preserve start and end rings.
  function piece(first, end, corners) {
    const sides = Math.max(...indices.subarray(corners,corners+6))-first-1
    const fan = sides !== 5 || (end-first)%5 !== 0
    const length = (end-first-(fan?2:0))/sides
    if (!Number.isInteger(length) || length<2 || sides<5) throw Error('发束截面不连续')
    const tolerance = (locks ? 0.00038 : 0.00036)/scale
    const keep = new Uint8Array(length)
    keep[0] = keep[length-1] = 1
    const step=sides*3
    function split(left,right) {
      let peak=tolerance*tolerance, pivot=-1
      const a=(first+sides*left)*3, b=(first+sides*right)*3
      for(let i=left+1;i<right;i++) {
        const t=(i-left)/(right-left)
        const n=(first+sides*i)*3
        for(let k=0;k<step;k+=3) {
          const x=positions[n+k]-positions[a+k]*(1-t)-positions[b+k]*t
          const y=positions[n+k+1]-positions[a+k+1]*(1-t)-positions[b+k+1]*t
          const z=positions[n+k+2]-positions[a+k+2]*(1-t)-positions[b+k+2]*t
          const d=x*x+y*y+z*z
          if(d>peak) {peak=d;pivot=i}
        }
      }
      if(pivot<0)return
      keep[pivot]=1
      split(left,pivot)
      split(pivot,right)
    }
    split(0,length-1)

    const base=used
    const advance=sides>=54 ? 2 : 1
    const width=sides/advance
    for(let i=0;i<length;i++) {
      if(!keep[i])continue
      const row=used
      for(let j=0;j<width;j++) {
        source[used++]=first+i*sides+j*advance
        if(i===0)continue
        const a=row+j, b=row+(j+1)%width
        triangles[out++]=a-width; triangles[out++]=b-width; triangles[out++]=b
        triangles[out++]=a-width; triangles[out++]=b; triangles[out++]=a
      }
    }
    // Preserve the original start and end cap triangulations.
    if(fan) {
      const last=used-width
      for(let j=0;j<width;j++) {
        const next=(j+1)%width
        triangles[out++]=used; triangles[out++]=base+next; triangles[out++]=base+j
        triangles[out++]=used+1; triangles[out++]=last+j; triangles[out++]=last+next
      }
      source[used++]=end-2
      source[used++]=end-1
      pieces++
      return
    }
    const last=corners+6*(end-first-2)
    for(let i=last-(sides-2)*6;i<last;i++){
      const id=indices[i]
      triangles[out++]=id<first+sides ? base+(id-first) : used+(id-end)
    }
    pieces++
  }

  // Each exported sweep has disjoint vertex indices. Triangle order is
  // retained by the codec, although any corner may be first.
  let start=0,corners=0,max=-1
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i], b=indices[i+1], c=indices[i+2]
    if(i && Math.min(a,b,c)>max){
      piece(start,max+1,corners)
      corners=i
      start=max+1
    }
    max=Math.max(max,a,b,c)
  }
  piece(start,max+1,corners)
  if(max+1!==count || out!==6*(used-2*pieces))throw Error('发束端面数量不符')
  return {source:source.subarray(0,used),indices:triangles.subarray(0,out),pieces}
}

const extension = view => view.extensions[deltaExtension] || view.extensions.KHR_meshopt_compression

module.exports = async function preview(input, cut) {
  await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready])
  const end=20+input.readUInt32LE(12)
  const doc=JSON.parse(input.toString('utf8',20,end))
  const body=input.subarray(end+8)
  const viewOf=id=>doc.bufferViews[doc.accessors[id].bufferView]
  const bytesOf=ext=>body.subarray(ext.byteOffset,ext.byteOffset+ext.byteLength)
  const changes=new Map()
  function decode(id) {
    const view=viewOf(id), ext=extension(view)
    const bytes=new Uint8Array(view.byteLength)
    MeshoptDecoder.decodeGltfBuffer(bytes,ext.count,ext.byteStride,bytesOf(ext),ext.mode)
    if(ext.steps)restore(bytes,ext)
    return bytes
  }
  function replace(id,bytes,count,row) {
    const view=viewOf(id), ext=extension(view), a=doc.accessors[id]
    a.count=count
    const {data,delta}=compress(bytes,a,ext.mode,ext.byteStride,row)
    changes.set(view,{data,delta,count})
  }

  const limit=cut-end-8
  for(const node of doc.nodes) {
    if (!/^(02|03) (Filaments|Kumquat)/.test(node.name))continue
    const p=doc.meshes[node.mesh].primitives[0]
    const idx=extension(viewOf(p.indices))
    if(idx.byteOffset+idx.byteLength>limit) continue
    const position=p.attributes.POSITION
    const raw=decode(position)
    let positions=new Float32Array(raw.buffer)
    if(doc.accessors[position].componentType===5122) {
      const ints=new Int16Array(raw.buffer)
      positions=new Float32Array(ints.length/4*3)
      for(let i=0;i<positions.length;i++)positions[i]=ints[Math.floor(i/3)*4+i%3]/32767
    }
    const {source,indices,pieces}=sampleRings(positions,new Uint32Array(decode(p.indices).buffer),node.scale?node.scale[0]:1,'_COMB' in p.attributes)
    const row=Math.max(...indices.subarray(0,6))-1
    for(const id of Object.values(p.attributes)){
      const bytes=id===position?raw:decode(id)
      const stride=extension(viewOf(id)).byteStride
      const smaller=new Uint8Array(source.length*stride)
      for(let i=0;i<source.length;i++)for(let k=0;k<stride;k++)smaller[i*stride+k]=bytes[source[i]*stride+k]
      if(id===position && stride===12) {
        const f=new Float32Array(smaller.buffer)
        for(let i=0;i<f.length;i++) f[i]=Math.round(f[i]*262144)/262144
      }
      replace(id,smaller,source.length,row)
    }
    replace(p.indices,new Uint8Array(indices.buffer,0,indices.byteLength),indices.length)
    console.log(node.name, pieces+' 束',positions.length/3,'→',source.length)
  }

  // Only the prefix is new. Re-use the tail of the GLB byte for byte so
  // opening the full inspection player reuses the same cached scenery.
  const blocks=[]
  let saved=0, copied=0
  for(const view of doc.bufferViews){
    const ext=extension(view), start=ext.byteOffset
    ext.byteOffset-=saved
    if(!changes.has(view))continue
    const {data,delta,count}=changes.get(view)
    const pad=(4-data.byteLength%4)%4
    blocks.push(body.subarray(copied,start),data,Buffer.alloc(pad))
    copied=start+Math.ceil(ext.byteLength/4)*4
    saved+=copied-start-data.byteLength-pad
    const {buffer,byteOffset,byteStride,mode}=ext
    view.byteLength=count*byteStride
    view.extensions={ [delta?deltaExtension:'KHR_meshopt_compression']:{
      buffer,byteOffset,byteLength:data.byteLength,byteStride,mode,count,...delta
    }}
  }
  blocks.push(body.subarray(copied,limit))
  doc.buffers[0].byteLength-=saved
  const json=Buffer.from(JSON.stringify(doc))
  const pad=Buffer.alloc((4-json.length%4)%4,32)
  const header=Buffer.from(input.subarray(0,20))
  const bin=Buffer.from(input.subarray(end,end+8))
  bin.writeUInt32LE(doc.buffers[0].byteLength)
  header.writeUInt32LE(28+json.length+pad.length+doc.buffers[0].byteLength,8)
  header.writeUInt32LE(json.length+pad.length,12)
  return Buffer.concat([header,json,pad,bin,...blocks])
}
