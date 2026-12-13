const source = document.getElementById('scene-data')
export const skyUrl = source.dataset.sky

function inlineBytes(text) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(text)
  const binary = atob(text)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < bytes.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

export async function readScene() {
  let compressed
  if (source.hasAttribute('data-src')) {
    if(location.protocol==='file:') throw new Error('请双击上一级的「湖光来信.html」，或将 gallery 文件夹放到静态网站中访问。')
    const files = source.dataset.src.split(' ')
    if (files.length === 1) {
      compressed = (await download(files[0])).body
    } else {
      const status = document.getElementById('status')
      let done = 0
      const parts = await Promise.all(files.map(async file => {
        const part = await (await download(file)).blob()
        done++
        if (status.dataset.state !== 'error') {
          status.textContent = done === files.length ? '正在展开三维场景…' : `载入湖岸　${done} / ${files.length}`
        }
        return part
      }))
      compressed = new Blob(parts).stream()
    }
  } else {
    compressed = new Blob([inlineBytes(source.textContent)]).stream()
  }
  if(!window.DecompressionStream) throw new Error('浏览器不支持场景解压，请使用新版浏览器。')
  const stream = compressed.pipeThrough(new DecompressionStream('deflate'))
  return new Response(stream).arrayBuffer()
}

async function download(file) {
  const response = await fetch(file, { mode: 'same-origin' })
  if (response.ok) return response
  const { status } = response
  if (status === 404) throw new Error(`未找到场景文件 ${file}（HTTP 404）。请确认已上传完整的场景目录后重试。`)
  const advice = status === 401 || status === 403
    ? '请检查文件访问权限后重试。'
    : '请检查静态网站服务和文件路径后重试。'
  throw new Error(`无法加载场景文件 ${file}（HTTP ${status}）。${advice}`)
}
