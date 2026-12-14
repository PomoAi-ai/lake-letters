// Derive the homepage streams from the same packed GLB as the study page.
// Every stream contains independent views. Unpacking and growing the hair
// can begin without waiting for the final section of shoreline.
const { MeshoptDecoder } = require('meshoptimizer/decoder')
const { MeshoptEncoder } = require('meshoptimizer/encoder')
const samples = require('./card/samples.cjs')
const { filaments, locks } = require('./card/hair.cjs')
const { deltaExtension, restore } = require('./strips.js')
const { cardFiles, types, planes } = require('./card/streams.js')

class Frame {
  offset = 0
  blocks = []
  records = []

  add(array) {
    const span = [this.offset, array.byteLength]
    const pad = (4 - array.byteLength % 4) % 4
    this.blocks.push(Buffer.from(array.buffer,array.byteOffset,array.byteLength),Buffer.alloc(pad))
    this.offset += array.byteLength + pad
    return span
  }

  finish() {
    const table = Buffer.from(JSON.stringify(this.records))
    const header = Buffer.alloc(4 + (table.length + 3 & ~3), 32)
    header.writeUInt32LE(header.length-4)
    table.copy(header,4)
    return Buffer.concat([header,...this.blocks])
  }
}

function motion(frame, doc) {
  const extras=doc.scenes[doc.scene].extras
  const {drive,groom}=extras
  // The guide coordinates in the master are rounded to one micron.
  const values=[]
  extras.groom=groom.map(([tail,tone,depth,fine,path])=>{
    for(const point of path) for(const x of point) values.push(Math.round(x*1e6))
    return [tail,tone,depth,fine,path.length]
  })
  const curves=frame.add(planes(Int32Array.from(values),9,9,2))
  for (const [key,Type] of [['positions',Int16Array],['normals',Int8Array]]) {
    const data=Buffer.from(drive[key],'base64')
    const samples=new Type(data.buffer,data.byteOffset,data.length/Type.BYTES_PER_ELEMENT)
    drive[key]=frame.add(planes(samples,3,samples.length/drive.posture.length,1))
  }
  frame.records.unshift({kind:'scene',doc,curves})
}

// Triangle order and island boundaries survive the meshopt triangle codec
// even when it cyclically permutes the corners of a triangle.
function *islands(indices) {
  let start=0,first=0,peak=-1
  for(let i=0;i<indices.length;i+=3) {
    const a=indices[i],b=indices[i+1],c=indices[i+2]
    if(i && Math.min(a,b,c)>peak) {
      yield [first,peak+1-first,start,i-start]
      first=peak+1
      start=i
    }
    peak=Math.max(peak,a,b,c)
  }
  yield [first,peak+1-first,start,indices.length-start]
}

module.exports = async function preview(input) {
  await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready])
  const end=20+input.readUInt32LE(12)
  const doc=JSON.parse(input.toString('utf8',20,end))
  const body=input.subarray(end+8)
  const frames=Object.fromEntries(cardFiles.map(name=>[name,new Frame()]))
  const layouts=doc.bufferViews.map(view=>{
    const ext=view.extensions[deltaExtension] || view.extensions.KHR_meshopt_compression
    view.buffer=0
    view.byteOffset=0
    view.extensions={LAKE_card:{}}
    return ext
  })
  const bytesOf=ext=>body.subarray(ext.byteOffset,ext.byteOffset+ext.byteLength)
  function decode(id) {
    const a=doc.accessors[id], ext=layouts[a.bufferView]
    const bytes=new Uint8Array(ext.count*ext.byteStride)
    MeshoptDecoder.decodeGltfBuffer(bytes,ext.count,ext.byteStride,bytesOf(ext),ext.mode)
    if(ext.steps)restore(bytes,ext)
    return new types[a.componentType](bytes.buffer)
  }
  function stream(mesh) {
    const {node}=mesh
    const p=node.extras.part
    if(p===1)return frames.wardrobe
    if(p===8)return forest.has(mesh) ? frames.avenue : frames.garden
    if(p>=9)return frames.village
    if(/^(02|03) (Filaments|Kumquat|Hydrangea)/.test(node.name))return frames.curls
    return frames.rider
  }

  const {groom}=doc.scenes[doc.scene].extras
  const meshes=doc.nodes.filter(node=>node.mesh!==undefined).map(node=>{
    const p=doc.meshes[node.mesh].primitives[0]
    const ids={...p.attributes,indices:p.indices}
    const views=Object.fromEntries(Object.entries(ids).map(([name,id])=>[name,doc.accessors[id].bufferView]))
    const read=name=>decode(ids[name])
    const resize=(name,count)=>{
      doc.accessors[ids[name]].count=count
      const id=views[name]
      doc.bufferViews[id].byteLength=count*layouts[id].byteStride
    }
    return {node,views,read,resize,islands,groom}
  })
  const generated=new Set()
  const forest=require('./card/trees.cjs')(frames.avenue,frames.garden,meshes,generated)
  require('./card/canopy.cjs')(frames.village,meshes,generated)
  for(const mesh of meshes) {
    const {node,views}=mesh
    const frame=stream(mesh)
    if(node.name==='01 Steamed rice · grains') {
      require('./card/grains.cjs')(frame,mesh,doc.scenes[doc.scene].extras.picnic[0][1])
      generated.add(mesh)
    }
    if(frame===frames.curls) {
      if(node.name.includes('Filaments'))filaments(frame,frames.wind,mesh)
      else locks(frame,frames.wind,mesh)
      continue
    }
    // Preserve triangle order, rig channels and portrait attributes.
    for(const [field,view] of Object.entries(views)) {
      if(generated.has(mesh) && view!==views.indices)continue
      const ext=layouts[view]
      const {count,byteStride,mode,wordSize,steps}=ext
      if(mode==='ATTRIBUTES' && count>=2048 &&
        samples(frame,node,field,view,mesh.read(field),bytesOf(ext)))continue
      frame.records.push({kind:'vertex',view,count,byteStride,mode,wordSize,steps,span:frame.add(bytesOf(ext))})
    }
  }
  doc.buffers=[{byteLength:Math.max(...doc.bufferViews.map(v=>v.byteLength))}]
  for(const name of ['extensionsUsed','extensionsRequired']){
    doc[name]=doc[name].filter(s=>s!=='KHR_meshopt_compression' && s!==deltaExtension)
    doc[name].push('LAKE_card')
  }
  motion(frames.wind,doc)
  return cardFiles.map(name=>frames[name].finish())
}
