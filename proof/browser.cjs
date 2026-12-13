// Local manual acceptance run. No remote URLs, browser profile or tracing.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const {createServer} = require('node:http')
const {chromium} = require(require.resolve('playwright-core',{paths:[path.join(__dirname,'../web')]}))

const root = path.resolve(__dirname,'..')
const web = path.join(root,'gallery')
const output = path.join(root,'.impeccable','review')
fs.mkdirSync(output,{recursive:true})
const prefix = '/exhibits/lake/gallery/'
const offline = pathToFileURL(path.join(root,'湖光来信.html')).href
const types = {'.bin':'application/octet-stream','.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.m4a':'audio/mp4'}
const allowed = new Set(fs.readdirSync(web))
const server = createServer((req,res)=>{
  const url = req.url.split('?')[0]
  if(url==='/exhibits/test.html') {
    res.setHeader('Content-Type',types['.html'])
    res.end('<!doctype html><html lang="zh-CN"><head><title>嵌入预览</title><link rel="icon" href="data:,"></head><body style="margin:0"><iframe title="湖光来信" allowfullscreen src="lake/gallery/index.html?view=basket&amp;ui=0&amp;region=winter" style="border:0;width:100%;height:100vh;display:block"></iframe></body></html>')
    return
  }
  const file = url.slice(prefix.length)
  if(!url.startsWith(prefix)||!allowed.has(file)) {
    res.writeHead(404).end()
    return
  }
  res.setHeader('Content-Type',types[path.extname(file)])
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; img-src 'self' data:; frame-ancestors 'self'")
  res.end(fs.readFileSync(path.join(web,file)))
})
const shot = (page,name)=>page.screenshot({path:path.join(output,name+'.png')})
const settle = page=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(0)))))
const click = async (page,selector)=>{
  await page.locator(selector).click()
  await page.mouse.move(1,1)
  await settle(page)
}
const action = name=>'[data-action="'+name+'"]'
const tab = name=>'[data-view="'+name+'"]'
async function advancing(page) {
  const [time,playing]=await page.evaluate(()=>[window.lakeRide.time,window.lakeRide.playing])
  assert(playing,'骑行没有播放')
  await page.waitForFunction(t=>window.lakeRide.time>t+.05,time)
}
async function rewindPaused(page) {
  assert(await page.evaluate(()=>!window.lakeRide.playing),'暂停后仍在播放')
  await page.evaluate(()=>window.lakeRide.seek(0))
}
async function checkLakeProgress(page) {
  // At real-world scale a 1.8 m cyclist occupies just a couple of pixels.
  // The navigator projects the 3D rider position into the active map camera.
  const pin=page.locator('#locate')
  const bar=page.locator('#progress')
  const start=await pin.boundingBox()
  assert(start,'缺少环湖位置标记')
  const lap=await page.evaluate(()=>window.lakeRide.lapSeconds)
  await bar.focus()
  await bar.press('Home')
  await bar.press('ArrowRight')
  assert(await page.evaluate(()=>Math.abs(window.lakeRide.time-.1)<.001),'键盘未控制进度')
  await bar.evaluate((input,v)=>{
    input.value=v
    input.dispatchEvent(new Event('input',{bubbles:true}))
  },lap/4)
  assert(await page.evaluate(t=>window.lakeRide.time===t&&!window.lakeRide.playing,lap/4),'拖动未保持准确位置')
  const right=await pin.boundingBox()
  assert(right&&right.x-start.x>100,'全景中标记未移至右岸')
  await shot(page,'lake-quarter')
  await page.evaluate(t=>window.lakeRide.seek(t),lap)
  const end=await pin.boundingBox()
  assert(end&&Math.hypot(end.x-start.x,end.y-start.y)<1,'骑行一圈未回到出发点')
  await pin.click()
  assert(await pin.isHidden()&&await page.locator(tab('ride')).getAttribute('aria-pressed')==='true')
  await click(page,tab('lake'))
}
async function ready(page) {
  await page.waitForFunction(()=>document.getElementById('poster').hidden || document.getElementById('status').dataset.state==='error')
  if(await page.locator('#status').isVisible()) throw Error(await page.locator('#status').innerText())
  const state = await page.evaluate(()=>{
    const c=document.getElementById('scene')
    const gl=c.getContext('webgl2')
    const dbg=gl.getExtension('WEBGL_debug_renderer_info')
    return {width:c.width,height:c.height,error:gl.getError(),renderer:dbg&&gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)}
  })
  assert(state.width>0 && state.height>0)
  assert.equal(state.error,0)
  await settle(page)
  return state
}
async function checkLayout(page) {
  const failures = await page.evaluate(()=>{
    const el=Array.from(document.querySelectorAll('h1,button,select')).filter(o=>o.offsetWidth)
    const issues=[]
    for(const [i,a] of el.entries()){
      const r=a.getBoundingClientRect()
      if(r.left<-.1||r.right>innerWidth+.1||r.top<-.1||r.bottom>innerHeight+.1||a.scrollWidth>a.clientWidth+1)issues.push(a.outerHTML.slice(0,80))
      for(const b of el.slice(i+1)){
        const s=b.getBoundingClientRect()
        if(Math.min(r.right,s.right)-Math.max(r.left,s.left)>.5&&Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top)>.5)issues.push([a.title,b.title])
      }
    }
    return issues
  })
  assert.deepEqual(failures,[])
}
const stations={clear:0,fog:54,autumn:108,rain:149,snow:220,spring:279}
async function weather(page,start) {
  const bank=page.locator('#region')
  const view=()=>page.locator('nav [aria-pressed=true]').getAttribute('data-view')
  await click(page,tab('lake'))
  let previous=start
  for(const stop of ['fog','autumn','rain','snow','spring','clear']) {
    await bank.selectOption(stop)
    assert.equal(await view(),'ride','从全湖跳转应回到骑手')
    assert.deepEqual(await page.evaluate(()=>[window.lakeRide.time,window.lakeRide.playing]),[stations[stop],false])
    assert.equal(await bank.inputValue(),'','再次选择同一路段时应能重新定位')
    const aligned=await page.evaluate(id=>{
      const bar=document.querySelector('#progress')
      const marker=document.querySelector('[data-stop="'+id+'"]').getBoundingClientRect()
      const rect=bar.getBoundingClientRect()
      const fraction=(marker.left+marker.width/2-rect.left)/rect.width
      return marker.width>0 && Math.abs(fraction-bar.valueAsNumber/bar.max)*rect.width<5
    },stop)
    assert(aligned,'路段标记偏离了进度条位置 '+stop)
    const frame=await sample(page)
    assert(!previous.equals(frame),'四季路段跳转后画面没有改变 '+stop)
    previous=frame
    await shot(page,'region-'+stop)
  }
  assert(start.equals(previous),'回到夏日起点后画面不一致')
  await click(page,tab('water'))
  const sun=await sample(page)
  for (const stop of ['rain','snow','fog','clear']) {
    await bank.selectOption(stop)
    assert.equal(await view(),'water')
    const here=await sample(page)
    assert.equal(here.equals(sun),stop==='clear','水面机位没有恢复到对应水域')
    await shot(page,'water-'+stop)
  }
  await click(page,tab('face'))
  await click(page,action('play'))
  await bank.selectOption('rain')
  await advancing(page)
  assert.equal(await view(),'face')
  assert(await page.evaluate(t=>window.lakeRide.time>=t && window.lakeRide.time<t+3,stations.rain),'播放时未切至秋雨路段')
  await click(page,action('play'))
  await rewindPaused(page)
  await click(page,tab('ride'))
  console.log('Six route stops, timeline marks, summer return and camera/playback on route change OK')
}

