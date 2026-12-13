// Read the moving centre lines with WebGL2 transform feedback. Check every
// station before subpixel expansion. Rigid head motion preserves these angles.
const fs=require('node:fs'),path=require('node:path')
const web=path.resolve(__dirname,'../web')
const lib=name=>require(require.resolve(name,{paths:[web]}))
const {chromium}=lib('playwright-core')
const {buildSync}=lib('esbuild')

// Independent of the generator, recover each connected tube in the final
// vertex order. proof/strands.py checks topology, caps and strip direction.
function tubes(doc,reader,rig){
  const node=doc.nodes.find(n=>n.extras.rig===rig && n.name.includes('Filaments'))
  const mesh=doc.meshes[node.mesh].primitives[0]
  const indices=reader(mesh.indices),points=reader(mesh.attributes.POSITION)
  const n=doc.accessors[mesh.attributes.POSITION].count
  const last=new Uint32Array(n)
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2]
    const first=Math.min(a,b,c)
    last[first]=Math.max(last[first],a,b,c)
  }
  const blue=rig==='dsWave'
  const xyz=new Float32Array(Math.floor(n/5)*3),offsets=[0]
  let cursor=0
  for(let start=0;start<n;){
    let end=last[start]
    for(let k=start+1;k<=end;k++)end=Math.max(end,last[k])
    const count=end+1-start-(blue?2:0)
    if(count<15 || count%5)throw Error('Unexpected filament section in '+rig+' at '+start)
    for(let i=start;i<start+count;i+=5)for(let d=0;d<3;d++){
      let sum=0
      for(let j=i;j<i+5;j++)sum+=points[(blue?4:3)*j+d]
      xyz[cursor++]=blue?node.translation[d]+node.scale[d]*sum/(5*32767):sum/5
    }
    offsets.push(cursor/3)
    start=end+1
  }
  return {rig,offsets,bytes:Buffer.from(xyz.buffer,0,cursor*4).toString('base64')}
}

function readInput(source){
  const file=fs.openSync(source,'r')
  try{
    const read=(offset,length)=>{
      const b=Buffer.alloc(length)
      if(fs.readSync(file,b,0,length,offset)!==length)throw Error('Truncated GLB')
      return b
    }
    const header=read(0,20)
    if(header.toString('ascii',0,4)!=='glTF'||header.readUInt32LE(8)!==fs.fstatSync(file).size)throw Error('Invalid GLB')
    const size=header.readUInt32LE(12)
    const doc=JSON.parse(read(20,size)),{groom:curves,road,drive,passenger}=doc.scenes[0].extras
    function reader(index){
      const a=doc.accessors[index],v=doc.bufferViews[a.bufferView]
      const Type={5126:Float32Array,5125:Uint32Array,5122:Int16Array}[a.componentType]
      const data=read(28+size+v.byteOffset,v.byteLength)
      return new Type(data.buffer,data.byteOffset,data.byteLength/Type.BYTES_PER_ELEMENT)
    }
    return {curves,road,radius:drive.hubs[2],anchor:passenger[13],
      solid:['locks','dsWave'].map(rig=>tubes(doc,reader,rig))}
  }finally{fs.closeSync(file)}
}

async function main(){
  const input=readInput(process.argv[2])
  const js=buildSync({
    entryPoints:[path.join(__dirname,'strandSweep.js')],
    bundle:true,format:'iife',globalName:'Probe',write:false,platform:'browser',
    nodePaths:[path.join(web,'node_modules'),...(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean)]
  }).outputFiles[0].text
  const browser=await chromium.launch({headless:true,args:['--enable-webgl','--ignore-gpu-blocklist','--use-angle=metal','--enable-gpu']})
  try{
    const p=await browser.newPage({offline:true})
    await p.addScriptTag({content:js})
    console.log(JSON.stringify(await p.evaluate(data=>Probe.check(data),input),null,2))
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
