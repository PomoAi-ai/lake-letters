import {BufferAttribute,DataTexture,RedFormat,FloatType,Vector3} from 'three'

// One cubic loft in the head's own frame. Front is the bare bony/muscular
// support under the features. The last two controls describe the nasal bridge.
// v, half breadth, front, side seam, occiput, ridge, radius
const sections=[
  [118, -71,-121,-38,  49,0, 47],
  [101,   0, -38,-38, -38,0, 47],
  [118,  71,  45,-38,-125,0, 47],
  [151, 139, 117,-35,-218,0, 47],
  [215, 191, 191,-27,-295,0, 47],
  [280, 215, 224,-19,-327,0, 47],
  [326, 223, 235,-14,-333,0, 47],
  [362, 226, 237,-12,-334,1, 47],
  [392, 225, 231,-10,-330,6, 43],
  [423, 222, 219, -4,-322,17,39],
  [450,218.8, 214,  2,-315,18,36],
  [472,215.4, 218,  8,-304,16,35],
  [491,211.5, 225, 11,-292,18,34],
  [507,209.35,232, 14,-281,26,32],
  [521,206.85,240, 16,-268,44,30],
  [531,204.75,245, 18,-256,55,32],
  [540,202.75,249, 20,-246,50,34],
  [555,198.85,254, 24,-226,37,39],
  [574,191.65,255, 30,-204,32,44],
  [592,183.45,254, 38,-177,26,49],
  [610,172.6,252, 50,-141,18,50],
  [631,157.84,250, 68, -89,10,53],
  [653,139.85,247, 86, -23,10,54],
  [674,118.2,246,103,  31, 8,53],
  [695, 92.86,243,128,  79, 5,50],
  [712, 66.1,238,154, 116, 2,41],
  [726, 35.0,231,175, 146, 0,35],
  [736.5, 0,208.75,215.5,208.75,0,35],
  [726,-35.0,146,175, 231, 0,35],
]
function spline(a,b,c,d,t){
  const f=1-t
  return (a*f*f*f+b*(4-3*t*t*(2-t))+c*(4-3*f*f*(2-f))+d*t*t*t)/6
}
export function sectionAt(v){
  const at=(x,k)=>{
    const j=Math.floor(x), p=i=>sections[j+i][k]
    return spline(p(-1),p(0),p(1),p(2),x-j)
  }
  let low=1,high=sections.length-2
  for(let n=0;n<24;n++){
    const mid=(low+high)/2
    if(at(mid,0)<v)low=mid
    else high=mid
  }
  return sections[0].map((_,k)=>at((low+high)/2,k))
}

const bell=x=>Math.exp(-x*x)
const ease=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)}
export function support(row,h,c){
  const [v,half,front,side,back,ridge,radius]=row
  let x=side+.5*(front-back)*c+(.5*(front+back)-side)*c*c
  if(c>0){
    // The brow rolls into the orbit over a broad surface. A separate
    // narrow bridge gives the nose a soft apex without a transverse shelf.
    const bone=1.75*bell((h-94)/81)*bell((v-371)/47)
    const temple=17.26*bell((h-161)/53)*bell((v-447)/65)
    const orbit=2.1*bell((h-125)/52)*bell((v-488)/29)
    const malar=4.0*bell((h-127)/67)*bell((v-544)/49)
    // Vary the fullness of the middle meridians only. The support
    // vanishes with a horizontal tangent on both anatomical axes.
    const roll=4*c*c*(1-c*c)
    const turn=roll*(3.84*bell((v-589)/45)-7.5*bell((v-704)/47)
                    +2*bell((v-670)/30)-1.1*bell((v-548)/20))
    const root=(ridge+3.46*bell((v-532)/6.4))*bell(h/radius)
    const wing=2.6*bell((h-24)/13)*bell((v-543)/10)
    x+=ease(0,.55,c)*(root+wing+bone+temple+orbit+malar+turn)
  }
  return x
}
export function ovalHead(skin,original){
  const local=original.clone().invert(),q=new Vector3()
  const geometry=skin.geometry
  const position=geometry.attributes.position
  const shape=new Float32Array(position.count*3)
  const set=(index,row,s,c)=>{
    shape[index*3]=1357+support(row,Math.abs(s)*row[1],c)
    shape[index*3+1]=row[1]*s
    shape[index*3+2]=row[0]
  }
  const columns=432,rings=427
  // Derive the heights from the unmoving upper rows. The lower fan is
  // re-spaced around the pole to avoid stacking rings on top of each other.
  const angles=Array.from({length:columns},(_,i)=>{
    let a=(i-166)*Math.PI/332
    if(i<332)a-=.092*Math.sin(2*a)
    else a=Math.PI/2+(i-332)*Math.PI/100
    return [Math.sin(a),Math.cos(a)]
  })
  for(let r=0;r<rings;r++){
    const start=r*columns
    const v=r===0?106.71:r<342?455-q.fromBufferAttribute(position,start+166).applyMatrix4(local).z:
      r<400?645+(r-342)*1.035:733-27.97*Math.pow((427-r)/27,1.65)
    const row=sectionAt(v)
    for(let i=0;i<columns;i++)set(start+i,row,...angles[i])
  }
  shape.set([1319,0,101+17/3,1559,0,733],shape.length-6)
  geometry.setAttribute('oval',new BufferAttribute(shape,3))

  // The same support surface is sampled by the moving lids, brow, lips
  // and nose ink. Store depths, not colours. No projection from a camera.
  const w=461,h=801
  const depths=new Float32Array(w*h)
  for(let j=0;j<h;j++){
    const row=sectionAt(300+j*.5)
    for(let i=0;i<w;i++){
      const c=Math.sqrt(Math.max(0,1-(i*.5/row[1])**2))
      depths[j*w+i]=1357+support(row,.5*i,c)
    }
  }
  const tex=new DataTexture(depths,w,h,RedFormat,FloatType)
  tex.needsUpdate=true
  return tex
}
