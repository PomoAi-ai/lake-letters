// Capture the live head viewer at one fixed expression, without rescaling the
// silhouette or reprojecting the PNG. Alpha is retained outside the clay mesh.
import {Scene, TextureLoader, Vector3, WebGLRenderer} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'meshoptimizer/decoder'
import {readScene,skyUrl} from '../web/assets.js'
import {cycle} from '../web/motion.js'
import {lightExhibit} from '../web/look.js'
import {headStudy} from '../web/head.js'
import {poses} from '../web/studio.js'

// Preserve the native quad topology by sending only the evaluated positions
// back to the sculpt file. Blender's portrait plane is X/Z with depth along -Y.
function coordinates(rider,actor,stats){
  const skull=rider.getObjectByName(actor==='ds'?'dsHead':'jaw')
  const mesh=skull.children.find(m=>m.isMesh&&m.material.name===stats.material)
  const positions=mesh.geometry.attributes.position
  const [front,left,up]=stats.basis.map(a=>new Vector3(...a))
  const center=new Vector3(...stats.center),p=new Vector3()
  const xyz=new Float32Array(3*positions.count)
  for(let i=0;i<positions.count;i++){
    p.fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld).sub(center)
    xyz[i*3]=p.dot(left)
    xyz[i*3+1]=-p.dot(front)
    xyz[i*3+2]=p.dot(up)
  }
  return new Uint8Array(xyz.buffer).toBase64()
}

async function start(){
  const renderer=new WebGLRenderer({alpha:true,antialias:true})
  renderer.setClearColor(0,0)
  const [file,sky]=await Promise.all([
    readScene().then(b=>new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(b,'')),
    new TextureLoader().loadAsync(skyUrl)
  ])
  const scene=new Scene()
  scene.add(file.scene)
  const stage=lightExhibit(renderer,scene,file.scene,sky)
  const ride=cycle(file.scene,{highQuality:true})
  const study=headStudy(renderer,scene,ride,stage,file.scene.userData,true)
  window.captureAxis=({actor,mode,angle,size})=>{
    if(renderer.domElement.width!==size)renderer.setSize(size,size,false)
    const pose=poses[actor+'-axes']
    const {eye,aim,height,stats}=study.select(pose,mode,angle)
    const {seconds}=pose
    const rider=ride.step(seconds,'figure')
    const camera=study.draw(rider,seconds,new Vector3(...eye),new Vector3(...aim),height,1)
    const center=new Vector3(...stats.center).project(camera)
    if(Math.hypot(center.x,center.y)>1e-6)throw Error('机位偏离中心 '+angle)
    if(renderer.getContext().isContextLost())throw Error('正交渲染上下文丢失')
    const geometry=mode==='shell'&&angle==='front'?coordinates(rider,actor,stats):null
    return {png:renderer.domElement.toDataURL('image/png'),seconds,stats,geometry,
      camera:{position:camera.position.toArray(),up:camera.up.toArray(),span:Math.round(height*1000),pixels:size}}
  }
}
start().catch(error=>{window.bootError=String(error);console.error(error)})
