// Record real animation advances in an offline browser. No video or fixed-step clock.
// node proof/cadence.cjs views     # compare the full desktop view and balanced mode
// node proof/cadence.cjs loop      # keep playing through the end of the 360 s route
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium}=require(require.resolve('playwright-core',{paths:[path.join(__dirname,'../web')]}))
const entry=pathToFileURL(path.resolve(__dirname,'../湖光来信.html')).href
const mode=process.argv[2]
if(!['views','loop'].includes(mode)) throw Error('请指定 views 或 loop')

async function measure(page,quality){
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',message=>{
    if(message.type()==='error')errors.push(message.text().slice(0,320))
  })
  const started=performance.now()
  await page.goto(entry+'?autoplay=0'+(quality==='balanced'?'&quality=balanced':''),{timeout:120000})
  await page.waitForFunction(()=>window.lakeRide||document.querySelector('#status').dataset.state==='error',null,{timeout:150000})
  if(!await page.evaluate(()=>!!window.lakeRide))throw Error(await page.locator('#status').innerText())
  const readyMs=Math.round(performance.now()-started)
  const gpu=await page.evaluate(()=>{
    const c=document.querySelector('#scene')
    const gl=c.getContext('webgl2')
    const dbg=gl.getExtension('WEBGL_debug_renderer_info')
    return {viewport:[innerWidth,innerHeight],buffer:[c.width,c.height],gpu:dbg&&gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)}
  })
  console.log(JSON.stringify({mode,quality,readyMs,...gpu}))
  const shots=mode==='loop'?[['ride',0,361]]:[
    ['ride',0,5],['face',2,5],['passenger',1,5],['ride',54,5],['ride',108,5],
    ['ride',149,5],['ride',220,5],['ride',279,5]
  ]
  for(const [view,start,length] of shots){
    const results=await page.evaluate(async({view,start,length,loop})=>{
      const r=window.lakeRide
      const gl=document.querySelector('#scene').getContext('webgl2')
      const frame=()=>new Promise(requestAnimationFrame)
      r.seek(start,view)
      await frame()
      r.play()
      await frame()
      if(!loop){
        const warm=performance.now()
        while(performance.now()-warm<850)await frame()
      }
      const begin=performance.now(),first=r.time,reports=[]
      let wall=begin,previous=first
      const milestones=loop?[54,108,149,220,279,360,361]:[first+length]
      for(const goal of milestones) {
        const intervals=[],pauses=[],origin=wall,from=previous
        while(previous<goal){
          await frame()
          const now=performance.now()
          if(!r.playing||!Number.isFinite(r.time)||r.time<previous||now-wall>8000)throw Error('播放时间异常 '+view+' '+previous)
          if(r.time===previous)continue
          if(now-wall>150)pauses.push({at:+r.time.toFixed(3),gapMs:+(now-wall).toFixed(1)})
          intervals.push(now-wall)
          previous=r.time
          wall=now
        }
        const count=intervals.length
        const elapsed=wall-origin
        if(!count||gl.isContextLost()||gl.getError())throw Error('画面中断 '+view+' '+goal)
        intervals.sort((a,b)=>a-b)
        const ms=q=>+intervals[Math.floor((count-1)*q)].toFixed(1)
        const fps=+(1000*count/elapsed).toFixed(2)
        reports.push({from:+from.toFixed(3),to:+previous.toFixed(3),advances:count,wallMs:Math.round(elapsed),
          fps,medianMs:ms(.5),p90Ms:ms(.9),maxMs:ms(1),over150ms:pauses.length,pauses})
      }
      r.pause()
      const total=reports.reduce((n,s)=>n+s.advances,0)
      return {view,start,end:+r.time.toFixed(3),advances:total,wallMs:Math.round(wall-begin),
        fps:+(1000*total/(wall-begin)).toFixed(2),details:reports}
    },{view,start,length,loop:mode==='loop'})
    if(errors.length) throw Error(errors.join('\n'))
    console.log(JSON.stringify(results))
  }
  await page.close()
}
async function run(){
  const args=['--enable-webgl','--ignore-gpu-blocklist','--enable-gpu']
  if(process.platform==='darwin')args.push('--use-angle=metal')
  const browser=await chromium.launch({headless:true,args})
  try {
    for(const quality of mode==='loop'?['desktop']:['desktop','balanced']){
      const page=await browser.newPage({viewport:{width:1440,height:900},offline:true})
      await measure(page,quality)
    }
  } finally {await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
