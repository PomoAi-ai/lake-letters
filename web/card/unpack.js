import { MeshoptDecoder } from 'meshoptimizer/decoder'
import { restore } from '../strips.js'
import { planes } from './streams.js'
import { filaments, locks } from './hair.js'
import { patches } from './patches.js'
import { steam } from './grains.js'
import { grove } from './leaves.js'
import { hillside } from './canopy.js'

function motion({doc,curves},read) {
  const extras=doc.scenes[doc.scene].extras
  const {drive,groom}=extras
  const coordinates=new Int32Array(curves[1]/4)
  planes(coordinates,9,9,2,read(curves))
  let i=0
  for(const lock of groom) {
    const path=new Array(lock[4])
    for(let j=0;j<path.length;j++) {
      const point=new Array(9)
      for(let k=0;k<9;k++)point[k]=coordinates[i++]/1e6
      path[j]=point
    }
    lock[4]=path
  }
  for(const [key,Type] of [['positions',Int16Array],['normals',Int8Array]]) {
    const raw=read(drive[key])
    const samples=new Type(raw.byteLength/Type.BYTES_PER_ELEMENT)
    planes(samples,3,samples.length/drive.posture.length,1,raw)
    drive[key]=samples.buffer
  }
  return doc
}

export async function unpack(bytes) {
  const n=new DataView(bytes.buffer,bytes.byteOffset,4).getUint32(0,true)
  const records=JSON.parse(new TextDecoder().decode(bytes.subarray(4,n+4)))
  const read=([start,length],Type=Uint8Array)=>
    new Type(bytes.buffer,bytes.byteOffset+4+n+start,length/Type.BYTES_PER_ELEMENT)
  const views=[]
  const set=(id,values)=>views.push([id,values.buffer])
  let doc
  await MeshoptDecoder.ready
  for(const rec of records) {
    switch(rec.kind) {
      case 'scene':
        doc=motion(rec,read)
        break
      case 'canopy':
        hillside(rec,read,set)
        break
      case 'grains':
        steam(rec,read,set)
        break
      case 'flowers':
        patches(rec.ground,read,set)
        break
      case 'grove':
        grove(rec,read,set)
        break
      case 'silk':
        filaments(rec,read,set,doc)
        break
      case 'lock':
        locks(rec,read,set,doc)
        break
      case 'points': {
        const points=new Int32Array(rec.span[1]/4)
        planes(points,3,3,2,read(rec.span))
        set(rec.view,Float32Array.from(points,x=>x/262144))
        break
      }
      case 'samples': {
        const {span,field,step,order}=rec
        const color=field==='COLOR_0', position=field==='POSITION'
        const Type=color ? Uint8Array : position ? Int16Array : Int8Array
        const data=new Type(span[1]/Type.BYTES_PER_ELEMENT)
        planes(data,4,4,order,read(span))
        const limit=position?32767:127
        for(let i=0;i<data.length;i+=4){
          if(color) {
            // The two colour differences wrap in an unsigned byte.
            const green=data[i+1]
            data[i]+=green
            data[i+2]+=green
            for(let j=i;j<i+3;j++)if(data[j]>24)data[j]=(data[j]-16)*step
          } else {
            for(let j=i;j<i+3;j++)data[j]=Math.max(-limit,Math.min(limit,data[j]*step))
          }
        }
        set(rec.view,data)
        break
      }
      case 'vertex': {
        const data=new Uint8Array(rec.count*rec.byteStride)
        MeshoptDecoder.decodeGltfBuffer(data,rec.count,rec.byteStride,read(rec.span),rec.mode)
        if(rec.steps)restore(data,rec)
        set(rec.view,data)
        break
      }
      default:throw Error('未知的湖岸数据类型 '+rec.kind)
    }
  }
  return {doc,views}
}
