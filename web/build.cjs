const fs = require('node:fs')
const path = require('node:path')
const { constants, deflateSync, zstdCompressSync, zstdDecompressSync } = require('node:zlib')
const esbuild = require('esbuild')

const root = path.dirname(__dirname)
const output = path.join(root, 'gallery')
const input = name => fs.readFileSync(path.join(root, 'assets', name))
const page = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')
const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8')
// Pages serves the same compressed scene in parts. A clone can rebuild the
// player without Blender. Only --scene replaces the published geometry.
const website = path.join(root, 'docs', 'ride')
const chunks = ['shore-1.bin', 'shore-2.bin', 'shore-3.bin', 'shore-4.bin']

async function sceneData() {
  if (!process.argv.includes('--scene')) {
    return Buffer.concat(chunks.map(name => zstdDecompressSync(fs.readFileSync(path.join(website, name)))))
  }
  const scene = input('scene.glb')
  if (scene.length < 20 || scene.toString('ascii', 0, 4) !== 'glTF' ||
      scene.readUInt32LE(4) !== 2 || scene.readUInt32LE(8) !== scene.length) {
    throw new Error('assets/scene.glb 必须是完整的 glTF 2.0 二进制模型')
  }
  const data = await pack(scene)
  const span = Math.ceil(data.length / chunks.length)
  chunks.forEach((name, index) => {
    const buffer = zstdCompressSync(data.subarray(span * index, span * (index + 1)), {
      params: { [constants.ZSTD_c_compressionLevel]: 22 }
    })
    if (buffer.length > 48 * 1024 ** 2) throw new Error('模型增大，请增加场景分段数量')
    fs.writeFileSync(path.join(website, name), buffer)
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
const track = fs.readFileSync(path.join(website, 'lake.m4a'))
const pack = require('./pack.cjs')
const bundle = path.join(output, 'viewer.js')
const three = path.dirname(require.resolve('three'))
const optimizer = path.dirname(require.resolve('meshoptimizer/decoder'))
const license = [path.join(three, '..', 'LICENSE'),path.join(optimizer,'LICENSE.md')]
  .map(file=>fs.readFileSync(file,'utf8')).join('\n')

async function build() {
  fs.mkdirSync(website, { recursive: true })
  const data = await sceneData()
  const compressed = deflateSync(data, { level: 9 })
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

  const decoder = path.resolve(path.dirname(require.resolve('zstddec')), '..', 'LICENSE')
  esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'shore.js')],
    bundle: true, minify: true, target: 'es2022', charset: 'utf8',
    banner: { js: '/*!\n' + license + '\n' + fs.readFileSync(decoder, 'utf8') + '\n*/' },
    outfile: path.join(website, 'shore.js'),
  })
  const js = fs.readFileSync(bundle, 'utf8')
  const dataUrl = bytes => 'data:image/webp;base64,' + bytes.toString('base64')
  let offline = page
  for (const [marker, value] of [
    ['<link rel="stylesheet" href="styles.css">', '<style>' + css + '</style>'],
    ['<script src="viewer.js"></script>', '<script>' + js + '</script>'],
    ['data-track="lake.m4a"', 'data-track="data:audio/mp4;base64,' + track.toString('base64') + '"'],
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
  fs.writeFileSync(path.join(output, 'lake.m4a'), track)
  fs.writeFileSync(path.join(output, 'lake.bin'), compressed)
  fs.writeFileSync(path.join(output, 'index.html'), page)
  fs.writeFileSync(path.join(root, '湖光来信.html'), offline)
  for (const name of ['viewer.js', 'styles.css', 'alps.webp', 'poster.webp', 'portrait.webp']) {
    fs.copyFileSync(path.join(output, name), path.join(website, name))
  }
  const span = Math.ceil(data.length / chunks.length)
  const lengths = chunks.map((_,i)=>Math.min(span, data.length - i*span))
  function playerPage(names, layout, card=false) {
    const sizes = names.map(name => fs.statSync(path.join(website, name)).size)
    const files = names.map(name=>card ? name+'?v=5' : name)
    const preload = files.map((name,i) => '<link rel="preload" as="fetch" crossorigin href="' + name + '"' +
      (card && !i ? ' fetchpriority="high"' : '') + '>')
    if(card)preload.unshift('<link rel="preload" as="script" href="viewer.js?v=6">')
    return page.replace('data-src="lake.bin"',
      `data-src="${files.join(' ')}" data-lengths="${layout.join(' ')}" data-packed="${sizes.join(' ')}"`)
      .replace('</head>', '  ' + preload.join('\n  ') + '\n</head>')
      .replace('data-track="lake.m4a"', 'data-track="lake.m4a?v=6"')
      .replace('src="viewer.js"', 'src="viewer.js?v=6"')
      .replace('href="styles.css"', 'href="styles.css?v=6"')
  }
  const standalone = html => html
    .replace('<h1>', '<h1><a class="home" href="../" aria-label="返回湖光来信首页">')
    .replace('</h1>', '</a></h1>')
  // Keep the unmodified geometry available for close inspection.
  const publicPage = playerPage(chunks,lengths)
  fs.writeFileSync(path.join(website, 'master.html'), standalone(publicPage))

  const names = require('./card/streams.js').cardFiles.map(id=>id+'.bin')
  if(process.argv.includes('--scene') || process.argv.includes('--card')) {
    const parts = await require('./card-scene.cjs')(data)
    for(const [i,part] of parts.entries()) {
      const file = zstdCompressSync(part, {params: { [constants.ZSTD_c_compressionLevel]: 22 }})
      fs.writeFileSync(path.join(website,names[i]),file)
      console.log(names[i], file.length)
    }
  }
  const layout = names.map(name=>zstdDecompressSync(fs.readFileSync(path.join(website,name))).length)
  // Share the same streams and mountain texture with the home page.
  const compact = playerPage(names, layout, true)
    .replace('id="scene-data"', 'id="scene-data" data-card')
    .replace('</picture>', '</picture><picture hidden>' +
      '<source type="image/avif" srcset="alps.avif"><img id="alps" src="alps.webp" alt=""></picture>')
  fs.writeFileSync(path.join(website, 'index.html'), standalone(compact))
  // The parent has already painted its own cover.
  const card = compact.replace(/<picture>[\s\S]*?<\/picture>/, '<img id="poster" alt="">')
  fs.writeFileSync(path.join(website, 'card.html'), card)
  // Reuse the lake's scene and decoder in the turntable. Only this page
  // bundles the comparison models, eye study and PNG export controls.
  const studio = path.join(__dirname, 'portrait')
  await esbuild.build({
    entryPoints: [path.join(studio, 'app.js')],
    outfile: path.join(website, 'portrait.js'),
    bundle: true, minify: true, target: 'es2022', charset: 'utf8',
    legalComments: 'inline', banner: { js: '/*!\n' + license + '\n*/' },
  })
  const [sceneTag] = publicPage.match(/<script id="scene-data"[^>]*><\/script>/)
  const portrait = fs.readFileSync(path.join(studio, 'page.html'), 'utf8')
    .replace('@@css', () => fs.readFileSync(path.join(studio, 'dress.css'), 'utf8'))
    .replace('@@scene', () => sceneTag)
  fs.writeFileSync(path.join(website, 'portrait.html'), portrait)
  console.log('已生成骑行页、角色定妆页、gallery 和离线版湖光来信.html')
}

build()
