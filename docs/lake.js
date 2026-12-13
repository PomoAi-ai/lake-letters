// Use the bundled file for an offline copy and the adjacent Pages site online.
function rideUrl(query) {
  return (location.protocol === 'file:' ? '../湖光来信.html' : 'ride/index.html') + query
}
for (const link of document.querySelectorAll('a[data-ride]')) {
  link.href = rideUrl(link.search)
}

const byId = id => document.getElementById(id)
// The still paints first. The same player stays mounted in the postcard,
// in fullscreen and while the reader is looking at the making-of.
function mountCard() {
  const screen = byId('ride-screen')
  const cover = byId('cover')
  const load = byId('load-status')
  const box = screen.querySelector('.card-message')
  const retry = byId('retry')
  const buttons = Array.from(document.querySelectorAll('[data-season]'))
  const play = byId('card-play')
  const sound = byId('card-sound')
  const full = byId('card-full')
  const depart = byId('depart')
  const standalone = byId('standalone')
  const file = location.protocol === 'file:'
  const origin = file ? '*' : location.origin
  let frame, ready = false, inView = false, expanded = false, focusBack
  let selected = 0, first = 0, failed = false, startupTimer
  const seconds = buttons.map(button => {
    const [m,s] = button.dataset.time.split(':').map(Number)
    return m * 60 + s
  })

  function send(postcard, extra = {}) {
    if (ready) frame.contentWindow.postMessage({postcard, ...extra}, origin)
  }
  function label(button, text) {
    button.title = text
    button.setAttribute('aria-label', text)
  }
  function season(index) {
    selected = index
    const button = buttons[index]
    const {season, place, alt} = button.dataset
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button))
    byId('caption').textContent = button.querySelector('span').textContent + ' · ' + place
    if (!ready) {
      const stem = 'images/cover-' + season
      byId('season-source').srcset = [640,896,1280,1800].map(w => stem+'-'+w+'.avif '+w+'w').join(', ')
      cover.src = stem+'.webp'
      cover.alt = alt
    }
    standalone.href = depart.href = full.href = rideUrl('?region='+season)
  }
  function clock(t) {
    byId('moment').textContent = [Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':')
    screen.parentElement.style.setProperty('--elapsed', t / 360)
    const index = t<78 || t>=331 ? 0 : t<173 ? 1 : t<258 ? 2 : 3
    if (index !== selected) season(index)
  }
  buttons.forEach((button,index) => button.addEventListener('click', () => {
    season(index)
    clock(seconds[index])
    send('season',{seconds:seconds[index]})
    if (!inView || screen.getBoundingClientRect().top < 0) screen.scrollIntoView({block:'center'})
  }))

  function error(message) {
    clearTimeout(startupTimer)
    failed = true
    ready = false
    load.hidden = play.hidden = sound.hidden = true
    screen.classList.remove('live')
    frame.remove()
    box.firstElementChild.textContent = message
    box.hidden = retry.hidden = false
    byId('ride-hint').textContent = '3D 暂未启动，仍可看宣传片'
  }
  function start() {
    failed = false
    box.hidden = retry.hidden = true
    load.hidden = false
    load.textContent = '载入 3D'
    byId('ride-hint').textContent = '一圈 6 分钟 · 3D 首次载入约 81 MiB'
    first = selected
    frame = document.createElement('iframe')
    frame.id = 'lake-card'
    frame.title = 'Claude 大小姐和大肥鱼的四季环湖 3D 骑行'
    frame.inert = true
    frame.allow = 'autoplay'
    const src = file ? '../湖光来信.html' : 'ride/card.html'
    frame.src = src + '?card=1&autoplay=0&region=' + buttons[first].dataset.season
    screen.prepend(frame)
    startupTimer = setTimeout(() => error('播放器没有响应，请检查网络后重试。'), 45000)
  }
  function display() {
    const visible = (inView || expanded) && !document.hidden && !cinema.open && !viewer.open
    if (visible && !frame && !failed) start()
    if (ready) {
      frame.inert = !expanded
      send('display',{visible,expanded})
    }
  }
  retry.onclick = start
  play.onclick = () => send('play')
  sound.onclick = () => send('sound')

  addEventListener('message', event => {
    if (!frame || event.source !== frame.contentWindow) return
    if (event.origin !== location.origin && !(file && event.origin === 'null')) return
    const data = event.data
    switch (data?.postcard) {
      case 'loading':
        clearTimeout(startupTimer)
        if (!ready && data.message) {
          const progress = data.message.match(/\d+%/)
          load.textContent = progress ? '3D ' + progress[0] : '场景绘制中'
          if (expanded) {
            box.firstElementChild.textContent = data.message
            box.hidden = false
          }
        }
        break
      case 'error':
        error(data.message)
        break
      case 'ready':
        clearTimeout(startupTimer)
        ready = true
        if (selected !== first) send('season',{seconds:seconds[selected]})
        display()
        break
      case 'position':
        if (!ready) break
        if (!screen.classList.contains('live')) {
          screen.classList.add('live')
          box.hidden = load.hidden = true
          play.hidden = sound.hidden = false
          byId('ride-hint').textContent = '一圈 6 分钟 · 点扬声器听配乐'
          if (expanded) frame.focus({preventScroll:true})
        }
        clock(data.seconds)
        play.classList.toggle('paused',!data.playing)
        label(play, data.playing ? '暂停骑行' : '继续骑行')
        sound.setAttribute('aria-pressed', String(data.audible))
        label(sound, data.audible ? '关闭配乐和鲸鲸声' : '开启配乐和鲸鲸声')
        break
      case 'exit':
        leave()
        break
    }
  })
  function enlarge(on) {
    if (on === expanded) return
    expanded = on
    screen.classList.toggle('expanded', on)
    label(full, on ? '退出全屏' : '全屏骑行')
    display()
    if (!failed && !ready) {
      box.firstElementChild.textContent = load.textContent
      box.hidden = !on
    }
    if (on) (ready ? frame : full).focus({preventScroll:true})
    else focusBack.focus({preventScroll:true})
  }
  function leave() {
    if (document.fullscreenElement === screen) document.exitFullscreen()
    else enlarge(false)
  }
  function enter(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    if (expanded) return leave()
    focusBack = event.currentTarget
    if (document.fullscreenEnabled) screen.requestFullscreen().catch(() => enlarge(true))
    else enlarge(true)
  }
  full.addEventListener('click', enter)
  depart.addEventListener('click', enter)
  document.addEventListener('fullscreenchange', () => enlarge(document.fullscreenElement === screen))
  document.addEventListener('keydown', event => {
    if (expanded && event.key === 'Escape') leave()
  })
  document.addEventListener('visibilitychange', display)
  const modal = new MutationObserver(display)
  for (const dialog of [cinema,viewer]) modal.observe(dialog, {attributes:true, attributeFilter:['open']})
  const observe = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .4
    display()
  }, {threshold:.4})
  const observeCover = () => requestAnimationFrame(() => observe.observe(screen))
  if (cover.complete) observeCover()
  else {
    cover.addEventListener('load', observeCover, {once:true})
    cover.addEventListener('error', observeCover, {once:true})
  }
}

