import {makePortrait,viewSpan} from './render.js'
const $=id=>document.getElementById(id)
const stage=$('stage'), model=$('model'), reference=$('reference'), copy=reference.getContext('2d',{alpha:false})
const param=new URLSearchParams(location.search)
const exists=(obj,key)=>Object.hasOwn(obj,key)
const descriptions={
  ds:'拖动查看大肥鱼的鲸尾、发带和饭碗。切换表情可以看清她抬手时的姿势。',
  hair:'转动人物，观察耳垂与下颌、颈部与衣领的关系。切换去发或素模可看清结构。',
  form:'去掉发型和耳饰，观察头顶、耳后和下颌。',
  clay:'转到斜后方，观察额头、眼眶和下巴的弧线。',
  parts:'正球形眼球、虹膜曲面和上下眼睑。拖动滑块合拢，再试试半眨。',
  lake:'骑行镜头会跟随车身。角度以行进方向为准。'
}
const clamp=(x,low,high)=>Math.min(high,Math.max(low,x))
const degrees=x=>((x+180)%360+360)%360-180
const mode=exists(descriptions,param.get('mode'))?param.get('mode'):'hair'
const state={mode,scale:1,yaw:36,pitch:0,t:6.21,panX:0,panY:0,spread:1,detail:'',eyeSide:-1}
let paired=param.get('compare')==='1',holding=false,play=false,spin=false
let portrait,raf=0,lastTime=0,again=0,noticeTimer,exporting=false,failed=false
const pointers=new Map()
let moved=false,low=false
const modeButtons=[...document.querySelectorAll('[data-mode]')]
const closeButtons=[...document.querySelectorAll('[data-view]')]
const viewButtons=[...document.querySelectorAll('#views button')]
const samples=[...document.querySelectorAll('[data-sample]')]
const timeButtons=[...document.querySelectorAll('[data-time]')]
const smiles=timeButtons.map(b=>[Number(b.dataset.time),b.textContent])
const calls=[[2.29,'微笑'],[.21,'举碗'],[8.12,'抬头'],[3.018,'闭眼']]
const seatView={yaw:0,pitch:0,scale:.603,panX:-.088,panY:-.133}
const pressed=(el,yes)=>el.setAttribute('aria-pressed',yes?'true':'false')
const detailButtons=[...document.querySelectorAll('[data-detail]')]
const handName=()=>state.eyeSide<0?'右手':'左手'
const label=previous=>state.mode==='ds'?'大肥鱼  ·  DS 娘':'B  ·  '+(state.detail==='hand'?handName()+'  ·  ':'')+(previous?'上版':'新版')
function reset(){
  const lake=state.mode==='lake',parts=state.mode==='parts'
  Object.assign(state,{panX:0,panY:0,detail:'',eyeSide:-1,scale:lake?1.1:1,pitch:parts?7:0,yaw:parts?70:lake?24:36,spread:1})
  if(state.mode==='ds')Object.assign(state,seatView)
  spin=false
}
const lenses={
  forehead:[115,1.48],eye:[30,3.16],ear:[90,3.38],cheek:[42,2.04],chin:[90,2.92],neck:[90,1.64],hand:[-88,2.17,14]
}
function closeup(kind,fromLink=false){
  if(state.mode==='lake'||state.mode==='parts'||state.mode==='ds')return
  if(state.detail===kind){reset();return}
  if(!fromLink&&state.mode==='hair'){
    if(kind==='chin')state.mode='form'
    if(kind==='forehead'||kind==='cheek')state.mode='clay'
  }
  reset()
  const [yaw,scale,pitch=0]=lenses[kind]
  Object.assign(state,{detail:kind,yaw,scale,pitch})
  if(kind==='eye'&&state.mode==='hair')state.eyeSide=1
  state.t=6.21
  play=false
}
reset()
if(exists(lenses,param.get('detail')))closeup(param.get('detail'),true)
if(mode==='lake')state.t=7.87
if(mode==='ds')state.t=.21
if(mode==='lake'&&param.get('frame')==='pair')Object.assign(state,{scale:.17,panX:-.14,panY:-.59,pitch:2,yaw:90,t:.62})
for(const [key,prop,min,max] of [['angle','yaw',-180,180],['pitch','pitch',-90,90],['time','t',0,360],['zoom','scale',.15,4.59],['spread','spread',0,1],['x','panX',-1,1],['y','panY',-1,1]]){
  if(param.has(key)&&Number.isFinite(+param.get(key)))state[prop]=clamp(+param.get(key),min,max)
}
if(state.detail==='hand'&&param.get('side')==='left'){
  state.eyeSide=1
  if(!param.has('angle'))state.yaw=75
}
if(state.detail==='ear'&&state.yaw<0)state.eyeSide=1
if(state.detail==='eye'){
  if(param.get('eye')==='far')state.eyeSide=1
  if(param.get('eye')==='near'||Math.abs(state.yaw)>=74)state.eyeSide=-1
  if(state.yaw<0)state.eyeSide*=-1
}
function controls(){
  pressed($('rotate'),spin)
  pressed($('animate'),play)
  $('animate').querySelector('use').setAttribute('href',play?'#pause':'#play')
  $('animate').querySelector('span').textContent=play?'暂停动作':'播放动作'
  $('take').hidden=state.mode!=='lake'
  const parts=state.mode==='parts',ds=state.mode==='ds'
  if(ds)paired=holding=false
  $('character').textContent=ds?'大肥鱼 DS 娘':'Claude 大小姐'
  $('edition').textContent=ds?'后座 · 3D 定妆':'B 版 · 3D 细节'
  $('contrast').hidden=ds
  $('whale-views').hidden=!ds
  $('shortcuts').hidden=ds
  const faces=ds?calls:smiles
  timeButtons.forEach((button,i)=>{
    button.dataset.time=faces[i][0]
    button.textContent=faces[i][1]
  })
  let description=descriptions[state.mode]
  if(state.detail==='cheek')description='从眼尾沿着脸颊看到下巴。切到素模，拖到 30° 至 60°，看斜侧轮廓。'
  else if(state.detail==='chin')description='切换微笑和开怀，沿侧面看下唇到下巴的转折。'
  else if(state.detail==='eye')description='切换半眨和闭眼，观察眼睑与眼球的贴合。'
  if(state.detail==='forehead')description='按住拖动，在侧面与斜后方之间看额头、眉弓和眼尾的衔接。'
  if(state.detail==='ear')description='切换定妆、去发和素模，检查耳轮的卷边、耳甲腔和耳垂。'
  if(state.detail==='neck')description='向上拖动，从低角度观察下巴、耳后与颈部。播放动作可以看转头时的衔接。'
  const hand=state.detail==='hand'
  if(hand)description='切换左右手，查看拇指和指腹贴住把套的位置。用「空握」检查指缝和虎口。'
  $('contact').hidden=!hand
  $('switch-hand').textContent=state.eyeSide<0?'看左手':'看右手'
  $('performance').textContent=hand?'握姿':'表情'
  $('expressions').hidden=hand
  modeButtons[0].textContent=hand?'握把':'定妆'
  modeButtons[1].textContent=hand?'空握':'去发'
  $('description').textContent=description
  $('closeups').hidden=hand||parts||ds||state.mode==='lake'
  $('other-eye').hidden=state.detail!=='eye'&&state.detail!=='ear'
  $('other-eye').textContent=state.detail==='ear'?'换耳':'换眼'
  $('other-eye').title=state.detail==='ear'?'看另一侧耳朵':'切换近侧和远侧眼睛'
  $('assembly').hidden=!parts
  $('spread').value=state.spread
  for(const b of detailButtons)pressed(b,state.detail===b.dataset.detail)
  $('base').hidden=!paired
  stage.classList.toggle('paired',paired)
  pressed($('compare'),paired)
  $('compare').querySelector('span').textContent=paired?'退出对照':'并排对照'
  pressed($('hold'),holding)
  $('prior-tag').textContent=label(true)
  $('tag').textContent=label(holding)
  for(const b of closeButtons)pressed(b,b.dataset.view===(state.detail||state.mode))
  for(const b of modeButtons)pressed(b,b.dataset.mode===state.mode)
  for(const b of timeButtons)pressed(b,!play && (+b.dataset.time===state.t || (state.t===7.87&&b.dataset.time==='6.21')))
  request()
}
function readings(){
  const yaw=Math.round(state.yaw),pitch=Math.round(state.pitch)
  $('coords').textContent='水平 '+yaw+'°   俯仰 '+pitch+'°'
  $('yaw').value=yaw
  $('pitch').value=pitch
  for(const b of samples)pressed(b,!spin&&yaw===+b.dataset.sample&&pitch===0)
  $('scale').value=Math.log2(state.scale)
  $('one').textContent=Math.round(state.scale*100)+'%'
  for(const b of viewButtons){
    const a=+(b.dataset.yaw||0), p=+(b.dataset.pitch||0)
    pressed(b,!spin&&degrees(a-yaw)===0&&p===pitch)
  }
}
function request(){
  if(portrait&&!raf&&!failed&&!document.hidden)raf=requestAnimationFrame(render)
}
function draw(fine,save=false){
  const {width:w,height:h}=model.getBoundingClientRect()
  if(w<2||h<2)return
  const cap=save?5600000:fine?4300000:paired?700000:1320000
  const pixelRatio=Math.min(save?4:fine?Math.max(1.5,devicePixelRatio):1.45,Math.sqrt(cap/w/h),4096/Math.max(w,h))
  const width=Math.round(w*pixelRatio),height=Math.round(h*pixelRatio)
  portrait.resize(width,height)
  const show=previous=>portrait.show({...state,previous})
  if(paired){
    if(reference.width!==width||reference.height!==height){
      reference.width=width
      reference.height=height
    }
    show(true)
    copy.drawImage(model,0,0)
  }
  show(holding)
}
function stopWithError(err){
  failed=true
  clearTimeout(again)
  cancelAnimationFrame(raf)
  $('save').disabled=true
  $('curtain').hidden=false
  $('curtain').classList.add('failed')
  $('status').textContent=err instanceof Error?err.message:'无法读取模型，请重新载入。'
  $('reload').hidden=false
  console.error(err)
}
function render(now){
  raf=0
  const dt=lastTime?clamp((now-lastTime)*.001,0,.1):0
  lastTime=now
  if(spin)state.yaw=degrees(state.yaw+dt*17)
  if(play)state.t=(state.t+dt)%360
  readings()
  try{
    draw(!(spin||play||low))
    if(!$('curtain').hidden){
      $('curtain').hidden=true
      $('save').disabled=false
    }
  }catch(e){return stopWithError(e)}
  if(spin||play)request()
  else lastTime=0
}
function quick(){
  low=true
  clearTimeout(again)
  again=setTimeout(()=>{low=false;request()},165)
  request()
}
function selectView(button){
  play=holding=false
  state.mode=button.dataset.surface
  state.t=state.mode==='ds'?.21:6.21
  reset()
  if(exists(lenses,button.dataset.view))closeup(button.dataset.view)
  controls()
}
function goCamera(yaw,pitch){
  spin=false
  const far=state.detail==='eye'&&state.eyeSide*(state.yaw<0?-1:1)>0&&Math.abs(yaw)<74
  if(state.mode==='ds'&&state.scale<.78){
    Object.assign(state,{yaw,pitch,panX:seatView.panX*Math.cos(yaw*Math.PI/180),panY:seatView.panY*Math.cos(pitch*Math.PI/180)})
  }else Object.assign(state,{yaw,pitch,panX:0,panY:0})
  if(state.detail!=='hand')state.eyeSide=(yaw<0?1:-1)*(far?-1:1)
  controls()
}
function adjustCamera(yes){
  $('angles').hidden=!yes
  $('coords').setAttribute('aria-expanded',String(yes))
}
$('coords').onclick=()=>adjustCamera($('angles').hidden)
document.addEventListener('pointerdown',e=>{
  if(!$('angles').hidden&&!e.target.closest('#camera-panel'))adjustCamera(false)
})
for(const b of samples)b.onclick=()=>{
  goCamera(+b.dataset.sample,0)
  adjustCamera(false)
}
for(const prop of ['yaw','pitch'])$(prop).oninput=()=>{
  spin=false
  pressed($('rotate'),false)
  state[prop]=Number($(prop).value)
  quick()
}
for(const b of closeButtons)b.onclick=()=>selectView(b)
for(const b of modeButtons)b.onclick=()=>{
  if(state.mode===b.dataset.mode)return
  const oldMode=state.mode
  state.mode=b.dataset.mode
  if(state.mode==='lake'){
    reset()
    state.t=7.87
    play=false
  }else if(oldMode==='ds'){reset();state.t=6.21;play=false}
  else if(oldMode==='lake'||oldMode==='parts'||state.mode==='parts')reset()
  controls()
}
for(const b of detailButtons)b.onclick=()=>{closeup(b.dataset.detail);controls()}
$('other-eye').onclick=()=>{
  if(state.detail==='ear')state.yaw=-state.yaw
  else if(Math.abs(state.yaw)>69)state.yaw=state.yaw<0?-30:30
  state.eyeSide*=-1
  state.panX=state.panY=0
  spin=false
  controls()
}
$('switch-hand').onclick=()=>{
  state.eyeSide*=-1
  goCamera(-state.yaw,state.pitch)
}
for(const b of document.querySelectorAll('[data-grip]'))b.onclick=()=>{
  const [yaw,pitch]=b.dataset.grip.split(',').map(Number)
  goCamera(-state.eyeSide*yaw,pitch)
}
function separate(amount){
  state.spread=amount
  $('spread').value=amount
  quick()
}
$('spread').oninput=e=>separate(Number(e.currentTarget.value))
$('join').onclick=()=>separate(0)
$('apart').onclick=()=>separate(1)
for(const b of viewButtons)b.onclick=()=>goCamera(+(b.dataset.yaw||0),+(b.dataset.pitch||0))
for(const b of timeButtons)b.onclick=()=>{
  play=false
  state.t=+b.dataset.time
  controls()
}
$('compare').onclick=()=>{paired=!paired;holding=false;controls()}
function hold(on){
  if(on===holding||state.mode==='ds')return
  holding=on
  controls()
}
$('hold').onpointerdown=e=>{
  if(e.button!==0||$('hold').disabled)return
  $('hold').setPointerCapture(e.pointerId)
  hold(true)
}
$('hold').onlostpointercapture=()=>hold(false)
$('hold').oncontextmenu=e=>e.preventDefault()
$('rotate').onclick=()=>{spin=!spin;controls()}
$('animate').onclick=()=>{play=!play;controls()}
$('reset').onclick=()=>{reset();controls()}
$('original').onclick=()=>{reset();state.t=7.87;play=false;controls()}
$('whale-portrait').onclick=()=>{
  state.scale=1.01
  goCamera(0,0)
}
$('whale-seat').onclick=()=>{reset();controls()}
$('riders').onclick=()=>{
  Object.assign(state,{scale:model.clientWidth<model.clientHeight*1.18?.15:.17,panX:-.14,panY:-.59,pitch:2,yaw:90})
  spin=false
  controls()
}
function zoom(value,point){
  const before=state.scale
  state.scale=clamp(value,.15,4.59)
  if(point){
    const rect=point.canvas.getBoundingClientRect()
    const difference=viewSpan(state,rect.width/rect.height)*(1/before-1/state.scale)/rect.height
    state.panX=clamp(state.panX+(point.x-rect.left-rect.width/2)*difference,-1.55,1.55)
    state.panY=clamp(state.panY-(point.y-rect.top-rect.height/2)*difference,-1.55,1.55)
  }
  quick()
}
$('in').onclick=()=>zoom(state.scale*1.22)
$('out').onclick=()=>zoom(state.scale/1.22)
$('one').onclick=()=>{state.panX=state.panY=0;zoom(1)}
$('scale').oninput=e=>zoom(2**Number(e.currentTarget.value))
stage.addEventListener('wheel',e=>{
  if(e.target.tagName!=='CANVAS')return
  e.preventDefault()
  zoom(state.scale*Math.exp(-clamp(e.deltaY*(e.deltaMode===1?16:1),-110,110)*.00275),{x:e.clientX,y:e.clientY,canvas:e.target})
},{passive:false})
function gesture(){
  const [a,b]=pointers.values()
  if(!b)return {x:a.x,y:a.y,distance:0}
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,distance:Math.hypot(a.x-b.x,a.y-b.y)}
}
let tapped=0,activeCanvas
stage.onpointerdown=e=>{
  if(e.target.tagName!=='CANVAS'||pointers.size===2)return
  if(!pointers.size)activeCanvas=e.target
  stage.setPointerCapture(e.pointerId)
  stage.classList.add('drag')
  moved=pointers.size>0
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(spin){spin=false;controls()}
}
stage.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return
  const from=gesture()
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  const to=gesture(),dx=to.x-from.x,dy=to.y-from.y
  if(!dx&&!dy&&to.distance===from.distance)return
  moved=true
  const size=Math.min(model.clientWidth,model.clientHeight)
  if(pointers.size===2||e.shiftKey||e.buttons>1){
    if(from.distance>2&&to.distance>2)zoom(state.scale*to.distance/from.distance,{...from,canvas:activeCanvas})
    const unit=viewSpan(state,model.clientWidth/model.clientHeight)/model.clientHeight/state.scale
    state.panX=clamp(state.panX-dx*unit,-1.55,1.55)
    state.panY=clamp(state.panY+dy*unit,-1.55,1.55)
  }else{
    const rate=159/Math.max(size,270)/Math.max(1,Math.sqrt(state.scale))
    state.yaw=degrees(state.yaw+dx*rate)
    state.pitch=clamp(state.pitch+dy*rate,-90,90)
  }
  quick()
}
stage.onlostpointercapture=e=>{
  if(!pointers.delete(e.pointerId))return
  if(!pointers.size){
    stage.classList.remove('drag')
    if(e.pointerType==='touch'&&!moved){
      const now=performance.now()
      if(now-tapped<350){reset();controls();tapped=0}
      else tapped=now
    }
  }
}
stage.ondblclick=e=>{if(e.target.tagName==='CANVAS'){reset();controls()}}
stage.oncontextmenu=e=>e.preventDefault()
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){adjustCamera(false);return}
  if(e.metaKey||e.altKey||e.ctrlKey||e.target.tagName==='SELECT')return
  if(e.target.tagName==='INPUT'&&e.key.startsWith('Arrow'))return
  const key=e.key.toUpperCase()
  if(/^[1-6]$/.test(key)){selectView(closeButtons[+key-1]);return}
  if(e.code==='Space'){
    e.preventDefault()
    hold(true)
  }else if(key==='R'){reset();controls()}
  else if(key==='+'||key==='=')zoom(state.scale*1.12)
  else if(key==='-')zoom(state.scale/1.12)
  else if(e.key.startsWith('Arrow')){
    e.preventDefault()
    const delta=e.shiftKey?10:1
    const dx=e.key==='ArrowRight'?delta:e.key==='ArrowLeft'?-delta:0
    const dy=e.key==='ArrowUp'?delta:e.key==='ArrowDown'?-delta:0
    spin=false
    state.yaw=degrees(state.yaw+dx)
    state.pitch=clamp(state.pitch+dy,-90,90)
    pressed($('rotate'),false)
    quick()
  }
})
window.addEventListener('keyup',e=>{if(e.code==='Space')hold(false)})
window.addEventListener('blur',()=>hold(false))
document.addEventListener('visibilitychange',()=>{
  cancelAnimationFrame(raf)
  raf=lastTime=0
  request()
})
new ResizeObserver(request).observe(model)
$('reload').onclick=()=>location.reload()
function notice(message){
  $('notice').textContent=message
  $('notice').hidden=false
  clearTimeout(noticeTimer)
  noticeTimer=setTimeout(()=>{$('notice').hidden=true},2800)
}
const full=$('fullscreen')
function syncFull(){
  const active=document.fullscreenElement||document.webkitFullscreenElement
  full.querySelector('use').setAttribute('href',active?'#shrink':'#expand')
  full.querySelector('span').textContent=active?'退出全屏':'全屏'
  request()
}
full.onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else if(document.webkitFullscreenElement)document.webkitExitFullscreen()
    else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()
    else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen()
    else notice('当前浏览器不支持网页全屏，可横向查看。')
  }catch(e){notice('无法进入全屏。'+e.message)}
}
document.addEventListener('fullscreenchange',syncFull)
document.addEventListener('webkitfullscreenchange',syncFull)
model.addEventListener('webglcontextlost',e=>{
  e.preventDefault()
  stopWithError(new Error('图形设备已暂停。请重新载入模型。'))
})
$('save').onclick=()=>{
  if(exporting)return
  exporting=true
  $('save').disabled=true
  try{
    draw(true,true)
    const out=document.createElement('canvas'),ctx=out.getContext('2d')
    const W=model.width,H=model.height,s=Math.max(15,Math.round(Math.min(W,H)/38))
    const meta=Math.round(state.yaw)+'°  /  '+Math.round(state.pitch)+'°  ·  '+state.t.toFixed(2)+' s'
    out.width=paired?2*W+3:W
    out.height=H+s*3
    ctx.fillStyle='#fcfaf3'
    ctx.fillRect(0,0,out.width,out.height)
    ctx.font='600 '+s+'px "PingFang SC", sans-serif'
    ctx.fillStyle='#123e3e'
    function stamp(frame,id,x){
      ctx.drawImage(frame,x,0)
      ctx.textAlign='left'
      ctx.fillText(label(id),x+s,H+1.88*s)
      ctx.textAlign='right'
      ctx.fillText(meta,x+W-s,H+1.88*s)
    }
    if(paired)stamp(reference,true,0)
    stamp(model,holding,paired?W+3:0)
    const name=state.mode==='ds'?'湖光来信-大肥鱼-'+Math.round(state.yaw)+'度.png':'湖光来信-B'+(paired?'新旧对照':holding?'上版':'新版')+'-'+(state.detail||state.mode)+'-'+Math.round(state.yaw)+'度.png'
    out.toBlob(blob=>{
      exporting=false
      $('save').disabled=false
      if(!blob)return notice('浏览器无法保存图片。')
      const a=document.createElement('a')
      a.download=name
      a.href=URL.createObjectURL(blob)
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),60000)
    },'image/png')
    request()
  }catch(e){
    exporting=false
    $('save').disabled=false
    notice('无法存图。'+e.message)
  }
}
controls()
makePortrait(model,message=>{$('status').textContent=message}).then(scene=>{
  portrait=scene
  request()
}).catch(stopWithError)
