import {Box3, Color, DoubleSide, Matrix4, Mesh, OrthographicCamera, Scene, ShaderMaterial, Vector3} from 'three'
import {galleryLens} from './lens.js'
import {clayStudy} from './portrait/forms.js'

const mm=value=>Math.round(value*1e5)/100
const clay=new ShaderMaterial({
  side:DoubleSide,
  vertexShader:`varying vec3 N;
    void main() {
      N=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
  fragmentShader:`varying vec3 N;
    void main(){
      vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
      float key=dot(n,normalize(vec3(-.73,.83,.54)));
      float fill=dot(n,normalize(vec3(.88,.15,.35)));
      float edge=1.-clamp(n.z,0.,1.);
      vec3 light=mix(vec3(.115,.183,.206),vec3(.995,.948,.837),smoothstep(-.63,1.21,key));
      light+=vec3(.085,.087,.094)*max(fill,0.)+vec3(.17,.151,.133)*edge*edge;
      gl_FragColor=vec4(light,1.);
      #include <colorspace_fragment>
    }`
})

// Remove the uniform scale of the modelling frame. Retain the instantaneous
// pose, then measure the deformed shell itself in its anatomical axes.
function measure(model,metadata,actor){
  const ds=actor==='ds'
  const head=model.getObjectByName(ds?'dsHead':'head')
  const frame=new Matrix4().fromArray(ds?metadata.passenger:metadata.portrait).premultiply(head.matrixWorld)
  const axes=[0,1,2].map(i=>new Vector3().setFromMatrixColumn(frame,i).normalize())
  const basis=new Matrix4().makeBasis(...axes).copyPosition(frame)
  if(Math.abs(1-basis.determinant())>1e-6)throw Error(actor+' 的头部坐标轴不正交')
  const skull=ds?head:head.getObjectByName('jaw')
  const skin=skull.children.find(m=>m.isMesh&&m.material.name.startsWith('Silk skin'))
  const local=basis.clone().invert().multiply(skin.matrixWorld)
  const point=new Vector3(),bounds=new Box3()
  const positions=skin.geometry.attributes.position
  for(let i=0;i<positions.count;i++)bounds.expandByPoint(point.fromBufferAttribute(positions,i).applyMatrix4(local))
  const center=bounds.getCenter(new Vector3()).applyMatrix4(basis)
  const size=bounds.getSize(new Vector3())
  const [front,left,top]=axes
  const back=front.clone().negate(),right=left.clone().negate(),bottom=top.clone().negate()
  const directions={
    front:[front,top],back:[back,top],'side-left':[left,top],'side-right':[right,top],
    top:[top,back],bottom:[bottom,front]
  }
  const stats={material:skin.material.name,vertices:positions.count,
    triangles:skin.geometry.index.count/3,
    depth:mm(size.x),width:mm(size.y),height:mm(size.z),
    center:center.toArray(),basis:axes.map(a=>a.toArray())}
  return {center,directions,skin,stats}
}

const distance=5.4
// The normal orbit controller works in a local frame facing the chosen axis.
// Remap it to the moving head after the player has evaluated the current pose.
// The eye is always 5.4 m from the target. Zoom changes the orthographic scale.
export function headStudy(renderer,scene,ride,stage,metadata,highQuality){
  const camera=new OrthographicCamera(-1,1,1,-1,.5,11)
  const compose=galleryLens(renderer,scene,camera,{getDistance:()=>distance},highQuality)
  const volume=new Scene()
  if(renderer.getClearAlpha())volume.background=new Color(0xf2efe9)
  const anchor=new Matrix4(),world=new Matrix4()
  const target=new Vector3()
  const portraitVolume=new Scene()
  portraitVolume.background=volume.background
  const updatePortrait=clayStudy(ride.fitting,portraitVolume)
  let head,frame,shell,mode,claude

  function select(pose,layer,angle){
    const {actor,rider,seconds}=pose
    const span=({shell:.352,form:.352,hair:.58,flow:actor==='ds'?1.02:3.55})[layer]
    if(!span)throw Error('未知头部图层 '+layer)
    mode=layer
    claude=actor==='claude'
    ride.isolate(rider,layer==='shell'||layer==='form')
    if(claude)ride.fitting.recipe(false,false)
    const model=ride.step(seconds,'figure')
    // Keep every part of the hairstyle in both dressed views. The rider's
    // torso and the bicycle would cover the entire head in the lower view.
    const parts=actor==='ds'?['dsHead']:['head','locks','ribbons']
    for(const group of model.children)group.visible=group.visible&&parts.includes(group.name)
    model.updateMatrixWorld(true)
    frame=measure(model,metadata,actor)
    head=model.getObjectByName(rider)
    if(!Object.hasOwn(frame.directions,angle))throw Error('未知头部方向 '+angle)
    const [facing,up]=frame.directions[angle]
    const right=new Vector3().crossVectors(up,facing)
    anchor.makeBasis(right,up,facing).setPosition(frame.center)
      .premultiply(head.matrixWorld.clone().invert())
    volume.clear()
    shell=new Mesh(frame.skin.geometry,clay)
    shell.matrixAutoUpdate=false
    shell.frustumCulled=false
    volume.add(shell)
    return {eye:[0,0,distance],aim:[0,0,0],height:span,width:span,stats:frame.stats}
  }

  function draw(rider,seconds,eye,aim,height,aspect){
    rider.updateMatrixWorld(true)
    world.multiplyMatrices(head.matrixWorld,anchor)
    target.copy(aim).applyMatrix4(world)
    camera.position.copy(eye).sub(aim).transformDirection(world).multiplyScalar(distance).add(target)
    camera.up.set(0,1,0).transformDirection(world)
    camera.lookAt(target)
    camera.left=-(camera.right=height*aspect/2)
    camera.bottom=-(camera.top=height/2)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    if(mode==='shell'&&claude){
      updatePortrait(false)
      renderer.render(portraitVolume,camera)
    }else if(mode==='shell'){
      shell.matrix.copy(frame.skin.matrixWorld)
      shell.matrixWorldNeedsUpdate=true
      renderer.render(volume,camera)
    }else{
      stage('figure',camera,target,seconds,rider,ride.boats.hulls,true)
      compose('figure')
    }
    return camera
  }
  return {select,draw}
}
