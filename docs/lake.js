// Use the bundled file for an offline copy and the adjacent Pages site online.
function rideUrl(query) {
  return (location.protocol === 'file:' ? '../湖光来信.html' : 'ride/index.html') + query
}
for (const link of document.querySelectorAll('a[data-ride]')) {
  link.href = rideUrl(link.search)
}

const byId = id => document.getElementById(id)
const cover = byId('cover')
if (cover) {
  const seasons = document.querySelectorAll('[data-season]')
  for (const button of seasons) {
    button.addEventListener('click', () => {
      const {season, place, time, alt} = button.dataset
      for (const b of seasons) b.setAttribute('aria-pressed', String(b === button))
      const stem = 'images/cover-' + season
      byId('season-source').srcset = [640, 896, 1280, 1800].map(width =>
        stem + '-' + width + '.avif ' + width + 'w').join(', ')
      cover.src = stem + '.webp'
      cover.alt = alt
      const label = button.querySelector('span').textContent + ' · ' + place
      byId('caption').textContent = label
      byId('moment').textContent = time
      byId('season-photo').href = cover.src
      byId('season-photo').dataset.picture = label
      byId('depart').href = rideUrl('?region=' + season)
    })
  }
}

const viewer = byId('lightbox')
const large = byId('large')
for (const picture of document.querySelectorAll('[data-picture]')) {
  picture.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    large.src = picture.href
    large.alt = picture.querySelector('img').alt
    byId('legend').textContent = picture.dataset.picture
    byId('original').href = picture.href
    viewer.showModal()
  })
}
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close()
})
viewer.addEventListener('close', () => large.removeAttribute('src'))


// Keep the film off the network until a visitor opens it.
const cinema = byId('cinema')
if (cinema) {
  const watch = byId('watch')
  const film = cinema.querySelector('video')
  const tip = cinema.querySelector('[role="status"]')
  const message = tip.textContent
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

  const whale = byId('whale')
  const call = new Audio()
  let take = 0
  whale.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    call.src = 'film/whale-' + (take + 1) + '.mp3'
    call.play().then(() => {
      take = (take + 1) % 3
    }).catch(error => {
      if (error.name !== 'AbortError') whale.title = '未能播放，请点击重试'
    })
  })
  call.onplaying = () => {
    whale.classList.add('speaking')
    whale.title = '再听一次，换一种语气'
  }
  call.onpause = call.onerror = () => whale.classList.remove('speaking')
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) call.pause()
  })
  // Ask about 60 fps before selecting a stream. No media URLs are attached
  // until the visitor opens the film.
  const compact = watch.dataset.compact
  const video = {
    contentType: 'video/mp4; codecs="av01.0.09M.10"',
    width: 1920, height: 1080, bitrate: 8000000, framerate: 60
  }
  const audio = { contentType: 'audio/mp4; codecs="mp4a.40.2"', channels: '2', bitrate: 192000, samplerate: 48000 }
  const preferred = navigator.mediaCapabilities && film.canPlayType(video.contentType)
    ? navigator.mediaCapabilities.decodingInfo({ type: 'file', video, audio })
      .then(info => info.supported && info.smooth ? compact : watch.href, () => watch.href)
    : Promise.resolve(watch.href)

  function playFilm(url) {
    if (!cinema.open) return
    film.src = url
    film.play().catch(error => {
      if (error.name === 'NotAllowedError') tip.textContent = '点播放，听她喊鲸鲸。'
      else if (error.name !== 'AbortError' && !film.error) tip.textContent = '影片未能播放，请重新打开。'
    })
  }
  film.onerror = () => {
    if (!cinema.open) return
    if (film.getAttribute('src') === compact) playFilm(watch.href)
    else tip.textContent = '影片未能载入，请重新打开。'
  }
  film.onplaying = () => { tip.textContent = message }
  function project() {
    call.pause()
    tip.textContent = message
    film.poster = 'film/poster.webp'
    if (location.protocol !== 'file:') captions.src = captions.dataset.src
    cinema.showModal()
    preferred.then(playFilm)
  }
  watch.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    project()
  })
  cinema.addEventListener('click', event => {
    if (event.target === cinema) cinema.close()
  })
  cinema.addEventListener('close', () => {
    film.pause()
    film.removeAttribute('src')
    film.load()
    if (location.hash === '#film') history.replaceState(null, '', location.href.split('#')[0])
  })
  function followFilmLink() {
    if (location.hash === '#film') {
      if (!cinema.open) project()
    } else if (cinema.open) cinema.close()
  }
  addEventListener('hashchange', followFilmLink)
  followFilmLink()
}

