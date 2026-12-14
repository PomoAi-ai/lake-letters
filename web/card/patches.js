import { planes } from './streams.js'
import { signed,surface } from './surfaces.js'

// Use identical rounding in the compiler and worker. Every vertex has a
// residual, including the tips of the smallest petals. Retain one topology
// for the entire lap and every camera distance.
export function transform(beds,list,field,rules,step,codes,encode) {
  const width=rules.length
  let offset=0
  const pos=field==='p',normal=field==='n'
  for(const {id,start} of list) {
    const dst=beds[id][field]
    const base=start*4
    for(let j=0;j<width;j++) {
      const rule=rules[j]
      let a=0,b=0,c=0
      for(let k=1;k<rule.length;k+=2) {
        const from=base+4*rule[k],weight=rule[k+1]
        a+=dst[from]*weight;b+=dst[from+1]*weight;c+=dst[from+2]*weight
      }
      const to=base+4*rule[0]
      if(encode) {
        codes[offset]=Math.round((dst[to]-a)/step)
        codes[offset+1]=Math.round((dst[to+1]-b)/step)
        codes[offset+2]=Math.round((dst[to+2]-c)/step)
      }
      a+=codes[offset++]*step;b+=codes[offset++]*step;c+=codes[offset++]*step
      if(pos) {
        dst[to]=signed(a);dst[to+1]=signed(b);dst[to+2]=signed(c)
      } else if(normal) {
        dst[to]=Math.max(-127,Math.min(127,Math.round(a)))
        dst[to+1]=Math.max(-127,Math.min(127,Math.round(b)))
        dst[to+2]=Math.max(-127,Math.min(127,Math.round(c)))
      } else {
        dst[to]=Math.round(a);dst[to+1]=Math.round(b);dst[to+2]=Math.round(c)
        dst[to+3]=255
      }
    }
  }
}

export function patches(group,read,set) {
  const beds=group.beds.map(rec=>surface(rec,read,set))
  for(const {index,pos,normal,color} of group.book) {
    const locators=new Uint32Array(index[1]/4)
    planes(locators,2,2,1,read(index))
    const list=[]
    for(let i=0;i<locators.length;i+=2)list.push({id:locators[i],start:locators[i+1]})
    function channel({rules,step,stream},field,Type) {
      const lanes=rules.length*3
      const values=new Type(list.length*lanes)
      planes(values,lanes,lanes,0,read(stream))
      if(field==='p')for(let i=0;i<values.length;i++)values[i]=((values[i]&65535)>>>1)^-(values[i]&1)
      transform(beds,list,field,rules,step,values,false)
    }
    channel(pos,'p',Int16Array)
    channel(normal,'n',Int8Array)
    channel(color,'c',Int8Array)
  }
  return beds
}
