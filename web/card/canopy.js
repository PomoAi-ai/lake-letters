import { surface,signed } from './surfaces.js'

// Unit crown in the original local axes of source/village.py. A cypress,
// bougainvillea and lakeside tree differ in seed, scale, yaw and pigment.
export function crown(seed,count) {
  const {cos,sin,sqrt,PI}=Math
  const out=[0,0,-1]
  for(let j=0;j<2;j++)for(let i=0;i<6;i++) {
    const v=seed+i*PI/3+.34*j
    const r=.835+.187*sin(seed*3.6+i*5.727+j*2.69)
    out.push(r*cos(v),r*sin(v),j-.5+.22*sin(v*3-seed))
  }
  out.push(.164*cos(seed),0,1)
  for(let j=0;out.length<count*3;j++) {
    const angle=seed+j*2.39996
    const level=-.694+1.587*(.5+.5*cos(j*3.469+seed*.323))
    const reach=.36+.28*cos(7.3*j),fold=.118*sin(8.1*j)
    const arm=sqrt(1-level*level)*(.846+.134*cos(7.31*j+seed))
    const x=cos(angle),y=sin(angle),w=.214+.103*sin(7.18*j+seed)
    function point(a,b,h=0){out.push((arm+a)*x-b*y,(arm+a)*y+b*x,level+reach*a+fold*b+h)}
    point(-.16,0);point(0,w);point(w*.37,0,.071)
    point(w,0);point(0,-w*.72);point(w*.81,-w)
  }
  return out
}

export function hillside({beds,colors,normals},read,set) {
  const palette=read(colors),light=read(normals,Int8Array)
  const models=new Map()
  for(const bed of beds) {
    const {p,n,c}=surface(bed.mesh,read,set)
    const commands=read(bed.commands,Float32Array)
    for(let i=0;i<commands.length;i+=12) {
      const start=commands[i],count=commands[i+1],seed=commands[i+2]
      const a=commands[i+3],b=commands[i+4],d=commands[i+5],e=commands[i+6]
      const x=commands[i+7],y=commands[i+8],z=commands[i+9]
      const height=commands[i+10],offset=commands[i+11]
      const key=seed*256+count
      if(!models.has(key))models.set(key,crown(seed,count))
      const model=models.get(key)
      for(let j=0;j<count;j++) {
        const id=(start+j)*4,u=model[3*j],v=model[3*j+1],w=model[3*j+2]
        p[id]=signed(x+a*u+b*v)
        p[id+1]=signed(y+height*w)
        p[id+2]=signed(z+d*u+e*v)
      }
      c.set(palette.subarray(offset*4,(offset+count)*4),4*start)
    }
    const spans=read(bed.normals,Uint32Array)
    for(let i=0;i<spans.length;i+=3) {
      const first=spans[i],offset=spans[i+1],count=spans[i+2]
      n.set(light.subarray(offset*4,4*(offset+count)),first*4)
    }
  }
}