// Index the author's messages only. Captions and editorial notes stay separate.
const field = byId('find')
if (field) {
  const articles = Array.from(document.querySelectorAll('.round'))
  const chapters = Array.from(document.querySelectorAll('.chapters a'))
  const summaries = articles.map(article => article.querySelector('details'))
  const lines = Array.from(document.querySelectorAll('.messages li'))
  const fullCount = byId('hits').textContent
  const jump = byId('jump')
  const reset = byId('reset')
  const toggle = byId('toggle')
  jump.hidden = field.parentElement.hidden = toggle.hidden = false
  const initials = articles.map(article => article.querySelector('header').textContent.trim().replace(/\s+/g,' '))
  for (const [i,article] of articles.entries()) jump.add(new Option(initials[i],article.id))

  function updateLocation() {
    const list = articles.filter(entry => !entry.hidden)
    const y = matchMedia('(max-width:920px)').matches ? 160 : 80
    const here = list.filter(entry => entry.getBoundingClientRect().top <= y).at(-1) || list[0]
    const pos = articles.indexOf(here) + 1
    for (const item of chapters) {
      if (pos >= +item.dataset.start && pos <= +item.dataset.end) item.setAttribute('aria-current','location')
      else item.removeAttribute('aria-current')
    }
  }
  function filter() {
    const query = field.value.trim().toLowerCase()
    let total = 0
    for (const line of lines) {
      const text = line.querySelector('.words')
      const content = text ? text.textContent : ''
      const at = content.toLowerCase().indexOf(query)
      line.hidden = at < 0
      if (!line.hidden) total++
      if (!text || text.querySelector('a')) continue
      if (query && at >= 0) {
        const hit = document.createElement('mark')
        hit.textContent = content.slice(at,at+query.length)
        text.replaceChildren(content.slice(0,at),hit,content.slice(at+query.length))
      } else if (text.querySelector('mark')) text.textContent = content
    }
    for (const [i,article] of articles.entries()) {
      article.hidden = !article.querySelector('li:not([hidden])')
      jump.options[i+1].disabled = article.hidden
    }
    for (const item of chapters) {
      const first = articles.slice(+item.dataset.start-1,+item.dataset.end).find(article => !article.hidden)
      item.hidden = !first
      if (first) item.setAttribute('href','#'+first.id)
    }
    jump.disabled = !total
    byId('empty').hidden = !!total
    reset.hidden = !query
    toggle.hidden = !total
    const count = articles.filter(article => !article.hidden).length
    byId('hits').textContent = query ? count+' 轮 · 匹配 '+total+' 条' : fullCount
    updateLocation()
  }
  function search() {
    filter()
    if (location.hash.startsWith('#round-')) history.replaceState(null,'','#dialogue')
    byId('dialogue').scrollIntoView()
  }
  function clear() {
    field.value = ''
    search()
    field.focus({preventScroll:true})
  }
  field.addEventListener('input', event => {if (!event.isComposing) search()})
  field.addEventListener('compositionend',search)
  field.addEventListener('keydown', event => {if (event.key === 'Escape') clear()})
  reset.onclick = byId('restore').onclick = clear
  jump.onchange = () => {
    if (!jump.value) return
    location.hash = jump.value
    byId(jump.value).scrollIntoView()
    jump.selectedIndex = 0
  }
  function label() {
    toggle.textContent = summaries.every(item => item.open) ? '收起全部摘要' : '展开全部摘要'
  }
  for (const details of summaries) details.addEventListener('toggle',label)
  toggle.onclick = () => {
    const open = !summaries.every(item => item.open)
    for (const details of summaries) details.open = open
    label()
  }
  addEventListener('scroll', updateLocation, {passive:true})
  addEventListener('hashchange', () => {
    const target = document.querySelector(':target')
    if (target && target.hidden) {
      field.value = ''
      filter()
      target.scrollIntoView()
    }
  })
  updateLocation()
}
