// Use the bundled file for an offline copy and the adjacent Pages site online.
function rideUrl(query) {
  return (location.protocol === 'file:' ? '../湖光来信.html' : 'ride/index.html') + query
}
for (const link of document.querySelectorAll('a[data-ride]')) {
  link.href = rideUrl(link.search)
}

const byId = id => document.getElementById(id)
// The still paints first. The same player stays mounted in the postcard,
// across its page-sized view and while the reader looks at the making-of.
function mountCard() {
  const screen = byId('ride-screen')
  const cover = byId('cover')
  const load = byId('load-status')
  const box = screen.querySelector('.card-message')
  const retry = byId('retry')
  const buttons = Array.from(document.querySelectorAll('[data-season]'))
  const play = byId('card-play')
  const sound = byId('card-sound')
  const canvasButton = byId('enter-card')
  const weather = Array.from(document.querySelectorAll('[data-weather]'))
  const full = byId('card-full')
  const depart = byId('depart')
  const standalone = byId('standalone')
  const file = location.protocol === 'file:'
  const origin = file ? '*' : location.origin
  const frame = byId('lake-card')
  const background = document.querySelectorAll('.skip,.mast,.greeting,.print figcaption,#content > :not(.opening),.bottom')
  const still = screen.querySelector('picture')
  let ready = false, inView = false, expanded = false, focusBack
  let autoOpen = frame.hasAttribute('src') && !location.hash
  let entrance
  let selected = 0, requested, startupTimer
  const seconds = button => {
    const [m,s] = button.dataset.time.split(':').map(Number)
    return m * 60 + s
  }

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
    const {season, alt} = button.dataset
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button))
    if (!ready) {
      const stem = 'images/cover-' + season
      byId('season-source').srcset = [640,896,1280,1800].map(w => stem+'-'+w+'.avif '+w+'w').join(', ')
      cover.src = stem+'.webp'
      cover.alt = alt
    }
  }
  function clock(t) {
    byId('moment').textContent = [Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':')
    screen.parentElement.style.setProperty('--elapsed', t / 360)
    const index = t<78 || t>=331 ? 0 : t<173 ? 1 : t<258 ? 2 : 3
    if (index !== selected) season(index)
    const stop = weather.find(button => Math.abs(seconds(button) - t) <= 12)
    for (const item of weather) item.setAttribute('aria-pressed', String(item === stop))
    const title = buttons[index].querySelector('span').textContent
    const place = stop ? stop.textContent : buttons[index].dataset.place
    byId('caption').textContent = title + ' · ' + place
    const region = stop ? stop.dataset.weather : buttons[index].dataset.season
    standalone.href = depart.href = full.href = rideUrl('?region=' + region)
  }
  function jump(time, rice=false) {
    requested = {seconds:time, rice}
    clock(Math.floor(time))
    send('season',requested)
    if (rice) autoOpen = false
    if (!inView || screen.getBoundingClientRect().top < 0) screen.scrollIntoView({block:'center'})
  }
  for (const button of [...buttons,...weather]) button.addEventListener('click', () => jump(seconds(button)))
  byId('picnic').onclick = event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !retry.hidden) return
    event.preventDefault()
    jump(148.2, true)
  }

  function error(message) {
    clearTimeout(startupTimer)
    ready = false
    load.hidden = play.hidden = sound.hidden = true
    screen.classList.remove('live')
    frame.inert = true
    enlarge(false)
    box.firstElementChild.textContent = message
    box.hidden = retry.hidden = false
    byId('ride-hint').textContent = '3D 暂未启动，请重试或打开独立 3D'
  }
  function monitor() {
    clearTimeout(startupTimer)
    startupTimer = setTimeout(() => error('3D 场景没有响应，请检查网络后重试。'), 45000)
  }
  function start() {
    box.hidden = retry.hidden = true
    load.hidden = false
    load.textContent = '载入 3D'
    byId('ride-hint').textContent = '一圈 6 分钟 · 载入后自动铺满网页'
    frame.src = (file ? '../湖光来信.html' : 'ride/card.html') + '?card=1&v=6'
    monitor()
  }
  // A direct arrival gets one entrance. Never pull someone back from the journal.
  function openOnArrival() {
    if (!autoOpen || document.hidden || !screen.classList.contains('live')) return
    autoOpen = false
    const bounds = screen.getBoundingClientRect()
    if (!viewer.open && !location.hash && bounds.top >= -1 && bounds.top < innerHeight) enlarge(true)
  }
  function display() {
    const visible = (inView || expanded) && !document.hidden && !viewer.open
    if (visible && !frame.hasAttribute('src')) start()
    if (ready) {
      frame.inert = !expanded
      send('display',{visible,expanded})
      openOnArrival()
    }
  }
  retry.onclick = start
  play.onclick = () => {
    autoOpen = false
    send('play')
  }
  sound.onclick = () => send('sound')

  addEventListener('message', event => {
    if (event.source !== frame.contentWindow) return
    if (event.origin !== location.origin && !(file && event.origin === 'null')) return
    const data = event.data
    switch (data?.postcard) {
      case 'loading':
        if (ready) break
        monitor()
        if (data.message) {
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
        if (ready) break
        clearTimeout(startupTimer)
        ready = true
        if (requested) send('season', requested)
        display()
        break
      case 'position':
        if (!ready) break
        if (!screen.classList.contains('live')) {
          screen.classList.add('live')
          box.hidden = load.hidden = true
          play.hidden = sound.hidden = false
          byId('ride-hint').textContent = '实时 3D · 一圈 6 分钟 · 点画面放大'
          if (expanded) frame.focus({preventScroll:true})
          else if (autoOpen) {
            // Let the first small moving frame replace the still before the flight.
            Promise.allSettled(still.getAnimations().map(animation => animation.finished)).then(openOnArrival)
          }
        }
        clock(data.seconds)
        play.classList.toggle('paused',!data.playing)
        label(play, data.playing ? '暂停骑行' : '继续骑行')
        sound.setAttribute('aria-pressed', String(data.audible))
        label(sound, data.audible ? '关闭配乐和大肥鱼配音' : '开启配乐和大肥鱼配音')
        break
      case 'exit':
        leave()
        break
    }
  })
  function enlarge(on) {
    if (on === expanded) return
    autoOpen = false
    entrance?.cancel()
    const from = screen.getBoundingClientRect()
    const angle = getComputedStyle(screen.parentElement).transform
    const w = screen.offsetWidth, h = screen.offsetHeight
    expanded = on
    screen.classList.toggle('expanded', on)
    for (const item of background) item.inert = on
    canvasButton.hidden = on
    label(full, on ? '返回小窗' : '铺满网页')
    display()
    if (retry.hidden && !ready) {
      box.firstElementChild.textContent = load.textContent
      box.hidden = !on
    }
    if (on) {
      // Set the final WebGL size once. Clip the new aspect ratio inside the old
      // postcard and move the whole layer without stretching either rider.
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const to = screen.getBoundingClientRect()
        const scale = Math.max(w/to.width, h/to.height)
        const dx = from.left + from.width/2 - to.width/2
        const dy = from.top + from.height/2 - to.height/2
        const x = Math.max(0,(to.width-w/scale)/2)
        const y = Math.max(0,(to.height-h/scale)/2)
        entrance = screen.animate([
          {transform:`translate(${dx}px,${dy}px) ${angle} scale(${scale})`,clipPath:`inset(${y}px ${x}px)`},
          {transform:'none',clipPath:'inset(0px 0px)'}
        ], {duration:680,easing:'cubic-bezier(.32,.04,.18,1)'})
        // Give the camera the same eased progress as the moving frame. In a
        // tall viewport it starts side-on, then turns as the sky opens up.
        const flight = entrance
        function follow() {
          if (!expanded || flight !== entrance) return
          const progress = flight.effect.getComputedTiming().progress ?? 1
          send('reveal', {progress})
          if (progress < 1) requestAnimationFrame(follow)
        }
        if (ready) follow()
      }
      const control = ready ? frame : full
      control.focus({preventScroll:true})
    } else (focusBack || canvasButton).focus({preventScroll:true})
  }
  function leave() {
    enlarge(false)
  }
  function enter(event) {
    if (event.currentTarget !== canvasButton && (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)) return
    event.preventDefault()
    if (expanded) return leave()
    focusBack = event.currentTarget
    enlarge(true)
  }
  canvasButton.addEventListener('click', enter)
  full.addEventListener('click', enter)
  depart.addEventListener('click', enter)
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return
    autoOpen = false
    leave()
  })
  document.addEventListener('visibilitychange', display)
  const modal = new MutationObserver(display)
  modal.observe(viewer, {attributes:true, attributeFilter:['open']})
  if (frame.hasAttribute('src')) {
    monitor()
    // Recover if the nested document finished while this script was still in flight.
    frame.contentWindow.postMessage({postcard:'status'}, origin)
  }
  // A jump back from the journal can cross both edges in one delivery.
  new IntersectionObserver(entries => {
    inView = entries.at(-1).isIntersecting
    display()
  }).observe(screen)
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