async function wardrobe(page) {
  const pose=page.locator('#pose')
  assert(await page.locator('#bank').isHidden())
  let previous=await sample(page)
  for(const [id,t] of [['claude-right30',3.14],['claude-right60',3.14],['claude-left30',3.14],
      ['claude-left60',3.14],['ds-turn',2.29],['claude-eye',3.14],['claude-hair',0],['claude-back',0],
      ['claude-tips',0],['ds-fringe',2.29],['ds-temple',2.29],['ds-curls',2.29],['shirt',0],['pin',0],['skirt',.37],
      ['hem',.21],['ds-tail',0],['ds-bowl',0],['ds-lace',0]]) {
    await pose.selectOption(id)
    assert.deepEqual(await page.evaluate(()=>[window.lakeRide.time,window.lakeRide.playing]),[t,false])
    const now=await sample(page)
    assert(!previous.equals(now),'特写与前一机位完全相同 '+id)
    previous=now
    if(['skirt','ds-tail','ds-temple','claude-tips'].includes(id)) {
      await click(page,action('in'))
      assert(!now.equals(await sample(page)),'特写未放大 '+id)
      await click(page,action('reset'))
      assert(now.equals(await sample(page)),'特写复位不一致 '+id)
    }
  }
  console.log('Portrait, hair, clothing and passenger detail lenses and reset OK')
}

