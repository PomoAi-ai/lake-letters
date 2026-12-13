// Pages delivers independent Zstandard frames. Keep the decoder and its
// scratch memory in a short-lived worker while the next parts download.
import { ZSTDDecoder } from 'zstddec'

const decoder = new ZSTDDecoder()
self.onmessage = async ({data: {input, offset, size}}) => {
  try {
    await decoder.init()
    const bytes = decoder.decode(input, size)
    if (bytes.length !== size) throw new Error('场景分片解压长度不符')
    self.postMessage({bytes, offset}, [bytes.buffer])
  } catch (error) {
    self.postMessage({error: '无法解压三维场景。' + error.message})
  }
}
