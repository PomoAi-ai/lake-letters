// Exercise the public viewer. A stale camera, leaking visibility state or
// a rotation left on a fixed preset must not survive the round trip.
const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {chromium}=require(require.resolve('playwright-core',{paths:[path.join(__dirname,'../web')]}))
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'))
const out=path.join(root,'.impeccable','head')
fs.mkdirSync(out,{recursive:true})

async function check(browser){
  const page=await browser.newPage({viewport:{width:1420,height:875},offline:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  const url=pathToFileURL(path.join(root,'湖光来信.html')).href
  await page.goto(url+'?pose=claude-axes&layer=hair&axis=side-right&quality=high',{timeout:130000})
  await page.waitForFunction(()=>window.lakeRide||document.querySelector('#status').dataset.state==='error',null,{timeout:130000})
  if(errors.length)throw Error(errors.join('\n'))
  const visible=id=>page.locator(id).isVisible()
  const snap=label=>page.screenshot({path:path.join(out,label+'.png')})
  const active=()=>page.locator('#axes [aria-pressed=true]').getAttribute('data-axis',{timeout:4000})
  const view=name=>page.locator('[data-view="'+name+'"]').click()
  const press=name=>page.locator('[data-axis="'+name+'"]').click()
  const layer=name=>page.locator('#head-layer').selectOption(name)
  const actor=name=>page.locator('#pose').selectOption(name+'-axes')
  const idle=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  const state=()=>page.evaluate(()=>[lakeRide.time,lakeRide.playing])
  // Compare the complete WebGL colour buffer. The browser composites the
  // navigation bar shadow separately and can round one row differently.
  async function atStart(){
    const png=await page.evaluate(()=>{
      lakeRide.seek(0)
      return document.querySelector('#scene').toDataURL('image/png').split(',')[1]
    })
    const frame=Buffer.from(png,'base64')
    assert(frame.length>100000 && frame.readUInt32BE(16)>=1420 && frame.readUInt32BE(20)>=875,'未读取到全幅骑行画面')
    return frame
  }
  assert.equal(await active(),'side-right')
  assert.deepEqual(await state(),[3.14,false])
  await snap('desktop')
  await view('ride')
  const rider=await atStart()
  await page.mouse.move(710,440)
  await idle()
  assert(!await visible('#axes'))
  await view('figure')
  for(const id of ['claude','ds']){
    await actor(id)
    for(const mode of ['shell','form','hair','flow']){
      await layer(mode)
      let last
      for(const angle of ['front','back','side-left','side-right','top','bottom']){
        await press(angle)
        assert.equal(await active(),angle)
        assert.deepEqual(await state(),[id==='claude'?3.14:2.29,false])
        const current=await page.screenshot({clip:{x:385,y:110,width:650,height:650}})
        if(last)assert(!current.equals(last),'两个方向画面相同 '+[id,mode,angle])
        last=current
      }
      console.log(id,mode,'6 views OK')
    }
  }
  await layer('form')
  await press('bottom')
  const below=await snap('bottom')
  await page.mouse.move(600,480)
  await page.mouse.down()
  await page.mouse.move(840,366,{steps:6})
  await page.mouse.up()
  await idle()
  assert.equal(await page.locator('#axes [aria-pressed=true]').count(),0)
  assert(!(await page.screenshot()).equals(below))
  await page.locator('[data-action=reset]').click()
  assert.equal(await active(),'bottom')
  await page.locator('[data-action=in]').click()
  await idle()
  await page.mouse.move(720,740)
  assert(!(await page.screenshot()).equals(below))
  await press('front')
  await page.locator('[data-action=play]').click()
  await page.waitForFunction(()=>lakeRide.playing&&lakeRide.time>2.4)
  await page.locator('[data-action=play]').click()
  await layer('hair')
  assert.deepEqual(await state(),[2.29,false])
  for(const [width,height] of [[920,600],[845,390],[390,844],[320,566]]){
    await page.setViewportSize({width,height})
    await idle()
    await snap('screen-'+width)
    await page.evaluate(()=>{
      const rects=['#axes','#study','.tools','nav'].map(sel=>document.querySelector(sel).getBoundingClientRect())
      for(const [i,a] of rects.entries()){
        if(a.left<0||a.top<0||a.right>innerWidth+.1||a.bottom>innerHeight+.1)throw Error('控件超出屏幕 '+i)
        for(const b of rects.slice(i+1)){
          if(a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom)throw Error('六向工具条重叠 '+innerWidth)
        }
      }
    })
  }
  await page.locator('[data-action=hide]').click()
  assert(!await visible('#axes'))
  await page.locator('[data-action=hide]').click()
  await page.setViewportSize({width:1420,height:875})
  await idle()
  await view('ride')
  const again=await atStart()
  await page.mouse.move(710,440)
  assert(!await visible('#axes'))
  await idle()
  await snap('restored')
  if(!again.equals(rider)){
    fs.writeFileSync(path.join(out,'first-canvas.png'),rider)
    fs.writeFileSync(path.join(out,'restored-canvas.png'),again)
    throw Error('退出六向后原骑行画面没有复原')
  }
  // The shell renders on its own. Rejoining the lake after a time jump must
  // anchor the camera off the new shore, just as an explicit water seek does.
  await page.evaluate(()=>lakeRide.seek(3.14,'claude-axes'))
  await layer('shell')
  await page.evaluate(()=>lakeRide.seek(149,'water'))
  await page.evaluate(()=>lakeRide.seek(220,'claude-axes'))
  await view('water')
  await page.mouse.move(710,440)
  await idle()
  assert.deepEqual(await state(),[220,false])
  const waterFrame=()=>page.screenshot({clip:{x:150,y:110,width:1120,height:650}})
  const winter=await waterFrame()
  await page.evaluate(()=>lakeRide.seek(220,'water'))
  await idle()
  assert(winter.equals(await waterFrame()),'灰模切回湖面后没有定位到当前路段')
  assert.equal(await page.evaluate(()=>document.querySelector('canvas').getContext('webgl2').getError()),0)
  assert.deepEqual(errors,[])
  console.log('Deep link, orbit, zoom, reset, playback, 4 responsive layouts, hide, restore ride and water after shell OK')
}

async function main(){
  const browser=await chromium.launch({headless:true,args:['--enable-webgl','--ignore-gpu-blocklist','--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{await check(browser)}finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
