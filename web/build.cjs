const fs = require('node:fs')
const path = require('node:path')
const { deflateSync } = require('node:zlib')
const esbuild = require('esbuild')

const root = path.dirname(__dirname)
const output = path.join(root, 'gallery')
const input = name => fs.readFileSync(path.join(root, 'assets', name))
const page = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')
const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8')
// Pages serves the same compressed scene in parts. A clone can rebuild the
// player without Blender. Only --scene replaces the published geometry.
const website = path.join(root, 'docs', 'ride')
const chunks = ['lake-1.bin', 'lake-2.bin', 'lake-3.bin', 'lake-4.bin']

async function sceneData() {
  if (!process.argv.includes('--scene')) {
    return Buffer.concat(chunks.map(name => fs.readFileSync(path.join(website, name))))
  }
  const scene = input('scene.glb')
  if (scene.length < 20 || scene.toString('ascii', 0, 4) !== 'glTF' ||
      scene.readUInt32LE(4) !== 2 || scene.readUInt32LE(8) !== scene.length) {
    throw new Error('assets/scene.glb 必须是完整的 glTF 2.0 二进制模型')
  }
  const data = deflateSync(await pack(scene), { level: 9 })
  const span = Math.ceil(data.length / chunks.length)
  if (span > 48 * 1024 ** 2) throw new Error('模型增大，请增加场景分段数量')
  chunks.forEach((name, index) => {
    fs.writeFileSync(path.join(website, name), data.subarray(span * index, span * (index + 1)))
  })
  return data
}

function webp(name) {
  const bytes = input(name)
  if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP') {
    throw new Error(name + ' 需要使用 WebP 格式')
  }
  return bytes
}

const sky = webp('alps.webp')
const poster = webp('poster.webp')
const mobile = webp('portrait.webp')
const pack = require('./pack.cjs')
const bundle = path.join(output, 'viewer.js')
const three = path.dirname(require.resolve('three'))
const optimizer = path.dirname(require.resolve('meshoptimizer/decoder'))
const license = [path.join(three, '..', 'LICENSE'),path.join(optimizer,'LICENSE.md')]
  .map(file=>fs.readFileSync(file,'utf8')).join('\n')

async function build() {
  fs.mkdirSync(website, { recursive: true })
  const compressed = await sceneData()
  fs.mkdirSync(output, { recursive: true })
  esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'viewer.js')],
    nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(path.delimiter) : [],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2022',
    charset: 'utf8',
    legalComments: 'inline',
    banner: { js: '/*!\n' + license + '\n*/' },
    minify: true,
    write: true,
    outfile: bundle,
  })

  const js = fs.readFileSync(bundle, 'utf8')
  const dataUrl = bytes => 'data:image/webp;base64,' + bytes.toString('base64')
  let offline = page
  for (const [marker, value] of [
    ['<link rel="stylesheet" href="styles.css">', '<style>' + css + '</style>'],
    ['<script src="viewer.js"></script>', '<script>' + js + '</script>'],
    ['srcset="portrait.webp"', 'srcset="' + dataUrl(mobile) + '"'],
    ['src="poster.webp"', 'src="' + dataUrl(poster) + '"'],
    ['data-sky="alps.webp"', 'data-sky="' + dataUrl(sky) + '"'],
    [' data-src="lake.bin">', '>' + compressed.toString('base64')],
  ]) {
    if (!offline.includes(marker)) throw new Error('找不到内联位置 ' + marker)
    offline = offline.replace(marker, () => value)
  }
  fs.writeFileSync(path.join(output, 'styles.css'), css)
  fs.writeFileSync(path.join(output, 'alps.webp'), sky)
  fs.writeFileSync(path.join(output, 'poster.webp'), poster)
  fs.writeFileSync(path.join(output, 'portrait.webp'), mobile)
  fs.writeFileSync(path.join(output, 'lake.bin'), compressed)
  fs.writeFileSync(path.join(output, 'index.html'), page)
  fs.writeFileSync(path.join(root, '湖光来信.html'), offline)
  for (const name of ['viewer.js', 'styles.css', 'alps.webp', 'poster.webp', 'portrait.webp']) {
    fs.copyFileSync(path.join(output, name), path.join(website, name))
  }
  const publicPage = page.replace('data-src="lake.bin"', `data-src="${chunks.join(' ')}"`)
    .replace('<h1>', '<h1><a class="home" href="../" aria-label="返回湖光来信首页">')
    .replace('</h1>', '</a></h1>')
  fs.writeFileSync(path.join(website, 'index.html'), publicPage)
  console.log('已生成 docs/ride、gallery 和离线版湖光来信.html')
}

build()
