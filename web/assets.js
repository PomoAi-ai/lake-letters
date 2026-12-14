import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'meshoptimizer/decoder'
import { deltaExtension, restore } from './strips.js'

const source = document.getElementById('scene-data')
export const skyUrl = source.dataset.sky

function inlineBytes(text) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(text)
  const binary = atob(text)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < bytes.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

// Start the two independent grooms while meshopt is unpacking the lake.
// A local single-file copy uses the identical numeric path in hair.js.
const decoderURL = 'shore.js?v=5'
async function prepareHair(curves, long, high) {
  const worker = new Worker(decoderURL)
  try {
    return await new Promise((resolve, reject) => {
      worker.onmessage = ({data}) => data.error ? reject(new Error(data.error)) : resolve(data)
      worker.onerror = event => reject(new Error('无法生成发丝。' + event.message))
      worker.postMessage({guides:curves.filter(([tail])=>Boolean(tail)===long), long, high})
    })
  } finally {
    worker.terminate()
  }
}

// Read the compressed views in place. Giving the entire GLB to GLTFLoader
// would copy its binary chunk before allocating the decoded attributes.
export async function readScene(highQuality) {
  if (source.hasAttribute('data-card')) return readCard(highQuality)
  const buffer = await sceneBytes()
  const header = new DataView(buffer)
  const length = header.getUint32(12, true)
  const body = 28 + length
  if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(4, true) !== 2 ||
      header.getUint32(8, true) !== buffer.byteLength ||
      header.getUint32(16, true) !== 0x4e4f534a || header.getUint32(body-4, true) !== 0x004e4942 ||
      header.getUint32(body-8, true) !== buffer.byteLength-body) throw Error('场景 GLB 分块不完整。')
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, length)))
  const loader = new GLTFLoader()
  for (const name of ['KHR_meshopt_compression', deltaExtension]) {
    loader.register(() => ({
      name,
      loadBufferView(index) {
        const layout = json.bufferViews[index].extensions[name]
        if (!layout) return null
        const data = new Uint8Array(buffer, body + layout.byteOffset, layout.byteLength)
        return MeshoptDecoder.decodeGltfBufferAsync(layout.count, layout.byteStride, data, layout.mode)
          .then(bytes => {
            if (name === deltaExtension) restore(bytes, layout)
            return bytes.buffer
          })
      }
    }))
  }
  const jobs = [loader.parseAsync(json, '')]
  if (source.dataset.lengths) {
    const curves = json.scenes[json.scene].extras.groom
    if (!curves.length) throw Error('模型缺少发丝导向曲线。')
    for (const long of [false,true]) jobs.push(prepareHair(curves, long, highQuality))
  }
  const [{scene}, ...silk] = await Promise.all(jobs)
  if (silk.length) scene.userData.silk = silk
  return scene
}

async function sceneBytes() {
  let compressed
  if (source.hasAttribute('data-src')) {
    if(location.protocol==='file:') throw new Error('请双击上一级的「湖光来信.html」，或将 gallery 文件夹放到静态网站中访问。')
    const files = source.dataset.src.split(' ')
    if (files.length > 1) return readParts(files)
    compressed = (await download(files[0])).body
  } else {
    const bytes = inlineBytes(source.textContent)
    source.textContent = ''
    compressed = new ReadableStream({
      start(controller) {
        controller.enqueue(bytes)
        controller.close()
      }
    })
  }
  if(!window.DecompressionStream) throw new Error('浏览器不支持场景解压，请使用新版浏览器。')
  const stream = compressed.pipeThrough(new DecompressionStream('deflate'))
  return new Response(stream).arrayBuffer()
}

