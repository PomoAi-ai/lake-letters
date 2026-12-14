const {riceBed}=require('./grains.js')
const {planes}=require('./streams.js')
module.exports=function grains(frame,{views,read,node},wrist) {
  const normals=read('NORMAL'),colors=read('COLOR_0'),count=normals.length/4
  if(count!==99*1631)throw Error('饭碗中的米粒数量与生成规则不符')
  const sums=new Float64Array(32*297),hits=new Uint16Array(32)
  riceBed(count/99,(i,bin,center,...axes)=>{
    hits[bin]++
    for(let j=0;j<99;j++){
      const id=(i*99+j)*4
      for(let d=0;d<3;d++){
        const axis=axes[d]
        sums[bin*297+3*j+d]+=normals[id]*axis[0]+normals[id+1]*axis[1]+normals[id+2]*axis[2]
      }
    }
  })
  const template=Int8Array.from(sums,(v,i)=>v===0?0:Math.round(v/hits[Math.floor(i/297)]))
  const light=Uint8Array.from({length:count},(_,i)=>colors[4*i+1])
  frame.records.push({kind:'grains',views,count,wrist,origin:node.translation,unit:node.scale[0]/32767,
    normals:frame.add(template),light:frame.add(planes(light,99,99,0))})
}
