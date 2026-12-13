// Render directly from the compressed website assets in a local offline tab.
// node proof/six.cjs [shell|form|hair|flow]   (no argument captures all)
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const web=path.join(__dirname,'../web')
const {chromium}=require(require.resolve('playwright-core',{paths:[web]}))
const {buildSync}=require(require.resolve('esbuild',{paths:[web]}))
const root=path.dirname(web)
const out=path.join(root,'对照','六向')
const reports=path.join(root,'验收')
const cache=path.join(root,'cache')
const types=['shell','form','hair','flow']
const angles=['front','side-left','side-right','back','top','bottom']
const modeArg=process.argv[2]
if(modeArg&&!types.includes(modeArg))throw Error('未知核对组 '+modeArg)

function entry(){
  const bundle=buildSync({
    entryPoints:[path.join(__dirname,'six.js')],format:'iife',platform:'browser',target:'es2022',
    nodePaths:[path.join(web,'node_modules'),...(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean)],
    bundle:true,write:false,minify:true
  }).outputFiles[0].text
  const data=file=>fs.readFileSync(path.join(root,'gallery',file)).toString('base64')
  const html=path.join(cache,'ortho-run.html')
  fs.mkdirSync(cache,{recursive:true})
  fs.writeFileSync(html,'<!doctype html><meta charset="utf-8"><script id="scene-data" type="application/octet-stream" data-sky="data:image/webp;base64,'+data('alps.webp')+'">'+data('lake.bin')+'</script><script>'+bundle+'</script>')
  return pathToFileURL(html).href
}
async function capture(browser){
  const page=await browser.newPage({offline:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.goto(entry(),{timeout:120000})
  await page.waitForFunction(()=>window.bootError||window.captureAxis,undefined,{timeout:150000})
  if(errors.length)throw Error(errors.join('\n'))
  fs.mkdirSync(reports,{recursive:true})
  for(const actor of ['claude','ds']){
    for(const mode of modeArg?[modeArg]:types){
      const size=mode==='flow'?2304:1792
      const dir=actor+'-'+mode
      const folder=path.join(out,dir)
      fs.mkdirSync(folder,{recursive:true})
      const cameras={}
      let head
      for(const angle of angles){
        const {png,seconds,stats,camera,geometry}=await page.evaluate(p=>window.captureAxis(p),{actor,mode,angle,size})
        if(errors.length)throw Error(errors.join('\n'))
        const bytes=Buffer.from(png.split(',')[1],'base64')
        if(bytes.length<10000 || bytes.readUInt32BE(16)!==size || bytes.readUInt32BE(20)!==size)throw Error(dir+' '+angle+' 正交实拍异常')
        if(head&&JSON.stringify(head.stats)!==JSON.stringify(stats))throw Error('头部中心发生漂移')
        head={actor,mode,seconds,stats}
        if(geometry)fs.writeFileSync(path.join(cache,actor+'-head.f32'),Buffer.from(geometry,'base64'))
        cameras[angle]=camera
        fs.writeFileSync(path.join(folder,angle+'.png'),bytes)
      }
      fs.writeFileSync(path.join(reports,dir+'.json'),JSON.stringify({...head,cameras},null,2)+'\n')
      const {width,depth,height}=head.stats
      console.log(dir,angles.length,'orthographic views',size,'px',cameras.front.span,'mm',width,depth,height)
    }
  }
  await page.close()
}
async function main(){
  const browser=await chromium.launch({headless:true,args:['--enable-webgl','--ignore-gpu-blocklist','--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{await capture(browser)}finally{await browser.close()}
}
main().catch(error=>{console.error(error);process.exitCode=1})
