// Our Blender exporter stores one tightly packed accessor in each buffer view.
// Keep the original GLBs editable and compress only the bytes served to browsers.
const { MeshoptEncoder } = require('meshoptimizer/encoder')

module.exports = async function pack(input) {
  await MeshoptEncoder.ready
  const end = 20 + input.readUInt32LE(12)
  const doc = JSON.parse(input.toString('utf8',20,end))
  const payload = input.subarray(end+8)
  const extension = 'KHR_meshopt_compression'
  const packed = []
  let offset = 0
  for(const accessor of doc.accessors) {
    const view = doc.bufferViews[accessor.bufferView]
    if(view.buffer!==0 || accessor.byteOffset) throw new Error('仅支持本项目导出的独立顶点和索引视图')
    const first = view.byteOffset
    const source = payload.subarray(first,first+view.byteLength)
    const mode = view.target===34963?'TRIANGLES':'ATTRIBUTES'
    const count = accessor.count
    const byteStride = view.byteLength/count
    const data = MeshoptEncoder.encodeGltfBuffer(source,count,byteStride,mode,1)
    view.buffer = 1
    view.extensions = { [extension]:{
      buffer:0, byteOffset:offset, byteLength:data.byteLength, byteStride, mode, count
    }}
    const padding = (4-data.byteLength%4)%4
    packed.push(data,Buffer.alloc(padding))
    offset += data.byteLength+padding
  }
  doc.buffers = [
    {byteLength:offset},
    {byteLength:payload.byteLength, extensions:{[extension]:{fallback:true}}}
  ]
  doc.extensionsUsed.push(extension)
  doc.extensionsRequired.push(extension)
  const json = Buffer.from(JSON.stringify(doc))
  const pad = Buffer.alloc((4-json.length%4)%4,32)
  const header = Buffer.from(input.subarray(0,20))
  header.writeUInt32LE(28+json.length+pad.length+offset,8)
  header.writeUInt32LE(json.length+pad.length,12)
  const binHeader = Buffer.from(input.subarray(end,end+8))
  binHeader.writeUInt32LE(offset)
  return Buffer.concat([header,json,pad,binHeader,...packed])
}
