import { lapSeconds } from './motion.js'
import { stops } from './weather.js'

export function routeTime(stop) {
  if(!Object.hasOwn(stops,stop))throw new Error('未知四季路段 '+stop)
  return stops[stop]
}

// One time source for interaction, embedding and stills.
// Hidden tabs and offscreen iframes resume without a jump.
export function playback(canvas,playButton,render,shot,autoplay,notify) {
  let time=0, next=0, last, active=false, visible=true, stopped=false
  const trace=playButton.querySelector('.lap')
  const bar=document.getElementById('progress')
  const stamp=document.getElementById('position')
  const scrub=bar.parentElement
  const bank=document.getElementById('bank')
  const sound=document.querySelector('[data-action="sound"]')
  const music=document.getElementById('music')
  let audible=false
  function setSound(on) {
    audible=on
    sound.title=on?'关闭配乐和大肥鱼配音':'开启配乐和大肥鱼配音'
    sound.setAttribute('aria-label',sound.title)
    sound.setAttribute('aria-pressed',String(on))
    syncSound()
  }
  function soundError() {
    if(!audible) return
    setSound(false)
    notify('配乐未能播放，点扬声器可重试。')
  }
  // Do not attach a media URL until the listener chooses to hear the ride.
  function syncSound() {
    if(!audible || !active || !visible || document.hidden) {
      music.pause()
      return
    }
    if(!music.hasAttribute('src') || music.error) music.src=music.dataset.track
    music.currentTime=time%lapSeconds
    if(music.paused) music.play().catch(error=>{
      if(error.name!=='AbortError') soundError()
    })
  }
  sound.onclick=()=>{
    setSound(!audible)
    if(!active && !document.body.classList.contains('postcard')) notify(audible?'配乐和大肥鱼配音已开启。':'声音已关闭。')
  }
  music.onerror=soundError
  music.onloadedmetadata=()=>{
    if(audible) music.currentTime=time%lapSeconds
  }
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
    if(active && last!==undefined) {
      if(!audible) time+=Math.min(.15,Math.max(0,stamp-last)/1000)
      else if(!music.paused && !music.seeking && music.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA) {
        // Keep the cue at its first pose during a slow initial byte-range request.
        const t=music.currentTime
        time=t+Math.round((time-t)/lapSeconds)*lapSeconds
      }
    }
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
    syncSound()
    draw()
  }
  function seek(seconds,framing){
    if(!Number.isFinite(seconds) || seconds<0) throw new RangeError('请使用非负秒数')
    if(stopped) throw new Error('三维上下文已中断')
    if(framing) shot(framing)
    cancel()
    time=seconds
    paint(true)
    if(active) {
      syncSound()
      draw()
    }
  }
  function visibility(){
    syncSound()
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
    syncSound()
    cancel()
  })
  document.addEventListener('visibilitychange',visibility)
  // The postcard's parent already pauses and resumes us. An independent
  // observer inside that frame can be one scroll behind on quick jumps.
  if(!document.body.classList.contains('postcard')) {
    new IntersectionObserver(entries=>{
      visible=entries.at(-1).isIntersecting
      visibility()
    }).observe(canvas)
  }
  play(autoplay)
  seek(0)
  window.lakeRide=Object.freeze({
    play:()=>play(true),pause:()=>play(false),seek,
    get time(){return time}, get playing(){return active},
    lapSeconds
  })
  return draw
}
