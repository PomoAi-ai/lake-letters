import { Vector3, PerspectiveCamera, Scene, Texture, TextureLoader, WebGLRenderer } from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { readScene, skyUrl } from './assets.js'
import { lightExhibit, galleryLens } from './look.js'
import { cycle } from './motion.js'
import { playback, routeTime } from './player.js'
import { poses,studioLens,turnPose } from './studio.js'
import { headStudy } from './head.js'
import { sculpt } from './portrait/forms.js'
import closeups from './shots.json'
import { watchLoading, connectPostcard, followRice } from './postcard.js'

const canvas = document.getElementById('scene')
const poster = document.getElementById('poster')
const status = document.getElementById('status')
const locate = document.getElementById('locate')
const study = document.getElementById('study')
const pose = document.getElementById('pose')
const axes = document.getElementById('axes')
const layer = document.getElementById('head-layer')
const directions = Array.from(axes.querySelectorAll('button'))
const bank = document.getElementById('bank')
const region = document.getElementById('region')
const buttons = Array.from(document.querySelectorAll('button'))
const tabs = buttons.filter(b => b.dataset.view)
const action = name => document.querySelector('[data-action="'+name+'"]')
const query = new URLSearchParams(location.search)
const postcard = window !== parent && query.get('card') === '1'
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')

// The two spans below are measured in scene metres at the focal point.
// A tall phone screen needs a three-quarter view to keep the full bike in frame.
const views = {
  ride:   {eye:[.932,.994,4.766], aim:[-.134,.862,0], height:1.90, width:2.901},
  front:  {eye:[4.28,1.491,2.877], aim:[-.149,1.166,.018], height:1.218, width:1.399},
  passenger: {eye:[-.322,1.236,2.734], aim:[-.814,.967,.014], height:.937, width:.952},
  face:   {eye:[1.853,1.538,.809], aim:[-.01,1.509,.002], height:.441, width:.512},
  basket: {eye:[1.455,1.36,1.91], aim:[.513,.902,.028], height:.606, width:.765},
  figure: {eye:[1.395,1.22,5.27], aim:[-.176,.851,0], height:1.899, width:2.605},
  water:  {eye:[0,.02,-3.24], aim:[-.22,-.38,-5.41], height:1.48, width:1.86},
  town:   {eye:[40,12,-293], aim:[24,20,-465], height:78, width:126},
  lake:   {eye:[163,617,536], aim:[0,0,-208], height:540, width:714}
}
const portraitViews = {
  ride: {eye:[3.36,1.306,2.516], aim:[-.102,.892,.041], height:2.016, width:1.785},
  figure: {eye:[3.37,1.64,4.55], aim:[-.07,.94,0], height:2.04, width:1.955},
  front: {eye:[4.481,1.526,2.81], aim:[-.189,1.022,.031], height:1.765, width:1.479},
  passenger: {eye:[-.056,1.231,2.637], aim:[-.799,.966,.031], height:.938, width:.867},
  face: {eye:[2.07,1.516,.907], aim:[-.031,1.507,.005], height:.606, width:.448},
  basket: {eye:[1.36,1.29,2.06], aim:[.52,.89,.032], height:.649, width:.671},
  water: {eye:[-.28,.33,-3.37], aim:[-.42,-.48,-4.06], height:1.24, width:.72},
  town: {eye:[37,12,-289], aim:[23,20,-465], height:88, width:68},
  lake: {eye:[718,766,8], aim:[0,0,-208], height:680, width:460}
}
const pressed = (button, state, label) => {
  button.setAttribute('aria-pressed', String(state))
  button.title = label
  button.setAttribute('aria-label',label)
}

let noticeTimer
function notify(message) {
  if(status.dataset.state==='error') return
  clearTimeout(noticeTimer)
  status.textContent=message
  status.hidden=false
  noticeTimer=setTimeout(()=>{ if(!status.dataset.state) status.hidden=true },3000)
}

