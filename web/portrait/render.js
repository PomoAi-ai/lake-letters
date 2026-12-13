import {WebGLRenderer,Scene,TextureLoader,Vector3,Matrix4,OrthographicCamera,PerspectiveCamera,Mesh,Color} from 'three'
import {readScene,skyUrl} from '../assets.js'
import {cycle} from '../motion.js'
import {lightExhibit,galleryLens} from '../look.js'
import {sculpt,clayStudy} from './forms.js'
import {extensions} from './previous/sculpture.js'
import {ovalHead} from './previous/oval.js'
import {eyeStudy} from './components.js'

const rad=Math.PI/180
const spans={hair:.424,form:.325,clay:.325,lake:.413,ds:.595}
export function viewSpan({mode,detail,spread},aspect){
  if(mode==='parts')return (.128+.13*spread)*Math.max(.60,1/aspect)
  return (detail?spans.form:spans[mode])*Math.max(1,1/aspect)
}
export async function makePortrait(canvas,stageName) {
  const context=canvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:false})
  if(!context)throw Error('请使用开启了 WebGL 2 的浏览器。')
  const renderer=new WebGLRenderer({canvas,context})
  renderer.debug.onShaderError=(gl,p,v,f)=>{
    const log=[gl.getShaderInfoLog(v),gl.getShaderInfoLog(f),gl.getProgramInfoLog(p)].join(' ')
    console.error(log)
    throw Error('无法编译角色材质。'+log)
  }
  const [model,sky]=await Promise.all([readScene(true),new TextureLoader().loadAsync(skyUrl)])
  const scene=new Scene()
  scene.add(model)
  stageName('整理发丝和表情')
  await new Promise(r=>setTimeout(r,0))
  const stage=lightExhibit(renderer,scene,model,sky)
  const ride=cycle(model,{highQuality:true})
  const rider=ride.step(3.14,'figure')
  const head=rider.getObjectByName('head')
  const companion=rider.getObjectByName('dsHead')
  const whale=new Matrix4().fromArray(model.userData.passenger)
  const fitting=sculpt(rider,model.userData,{ovalHead,extensions})
  const background=new Scene()
  background.background=new Color(0xf5f2e9)
  const clay=clayStudy(fitting,background)
  const assembly=eyeStudy(fitting)
  const bind=new Matrix4().fromArray(model.userData.portrait)
  const ortho=new OrthographicCamera(-1,1,1,-1,.2,14)
  const lens=new PerspectiveCamera(14,1,.84,3200)
  const renderStill=galleryLens(renderer,scene,ortho,{getDistance:()=>5.4},true,model.userData.road)
  const renderLake=galleryLens(renderer,scene,lens,{getDistance:()=>3.75},true,model.userData.road)
  const front=new Vector3(),across=new Vector3(),up=new Vector3(),focus=new Vector3()
  const gaze=new Vector3(),eye=new Vector3(),aim=new Vector3(),matrix=new Matrix4()
  let prior='',captureWidth=0,captureHeight=0
  function resize(w,h) {
    if(w===captureWidth && h===captureHeight)return
    renderer.setDrawingBufferSize(w,h,1)
    captureWidth=w
    captureHeight=h
  }
  function show({mode,yaw,pitch,scale,t,panX=0,panY=0,previous=false,detail='',spread=1,eyeSide=-1}){
    const ds=mode==='ds',hand=detail==='hand',lake=mode==='lake',bare=!hand&&(mode==='form'||mode==='clay'||mode==='parts')
    const neck=detail==='neck'&&bare
    fitting.recipe(previous,neck||lake||mode==='hair'&&pitch>=-33)
    const v=lake?'face':'figure'
    const layer=hand?'hand'+mode:mode+(pitch < -33 && mode==='hair'?'under':'')
    if(prior!==layer) {
      ride.isolate(lake?undefined:ds?'dsHead':'head',bare)
      if(layer==='handform')for(const group of rider.children)group.visible=group.name==='body'
      if(layer==='hairunder')for(const part of rider.children)if(!['head','locks','ribbons'].includes(part.name))part.visible=false
      prior=layer
    }
    ride.step(t,v)
    fitting.seat()
    rider.updateMatrixWorld(true)
    fitting.update()
    const aspect=canvas.width/canvas.height
    const height=viewSpan({mode,detail,spread},aspect)/scale
    const a=yaw*rad, g=(lake?Math.max(-89.99,Math.min(89.99,pitch)):pitch)*rad
    if(lake) {
      lens.aspect=aspect
      lens.fov=Math.atan(height/7.5)*360/Math.PI
      lens.updateProjectionMatrix()
      aim.set(-.022,1.515,0)
      eye.set(Math.cos(a)*Math.cos(g),Math.sin(g),Math.sin(a)*Math.cos(g))
      aim.y+=panY
      aim.x+=panX*Math.sin(a)
      aim.z-=panX*Math.cos(a)
      eye.multiplyScalar(3.75).add(aim)
      const center=ride.frame(v,lens,eye,aim)
      stage(v,lens,center,t,rider,ride.boats.hulls,false)
      renderLake(v,t)
      return
    }
    matrix.multiplyMatrices(ds?companion.matrixWorld:head.matrixWorld,ds?whale:bind)
    front.setFromMatrixColumn(matrix,0).normalize()
    across.setFromMatrixColumn(matrix,1).normalize()
    up.setFromMatrixColumn(matrix,2).normalize()
    focus.setFromMatrixPosition(matrix)
    if(ds)focus.addScaledVector(up,-.014)
    else if(hand){
      focus.set(.218,.957,-eyeSide*.277)
      front.set(1,0,0)
      across.set(0,0,-1)
      up.set(0,1,0)
    }
    else if(mode==='parts')focus.addScaledVector(front,.061).addScaledVector(across,-.045).addScaledVector(up,-.0035)
    else if(detail==='eye')focus.addScaledVector(front,.077).addScaledVector(across,eyeSide*.049).addScaledVector(up,-.002)
    else if(detail==='cheek')focus.addScaledVector(front,.066).addScaledVector(up,-.0458)
    else if(detail==='ear')focus.addScaledVector(front,-.005).addScaledVector(across,eyeSide*.086).addScaledVector(up,-.0327)
    else if(detail==='neck')focus.addScaledVector(front,.012).addScaledVector(up,-.098)
    else if(detail==='forehead')focus.addScaledVector(front,.05).addScaledVector(up,.049)
    else if(detail==='chin')focus.addScaledVector(front,.092).addScaledVector(up,-.0705)
    else focus.addScaledVector(front,-.0057).addScaledVector(up,mode==='hair'?.024:.013)
    gaze.copy(front).multiplyScalar(Math.cos(a)).addScaledVector(across,-Math.sin(a))
    ortho.up.copy(up).multiplyScalar(Math.cos(g)).addScaledVector(gaze,-Math.sin(g))
    ortho.position.copy(focus).addScaledVector(gaze,5.4*Math.cos(g)).addScaledVector(up,5.4*Math.sin(g))
    ortho.lookAt(focus)
    ortho.left=panX-height*aspect/2
    ortho.right=panX+height*aspect/2
    ortho.bottom=panY-height/2
    ortho.top=panY+height/2
    ortho.near=hand?5.18:.2
    ortho.far=hand?5.65:14
    ortho.updateProjectionMatrix()
    ortho.updateMatrixWorld()
    if(mode==='parts'){
      assembly.pose(front,spread)
      renderer.setRenderTarget(null)
      renderer.render(assembly.scene,ortho)
    } else if(mode==='clay'){
      clay(hand)
      renderer.setRenderTarget(null)
      renderer.render(background,ortho)
    } else {
      stage('figure',ortho,focus,t,rider,ride.boats.hulls,false)
      renderStill('figure',t)
    }
  }
  return {resize,show,context}
}
