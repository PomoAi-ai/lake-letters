// Check the stored float32 time/value pairs in the glTF, including transfer frames.
const assert=require('node:assert/strict'),fs=require('node:fs')
function glb(name){
 const data=fs.readFileSync(name),n=20+data.readUInt32LE(12)
 const doc=JSON.parse(data.toString('utf8',20,n))
 return {doc,raw:data.subarray(n+8)}
}
const source=glb(process.argv[2]),file=glb(process.argv[3])
const {doc,raw}=file, act=doc.animations[0]
const drive=source.doc.scenes[0].extras.drive
const crank=373, lap=360, pi2=2*Math.PI
const pins=doc.nodes.map((o,i)=>[o,i]).filter(([o])=>/^chain(Top|Bottom)$/.test(o.name))
assert.equal(pins.length,2)
function samples(accessorIndex,count){
 const a=doc.accessors[accessorIndex],v=doc.bufferViews[a.bufferView]
 assert.equal(a.componentType,5126)
 return new Float32Array(raw.buffer,raw.byteOffset+v.byteOffset,a.count*count)
}
for(const [{name},id] of pins){
 const s=name==='chainTop'?1:-1
 const dx=(drive.crank[0]-drive.hubs[1])/32,dy=(drive.crank[1]-drive.hubs[2]+s*.048)/32
 const transfers=Math.round(.097*pi2*crank/Math.hypot(dx,dy))
 const ratio=s*transfers/(pi2*crank)
 const chan=act.channels.find(c=>c.target.node===id&&c.target.path==='translation')
 const {input,output}=act.samplers[chan.sampler]
 const T=samples(input,1),P=samples(output,3)
 const frame=new Float32Array(1),u=new Uint32Array(frame.buffer)
 assert.equal(T.length,2*transfers+2)
 assert.equal(T[0],0)
 assert.equal(T.at(-1),lap)
 for(let i=1;i<T.length;i++){
   assert(T[i]>T[i-1])
   if(i%2===1)continue
   frame[0]=T[i-1]
   u[0]++
   assert.equal(frame[0],T[i])
   assert(Math.abs(P[i*3]-P[(i-1)*3])>.99*Math.abs(dx))
 }
 let max=0,j=1
 for(let i=0;i<=lap*60;i++){
   const t=Math.fround(i/60)
   while(t>T[j]) j++
   const f=(t-T[j-1])/(T[j]-T[j-1])
   const value=k=>(1-f)*P[3*(j-1)+k]+f*P[3*j+k]
   const x=t*pi2/lap*crank*ratio
   const d=x-Math.round(x)
   max=Math.max(max,1000*Math.hypot(dx*d-value(0),dy*d-value(1),value(2)))
 }
 console.log(name,'transfers',transfers,'sampled times',lap*60+1,'max position difference',max.toFixed(9),'mm')
 assert(max<.001)
}
