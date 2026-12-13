// Bundle a single authoring command against exactly the libraries used by the website.
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const {buildSync} = require('esbuild')
const root=path.dirname(__dirname)
const [task]=process.argv.splice(2,1)
const tools=['animate','motion','clearance','gaze','coast','angles']
if(!tools.includes(task) || !process.argv[2] || (['animate','motion'].includes(task) && !process.argv[3])) {
  throw new Error('用法  node web/tool.cjs <'+tools.join('|')+'> assets/scene.glb [models/Circuit.glb]')
}
const outfile=path.join(root,'cache','tasks',task+'.mjs')
buildSync({
  entryPoints:[path.join(root,task==='animate'?'web':'proof',task+'.js')],
  nodePaths:[path.join(__dirname,'node_modules'),...(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean)],
  platform:'node',bundle:true,format:'esm',outfile
})
import(pathToFileURL(outfile))
