// Our Blender exporter stores one tightly packed accessor in each buffer view.
// Keep the original GLBs editable and compress only the bytes served to browsers.
const { MeshoptEncoder } = require('meshoptimizer/encoder')
const { zstdCompressSync } = require('node:zlib')
const { deltaExtension, difference } = require('./strips.js')

// The first two triangles of a grid join neighbouring rows. Their spacing
// is only a candidate. Keep ordinary meshopt whenever it compresses better.
function rowWidths(doc, payload) {
  const widths = new Map()
  for (const mesh of doc.meshes) for (const p of mesh.primitives) {
    const indices = doc.accessors[p.indices]
    if (indices.count < 6) continue
    const start = doc.bufferViews[indices.bufferView].byteOffset
    const Type = indices.componentType === 5123 ? Uint16Array : Uint32Array
    const q = new Type(payload.buffer, payload.byteOffset + start, 6)
    const step = Math.max(Math.abs(q[1] - q[0]), Math.abs(q[5] - q[0]))
    for (const id of Object.values(p.attributes)) widths.set(doc.accessors[id], step)
  }
  return widths
}

// The same differences can run along the length of a strand or across its
// cross-section. Try up to three passes for large, smooth attributes.
function* predictors(row, count) {
  const wide = row > 1 && row < count / 2
  for (let order = 1; order <= (count >= 36000 ? 3 : 1); order++) {
    for (let rings = 0; rings <= (wide ? order : 0); rings++) {
      yield Array(order).fill(1).fill(row, 0, rings)
    }
  }
}

function compress(source, accessor, mode, byteStride, row) {
  const {count} = accessor
  const encode = bytes => MeshoptEncoder.encodeGltfBuffer(bytes,count,byteStride,mode,1)
  let data = encode(source)
  let delta
  if (mode === 'ATTRIBUTES' && count >= 4096) {
    const wordSize = {5120:1,5121:1,5122:2,5123:2,5126:4}[accessor.componentType]
    let size = zstdCompressSync(data).length
    for (const steps of predictors(row, count)) {
      const candidate = encode(difference(source, {steps, wordSize, byteStride, count}))
      const bytes = zstdCompressSync(candidate).length
      if (bytes < size * .98) {
        size = bytes
        data = candidate
        delta = {steps, wordSize}
      }
    }
  }
  return {data,delta}
}

module.exports = async function pack(input) {
  await MeshoptEncoder.ready
  const end = 20 + input.readUInt32LE(12)
  const doc = JSON.parse(input.toString('utf8',20,end))
  const payload = input.subarray(end+8)
  const extension = 'KHR_meshopt_compression'
  const packed = []
  const widths = rowWidths(doc, payload)
  let predicted = 0
  let offset = 0
  for(const accessor of doc.accessors) {
    const view = doc.bufferViews[accessor.bufferView]
    if(view.buffer!==0 || accessor.byteOffset) throw new Error('仅支持本项目导出的独立顶点和索引视图')
    const first = view.byteOffset
    const source = payload.subarray(first,first+view.byteLength)
    const mode = view.target===34963?'TRIANGLES':'ATTRIBUTES'
    const count = accessor.count
    const byteStride = view.byteLength/count
    const {data,delta}=compress(source,accessor,mode,byteStride,widths.get(accessor))
    if (delta) predicted++
    view.buffer = 1
    view.extensions = { [delta ? deltaExtension : extension]:{
      buffer:0, byteOffset:offset, byteLength:data.byteLength, byteStride, mode, count, ...delta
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
  if (predicted) {
    doc.extensionsUsed.push(deltaExtension)
    doc.extensionsRequired.push(deltaExtension)
  }
  const json = Buffer.from(JSON.stringify(doc))
  const pad = Buffer.alloc((4-json.length%4)%4,32)
  const header = Buffer.from(input.subarray(0,20))
  header.writeUInt32LE(28+json.length+pad.length+offset,8)
  header.writeUInt32LE(json.length+pad.length,12)
  const binHeader = Buffer.from(input.subarray(end,end+8))
  binHeader.writeUInt32LE(offset)
  return Buffer.concat([header,json,pad,binHeader,...packed])
}
module.exports.compress = compress
