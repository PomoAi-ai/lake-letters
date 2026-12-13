// Consecutive rings of a lock share the same layout. Work on the unsigned
// bits, including for float positions, so add/subtract wrap exactly.
export const deltaExtension = 'LAKE_meshopt_delta'

function transform(bytes, {wordSize, steps, byteStride, count}, inverse) {
  const Type = {1: Uint8Array, 2: Uint16Array, 4: Uint32Array}[wordSize]
  if (!Type || byteStride % wordSize || !Array.isArray(steps) || steps.length < 1 || steps.length > 3) {
    throw new Error('无效的顶点差分布局')
  }
  const data = new Type(bytes.buffer, bytes.byteOffset, bytes.byteLength / wordSize)
  for (const step of inverse ? steps.slice().reverse() : steps) {
    if (!Number.isInteger(step) || step < 1 || step >= count) throw new Error('无效的顶点差分步长')
    const lag = step * byteStride / wordSize
    if (inverse) {
      for (let i = lag; i < data.length; i++) data[i] += data[i - lag]
    } else {
      for (let i = data.length - 1; i >= lag; i--) data[i] -= data[i - lag]
    }
  }
  return bytes
}

export function difference(source, layout) {
  return transform(new Uint8Array(source), layout, false)
}

export function restore(bytes, layout) {
  transform(bytes, layout, true)
}
