const film = document.querySelector('video')
const tip = document.querySelector('[role="status"]')
const message = tip.textContent
const choices = Array.from(document.querySelectorAll('[data-version]'))
const versions = {
  'one-take': { stem: 'one-take', name:'一镜四季', length:'30 秒', poster:'one-take' },
  film: { stem: 'lake-letters', name:'致湖对岸的你', length:'64 秒', poster:'poster' }
}
let current, request = 0
const captions = film.querySelector('track')
// On a narrow screen the native controls can push captions over the eyes.
const narrow = matchMedia('(max-width:520px)')
function placeCaptions() {
  const cues = captions.track.cues
  if (!cues) return
  for (const cue of cues) {
    cue.snapToLines = !narrow.matches
    cue.line = narrow.matches ? 6 : 'auto'
  }
}
captions.addEventListener('load', placeCaptions)
film.textTracks.addEventListener('change', placeCaptions)
narrow.addEventListener('change', placeCaptions)

// Ask about 60 fps before selecting a stream. No media URLs are attached
// until the visitor opens the film.
const video = {
  contentType: 'video/mp4; codecs="av01.0.09M.10"',
  width: 1920, height: 1080, bitrate: 8000000, framerate: 60
}
const audio = { contentType: 'audio/mp4; codecs="mp4a.40.2"', channels: '2', bitrate: 192000, samplerate: 48000 }
const canUseAV1 = navigator.mediaCapabilities && film.canPlayType(video.contentType)
  ? navigator.mediaCapabilities.decodingInfo({ type: 'file', video, audio })
    .then(info => info.supported && info.smooth, () => false)
  : Promise.resolve(false)

function movieAsset(path) {
  return current === 'one-take' && location.protocol !== 'file:' ? path + '?v=2' : path
}
function playFilm(url) {
  film.src = movieAsset(url)
  film.play().catch(error => {
    if (error.name === 'NotAllowedError') tip.textContent = '点播放，听她喊鲸鲸。'
    else if (error.name !== 'AbortError' && !film.error) tip.textContent = '影片未能播放，请重新打开。'
  })
}
film.onerror = () => {
  if (new URL(film.src).pathname.endsWith('.av1.mp4')) playFilm('film/' + versions[current].stem + '.mp4')
  else tip.textContent = '影片未能载入，请重新打开。'
}
film.onplaying = () => { tip.textContent = message }
function project() {
  const key = location.hash === '#film' ? 'film' : 'one-take'
  if (key === current) return
  const id = ++request
  current = key
  const version = versions[key]
  const { stem, name, length, poster } = version
  const src = 'film/' + stem
  film.pause()
  tip.textContent = message
  document.querySelector('h1').textContent = name
  for (const button of choices) button.setAttribute('aria-current', String(button.dataset.version === key))
  film.poster = movieAsset('film/' + poster + '.webp')
  film.setAttribute('aria-label', '湖光来信 · ' + name + '，时长 ' + length)
  if (location.protocol !== 'file:') captions.src = src + '.zh.vtt'
  canUseAV1.then(compact => {
    if (id === request) playFilm(src + (compact ? '.av1.mp4' : '.mp4'))
  })
}
addEventListener('hashchange',project)
project()
