// A mesh can mix generated shapes with hand-modelled patches. Store the
// latter verbatim in source vertex order, including their baked colours.
const { planes } = require('./streams.js')

function surface(mesh) {
  const {node,read,views,islands}=mesh
  const p=read('POSITION'),n=read('NORMAL'),c=read('COLOR_0')
  const unit=node.scale ? node.scale[0]/32767 : 1
  const origin=node.translation || [0,0,0]
  const stride=node.scale ? 4 : 3
  const count=p.length/stride
  const mark=new Uint8Array(count)
  const components=()=>islands(read('indices'))
  const point=(i,k)=>origin[k]+unit*p[i*stride+k]
  return {p,n,c,stride,count,unit,origin,views,mark,point,components}
}

function remainder(frame,{views,p,n,c,stride,count,unit,origin,mark}) {
  const left=mark.reduce((sum,m)=>sum+1-m,0)
  const runs=[]
  const positions=new p.constructor(3*left),normals=new Int8Array(3*left),colors=new Uint8Array(4*left)
  let i=0,j=0
  while(i<count) {
    if(mark[i]) {i++;continue}
    const start=i
    while(i<count && !mark[i]) {
      for(let k=0;k<3;k++) {
        positions[3*j+k]=p[stride*i+k]
        normals[3*j+k]=n[4*i+k]
      }
      for(let k=0;k<4;k++)colors[4*j+k]=c[4*i+k]
      i++;j++
    }
    runs.push(start,i-start)
  }
  return {views,unit,origin,count,left,
    runs:frame.add(planes(Uint32Array.from(runs),2,2,1)),
    pos:frame.add(unit===1?positions:planes(positions,3,3,1)),
    normal:frame.add(planes(normals,3,3,1)),
    color:frame.add(planes(colors,4,4,0))}
}

module.exports={surface,remainder}