// Give GLTFLoader the original typed views directly. There is no contiguous
// multi-hundred-megabyte binary copy or second parse on the main thread.
async function readCard(highQuality) {
  const files=source.dataset.src.split(' ')
  const {lengths,part,controller}=downloads(files)
  const views=[]
  let doc, silk
  const workers=files.map(()=>new Worker(decoderURL))
  try {
    await Promise.all(files.map(async (file,index)=>{
      const worker=workers[index]
      const decoded=new Promise((resolve,reject)=>{
        worker.onerror=event=>reject(new Error('三维解码器无法启动。'+event.message))
        worker.onmessage=({data})=>data.error ? reject(new Error(data.error)) : resolve(data)
      })
      const [{doc:header,views:buffers}]=await Promise.all([decoded,part(file,index).then(input=>{
        worker.postMessage({input,size:lengths[index],card:true},[input.buffer])
      })])
      worker.terminate()
      for(const [id,buffer] of buffers) views[id]=buffer
      if(header) {
        doc=header
        const {groom}=doc.scenes[doc.scene].extras
        silk=await Promise.all([false,true].map(long=>prepareHair(groom,long,highQuality)))
      }
    }))
  } finally {
    controller.abort()
    for(const worker of workers) worker.terminate()
  }
  if(!doc || !doc.bufferViews.every((view,i)=>view.byteLength===views[i]?.byteLength))
    throw Error('未能还原完整的湖岸模型。')
  const loader=new GLTFLoader()
  loader.register(()=>({name:'LAKE_card',loadBufferView:id=>Promise.resolve(views[id])}))
  const {scene}=await loader.parseAsync(doc,'')
  scene.userData.silk=silk
  return scene
}

function downloads(files) {
  const sizes = source.dataset.packed.split(' ').map(Number)
  const lengths = source.dataset.lengths.split(' ').map(Number)
  if ([sizes,lengths].some(list => list.length !== files.length ||
      list.some(n => !Number.isSafeInteger(n) || n <= 0))) throw new Error('缺少场景分片大小。')
  const total = sizes.reduce((a, b) => a + b)
  const status = document.getElementById('status')
  const controller = new AbortController()
  let received = 0, percent = -1
  async function part(file, index) {
    const response = await download(file, controller.signal)
    const input = new Uint8Array(sizes[index])
    const reader = response.body.getReader()
    let used = 0
    while (true) {
      const {value, done} = await reader.read()
      if (done) break
      if (used + value.length > input.length) throw new Error('场景分片大小不符 ' + file)
      input.set(value, used)
      used += value.length
      received += value.length
      const progress = Math.floor(received * 100 / total)
      if (progress !== percent && !status.dataset.state) {
        percent = progress
        status.textContent = percent < 100 ? '载入湖岸　' + percent + '%' : '正在展开三维场景…'
      }
    }
    if (used !== input.length) throw new Error('场景分片不完整 ' + file)
    return input
  }
  return {lengths,part,controller}
}

async function readParts(files) {
  const {lengths,part,controller}=downloads(files)
  const scene = new Uint8Array(lengths.reduce((sum,n)=>sum+n,0))
  let done = 0
  const worker = new Worker(decoderURL)
  const assembled = new Promise((resolve, reject) => {
    worker.onerror = () => reject(new Error('无法启动场景解码器，请检查 shore.js。'))
    worker.onmessage = ({data}) => {
      if (data.error) return reject(new Error(data.error))
      scene.set(data.bytes, data.offset)
      if (++done === files.length) resolve()
    }
  })

  async function expand(file,index) {
    const input=await part(file,index)
    const offset = lengths.slice(0,index).reduce((sum,n)=>sum+n,0)
    worker.postMessage({input, offset, size:lengths[index]}, [input.buffer])
  }

  try {
    await Promise.all([assembled, ...files.map(expand)])
    return scene.buffer
  } finally {
    controller.abort()
    worker.terminate()
  }
}

async function download(file, signal) {
  const response = await fetch(file, { signal })
  if (response.ok) return response
  const { status } = response
  if (status === 404) throw new Error(`未找到场景文件 ${file}（HTTP 404）。请确认已上传完整的场景目录后重试。`)
  const advice = status === 401 || status === 403
    ? '请检查文件访问权限后重试。'
    : '请检查静态网站服务和文件路径后重试。'
  throw new Error(`无法加载场景文件 ${file}（HTTP ${status}）。${advice}`)
}
