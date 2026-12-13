// Inspect the actual quantized streams delivered to WebGL, allowing cycles of the first triangle corner.
const fs=require('node:fs'),assert=require('node:assert/strict'),zlib=require('node:zlib')
const decoder=require(require.resolve('meshoptimizer/decoder',{paths:[require('node:path').join(__dirname,'../web')]})).MeshoptDecoder
const {deltaExtension,restore}=require('../web/strips.js')
const unpack=b=>{
 const end=20+b.readUInt32LE(12)
 assert(b.readUInt32LE(8)===b.length)
 return [JSON.parse(b.toString('utf8',20,end)),b.subarray(end+8)]
}
async function run(){
 await decoder.ready
 const [src,data]=unpack(fs.readFileSync('assets/scene.glb'))
 const [doc,web]=unpack(zlib.inflateSync(fs.readFileSync('gallery/lake.bin')))
 assert.deepEqual(doc.meshes,src.meshes)
 assert.deepEqual(doc.accessors,src.accessors)
 assert.deepEqual(doc.nodes,src.nodes)
 // Blender's JSON contains negative zero in some vector components. The
 // browser build serializes it as 0. Compare the parsed numeric values
 // without relaxing any nonzero coordinate or the binary stream checks.
 let zeroes=0
 const metadata=JSON.parse(JSON.stringify(src.scenes,(_,value)=>{
   if(!Object.is(value,-0))return value
   zeroes++
   return 0
 }))
 assert.deepEqual(doc.scenes,metadata)
 console.log('Scene metadata numbers serialized as 0 instead of -0',zeroes)
 assert.deepEqual(doc.materials,src.materials)
 assert.equal(doc.bufferViews.length,src.bufferViews.length)
 let attributes=0,faces=0,streams=0,points=0
 for(const {primitives} of doc.meshes)for(const p of primitives){
   streams++
   points+=doc.accessors[p.attributes.POSITION].count
 }
 for(const [i,v] of doc.bufferViews.entries()){
   const delta=v.extensions[deltaExtension]
   const ext=delta||v.extensions.KHR_meshopt_compression
   const {byteLength,byteOffset}=src.bufferViews[i]
   const original=data.subarray(byteOffset,byteOffset+byteLength)
   const {byteStride,count,mode}=ext
   assert.equal(byteLength,count*byteStride)
   const output=Buffer.alloc(byteLength)
   decoder.decodeGltfBuffer(output,count,byteStride,web.subarray(ext.byteOffset,ext.byteOffset+ext.byteLength),mode)
   if(delta)restore(output,delta)
   if(mode==='ATTRIBUTES'){
     attributes++
     assert(original.equals(output),'stream '+i)
   }else{
     assert.equal(mode,'TRIANGLES')
     const View=byteStride===4?Uint32Array:Uint16Array
     const a=new View(original.buffer,original.byteOffset,count)
     const b=new View(output.buffer,output.byteOffset,count)
     for(let k=0;k<count;k+=3) {
       let match=false
       for(let r=0;r<3;r++)if(a[k]===b[k+r]&&a[k+1]===b[k+(r+1)%3]&&a[k+2]===b[k+(r+2)%3]){match=true;break}
       if(!match)throw Error('Primitive orientation differs at view '+i+' index '+k)
     }
     faces+=count/3
   }
 }
 console.log('Input scene.glb. Browser geometry gallery/lake.bin after inflate and mesh decode.')
 console.log('Primitives',streams,'views',doc.bufferViews.length,'vertices',points,'triangles',faces)
 console.log('Exact vertex attribute streams',attributes,'Oriented triangle streams',doc.bufferViews.length-attributes)
 const iris=doc.materials.filter(m=>m.extensions?.KHR_materials_unlit)
 console.log('Unlit materials',iris.length)
 const {groom}=doc.scenes[0].extras
 const groups=[0,0],strands=[0,0]
 for(const [s,tone,d,thin,sections] of groom){
   const long=Number(!!s)
   const width=Math.max(...sections.map(p=>Math.hypot(p[3],p[4],p[5])))
   groups[long]++
   strands[long]+=Math.round((long?12000:19100)*width+(thin?30:80))
 }
 console.log('Guide curves',groom.length,'crown',groups[0],'trailing',groups[1])
 console.log('Max additional web fibres at high detail',strands[0]+strands[1],'crown',strands[0],'trailing',strands[1])
 console.log('Maximum web fibre triangles at high detail',2*(76*strands[0]+139*strands[1]))
 console.log('Geometry, materials, route and motion data OK')
}
run().catch(e=>{console.error(e);process.exitCode=1})
