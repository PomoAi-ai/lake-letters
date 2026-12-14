import { MeshoptDecoder } from 'meshoptimizer/decoder'
import { planes } from './streams.js'
import { signed } from './surfaces.js'
import { fibres,spine } from './fibres.js'

function ring(indices,i,row,width) {
  for(let j=0;j<width;j++) {
    const a=row+j,b=row+(j+1)%width
    indices[i++]=a-width; indices[i++]=b-width; indices[i++]=b
    indices[i++]=a-width; indices[i++]=b; indices[i++]=a
  }
  return i
}

function cap(indices,i,first,last,width,fan) {
  const top=last+width
  if(fan) {
    for(let j=0;j<width;j++) {
      const next=(j+1)%width
      indices[i++]=top; indices[i++]=first+next; indices[i++]=first+j
      indices[i++]=top+1; indices[i++]=last+j; indices[i++]=last+next
    }
  } else {
    for(let j=1;j<width-1;j++) {
      indices[i++]=first; indices[i++]=first+j+1; indices[i++]=first+j
      indices[i++]=last; indices[i++]=last+j; indices[i++]=last+j+1
    }
  }
  return i
}

const cos=Array.from({length:5},(_,i)=>Math.cos(2*Math.PI*i/5))
const sin=Array.from({length:5},(_,i)=>Math.sin(2*Math.PI*i/5))

// Parallel transport the first radial vector along the individual guide.
// Use the same five-sided section as the source (source/portrait.py).
export function filaments(rec,read,set,doc) {
  const {views,unit,count}=rec
  const lengths=read(rec.lengths,Uint16Array),axes=read(rec.axes,Int8Array)
  const r=read(rec.radii)
  const centers=new Int32Array(3*r.length),tones=new Uint8Array(3*r.length)
  planes(centers,3,3,rec.sequence?0:2,read(rec.spines))
  if(rec.sequence) {
    const guides=fibres(doc.scenes[doc.scene].extras.groom,rec.long)
    const sequence=read(rec.sequence,Uint16Array),stations=read(rec.stations,Uint16Array)
    let i=0
    for(let j=0;j<sequence.length;j++) {
      const guide=guides[sequence[j]]
      let station=0
      for(let k=0;k<lengths[j];k++,i++) {
        station+=stations[i]
        const xyz=spine(guide,station)
        for(let a=0;a<3;a++)centers[i*3+a]+=xyz[a]
      }
    }
  }
  planes(tones,3,3,1,read(rec.tones))
  const fan=unit!==1
  const p=fan?new Int16Array(count*4):new Float32Array(count*3)
  const n=new Int8Array(count*4),c=new Uint8Array(count*4)
  const t=new Uint32Array(6*(count-2*lengths.length))
  let vertex=0,index=0,k=0
  function point(row,x,y,z,nx,ny,nz) {
    const id=vertex++,a=4*id,i=row*3
    if(fan) {
      p[a]=signed(x/unit); p[a+1]=signed(y/unit); p[a+2]=signed(z/unit)
    } else {
      p[3*id]=x; p[3*id+1]=y; p[3*id+2]=z
    }
    n[a]=Math.round(nx*127); n[a+1]=Math.round(ny*127); n[a+2]=Math.round(nz*127)
    c[a]=tones[i]; c[a+1]=tones[i+1]; c[a+2]=tones[i+2]; c[a+3]=255
  }
  for(let id=0;id<lengths.length;id++) {
    const start=vertex,first=k,last=k+lengths[id]-1
    let u=axes[3*id],v=axes[3*id+1],w=axes[3*id+2]
    for(;k<=last;k++) {
      const a=Math.max(first,k-1)*3,b=Math.min(last,k+1)*3
      let dx=centers[b]-centers[a],dy=centers[b+1]-centers[a+1],dz=centers[b+2]-centers[a+2]
      const scale=1/Math.sqrt(dx*dx+dy*dy+dz*dz)
      dx*=scale; dy*=scale; dz*=scale
      const along=dx*u+dy*v+dz*w
      u-=dx*along; v-=dy*along; w-=dz*along
      const norm=1/Math.sqrt(u*u+v*v+w*w)
      u*=norm; v*=norm; w*=norm
      const g=dy*w-dz*v,h=dz*u-dx*w,l=dx*v-dy*u
      const x=centers[3*k]*1e-5,y=centers[3*k+1]*1e-5,z=centers[3*k+2]*1e-5
      const radius=r[k]*2e-6
      if(k>first)index=ring(t,index,vertex,5)
      for(let j=0;j<5;j++) {
        const nx=cos[j]*u+sin[j]*g,ny=cos[j]*v+sin[j]*h,nz=cos[j]*w+sin[j]*l
        point(k,x+radius*nx,y+radius*ny,z+radius*nz,nx,ny,nz)
      }
    }
    index=cap(t,index,start,vertex-5,5,fan)
    if(fan) {
      for(const end of [first,last]) {
        const a=end*3,b=end===first?a+3:a-3
        const x=centers[a]-centers[b],y=centers[a+1]-centers[b+1],z=centers[a+2]-centers[b+2]
        const length=Math.sqrt(x*x+y*y+z*z)
        point(end,centers[a]*1e-5,centers[a+1]*1e-5,centers[a+2]*1e-5,x/length,y/length,z/length)
      }
    }
  }
  if(index!==t.length || vertex!==count)throw Error('发丝端面与模型不一致')
  set(views.POSITION,p); set(views.NORMAL,n); set(views.COLOR_0,c); set(views.indices,t)
}