if (byId('ride-screen')) {
  mountCard()
  const whale = byId('whale')
  const greeting = byId('hear-whale')
  const call = new Audio()
  let actor = whale
  let take = 0
  for (const anchor of [whale, greeting]) anchor.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    actor.classList.remove('speaking')
    actor = anchor
    call.src = 'film/whale-' + (take + 1) + '.mp3'
    call.play().then(() => {
      take = (take + 1) % 3
    }).catch(error => {
      if (error.name !== 'AbortError') anchor.title = '未能播放，请点击重试'
    })
  })
  call.onplaying = () => {
    actor.classList.add('speaking')
    actor.title = '再听一次，换一种语气'
  }
  call.onpause = call.onerror = () => actor.classList.remove('speaking')
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) call.pause()
  })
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
  // On wide screens the plates all occupy the same sticky grid cell.
  // Observe the corresponding text, so only nearby photographs download.
  const nearby = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue
      target.closest('.step').classList.add('illustrated')
      nearby.unobserve(target)
    }
  }, {rootMargin:'100px 0px 40px'})
  function watchPlates() {
    nearby.disconnect()
    for (const step of steps) {
      if (step.classList.contains('illustrated')) continue
      const link = step.querySelector('.expand')
      const img = link.querySelector('img')
      link.style.setProperty('--ratio', img.getAttribute('width') + ' / ' + img.getAttribute('height'))
      nearby.observe(spread.matches ? step.querySelector('.record') : step)
    }
  }
  watchPlates()
  spread.addEventListener('change', watchPlates)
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
  worklog.style.setProperty('--steps', steps.length)
  worklog.classList.add('enhanced')
  addEventListener('scroll', showPlate, {passive:true})
  addEventListener('resize', showPlate)
  worklog.addEventListener('toggle', showPlate, true)
  showPlate()
}