const sample = async (p,w=200,h=180)=>{
  const {width,height}=p.viewportSize()
  await settle(p)
  return p.screenshot({clip:{x:Math.floor((width-w)/2),y:Math.floor((height-h)/2),width:w,height:h}})
}

async function desktop(page,visits) {
  await page.goto(offline)
  console.log('Offline WebGL',await ready(page))
  assert.equal(visits.length,0)
  await checkLayout(page)
  const running=await sample(page)
  await advancing(page)
  assert(!running.equals(await sample(page)),'自动播放时画面没有变化')
  await click(page,action('play'))
  await rewindPaused(page)
  const start=await sample(page)
  await shot(page,'desktop')
  assert(start.equals(await sample(page)),'暂停后画面仍在移动')
  assert.equal(await page.evaluate(()=>window.lakeRide.time),0)
  await page.mouse.move(674,450)
  await page.mouse.down()
  await page.mouse.move(427,419,{steps:6})
  await page.mouse.up()
  assert(!start.equals(await sample(page)),'旋转后画面没有改变')
  await shot(page,'orbit')
  await click(page,action('reset'))
  assert(start.equals(await sample(page)),'复位未回到原取景')
  await click(page,action('in'))
  assert(!start.equals(await sample(page)),'放大没有改变画面')
  await click(page,action('out'))
  await click(page,action('reset'))
  await page.mouse.move(700,432)
  await page.mouse.wheel(0,-134)
  assert(!start.equals(await sample(page)),'滚轮未缩放')
  await page.keyboard.press('0')
  assert(start.equals(await sample(page)),'按 0 未复位')
  await page.keyboard.press('ArrowLeft')
  assert(!start.equals(await sample(page)),'键盘方向键未生效')
  await click(page,action('hide'))
  assert(await page.locator('nav').isHidden())
  await click(page,action('hide'))
  assert(await page.locator('nav').isVisible())
  if(await page.locator(action('fullscreen')).isVisible()) {
    await click(page,action('fullscreen'))
    await page.waitForFunction(()=>Boolean(document.fullscreenElement))
    await click(page,action('fullscreen'))
    await page.waitForFunction(()=>!document.fullscreenElement)
    console.log('Fullscreen entered and exited')
  }
  await weather(page,start)
  for(const name of ['front','face','passenger','basket','figure','water','town','lake']){
    await click(page,tab(name))
    assert.equal(await page.locator('nav [aria-pressed=true]').getAttribute('data-view'),name)
    assert(await page.evaluate(()=>!window.lakeRide.playing),'暂停时切换镜头意外恢复播放')
    await shot(page,name)
    assert.equal(await page.locator('#study').isVisible(),name==='figure')
    if(name==='figure'){
      const portrait=()=>sample(page,750,660)
      const whole=await portrait()
      const pose=page.locator('#pose')
      for(const [who,seconds] of [['claude',3.14],['ds',2.29]]){
        await pose.selectOption(who+'-front')
        const face=await portrait()
        assert(!face.equals(whole),'定妆未切换到头部')
        let previous=face
        for(const angle of ['side',...(who==='claude'?['left']:[]),'top','rear','form']) {
          const id=who+'-'+angle
          await pose.selectOption(id)
          assert.deepEqual(await page.evaluate(()=>[window.lakeRide.time,window.lakeRide.playing]),[seconds,false])
          const now=await portrait()
          assert(!previous.equals(now),'转面机位未改变 '+id)
          previous=now
        }
        await page.locator('#scene').focus()
        await page.keyboard.press('ArrowLeft')
        assert(!previous.equals(await portrait()),'素头未随镜头旋转 '+who)
        await click(page,action('reset'))
        assert(previous.equals(await portrait()),'未复位到同一素头视角 '+who)
        await pose.selectOption(who+'-front')
        assert(face.equals(await portrait()),'退出素头后未恢复完整造型 '+who)
      }
      await wardrobe(page)
      await pose.selectOption('')
      await rewindPaused(page)
      assert(whole.equals(await portrait()),'退出定妆后未恢复整车')
      console.log('Both subjects, 30 poses, orbit/reset bare heads, restore hair and full bike OK')
    }
    if(name==='water') {
      const first=await sample(page)
      await page.evaluate(()=>window.lakeRide.seek(.58))
      assert(!first.equals(await sample(page)),'近岸水面没有随时间起伏')
      await rewindPaused(page)
    }
    await checkLayout(page)
  }
  await checkLakeProgress(page)
  await page.locator('#scene').focus()
  await page.keyboard.press('Space')
  await advancing(page)
  const beforeSwitch=await page.evaluate(()=>window.lakeRide.time)
  await click(page,tab('ride'))
  assert.equal(await page.locator('nav [aria-pressed=true]').getAttribute('data-view'),'ride')
  assert(await page.evaluate(t=>window.lakeRide.time>=t,beforeSwitch),'播放中切镜头重置了时间')
  const switched=await sample(page)
  await advancing(page)
  assert(!switched.equals(await sample(page)),'播放中切镜头后画面停在原帧')
  await click(page,action('play'))
  await rewindPaused(page)
  console.log('Visible autoplay, pause, quarter-lap displacement, resume and live view switch OK')
  for(const [width,height] of [[844,390],[1024,768],[320,568],[280,540],[493,600],[716,512],[640,320]]){
    await page.setViewportSize({width,height})
    await settle(page)
    await checkLayout(page)
    if(width===844||width===320)await shot(page,'screen-'+width)
    await click(page,tab('figure'))
    await page.locator('#pose').selectOption('shirt')
    await checkLayout(page)
    if(width===844||width===320)await shot(page,'studio-'+width)
    await click(page,tab('ride'))
  }
  console.log('Desktop controls, orbit, wheel, keyboard, timeline, 9 views and responsive layout OK')
  await page.context().close()
}