function toggleInterface(){
  const hidden = document.body.classList.toggle('ui-hidden')
  pressed(action('hide'), hidden, hidden?'显示控件':'隐藏控件')
}

function fail(message) {
  poster.hidden = false
  status.dataset.state = 'error'
  document.getElementById('progress').disabled=true
  locate.hidden=true
  axes.hidden=study.hidden=bank.hidden=true
  status.hidden = false
  const reason = document.createElement('span')
  reason.textContent = message
  const reload = document.createElement('button')
  reload.textContent = '重试'
  reload.onclick = () => location.reload()
  status.replaceChildren(reason,reload)
  buttons.forEach(b => b.disabled = true)
}

function selectShot(framing,choose,ride,metadata) {
  if(typeof framing==='string') {
    if(Object.hasOwn(poses,framing))return choose('figure',framing)
    if(framing.includes(':')) {
      const turn=turnPose(framing)
      return choose('figure',turn.preset,studioLens(ride,metadata,turn))
    }
    if(Object.hasOwn(closeups,framing))return choose(closeups[framing].view,'',closeups[framing])
    if(!Object.hasOwn(views,framing)) throw new Error('未知镜头 '+framing)
    return choose(framing)
  }
  const {eye,aim,height:span,view:v}=framing
  if(!Object.hasOwn(views,v) || ![eye,aim].every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite))
     || !Number.isFinite(span) || span<=0 || eye.every((n,i)=>n===aim[i])) throw new Error('镜头参数不完整')
  choose(v,'',{custom:true,eye:[...eye],aim:[...aim],height:span})
}

function setPose(angle) {
  window.lakeRide.pause()
  window.lakeRide.seek(poses[angle].seconds,angle)
}

function bindTools(camera,controls,choose,reset){
  const zoom = factor => {
    camera.position.sub(controls.target).multiplyScalar(factor).add(controls.target)
    controls.update()
  }
  for(const tab of tabs) tab.onclick = () => choose(tab.dataset.view)
  locate.onclick=()=>choose('ride')
  action('in').onclick = () => zoom(.82)
  action('out').onclick = () => zoom(1/.82)
  action('reset').onclick = reset
  action('hide').onclick = toggleInterface
  if(!postcard) {
    const full = action('fullscreen')
    full.hidden = !document.fullscreenEnabled
    full.onclick = async () => {
      try {
        if(document.fullscreenElement) await document.exitFullscreen()
        else await document.documentElement.requestFullscreen()
      } catch(error) {
        if(!(error instanceof TypeError)) throw error
        notify('当前页面未获全屏权限。')
      }
    }
    document.addEventListener('fullscreenchange',()=>{
      pressed(full, !!document.fullscreenElement, document.fullscreenElement?'退出全屏':'全屏')
    })
  }
  const keys = {
    '0':reset, '=':()=>zoom(.82), '+':()=>zoom(.82), '-':()=>zoom(1/.82),
    h:toggleInterface, ArrowLeft:()=>controls.rotateLeft(.14), ArrowRight:()=>controls.rotateLeft(-.14),
    ArrowUp:()=>controls.rotateUp(.102), ArrowDown:()=>controls.rotateUp(-.102)
  }
  window.addEventListener('keydown', event=>{
    if(!controls.enabled || event.target instanceof HTMLSelectElement || (event.target instanceof HTMLInputElement && event.key!=='h')) return
    if(event.altKey||event.ctrlKey||event.metaKey||!Object.hasOwn(keys,event.key)) return
    event.preventDefault()
    keys[event.key]()
    if(event.key.startsWith('Arrow')) controls.update()
  })
}

