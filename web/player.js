import { lapSeconds } from './motion.js'
import { stops } from './weather.js'

export function routeTime(stop) {
  if(!Object.hasOwn(stops,stop))throw new Error('未知四季路段 '+stop)
  return stops[stop]
}

// One time source for interaction, embedding and stills.
// Hidden tabs and offscreen iframes resume without a jump.
export function playback(canvas,playButton,render,shot,autoplay) {
  let time=0, next=0, last, active=false, visible=true, stopped=false
  const trace=playButton.querySelector('.lap')
  const bar=document.getElementById('progress')
  const stamp=document.getElementById('position')
  const scrub=bar.parentElement
  const bank=document.getElementById('bank')
  function minute(t){
    return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
  }
  const stations=Array.from(bank.querySelectorAll('option:enabled'),option=>{
    const seconds=routeTime(option.value)
    const name=option.textContent
    option.textContent=name+'　'+minute(seconds)
    const mark=document.createElement('i')
    mark.dataset.stop=option.value
    mark.style.setProperty('--at',seconds/lapSeconds)
    mark.setAttribute('aria-hidden','true')
    scrub.append(mark)
    return {name,seconds}
  })
  bar.max=lapSeconds
  bar.oninput=()=>seek(bar.valueAsNumber)
  bar.disabled=false
  function paint(seeking=false) {
    render(time,seeking)
    const local=time>0&&time%lapSeconds===0?lapSeconds:time%lapSeconds
    trace.setAttribute('stroke-dashoffset',1-local/lapSeconds)
    bar.value=local
    scrub.style.setProperty('--played',(local/lapSeconds*100)+'%')
    const station=!bank.hidden && stations.find(s=>Math.abs((local>lapSeconds-2?local-lapSeconds:local)-s.seconds)<2)
    const label=(station?station.name+'　':'')+minute(local)+' / '+minute(lapSeconds)
    if(stamp.textContent!==label) {
      stamp.textContent=label
      bar.setAttribute('aria-valuetext',label)
    }
  }
  function draw(){
    if(!next && !stopped && visible && !document.hidden) next=requestAnimationFrame(tick)
  }
  function tick(stamp) {
    next=0
    if(active && last!==undefined) time+=Math.min(.15,Math.max(0,stamp-last)/1000)
    last=stamp
    paint()
    if(active) draw()
  }
  function cancel(){
    if(next) cancelAnimationFrame(next)
    next=0
    last=undefined
  }
  function play(state) {
    if(stopped) return
    active=state
    const title=active?'暂停骑行':'继续骑行'
    playButton.title=title+'（空格）'
    playButton.setAttribute('aria-label',title)
    playButton.classList.toggle('paused',!active)
    last=undefined
    draw()
  }
  function seek(seconds,framing){
    if(!Number.isFinite(seconds) || seconds<0) throw new RangeError('请使用非负秒数')
    if(stopped) throw new Error('三维上下文已中断')
    if(framing) shot(framing)
    cancel()
    time=seconds
    paint(true)
    if(active) draw()
  }
  function visibility(){
    if(visible && !document.hidden) draw()
    else cancel()
  }
  playButton.onclick=()=>play(!active)
  window.addEventListener('keydown',event=>{
    if(event.code!=='Space'||event.target.matches('button,select')||event.altKey||event.ctrlKey||event.metaKey) return
    event.preventDefault()
    if(!event.repeat) play(!active)
  })
  canvas.addEventListener('webglcontextlost',()=>{
    stopped=true
    active=false
    cancel()
  })
  document.addEventListener('visibilitychange',visibility)
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    visibility()
  }).observe(canvas)
  play(autoplay)
  seek(0)
  window.lakeRide=Object.freeze({
    play:()=>play(true),pause:()=>play(false),seek,
    get time(){return time}, get playing(){return active},
    lapSeconds
  })
  return draw
}