async function run() {
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  const origin='http://127.0.0.1:'+server.address().port
  const weburl=origin+prefix+'index.html'
  const hardware=process.platform==='darwin'?['--use-angle=metal','--enable-gpu']:['--enable-unsafe-swiftshader']
  const browser=await chromium.launch({headless:true,args:['--enable-webgl','--ignore-gpu-blocklist',...hardware]})
  const faults=[]
  const visits=[]
  async function open(opts) {
    const context = await browser.newContext(opts)
    await context.route(/^https?:/,r=>{
      if(new URL(r.request().url()).origin===origin) return r.continue()
      faults.push('外部请求 '+r.request().url().slice(0,80))
      return r.abort()
    })
    const p=await context.newPage()
    p.on('pageerror',e=>faults.push(e.message))
    p.on('console',msg=>{if(msg.type()==='error')faults.push(msg.text().slice(0,400))})
    p.on('request',request=>{if(/^https?:/.test(request.url()))visits.push(new URL(request.url()).pathname)})
    return p
  }
  async function holdModel(page) {
    const requested=page.waitForRequest('**/lake.bin')
    const gate=Promise.withResolvers()
    await page.route('**/lake.bin',async route=>{
      await gate.promise
      await route.continue()
    })
    return {requested,release:gate.resolve}
  }
  try {
    const page=await open({offline:true,viewport:{width:1440,height:900}})
    await desktop(page,visits)
    const mobile=await open({isMobile:true,hasTouch:true,deviceScaleFactor:2,viewport:{width:390,height:844}})
    await mobile.goto(weburl+'?autoplay=0&view=front&t=7.86')
    console.log('Mobile WebGL',await ready(mobile))
    assert(await mobile.evaluate(()=>!window.lakeRide.playing),'autoplay=0 未生效')
    assert.equal(await mobile.evaluate(()=>window.lakeRide.time),7.86)
    assert.equal(await mobile.locator('nav [aria-pressed=true]').getAttribute('data-view'),'front')
    await mobile.locator(tab('ride')).tap()
    await mobile.locator(action('play')).tap()
    await advancing(mobile)
    await mobile.locator(action('play')).tap()
    await rewindPaused(mobile)
    await checkLayout(mobile)
    await shot(mobile,'mobile')
    await mobile.locator(tab('face')).tap()
    await settle(mobile)
    await shot(mobile,'phone-face')
    await mobile.locator(tab('ride')).tap()
    const mt=await sample(mobile)
    const client=await mobile.context().newCDPSession(mobile)
    async function touch(type,points) {
      await client.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y],id)=>({x,y,id}))})
    }
    await touch('touchStart',[[202,390]])
    await touch('touchMove',[[161,388]])
    await touch('touchMove',[[103,381]])
    await touch('touchEnd',[])
    assert(!mt.equals(await sample(mobile)),'单指旋转未生效')
    await mobile.locator(action('reset')).tap()
    const beforePinch=await sample(mobile)
    await touch('touchStart',[[145,396],[245,396]])
    await touch('touchMove',[[111,396],[279,396]])
    await touch('touchMove',[[90,396],[300,396]])
    await touch('touchEnd',[])
    assert(!beforePinch.equals(await sample(mobile)),'双指缩放未生效')
    await mobile.locator('#region').selectOption('snow')
    await settle(mobile)
    assert.equal(await mobile.evaluate(()=>window.lakeRide.time),stations.snow)
    await shot(mobile,'phone-snow')
    await mobile.locator(tab('figure')).tap()
    await mobile.locator('#pose').selectOption('claude-side')
    await settle(mobile)
    await checkLayout(mobile)
    await shot(mobile,'phone-profile')
    await mobile.context().close()
    console.log('Touch rotation and pinch OK')
    visits.length=0
    const host=await open({viewport:{width:1240,height:672}})
    const hold=await holdModel(host)
    await host.goto(origin+'/exhibits/test.html',{waitUntil:'domcontentloaded'})
    await hold.requested
    const frame=host.frames().find(f=>f.parentFrame())
    assert(await frame.locator('#poster').isVisible())
    assert(await frame.locator('#status').isVisible())
    assert(await frame.locator('h1').isHidden())
    assert(await frame.locator('nav').isHidden())
    assert(await frame.locator('.tools').isHidden())
    await shot(host,'embedding-pending')
    hold.release()
    await ready(frame)
    assert(await frame.evaluate(t=>window.lakeRide.time>=t && window.lakeRide.time<t+3,stations.snow),'winter 别名未定位到冬雪')
    await advancing(frame)
    assert(await frame.locator('nav').isHidden())
    assert(await frame.locator('.tools').isHidden())
    assert.equal(await frame.locator(tab('basket')).getAttribute('aria-pressed'),'true')
    await shot(host,'embedded')
    await frame.locator('#scene').focus()
    await host.keyboard.press('h')
    assert(await frame.locator('nav').isVisible())
    assert(['lake.bin','alps.webp'].every(n=>visits.includes(prefix+n)))
    await host.context().close()
    assert.deepEqual(faults,[])
    console.log('Nested iframe, relative URLs, clean view, no unexpected browser errors or external requests')
    const proof=await open({viewport:{width:596,height:616}})
    await proof.goto(weburl+'?shot=left&autoplay=0&quality=high&ui=0&region=summer')
    await ready(proof)
    const jaw=await sample(proof)
    await proof.evaluate(()=>window.lakeRide.seek(0,'cheek'))
    assert(!jaw.equals(await sample(proof)),'切换脸侧机位未生效')
    await proof.evaluate(()=>window.lakeRide.seek(0,'left'))
    assert(jaw.equals(await sample(proof)),'截图链接不能复现同一角度')
    await proof.setViewportSize({width:960,height:600})
    await settle(proof)
    await proof.setViewportSize({width:596,height:616})
    assert(jaw.equals(await sample(proof)),'改变窗口后失去了对照机位')
    // Same base view as "left", but level with the crank and closer than the usual orbit limit.
    await proof.evaluate(()=>window.lakeRide.seek(0,{view:'ride',eye:[-.068,.34,1.048],aim:[-.068,.34,0],height:.468}))
    const crank=await sample(proof)
    assert(!jaw.equals(crank),'自定义镜头未替换同视图的对照机位')
    for(const [width,height] of [[298,308],[960,600]]) {
      await proof.setViewportSize({width,height})
      await settle(proof)
      await proof.setViewportSize({width:596,height:616})
      assert(crank.equals(await sample(proof)),`由 ${width}×${height} 恢复后自定义取景改变`)
    }
    await proof.keyboard.press('ArrowLeft')
    assert(!crank.equals(await sample(proof)),'自定义机位无法旋转')
    await proof.keyboard.press('0')
    assert(crank.equals(await sample(proof)),'复位未恢复自定义机位')
    await proof.goto(weburl+'?pose=claude-left&autoplay=0')
    await ready(proof)
    assert.deepEqual(await proof.evaluate(()=>[document.querySelector('#pose').value,window.lakeRide.time,window.lakeRide.playing]),['claude-left',3.14,false])
    await proof.goto(weburl+'?region=fog&shot=mistBay&autoplay=0&quality=high')
    await ready(proof)
    const fog=await sample(proof)
    await proof.evaluate(()=>window.lakeRide.seek(51,'mistFront'))
    assert(!fog.equals(await sample(proof)),'穿雾时镜头未改变')
    await proof.evaluate(t=>window.lakeRide.seek(t,'mistBay'),stations.fog)
    assert(fog.equals(await sample(proof)),'重新定位东湾的雾团或取景不同')
    await proof.goto(weburl+'?region=rain&shot=wide&autoplay=0')
    await ready(proof)
    assert.deepEqual(await proof.evaluate(()=>[window.lakeRide.time,window.lakeRide.playing]),[stations.rain,false])
    assert.deepEqual(faults,[])
    await proof.context().close()
    console.log('Links to left-facing profile, cheek, studio pose, repeated fog-bank shot and timed views OK')
    const broken=await open({viewport:{width:1024,height:640}})
    await broken.route('**/lake.bin',r=>r.fulfill({status:404,body:'missing'}))
    await broken.goto(weburl)
    await broken.locator('#status[data-state=error]').waitFor()
    assert(await broken.locator('#poster').isVisible())
    assert.match(await broken.locator('#status').innerText(),/lake\.bin.*404/)
    assert(await broken.locator(action('play')).isDisabled())
    assert(await broken.locator(action('in')).isDisabled())
    await checkLayout(broken)
    await shot(broken,'asset-error')
    await broken.setViewportSize({width:320,height:568})
    await settle(broken)
    await checkLayout(broken)
    await shot(broken,'phone-error')
    assert(faults.every(s=>s.includes('404')),faults.join('\n'))
    faults.length=0
    await broken.unroute('**/lake.bin')
    await Promise.all([
      broken.waitForEvent('load'),broken.locator('#status button').click()
    ])
    await ready(broken)
    await advancing(broken)
    assert(await broken.locator(action('play')).isEnabled())
    assert(await broken.locator(action('in')).isEnabled())
    assert.deepEqual(faults,[])
    console.log('Missing asset produces an actionable error with poster; retry restores the 3D scene')
    await broken.context().close()
    const interrupted=await open({viewport:{width:750,height:530}})
    const transfer=await holdModel(interrupted)
    await interrupted.goto(weburl+'?ui=0',{waitUntil:'domcontentloaded'})
    await transfer.requested
    await interrupted.evaluate(()=>{
      const gl=document.querySelector('canvas').getContext('webgl2')
      gl.getExtension('WEBGL_lose_context').loseContext()
    })
    await interrupted.locator('#status[data-state=error]').waitFor()
    const response=interrupted.waitForResponse('**/lake.bin')
    transfer.release()
    await (await response).finished()
    await interrupted.waitForLoadState('networkidle')
    await settle(interrupted)
    assert(await interrupted.locator('#status button').isVisible())
    assert(await interrupted.locator('#poster').isVisible())
    assert(await interrupted.locator('.tools').isHidden())
    assert(await interrupted.locator(action('play')).isDisabled())
    assert(await interrupted.locator(action('in')).isDisabled())
    assert.deepEqual(faults,[])
    console.log('Early WebGL context loss keeps retry visible and controls disabled')
  } finally {
    await browser.close()
  }
}
run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>server.close())
