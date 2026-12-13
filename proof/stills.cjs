// Still images only. Every capture uses the same public player, offline,
// with its own deflated scene, actual viewport and unmodified WebGL canvas.
const fs = require('node:fs')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const {chromium} = require(require.resolve('playwright-core',{paths:[path.join(__dirname,'../web')]}))
const root = path.resolve(__dirname,'..')
const output = path.join(root,'对照','实拍')
const large = path.join(root,'预览')
const mode=process.argv[2]||'all'
if(!['all','stills','detail','4k','posters'].includes(mode))throw Error('未知截图组 '+mode)
for(const dir of [output,large])fs.mkdirSync(dir,{recursive:true})

const lens=(view,eye,aim,height)=>({view,eye,aim,height})
const shots=require('../web/shots.json')
const {left,cheek,profile,jaw,silhouette,shoulders,smile,course,lunch,eye}=shots
const sideBySide=shots.friends
const dishes=shots.meal
const grip=lens('figure',[2.254,1.009,1.635],[.259,.95,.178],.33)
const apron=shots.apron
const gears=lens('figure',[-.531,.496,2.44],[-.145,.365,0],.862)

const groups={
  stills:[
    ['小鲸斜面',1620,1074,3.23,shots.blueSmile],['小鲸侧面',1620,1074,54,shots.blueSide],
    ['俯视复拍',1068,876,0,shots.crown],['背后复拍',1024,1312,0,shots.following],
    ['Claude俯视',887,887,3.14,'claude-top'],['DS后脑',887,887,2.29,'ds-rear'],['DS俯视',887,887,2.29,'ds-top'],
    ['环湖',1586,992,0,'ride'],['迎风',1672,941,0,smile],
    ['车头',902,1566,0,course],['举碗',1194,670,0,lunch],
    ['Claude正面',887,887,3.14,'claude-front'],['Claude侧面',887,887,3.14,'claude-side'],
    ['左转三十',887,887,3.14,'claude-left30'],['左转六十',887,887,3.14,'claude-left60'],
    ['右转三十',887,887,3.14,'claude-right30'],['右转六十',887,887,3.14,'claude-right60'],
    ['DS斜侧',887,887,2.29,'ds-turn'],['DS正面',887,887,2.29,'ds-front'],['DS侧面',887,887,2.29,'ds-side'],
    ['肩腰正面',1192,1232,0,shoulders],
    ['肩腰侧面',1192,1232,0,silhouette],
    ['向左侧颜',1192,1232,0,profile],
    ['面颊',1192,1232,0,jaw],
    ['左侧定妆',887,887,3.14,'claude-left'],['右侧复拍',1704,1512,6.2,shots.sunny],
    ['对位侧颜',1192,1232,0,left],['对位脸颊',780,984,0,cheek]
  ],
  detail:[
    ['鬓发',2.29,shots.temple],['刘海',2.29,shots.bangs],['蓝发卷梢',2.29,shots.curls],
    ['铜发卷梢',0,shots.copperEnds],['铜发细丝',0,shots.copperWind],
    ['举碗近景',1.07,shots.blueEyes],['眉睫闭合',3.018,shots.blueEyes],
    ['举碗笑颜',2.29,shots.blueEyes],['小鲸迎风',0,shots.blueEyes],
    ['沿路晨雾',54,shots.mistPath],['穿行雾团',54,shots.mistBay],['雾中并行',54,'ride'],
    ['迎面穿雾',51,shots.mistFront],['追入雾湾',51,shots.mistBend],['驶出雾湾',60.29,shots.mistBend],
    ['驻足看雾',55.43,shots.mistBay],
    ['眼睛',0,eye],['眨眼',1.518,eye],['握把',0,grip],['藤篮',0,'basket'],
    ['米饭',0,dishes],['围裙',0,apron],['传动',.44,gears],['整车',4.56,'figure'],
    ['欢呼',0,'passenger'],['收手',1.295,'passenger'],['笑意',2.29,'passenger'],['闭眼',3.018,'passenger'],
    ['顺行',5.61,'front'],['望湖',7.86,'front'],['回正',9.25,'front'],['花丛',24.63,'front'],
    ['踏圈开始',0,'ride'],['前行',.241,'ride'],['下踏',.482,'ride'],['回转',.723,'ride'],
    ['微笑',0,'face'],['轻闭眼',1.518,'face'],['笑开',3.14,'face'],['放松',6.2,'face'],
    ['虹膜',3.14,shots.lashes],['飘带',0,shots.breezeSide],['风中发丝',4.28,shots.wave],['斜侧',0,shots.grace],
    ['白衫',0,shots.blouse],['袖口',0,shots.cuff],['领结',0,shots.brooch],['裙摆',.37,shots.dress],
    ['后褶',.18,shots.pleats],['前褶',.91,shots.knee],['裙边',.21,shots.stitch],['鲸尾',0,shots.whale],
    ['花岸',0,shots.vista],['东湾雾',54,shots.vista],['北岸雨',149,shots.vista],['西林雪',220,shots.vista],
    ['雨圈',149,shots.ripples],['倒影',149,shots.pools],['雪地',220,shots.pools],['雾中',54,shots.wide],
    ['俯看双人',0,shots.overhead],['斜后方',0,shots.quarter],['长发与后座',0,shots.airstream],
    ['绕后',8.98,shots.quarter],['侧后近景',8.98,shots.ribbons],['发梢起伏',1.19,shots.airstream],
    ['夏日',0,'wide'],['晨雾',54,'wide'],['金秋',108,'wide'],['秋雨',149,'wide'],['冬雪',220,'wide'],['春花',279,'wide'],
    ['夏入秋',81,'wide'],['秋入冬',177,'wide'],['冬入春',259,'wide'],['春入夏',331,'wide'],
    ['雨中拱廊',165,'wide'],['雨歇',169,'wide'],['山前',181,'wide'],['初霁',185,'wide'],
    ['枫叶',108,shots.pools],['樱花',279,shots.pools],['秋湖',108,'water'],['春湖',279,'water'],
    ['晴湖',0,'water'],['雾湖',54,'water'],['雨湖',149,'water'],['雪湖',220,'water'],
    ['初夏',4.,'ride'],['远山',115.,'ride'],['拱门',178.,'ride'],['码头',335.,'ride']
  ].map(([name,t,shot])=>[name,1600,1000,t,shot]),
  '4k':[
    ['01-双人环湖',0,'ride'],['02-举碗同行',0,sideBySide],['03-迎面车头',0,'front'],
    ['04-迎风正脸',0,smile],['05-大肥鱼DS娘',0,'passenger'],['06-睫毛与虹膜',0,eye],
    ['07-湖畔小镇',3,'town'],['08-粼粼湖水',1,'water'],['09-全湖',0,'lake'],
    ['10-书和雏菊',0,'basket'],['11-人车全貌',4.56,'figure'],['12-笑颜',3.14,'face'],
    ['13-湖边一瞥',7.86,'front'],['14-侧颜',0,lens('ride',[-.052,1.51,-2.943],[-.052,1.51,0],.402)],
    ['15-双人笑颜',24.62,'together'],['16-风和白帆',11.2,'breeze'],
    ['17-湖畔侧颜',3.14,'sunlight'],['18-发丝与飘带',0,'breezeSide'],['19-风中发丝',4.28,'wave'],
    ['20-白衫与领花',0,'shirt'],['21-雏菊与金线',.21,'hem'],['22-裙摆与花边',.37,'skirt'],
    ['23-东湾薄雾',54,'wide'],['24-北岸骤雨',149,'wide'],['25-西林初雪',220,'wide'],
    ['26-雨中倒影',149,'pools'],['27-白帆与朝云',3,'wide'],['28-向日葵',0,'grace'],
    ['29-卷发背面',0,'claude-back'],['30-枫林金秋',108,'wide'],['31-樱花临水',279,'wide'],
    ['32-冬日同行',220,'ride'],['33-夏日同行',0,'wide'],['34-双人斜后方',8.98,'quarter'],
    ['35-发梢与后座',0,'airstream'],['36-俯看双人',0,'overhead'],['37-樱花骑行',279,'ride'],
    ['38-秋日骑行',108,'ride'],['39-雨中骑行',149,'ride'],['40-林间薄雾',54,'ride'],
    ['41-拱廊秋雨',165,'wide'],['42-拱外雪山',181,'wide'],['43-雨点与涟漪',149,'ripples'],
    ['44-后座斜面',3.23,'blueSmile'],['45-后座侧面',54,'blueSide'],
    ['46-眼角和鬓发',2.29,'temple'],['47-刘海与眉睫',2.29,'bangs'],['48-蓝发卷梢',2.29,'curls'],
    ['49-大小姐发梢',0,'copperEnds'],['50-铜发细丝',0,'copperWind'],['51-举碗近景',1.07,'blueEyes'],
    ['52-穿过雾湾',54,'mistBay'],['53-沿路晨雾',54,'mistPath'],['54-迎面穿雾',51,'mistFront']
  ].map(([name,t,shot])=>[name,3840,2160,t,shot])
}

