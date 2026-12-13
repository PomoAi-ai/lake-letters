// Offline companion export. The real-time motion code remains the authority
// for every pose. The portable model uses only standard glTF animation paths.
import { existsSync,readFileSync,writeFileSync } from 'node:fs'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { cycle,lapSeconds } from './motion.js'
import { chainLine } from './drive.js'

const [input,output]=process.argv.slice(2)
if(!input || !output)throw Error('请指定源场景和独立的动画 GLB 输出路径')
if(existsSync(output))throw Error('输出路径已存在，请选择新文件：'+output)
const source=readFileSync(input)
const gltf=await new GLTFLoader().parseAsync(source.buffer.slice(source.byteOffset,source.byteOffset+source.length),'')
const model=gltf.scene
const json=gltf.parser.json
const animation={name:'Lake circuit',samplers:[],channels:[]}
const fps=60
const times=Float32Array.from({length:lapSeconds*fps+1},(_,i)=>i/fps)
const scene={name:'Lake Letters · Circuit',nodes:[]}
const doc={
  asset:json.asset,extensionsUsed:json.extensionsUsed,extensionsRequired:json.extensionsRequired,
  materials:json.materials,meshes:json.meshes,scenes:[scene],scene:0,nodes:json.nodes,
  buffers:[],bufferViews:[],accessors:[],animations:[animation]
}
const raw=source.subarray(28+source.readUInt32LE(12))
const blocks=[]
let size=0
function block(bytes,info={}) {
  const chunks=Buffer.from(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  const padding=Buffer.alloc((-chunks.length)&3)
  blocks.push(chunks,padding)
  const view=doc.bufferViews.push({...info,buffer:0,byteOffset:size,byteLength:chunks.length})-1
  size+=chunks.length+padding.length
  return view
}

function preserve(index) {
  const a=json.accessors[index],v=json.bufferViews[a.bufferView]
  return doc.accessors.push({...a,bufferView:block(raw.subarray(v.byteOffset,v.byteOffset+v.byteLength),v)})-1
}
function attribute(data,width,position=false) {
  const floats=data instanceof Float32Array?data:Float32Array.from(data)
  const acc={bufferView:block(floats,position?{target:34962}:{}),componentType:5126,
    count:floats.length/width,type:width===1?'SCALAR':'VEC'+width}
  if(position || floats===times) {
    acc.min=Array(width).fill(Infinity)
    acc.max=Array(width).fill(-Infinity)
    for(let i=0;i<floats.length;i+=width){
      for(let j=0;j<width;j++) {
        acc.min[j]=Math.min(acc.min[j],floats[i+j])
        acc.max[j]=Math.max(acc.max[j],floats[i+j])
      }
    }
    if(!acc.min.every(Number.isFinite)||!acc.max.every(Number.isFinite)) throw Error('输出含无效顶点')
  }
  return doc.accessors.push(acc)-1
}
const clock=attribute(times,1)
function sampler(data,width,input=clock) {
  const s={input,output:attribute(data,width),interpolation:'LINEAR'}
  return animation.samplers.push(s)-1
}
function channel(node,path,sampler) {
  animation.channels.push({sampler,target:{node,path}})
}

// Retain the lake hierarchy and the original quantization of rigid batches.
const index=new Map()
const objects=new Map()
model.traverse(o=>{
  if(!o.isMesh)return
  const id=gltf.parser.associations.get(o).nodes
  index.set(o,id)
  objects.set(id,o)
  // The scene player constructs shader objects. No GPU pass runs in this exporter.
  o.material.uniforms={}
})
for(let i=0;i<10;i++) {
  if(i>=6)scene.nodes.push(i)
  else doc.nodes[i].children=[]
}
const drive=model.userData.drive
const player=cycle(model,{highQuality:false})
const stride=lapSeconds/player.cranks
doc.nodes[9].children=doc.nodes[9].children.filter(i=>!doc.nodes[i].extras.rig)
const actor=model.children.find(g=>g.children.some(o=>o.name==='frontWheel'))
actor.name='Circuit'
const transformTracks=[]
const [front,rear,radius]=drive.hubs
const pivots=new Map([['frontWheel',[front,radius,0]],['rearWheel',[rear,radius,0]],['crank',[...drive.crank,0]]])
// Put the axle at the node origin. A linearly interpolated translation around
// the old distant pivot would move a contact patch several mm between keys.
function rebase(node,pivot){
  const v=node.translation || [0,0,0]
  node.translation=v.map((x,j)=>x-pivot[j])
}
// Each chain link travels to the next link's former position. Insert samples
// bracketing the exact transfer, instead of dragging the whole row backwards.
function links(id,side){
  const {dx,dy,ratio}=chainLine(side,drive,player.cranks)
  const rate=2*Math.PI*ratio/stride
  const phaseAt=t=>t*2*Math.PI/lapSeconds*player.cranks*ratio
  const ticks=[0],xyz=[0,0,0]
  function add(t){
    if(t<=ticks.at(-1)||t>lapSeconds)return
    const phase=phaseAt(t)
    const d=phase-Math.round(phase)
    ticks.push(t)
    xyz.push(dx*d,dy*d,0)
  }
  // Pick the two adjacent positive float32 timestamps either side of
  // each pin transfer. At a half-step, Math.round treats the lower run
  // and upper run differently. Match the player's exact evaluation order.
  const stamp=new Float32Array(1), bits=new Uint32Array(stamp.buffer)
  for(let i=.5;i<lapSeconds*Math.abs(rate);i++){
    stamp[0]=i/Math.abs(rate)
    if(Math.abs(Math.round(phaseAt(stamp[0])))>i)bits[0]--
    add(stamp[0])
    bits[0]++
    add(stamp[0])
  }
  add(lapSeconds)
  const accessor=attribute(ticks,1)
  Object.assign(doc.accessors[accessor],{min:[0],max:[lapSeconds]})
  channel(id,'translation',sampler(xyz,3,accessor))
}
function branch(group) {
  const children=[]
  const id=doc.nodes.push({name:group.name,children})-1
  index.set(group,id)
  const pivot=pivots.get(group.name)
  const link=group.name==='chainTop'?1:group.name==='chainBottom'?-1:0
  if(link)links(id,link)
  else transformTracks.push({group,id,pivot,p:[],q:[]})
  for(const child of group.children) {
    if(child.isGroup)children.push(branch(child))
    else if(index.has(child)){
      const i=index.get(child)
      if(pivot)rebase(doc.nodes[i],pivot)
      children.push(i)
    }
  }
  return id
}
scene.nodes.push(branch(actor))
for(const sail of player.boats.groups)scene.nodes.push(branch(sail))
const keyGroups=['legs','skirt','body','pedalL','pedalR','iris','lid','crease','lower','smile',
                 'bowLip','lipGlow','jaw','locks','ribbons','dsWave','dsLid','dsIris','dsLower','dsCrease','dsSmile','dsBowLip','dsLipGlow']
const morphs=new Set(keyGroups)
const groups=new Map(keyGroups.map(name=>[name,[]]))
for(const [id,mesh] of objects) {
  const node=doc.nodes[id]
  const m=doc.meshes[node.mesh]
  const prim=m.primitives[0]
  prim.indices=preserve(prim.indices)
  const a=prim.attributes
  for(const attr of ['_FOLD','_COMB'])delete a[attr]
  const rig=mesh.userData.rig
  if(morphs.has(rig)) {
    delete node.translation
    delete node.scale
    const position=mesh.geometry.getAttribute('position').array
    const normal=mesh.geometry.getAttribute('normal').array
    groups.get(rig).push({id,m,prim,position,base:position.slice(),normal,restNormal:normal.slice()})
    delete a.POSITION
  }
  for(const k of Object.keys(a)) a[k]=preserve(a[k])
}

// The skirt, wind, boot and expression fields each span a small linear space.
// Fit an orthonormal basis on representative points, then reproduce the same
// linear combination at every vertex. Export normalized, non-negative weights.
function captureBasis(batch,name) {
  const probes=batch.map(({base})=>{
    const count=Math.min(487,base.length/3)
    return Array.from({length:count},(_,i)=>3*Math.floor((i+.25)*base.length/(3*count)))
  })
  const n=probes.reduce((s,v)=>s+v.length*3,0)
  const residual=new Float64Array(n)
  const keys=[]
  const weights=[]
  function capture(prime=false) {
    let k=0
    batch.forEach(({base,position},j)=>{
      for(const i of probes[j])for(let a=i;a<i+3;a++)residual[k++]=position[a]-base[a]
    })
    const coeff=[]
    for(const {column} of keys) {
      let dot=0
      for(let j=0;j<n;j++)dot+=column[j]*residual[j]
      coeff.push(dot)
      for(let j=0;j<n;j++)residual[j]-=dot*column[j]
    }
    let norm=0
    for(const a of residual)norm+=a*a
    norm=Math.sqrt(norm)
    if(norm>Math.sqrt(n)*.0000018) {
      if(keys.length>=8)throw Error('形变维数超出预期 '+name)
      const column=residual.map(x=>x/norm)
      const fields=batch.map(({position,base},l)=>{
        const key=new Float32Array(position.length)
        for(let j=0;j<position.length;j++){
          let diff=position[j]-base[j]
          for(let b=0;b<keys.length;b++)diff-=coeff[b]*keys[b].fields[l][j]
          key[j]=diff/norm
        }
        return key
      })
      keys.push({column,fields})
      coeff.push(norm)
    }
    if(!prime)weights.push(coeff)
  }
  function write() {
    const low=keys.map((_,j)=>Math.min(0,...weights.map(w=>w[j]||0)))
    const span=keys.map((_,j)=>Math.max(0,...weights.map(w=>w[j]||0))-low[j])
    const track=weights.flatMap(sample=>keys.map((_,j)=>((sample[j]||0)-low[j])/span[j]))
    const s=sampler(track,1)
    batch.forEach(({base,prim,id,m},l)=>{
      const targets=[]
      keys.forEach(({fields},k)=>{
        const delta=fields[l]
        for(let j=0;j<delta.length;j++){
          base[j]+=low[k]*delta[j]
          delta[j]*=span[k]
        }
        targets.push({POSITION:attribute(delta,3,true)})
      })
      prim.attributes.POSITION=attribute(base,3,true)
      prim.targets=targets
      m.weights=track.slice(0,keys.length)
      m.extras={targetNames:keys.map((_,i)=>name+' '+(i+1))}
      channel(id,'weights',s)
    })
    console.log('Morph',name,keys.length)
  }
  return {capture,write}
}

// A full pedal revolution is periodic. Seventy-two vertex poses with the same
// normals as the live IK avoid visible faceting near the two dead centres.
function legs(batch) {
  const [{id,m,base,prim,position,normal,restNormal}]=batch
  const count=72
  const samples=[]
  prim.attributes.POSITION=attribute(base,3,true)
  for(let i=0;i<count;i++) {
    player.step(i*stride/count,'ride')
    const xyz=position.map((x,j)=>x-base[j])
    const direction=normal.map((x,j)=>x-restNormal[j])
    samples.push({POSITION:attribute(xyz,3,true),NORMAL:attribute(direction,3)})
  }
  prim.targets=samples
  const track=new Float32Array(times.length*count)
  times.forEach((time,i)=>{
    const f=time*count/stride
    const start=Math.floor(f)
    track[i*count+start%count]=1-(f-start)
    track[i*count+(start+1)%count]=f-start
  })
  m.weights=Array.from(track.subarray(0,count))
  m.extras={targetNames:samples.map((_,i)=>'Crank '+i)}
  channel(id,'weights',sampler(track,1))
}

legs(groups.get('legs'))
groups.delete('legs')
const fields=Array.from(groups,([n,b])=>captureBasis(b,n))
// Sample distant phases before projecting the timeline. Starting with a
// near-identical run of frames yields a poorly conditioned basis for the hair.
for(let i=0;i<27;i++){
  player.step((i*1.751+.678)%13,'ride')
  for(const field of fields)field.capture(true)
}
for(const time of times) {
  player.step(time,'ride')
  for(const field of fields)field.capture()
  for(const {group,p,q,pivot} of transformTracks){
    const v=group.quaternion.toArray()
    if(q.length && v.reduce((s,x,k)=>s+x*q[q.length-4+k],0)<0)for(let j=0;j<4;j++)v[j]=-v[j]
    p.push(...(pivot||group.position.toArray()))
    q.push(...v)
  }
}
for(const field of fields)field.write()
for(const {id,p,q} of transformTracks) {
  for(const [name,track,n] of [['translation',p,3],['rotation',q,4]]){
    const v=track.slice(0,n)
    doc.nodes[id][name]=v
    if(track.some((value,i)=>Math.abs(value-v[i%n])>1e-9)) channel(id,name,sampler(track,n))
  }
}

// Compact away the six empty source collection nodes.
doc.nodes.splice(0,6)
scene.nodes=scene.nodes.map(i=>i-6)
for(const n of doc.nodes) if(n.children)n.children=n.children.map(i=>i-6)
for(const c of animation.channels)c.target.node-=6
doc.buffers=[{byteLength:size}]
const jsonBytes=Buffer.from(JSON.stringify(doc))
const spaces=Buffer.alloc((-jsonBytes.length)&3,32)
const first=Buffer.from(source.subarray(0,20))
first.writeUInt32LE(28+size+jsonBytes.length+spaces.length,8)
first.writeUInt32LE(jsonBytes.length+spaces.length,12)
const bin=Buffer.alloc(8)
bin.writeUInt32LE(size)
bin.write('BIN',4)
writeFileSync(output,Buffer.concat([first,jsonBytes,spaces,bin,...blocks]),{flag:'wx'})
console.log('Animated circuit',lapSeconds,'s,',times.length,'steps,',animation.channels.length,'channels,',size,'bytes')
