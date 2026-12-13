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

// Reconstruct the original vertex bytes before Three creates any attributes.
function stripDecoder(parser) {
  return {
    name: deltaExtension,
    loadBufferView(index) {
      const layout = parser.json.bufferViews[index].extensions?.[deltaExtension]
      if (!layout) return null
      return parser.getDependency('buffer', layout.buffer).then(async buffer => {
        const data = new Uint8Array(buffer, layout.byteOffset, layout.byteLength)
        const bytes = await MeshoptDecoder.decodeGltfBufferAsync(layout.count, layout.byteStride, data, layout.mode)
        restore(bytes, layout)
        return bytes.buffer
      })
    },
  }
}

export async function readScene() {
  const bytes = await sceneBytes()
  // The loader result also owns a parser cache and the entire compressed
  // binary body. Only the scene belongs to the running player.
  const {scene} = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).register(stripDecoder).parseAsync(bytes, '')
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

async function readParts(files) {
  const size = Number(source.dataset.bytes)
  const sizes = source.dataset.packed.split(' ').map(Number)
  if (!Number.isSafeInteger(size) || size <= 0 || sizes.length !== files.length ||
      sizes.some(n => !Number.isSafeInteger(n) || n <= 0)) throw new Error('缺少场景分片大小。')
  const scene = new Uint8Array(size)
  const span = Math.ceil(size / files.length)
  const total = sizes.reduce((a, b) => a + b)
  const status = document.getElementById('status')
  const controller = new AbortController()
  const worker = new Worker('shore.js')
  let received = 0, percent = -1, done = 0
  const assembled = new Promise((resolve, reject) => {
    worker.onerror = () => reject(new Error('无法启动场景解码器，请检查 shore.js。'))
    worker.onmessage = ({data}) => {
      if (data.error) return reject(new Error(data.error))
      scene.set(data.bytes, data.offset)
      if (++done === files.length) resolve()
    }
  })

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
    const offset = span * index
    worker.postMessage({input, offset, size: Math.min(span, size - offset)}, [input.buffer])
  }

  try {
    await Promise.all([assembled, ...files.map(part)])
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
