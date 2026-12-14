// Pages delivers independent Zstandard frames. Keep the decoder and its
// scratch memory in a short-lived worker while the next parts download.
import { ZSTDDecoder } from 'zstddec'
import { weave } from './tresses.js'
import { unpack } from './card/unpack.js'

const decoder = new ZSTDDecoder()
self.onmessage = async ({data}) => {
  const {input, offset, size} = data
  try {
    if (data.guides) {
      const silk = weave(data.guides, data.long, data.high)
      self.postMessage(silk, [silk.table.data.buffer, silk.paths.data.buffer,
        ...silk.attributes.map(attr => attr.array.buffer)])
      return
    }
    await decoder.init()
    const bytes = decoder.decode(input, size)
    if (bytes.length !== size) throw new Error('场景分片解压长度不符')
    if(data.card) {
      const part=await unpack(bytes)
      const transfer=part.views.map(([,buffer])=>buffer)
      if(part.doc) {
        const {drive}=part.doc.scenes[part.doc.scene].extras
        transfer.push(drive.positions,drive.normals)
      }
      self.postMessage(part,transfer)
    } else {
      self.postMessage({bytes, offset}, [bytes.buffer])
    }
  } catch (error) {
    self.postMessage({error: '无法解压三维场景。' + error.message})
  }
}
