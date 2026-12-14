import { random } from './random.js'
import { signed } from './surfaces.js'
import { planes } from './streams.js'

// The same 9 rings of 11 vertices as source/picnic.py. A seed gives each
// grain its own length, tilt and spot on the mound. Keep the baked contact
// shadows as a single luminance sample and rotate the measured normal field.
const {cos,sin,sqrt,PI}=Math
const axis=58*PI/180
const orient=(f,s,h)=>[f*cos(axis)+s*sin(axis),h,f*sin(axis)-s*cos(axis)]
const rings=[-.999,-.924,-.68,-.33,0,.34,.706,.946,.999]
const pigment=c=>255*((c/255+.055)/1.055)**2.4
const blush=[233,212,200].map(pigment)
const white=[255,255,252].map(pigment)

export function riceBed(count,visit) {
  const rng=random(8341)
  for(let i=0;i<count;i++) {
    const t=2.399963*i+.127*rng(), h=(i+.25)/count
    const r=sqrt(1-h*h), x=cos(t)*r,y=sin(t)*r
    const a=orient(x,y,h), b=orient(sin(t),-cos(t),0), c=orient(h*cos(t),h*sin(t),-r)
    const slope=t*2.13+2.86*rng()
    const u=b.map((v,k)=>v*cos(slope)+c[k]*sin(slope))
    const v=c.map((w,k)=>w*cos(slope)-b[k]*sin(slope))
    const z=.067*h+.00307*sin(8*x+1.873)*sin(7*y-.421)+.00134*cos(17*x+2*y)*sin(12*y)
    const jitter=rng()*.00146-.00109
    const p=orient(.001+.0837*x,-.042+.0837*y,.089+z).map((w,k)=>w+a[k]*jitter)
    const length=.00335+rng()*.00119,width=.00185+.000845*rng()
    const bin=Math.floor((length/width-1.24)*26)
    visit(i,bin,p,u,v,a,length,width,h)
  }
}

export function steam(rec,read,set) {
  const {views,count,origin,unit,wrist}=rec
  const p=new Int16Array(count*4),n=new Int8Array(count*4),c=new Uint8Array(count*4)
  const light=new Uint8Array(count)
  planes(light,99,99,0,read(rec.light))
  const table=read(rec.normals,Int8Array)
  riceBed(count/99,(i,bin,center,u,v,a,length,width,h)=>{
    for(let j=0;j<99;j++){
      const k=i*99+j, iso=bin*297+j*3
      const q=rings[Math.floor(j/11)], f=2*PI*(j%11)/11
      const r=width*Math.max(.079,1-q*q)**.44
      const x=length*q,y=r*cos(f)+.000472*q*q,z=r*.84*sin(f)
      const mix=Math.min(1,.643+.216*h+.131*sin(f)+.165*q)
      const occlusion=1-light[k]/(blush[1]+mix*(white[1]-blush[1]))
      for(let d=0;d<3;d++){
        const pos=center[d]+x*u[d]+y*v[d]+z*a[d]
        p[4*k+d]=signed((pos+wrist[d]-origin[d])/unit)
        const component=table[iso]*u[d]+table[iso+1]*v[d]+table[iso+2]*a[d]
        n[4*k+d]=Math.max(-127,Math.min(127,Math.round(component)))
        const shade=1-occlusion*(d===0?.85:d===1?1:1.05)
        c[4*k+d]=Math.min(255,Math.round((blush[d]+mix*(white[d]-blush[d]))*shade))
      }
      c[k*4+3]=255
    }
  })
  set(views.POSITION,p)
  set(views.NORMAL,n)
  set(views.COLOR_0,c)
}
