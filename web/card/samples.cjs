const {zstdCompressSync}=require('node:zlib')
const {planes}=require('./streams.js')

// Keep portrait, skin, hands and animated controls in the master encoding.
// Round woven cloth and bicycle fittings only within their own small boxes.
// One pigment step is a maximum change of 1/255 per channel.
module.exports=function samples(frame,node,field,view,source,original) {
  if(!['POSITION','NORMAL','COLOR_0'].includes(field) || source.length<8192)return false
  const color=field==='COLOR_0', position=field==='POSITION'
  if(position && (!(source instanceof Int16Array) || node.scale[0]>.52))return false
  const hair=/^(02 Kumquat|03 Hydrangea)/.test(node.name)
  const part=node.extras.part
  if(!hair && (part===2 || part===3 || /porcelain|peaches|nail/i.test(node.name)))return false
  const step=color || hair || (part<7 && !position) ? 3 : 5
  // Keep dark ink exact. A single linear code value in the shadows
  // spans several display levels once the surface is converted to sRGB.
  const encode=v=>color && v<=24 ? v : Math.round(v/step)+(color?16:0)
  const values=new source.constructor(source.length)
  for(let i=0;i<source.length;i+=4) {
    const b=encode(source[i+1])
    values[i]=encode(source[i])-(color?b:0)
    values[i+1]=b
    values[i+2]=encode(source[i+2])-(color?b:0)
    values[i+3]=source[i+3]
  }
  let size=zstdCompressSync(original).length
  let order,bytes
  for(let k=0;k<3;k++) {
    const candidate=planes(values.slice(),4,4,k)
    const cost=zstdCompressSync(candidate).length
    if(cost+60<size){size=cost;bytes=candidate;order=k}
  }
  if(!bytes)return false
  frame.records.push({kind:'samples',view,field,step,order,span:frame.add(bytes)})
  return true
}
