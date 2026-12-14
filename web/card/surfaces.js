import { planes } from './streams.js'

// Rounding a point at a quantization boundary must never wrap it to
// the opposite edge of the mesh.
export const signed = value=>Math.max(-32767,Math.min(32767,Math.round(value)))

// Reinsert the untouched parts of a composite mesh. Shapes generated in
// the worker fill the gaps at the original indices, in local glTF units.
export function surface(rec,read,set) {
  const {views,unit,origin,count,left}=rec
  const stride=unit===1?3:4
  const p=unit===1?new Float32Array(3*count):new Int16Array(4*count)
  const n=new Int8Array(4*count),c=new Uint8Array(4*count)
  const runs=new Uint32Array(rec.runs[1]/4)
  const positions=unit===1?read(rec.pos,Float32Array):new Int16Array(left*3)
  const normals=new Int8Array(left*3),colors=new Uint8Array(left*4)
  planes(runs,2,2,1,read(rec.runs))
  if(unit!==1)planes(positions,3,3,1,read(rec.pos))
  planes(normals,3,3,1,read(rec.normal))
  planes(colors,4,4,0,read(rec.color))
  let j=0
  for(let a=0;a<runs.length;a+=2) {
    const last=runs[a]+runs[a+1]
    for(let i=runs[a];i<last;i++,j++) {
      for(let k=0;k<3;k++) {
        p[i*stride+k]=positions[j*3+k]
        n[i*4+k]=normals[j*3+k]
      }
      for(let k=0;k<4;k++)c[i*4+k]=colors[j*4+k]
    }
  }
  set(views.POSITION,p);set(views.NORMAL,n);set(views.COLOR_0,c)
  return {p,n,c,unit,origin,stride}
}