// Leave each photo as an ordinary link when scripts are unavailable.
for (const sitting of document.querySelectorAll('.sitting')) {
  const proof = sitting.querySelector('.expand')
  const turns = sitting.querySelector('.pose-link')
  const title = sitting.querySelector('h3').textContent
  const label = sitting.querySelector('.sitting-label')
  const still = proof.querySelector('img')
  const choices = Array.from(sitting.querySelectorAll('[data-preview]'))
  function pick(item) {
    for (const other of choices) other.removeAttribute('aria-current')
    item.setAttribute('aria-current','true')
    proof.href = item.href
    proof.dataset.picture = title+' · '+item.dataset.label
    turns.href = item.dataset.camera
    label.textContent = item.dataset.label
    still.alt = item.querySelector('img').alt
    still.src = item.dataset.preview
  }
  choices.forEach((item, index) => {
    item.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      event.preventDefault()
      pick(item)
    })
    item.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const next = choices[(index + (event.key === 'ArrowLeft' ? -1 : 1) + choices.length) % choices.length]
      next.focus()
      pick(next)
    })
  })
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
    const turn = byId('turn-picture')
    if (turn) {
      const pose = picture.closest('figure')?.querySelector('.pose-link')
      turn.hidden = !pose
      if (pose) turn.href = pose.href
    }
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
  const versions = {
    'one-take': { link: byId('short-film'), name: '一镜四季', length: '30 秒', poster: 'one-take' },
    film: { link: byId('watch'), name: '晴岚', length: '64 秒', poster: 'poster' }
  }
  const choices = Array.from(cinema.querySelectorAll('[data-version]'))
  let current, request = 0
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
  const video = {
    contentType: 'video/mp4; codecs="av01.0.09M.10"',
    width: 1920, height: 1080, bitrate: 8000000, framerate: 60
  }
  const audio = { contentType: 'audio/mp4; codecs="mp4a.40.2"', channels: '2', bitrate: 192000, samplerate: 48000 }
  const canUseAV1 = navigator.mediaCapabilities && film.canPlayType(video.contentType)
    ? navigator.mediaCapabilities.decodingInfo({ type: 'file', video, audio })
      .then(info => info.supported && info.smooth, () => false)
    : Promise.resolve(false)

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
    const link = versions[current].link
    if (film.getAttribute('src') === link.dataset.compact) playFilm(link.href)
    else tip.textContent = '影片未能载入，请重新打开。'
  }
  film.onplaying = () => { tip.textContent = message }
  function project(key) {
    if (cinema.open && current === key) return
    const id = ++request
    current = key
    const version = versions[key]
    const { link, name, length, poster } = version
    call.pause()
    film.pause()
    tip.textContent = message
    byId('film-title').querySelector('span').textContent = '· ' + name
    for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.version === key))
    film.poster = 'film/' + poster + '.webp'
    film.setAttribute('aria-label', '湖光来信 · ' + name + '，时长 ' + length)
    if (location.protocol !== 'file:') captions.src = link.href.replace(/\.mp4$/, '.zh.vtt')
    if (!cinema.open) cinema.showModal()
    canUseAV1.then(compact => {
      if (id === request) playFilm(compact ? link.dataset.compact : link.href)
    })
  }
  for (const link of document.querySelectorAll('a[data-film]')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      event.preventDefault()
      project(link.dataset.film)
    })
  }
  for (const button of choices) button.addEventListener('click', () => {
    project(button.dataset.version)
    if (Object.hasOwn(versions, location.hash.slice(1))) history.replaceState(null, '', '#' + current)
  })
  cinema.addEventListener('click', event => {
    if (event.target === cinema) cinema.close()
  })
  cinema.addEventListener('close', () => {
    request++
    film.pause()
    film.removeAttribute('src')
    film.load()
    if (Object.hasOwn(versions, location.hash.slice(1))) history.replaceState(null, '', location.href.split('#')[0])
  })
  function followFilmLink() {
    const key = location.hash.slice(1)
    if (Object.hasOwn(versions, key)) {
      project(key)
    } else if (cinema.open) cinema.close()
  }
  addEventListener('hashchange', followFilmLink)
  followFilmLink()
  mountCard()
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

// The text under the centre of the viewport selects the matching plate.
const worklog = document.querySelector('.worklog')
if (worklog) {
  const steps = Array.from(worklog.querySelectorAll('.step'))
  const records = steps.map(step => step.querySelector('.record'))
  const spread = matchMedia('(min-width:921px) and (min-height:610px)')
  let current
  function showPlate() {
    if (!spread.matches) return
    const next = records.findLastIndex(record => record.getBoundingClientRect().top <= innerHeight / 2)
    const step = steps[Math.max(next,0)]
    if (step === current) return
    if (current) current.classList.remove('current')
    step.classList.add('current')
    current = step
  }
  worklog.classList.add('enhanced')
  addEventListener('scroll', showPlate, {passive:true})
  addEventListener('resize', showPlate)
  worklog.addEventListener('toggle', showPlate, true)
  showPlate()
}