// The lanced oval, fine grooves and asymmetric parting match source/groom.py.
export function locks(rec,read,set,doc) {
  const {views,rings,count,long}=rec
  const guides=rec.rows && doc.scenes[doc.scene].extras.groom.filter(([tail])=>Boolean(tail)===long)
  const rows=rec.rows && read(rec.rows,Uint16Array)
  const p=rows && new Float32Array(3*count)
  let index=rec.head ? rec.headIndices : 0
  const t=new Uint32Array(rings.reduce((sum,[w,n])=>sum+w*n*6,index))
  let vertex=count-rings.reduce((sum,[w,n])=>sum+w*n+2,0),k=0
  if(rec.head)MeshoptDecoder.decodeIndexBuffer(new Uint8Array(t.buffer,0,index*4),index,4,read(rec.head))
  for(let id=0;id<rings.length;id++) {
    const [width,length]=rings[id],start=vertex
    for(let row=0;row<length;row++) {
      if(row)index=ring(t,index,vertex,width)
      if(p) {
        const [,,thick,,path]=guides[id]
        const j=rows[k++],f=j/(path.length-1)
        const [x,y,z,u,v,w,g,h,l]=path[j]
        for(let a=0;a<width;a++) {
          const angle=Math.PI*2*a/width,s=Math.sin(angle),c=Math.cos(angle)
          const groove=1+.014*Math.cos(6*angle+.9*f)+.007*Math.sin(10*angle+2*f)-.003*Math.sin(16*angle)
          const blade=1-(long?.29:.132)*c*c
          const rise=thick*s*groove*blade+.044*s*s
          const at=3*(vertex+a)
          p[at]=x+u*c+g*rise;p[at+1]=y+v*c+h*rise;p[at+2]=z+w*c+l*rise
        }
      }
      vertex+=width
    }
    index=cap(t,index,start,vertex-width,width,true)
    if(p)for(let c=0;c<3;c++)for(let j=0;j<width;j++) {
      p[3*vertex+c]+=p[3*(start+j)+c]/width
      p[3*vertex+3+c]+=p[3*(vertex-width+j)+c]/width
    }
    vertex+=2
  }
  if(p)set(views.POSITION,p)
  set(views.indices,t)
}
