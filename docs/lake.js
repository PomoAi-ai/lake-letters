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
      cover.src = 'images/cover-' + season + '.jpg'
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