async function start() {
  buttons.forEach(b => b.disabled = true)
  const context = canvas.getContext('webgl2', {antialias:false,alpha:false,preserveDrawingBuffer:false})
  if(!context) throw new Error('请使用已开启硬件加速、支持 WebGL 2 的浏览器。')
  const renderer = new WebGLRenderer({canvas,context})
  renderer.debug.onShaderError = (gl,program,vertex,fragment) => {
    console.error(gl.getShaderInfoLog(vertex),gl.getShaderInfoLog(fragment),gl.getProgramInfoLog(program))
    throw new Error('显卡无法编译场景的光影效果。')
  }

  const ultra = query.get('quality')==='high'
  const highQuality = ultra || (query.get('quality')!=='balanced' && matchMedia('(pointer:fine)').matches)
  const alps = document.getElementById('alps')
  const skyTexture = alps ? alps.decode().then(()=>{
    const texture = new Texture(alps)
    texture.needsUpdate=true
    return texture
  }) : new TextureLoader().loadAsync(skyUrl)
  const [model, sky] = await Promise.all([
    readScene(highQuality),
    skyTexture.catch(()=>{ throw new Error('无法读取雪山背景。请检查场景图片后重试。') })
  ])
  if(status.dataset.state==='error' || context.isContextLost()) return
  const scene = new Scene()
  const camera = new PerspectiveCamera(24,1,.025,3200)
  const lensCamera = camera.clone()
  const controls = new OrbitControls(camera,canvas)
  controls.rotateSpeed = .55
  controls.zoomSpeed = 1.25
  controls.panSpeed = .65
  scene.add(model)
  const stage = lightExhibit(renderer,scene,model,sky)
  const ride=cycle(model,{highQuality,sculpt})
  const compose=galleryLens(renderer,scene,lensCamera,controls,highQuality,model.userData.road)
  let heads
  let axis=query.get('axis') ?? 'front'
  if(query.has('layer'))layer.value=query.get('layer')
  const mapPoint=new Vector3()
  const openingEye=new Vector3(), openingAim=new Vector3()
  let opening=1
  let watchingWater=false
  function render(time,seeking) {
    const rider=ride.step(time,view)
    // Track all rendered views, including the clay head that skips the lake stage.
    const repositionWater=view==='water' && (seeking||!watchingWater)
    watchingWater=view==='water'
    if(!axes.hidden) {
      const span=2*controls.getDistance()/camera.projectionMatrix.elements[5]
      heads.draw(rider,time,camera.position,controls.target,span,camera.aspect)
      return
    }
    lensCamera.copy(camera,false)
    if(postcard && view==='passenger' && document.body.classList.contains('embedded') && !reduceMotion.matches) {
      const span=followRice(time,views.ride,camera.position,controls.target)
      lensCamera.fov=360/Math.PI*Math.atan(span/(2*controls.getDistance()))
    }
    let eye=camera.position, aim=controls.target
    if(opening<1 && view==='ride') {
      // Keep the postcard's visible 8:5 crop at the start, even on a phone.
      // The controls retain the final pose while the render camera moves.
      const wide=views.ride
      eye=openingEye.fromArray(wide.eye).lerp(eye,opening)
      aim=openingAim.fromArray(wide.aim).lerp(aim,opening)
      const start=wide.height*Math.max(1,1.6/camera.aspect)
      const end=2*controls.getDistance()/camera.projectionMatrix.elements[5]
      const span=start+(end-start)*opening
      lensCamera.fov=360/Math.PI*Math.atan(span/(2*eye.distanceTo(aim)))
      lensCamera.view.offsetY*=opening
    }
    const target=ride.frame(view,lensCamera,eye,aim)
    const range=controls.getDistance()
    lensCamera.near=view==='lake'||view==='town' ? Math.max(.1,.154*range) :
      view==='water' ? .093 : Math.max(.032,Math.min(3,range*.225))
    lensCamera.updateProjectionMatrix()
    stage(view,lensCamera,target,time,rider,ride.boats.hulls,repositionWater)
    compose(view,time)
    if(view==='lake'){
      mapPoint.copy(rider.position).project(lensCamera)
      locate.hidden=Math.abs(mapPoint.x)>.955||Math.abs(mapPoint.y)>.94||Math.abs(mapPoint.z)>1
      locate.style.left=(50+mapPoint.x*50)+'%'
      locate.style.top=(50-mapPoint.y*50)+'%'
    }
  }
  let draw
  let view = 'ride'
  let narrow, framing, closeup

  function lens(w,h) {
    const aspect = w/h
    camera.aspect = aspect
    if(framing.custom) {
      // The caller supplies the vertical span. Only the horizontal extent adapts.
      camera.clearViewOffset()
      return
    }
    const distance = Math.hypot(...framing.eye.map((n,i) => n-framing.aim[i]))
    const portrait = !!pose.value
    const inset = (h>460?103:76)+(w<410?40:0)+(portrait?(h>460?64:38):0)
      +(!axes.hidden && w<=960?48:0)
    const margin = document.body.classList.contains('embedded') ? 0 : Math.min(h*.36,inset)
    const span = Math.max(framing.height/(1-margin/h),framing.width/aspect)
    camera.fov = 360/Math.PI * Math.atan(span/(2*distance))
    camera.setViewOffset(w,h,0,margin*(portrait?.058:.325),w,h)
  }

  function choose(name,angle='',detail=null) {
    closeup=detail
    view = name
    pose.value=angle
    study.hidden=view!=='figure'
    bank.hidden=!study.hidden
    const portrait=poses[angle]
    axes.hidden=!portrait?.actor
    if(axes.hidden)ride.isolate(portrait?.rider,portrait?.form)
    locate.hidden=true
    const w = Math.max(canvas.clientWidth,1), h = Math.max(canvas.clientHeight,1)
    narrow = w/h < 1
    if(!axes.hidden) {
      heads ??= headStudy(renderer,scene,ride,stage,model.userData,highQuality)
      framing=heads.select(portrait,layer.value,axis)
      for(const button of directions)button.setAttribute('aria-pressed',String(button.dataset.axis===axis))
    }else{
      framing = closeup || (portrait?studioLens(ride,model.userData,portrait):(narrow?portraitViews[view]:views[view]))
    }
    controls.minPolarAngle = .02
    controls.maxPolarAngle = Math.PI*(view==='lake' ? .475 : view==='water' ? .448 : .496)
    controls.minDistance = view==='lake' ? 18 : view==='town'? 10 : view==='face'||view==='passenger' ? .532 : view==='water' ? .375 : 1.25
    controls.maxDistance = view==='lake'?2400:view==='town'?460:view==='face'||view==='passenger'||view==='basket'?8:10
    if(!axes.hidden) {
      controls.minDistance=.31
      controls.maxDistance=46
    }
    controls.target.fromArray(framing.aim)
    controls.cursor.copy(controls.target)
    controls.maxTargetRadius = view==='lake'?462:view==='town'?145:view==='water'?.5:.94
    camera.position.fromArray(framing.eye)
    const exactLens = closeup || angle
    if(exactLens) {
      // Named references and custom shots use the supplied eye, including level profiles.
      const distance=controls.getDistance()
      controls.minPolarAngle=0
      controls.maxPolarAngle=Math.PI
      controls.minDistance=Math.min(controls.minDistance,distance)
      controls.maxDistance=Math.max(controls.maxDistance,distance)
      if(framing.custom) camera.fov=360/Math.PI*Math.atan(framing.height/(2*distance))
      camera.lookAt(controls.target)
    }
    lens(w,h)
    if(!exactLens) controls.update()
    for(const tab of tabs) tab.setAttribute('aria-pressed',String(tab.dataset.view===view))
    if(poster.hidden) draw()
  }
  let width = 0, height = 0
  function size() {
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w || !h || (w===width && h===height)) return
    width=w
    height=h
    const pixels=ultra?9e6:highQuality?4.94e6:2.18e6
    const ratio=Math.min(Math.max(ultra?2:highQuality?1.56:1.24,devicePixelRatio),2,Math.sqrt(pixels/(w*h)))
    renderer.setDrawingBufferSize(w,h,ratio)
    if(framing) {
      if(!framing.custom && (w/h<1)!==narrow) choose(view,pose.value,closeup)
      else { lens(w,h); draw() }
    }
  }
  size()
  const preset = query.get('view')
  const initialPose = query.get('pose')
  if((query.has('axis')||query.has('layer'))&&!poses[initialPose]?.actor)
    throw Error('请用 pose=claude-axes 或 pose=ds-axes 指定六向角色。')
  if(initialPose && !Object.hasOwn(poses,initialPose)) throw new Error('未知定妆角度 '+initialPose)
  if(preset && !Object.hasOwn(views,preset)) throw new Error('未知镜头 '+preset)
  const stop=query.get('region')
  if(stop!==null && (initialPose||query.has('t'))) throw new Error('四季路段 region 不能与定妆角度 pose 或起始时间 t 同时使用。')
  const at=stop===null?query.get('t'):String(routeTime(stop))
  if(at!==null && (!at.trim() || !Number.isFinite(Number(at)) || Number(at)<0)) throw new Error('起始时间 t 需要填写非负秒数')
  const detail = query.get('shot')
  if(detail && !Object.hasOwn(closeups,detail)) throw new Error('未知对照机位 '+detail)
  if(initialPose) choose('figure')
  else if(detail) choose(closeups[detail].view,'',closeups[detail])
  else choose(preset||'ride')
  const shot=framing=>selectShot(framing,choose,ride,model.userData)
  draw=playback(canvas,action('play'),render,shot,!postcard && query.get('autoplay')!=='0' && !initialPose,notify)
  pose.onchange=()=>pose.value?setPose(pose.value):choose('figure')
  for(const button of directions)button.onclick=()=>{
    axis=button.dataset.axis
    setPose(pose.value)
  }
  layer.onchange=()=>setPose(pose.value)
  region.onchange=()=>{
    // A stop is a place on the route. Keep the viewer's close-up and
    // pause state unless the camera is locked to the town or overview.
    window.lakeRide.seek(routeTime(region.value), view==='town'||view==='lake'?'ride':undefined)
    region.value=''
  }
  if(initialPose) {
    window.lakeRide.seek(at===null?poses[initialPose].seconds:Number(at),initialPose)
    if(query.get('autoplay')==='1')window.lakeRide.play()
  } else if(Number(at)>0)window.lakeRide.seek(Number(at))
  new ResizeObserver(size).observe(canvas)
  controls.addEventListener('change',()=>{
    if(!axes.hidden) {
      const aligned=camera.position.z>controls.target.z &&
        Math.hypot(camera.position.x-controls.target.x,camera.position.y-controls.target.y)<1e-6
      for(const b of directions)b.setAttribute('aria-pressed',String(aligned&&b.dataset.axis===axis))
    }
    draw()
  })
  canvas.addEventListener('webglcontextlost',()=>{
    controls.enabled=false
    delete window.lakeRide
  })

  const reset=()=>pose.value&&!closeup?setPose(pose.value):choose(view,pose.value,closeup)
  bindTools(camera,controls,choose,reset)
  buttons.forEach(b => b.disabled = false)
  poster.hidden = true
  status.hidden = true
  if (postcard) connectPostcard({
    action, toggleInterface,
    reveal(progress) {
      opening=progress
      draw()
    },
    fit(expanded, closeup) {
      opening=1
      if (!expanded) choose('ride')
      else if (closeup) choose('passenger')
      else { lens(canvas.clientWidth, canvas.clientHeight); draw() }
    }
  })
  window.dispatchEvent(new Event('lake-ready'))
}

canvas.addEventListener('webglcontextlost',event=>{
  event.preventDefault()
  fail('浏览器释放了显卡资源，请重新载入作品。')
})
if (postcard) {
  document.body.classList.add('postcard')
  watchLoading(status)
}
if(postcard || query.get('ui')==='0') {
  document.body.classList.add('embedded')
  toggleInterface()
}
document.body.classList.add('ready')
start().catch(error=>{
  console.error(error)
  fail(error.message || '三维场景暂时无法显示。请检查场景文件和浏览器设置后重试。')
})
