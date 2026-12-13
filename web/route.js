import { CatmullRomCurve3, Euler, Quaternion, Vector3 } from 'three'

const wheelbase = 1.274
const turn = Math.PI * 2

export function createRoute(points) {
  if (!Array.isArray(points) || points.length < 4 ||
      !points.every(p => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite))) {
    throw new Error('模型中的环湖路线缺少有效的三维坐标')
  }
  const nodes = points.map(p => new Vector3().fromArray(p))
  if (nodes.some((p, i) => p.equals(nodes[(i + 1) % nodes.length]))) {
    throw new Error('环湖路线中有重复的相邻路点')
  }
  const path = new CatmullRomCurve3(nodes, true)
  path.arcLengthDivisions = nodes.length * 8
  const length = path.getLength()
  const point = s => path.getPointAt(s / length - Math.floor(s / length))
  const chord = (s, half) => point(s + half).sub(point(s - half))

  function at(distance) {
    // The two hubs straddle the centre of an arc on a bend. Fit the rigid wheelbase to the chord.
    const half = wheelbase * .5 * wheelbase / chord(distance, wheelbase * .5).length()
    const rear = point(distance - half)
    const front = point(distance + half)
    // The model origin is on the road. Both hubs already sit .33 m above that plane.
    const position = rear.clone().lerp(front,.724/wheelbase)
    const forward = front.sub(rear)
    const heading = Math.atan2(-forward.z, forward.x)
    const yaw = heading + turn * Math.round(distance / length - heading / turn)
    const pitch = Math.atan2(forward.y, Math.hypot(forward.x, forward.z))
    const quaternion = new Quaternion().setFromEuler(new Euler(0, yaw, pitch, 'YXZ'))

    // Signed change of the road tangent over the length of the bicycle, in radians per metre.
    const a = chord(distance - half, .12)
    const b = chord(distance + half, .12)
    const curvature = Math.atan2(a.z*b.x - a.x*b.z, a.x*b.x + a.z*b.z) / (2 * half)
    return { position, quaternion, yaw, curvature }
  }
  return { length, at }
}
