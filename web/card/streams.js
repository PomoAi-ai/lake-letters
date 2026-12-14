// The postcard and standalone player share the same streams. Each independent file starts
// with its layout followed by aligned arrays, all inside one Zstandard frame.
export const cardFiles = ['wind', 'rider', 'curls', 'garden', 'village', 'avenue', 'wardrobe']
export const types = {5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}

// Transpose bytes directly into the little-endian destination. Each byte
// is written once, even for signed coordinates and 32-bit differences.
// Separate loops keep the three predictor widths monomorphic in workers.
export function planes(words, lanes, stride, order, unpack) {
  const width=words.BYTES_PER_ELEMENT
  const data=new Uint8Array(words.buffer,words.byteOffset,words.byteLength)
  const bytes=unpack || new Uint8Array(data.length)
  if(data.length!==bytes.length || words.length%lanes) throw Error('三维数据的通道长度不匹配')
  const step=width*lanes
  let at=0
  if(unpack) {
    for(let lane=0;lane<step;lane++)
      for(let i=lane;i<data.length;i+=step)data[i]=bytes[at++]
    for(let pass=0;pass<order;pass++){
      if(width===1) {
        for(let i=stride;i<data.length;i++) data[i]+=data[i-stride]
      } else if(width===2) {
        const p=new Uint16Array(data.buffer,data.byteOffset,words.length)
        for(let i=stride;i<p.length;i++) p[i]+=p[i-stride]
      } else {
        const p=new Uint32Array(data.buffer,data.byteOffset,words.length)
        for(let i=stride;i<p.length;i++) p[i]+=p[i-stride]
      }
    }
  } else {
    for(let pass=0;pass<order;pass++)
      for(let i=words.length-1;i>=stride;i--) words[i]-=words[i-stride]
    for(let lane=0;lane<step;lane++)
      for(let i=lane;i<data.length;i+=step)bytes[at++]=data[i]
  }
  return bytes
}
