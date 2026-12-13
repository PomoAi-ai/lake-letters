// The parent owns the paper frame, scrolling and fullscreen. Keep a single
// camera, clock and WebGL context through every change of presentation.
const target = location.protocol === 'file:' ? '*' : location.origin
function send(event, data = {}) {
  parent.postMessage({ postcard: event, ...data }, target)
}

export function watchLoading(status) {
  send('loading')
  new MutationObserver(() => {
    if (status.dataset.state === 'error') send('error', { message: status.firstElementChild.textContent })
    else if (!status.hidden) send('loading', { message: status.textContent })
  }).observe(status, { childList: true })
}

export function connectPostcard({action, fit}) {
  const ride = window.lakeRide
  const sound = action('sound')
  const exit = action('fullscreen')
  let visible = false, resume = true, expanded = false
  exit.hidden = false
  exit.setAttribute('aria-pressed','true')
  exit.setAttribute('aria-label','退出全屏')
  exit.title = '退出全屏'
  exit.onclick = () => send('exit')
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded) send('exit')
  })

  function report() {
    send('position', {
      seconds: Math.floor(ride.time % ride.lapSeconds),
      playing: visible ? ride.playing : resume,
      audible: sound.getAttribute('aria-pressed') === 'true'
    })
  }
  const observer = new MutationObserver(report)
  observer.observe(document.getElementById('position'), { childList: true })
  observer.observe(action('play'), { attributes: true, attributeFilter: ['class'] })
  observer.observe(sound, { attributes: true, attributeFilter: ['aria-pressed'] })

  addEventListener('message', event => {
    if (event.source !== parent) return
    if (event.origin !== location.origin && !(location.protocol === 'file:' && event.origin === 'null')) return
    const data = event.data
    switch (data?.postcard) {
      case 'display': {
        const opening = !expanded && data.expanded
        if (expanded !== data.expanded) {
          expanded = data.expanded
          document.body.classList.toggle('embedded', !expanded)
          document.body.classList.toggle('ui-hidden', !expanded)
          fit(expanded)
        }
        if (visible && !data.visible) {
          resume = ride.playing
          ride.pause()
        } else if (data.visible && (opening || (!visible && resume))) ride.play()
        visible = data.visible
        break
      }
      case 'season':
        if (!Number.isFinite(data.seconds) || data.seconds < 0 || data.seconds >= ride.lapSeconds) return
        ride.seek(data.seconds, 'ride')
        break
      case 'play':
        if (visible) action('play').click()
        else resume = !resume
        break
      case 'sound':
        sound.click()
        break
      default: return
    }
    report()
  })
  send('ready')
}