// The loading pictures come from the same live WebGL scene as the stills.
// Read the buffer during the draw call since the context does not preserve it.
async function posters(page) {
  for(const [name,width,height] of [['poster',1440,900],['portrait',430,900]]) {
    await page.setViewportSize({width,height})
    const data=await page.evaluate(async()=>{
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
      window.lakeRide.seek(0,'ride')
      return document.getElementById('scene').toDataURL('image/webp',.93)
    })
    if(!data.startsWith('data:image/webp;base64,'))throw Error('无法读取 WebP 首帧')
    const bytes=Buffer.from(data.split(',')[1],'base64')
    fs.writeFileSync(path.join(root,'assets',name+'.webp'),bytes)
    console.log(name,width,height,bytes.length)
  }
}

async function main() {
  const browser=await chromium.launch({headless:true,args:['--enable-webgl','--ignore-gpu-blocklist','--enable-gpu',
     ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try {
    const report=[]
    const page=await browser.newPage({viewport:{width:1586,height:992},deviceScaleFactor:1,offline:true})
    const errors=[]
    page.on('pageerror',err=>errors.push(String(err)))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    await page.goto(pathToFileURL(path.join(root,'湖光来信.html')).href+'?quality=high&autoplay=0'+(mode==='posters'?'':'&ui=0'),{timeout:120000})
    await page.waitForFunction(()=>window.lakeRide||document.querySelector('#status').dataset.state==='error',null,{timeout:120000})
    if(!await page.evaluate(()=>!!window.lakeRide))throw Error(await page.locator('#status').innerText())
    if(mode==='posters') {
      await posters(page)
      if(errors.length)throw Error(errors.join('\n'))
      return
    }
    for(const [group,list] of Object.entries(groups)) {
      if(mode!=='all' && group!==mode)continue
      for(const [name,width,height,time,shot] of list) {
        await page.setViewportSize({width,height})
        const result=await page.evaluate(async({time,shot})=>{
          const frame=()=>new Promise(requestAnimationFrame)
          await frame()
          await frame()
          window.lakeRide.seek(time,shot)
          await frame()
          await frame()
          const canvas=document.querySelector('canvas')
          const gl=canvas.getContext('webgl2')
          if(gl.isContextLost()||gl.getError()!==0||!document.querySelector('#poster').hidden)
            throw Error('WebGL 未正确输出')
          if(window.lakeRide.time!==time || window.lakeRide.playing)throw Error('动画未定格')
          return [gl.drawingBufferWidth,gl.drawingBufferHeight]
        },{time,shot})
        if(errors.length)throw Error(errors.join('\n'))
        if(group==='4k'&&(result[0]<width||result[1]<height))throw Error('画布采样低于 4K')
        const target=path.join(group==='4k'?large:output,name+'.png')
        await page.screenshot({path:target,timeout:45000})
        const bytes=fs.readFileSync(target)
        if(bytes.readUInt32BE(16)!==width || bytes.readUInt32BE(20)!==height)throw Error('尺寸不符合镜头 '+name)
        console.log(name,width,height,time,result)
        report.push({file:path.relative(root,target),time,shot,width,height,drawingBuffer:result})
      }
    }
    if(mode==='all')fs.writeFileSync(path.join(root,'对照','镜头.json'),JSON.stringify(report,null,2)+'\n')
  } finally {await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
