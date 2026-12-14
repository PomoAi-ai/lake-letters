import { MathUtils } from 'three'

// The parent owns the paper frame, scrolling and fullscreen. Keep a single
// camera, clock and WebGL context through every change of presentation.
const target = location.protocol === 'file:' ? '*' : location.origin
function send(event, data = {}) {
  parent.postMessage({ postcard: event, ...data }, target)
}

export function watchLoading(status) {
  addEventListener('message', event => {
    if (event.source !== parent || event.origin !== location.origin || event.data?.postcard !== 'status') return
    if (status.dataset.state === 'error') send('error', {message:status.firstElementChild.textContent})
    else if (window.lakeRide) send('ready')
    else send('loading', {message:status.textContent})
  })
  send('loading')
  new MutationObserver(() => {
    if (status.dataset.state === 'error') send('error', { message: status.firstElementChild.textContent })
    else if (!status.hidden) send('loading', { message: status.textContent })
  }).observe(status, { childList: true })
}

// Follow the bowl through a few bites, then ease back to the ordinary
// bicycle view. No change of scene, simulation time or viewing resolution.
export function followRice(t,wide,eye,aim) {
  const follow=MathUtils.smootherstep(t,148.2,149.55)*(1-MathUtils.smootherstep(t,154.85,157))
  const move=MathUtils.smootherstep(t,149.05,155.77)
  const blend=(a,b)=>MathUtils.lerp(a,b,follow)
  eye.set(blend(wide.eye[0],-.393+.476*move),blend(wide.eye[1],1.253+.042*move),blend(wide.eye[2],2.583-.29*move))
  aim.set(blend(wide.aim[0],-.808+.023*move),blend(wide.aim[1],1.082+.04*move),blend(wide.aim[2],.016))
  return blend(wide.height,.718-.096*move)
}

export function connectPostcard({action, toggleInterface, fit, reveal}) {
  const ride = window.lakeRide
  const sound = action('sound')
  const exit = action('fullscreen')
  let visible = false, resume = true, expanded = false
  exit.hidden = false
  exit.setAttribute('aria-pressed','true')
  exit.setAttribute('aria-label','返回小窗')
  exit.title = '返回小窗（Esc）'
  exit.onclick = () => send('exit')
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded) send('exit')
  })

  let closeup = false
  function report() {
    if (closeup && (expanded || ride.time >= 157)) {
      closeup = false
      if (!expanded) fit(false)
    }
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
          document.body.classList.remove('arriving')
          document.body.classList.toggle('embedded', !expanded)
          if (document.body.classList.contains('ui-hidden') === expanded) toggleInterface()
          fit(expanded, closeup)
        }
        if (visible && !data.visible) {
          resume = ride.playing
          ride.pause()
        } else if (data.visible && (opening || (!visible && resume))) ride.play()
        visible = data.visible
        break
      }
      case 'reveal':
        if (expanded && Number.isFinite(data.progress)) {
          document.body.classList.toggle('arriving', data.progress < .75)
          reveal(MathUtils.clamp(data.progress, 0, 1))
        }
        return
      case 'season':
        if (!Number.isFinite(data.seconds) || data.seconds < 0 || data.seconds >= ride.lapSeconds) return
        closeup = data.rice === true
        ride.seek(data.seconds, closeup ? 'passenger' : 'ride')
        if (closeup) {
          if (visible && !ride.playing) ride.play()
          resume = true
        }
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
