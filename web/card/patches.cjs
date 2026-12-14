const { planes } = require('./streams.js')
const { remainder } = require('./surfaces.cjs')
const { transform } = require('./patches.js')

// Petals, leaves and twigs share a cross section even when their positions,
// scales and bends differ. Pivoted Cholesky on examples from the actual mesh
// gives a compact linear predictor. Each residual is measured *after*
// reconstruction, so a missed detail never propagates down the branch.
function predictors(beds,list,width,field,step) {
  const m=Array.from({length:width},()=>new Float64Array(width))
  const hop=Math.max(1,Math.floor(list.length/768))
  for(let j=0;j<list.length;j+=hop) {
    const {id,start}=list[j]
    const data=beds[id][field]
    for(let i=0;i<width;i++) {
      const a=4*(start+i)
      const x=data[a],y=data[a+1],z=data[a+2]
      for(let k=0;k<=i;k++) {
        const b=4*(start+k)
        m[i][k]+=x*data[b]+y*data[b+1]+z*data[b+2]
      }
    }
  }
  for(let i=0;i<width;i++)for(let j=0;j<i;j++)m[j][i]=m[i][j]
  const atoms=[]
  const rows=Array.from({length:width},(_,i)=>i)
  const noise=3*Math.ceil(list.length/hop)*step**2/12
  while(rows.length) {
    const index=rows.reduce((a,b)=>m[a][a]>=m[b][b]?a:b)
    const variance=m[index][index]
    if(variance<noise)break
    rows.splice(rows.indexOf(index),1)
    const coeffs=Float64Array.from(m[index],x=>x/variance)
    for(const a of rows)for(const b of rows)m[a][b]-=coeffs[b]*m[a][index]
    atoms.push({index,coeffs})
  }
  // Convert the residuals of the selected coordinates into predictions
  // from decoded values. Limit insignificant columns in long grids.
  const rules=[],used=new Set()
  for(const index of [...atoms.map(a=>a.index),...rows]) {
    const row=new Float64Array(width)
    for(let j=atoms.length-1;j>=0;j--) {
      const a=atoms[j]
      if(!used.has(a.index))continue
      let x=a.coeffs[index]
      for(const k of used)x-=row[k]*a.coeffs[k]
      row[a.index]=x
    }
    const terms=[]
    for(const k of used)if(Math.abs(row[k])>1e-6)terms.push(k,Math.fround(row[k]))
    rules.push([index,...terms])
    used.add(index)
  }
  return rules
}

function encode(frame,beds,list,width,field,step) {
  const rules=predictors(beds,list,width,field,step)
  const lanes=width*3
  // Normals fit in a signed byte. Colour errors add modulo 256. Fold
  // signed position differences so a small negative needs no high byte.
  const codes=field==='p'?new Int16Array(list.length*lanes):new Int8Array(list.length*lanes)
  transform(beds,list,field,rules,step,codes,true)
  if(field==='p')for(let i=0;i<codes.length;i++)codes[i]=(codes[i]<<1)^(codes[i]>>15)
  const stream=frame.add(planes(codes,lanes,lanes,0))
  return {rules,step,stream}
}

module.exports=function patches(frame,map,generated) {
  const groups=new Map()
  const beds=[]
  for(const [mesh,bed] of map) {
    const id=beds.length
    beds.push(bed)
    generated.add(mesh)
    if(bed.stride!==4)continue
    for(const [start,n,at,k] of bed.components()) {
      if(bed.mark[start] || n>64)continue
      const key=mesh.node.name+'/'+n+'/'+k
      if(!groups.has(key))groups.set(key,[])
      groups.get(key).push({id,start,n})
    }
  }
  const book=[]
  for(const list of groups.values()) {
    if(list.length<40)continue
    const n=list[0].n
    const locators=new Uint32Array(list.length*2)
    for(let i=0;i<list.length;i++) {
      const {id,start}=list[i]
      locators[2*i]=id;locators[2*i+1]=start
      beds[id].mark.fill(1,start,start+n)
    }
    const index=frame.add(planes(locators,2,2,1))
    const pos=encode(frame,beds,list,n,'p',5)
    const normal=encode(frame,beds,list,n,'n',5)
    const color=encode(frame,beds,list,n,'c',1)
    book.push({index,pos,normal,color})
  }
  return {book,beds:beds.map(bed=>remainder(frame,bed))}
}
